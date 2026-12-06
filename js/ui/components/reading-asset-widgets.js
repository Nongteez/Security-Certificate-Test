// Objective 5.4 — Asset Protection Interactive Educational Widgets

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const ALM_STAGES = [
  {
    id: 'plan',
    num: '1',
    en: 'Plan',
    th: 'วางแผนความต้องการและข้อกำหนดความปลอดภัย',
    group: 'Initial Lifecycle',
    objective: 'กำหนดความต้องการทางธุรกิจ คุณสมบัติความปลอดภัย และประเมินความเสี่ยงผู้ขายก่อนจัดซื้อ',
    activities: [
      'ประเมินความต้องการทางธุรกิจ (Business Requirements) และข้อกำหนดความมั่นคงปลอดภัย (Security Requirements)',
      'กำหนดสเปกฮาร์ดแวร์/ซอฟต์แวร์ (Asset Specifications) และการวางแผนจัดซื้อ (Procurement Planning)',
      'ประเมินความเสี่ยงผู้ขายและห่วงโซ่อุปทาน (Vendor Risk Assessment) รวมถึงรอบการสนับสนุน (Support Lifecycle)'
    ],
    example: 'ก่อนจัดซื้อแล็ปท็อปหรือเซิร์ฟเวอร์ ทีมกำหนดข้อกำหนดว่าต้องรองรับ Full-Disk Encryption, TPM และมีระยะเวลาสนับสนุนแพตช์จากผู้ผลิตอย่างน้อย 5 ปี',
    security: 'การคัดกรองตั้งแต่ขั้น Plan ช่วยป้องกันการจัดหาอุปกรณ์ที่ใกล้ End of Support หรือไม่รองรับมาตรฐานความปลอดภัยขององค์กร'
  },
  {
    id: 'acquire',
    num: '2',
    en: 'Acquire',
    th: 'จัดซื้อ ติดแท็ก และขึ้นทะเบียนทรัพย์สิน',
    group: 'Initial Lifecycle',
    objective: 'รับมอบอุปกรณ์อย่างมีหลักฐาน ติดรหัสระบุตัวตน และบันทึกความเป็นเจ้าของลงบัญชีทรัพย์สิน',
    activities: [
      'จัดซื้อและตรวจรับมอบตามสเปกที่อนุมัติ (Procurement)',
      'ติดแท็กทรัพย์สิน (Asset Tagging) และบันทึกเข้าสู่ Asset Inventory หรือ CMDB',
      'กำหนดเจ้าของทรัพย์สิน (Asset Ownership), สถานที่, ความสำคัญทางธุรกิจ และสถานะการสนับสนุน'
    ],
    example: 'ลงทะเบียนเครื่อง FIN-PC-03 รหัส AST-003 ในระบบบัญชีทรัพย์สิน ระบุเจ้าของเป็นแผนกการเงิน พร้อมบันทึกวันหมดระยะการสนับสนุนจากผู้ผลิต',
    security: 'หากไม่ขึ้นทะเบียนตั้งแต่รับมอบ อุปกรณ์จะกลายเป็น Shadow IT ที่ไม่ถูกแพตช์และไม่สามารถระบุตัวตนได้เมื่อเกิด Incident'
  },
  {
    id: 'deploy',
    num: '3',
    en: 'Deploy',
    th: 'ติดตั้ง ตั้งค่าตาม Baseline และเปิดใช้งาน',
    group: 'Initial Lifecycle',
    objective: 'ติดตั้งระบบให้ตรงตาม Security Baseline เสริมความแข็งแกร่ง และจำกัดสิทธิ์ก่อนนำเข้าสู่เครือข่ายจริง',
    activities: [
      'ติดตั้งระบบปฏิบัติการและซอฟต์แวร์ที่ได้รับอนุมัติ (Approved OS & Software)',
      'ปรับใช้ Security Baselines และเสริมความแข็งแกร่งของระบบ (System Hardening)',
      'ติดตั้ง EDR หรือเครื่องมือเฝ้าระวังตามความเหมาะสม และกำหนดสิทธิ์เข้าถึงตาม Least Privilege'
    ],
    example: 'ติดตั้ง Ubuntu Server จาก Gold Image ที่ผ่านการ Hardening ตาม CIS Benchmark ปิดพอร์ตไม่จำเป็น เปิด Firewall/Audit Logging และลง EDR Agent ก่อนเข้า Production',
    security: 'การนำเครื่องค่าเริ่มต้นจากโรงงาน (Default Configuration) ต่อเข้าเครือข่ายโดยไม่ปรับใช้ Baseline มักเปิดช่องโหว่จากพอร์ตและบัญชีเริ่มต้นทันที'
  },
  {
    id: 'maintain',
    num: '4',
    en: 'Maintain',
    th: 'บำรุงรักษาและติดตั้งแพตช์อย่างต่อเนื่อง',
    group: 'Continuous Operations (Concurrent with Monitor)',
    objective: 'รักษาความมั่นคงปลอดภัยและเสถียรภาพตลอดอายุการใช้งานผ่านแพตช์และการบำรุงรักษาตามรอบ',
    activities: [
      'ติดตั้ง Security Patches และ Software/Firmware Updates ตามกระบวนการ Patch & Change Management',
      'บำรุงรักษาฮาร์ดแวร์และซอฟต์แวร์ (Hardware & Software Maintenance)',
      'ติดตามสุขภาพระบบ (System Health) เพื่อลดความเสี่ยงการหยุดชะงัก'
    ],
    example: 'ดำเนินการอัปเดตแพตช์ความปลอดภัยให้เซิร์ฟเวอร์แอปพลิเคชันตามรอบ Maintenance Window และอัปเดตเฟิร์มแวร์ไฟร์วอลล์เมื่อพบช่องโหว่สำคัญ',
    security: 'Maintain ดำเนินควบคู่กับ Monitor ตลอดช่วงใช้งาน ไม่ใช่ทำครั้งเดียวแล้วจบ การละเลยการบำรุงรักษาทำให้ระบบเสื่อมสภาพและมีช่องโหว่สะสม'
  },
  {
    id: 'monitor',
    num: '5',
    en: 'Monitor',
    th: 'เฝ้าระวังความเบี่ยงเบน ช่องโหว่ และสถานะการสนับสนุน',
    group: 'Continuous Operations (Concurrent with Maintain)',
    objective: 'ตรวจจับ Configuration Drift ช่องโหว่ การไม่สอดคล้องตามมาตรฐาน และวันใกล้สิ้นสุดการสนับสนุนอย่างต่อเนื่อง',
    activities: [
      'ตรวจจับการเบี่ยงเบนของการตั้งค่า (Configuration Drift Detection)',
      'สแกนหาช่องโหว่ (Vulnerability Scanning) และประเมินความสอดคล้อง (Compliance Assessment)',
      'ติดตามสถานะการสนับสนุนจากผู้ผลิต (Support Status Monitoring — EOL/EOS) เพื่อวางแผนเปลี่ยนถ่ายล่วงหน้า'
    ],
    example: 'ระบบตรวจสอบพบว่า LEGACY-01 (AST-004) เข้าสู่สถานะ Unsupported ขณะที่ยัง In Service จึงแจ้งเตือนให้ใช้ Compensating Controls และเร่งแผนย้ายระบบ',
    security: 'Monitor ทำงานคู่ขนานกับ Maintain ตลอดเวลา ผลจากการเฝ้าระวัง (เช่น พบ Drift หรือช่องโหว่ใหม่) จะป้อนกลับไปยังการบำรุงรักษาและการจัดการเปลี่ยนแปลงทันที'
  },
  {
    id: 'dispose',
    num: '6',
    en: 'Dispose',
    th: 'ปลดระวาง ล้างข้อมูลอย่างเหมาะสม และจำหน่ายออก',
    group: 'Controlled Retirement',
    objective: 'นำทรัพย์สินออกจากบริการอย่างปลอดภัย ป้องกันข้อมูลตกค้าง และอัปเดตทะเบียนให้เป็นปัจจุบัน',
    activities: [
      'ปลดระวางออกจากระบบงานและเพิกถอนสิทธิ์/ใบรับรอง (Decommissioning)',
      'ล้างหรือทำลายข้อมูลบนสื่อบันทึกอย่างเหมาะสมตาม NIST SP 800-88 Rev. 2 (Clear, Purge หรือ Destroy ตามสื่อและความเสี่ยง — ไม่จำเป็นต้องทำลายทางกายภาพทุกชิ้น)',
      'อัปเดต Asset Inventory/CMDB จัดทำเอกสารการปลดระวาง (Disposal Documentation) และรีไซเคิลอย่างรับผิดชอบ'
    ],
    example: 'เมื่อปลดระวางแล็ปท็อป ทีมเลือกใช้ Purge ที่ผ่านการ Verification & Validation ตามเกณฑ์ Objective 5.1 เพื่อนำเครื่องบริจาคได้ หรือ Destroy หากสื่อชำรุด/มีข้อมูลชั้นความลับสูง พร้อมบันทึกใบรับรองการล้างข้อมูล',
    security: 'การทิ้งหรือขายอุปกรณ์โดยไม่ล้างข้อมูลอย่างเหมาะสมเป็นสาเหตุสำคัญของ Data Leakage — เชื่อมโยงรายละเอียดเทคนิคการล้างสื่อกับ Objective 5.1 (5.1.4)'
  }
];

function renderAlmSvg(activeId) {
  const box = (id, x, y, w, h, l1, l2) => {
    const active = id === activeId;
    const fill = active ? '#1d4ed8' : 'var(--panel-2)';
    const stroke = active ? '#1d4ed8' : 'var(--line)';
    const t1 = active ? '#ffffff' : 'var(--text)';
    const t2 = active ? '#e2e8f0' : 'var(--text-dim)';
    return `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${active ? '2.4' : '1.6'}"/>
        <text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" fill="${t1}" font-size="13" font-weight="700">${l1}</text>
        <text x="${x + w / 2}" y="${y + 44}" text-anchor="middle" fill="${t2}" font-size="12">${l2}</text>
      </g>`;
  };

  return `
    <svg viewBox="0 0 680 286" width="680" height="286" role="img" aria-label="Asset Lifecycle Management teaching model showing initial stages Plan, Acquire, and Deploy feeding into continuous concurrent operations Maintain and Monitor, followed by controlled retirement Dispose.">
      <!-- Zone 1: Initial Lifecycle -->
      <rect x="10" y="12" width="186" height="262" rx="10" fill="var(--panel)" stroke="var(--line)" stroke-width="1.4"/>
      <text x="103" y="34" text-anchor="middle" fill="var(--text-dim)" font-size="12" font-weight="700">Initial Setup</text>
      ${box('plan', 24, 48, 158, 56, '1. Plan', 'วางแผน &amp; ประเมินผู้ขาย')}
      <line x1="103" y1="104" x2="103" y2="124" stroke="var(--re-viz-blue)" stroke-width="2"/>
      <polygon points="103,128 98,120 108,120" fill="var(--re-viz-blue)"/>
      ${box('acquire', 24, 128, 158, 56, '2. Acquire', 'จัดซื้อ &amp; ขึ้นทะเบียน')}
      <line x1="103" y1="184" x2="103" y2="204" stroke="var(--re-viz-blue)" stroke-width="2"/>
      <polygon points="103,208 98,200 108,200" fill="var(--re-viz-blue)"/>
      ${box('deploy', 24, 208, 158, 56, '3. Deploy', 'ติดตั้ง &amp; Baseline')}

      <!-- Arrow Deploy -> Operational Loop -->
      <line x1="196" y1="148" x2="232" y2="148" stroke="var(--re-viz-blue)" stroke-width="2.2"/>
      <polygon points="236,148 228,143 228,153" fill="var(--re-viz-blue)"/>

      <!-- Zone 2: Continuous Concurrent Operations -->
      <rect x="236" y="12" width="246" height="262" rx="10" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-dasharray="6 4"/>
      <text x="359" y="34" text-anchor="middle" fill="var(--re-viz-amber)" font-size="12" font-weight="700">Continuous &amp; Concurrent</text>
      <text x="359" y="52" text-anchor="middle" fill="var(--text-dim)" font-size="12">(ทำงานต่อเนื่องคู่ขนานตลอดอายุใช้งาน)</text>
      ${box('maintain', 260, 68, 198, 60, '4. Maintain', 'แพตช์ &amp; บำรุงรักษา')}
      <!-- Bidirectional loop arrows between Maintain & Monitor -->
      <path d="M 326 128 L 326 178" fill="none" stroke="var(--re-viz-amber)" stroke-width="2"/>
      <polygon points="326,182 321,174 331,174" fill="var(--re-viz-amber)"/>
      <path d="M 392 182 L 392 132" fill="none" stroke="var(--re-viz-amber)" stroke-width="2"/>
      <polygon points="392,128 387,136 397,136" fill="var(--re-viz-amber)"/>
      <text x="359" y="160" text-anchor="middle" fill="var(--re-viz-amber)" font-size="12" font-weight="700">Loop</text>
      ${box('monitor', 260, 182, 198, 60, '5. Monitor', 'Drift · ช่องโหว่ · EOL/EOS')}

      <!-- Arrow Operations -> Controlled Retirement -->
      <line x1="482" y1="148" x2="516" y2="148" stroke="var(--re-viz-blue)" stroke-width="2.2"/>
      <polygon points="520,148 512,143 512,153" fill="var(--re-viz-blue)"/>

      <!-- Zone 3: Controlled Retirement -->
      <rect x="520" y="64" width="150" height="168" rx="10" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.6"/>
      <text x="595" y="88" text-anchor="middle" fill="var(--re-viz-green)" font-size="12" font-weight="700">Retirement</text>
      ${box('dispose', 532, 106, 126, 62, '6. Dispose', 'ล้างสื่อ &amp; ปลดระวาง')}
      <text x="595" y="196" text-anchor="middle" fill="var(--text-dim)" font-size="12">NIST 800-88</text>
      <text x="595" y="214" text-anchor="middle" fill="var(--text-dim)" font-size="12">(Obj 5.1 Link)</text>
    </svg>
  `;
}

function renderLegacySvg(state) {
  const { seg, vpatch, access, telemetry } = state;
  // External -> Firewall/Perimeter -> Legacy Segment
  const extStroke = seg ? 'var(--re-viz-red)' : 'var(--re-viz-amber)';
  const corpStroke = seg ? 'var(--re-viz-red)' : 'var(--re-viz-amber)';
  const corpLabel = seg ? '✕ Denied' : 'Open LAN';
  const extLabel = seg ? '✕ Denied' : 'Exposed';

  // Authorized path: Jump Host -> Firewall/ACL -> (optional IPS/WAF) -> LEGACY-01
  const inspectBoxStroke = vpatch ? 'var(--re-viz-amber)' : 'var(--line)';
  const inspectLabel1 = vpatch ? 'IPS / Applicable WAF' : 'No Virtual Patch';
  const inspectLabel2 = vpatch ? 'Inspecting Traffic' : 'No IPS/WAF Filter';

  const legacyBorder = (seg && vpatch && access && telemetry) ? 'var(--re-viz-amber)' : 'var(--re-viz-red)';
  const svcText = access ? 'Only Required Port (Least Priv)' : 'All Legacy Ports Open';
  const siemStroke = telemetry ? 'var(--re-viz-blue)' : 'var(--line)';

  return `
    <svg viewBox="0 0 680 318" width="680" height="318" role="img" aria-label="Synthetic network architecture for unsupported legacy system LEGACY-01 showing external network, corporate network, authorized jump host, firewall ACL enforcement, optional applicable IPS or WAF inspection, restricted legacy segment, and separate SIEM monitoring zone.">
      <!-- Left Column: External & Corporate & Jump Host -->
      <rect x="12" y="16" width="146" height="58" rx="8" fill="var(--panel-2)" stroke="${extStroke}" stroke-width="1.8"/>
      <text x="85" y="40" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">External Network</text>
      <text x="85" y="59" text-anchor="middle" fill="${extStroke}" font-size="12" font-weight="600">${extLabel}</text>

      <rect x="12" y="96" width="146" height="58" rx="8" fill="var(--panel-2)" stroke="${corpStroke}" stroke-width="1.8"/>
      <text x="85" y="120" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Corporate LAN</text>
      <text x="85" y="139" text-anchor="middle" fill="${corpStroke}" font-size="12" font-weight="600">${corpLabel}</text>

      <rect x="12" y="180" width="146" height="62" rx="8" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.8"/>
      <text x="85" y="205" text-anchor="middle" fill="var(--re-viz-green)" font-size="12.5" font-weight="700">Authorized Jump</text>
      <text x="85" y="225" text-anchor="middle" fill="var(--text-dim)" font-size="12">${access ? 'MFA + Least Priv' : 'Admin Access'}</text>

      <!-- Middle Column: Firewall / ACL & Optional Virtual Patching -->
      <rect x="200" y="34" width="138" height="82" rx="8" fill="var(--panel)" stroke="${seg ? 'var(--re-viz-green)' : 'var(--line)'}" stroke-width="${seg ? '2.2' : '1.5'}"/>
      <text x="269" y="61" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Firewall / ACL</text>
      <text x="269" y="81" text-anchor="middle" fill="${seg ? 'var(--re-viz-green)' : 'var(--text-dim)'}" font-size="12">${seg ? 'Enforcing Rules' : 'Permissive / Flat'}</text>
      <text x="269" y="100" text-anchor="middle" fill="var(--text-dim)" font-size="12">${seg ? 'VLAN + ACL' : 'No Boundary'}</text>

      <rect x="200" y="160" width="138" height="74" rx="8" fill="var(--panel)" stroke="${inspectBoxStroke}" stroke-width="${vpatch ? '2.2' : '1.4'}" stroke-dasharray="${vpatch ? '0' : '5 4'}"/>
      <text x="269" y="189" text-anchor="middle" fill="${vpatch ? 'var(--re-viz-amber)' : 'var(--text-dim)'}" font-size="12" font-weight="700">${inspectLabel1}</text>
      <text x="269" y="210" text-anchor="middle" fill="var(--text-dim)" font-size="12">${inspectLabel2}</text>

      <!-- Connections Left -> Middle -->
      <line x1="158" y1="45" x2="200" y2="62" stroke="${extStroke}" stroke-width="2" stroke-dasharray="${seg ? '4 4' : '0'}"/>
      ${seg ? '<text x="179" y="42" text-anchor="middle" fill="var(--re-viz-red)" font-size="13" font-weight="700">✕</text>' : '<polygon points="200,62 191,56 193,65" fill="var(--re-viz-amber)"/>'}
      <line x1="158" y1="125" x2="200" y2="96" stroke="${corpStroke}" stroke-width="2" stroke-dasharray="${seg ? '4 4' : '0'}"/>
      ${seg ? '<text x="179" y="124" text-anchor="middle" fill="var(--re-viz-red)" font-size="13" font-weight="700">✕</text>' : '<polygon points="200,96 191,95 195,103" fill="var(--re-viz-amber)"/>'}
      <!-- Allowed management/business path Jump -> Inspection/ACL -> LEGACY-01 -->
      <line x1="158" y1="210" x2="200" y2="200" stroke="var(--re-viz-green)" stroke-width="2.2"/>
      <polygon points="200,200 191,196 193,205" fill="var(--re-viz-green)"/>

      <!-- Restricted Legacy Segment Boundary -->
      <rect x="418" y="16" width="252" height="162" rx="10" fill="var(--panel)" stroke="${seg ? 'var(--re-viz-green)' : 'var(--re-viz-red)'}" stroke-width="2" stroke-dasharray="${seg ? '6 4' : '2 4'}"/>
      <text x="544" y="39" text-anchor="middle" fill="${seg ? 'var(--re-viz-green)' : 'var(--re-viz-red)'}" font-size="12" font-weight="700">${seg ? 'Restricted Legacy Segment (ACL)' : 'Unsegmented Network Zone'}</text>
      <rect x="432" y="54" width="224" height="108" rx="9" fill="var(--panel-2)" stroke="${legacyBorder}" stroke-width="2.2"/>
      <text x="544" y="80" text-anchor="middle" fill="var(--text)" font-size="13.5" font-weight="700">LEGACY-01 (Unsupported)</text>
      <text x="544" y="102" text-anchor="middle" fill="var(--text-dim)" font-size="12">${svcText}</text>
      <text x="544" y="124" text-anchor="middle" fill="var(--re-viz-red)" font-size="12" font-weight="700">Underlying Vulnerability Remains</text>
      <text x="544" y="144" text-anchor="middle" fill="var(--text-dim)" font-size="12">(Synthetic Asset · AST-004)</text>

      <!-- Path Firewall -> Legacy (blocked if seg, open if !seg) -->
      ${seg
        ? '<line x1="338" y1="76" x2="432" y2="76" stroke="var(--re-viz-red)" stroke-width="2" stroke-dasharray="4 4"/><text x="378" y="66" text-anchor="middle" fill="var(--re-viz-red)" font-size="12" font-weight="700">✕ Deny</text>'
        : '<line x1="338" y1="76" x2="432" y2="76" stroke="var(--re-viz-amber)" stroke-width="2.2"/><polygon points="432,76 424,71 424,81" fill="var(--re-viz-amber)"/>'
      }

      <!-- Clean orthogonal path Inspection / Authorized Jump -> Legacy (80px clear corridor) -->
      <path d="M 338 196 L 378 196 L 378 128 L 428 128" fill="none" stroke="${vpatch ? 'var(--re-viz-amber)' : 'var(--re-viz-green)'}" stroke-width="2.2"/>
      <polygon points="432,128 424,123 424,133" fill="${vpatch ? 'var(--re-viz-amber)' : 'var(--re-viz-green)'}"/>
      <text x="378" y="114" text-anchor="middle" fill="${vpatch ? 'var(--re-viz-amber)' : 'var(--re-viz-green)'}" font-size="12" font-weight="700">${seg ? 'Jump-path ACL' : 'Allowed'}</text>

      <!-- Separate Monitoring / Management Zone: SIEM / Log Collector -->
      <rect x="414" y="202" width="256" height="66" rx="9" fill="var(--panel-2)" stroke="${siemStroke}" stroke-width="${telemetry ? '2.2' : '1.4'}"/>
      <text x="542" y="228" text-anchor="middle" fill="${telemetry ? 'var(--re-viz-blue)' : 'var(--text-dim)'}" font-size="12" font-weight="700">Monitoring Zone: SIEM / Collector</text>
      <text x="542" y="249" text-anchor="middle" fill="var(--text-dim)" font-size="12">${telemetry ? 'Scoped Telemetry &amp; Alerts' : 'Telemetry Disabled (Low Visibility)'}</text>

      <!-- Explicit Telemetry Path Legacy -> SIEM -->
      ${telemetry
        ? '<line x1="542" y1="162" x2="542" y2="202" stroke="var(--re-viz-blue)" stroke-width="2.2" stroke-dasharray="5 3"/><polygon points="542,202 537,194 547,194" fill="var(--re-viz-blue)"/><text x="606" y="192" text-anchor="middle" fill="var(--re-viz-blue)" font-size="12" font-weight="700">Telemetry ↓</text>'
        : '<line x1="542" y1="162" x2="542" y2="202" stroke="var(--line)" stroke-width="1.4" stroke-dasharray="3 4"/>'
      }

      <!-- Legend bar -->
      <rect x="12" y="278" width="658" height="30" rx="6" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1"/>
      <text x="341" y="298" text-anchor="middle" fill="var(--text-dim)" font-size="12">Legend: ─→ Allowed (Green) · ✕ Denied (Red) · ─→ Inspected (Amber IPS/WAF) · ⇢ Telemetry ↓ (Blue)</text>
    </svg>
  `;
}

const DRIFT_SETTINGS = [
  { key: 'fw', name: 'Host Firewall (ufw)', baseline: 'Enabled (Deny In)', drifted: 'Disabled (debug)' },
  { key: 'ssh', name: 'SSH Root Login', baseline: 'Disabled (no)', drifted: 'Enabled (yes)' },
  { key: 'legacy', name: 'Unused Services', baseline: 'Disabled', drifted: 'Disabled' },
  { key: 'audit', name: 'Audit Log (auditd)', baseline: 'Enabled', drifted: 'Enabled' },
  { key: 'edr', name: 'EDR Agent', baseline: 'Running', drifted: 'Running' },
  { key: 'sudo', name: 'Sudo Policy', baseline: 'Least Privilege', drifted: 'Least Privilege' }
];

const PATCH_STAGES = [
  {
    id: 'identify',
    num: '1',
    en: 'Identify & Monitor',
    th: 'ตรวจหาช่องโหว่และติดตามประกาศอัปเดต',
    purpose: 'ติดตามแหล่งข้อมูลช่องโหว่และจับคู่กับบัญชีทรัพย์สินเพื่อรู้ว่าระบบใดได้รับผลกระทบ',
    activities: [
      'ติดตาม CVE, Vendor Security Advisories, Security Bulletins และ CISA KEV',
      'ตรวจสอบเทียบกับ Asset Inventory และ Software Inventory เพื่อระบุเครื่องและเวอร์ชันที่ได้รับผลกระทบ'
    ],
    output: 'Affected Asset List (รายการทรัพย์สินและเวอร์ชันซอฟต์แวร์ที่ได้รับผลกระทบ)',
    example: 'ผู้ผลิตออก Security Advisory สำหรับช่องโหว่ VPN Gateway ทีมตรวจสอบ Asset Inventory พบอุปกรณ์ที่ใช้งานรุ่นดังกล่าว 2 เครื่อง',
    exam: 'คำถามที่เน้นการติดตาม Vendor Advisories, CVEs หรือระบุว่าเครื่องใดมีซอฟต์แวร์รุ่นที่มีช่องโหว่ → Identify & Monitor'
  },
  {
    id: 'evaluate',
    num: '2',
    en: 'Evaluate & Assess',
    th: 'ประเมินความเสี่ยงและจัดลำดับความสำคัญ',
    purpose: 'วิเคราะห์ผลกระทบจริงต่อองค์กรและจัดลำดับความเร่งด่วนตามบริบทความเสี่ยง ไม่ใช่ดูเฉพาะคะแนน CVSS',
    activities: [
      'ประเมินความเกี่ยวข้อง (Applicability), ความรุนแรง (Severity), หลักฐานการถูกโจมตีจริง (Known Exploitation) และการเปิดสู่ภายนอก (Exposure)',
      'พิจารณาระดับความสำคัญทางธุรกิจ (Business Criticality), มาตรการควบคุมที่มีอยู่ และข้อจำกัดด้านปฏิบัติการ'
    ],
    output: 'Prioritized Patch Plan (แผนจัดลำดับความสำคัญการแพตช์ตามบริบทความเสี่ยง)',
    example: 'จัดลำดับให้แพตช์ Internet-facing VPN ที่มีการโจมตีจริงก่อนเครื่องทดสอบแยกเดี่ยว แม้เครื่องทดสอบจะมีคะแนน CVSS Base สูงกว่า',
    exam: 'คำถามเรื่องการชั่งน้ำหนัก Severity, Exposure, Criticality และ Known Exploitation เพื่อเลือกแพตช์ก่อน-หลัง → Evaluate & Assess'
  },
  {
    id: 'test',
    num: '3',
    en: 'Test in Sandbox / Staging',
    th: 'ทดสอบในสภาพแวดล้อมจำลอง',
    purpose: 'ยืนยันความเข้ากันได้ การทำงาน และความปลอดภัยของแพตช์ก่อนนำเข้าสู่ระบบใช้งานจริง',
    activities: [
      'ติดตั้งแพตช์ในสภาพแวดล้อม Sandbox หรือ Staging ที่ใกล้เคียง Production',
      'ทดสอบความเข้ากันได้ (Compatibility), การทำงานของแอป (Functional Testing), การตรวจยืนยันความปลอดภัย และประเมินผลกระทบเชิงปฏิบัติการ'
    ],
    output: 'Test Results (รายงานผลการทดสอบความเข้ากันได้และการทำงานใน Staging)',
    example: 'ทดสอบติดตั้งแพตช์ v2.4.1 บน Staging App Server เพื่อตรวจว่าโมดูลการชำระเงินไม่ขัดข้องก่อนขออนุมัติลง Production',
    exam: 'คำถามว่าทำอย่างไรเพื่อลดความเสี่ยงที่แพตช์จะทำให้แอป Production หยุดทำงาน → Test in Sandbox / Staging'
  },
  {
    id: 'deploy',
    num: '4',
    en: 'Deploy & Roll Out',
    th: 'ติดตั้งและทยอยปรับใช้อย่างมีการควบคุม',
    purpose: 'นำแพตช์ขึ้น Production ตามแผนที่ได้รับอนุมัติ พร้อมแผนรองรับหากเกิดปัญหา',
    activities: [
      'ดำเนินการตามแผนที่ได้รับอนุมัติใน Maintenance Window แบบทยอยติดตั้ง (Phased Rollout)',
      'เตรียม Rollback Plan และสื่อสารกับผู้มีส่วนได้ส่วนเสียตามความเหมาะสม (กรณี Emergency Patch อาจใช้กระบวนการอนุมัติเร่งด่วนต่างจากรอบปกติ)'
    ],
    output: 'Deployment Records (บันทึกการติดตั้ง เวลา เครื่องที่อัปเดต และสถานะแต่ละรอบ)',
    example: 'ทยอยติดตั้งแพตช์ในกลุ่ม Pilot ก่อนขยายไปยังเซิร์ฟเวอร์ Production ทั้งหมดในช่วง Maintenance Window พร้อม Snapshot/Rollback Plan',
    exam: 'คำถามที่เน้น Maintenance Window, Phased Rollout และการเตรียม Rollback Plan → Deploy & Roll Out'
  },
  {
    id: 'verify',
    num: '5',
    en: 'Verify & Audit',
    th: 'ตรวจสอบยืนยันและประเมินผลหลังติดตั้ง',
    purpose: 'ยืนยันว่าการติดตั้งสำเร็จจริง ช่องโหว่เป้าหมายถูกแก้ไข และบริการยังทำงานเสถียร',
    activities: [
      'ตรวจยืนยันการติดตั้งและเลขเวอร์ชัน/สถานะแพตช์ (Installation & Version Verification)',
      'สแกนประเมินช่องโหว่ซ้ำ (Vulnerability Reassessment), ตรวจสุขภาพบริการ (Service Health) และเก็บหลักฐาน Audit'
    ],
    output: 'Verification Evidence (ผลสแกนยืนยันช่องโหว่ บันทึกเวอร์ชัน และผลตรวจสุขภาพบริการ)',
    example: 'สแกนช่องโหว่ซ้ำเพื่อยืนยันว่าแพตช์ v2.4.1 ปิดช่องโหว่เป้าหมายแล้ว พร้อมย้ำว่าการผ่าน Verify ไม่ได้แปลว่าระบบปราศจากช่องโหว่อื่นทั้งหมด',
    exam: 'การ Deploy ไม่ใช่ขั้นตอนสุดท้าย — หากโจทย์ถามการยืนยันว่าแพตช์สำเร็จและปิดช่องโหว่จริง → Verify & Audit'
  }
];

const PATCH_ASSETS = [
  {
    id: 'vpn',
    asset: 'Internet-facing VPN',
    cvss: 8.1,
    exploitation: 'Known exploitation (active in the wild)',
    exposure: 'Internet-facing',
    criticality: 'Critical',
    riskRank: 1,
    why: 'เปิดรับทราฟฟิกจากอินเทอร์เน็ตโดยตรง มีหลักฐานการถูกโจมตีจริง และเป็นโครงสร้างหลักที่สำคัญยิ่งยวด จึงได้รับลำดับความเร่งด่วนสูงสุดตามบริบทความเสี่ยง'
  },
  {
    id: 'app',
    asset: 'Internal Application',
    cvss: 7.5,
    exploitation: 'Not confirmed (still potentially exploitable)',
    exposure: 'Internal network',
    criticality: 'High',
    riskRank: 2,
    why: 'รองรับงานธุรกิจสำคัญภายใน แม้ยังไม่ยืนยันการโจมตีในวงกว้าง แต่หากผู้โจมตีเข้าสู่เครือข่ายภายในได้จะสร้างผลกระทบทางธุรกิจสูง (การยังไม่ยืนยัน Exploitation ไม่ได้แปลว่าโจมตีไม่ได้)'
  },
  {
    id: 'lab',
    asset: 'Isolated Test Server',
    cvss: 9.8,
    exploitation: 'Not confirmed',
    exposure: 'Restricted Lab (Isolated)',
    criticality: 'Low',
    riskRank: 3,
    why: 'แม้มีคะแนน CVSS Base สูงสุด (9.8) แต่แยกอยู่ในห้องทดลองจำกัดการเข้าถึง ไม่มีข้อมูลสำคัญ และผลกระทบต่อธุรกิจต่ำ จึงจัดลำดับหลังระบบวิกฤตที่เปิดรับความเสี่ยงจริง'
  }
];

const DEPLOY_SCENARIOS = {
  success: {
    title: 'Scenario 1 — Successful Deployment (ติดตั้งสำเร็จครบขั้นตอน)',
    steps: [
      { label: '1. Patch Available', staging: 'v2.4.0 (Ready)', prod: 'v2.4.0 (Live)', gate: 'Staging required before Prod', status: 'Pending Staging', note: 'ตรวจพบแพตช์ v2.4.1 สำหรับช่องโหว่เป้าหมาย ทีมจัดเตรียมการทดสอบใน Staging ก่อนนำขึ้น Production' },
      { label: '2. Staging Test', staging: 'v2.4.1 (Testing)', prod: 'v2.4.0 (Unchanged)', gate: 'Testing in progress', status: 'Staging Test Running', note: 'ติดตั้ง v2.4.1 บน Staging App Server เพื่อทดสอบความเข้ากันได้ การทำงาน และผลกระทบเชิงปฏิบัติการ' },
      { label: '3. Staging Passed', staging: 'v2.4.1 (Validated)', prod: 'v2.4.0 (Unchanged)', gate: 'Authorized for Maintenance Window', status: 'Staging Validation Passed', note: 'การทดสอบความเข้ากันได้และการทำงานผ่านเกณฑ์ พร้อม Rollback Plan และได้รับอนุมัติติดตั้งใน Production' },
      { label: '4. Authorized Prod Deploy', staging: 'v2.4.1 (Validated)', prod: 'v2.4.1 (Deployed — Unverified)', gate: 'Post-deployment verification required', status: 'Deployed — Awaiting Verification', note: 'ติดตั้ง v2.4.1 บน Production แล้ว — หมายเหตุ: เลขเวอร์ชันเปลี่ยนยังไม่ถือว่าเสร็จสมบูรณ์จนกว่าจะผ่านการ Verify & Audit' },
      { label: '5. Verify & Complete', staging: 'v2.4.1 (Validated)', prod: 'v2.4.1 (Verified Healthy)', gate: 'Completed & Documented', status: 'Verified Complete', note: 'ยืนยันเลขเวอร์ชัน สแกนประเมินช่องโหว่เป้าหมายซ้ำ และตรวจสุขภาพบริการเรียบร้อย (หมายเหตุ: ยืนยันการปิดช่องโหว่เป้าหมาย ไม่ใช่รับประกันว่าระบบไร้ช่องโหว่อื่นทั้งหมด)' }
    ]
  },
  stagingFail: {
    title: 'Scenario 2 — Staging Compatibility Failure (ทดสอบ Staging ไม่ผ่าน)',
    steps: [
      { label: '1. Patch Available', staging: 'v2.4.0 (Ready)', prod: 'v2.4.0 (Live)', gate: 'Staging required before Prod', status: 'Pending Staging', note: 'เตรียมทดสอบแพตช์ v2.4.1 ใน Staging ก่อนตัดสินใจนำขึ้น Production' },
      { label: '2. Staging Install', staging: 'v2.4.1 (Testing)', prod: 'v2.4.0 (Unchanged)', gate: 'Compatibility test running', status: 'Staging Test Running', note: 'ติดตั้งแพตช์ v2.4.1 ใน Staging เพื่อตรวจสอบการทำงานกับไลบรารีและฐานข้อมูล' },
      { label: '3. Compatibility Failure', staging: 'v2.4.1 (ERROR — Module Crash)', prod: 'v2.4.0 (Protected / Unchanged)', gate: 'BLOCKED — Prod Deploy Denied', status: 'Staging Failed — Prod Blocked', note: 'ตรวจพบปัญหาความเข้ากันได้ใน Staging ระบบบล็อกการติดตั้งขึ้น Production ทันที (ห้ามข้ามเกณฑ์นำขึ้น Production ในรอบปกติ)' },
      { label: '4. Staging Rollback & Investigate', staging: 'v2.4.0 (Restored)', prod: 'v2.4.0 (Untouched)', gate: 'Further Investigation Required', status: 'Staging Restored — Remediation Pending', note: 'กู้คืน Staging กลับสู่ v2.4.0 เพื่อสอบสวนสาเหตุกับผู้ผลิตหรือทีมพัฒนา พร้อมประเมินมาตรการชดเชยชั่วคราวเนื่องจาก Production ยังมีช่องโหว่เดิมอยู่' }
    ]
  },
  prodFail: {
    title: 'Scenario 3 — Production Deployment Failure (เกิดปัญหาหลังขึ้น Production)',
    steps: [
      { label: '1. Staging Validated', staging: 'v2.4.1 (Validated)', prod: 'v2.4.0 (Live)', gate: 'Authorized for Phased Rollout', status: 'Ready for Prod', note: 'ผ่านการทดสอบใน Staging แล้วและได้รับอนุมัติให้เริ่มทยอยติดตั้งใน Production ช่วง Maintenance Window' },
      { label: '2. Prod Issue Detected', staging: 'v2.4.1 (Validated)', prod: 'v2.4.1 (DEGRADED — Service Errors)', gate: 'HALT Further Rollout', status: 'Production Failure Detected', note: 'เกิดข้อผิดพลาดไม่คาดคิดบน Production ทีมสั่งหยุดการขยายผล (Halt Rollout) ทันทีและประเมินผลกระทบ' },
      { label: '3. Approved Rollback', staging: 'v2.4.1 (Validated)', prod: 'v2.4.0 (Rolled Back)', gate: 'Recovery Verification Required', status: 'Rollback Executed', note: 'ดำเนินการ Rollback/Recovery ตามแผนที่ได้รับอนุมัติ (หมายเหตุ: ไม่ใช่ทุกแพตช์จะถอนการติดตั้งได้อย่างปลอดภัย แผนจริงขึ้นกับระบบ ข้อมูล และ Snapshot/Backup)' },
      { label: '4. Verify Service & Reassess Risk', staging: 'v2.4.1 (Validated)', prod: 'v2.4.0 (Healthy — VULNERABLE)', gate: 'Revised Remediation Plan Required', status: 'Availability Restored — Vulnerability Remains', note: 'บริการกลับมาทำงานปกติแล้ว แต่การ Rollback ทำให้ช่องโหว่เดิมกลับมาเปิดอีกครั้ง — ห้ามบันทึกว่าระบบถูกแก้ไขช่องโหว่แล้ว ต้องประเมินความเสี่ยงและวางแผนแก้ไขใหม่' }
    ]
  }
};

export function mountAssetWidgets(content, listen) {
  if (!content) return;

  // 1. Asset Lifecycle Explorer (5.4.1 B)
  const almHost = content.querySelector('[data-re-interactive="ap-alm-explorer"]');
  if (almHost && !almHost.dataset.simMounted) {
    almHost.dataset.simMounted = 'true';
    let activeId = ALM_STAGES[0].id;
    almHost.innerHTML = `
      <div class="re-sim-header">
        <div>
          <p class="re-sim-eyebrow" lang="en">INTERACTIVE LIFECYCLE EXPLORER · 6-STAGE ALM TEACHING MODEL</p>
          <h4 class="re-sim-title">สำรวจวงจรชีวิตทรัพย์สิน 6 ขั้นตอน (Maintain &amp; Monitor ทำงานคู่ขนานต่อเนื่อง)</h4>
        </div>
        <button type="button" class="re-sim-btn re-sim-reset" data-alm-reset>Reset</button>
      </div>
      <p class="re-sim-note">เลือกแต่ละระยะเพื่อดูวัตถุประสงค์ กิจกรรม ตัวอย่างองค์กร และข้อควรระวังด้านความปลอดภัย — แผนภาพแยก <strong>Plan → Acquire → Deploy</strong> เป็นช่วงตั้งต้น, <strong>Maintain ⇄ Monitor</strong> เป็นวงจรปฏิบัติการคู่ขนานต่อเนื่อง และ <strong>Dispose</strong> เป็นการปลดระวางอย่างควบคุม</p>
      <div class="re-ap-svg-wrap" data-alm-svg tabindex="0" aria-label="Scrollable Asset Lifecycle Management diagram"></div>
      <div class="re-sim-toolbar" role="group" aria-label="Asset Lifecycle stages">
        ${ALM_STAGES.map(s => `<button type="button" class="re-sim-btn" data-alm-stage="${s.id}" aria-pressed="${s.id === activeId}">${s.num}. ${esc(s.en)}</button>`).join('')}
      </div>
      <div class="re-ap-detail" data-alm-panel aria-live="polite"></div>
    `;
    const svgWrap = almHost.querySelector('[data-alm-svg]');
    const panel = almHost.querySelector('[data-alm-panel]');
    const render = () => {
      const s = ALM_STAGES.find(x => x.id === activeId) || ALM_STAGES[0];
      svgWrap.innerHTML = renderAlmSvg(s.id);
      almHost.querySelectorAll('[data-alm-stage]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.almStage === s.id)));
      panel.innerHTML = `
        <h5 class="re-ap-detail-title">${s.num}. <span lang="en">${esc(s.en)}</span> — ${esc(s.th)}</h5>
        <p class="re-ap-detail-sub"><strong>กลุ่มกิจกรรม:</strong> ${esc(s.group)} · <strong>เป้าหมายหลัก:</strong> ${esc(s.objective)}</p>
        <div class="re-ap-cols">
          <div>
            <p class="re-ap-label">กิจกรรมสำคัญ (Key Activities)</p>
            <ul class="re-ap-list">${s.activities.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
          </div>
          <div>
            <p class="re-ap-label">ตัวอย่างปฏิบัติในองค์กร (Enterprise Example)</p>
            <p class="re-ap-text">${esc(s.example)}</p>
            <p class="re-ap-label">ข้อพิจารณาด้านความปลอดภัย (Security Consideration)</p>
            <p class="re-ap-callout">${esc(s.security)}</p>
          </div>
        </div>
      `;
    };
    listen(almHost, 'click', e => {
      const b = e.target.closest('[data-alm-stage]');
      if (b && almHost.contains(b)) { activeId = b.dataset.almStage; render(); return; }
      if (e.target.closest('[data-alm-reset]')) { activeId = ALM_STAGES[0].id; render(); }
    });
    render();
  }

  // 2. Interactive Legacy System Protection (5.4.2 B–C — all 16 combinations)
  const legHost = content.querySelector('[data-re-interactive="ap-legacy-protection"]');
  if (legHost && !legHost.dataset.simMounted) {
    legHost.dataset.simMounted = 'true';
    const state = { seg: false, vpatch: false, access: false, telemetry: false };
    legHost.innerHTML = `
      <div class="re-sim-header">
        <div>
          <p class="re-sim-eyebrow" lang="en">INTERACTIVE ARCHITECTURE · SYNTHETIC LEGACY ASSET (LEGACY-01)</p>
          <h4 class="re-sim-title">จำลองมาตรการควบคุมชดเชยสำหรับระบบที่หมดการสนับสนุน (Compensating Controls)</h4>
        </div>
        <div class="re-ap-head-actions">
          <button type="button" class="re-sim-btn" data-leg-all>Apply All</button>
          <button type="button" class="re-sim-btn re-sim-reset" data-leg-reset>Reset</button>
        </div>
      </div>
      <p class="re-sim-note">เปิด/ปิดมาตรการชดเชยทั้ง 4 ข้ออย่างอิสระ (รองรับครบทั้ง 16 รูปแบบผสม) เพื่อดูผลต่อเส้นทางเครือข่าย การกรองทราฟฟิก สิทธิ์เข้าถึง และการส่ง Telemetry — <em>สถานการณ์จำลอง (Synthetic) ไม่มีคะแนนความเสี่ยงหรือเปอร์เซ็นต์ความปลอดภัยที่แต่งขึ้น</em></p>
      <div class="re-ap-toggle-grid" role="group" aria-label="Compensating controls for LEGACY-01">
        <button type="button" class="re-sim-btn re-ap-toggle" data-leg-ctrl="seg" aria-pressed="false">1. Network Segmentation / ACL Isolation</button>
        <button type="button" class="re-sim-btn re-ap-toggle" data-leg-ctrl="vpatch" aria-pressed="false">2. Virtual Patching (Applicable IPS / WAF)</button>
        <button type="button" class="re-sim-btn re-ap-toggle" data-leg-ctrl="access" aria-pressed="false">3. Access Restriction &amp; Least Privilege</button>
        <button type="button" class="re-sim-btn re-ap-toggle" data-leg-ctrl="telemetry" aria-pressed="false">4. Enhanced Telemetry (SIEM Zone)</button>
      </div>
      <div class="re-ap-svg-wrap" data-leg-svg tabindex="0" aria-label="Scrollable legacy system protection architecture diagram"></div>
      <div class="re-ap-detail" data-leg-panel aria-live="polite"></div>
    `;
    const svgWrap = legHost.querySelector('[data-leg-svg]');
    const panel = legHost.querySelector('[data-leg-panel]');
    const render = () => {
      svgWrap.innerHTML = renderLegacySvg(state);
      legHost.querySelectorAll('[data-leg-ctrl]').forEach(b => {
        b.setAttribute('aria-pressed', String(Boolean(state[b.dataset.legCtrl])));
      });
      const activeNames = [];
      if (state.seg) activeNames.push('Network Segmentation / Firewall ACL');
      if (state.vpatch) activeNames.push('Virtual Patching (Applicable IPS/WAF)');
      if (state.access) activeNames.push('Access Restriction & Least Privilege');
      if (state.telemetry) activeNames.push('Enhanced Telemetry (SIEM)');

      const notes = [];
      if (!activeNames.length) {
        notes.push('สถานะตั้งต้น (Insufficiently Protected): <code>LEGACY-01</code> เปิดรับการเชื่อมต่อกว้างจากทั้งเครือข่ายภายนอกและ Corporate LAN โดยไม่มีการกรองทราฟฟิกเฉพาะทาง ไม่จำกัดพอร์ต และขาดการส่ง Log ไปยัง SIEM');
      } else {
        if (state.seg) notes.push('<strong>Network Segmentation:</strong> ไฟร์วอลล์/ACL ปิดกั้นเส้นทางที่ไม่ได้รับอนุญาตจาก External และ Corporate LAN พร้อมคงเฉพาะเส้นทางจำเป็นผ่าน Authorized Jump Host (การแยก VLAN เพียงอย่างเดียวไม่ได้รับประกันการแยกขาดหากไม่มี ACL/Firewall ควบคุม)');
        if (state.vpatch) notes.push('<strong>Virtual Patching:</strong> ตรวจกรองรูปแบบการโจมตีที่รองรับก่อนถึงบริการบน <code>LEGACY-01</code> (WAF เหมาะกับทราฟฟิกเว็บ/HTTP ที่รองรับ ส่วน IPS ขึ้นกับการมองเห็น โปรโตคอล และลายเซ็น/ความสามารถตรวจจับ — ไม่ได้เปิดเส้นทางที่ Segmentation บล็อกไว้)');
        if (state.access) notes.push('<strong>Access Restriction:</strong> ปิดพอร์ต/เซอร์วิสที่ไม่จำเป็น คงไว้เฉพาะบริการหลักที่ธุรกิจต้องใช้ ร่วมกับสิทธิ์ผู้ดูแลแบบ Least Privilege ผ่าน Jump Host (การจำกัดเซอร์วิสและสิทธิ์ตัวตนทำงานเสริมกัน)');
        if (state.telemetry) notes.push('<strong>Enhanced Telemetry:</strong> ส่งบันทึกเหตุการณ์ผ่านเส้นทางเฉพาะไปยัง SIEM ใน Monitoring Zone แยกต่างหากเพื่อช่วยตรวจจับและสืบสวน (SIEM ไม่ได้ป้องกันการโจมตีโดยตรง แต่ลดเวลาตรวจจับและรองรับการตอบสนอง)');
      }

      panel.innerHTML = `
        <div class="re-ap-residual-banner" data-leg-residual>
          <strong>⚠ The underlying vulnerability remains. (ช่องโหว่เดิมในซอฟต์แวร์ยังคงอยู่)</strong>
          <span>มาตรการชดเชยช่วยลดโอกาสเข้าถึงหรือผลกระทบ (Exposure Reduction) แต่ไม่ได้แก้ไขโค้ดที่มีช่องโหว่ — ต้องมี <strong>Risk Ownership</strong>, การทบทวนความเสี่ยงเป็นระยะ และแผนย้ายระบบหรือปลดระวาง</span>
        </div>
        <p class="re-ap-label">มาตรการที่เปิดใช้งานขณะนี้ (${activeNames.length} / 4 ตัวเลือก — ไม่ใช่เปอร์เซ็นต์ความปลอดภัย):</p>
        <ul class="re-ap-list">${notes.map(n => `<li>${n}</li>`).join('')}</ul>
      `;
    };
    listen(legHost, 'click', e => {
      const btn = e.target.closest('[data-leg-ctrl]');
      if (btn && legHost.contains(btn)) {
        const k = btn.dataset.legCtrl;
        state[k] = !state[k];
        render();
        return;
      }
      if (e.target.closest('[data-leg-all]')) {
        state.seg = state.vpatch = state.access = state.telemetry = true;
        render();
        return;
      }
      if (e.target.closest('[data-leg-reset]')) {
        state.seg = state.vpatch = state.access = state.telemetry = false;
        render();
      }
    });
    render();
  }

  // 3. Interactive Configuration Drift Simulator (5.4.3 C–D — coherent Ubuntu Linux server SRV-APP-01)
  const driftHost = content.querySelector('[data-re-interactive="ap-config-drift"]');
  if (driftHost && !driftHost.dataset.simMounted) {
    driftHost.dataset.simMounted = 'true';
    // phase: aligned | changed_unscanned | drift_detected | reviewed | verified
    let phase = 'aligned';
    driftHost.innerHTML = `
      <div class="re-sim-header">
        <div>
          <p class="re-sim-eyebrow" lang="en">INTERACTIVE DRIFT LAB · SRV-APP-01 (UBUNTU LINUX APP SERVER · SYNTHETIC)</p>
          <h4 class="re-sim-title">จำลองการเบี่ยงเบนของการตั้งค่า: สถานะจริง (Actual) vs. ผลสแกนล่าสุด (Detected)</h4>
        </div>
        <button type="button" class="re-sim-btn re-sim-reset" data-drift-reset>Reset</button>
      </div>
      <p class="re-sim-note">แยกแยะ <strong>Actual State</strong> ออกจาก <strong>Detected / Last-Verified State</strong> อย่างชัดเจน — เมื่อมีการแก้ไขค่าบนเครื่อง ผลสแกนเดิมจะกลายเป็น <em>Stale</em> จนกว่าจะสั่งสแกนใหม่ และก่อน Remediate ต้องตรวจสอบว่าเป็นการแก้โดยพลการหรือเป็น Approved Change</p>
      <div class="re-sim-toolbar" role="group" aria-label="Configuration drift workflow controls">
        <button type="button" class="re-sim-btn" data-drift-act="change">1. Simulate Change</button>
        <button type="button" class="re-sim-btn" data-drift-act="scan">2. Scan</button>
        <button type="button" class="re-sim-btn" data-drift-act="review">3. Review Drift</button>
        <button type="button" class="re-sim-btn" data-drift-act="remediate">4. Authorized Remediate &amp; Verify</button>
      </div>
      <div class="re-ap-detail" data-drift-panel aria-live="polite"></div>
    `;
    const panel = driftHost.querySelector('[data-drift-panel]');
    const render = () => {
      const btnChange = driftHost.querySelector('[data-drift-act="change"]');
      const btnScan = driftHost.querySelector('[data-drift-act="scan"]');
      const btnReview = driftHost.querySelector('[data-drift-act="review"]');
      const btnRem = driftHost.querySelector('[data-drift-act="remediate"]');
      btnChange.disabled = phase !== 'aligned' && phase !== 'verified';
      btnScan.disabled = phase !== 'changed_unscanned';
      btnReview.disabled = phase !== 'drift_detected';
      btnRem.disabled = phase !== 'reviewed';

      const actualDrifted = phase === 'changed_unscanned' || phase === 'drift_detected' || phase === 'reviewed';
      const scanCurrent = phase !== 'changed_unscanned';
      const detectedDrifted = phase === 'drift_detected' || phase === 'reviewed';

      const rows = DRIFT_SETTINGS.map(item => {
        const actualVal = actualDrifted ? item.drifted : item.baseline;
        const isActuallyChanged = actualVal !== item.baseline;
        let lastVerified = item.baseline;
        let statusText = 'Aligned';
        let statusClass = 'is-ok';
        if (phase === 'changed_unscanned') {
          lastVerified = item.baseline + ' (Stale)';
          statusText = 'Scan Stale';
          statusClass = 'is-warn';
        } else if (detectedDrifted && isActuallyChanged) {
          lastVerified = item.drifted;
          statusText = phase === 'reviewed' ? 'Unauthorized' : 'Drift';
          statusClass = 'is-bad';
        }
        return `
          <tr>
            <td><strong>${esc(item.name)}</strong></td>
            <td><code>${esc(item.baseline)}</code></td>
            <td><code>${esc(actualVal)}</code></td>
            <td><code>${esc(lastVerified)}</code></td>
            <td><span class="re-ap-pill ${statusClass}">${esc(statusText)}</span></td>
          </tr>
        `;
      }).join('');

      let bannerTitle = '';
      let bannerDesc = '';
      let bannerClass = 'is-ok';
      let summaryMetric = '';
      if (phase === 'aligned') {
        bannerTitle = 'Approved Baseline Verified (สถานะเริ่มต้นตรงตามฐานมาตรฐาน)';
        summaryMetric = 'Last Verified Scan: 6 / 6 illustrative checks matching (100% of these 6 illustrative checks — ไม่ใช่การรับรองความปลอดภัยทั้งระบบ)';
        bannerDesc = 'ค่าตั้งต้นทั้ง 6 รายการบน SRV-APP-01 สอดคล้องกับ Ubuntu Application Server Baseline ที่ได้รับอนุมัติ กด "1. Simulate Change" เพื่อจำลองการแก้ไขเฉพาะหน้า';
      } else if (phase === 'changed_unscanned') {
        bannerClass = 'is-warn';
        bannerTitle = 'Configuration Changed — Previous Scan is STALE (รอสแกนใหม่)';
        summaryMetric = 'Scan Status: STALE / Pending New Scan — ยังไม่รายงานสัดส่วนความสอดคล้องใหม่จนกว่าจะสแกน';
        bannerDesc = 'ผู้ดูแลระบบแก้ไขค่า Host Firewall และ SSH Root Login ทันทีระหว่างแก้ปัญหาเฉพาะหน้า (Configuration Drift เกิดขึ้นได้ทันที ไม่จำเป็นต้องค่อยๆ เกิด) ระบบตรวจสอบยังไม่ทราบจนกว่าจะกด "2. Scan"';
      } else if (phase === 'drift_detected') {
        bannerClass = 'is-bad';
        bannerTitle = 'Drift Detected — พบการเบี่ยงเบน 2 รายการ';
        summaryMetric = 'Current Scan Result: 4 / 6 illustrative baseline checks aligned (66.7% of these 6 checks)';
        bannerDesc = 'การสแกนพบว่า Host Firewall ถูกปิดและ SSH Root Login ถูกเปิดใช้งาน — ห้ามรีบสั่ง Revert โดยอัตโนมัติทุกกรณี กด "3. Review Drift" เพื่อตรวจเทียบกับ Change Records และข้อยกเว้นก่อน';
      } else if (phase === 'reviewed') {
        bannerClass = 'is-warn';
        bannerTitle = 'Drift Reviewed — ยืนยันว่าไม่มี Change Request / Exception ที่อนุมัติ';
        summaryMetric = 'Review Decision: Authorized Remediation Approved (2 unauthorized deviations)';
        bannerDesc = 'ตรวจ Change Log แล้วไม่พบ RFC หรือข้อยกเว้นที่อนุมัติ (ต่างจากกรณีการเปลี่ยนแปลงที่ได้รับอนุมัติ ซึ่งอาจต้องอัปเดต Desired Baseline หรือบันทึก Temporary Exception แทนการย้อนกลับ) พร้อมกด "4. Authorized Remediate & Verify"';
      } else {
        bannerTitle = 'Authorized Remediation & Re-Scan Verified (แก้ไขและตรวจยืนยันซ้ำเรียบร้อย)';
        summaryMetric = 'Post-Remediation Scan: 6 / 6 illustrative baseline checks aligned (100% of these 6 illustrative checks)';
        bannerDesc = 'กู้คืนค่า Host Firewall และ SSH Root Login กลับสู่ Baseline ที่ได้รับอนุมัติและสแกนยืนยันซ้ำสำเร็จ ทั้งนี้ความตรงกันของ 6 ตัวอย่างนี้เป็นเพียงส่วนหนึ่งของการควบคุม ไม่ใช่หลักประกันความปลอดภัยสมบูรณ์ทั้งระบบ';
      }

      panel.innerHTML = `
        <div class="re-ap-status-box ${bannerClass}" data-drift-status="${phase}">
          <strong>${esc(bannerTitle)}</strong>
          <p class="re-ap-metric">${esc(summaryMetric)}</p>
          <p>${esc(bannerDesc)}</p>
        </div>
        <div class="re-ap-table-wrap" tabindex="0" role="region" aria-label="Configuration drift comparison table">
          <table class="re-ap-table">
            <thead>
              <tr><th>Setting (Ubuntu Linux)</th><th>Desired Baseline</th><th>Actual State</th><th>Last Verified Scan</th><th>Status</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    };
    listen(driftHost, 'click', e => {
      const btn = e.target.closest('[data-drift-act]');
      if (btn && driftHost.contains(btn) && !btn.disabled) {
        const a = btn.dataset.driftAct;
        if (a === 'change') phase = 'changed_unscanned';
        else if (a === 'scan') phase = 'drift_detected';
        else if (a === 'review') phase = 'reviewed';
        else if (a === 'remediate') phase = 'verified';
        render();
        return;
      }
      if (e.target.closest('[data-drift-reset]')) {
        phase = 'aligned';
        render();
      }
    });
    render();
  }

  // 4. Interactive 5-Stage Patch Management Lifecycle (5.4.4 B)
  const pLifeHost = content.querySelector('[data-re-interactive="ap-patch-lifecycle"]');
  if (pLifeHost && !pLifeHost.dataset.simMounted) {
    pLifeHost.dataset.simMounted = 'true';
    let activeStage = PATCH_STAGES[0].id;
    pLifeHost.innerHTML = `
      <div class="re-sim-header">
        <div>
          <p class="re-sim-eyebrow" lang="en">INTERACTIVE LIFECYCLE · 5-STAGE PATCH MANAGEMENT TEACHING MODEL</p>
          <h4 class="re-sim-title">สำรวจกระบวนการจัดการแพตช์ 5 ขั้นตอนและหลักฐานผลลัพธ์แต่ละระยะ</h4>
        </div>
        <button type="button" class="re-sim-btn re-sim-reset" data-plife-reset>Reset</button>
      </div>
      <p class="re-sim-note">เลือกแต่ละขั้นตอนเพื่อดูเป้าหมาย กิจกรรม <strong>Expected Output</strong> ตัวอย่าง และแนวข้อสอบ — แบบจำลอง 5 ขั้นตอนนี้เป็นแนวทางการเรียน (มีวงจรประเมินซ้ำหากทดสอบไม่ผ่านหรือหลัง Verify และ Emergency Patch อาจปรับจังหวะอนุมัติให้เร่งด่วนกว่าแพตช์ปกติ)</p>
      <div class="re-sim-toolbar" role="group" aria-label="Patch Management Lifecycle stages">
        ${PATCH_STAGES.map(s => `<button type="button" class="re-sim-btn" data-plife-stage="${s.id}" aria-pressed="${s.id === activeStage}">${s.num}. ${esc(s.en)}</button>`).join('')}
      </div>
      <div class="re-ap-detail" data-plife-panel aria-live="polite"></div>
    `;
    const panel = pLifeHost.querySelector('[data-plife-panel]');
    const render = () => {
      const s = PATCH_STAGES.find(x => x.id === activeStage) || PATCH_STAGES[0];
      pLifeHost.querySelectorAll('[data-plife-stage]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.plifeStage === s.id)));
      panel.innerHTML = `
        <h5 class="re-ap-detail-title">${s.num}. <span lang="en">${esc(s.en)}</span> — ${esc(s.th)}</h5>
        <p class="re-ap-detail-sub"><strong>วัตถุประสงค์หลัก:</strong> ${esc(s.purpose)}</p>
        <div class="re-ap-cols">
          <div>
            <p class="re-ap-label">กิจกรรมสำคัญ (Representative Activities)</p>
            <ul class="re-ap-list">${s.activities.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
            <p class="re-ap-label">ผลลัพธ์/หลักฐานที่คาดหวัง (Expected Output)</p>
            <p class="re-ap-callout">${esc(s.output)}</p>
          </div>
          <div>
            <p class="re-ap-label">ตัวอย่างปฏิบัติ (Practical Example)</p>
            <p class="re-ap-text">${esc(s.example)}</p>
            <p class="re-ap-label">แนวทางการคิดสำหรับข้อสอบ (Exam Guidance)</p>
            <p class="re-ap-text">${esc(s.exam)}</p>
          </div>
        </div>
      `;
    };
    listen(pLifeHost, 'click', e => {
      const b = e.target.closest('[data-plife-stage]');
      if (b && pLifeHost.contains(b)) { activeStage = b.dataset.plifeStage; render(); return; }
      if (e.target.closest('[data-plife-reset]')) { activeStage = PATCH_STAGES[0].id; render(); }
    });
    render();
  }

  // 5. Interactive Patch Risk Prioritization (5.4.4 C — CVSS-only vs Contextual Risk-Based)
  const prioHost = content.querySelector('[data-re-interactive="ap-patch-priority"]');
  if (prioHost && !prioHost.dataset.simMounted) {
    prioHost.dataset.simMounted = 'true';
    let mode = 'cvss';
    prioHost.innerHTML = `
      <div class="re-sim-header">
        <div>
          <p class="re-sim-eyebrow" lang="en">INTERACTIVE COMPARISON · SYNTHETIC VULNERABILITY SCENARIOS (NOT REAL CVEs)</p>
          <h4 class="re-sim-title">เปรียบเทียบการจัดลำดับแพตช์: CVSS Base Score อย่างเดียว vs. Contextual Risk-Based</h4>
        </div>
        <button type="button" class="re-sim-btn re-sim-reset" data-prio-reset>Reset</button>
      </div>
      <p class="re-sim-note">สลับมุมมองเพื่อดูว่าเหตุใดช่องโหว่ที่มีคะแนน <strong>CVSS Base</strong> ต่ำกว่าจึงอาจได้รับลำดับแก้ไขสูงกว่าในเชิงปฏิบัติ — <em>ไม่มีสูตรคำนวณความเสี่ยงที่แต่งขึ้น การจัดลำดับอธิบายจากบริบทจริงของสถานการณ์</em></p>
      <div class="re-sim-toolbar" role="group" aria-label="Patch prioritization view">
        <button type="button" class="re-sim-btn" data-prio-mode="cvss" aria-pressed="true">CVSS-Only Ordering (เรียงตามคะแนน Base อย่างเดียว)</button>
        <button type="button" class="re-sim-btn" data-prio-mode="risk" aria-pressed="false">Contextual Risk-Based Priority (เรียงตามบริบทความเสี่ยง)</button>
      </div>
      <div class="re-ap-detail" data-prio-panel aria-live="polite"></div>
    `;
    const panel = prioHost.querySelector('[data-prio-panel]');
    const render = () => {
      prioHost.querySelectorAll('[data-prio-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.prioMode === mode)));
      const ordered = [...PATCH_ASSETS].sort((a, b) => mode === 'cvss' ? b.cvss - a.cvss : a.riskRank - b.riskRank);
      panel.innerHTML = `
        <div class="re-ap-status-box ${mode === 'risk' ? 'is-ok' : 'is-warn'}" data-prio-active="${mode}">
          <strong>${mode === 'cvss'
            ? 'CVSS Base Score Only — เรียงตามความรุนแรงเชิงเทคนิคเพียงมิติเดียว (9.8 → 8.1 → 7.5)'
            : 'Contextual Risk-Based Priority — ผสาน Known Exploitation + Exposure + Business Criticality (VPN 8.1 → App 7.5 → Lab 9.8)'}</strong>
          <p>${mode === 'cvss'
            ? 'ข้อจำกัด: คะแนน CVSS Base วัดเพียงความรุนแรงเชิงเทคนิคพื้นฐาน (Intrinsic Technical Severity) ไม่ใช่ความเสี่ยงทางธุรกิจทั้งหมดขององค์กร หากยึดตามคะแนนนี้เพียงอย่างเดียว ทีมอาจเสียเวลาแพตช์เครื่อง Lab แยกเดี่ยวก่อน VPN ที่กำลังถูกโจมตีจริง'
            : 'หลักการตาม FIRST CVSS และแนวทาง CISA KEV: พิจารณาความรุนแรงเชิงเทคนิคควบคู่หลักฐานการโจมตีจริง (Known Exploitation), การเปิดรับทราฟฟิก (Exposure), ความสำคัญทางธุรกิจ (Criticality), มาตรการควบคุมเดิม และความพร้อมของแพตช์ (การยังไม่ยืนยัน Exploitation ไม่ใช่หลักฐานว่าโจมตีไม่ได้)'}</p>
        </div>
        <div class="re-ap-table-wrap" tabindex="0" role="region" aria-label="Patch risk prioritization comparison table">
          <table class="re-ap-table">
            <thead>
              <tr><th>Priority</th><th>Synthetic Asset</th><th>CVSS Base</th><th>Exploitation Evidence</th><th>Exposure</th><th>Criticality</th></tr>
            </thead>
            <tbody>
              ${ordered.map((r, idx) => `
                <tr>
                  <td><strong>#${idx + 1}</strong></td>
                  <td><strong>${esc(r.asset)}</strong><div class="re-ap-sub-note">${esc(r.why)}</div></td>
                  <td><code>${r.cvss.toFixed(1)}</code></td>
                  <td>${esc(r.exploitation)}</td>
                  <td>${esc(r.exposure)}</td>
                  <td>${esc(r.criticality)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    };
    listen(prioHost, 'click', e => {
      const b = e.target.closest('[data-prio-mode]');
      if (b && prioHost.contains(b)) { mode = b.dataset.prioMode; render(); return; }
      if (e.target.closest('[data-prio-reset]')) { mode = 'cvss'; render(); }
    });
    render();
  }

  // 6. Interactive Patch Deployment & Rollback Lab (5.4.4 D–E — 3 scenarios)
  const depHost = content.querySelector('[data-re-interactive="ap-patch-deploy"]');
  if (depHost && !depHost.dataset.simMounted) {
    depHost.dataset.simMounted = 'true';
    let scenKey = 'success';
    let idx = 0;
    depHost.innerHTML = `
      <div class="re-sim-header">
        <div>
          <p class="re-sim-eyebrow" lang="en">INTERACTIVE DEPLOYMENT LAB · STAGING &amp; PRODUCTION (v2.4.0 → v2.4.1 · SYNTHETIC)</p>
          <h4 class="re-sim-title">จำลองการติดตั้งแพตช์ การกั้นก่อนขึ้น Production และการทำ Rollback (3 สถานการณ์)</h4>
        </div>
        <button type="button" class="re-sim-btn re-sim-reset" data-dep-reset>Reset</button>
      </div>
      <div class="re-sim-toolbar" role="group" aria-label="Patch deployment scenarios">
        <button type="button" class="re-sim-btn" data-dep-scen="success" aria-pressed="true">1. Successful Deployment</button>
        <button type="button" class="re-sim-btn" data-dep-scen="stagingFail" aria-pressed="false">2. Staging Compatibility Failure</button>
        <button type="button" class="re-sim-btn" data-dep-scen="prodFail" aria-pressed="false">3. Production Deployment Failure</button>
      </div>
      <div class="re-ap-step-bar" role="group" aria-label="Deployment steps" data-dep-steps></div>
      <div class="re-ap-detail" data-dep-panel aria-live="polite"></div>
      <div class="re-ap-pager">
        <button type="button" class="re-sim-btn" data-dep-prev>← Previous Step</button>
        <span class="re-ap-step-count" data-dep-count></span>
        <button type="button" class="re-sim-btn" data-dep-next>Next Step →</button>
      </div>
    `;
    const stepsEl = depHost.querySelector('[data-dep-steps]');
    const panel = depHost.querySelector('[data-dep-panel]');
    const countEl = depHost.querySelector('[data-dep-count]');
    const prevBtn = depHost.querySelector('[data-dep-prev]');
    const nextBtn = depHost.querySelector('[data-dep-next]');
    const render = () => {
      const scen = DEPLOY_SCENARIOS[scenKey];
      const st = scen.steps[idx];
      depHost.querySelectorAll('[data-dep-scen]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.depScen === scenKey)));
      stepsEl.innerHTML = scen.steps.map((s, i) => `
        <button type="button" class="re-sim-btn re-ap-step-pill" data-dep-step="${i}" aria-pressed="${i === idx}">${esc(s.label)}</button>
      `).join('');
      const isBad = st.status.includes('Failed') || st.status.includes('Failure') || st.status.includes('Vulnerability Remains');
      const isOk = st.status.includes('Verified Complete');
      panel.innerHTML = `
        <h5 class="re-ap-detail-title">${esc(scen.title)} — ${esc(st.label)}</h5>
        <div class="re-ap-env-grid">
          <div class="re-ap-env-box">
            <span class="re-ap-label">Staging App Server</span>
            <strong lang="en" data-dep-staging>${esc(st.staging)}</strong>
          </div>
          <div class="re-ap-env-box">
            <span class="re-ap-label">Production App Server</span>
            <strong lang="en" data-dep-prod>${esc(st.prod)}</strong>
          </div>
          <div class="re-ap-env-box">
            <span class="re-ap-label">Gate / Outcome</span>
            <strong data-dep-status>${esc(st.status)}</strong>
            <span class="re-ap-sub-note">${esc(st.gate)}</span>
          </div>
        </div>
        <div class="re-ap-status-box ${isOk ? 'is-ok' : isBad ? 'is-bad' : 'is-warn'}">
          <p>${esc(st.note)}</p>
        </div>
      `;
      countEl.textContent = `Step ${idx + 1} / ${scen.steps.length}`;
      prevBtn.disabled = idx === 0;
      nextBtn.disabled = idx === scen.steps.length - 1;
    };
    listen(depHost, 'click', e => {
      const sc = e.target.closest('[data-dep-scen]');
      if (sc && depHost.contains(sc)) { scenKey = sc.dataset.depScen; idx = 0; render(); return; }
      const sp = e.target.closest('[data-dep-step]');
      if (sp && depHost.contains(sp)) { idx = Number(sp.dataset.depStep); render(); return; }
      if (e.target.closest('[data-dep-prev]') && idx > 0) { idx -= 1; render(); return; }
      if (e.target.closest('[data-dep-next]') && idx < DEPLOY_SCENARIOS[scenKey].steps.length - 1) { idx += 1; render(); return; }
      if (e.target.closest('[data-dep-reset]')) { scenKey = 'success'; idx = 0; render(); }
    });
    render();
  }

  // 7. Interactive RFC & CAB Review Simulator (5.4.5 D–E — RFC-2026-0042)
  const rfcHost = content.querySelector('[data-re-interactive="ap-rfc-cab"]');
  if (rfcHost && !rfcHost.dataset.simMounted) {
    rfcHost.dataset.simMounted = 'true';
    const reqs = { scope: false, rollback: false, test: false };
    // reviewState: pending | modified | revision | passed
    let reviewState = 'pending';
    rfcHost.innerHTML = `
      <div class="re-sim-header">
        <div>
          <p class="re-sim-eyebrow" lang="en">INTERACTIVE CHANGE REVIEW · RFC-2026-0042 (SYNTHETIC NORMAL CHANGE)</p>
          <h4 class="re-sim-title">จำลองการตรวจคำขอเปลี่ยนแปลงไฟร์วอลล์ (RFC &amp; CAB Review)</h4>
        </div>
        <button type="button" class="re-sim-btn re-sim-reset" data-rfc-reset>Reset</button>
      </div>
      <div class="re-ap-meta-strip">
        <span><strong>RFC ID:</strong> <code>RFC-2026-0042</code></span>
        <span><strong>Requester:</strong> Network Engineer</span>
        <span><strong>Type:</strong> Normal Change</span>
        <span><strong>Destination:</strong> <code>10.20.30.10</code></span>
        <span><strong>Service:</strong> <code>TCP/443 (HTTPS)</code></span>
        <span><strong>Window:</strong> Sat 02:00–03:00 UTC</span>
      </div>
      <p class="re-sim-note"><strong>ข้อกำหนดทางธุรกิจของสถานการณ์นี้:</strong> อนุญาต HTTPS เฉพาะจากซับเน็ตภายในที่ได้รับอนุญาต <code>10.10.20.0/24</code> เท่านั้น (ไม่รวมบริการสาธารณะที่อาจจำเป็นต้องรับ <code>Any</code>) — <em>สถานการณ์นี้ใช้เวิร์กโฟลว์ที่ตรวจหลักฐานการทดสอบ Staging เบื้องต้นก่อนการอนุมัติขั้นสุดท้าย และหากมีการแก้รายละเอียดหลังตรวจ ผลตรวจเดิมจะถูกยกเลิกทันที</em></p>
      <div class="re-ap-check-list" role="group" aria-label="RFC review requirements">
        <label class="re-ap-check-row">
          <input type="checkbox" data-rfc-req="scope">
          <span><strong>1. Restrict Source Scope:</strong> เปลี่ยนต้นทางจาก <code>Any (0.0.0.0/0)</code> เป็นซับเน็ตที่ได้รับอนุญาต <code>10.10.20.0/24</code></span>
        </label>
        <label class="re-ap-check-row">
          <input type="checkbox" data-rfc-req="rollback">
          <span><strong>2. Documented Rollback Plan:</strong> แนบขั้นตอนลบ/ย้อนกลับกฎไฟร์วอลล์และยืนยันการตัดการเชื่อมต่อหากเกิดผลกระทบ</span>
        </label>
        <label class="re-ap-check-row">
          <input type="checkbox" data-rfc-req="test">
          <span><strong>3. Staging Test Evidence:</strong> แนบหลักฐานการทดสอบการเข้าถึง <code>TCP/443</code> และการบล็อกซับเน็ตอื่นในสภาพแวดล้อมจำลอง</span>
        </label>
      </div>
      <div class="re-sim-toolbar">
        <button type="button" class="re-sim-btn" data-rfc-submit>Submit for Illustrative CAB Review</button>
      </div>
      <div class="re-ap-detail" data-rfc-panel aria-live="polite"></div>
    `;
    const panel = rfcHost.querySelector('[data-rfc-panel]');
    const render = () => {
      rfcHost.querySelectorAll('[data-rfc-req]').forEach(cb => { cb.checked = Boolean(reqs[cb.dataset.rfcReq]); });
      const proposedSource = reqs.scope ? '10.10.20.0/24 (Authorized Internal Subnet)' : 'Any (0.0.0.0/0) — Exceeds Stated Business Requirement';
      const missing = [];
      if (!reqs.scope) missing.push('ต้นทางยังเป็น <code>Any (0.0.0.0/0)</code> ซึ่งกว้างเกินข้อกำหนดธุรกิจที่อนุญาตเฉพาะ <code>10.10.20.0/24</code> ทำให้เพิ่มพื้นผิวการโจมตีโดยไม่จำเป็น');
      if (!reqs.rollback) missing.push('ขาดเอกสาร Rollback Plan สำหรับย้อนกลับกฎไฟร์วอลล์อย่างปลอดภัยหากการเปลี่ยนแปลงกระทบระบบงาน');
      if (!reqs.test) missing.push('ขาดหลักฐานการทดสอบใน Staging (Staging Test Evidence) เพื่อยืนยันผลของกฎก่อนการอนุมัติขั้นสุดท้ายในเวิร์กโฟลว์นี้');

      let statusHtml = '';
      if (reviewState === 'pending' || reviewState === 'modified') {
        statusHtml = `
          <div class="re-ap-status-box is-warn" data-rfc-outcome="${reviewState}">
            <strong>${reviewState === 'modified' ? 'Pending Review (Modified — Previous Review Outcome Invalidated)' : 'Pending Review (รอการตรวจสอบจาก CAB / Change Authority)'}</strong>
            <p>${reviewState === 'modified'
              ? 'รายละเอียดคำขอถูกแก้ไขหลังการตรวจครั้งก่อน ระบบจึงล้างผลตรวจเดิมอัตโนมัติ — กด "Submit for Illustrative CAB Review" เพื่อประเมินใหม่อีกครั้ง'
              : 'ตรวจสอบความครบถ้วนของข้อกำหนดทั้ง 3 ข้อด้านบน แล้วกด "Submit for Illustrative CAB Review" เพื่อดูผลการประเมิน'}</p>
          </div>`;
      } else if (reviewState === 'revision') {
        statusHtml = `
          <div class="re-ap-status-box is-bad" data-rfc-outcome="revision">
            <strong>✕ Revision Required (ต้องแก้ไขคำขอก่อนพิจารณาอนุมัติ)</strong>
            <ul class="re-ap-list">${missing.map(m => `<li>${m}</li>`).join('')}</ul>
          </div>`;
      } else {
        statusHtml = `
          <div class="re-ap-status-box is-ok" data-rfc-outcome="passed">
            <strong>✓ Illustrative Review Passed (ผ่านเกณฑ์การตรวจสอบตัวอย่างครบทั้ง 3 ข้อ)</strong>
            <p>คำขอจำกัดต้นทางตามข้อกำหนดธุรกิจ มี Rollback Plan และมีหลักฐานทดสอบ Staging ครบถ้วน พร้อมส่งต่อให้ผู้มีอำนาจอนุมัติการเปลี่ยนแปลง (Change Authority) พิจารณา</p>
            <p class="re-ap-caveat"><strong>ข้อควรระวัง:</strong> การติ๊กครบ 3 ข้อในแบบจำลองนี้ <strong>ไม่ได้อนุมัติการแก้ไขไฟร์วอลล์ Production จริงโดยอัตโนมัติ</strong> — การอนุมัติจริงต้องดำเนินการโดยผู้มีอำนาจตามโครงสร้างการกำกับดูแลขององค์กร และ CAB อาจมีบทบาทให้คำปรึกษา/แนะนำหรือร่วมอนุมัติตามนโยบาย</p>
          </div>`;
      }

      panel.innerHTML = `
        <p class="re-ap-label">Proposed Firewall Rule Summary:</p>
        <p class="re-ap-mono-note" lang="en">ALLOW  SRC=${esc(proposedSource)}  →  DST=10.20.30.10  PROTO=TCP/443  (RFC-2026-0042)</p>
        ${statusHtml}
      `;
    };
    listen(rfcHost, 'change', e => {
      const cb = e.target.closest('[data-rfc-req]');
      if (cb && rfcHost.contains(cb)) {
        reqs[cb.dataset.rfcReq] = cb.checked;
        if (reviewState === 'passed' || reviewState === 'revision') reviewState = 'modified';
        render();
      }
    });
    listen(rfcHost, 'click', e => {
      if (e.target.closest('[data-rfc-submit]')) {
        reviewState = (reqs.scope && reqs.rollback && reqs.test) ? 'passed' : 'revision';
        render();
        return;
      }
      if (e.target.closest('[data-rfc-reset]')) {
        reqs.scope = reqs.rollback = reqs.test = false;
        reviewState = 'pending';
        render();
      }
    });
    render();
  }
}
