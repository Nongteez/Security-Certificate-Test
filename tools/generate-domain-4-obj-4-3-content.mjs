// Objective 4.3 content builder (Agent 01). Pure function: returns the full Objective 4.3 slice.
// Parser contract: every raw HTML line starts with an allowlisted tag; no markdown inside HTML lines;
// only svg/g/path/circle/rect/line/polyline/polygon/text inside SVG; no `$` in HTML lines (KaTeX).

// ---------- Icons (Lucide geometry, 24 grid, stroke 1.75; ellipses rewritten as paths) ----------
const P = {
  'mouse-pointer-click': '<path d="M14 4.1 12 6"/><path d="m5.1 8-2.9-.8"/><path d="m6 12-1.9 2"/><path d="M7.2 2.2 8 5.1"/><path d="M9.04 9.69a.5.5 0 0 1 .65-.65l11 4.5a.5.5 0 0 1-.07.95l-4.35 1.04a1 1 0 0 0-.74.74l-1.04 4.35a.5.5 0 0 1-.95.07z"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  server: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
  database: '<path d="M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  scaling: '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M14 15H9v-5"/><path d="M16 3h5v5"/><path d="M21 3 9 15"/>',
  gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  network: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  key: '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  table: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M12 3v18"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
  'graduation-cap': '<path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  'app-window': '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 4v4"/><path d="M2 8h20"/><path d="M6 4v4"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  landmark: '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
  filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
  'git-branch': '<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
  'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  hash: '<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
  'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  'circle-check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.25"/>',
  'shuffle': '<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.97a4 4 0 0 0 3.3-1.7l5.45-7.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.97a4 4 0 0 1 3.3 1.7l.64.9"/><path d="M22 18h-6.04a4 4 0 0 1-3.3-1.7l-.64-.9"/>'
};

const C = { blue: 'var(--re-viz-blue)', green: 'var(--re-viz-green)', amber: 'var(--re-viz-amber)', red: 'var(--re-viz-red)', dim: 'var(--text-dim)' };

export function icon(name, { size = 20, color = C.blue, mt = 4 } = {}) {
  if (!P[name]) throw new Error('Unknown icon ' + name);
  return `<svg class="re-icon" data-icon="${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:${color};margin-top:${mt}px">${P[name]}</svg>`;
}

// Inline SVG glyph inside a diagram (decorative, positioned by translate; 24-unit geometry scaled).
function glyph(name, x, y, color, scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke="${color}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name]}</g>`;
}

const h4 = (iconName, color, text, top = 'var(--space-xl)') =>
  `<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:${top}">${icon(iconName, { size: 22, color, mt: 1 })}<span>${text}</span></h4>`;
const h4plain = (text, top = 'var(--space-xl)') => `<h4 style="margin-top:${top}">${text}</h4>`;
const topicRule = 'margin-top:clamp(var(--space-xl), 4vw, var(--space-2xl));padding-top:clamp(var(--space-md), 2.5vw, var(--space-lg));border-top:1px solid var(--line)';
const h3 = (id, text) => `<h3 id="${id}" style="${id === 'topic-4-3-cloud-characteristics' ? 'margin-top:var(--space-xl)' : topicRule}">${text}</h3>`;

// Icon-led row list (re-rows), every item a single line.
const rows = items => ['<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">', ...items.map(([ic, color, html]) =>
  `<li style="display:flex;gap:var(--space-sm);align-items:flex-start">${icon(ic, { color })}<span>${html}</span></li>`), '</ul>'].join('\n');

// Labelled supplementary block — visually quiet, left rule (same markup as the 4.1 kit's aside).
const asideBlock = (label, html) =>
  `<div style="border-left:3px solid var(--line);padding:var(--space-xs) 0 var(--space-xs) var(--space-md);margin-block:var(--space-lg)"><p style="margin:0;font-size:0.8125rem;font-weight:700;color:var(--text-dim);letter-spacing:0.02em">${label}</p>${html}</div>`;
const aside = (label, html) =>
  `<div style="border-left:3px solid var(--line);padding:var(--space-xs) 0 var(--space-xs) var(--space-md);margin-block:var(--space-lg)"><p style="margin:0;font-size:0.8125rem;font-weight:700;color:var(--text-dim);letter-spacing:0.02em">${label}</p><p style="margin:var(--space-xs) 0 0">${html}</p></div>`;

// A callout line: icon + text, used for exam lens / limitation notes.
const note = (ic, color, html) =>
  `<div style="display:flex;gap:var(--space-sm);align-items:flex-start;margin-block:var(--space-lg)">${icon(ic, { color })}<p style="margin:0">${html}</p></div>`;

const practiceLabel = `<p style="margin-top:var(--space-xl);color:var(--text-dim);font-size:0.875rem">คำถามฝึกหัดที่เขียนขึ้นใหม่ (original practice questions) ไม่ใช่ข้อสอบจริงของ ISC2 · ตอบได้ครั้งแรกนับคะแนน กดปุ่มแปลภาษาไทยได้ทุกข้อ</p>`;

// ---------- Shared Educational Quiz markup (data contract of js/ui/components/reading-review.js) ----------
function quiz(id, title, questions) {
  const out = [practiceLabel, '', `<div data-reading-quiz="${id}" data-review-title="${title}">`];
  for (const q of questions) {
    const correct = q.options.find(o => o.id === q.correct);
    if (!correct) throw new Error('No correct option for ' + q.id);
    if (q.options.length !== 4) throw new Error('Need four options: ' + q.id);
    out.push(`<div data-review-question="${q.id}" data-review-correct="${q.correct}">`);
    out.push(`<p lang="en" data-review-stem>${q.en} <strong>${q.enQ}</strong></p>`);
    out.push(`<p lang="th" data-review-stem-th hidden>${q.th} <strong>${q.thQ}</strong></p>`);
    out.push(`<ol type="A">${q.options.map(o => `<li data-review-option="${o.id}" data-review-option-th="${o.th}">${o.en}</li>`).join('')}</ol>`);
    out.push(`<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>${correct.en}</strong></p><p lang="th" data-review-explanation>${q.why}</p></details>`);
    out.push('</div>');
  }
  out.push('</div>');
  return out.join('\n');
}

// Responsive side-by-side wrapper: two (or more) children beside each other at desktop, stacked on narrow screens.
const sideBySide = (children, basis = 300) =>
  [`<div style="display:flex;flex-wrap:wrap;gap:var(--space-lg);align-items:stretch;margin-block:var(--space-lg)">`, ...children.map(c => `<div style="flex:1 1 ${basis}px;min-width:0">${c}</div>`), '</div>'].join('\n');

// ---------- Topic 4.3.1 ----------
function topic1() {
  const char = (ic, color, en, th, body, example, exam) =>
    `<div style="display:flex;gap:var(--space-sm);align-items:flex-start;margin-top:var(--space-lg)">${icon(ic, { size: 24, color, mt: 2 })}<div style="min-width:0"><p style="margin:0"><strong>${en}</strong> · ${th}</p><p style="margin:var(--space-xs) 0 0">${body}</p><p style="margin:var(--space-xs) 0 0"><span style="color:var(--text-dim)">ตัวอย่าง</span> — ${example}</p><p style="margin:var(--space-xs) 0 0"><span style="color:var(--text-dim)">แยกให้ออก</span> — ${exam}</p></div></div>`;

  const pooling = `<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
<svg id="d4-resource-pooling" viewBox="0 0 420 392" role="img" aria-label="Resource pooling: องค์กร A B และ C เป็น tenant แยกกัน แต่ละรายเข้าถึงเฉพาะ slot ของตนที่แยกเชิงตรรกะ ไม่มีเส้นทางข้าม tenant ทั้งหมดถูกจัดสรรผ่าน hypervisor การจัดสรร และการควบคุมการเข้าถึง บนพูล Compute Storage และ Network ร่วมกันของผู้ให้บริการใน Region ที่ลูกค้าเลือก" style="display:block;width:100%;max-width:520px;height:auto;margin:0 auto">
<g fill="var(--panel)" stroke-width="1.75"><rect x="10" y="8" width="120" height="56" rx="10" stroke="${C.blue}"/><rect x="150" y="8" width="120" height="56" rx="10" stroke="${C.green}"/><rect x="290" y="8" width="120" height="56" rx="10" stroke="${C.amber}"/></g>
<g text-anchor="middle" font-size="16" style="font-weight:700"><text x="70" y="32" fill="${C.blue}">Org A</text><text x="210" y="32" fill="${C.green}">Org B</text><text x="350" y="32" fill="${C.amber}">Org C</text></g>
<g text-anchor="middle" font-size="16" fill="var(--text-dim)" style="font-weight:400"><text x="70" y="54">บัญชี · IAM</text><text x="210" y="54">บัญชี · IAM</text><text x="350" y="54">บัญชี · IAM</text></g>
<rect x="4" y="88" width="412" height="298" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<g stroke-width="2"><line x1="70" y1="64" x2="70" y2="104" stroke="${C.blue}"/><line x1="210" y1="64" x2="210" y2="104" stroke="${C.green}"/><line x1="350" y1="64" x2="350" y2="104" stroke="${C.amber}"/></g>
<g><polygon points="70,112 64,102 76,102" fill="${C.blue}"/><polygon points="210,112 204,102 216,102" fill="${C.green}"/><polygon points="350,112 344,102 356,102" fill="${C.amber}"/></g>
<g fill="var(--panel)" stroke-width="1.5" stroke-dasharray="5 4"><rect x="14" y="112" width="112" height="64" rx="8" stroke="${C.blue}"/><rect x="154" y="112" width="112" height="64" rx="8" stroke="${C.green}"/><rect x="294" y="112" width="112" height="64" rx="8" stroke="${C.amber}"/></g>
<g text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:600"><text x="70" y="140">VM · data A</text><text x="210" y="140">VM · data B</text><text x="350" y="140">VM · data C</text></g>
<g text-anchor="middle" font-size="16" fill="var(--text-dim)" style="font-weight:400"><text x="70" y="164">แยกเชิงตรรกะ</text><text x="210" y="164">แยกเชิงตรรกะ</text><text x="350" y="164">แยกเชิงตรรกะ</text></g>
<g text-anchor="middle" font-size="17" fill="${C.red}" style="font-weight:700"><text x="140" y="150">✕</text><text x="280" y="150">✕</text></g>
<g stroke="var(--text-dim)" stroke-width="1.5"><line x1="70" y1="176" x2="70" y2="196"/><line x1="210" y1="176" x2="210" y2="196"/><line x1="350" y1="176" x2="350" y2="196"/></g>
<rect x="14" y="196" width="392" height="40" rx="8" fill="var(--panel)" stroke="var(--text-dim)" stroke-width="1.5"/>
<text x="210" y="221" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:600">Hypervisor · การจัดสรร · การควบคุมการเข้าถึง</text>
<g stroke="var(--text-dim)" stroke-width="1.5"><line x1="70" y1="236" x2="70" y2="252"/><line x1="210" y1="236" x2="210" y2="252"/><line x1="350" y1="236" x2="350" y2="252"/></g>
<g fill="var(--panel)" stroke="var(--line)" stroke-width="1.5"><rect x="14" y="252" width="112" height="76" rx="8"/><rect x="154" y="252" width="112" height="76" rx="8"/><rect x="294" y="252" width="112" height="76" rx="8"/></g>
${glyph('server', 58, 262, 'var(--text-dim)')}
${glyph('database', 198, 262, 'var(--text-dim)')}
${glyph('network', 338, 262, 'var(--text-dim)')}
<g text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:600"><text x="70" y="314">Compute</text><text x="210" y="314">Storage</text><text x="350" y="314">Network</text></g>
<text x="210" y="356" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:600">พูลทรัพยากรกายภาพที่ใช้ร่วมกันของผู้ให้บริการ</text>
<text x="210" y="376" text-anchor="middle" font-size="16" fill="var(--text-dim)" style="font-weight:400">ลูกค้าเลือกได้ระดับ Region ไม่ใช่เครื่องจริง</text>
</svg>
<figcaption>เส้นจากแต่ละองค์กรลงไปถึงเฉพาะ slot ของตนเอง เครื่องหมาย ✕ คือไม่มีเส้นทางข้าม tenant ฮาร์ดแวร์ใช้ร่วมกันได้ แต่ข้อมูลและสิทธิ์ไม่ได้ใช้ร่วมกัน</figcaption>
</figure>`;

  const elastic = `<div class="re-interactive" data-re-interactive="d4-elasticity-sim">
<p class="re-sim-eyebrow" lang="en">PRECOMPUTED TABLE · RAPID ELASTICITY</p>
<p class="re-sim-title">ความจุคงที่ 3 เครื่อง เทียบกับ Auto-scaling เมื่อ Demand เปลี่ยน</p>
<p class="re-sim-note">ตารางผลที่คำนวณไว้ล่วงหน้า ไม่ใช่ตัวจำลองสด · สมมติฐานเพื่อการสอน ไม่ใช่สูตร sizing จริง: 1 instance รับได้ 100 units · Demand อยู่ระหว่าง 100–1,000 units · ความจุคงที่ = 3 instances (300 units) · Auto-scaling ปรับจำนวน instance ให้ครอบคลุม Demand (ปัดขึ้นเป็นร้อย)</p>

| Demand (units) | Fixed: Demand ÷ ความจุ 300 | Fixed: สถานะ | Auto-scaling: instances · capacity · utilisation |
| ---: | --- | --- | --- |
| 100 | 33% | รองรับได้ แต่จ่ายค่าเครื่องว่าง 2 เครื่อง | 1 · 100 · 100% |
| 250 | 83% | รองรับได้ | 3 · 300 · 83% |
| 300 | 100% | เต็มพอดี ไม่มีช่องว่างเหลือ | 3 · 300 · 100% |
| 450 | 150% | **Demand เกินความจุ** 150 units ไม่ได้รับบริการ | 5 · 500 · 90% |
| 700 | 233% | **Demand เกินความจุ** 400 units ไม่ได้รับบริการ | 7 · 700 · 100% |
| 1,000 | 333% | **Demand เกินความจุ** 700 units ไม่ได้รับบริการ | 10 · 1,000 · 100% |

<p class="re-sim-note">อ่านตารางแบบนี้: เมื่อ Demand เกิน 300 ฝั่งความจุคงที่เริ่มทิ้งงาน ส่วนฝั่ง Auto-scaling เพิ่ม instance ตามจริง และเมื่อ Demand ลดลงก็คืนเครื่องเพื่อไม่จ่ายค่าความจุที่ไม่ได้ใช้ ระบบจริงมักตั้ง headroom และ cooldown จึงไม่วิ่งที่ 100% ตลอด</p>
</div>`;

  const vertical = `<svg id="d4-scale-vertical" viewBox="0 0 340 268" role="img" aria-label="Vertical scaling หรือ scale up และ scale down: เครื่องเดิมหนึ่งเครื่องถูกปรับขนาดจาก 2 vCPU 4 GB เป็น 8 vCPU 32 GB จำนวนเครื่องยังเป็นหนึ่ง" style="display:block;width:100%;max-width:400px;height:auto;margin:0 auto">
<text x="170" y="24" text-anchor="middle" font-size="17" fill="var(--text)" style="font-weight:700">Scale up / down</text>
<text x="170" y="48" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">ปรับทรัพยากรภายในเครื่องเดิม</text>
<rect x="34" y="146" width="92" height="52" rx="8" fill="var(--panel)" stroke="var(--text-dim)" stroke-width="2"/>
<g stroke="var(--text-dim)" stroke-width="1.5"><line x1="46" y1="164" x2="114" y2="164"/><line x1="46" y1="180" x2="114" y2="180"/></g>
<text x="80" y="222" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:600">2 vCPU · 4 GB</text>
<line x1="138" y1="172" x2="182" y2="172" stroke="${C.blue}" stroke-width="2.5"/>
<polygon points="194,172 182,166 182,178" fill="${C.blue}"/>
<text x="164" y="160" text-anchor="middle" font-size="15" fill="${C.blue}" style="font-weight:600">resize</text>
<rect x="204" y="74" width="110" height="124" rx="10" fill="var(--panel)" stroke="${C.blue}" stroke-width="2.5"/>
<g stroke="${C.blue}" stroke-width="1.5"><line x1="218" y1="96" x2="300" y2="96"/><line x1="218" y1="116" x2="300" y2="116"/><line x1="218" y1="136" x2="300" y2="136"/><line x1="218" y1="156" x2="300" y2="156"/><line x1="218" y1="176" x2="300" y2="176"/></g>
<text x="259" y="222" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:600">8 vCPU · 32 GB</text>
<text x="170" y="254" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">จำนวนเครื่องยังเป็น 1 เครื่อง</text>
</svg>`;

  const horizontal = `<svg id="d4-scale-horizontal" viewBox="0 0 340 268" role="img" aria-label="Horizontal scaling หรือ scale out และ scale in: load balancer กระจายงานไปยัง VM ขนาดเท่ากัน จาก 1 เครื่องเพิ่มเป็น 3 เครื่อง โดย VM 2 และ VM 3 เป็นเครื่องที่เพิ่มเข้ามา" style="display:block;width:100%;max-width:400px;height:auto;margin:0 auto">
<text x="170" y="24" text-anchor="middle" font-size="17" fill="var(--text)" style="font-weight:700">Scale out / in</text>
<text x="170" y="48" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">ปรับจำนวนเครื่องที่ทำงานร่วมกัน</text>
<rect x="18" y="142" width="96" height="52" rx="8" fill="var(--panel)" stroke="var(--text-dim)" stroke-width="2"/>
<text x="66" y="166" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:700">Load</text>
<text x="66" y="185" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:700">balancer</text>
<g stroke="${C.blue}" stroke-width="2"><line x1="114" y1="168" x2="200" y2="92"/><line x1="114" y1="168" x2="200" y2="148"/><line x1="114" y1="168" x2="200" y2="204"/></g>
<rect x="204" y="70" width="110" height="44" rx="8" fill="var(--panel)" stroke="var(--text-dim)" stroke-width="2"/>
<rect x="204" y="126" width="110" height="44" rx="8" fill="var(--panel)" stroke="${C.blue}" stroke-width="2" stroke-dasharray="6 4"/>
<rect x="204" y="182" width="110" height="44" rx="8" fill="var(--panel)" stroke="${C.blue}" stroke-width="2" stroke-dasharray="6 4"/>
<g text-anchor="middle" font-size="15" style="font-weight:600"><text x="259" y="97" fill="var(--text)">VM 1</text><text x="259" y="153" fill="${C.blue}">VM 2 · เพิ่ม</text><text x="259" y="209" fill="${C.blue}">VM 3 · เพิ่ม</text></g>
<text x="170" y="254" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">ขนาดเครื่องเท่าเดิม จำนวนเปลี่ยน</text>
</svg>`;

  return [
    h3('topic-4-3-cloud-characteristics', '4.3.1 Cloud Computing Foundations &amp; 5 Characteristics: คุณลักษณะสำคัญ 5 ประการ'),
    '',
    '**Cloud computing** คือการส่งมอบทรัพยากรและบริการประมวลผล เช่น compute, storage, network และแอปพลิเคชัน ผ่านเครือข่าย (มักเป็นอินเทอร์เน็ต) ในเวลาและสถานที่ที่ต้องการ ผู้ใช้ไม่ต้องเป็นเจ้าของหรือดูแลฮาร์ดแวร์ทั้งหมดเอง',
    '',
    'มาตรฐาน **NIST SP 800-145** อธิบาย cloud ว่าเป็นโมเดลที่ให้เข้าถึงพูลทรัพยากรที่ตั้งค่าได้ผ่านเครือข่ายตามต้องการ และจัดสรรหรือคืนทรัพยากรได้รวดเร็วโดยแทบไม่ต้องให้ผู้ให้บริการเข้ามาดำเนินการ ระบบที่จะนับเป็น cloud ตามนิยามนี้ต้องมี **คุณลักษณะจำเป็นครบทั้ง 5 ประการ** ข้อใดข้อหนึ่งเพียงลำพังยังไม่พอ',
    '',
    'ทำไมต้องรู้ครบทั้งห้าข้อ: เพราะใช้แยก cloud ออกจากระบบที่ดูคล้ายกัน เช่น ศูนย์ข้อมูลที่ใช้ virtualization แต่ผู้ใช้ต้องเปิด ticket แล้วรอเจ้าหน้าที่สร้าง VM ให้หลายวัน ระบบนั้นมีการรวมทรัพยากร (Resource Pooling) แต่ขาด On-Demand Self-Service และ Rapid Elasticity จึงยังไม่ใช่ cloud ตามนิยามนี้ อ่านแต่ละข้อด้านล่างโดยดูว่ามัน **ตอบคำถามอะไร** แล้วจะแยกข้อที่คล้ายกันได้ง่ายขึ้น',
    '',
    h4plain('ห้าคุณลักษณะจำเป็น (Five Essential Characteristics)', 'var(--space-xl)'),
    '',
    char('mouse-pointer-click', C.blue, 'On-Demand Self-Service', 'การบริการตนเองตามความต้องการ',
      'ผู้ใช้ร้องขอ จัดสรร และปรับทรัพยากร เช่น เวลาเซิร์ฟเวอร์หรือพื้นที่จัดเก็บ ได้ด้วยตนเองผ่าน portal หรือ API โดยไม่ต้องรอให้เจ้าหน้าที่ของผู้ให้บริการดำเนินการให้',
      'นักพัฒนาสร้าง VM ผ่าน portal ตอนตีสองได้ทันทีด้วยบัญชีที่มีสิทธิ์และวิธีชำระเงิน',
      'คำถามว่า <em>ใครเป็นคนกด</em> และ <em>ต้องรอคนอื่นหรือไม่</em> ชี้ไปที่ข้อนี้ ส่วนการวัดว่าใช้ไปเท่าไรคือ Measured Service'),
    char('globe', C.blue, 'Broad Network Access', 'การเข้าถึงผ่านเครือข่ายอย่างกว้างขวาง',
      'บริการเข้าถึงได้ผ่านเครือข่ายด้วยกลไกและมาตรฐานทั่วไป รองรับอุปกรณ์หลากหลาย เช่น แล็ปท็อป สมาร์ตโฟน แท็บเล็ต และเวิร์กสเตชัน',
      'พนักงานเปิดแอป SaaS เดียวกันจากโน้ตบุ๊กในออฟฟิศและจากมือถือระหว่างเดินทาง',
      'ข้อนี้พูดถึง <em>ช่องทางเข้าถึง</em> ไม่ได้รับประกันความปลอดภัยของช่องทาง การเข้ารหัสและการยืนยันตัวตนยังต้องตั้งค่าแยก'),
    char('server', C.blue, 'Resource Pooling', 'การรวมทรัพยากรเป็นพูลกลาง',
      'ผู้ให้บริการรวมฮาร์ดแวร์ พื้นที่จัดเก็บ และเครือข่ายเป็นพูลเพื่อให้บริการลูกค้าหลายรายพร้อมกันแบบ <strong>Multi-Tenancy</strong> โดยมีการแยกเชิงตรรกะ (logical isolation) ทรัพยากรถูกจัดสรรและเรียกคืนแบบไดนามิก ลูกค้ามักไม่รู้หรือควบคุมตำแหน่งกายภาพที่แน่นอนของเซิร์ฟเวอร์ แต่เลือกตำแหน่งได้ในระดับนามธรรม เช่น ประเทศหรือ Region',
      'VM ของลูกค้าหลายองค์กรรันบน physical host ชุดเดียวกัน แต่ hypervisor แยก virtual disk และ network policy ของแต่ละรายออกจากกัน',
      'Resource Pooling ตอบว่า <em>ใช้ทรัพยากรร่วมกันอย่างไร</em> ส่วน Rapid Elasticity ตอบว่า <em>ขยายหรือหดได้เร็วแค่ไหน</em> และฮาร์ดแวร์ที่ใช้ร่วมกันไม่ได้แปลว่าเข้าถึงข้อมูลของกันได้'),
    char('scaling', C.blue, 'Rapid Elasticity', 'ความยืดหยุ่นที่รวดเร็ว',
      'จัดสรรและคืนทรัพยากรได้อย่างรวดเร็วให้สอดคล้องกับความต้องการจริง ทั้งขยาย (Scale Up / Scale Out) และลดขนาด (Scale Down / Scale In) NIST ระบุว่าการปรับนี้ <strong>เป็นอัตโนมัติในบางกรณี</strong> ไม่ใช่ทุกกรณี ในมุมผู้ใช้ ทรัพยากรที่ขอได้จึงดูเหมือนไม่จำกัด',
      'ร้านค้าออนไลน์เพิ่ม VM จาก 2 เป็น 10 เครื่องช่วง Flash Sale แล้วลดกลับเหลือ 2 เครื่องหลังจบโปรโมชัน',
      'การปรับด้วยมือผ่าน portal ก็แสดง Elasticity ได้ หากจัดสรรและคืนได้เร็วตามความต้องการ Auto-scaling เป็นวิธีที่พบบ่อย แต่ไม่ใช่เงื่อนไขบังคับ'),
    char('gauge', C.blue, 'Measured Service', 'บริการที่วัดปริมาณได้',
      'ระบบมีมิเตอร์วัดการใช้ทรัพยากรในระดับที่เหมาะกับบริการ เช่น ปริมาณการประมวลผล พื้นที่จัดเก็บ ปริมาณข้อมูลรับส่ง หรือจำนวนบัญชีผู้ใช้ การใช้งานจึง <strong>ตรวจวัด ควบคุม และรายงานได้</strong> อย่างโปร่งใสทั้งฝั่งผู้ให้บริการและลูกค้า',
      'Dashboard แสดงชั่วโมงประมวลผลและพื้นที่จัดเก็บของแต่ละแผนก เพื่อคิดค่าบริการตามการใช้งานจริง (<strong>Pay-as-you-go</strong>) หรือ chargeback ภายในองค์กร',
      'การคิดเงินตามการใช้งานเป็นผลที่พบบ่อยของการวัด แต่ไม่ใช่รูปแบบราคาเดียว บางบริการคิดแบบ subscription, reserved หรือ committed use โดยยังวัดการใช้งานอยู่'),
    '',
    h4plain('Resource Pooling: ใช้ฮาร์ดแวร์ร่วมกัน แต่ไม่ใช้ข้อมูลร่วมกัน', 'var(--space-xl)'),
    '',
    'ภาพนี้แยกสองชั้นที่มักถูกรวมกันในความเข้าใจผิด ชั้นล่างคือ **ทรัพยากรกายภาพที่ใช้ร่วมกัน** ชั้นบนคือ **tenant ที่ถูกแยกเชิงตรรกะ** ตัวกลางที่ทำให้ทั้งสองอยู่ร่วมกันได้คือ hypervisor การจัดสรรทรัพยากร และการควบคุมการเข้าถึง',
    '',
    pooling,
    '',
    'Multi-tenancy จึงต้องมี control ที่กันไม่ให้ tenant หนึ่งเข้าถึงข้อมูลของอีก tenant ความรับผิดชอบนี้ไม่ได้อยู่ฝ่ายเดียว ผู้ให้บริการแยก tenant ในชั้นที่ตนบริหาร ส่วนลูกค้าต้องตั้งสิทธิ์ IAM และการแชร์ข้อมูลของตนไม่ให้เปิดกว้างเกินจำเป็น',
    '',
    aside('ส่วนเสริม · Hypervisor สองแบบ และ Container', '<strong>Type 1 (bare-metal)</strong> hypervisor ติดตั้งบนฮาร์ดแวร์โดยตรง ไม่มี OS อื่นคั่น จึงเป็นแบบที่ศูนย์ข้อมูลและผู้ให้บริการคลาวด์ใช้ ส่วน <strong>Type 2 (hosted)</strong> รันเป็นโปรแกรมบน OS ของเครื่อง เช่น VM บนโน้ตบุ๊กสำหรับทดสอบ ความต่างนี้มีผลต่อความปลอดภัย เพราะ Type 2 สืบทอดช่องโหว่ของ host OS ด้วย · <strong>Container</strong> เบากว่า VM เพราะไม่มี guest OS ของตัวเอง ทุก container บน host เดียวกัน <strong>ใช้ kernel ร่วมกัน</strong> และถูกแยกด้วยกลไกของ OS (เช่น namespaces และ cgroups บน Linux) การแยกจึงบางกว่า VM ช่องโหว่ใน kernel อาจกระทบทุก container บนเครื่องนั้น'),
    '',
    h4plain('Rapid Elasticity: เมื่อความจุคงที่ไม่ทัน Demand', 'var(--space-xl)'),
    '',
    'อ่านตารางจาก Demand น้อยไปมาก แล้วดูว่าความจุคงที่เริ่มรับไม่ไหวที่จุดใด ขณะที่ Auto-scaling ปรับจำนวน instance ตาม Demand ทั้งขาขึ้นและขาลง',
    '',
    elastic,
    '',
    h4plain('Vertical vs. Horizontal Scaling', 'var(--space-xl)'),
    '',
    'การขยายระบบทำได้สองแนวทาง ภาพ Scale up เพิ่มพลังให้เครื่องเดิม ภาพ Scale out เพิ่มจำนวนเครื่องที่ทำงานร่วมกัน',
    '',
    `<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">`,
    sideBySide([vertical, horizontal], 280),
    `<figcaption>Vertical scaling (scale up) เปลี่ยนขนาด instance · Horizontal scaling (scale out) เปลี่ยนจำนวน instance หลัง load balancer เส้นประคือเครื่องที่เพิ่มเข้ามาเมื่อ scale out และถูกคืนเมื่อ scale in</figcaption>`,
    '</figure>',
    '',
    '| ประเด็น | Vertical (Scale Up / Down) | Horizontal (Scale Out / In) |',
    '| --- | --- | --- |',
    '| สิ่งที่เปลี่ยน | CPU, RAM หรือขนาดของ instance เดิม | จำนวน instance ที่รับงานร่วมกัน |',
    '| ขีดจำกัด | ชนเพดานขนาดเครื่องใหญ่สุดที่บริการมี และการเปลี่ยนขนาดอาจต้องหยุดเครื่องชั่วคราวในบางบริการ | แอปต้องออกแบบให้รันหลายสำเนาได้ และต้องมีตัวกระจายงาน เช่น load balancer |',
    '| คำในโจทย์ | "bigger server", "more memory" | "add servers", "auto scaling group", "more instances" |',
    '',
    note('alert-triangle', C.amber, '<strong>Scalability ไม่ใช่คำเดียวกับ Elasticity</strong> — Scalability คือความสามารถรองรับงานที่ใหญ่ขึ้น ส่วน Elasticity คือการปรับทรัพยากรขึ้นและลงตาม Demand อย่างรวดเร็ว ระบบที่ขยายได้แต่ไม่คืนทรัพยากรเมื่อ Demand ลดลง ยังขาดครึ่งหนึ่งของ Elasticity'),
    '',
    h4('graduation-cap', C.blue, 'แยกคู่ที่ข้อสอบชอบสลับ', 'var(--space-xl)'),
    '',
    '| ถ้าโจทย์เน้นว่า... | ตอบ | ไม่ใช่ |',
    '| --- | --- | --- |',
    '| ผู้ใช้ขอทรัพยากรเองโดยไม่ต้องรอเจ้าหน้าที่ | On-Demand Self-Service | Measured Service ซึ่งพูดถึงการวัดการใช้ |',
    '| มีมิเตอร์ รายงานการใช้ หรือคิดเงินตามการใช้ | Measured Service | On-Demand Self-Service ซึ่งพูดถึงการขอเอง |',
    '| หลายลูกค้าใช้ฮาร์ดแวร์ชุดเดียวกันแบบแยกเชิงตรรกะ | Resource Pooling | Rapid Elasticity ซึ่งพูดถึงการขยายหรือหด |',
    '| ทรัพยากรเพิ่มหรือลดเร็วตาม traffic | Rapid Elasticity | Resource Pooling ซึ่งพูดถึงการใช้ร่วมกัน |',
    '| เข้าถึงบริการจากหลายอุปกรณ์ผ่านเครือข่าย | Broad Network Access | On-Demand Self-Service |',
    '',
    quiz('d4-431-check', '4.3.1 — Cloud Characteristics Check', [
      { id: 'd4-431-pooling', correct: 'pooling',
        en: 'A provider runs virtual machines for many customer organizations on the same physical hosts, while hypervisor and access controls keep each customer&#39;s workloads and data logically separate.',
        enQ: 'Which essential characteristic does this BEST describe?',
        th: 'ผู้ให้บริการรัน VM ของลูกค้าหลายองค์กรบน physical host ชุดเดียวกัน โดยมี hypervisor และ access control แยก workload และข้อมูลของลูกค้าแต่ละรายออกจากกันเชิงตรรกะ',
        thQ: 'คุณลักษณะจำเป็นข้อใดอธิบายสถานการณ์นี้ได้ดีที่สุด?',
        options: [
          { id: 'elasticity', en: 'Rapid elasticity', th: 'Rapid Elasticity (ความยืดหยุ่นที่รวดเร็ว)' },
          { id: 'pooling', en: 'Resource pooling', th: 'Resource Pooling (การรวมทรัพยากรเป็นพูลกลาง)' },
          { id: 'network', en: 'Broad network access', th: 'Broad Network Access (การเข้าถึงผ่านเครือข่ายอย่างกว้างขวาง)' },
          { id: 'measured', en: 'Measured service', th: 'Measured Service (บริการที่วัดปริมาณได้)' }
        ],
        why: 'Resource Pooling คือการรวมทรัพยากรกายภาพเพื่อให้บริการลูกค้าหลายรายแบบ Multi-Tenancy โดยแยกกันเชิงตรรกะ ซึ่งตรงกับโจทย์ Rapid Elasticity พูดถึงการขยายหรือลดทรัพยากรตาม Demand ซึ่งโจทย์ไม่ได้กล่าวถึง Broad Network Access พูดถึงการเข้าถึงจากหลายอุปกรณ์ และ Measured Service พูดถึงการวัดและรายงานการใช้งาน' },
      { id: 'd4-431-ondemand', correct: 'ondemand',
        en: 'At 2 a.m., a developer creates two virtual machines through the provider&#39;s web portal using an approved account, without opening a ticket or contacting provider staff.',
        enQ: 'Which characteristic is MOST directly demonstrated?',
        th: 'เวลาตีสอง นักพัฒนาสร้าง VM สองเครื่องผ่านเว็บ portal ของผู้ให้บริการด้วยบัญชีที่ได้รับอนุมัติ โดยไม่ต้องเปิด ticket หรือติดต่อเจ้าหน้าที่ของผู้ให้บริการ',
        thQ: 'คุณลักษณะใดแสดงออกมาโดยตรงมากที่สุด?',
        options: [
          { id: 'measured', en: 'Measured service', th: 'Measured Service (บริการที่วัดปริมาณได้)' },
          { id: 'elasticity', en: 'Rapid elasticity', th: 'Rapid Elasticity (ความยืดหยุ่นที่รวดเร็ว)' },
          { id: 'pooling', en: 'Resource pooling', th: 'Resource Pooling (การรวมทรัพยากรเป็นพูลกลาง)' },
          { id: 'ondemand', en: 'On-demand self-service', th: 'On-Demand Self-Service (การบริการตนเองตามความต้องการ)' }
        ],
        why: 'จุดตัดสินคือผู้ใช้จัดสรรทรัพยากรได้เองทันทีโดยไม่ต้องให้เจ้าหน้าที่ของผู้ให้บริการเข้ามาดำเนินการ ซึ่งคือ On-Demand Self-Service แม้ VM ที่สร้างจะถูกวัดการใช้งาน (Measured Service) และมาจากพูลร่วม (Resource Pooling) แต่โจทย์เน้นการขอเอง ส่วน Rapid Elasticity ต้องมีการปรับขยายหรือลดตาม Demand ซึ่งไม่ได้เป็นประเด็นหลักที่นี่' }
    ])
  ].join('\n');
}

// ---------- Topic 4.3.2 ----------
function stackColumn(name, sub, cells, note = '', dashed = false) {
  // cells: [label, owner] owner: 'C' customer, 'P' provider, 'S' provider with service-specific customer choices
  let boundaryDrawn = false;
  const cellHtml = cells.map(([label, owner]) => {
    const isP = owner !== 'C';
    const top = isP && !boundaryDrawn ? 'border-top:3px solid var(--text);' : '';
    if (isP) boundaryDrawn = true;
    const style = owner === 'C'
      ? 'background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);'
      : owner === 'S' ? 'background:var(--gold-bg);border-left:4px solid var(--re-viz-amber);' : 'background:var(--panel-2);border-left:4px solid var(--line);';
    const tag = owner === 'C' ? 'Customer' : owner === 'S' ? 'Provider · มีตัวเลือกของลูกค้า' : 'Provider';
    const tagColor = owner === 'C' ? 'var(--re-viz-blue)' : owner === 'S' ? 'var(--re-viz-amber)' : 'var(--text-dim)';
    return `<div style="${style}${top}min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">${label}</span><span style="display:block;font-size:0.8125rem;color:${tagColor}">${tag}</span></div>`;
  }).join('');
  return `<div style="flex:1 1 150px;min-width:0;${dashed ? 'padding-left:var(--space-sm);border-left:2px dashed var(--line);' : ''}"><p style="margin:0;font-weight:700;font-size:1.0625rem">${name}</p><p style="margin:0 0 var(--space-xs);min-height:46px;font-size:0.8125rem;line-height:1.45;color:var(--text-dim)">${sub}</p>${cellHtml}${note ? `<p style="margin:var(--space-xs) 0 0;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">${note}</p>` : ''}</div>`;
}

function topic2() {
  const L = ['Data settings', 'IAM settings', 'App / function code', 'Runtime · middleware', 'Guest OS', 'Virtualization', 'Hardware · network', 'Datacenter'];
  const col = (owners) => L.map((l, i) => [l, owners[i]]);
  const stack = `<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
<p style="margin:0 0 var(--space-sm);font-size:0.875rem;color:var(--text-dim)"><span style="display:inline-block;width:14px;height:14px;vertical-align:-2px;background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);margin-right:6px"></span>Customer ดูแลและตัดสินใจ <span style="display:inline-block;width:14px;height:14px;vertical-align:-2px;background:var(--panel-2);border-left:4px solid var(--line);margin:0 6px 0 14px"></span>Provider ดูแล <span style="display:inline-block;width:14px;height:14px;vertical-align:-2px;background:var(--gold-bg);border-left:4px solid var(--re-viz-amber);margin:0 6px 0 14px"></span>Provider ดูแล แต่ลูกค้ามีตัวเลือกที่ต้องจัดการ · เส้นทึบหนา = ขอบเขตการบริหาร</p>
<div style="display:flex;flex-wrap:wrap;gap:var(--space-sm)">
${stackColumn('IaaS', 'เช่าโครงสร้างพื้นฐานเสมือน แล้วบริหาร OS ขึ้นไปเอง', col(['C', 'C', 'C', 'C', 'C', 'P', 'P', 'P']))}
${stackColumn('PaaS', 'Deploy โค้ดบนแพลตฟอร์มที่ผู้ให้บริการดูแล', col(['C', 'C', 'C', 'S', 'P', 'P', 'P', 'P']), 'Runtime: บางบริการให้ลูกค้าเลือกเวอร์ชันแพลตฟอร์มและการอัปเดต')}
${stackColumn('SaaS', 'ใช้ซอฟต์แวร์สำเร็จรูปที่ผู้ให้บริการบริหารทั้งชุด', col(['C', 'C', 'P', 'P', 'P', 'P', 'P', 'P']), 'App: ลูกค้ายังตั้งค่าที่แอปเปิดให้ปรับ เช่น นโยบายแชร์')}
${stackColumn('FaaS', 'รันฟังก์ชันเมื่อมีเหตุการณ์ · แนวทางเพิ่มเติม ไม่ใช่โมเดลใน NIST', col(['C', 'C', 'C', 'S', 'P', 'P', 'P', 'P']), 'Runtime: ลูกค้าเลือก runtime ที่รองรับ และตั้ง memory, timeout, trigger', true)}
</div>
<figcaption>ทั้งสี่คอลัมน์ใช้แปดชั้นเดียวกันในลำดับเดียวกัน เส้นขอบเขตเลื่อนขึ้นจาก IaaS ไป PaaS และ SaaS ส่วน FaaS แยกด้วยเส้นประ เพราะลูกค้ายังเขียนและดูแลโค้ดฟังก์ชันเอง FaaS จึงไม่ใช่ SaaS ที่ถูกบริหารมากขึ้น แผนภาพเป็นภาพรวมเพื่อการสอน ขอบเขตจริงขึ้นกับบริการและข้อตกลง</figcaption>
</figure>`;

  const faasFlow = `<svg id="d4-faas-flow" viewBox="0 0 340 200" role="img" aria-label="ลำดับ FaaS: Event คือการอัปโหลด photo.jpg ไปยัง storage ทริกเกอร์ Function ชื่อ make-thumbnail ซึ่งผู้ให้บริการรันและ scale ให้ จากนั้นได้ Result คือ thumbs/photo.jpg ถูกบันทึกลง storage" style="display:block;width:100%;max-width:520px;height:auto;margin:0 auto">
<text x="170" y="20" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">Provider จัดสภาพแวดล้อมรันและการ scale</text>
<g fill="var(--panel)" stroke-width="2"><rect x="4" y="36" width="96" height="104" rx="10" stroke="${C.amber}"/><rect x="122" y="36" width="96" height="104" rx="10" stroke="${C.blue}"/><rect x="240" y="36" width="96" height="104" rx="10" stroke="${C.green}"/></g>
${glyph('zap', 40, 46, C.amber)}
${glyph('code', 158, 46, C.blue)}
${glyph('database', 276, 46, C.green)}
<g text-anchor="middle" font-size="16" style="font-weight:700"><text x="52" y="94" fill="var(--text)">Event</text><text x="170" y="94" fill="var(--text)">Function</text><text x="288" y="94" fill="var(--text)">Result</text></g>
<g text-anchor="middle" font-size="14" fill="var(--text-dim)" style="font-weight:400"><text x="52" y="116">upload</text><text x="52" y="132">photo.jpg</text><text x="170" y="116">make-</text><text x="170" y="132">thumbnail</text><text x="288" y="116">thumbs/</text><text x="288" y="132">photo.jpg</text></g>
<g stroke="var(--text-dim)" stroke-width="2.5"><line x1="100" y1="84" x2="110" y2="84"/><line x1="218" y1="84" x2="228" y2="84"/></g>
<g fill="var(--text-dim)"><polygon points="121,84 110,78 110,90"/><polygon points="239,84 228,78 228,90"/></g>
<text x="170" y="164" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:600">Customer: โค้ด · trigger · สิทธิ์ · ข้อมูล</text>
<text x="170" y="189" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">ไม่มีเหตุการณ์ ก็ไม่มีการรันฟังก์ชัน</text>
</svg>`;

  const faasTrace = ['SYNTHETIC TRACE — teaching example, not a real provider log', '[event]    object created: uploads/photo.jpg (2.4 MB)', '[trigger]  storage notification → function make-thumbnail', '[platform] provider allocates an execution environment', '[function] read uploads/photo.jpg → resize to 320 px', '[function] write thumbs/photo.jpg (38 KB)', '[result]   success · environment may be kept warm or reclaimed'].join('&#10;');
  const faasDemo = `<div class="re-interactive" data-re-interactive="d4-faas-event-sim">
<p class="re-sim-eyebrow" lang="en">STATIC EVENT WALKTHROUGH · FUNCTION AS A SERVICE</p>
<p class="re-sim-title">เมื่อมีไฟล์อัปโหลดหนึ่งครั้ง ฟังก์ชันทำงานอย่างไร</p>
${faasFlow}
<details class="re-self-check"><summary>เปิดดู trace ของการอัปโหลด photo.jpg</summary><div class="re-raw-log" role="region" tabindex="0" aria-label="Synthetic FaaS execution trace"><pre><code>${faasTrace}</code></pre></div><p>อ่าน trace นี้อย่างไร: ลูกค้าเขียนโค้ด resize กำหนด trigger และให้สิทธิ์ฟังก์ชันอ่านโฟลเดอร์ uploads และเขียนโฟลเดอร์ thumbs เท่าที่จำเป็น ส่วนผู้ให้บริการจัดหาเครื่องที่รัน ระบบปฏิบัติการ runtime และการ scale เมื่อมีอัปโหลดพร้อมกันหลายไฟล์</p></details>
<p class="re-sim-note">ข้อจำกัด: เป็นลำดับเหตุการณ์ที่เขียนไว้ล่วงหน้าแบบย่อ ไม่ใช่ตัวจำลองสด ไม่ได้แสดง retry, timeout หรือ cold start และไม่ได้หมายความว่าฟังก์ชันทุกบริการจะลดเหลือศูนย์เมื่อว่าง</p>
</div>`;

  const model = (ic, color, title) => h4(ic, color, title);
  return [
    h3('topic-4-3-service-models', '4.3.2 Cloud Service Models (IaaS, PaaS, SaaS, FaaS): รูปแบบการให้บริการคลาวด์'),
    '',
    'Service model ตอบคำถามว่า **ลูกค้าเช่าอะไร** และ **ลูกค้ายังต้องบริหารชั้นใดเอง** NIST SP 800-145 กำหนดโมเดลบริการไว้สามแบบ คือ IaaS, PaaS และ SaaS ส่วน **FaaS (Serverless)** เป็นแนวทางสมัยใหม่ที่ผู้ให้บริการและเนื้อหาสอบ ISC2 CC 2026 กล่าวถึงเพิ่มเติม ไม่ใช่โมเดลที่สี่ใน NIST',
    '',
    model('server', C.blue, 'IaaS (Infrastructure as a Service) — เช่าโครงสร้างพื้นฐาน'),
    '',
    'จุดประสงค์คือได้ **virtual server, storage และ networking** ที่ควบคุมได้ลึก โดยไม่ต้องดูแลศูนย์ข้อมูลเอง เหมาะเมื่อองค์กรต้องควบคุม OS หรือการตั้งค่าเครือข่ายในระดับสูง',
    '',
    rows([
      ['users', C.blue, '<strong>ลูกค้าดูแล</strong> — ระบบปฏิบัติการ (Guest OS) การติดตั้ง Security Patch มิดเดิลแวร์ แอปพลิเคชัน ข้อมูล การเข้าถึงของผู้ใช้ และการตั้งค่าต่าง ๆ'],
      ['building', C.dim, '<strong>ผู้ให้บริการ (CSP) ดูแล</strong> — ศูนย์ข้อมูล ฮาร์ดแวร์ เครือข่ายกายภาพ และระบบเวอร์ชวลไลเซชัน (Hypervisor)'],
      ['target', C.blue, '<strong>เลือกเมื่อ</strong> — ต้องควบคุม OS ติดตั้งซอฟต์แวร์เฉพาะ หรือย้ายระบบเดิมขึ้นคลาวด์แบบ lift-and-shift โดยยอมรับภาระ patch และ hardening เอง'],
      ['tag', C.dim, '<strong>ตัวอย่าง</strong> — Amazon EC2, Microsoft Azure Virtual Machines, Google Compute Engine (GCE)']
    ]),
    '',
    'จำง่าย ๆ: เช่า infrastructure แล้วบริหาร OS และแอปเอง IaaS จึงเป็นโมเดลที่ลูกค้ามีหน้าที่ด้านความปลอดภัยมากที่สุดในสามโมเดลของ NIST',
    '',
    model('layers', C.blue, 'PaaS (Platform as a Service) — Deploy บนแพลตฟอร์มสำเร็จรูป'),
    '',
    'จุดประสงค์คือให้ทีม **พัฒนา ทดสอบ และ Deploy แอปพลิเคชัน** ได้โดยไม่ต้องจัดการโครงสร้างพื้นฐานด้านล่าง แพลตฟอร์มมีเครื่องมือ framework และ runtime environment ที่จำเป็นมาให้',
    '',
    rows([
      ['users', C.blue, '<strong>ลูกค้าดูแล</strong> — โค้ดแอปพลิเคชัน (Application Code) การ Deploy ความปลอดภัยของแอปและข้อมูล ตัวตนผู้ใช้ และการตั้งค่าที่ตนควบคุม'],
      ['building', C.dim, '<strong>ผู้ให้บริการดูแล</strong> — ฮาร์ดแวร์ เครือข่าย ระบบปฏิบัติการ runtime มิดเดิลแวร์ และการอัปเดตแพลตฟอร์ม'],
      ['target', C.blue, '<strong>เลือกเมื่อ</strong> — ทีมต้องการโฟกัสที่โค้ดและ deploy ได้เร็ว ไม่อยากดูแล OS และ runtime โดยยอมรับว่าควบคุมแพลตฟอร์มได้น้อยลงและต้องทำตามข้อจำกัดของแพลตฟอร์ม'],
      ['tag', C.dim, '<strong>ตัวอย่าง</strong> — AWS Elastic Beanstalk, Google App Engine, Microsoft Azure App Service']
    ]),
    '',
    note('alert-triangle', C.amber, '<strong>รายละเอียดขึ้นกับบริการ</strong> — ใน AWS Elastic Beanstalk ลูกค้ายังต้องเลือกเวอร์ชันแพลตฟอร์มที่รองรับ ตั้งค่าว่าจะรับการอัปเดตแพลตฟอร์มแบบใด และย้ายไป platform branch ใหม่เมื่อ branch เดิมถูกเลิกสนับสนุน PaaS จึงไม่ได้แปลว่าลูกค้าไม่ต้องตัดสินใจเรื่อง runtime เลย'),
    '',
    model('app-window', C.blue, 'SaaS (Software as a Service) — ใช้ซอฟต์แวร์สำเร็จรูป'),
    '',
    'จุดประสงค์คือ **ใช้แอปพลิเคชันที่พร้อมใช้งานทันที** ผ่านเว็บเบราว์เซอร์หรือแอป ผู้ให้บริการบริหารทุกชั้นตั้งแต่ฮาร์ดแวร์ ระบบปฏิบัติการ จนถึงตัวแอปพลิเคชัน รวมถึงการบำรุงรักษา อัปเดต และ patch',
    '',
    rows([
      ['users', C.blue, '<strong>ลูกค้าดูแล</strong> — ข้อมูลของตนเอง การจัดการสิทธิ์การเข้าถึงของผู้ใช้ (User Access Management) นโยบายและการตั้งค่าที่แอปเปิดให้ปรับ และการปฏิบัติตามข้อกำหนดในส่วนของตน'],
      ['building', C.dim, '<strong>ผู้ให้บริการดูแล</strong> — แอปพลิเคชัน แพลตฟอร์ม โครงสร้างพื้นฐาน รวมถึงการบำรุงรักษาและอัปเดต'],
      ['target', C.blue, '<strong>เลือกเมื่อ</strong> — ต้องการฟังก์ชันธุรกิจมาตรฐาน เช่น อีเมล เอกสาร หรือ CRM ที่ใช้ได้ทันที โดยยอมรับว่าปรับแต่งได้เท่าที่แอปเปิดให้'],
      ['tag', C.dim, '<strong>ตัวอย่าง</strong> — Microsoft 365, Google Workspace (Gmail), Salesforce, Dropbox']
    ]),
    '',
    model('zap', C.amber, 'FaaS / Serverless (Function as a Service) — รันโค้ดเมื่อมีเหตุการณ์'),
    '',
    'จุดประสงค์คือรัน **ฟังก์ชันสั้น ๆ ตามเหตุการณ์ (Event-Driven)** เช่น ไฟล์ถูกอัปโหลด มีข้อความเข้าคิว หรือมีคำขอ API โดยลูกค้าไม่ต้องบริหารเซิร์ฟเวอร์โดยตรง เหมาะกับงาน automation และการประมวลผลระยะสั้น',
    '',
    rows([
      ['users', C.blue, '<strong>ลูกค้าดูแล</strong> — โค้ดฟังก์ชันและ dependencies การกำหนด trigger สิทธิ์ของฟังก์ชัน (execution role) secrets และการเข้าถึงข้อมูล รวมถึงการตั้งค่าเฉพาะบริการ เช่น runtime ที่เลือก memory และ timeout'],
      ['building', C.dim, '<strong>ผู้ให้บริการดูแล</strong> — โครงสร้างพื้นฐานแบบ serverless สภาพแวดล้อมรัน (runtime environment) และการ scale'],
      ['target', C.blue, '<strong>เลือกเมื่อ</strong> — งานสั้น ๆ ที่เกิดเป็นช่วง ๆ ตามเหตุการณ์ เช่น ประมวลผลไฟล์ที่อัปโหลดหรือข้อความในคิว โดยยอมรับข้อจำกัดเรื่องเวลารันต่อครั้งและการออกแบบแบบ event-driven'],
      ['tag', C.dim, '<strong>ตัวอย่าง</strong> — AWS Lambda, Google Cloud Functions, Azure Functions']
    ]),
    '',
    note('alert-triangle', C.amber, '<strong>"Serverless" ยังมีเซิร์ฟเวอร์</strong> — หมายถึงลูกค้าไม่ต้องบริหารเซิร์ฟเวอร์เอง หลายแผนรองรับการ scale-to-zero เมื่อว่าง แต่พฤติกรรมนี้ขึ้นกับบริการ แผน และการตั้งค่า เช่น การเปิด always-ready instance, provisioned concurrency หรือ minimum instances ค่าบริการมักผูกกับการใช้งานจริงตามรูปแบบราคาของบริการ ไม่ได้จำกัดเพียงเวลาประมวลผลเสมอไป'),
    '',
    h4plain('เทียบทั้งสี่โมเดลในแปดชั้นเดียวกัน', 'var(--space-xl)'),
    '',
    'อ่านภาพจากบนลงล่าง แต่ละแถวคือชั้นเดียวกันในทุกคอลัมน์ ดูว่าเส้นขอบเขตการบริหารอยู่ที่ชั้นใดของแต่ละโมเดล',
    '',
    stack,
    '',
    'สองแถวบนสุด (Data settings และ IAM settings) เป็นของลูกค้าในทุกโมเดล เพราะหมายถึง **การตัดสินใจและการตั้งค่าที่ลูกค้าควบคุม** เช่น ใครเข้าถึงข้อมูลชุดใดได้ ไม่ได้หมายความว่าลูกค้าบริหารระบบ storage หรือ identity service เอง หัวข้อ 4.3.3 จะขยายประเด็นนี้',
    '',
    h4plain('FaaS ทำงานอย่างไร: Event → Function → Result', 'var(--space-xl)'),
    '',
    faasDemo,
    '',
    '| ถ้าโจทย์เน้นว่า... | โมเดลที่เหมาะ |',
    '| --- | --- |',
    '| เช่า VM และ patch Guest OS เอง | IaaS |',
    '| Deploy แอปโดยไม่ดูแล OS หรือ runtime | PaaS |',
    '| ใช้แอปอีเมลหรือ CRM ผ่านเบราว์เซอร์ | SaaS |',
    '| โค้ดสั้น ๆ รันเมื่อมีเหตุการณ์ ไม่มีเซิร์ฟเวอร์ให้ดูแล | FaaS |',
    '',
    quiz('d4-432-check', '4.3.2 — Service Model Check', [
      { id: 'd4-432-paas', correct: 'paas',
        en: 'A development team must run a continuously available web application built with a common framework. The team will write and maintain the application code but does not want to install, patch, or harden the operating system or runtime.',
        enQ: 'Which service model is the BEST fit?',
        th: 'ทีมพัฒนาต้องรันเว็บแอปพลิเคชันที่ให้บริการต่อเนื่องและสร้างด้วย framework ทั่วไป ทีมจะเขียนและดูแลโค้ดแอปเอง แต่ไม่ต้องการติดตั้ง patch หรือ harden ระบบปฏิบัติการและ runtime',
        thQ: 'Service model ใดเหมาะสมที่สุด?',
        options: [
          { id: 'iaas', en: 'Infrastructure as a Service (IaaS)', th: 'Infrastructure as a Service (IaaS) · บริการโครงสร้างพื้นฐาน' },
          { id: 'saas', en: 'Software as a Service (SaaS)', th: 'Software as a Service (SaaS) · บริการซอฟต์แวร์สำเร็จรูป' },
          { id: 'paas', en: 'Platform as a Service (PaaS)', th: 'Platform as a Service (PaaS) · บริการแพลตฟอร์ม' },
          { id: 'faas', en: 'Function as a Service (FaaS)', th: 'Function as a Service (FaaS) · บริการรันฟังก์ชันตามเหตุการณ์' }
        ],
        why: 'PaaS ให้ทีมเขียนและ Deploy โค้ดของตนบนแพลตฟอร์มที่ผู้ให้บริการดูแล OS และ runtime ให้ จึงตรงกับเว็บแอปที่รันต่อเนื่อง IaaS ทำให้ทีมต้อง patch OS เอง ซึ่งขัดกับเงื่อนไข SaaS เป็นซอฟต์แวร์สำเร็จรูปที่ทีมไม่ได้เขียนโค้ดเอง ส่วน FaaS เหมาะกับฟังก์ชันสั้น ๆ ที่รันตามเหตุการณ์ มากกว่าแอปที่ให้บริการต่อเนื่องบน framework' },
      { id: 'd4-432-faas', correct: 'faas',
        en: 'Each time an image is uploaded to object storage, a short piece of code must create a thumbnail. Uploads are irregular, and the team does not want an application server running between uploads.',
        enQ: 'Which model is the MOST appropriate?',
        th: 'ทุกครั้งที่มีภาพถูกอัปโหลดไปยัง object storage ต้องมีโค้ดสั้น ๆ สร้างภาพย่อ การอัปโหลดเกิดขึ้นไม่สม่ำเสมอ และทีมไม่ต้องการให้มี application server รันค้างไว้ระหว่างการอัปโหลด',
        thQ: 'โมเดลใดเหมาะสมมากที่สุด?',
        options: [
          { id: 'faas', en: 'Function as a Service (FaaS)', th: 'Function as a Service (FaaS) · บริการรันฟังก์ชันตามเหตุการณ์' },
          { id: 'paas', en: 'Platform as a Service (PaaS)', th: 'Platform as a Service (PaaS) · บริการแพลตฟอร์ม' },
          { id: 'iaas', en: 'Infrastructure as a Service (IaaS)', th: 'Infrastructure as a Service (IaaS) · บริการโครงสร้างพื้นฐาน' },
          { id: 'saas', en: 'Software as a Service (SaaS)', th: 'Software as a Service (SaaS) · บริการซอฟต์แวร์สำเร็จรูป' }
        ],
        why: 'งานนี้เป็นโค้ดสั้นที่รันเมื่อมีเหตุการณ์ (การอัปโหลด) และไม่ต้องการเซิร์ฟเวอร์ค้างไว้ จึงตรงกับ FaaS PaaS ช่วยไม่ต้องดูแล OS ก็จริง แต่โดยทั่วไปยังรันแอปค้างไว้รอคำขอ IaaS ต้องดูแล VM และ OS เอง และ SaaS เป็นแอปสำเร็จรูปที่ไม่ได้รันโค้ดของทีม ทั้งนี้ลูกค้ายังรับผิดชอบโค้ด trigger และสิทธิ์ของฟังก์ชันเสมอ' }
    ])
  ].join('\n');
}

// ---------- Topic 4.3.3 ----------
function topic3() {
  const ofIn = `<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
<div style="display:flex;flex-wrap:wrap;gap:var(--space-lg)">
<div style="flex:1 1 280px;min-width:0;border-top:4px solid var(--line);padding-top:var(--space-sm)"><p style="margin:0;display:flex;gap:var(--space-xs);align-items:flex-start">${icon('building', { size: 22, color: C.dim, mt: 3 })}<span><strong>Security OF the Cloud</strong> · ผู้ให้บริการ (CSP)</span></p><ul class="re-rows">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start">${icon('building', { color: C.dim })}<span><strong>Facilities</strong> — ศูนย์ข้อมูล ความปลอดภัยทางกายภาพ ระบบไฟฟ้าและความเย็น</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start">${icon('server', { color: C.dim })}<span><strong>Hardware &amp; core network</strong> — เซิร์ฟเวอร์ อุปกรณ์จัดเก็บ และเครือข่ายแกนหลัก</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start">${icon('layers', { color: C.dim })}<span><strong>Virtualization</strong> — Hypervisor และการแยก tenant ในชั้นที่ผู้ให้บริการบริหาร</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start">${icon('shield', { color: C.dim })}<span><strong>Managed services</strong> — ความปลอดภัยของบริการที่ผู้ให้บริการดำเนินการเอง เช่น ระบบ storage และ IAM service</span></li>
</ul></div>
<div style="flex:1 1 280px;min-width:0;border-top:4px solid var(--re-viz-blue);padding-top:var(--space-sm)"><p style="margin:0;display:flex;gap:var(--space-xs);align-items:flex-start">${icon('users', { size: 22, color: C.blue, mt: 3 })}<span><strong>Security IN the Cloud</strong> · ลูกค้า (Customer)</span></p><ul class="re-rows">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start">${icon('database', { color: C.blue })}<span><strong>Data</strong> — จัดชั้นข้อมูล กำหนดผู้มีสิทธิ์ และเลือกใช้การเข้ารหัสที่บริการเปิดให้</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start">${icon('key', { color: C.blue })}<span><strong>IAM decisions</strong> — บัญชี บทบาท MFA และสิทธิ์ที่ลูกค้ากำหนด</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start">${icon('code', { color: C.blue })}<span><strong>Workloads</strong> — Guest OS (ใน IaaS) แอปพลิเคชัน และโค้ดฟังก์ชันของลูกค้า</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start">${icon('filter', { color: C.blue })}<span><strong>Security configuration</strong> — การตั้งค่าไฟร์วอลล์ security group และการเปิดเผย storage สู่สาธารณะ</span></li>
</ul></div>
</div>
<figcaption>สองคอลัมน์จับคู่กันทีละชั้น ซ้ายคือสิ่งที่ผู้ให้บริการสร้างและดูแล ขวาคือสิ่งที่ลูกค้าวางไว้และตั้งค่าบนนั้น เส้นแบ่งที่แน่นอนขึ้นกับบริการและข้อตกลง ไม่ได้ตายตัวเหมือนกันทุกบริการ</figcaption>
</figure>`;

  const explorerItem = (title, arch, cust, prov, shared, qual) =>
    `<details class="re-self-check"><summary>${title}</summary><p><strong>ภาพสถาปัตยกรรม</strong> — ${arch}</p><p><strong>Customer</strong> — ${cust}</p><p><strong>Provider</strong> — ${prov}</p>${shared ? `<p><strong>ต้องประสานกัน</strong> — ${shared}</p>` : ''}<p><strong>ข้อควรระวัง</strong> — ${qual}</p></details>`;

  const explorer = `<div class="re-interactive" data-re-interactive="d4-responsibility-explorer">
<p class="re-sim-eyebrow" lang="en">MODEL EXPLORER · SHARED RESPONSIBILITY</p>
<p class="re-sim-title">เลือกโมเดลเพื่อดูว่าใครดูแลอะไร</p>
<p class="re-sim-note">ชุดคำอธิบายแบบเปิดดู ไม่ใช่ตัวจำลองสด เปิดได้ทีละรายการหรือพร้อมกันเพื่อเทียบ ปิดเพื่อย่อกลับ ใช้แป้น Tab และ Enter ได้</p>
${explorerItem('On-Premises — องค์กรดูแลเองทุกชั้น', 'ศูนย์ข้อมูลขององค์กรเอง ตั้งแต่อาคารถึงข้อมูล', 'ทุกชั้น: อาคาร ฮาร์ดแวร์ เครือข่าย virtualization OS runtime แอป ข้อมูล และ IAM', 'ไม่มีผู้ให้บริการคลาวด์ (อาจมีผู้ขายฮาร์ดแวร์หรือ colocation ตามสัญญา)', '', 'ควบคุมได้มากที่สุด แต่ภาระและค่าใช้จ่ายดูแลก็มากที่สุด')}
${explorerItem('IaaS — ลูกค้าดูแลตั้งแต่ Guest OS ขึ้นไป', 'VM, virtual network และ storage บนฮาร์ดแวร์ของผู้ให้บริการ', 'Guest OS และ patch มิดเดิลแวร์ แอป ข้อมูล การเข้าถึงของผู้ใช้ และการตั้งค่า', 'ฮาร์ดแวร์ เครือข่ายกายภาพ virtualization และความปลอดภัยของศูนย์ข้อมูล', 'Network security ของ virtual network และ storage encryption — ผู้ให้บริการมีความสามารถให้ ลูกค้าต้องเปิดใช้และตั้งค่าให้ถูก', 'ลูกค้ามีหน้าที่มากที่สุดในสามโมเดลของ NIST')}
${explorerItem('PaaS — ลูกค้าดูแลโค้ดแอปและข้อมูล', 'แพลตฟอร์มพร้อม runtime ที่ลูกค้า Deploy โค้ดขึ้นไป', 'การพัฒนาและ Deploy แอป ความปลอดภัยของแอปและข้อมูล และการตั้งค่าที่ตนควบคุม', 'โครงสร้างพื้นฐาน OS runtime มิดเดิลแวร์ และการอัปเดตแพลตฟอร์ม', 'IAM และ data protection', 'บางบริการให้ลูกค้าเลือกเวอร์ชันแพลตฟอร์ม ตั้งค่าการอัปเดต และย้าย platform branch เมื่อจำเป็น')}
${explorerItem('SaaS — ลูกค้าดูแลข้อมูลและผู้ใช้', 'แอปสำเร็จรูปที่ใช้ผ่านเบราว์เซอร์', 'การจัดการข้อมูล การเข้าถึงของผู้ใช้ นโยบายและการตั้งค่าที่แอปเปิดให้ และการปฏิบัติตามกฎระเบียบในส่วนของตน', 'แอปพลิเคชัน แพลตฟอร์ม และโครงสร้างพื้นฐาน', 'Data security การยืนยันตัวตน และ access control', 'ผู้ให้บริการไม่รู้ว่าพนักงานคนใดลาออก ลูกค้าต้องเพิกถอนสิทธิ์เอง')}
${explorerItem('FaaS — ส่วนขยายเพื่อการสอน (ไม่ใช่โมเดลใน NIST)', 'ฟังก์ชันที่รันเมื่อมีเหตุการณ์บนแพลตฟอร์ม serverless', 'โค้ดฟังก์ชันและ dependencies trigger สิทธิ์ของ execution role secrets และการเข้าถึงข้อมูล', 'โครงสร้างพื้นฐานแบบ serverless runtime environment และการ scale', 'ความปลอดภัยของ application logic และการเชื่อม API', 'ฟังก์ชันที่ได้สิทธิ์กว้างเกินไปเป็นความเสี่ยงของลูกค้า แม้ผู้ให้บริการดูแลเครื่องที่รันให้')}
</div>`;

  return [
    h3('topic-4-3-shared-responsibility', '4.3.3 The Shared Responsibility Model: โมเดลความรับผิดชอบร่วม'),
    '',
    'หัวข้อ 4.3.2 แสดงว่าแต่ละ service model ให้ใครบริหารชั้นใด หัวข้อนี้ใช้คำตอบเดียวกันในมุมความมั่นคงปลอดภัย หลักจำคือ **ชั้นที่ฝ่ายใดบริหาร ฝ่ายนั้นต้องป้องกัน** และสิ่งที่ลูกค้าตัดสินใจเองยังเป็นของลูกค้าเสมอ',
    '',
    note('alert-triangle', C.red, 'ความเข้าใจผิดที่อันตรายที่สุดในระบบคลาวด์คือการคิดว่า <em>"เมื่อย้ายไปคลาวด์แล้ว ผู้ให้บริการจะดูแลความปลอดภัยทั้งหมดให้เรา"</em>'),
    '',
    'ในความเป็นจริง ความมั่นคงปลอดภัยบนคลาวด์เป็นความรับผิดชอบร่วมกันระหว่าง **Cloud Service Provider (CSP)** และ **Customer** ตามหลัก **Shared Responsibility Model** และเส้นแบ่งความรับผิดชอบ **เปลี่ยนไปตาม service model** ที่เลือกใช้',
    '',
    'ทำไมความรับผิดชอบโอนไปไม่หมด? ผู้ให้บริการไม่รู้ว่าข้อมูลชุดใดเป็นความลับ พนักงานคนใดควรเข้าถึงอะไร หรือใครเพิ่งลาออก การตัดสินใจเหล่านี้เป็นของเจ้าของข้อมูลเสมอ ผู้ให้บริการจึงรับผิดชอบได้เฉพาะสิ่งที่ตนควบคุมได้จริง เหตุรั่วไหลบนคลาวด์จำนวนมากจึงเกิดขณะที่บริการทำงานถูกต้องทุกอย่าง แต่ลูกค้าตั้งค่าเปิดกว้างเกินไป เช่น storage ที่เปิดให้ใครก็อ่านได้ หรือบัญชีผู้ดูแลที่ไม่ได้เปิด MFA',
    '',
    h4plain('Security OF the Cloud กับ Security IN the Cloud', 'var(--space-xl)'),
    '',
    ofIn,
    '',
    h4plain('Shared Responsibility Matrix: แปดชั้นสถาปัตยกรรม', 'var(--space-xl)'),
    '',
    'ตารางนี้คงแปดชั้นและสี่คอลัมน์หลักตามต้นฉบับ (On-Premises, IaaS, PaaS, SaaS) และเพิ่มคอลัมน์ FaaS เป็น **ส่วนขยายเพื่อการสอน** อ่านสัญลักษณ์ดังนี้: **C** = Customer ดูแล · **P** = Provider ดูแล · **P†** = Provider ดูแล แต่ลูกค้ามีตัวเลือกเฉพาะบริการที่ต้องจัดการ',
    '',
    '@@matrix',
    '| ชั้นสถาปัตยกรรม | On-Prem | IaaS | PaaS | SaaS | FaaS (ส่วนขยาย) |',
    '| --- | :---: | :---: | :---: | :---: | :---: |',
    '| **Customer-controlled data decisions/<wbr>settings** (การตัดสินใจและตั้งค่าข้อมูลที่ลูกค้าควบคุม) | C | C | C | C | C |',
    '| **Customer-controlled IAM decisions/<wbr>settings** (การตัดสินใจและตั้งค่า IAM ที่ลูกค้าควบคุม) | C | C | C | C | C |',
    '| **Application** (โค้ดและการตั้งค่าแอป หรือโค้ดฟังก์ชัน) | C | C | C | P | C |',
    '| **Runtime &amp; Middleware** (สภาพแวดล้อมรันไทม์) | C | C | P† | P | P† |',
    '| **Operating System** (ระบบปฏิบัติการ) | C | C | P | P | P |',
    '| **Virtualization / Hypervisor** | C | P | P | P | P |',
    '| **Physical Hardware &amp; Network** | C | P | P | P | P |',
    '| **Physical Facilities / Datacenter** | C | P | P | P | P |',
    '',
    'ต้นฉบับระบุ Runtime ของ PaaS เป็น Cloud Provider (CSP) ซึ่งยังถูกต้อง เครื่องหมาย † เพิ่มเพื่อบอกว่าบางบริการ เช่น AWS Elastic Beanstalk ให้ลูกค้าเลือกเวอร์ชันแพลตฟอร์มและนโยบายอัปเดต และใน FaaS ลูกค้าเลือก runtime ที่รองรับ ส่วนช่อง Application ของ SaaS เป็นของผู้ให้บริการ แต่ลูกค้ายังตั้งค่าที่แอปเปิดให้ปรับ',
    '',
    h4plain('ประเด็นที่ต้องประสานร่วมกัน', 'var(--space-xl)'),
    '',
    '| Model | CSP ดูแล | Customer ดูแล | ประเด็นที่ทั้งสองฝ่ายมีบทบาท |',
    '| --- | --- | --- | --- |',
    '| IaaS | Hardware, Networking, Virtualization, Data Center Security | OS, Apps, Middleware, Data, User Access, Configurations | Network Security, Storage Encryption |',
    '| PaaS | Infrastructure, OS, Runtime, Middleware, Platform Updates | Application Development, Deployment, App/Data Security | IAM, Data Protection |',
    '| SaaS | Application, Platform, Infrastructure | Data Management, User Access, Regulatory Compliance | Data Security, Authentication, Access Control |',
    '| FaaS | Serverless Infrastructure, Runtime, Scaling | Function Code, Triggers, Data Access | Application Logic Security, API Integration |',
    '',
    'ช่อง "ทั้งสองฝ่ายมีบทบาท" หมายถึงประเด็นที่ทั้งสองฝ่ายต้องทำส่วนของตน เช่น ผู้ให้บริการมีความสามารถเข้ารหัส storage ให้ แต่ลูกค้าต้องเปิดใช้และจัดการ ไม่ได้หมายความว่าแบ่งหน้าที่เท่ากันทุกบริการ ต้องตรวจเอกสารและข้อตกลงของผู้ให้บริการเสมอ',
    '',
    h4plain('สำรวจทีละโมเดล', 'var(--space-xl)'),
    '',
    explorer,
    '',
    `<div class="reading-callout tip">`,
    `<div class="reading-callout-header">`,
    `<svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
    `<span>ความรับผิดชอบที่ลูกค้ายังคงมี: การตัดสินใจและการตั้งค่าที่ตนควบคุม</span>`,
    `</div>`,
    `<p>ในทุกโมเดล (IaaS, PaaS, SaaS หรือ FaaS) ลูกค้ายังคงรับผิดชอบการตัดสินใจและการตั้งค่าที่ตนควบคุม แต่ผู้ให้บริการยังต้องรักษาความปลอดภัยของบริการจัดเก็บข้อมูลและระบบ IAM ที่ตนบริหาร แถว <em>Data settings</em> และ <em>IAM settings</em> ใน Matrix ด้านบนจึงหมายถึงการตัดสินใจของลูกค้า ไม่ได้หมายความว่าลูกค้าดำเนินบริการ Storage หรือ IAM ทั้งหมดเอง ขอบเขตจริงขึ้นอยู่กับบริการและข้อตกลง:</p>`,
    `<ul>`,
    `<li><strong>Data &amp; Information</strong> — การจัดชั้นข้อมูลและการกำหนดผู้มีสิทธิ์เข้าถึง</li>`,
    `<li><strong>Identity &amp; Access Management</strong> — บัญชี นโยบาย และสิทธิ์ที่ลูกค้าควบคุม</li>`,
    `</ul>`,
    `</div>`,
    '',
    h4('graduation-cap', C.blue, 'อ่านโจทย์แบบผู้สอบ: ใครเป็นผู้รับผิดชอบหลัก', 'var(--space-xl)'),
    '',
    '| เหตุการณ์ | ผู้รับผิดชอบหลัก | เหตุผล |',
    '| --- | --- | --- |',
    '| IaaS VM ไม่ได้ patch Guest OS | Customer (โดยทั่วไป) | Guest OS อยู่ในขอบเขตที่ลูกค้าบริหาร |',
    '| PaaS App มีโค้ดไม่ปลอดภัย เช่น SQL Injection | Customer | โค้ดแอปเป็นของลูกค้า |',
    '| SaaS ผู้ใช้แชร์ข้อมูลอ่อนไหวผิดสิทธิ์ | Customer | ต้องจัดการ access settings และนโยบายการแชร์ |',
    '| FaaS โค้ดฟังก์ชันมีช่องโหว่ หรือ execution role มีสิทธิ์กว้างเกิน | Customer | โค้ดและสิทธิ์ของฟังก์ชันเป็นของลูกค้า |',
    '| เปิด Cloud Storage เป็น public โดยผิดพลาด | Customer | เป็นความรับผิดชอบด้านการตั้งค่า (configuration) |',
    '| Physical server ในศูนย์ข้อมูลเสีย | CSP | ฮาร์ดแวร์อยู่ใน Security OF the Cloud |',
    '',
    quiz('d4-433-check', '4.3.3 — Shared Responsibility Check', [
      { id: 'd4-433-iaas-patch', correct: 'customer-os',
        en: 'A company hosts its customer portal on IaaS virtual machines. A critical vulnerability is announced in the guest operating system running on those machines.',
        enQ: 'Who is PRIMARILY responsible for applying the patch?',
        th: 'บริษัทโฮสต์พอร์ทัลลูกค้าไว้บน VM แบบ IaaS ต่อมามีการประกาศช่องโหว่ร้ายแรงใน Guest OS ที่รันอยู่บนเครื่องเหล่านั้น',
        thQ: 'ฝ่ายใดเป็นผู้รับผิดชอบหลักในการติดตั้ง patch?',
        options: [
          { id: 'provider-hv', en: 'The cloud provider, because it operates the hypervisor beneath the virtual machines', th: 'ผู้ให้บริการคลาวด์ เพราะเป็นผู้ดูแล hypervisor ที่อยู่ใต้ VM' },
          { id: 'customer-os', en: 'The customer, because the guest operating system is inside its management boundary', th: 'ลูกค้า เพราะ Guest OS อยู่ในขอบเขตที่ลูกค้าเป็นผู้บริหาร' },
          { id: 'equal', en: 'Both parties equally, because every IaaS layer is a shared responsibility', th: 'ทั้งสองฝ่ายเท่ากัน เพราะทุกชั้นของ IaaS เป็นความรับผิดชอบร่วม' },
          { id: 'vendor', en: 'The operating system vendor, because it must install patches on customer machines', th: 'ผู้ผลิตระบบปฏิบัติการ เพราะต้องเป็นผู้ติดตั้ง patch บนเครื่องของลูกค้า' }
        ],
        why: 'ใน IaaS ผู้ให้บริการดูแลฮาร์ดแวร์และ hypervisor ส่วน Guest OS รวมถึงการ patch อยู่ในขอบเขตของลูกค้า ตัวเลือกผู้ให้บริการผิดเพราะ hypervisor อยู่คนละชั้นกับ Guest OS ตัวเลือก "เท่ากันทุกชั้น" ผิดเพราะ shared responsibility แบ่งตามชั้น ไม่ได้แบ่งเท่ากัน และผู้ผลิต OS ออก patch ให้ แต่ไม่ได้เป็นผู้ติดตั้งบนเครื่องของลูกค้า' },
      { id: 'd4-433-paas-code', correct: 'customer-code',
        en: 'A penetration test finds that an application hosted on a PaaS platform is vulnerable to SQL injection because of how the development team built its database queries.',
        enQ: 'Which party is responsible for fixing the flaw?',
        th: 'การทดสอบเจาะระบบพบว่าแอปพลิเคชันที่โฮสต์บนแพลตฟอร์ม PaaS มีช่องโหว่ SQL Injection เพราะวิธีที่ทีมพัฒนาเขียนคำสั่งสืบค้นฐานข้อมูล',
        thQ: 'ฝ่ายใดต้องรับผิดชอบแก้ไขช่องโหว่นี้?',
        options: [
          { id: 'provider-runtime', en: 'The provider, because it manages the runtime that executes the code', th: 'ผู้ให้บริการ เพราะเป็นผู้ดูแล runtime ที่ใช้รันโค้ด' },
          { id: 'provider-all', en: 'The provider, because PaaS includes application security by default', th: 'ผู้ให้บริการ เพราะ PaaS รวมความปลอดภัยของแอปพลิเคชันไว้โดยปริยาย' },
          { id: 'auditor', en: 'The penetration tester, because the flaw was found during its test', th: 'ผู้ทดสอบเจาะระบบ เพราะเป็นผู้ค้นพบช่องโหว่ระหว่างการทดสอบ' },
          { id: 'customer-code', en: 'The customer, because the application code belongs to the customer', th: 'ลูกค้า เพราะโค้ดแอปพลิเคชันเป็นของลูกค้า' }
        ],
        why: 'ใน PaaS ลูกค้าดูแลโค้ดแอปพลิเคชันและความปลอดภัยของแอป ช่องโหว่ที่เกิดจากการเขียนคำสั่งสืบค้นจึงเป็นหน้าที่ลูกค้า แม้ผู้ให้บริการดูแล runtime แต่ runtime ไม่ได้แก้ตรรกะในโค้ดของลูกค้า PaaS ไม่ได้รวม application security ให้โดยอัตโนมัติ และผู้ทดสอบมีหน้าที่รายงาน ไม่ใช่เป็นเจ้าของการแก้ไข' },
      { id: 'd4-433-saas-leaver', correct: 'revoke',
        en: 'An employee with access to the organization&#39;s SaaS customer-relationship platform resigns today. The platform is administered through the organization&#39;s own tenant settings.',
        enQ: 'What should the organization do FIRST?',
        th: 'พนักงานที่มีสิทธิ์เข้าถึงแพลตฟอร์ม CRM แบบ SaaS ขององค์กรลาออกวันนี้ แพลตฟอร์มนี้บริหารผ่านการตั้งค่า tenant ขององค์กรเอง',
        thQ: 'องค์กรควรทำสิ่งใดเป็นอันดับแรก?',
        options: [
          { id: 'revoke', en: 'Disable or remove the employee&#39;s access in the organization&#39;s SaaS tenant', th: 'ปิดหรือถอนสิทธิ์ของพนักงานคนนั้นใน SaaS tenant ขององค์กร' },
          { id: 'wait-provider', en: 'Wait for the provider&#39;s next scheduled review of inactive accounts', th: 'รอให้ผู้ให้บริการทบทวนบัญชีที่ไม่ได้ใช้งานในรอบถัดไป' },
          { id: 'rotate-provider', en: 'Ask the provider to rotate the credentials of its infrastructure', th: 'ขอให้ผู้ให้บริการเปลี่ยนข้อมูลรับรองของโครงสร้างพื้นฐานของตน' },
          { id: 'patch-app', en: 'Ask the provider to patch the application before anything else', th: 'ขอให้ผู้ให้บริการ patch แอปพลิเคชันก่อนดำเนินการอื่น' }
        ],
        why: 'ใน SaaS การจัดการสิทธิ์ผู้ใช้เป็นหน้าที่ของลูกค้า ผู้ให้บริการไม่รู้ว่าพนักงานคนใดลาออก องค์กรจึงต้องเพิกถอนสิทธิ์ใน tenant ของตนทันที การรอรอบทบทวนของผู้ให้บริการปล่อยให้บัญชียังใช้ได้ การเปลี่ยนข้อมูลรับรองของโครงสร้างพื้นฐานผู้ให้บริการไม่เกี่ยวกับบัญชีของพนักงาน และการ patch แอปไม่ได้ถอนสิทธิ์ของผู้ที่ลาออก' },
      { id: 'd4-433-faas-iam', correct: 'code-role',
        en: 'A review of a FaaS function finds that it concatenates user input directly into database queries and that its execution role can delete any table in the account.',
        enQ: 'Which responsibilities belong to the customer in this case?',
        th: 'การทบทวนฟังก์ชัน FaaS พบว่าฟังก์ชันนำข้อมูลที่ผู้ใช้ป้อนไปต่อเป็นคำสั่งสืบค้นฐานข้อมูลโดยตรง และ execution role ของฟังก์ชันมีสิทธิ์ลบตารางใดก็ได้ในบัญชี',
        thQ: 'ความรับผิดชอบใดเป็นของลูกค้าในกรณีนี้?',
        options: [
          { id: 'db-patch', en: 'Only patching the managed database engine that stores the tables', th: 'เฉพาะการ patch database engine แบบ managed ที่เก็บตาราง' },
          { id: 'hosts', en: 'Physically securing the hosts on which the function is executed', th: 'การรักษาความปลอดภัยทางกายภาพของเครื่องที่ใช้รันฟังก์ชัน' },
          { id: 'code-role', en: 'The function code and the permissions granted to its execution role', th: 'โค้ดของฟังก์ชันและสิทธิ์ที่มอบให้ execution role ของฟังก์ชัน' },
          { id: 'runtime-os', en: 'Patching the operating system of the serverless runtime environment', th: 'การ patch ระบบปฏิบัติการของสภาพแวดล้อมรันแบบ serverless' }
        ],
        why: 'ใน FaaS ลูกค้ารับผิดชอบโค้ดฟังก์ชัน การจัดการ input และสิทธิ์ที่มอบให้ฟังก์ชัน ปัญหาทั้งสองข้อในโจทย์จึงเป็นของลูกค้า ควรแก้โค้ดให้ใช้ parameterized query และลดสิทธิ์ role ตามหลัก least privilege การ patch database engine แบบ managed เป็นหน้าที่ผู้ให้บริการ ความปลอดภัยทางกายภาพของเครื่องและ OS ของ runtime ก็อยู่ฝั่งผู้ให้บริการเช่นกัน' },
      { id: 'd4-433-of-in', correct: 'physical',
        en: 'A compliance analyst is mapping controls for a new IaaS contract and must list only the activities that the cloud provider, not the customer, will perform.',
        enQ: 'Which activity BEST belongs on the provider&#39;s list (security OF the cloud)?',
        th: 'นักวิเคราะห์ด้าน compliance กำลังจับคู่ control สำหรับสัญญา IaaS ฉบับใหม่ และต้องระบุเฉพาะกิจกรรมที่ผู้ให้บริการคลาวด์เป็นผู้ทำ ไม่ใช่ลูกค้า',
        thQ: 'กิจกรรมใดควรอยู่ในรายการของผู้ให้บริการ (security OF the cloud) มากที่สุด?',
        options: [
          { id: 'classify', en: 'Classifying the organization&#39;s data before uploading it to storage', th: 'การจัดชั้นความลับของข้อมูลองค์กรก่อนอัปโหลดไปยัง storage' },
          { id: 'mfa', en: 'Enabling multifactor authentication for the organization&#39;s admin accounts', th: 'การเปิดใช้ MFA ให้บัญชีผู้ดูแลระบบขององค์กร' },
          { id: 'bucket', en: 'Configuring who may read objects in the organization&#39;s storage bucket', th: 'การตั้งค่าว่าใครอ่าน object ใน storage bucket ขององค์กรได้' },
          { id: 'physical', en: 'Physically securing the provider&#39;s data centers and host hardware', th: 'การรักษาความปลอดภัยทางกายภาพของศูนย์ข้อมูลและฮาร์ดแวร์ของผู้ให้บริการ' }
        ],
        why: 'Security OF the cloud คือสิ่งที่ผู้ให้บริการสร้างและดูแล เช่น ศูนย์ข้อมูล ฮาร์ดแวร์ และเครือข่ายแกนหลัก ส่วนการจัดชั้นข้อมูล การเปิด MFA และการตั้งสิทธิ์อ่าน bucket เป็นการตัดสินใจและการตั้งค่าที่ลูกค้าควบคุม จึงเป็น security IN the cloud แม้จะทำผ่านบริการที่ผู้ให้บริการบริหารก็ตาม' }
    ])
  ].join('\n');
}

// ---------- Topic 4.3.4 ----------
function deploySvg(id, label, body) {
  return `<svg id="${id}" viewBox="0 0 340 260" role="img" aria-label="${label}" style="display:block;width:100%;max-width:400px;height:auto;margin:0 auto">\n${body}\n</svg>`;
}
function orgBox(x, y, w, text, color) {
  return `<rect x="${x}" y="${y}" width="${w}" height="40" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="1.75"/><text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" font-size="15" fill="${color}" style="font-weight:700">${text}</text>`;
}

function topic4() {
  const pub = deploySvg('d4-deploy-public', 'Public cloud: องค์กร A B และ C ใช้โครงสร้างพื้นฐานเดียวกันของผู้ให้บริการ โดยแต่ละรายมีพื้นที่แยกเชิงตรรกะ เป็น multi-tenant', [
    `<text x="170" y="20" text-anchor="middle" font-size="17" fill="var(--text)" style="font-weight:700">Public cloud</text>`,
    orgBox(8, 32, 100, 'Org A', C.blue), orgBox(120, 32, 100, 'Org B', C.green), orgBox(232, 32, 100, 'Org C', C.amber),
    `<g stroke-width="2"><line x1="58" y1="72" x2="58" y2="122" stroke="${C.blue}"/><line x1="170" y1="72" x2="170" y2="122" stroke="${C.green}"/><line x1="282" y1="72" x2="282" y2="122" stroke="${C.amber}"/></g>`,
    `<rect x="4" y="96" width="332" height="148" rx="12" fill="var(--panel-2)" stroke="var(--text-dim)" stroke-width="1.75"/>`,
    `<text x="170" y="116" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:600">โครงสร้างพื้นฐานของผู้ให้บริการ</text>`,
    `<g fill="var(--panel)" stroke-width="1.5" stroke-dasharray="5 4"><rect x="14" y="128" width="88" height="56" rx="8" stroke="${C.blue}"/><rect x="126" y="128" width="88" height="56" rx="8" stroke="${C.green}"/><rect x="238" y="128" width="88" height="56" rx="8" stroke="${C.amber}"/></g>`,
    `<g text-anchor="middle" font-size="15" style="font-weight:600"><text x="58" y="161" fill="${C.blue}">tenant A</text><text x="170" y="161" fill="${C.green}">tenant B</text><text x="282" y="161" fill="${C.amber}">tenant C</text></g>`,
    `<text x="170" y="212" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:400">Multi-tenant · แยกเชิงตรรกะ</text>`,
    `<text x="170" y="234" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">ทรัพยากรไม่ได้เปิดสาธารณะทุกชิ้น</text>`
  ].join('\n'));
  const priv = deploySvg('d4-deploy-private', 'Private cloud: โครงสร้างพื้นฐานทั้งหมดสงวนไว้ให้องค์กร A เพียงองค์กรเดียว อาจตั้งในองค์กรหรือให้บุคคลที่สามโฮสต์', [
    `<text x="170" y="20" text-anchor="middle" font-size="17" fill="var(--text)" style="font-weight:700">Private cloud</text>`,
    orgBox(120, 32, 100, 'Org A', C.blue),
    `<line x1="170" y1="72" x2="170" y2="96" stroke="${C.blue}" stroke-width="2"/>`,
    `<rect x="4" y="96" width="332" height="148" rx="12" fill="var(--panel-2)" stroke="${C.blue}" stroke-width="2"/>`,
    `<text x="170" y="116" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:600">สงวนไว้ให้ Org A เท่านั้น</text>`,
    `<g fill="var(--panel)" stroke="${C.blue}" stroke-width="1.5" stroke-dasharray="5 4"><rect x="14" y="128" width="88" height="56" rx="8"/><rect x="126" y="128" width="88" height="56" rx="8"/><rect x="238" y="128" width="88" height="56" rx="8"/></g>`,
    `<g text-anchor="middle" font-size="15" fill="${C.blue}" style="font-weight:600"><text x="58" y="161">ฝ่ายขาย</text><text x="170" y="161">ฝ่ายบัญชี</text><text x="282" y="161">ฝ่าย IT</text></g>`,
    `<text x="170" y="212" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:400">Single-tenant · หลายหน่วยงานในองค์กรเดียว</text>`,
    `<text x="170" y="234" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">ตั้งในองค์กร หรือบุคคลที่สามโฮสต์</text>`
  ].join('\n'));
  const hyb = deploySvg('d4-deploy-hybrid', 'Hybrid cloud: องค์กร A ใช้ Private cloud และ Public cloud ซึ่งยังเป็นสภาพแวดล้อมแยกกัน แต่เชื่อมด้วยกลไก integration ที่ทำให้ย้ายข้อมูลและแอปได้', [
    `<text x="170" y="20" text-anchor="middle" font-size="17" fill="var(--text)" style="font-weight:700">Hybrid cloud</text>`,
    orgBox(120, 32, 100, 'Org A', C.blue),
    `<g stroke="${C.blue}" stroke-width="2"><line x1="150" y1="72" x2="74" y2="96"/><line x1="190" y1="72" x2="266" y2="96"/></g>`,
    `<rect x="4" y="96" width="140" height="116" rx="12" fill="var(--panel-2)" stroke="${C.blue}" stroke-width="2"/>`,
    `<rect x="196" y="96" width="140" height="116" rx="12" fill="var(--panel-2)" stroke="var(--text-dim)" stroke-width="2" stroke-dasharray="7 4"/>`,
    `<g text-anchor="middle" font-size="15" style="font-weight:700"><text x="74" y="120" fill="${C.blue}">Private</text><text x="266" y="120" fill="var(--text)">Public</text></g>`,
    glyph('database', 62, 132, C.blue), glyph('cloud', 254, 132, 'var(--text-dim)'),
    `<g text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400"><text x="74" y="192">ข้อมูลอ่อนไหว</text><text x="266" y="192">ส่วนที่ขยายได้</text></g>`,
    `<line x1="144" y1="154" x2="196" y2="154" stroke="${C.green}" stroke-width="3"/>`,
    `<polygon points="196,154 186,148 186,160" fill="${C.green}"/><polygon points="144,154 154,148 154,160" fill="${C.green}"/>`,
    `<text x="170" y="234" text-anchor="middle" font-size="15" fill="${C.green}" style="font-weight:600">integration · ย้ายข้อมูลและแอปได้</text>`,
    `<text x="170" y="254" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">สองคลาวด์ยังแยกเป็นเอกเทศ</text>`
  ].join('\n'));
  const com = deploySvg('d4-deploy-community', 'Community cloud: โรงพยาบาล A B และ C ซึ่งมีพันธกิจ นโยบาย และข้อกำหนดร่วมกัน ใช้โครงสร้างพื้นฐานที่สงวนไว้ให้กลุ่มนี้เท่านั้น', [
    `<text x="170" y="20" text-anchor="middle" font-size="17" fill="var(--text)" style="font-weight:700">Community cloud</text>`,
    orgBox(8, 32, 100, 'รพ. A', C.green), orgBox(120, 32, 100, 'รพ. B', C.green), orgBox(232, 32, 100, 'รพ. C', C.green),
    `<g stroke="${C.green}" stroke-width="2"><line x1="58" y1="72" x2="58" y2="96"/><line x1="170" y1="72" x2="170" y2="96"/><line x1="282" y1="72" x2="282" y2="96"/></g>`,
    `<rect x="4" y="96" width="332" height="148" rx="12" fill="var(--panel-2)" stroke="${C.green}" stroke-width="2"/>`,
    `<text x="170" y="118" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:600">สงวนไว้ให้กลุ่มนี้เท่านั้น</text>`,
    `<rect x="24" y="132" width="292" height="44" rx="8" fill="var(--panel)" stroke="${C.green}" stroke-width="1.5"/>`,
    `<text x="170" y="160" text-anchor="middle" font-size="15" fill="${C.green}" style="font-weight:600">พันธกิจ · นโยบาย · ข้อกำหนดร่วม</text>`,
    `<text x="170" y="212" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:400">หลายองค์กร ความต้องการเดียวกัน</text>`,
    `<text x="170" y="234" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">องค์กรนอกกลุ่มใช้ไม่ได้</text>`
  ].join('\n'));

  const bursting = `<div class="re-interactive" data-re-interactive="d4-bursting-sim">
<p class="re-sim-eyebrow" lang="en">PRECOMPUTED TABLE · CLOUD BURSTING</p>
<p class="re-sim-title">Demand ล้นจาก Private cloud ไป Public cloud อย่างไร</p>
<p class="re-sim-note">ตารางผลที่คำนวณไว้ล่วงหน้า ไม่ใช่ตัวจำลองสด · สมมติฐานเพื่อการสอน: Private cloud รับได้ 500 requests/s · ส่วนที่เตรียมไว้บน Public cloud รับได้อีก 500 requests/s · Demand อยู่ระหว่าง 100–1,000 requests/s · งานส่วนเกินถูกส่งไป Public cloud เฉพาะ workload ที่ได้รับอนุมัติให้ย้าย</p>

@@compact
| Demand (rps) | Private | Public | Bursting |
| ---: | ---: | ---: | --- |
| 100 | 100 (20%) | 0 | ไม่ทำงาน |
| 400 | 400 (80%) | 0 | ไม่ทำงาน |
| 500 | 500 (100%) | 0 | ไม่ทำงาน · Private เต็มพอดี |
| 650 | 500 (100%) | 150 | **ทำงาน** |
| 800 | 500 (100%) | 300 | **ทำงาน** |
| 1,000 | 500 (100%) | 500 | **ทำงาน** · ทั้งสองฝั่งเต็ม |

<p class="re-sim-note">ตรวจผลได้ทุกแถว: ค่าในคอลัมน์ Private บวก Public เท่ากับ Demand ไม่มี request หายหรือถูกนับซ้ำ ภายในช่วงสมมติฐานนี้</p>
</div>`;

  return [
    h3('topic-4-3-deployment-models', '4.3.4 Cloud Deployment Models: รูปแบบการติดตั้งระบบคลาวด์'),
    '',
    'Deployment model ตอบคำถามว่า **โครงสร้างพื้นฐานคลาวด์นี้สร้างไว้ให้ใครใช้** และ **ใช้ร่วมกับใคร** ตาม NIST SP 800-145 มีสี่รูปแบบ คือ Public, Private, Hybrid และ Community (คำว่า Multi-Cloud เป็นกลยุทธ์การใช้งานที่จะเทียบในหัวข้อ 4.3.5)',
    '',
    `<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">`,
    `<div style="display:flex;flex-wrap:wrap;gap:var(--space-lg) var(--space-lg)">`,
    `<div style="flex:1 1 300px;min-width:0">${pub}</div>`,
    `<div style="flex:1 1 300px;min-width:0">${priv}</div>`,
    `<div style="flex:1 1 300px;min-width:0">${hyb}</div>`,
    `<div style="flex:1 1 300px;min-width:0">${com}</div>`,
    `</div>`,
    `<figcaption>สี่ภาพใช้กรอบเดียวกัน: กล่องด้านบนคือองค์กรผู้ใช้ กรอบใหญ่คือโครงสร้างพื้นฐาน เส้นประคือพื้นที่ที่แยกเชิงตรรกะ ให้ดูว่าใครใช้โครงสร้างพื้นฐานได้ (สาธารณชน · องค์กรเดียว · สมาชิกกลุ่ม) และใน Hybrid ให้ดูลิงก์ integration สีเขียวที่เชื่อมสองสภาพแวดล้อม</figcaption>`,
    `</figure>`,
    '',
    h4('cloud', C.blue, 'Public Cloud (คลาวด์สาธารณะ)'),
    '',
    'โครงสร้างพื้นฐานที่เปิดให้บริการแก่สาธารณชนทั่วไป ตาม NIST อาจเป็นขององค์กรธุรกิจ สถาบันการศึกษา หรือหน่วยงานรัฐ หรือหลายฝ่ายร่วมกัน และตั้งอยู่ในสถานที่ของผู้ให้บริการ ทรัพยากรเป็นของและบริหารโดยผู้ให้บริการภายนอก ใช้ร่วมกันหลายองค์กรแบบ **Multi-tenant** ผ่านอินเทอร์เน็ต',
    '',
    rows([
      ['circle-check', C.green, '<strong>จุดเด่น</strong> — ขยายได้สูง ประหยัด ไม่ต้องดูแลฮาร์ดแวร์กายภาพเอง'],
      ['tag', C.dim, '<strong>ใช้กับ</strong> — เว็บไซต์ การพัฒนาแอป และระบบสำรองข้อมูล · <strong>ตัวอย่าง</strong> AWS, Microsoft Azure, Google Cloud Platform (GCP)'],
      ['alert-triangle', C.amber, '<strong>ข้อพิจารณา</strong> — ควบคุมโครงสร้างพื้นฐานกายภาพได้จำกัด ต้องบริหารข้อมูลอ่อนไหวอย่างเหมาะสม และ <em>public</em> หมายถึงใครก็สมัครใช้บริการได้ ไม่ได้แปลว่าทรัพยากรทุกชิ้นของลูกค้าเปิดสู่สาธารณะหรือใช้ร่วมกับผู้อื่น']
    ]),
    '',
    h4('building', C.blue, 'Private Cloud (คลาวด์ส่วนตัว)'),
    '',
    'โครงสร้างพื้นฐานคลาวด์ที่สงวนไว้ใช้เฉพาะ **องค์กรเดียว (Single-tenant)** ซึ่งอาจมีผู้ใช้หลายหน่วยงานภายใน อาจตั้งอยู่ในศูนย์ข้อมูลขององค์กรเอง (On-Premises) หรือจ้างผู้ให้บริการภายนอกโฮสต์และดูแลให้',
    '',
    rows([
      ['circle-check', C.green, '<strong>จุดเด่น</strong> — ควบคุมได้มากขึ้น ปรับแต่งได้ และเป็นสภาพแวดล้อมเฉพาะองค์กร เหมาะกับงานที่มีข้อกำหนดด้านความปลอดภัยหรือกฎระเบียบเข้มงวด เช่น การเงินและสาธารณสุข'],
      ['tag', C.dim, '<strong>ตัวอย่างในเอกสารหลักสูตร</strong> — VMware Private Cloud, Microsoft Azure Stack (ปัจจุบันรวมถึง Azure Local และ Azure Stack Hub)'],
      ['alert-triangle', C.amber, '<strong>ข้อพิจารณา</strong> — ค่าใช้จ่ายและภาระการดูแลสูงกว่า Private <em>ไม่เท่ากับ</em> On-Premises เสมอไป และ <strong>ไม่ได้ปลอดภัยกว่าทุกทางเลือกโดยอัตโนมัติ</strong> ความปลอดภัยยังขึ้นกับ control การตั้งค่า และการดูแลจริง']
    ]),
    '',
    h4('link', C.green, 'Hybrid Cloud (คลาวด์แบบผสมผสาน)'),
    '',
    'ตาม NIST คือการประกอบโครงสร้างพื้นฐานคลาวด์ที่ต่างกัน **ตั้งแต่สองแห่งขึ้นไป** (Private, Community หรือ Public) ซึ่ง **ยังคงเป็นเอกเทศ** แต่ถูกเชื่อมด้วยเทคโนโลยีมาตรฐานหรือเฉพาะผู้ผลิตที่ทำให้ย้ายข้อมูลและแอปได้ (portability) เช่น Private Cloud กับ Public Cloud',
    '',
    rows([
      ['circle-check', C.green, '<strong>จุดเด่น</strong> — ยืดหยุ่น สมดุลระหว่างการขยายของ Public กับการควบคุมของ Private เช่น เก็บข้อมูลความลับไว้ในศูนย์ข้อมูลส่วนตัว แต่ยืมพลังประมวลผลจาก Public Cloud เมื่อความต้องการสูงขึ้น (<strong>Cloud Bursting</strong>)'],
      ['tag', C.dim, '<strong>ตัวอย่างในเอกสารหลักสูตร</strong> — Microsoft Azure Hybrid, AWS Outposts, Google Anthos (ชื่อปัจจุบันคือ GKE Enterprise / Google Distributed Cloud)'],
      ['alert-triangle', C.amber, '<strong>ข้อพิจารณา</strong> — ต้องมี integration และบริหารหลายสภาพแวดล้อม จึงซับซ้อนกว่า ในการใช้คำทั่วไปของผู้ให้บริการ "hybrid" อาจรวมระบบ on-premises แบบดั้งเดิมด้วย แต่ระบบ on-premises <strong>ไม่ได้เป็น Private Cloud โดยอัตโนมัติ</strong> ต้องมีคุณลักษณะของคลาวด์ครบก่อน']
    ]),
    '',
    h4('users', C.green, 'Community Cloud (คลาวด์สำหรับกลุ่มองค์กรเฉพาะ)'),
    '',
    'โครงสร้างพื้นฐานที่สงวนไว้ให้ **กลุ่มองค์กรที่มีพันธกิจ นโยบาย ข้อกำหนดด้านความมั่นคงปลอดภัย หรือข้อกำกับร่วมกัน** ใช้เท่านั้น อาจเป็นของและบริหารโดยองค์กรในกลุ่ม บุคคลที่สาม หรือหลายฝ่ายร่วมกัน และอาจตั้งในหรือนอกสถานที่ขององค์กร',
    '',
    rows([
      ['tag', C.dim, '<strong>ตัวอย่าง</strong> — เครือข่ายโรงพยาบาลในภูมิภาคที่แชร์ระบบเวชระเบียนผู้ป่วยร่วมกัน · กลุ่มธนาคารที่ใช้ระบบชำระเงินมาตรฐานเดียวกัน · บริการคลาวด์ภาครัฐ และแพลตฟอร์มแบ่งปันข้อมูลด้านสุขภาพ'],
      ['circle-check', C.green, '<strong>จุดเด่น</strong> — ทำงานร่วมกัน แบ่งค่าใช้จ่าย และปรับให้ตรงกับข้อกำหนดของกลุ่ม ใช้กับงานภาครัฐ สาธารณสุข การวิจัย หรือกลุ่มที่มีข้อกำหนดด้าน compliance ร่วมกัน'],
      ['alert-triangle', C.amber, '<strong>ข้อพิจารณา</strong> — ต้องประสาน governance และความมั่นคงปลอดภัยระหว่างสมาชิก ทุกสมาชิกต้องมีเป้าหมายและข้อกำหนดด้านความปลอดภัยที่สอดคล้องกัน']
    ]),
    '',
    h4plain('เทียบสี่รูปแบบ', 'var(--space-xl)'),
    '',
    '| ประเด็น | Public | Private | Hybrid | Community |',
    '| --- | --- | --- | --- | --- |',
    '| ผู้ใช้เป้าหมาย | สาธารณชนทั่วไป | องค์กรเดียว | ผู้ใช้ของคลาวด์ที่เชื่อมกัน | กลุ่มองค์กรที่มีข้อกำหนดร่วม |',
    '| ความเป็นเอกสิทธิ์ | Multi-tenant แยกเชิงตรรกะ | สงวนให้องค์กรเดียว | แต่ละคลาวด์คงลักษณะเดิม | สงวนให้สมาชิกกลุ่ม |',
    '| ความต้องการ integration | ต่ำ | ต่ำถึงปานกลาง | สูง ต้องย้ายข้อมูลและแอปได้ | ต้องประสาน governance ระหว่างสมาชิก |',
    '| การใช้งานทั่วไป | เว็บไซต์ พัฒนาแอป สำรองข้อมูล | งานที่มีกฎระเบียบเข้ม | ข้อมูลอ่อนไหวเก็บใน Private และขยายบน Public | รัฐ สาธารณสุข วิจัย ธนาคาร |',
    '| ข้อจำกัด | ควบคุมกายภาพได้จำกัด | ต้นทุนและภาระดูแลสูง | ซับซ้อนในการเชื่อมและบริหาร | ต้องตกลงร่วมกันหลายฝ่าย |',
    '',
    h4('scaling', C.green, 'Cloud Bursting: ยืมความจุจาก Public เมื่อ Private เต็ม', 'var(--space-xl)'),
    '',
    'Cloud bursting คือรูปแบบการใช้ Hybrid Cloud แบบหนึ่ง ทำงานเป็นวงจร: ระบบเฝ้าดูการใช้ความจุของ Private Cloud เมื่อถึงเกณฑ์ที่ตั้งไว้ ระบบจะเปิดใช้ความจุที่เตรียมไว้บน Public Cloud และตัวกระจายโหลดส่งเฉพาะส่วนเกินไปที่นั่น เมื่อ Demand ลดลง งานจะกลับมาที่ Private และคืนทรัพยากรฝั่ง Public เพื่อไม่จ่ายค่าความจุที่ไม่ได้ใช้ ตารางด้านล่างตั้งเกณฑ์ไว้ที่ 100% ของ Private เพื่อให้อ่านง่าย ระบบจริงมักเริ่ม burst ก่อนเต็ม เช่น ที่ 80%',
    '',
    bursting,
    '',
    'Cloud bursting ไม่ได้เกิดขึ้นเองเพียงเพราะมีบัญชีทั้งสองฝั่ง ต้องเตรียมสี่เรื่องไว้ล่วงหน้า:',
    '',
    rows([
      ['link', C.green, '<strong>Integration ที่เตรียมไว้</strong> — การเชื่อมเครือข่าย การกระจายโหลด และการซิงก์ที่ทดสอบแล้ว'],
      ['layers', C.green, '<strong>Workload ที่เข้ากันได้</strong> — แอปต้องรันได้ทั้งสองฝั่งและขยายแบบหลายสำเนาได้'],
      ['shield', C.green, '<strong>Security controls</strong> — IAM การเข้ารหัส และการตั้งค่าเครือข่ายฝั่ง Public ต้องอยู่ในระดับที่ยอมรับได้'],
      ['lock', C.red, '<strong>นโยบายการจัดการข้อมูล</strong> — workload ที่มีข้อมูลอ่อนไหวจะไม่ถูกย้ายไป Public โดยอัตโนมัติหากไม่ได้รับอนุมัติตามนโยบายและข้อกำกับ']
    ]),
    '',
    quiz('d4-434-check', '4.3.4 — Deployment Model Check', [
      { id: 'd4-434-community', correct: 'community',
        en: 'Several regional hospitals must follow the same health-records regulations. They want cloud infrastructure that is reserved for their group only and governed by policies they agree on together.',
        enQ: 'Which deployment model BEST fits?',
        th: 'โรงพยาบาลหลายแห่งในภูมิภาคต้องปฏิบัติตามกฎระเบียบด้านเวชระเบียนชุดเดียวกัน และต้องการโครงสร้างพื้นฐานคลาวด์ที่สงวนไว้ให้กลุ่มของตนเท่านั้น โดยกำกับด้วยนโยบายที่ตกลงร่วมกัน',
        thQ: 'Deployment model ใดเหมาะสมที่สุด?',
        options: [
          { id: 'public', en: 'Public cloud', th: 'Public Cloud (คลาวด์สาธารณะ)' },
          { id: 'community', en: 'Community cloud', th: 'Community Cloud (คลาวด์สำหรับกลุ่มองค์กรเฉพาะ)' },
          { id: 'private', en: 'Private cloud', th: 'Private Cloud (คลาวด์ส่วนตัว)' },
          { id: 'multi', en: 'Multi-cloud', th: 'Multi-Cloud (คลาวด์หลายผู้ให้บริการ)' }
        ],
        why: 'Community Cloud สงวนไว้ให้หลายองค์กรที่มีพันธกิจ นโยบาย หรือข้อกำหนดร่วมกัน ซึ่งตรงกับกลุ่มโรงพยาบาล Private Cloud สงวนไว้ให้องค์กรเดียว ไม่ใช่หลายองค์กร Public Cloud เปิดให้สาธารณชนทั่วไป และ Multi-Cloud พูดถึงการใช้ผู้ให้บริการหลายราย ไม่ได้บอกว่าใครเป็นผู้ใช้ที่ได้รับสงวนโครงสร้างพื้นฐาน' },
      { id: 'd4-434-burst', correct: 'prepared',
        en: 'An organization keeps its regulated customer database in a private cloud and wants extra web-tier capacity from a public cloud only during seasonal peaks.',
        enQ: 'Which condition MUST be in place for this cloud bursting to work safely?',
        th: 'องค์กรเก็บฐานข้อมูลลูกค้าที่อยู่ภายใต้กฎระเบียบไว้ใน Private Cloud และต้องการความจุเพิ่มของชั้นเว็บจาก Public Cloud เฉพาะช่วงพีกตามฤดูกาล',
        thQ: 'เงื่อนไขใดต้องมีเพื่อให้ cloud bursting นี้ทำงานได้อย่างปลอดภัย?',
        options: [
          { id: 'replicate', en: 'All regulated data must replicate automatically to the public cloud first', th: 'ข้อมูลที่อยู่ภายใต้กฎระเบียบทั้งหมดต้องถูกทำสำเนาไป Public Cloud โดยอัตโนมัติก่อน' },
          { id: 'onprem', en: 'The private cloud must be located inside the organization&#39;s own building', th: 'Private Cloud ต้องตั้งอยู่ภายในอาคารขององค์กรเท่านั้น' },
          { id: 'prepared', en: 'Prepared integration, compatible workloads, and approved data-handling controls', th: 'Integration ที่เตรียมไว้ workload ที่เข้ากันได้ และ control การจัดการข้อมูลที่ได้รับอนุมัติ' },
          { id: 'no-tenancy', en: 'A provider guarantee that the public cloud uses no shared hardware', th: 'การรับประกันจากผู้ให้บริการว่า Public Cloud ไม่ใช้ฮาร์ดแวร์ร่วมกับใครเลย' }
        ],
        why: 'Cloud bursting ต้องเตรียม integration ไว้ก่อน แอปต้องรันได้ทั้งสองฝั่ง และต้องมีนโยบายกำหนดว่า workload ใดย้ายได้ การส่งข้อมูลกำกับทั้งหมดไป Public โดยอัตโนมัติขัดกับเป้าหมายของโจทย์ Private Cloud ไม่จำเป็นต้องอยู่ในอาคารองค์กร และ Public Cloud เป็น multi-tenant โดยธรรมชาติ การไม่ใช้ฮาร์ดแวร์ร่วมจึงไม่ใช่เงื่อนไขของ bursting' }
    ])
  ].join('\n');
}

// ---------- Topic 4.3.5 ----------
function topic5() {
  const hybrid = `<svg id="d4-hvm-hybrid" viewBox="0 0 340 290" role="img" aria-label="Hybrid cloud: องค์กรเดียวใช้ Private cloud เก็บฐานข้อมูลลูกค้า และ Public cloud รันเว็บหน้าร้าน โดยมีลิงก์ integration เชื่อมสองสภาพแวดล้อมให้ทำงานร่วมกัน" style="display:block;width:100%;max-width:400px;height:auto;margin:0 auto">
<text x="170" y="22" text-anchor="middle" font-size="18" fill="var(--text)" style="font-weight:700">Hybrid cloud</text>
${orgBox(95, 36, 150, 'องค์กรเดียว', 'var(--text)')}
<g stroke="var(--text-dim)" stroke-width="1.75"><line x1="130" y1="76" x2="74" y2="104"/><line x1="210" y1="76" x2="266" y2="104"/></g>
<rect x="4" y="104" width="140" height="150" rx="12" fill="var(--panel-2)" stroke="${C.blue}" stroke-width="2"/>
<rect x="196" y="104" width="140" height="150" rx="12" fill="var(--panel-2)" stroke="var(--text-dim)" stroke-width="2" stroke-dasharray="7 4"/>
<g text-anchor="middle" font-size="15" style="font-weight:700"><text x="74" y="128" fill="${C.blue}">Private cloud</text><text x="266" y="128" fill="var(--text)">Public cloud</text></g>
${glyph('database', 62, 144, C.blue)}
${glyph('app-window', 254, 144, 'var(--text-dim)')}
<g text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400"><text x="74" y="196">ฐานข้อมูลลูกค้า</text><text x="266" y="196">เว็บหน้าร้าน</text></g>
<line x1="144" y1="170" x2="196" y2="170" stroke="${C.green}" stroke-width="3.5"/>
<polygon points="196,170 185,163 185,177" fill="${C.green}"/><polygon points="144,170 155,163 155,177" fill="${C.green}"/>
<text x="170" y="278" text-anchor="middle" font-size="15" fill="${C.green}" style="font-weight:600">ต่างชนิดกัน · มี integration</text>
</svg>`;
  const multi = `<svg id="d4-hvm-multi" viewBox="0 0 340 290" role="img" aria-label="Multi-cloud: องค์กรเดียวใช้ผู้ให้บริการ public cloud สามราย AWS สำหรับ compute Azure สำหรับ AI และ Google Cloud สำหรับ analytics แต่ละรายมีขอบเขตของตนเองและไม่จำเป็นต้องเชื่อมถึงกัน" style="display:block;width:100%;max-width:400px;height:auto;margin:0 auto">
<text x="170" y="22" text-anchor="middle" font-size="18" fill="var(--text)" style="font-weight:700">Multi-cloud</text>
${orgBox(95, 36, 150, 'องค์กรเดียว', 'var(--text)')}
<g stroke="var(--text-dim)" stroke-width="1.75"><line x1="120" y1="76" x2="56" y2="104"/><line x1="170" y1="76" x2="170" y2="104"/><line x1="220" y1="76" x2="284" y2="104"/></g>
<g fill="var(--panel-2)" stroke-width="2"><rect x="4" y="104" width="104" height="150" rx="12" stroke="${C.amber}"/><rect x="118" y="104" width="104" height="150" rx="12" stroke="${C.blue}"/><rect x="232" y="104" width="104" height="150" rx="12" stroke="${C.green}"/></g>
<g text-anchor="middle" font-size="15" style="font-weight:700"><text x="56" y="128" fill="${C.amber}">AWS</text><text x="170" y="128" fill="${C.blue}">Azure</text><text x="284" y="128" fill="${C.green}">Google</text></g>
<text x="284" y="148" text-anchor="middle" font-size="15" fill="${C.green}" style="font-weight:700">Cloud</text>
${glyph('server', 44, 160, C.amber)}
${glyph('sparkles', 158, 160, C.blue)}
${glyph('gauge', 272, 160, C.green)}
<g text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400"><text x="56" y="212">Compute</text><text x="170" y="212">AI</text><text x="284" y="212">Analytics</text></g>
<text x="170" y="278" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:600">หลายผู้ให้บริการ · ไม่ต้องเชื่อมกัน</text>
</svg>`;

  const classifier = `<div class="re-interactive" data-re-interactive="d4-cloud-classifier">
<p class="re-sim-eyebrow" lang="en">SIMPLIFIED TEACHING MODEL · DEPLOYMENT CLASSIFIER</p>
<p class="re-sim-title">ชุดสภาพแวดล้อมแบบนี้ควรเรียกว่าอะไร</p>
<p class="re-sim-note">ชุดกรณีแบบเปิดดู ไม่ใช่ตัวจำลองสด ตัวจำแนกอย่างง่ายเพื่อฝึกคิด ไม่ใช่นิยามทางกฎหมายหรือสัญญา แต่ละกรณีเป็นชุดสภาพแวดล้อมสมมติที่ประกอบจาก Private Cloud, AWS, Azure, GCP และ integration ระหว่าง Private กับ Public</p>

<p class="re-sim-note">คิดคำตอบก่อน แล้วเปิดแต่ละกรณีเพื่อตรวจผลและเหตุผล ใช้แป้น Tab และ Enter ได้</p>
<details class="re-self-check"><summary>Private Cloud</summary><p><strong>ผลการจำแนก</strong> — Private Cloud</p><p><strong>เหตุผล</strong> — องค์กรเดียว ไม่มี Public</p></details>
<details class="re-self-check"><summary>AWS</summary><p><strong>ผลการจำแนก</strong> — Public Cloud</p><p><strong>เหตุผล</strong> — ผู้ให้บริการสาธารณะรายเดียว</p></details>
<details class="re-self-check"><summary>Private Cloud + AWS · ไม่เชื่อม integration</summary><p><strong>ผลการจำแนก</strong> — Separate Private and Public</p><p><strong>เหตุผล</strong> — สองคลาวด์ที่ไม่มี portability ยังไม่ใช่ Hybrid (กรณีขอบเขต)</p></details>
<details class="re-self-check"><summary>Private Cloud + AWS · เชื่อม integration กับ Private</summary><p><strong>ผลการจำแนก</strong> — <strong>Hybrid</strong></p><p><strong>เหตุผล</strong> — คลาวด์ต่างชนิดเชื่อมให้ย้ายข้อมูลหรือแอปได้</p></details>
<details class="re-self-check"><summary>AWS + Azure</summary><p><strong>ผลการจำแนก</strong> — <strong>Multi-Cloud</strong></p><p><strong>เหตุผล</strong> — ผู้ให้บริการหลายราย แม้ไม่เชื่อมกันก็ยังเป็น Multi-Cloud</p></details>
<details class="re-self-check"><summary>AWS + Azure + GCP</summary><p><strong>ผลการจำแนก</strong> — <strong>Multi-Cloud</strong></p><p><strong>เหตุผล</strong> — workload แยกกันได้อิสระ</p></details>
<details class="re-self-check"><summary>Private Cloud + AWS + Azure · เชื่อม integration กับ Private</summary><p><strong>ผลการจำแนก</strong> — <strong>Hybrid + Multi-Cloud</strong></p><p><strong>เหตุผล</strong> — มีทั้งการผสม Private–Public และหลายผู้ให้บริการ</p></details>
<details class="re-self-check"><summary>Private Cloud + AWS + Azure · ไม่เชื่อม integration</summary><p><strong>ผลการจำแนก</strong> — <strong>Multi-Cloud</strong> + Private แยกต่างหาก</p><p><strong>เหตุผล</strong> — ส่วน Public เป็น Multi-Cloud แต่ยังไม่มี integration กับ Private</p></details>

<p class="re-sim-note">สองแนวคิดนี้ไม่ใช่คู่ตรงข้าม: Hybrid ถามว่า <em>ผสมคลาวด์ต่างชนิดและเชื่อมกันหรือไม่</em> ส่วน Multi-Cloud ถามว่า <em>ใช้ผู้ให้บริการกี่ราย</em> องค์กรหนึ่งจึงเป็นทั้งสองแบบพร้อมกันได้</p>
</div>`;

  return [
    h3('topic-4-3-hybrid-vs-multicloud', '4.3.5 Critical Deployment Distinction: ความแตกต่างระหว่าง Hybrid vs. Multi-Cloud'),
    '',
    'ข้อสอบ ISC2 CC มักทดสอบความเข้าใจระหว่างสองคำนี้อย่างสม่ำเสมอ วิธีแยกให้เร็วที่สุดคือถามสองคำถามคนละแกน: **ผสมคลาวด์ต่างชนิดและเชื่อมกันหรือไม่** (Hybrid) และ **ใช้ผู้ให้บริการกี่ราย** (Multi-Cloud)',
    '',
    `<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">`,
    sideBySide([hybrid, multi], 280),
    `<figcaption>ภาพ Hybrid มีสภาพแวดล้อมต่างชนิดสองแห่งและลิงก์ integration สีเขียว · ภาพ Multi-Cloud มีผู้ให้บริการสามรายที่แต่ละรายมีขอบเขตของตนเอง และไม่มีเส้นเชื่อมระหว่างผู้ให้บริการ เพราะไม่จำเป็นต้องเชื่อมกัน</figcaption>`,
    `</figure>`,
    '',
    rows([
      ['link', C.green, '<strong>Hybrid Cloud</strong> — มุ่งที่การผสมผสาน <strong>สภาพแวดล้อมต่างชนิดกัน (Private + Public)</strong> โดยมีเทคโนโลยีเชื่อม workload เข้าด้วยกัน เช่น บริษัทเก็บฐานข้อมูลลูกค้าไว้ใน Private Cloud ในดาต้าเซ็นเตอร์ของตนเอง แต่รันเว็บหน้าร้านบน AWS (Public)'],
      ['git-branch', C.amber, '<strong>Multi-Cloud</strong> — มุ่งที่การใช้ <strong>ผู้ให้บริการคลาวด์หลายรายพร้อมกัน (Multiple CSPs)</strong> เช่น ใช้เซิร์ฟเวอร์ประมวลผลบน AWS ใช้บริการ AI บน Azure และใช้ analytics บน Google Cloud เพื่อเลือกจุดเด่นของแต่ละราย เพิ่มความทนทาน และอาจลดการพึ่งพาผู้ให้บริการรายเดียวได้บางส่วน (ไม่ได้ขจัด <strong>Vendor Lock-in</strong> โดยอัตโนมัติ เพราะแต่ละ workload อาจยังผูกกับบริการเฉพาะของผู้ให้บริการนั้น)']
    ]),
    '',
    h4plain('ตารางเปรียบเทียบ Hybrid Cloud vs. Multi-Cloud', 'var(--space-xl)'),
    '',
    '| มิติการพิจารณา (Dimension) | Hybrid Cloud | Multi-Cloud |',
    '| --- | --- | --- |',
    '| **Core Architecture** | ผสม **Private Cloud (อาจอยู่ On-Premises)** กับ **Public Cloud** | ใช้ **Public Cloud หลายราย** พร้อมกัน เช่น AWS + GCP + Azure |',
    '| **Primary Goal** | เก็บข้อมูลความลับไว้ในองค์กร แต่ยืมความยืดหยุ่นจากคลาวด์ | อาจลดการพึ่งพาผู้ให้บริการรายเดียวได้บางส่วน (ไม่ได้ลดหรือขจัด Vendor Lock-in โดยอัตโนมัติ) และเลือกจุดเด่นของแต่ละเจ้า |',
    '| **Integration Level** | เชื่อมข้อมูลและกระบวนการทำงานร่วมกันอย่างแนบแน่น | อาจแยกทำงานเป็นอิสระ หรือเชื่อมกันผ่าน API |',
    '| **Exam Trigger** | "Private cloud integrated with public cloud" · "On-premises integrated with public cloud" เป็นคำใช้แบบกว้างของผู้ให้บริการ ต้องดูบริบท ไม่ใช่ทุกระบบในองค์กรเป็น Private Cloud | "Avoid / reduce vendor lock-in" · "Using two or more cloud service providers" (คำในโจทย์ชี้ Multi-Cloud; ในทางปฏิบัติลดได้บางส่วน ไม่ได้ขจัดโดยอัตโนมัติ) |',
    '',
    note('alert-triangle', C.amber, '<strong>Multi-Cloud ไม่ได้แก้ทุกอย่างอัตโนมัติ</strong> — อาจลดการพึ่งพาผู้ให้บริการรายเดียวได้บางส่วน แต่ไม่ได้ลดหรือขจัด lock-in โดยอัตโนมัติ (แต่ละ workload ยังผูกกับบริการเฉพาะของรายนั้นได้) และไม่ได้รับประกัน disaster recovery หากไม่ได้ออกแบบให้ workload ย้ายหรือสำรองข้ามผู้ให้บริการได้จริง ราคาที่ต้องจ่ายคือความซับซ้อนในการบริหารและ integration หลายแพลตฟอร์ม'),
    '',
    h4('shuffle', C.blue, 'ลองจำแนกด้วยตัวเอง', 'var(--space-xl)'),
    '',
    classifier,
    '',
    quiz('d4-435-check', '4.3.5 — Hybrid vs. Multi-Cloud Check', [
      { id: 'd4-435-multi', correct: 'multi',
        en: 'A retailer runs its storefront on AWS and its sales analytics on Google Cloud. The two environments are not connected, and the retailer operates no private cloud.',
        enQ: 'Which term BEST describes this arrangement?',
        th: 'ผู้ค้าปลีกรายหนึ่งรันเว็บหน้าร้านบน AWS และรันระบบวิเคราะห์ยอดขายบน Google Cloud สองสภาพแวดล้อมนี้ไม่ได้เชื่อมกัน และผู้ค้าปลีกไม่มี Private Cloud',
        thQ: 'คำใดอธิบายรูปแบบนี้ได้ดีที่สุด?',
        options: [
          { id: 'multi', en: 'Multi-cloud', th: 'Multi-Cloud (คลาวด์หลายผู้ให้บริการ)' },
          { id: 'hybrid', en: 'Hybrid cloud', th: 'Hybrid Cloud (คลาวด์แบบผสมผสาน)' },
          { id: 'community', en: 'Community cloud', th: 'Community Cloud (คลาวด์สำหรับกลุ่มองค์กรเฉพาะ)' },
          { id: 'private', en: 'Private cloud', th: 'Private Cloud (คลาวด์ส่วนตัว)' }
        ],
        why: 'การใช้ผู้ให้บริการ public cloud ตั้งแต่สองรายคือ Multi-Cloud และผู้ให้บริการไม่จำเป็นต้องเชื่อมกัน Hybrid ต้องผสมคลาวด์ต่างชนิด เช่น Private กับ Public และมี integration ซึ่งโจทย์ไม่มี Community Cloud สงวนไว้ให้กลุ่มองค์กรที่มีข้อกำหนดร่วม และ Private Cloud สงวนไว้ให้องค์กรเดียว ไม่ใช่การใช้บริการสาธารณะสองราย' },
      { id: 'd4-435-both', correct: 'both',
        en: 'A bank connects its private cloud to workloads that it runs on both Microsoft Azure and AWS, so that data and applications can move between them.',
        enQ: 'Which statement is MOST accurate?',
        th: 'ธนาคารแห่งหนึ่งเชื่อม Private Cloud ของตนเข้ากับ workload ที่รันอยู่ทั้งบน Microsoft Azure และ AWS เพื่อให้ข้อมูลและแอปย้ายระหว่างกันได้',
        thQ: 'ข้อความใดถูกต้องมากที่สุด?',
        options: [
          { id: 'hybrid-only', en: 'It is only hybrid, because multi-cloud cannot include a private cloud', th: 'เป็น Hybrid อย่างเดียว เพราะ Multi-Cloud รวม Private Cloud ไม่ได้' },
          { id: 'multi-only', en: 'It is only multi-cloud, because more than one provider is involved', th: 'เป็น Multi-Cloud อย่างเดียว เพราะมีผู้ให้บริการมากกว่าหนึ่งราย' },
          { id: 'neither', en: 'It is neither, because connected providers form a single cloud', th: 'ไม่เป็นทั้งสองแบบ เพราะผู้ให้บริการที่เชื่อมกันรวมเป็นคลาวด์เดียว' },
          { id: 'both', en: 'It is both hybrid and multi-cloud, because the two ideas can overlap', th: 'เป็นทั้ง Hybrid และ Multi-Cloud เพราะสองแนวคิดซ้อนกันได้' }
        ],
        why: 'การเชื่อม Private Cloud กับ Public Cloud ให้ย้ายข้อมูลและแอปได้คือ Hybrid และการใช้ทั้ง Azure และ AWS คือ Multi-Cloud สองแนวคิดอยู่คนละแกนจึงเกิดพร้อมกันได้ ตัวเลือก "Hybrid อย่างเดียว" และ "Multi-Cloud อย่างเดียว" มองเพียงแกนเดียว ส่วนการเชื่อมผู้ให้บริการเข้าหากันไม่ได้ทำให้กลายเป็นคลาวด์เดียว' }
    ])
  ].join('\n');
}


// Route table evidence: one group row per subnet's route table, then Destination / Target / meaning (3 columns fit at 390).
function routeTable() {
  const groups = [
    ['Public subnet · 10.0.1.0/24', C.blue, [['<code>10.0.0.0/16</code>', '<code>local</code>', 'ทราฟฟิกภายใน VPC อยู่ภายใน VPC'], ['<code>0.0.0.0/0</code>', '<code>igw-…</code>', 'ปลายทางอื่นทั้งหมดออกทาง IGW']]],
    ['Private app subnet · 10.0.2.0/24', C.amber, [['<code>10.0.0.0/16</code>', '<code>local</code>', 'มีเส้นทางถึง load balancer และฐานข้อมูลภายใน VPC (การอนุญาตขึ้นกับ SG และ NACL)'], ['<code>0.0.0.0/0</code>', '<code>nat-…</code>', 'ขาออกอินเทอร์เน็ต IPv4 ผ่าน NAT GW']]],
    ['Private DB subnet · 10.0.3.0/24', C.red, [['<code>10.0.0.0/16</code>', '<code>local</code>', 'มีเส้นทางเฉพาะภายใน VPC'], ['ไม่มี', '—', 'ไม่มี default route จึงไม่มีทางไปอินเทอร์เน็ต']]]
  ];
  const cell = 'padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word';
  const th = 'text-align:left;padding:8px 8px;border-bottom:2px solid var(--line);background:var(--panel-2);font-weight:700;word-break:normal';
  const body = groups.map(([name, color, rows]) => '<tr><th scope="colgroup" colspan="3" style="text-align:left;padding:8px 8px;border-top:2px solid var(--line);border-left:4px solid ' + color + ';font-weight:700">Route table · ' + name + '</th></tr>' + rows.map(r => '<tr><td style="' + cell + '">' + r[0] + '</td><td style="' + cell + '">' + r[1] + '</td><td style="' + cell + '">' + r[2] + '</td></tr>').join('')).join('');
  return '<div class="d4-table" style="overflow-x:auto;margin-block:var(--space-lg);border:1px solid var(--line);border-radius:8px;background:var(--panel)"><table style="width:100%;border-collapse:collapse;font-size:0.875rem;line-height:1.55"><thead><tr><th scope="col" style="' + th + '">Destination</th><th scope="col" style="' + th + '">Target</th><th scope="col" style="' + th + '">ความหมาย</th></tr></thead><tbody>' + body + '</tbody></table></div>';
}

// ---------- Topic 4.3.6 ----------
function topic6() {
  const arrowDown = (x, y, c) => `<polygon points="${x},${y} ${x - 6},${y - 11} ${x + 6},${y - 11}" fill="${c}"/>`;
  const arrowUp = (x, y, c) => `<polygon points="${x},${y} ${x - 6},${y + 11} ${x + 6},${y + 11}" fill="${c}"/>`;
  const badge = (x, y, n, c) => `<circle cx="${x}" cy="${y}" r="12" fill="var(--panel)" stroke="${c}" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="16" fill="${c}" style="font-weight:700">${n}</text>`;
  const vpc = `<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
<svg id="d4-vpc-architecture" viewBox="0 0 420 792" role="img" aria-label="สถาปัตยกรรม AWS VPC แบบย่อเพื่อการสอน VPC 10.0.0.0/16 มีสาม subnet ที่แต่ละ subnet มี NACL เป็นขอบเขต Public subnet 10.0.1.0/24 มี route ค่าเริ่มต้นไปยัง Internet gateway และมี NAT gateway กับ load balancer ซึ่งมี security group Private app subnet 10.0.2.0/24 มี route ค่าเริ่มต้นไปยัง NAT gateway และมี app server ที่มี security group Private DB subnet 10.0.3.0/24 ไม่มี default route และมีฐานข้อมูลที่มี security group เส้นทาง 1 จาก Internet ผ่าน IGW ไป load balancer และ app server เส้นทาง 2 จาก app server ไปฐานข้อมูล เส้นทาง 3 app server ออกอินเทอร์เน็ตแบบ IPv4 ผ่าน NAT gateway และ IGW ฐานข้อมูลไม่มีเส้นทางออกอินเทอร์เน็ต" style="display:block;width:100%;max-width:500px;height:auto;margin:0 auto">
<rect x="60" y="8" width="300" height="44" rx="10" fill="var(--panel)" stroke="var(--text-dim)" stroke-width="2"/>
${glyph('globe', 150, 18, 'var(--text-dim)')}
<text x="226" y="37" text-anchor="middle" font-size="17" fill="var(--text)" style="font-weight:700">Internet</text>
<rect x="60" y="88" width="300" height="38" rx="8" fill="var(--panel)" stroke="var(--text)" stroke-width="2"/>
<text x="210" y="113" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">Internet gateway (IGW)</text>
<rect x="6" y="144" width="408" height="640" rx="14" fill="none" stroke="var(--text)" stroke-width="2"/>
<text x="210" y="170" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">VPC 10.0.0.0/16</text>
<g fill="var(--panel-2)" stroke="var(--text-dim)" stroke-width="1.75" stroke-dasharray="8 5"><rect x="20" y="184" width="380" height="182" rx="10"/><rect x="20" y="386" width="380" height="182" rx="10"/><rect x="20" y="588" width="380" height="182" rx="10"/></g>
<g font-size="16" fill="var(--text-dim)" style="font-weight:700"><text x="32" y="206">NACL</text><text x="32" y="408">NACL</text><text x="32" y="610">NACL</text></g>
<g text-anchor="middle"><text x="210" y="208" font-size="16" fill="var(--text)" style="font-weight:700">Public subnet</text><text x="210" y="228" font-size="16" fill="var(--text-dim)" style="font-weight:400">10.0.1.0/24</text><text x="210" y="248" font-size="16" fill="${C.blue}" style="font-weight:600">default → IGW</text></g>
<g text-anchor="middle"><text x="210" y="410" font-size="16" fill="var(--text)" style="font-weight:700">Private app subnet</text><text x="210" y="430" font-size="16" fill="var(--text-dim)" style="font-weight:400">10.0.2.0/24</text><text x="210" y="450" font-size="16" fill="${C.amber}" style="font-weight:600">default → NAT GW</text></g>
<g text-anchor="middle"><text x="210" y="612" font-size="16" fill="var(--text)" style="font-weight:700">Private DB subnet</text><text x="210" y="632" font-size="16" fill="var(--text-dim)" style="font-weight:400">10.0.3.0/24</text><text x="210" y="652" font-size="16" fill="${C.red}" style="font-weight:600">no default route</text></g>
<rect x="36" y="272" width="128" height="48" rx="8" fill="var(--panel)" stroke="${C.amber}" stroke-width="2"/>
<text x="100" y="302" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">NAT GW</text>
<g fill="none" stroke="var(--text-dim)" stroke-width="1.5" stroke-dasharray="2 4"><rect x="244" y="264" width="150" height="90" rx="10"/><rect x="244" y="466" width="150" height="90" rx="10"/><rect x="244" y="668" width="150" height="90" rx="10"/></g>
<g font-size="16" fill="var(--text-dim)" style="font-weight:700"><text x="254" y="346">SG</text><text x="254" y="548">SG</text><text x="254" y="750">SG</text></g>
<rect x="252" y="272" width="136" height="48" rx="8" fill="var(--panel)" stroke="${C.blue}" stroke-width="2"/>
<text x="320" y="302" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">Load balancer</text>
<rect x="252" y="474" width="136" height="48" rx="8" fill="var(--panel)" stroke="${C.blue}" stroke-width="2"/>
<text x="320" y="504" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">App server</text>
<path d="M260 684a60 9 0 1 0 120 0a60 9 0 1 0-120 0M260 684v36a60 9 0 0 0 120 0v-36" fill="var(--panel)" stroke="${C.green}" stroke-width="2"/>
<text x="320" y="716" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">Database</text>
<line x1="320" y1="52" x2="320" y2="76" stroke="${C.blue}" stroke-width="2.5"/>${arrowDown(320, 88, C.blue)}
<line x1="320" y1="126" x2="320" y2="260" stroke="${C.blue}" stroke-width="2.5"/>${arrowDown(320, 272, C.blue)}
<line x1="320" y1="320" x2="320" y2="462" stroke="${C.blue}" stroke-width="2.5"/>${arrowDown(320, 474, C.blue)}
<line x1="320" y1="522" x2="320" y2="668" stroke="${C.green}" stroke-width="2.5"/>${arrowDown(320, 680, C.green)}
<g fill="none" stroke="${C.amber}" stroke-width="2.5" stroke-dasharray="7 5"><path d="M252 498H100V332"/><path d="M100 272V138"/><path d="M100 88V64"/></g>
${arrowUp(100, 320, C.amber)}${arrowUp(100, 126, C.amber)}${arrowUp(100, 52, C.amber)}
${badge(344, 68, '1', C.blue)}${badge(344, 596, '2', C.green)}${badge(76, 68, '3', C.amber)}${badge(176, 482, '3', C.amber)}
</svg>
<figcaption>สถาปัตยกรรมแบบย่อเพื่อการสอน ไม่ใช่แบบ High Availability สำหรับใช้งานจริง (ระบบจริงกระจายหลาย Availability Zone) · เส้นทึบสีน้ำเงิน ① Internet → IGW → Load balancer → App server · เส้นทึบสีเขียว ② App server → Database · เส้นประสีส้ม ③ App server ออกอินเทอร์เน็ตแบบ IPv4 ผ่าน NAT GW (แบบ zonal ใน public subnet) และ IGW · กรอบเส้นประคือขอบเขต subnet ที่ NACL ตรวจ กรอบจุดคือ Security Group ที่ผูกกับ resource</figcaption>
</figure>`;

  const nested = `<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
<svg id="d4-sg-nacl-nested" viewBox="0 0 420 300" role="img" aria-label="ทราฟฟิกจาก client ภายนอกต้องผ่าน NACL ที่ขอบ subnet ก่อนเป็นจุดที่ 1 แล้วจึงผ่าน Security Group ที่ผูกกับ network interface ของ web server เป็นจุดที่ 2 ส่วน app server ใน subnet เดียวกันมี Security Group ของตนเอง" style="display:block;width:100%;max-width:500px;height:auto;margin:0 auto">
<rect x="4" y="118" width="96" height="56" rx="8" fill="var(--panel)" stroke="var(--text-dim)" stroke-width="2"/>
<text x="52" y="152" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">Client</text>
<rect x="136" y="10" width="280" height="282" rx="12" fill="var(--panel-2)" stroke="var(--text-dim)" stroke-width="2" stroke-dasharray="8 5"/>
<text x="150" y="36" font-size="16" fill="var(--text)" style="font-weight:700">Subnet · NACL</text>
<g fill="none" stroke="${C.blue}" stroke-width="1.75" stroke-dasharray="2 4"><rect x="236" y="64" width="168" height="100" rx="10"/><rect x="236" y="184" width="168" height="96" rx="10"/></g>
<rect x="250" y="80" width="140" height="50" rx="8" fill="var(--panel)" stroke="var(--text)" stroke-width="2"/>
<text x="320" y="111" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">Web server</text>
<text x="246" y="156" font-size="16" fill="${C.blue}" style="font-weight:700">SG · ENI</text>
<rect x="250" y="196" width="140" height="50" rx="8" fill="var(--panel)" stroke="var(--text)" stroke-width="2"/>
<text x="320" y="227" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">App server</text>
<text x="246" y="272" font-size="16" fill="${C.blue}" style="font-weight:700">SG · ENI</text>
<line x1="100" y1="146" x2="186" y2="146" stroke="${C.blue}" stroke-width="2.5"/>
<path d="M186 146V105H238" fill="none" stroke="${C.blue}" stroke-width="2.5"/>
<polygon points="250,105 238,99 238,111" fill="${C.blue}"/>
${badge(136, 146, '1', 'var(--text)')}
${badge(236, 105, '2', C.blue)}
</svg>
<figcaption>① NACL ตรวจทุกแพ็กเก็ตที่ข้ามขอบ subnet ทั้งขาเข้าและขาออกแยกกัน ② Security Group ตรวจที่ network interface (ENI) ของ resource แต่ละตัว ทราฟฟิกจากภายนอกต้องผ่านทั้งสองชั้นจึงถึงเซิร์ฟเวอร์ ส่วนทราฟฟิกระหว่าง resource ใน subnet เดียวกันไม่ข้ามขอบ subnet จึงไม่ผ่าน NACL มีเพียง SG ตรวจ</figcaption>
</figure>`;

  const sgSim = `<div class="re-interactive" data-re-interactive="d4-sg-nacl-sim">
<p class="re-sim-eyebrow" lang="en">STATIC CASE SET · STATEFUL VS. STATELESS</p>
<p class="re-sim-title">คำขอผ่านเข้าไปได้ แต่คำตอบกลับออกมาได้หรือไม่</p>
<p class="re-sim-note">การเชื่อมต่อที่ใช้: client ใช้ source port 49152 ส่งคำขอไปยัง server port 443 คำตอบกลับวิ่งจาก server port 443 ไปยัง client port 49152 · สมมติว่า route และ control อื่นถูกต้อง และไม่ได้จำลอง TCP handshake ครบทุกแพ็กเก็ต</p>

<p class="re-sim-note">ชุดกรณีแบบเปิดดู ไม่ใช่ตัวจำลองสด อ่านกฎของแต่ละกรณี คาดว่าคำขอและคำตอบจะผ่านหรือไม่ แล้วเปิดกรณีนั้นเพื่อตรวจ</p>
<details class="re-self-check"><summary>กรณี 1: <strong>Security Group</strong> · inbound allow TCP 443 · ไม่ได้เพิ่มกฎ outbound สำหรับคำตอบ</summary><p><strong>คำขอ client:49152 → server:443</strong> — ผ่าน</p><p><strong>คำตอบ server:443 → client:49152</strong> — ผ่านอัตโนมัติ เพราะ SG ติดตามการเชื่อมต่อ (stateful)</p><p><strong>ผล</strong> — <strong>สำเร็จ</strong></p></details>
<details class="re-self-check"><summary>กรณี 2: <strong>NACL</strong> · inbound allow TCP 443 · outbound มีแค่กฎ deny ค่าเริ่มต้น</summary><p><strong>คำขอ client:49152 → server:443</strong> — ผ่าน server สร้างคำตอบแล้ว</p><p><strong>คำตอบ server:443 → client:49152</strong> — <strong>ถูกบล็อกที่ NACL ขาออก</strong> ไม่มีกฎอนุญาตพอร์ต 49152</p><p><strong>ผล</strong> — <strong>Timeout</strong> ฝั่ง client</p></details>
<details class="re-self-check"><summary>กรณี 3: <strong>NACL</strong> · inbound allow TCP 443 · outbound allow TCP 1024–65535</summary><p><strong>คำขอ client:49152 → server:443</strong> — ผ่าน</p><p><strong>คำตอบ server:443 → client:49152</strong> — ผ่าน เพราะกฎขาออกครอบคลุม ephemeral port</p><p><strong>ผล</strong> — <strong>สำเร็จ</strong></p></details>
<details class="re-self-check"><summary>กรณี 4: <strong>SG หรือ NACL</strong> · ไม่มีกฎอนุญาต TCP 443 ขาเข้า (หรือ NACL deny)</summary><p><strong>คำขอ client:49152 → server:443</strong> — <strong>ถูกบล็อกขาเข้า</strong></p><p><strong>คำตอบ server:443 → client:49152</strong> — ไม่มีคำตอบ เพราะคำขอไปไม่ถึง server</p><p><strong>ผล</strong> — <strong>ล้มเหลว</strong></p></details>

<details class="re-self-check"><summary>ทำไมกรณี 2 จึงหลอกตา</summary><p>ผู้ดูแลมักเห็นว่าเปิด 443 ขาเข้าแล้วจึงคิดว่าเสร็จ แต่ NACL เป็น stateless จึงไม่จำว่าแพ็กเก็ตขาออกเป็นคำตอบของคำขอที่อนุญาตไว้ ทุกแพ็กเก็ตขาออกถูกประเมินกับกฎ outbound ใหม่ คำตอบที่มุ่งไปพอร์ต 49152 จึงตกกฎ deny ค่าเริ่มต้น server ทำงานปกติ แต่ client ไม่ได้รับอะไรกลับจนหมดเวลา</p></details>
</div>`;

  return [
    h3('topic-4-3-cloud-network-controls', '4.3.6 Cloud Network Architecture &amp; Security Controls: สถาปัตยกรรมเครือข่ายคลาวด์'),
    '',
    'การรักษาความปลอดภัยเครือข่ายบนคลาวด์อาศัย **การกำหนดค่าเชิงซอฟต์แวร์ (Software-Defined)** ลูกค้าไม่ได้เดินสายหรือติดตั้งไฟร์วอลล์กายภาพเอง แต่สร้างเครือข่ายเสมือน แบ่ง subnet เขียน route และตั้งกฎกรองทราฟฟิกผ่าน console หรือ API หัวข้อนี้ใช้ศัพท์ของ AWS เป็นตัวอย่าง และบอกชื่อที่ต่างกันของผู้ให้บริการอื่นเมื่อจำเป็น',
    '',
    h4plain('ชิ้นส่วนที่ต้องรู้จักก่อนอ่านแผนผัง', 'var(--space-xl)'),
    '',
    rows([
      ['cloud', C.blue, '<strong>VPC / VNet</strong> — เครือข่ายเสมือนส่วนตัวที่แยกเป็นเอกเทศบนคลาวด์ของผู้ให้บริการ ลูกค้าควบคุมช่วง IP, subnet และ route table ได้เหมือนศูนย์ข้อมูลส่วนตัว AWS และ Google Cloud เรียกว่า VPC ส่วน Azure เรียกว่า Virtual Network (VNet)'],
      ['hash', C.blue, '<strong>CIDR block</strong> — ช่วง IP ที่จัดให้ VPC หรือ subnet เช่น 10.0.0.0/16 คือทั้ง VPC และ 10.0.1.0/24 คือ subnet ย่อยภายใน'],
      ['network', C.blue, '<strong>Subnet</strong> — ช่วง IP ย่อยภายใน VPC ที่ใช้วาง resource ตามระดับการเปิดเผย จะเป็น public หรือ private ขึ้นกับ route table ที่ผูกอยู่'],
      ['route', C.blue, '<strong>Route table</strong> — ตารางกำหนดว่าแพ็กเก็ตที่ไปปลายทางใดจะถูกส่งไปที่ target ใด เลือกเส้นทางที่ตรงที่สุด (longest prefix match) และทุก route table มีเส้นทาง local ภายใน VPC'],
      ['globe', C.blue, '<strong>Internet Gateway (IGW)</strong> — ประตูที่ผูกกับ VPC ให้ทราฟฟิกระหว่าง VPC กับอินเทอร์เน็ตผ่านได้ resource ต้องมี public IP และมี route ไปยัง IGW จึงสื่อสารกับอินเทอร์เน็ตโดยตรง'],
      ['arrow-up-right', C.amber, '<strong>NAT Gateway</strong> — บริการแปลงที่อยู่ที่ให้ resource ใน private subnet เริ่มการเชื่อมต่อ IPv4 ออกไปภายนอกได้ แต่ภายนอกเริ่มการเชื่อมต่อเข้ามาหา resource เหล่านั้นผ่าน NAT ไม่ได้ ในแผนผังนี้เป็นแบบ zonal ซึ่งสร้างใน public subnet และผูก Elastic IP'],
      ['shield', C.blue, '<strong>Security Group (SG)</strong> — ตัวกรองแบบ stateful ที่ผูกกับ resource หรือ network interface (ENI) ไม่ใช่ไฟร์วอลล์ภายใน Guest OS'],
      ['filter', C.blue, '<strong>Network ACL (NACL)</strong> — ตัวกรองแบบ stateless ที่ระดับ subnet ตรวจขาเข้าและขาออกแยกกัน มีทั้ง Allow และ Deny เรียงตาม rule number']
    ]),
    '',
    h4('network', C.blue, 'แผนผัง VPC แบบย่อ: สามชั้น สามเส้นทาง', 'var(--space-xl)'),
    '',
    'อ่านจากบนลงล่าง ทราฟฟิกจากผู้ใช้เข้าทาง IGW ถึง load balancer ใน public subnet แล้วส่งต่อให้ app server ใน private subnet ซึ่งคุยกับฐานข้อมูลในชั้นในสุด ส่วนการออกอินเทอร์เน็ตของ app server ใช้อีกเส้นทางหนึ่งผ่าน NAT gateway',
    '',
    vpc,
    '',
    rows([
      ['route', C.blue, '<strong>เส้นทาง ① ขาเข้าและคำตอบ</strong> — ผู้ใช้เชื่อมต่อ HTTPS ผ่าน IGW ถึง load balancer ซึ่งส่งต่อไปยัง app server คำตอบย้อนทางเดิมกลับไปหาผู้ใช้ load balancer อยู่ใน public subnet เพราะต้องรับการเชื่อมต่อจากอินเทอร์เน็ต'],
      ['database', C.green, '<strong>เส้นทาง ② ภายใน VPC</strong> — app server ส่งคำสั่งไปยังฐานข้อมูลผ่าน route local ของ VPC และ SG ของฐานข้อมูลอนุญาตเฉพาะทราฟฟิกจาก SG ของ app server'],
      ['arrow-up-right', C.amber, '<strong>เส้นทาง ③ ขาออกที่ได้รับอนุญาต</strong> — app server ดาวน์โหลด patch ผ่าน NAT gateway ซึ่งส่งต่อออก IGW คำตอบกลับมาตามการเชื่อมต่อที่ NAT ติดตามไว้ แต่ไม่มีใครบนอินเทอร์เน็ตเริ่มเชื่อมต่อเข้า app server <strong>ผ่าน NAT gateway</strong> ได้'],
      ['lock', C.red, '<strong>ฐานข้อมูลไม่มีเส้นทางออกอินเทอร์เน็ต</strong> — route table ของ DB subnet มีเพียงเส้นทาง local จึงไม่มีทั้งทางเข้าและทางออกกับอินเทอร์เน็ต ไม่มีเส้นทาง NAT ที่ทำให้ฐานข้อมูลเริ่มการเชื่อมต่อออกไปได้']
    ]),
    '',
    h4plain('Public Subnet vs. Private Subnet', 'var(--space-xl)'),
    '',
    'แผนผังแบ่ง subnet เป็นสามชั้น แต่สิ่งที่ทำให้ subnet หนึ่งเป็น public หรือ private ไม่ใช่ชื่อที่ตั้งไว้ หากเป็น **route table ที่ผูกอยู่**: subnet ที่มี route ไปยัง IGW คือ public subnet ตารางนี้เทียบผลที่ตามมาทีละประเด็น',
    '',
    '| ประเด็น | Public subnet | Private subnet |',
    '| --- | --- | --- |',
    '| Route ไปอินเทอร์เน็ต | มี route ไปยัง **Internet Gateway (IGW)** โดยตรง | **ไม่มี** route ตรงไปยัง IGW |',
    '| Resource ที่เหมาะ | Load Balancer, Bastion Host, NAT gateway แบบ zonal | App server, ฐานข้อมูล และงานภายใน |',
    '| Addressing | Resource ต้องมี public IPv4 หรือ Elastic IP จึงสื่อสารกับอินเทอร์เน็ตโดยตรง | ใช้ private IP ภายใน VPC |',
    '| การออกอินเทอร์เน็ต | ออกผ่าน IGW ได้ เมื่อ resource มี public IP และ SG กับ NACL อนุญาต | ไม่จำเป็นเสมอไป ถ้าต้องการ ใช้ทางควบคุม เช่น **NAT Gateway** สำหรับ IPv4 |',
    '| ความต้องการด้านความปลอดภัย | SG และ NACL ต้องเปิดเฉพาะพอร์ตที่ให้บริการ | ป้องกันจากการเข้าถึงภายนอกโดยโครงสร้าง แต่ยังต้องคุมทราฟฟิกภายใน |',
    '',
    'ทางเลือกสำหรับการออกอินเทอร์เน็ตจาก private subnet ขึ้นกับสถาปัตยกรรมและนโยบาย:',
    '',
    rows([
      ['arrow-up-right', C.amber, '<strong>NAT Gateway</strong> — บริการ managed ที่ AWS ดูแลความพร้อมใช้งานและการขยายให้ มีสองโหมด: <strong>zonal</strong> สร้างใน public subnet ของ Availability Zone หนึ่ง (AWS แนะนำหนึ่งตัวต่อ AZ เพื่อความทนทาน) และ <strong>regional</strong> ซึ่งไม่ต้องระบุ subnet และขยายข้าม AZ ตามที่ workload อยู่ให้อัตโนมัติ ใช้หลักกับการออกอินเทอร์เน็ตแบบ IPv4 (NAT gateway แบบ zonal ยังรองรับ NAT64 ให้ระบบ IPv6-only คุยกับปลายทาง IPv4 ได้) ข้อจำกัดของโหมด regional คือไม่รองรับ private NAT และการขยายเข้า AZ ใหม่อาจใช้เวลาถึงราว 60 นาที'],
      ['server', C.dim, '<strong>NAT instance</strong> — EC2 instance ที่ลูกค้าตั้งค่าเป็น NAT เอง ลูกค้าต้องดูแล patch การขยาย และความพร้อมใช้งานเอง'],
      ['globe', C.dim, '<strong>Egress-only Internet Gateway</strong> — สำหรับ <strong>IPv6</strong> ซึ่งไม่ใช้ NAT ให้ instance เริ่มการเชื่อมต่อ IPv6 ออกไปได้ แต่กันการเชื่อมต่อที่เริ่มจากอินเทอร์เน็ตเข้ามา']
    ]),
    '',
    note('alert-triangle', C.amber, '<strong>สามความเข้าใจผิดที่พบบ่อย</strong> — private subnet ไม่ได้ต้องมี NAT ทุกครั้ง (ฐานข้อมูลที่ไม่ต้องออกภายนอกไม่ควรมี) · resource ใน public subnet ไม่ได้เข้าถึงจากอินเทอร์เน็ตได้ทุกตัว ต้องมี public IP และ SG/NACL ต้องอนุญาตด้วย · NAT ไม่ใช่ไฟร์วอลล์ มันกันการเชื่อมต่อที่เริ่มจากภายนอกได้ แต่ไม่ได้กรองตามนโยบายว่าขาออกไปที่ใดได้บ้าง'),
    '',
    h4('table', C.blue, 'หลักฐานจาก Route Table', 'var(--space-xl)'),
    '',
    'ถึงตรงนี้เป็นคำอธิบาย ส่วนนี้คือสิ่งที่ผู้ดูแลเปิดดูจริงใน console เพื่อยืนยันว่าแต่ละ subnet ออกอินเทอร์เน็ตทางไหน หรือไม่มีทางออกเลย แต่ละกลุ่มตรงกับ subnet หนึ่งชั้นในแผนผัง',
    '',
    '<p style="margin:0;font-size:0.875rem;color:var(--text-dim)"><strong>SYNTHETIC FIXTURE</strong> · AWS route table ตามแผนผังด้านบน (ตัวอย่างเพื่อการสอน ไม่ใช่ config ที่นำไป deploy ได้ทันที)</p>',
    '',
    routeTable(),
    '',
    'วิธีอ่าน: route table เลือกแถวที่ **destination ตรงกับปลายทางได้เจาะจงที่สุด** แพ็กเก็ตไปยัง 10.0.3.25 ตรงทั้ง 10.0.0.0/16 และ 0.0.0.0/0 แต่ /16 เจาะจงกว่า จึงส่งแบบ local ภายใน VPC ส่วนแพ็กเก็ตไปยัง 198.51.100.7 ตรงเฉพาะ 0.0.0.0/0 จึงไปที่ target ของ default route ตารางนี้พิสูจน์ได้ว่าแพ็กเก็ต **ไปทางไหน** แต่ไม่ได้พิสูจน์ว่า **ได้รับอนุญาต** ซึ่งเป็นหน้าที่ของ SG และ NACL',
    '',
    h4('shield', C.blue, 'Security Group vs. Network ACL', 'var(--space-xl)'),
    '',
    'Route table ตอบว่าแพ็กเก็ต **ไปทางไหน** ส่วนคำถามว่า **อนุญาตหรือไม่** ตอบด้วยตัวกรองสองชั้นที่ทำงานคนละระดับ: **Network ACL** ที่ขอบ subnet และ **Security Group** ที่ network interface ของแต่ละ resource แพ็กเก็ตจากอินเทอร์เน็ตต้องผ่านทั้งสองชั้นตามลำดับในภาพ',
    '',
    nested,
    '',
    '| ประเด็น | Security Group (AWS) | Network ACL (AWS) | Azure NSG (เพื่อเทียบ) |',
    '| --- | --- | --- | --- |',
    '| ขอบเขต | resource / network interface (ENI) | subnet | subnet หรือ NIC |',
    '| State | **Stateful** — คำตอบของการเชื่อมต่อที่อนุญาตผ่านอัตโนมัติ | **Stateless** — ประเมินขาเข้าและขาออกแยกกัน | **Stateful** |',
    '| ชนิดกฎ | Allow เท่านั้น | Allow และ Deny | Allow และ Deny |',
    '| ลำดับการประเมิน | พิจารณากฎทั้งหมดรวมกัน | เรียงตาม rule number เลขน้อยก่อน ตรงกฎแรกแล้วหยุด | เรียงตาม priority |',
    '| ทราฟฟิกที่ไม่ตรงกฎใด | ถูกปฏิเสธ (SG ที่สร้างใหม่ไม่มีกฎขาเข้า และเปิดขาออกทั้งหมดเป็นค่าเริ่มต้น) | ตกกฎ `*` ที่ deny ท้ายตาราง | ตกกฎค่าเริ่มต้นของ NSG: อนุญาตทราฟฟิกภายใน VNet และ Azure Load Balancer ขาเข้า อนุญาต Internet ขาออก แล้วจึง DenyAll |',
    '',
    note('alert-triangle', C.amber, '<strong>อย่าเหมารวมทุกผู้ให้บริการ</strong> — ความต่าง stateful/stateless ข้างต้นเป็นพฤติกรรมของ AWS ผู้ให้บริการอื่นมีรายละเอียดต่างกัน เช่น Azure NSG เป็น stateful และมีทั้ง Allow/Deny โดยผูกกับ subnet หรือ NIC ได้ ข้อสอบที่ระบุผู้ให้บริการต้องตอบตามผู้ให้บริการนั้น'),
    '',
    h4('refresh-cw', C.blue, 'Stateful vs. Stateless: ดูทั้งขาไปและขากลับ', 'var(--space-xl)'),
    '',
    'คำว่า stateful และ stateless ต่างกันที่คำถามเดียว: <em>ตัวกรองจำได้ไหมว่าแพ็กเก็ตขากลับเป็นคำตอบของคำขอที่อนุญาตไปแล้ว</em> ตามการเชื่อมต่อ HTTPS หนึ่งครั้งผ่านตัวกรองทั้งสองแบบ:',
    '',
    sideBySide([`<div style="border-top:4px solid var(--re-viz-blue);padding-top:var(--space-sm)"><p style="margin:0;display:flex;gap:var(--space-xs);align-items:flex-start">${icon('shield', { size: 22, color: C.blue, mt: 3 })}<strong>Security Group · stateful (จำการเชื่อมต่อ)</strong></p><ol style="margin:var(--space-xs) 0 0;padding-left:1.5em"><li style="margin-top:var(--space-xs)">คำขอจาก client <code>198.51.100.7:49152</code> ไปยัง server <code>:443</code> ตรงกฎ inbound allow TCP 443 จึงผ่าน</li><li style="margin-top:var(--space-xs)">SG บันทึกการเชื่อมต่อนี้ไว้ (connection tracking): IP และพอร์ตต้นทาง IP และพอร์ตปลายทาง และโปรโตคอล</li><li style="margin-top:var(--space-xs)">คำตอบจาก <code>:443</code> กลับไปยัง <code>:49152</code> ตรงกับการเชื่อมต่อที่บันทึกไว้ จึงผ่านทันที <strong>โดยไม่ต้องดูกฎ outbound</strong></li><li style="margin-top:var(--space-xs)">เมื่อการเชื่อมต่อจบหรือหมดเวลา รายการติดตามถูกลบ แพ็กเก็ตใหม่ต้องผ่านกฎอีกครั้ง</li></ol></div>`, `<div style="border-top:4px solid var(--re-viz-amber);padding-top:var(--space-sm)"><p style="margin:0;display:flex;gap:var(--space-xs);align-items:flex-start">${icon('filter', { size: 22, color: C.amber, mt: 3 })}<strong>Network ACL · stateless (ไม่จำการเชื่อมต่อ)</strong></p><ol style="margin:var(--space-xs) 0 0;padding-left:1.5em"><li style="margin-top:var(--space-xs)">คำขอเดียวกันถูกเทียบกับกฎ inbound ตามลำดับ rule number ตรงกฎ allow TCP 443 จึงผ่าน</li><li style="margin-top:var(--space-xs)">NACL <strong>ไม่บันทึกอะไรไว้</strong> จึงไม่รู้ว่าแพ็กเก็ตถัดไปเป็นคำตอบของคำขอนี้</li><li style="margin-top:var(--space-xs)">คำตอบขาออกไปยังพอร์ต 49152 ถูกเทียบกับกฎ outbound เหมือนแพ็กเก็ตใหม่ ต้องมีกฎ allow ช่วง ephemeral เช่น 1024–65535 มิฉะนั้นตกกฎ <code>*</code> deny</li><li style="margin-top:var(--space-xs)">ผลคือ NACL ต้องเขียนกฎให้ครบทั้งสองทิศ ส่วน SG เขียนเฉพาะทิศที่เริ่มการเชื่อมต่อ</li></ol></div>`], 280),
    '',
    '<p style="margin-top:var(--space-lg)">ชุดกรณีด้านล่างใช้การเชื่อมต่อเดียวกันนี้ แล้วเปลี่ยนกฎทีละกรณี บางกรณีเป็นการทวนสิ่งที่เพิ่งอ่าน บางกรณีต้องคิดต่อ ลองตอบก่อนเปิดดูผล</p>',
    '',
    sgSim,
    '',
    h4('table', C.blue, 'หลักฐานจาก NACL Rule Table', 'var(--space-xl)'),
    '',
    '<p style="margin:0;font-size:0.875rem;color:var(--text-dim)"><strong>SYNTHETIC FIXTURE</strong> · NACL ของ public subnet ที่มี load balancer รับ HTTPS (IPv4 เท่านั้น ตัวอย่างเพื่อการสอน)</p>',
    '',
    '**Inbound rules**',
    '',
    '@@compact',
    '| Rule # | Traffic | Source | Action |',
    '| ---: | --- | --- | --- |',
    '| 100 | TCP 443 | `0.0.0.0/0` | ALLOW |',
    '| 110 | TCP 1024–65535 | `0.0.0.0/0` | ALLOW |',
    '| `*` | All traffic | `0.0.0.0/0` | DENY |',
    '',
    '**Outbound rules**',
    '',
    '@@compact',
    '| Rule # | Traffic | Destination | Action |',
    '| ---: | --- | --- | --- |',
    '| 100 | TCP 1024–65535 | `0.0.0.0/0` | ALLOW |',
    '| 110 | TCP 443 | `0.0.0.0/0` | ALLOW |',
    '| `*` | All traffic | `0.0.0.0/0` | DENY |',
    '',
    rows([
      ['hash', C.blue, '<strong>Inbound 100</strong> รับคำขอ HTTPS จากผู้ใช้ · <strong>Outbound 100</strong> ปล่อยคำตอบกลับไปยัง ephemeral port ของ client ถ้าไม่มีแถวนี้ จะเกิดกรณีที่ 2 ในตารางจำลองด้านบน'],
      ['hash', C.blue, '<strong>Outbound 110</strong> ให้ resource ใน subnet เริ่ม HTTPS ออกไป และ <strong>Inbound 110</strong> รับคำตอบที่กลับมายัง ephemeral port เพราะ NACL ไม่จำการเชื่อมต่อ'],
      ['filter', C.dim, '<strong>กฎ * ท้ายตาราง</strong> ปฏิเสธทุกอย่างที่ไม่ตรงกฎก่อนหน้า กฎนี้ลบไม่ได้ NACL ค่าเริ่มต้นของ VPC อนุญาตทั้งหมด แต่ NACL ที่สร้างใหม่ปฏิเสธทั้งหมดจนกว่าจะเพิ่มกฎ'],
      ['info', C.blue, '<strong>ทำไมใช้ 1024–65535</strong> — client แต่ละระบบเลือก ephemeral port ต่างกัน (เช่น Linux หลายรุ่นใช้ 32768–60999 และ Windows ใช้ 49152–65535) AWS จึงแนะนำช่วงกว้างนี้สำหรับคำตอบ ช่วงกว้างนี้ก็เป็นการแลกกับความเข้มงวด จึงยังต้องมี SG ช่วยคุมระดับ resource']
    ]),
    '',
    h4('alert-triangle', C.amber, 'ส่วนเสริม · ภัยคุกคามบนคลาวด์ที่พบบ่อย และ control ที่ตอบ', 'var(--space-xl)'),
    '',
    'ภัยส่วนใหญ่บนคลาวด์ไม่ได้มาจากการเจาะโครงสร้างของผู้ให้บริการ แต่มาจาก <strong>ฝั่งที่ลูกค้ารับผิดชอบ</strong> ตาม Shared Responsibility Model ในหัวข้อ 4.3.3 ได้แก่ การตั้งค่า สิทธิ์ และข้อมูลประจำตัว ตารางนี้จับคู่ภัยแต่ละแบบกับ control ที่ลดความเสี่ยงนั้นโดยตรง',
    '',
    '@@grid',
    '| ภัยคุกคาม | เกิดอะไรขึ้น | Control ที่ตอบโดยตรง |',
    '| --- | --- | --- |',
    '| **Misconfiguration** | storage bucket ถูกตั้งเป็น public read โดยไม่ตั้งใจ ข้อมูลรั่วโดยไม่ต้องเจาะระบบ | secure baseline, Infrastructure as Code และการสแกน configuration อย่างต่อเนื่อง |',
    '| **Excessive permissions** | บัญชีหรือ service account มีสิทธิ์กว้างเกินงาน เมื่อถูกยึดจึงเสียหายมาก | Least privilege และทบทวนสิทธิ์เป็นระยะ |',
    '| **Compromised credentials / API keys** | API key ถูก commit ขึ้น Git ผู้โจมตีนำไปเรียก Cloud API ในนามองค์กร | MFA, secret manager, หมุนเวียนคีย์ (rotation) และเลี่ยงคีย์อายุยาว |',
    '| **Insecure APIs** | API ตรวจสิทธิ์หรือ input ไม่ดี เปิดทางเข้าข้อมูล | Authentication, authorization และ input validation ที่ API |',
    '| **Unpatched workloads** | OS หรือแอปบน IaaS ที่ลูกค้าต้องดูแลเองยังมีช่องโหว่ เช่น VM เปิด RDP 3389 ให้ <code>0.0.0.0/0</code> | Patch management และจำกัดการเข้าถึงด้วย SG / NACL ตามหัวข้อนี้ |',
    '| **Data exfiltration** | ข้อมูลถูกส่งออกโดยไม่ได้รับอนุญาต | Data classification, DLP, จำกัดทราฟฟิกขาออก (egress filtering) และ monitoring ด้วย audit / flow logs |',
    '| **Shadow IT** | หน่วยงานใช้บริการคลาวด์เองโดยไม่ผ่านการอนุมัติ องค์กรจึงมองไม่เห็นและควบคุมไม่ได้ | นโยบายการใช้คลาวด์ และการค้นหาบริการที่ใช้อยู่จริง |',
    '| **Vendor dependency / outage** | บริการเดียวล่มแล้วธุรกิจหยุดตาม | แผนความต่อเนื่อง หลาย AZ หรือหลาย Region (ดูด้านล่าง) |',
    '',
    aside('ส่วนเสริม · การปกป้องข้อมูลบนคลาวด์', '<strong>Encryption in transit</strong> ใช้ TLS · <strong>Encryption at rest</strong> เข้ารหัสข้อมูลบน disk, database และ object storage · ความปลอดภัยของการเข้ารหัสขึ้นกับ <strong>การจัดการกุญแจ (key management)</strong>: ใครเข้าถึงกุญแจได้ หมุนเวียนเมื่อไร และเก็บที่ไหน บริการ <strong>KMS</strong> ของผู้ให้บริการจัดการ lifecycle ของกุญแจให้ ส่วน <strong>HSM</strong> เป็นฮาร์ดแวร์เฉพาะที่กุญแจไม่ออกจากอุปกรณ์ ใช้เมื่อข้อกำหนดต้องการการควบคุมกุญแจสูงขึ้น · ทั้งหมดนี้เริ่มจาก <strong>data classification</strong> เพราะต้องรู้ก่อนว่าข้อมูลใดลับแค่ไหนจึงกำหนดนโยบายได้ · <strong>Data masking</strong> ซ่อนบางส่วนจากผู้ดู เช่น แสดงเลขบัญชีเป็น <code>••••••••9999</code> และ <strong>tokenization</strong> แทนค่าจริงด้วย token ที่ต้องจับคู่กลับผ่านระบบเฉพาะ ทั้งสองไม่ใช่การเข้ารหัสและไม่ได้แทนการกำหนดสิทธิ์ด้วย IAM · บริการ <strong>private endpoint</strong> ให้ resource เรียกบริการคลาวด์ผ่านเครือข่ายภายในโดยไม่ออกอินเทอร์เน็ต และ <strong>audit / activity logs</strong> ที่เก็บตามระยะ retention เป็นหลักฐานเมื่อต้องสืบสวน'),
    '',
    asideBlock('ส่วนเสริม · Availability และ DR บนคลาวด์', '<p style="margin:var(--space-xs) 0 0"><strong>Region</strong> คือพื้นที่ทางภูมิศาสตร์ของผู้ให้บริการ และใน Region มีหลาย <strong>Availability Zone (AZ)</strong> ที่แยก failure domain ออกจากกัน (รายละเอียดต่างกันตามผู้ให้บริการ) การวาง workload ซ้ำหลาย AZ ให้ <strong>redundancy</strong> และเมื่อ AZ หนึ่งล่ม ระบบ <strong>failover</strong> ไปส่วนสำรองได้ หากออกแบบไว้ล่วงหน้า</p><p style="margin:var(--space-sm) 0 0">สองเป้าหมายที่ใช้วัดแผน (ทบทวนจาก Domain 2): <strong>RTO</strong> คือเวลาสูงสุดที่ยอมให้บริการหยุดก่อนกู้กลับ และ <strong>RPO</strong> คือปริมาณข้อมูลย้อนหลังที่ยอมสูญเสีย เช่น backup ทุก 6 ชั่วโมงอาจเสียข้อมูลได้เกือบ 6 ชั่วโมง ถ้าองค์กรกำหนด RPO 1 ชั่วโมง ต้อง backup หรือ replicate อย่างน้อยทุก 1 ชั่วโมง</p><p style="margin:var(--space-sm) 0 0"><strong>Backup ไม่เท่ากับ High Availability</strong>: backup ช่วยกู้ข้อมูลภายหลัง แต่ไม่ได้ทำให้บริการทำงานต่อระหว่างเหตุ และ backup ใช้ได้จริงต่อเมื่อ <strong>ทดสอบการกู้คืน (restore test)</strong> แล้ว และถูกป้องกันไม่ให้ผู้โจมตีลบหรือแก้ไขได้</p>'),
    '',
    quiz('d4-436-check', '4.3.6 — Cloud Network Controls Check', [
      { id: 'd4-436-subnet', correct: 'private-nat',
        en: 'An application server must download operating-system updates from the internet over IPv4, but it must never accept connections that are initiated from the internet.',
        enQ: 'Where should the server BEST be placed?',
        th: 'Application server ต้องดาวน์โหลดอัปเดตระบบปฏิบัติการจากอินเทอร์เน็ตผ่าน IPv4 แต่ต้องไม่รับการเชื่อมต่อใด ๆ ที่เริ่มจากอินเทอร์เน็ตเลย',
        thQ: 'ควรวางเซิร์ฟเวอร์นี้ไว้ที่ใดจึงเหมาะสมที่สุด?',
        options: [
          { id: 'public-ip', en: 'In a public subnet with a public IP address and a default route to the IGW', th: 'ใน public subnet พร้อม public IP และ default route ไปยัง IGW' },
          { id: 'private-nat', en: 'In a private subnet whose default route points to a NAT gateway', th: 'ใน private subnet ที่ default route ชี้ไปยัง NAT gateway' },
          { id: 'private-igw', en: 'In a private subnet whose default route points directly to the IGW', th: 'ใน private subnet ที่ default route ชี้ตรงไปยัง IGW' },
          { id: 'no-route', en: 'In a private subnet with only the local route and no default route', th: 'ใน private subnet ที่มีเพียง route local และไม่มี default route' }
        ],
        why: 'Private subnet ที่ default route ไปยัง NAT gateway ให้เซิร์ฟเวอร์เริ่มการเชื่อมต่อ IPv4 ออกไปได้ แต่ภายนอกเริ่มเชื่อมต่อเข้ามาไม่ได้ Public subnet ที่มี public IP เปิดโอกาสให้ถูกเชื่อมต่อจากภายนอกหาก SG อนุญาต Subnet ที่มี route ตรงไป IGW ก็คือ public subnet แล้ว ไม่ใช่ private ส่วน subnet ที่มีแค่ route local ดาวน์โหลดอัปเดตจากอินเทอร์เน็ตไม่ได้' },
      { id: 'd4-436-stateless', correct: 'nacl-return',
        en: 'An inbound NACL rule allows TCP 443 to a web server, and the server&#39;s security group allows inbound TCP 443. Users report that their requests time out. The NACL&#39;s outbound rules allow only TCP 443.',
        enQ: 'What is the MOST likely cause?',
        th: 'NACL มีกฎขาเข้าอนุญาต TCP 443 ไปยัง web server และ security group ของเซิร์ฟเวอร์ก็อนุญาต TCP 443 ขาเข้า แต่ผู้ใช้แจ้งว่าคำขอหมดเวลา (timeout) โดยกฎขาออกของ NACL อนุญาตเพียง TCP 443',
        thQ: 'สาเหตุที่เป็นไปได้มากที่สุดคืออะไร?',
        options: [
          { id: 'nacl-return', en: 'The stateless NACL has no outbound rule for responses to ephemeral ports', th: 'NACL ซึ่งเป็น stateless ไม่มีกฎขาออกสำหรับคำตอบที่ไปยัง ephemeral port' },
          { id: 'sg-stateless', en: 'The security group is stateless and needs a matching outbound rule', th: 'Security group เป็น stateless และต้องมีกฎขาออกที่ตรงกัน' },
          { id: 'no-local', en: 'The route table is missing the local route for the VPC CIDR block', th: 'Route table ขาดเส้นทาง local ของช่วง CIDR ของ VPC' },
          { id: 'nat-blocks', en: 'The NAT gateway is blocking inbound HTTPS requests to the server', th: 'NAT gateway กำลังบล็อกคำขอ HTTPS ขาเข้าไปยังเซิร์ฟเวอร์' }
        ],
        why: 'NACL เป็น stateless จึงประเมินแพ็กเก็ตคำตอบขาออกกับกฎ outbound ใหม่ กฎขาออกอนุญาตเฉพาะพอร์ตปลายทาง 443 แต่คำตอบมุ่งไปยัง ephemeral port ของ client จึงตกกฎ * deny และถูกทิ้ง ทำให้ timeout Security group เป็น stateful คำตอบจึงผ่านอัตโนมัติ route local มีอยู่ในทุก route table เสมอ และ NAT gateway ไม่ได้อยู่บนเส้นทางคำขอขาเข้าจากอินเทอร์เน็ต' },
      { id: 'd4-436-deny', correct: 'nacl-deny',
        en: 'In AWS, a security team must explicitly deny traffic from one known malicious IP range to every instance in a subnet, while other internet traffic remains allowed.',
        enQ: 'Which control is the MOST suitable?',
        th: 'ใน AWS ทีมความปลอดภัยต้องปฏิเสธทราฟฟิกจากช่วง IP อันตรายที่ทราบแล้วช่วงหนึ่งอย่างชัดเจน ไปยังทุก instance ใน subnet หนึ่ง ขณะที่ทราฟฟิกอินเทอร์เน็ตอื่นยังได้รับอนุญาต',
        thQ: 'Control ใดเหมาะสมที่สุด?',
        options: [
          { id: 'sg-deny', en: 'A security group, because it evaluates explicit deny rules on each ENI', th: 'Security group เพราะประเมินกฎ deny แบบชัดเจนบนแต่ละ ENI' },
          { id: 'route-local', en: 'A route table entry that sends the range to the local target', th: 'รายการใน route table ที่ส่งช่วง IP นั้นไปยัง target local' },
          { id: 'nacl-deny', en: 'A network ACL, because it supports explicit deny rules at the subnet level', th: 'Network ACL เพราะรองรับกฎ deny แบบชัดเจนในระดับ subnet' },
          { id: 'nat-filter', en: 'A NAT gateway, because it filters inbound traffic by source address', th: 'NAT gateway เพราะกรองทราฟฟิกขาเข้าตามที่อยู่ต้นทาง' }
        ],
        why: 'NACL ของ AWS รองรับกฎ Deny และมีผลกับทุก resource ใน subnet จึงเหมาะกับการบล็อกช่วง IP ที่รู้ว่าอันตราย (โดยวางกฎ deny ให้ rule number ต่ำกว่ากฎ allow) Security group มีแต่กฎ Allow จึงสร้างกฎ deny ไม่ได้ route table ไม่ใช่กลไกกรองตามต้นทาง และ NAT gateway ไม่ใช่ไฟร์วอลล์ที่กรองตามนโยบาย' }
    ])
  ].join('\n');
}

// ---------- Objective 4.3 synthesis ----------
function synthesis() {
  return [
    `<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;font-size:1.125rem;${topicRule}">${icon('graduation-cap', { size: 22, color: C.blue, mt: 2 })}<span>Objective 4.3 Knowledge Check: ทบทวนทั้งหกหัวข้อ</span></h4>`,
    '',
    'ชุดนี้ผสมหัวข้อ 4.3.1–4.3.6 และมีโจทย์ข้ามหัวข้อ อ่านคำสำคัญในคำถาม เช่น BEST, MOST และ PRIMARILY แล้วตัดตัวเลือกที่ถูกบางส่วนแต่ไม่ตอบสิ่งที่ถาม',
    '',
    quiz('d4-43-synthesis', 'Objective 4.3 — Cloud Security Synthesis', [
      { id: 'd4-43s-measured', correct: 'measured',
        en: 'A monthly report shows each department&#39;s compute hours, storage, and data transfer so that cloud costs can be charged back internally. Departments did not request any new resources this month.',
        enQ: 'Which characteristic does this MOST directly reflect?',
        th: 'รายงานประจำเดือนแสดงชั่วโมงประมวลผล พื้นที่จัดเก็บ และปริมาณข้อมูลรับส่งของแต่ละแผนก เพื่อนำค่าใช้คลาวด์ไปเรียกเก็บภายในองค์กร โดยเดือนนี้ไม่มีแผนกใดขอทรัพยากรใหม่',
        thQ: 'คุณลักษณะใดสะท้อนในสถานการณ์นี้โดยตรงมากที่สุด?',
        options: [
          { id: 'pooling', en: 'Resource pooling', th: 'Resource Pooling (การรวมทรัพยากรเป็นพูลกลาง)' },
          { id: 'ondemand', en: 'On-demand self-service', th: 'On-Demand Self-Service (การบริการตนเองตามความต้องการ)' },
          { id: 'elasticity', en: 'Rapid elasticity', th: 'Rapid Elasticity (ความยืดหยุ่นที่รวดเร็ว)' },
          { id: 'measured', en: 'Measured service', th: 'Measured Service (บริการที่วัดปริมาณได้)' }
        ],
        why: 'การวัด รายงาน และเรียกเก็บตามการใช้งานคือ Measured Service โจทย์ระบุว่าไม่มีการขอทรัพยากรใหม่ On-Demand Self-Service จึงไม่ใช่ประเด็น Resource Pooling พูดถึงการใช้ทรัพยากรร่วมแบบ multi-tenant และ Rapid Elasticity พูดถึงการขยายหรือหดตาม Demand ซึ่งโจทย์ไม่ได้กล่าวถึง' },
      { id: 'd4-43s-scaleout', correct: 'horizontal',
        en: 'Before a sales event, an administrator manually adds four identical web servers behind a load balancer through the portal and removes them when the event ends.',
        enQ: 'Which statement is MOST accurate?',
        th: 'ก่อนช่วงจัดโปรโมชัน ผู้ดูแลระบบเพิ่ม web server ที่เหมือนกันสี่เครื่องไว้หลัง load balancer ด้วยตนเองผ่าน portal และนำออกเมื่อจบงาน',
        thQ: 'ข้อความใดถูกต้องมากที่สุด?',
        options: [
          { id: 'vertical', en: 'It is vertical scaling, because the total capacity of the service increased', th: 'เป็น vertical scaling เพราะความจุรวมของบริการเพิ่มขึ้น' },
          { id: 'not-elastic', en: 'It cannot be elasticity, because elasticity must always be automatic', th: 'ไม่ใช่ elasticity เพราะ elasticity ต้องเป็นอัตโนมัติเสมอ' },
          { id: 'horizontal', en: 'It is horizontal scaling and can still demonstrate rapid elasticity', th: 'เป็น horizontal scaling และยังแสดง rapid elasticity ได้' },
          { id: 'pooling', en: 'It is resource pooling, because the servers share one load balancer', th: 'เป็น resource pooling เพราะเซิร์ฟเวอร์ใช้ load balancer ร่วมกัน' }
        ],
        why: 'การเพิ่มและลดจำนวนเครื่องคือ horizontal scaling (scale out / in) และ NIST ระบุว่า elasticity เป็นอัตโนมัติในบางกรณีเท่านั้น การปรับด้วยมือที่จัดสรรและคืนได้รวดเร็วจึงยังแสดง elasticity ได้ Vertical scaling คือการขยายเครื่องเดิม ไม่ใช่เพิ่มจำนวนเครื่อง และการใช้ load balancer ร่วมกันไม่ใช่ความหมายของ resource pooling' },
      { id: 'd4-43s-bucket', correct: 'customer-config',
        en: 'A storage bucket in an organization&#39;s cloud account is configured to allow public reads, and confidential files are exposed. The provider&#39;s storage service itself operated as documented.',
        enQ: 'Under the shared responsibility model, whose failure is this PRIMARILY?',
        th: 'Storage bucket ในบัญชีคลาวด์ขององค์กรถูกตั้งค่าให้ใครก็อ่านได้ ทำให้ไฟล์ลับรั่วไหล ขณะที่บริการ storage ของผู้ให้บริการทำงานตามเอกสารทุกประการ',
        thQ: 'ตามโมเดลความรับผิดชอบร่วม ความผิดพลาดนี้เป็นของฝ่ายใดเป็นหลัก?',
        options: [
          { id: 'customer-config', en: 'The customer, through its configuration responsibility', th: 'ลูกค้า ในฐานะความรับผิดชอบด้านการตั้งค่า' },
          { id: 'provider-physical', en: 'The provider, through its physical security duties', th: 'ผู้ให้บริการ ในฐานะหน้าที่ด้านความปลอดภัยทางกายภาพ' },
          { id: 'provider-hv', en: 'The provider, through its hypervisor isolation duties', th: 'ผู้ให้บริการ ในฐานะหน้าที่แยก tenant ด้วย hypervisor' },
          { id: 'equal', en: 'Both parties equally, as with every storage issue', th: 'ทั้งสองฝ่ายเท่ากัน เหมือนปัญหา storage ทุกกรณี' }
        ],
        why: 'การกำหนดว่าใครอ่าน bucket ได้เป็นการตัดสินใจและการตั้งค่าที่ลูกค้าควบคุม (security IN the cloud) เมื่อบริการทำงานตามเอกสาร ความผิดพลาดจึงอยู่ที่การตั้งค่าของลูกค้า ความปลอดภัยทางกายภาพและการแยก tenant ด้วย hypervisor เป็นหน้าที่ผู้ให้บริการแต่ไม่ใช่สาเหตุในโจทย์ และความรับผิดชอบร่วมไม่ได้แปลว่าแบ่งเท่ากันทุกกรณี' },
      { id: 'd4-43s-faas', correct: 'faas-modern',
        en: 'A developer proposes moving a file-processing job to a function as a service (FaaS) platform and claims that, because FaaS is fully managed, the security team will have nothing left to secure.',
        enQ: 'Which statement BEST corrects the developer?',
        th: 'นักพัฒนาเสนอย้ายงานประมวลผลไฟล์ไปไว้บนแพลตฟอร์ม Function as a Service (FaaS) และอ้างว่า FaaS ถูกบริหารให้ทั้งหมด ทีมความปลอดภัยจึงไม่เหลืออะไรต้องดูแล',
        thQ: 'ข้อความใดแก้ความเข้าใจของนักพัฒนาได้ดีที่สุด?',
        options: [
          { id: 'provider-code', en: 'The provider secures the function code and its permissions, because it runs and scales the code', th: 'ผู้ให้บริการรักษาความปลอดภัยของโค้ดฟังก์ชันและสิทธิ์ของฟังก์ชัน เพราะผู้ให้บริการเป็นผู้รันและ scale โค้ดนั้น' },
          { id: 'faas-modern', en: 'It is an event-driven approach where the customer still owns function code and permissions', th: 'เป็นแนวทางแบบ event-driven ที่ลูกค้ายังเป็นเจ้าของโค้ดฟังก์ชันและสิทธิ์' },
          { id: 'no-servers', en: 'It runs code without any servers, so no infrastructure exists to secure', th: 'รันโค้ดโดยไม่มีเซิร์ฟเวอร์เลย จึงไม่มีโครงสร้างพื้นฐานให้ต้องรักษาความปลอดภัย' },
          { id: 'contract', en: 'The security team only needs to review the provider contract and SLA', th: 'ทีมความปลอดภัยต้องตรวจเพียงสัญญาและ SLA ของผู้ให้บริการเท่านั้น' }
        ],
        why: 'FaaS เป็นแนวทางสมัยใหม่แบบ event-driven ที่ผู้ให้บริการดูแลโครงสร้างพื้นฐาน runtime และการ scale แต่ลูกค้ายังรับผิดชอบโค้ด trigger และสิทธิ์ของฟังก์ชัน ผู้ให้บริการรันโค้ดแต่ไม่ได้รับผิดชอบความถูกต้องและความปลอดภัยของโค้ดที่ลูกค้าเขียน คำว่า serverless ยังมีเซิร์ฟเวอร์ที่ผู้ให้บริการดูแล และการตรวจสัญญาหรือ SLA ไม่ได้แทนการกำหนดสิทธิ์ trigger และการตรวจโค้ดของลูกค้า' },
      { id: 'd4-43s-private', correct: 'depends',
        en: 'A manager states, &quot;Moving our workloads to a private cloud will automatically make our data more secure than it would be in any public cloud.&quot;',
        enQ: 'What is the BEST response?',
        th: 'ผู้จัดการคนหนึ่งกล่าวว่า "การย้าย workload ไป Private Cloud จะทำให้ข้อมูลของเราปลอดภัยกว่าอยู่บน Public Cloud ใด ๆ โดยอัตโนมัติ"',
        thQ: 'คำตอบใดดีที่สุด?',
        options: [
          { id: 'onprem', en: 'Correct, because private clouds are always located on premises', th: 'ถูกต้อง เพราะ Private Cloud ตั้งอยู่ในองค์กรเสมอ' },
          { id: 'tenancy', en: 'Correct, because single tenancy prevents configuration mistakes', th: 'ถูกต้อง เพราะการเป็น single-tenant ป้องกันการตั้งค่าผิดพลาดได้' },
          { id: 'depends', en: 'Not necessarily, because security depends on controls and operations', th: 'ไม่จำเป็นเสมอไป เพราะความปลอดภัยขึ้นกับ control และการดูแลจริง' },
          { id: 'third-party', en: 'Incorrect, because private clouds cannot be hosted by third parties', th: 'ไม่ถูกต้อง เพราะ Private Cloud ให้บุคคลที่สามโฮสต์ไม่ได้' }
        ],
        why: 'Private Cloud ให้การควบคุมเฉพาะองค์กรมากขึ้น แต่ไม่ได้ปลอดภัยกว่าทุกทางเลือกโดยอัตโนมัติ ผลจริงขึ้นกับ control การตั้งค่า และการดูแล Private Cloud ไม่จำเป็นต้องอยู่ในองค์กรและให้บุคคลที่สามโฮสต์ได้ ส่วน single-tenancy ไม่ได้ป้องกันความผิดพลาดในการตั้งค่า' },
      { id: 'd4-43s-order', correct: 'rule100',
        en: 'An AWS network ACL contains inbound rule 100 ALLOW TCP 443 from 0.0.0.0/0 and inbound rule 200 DENY TCP 443 from 203.0.113.0/24. A request arrives from 203.0.113.10 to port 443.',
        enQ: 'What happens to the request at the NACL?',
        th: 'Network ACL ของ AWS มีกฎขาเข้าลำดับ 100 ALLOW TCP 443 จาก 0.0.0.0/0 และกฎขาเข้าลำดับ 200 DENY TCP 443 จาก 203.0.113.0/24 จากนั้นมีคำขอจาก 203.0.113.10 มายังพอร์ต 443',
        thQ: 'คำขอนี้จะเป็นอย่างไรที่ NACL?',
        options: [
          { id: 'deny-wins', en: 'Denied, because a deny rule always overrides an allow rule', th: 'ถูกปฏิเสธ เพราะกฎ deny ชนะกฎ allow เสมอ' },
          { id: 'rule100', en: 'Allowed, because rule 100 is evaluated first and matches', th: 'ได้รับอนุญาต เพราะกฎ 100 ถูกประเมินก่อนและตรงเงื่อนไข' },
          { id: 'specific', en: 'Denied, because rule 200 matches a more specific range', th: 'ถูกปฏิเสธ เพราะกฎ 200 ตรงกับช่วง IP ที่เจาะจงกว่า' },
          { id: 'sg-needed', en: 'Allowed only if the security group also contains a deny', th: 'ได้รับอนุญาตก็ต่อเมื่อ security group มีกฎ deny ด้วย' }
        ],
        why: 'NACL ของ AWS ประเมินกฎตาม rule number จากน้อยไปมาก และหยุดที่กฎแรกที่ตรง กฎ 100 ตรงก่อนจึงอนุญาต กฎ deny ลำดับ 200 จึงไม่ถูกใช้ (deny ไม่ได้ชนะ allow โดยอัตโนมัติ ลำดับต่างหากที่ตัดสิน) ถ้าต้องการบล็อกช่วงนี้ต้องให้กฎ deny มีเลขน้อยกว่า ความเจาะจงของ CIDR ใช้กับการเลือก route ไม่ใช่ลำดับกฎ NACL และ security group มีเฉพาะกฎ Allow' },
      { id: 'd4-43s-dbroute', correct: 'no-route',
        en: 'A database sits in a private subnet whose route table contains only the local route for the VPC. An auditor asks whether the database can initiate connections to hosts on the internet.',
        enQ: 'What is the BEST answer?',
        th: 'ฐานข้อมูลอยู่ใน private subnet ที่ route table มีเพียงเส้นทาง local ของ VPC ผู้ตรวจสอบถามว่าฐานข้อมูลสามารถเริ่มการเชื่อมต่อไปยังเครื่องบนอินเทอร์เน็ตได้หรือไม่',
        thQ: 'คำตอบใดดีที่สุด?',
        options: [
          { id: 'igw', en: 'Yes, through the internet gateway that is attached to the VPC', th: 'ได้ ผ่าน internet gateway ที่ผูกอยู่กับ VPC' },
          { id: 'nat-auto', en: 'Yes, because a NAT gateway automatically serves every subnet', th: 'ได้ เพราะ NAT gateway ให้บริการทุก subnet โดยอัตโนมัติ' },
          { id: 'sg-out', en: 'Yes, as long as its security group allows outbound traffic', th: 'ได้ ตราบใดที่ security group อนุญาตทราฟฟิกขาออก' },
          { id: 'no-route', en: 'No, because no route sends its traffic toward the internet', th: 'ไม่ได้ เพราะไม่มี route ที่ส่งทราฟฟิกออกไปทางอินเทอร์เน็ต' }
        ],
        why: 'แพ็กเก็ตต้องมี route ไปยัง target ที่ออกอินเทอร์เน็ตได้ เช่น IGW หรือ NAT gateway เมื่อ route table มีเพียง local ฐานข้อมูลจึงเริ่มการเชื่อมต่อออกอินเทอร์เน็ตไม่ได้ การมี IGW ผูกกับ VPC ไม่พอถ้า subnet ไม่มี route ไปหา NAT gateway ใช้ได้เฉพาะ subnet ที่มี route ชี้ไปหาเท่านั้น และกฎขาออกของ security group อนุญาตทราฟฟิก แต่ไม่ได้สร้างเส้นทาง' },
      { id: 'd4-43s-nsg', correct: 'nsg-stateful',
        en: 'An organization moving a workload from AWS to Azure assumes that Azure network security groups (NSGs) behave exactly like AWS network ACLs.',
        enQ: 'Which difference is MOST important to correct this assumption?',
        th: 'องค์กรที่กำลังย้าย workload จาก AWS ไป Azure เข้าใจว่า network security group (NSG) ของ Azure ทำงานเหมือน network ACL ของ AWS ทุกประการ',
        thQ: 'ความแตกต่างใดสำคัญที่สุดในการแก้ความเข้าใจนี้?',
        options: [
          { id: 'nsg-stateful', en: 'Azure NSGs are stateful and can be associated with a subnet or a NIC', th: 'Azure NSG เป็น stateful และผูกกับ subnet หรือ NIC ได้' },
          { id: 'nsg-allow', en: 'Azure NSGs support only allow rules, unlike AWS network ACLs', th: 'Azure NSG รองรับเฉพาะกฎ allow ต่างจาก network ACL ของ AWS' },
          { id: 'nsg-stateless', en: 'Azure NSGs are stateless and need explicit rules for return traffic', th: 'Azure NSG เป็น stateless และต้องมีกฎชัดเจนสำหรับทราฟฟิกตอบกลับ' },
          { id: 'nsg-guest', en: 'Azure NSGs are enforced only by the firewall inside the guest OS', th: 'Azure NSG บังคับใช้โดยไฟร์วอลล์ภายใน Guest OS เท่านั้น' }
        ],
        why: 'Azure NSG เป็น stateful มีทั้งกฎ Allow และ Deny และผูกกับ subnet หรือ NIC ได้ จึงไม่ได้เหมือน NACL ของ AWS ที่เป็น stateless ตัวเลือก "เฉพาะ allow" ผิดเพราะ NSG มี Deny ตัวเลือก stateless ผิดเพราะ NSG ติดตามการเชื่อมต่อ และ NSG เป็น control ของแพลตฟอร์ม ไม่ใช่ไฟร์วอลล์ภายใน Guest OS' }
    ])
  ].join('\n');
}


// ---------- Table rendering ----------
// The shared stylesheet gives markdown tables with 3+ columns a 9rem header floor, which forces horizontal
// scrolling on phones. 4.3 therefore renders its tables locally as raw HTML (no shared CSS change):
//   * compact tables (default for <= 3 columns, or a preceding '@@raw' marker) -> plain table, columns shrink to fit;
//   * wide prose tables (>= 4 columns, or '@@grid') -> dimension-first cards whose cells wrap side by side.
const inlineMd = t => t.replace(/\x60([^\x60]+)\x60/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const plainLen = t => t.replace(/<[^>]+>/g, '').replace(/\*\*|\x60/g, '').length;
const splitRow = line => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
function rawTable(head, align, body, matrix = false, compact = false) {
  // word-break:normal overrides the shared cell rule (break-word) that otherwise splits words letter by letter.
  // Matrix mode: fixed layout, label column keeps ~40%, five narrow centred C/P columns share the rest.
  const narrow = i => matrix && i > 0;
  const al = i => narrow(i) ? 'center' : (align[i] || 'left');
  const pad = i => narrow(i) ? '8px 4px' : compact ? '8px 6px' : '8px 10px';
  const th = (c, i) => '<th scope="col" style="text-align:' + al(i) + ';padding:' + pad(i) + ';border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word' + (narrow(i) ? ';width:12.5%;font-size:0.8125rem;padding-inline:2px' : '') + (!matrix && !compact && plainLen(c) <= 8 && !/s/.test(c) ? ';white-space:nowrap' : '') + '">' + inlineMd(c) + '</th>';
  const td = (c, i) => (i === 0 ? '<th scope="row" style="text-align:' + al(i) + ';font-weight:600;' : '<td style="text-align:' + al(i) + ';' + (narrow(i) ? 'font-weight:700;' : '')) + 'padding:' + pad(i) + ';border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">' + inlineMd(c) + (i === 0 ? '</th>' : '</td>');
  return '<div class="d4-table" style="overflow-x:auto;margin-block:var(--space-lg);border:1px solid var(--line);border-radius:8px;background:var(--panel)"><table style="width:100%;border-collapse:collapse;' + (matrix ? 'table-layout:fixed;font-size:0.875rem;' : compact ? 'font-size:0.875rem;' : 'font-size:0.9375rem;') + 'line-height:1.55"><thead><tr>' + head.map(th).join('') + '</tr></thead><tbody>' + body.map(r => '<tr>' + r.map(td).join('') + '</tr>').join('') + '</tbody></table></div>';
}
function gridTable(head, body) {
  const numeric = body.every(r => /^[\d,.\s]+$/.test(r[0].replace(/\*\*/g, '')));
  const out = ['<div class="d4-compare" style="margin-block:var(--space-lg)">'];
  body.forEach(r => {
    const title = numeric ? inlineMd(head[0]) + ' ' + inlineMd(r[0]) : inlineMd(r[0]);
    const cells = r.slice(1).map((c, i) => '<div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">' + inlineMd(head[i + 1]) + '</span><span style="display:block;line-height:1.6">' + inlineMd(c) + '</span></div>').join('');
    out.push('<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">' + title + '</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)">' + cells + '</div></div>');
  });
  out.push('</div>');
  return out.join('\n');
}
export function convertTables(text) {
  const lines = text.split('\n'); const out = []; let mode = null;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (l === '@@raw' || l === '@@grid' || l === '@@matrix' || l === '@@compact') { mode = l.slice(2); continue; }
    if (/^\|/.test(l) && i + 1 < lines.length && /^\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const head = splitRow(l); const align = splitRow(lines[i + 1]).map(c => /:$/.test(c) ? 'right' : 'left');
      const body = []; i += 2;
      while (i < lines.length && /^\|/.test(lines[i])) body.push(splitRow(lines[i++]));
      i--;
      const m = mode || (head.length <= 3 ? 'raw' : 'grid');
      out.push(m === 'grid' ? gridTable(head, body) : rawTable(head, align, body, m === 'matrix', m === 'compact'));
      mode = null; continue;
    }
    out.push(l);
  }
  return out.join('\n');
}

export function buildSlice() {
  const parts = [
    '<section class="reading-objective-section reading-structured-objective" id="obj-4-3">',
    '',
    '## Objective 4.3: Understand Cloud Security',
    '',
    `<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>การประมวลผลแบบคลาวด์นำมาซึ่งความยืดหยุ่นและการประหยัดต่อขนาด แต่ก็เปลี่ยนโฉมหน้าของความรับผิดชอบด้านความมั่นคงปลอดภัยไปอย่างสิ้นเชิง:</p>`,
    '',
    topic1(), '', topic2(), '', topic3(), '', topic4(), '', topic5(), '', topic6(), '', synthesis(),
    '',
    '</section>',
    '',
    ''
  ];
  return convertTables(parts.join('\n'));
}
