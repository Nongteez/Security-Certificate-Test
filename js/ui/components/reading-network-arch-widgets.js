/**
 * Domain 4 — Objective 4.2: Understand Network Security Architecture
 * Interactive Network Security Architecture & Traffic Flow Lab widgets.
 * All data is deterministic, offline, and explicitly labeled synthetic.
 * Uses parser-safe SVG primitives only (no <ellipse>, <defs>, <marker>, <tspan>, <style>).
 */

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function captureFocusSelector(host) {
  const active = document.activeElement;
  if (!active || !host.contains(active)) return null;
  for (const attr of active.attributes) {
    if (attr.name.startsWith('data-na-')) {
      return attr.value
        ? `[${attr.name}="${CSS.escape(attr.value)}"]`
        : `[${attr.name}]`;
    }
  }
  return null;
}

function withFocusRestored(host, fn) {
  const sel = captureFocusSelector(host);
  fn();
  if (sel) {
    const next = host.querySelector(sel);
    if (next && typeof next.focus === 'function') {
      next.focus({ preventScroll: true });
    }
  }
}

/* ==========================================================================
   Reusable Semantic Network SVG Icon Primitives (24x24 coord space)
   ========================================================================== */
function iconAt(type, x, y, color) {
  const s = `stroke="${color}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  if (type === 'globe') {
    return `<g transform="translate(${x},${y})" ${s}><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.8 2.6 4.2 5.7 4.2 9s-1.4 6.4-4.2 9c-2.8-2.6-4.2-5.7-4.2-9s1.4-6.4 4.2-9z"/></g>`;
  }
  if (type === 'firewall') {
    return `<g transform="translate(${x},${y})" ${s}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.5h18"/><path d="M3 14.5h18"/><path d="M9 4v5.5"/><path d="M15 9.5v5"/><path d="M9 14.5V20"/></g>`;
  }
  if (type === 'switch') {
    return `<g transform="translate(${x},${y})" ${s}><rect x="2.5" y="7" width="19" height="10" rx="2"/><path d="M6 12h4"/><path d="M14 12h4"/><path d="M8.5 10l2 2-2 2"/><path d="M15.5 10l-2 2 2 2"/></g>`;
  }
  if (type === 'router') {
    return `<g transform="translate(${x},${y})" ${s}><circle cx="12" cy="12" r="9"/><path d="M12 5v14"/><path d="M5 12h14"/><path d="M9.5 7.5L12 5l2.5 2.5"/><path d="M9.5 16.5L12 19l2.5-2.5"/></g>`;
  }
  if (type === 'server') {
    return `<g transform="translate(${x},${y})" ${s}><rect x="4" y="3" width="16" height="7" rx="1.5"/><rect x="4" y="13" width="16" height="7" rx="1.5"/><circle cx="7.5" cy="6.5" r="0.9" fill="${color}" stroke="none"/><circle cx="7.5" cy="16.5" r="0.9" fill="${color}" stroke="none"/><path d="M11 6.5h5.5"/><path d="M11 16.5h5.5"/></g>`;
  }
  if (type === 'pc') {
    return `<g transform="translate(${x},${y})" ${s}><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8"/><path d="M12 16v4"/></g>`;
  }
  if (type === 'db') {
    return `<g transform="translate(${x},${y})" ${s}><path d="M5 6.5C5 4.8 8.1 3.5 12 3.5s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3z"/><path d="M5 6.5v11c0 1.7 3.1 3 7 3s7-1.3 7-3v-11"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/></g>`;
  }
  if (type === 'shield') {
    return `<g transform="translate(${x},${y})" ${s}><path d="M12 3l7 3v5.5c0 4.6-3 8.2-7 9.5-4-1.3-7-4.9-7-9.5V6l7-3z"/><path d="M9 12l2 2 4-4"/></g>`;
  }
  if (type === 'lock') {
    return `<g transform="translate(${x},${y})" ${s}><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></g>`;
  }
  return '';
}

function inlineIconSvg(type) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${iconAt(type, 0, 0, 'currentColor')}</svg>`;
}

function arrowHead(x, y, dir, color) {
  if (dir === 'right') return `<polygon points="${x},${y} ${x - 8},${y - 4.5} ${x - 8},${y + 4.5}" fill="${color}"/>`;
  if (dir === 'left') return `<polygon points="${x},${y} ${x + 8},${y - 4.5} ${x + 8},${y + 4.5}" fill="${color}"/>`;
  if (dir === 'down') return `<polygon points="${x},${y} ${x - 4.5},${y - 8} ${x + 4.5},${y - 8}" fill="${color}"/>`;
  if (dir === 'up') return `<polygon points="${x},${y} ${x - 4.5},${y + 8} ${x + 4.5},${y + 8}" fill="${color}"/>`;
  return '';
}

/* ==========================================================================
   1. Network Segmentation Lab (Topic 4.2.1)
   ========================================================================== */
function mountSegmentationLab(content, listen) {
  const host = content.querySelector('[data-re-interactive="na-segmentation-lab"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  let mode = 'flat'; // 'flat' | 'segmented'
  let compromised = false;

  const hosts = [
    { id: 'PC-01', role: 'Workstation', seg: 'ws', icon: 'pc' },
    { id: 'PC-02', role: 'Workstation', seg: 'ws', icon: 'pc' },
    { id: 'APP-01', role: 'App Server', seg: 'app', icon: 'server' },
    { id: 'APP-02', role: 'App Server', seg: 'app', icon: 'server' },
    { id: 'DB-01', role: 'Database', seg: 'db', icon: 'db' },
    { id: 'DB-02', role: 'Database', seg: 'db', icon: 'db' }
  ];

  function hostState(h) {
    if (!compromised) return 'normal';
    if (h.id === 'PC-01') return 'compromised';
    if (mode === 'flat') return 'reachable';
    return h.seg === 'ws' ? 'reachable' : 'isolated';
  }

  function stateStyle(st) {
    if (st === 'compromised') return { stroke: 'var(--na-red)', fill: 'var(--na-red-bg)', badge: 'COMPROMISED', badgeColor: 'var(--na-red)' };
    if (st === 'reachable') return { stroke: 'var(--na-amber)', fill: 'var(--na-amber-bg)', badge: 'REACHABLE', badgeColor: 'var(--na-amber)' };
    if (st === 'isolated') return { stroke: 'var(--na-green)', fill: 'var(--na-green-bg)', badge: 'POLICY BLOCKED', badgeColor: 'var(--na-green)' };
    return { stroke: 'var(--na-border-strong)', fill: 'var(--na-surface-2)', badge: 'NORMAL', badgeColor: 'var(--text-dim)' };
  }

  function renderFlatSvg() {
    const positions = [
      { id: 'PC-01', x: 36, y: 158 },
      { id: 'PC-02', x: 142, y: 158 },
      { id: 'APP-01', x: 248, y: 158 },
      { id: 'APP-02', x: 354, y: 158 },
      { id: 'DB-01', x: 460, y: 158 },
      { id: 'DB-02', x: 566, y: 158 }
    ];
    const lineCol = compromised ? 'var(--na-amber)' : 'var(--na-slate)';
    const nodes = positions.map(p => {
      const h = hosts.find(item => item.id === p.id);
      const st = hostState(h);
      const sty = stateStyle(st);
      const cx = p.x + 44;
      const lineStroke = st === 'compromised' ? 'var(--na-red)' : lineCol;
      return `
        <line x1="${cx}" y1="112" x2="${cx}" y2="${p.y}" stroke="${lineStroke}" stroke-width="${compromised ? 2.4 : 1.8}" ${st === 'reachable' ? 'stroke-dasharray="5 3"' : ''}/>
        <rect x="${p.x}" y="${p.y}" width="88" height="82" rx="10" fill="${sty.fill}" stroke="${sty.stroke}" stroke-width="2"/>
        ${iconAt(h.icon, p.x + 32, p.y + 8, sty.stroke)}
        <text x="${cx}" y="${p.y + 47}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">${h.id}</text>
        <text x="${cx}" y="${p.y + 62}" text-anchor="middle" font-size="12" fill="var(--text-dim)">${h.role}</text>
        <text x="${cx}" y="${p.y + 76}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${sty.badgeColor}">${st === 'compromised' ? 'Compromised' : st === 'reachable' ? 'Reachable' : 'Ready'}</text>`;
    }).join('');

    return `
      <svg viewBox="0 0 690 278" role="img" aria-label="Flat Network topology with shared switch connecting PC-01, PC-02, APP-01, APP-02, DB-01, and DB-02">
        <rect x="16" y="14" width="658" height="248" rx="14" fill="var(--na-slate-bg)" stroke="var(--na-slate)" stroke-width="1.8" stroke-dasharray="6 4"/>
        <text x="34" y="38" font-size="13.5" font-weight="700" fill="var(--na-slate)">Single Flat Network (Shared Broadcast &amp; Reachability Domain — No Internal Firewall)</text>
        <rect x="245" y="54" width="200" height="58" rx="10" fill="var(--na-surface)" stroke="${lineCol}" stroke-width="2"/>
        ${iconAt('switch', 260, 71, lineCol)}
        <text x="360" y="79" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)">Shared L2 Switch</text>
        <text x="360" y="98" text-anchor="middle" font-size="12" fill="var(--text-dim)">No Inter-Segment ACL</text>
        <line x1="80" y1="112" x2="610" y2="112" stroke="${lineCol}" stroke-width="${compromised ? 2.6 : 1.8}" ${compromised ? 'stroke-dasharray="6 3"' : ''}/>
        ${nodes}
      </svg>`;
  }

  function renderSegmentedSvg() {
    const segs = [
      { key: 'ws', title: 'Workstation Segment', color: 'var(--na-blue)', bg: 'var(--na-blue-bg)', x: 18, items: ['PC-01', 'PC-02'] },
      { key: 'app', title: 'Application Segment', color: 'var(--na-amber)', bg: 'var(--na-amber-bg)', x: 244, items: ['APP-01', 'APP-02'] },
      { key: 'db', title: 'Database Segment', color: 'var(--na-purple)', bg: 'var(--na-purple-bg)', x: 470, items: ['DB-01', 'DB-02'] }
    ];
    const fwX = 222;
    const fwY = 18;
    const blocks = segs.map(seg => {
      const segCx = seg.x + 101;
      const blocked = compromised && seg.key !== 'ws';
      const linkColor = blocked ? 'var(--na-red)' : (compromised && seg.key === 'ws' ? 'var(--na-red)' : 'var(--na-teal)');
      const hostBoxes = seg.items.map((hid, idx) => {
        const h = hosts.find(item => item.id === hid);
        const st = hostState(h);
        const sty = stateStyle(st);
        const hx = seg.x + 12 + idx * 92;
        const hy = 166;
        return `
          <rect x="${hx}" y="${hy}" width="86" height="82" rx="9" fill="${sty.fill}" stroke="${sty.stroke}" stroke-width="2"/>
          ${iconAt(h.icon, hx + 31, hy + 8, sty.stroke)}
          <text x="${hx + 43}" y="${hy + 47}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">${h.id}</text>
          <text x="${hx + 43}" y="${hy + 62}" text-anchor="middle" font-size="12" fill="var(--text-dim)">${h.role}</text>
          <text x="${hx + 43}" y="${hy + 76}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${sty.badgeColor}">${st === 'compromised' ? 'Compromised' : st === 'reachable' ? 'Reachable' : st === 'isolated' ? 'Blocked' : 'Ready'}</text>`;
      }).join('');
      const pathMarkup = seg.key === 'ws'
        ? `<path d="M ${segCx} 130 L ${segCx} 96 L 285 96 L 285 78" fill="none" stroke="${linkColor}" stroke-width="2.2"/>`
        : seg.key === 'app'
          ? `<line x1="345" y1="78" x2="345" y2="130" stroke="${linkColor}" stroke-width="2.2" ${blocked ? 'stroke-dasharray="5 4"' : ''}/>`
          : `<path d="M ${segCx} 130 L ${segCx} 96 L 405 96 L 405 78" fill="none" stroke="${linkColor}" stroke-width="2.2" ${blocked ? 'stroke-dasharray="5 4"' : ''}/>`;
      const blockBadge = blocked
        ? `<rect x="${segCx - 42}" y="99" width="84" height="22" rx="6" fill="var(--na-surface)" stroke="none"/><rect x="${segCx - 42}" y="99" width="84" height="22" rx="6" fill="var(--na-red-bg)" stroke="var(--na-red)" stroke-width="1.4"/><text x="${segCx}" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-red)">✕ DENY</text>`
        : '';
      return `
        ${pathMarkup}
        ${blockBadge}
        <rect x="${seg.x}" y="130" width="202" height="132" rx="12" fill="${seg.bg}" stroke="${seg.color}" stroke-width="1.8" stroke-dasharray="6 4"/>
        <text x="${segCx}" y="153" text-anchor="middle" font-size="13" font-weight="700" fill="${seg.color}">${seg.title}</text>
        ${hostBoxes}`;
    }).join('');

    return `
      <svg viewBox="0 0 690 278" role="img" aria-label="Segmented Network topology with central Firewall enforcing policies between Workstation, Application, and Database segments">
        <rect x="${fwX}" y="${fwY}" width="246" height="60" rx="11" fill="var(--na-teal-bg)" stroke="var(--na-teal)" stroke-width="2.2"/>
        ${iconAt('firewall', fwX + 14, fwY + 18, 'var(--na-teal)')}
        <text x="${fwX + 138}" y="${fwY + 26}" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--na-teal)">Firewall / ACL Enforcer</text>
        <text x="${fwX + 138}" y="${fwY + 46}" text-anchor="middle" font-size="12" fill="var(--text)">Default Deny Cross-Segment</text>
        ${blocks}
      </svg>`;
  }

  function render() {
    const confirmedCount = compromised ? 1 : 0;
    const reachableCount = !compromised ? 0 : (mode === 'flat' ? 5 : 1);
    const blockedCount = !compromised ? 0 : (mode === 'flat' ? 0 : 4);
    const explain = !compromised
      ? 'สถานะเริ่มต้นปกติ (Baseline): ยังไม่เกิดการบุกรุก ลองสลับโหมด <strong>Flat Network</strong> กับ <strong>Segmented Network</strong> แล้วกด <strong>Simulate Compromise (PC-01)</strong> เพื่อเปรียบเทียบขอบเขตเครื่องที่อาจถูกเข้าถึงต่อได้ (Reachability)'
      : mode === 'flat'
        ? '<strong>ผลใน Flat Network (จำลอง):</strong> พบว่า <code>PC-01</code> ถูกยืนยันการบุกรุก (<strong>1 เครื่อง</strong>) และอีก <strong>5 เครื่อง</strong> (<code>PC-02</code>, <code>APP-01</code>, <code>APP-02</code>, <code>DB-01</code>, <code>DB-02</code>) อยู่ในสถานะ <strong>Potentially Reachable</strong> เพราะอยู่บนเครือข่ายเดียวกันโดยไม่มี Firewall/ACL กั้นกลาง — <em>หมายเหตุ: Reachable ≠ ถูกเจาะแล้วทุกเครื่อง แต่พื้นที่เสี่ยง (Blast Radius) กว้างมาก</em>'
        : '<strong>ผลใน Segmented Network (จำลอง):</strong> พบว่า <code>PC-01</code> ถูกยืนยันการบุกรุก (<strong>1 เครื่อง</strong>) ส่วน <code>PC-02</code> ใน Workstation Segment เดียวกันยังคง <strong>Potentially Reachable</strong> (<strong>1 เครื่อง</strong>) ขณะที่ <code>APP-01/02</code> และ <code>DB-01/02</code> <strong>ไม่ถูกเข้าถึงได้ภายใต้นโยบาย Default Deny ตัวอย่างนี้</strong> — <em>ข้อจำกัด: ไม่รับประกันการกักกัน 100% หากมีเส้นทางที่อนุญาตไว้หรือจุดบังคับใช้ถูกเจาะ</em>';

    host.innerHTML = `
      <div class="re-na-head">
        <div>
          <p class="re-na-eyebrow" lang="en">Lab 4.2.1 · Synthetic 6-Host Model</p>
          <h4 class="re-na-title">เปรียบเทียบ Flat Network กับ Segmented Network เมื่อเกิดการบุกรุก</h4>
        </div>
        <div class="re-na-actions">
          <button type="button" class="re-na-btn re-na-btn-danger" data-na-compromise aria-pressed="${compromised}">${compromised ? 'Compromise Active (PC-01)' : 'Simulate Compromise (PC-01)'}</button>
          <button type="button" class="re-na-btn" data-na-reset>Reset</button>
        </div>
      </div>
      <div class="re-na-tabs" role="group" aria-label="Network topology mode">
        <button type="button" class="re-na-tab" data-na-mode="flat" aria-pressed="${mode === 'flat'}">Flat Network (เครือข่ายราบเรียบ)</button>
        <button type="button" class="re-na-tab" data-na-mode="segmented" aria-pressed="${mode === 'segmented'}">Segmented Network (แบ่งส่วน + Firewall)</button>
      </div>
      <div class="re-na-svg-scroll" tabindex="0" role="region" aria-label="Network segmentation topology diagram">
        ${mode === 'flat' ? renderFlatSvg() : renderSegmentedSvg()}
      </div>
      <div class="re-na-metrics" aria-live="polite">
        <div class="re-na-metric re-na-m-red">
          <span class="re-na-metric-lbl">Confirmed Compromised Hosts</span>
          <strong class="re-na-metric-val">${confirmedCount} / 6</strong>
          <span class="re-na-metric-sub">${compromised ? 'PC-01 ยืนยันว่าถูกเจาะ' : 'ยังไม่มีเครื่องถูกเจาะ'}</span>
        </div>
        <div class="re-na-metric re-na-m-amber">
          <span class="re-na-metric-lbl">Other Potentially Reachable Hosts</span>
          <strong class="re-na-metric-val">${reachableCount} / 5</strong>
          <span class="re-na-metric-sub">${!compromised ? 'ยังไม่จำลองเหตุการณ์' : mode === 'flat' ? 'PC-02, APP-01/02, DB-01/02' : 'PC-02 (เฉพาะเซกเมนต์เดียวกัน)'}</span>
        </div>
        <div class="re-na-metric re-na-m-green">
          <span class="re-na-metric-lbl">Policy-Restricted Segments</span>
          <strong class="re-na-metric-val">${blockedCount} hosts</strong>
          <span class="re-na-metric-sub">${mode === 'flat' ? 'ไม่มีนโยบายกั้นข้ามกลุ่ม' : 'APP & DB กั้นด้วย ACL ตัวอย่าง'}</span>
        </div>
      </div>
      <div class="re-na-feedback" aria-live="polite">
        <p>${explain}</p>
        <p class="re-na-footnote"><strong>สมมติฐานของแบบจำลอง:</strong> ผลลัพธ์ด้านบนสมมติว่านโยบาย ACL/Firewall ถูกบังคับใช้และทดสอบแล้ว โดยไม่แสดงเส้นทางที่อาจเปิดอนุญาตไว้เพื่อธุรกิจ หรือมาตรการบนเครื่องปลายทาง (Host FW/EDR) ที่ช่วยป้องกันเพิ่มเติม</p>
      </div>`;

    host.querySelectorAll('[data-na-mode]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => {
        mode = btn.dataset.naMode;
        render();
      }));
    });
    listen(host.querySelector('[data-na-compromise]'), 'click', () => withFocusRestored(host, () => {
      compromised = true;
      render();
    }));
    listen(host.querySelector('[data-na-reset]'), 'click', () => withFocusRestored(host, () => {
      mode = 'flat';
      compromised = false;
      render();
    }));
  }

  render();
}

/* ==========================================================================
   2. Firewall Policy Explorer (Topic 4.2.2)
   ========================================================================== */
function mountFirewallPolicy(content, listen) {
  const host = content.querySelector('[data-re-interactive="na-firewall-policy"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  const zones = [
    { id: 'Outside', label: 'Outside (Untrusted)' },
    { id: 'DMZ', label: 'DMZ (Limited Trust)' },
    { id: 'Inside', label: 'Inside (Internal)' },
    { id: 'Restricted', label: 'Restricted / Management' }
  ];
  const services = [
    { id: 'TCP 443', label: 'HTTPS — TCP 443' },
    { id: 'TCP 22', label: 'SSH — TCP 22' },
    { id: 'TCP 445', label: 'SMB — TCP 445' },
    { id: 'TCP 3306', label: 'MySQL — TCP 3306' },
    { id: 'TCP 8443', label: 'Approved API — TCP 8443' }
  ];
  const rules = [
    { id: 'Rule 1', src: 'Outside', dst: 'DMZ', svc: 'TCP 443', action: 'ALLOW', note: 'อนุญาตผู้ใช้ภายนอกเรียก Public Web Server ใน DMZ ผ่าน HTTPS' },
    { id: 'Rule 2', src: 'Inside', dst: 'DMZ', svc: 'TCP 443', action: 'ALLOW', note: 'อนุญาตผู้ใช้ภายในเรียกใช้เว็บใน DMZ ตามนโยบายที่กำหนด (ไม่ได้เปิดทุกพอร์ตโดยอัตโนมัติ)' },
    { id: 'Rule 3', src: 'DMZ', dst: 'Restricted', svc: 'TCP 8443', action: 'ALLOW', note: 'อนุญาตเฉพาะบริการ API ที่กำหนดอย่างเข้มงวดจาก DMZ ไปยัง Restricted Zone' },
    { id: 'Rule 4', src: 'Any', dst: 'Any', svc: 'Any', action: 'DENY', note: 'Default Deny (Implicit/Explicit Cleanup Rule) — ปฏิเสธการเชื่อมต่อใหม่ทุกเส้นทางที่ไม่ได้อนุญาตชัดเจน' }
  ];

  let src = 'Outside';
  let dst = 'DMZ';
  let svc = 'TCP 443';
  let evaluated = null; // null | { kind: 'same-zone' | 'allow' | 'deny', rule, explanation }

  function evaluate() {
    if (src === dst) {
      evaluated = {
        kind: 'same-zone',
        rule: 'Intra-Zone (Not Inter-Zone)',
        explanation: `ต้นทาง (${esc(src)}) และปลายทาง (${esc(dst)}) อยู่ใน <strong>โซนเดียวกัน</strong> จึงไม่เข้าเงื่อนไขการประเมินกฎไฟร์วอลล์ข้ามโซน (Inter-Zone Policy) — การควบคุมทราฟฟิกภายในโซนเดียวกันต้องอาศัย Host Firewall, ACL ระดับสวิตช์ หรือ Micro-Segmentation`
      };
      return;
    }
    const match = rules.find(r => (r.src === 'Any' || r.src === src) && (r.dst === 'Any' || r.dst === dst) && (r.svc === 'Any' || r.svc === svc));
    if (match.action === 'ALLOW') {
      evaluated = {
        kind: 'allow',
        rule: `${match.id}: ${match.src} → ${match.dst} (${match.svc}) · ALLOW`,
        explanation: `<strong>Matched ${match.id} (ALLOW):</strong> ${match.note} — หากเป็นการเชื่อมต่อที่ไฟร์วอลล์แบบ <strong>Stateful</strong> อนุญาตแล้ว แพ็กเก็ตตอบกลับ (Return Traffic) ของเซสชันเดียวกันจะได้รับอนุญาตให้วิ่งกลับตาม State Table โดยไม่ต้องเปิดกฎขาเข้าแยก`
      };
    } else {
      evaluated = {
        kind: 'deny',
        rule: `${match.id}: Any → Any (Any) · DEFAULT DENY`,
        explanation: `<strong>Matched ${match.id} (DENY):</strong> ไม่มีกฎอนุญาตเฉพาะสำหรับ ${esc(src)} → ${esc(dst)} บน <code>${esc(svc)}</code> ไฟร์วอลล์จึงตกไปยัง <strong>Default Deny</strong> — สังเกตว่าแม้ต้นทางจะเป็น Inside หรือ Restricted ก็ไม่ได้รับสิทธิ์ข้ามโซนโดยอัตโนมัติหากไม่มีกฎนโยบายรองรับ`
      };
    }
  }

  function render() {
    const statusBox = evaluated === null
      ? `<div class="re-na-result re-na-res-pending"><strong>สถานะ: รอการประเมิน (Pending Evaluation)</strong><p>เลือก Source Zone, Destination Zone และ Service แล้วกด <strong>Evaluate Policy</strong> เพื่อตรวจจับคู่กฎแบบ Top-Down First-Match <em>(การเปลี่ยนค่าตัวเลือกใด ๆ จะล้างผลลัพธ์เดิมทันทีเพื่อป้องกันผลค้าง)</em></p></div>`
      : evaluated.kind === 'same-zone'
        ? `<div class="re-na-result re-na-res-warn"><strong>INTRA-ZONE · ไม่ใช่ทราฟฟิกข้ามโซน</strong><p class="re-na-rule-tag">${evaluated.rule}</p><p>${evaluated.explanation}</p></div>`
        : evaluated.kind === 'allow'
          ? `<div class="re-na-result re-na-res-allow"><strong>✓ ALLOW — อนุญาตตามนโยบาย</strong><p class="re-na-rule-tag">${evaluated.rule}</p><p>${evaluated.explanation}</p></div>`
          : `<div class="re-na-result re-na-res-deny"><strong>✕ DENY — ปฏิเสธโดย Default Deny</strong><p class="re-na-rule-tag">${evaluated.rule}</p><p>${evaluated.explanation}</p></div>`;

    host.innerHTML = `
      <div class="re-na-head">
        <div>
          <p class="re-na-eyebrow" lang="en">Lab 4.2.2 · Synthetic Educational Firewall Policy</p>
          <h4 class="re-na-title">ทดลองประเมินกฎไฟร์วอลล์ระหว่างโซน (Top-Down First-Match)</h4>
        </div>
        <div class="re-na-actions">
          <button type="button" class="re-na-btn re-na-btn-primary" data-na-eval>Evaluate Policy</button>
          <button type="button" class="re-na-btn" data-na-reset>Reset</button>
        </div>
      </div>
      <div class="re-na-table-wrap" tabindex="0" role="region" aria-label="Synthetic firewall policy table">
        <table class="re-na-table">
          <thead><tr><th scope="col">Rule</th><th scope="col">Source Zone</th><th scope="col">Destination Zone</th><th scope="col">Service</th><th scope="col">Action</th></tr></thead>
          <tbody>
            ${rules.map(r => {
              const active = evaluated && evaluated.rule.startsWith(r.id);
              return `<tr class="${active ? 're-na-row-match' : ''}">
                <td><code>${r.id}</code></td>
                <td>${r.src}</td>
                <td>${r.dst}</td>
                <td><code>${r.svc}</code></td>
                <td><span class="re-na-pill ${r.action === 'ALLOW' ? 're-na-pill-green' : 're-na-pill-red'}">${r.action}</span></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
      <div class="re-na-form-grid">
        <label class="re-na-field">
          <span>Source Zone (โซนต้นทาง)</span>
          <select data-na-src>${zones.map(z => `<option value="${z.id}" ${src === z.id ? 'selected' : ''}>${z.label}</option>`).join('')}</select>
        </label>
        <label class="re-na-field">
          <span>Destination Zone (โซนปลายทาง)</span>
          <select data-na-dst>${zones.map(z => `<option value="${z.id}" ${dst === z.id ? 'selected' : ''}>${z.label}</option>`).join('')}</select>
        </label>
        <label class="re-na-field">
          <span>Destination Service (บริการปลายทาง)</span>
          <select data-na-svc>${services.map(s => `<option value="${s.id}" ${svc === s.id ? 'selected' : ''}>${s.label}</option>`).join('')}</select>
        </label>
      </div>
      <div class="re-na-result-slot" aria-live="polite">${statusBox}</div>`;

    const onInputChange = (setter) => (ev) => withFocusRestored(host, () => {
      setter(ev.target.value);
      evaluated = null;
      render();
    });
    listen(host.querySelector('[data-na-src]'), 'change', onInputChange(v => { src = v; }));
    listen(host.querySelector('[data-na-dst]'), 'change', onInputChange(v => { dst = v; }));
    listen(host.querySelector('[data-na-svc]'), 'change', onInputChange(v => { svc = v; }));
    listen(host.querySelector('[data-na-eval]'), 'click', () => withFocusRestored(host, () => { evaluate(); render(); }));
    listen(host.querySelector('[data-na-reset]'), 'click', () => withFocusRestored(host, () => {
      src = 'Outside';
      dst = 'DMZ';
      svc = 'TCP 443';
      evaluated = null;
      render();
    }));
  }

  render();
}

/* ==========================================================================
   3. Single-Firewall vs Dual-Firewall DMZ Comparison (Topic 4.2.3)
   ========================================================================== */
function mountDmzCompare(content, listen) {
  const host = content.querySelector('[data-re-interactive="na-dmz-compare"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  let arch = 'dual'; // 'single' | 'dual'

  function renderSingleSvg() {
    return `
      <svg viewBox="0 0 680 258" role="img" aria-label="Single-Firewall Three-Homed DMZ topology with one firewall connecting Outside, DMZ, and Inside interfaces">
        <rect x="14" y="72" width="124" height="86" rx="12" fill="var(--na-slate-bg)" stroke="var(--na-slate)" stroke-width="2"/>
        ${iconAt('globe', 64, 84, 'var(--na-slate)')}
        <text x="76" y="128" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)">Outside</text>
        <text x="76" y="146" text-anchor="middle" font-size="12" fill="var(--text-dim)">Internet</text>

        <line x1="138" y1="115" x2="232" y2="115" stroke="var(--na-teal)" stroke-width="2.4"/>
        <text x="185" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-teal)">if0</text>
        <text x="185" y="107" text-anchor="middle" font-size="12" fill="var(--na-teal)">Outside</text>

        <rect x="232" y="64" width="216" height="102" rx="12" fill="var(--na-teal-bg)" stroke="var(--na-teal)" stroke-width="2.4"/>
        ${iconAt('firewall', 328, 76, 'var(--na-teal)')}
        <text x="340" y="118" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--na-teal)">Three-Homed Firewall</text>
        <text x="340" y="137" text-anchor="middle" font-size="12" fill="var(--text)">3 Logical / Physical Interfaces</text>
        <text x="340" y="155" text-anchor="middle" font-size="12" fill="var(--text-dim)">Single Enforcement Device</text>

        <line x1="448" y1="115" x2="542" y2="115" stroke="var(--na-blue)" stroke-width="2.4"/>
        <text x="495" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-blue)">if2</text>
        <text x="495" y="107" text-anchor="middle" font-size="12" fill="var(--na-blue)">Inside</text>

        <rect x="542" y="72" width="124" height="86" rx="12" fill="var(--na-blue-bg)" stroke="var(--na-blue)" stroke-width="2"/>
        ${iconAt('db', 592, 84, 'var(--na-blue)')}
        <text x="604" y="128" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)">Inside</text>
        <text x="604" y="146" text-anchor="middle" font-size="12" fill="var(--text-dim)">Internal DB / AD</text>

        <line x1="340" y1="166" x2="340" y2="200" stroke="var(--na-amber)" stroke-width="2.4"/>
        <text x="352" y="188" font-size="12" font-weight="700" fill="var(--na-amber)">if1 (DMZ)</text>

        <rect x="218" y="200" width="244" height="46" rx="10" fill="var(--na-amber-bg)" stroke="var(--na-amber)" stroke-width="2"/>
        ${iconAt('server', 232, 211, 'var(--na-amber)')}
        <text x="354" y="220" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">DMZ (Web / Mail / DNS)</text>
        <text x="354" y="236" text-anchor="middle" font-size="12" fill="var(--text-dim)">Isolated Leg on Same Firewall</text>
      </svg>`;
  }

  function renderDualSvg() {
    return `
      <svg viewBox="0 0 680 210" role="img" aria-label="Dual-Firewall Back-to-Back DMZ topology with External Firewall FW-01, DMZ, and Internal Firewall FW-02">
        <rect x="14" y="56" width="106" height="96" rx="12" fill="var(--na-slate-bg)" stroke="var(--na-slate)" stroke-width="2"/>
        ${iconAt('globe', 55, 68, 'var(--na-slate)')}
        <text x="67" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">Outside</text>
        <text x="67" y="132" text-anchor="middle" font-size="12" fill="var(--text-dim)">Internet</text>

        <line x1="120" y1="104" x2="146" y2="104" stroke="var(--na-teal)" stroke-width="2.4"/>

        <rect x="146" y="50" width="114" height="108" rx="12" fill="var(--na-teal-bg)" stroke="var(--na-teal)" stroke-width="2.2"/>
        ${iconAt('firewall', 191, 62, 'var(--na-teal)')}
        <text x="203" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="var(--na-teal)">External FW</text>
        <text x="203" y="124" text-anchor="middle" font-size="12" fill="var(--text)">FW-01</text>
        <text x="203" y="142" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Outer Boundary</text>

        <line x1="260" y1="104" x2="286" y2="104" stroke="var(--na-amber)" stroke-width="2.4"/>

        <rect x="286" y="42" width="116" height="124" rx="12" fill="var(--na-amber-bg)" stroke="var(--na-amber)" stroke-width="2" stroke-dasharray="6 4"/>
        ${iconAt('server', 332, 56, 'var(--na-amber)')}
        <text x="344" y="100" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--na-amber)">DMZ</text>
        <text x="344" y="120" text-anchor="middle" font-size="12" fill="var(--text)">Web · Proxy</text>
        <text x="344" y="138" text-anchor="middle" font-size="12" fill="var(--text)">Mail · DNS</text>
        <text x="344" y="156" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Limited Trust</text>

        <line x1="402" y1="104" x2="428" y2="104" stroke="var(--na-teal)" stroke-width="2.4"/>

        <rect x="428" y="50" width="114" height="108" rx="12" fill="var(--na-teal-bg)" stroke="var(--na-teal)" stroke-width="2.2"/>
        ${iconAt('firewall', 473, 62, 'var(--na-teal)')}
        <text x="485" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="var(--na-teal)">Internal FW</text>
        <text x="485" y="124" text-anchor="middle" font-size="12" fill="var(--text)">FW-02</text>
        <text x="485" y="142" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Inner Boundary</text>

        <line x1="542" y1="104" x2="566" y2="104" stroke="var(--na-blue)" stroke-width="2.4"/>

        <rect x="566" y="56" width="102" height="96" rx="12" fill="var(--na-blue-bg)" stroke="var(--na-blue)" stroke-width="2"/>
        ${iconAt('db', 605, 68, 'var(--na-blue)')}
        <text x="617" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">Internal</text>
        <text x="617" y="132" text-anchor="middle" font-size="12" fill="var(--text-dim)">DB · AD · ERP</text>
      </svg>`;
  }

  function render() {
    const note = arch === 'single'
      ? '<strong>Single-Firewall DMZ (Three-Homed):</strong> ใช้ไฟร์วอลล์ 1 อุปกรณ์ที่มีอย่างน้อย 3 อินเทอร์เฟซ (อาจเป็นการ์ดเครือข่ายแยก หรือ <strong>Logical Sub-interfaces / VLANs</strong> ที่รองรับ ไม่จำเป็นต้องเป็นการ์ดทางกายภาพ 3 ใบเสมอไป) ข้อควรระวังคือมีอุปกรณ์และชุดนโยบายร่วมกันเป็น <em>Shared Dependency / Single Point of Misconfiguration</em>'
      : '<strong>Dual-Firewall DMZ (Back-to-Back):</strong> แยกชั้นบังคับใช้เป็น <strong>External Firewall (FW-01)</strong> และ <strong>Internal Firewall (FW-02)</strong> ช่วยแยกชุดนโยบายและขอบเขตความล้มเหลวออกจากกัน — <em>หมายเหตุเรื่องต่างยี่ห้อ (Vendor Diversity):</em> การใช้ต่างยี่ห้ออาจลดความเสี่ยง Common-Mode Zero-Day ได้บางส่วน แต่เพิ่มภาระด้านทักษะ การจัดการ และการตรวจสอบกฎ จึงไม่ใช่ข้อบังคับสากลและไม่ได้ดีกว่าในทุกองค์กร';

    host.innerHTML = `
      <div class="re-na-head">
        <div>
          <p class="re-na-eyebrow" lang="en">Architecture Comparison · 4.2.3 DMZ Deployment</p>
          <h4 class="re-na-title">เปรียบเทียบ Single-Firewall DMZ กับ Dual-Firewall DMZ</h4>
        </div>
      </div>
      <div class="re-na-tabs" role="group" aria-label="DMZ architecture mode">
        <button type="button" class="re-na-tab" data-na-arch="single" aria-pressed="${arch === 'single'}">Single-Firewall DMZ (Three-Homed)</button>
        <button type="button" class="re-na-tab" data-na-arch="dual" aria-pressed="${arch === 'dual'}">Dual-Firewall DMZ (Back-to-Back)</button>
      </div>
      <div class="re-na-svg-scroll" tabindex="0" role="region" aria-label="DMZ architecture diagram">
        ${arch === 'single' ? renderSingleSvg() : renderDualSvg()}
      </div>
      <div class="re-na-feedback" aria-live="polite"><p>${note}</p></div>`;

    host.querySelectorAll('[data-na-arch]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => {
        arch = btn.dataset.naArch;
        render();
      }));
    });
  }

  render();
}

/* ==========================================================================
   4. DMZ Traffic Flow Lab (Topic 4.2.3)
   ========================================================================== */
function mountDmzTrafficLab(content, listen) {
  const host = content.querySelector('[data-re-interactive="na-dmz-traffic-lab"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  const scenarios = [
    {
      id: 'https-dmz',
      label: '1. Internet → DMZ Web Server (TCP 443)',
      fw: 'FW-01 (External Firewall)',
      action: 'ALLOW',
      rule: 'allow-public-https',
      pathDesc: 'Internet → FW-01 → DMZ Web Server (ยุติการเชื่อมต่อภายใน DMZ ไม่ทะลุเข้า Internal)',
      explain: 'คำขอ HTTPS สาธารณะจากอินเทอร์เน็ตได้รับอนุญาตที่ <strong>External Firewall (FW-01)</strong> ให้เข้าถึงเฉพาะ <code>DMZ Web Server (TCP 443)</code> และ <strong>ยุติการเชื่อมต่อ (Terminate) ภายใน DMZ</strong> โดยไม่ได้ส่งทราฟฟิกเข้าเครือข่ายภายในโดยตรง',
      log: 'SYNTHETIC FIREWALL LOG\ntimestamp=2026-12-06T09:12:04Z device=FW-01\nsrc_zone=OUTSIDE src_ip=198.51.100.42 dst_zone=DMZ dst_ip=192.0.2.10\nproto=TCP dst_port=443 action=ALLOW rule=allow-public-https'
    },
    {
      id: 'dmz-mysql',
      label: '2. Compromised DMZ Web Server → Internal Database (TCP 3306)',
      fw: 'FW-02 (Internal Firewall)',
      action: 'DENY',
      rule: 'default-deny',
      pathDesc: 'DMZ Web Server → ✕ ถูกสกัดกั้นที่ FW-02 ก่อนถึง Internal Database',
      explain: 'เมื่อเว็บเซิร์ฟเวอร์ใน DMZ ถูกยึดและพยายามเชื่อมต่อตรงไปยังฐานข้อมูลภายในผ่าน <code>TCP 3306 (MySQL)</code> <strong>Internal Firewall (FW-02)</strong> ปฏิเสธแพ็กเก็ตทันทีตามกฎ <code>default-deny</code> และส่งบันทึกไปยัง SIEM เพื่อตรวจสอบ — <em>หมายเหตุ: การบล็อกเส้นทางนี้พิสูจน์การบังคับใช้กฎเฉพาะข้อ ไม่ใช่หลักฐานว่าเครือข่ายภายในปลอดภัยทั้งหมด</em>',
      log: 'SYNTHETIC FIREWALL LOG\ntimestamp=2026-12-06T09:18:31Z device=FW-02\nsrc_zone=DMZ src_ip=192.0.2.10 dst_zone=INTERNAL dst_ip=203.0.113.50\nproto=TCP dst_port=3306 action=DENY rule=default-deny'
    },
    {
      id: 'dmz-smb',
      label: '3. Compromised DMZ Web Server → Internal SMB Service (TCP 445)',
      fw: 'FW-02 (Internal Firewall)',
      action: 'DENY',
      rule: 'default-deny',
      pathDesc: 'DMZ Web Server → ✕ ถูกสกัดกั้นที่ FW-02 ก่อนถึง Internal AD/File Share',
      explain: 'ความพยายามสแกนหรือเคลื่อนที่ในแนวราบจาก DMZ ไปยังบริการแชร์ไฟล์ <code>TCP 445 (SMB)</code> ภายในองค์กรถูก <strong>Internal Firewall (FW-02)</strong> ดรอปทิ้งทั้งหมดตามนโยบาย Default Deny',
      log: 'SYNTHETIC FIREWALL LOG\ntimestamp=2026-12-06T09:18:49Z device=FW-02\nsrc_zone=DMZ src_ip=192.0.2.10 dst_zone=INTERNAL dst_ip=203.0.113.20\nproto=TCP dst_port=445 action=DENY rule=default-deny'
    },
    {
      id: 'dmz-api',
      label: '4. DMZ Web Server → Approved Internal API (TCP 8443) [Illustrative Residual Path]',
      fw: 'FW-02 (Internal Firewall)',
      action: 'ALLOW',
      rule: 'allow-dmz-to-internal-api',
      pathDesc: 'DMZ Web Server → FW-02 → Internal API Gateway (TCP 8443 · เส้นทางที่อนุญาตไว้)',
      explain: '<strong>ตัวอย่างเสริม (Residual Permitted Path):</strong> หากสถาปัตยกรรมอนุญาตให้เว็บใน DMZ เรียกใช้ Internal API ที่กำหนดเฉพาะผ่าน <code>TCP 8443</code> ไฟร์วอลล์ <strong>FW-02</strong> จะอนุญาตเส้นทางนี้ — จึงต้องมีการยืนยันตัวตน API, การตรวจอินพุต และการเฝ้าระวังควบคู่เสมอ เพราะ <strong>DMZ ไม่ได้ตัดความเสี่ยงบนเส้นทางที่อนุญาตไว้</strong>',
      log: 'SYNTHETIC FIREWALL LOG\ntimestamp=2026-12-06T09:20:11Z device=FW-02\nsrc_zone=DMZ src_ip=192.0.2.10 dst_zone=INTERNAL dst_ip=203.0.113.30\nproto=TCP dst_port=8443 action=ALLOW rule=allow-dmz-to-internal-api'
    }
  ];

  let selectedId = scenarios[0].id;
  let simulated = false;

  function renderSvg(sc) {
    const activeHttps = simulated && sc.id === 'https-dmz';
    const activeDeny = simulated && (sc.id === 'dmz-mysql' || sc.id === 'dmz-smb');
    const activeApi = simulated && sc.id === 'dmz-api';

    const dmzCompromised = sc.id === 'dmz-mysql' || sc.id === 'dmz-smb';
    const dmzStroke = dmzCompromised && simulated ? 'var(--na-red)' : 'var(--na-amber)';
    const fw1Stroke = activeHttps ? 'var(--na-green)' : 'var(--na-teal)';
    const fw2Stroke = activeDeny ? 'var(--na-red)' : activeApi ? 'var(--na-green)' : 'var(--na-teal)';

    let flowOverlay = '';
    if (activeHttps) {
      flowOverlay = `
        <line x1="112" y1="98" x2="150" y2="98" stroke="var(--na-green)" stroke-width="3.2"/>
        ${arrowHead(152, 98, 'right', 'var(--na-green)')}
        <line x1="256" y1="98" x2="294" y2="98" stroke="var(--na-green)" stroke-width="3.2"/>
        ${arrowHead(296, 98, 'right', 'var(--na-green)')}
        <rect x="132" y="20" width="144" height="24" rx="6" fill="var(--na-green-bg)" stroke="var(--na-green)" stroke-width="1.4"/>
        <text x="204" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-green)">✓ ALLOW · TCP 443</text>
        <text x="349" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-green)">Terminates in DMZ</text>`;
    } else if (activeDeny) {
      const portLabel = sc.id === 'dmz-mysql' ? 'TCP 3306' : 'TCP 445';
      flowOverlay = `
        <line x1="402" y1="98" x2="436" y2="98" stroke="var(--na-red)" stroke-width="3.2" stroke-dasharray="5 3"/>
        <line x1="436" y1="88" x2="436" y2="108" stroke="var(--na-red)" stroke-width="3"/>
        <rect x="412" y="20" width="154" height="24" rx="6" fill="var(--na-red-bg)" stroke="var(--na-red)" stroke-width="1.4"/>
        <text x="489" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-red)">✕ DENY · ${portLabel}</text>
        <text x="490" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-red)">Dropped at FW-02</text>`;
    } else if (activeApi) {
      flowOverlay = `
        <line x1="402" y1="98" x2="436" y2="98" stroke="var(--na-green)" stroke-width="3.2"/>
        ${arrowHead(438, 98, 'right', 'var(--na-green)')}
        <line x1="542" y1="98" x2="564" y2="98" stroke="var(--na-green)" stroke-width="3.2"/>
        ${arrowHead(566, 98, 'right', 'var(--na-green)')}
        <rect x="412" y="20" width="156" height="24" rx="6" fill="var(--na-green-bg)" stroke="var(--na-green)" stroke-width="1.4"/>
        <text x="490" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-green)">✓ ALLOW · API 8443</text>
        <text x="490" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-amber)">Residual Allowed Path</text>`;
    }

    return `
      <svg viewBox="0 0 680 200" role="img" aria-label="DMZ traffic flow diagram showing Internet, External Firewall FW-01, DMZ Web Server, Internal Firewall FW-02, and Internal Resources">
        <rect x="14" y="54" width="98" height="90" rx="11" fill="var(--na-slate-bg)" stroke="var(--na-slate)" stroke-width="2"/>
        ${iconAt('globe', 51, 64, 'var(--na-slate)')}
        <text x="63" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">Internet</text>
        <text x="63" y="126" text-anchor="middle" font-size="12" fill="var(--text-dim)">198.51.100.42</text>

        <line x1="112" y1="98" x2="152" y2="98" stroke="var(--na-border-strong)" stroke-width="2"/>

        <rect x="152" y="54" width="104" height="90" rx="11" fill="var(--na-teal-bg)" stroke="${fw1Stroke}" stroke-width="2.2"/>
        ${iconAt('firewall', 192, 64, fw1Stroke)}
        <text x="204" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="${fw1Stroke}">FW-01</text>
        <text x="204" y="126" text-anchor="middle" font-size="12" fill="var(--text-dim)">External FW</text>

        <line x1="256" y1="98" x2="296" y2="98" stroke="var(--na-border-strong)" stroke-width="2"/>

        <rect x="296" y="54" width="106" height="90" rx="11" fill="${dmzCompromised && simulated ? 'var(--na-red-bg)' : 'var(--na-amber-bg)'}" stroke="${dmzStroke}" stroke-width="2.2"/>
        ${iconAt('server', 337, 64, dmzStroke)}
        <text x="349" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">DMZ Web</text>
        <text x="349" y="126" text-anchor="middle" font-size="12" fill="var(--text-dim)">192.0.2.10</text>

        <line x1="402" y1="98" x2="438" y2="98" stroke="var(--na-border-strong)" stroke-width="2"/>

        <rect x="438" y="54" width="104" height="90" rx="11" fill="var(--na-teal-bg)" stroke="${fw2Stroke}" stroke-width="2.2"/>
        ${iconAt('firewall', 478, 64, fw2Stroke)}
        <text x="490" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="${fw2Stroke}">FW-02</text>
        <text x="490" y="126" text-anchor="middle" font-size="12" fill="var(--text-dim)">Internal FW</text>

        <line x1="542" y1="98" x2="566" y2="98" stroke="var(--na-border-strong)" stroke-width="2"/>

        <rect x="566" y="54" width="102" height="90" rx="11" fill="var(--na-blue-bg)" stroke="var(--na-blue)" stroke-width="2"/>
        ${iconAt('db', 605, 64, 'var(--na-blue)')}
        <text x="617" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">Internal</text>
        <text x="617" y="126" text-anchor="middle" font-size="12" fill="var(--text-dim)">DB / SMB / API</text>

        ${flowOverlay}
      </svg>`;
  }

  function render() {
    const sc = scenarios.find(s => s.id === selectedId) || scenarios[0];
    const detail = !simulated
      ? `<div class="re-na-result re-na-res-pending"><strong>เลือกสถานการณ์แล้วกด Simulate Traffic</strong><p>เส้นทางที่เลือก: <strong>${esc(sc.label)}</strong> — กด <strong>Simulate Traffic</strong> เพื่อจำลองการตรวจนโยบายและดู Synthetic Firewall Log <em>(ไม่ส่งทราฟฟิกเครือข่ายจริง ใช้ช่วงไอพีเอกสาร RFC 5737)</em></p></div>`
      : `<div class="re-na-result ${sc.action === 'ALLOW' ? 're-na-res-allow' : 're-na-res-deny'}">
          <strong>${sc.action === 'ALLOW' ? '✓ ALLOW' : '✕ DENY'} · Evaluating Device: ${esc(sc.fw)}</strong>
          <p class="re-na-rule-tag">Matched Policy: <code>${esc(sc.rule)}</code> · Path: ${esc(sc.pathDesc)}</p>
          <p>${sc.explain}</p>
          <pre class="re-na-log" tabindex="0" role="region" aria-label="Synthetic firewall log output">${esc(sc.log)}</pre>
        </div>`;

    host.innerHTML = `
      <div class="re-na-head">
        <div>
          <p class="re-na-eyebrow" lang="en">Lab 4.2.3 · RFC 5737 Synthetic Traffic Fixtures</p>
          <h4 class="re-na-title">จำลองเส้นทางทราฟฟิกและบันทึกไฟร์วอลล์ในสถาปัตยกรรม DMZ</h4>
        </div>
        <div class="re-na-actions">
          <button type="button" class="re-na-btn re-na-btn-primary" data-na-sim>Simulate Traffic</button>
          <button type="button" class="re-na-btn" data-na-reset>Reset</button>
        </div>
      </div>
      <div class="re-na-form-grid re-na-form-single">
        <label class="re-na-field">
          <span>Traffic Scenario (เลือกเส้นทางทราฟฟิกที่ต้องการจำลอง)</span>
          <select data-na-scenario>${scenarios.map(s => `<option value="${s.id}" ${s.id === selectedId ? 'selected' : ''}>${s.label}</option>`).join('')}</select>
        </label>
      </div>
      <div class="re-na-svg-scroll" tabindex="0" role="region" aria-label="DMZ traffic simulation topology">
        ${renderSvg(sc)}
      </div>
      <div class="re-na-result-slot" aria-live="polite">${detail}</div>`;

    listen(host.querySelector('[data-na-scenario]'), 'change', ev => withFocusRestored(host, () => {
      selectedId = ev.target.value;
      simulated = false;
      render();
    }));
    listen(host.querySelector('[data-na-sim]'), 'click', () => withFocusRestored(host, () => {
      simulated = true;
      render();
    }));
    listen(host.querySelector('[data-na-reset]'), 'click', () => withFocusRestored(host, () => {
      selectedId = scenarios[0].id;
      simulated = false;
      render();
    }));
  }

  render();
}

/* ==========================================================================
   5. Interactive VLAN & Routing Lab (Topic 4.2.4)
   ========================================================================== */
function mountVlanLab(content, listen) {
  const host = content.querySelector('[data-re-interactive="na-vlan-lab"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  const scenarios = [
    { id: 'same-vlan', label: 'PC-01 → PC-02 (ภายใน VLAN 10 เดียวกัน)', cross: false, svc: 'L2 Local' },
    { id: 'https-443', label: 'PC-01 (VLAN 10) → FIN-APP (VLAN 20) · HTTPS 443', cross: true, svc: 'HTTPS 443', allowedByAcl: true },
    { id: 'ssh-22', label: 'PC-01 (VLAN 10) → FIN-APP (VLAN 20) · SSH 22', cross: true, svc: 'SSH 22', allowedByAcl: false },
    { id: 'rdp-3389', label: 'PC-01 (VLAN 10) → FIN-APP (VLAN 20) · RDP 3389', cross: true, svc: 'RDP 3389', allowedByAcl: false }
  ];

  let routingOn = true;
  let aclOn = true;
  let scenarioId = 'https-443';
  let tested = false;

  function evalOutcome(sc) {
    if (!sc.cross) {
      return {
        kind: 'allow',
        badge: 'L2 SWITCHED · SAME VLAN',
        stopAt: 'switch',
        summary: '<strong>สื่อสารภายใน VLAN 10 เดียวกันได้โดยไม่ต้องใช้ Inter-VLAN Routing:</strong> สวิตช์ Layer 2 ส่งต่อเฟรมตรงระหว่าง <code>PC-01</code> และ <code>PC-02</code> ภายใน Broadcast Domain เดียวกัน — <em>หมายเหตุ: ในการใช้งานจริงยังขึ้นกับ Host Firewall หรือ Port-level Controls อื่นที่ไม่ได้แสดงในแบบจำลองอย่างง่ายนี้</em>'
      };
    }
    if (!routingOn) {
      return {
        kind: 'noroute',
        badge: 'NO INTER-VLAN ROUTE (L2 BOUNDARY)',
        stopAt: 'l2-boundary',
        summary: '<strong>เส้นทางสิ้นสุดที่ขอบเขต Layer 2 — ไม่มีเส้นทาง Inter-VLAN Routing:</strong> VLAN 10 และ VLAN 20 อยู่คนละ Broadcast Domain และปิด Inter-VLAN Routing ไว้จึงส่งข้ามไม่ได้ — <em>สำคัญ: นี่คือการไม่มีเส้นทางจัดส่ง (Missing Route) ไม่ใช่การปฏิเสธด้วยกฎ Firewall Policy</em>'
      };
    }
    if (!aclOn) {
      return {
        kind: 'warn',
        badge: 'REACHABLE (ROUTED · NO RESTRICTIVE ACL)',
        stopAt: 'dest',
        summary: `<strong>เข้าถึงระดับเครือข่ายได้ภายใต้แบบจำลองเปิดกว้าง (${esc(sc.svc)}):</strong> เมื่อเปิด Inter-VLAN Routing โดย <strong>ไม่เปิด Firewall ACL</strong> ทราฟฟิกจาก VLAN 10 สามารถวิ่งผ่าน Router ไปยัง VLAN 20 ได้ (รวมถึงพอร์ตบริหารอย่าง SSH/RDP!) — แสดงให้เห็นว่า <strong>การแยก VLAN เพียงอย่างเดียวไม่ใช่กำแพงความปลอดภัย</strong> และ <em>Network Reachability ≠ ผ่านการยืนยันตัวตนแอปพลิเคชัน</em>`
      };
    }
    if (sc.allowedByAcl) {
      return {
        kind: 'allow',
        badge: '✓ PERMITTED BY L3 ACL (HTTPS 443)',
        stopAt: 'dest',
        summary: '<strong>อนุญาตระดับเครือข่ายตามนโยบาย (HTTPS 443):</strong> ทราฟฟิกจาก <code>PC-01</code> ผ่านสวิตช์ขึ้นสู่ <strong>Layer 3 Firewall</strong> และตรงกับกฎอนุญาตแอปพลิเคชันการเงินจึงส่งต่อไปยัง <code>FIN-APP</code> ใน VLAN 20 — <em>หมายเหตุ: ผ่านระดับเครือข่ายแล้วผู้ใช้ยังต้องผ่าน Authentication/Authorization ของแอปพลิเคชันการเงินอีกชั้น</em>'
      };
    }
    return {
      kind: 'deny',
      badge: `✕ DENIED BY L3 FIREWALL ACL (${sc.svc})`,
      stopAt: 'l3-fw',
      summary: `<strong>ถูกสกัดกั้นที่ Layer 3 Firewall / ACL (${esc(sc.svc)}):</strong> แม้จะมีเส้นทาง Inter-VLAN Routing แต่กฎความปลอดภัยที่ชั้น 3 ไม่อนุญาตให้เครื่องพนักงานใน VLAN 10 เชื่อมต่อพอร์ตบริหารจัดการ (SSH/RDP) ของเซิร์ฟเวอร์การเงินใน VLAN 20`
    };
  }

  function renderSvg(sc, res) {
    let overlay = '';
    if (tested && res) {
      if (res.stopAt === 'switch') {
        overlay = `
          <path d="M 34 230 L 26 230 L 26 126 L 244 126" fill="none" stroke="var(--na-green)" stroke-width="2.8"/>
          <path d="M 244 136 L 210 136 L 210 166" fill="none" stroke="var(--na-green)" stroke-width="2.8"/>
          ${arrowHead(210, 168, 'down', 'var(--na-green)')}
          <rect x="44" y="84" width="184" height="24" rx="6" fill="var(--na-surface)" stroke="none"/>
          <rect x="44" y="84" width="184" height="24" rx="6" fill="var(--na-green-bg)" stroke="var(--na-green)" stroke-width="1.4"/>
          <text x="136" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-green)">✓ L2 Switched (VLAN 10)</text>`;
      } else if (res.stopAt === 'l2-boundary') {
        overlay = `
          <path d="M 34 230 L 26 230 L 26 126 L 244 126" fill="none" stroke="var(--na-slate)" stroke-width="2.8" stroke-dasharray="6 4"/>
          <rect x="448" y="28" width="212" height="26" rx="6" fill="var(--na-slate-bg)" stroke="var(--na-slate)" stroke-width="1.6"/>
          <text x="554" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-slate)">STOP · No Inter-VLAN Route</text>`;
      } else if (res.stopAt === 'l3-fw') {
        overlay = `
          <path d="M 34 230 L 26 230 L 26 126 L 244 126" fill="none" stroke="var(--na-red)" stroke-width="2.8" stroke-dasharray="6 4"/>
          <line x1="322" y1="104" x2="322" y2="76" stroke="var(--na-red)" stroke-width="2.8" stroke-dasharray="5 3"/>
          <rect x="454" y="28" width="186" height="26" rx="6" fill="var(--na-red-bg)" stroke="var(--na-red)" stroke-width="1.6"/>
          <text x="547" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-red)">✕ Blocked at L3 ACL</text>`;
      } else if (res.stopAt === 'dest') {
        const col = res.kind === 'warn' ? 'var(--na-amber)' : 'var(--na-green)';
        const bg = res.kind === 'warn' ? 'var(--na-amber-bg)' : 'var(--na-green-bg)';
        overlay = `
          <path d="M 34 230 L 26 230 L 26 126 L 244 126" fill="none" stroke="${col}" stroke-width="2.8"/>
          <line x1="322" y1="104" x2="322" y2="74" stroke="${col}" stroke-width="2.8"/>
          <line x1="358" y1="74" x2="358" y2="104" stroke="${col}" stroke-width="2.8"/>
          <path d="M 434 126 L 494 126 L 494 166" fill="none" stroke="${col}" stroke-width="2.8"/>
          ${arrowHead(494, 168, 'down', col)}
          <rect x="454" y="28" width="208" height="26" rx="6" fill="${bg}" stroke="${col}" stroke-width="1.5"/>
          <text x="558" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="${col}">${res.kind === 'warn' ? '! Reachable (No ACL)' : '✓ Allowed · HTTPS 443'}</text>`;
      }
    }

    return `
      <svg viewBox="0 0 680 288" role="img" aria-label="VLAN 10 and VLAN 20 topology connected through Managed L2 Switch and Layer 3 Router/Firewall">
        <rect x="235" y="14" width="210" height="60" rx="11" fill="${routingOn ? 'var(--na-teal-bg)' : 'var(--na-slate-bg)'}" stroke="${routingOn ? 'var(--na-teal)' : 'var(--na-slate)'}" stroke-width="2.2"/>
        ${iconAt(aclOn ? 'firewall' : 'router', 248, 32, routingOn ? 'var(--na-teal)' : 'var(--na-slate)')}
        <text x="355" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="${routingOn ? 'var(--na-teal)' : 'var(--na-slate)'}">L3 Router / Firewall</text>
        <text x="355" y="57" text-anchor="middle" font-size="12" fill="var(--text)">Routing: ${routingOn ? 'ON' : 'OFF'} · ACL: ${aclOn ? 'ON' : 'OFF'}</text>

        <line x1="340" y1="74" x2="340" y2="104" stroke="${routingOn ? 'var(--na-teal)' : 'var(--na-slate)'}" stroke-width="2" ${routingOn ? '' : 'stroke-dasharray="4 4"'}/>

        <rect x="246" y="104" width="188" height="44" rx="9" fill="var(--na-surface)" stroke="var(--na-border-strong)" stroke-width="2"/>
        ${iconAt('switch', 258, 114, 'var(--text)')}
        <text x="354" y="131" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">Managed L2 Switch</text>

        <rect x="18" y="168" width="278" height="106" rx="12" fill="var(--na-blue-bg)" stroke="var(--na-blue)" stroke-width="1.8" stroke-dasharray="6 4"/>
        <text x="157" y="189" text-anchor="middle" font-size="13" font-weight="700" fill="var(--na-blue)">VLAN 10 · Employee Workstations</text>
        <rect x="34" y="198" width="92" height="64" rx="8" fill="var(--na-surface)" stroke="var(--na-blue)" stroke-width="1.8"/>
        ${iconAt('pc', 68, 203, 'var(--na-blue)')}
        <text x="80" y="242" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">PC-01</text>
        <text x="80" y="256" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Source</text>
        <rect x="138" y="198" width="92" height="64" rx="8" fill="var(--na-surface)" stroke="var(--na-blue)" stroke-width="1.8"/>
        ${iconAt('pc', 172, 203, 'var(--na-blue)')}
        <text x="184" y="242" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">PC-02</text>
        <text x="184" y="256" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Same VLAN</text>

        <rect x="384" y="168" width="278" height="106" rx="12" fill="var(--na-purple-bg)" stroke="var(--na-purple)" stroke-width="1.8" stroke-dasharray="6 4"/>
        <text x="523" y="189" text-anchor="middle" font-size="13" font-weight="700" fill="var(--na-purple)">VLAN 20 · Financial Servers</text>
        <rect x="448" y="198" width="92" height="64" rx="8" fill="var(--na-surface)" stroke="var(--na-purple)" stroke-width="1.8"/>
        ${iconAt('server', 482, 203, 'var(--na-purple)')}
        <text x="494" y="242" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">FIN-APP</text>
        <text x="494" y="256" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Target</text>
        <rect x="554" y="198" width="92" height="64" rx="8" fill="var(--na-surface)" stroke="var(--na-purple)" stroke-width="1.8"/>
        ${iconAt('db', 588, 203, 'var(--na-purple)')}
        <text x="600" y="242" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">FIN-DB</text>
        <text x="600" y="256" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Database</text>

        ${overlay}
      </svg>`;
  }

  function render() {
    const sc = scenarios.find(s => s.id === scenarioId) || scenarios[0];
    const res = tested ? evalOutcome(sc) : null;
    const resClass = !res ? 're-na-res-pending' : res.kind === 'allow' ? 're-na-res-allow' : res.kind === 'deny' ? 're-na-res-deny' : res.kind === 'warn' ? 're-na-res-warn' : 're-na-res-neutral';

    host.innerHTML = `
      <div class="re-na-head">
        <div>
          <p class="re-na-eyebrow" lang="en">Lab 4.2.4 · Layer 2 VLAN vs. Layer 3 Policy</p>
          <h4 class="re-na-title">ทดสอบการแยก VLAN, Inter-VLAN Routing และ Firewall ACL</h4>
        </div>
        <div class="re-na-actions">
          <button type="button" class="re-na-btn re-na-btn-primary" data-na-test>Test Connectivity</button>
          <button type="button" class="re-na-btn" data-na-reset>Reset</button>
        </div>
      </div>
      <div class="re-na-toggle-row" role="group" aria-label="VLAN routing and ACL controls">
        <button type="button" class="re-na-toggle" data-na-routing aria-pressed="${routingOn}">
          <span>Inter-VLAN Routing (Layer 3)</span><strong>${routingOn ? 'Enabled' : 'Disabled'}</strong>
        </button>
        <button type="button" class="re-na-toggle" data-na-acl aria-pressed="${aclOn}">
          <span>Restrictive Firewall ACL</span><strong>${aclOn ? 'Enabled' : 'Disabled'}</strong>
        </button>
      </div>
      <div class="re-na-form-grid re-na-form-single">
        <label class="re-na-field">
          <span>Traffic Scenario (เลือกคู่การสื่อสารที่ต้องการทดสอบ)</span>
          <select data-na-scenario>${scenarios.map(s => `<option value="${s.id}" ${s.id === scenarioId ? 'selected' : ''}>${s.label}</option>`).join('')}</select>
        </label>
      </div>
      <div class="re-na-svg-scroll" tabindex="0" role="region" aria-label="VLAN routing and ACL diagram">
        ${renderSvg(sc, res)}
      </div>
      <div class="re-na-result-slot" aria-live="polite">
        <div class="re-na-result ${resClass}">
          <strong>${res ? res.badge : 'รอการทดสอบ (Pending Test)'}</strong>
          <p>${res ? res.summary : 'ปรับสถานะ <strong>Inter-VLAN Routing</strong> กับ <strong>Firewall ACL</strong> เลือกเส้นทาง แล้วกด <strong>Test Connectivity</strong> เพื่อดูจุดที่แพ็กเก็ตไปถึงหรือหยุดลง'}</p>
        </div>
      </div>`;

    listen(host.querySelector('[data-na-routing]'), 'click', () => withFocusRestored(host, () => { routingOn = !routingOn; tested = false; render(); }));
    listen(host.querySelector('[data-na-acl]'), 'click', () => withFocusRestored(host, () => { aclOn = !aclOn; tested = false; render(); }));
    listen(host.querySelector('[data-na-scenario]'), 'change', ev => withFocusRestored(host, () => { scenarioId = ev.target.value; tested = false; render(); }));
    listen(host.querySelector('[data-na-test]'), 'click', () => withFocusRestored(host, () => { tested = true; render(); }));
    listen(host.querySelector('[data-na-reset]'), 'click', () => withFocusRestored(host, () => {
      routingOn = true;
      aclOn = true;
      scenarioId = 'https-443';
      tested = false;
      render();
    }));
  }

  render();
}

/* ==========================================================================
   6. Interactive Micro-Segmentation Lab (Topic 4.2.5)
   ========================================================================== */
function mountMicrosegLab(content, listen) {
  const host = content.querySelector('[data-re-interactive="na-microseg-lab"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  const scenarios = [
    {
      id: 'web-app',
      label: '1. WEB-01 → APP-01 (Approved API TCP 8443)',
      allowWhenEnforced: true,
      enforcedMsg: '<strong>✓ ALLOW (Approved East-West API Path):</strong> นโยบายระดับเวิร์กโหลดอนุญาตเฉพาะ <code>WEB-01 → APP-01</code> บนพอร์ต <code>TCP 8443</code> — <em>หมายเหตุ: เส้นทางที่อนุญาตไว้ยังเป็น Residual Path ที่ต้องใช้การยืนยันตัวตน API และการตรวจจับความผิดปกติร่วมด้วย</em>',
      openMsg: '<strong>! POTENTIALLY REACHABLE (Permissive Baseline):</strong> เวิร์กโหลดสื่อสารกันได้โดยไม่จำกัดพอร์ตหรือคู่ปลายทาง เนื่องจากยังไม่ได้บังคับใช้นโยบาย Micro-Segmentation'
    },
    {
      id: 'web-db',
      label: '2. WEB-01 → DB-01 (Direct MySQL TCP 3306)',
      allowWhenEnforced: false,
      enforcedMsg: '<strong>✕ DENY (Direct Tier-Skip Blocked):</strong> Host Firewall / SDN Enforcer บล็อกการเชื่อมต่อตรงจาก <code>WEB-01</code> ไปยัง <code>DB-01</code> (<code>TCP 3306</code>) เพราะนโยบายอนุญาตเฉพาะ Application Tier เท่านั้นที่ติดต่อฐานข้อมูลได้',
      openMsg: '<strong>! POTENTIALLY REACHABLE (Permissive Baseline):</strong> ไม่มีนโยบายระดับเวิร์กโหลดกั้นระหว่าง Web กับ Database หาก <code>WEB-01</code> ถูกเจาะ ผู้โจมตีอาจเข้าถึงพอร์ตฐานข้อมูลได้โดยตรง'
    },
    {
      id: 'web-peer',
      label: '3. WEB-01 → WEB-02 (Peer-to-Peer Same Tier)',
      allowWhenEnforced: false,
      enforcedMsg: '<strong>✕ DENY (Peer-to-Peer Isolation Enforced):</strong> แม้ <code>WEB-01</code> และ <code>WEB-02</code> จะอยู่ใน Web Tier / Subnet เดียวกัน แต่นโยบาย Micro-Segmentation บล็อกการสื่อสารข้ามกันเองเพื่อลดความเสี่ยง Lateral Movement ภายใน Tier เดียวกัน',
      openMsg: '<strong>! POTENTIALLY REACHABLE (Permissive Baseline):</strong> ไม่มี Peer-to-Peer Isolation ภายใน Web Tier เดียวกัน ทำให้เครื่องที่ถูกบุกรุกอาจสแกนหรือติดต่อไปยังเครื่องข้างเคียงได้'
    }
  ];

  let policyOn = true;
  let scenarioId = 'web-app';
  let tested = false;

  function renderSvg(sc) {
    const tiers = [
      { title: 'Web Tier', color: 'var(--na-amber)', bg: 'var(--na-amber-bg)', x: 20, top: 'WEB-01', bot: 'WEB-02', icon: 'server' },
      { title: 'Application Tier', color: 'var(--na-blue)', bg: 'var(--na-blue-bg)', x: 244, top: 'APP-01', bot: 'APP-02', icon: 'server' },
      { title: 'Database Tier', color: 'var(--na-purple)', bg: 'var(--na-purple-bg)', x: 468, top: 'DB-01', bot: 'DB-02', icon: 'db' }
    ];

    const tierSvg = tiers.map(t => {
      const enforcerBadge = policyOn
        ? `<rect x="${t.x + 14}" y="148" width="164" height="22" rx="5" fill="var(--na-teal-bg)" stroke="var(--na-teal)" stroke-width="1.3"/><text x="${t.x + 96}" y="163" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--na-teal)">SDN / Host FW Enforcer</text>`
        : `<rect x="${t.x + 14}" y="148" width="164" height="22" rx="5" fill="var(--na-slate-bg)" stroke="var(--na-slate)" stroke-width="1.2" stroke-dasharray="4 3"/><text x="${t.x + 96}" y="163" text-anchor="middle" font-size="11.5" fill="var(--na-slate)">No Workload Policy</text>`;
      return `
        <rect x="${t.x}" y="32" width="192" height="248" rx="12" fill="${t.bg}" stroke="${t.color}" stroke-width="1.6"/>
        <text x="${t.x + 96}" y="54" text-anchor="middle" font-size="13.5" font-weight="700" fill="${t.color}">${t.title}</text>
        <rect x="${t.x + 22}" y="68" width="148" height="68" rx="9" fill="var(--na-surface)" stroke="${policyOn ? 'var(--na-teal)' : t.color}" stroke-width="2"/>
        ${iconAt(t.icon, t.x + 34, 90, t.color)}
        <text x="${t.x + 114}" y="99" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)">${t.top}</text>
        <text x="${t.x + 114}" y="118" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">${policyOn ? 'Policy Guarded' : 'Open Baseline'}</text>
        ${enforcerBadge}
        <rect x="${t.x + 22}" y="182" width="148" height="68" rx="9" fill="var(--na-surface)" stroke="${policyOn ? 'var(--na-teal)' : t.color}" stroke-width="2"/>
        ${iconAt(t.icon, t.x + 34, 204, t.color)}
        <text x="${t.x + 114}" y="213" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)">${t.bot}</text>
        <text x="${t.x + 114}" y="232" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">${policyOn ? 'Policy Guarded' : 'Open Baseline'}</text>`;
    }).join('');

    let flow = '';
    if (tested) {
      const allowed = !policyOn || sc.allowWhenEnforced;
      const col = !policyOn ? 'var(--na-amber)' : (allowed ? 'var(--na-green)' : 'var(--na-red)');
      const bg = !policyOn ? 'var(--na-amber-bg)' : (allowed ? 'var(--na-green-bg)' : 'var(--na-red-bg)');
      if (sc.id === 'web-app') {
        flow = `
          <line x1="190" y1="102" x2="262" y2="102" stroke="${col}" stroke-width="3.2"/>
          ${arrowHead(265, 102, 'right', col)}
          <rect x="180" y="2" width="176" height="22" rx="5" fill="var(--na-surface)" stroke="none"/>
          <rect x="180" y="2" width="176" height="22" rx="5" fill="${bg}" stroke="${col}" stroke-width="1.4"/>
          <text x="268" y="17" text-anchor="middle" font-size="12" font-weight="700" fill="${col}">${policyOn ? '✓ ALLOW · API 8443' : '! Reachable (No Policy)'}</text>`;
      } else if (sc.id === 'web-db') {
        flow = policyOn
          ? `<path d="M 190 88 L 222 88 L 222 13 L 462 13" fill="none" stroke="var(--na-red)" stroke-width="3" stroke-dasharray="6 4"/>
             <line x1="462" y1="5" x2="462" y2="21" stroke="var(--na-red)" stroke-width="3"/>
             <rect x="264" y="2" width="188" height="22" rx="5" fill="var(--na-surface)" stroke="none"/>
             <rect x="264" y="2" width="188" height="22" rx="5" fill="var(--na-red-bg)" stroke="var(--na-red)" stroke-width="1.4"/>
             <text x="358" y="17" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-red)">✕ DENY · Direct 3306 Blocked</text>`
          : `<path d="M 190 88 L 222 88 L 222 13 L 564 13 L 564 66" fill="none" stroke="var(--na-amber)" stroke-width="3"/>
             ${arrowHead(564, 68, 'down', 'var(--na-amber)')}
             <rect x="300" y="2" width="186" height="22" rx="5" fill="var(--na-surface)" stroke="none"/>
             <rect x="300" y="2" width="186" height="22" rx="5" fill="var(--na-amber-bg)" stroke="var(--na-amber)" stroke-width="1.4"/>
             <text x="393" y="17" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-amber)">! Reachable · Direct 3306</text>`;
      } else if (sc.id === 'web-peer') {
        flow = policyOn
          ? `<line x1="116" y1="136" x2="116" y2="150" stroke="var(--na-red)" stroke-width="3" stroke-dasharray="4 3"/>
             <rect x="24" y="256" width="184" height="22" rx="5" fill="var(--na-surface)" stroke="none"/>
             <rect x="24" y="256" width="184" height="22" rx="5" fill="var(--na-red-bg)" stroke="var(--na-red)" stroke-width="1.4"/>
             <text x="116" y="271" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-red)">✕ DENY · Peer Isolated</text>`
          : `<line x1="116" y1="136" x2="116" y2="180" stroke="var(--na-amber)" stroke-width="3"/>
             ${arrowHead(116, 182, 'down', 'var(--na-amber)')}
             <rect x="24" y="256" width="184" height="22" rx="5" fill="var(--na-surface)" stroke="none"/>
             <rect x="24" y="256" width="184" height="22" rx="5" fill="var(--na-amber-bg)" stroke="var(--na-amber)" stroke-width="1.4"/>
             <text x="116" y="271" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-amber)">! Peer Reachable</text>`;
      }
    }

    return `
      <svg viewBox="0 0 680 292" role="img" aria-label="Three-tier micro-segmentation workload architecture showing Web, Application, and Database tiers with workload policy enforcement">
        ${tierSvg}
        ${flow}
      </svg>`;
  }

  function render() {
    const sc = scenarios.find(s => s.id === scenarioId) || scenarios[0];
    const resClass = !tested ? 're-na-res-pending' : !policyOn ? 're-na-res-warn' : sc.allowWhenEnforced ? 're-na-res-allow' : 're-na-res-deny';
    const msg = !tested
      ? 'สลับเปิด/ปิด <strong>Micro-Segmentation Policy</strong> เลือกเส้นทาง East-West แล้วกด <strong>Test Workload Communication</strong> เพื่อดูการบังคับใช้นโยบายระดับเวิร์กโหลด'
      : (policyOn ? sc.enforcedMsg : sc.openMsg);

    host.innerHTML = `
      <div class="re-na-head">
        <div>
          <p class="re-na-eyebrow" lang="en">Lab 4.2.5 · Workload-Level East-West Control</p>
          <h4 class="re-na-title">จำลอง Micro-Segmentation ในสถาปัตยกรรม 3-Tier (6 Workloads)</h4>
        </div>
        <div class="re-na-actions">
          <button type="button" class="re-na-btn re-na-btn-primary" data-na-test>Test Workload Communication</button>
          <button type="button" class="re-na-btn" data-na-reset>Reset</button>
        </div>
      </div>
      <div class="re-na-toggle-row">
        <button type="button" class="re-na-toggle" data-na-policy aria-pressed="${policyOn}">
          <span>Illustrative Micro-Segmentation Policy (Host FW / SDN)</span>
          <strong>${policyOn ? 'Enabled (Enforced)' : 'Disabled (Permissive Baseline)'}</strong>
        </button>
      </div>
      <div class="re-na-form-grid re-na-form-single">
        <label class="re-na-field">
          <span>East-West Workload Scenario (เลือกการสื่อสารระหว่างเวิร์กโหลด)</span>
          <select data-na-scenario>${scenarios.map(s => `<option value="${s.id}" ${s.id === scenarioId ? 'selected' : ''}>${s.label}</option>`).join('')}</select>
        </label>
      </div>
      <div class="re-na-svg-scroll" tabindex="0" role="region" aria-label="Micro-segmentation three-tier diagram">
        ${renderSvg(sc)}
      </div>
      <div class="re-na-result-slot" aria-live="polite">
        <div class="re-na-result ${resClass}">
          <p>${msg}</p>
          <p class="re-na-footnote"><strong>ข้อจำกัดสำคัญ:</strong> Micro-Segmentation ช่วยจำกัดเส้นทาง East-West เมื่อกฎถูกบังคับใช้และบำรุงรักษาอย่างถูกต้อง แต่ไม่รับประกันการป้องกัน Lateral Movement ได้ทั้งหมด (เช่น การโจมตีผ่านช่องโหว่บน API 8443 ที่ได้รับอนุญาต หรือการยึดบัญชีที่มีสิทธิ์ข้ามเวิร์กโหลด)</p>
        </div>
      </div>`;

    listen(host.querySelector('[data-na-policy]'), 'click', () => withFocusRestored(host, () => { policyOn = !policyOn; tested = false; render(); }));
    listen(host.querySelector('[data-na-scenario]'), 'change', ev => withFocusRestored(host, () => { scenarioId = ev.target.value; tested = false; render(); }));
    listen(host.querySelector('[data-na-test]'), 'click', () => withFocusRestored(host, () => { tested = true; render(); }));
    listen(host.querySelector('[data-na-reset]'), 'click', () => withFocusRestored(host, () => {
      policyOn = true;
      scenarioId = 'web-app';
      tested = false;
      render();
    }));
  }

  render();
}

/* ==========================================================================
   7. Defense in Depth Interactive Explorer & Failure Demo (Topic 4.2.6)
   ========================================================================== */
function mountDefenseInDepth(content, listen) {
  const host = content.querySelector('[data-re-interactive="na-defense-depth"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  const layers = [
    {
      id: 'perimeter',
      name: 'Perimeter Security',
      th: 'ชั้นขอบเขตภายนอก',
      color: 'var(--na-slate)',
      bg: 'var(--na-slate-bg)',
      icon: 'globe',
      purpose: 'คัดกรองและลดปริมาณภัยคุกคามขาเข้าจากเครือข่ายสาธารณะก่อนเข้าสู่องค์กร (Preventive + Detective)',
      controls: ['Edge Firewalls', 'DDoS Mitigation (Cloudflare / Akamai)', 'Border Routers', 'External IDS/IPS'],
      failureNote: 'หาก Perimeter ถูกข้ามผ่าน (เช่น ฟิชชิงส่งตรงถึงผู้ใช้ หรือช่องโหว่เว็บที่เปิดพอร์ต 443) มาตรการในชั้น Network, Endpoint, Application และ Data ยังทำหน้าที่จำกัดผลกระทบและตรวจจับได้'
    },
    {
      id: 'network',
      name: 'Network Security',
      th: 'ชั้นเครือข่ายภายใน',
      color: 'var(--na-teal)',
      bg: 'var(--na-teal-bg)',
      icon: 'firewall',
      purpose: 'แบ่งเขตและบังคับใช้นโยบายควบคุมการสื่อสารภายในเพื่อลดโอกาส Lateral Movement (Preventive + Detective)',
      controls: ['DMZ', 'VLAN', 'Micro-Segmentation', 'Inter-VLAN ACLs', 'VPN Enclaves'],
      failureNote: 'หากการแบ่งเขตเครือข่ายบกพร่องหรือมีกฎหละหลวม การป้องกันบน Endpoint (EDR/Host FW), การยืนยันตัวตนใน Application (MFA) และการเข้ารหัส Data ยังช่วยลดความเสียหายได้'
    },
    {
      id: 'endpoint',
      name: 'Endpoint Security',
      th: 'ชั้นเครื่องลูกข่ายและเซิร์ฟเวอร์',
      color: 'var(--na-blue)',
      bg: 'var(--na-blue-bg)',
      icon: 'pc',
      purpose: 'ลดพื้นผิวโจมตีและตรวจจับพฤติกรรมอันตรายบนระบบปฏิบัติการของเครื่องปลายทางและเซิร์ฟเวอร์',
      controls: ['EDR (Endpoint Detection & Response)', 'Host Firewalls', 'Patch Management', 'OS Hardening'],
      failureNote: 'หากอุปกรณ์ปลายทางไม่ได้อัปเดตแพตช์หรือ EDR ถูกปิดใช้งาน มาตรการแยกเครือข่าย สิทธิ์ขั้นต่ำของแอปพลิเคชัน และการสำรองข้อมูลแบบ Immutable Backup ยังช่วยจำกัดผลกระทบและรองรับการกู้คืน'
    },
    {
      id: 'application',
      name: 'Application Security',
      th: 'ชั้นซอฟต์แวร์ประยุกต์',
      color: 'var(--na-amber)',
      bg: 'var(--na-amber-bg)',
      icon: 'server',
      purpose: 'ป้องกันการโจมตีระดับตรรกะแอปพลิเคชัน อินพุตอันตราย และการสวมรอยบัญชีผู้ใช้',
      controls: ['WAF (Web Application Firewall)', 'Input Validation', 'Secure SDLC', 'MFA (Multi-Factor Authentication)'],
      failureNote: 'หากแอปพลิเคชันมีช่องโหว่ Zero-Day ที่ผ่าน WAF เข้ามาได้ การจำกัดสิทธิ์ Least Privilege บนฐานข้อมูล การเข้ารหัส และระบบเฝ้าระวังชั้นอื่นยังช่วยจำกัดความเสียหาย'
    },
    {
      id: 'data',
      name: 'Data Security',
      th: 'ชั้นข้อมูล · สินทรัพย์เป้าหมายหลัก',
      color: 'var(--na-purple)',
      bg: 'var(--na-purple-bg)',
      icon: 'db',
      purpose: 'ปกป้องความลับ ความถูกต้องสมบูรณ์ และความพร้อมใช้งานของข้อมูลโดยตรง (Preventive + Recovery)',
      controls: ['Encryption at Rest', 'Encryption in Transit', 'Least Privilege (PoLP)', 'Immutable Backups'],
      failureNote: 'หากข้อมูลไม่ได้เข้ารหัสหรือไม่มี Immutable Backup แม้ชั้นอื่นจะแข็งแกร่ง แต่เมื่อผู้โจมตีหรือคนในเข้าถึงข้อมูลได้สำเร็จ ความเสียหายต่อความลับและการกู้คืนจะรุนแรงทันที'
    }
  ];

  let activeId = 'perimeter';
  const available = new Set(layers.map(l => l.id));

  function render() {
    const active = layers.find(l => l.id === activeId) || layers[0];
    const availList = layers.filter(l => available.has(l.id));
    const unavailList = layers.filter(l => !available.has(l.id));

    let demoSummary = '';
    if (availList.length === 5) {
      demoSummary = '<strong>ทุกกลุ่มมาตรการพร้อมทำงาน (5/5 กลุ่มเสริมกัน):</strong> ระบบไม่ได้พึ่งพาจุดป้องกันเพียงจุดเดียว (ลด Single Point of Failure) — <em>อย่างไรก็ตาม การเปิดครบทั้ง 5 กลุ่มไม่ได้รับประกันการป้องกัน 100% เพราะอาจยังมีจุดพึ่งพาร่วม (Shared Dependencies เช่น Identity Provider หรือผู้ดูแลระบบคนเดียวกัน) หรือเส้นทางที่ได้รับอนุญาต</em>';
    } else if (availList.length === 0) {
      demoSummary = '<strong>ไม่มีกลุ่มมาตรการใดพร้อมใช้งาน (0/5):</strong> ทรัพย์สินข้อมูลเปิดรับความเสี่ยงโดยตรงทั้งด้านการป้องกัน (Prevention), การตรวจจับ (Detection) และการกู้คืน (Recovery) โดยไม่มีชั้นควบคุมเสริมเลย';
    } else {
      const missingNames = unavailList.map(l => l.name).join(', ');
      const remainNames = availList.map(l => l.name).join(', ');
      const noDataWarning = !available.has('data')
        ? ' <strong>ข้อควรระวังพิเศษ:</strong> เมื่อ <em>Data Security</em> ไม่พร้อมใช้งาน (เช่น ขาดการเข้ารหัสหรือ Immutable Backups) หากภัยคุกคามหลุดผ่านชั้นอื่นเข้ามาได้ ผลกระทบต่อความลับและการกู้คืนจะรุนแรงมาก'
        : '';
      demoSummary = `<strong>เมื่อ ${esc(missingNames)} ไม่พร้อมใช้งาน/ถูกข้ามผ่าน:</strong> กลุ่มมาตรการที่ยังพร้อมทำงาน (<strong>${esc(remainNames)}</strong>) ยังคงให้การป้องกัน การตรวจจับ หรือการกู้คืนเสริมบางส่วนได้ แต่ความเสี่ยงตกค้าง (Residual Risk) และโอกาสเกิด Common-Mode Failure จะสูงขึ้น${noDataWarning}`;
    }

    host.innerHTML = `
      <div class="re-na-head">
        <div>
          <p class="re-na-eyebrow" lang="en">Lab 4.2.6 · Complementary Control Groups</p>
          <h4 class="re-na-title">สำรวจชั้นควบคุม Defense in Depth และจำลองผลเมื่อบางกลุ่มมาตรการล้มเหลว</h4>
        </div>
        <div class="re-na-actions">
          <button type="button" class="re-na-btn" data-na-enable-all>Enable All</button>
          <button type="button" class="re-na-btn" data-na-reset>Reset</button>
        </div>
      </div>

      <div class="re-na-did-shell">
        <div class="re-na-did-nested" role="group" aria-label="Select Defense in Depth layer to inspect">
          ${layers.map((l, idx) => {
            const isSel = l.id === activeId;
            const isAvail = available.has(l.id);
            return `<button type="button" class="re-na-did-band ${isSel ? 'is-selected' : ''} ${!isAvail ? 'is-off' : ''}" data-na-select="${l.id}" aria-pressed="${isSel}" style="--band-color:${l.color};--band-bg:${l.bg};--band-indent:${idx * 10}px">
              <span class="re-na-did-band-title"><span class="re-na-did-band-icon">${inlineIconSvg(l.icon)}</span><strong>${l.name}</strong> <span class="re-na-did-band-th">(${l.th})</span></span>
              <span class="re-na-did-band-state">${isAvail ? 'Available' : 'Unavailable'}</span>
            </button>`;
          }).join('')}
        </div>

        <div class="re-na-did-inspect" aria-live="polite" style="--band-color:${active.color};--band-bg:${active.bg}">
          <h5>${esc(active.name)} (${esc(active.th)})</h5>
          <p>${active.purpose}</p>
          <p class="re-na-did-ctrls"><strong>ตัวอย่างมาตรการ:</strong> ${active.controls.map(c => esc(c)).join(' · ')}</p>
          <p class="re-na-did-fail">${active.failureNote}</p>
        </div>
      </div>

      <div class="re-na-did-toggles">
        <p class="re-na-subhead"><strong>จำลองสถานะความพร้อมของกลุ่มมาตรการ (Complementary Control Failure Demo):</strong> คลิกเปิด/ปิดแต่ละกลุ่มเพื่อดูผลกระทบโดยไม่มีคะแนนความปลอดภัยปลอม</p>
        <div class="re-na-toggle-grid" role="group" aria-label="Toggle availability of each Defense in Depth control group">
          ${layers.map(l => {
            const on = available.has(l.id);
            return `<button type="button" class="re-na-toggle re-na-toggle-compact" data-na-toggle="${l.id}" aria-pressed="${on}">
              <span>${l.name}</span><strong>${on ? 'Available' : 'Unavailable'}</strong>
            </button>`;
          }).join('')}
        </div>
        <div class="re-na-result ${availList.length === 5 ? 're-na-res-allow' : availList.length === 0 ? 're-na-res-deny' : 're-na-res-warn'}" aria-live="polite">
          <p><strong>Available (${availList.length}):</strong> ${availList.length ? availList.map(l => l.name).join(', ') : 'None'}<br>
          <strong>Unavailable (${unavailList.length}):</strong> ${unavailList.length ? unavailList.map(l => l.name).join(', ') : 'None'}</p>
          <p>${demoSummary}</p>
          <p class="re-na-footnote"><strong>หมายเหตุเชิงวิชาการ:</strong> จำนวนชั้นที่เปิดใช้งานไม่สามารถคำนวณเป็น "เปอร์เซ็นต์ความปลอดภัย" ได้ กลุ่มมาตรการทั้ง 5 ทำงานเสริมกัน (Complementary) ไม่ใช่ลำดับขั้นตายตัวที่ผู้โจมตีต้องผ่านครบทุกชั้นเสมอ (เช่น คนในองค์กรหรือช่องโหว่ข้อมูลอาจเกิดข้ามชั้นได้)</p>
        </div>
      </div>`;

    host.querySelectorAll('[data-na-select]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => { activeId = btn.dataset.naSelect; render(); }));
    });
    host.querySelectorAll('[data-na-toggle]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => {
        const id = btn.dataset.naToggle;
        if (available.has(id)) available.delete(id);
        else available.add(id);
        activeId = id;
        render();
      }));
    });
    listen(host.querySelector('[data-na-enable-all]'), 'click', () => withFocusRestored(host, () => {
      layers.forEach(l => available.add(l.id));
      render();
    }));
    listen(host.querySelector('[data-na-reset]'), 'click', () => withFocusRestored(host, () => {
      activeId = 'perimeter';
      layers.forEach(l => available.add(l.id));
      render();
    }));
  }

  render();
}

/* ==========================================================================
   8. Zero Trust Access Decision Lab (Topic 4.2.7)
   ========================================================================== */
function mountZeroTrustLab(content, listen) {
  const host = content.querySelector('[data-re-interactive="na-zero-trust-lab"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  let location = 'Office LAN';
  let identityOk = true;
  let deviceOk = true;
  let permOk = true;
  let risk = 'Low';
  let result = null;

  function evaluate() {
    const failed = [];
    const passed = [];
    if (identityOk) passed.push('Identity Verified (MFA ผ่าน)');
    else failed.push('Identity ไม่ผ่านการยืนยันตัวตน');
    if (deviceOk) passed.push('Device Meets Security Policy (อุปกรณ์ผ่านเกณฑ์)');
    else failed.push('Device ไม่ผ่านนโยบายความปลอดภัย (Non-Compliant)');
    if (permOk) passed.push('User Has Required Permission (มีสิทธิ์เข้าถึง Financial App)');
    else failed.push('ไม่มีสิทธิ์อนุญาตสำหรับทรัพยากรนี้ (Missing Least-Privilege Permission)');

    if (failed.length > 0) {
      result = {
        kind: 'deny',
        decision: '✕ ACCESS DENIED (PEP Blocks Session)',
        failed,
        passed,
        explain: `<strong>Policy Decision Point (PDP) ตัดสินปฏิเสธ และสั่ง PEP บล็อกการเชื่อมต่อ:</strong> พบเงื่อนไขไม่ผ่าน ${failed.length} ข้อ แม้ผู้ขอจะเชื่อมต่อจาก <strong>${esc(location)}</strong> ก็ตาม — ใน Zero Trust <strong>ตำแหน่งเครือข่าย (Office LAN / VPN) ไม่สามารถข้ามเงื่อนไขด้าน Identity, Device Health หรือ Permission ได้</strong>`
      };
    } else if (risk === 'Elevated') {
      result = {
        kind: 'stepup',
        decision: '! ADDITIONAL VERIFICATION REQUIRED (Step-Up Challenge)',
        failed: ['Contextual Risk อยู่ในระดับ Elevated (ความเสี่ยงเชิงบริบทสูง)'],
        passed,
        explain: `<strong>PDP สั่งตรวจสอบเพิ่มเติมก่อนอนุญาตเต็มรูปแบบ:</strong> แม้ Identity, Device และ Permission จะผ่านครบ (จาก <strong>${esc(location)}</strong>) แต่สัญญาณความเสี่ยงเชิงบริบทสูงขึ้น (เช่น พฤติกรรมหรือตำแหน่งผิดปกติ) ระบบจึงร้องขอการยืนยันตัวตนระดับสูงขึ้น (Step-Up MFA) หรือจำกัดสิทธิ์ชั่วคราวตามนโยบายตัวอย่างนี้`
      };
    } else {
      result = {
        kind: 'allow',
        decision: '✓ ACCESS ALLOWED (Scoped Per-Session Access)',
        failed: [],
        passed: [...passed, 'Contextual Risk: Low'],
        explain: `<strong>PDP อนุมัติและ PEP เปิดเซสชันเฉพาะ Financial Application เท่านั้น:</strong> เงื่อนไขครบทุกด้านทั้ง Identity, Device Health, Least-Privilege Permission และความเสี่ยงระดับ Low — สังเกตว่าแม้เชื่อมต่อจาก <strong>${esc(location)}</strong> หากผ่านเกณฑ์ครบก็ได้รับสิทธิ์เฉพาะทรัพยากรนี้ (ไม่ถูกปฏิเสธเพียงเพราะอยู่ Remote และไม่ได้รับสิทธิ์เข้าถึงระบบอื่นอัตโนมัติ)`
      };
    }
  }

  function render() {
    const resClass = !result ? 're-na-res-pending' : result.kind === 'allow' ? 're-na-res-allow' : result.kind === 'stepup' ? 're-na-res-warn' : 're-na-res-deny';
    const body = !result
      ? '<strong>สถานะ: รอการประเมิน (Pending Evaluation)</strong><p>ปรับบริบทของคำขอจาก <strong>Employee-01 → Financial Application</strong> แล้วกด <strong>Evaluate Access Request</strong> เพื่อดูการตัดสินใจของ PDP และ PEP <em>(การเปลี่ยนเงื่อนไขใด ๆ จะล้างผลลัพธ์เดิมทันที)</em></p>'
      : `<strong>${result.decision}</strong>
         <p>${result.explain}</p>
         <div class="re-na-zt-lists">
           ${result.passed.length ? `<p class="re-na-zt-pass"><strong>เงื่อนไขที่ผ่าน:</strong> ${result.passed.join(' · ')}</p>` : ''}
           ${result.failed.length ? `<p class="re-na-zt-fail"><strong>เงื่อนไขที่ไม่ผ่าน / ต้องตรวจเพิ่ม:</strong> ${result.failed.join(' · ')}</p>` : ''}
         </div>
         <p class="re-na-footnote"><strong>หมายเหตุ:</strong> กฎข้างต้นเป็น <em>Illustrative Configured Policy</em> สำหรับการเรียนรู้ (ไม่ใช่กฎตายตัวสากลของทุกองค์กร) และระบบจะประเมินซ้ำเมื่อบริบทเปลี่ยนหรือเริ่มเซสชันใหม่ ไม่ใช่การบังคับกรอกรหัสผ่านใหม่ทุกแพ็กเก็ต</p>`;

    host.innerHTML = `
      <div class="re-na-head">
        <div>
          <p class="re-na-eyebrow" lang="en">Lab 4.2.7 · Synthetic Contextual Access Evaluator</p>
          <h4 class="re-na-title">จำลองการตัดสินใจเข้าถึงแบบ Zero Trust (Employee-01 → Financial Application)</h4>
        </div>
        <div class="re-na-actions">
          <button type="button" class="re-na-btn re-na-btn-primary" data-na-eval>Evaluate Access Request</button>
          <button type="button" class="re-na-btn" data-na-reset>Reset</button>
        </div>
      </div>
      <div class="re-na-form-grid">
        <label class="re-na-field">
          <span>Network Location (ตำแหน่งเครือข่าย)</span>
          <select data-na-loc>
            <option value="Office LAN" ${location === 'Office LAN' ? 'selected' : ''}>Office LAN (ภายในสำนักงาน)</option>
            <option value="Remote" ${location === 'Remote' ? 'selected' : ''}>Remote (ภายนอกสำนักงาน)</option>
          </select>
        </label>
        <label class="re-na-field">
          <span>Identity Verified (ยืนยันตัวตน)</span>
          <select data-na-id>
            <option value="yes" ${identityOk ? 'selected' : ''}>Verified (ผ่าน MFA)</option>
            <option value="no" ${!identityOk ? 'selected' : ''}>Unverified (ไม่ผ่าน)</option>
          </select>
        </label>
        <label class="re-na-field">
          <span>Device Meets Security Policy</span>
          <select data-na-dev>
            <option value="yes" ${deviceOk ? 'selected' : ''}>Compliant (ผ่านเกณฑ์)</option>
            <option value="no" ${!deviceOk ? 'selected' : ''}>Non-Compliant (ไม่ผ่านเกณฑ์)</option>
          </select>
        </label>
        <label class="re-na-field">
          <span>User Has Required Permission</span>
          <select data-na-perm>
            <option value="yes" ${permOk ? 'selected' : ''}>Authorized (มีสิทธิ์)</option>
            <option value="no" ${!permOk ? 'selected' : ''}>Missing Permission (ไม่มีสิทธิ์)</option>
          </select>
        </label>
        <label class="re-na-field">
          <span>Contextual Risk (ความเสี่ยงเชิงบริบท)</span>
          <select data-na-risk>
            <option value="Low" ${risk === 'Low' ? 'selected' : ''}>Low (ปกติ)</option>
            <option value="Elevated" ${risk === 'Elevated' ? 'selected' : ''}>Elevated (สูง / ผิดปกติ)</option>
          </select>
        </label>
      </div>
      <div class="re-na-result-slot" aria-live="polite">
        <div class="re-na-result ${resClass}">${body}</div>
      </div>`;

    const bind = (sel, fn) => listen(host.querySelector(sel), 'change', ev => withFocusRestored(host, () => { fn(ev.target.value); result = null; render(); }));
    bind('[data-na-loc]', v => { location = v; });
    bind('[data-na-id]', v => { identityOk = v === 'yes'; });
    bind('[data-na-dev]', v => { deviceOk = v === 'yes'; });
    bind('[data-na-perm]', v => { permOk = v === 'yes'; });
    bind('[data-na-risk]', v => { risk = v; });
    listen(host.querySelector('[data-na-eval]'), 'click', () => withFocusRestored(host, () => { evaluate(); render(); }));
    listen(host.querySelector('[data-na-reset]'), 'click', () => withFocusRestored(host, () => {
      location = 'Office LAN';
      identityOk = true;
      deviceOk = true;
      permOk = true;
      risk = 'Low';
      result = null;
      render();
    }));
  }

  render();
}

export function mountNetworkArchWidgets(content, listen) {
  if (!content) return;
  mountSegmentationLab(content, listen);
  mountFirewallPolicy(content, listen);
  mountDmzCompare(content, listen);
  mountDmzTrafficLab(content, listen);
  mountVlanLab(content, listen);
  mountMicrosegLab(content, listen);
  mountDefenseInDepth(content, listen);
  mountZeroTrustLab(content, listen);
}
