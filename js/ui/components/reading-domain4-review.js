/**
 * ISC2 CC 2026 — Domain 4 Summary & Review Interactive Lab Module
 * "Network & Cloud Security — Exam Review Lab"
 *
 * Mounts six Domain 4 Review interactive components strictly inside #domain-4-review:
 *   1. d4r-distinctions-explorer — 12 Concept Distinctions across 3 categories (tailored tables & SVGs)
 *   2. d4r-cloud-responsibility  — Interactive Cloud Shared Responsibility Matrix (IaaS, PaaS, SaaS, FaaS)
 *   3. d4r-aws-traffic-lab       — Interactive AWS Security Group (Stateful) vs. Network ACL (Stateless) Lab
 *   4. d4r-traps-explorer        — Searchable 16 Exam Traps Explorer (EN/TH + category filter)
 *   5. d4r-keyword-matrix        — Searchable 12 Keyword-to-Concept Matrix (Quick Reference & Recall Practice)
 *   6. d4r-case-arch             — Integrated Case A: Enterprise Network Security Architecture Lab (8 states)
 *   7. d4r-case-cloud            — Integrated Case B: Cloud Responsibility Investigation (5 guided scenarios)
 *
 * Strictly synthetic educational simulations; zero external APIs, zero persistent storage mutations.
 */

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function captureFocusSelector(host) {
  const active = document.activeElement;
  if (!active || !host.contains(active)) return null;
  const attrs = [
    'data-d4r-cat', 'data-d4r-item', 'data-d4r-view',
    'data-d4r-cloud-mode', 'data-d4r-cloud-model',
    'data-d4r-aws-ctrl', 'data-d4r-aws-in', 'data-d4r-aws-out', 'data-d4r-aws-run', 'data-d4r-aws-reset',
    'data-d4r-trap-cat', 'data-d4r-trap-clear',
    'data-d4r-kw-mode', 'data-d4r-kw-reveal', 'data-d4r-kw-all', 'data-d4r-kw-clear',
    'data-d4r-arch-toggle', 'data-d4r-arch-reset',
    'data-d4r-case-choice', 'data-d4r-case-reset'
  ];
  for (const attr of attrs) {
    if (active.hasAttribute(attr)) {
      const val = active.getAttribute(attr);
      return val === '' ? `[${attr}]` : `[${attr}="${val.replace(/"/g, '\\"')}"]`;
    }
  }
  return null;
}

function withFocusRestored(host, updateFn) {
  const selector = captureFocusSelector(host);
  updateFn();
  if (selector) {
    const next = host.querySelector(selector);
    if (next && typeof next.focus === 'function') next.focus({ preventScroll: true });
  }
}

function arrowHead(x, y, dir, color) {
  if (dir === 'right') return `<polygon points="${x},${y} ${x - 7},${y - 4.2} ${x - 7},${y + 4.2}" fill="${color}"/>`;
  if (dir === 'left') return `<polygon points="${x},${y} ${x + 7},${y - 4.2} ${x + 7},${y + 4.2}" fill="${color}"/>`;
  if (dir === 'down') return `<polygon points="${x},${y} ${x - 4.2},${y - 7} ${x + 4.2},${y - 7}" fill="${color}"/>`;
  return `<polygon points="${x},${y} ${x - 4.2},${y + 7} ${x + 4.2},${y + 7}" fill="${color}"/>`;
}

function uiIcon(type, size = 18) {
  const paths = {
    network: '<rect x="3" y="4" width="18" height="5" rx="1.5"/><rect x="3" y="15" width="18" height="5" rx="1.5"/><path d="M12 9v6M7 6.5h.01M7 17.5h.01"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    cloud: '<path d="M17.5 19H7a4.5 4.5 0 0 1-.4-8.98A6 6 0 0 1 18.2 9.4 4 4 0 0 1 17.5 19Z"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    search: '<circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.65" y2="16.65"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-4 4 3 3"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.2 2.4 2.4 4.6-5"/>'
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[type] || paths.shield}</svg>`;
}

/* ==========================================================================
   1. Concept Comparison Explorer — All 12 Source Comparison Groups
   ========================================================================== */
const DISTINCTION_CATEGORIES = [
  { id: 'all', label: 'ทั้งหมด (12)', short: 'All' },
  { id: 'net', label: 'Networking Fundamentals (5)', short: 'Networking' },
  { id: 'arch', label: 'Network Security Architecture (3)', short: 'Architecture' },
  { id: 'cloud', label: 'Cloud Security (4)', short: 'Cloud' }
];

const DISTINCTION_ITEMS = [
  {
    id: 'devices',
    num: 1,
    cat: 'net',
    catLabel: 'Networking Fundamentals',
    title: 'Hub vs. Switch vs. Router vs. Layer 3 Switch',
    purpose: 'เปรียบเทียบระดับชั้น OSI กลไกส่งต่อเฟรม/แพ็กเก็ต และขอบเขต Collision กับ Broadcast Domain ของอุปกรณ์เครือข่ายหลัก 4 ชนิด',
    visual: `
      <div class="d4r-table-wrap" tabindex="0" role="region" aria-label="Four-way network device comparison table">
        <table class="d4r-table" style="min-width:600px;word-break:normal;overflow-wrap:break-word">
          <thead>
            <tr>
              <th>อุปกรณ์</th>
              <th>OSI Layer</th>
              <th>Forwarding Mechanism</th>
              <th>Collision Domains</th>
              <th>Broadcast Domains</th>
              <th>Routing</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Hub</strong></td>
              <td>Layer 1 (Physical)</td>
              <td>ทวนสัญญาณไฟฟ้าออกทุกพอร์ตที่เหลือ (ไม่รู้จัก MAC)</td>
              <td>1 Domain ร่วมกันทุกพอร์ต</td>
              <td>1 Domain ร่วมกัน</td>
              <td>ไม่รองรับ</td>
            </tr>
            <tr>
              <td><strong>Switch (L2)</strong></td>
              <td>Layer 2 (Data Link)</td>
              <td>ส่งต่อเฟรมตาม MAC Address Table เฉพาะพอร์ตปลายทาง</td>
              <td>แยก 1 Domain ต่อพอร์ต (Full-duplex Ethernet สมัยใหม่ลดการชนกันได้มาก)</td>
              <td>1 Domain โดยค่าเริ่มต้น <strong>แต่แยกได้ด้วย VLAN</strong></td>
              <td>ไม่รองรับ (L2 เท่านั้น)</td>
            </tr>
            <tr>
              <td><strong>Router</strong></td>
              <td>Layer 3 (Network)</td>
              <td>จัดเส้นทางแพ็กเก็ตข้ามเครือข่ายตาม IP Routing Table</td>
              <td>แยกต่ออินเทอร์เฟซ</td>
              <td><strong>แยกชัดเจนทุกอินเทอร์เฟซ</strong> (ไม่ส่ง Broadcast ข้ามโดยค่าเริ่มต้น)</td>
              <td>รองรับเต็มรูปแบบ (WAN/LAN)</td>
            </tr>
            <tr>
              <td><strong>Layer 3 Switch</strong></td>
              <td>Layer 2 + Layer 3</td>
              <td>Switching + Inter-VLAN Routing ด้วยฮาร์ดแวร์ความเร็วสูง (ASIC)</td>
              <td>แยกต่อพอร์ต</td>
              <td><strong>แยกตาม VLAN / SVI</strong> และจัดเส้นทางข้าม VLAN ได้</td>
              <td>รองรับ Inter-VLAN / LAN Routing</td>
            </tr>
          </tbody>
        </table>
      </div>`,
    example: 'เครือข่ายสำนักงานใช้ Layer 2 Switch เชื่อมเครื่องพนักงานเข้า VLAN 10 และ VLAN 20 เพื่อแยก Broadcast Domain แล้วใช้ Layer 3 Switch หรือ Router เป็น Gateway จัดเส้นทางข้ามซับเน็ตพร้อมบังคับใช้ ACL',
    qualification: 'ข้อควรระวัง: อย่าจำผิดว่า Switch แยก Broadcast Domain ไม่ได้เลย — Switch ระดับ Layer 2 แยก Broadcast Domain ได้เมื่อแบ่ง VLAN ส่วนแนวคิด Collision Domain มีความสำคัญในยุค Shared-Media Half-Duplex Ethernet ขณะที่ลิงก์ Full-Duplex บน Switch สมัยใหม่ไม่มีการชนกันของสัญญาณแบบเดิม',
    keyDistinction: 'Hub = L1 แชร์ทั้ง Collision และ Broadcast · L2 Switch = L2 แยกพอร์ตตาม MAC และแยก Broadcast ได้ด้วย VLAN · Router / L3 Switch = L3 กั้น Broadcast Domain และจัดเส้นทางตาม IP'
  },
  {
    id: 'tcp-udp',
    num: 2,
    cat: 'net',
    catLabel: 'Networking Fundamentals',
    title: 'TCP vs. UDP',
    purpose: 'แยกความแตกต่างระหว่างโพรโทคอล Transport Layer แบบเน้นความถูกต้องของลำดับข้อมูล (Connection-Oriented) กับแบบน้ำหนักเบาไม่สร้างเซสชัน (Connectionless)',
    visual: `
      <div class="d4r-svg-scroll" tabindex="0" role="region" aria-label="TCP 3-way handshake versus UDP connectionless datagram diagram">
        <svg viewBox="0 0 680 192" role="img" aria-label="Comparison of TCP 3-way handshake SYN SYN-ACK ACK versus UDP direct connectionless datagrams">
          <rect x="12" y="12" width="318" height="168" rx="8" fill="var(--d4r-blue-bg)" stroke="var(--d4r-blue)" stroke-width="1.5"/>
          <text x="171" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="var(--d4r-blue)">TCP · Connection-Oriented (3-Way)</text>
          <rect x="24" y="48" width="64" height="100" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-blue)" stroke-width="1.4"/>
          <text x="56" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Client</text>
          <rect x="254" y="48" width="64" height="100" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-blue)" stroke-width="1.4"/>
          <text x="286" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Server</text>
          <line x1="88" y1="68" x2="246" y2="68" stroke="var(--d4r-blue)" stroke-width="2"/>
          ${arrowHead(252, 68, 'right', 'var(--d4r-blue)')}
          <text x="171" y="61" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text)">1. SYN</text>
          <line x1="254" y1="100" x2="96" y2="100" stroke="var(--d4r-teal)" stroke-width="2"/>
          ${arrowHead(90, 100, 'left', 'var(--d4r-teal)')}
          <text x="171" y="93" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text)">2. SYN-ACK</text>
          <line x1="88" y1="132" x2="246" y2="132" stroke="var(--d4r-green)" stroke-width="2"/>
          ${arrowHead(252, 132, 'right', 'var(--d4r-green)')}
          <text x="171" y="125" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text)">3. ACK</text>
          <text x="171" y="167" text-anchor="middle" font-size="11" fill="var(--text-dim)">Ordered Byte Stream · Retransmission</text>

          <rect x="350" y="12" width="318" height="168" rx="8" fill="var(--d4r-slate-bg)" stroke="var(--d4r-slate)" stroke-width="1.5"/>
          <text x="509" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="var(--d4r-slate)">UDP · Connectionless (Datagrams)</text>
          <rect x="362" y="48" width="64" height="100" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-slate)" stroke-width="1.4"/>
          <text x="394" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Sender</text>
          <rect x="592" y="48" width="64" height="100" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-slate)" stroke-width="1.4"/>
          <text x="624" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Receiver</text>
          <line x1="426" y1="78" x2="584" y2="78" stroke="var(--d4r-slate)" stroke-width="2" stroke-dasharray="5 3"/>
          ${arrowHead(590, 78, 'right', 'var(--d4r-slate)')}
          <text x="509" y="70" text-anchor="middle" font-size="11.5" fill="var(--text)">Datagram 1</text>
          <line x1="426" y1="116" x2="584" y2="116" stroke="var(--d4r-slate)" stroke-width="2" stroke-dasharray="5 3"/>
          ${arrowHead(590, 116, 'right', 'var(--d4r-slate)')}
          <text x="509" y="108" text-anchor="middle" font-size="11.5" fill="var(--text)">Datagram 2</text>
          <text x="509" y="167" text-anchor="middle" font-size="11" fill="var(--text-dim)">No Handshake · No Built-in ACK (Best-Effort)</text>
        </svg>
      </div>
      <div class="d4r-table-wrap" tabindex="0" role="region" aria-label="TCP versus UDP technical comparison">
        <table class="d4r-table">
          <thead><tr><th>มิติ</th><th>TCP</th><th>UDP</th></tr></thead>
          <tbody>
            <tr><td><strong>Connection</strong></td><td>Connection-oriented (3-Way Handshake)</td><td>Connectionless (ส่งทันทีไม่ต้องจับมือ)</td></tr>
            <tr><td><strong>Reliability &amp; Ordering</strong></td><td>มี Sequence Numbers, ACK และเรียงลำดับข้อมูล</td><td>Best-effort ไม่มีกลไกเรียงลำดับหรือ ACK ในตัว UDP</td></tr>
            <tr><td><strong>Retransmission</strong></td><td>ส่งซ้ำอัตโนมัติเมื่อแพ็กเก็ตสูญหาย</td><td>ไม่ส่งซ้ำในระดับ UDP</td></tr>
            <tr><td><strong>Data Unit</strong></td><td>Ordered Byte Stream</td><td>Independent Datagrams</td></tr>
            <tr><td><strong>Typical Applications</strong></td><td>HTTPS (443), SSH (22), SMTP (25), DNS Zone Transfer / ข้อความขนาดใหญ่</td><td>VoIP/Streaming, SNMP, NTP, DNS Standard Queries, QUIC (HTTP/3)</td></tr>
          </tbody>
        </table>
      </div>`,
    example: 'เว็บเบราว์เซอร์เปิด HTTPS ผ่าน TCP 443 เพื่อรับหน้าเว็บครบถ้วนตามลำดับ ขณะที่ระบบ DNS ใช้ UDP 53 สำหรับคำถามทั่วไป และสลับใช้ TCP 53 เมื่อคำตอบมีขนาดใหญ่หรือทำ Zone Transfer',
    qualification: 'ข้อควรระวัง: ความน่าเชื่อถือของ TCP ครอบคลุมระดับการส่งข้อมูล ไม่ได้รับประกันว่าธุรกรรมระดับแอปพลิเคชันจะสำเร็จ (การเชื่อมต่ออาจตัดขาดหรือแอปล้มเหลวได้) ขณะที่ UDP ไม่ได้การันตีความเร็วหรือค่าความหน่วงต่ำกว่าเสมอไปเพราะขึ้นกับสภาพเครือข่าย และแอปพลิเคชันสามารถสร้างกลไกความน่าเชื่อถือบน UDP เองได้ (เช่น QUIC)',
    keyDistinction: 'TCP = สร้างเซสชันและรับประกันลำดับในระดับ Transport · UDP = ไม่มีเซสชันในระดับ Transport เหมาะกับงานเรียลไทม์หรือแอปที่จัดการความน่าเชื่อถือเอง · DNS ใช้ทั้ง UDP และ TCP'
  },
  {
    id: 'ipv4-ipv6',
    num: 3,
    cat: 'net',
    catLabel: 'Networking Fundamentals',
    title: 'IPv4 vs. IPv6',
    purpose: 'เปรียบเทียบขนาดแอดเดรส รูปแบบการเขียน รูปแบบการส่งข้อมูล และความเข้าใจที่ถูกต้องเรื่อง NAT, IPsec และ SLAAC',
    visual: `
      <div class="d4r-table-wrap" tabindex="0" role="region" aria-label="IPv4 versus IPv6 specification table">
        <table class="d4r-table">
          <thead><tr><th>มิติ</th><th>IPv4</th><th>IPv6</th></tr></thead>
          <tbody>
            <tr><td><strong>Address Length</strong></td><td>32-bit (~4.3 พันล้านแอดเดรส)</td><td>128-bit (~3.4 × 10<sup>38</sup> แอดเดรส)</td></tr>
            <tr><td><strong>Notation &amp; Example (RFC Safe)</strong></td><td>Dotted-Decimal · เช่น <code>192.0.2.10/24</code> (RFC 5737)</td><td>Colon-Hexadecimal · เช่น <code>2001:db8:85a3::8a2e:370:7334/64</code> (RFC 3849)</td></tr>
            <tr><td><strong>Addressing Modes</strong></td><td>Unicast, Multicast, <strong>Broadcast</strong></td><td>Unicast, Multicast, <strong>Anycast</strong> (ไม่มี Broadcast)</td></tr>
            <tr><td><strong>Address Assignment</strong></td><td>Static หรือ DHCPv4 (มักใช้ RFC 1918 + NAT เมื่อขาด Public IP)</td><td>SLAAC, DHCPv6 หรือ Static (ไม่จำเป็นต้องใช้ SLAAC ทุกเครือข่าย)</td></tr>
            <tr><td><strong>IPsec &amp; Security</strong></td><td>รองรับ IPsec เป็นส่วนเสริมเมื่อตั้งค่าใช้งาน</td><td>รองรับ IPsec ในสถาปัตยกรรม <strong>แต่ไม่ได้เข้ารหัสอัตโนมัติ</strong> ต้องตั้งค่าและใช้งานจริง</td></tr>
          </tbody>
        </table>
      </div>`,
    example: 'องค์กรที่ใช้งาน Dual-Stack กำหนด <code>192.0.2.10</code> สำหรับระบบเดิม และ <code>2001:db8:10::10</code> สำหรับโครงข่ายใหม่ พร้อมตั้งค่า TLS หรือ IPsec แยกตามนโยบายความมั่นคงปลอดภัย',
    qualification: 'ข้อควรระวัง: (1) IPv4 ไม่จำเป็นต้องใช้ NAT เสมอไปหากอุปกรณ์มี Public IP เพียงพอ (2) IPv6 ไม่ได้เข้ารหัสทราฟฟิกโดยอัตโนมัติ — IPsec ต้องถูกเปิดใช้งานและกำหนดค่า (3) Multicast (ส่งให้กลุ่มสมาชิก) แตกต่างจาก Anycast (ส่งไปยังโหนดที่ใกล้ที่สุดตัวเดียว) และ (4) ไม่ใช่ทุกเครือข่าย IPv6 จะใช้ SLAAC (องค์กรมักใช้ DHCPv6 เพื่อควบคุมแอดเดรสและบันทึก Log)',
    keyDistinction: 'IPv4 = 32-bit มี Broadcast · IPv6 = 128-bit ตัด Broadcast แทนด้วย Multicast/Anycast · ทั้งสองรุ่นต้องเปิดใช้การเข้ารหัส (TLS/IPsec) อย่างชัดเจน ไม่ปลอดภัยอัตโนมัติ'
  },
  {
    id: 'firewalls',
    num: 4,
    cat: 'net',
    catLabel: 'Networking Fundamentals',
    title: 'Packet Filtering vs. Stateful Inspection vs. NGFW',
    purpose: 'เปรียบเทียบความลึกของข้อมูลที่ไฟร์วอลล์แต่ละยุคใช้ตัดสินใจอนุญาตหรือปฏิเสธทราฟฟิก',
    visual: `
      <div class="d4r-svg-scroll" tabindex="0" role="region" aria-label="Firewall inspection depth progression diagram">
        <svg viewBox="0 0 680 162" role="img" aria-label="Inspection depth from Packet Filtering headers to Stateful connection table to NGFW application awareness">
          <rect x="14" y="16" width="198" height="130" rx="8" fill="var(--d4r-slate-bg)" stroke="var(--d4r-slate)" stroke-width="1.5"/>
          <text x="113" y="40" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--d4r-slate)">1. Packet Filtering</text>
          <text x="113" y="60" text-anchor="middle" font-size="12" fill="var(--text-dim)">Stateless · Layer 3–4</text>
          <text x="113" y="88" text-anchor="middle" font-size="12" fill="var(--text)">• Src / Dst IP &amp; Port</text>
          <text x="113" y="108" text-anchor="middle" font-size="12" fill="var(--text)">• Protocol (TCP/UDP/ICMP)</text>
          <text x="113" y="130" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">ตรวจแยกทีละแพ็กเก็ต ไม่จำเซสชัน</text>

          <line x1="212" y1="81" x2="234" y2="81" stroke="var(--d4r-teal)" stroke-width="2"/>
          ${arrowHead(240, 81, 'right', 'var(--d4r-teal)')}

          <rect x="241" y="16" width="198" height="130" rx="8" fill="var(--d4r-blue-bg)" stroke="var(--d4r-blue)" stroke-width="1.5"/>
          <text x="340" y="40" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--d4r-blue)">2. Stateful Inspection</text>
          <text x="340" y="60" text-anchor="middle" font-size="12" fill="var(--text-dim)">Session-Aware · Layer 3–4</text>
          <text x="340" y="88" text-anchor="middle" font-size="12" fill="var(--text)">• Header + State Table</text>
          <text x="340" y="108" text-anchor="middle" font-size="12" fill="var(--text)">• อนุญาต Return Traffic อัตโนมัติ</text>
          <text x="340" y="130" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">ตรวจว่าแพ็กเก็ตอยู่ในเซสชันที่เปิดไว้</text>

          <line x1="439" y1="81" x2="461" y2="81" stroke="var(--d4r-teal)" stroke-width="2"/>
          ${arrowHead(467, 81, 'right', 'var(--d4r-teal)')}

          <rect x="468" y="16" width="198" height="130" rx="8" fill="var(--d4r-teal-bg)" stroke="var(--d4r-teal)" stroke-width="1.6"/>
          <text x="567" y="40" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--d4r-teal)">3. NGFW</text>
          <text x="567" y="60" text-anchor="middle" font-size="12" fill="var(--text-dim)">App-Aware · Up to Layer 7</text>
          <text x="567" y="88" text-anchor="middle" font-size="12" fill="var(--text)">• Application ID / DPI</text>
          <text x="567" y="108" text-anchor="middle" font-size="12" fill="var(--text)">• Integrated IPS &amp; User Context</text>
          <text x="567" y="130" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">TLS Inspection ต้องตั้งค่าเพิ่มเติม</text>
        </svg>
      </div>`,
    example: 'พอร์ต TCP 443 อาจมีทั้งเว็บธุรกิจและแอปแชร์ไฟล์ที่ไม่ได้รับอนุญาต — Stateful Firewall เห็นเพียงพอร์ต 443 แต่ NGFW ที่ตั้งค่า Application Control และ TLS Inspection สามารถแยกแยะและบล็อกเฉพาะแอปที่ไม่พึงประสงค์ได้',
    qualification: 'ข้อควรระวัง: ฟีเจอร์ของ NGFW (เช่น DPI, IPS, Threat Intelligence, User-ID) ขึ้นอยู่กับรุ่นผลิตภัณฑ์ สิทธิ์การใช้งาน (Licensing) และการตั้งค่าจริง — โดยเฉพาะการถอดรหัสตรวจสอบ TLS (TLS Inspection) ไม่ได้ทำงานอัตโนมัติ ต้องติดตั้งใบรับรอง CA และกำหนดนโยบายความเป็นส่วนตัว/ข้อยกเว้นอย่างรอบคอบ',
    keyDistinction: 'Packet Filtering = IP/Port Stateless · Stateful = เพิ่ม State Table ติดตามเซสชัน · NGFW = เพิ่มการรับรู้แอปพลิเคชัน/บริบทผู้ใช้และ IPS ตามการตั้งค่าและสิทธิ์การใช้งาน'
  },
  {
    id: 'ids-ips',
    num: 5,
    cat: 'net',
    catLabel: 'Networking Fundamentals',
    title: 'IDS vs. IPS',
    purpose: 'แยกความแตกต่างระหว่างระบบตรวจจับและแจ้งเตือนแบบคู่ขนาน (Passive Detection) กับระบบป้องกันและสกัดกั้นแบบขวางเส้นทาง (Inline Prevention)',
    visual: `
      <div class="d4r-svg-scroll" tabindex="0" role="region" aria-label="Passive IDS versus inline IPS deployment comparison diagram">
        <svg viewBox="0 0 680 250" role="img" aria-label="Top: Passive IDS receiving mirrored traffic from switch and raising alerts without blocking. Bottom: Inline IPS sitting directly between source and destination blocking malicious traffic.">
          <text x="16" y="24" font-size="13.5" font-weight="700" fill="var(--d4r-blue)">IDS (Passive / Out-of-Band Observation) — ตรวจจับและแจ้งเตือน</text>
          <rect x="16" y="36" width="110" height="44" rx="7" fill="var(--d4r-slate-bg)" stroke="var(--d4r-slate)" stroke-width="1.5"/>
          <text x="71" y="62" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text)">Source</text>
          <line x1="126" y1="58" x2="218" y2="58" stroke="var(--d4r-blue)" stroke-width="2.2"/>
          ${arrowHead(224, 58, 'right', 'var(--d4r-blue)')}

          <rect x="226" y="36" width="146" height="44" rx="7" fill="var(--d4r-surface)" stroke="var(--d4r-blue)" stroke-width="1.5"/>
          <text x="299" y="55" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">Switch / TAP</text>
          <text x="299" y="71" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Traffic Observation</text>

          <line x1="372" y1="58" x2="538" y2="58" stroke="var(--d4r-blue)" stroke-width="2.2"/>
          ${arrowHead(544, 58, 'right', 'var(--d4r-blue)')}
          <text x="456" y="50" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Live Traffic Continues</text>

          <rect x="546" y="36" width="118" height="44" rx="7" fill="var(--d4r-slate-bg)" stroke="var(--d4r-slate)" stroke-width="1.5"/>
          <text x="605" y="62" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text)">Destination</text>

          <line x1="299" y1="80" x2="299" y2="104" stroke="var(--d4r-amber)" stroke-width="2" stroke-dasharray="4 3"/>
          ${arrowHead(299, 110, 'down', 'var(--d4r-amber)')}
          <text x="366" y="100" font-size="11.5" fill="var(--d4r-amber)">SPAN / Mirror Copy</text>

          <rect x="210" y="112" width="178" height="36" rx="7" fill="var(--d4r-amber-bg)" stroke="var(--d4r-amber)" stroke-width="1.5"/>
          <text x="299" y="135" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--d4r-amber)">IDS · Detect &amp; Alert / Log</text>

          <line x1="16" y1="164" x2="664" y2="164" stroke="var(--border)" stroke-width="1"/>

          <text x="16" y="186" font-size="13.5" font-weight="700" fill="var(--d4r-teal)">IPS (Inline Enforcement Point) — ตรวจจับและสกัดกั้นทันที</text>
          <rect x="16" y="198" width="110" height="42" rx="7" fill="var(--d4r-slate-bg)" stroke="var(--d4r-slate)" stroke-width="1.5"/>
          <text x="71" y="223" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text)">Source</text>
          <line x1="126" y1="219" x2="218" y2="219" stroke="var(--d4r-red)" stroke-width="2.2" stroke-dasharray="6 3"/>
          ${arrowHead(224, 219, 'right', 'var(--d4r-red)')}
          <text x="174" y="211" text-anchor="middle" font-size="11.5" fill="var(--d4r-red)">Malicious Flow</text>

          <rect x="226" y="198" width="154" height="42" rx="7" fill="var(--d4r-teal-bg)" stroke="var(--d4r-teal)" stroke-width="1.8"/>
          <text x="303" y="217" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--d4r-teal)">Inline IPS</text>
          <text x="303" y="232" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Inspect &amp; Enforce</text>

          <line x1="380" y1="219" x2="424" y2="219" stroke="var(--d4r-red)" stroke-width="2.4" stroke-dasharray="4 3"/>
          <line x1="424" y1="209" x2="424" y2="229" stroke="var(--d4r-red)" stroke-width="2.8"/>
          <rect x="434" y="207" width="96" height="24" rx="5" fill="var(--d4r-red-bg)" stroke="var(--d4r-red)" stroke-width="1.3"/>
          <text x="482" y="223" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--d4r-red)">✕ BLOCKED</text>

          <rect x="546" y="198" width="118" height="42" rx="7" fill="var(--d4r-green-bg)" stroke="var(--d4r-green)" stroke-width="1.5"/>
          <text x="605" y="223" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text)">Destination</text>
        </svg>
      </div>`,
    example: 'ทีม SOC วาง IDS บนพอร์ต SPAN เพื่อส่ง Alert เข้า SIEM โดยไม่เสี่ยงทำให้ทราฟฟิกหลักสะดุด ขณะที่วาง IPS แบบ Inline หน้าฟาร์มเว็บเซิร์ฟเวอร์เพื่อทิ้งแพ็กเก็ตโจมตีทันที',
    qualification: 'ข้อควรระวัง: Passive IDS ไม่สามารถบล็อกแพ็กเก็ตได้โดยตรง (ทำได้เพียงแจ้งเตือน หรือในบางระบบส่งคำสั่ง TCP Reset / แจ้งไฟร์วอลล์เสริมภายหลัง) ทั้งนี้ภาพด้านบนคือรูปแบบมาตรฐานเพื่อการเรียนรู้ ผลิตภัณฑ์จริงบางรุ่นอาจรองรับการติดตั้งหลายโหมด (เช่น IPS ในโหมด Monitor-only เพื่อลดผลกระทบจาก False Positive)',
    keyDistinction: 'IDS = ตรวจจับและแจ้งเตือน (Detective) ไม่ขวางเส้นทางโดยตรง · IPS = ตรวจจับและสกัดกั้น (Preventive) อยู่บนเส้นทางทราฟฟิกจริง'
  },
  {
    id: 'seg-vlan-dmz-micro',
    num: 6,
    cat: 'arch',
    catLabel: 'Network Security Architecture',
    title: 'Network Segmentation vs. VLAN vs. DMZ vs. Micro-Segmentation',
    purpose: 'แยกแยะ "หลักการออกแบบ" ออกจาก "กลไก Layer 2", "โซนกันชนสาธารณะ" และ "การบังคับนโยบายระดับเวิร์กโหลด"',
    visual: `
      <div class="d4r-table-wrap" tabindex="0" role="region" aria-label="Comparison of Segmentation, VLAN, DMZ, and Micro-Segmentation">
        <table class="d4r-table">
          <thead><tr><th>แนวคิด</th><th>ระดับการทำงาน</th><th>บทบาทหลัก</th><th>เงื่อนไขการบังคับใช้</th></tr></thead>
          <tbody>
            <tr><td><strong>Network Segmentation</strong></td><td>หลักการสถาปัตยกรรม (L2–L7)</td><td>แบ่งเครือข่ายใหญ่เป็นส่วนย่อยเพื่อลด Blast Radius และจำกัดเส้นทาง</td><td>ต้องมี Firewall หรือ ACL บังคับใช้นโยบายข้ามเขตจริง</td></tr>
            <tr><td><strong>VLAN (IEEE 802.1Q)</strong></td><td>Layer 2 (Switch Port)</td><td>แยกกลุ่มอุปกรณ์เชิงตรรกะและแยก Broadcast Domain บนสวิตช์</td><td><strong>VLAN อย่างเดียวไม่การันตีการกั้นทราฟฟิก</strong> หากเปิด Inter-VLAN Routing โดยไม่มี ACL</td></tr>
            <tr><td><strong>DMZ</strong></td><td>Perimeter / Zone Architecture</td><td>เขตกันชนแยกบริการสาธารณะ (Web, Mail, DNS) ออกจากเครือข่ายภายใน</td><td>ทราฟฟิกสาธารณะยุติใน DMZ และต้องมีกฎเข้มงวดที่ Internal Firewall</td></tr>
            <tr><td><strong>Micro-Segmentation</strong></td><td>Workload / VM / Container</td><td>ควบคุม East-West Traffic ระหว่างเซิร์ฟเวอร์แม้ในซับเน็ตเดียวกัน</td><td>อาศัย SDN, Host Firewall หรือ NGFW พร้อมบำรุงรักษานโยบายต่อเนื่อง</td></tr>
          </tbody>
        </table>
      </div>`,
    example: 'บริษัทใช้หลัก Network Segmentation โดยวางเว็บสาธารณะใน DMZ แยกเครื่องพนักงานกับเครื่องการเงินด้วย VLAN 10/20 + L3 Firewall ACL และใช้ Micro-Segmentation ห้าม Web Tier ติดต่อ DB Tier โดยตรง',
    qualification: 'ข้อควรระวัง: การตั้งชื่อ VLAN หรือแบ่งซับเน็ตเป็นเพียง "การแยกเชิงตรรกะ (Logical Separation)" ไม่ใช่การป้องกันที่สมบูรณ์หากขาดการบังคับใช้นโยบายและตรวจสอบเส้นทางที่อนุญาตไว้',
    keyDistinction: 'Segmentation = หลักการใหญ่ · VLAN = แยก L2 บนสวิตช์ · DMZ = โซนกันชนบริการสาธารณะ · Micro-Segmentation = คุม East-West ระดับเวิร์กโหลด'
  },
  {
    id: 'blast-lateral',
    num: 7,
    cat: 'arch',
    catLabel: 'Network Security Architecture',
    title: 'Blast Radius vs. Lateral Movement',
    purpose: 'แยก "ขอบเขตผลกระทบที่อาจเกิดขึ้น" ออกจาก "พฤติกรรมการเคลื่อนที่ขยายผลของผู้โจมตี" พร้อมไม่สับสนระหว่าง Reachability กับการถูกเจาะจริง',
    visual: `
      <div class="d4r-svg-scroll" tabindex="0" role="region" aria-label="Blast Radius versus Lateral Movement diagram">
        <svg viewBox="0 0 680 158" role="img" aria-label="Left: Blast Radius showing bounded potential impact area around a compromised host. Right: Lateral Movement showing attacker pivoting step-by-step from Host A to Host B and Server C.">
          <rect x="14" y="14" width="316" height="130" rx="8" fill="var(--d4r-amber-bg)" stroke="var(--d4r-amber)" stroke-width="1.5"/>
          <text x="172" y="36" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--d4r-amber)">Blast Radius (ขอบเขตผลกระทบที่อาจเกิด)</text>
          <rect x="40" y="48" width="264" height="82" rx="10" fill="var(--d4r-surface)" stroke="var(--d4r-amber)" stroke-width="1.4" stroke-dasharray="6 4"/>
          <rect x="54" y="64" width="84" height="48" rx="6" fill="var(--d4r-red-bg)" stroke="var(--d4r-red)" stroke-width="1.6"/>
          <text x="96" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--d4r-red)">PC-01</text>
          <text x="96" y="102" text-anchor="middle" font-size="11" fill="var(--text-dim)">Compromised</text>
          <rect x="150" y="64" width="140" height="48" rx="6" fill="var(--d4r-amber-bg)" stroke="var(--d4r-amber)" stroke-width="1.4"/>
          <text x="220" y="85" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">Reachable Scope</text>
          <text x="220" y="101" text-anchor="middle" font-size="11" fill="var(--text-dim)">อาจได้รับผลกระทบ (ยังไม่ยืนยัน)</text>

          <rect x="350" y="14" width="316" height="130" rx="8" fill="var(--d4r-red-bg)" stroke="var(--d4r-red)" stroke-width="1.5"/>
          <text x="508" y="36" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--d4r-red)">Lateral Movement (การเคลื่อนที่แนวราบ)</text>
          <rect x="366" y="64" width="76" height="48" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-red)" stroke-width="1.6"/>
          <text x="404" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--d4r-red)">PC-01</text>
          <text x="404" y="102" text-anchor="middle" font-size="11" fill="var(--text-dim)">Initial</text>
          <line x1="442" y1="88" x2="466" y2="88" stroke="var(--d4r-red)" stroke-width="2.2"/>
          ${arrowHead(472, 88, 'right', 'var(--d4r-red)')}
          <rect x="474" y="64" width="76" height="48" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-amber)" stroke-width="1.5"/>
          <text x="512" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">APP-01</text>
          <text x="512" y="102" text-anchor="middle" font-size="11" fill="var(--text-dim)">Pivot</text>
          <line x1="550" y1="88" x2="574" y2="88" stroke="var(--d4r-red)" stroke-width="2.2"/>
          ${arrowHead(580, 88, 'right', 'var(--d4r-red)')}
          <rect x="582" y="64" width="70" height="48" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-purple)" stroke-width="1.5"/>
          <text x="617" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">DB-01</text>
          <text x="617" y="102" text-anchor="middle" font-size="11" fill="var(--text-dim)">Target</text>
        </svg>
      </div>`,
    example: 'เมื่อเครื่อง PC-01 ติดมัลแวร์ การที่ผู้โจมตีใช้สิทธิ์ที่ขโมยมาล็อกอินข้ามไปยัง APP-01 และ DB-01 คือ Lateral Movement ส่วนจำนวนระบบที่อาจได้รับผลกระทบในขอบเขตนั้นคือ Blast Radius',
    qualification: 'ข้อควรระวัง: ความสามารถในการเข้าถึงระดับเครือข่าย (Network Reachability) ไม่เท่ากับทุกเครื่องถูกบุกรุกแล้ว (Confirmed Compromise) เพราะผลลัพธ์จริงขึ้นกับช่องโหว่ การยืนยันตัวตน Host Firewall และ EDR บนแต่ละเครื่อง',
    keyDistinction: 'Blast Radius = ขนาด/ขอบเขตความเสียหายที่อาจเกิดขึ้น · Lateral Movement = พฤติกรรมของผู้โจมตีในการขยายการควบคุมข้ามระบบ'
  },
  {
    id: 'perimeter-zt',
    num: 8,
    cat: 'arch',
    catLabel: 'Network Security Architecture',
    title: 'Perimeter Security vs. Zero Trust Architecture (ZTA)',
    purpose: 'เปรียบเทียบแนวคิดการป้องกันที่เน้นขอบเขตภายนอกกับสถาปัตยกรรมที่ตัดสินใจให้สิทธิ์เฉพาะทรัพยากรตามบริบท (NIST SP 800-207)',
    visual: `
      <div class="d4r-svg-scroll" tabindex="0" role="region" aria-label="Perimeter Security versus Zero Trust Architecture comparison diagram">
        <svg viewBox="0 0 680 156" role="img" aria-label="Left: Perimeter Security emphasizing outer firewall/VPN boundary. Right: Zero Trust evaluating Identity, Device Posture, Context, and Authorization before granting per-resource access.">
          <rect x="14" y="12" width="316" height="132" rx="8" fill="var(--d4r-slate-bg)" stroke="var(--d4r-slate)" stroke-width="1.5"/>
          <text x="172" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--d4r-slate)">Perimeter Security (Boundary-Focused)</text>
          <rect x="28" y="50" width="70" height="48" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-slate)" stroke-width="1.4"/>
          <text x="63" y="78" text-anchor="middle" font-size="12" fill="var(--text)">User</text>
          <line x1="98" y1="74" x2="118" y2="74" stroke="var(--d4r-teal)" stroke-width="2"/>
          <rect x="120" y="50" width="62" height="48" rx="6" fill="var(--d4r-teal-bg)" stroke="var(--d4r-teal)" stroke-width="1.5"/>
          <text x="151" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--d4r-teal)">Edge</text>
          <text x="151" y="87" text-anchor="middle" font-size="11" fill="var(--text-dim)">FW/VPN</text>
          <line x1="182" y1="74" x2="202" y2="74" stroke="var(--d4r-amber)" stroke-width="2"/>
          <rect x="204" y="46" width="112" height="58" rx="6" fill="var(--d4r-amber-bg)" stroke="var(--d4r-amber)" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="260" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--d4r-amber)">Internal LAN</text>
          <text x="260" y="85" text-anchor="middle" font-size="11" fill="var(--text-dim)">Broader Zone Trust*</text>
          <text x="172" y="128" text-anchor="middle" font-size="11" fill="var(--text-dim)">*เครือข่ายดั้งเดิมยังคงเพิ่ม Internal ACLs ได้</text>

          <rect x="350" y="12" width="316" height="132" rx="8" fill="var(--d4r-teal-bg)" stroke="var(--d4r-teal)" stroke-width="1.6"/>
          <text x="508" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="var(--d4r-teal)">Zero Trust (NIST SP 800-207)</text>
          <rect x="362" y="46" width="154" height="62" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-teal)" stroke-width="1.5"/>
          <text x="439" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--d4r-teal)">Policy Check (PDP/PEP)</text>
          <text x="439" y="81" text-anchor="middle" font-size="11" fill="var(--text)">Identity · Device Posture</text>
          <text x="439" y="96" text-anchor="middle" font-size="11" fill="var(--text)">Context · Authorization</text>
          <line x1="516" y1="77" x2="544" y2="77" stroke="var(--d4r-green)" stroke-width="2"/>
          ${arrowHead(550, 77, 'right', 'var(--d4r-green)')}
          <rect x="552" y="50" width="102" height="52" rx="6" fill="var(--d4r-green-bg)" stroke="var(--d4r-green)" stroke-width="1.5"/>
          <text x="603" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="var(--d4r-green)">Specific App</text>
          <text x="603" y="89" text-anchor="middle" font-size="10.5" fill="var(--text-dim)">Per-Session Scope</text>
          <text x="508" y="128" text-anchor="middle" font-size="11" fill="var(--text-dim)">ไม่ให้สิทธิ์อัตโนมัติจากสาย LAN หรือ VPN</text>
        </svg>
      </div>`,
    example: 'พนักงานที่เสียบสาย LAN ในสำนักงานใหญ่แต่แล็ปท็อปไม่ผ่านเกณฑ์ความปลอดภัย (Non-Compliant) ยังคงถูกปฏิเสธการเข้าถึงระบบการเงินภายใต้ Zero Trust',
    qualification: 'ข้อควรระวัง: (1) สถาปัตยกรรมขอบเขตดั้งเดิมไม่ได้แปลว่าเชื่อถือทุกอย่างภายในแบบไร้การควบคุมเสมอไป (ยังสามารถมี Internal ACL/Segmentation ได้ แต่จุดเน้นอยู่ที่ขอบเขต) และ (2) Zero Trust ไม่ได้บังคับให้ผู้ใช้กดยืนยัน MFA ใหม่ทุกแพ็กเก็ตหรือทุกคลิก แต่ประเมินสิทธิ์ระดับเซสชันและประเมินซ้ำเมื่อบริบทหรือความเสี่ยงเปลี่ยนแปลง',
    keyDistinction: 'Perimeter = เน้นป้องกันขอบเขตภายนอก · Zero Trust = ยกเลิกความเชื่อถือจากตำแหน่งเครือข่าย ตัดสินใจรายทรัพยากรจาก Identity, Device, Context และ Least Privilege'
  },
  {
    id: 'cloud-models',
    num: 9,
    cat: 'cloud',
    catLabel: 'Cloud Security',
    title: 'IaaS vs. PaaS vs. SaaS vs. FaaS',
    purpose: 'เปรียบเทียบขอบเขตการควบคุมและความรับผิดชอบของลูกค้ากับผู้ให้บริการคลาวด์ในทั้ง 4 โมเดลบริการ (สำรวจรายละเอียดทุกชั้นใน Cloud Responsibility Explorer ด้านล่าง)',
    visual: `
      <div class="d4r-table-wrap" tabindex="0" role="region" aria-label="IaaS PaaS SaaS FaaS quick comparison table">
        <table class="d4r-table">
          <thead><tr><th>โมเดล</th><th>สิ่งที่ CSP จัดให้</th><th>หน้าที่สำคัญของ Customer</th><th>ตัวอย่าง</th></tr></thead>
          <tbody>
            <tr><td><strong>IaaS</strong></td><td>Datacenter, Hardware, Hypervisor, Physical Network</td><td>Guest OS, OS Patching, Runtime, App, Data, IAM</td><td>Amazon EC2, Azure VMs, GCE</td></tr>
            <tr><td><strong>PaaS</strong></td><td>โครงสร้างพื้นฐาน + Managed OS + Runtime/Middleware</td><td>Application Code, Data, การตั้งค่า/IAM ที่ลูกค้าควบคุม</td><td>Azure App Service, Google App Engine, Elastic Beanstalk*</td></tr>
            <tr><td><strong>SaaS</strong></td><td>ตั้งแต่โครงสร้างพื้นฐานถึงซอฟต์แวร์แอปพลิเคชันพร้อมใช้</td><td>Data Classification, User Access/Sharing Settings, Account Security</td><td>Microsoft 365, Google Workspace, Salesforce</td></tr>
            <tr><td><strong>FaaS (Serverless)</strong></td><td>Serverless Execution, Host OS, Runtime พื้นฐาน</td><td>Function Code, Dependencies, IAM Role, Trigger/API Config, Secrets &amp; Data</td><td>AWS Lambda, Azure Functions, Cloud Functions</td></tr>
          </tbody>
        </table>
      </div>`,
    example: 'เช่า VM บน IaaS ลูกค้าต้องแพตช์ Windows/Linux เอง · รันโค้ดบน PaaS ลูกค้าต้องแก้ช่องโหว่ SQL Injection ในโค้ดเอง · ใช้ SaaS ลูกค้าต้องควบคุมสิทธิ์แชร์ไฟล์และ MFA ของบัญชีผู้ใช้เอง',
    qualification: 'ข้อควรระวัง: (1) ลูกค้า SaaS ยังคงมีหน้าที่ด้านข้อมูลและการตั้งค่าสิทธิ์ ไม่ได้โอนภาระให้ CSP ทั้งหมด (2) ลูกค้า FaaS ไม่ได้ดูแลแค่โค้ดฟังก์ชันเท่านั้น แต่ยังต้องจัดการ Dependency, สิทธิ์ IAM ของฟังก์ชัน, Event Triggers, Secrets และข้อมูล (3) ขอบเขตจริงของแต่ละบริการ (เช่น Elastic Beanstalk) ขึ้นกับเอกสารและข้อตกลงของผู้ให้บริการ',
    keyDistinction: 'ยิ่งขยับจาก IaaS → PaaS → FaaS/SaaS ผู้ให้บริการดูแลชั้นล่างมากขึ้น แต่ลูกค้ายังคงรับผิดชอบข้อมูลและการตั้งค่าสิทธิ์ที่ตนควบคุมในทุกโมเดล'
  },
  {
    id: 'of-vs-in',
    num: 10,
    cat: 'cloud',
    catLabel: 'Cloud Security',
    title: 'Security OF the Cloud vs. Security IN the Cloud',
    purpose: 'แบ่งเส้นความรับผิดชอบหลักระหว่างการปกป้องโครงสร้างพื้นฐานของผู้ให้บริการ กับการปกป้องข้อมูลและการตั้งค่าของลูกค้า',
    visual: `
      <div class="d4r-svg-scroll" tabindex="0" role="region" aria-label="Security IN the Cloud versus Security OF the Cloud boundary diagram">
        <svg viewBox="0 0 680 186" role="img" aria-label="Horizontal boundary separating Security IN the Cloud managed by Customer from Security OF the Cloud managed by Cloud Service Provider">
          <rect x="16" y="12" width="648" height="74" rx="8" fill="var(--d4r-purple-bg)" stroke="var(--d4r-purple)" stroke-width="1.6"/>
          <text x="34" y="36" font-size="13.5" font-weight="700" fill="var(--d4r-purple)">Security IN the Cloud — Customer Responsibility</text>
          <text x="34" y="56" font-size="12" fill="var(--text)">Data Classification &amp; Encryption · Customer IAM &amp; Access Policies</text>
          <text x="34" y="74" font-size="12" fill="var(--text)">Application / Function Code · Guest OS (IaaS) · Virtual Firewall / SG Rules</text>

          <rect x="16" y="98" width="648" height="74" rx="8" fill="var(--d4r-teal-bg)" stroke="var(--d4r-teal)" stroke-width="1.6"/>
          <text x="34" y="122" font-size="13.5" font-weight="700" fill="var(--d4r-teal)">Security OF the Cloud — Cloud Service Provider (CSP) Responsibility</text>
          <text x="34" y="142" font-size="12" fill="var(--text)">Physical Datacenters &amp; Access Controls · Compute &amp; Storage Hardware</text>
          <text x="34" y="160" font-size="12" fill="var(--text)">Global Backbone Network · Hypervisor &amp; Managed Cloud Platforms</text>
        </svg>
      </div>`,
    example: 'ประตูคีย์การ์ดศูนย์ข้อมูลและฮาร์ดแวร์เซิร์ฟเวอร์เป็น Security OF the Cloud (CSP) ส่วนการตั้งสิทธิ์โฟลเดอร์ไม่ให้เปิดสาธารณะและการเข้ารหัสข้อมูลลูกค้าเป็น Security IN the Cloud (Customer)',
    qualification: 'ข้อควรระวัง: เส้นแบ่งไม่ได้เป็นเส้นตรงตายตัวเหมือนกันทุกบริการ — บางส่วนเป็นความรับผิดชอบร่วมกัน (เช่น CSP ดูแลความมั่นคงของบริการ IAM/Storage พื้นฐาน ขณะที่ลูกค้ากำหนดนโยบายสิทธิ์และการจัดชั้นข้อมูล) ต้องตรวจสอบตามโมเดลบริการและการตั้งค่าจริงเสมอ',
    keyDistinction: 'OF the Cloud = โครงสร้างพื้นฐานที่ CSP ให้บริการ · IN the Cloud = ข้อมูล สิทธิ์ การตั้งค่า และเวิร์กโหลดที่ลูกค้านำมาใช้งาน'
  },
  {
    id: 'hybrid-multi',
    num: 11,
    cat: 'cloud',
    catLabel: 'Cloud Security',
    title: 'Hybrid Cloud vs. Multi-Cloud',
    purpose: 'แยก "การเชื่อมสภาพแวดล้อมต่างชนิด (Private + Public)" ออกจาก "การใช้งานผู้ให้บริการคลาวด์หลายรายพร้อมกัน"',
    visual: `
      <div class="d4r-svg-scroll" tabindex="0" role="region" aria-label="Hybrid Cloud versus Multi-Cloud architecture comparison diagram">
        <svg viewBox="0 0 680 176" role="img" aria-label="Left: Hybrid Cloud integrating a Private Cloud with a Public Cloud analytics environment. Right: Multi-Cloud spanning AWS, Microsoft Azure, and Google Cloud.">
          <rect x="14" y="12" width="316" height="152" rx="8" fill="var(--d4r-purple-bg)" stroke="var(--d4r-purple)" stroke-width="1.5"/>
          <text x="172" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--d4r-purple)">Hybrid Cloud (ต่างชนิด + เชื่อมทำงานร่วมกัน)</text>
          <rect x="28" y="52" width="118" height="62" rx="7" fill="var(--d4r-surface)" stroke="var(--d4r-blue)" stroke-width="1.5"/>
          <text x="87" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--d4r-blue)">Private Cloud</text>
          <text x="87" y="96" text-anchor="middle" font-size="11" fill="var(--text-dim)">Sensitive Core DB</text>
          <line x1="146" y1="83" x2="196" y2="83" stroke="var(--d4r-teal)" stroke-width="2.2"/>
          ${arrowHead(198, 83, 'right', 'var(--d4r-teal)')}
          ${arrowHead(148, 83, 'left', 'var(--d4r-teal)')}
          <text x="172" y="73" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--d4r-teal)">Integrated</text>
          <rect x="198" y="52" width="118" height="62" rx="7" fill="var(--d4r-surface)" stroke="var(--d4r-purple)" stroke-width="1.5"/>
          <text x="257" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--d4r-purple)">Public Cloud</text>
          <text x="257" y="96" text-anchor="middle" font-size="11" fill="var(--text-dim)">Scalable Analytics</text>
          <text x="172" y="142" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">NIST SP 800-145: ≥2 Distinct Cloud Models</text>

          <rect x="350" y="12" width="316" height="152" rx="8" fill="var(--d4r-blue-bg)" stroke="var(--d4r-blue)" stroke-width="1.5"/>
          <text x="508" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--d4r-blue)">Multi-Cloud (หลายผู้ให้บริการ CSP)</text>
          <rect x="448" y="46" width="120" height="30" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-slate)" stroke-width="1.4"/>
          <text x="508" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Organization</text>
          <line x1="472" y1="76" x2="412" y2="100" stroke="var(--d4r-blue)" stroke-width="1.8"/>
          <line x1="508" y1="76" x2="508" y2="100" stroke="var(--d4r-blue)" stroke-width="1.8"/>
          <line x1="544" y1="76" x2="604" y2="100" stroke="var(--d4r-blue)" stroke-width="1.8"/>
          <rect x="366" y="102" width="90" height="36" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-amber)" stroke-width="1.4"/>
          <text x="411" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">AWS</text>
          <rect x="463" y="102" width="90" height="36" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-blue)" stroke-width="1.4"/>
          <text x="508" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Azure</text>
          <rect x="560" y="102" width="92" height="36" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-green)" stroke-width="1.4"/>
          <text x="606" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Google Cloud</text>
          <text x="508" y="154" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">ลดการพึ่งพารายเดียว · เพิ่มความซับซ้อนในการดูแล</text>
        </svg>
      </div>`,
    example: 'Hybrid Cloud: ธนาคารเก็บฐานข้อมูลบัญชีไว้ใน Private Cloud แล้วเชื่อมกับระบบวิเคราะห์ข้อมูลบน Public Cloud · Multi-Cloud: บริษัทใช้เซิร์ฟเวอร์บน AWS, ระบบตัวตนบน Azure และ AI บน Google Cloud',
    qualification: 'ข้อควรระวัง: (1) Hybrid และ Multi-Cloud สามารถเกิดร่วมกันได้ในองค์กรเดียว (2) ศูนย์ข้อมูล On-Premises แบบดั้งเดิมไม่ได้ถือเป็น Private Cloud โดยอัตโนมัติ (ต้องมีคุณลักษณะคลาวด์ตาม NIST SP 800-145) (3) Multi-Cloud ช่วยลดการพึ่งพาผู้ให้บริการรายเดียวแต่ไม่รับประกันว่าจะหมดปัญหา Vendor Lock-in 100% และอาจเพิ่มความซับซ้อนด้าน IAM/เครือข่าย/การเฝ้าระวัง',
    keyDistinction: 'Hybrid Cloud = ต่างชนิด (Private + Public) ที่เชื่อมประสานกัน · Multi-Cloud = หลายผู้ให้บริการ (เช่น AWS + Azure + GCP) · ส่วน Community Cloud = แชร์เฉพาะกลุ่มองค์กรที่มีข้อกำหนดร่วมกัน'
  },
  {
    id: 'sg-nacl',
    num: 12,
    cat: 'cloud',
    catLabel: 'Cloud Security',
    title: 'AWS Security Group vs. Network ACL',
    purpose: 'เปรียบเทียบการกรองแบบ Stateful ระดับอินเทอร์เฟซ/ทรัพยากร กับการกรองแบบ Stateless ระดับซับเน็ตใน AWS VPC (ทดลองจำลองทราฟฟิกจริงได้ใน AWS Traffic Lab ด้านล่าง)',
    visual: `
      <div class="d4r-table-wrap" tabindex="0" role="region" aria-label="AWS Security Group versus Network ACL comparison table">
        <table class="d4r-table">
          <thead><tr><th>มิติ</th><th>AWS Security Group (SG)</th><th>AWS Network ACL (NACL)</th></tr></thead>
          <tbody>
            <tr><td><strong>Attachment Scope</strong></td><td>ระดับ Network Interface (ENI) / EC2 Instance</td><td>ระดับ Subnet (ครอบคลุมทุกอินสแตนซ์ในซับเน็ต)</td></tr>
            <tr><td><strong>Statefulness</strong></td><td><strong>Stateful</strong> — ทราฟฟิกตอบกลับของเซสชันที่อนุญาตผ่านกลับอัตโนมัติ</td><td><strong>Stateless</strong> — ประเมินกฎขาเข้าและขาออกแยกอิสระจากกัน</td></tr>
            <tr><td><strong>Supported Rules</strong></td><td><strong>Allow rules only</strong> (Implicit Deny เมื่อไม่ตรงกฎ)</td><td>รองรับทั้ง <strong>Allow และ Explicit Deny</strong></td></tr>
            <tr><td><strong>Rule Evaluation</strong></td><td>ประเมินทุกกฎที่ผูกอยู่รวมกันก่อนตัดสินใจ</td><td>ประเมินตามลำดับ <strong>Rule Number จากน้อยไปมาก</strong> (หยุดเมื่อตรงกฎแรก)</td></tr>
            <tr><td><strong>Return Traffic</strong></td><td>ไม่ต้องเปิดกฎขาออกแยกสำหรับ Response ของการเชื่อมต่อที่อนุญาต</td><td>ต้องเปิดกฎขาออกสำหรับ <strong>Ephemeral Ports</strong> ให้ทราฟฟิกตอบกลับผ่านได้</td></tr>
          </tbody>
        </table>
      </div>`,
    example: 'เมื่อเปิด Inbound TCP 443 บน Security Group ทราฟฟิกตอบกลับของเซสชัน HTTPS นั้นจะกลับออกได้อัตโนมัติ แต่หากใช้ Network ACL ต้องเปิดทั้ง Inbound TCP 443 และ Outbound Ephemeral Ports (เช่น TCP 1024–65535)',
    qualification: 'ข้อควรระวัง: (1) พฤติกรรม Stateful return traffic ของ Security Group อนุญาตเฉพาะแพ็กเก็ตตอบกลับของการเชื่อมต่อที่เปิดไว้ ไม่เท่ากับการอนุญาตการเชื่อมต่อขาออกใหม่ที่ไม่เกี่ยวข้อง (2) Security Group ของ AWS ทำงานที่ระดับทรัพยากร/ENI ไม่ใช่ไฟร์วอลล์ภายใน Guest OS และ (3) ผู้ให้บริการคลาวด์อื่นมีรายละเอียดต่างกัน (เช่น Azure NSG เป็น Stateful และมีทั้ง Allow/Deny)',
    keyDistinction: 'AWS Security Group = Instance/ENI · Stateful · Allow-only · AWS Network ACL = Subnet · Stateless · Allow+Deny เรียงตามหมายเลขกฎและต้องเปิด Ephemeral Ports ขากลับ'
  }
];

function mountDistinctionsExplorer(content, listen) {
  const host = content.querySelector('[data-re-interactive="d4r-distinctions-explorer"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  let activeCat = 'all';
  let activeId = DISTINCTION_ITEMS[0].id;
  let viewMode = 'single'; // 'single' | 'all'

  function filteredItems() {
    return activeCat === 'all' ? DISTINCTION_ITEMS : DISTINCTION_ITEMS.filter(item => item.cat === activeCat);
  }

  function renderItemBlock(item) {
    return `
      <article class="d4r-dist-panel" data-dist-id="${item.id}">
        <div class="d4r-dist-head">
          <span class="d4r-dist-cat d4r-cat-${item.cat}">${esc(item.catLabel)}</span>
          <h5 class="d4r-dist-title">${item.num}. ${esc(item.title)}</h5>
          <p class="d4r-dist-purpose">${item.purpose}</p>
        </div>
        <div class="d4r-dist-visual">${item.visual}</div>
        <dl class="d4r-dist-meta">
          <div><dt>ตัวอย่างการใช้งาน (Practical Example)</dt><dd>${item.example}</dd></div>
          <div><dt>ข้อจำกัดและเงื่อนไขสำคัญ (Qualification)</dt><dd>${item.qualification}</dd></div>
          <div class="d4r-dist-key"><dt>จุดแยกสำคัญ (Key Distinction)</dt><dd><strong>${item.keyDistinction}</strong></dd></div>
        </dl>
      </article>`;
  }

  function render() {
    const items = filteredItems();
    if (!items.some(i => i.id === activeId)) activeId = items[0].id;
    const current = items.find(i => i.id === activeId) || items[0];

    host.innerHTML = `
      <div class="d4r-widget-head">
        <div>
          <p class="d4r-eyebrow" lang="en">Interactive Explorer · 12 Domain 4 Concept Comparisons</p>
          <h4 class="d4r-widget-title">Concept Comparison Explorer: สำรวจความแตกต่างครบทั้ง 12 คู่แนวคิด</h4>
        </div>
        <div class="d4r-mode-group" role="group" aria-label="Comparison display mode">
          <button type="button" class="d4r-btn ${viewMode === 'single' ? 'is-active' : ''}" data-d4r-view="single" aria-pressed="${viewMode === 'single'}">Focus View</button>
          <button type="button" class="d4r-btn ${viewMode === 'all' ? 'is-active' : ''}" data-d4r-view="all" aria-pressed="${viewMode === 'all'}">Show All (${items.length})</button>
        </div>
      </div>

      <div class="d4r-cat-bar" role="group" aria-label="Concept comparison categories">
        ${DISTINCTION_CATEGORIES.map(c => `
          <button type="button" class="d4r-tab ${activeCat === c.id ? 'is-active' : ''}" data-d4r-cat="${c.id}" aria-pressed="${activeCat === c.id}">${esc(c.label)}</button>
        `).join('')}
      </div>

      ${viewMode === 'single' ? `
        <div class="d4r-selector-list" role="group" aria-label="Select concept comparison">
          ${items.map(item => `
            <button type="button" class="d4r-pill-btn ${item.id === current.id ? 'is-active' : ''}" data-d4r-item="${item.id}" aria-pressed="${item.id === current.id}">
              <span class="d4r-pill-num">${item.num}</span>
              <span>${esc(item.title)}</span>
            </button>
          `).join('')}
        </div>
        <div aria-live="polite">${renderItemBlock(current)}</div>
      ` : `
        <div class="d4r-dist-stack" aria-live="polite">${items.map(renderItemBlock).join('')}</div>
      `}`;

    host.querySelectorAll('[data-d4r-cat]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => {
        activeCat = btn.dataset.d4rCat;
        render();
      }));
    });
    host.querySelectorAll('[data-d4r-item]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => {
        activeId = btn.dataset.d4rItem;
        render();
      }));
    });
    host.querySelectorAll('[data-d4r-view]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => {
        viewMode = btn.dataset.d4rView;
        render();
      }));
    });
  }

  render();
}

/* ==========================================================================
   2. Cloud Shared Responsibility Matrix Explorer (Section 9)
   ========================================================================== */
const CLOUD_LAYERS = [
  {
    key: 'data',
    label: 'Data Classification & Access Policies',
    th: 'การจัดชั้นข้อมูล สิทธิ์การเข้าถึง และการตั้งค่าบัญชีที่ลูกค้าควบคุม',
    iaas: { owner: 'shared', text: 'Customer (Policy / Data) · CSP (Underlying IAM / Storage Service)' },
    paas: { owner: 'shared', text: 'Customer (Policy / Data) · CSP (Underlying IAM / Storage Service)' },
    saas: { owner: 'shared', text: 'Customer (Policy / Data / Sharing) · CSP (Managed Service Platform)' },
    faas: { owner: 'shared', text: 'Customer (Data / Secrets / IAM Roles) · CSP (Underlying Service)' }
  },
  {
    key: 'app',
    label: 'Application or Function Code',
    th: 'ซอร์สโค้ดแอปพลิเคชัน ฟังก์ชัน และไลบรารีที่ลูกค้านำมาใช้งาน',
    iaas: { owner: 'customer', text: 'Customer' },
    paas: { owner: 'customer', text: 'Customer' },
    saas: { owner: 'csp', text: 'CSP (App Code) · Customer (App Settings)' },
    faas: { owner: 'customer', text: 'Customer (Function Code, Dependencies & Triggers)' }
  },
  {
    key: 'runtime',
    label: 'Runtime & Middleware',
    th: 'สภาพแวดล้อมรันไทม์ ไลบรารีพื้นฐานของแพลตฟอร์ม และมิดเดิลแวร์',
    iaas: { owner: 'customer', text: 'Customer' },
    paas: { owner: 'shared', text: 'CSP (Managed Runtime) · Customer (Version / Config Selection)' },
    saas: { owner: 'csp', text: 'CSP' },
    faas: { owner: 'shared', text: 'CSP (Managed Runtime) · Customer (Supported Runtime Version)' }
  },
  {
    key: 'os',
    label: 'Guest Operating System',
    th: 'ระบบปฏิบัติการของเครื่องเสมือนและการติดตั้ง OS Security Patches',
    iaas: { owner: 'customer', text: 'Customer (OS & Patching)' },
    paas: { owner: 'csp', text: 'CSP' },
    saas: { owner: 'csp', text: 'CSP' },
    faas: { owner: 'csp', text: 'CSP' }
  },
  {
    key: 'virt',
    label: 'Virtualization / Hypervisor',
    th: 'ชั้นเวอร์ชวลไลเซชันและการแยกผู้เช่าหลายราย (Multi-Tenancy Isolation)',
    iaas: { owner: 'csp', text: 'CSP' },
    paas: { owner: 'csp', text: 'CSP' },
    saas: { owner: 'csp', text: 'CSP' },
    faas: { owner: 'csp', text: 'CSP' }
  },
  {
    key: 'net',
    label: 'Physical Network',
    th: 'เครือข่ายแกนหลัก สวิตช์ เราเตอร์ และสายสัญญาณของศูนย์ข้อมูลคลาวด์',
    iaas: { owner: 'csp', text: 'CSP (Physical) · Customer (VPC/SG/NACL Config)' },
    paas: { owner: 'csp', text: 'CSP (Physical) · Customer (App Endpoint/Access Rules)' },
    saas: { owner: 'csp', text: 'CSP' },
    faas: { owner: 'csp', text: 'CSP (Physical) · Customer (VPC/Trigger Exposure Config)' }
  },
  {
    key: 'phys',
    label: 'Physical Infrastructure & Facilities',
    th: 'อาคารศูนย์ข้อมูล ระบบไฟฟ้า ระบบปรับอากาศ และฮาร์ดแวร์กายภาพ',
    iaas: { owner: 'csp', text: 'CSP' },
    paas: { owner: 'csp', text: 'CSP' },
    saas: { owner: 'csp', text: 'CSP' },
    faas: { owner: 'csp', text: 'CSP' }
  }
];

const CLOUD_MODEL_DETAILS = {
  iaas: {
    name: 'IaaS (Infrastructure as a Service)',
    summary: 'ลูกค้าควบคุมระดับสูงสุดเหนือโครงสร้างพื้นฐานเสมือน เช่น Amazon EC2 หรือ Azure VMs โดยต้องติดตั้งแพตช์ระบบปฏิบัติการ (Guest OS) ตั้งค่าไฟร์วอลล์เครือข่าย (SG/NACL) และดูแลแอปพลิเคชันกับข้อมูลเอง',
    customerScope: 'Data & IAM Policies, Application Code, Runtime/Middleware, Guest OS & Patching, Virtual Network Rules',
    cspScope: 'Physical Facilities, Physical Hardware/Network, Hypervisor, Underlying Cloud Services',
    trap: 'ความผิดพลาดที่พบบ่อย: ปล่อย Guest OS บน IaaS ไม่ได้อัปเดตแพตช์โดยเข้าใจผิดว่า CSP แพตช์ให้ทั้งหมด'
  },
  paas: {
    name: 'PaaS (Platform as a Service)',
    summary: 'ผู้ให้บริการดูแลโครงสร้างพื้นฐาน ระบบปฏิบัติการ และแพลตฟอร์มรันไทม์พื้นฐานให้ เพื่อให้ทีมพัฒนาโฟกัสที่ซอร์สโค้ดและข้อมูล ทั้งนี้บางบริการยังให้ลูกค้าเลือกเวอร์ชันรันไทม์และตั้งค่ารอบอัปเดต',
    customerScope: 'Application Code (ป้องกัน SQLi/XSS), Data Classification, IAM/Access Policies, Service-Supported Configuration',
    cspScope: 'Physical Infrastructure, Virtualization, Managed Host/Guest OS Patching, Core Managed Runtime',
    trap: 'ความผิดพลาดที่พบบ่อย: คิดว่า PaaS ช่วยแก้ช่องโหว่ในซอร์สโค้ดของลูกค้า (เช่น SQL Injection) ให้โดยอัตโนมัติ'
  },
  saas: {
    name: 'SaaS (Software as a Service)',
    summary: 'ผู้ให้บริการดูแลตั้งแต่ศูนย์ข้อมูลจนถึงตัวซอฟต์แวร์แอปพลิเคชันสำเร็จรูป (เช่น Microsoft 365, Google Workspace) แต่ลูกค้ายังคงมีหน้าที่สำคัญในการจัดชั้นข้อมูล จัดการบัญชีผู้ใช้ MFA และตรวจสอบสิทธิ์แชร์ไฟล์',
    customerScope: 'Data Classification, Sharing Permissions, User Lifecycle & MFA Policies, Tenant Configuration Settings',
    cspScope: 'Physical Infrastructure, Virtualization, OS, Runtime, Application Code & Platform Availability',
    trap: 'ความผิดพลาดที่พบบ่อย: เข้าใจว่าใช้ SaaS แล้วลูกค้าไม่มีหน้าที่ด้านความมั่นคงปลอดภัย — การตั้งค่าโฟลเดอร์เป็น Public Accessible เป็นความรับผิดชอบของลูกค้า'
  },
  faas: {
    name: 'FaaS / Serverless (Function as a Service)',
    summary: 'ลูกค้าส่งโค้ดฟังก์ชันที่ทำงานตามเหตุการณ์ (เช่น AWS Lambda, Azure Functions) โดย CSP ดูแลเซิร์ฟเวอร์และ OS เบื้องหลัง แต่ลูกค้าไม่ได้รับผิดชอบแค่ตัวโค้ดฟังก์ชันเท่านั้น',
    customerScope: 'Function Code, Third-Party Dependencies/Libraries, Least-Privilege IAM Execution Roles, Event Triggers & API Exposure, Secrets & Data',
    cspScope: 'Physical Infrastructure, Virtualization, Underlying Host OS & Patching, Serverless Execution Engine',
    trap: 'ความผิดพลาดที่พบบ่อย: เชื่อว่าลูกค้า FaaS รับผิดชอบเฉพาะโค้ดอย่างเดียว โดยละเลยการกำหนดสิทธิ์ IAM Role ให้แคบที่สุดและการจัดการ Secrets/Dependencies'
  }
};

function mountCloudResponsibility(content, listen) {
  const host = content.querySelector('[data-re-interactive="d4r-cloud-responsibility"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  let mode = 'matrix'; // 'matrix' | 'model'
  let selectedModel = 'iaas';

  function badgeClass(owner) {
    if (owner === 'customer') return 'd4r-own-cust';
    if (owner === 'csp') return 'd4r-own-csp';
    return 'd4r-own-shared';
  }

  function ownerLabel(owner) {
    if (owner === 'customer') return 'Customer';
    if (owner === 'csp') return 'CSP';
    return 'Shared / Context';
  }

  function render() {
    const model = CLOUD_MODEL_DETAILS[selectedModel];
    host.innerHTML = `
      <div class="d4r-widget-head">
        <div>
          <p class="d4r-eyebrow" lang="en">Cloud Responsibility Explorer · Security OF vs. IN the Cloud</p>
          <h4 class="d4r-widget-title">เมทริกซ์ความรับผิดชอบร่วม (IaaS · PaaS · SaaS · FaaS)</h4>
        </div>
        <div class="d4r-mode-group" role="group" aria-label="Responsibility view mode">
          <button type="button" class="d4r-btn ${mode === 'matrix' ? 'is-active' : ''}" data-d4r-cloud-mode="matrix" aria-pressed="${mode === 'matrix'}">All 4 Models Matrix</button>
          <button type="button" class="d4r-btn ${mode === 'model' ? 'is-active' : ''}" data-d4r-cloud-mode="model" aria-pressed="${mode === 'model'}">Inspect Single Model</button>
        </div>
      </div>

      <div class="d4r-legend-row" aria-label="Responsibility ownership legend">
        <span class="d4r-leg-item"><span class="d4r-dot d4r-own-cust"></span><strong>Customer</strong> (Security IN the Cloud)</span>
        <span class="d4r-leg-item"><span class="d4r-dot d4r-own-shared"></span><strong>Shared / Service-Dependent</strong> (ระบุเงื่อนไขร่วม)</span>
        <span class="d4r-leg-item"><span class="d4r-dot d4r-own-csp"></span><strong>CSP</strong> (Security OF the Cloud)</span>
      </div>

      ${mode === 'matrix' ? `
        <div class="d4r-table-wrap" tabindex="0" role="region" aria-label="Cloud shared responsibility matrix across IaaS, PaaS, SaaS, and FaaS">
          <table class="d4r-table d4r-resp-table">
            <thead>
              <tr>
                <th>Architectural Layer</th>
                <th>IaaS</th>
                <th>PaaS</th>
                <th>SaaS</th>
                <th>FaaS</th>
              </tr>
            </thead>
            <tbody>
              ${CLOUD_LAYERS.map(layer => `
                <tr>
                  <td><strong>${esc(layer.label)}</strong><div class="d4r-cell-sub">${esc(layer.th)}</div></td>
                  ${['iaas', 'paas', 'saas', 'faas'].map(k => {
                    const cell = layer[k];
                    const lbl = ownerLabel(cell.owner);
                    const detail = cell.text === lbl ? '' : `<div class="d4r-cell-note">${esc(cell.text)}</div>`;
                    return `<td class="${badgeClass(cell.owner)}"><span class="d4r-own-tag">${lbl}</span>${detail}</td>`;
                  }).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : `
        <div class="d4r-cat-bar" role="group" aria-label="Select cloud service model">
          ${['iaas', 'paas', 'saas', 'faas'].map(k => `
            <button type="button" class="d4r-tab ${selectedModel === k ? 'is-active' : ''}" data-d4r-cloud-model="${k}" aria-pressed="${selectedModel === k}">${k.toUpperCase()}</button>
          `).join('')}
        </div>
        <div class="d4r-model-detail" aria-live="polite">
          <h5>${esc(model.name)}</h5>
          <p>${model.summary}</p>
          <div class="d4r-layer-stack">
            ${CLOUD_LAYERS.map(layer => {
              const cell = layer[selectedModel];
              const lbl = ownerLabel(cell.owner);
              const extra = cell.text === lbl ? '' : ` · ${esc(cell.text)}`;
              return `<div class="d4r-layer-row ${badgeClass(cell.owner)}">
                <div class="d4r-layer-name"><strong>${esc(layer.label)}</strong><span>${esc(layer.th)}</span></div>
                <div class="d4r-layer-owner"><strong>${lbl}</strong>${extra}</div>
              </div>`;
            }).join('')}
          </div>
          <dl class="d4r-dist-meta">
            <div><dt>Customer Scope (Security IN the Cloud)</dt><dd>${esc(model.customerScope)}</dd></div>
            <div><dt>CSP Scope (Security OF the Cloud)</dt><dd>${esc(model.cspScope)}</dd></div>
            <div class="d4r-dist-key"><dt>จุดที่มักสับสนในข้อสอบ</dt><dd>${esc(model.trap)}</dd></div>
          </dl>
        </div>
      `}
      <p class="d4r-footnote"><strong>หมายเหตุสำคัญ:</strong> ขอบเขตความรับผิดชอบจริงแตกต่างกันตามบริการ การตั้งค่า ผู้ให้บริการ และข้อตกลงสัญญา (SLA / Shared Responsibility Documentation) ลูกค้ายังคงมีหน้าที่ด้านข้อมูลและการตั้งค่าสิทธิ์ที่ตนควบคุมในทุกโมเดล</p>`;

    host.querySelectorAll('[data-d4r-cloud-mode]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => {
        mode = btn.dataset.d4rCloudMode;
        render();
      }));
    });
    host.querySelectorAll('[data-d4r-cloud-model]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => {
        selectedModel = btn.dataset.d4rCloudModel;
        render();
      }));
    });
  }

  render();
}

/* ==========================================================================
   3. AWS Security Group vs. Network ACL Traffic Lab (Section 11)
   ========================================================================== */
function mountAwsTrafficLab(content, listen) {
  const host = content.querySelector('[data-re-interactive="d4r-aws-traffic-lab"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  let control = 'sg'; // 'sg' | 'nacl'
  let inboundAllow = true;
  let outboundAllow = false;
  let simulated = false;

  function evaluate() {
    if (!inboundAllow) {
      return {
        kind: 'deny-in',
        reqAllowed: false,
        resAllowed: false,
        headline: '✕ INBOUND BLOCKED — คำขอ HTTPS (TCP 443) ถูกปฏิเสธก่อนถึง EC2',
        detail: control === 'sg'
          ? 'Security Group ไม่มีกฎอนุญาต Inbound TCP 443 คำขอจึงถูกปฏิเสธที่ขอบเขต Network Interface (ENI) ของ EC2 และไม่มีการสร้างทราฟฟิกตอบกลับจากเซิร์ฟเวอร์'
          : 'Network ACL ปฏิเสธ Inbound TCP 443 ที่ขอบเขต Subnet ก่อนที่แพ็กเก็ตจะเข้าไปถึง EC2 Instance จึงไม่มีการสร้างทราฟฟิกตอบกลับ (ทั้งนี้ไม่ว่า Outbound Rule จะอนุญาตหรือไม่ก็ตาม)'
      };
    }
    if (control === 'sg') {
      return {
        kind: 'allow-both',
        reqAllowed: true,
        resAllowed: true,
        headline: '✓ REQUEST & RETURN RESPONSE PERMITTED (Stateful Security Group)',
        detail: outboundAllow
          ? 'Inbound TCP 443 ผ่านเข้าสู่ EC2 และมีกฎ Outbound เปิดไว้ด้วย — ทราฟฟิกตอบกลับของเซสชัน HTTPS นี้ผ่านออกได้อย่างราบรื่น'
          : 'Inbound TCP 443 ผ่านเข้าสู่ EC2 และเนื่องจาก AWS Security Group เป็น <strong>Stateful</strong> ระบบจึงติดตามสถานะการเชื่อมต่อและอนุญาตทราฟฟิกตอบกลับ (Return Traffic) ของเซสชันนี้โดยอัตโนมัติ แม้ไม่ได้เปิดกฎ Outbound แยกไว้ — <em>สำคัญ: การอนุญาต Return Traffic นี้ไม่เท่ากับการอนุญาตให้ EC2 เปิดการเชื่อมต่อขาออกใหม่ที่ไม่เกี่ยวข้อง</em>'
      };
    }
    if (!outboundAllow) {
      return {
        kind: 'deny-out',
        reqAllowed: true,
        resAllowed: false,
        headline: '! INBOUND ALLOWED, OUTBOUND RESPONSE BLOCKED (Stateless Network ACL)',
        detail: 'Network ACL อนุญาต Inbound TCP 443 ให้เข้าถึง EC2 ได้ แต่เนื่องจาก NACL เป็น <strong>Stateless</strong> จึงไม่จดจำสถานะเซสชัน เมื่อ EC2 ส่งแพ็กเก็ตตอบกลับออกไปยัง Ephemeral Port ของไคลเอนต์และไม่มีกฎ Outbound รองรับ แพ็กเก็ตตอบกลับจึงถูก <strong>บล็อกที่ขอบเขต Subnet</strong>'
      };
    }
    return {
      kind: 'allow-both',
      reqAllowed: true,
      resAllowed: true,
      headline: '✓ REQUEST & EXPLICIT OUTBOUND RESPONSE PERMITTED (Stateless Network ACL)',
      detail: 'Network ACL ตรวจแยกทั้งสองทิศทาง: กฎ Inbound อนุญาต TCP 443 เข้าสู่ Subnet และกฎ Outbound อนุญาต Ephemeral Ports (เช่น TCP 1024–65535) สำหรับแพ็กเก็ตตอบกลับ การสื่อสาร HTTPS จึงครบวงจร'
    };
  }

  function renderSvg(outcome) {
    const isSg = control === 'sg';
    const naclStroke = !isSg ? 'var(--d4r-teal)' : 'var(--d4r-slate)';
    const sgStroke = isSg ? 'var(--d4r-teal)' : 'var(--d4r-slate)';

    let flowSvg = '';
    if (simulated && outcome) {
      if (outcome.kind === 'deny-in') {
        const stopX = isSg ? 446 : 240;
        const badgeCx = isSg ? 336 : 318;
        flowSvg = `
          <line x1="142" y1="102" x2="${stopX}" y2="102" stroke="var(--d4r-red)" stroke-width="2.6" stroke-dasharray="6 4"/>
          <line x1="${stopX}" y1="91" x2="${stopX}" y2="113" stroke="var(--d4r-red)" stroke-width="3"/>
          <rect x="${badgeCx - 66}" y="54" width="132" height="24" rx="5" fill="var(--d4r-surface)" stroke="none"/>
          <rect x="${badgeCx - 66}" y="54" width="132" height="24" rx="5" fill="var(--d4r-red-bg)" stroke="var(--d4r-red)" stroke-width="1.3"/>
          <text x="${badgeCx}" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--d4r-red)">✕ INBOUND DENIED</text>
          <text x="340" y="205" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">No response generated because inbound request never reached EC2</text>`;
      } else if (outcome.kind === 'deny-out') {
        flowSvg = `
          <line x1="142" y1="84" x2="486" y2="84" stroke="var(--d4r-green)" stroke-width="2.6"/>
          ${arrowHead(492, 84, 'right', 'var(--d4r-green)')}
          <rect x="260" y="54" width="144" height="22" rx="5" fill="var(--d4r-surface)" stroke="none"/>
          <rect x="260" y="54" width="144" height="22" rx="5" fill="var(--d4r-green-bg)" stroke="var(--d4r-green)" stroke-width="1.3"/>
          <text x="332" y="69" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--d4r-green)">✓ Request (TCP 443)</text>

          <line x1="494" y1="142" x2="246" y2="142" stroke="var(--d4r-red)" stroke-width="2.6" stroke-dasharray="6 4"/>
          <line x1="246" y1="131" x2="246" y2="153" stroke="var(--d4r-red)" stroke-width="3"/>
          <rect x="256" y="152" width="186" height="24" rx="5" fill="var(--d4r-surface)" stroke="none"/>
          <rect x="256" y="152" width="186" height="24" rx="5" fill="var(--d4r-red-bg)" stroke="var(--d4r-red)" stroke-width="1.3"/>
          <text x="349" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--d4r-red)">✕ Response Blocked at NACL</text>`;
      } else {
        flowSvg = `
          <line x1="142" y1="84" x2="486" y2="84" stroke="var(--d4r-green)" stroke-width="2.6"/>
          ${arrowHead(492, 84, 'right', 'var(--d4r-green)')}
          <rect x="260" y="54" width="144" height="22" rx="5" fill="var(--d4r-surface)" stroke="none"/>
          <rect x="260" y="54" width="144" height="22" rx="5" fill="var(--d4r-green-bg)" stroke="var(--d4r-green)" stroke-width="1.3"/>
          <text x="332" y="69" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--d4r-green)">✓ Request (TCP 443)</text>

          <line x1="494" y1="142" x2="150" y2="142" stroke="var(--d4r-green)" stroke-width="2.6"/>
          ${arrowHead(144, 142, 'left', 'var(--d4r-green)')}
          <rect x="234" y="152" width="214" height="24" rx="5" fill="var(--d4r-surface)" stroke="none"/>
          <rect x="234" y="152" width="214" height="24" rx="5" fill="var(--d4r-green-bg)" stroke="var(--d4r-green)" stroke-width="1.3"/>
          <text x="341" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--d4r-green)">✓ ${isSg ? 'Stateful Return Permitted' : 'Outbound Ephemeral Permitted'}</text>`;
      }
    }

    return `
      <div class="d4r-svg-scroll" tabindex="0" role="region" aria-label="AWS Security Group versus Network ACL traffic path diagram">
        <svg viewBox="0 0 680 212" role="img" aria-label="AWS VPC traffic diagram showing External Client, Subnet boundary with Network ACL, and EC2 network interface with Security Group">
          <rect x="16" y="66" width="126" height="92" rx="8" fill="var(--d4r-slate-bg)" stroke="var(--d4r-slate)" stroke-width="1.5"/>
          <text x="79" y="102" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">External Client</text>
          <text x="79" y="121" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">198.51.100.24</text>
          <text x="79" y="138" text-anchor="middle" font-size="11" fill="var(--text-dim)">HTTPS Client</text>

          <rect x="228" y="16" width="436" height="176" rx="10" fill="var(--d4r-purple-bg)" stroke="${naclStroke}" stroke-width="${!isSg ? '2.2' : '1.4'}" stroke-dasharray="6 4"/>
          <text x="244" y="36" font-size="12.5" font-weight="700" fill="${naclStroke}">AWS VPC Subnet · Network ACL (${!isSg ? 'Active · Stateless' : 'Assumed Open'})</text>

          <rect x="220" y="70" width="18" height="86" rx="4" fill="${!isSg ? 'var(--d4r-teal)' : 'var(--d4r-slate)'}"/>

          <rect x="448" y="48" width="198" height="128" rx="9" fill="var(--d4r-surface)" stroke="${sgStroke}" stroke-width="${isSg ? '2.2' : '1.4'}"/>
          <text x="547" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="${sgStroke}">Security Group (${isSg ? 'Active · Stateful' : 'Assumed Open'})</text>

          <rect x="494" y="80" width="134" height="82" rx="7" fill="var(--d4r-blue-bg)" stroke="var(--d4r-blue)" stroke-width="1.5"/>
          <text x="561" y="109" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">EC2 / ENI</text>
          <text x="561" y="127" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">192.0.2.40</text>
          <text x="561" y="144" text-anchor="middle" font-size="11" fill="var(--text-dim)">Web Server :443</text>

          ${flowSvg}
        </svg>
      </div>`;
  }

  function render() {
    const outcome = simulated ? evaluate() : null;
    const resClass = !outcome ? 'd4r-res-pending' : outcome.kind === 'allow-both' ? 'd4r-res-allow' : outcome.kind === 'deny-out' ? 'd4r-res-warn' : 'd4r-res-deny';

    host.innerHTML = `
      <div class="d4r-widget-head">
        <div>
          <p class="d4r-eyebrow" lang="en">Interactive Lab · Stateful vs. Stateless Cloud Filtering (RFC 5737)</p>
          <h4 class="d4r-widget-title">AWS Security Group vs. Network ACL Traffic Lab</h4>
        </div>
        <div class="d4r-actions">
          <button type="button" class="d4r-btn d4r-btn-primary" data-d4r-aws-run>Simulate Connection</button>
          <button type="button" class="d4r-btn" data-d4r-aws-reset>Reset</button>
        </div>
      </div>

      <div class="d4r-controls-grid">
        <div class="d4r-control-box">
          <span class="d4r-control-label">1. Active Control Under Test</span>
          <div class="d4r-btn-row" role="group" aria-label="Select AWS control type">
            <button type="button" class="d4r-btn ${control === 'sg' ? 'is-active' : ''}" data-d4r-aws-ctrl="sg" aria-pressed="${control === 'sg'}">Security Group (Stateful)</button>
            <button type="button" class="d4r-btn ${control === 'nacl' ? 'is-active' : ''}" data-d4r-aws-ctrl="nacl" aria-pressed="${control === 'nacl'}">Network ACL (Stateless)</button>
          </div>
        </div>
        <div class="d4r-control-box">
          <span class="d4r-control-label">2. Inbound HTTPS (TCP 443)</span>
          <div class="d4r-btn-row" role="group" aria-label="Configure inbound HTTPS rule">
            <button type="button" class="d4r-btn ${inboundAllow ? 'is-active' : ''}" data-d4r-aws-in="allow" aria-pressed="${inboundAllow}">Allow Inbound 443</button>
            <button type="button" class="d4r-btn ${!inboundAllow ? 'is-active' : ''}" data-d4r-aws-in="deny" aria-pressed="${!inboundAllow}">Deny Inbound 443</button>
          </div>
        </div>
        <div class="d4r-control-box">
          <span class="d4r-control-label">3. Explicit Outbound Response Rule (Ephemeral)</span>
          <div class="d4r-btn-row" role="group" aria-label="Configure explicit outbound response rule">
            <button type="button" class="d4r-btn ${!outboundAllow ? 'is-active' : ''}" data-d4r-aws-out="no" aria-pressed="${!outboundAllow}">No Outbound Rule</button>
            <button type="button" class="d4r-btn ${outboundAllow ? 'is-active' : ''}" data-d4r-aws-out="yes" aria-pressed="${outboundAllow}">Allow Outbound Ephemeral</button>
          </div>
        </div>
      </div>

      ${renderSvg(outcome)}

      <div class="d4r-result ${resClass}" aria-live="polite">
        ${!outcome
          ? `<strong>พร้อมจำลองการเชื่อมต่อ (Pending Simulation)</strong><p>เลือก Control Type, กฎ Inbound HTTPS 443 และกฎ Outbound Response แล้วกด <strong>Simulate Connection</strong> เพื่อเทียบพฤติกรรม Stateful กับ Stateless</p>`
          : `<strong>${outcome.headline}</strong><p>${outcome.detail}</p>`}
      </div>
      <p class="d4r-footnote"><strong>สมมติฐานของแบบจำลอง:</strong> แบบจำลองอย่างง่ายนี้สมมติว่าองค์ประกอบเครือข่ายอื่น (Route Table, IGW และกฎของอีกชั้นควบคุมที่ไม่ได้เลือกทดสอบ) อนุญาตทราฟฟิกปกติ และไม่เชื่อมต่อ API คลาวด์จริง — Security Group รองรับเฉพาะ Allow rules ส่วน Network ACL รองรับทั้ง Allow และ Explicit Deny</p>`;

    host.querySelectorAll('[data-d4r-aws-ctrl]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => {
        control = btn.dataset.d4rAwsCtrl;
        simulated = false;
        render();
      }));
    });
    host.querySelectorAll('[data-d4r-aws-in]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => {
        inboundAllow = btn.dataset.d4rAwsIn === 'allow';
        simulated = false;
        render();
      }));
    });
    host.querySelectorAll('[data-d4r-aws-out]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => {
        outboundAllow = btn.dataset.d4rAwsOut === 'yes';
        simulated = false;
        render();
      }));
    });
    listen(host.querySelector('[data-d4r-aws-run]'), 'click', () => withFocusRestored(host, () => {
      simulated = true;
      render();
    }));
    listen(host.querySelector('[data-d4r-aws-reset]'), 'click', () => withFocusRestored(host, () => {
      control = 'sg';
      inboundAllow = true;
      outboundAllow = false;
      simulated = false;
      render();
    }));
  }

  render();
}

/* ==========================================================================
   4. Exam Traps Explorer — All 16 Source Entries (Section 12)
   ========================================================================== */
const EXAM_TRAPS = [
  {
    id: 1, cat: '4.3', title: 'Customer responsibilities across cloud service models',
    trap: 'เข้าใจผิดว่าเมื่อย้ายระบบขึ้นคลาวด์ (โดยเฉพาะ SaaS) แล้วผู้ให้บริการจะรับผิดชอบเรื่องข้อมูลและสิทธิ์ผู้ใช้ทั้งหมดแทนลูกค้า',
    correct: 'ลูกค้ายังคงรับผิดชอบการจัดชั้นข้อมูล (Data & Information) และการตัดสินใจกำหนดสิทธิ์/บัญชีที่ตนควบคุม (Identity & Access Management) ในทุกโมเดล (IaaS, PaaS, SaaS, FaaS)',
    qual: 'ผู้ให้บริการยังคงมีหน้าที่ดูแลความมั่นคงของโครงสร้างบริการ Storage และระบบ IAM ที่ตนบริหาร ขอบเขตจริงขึ้นกับบริการและสัญญา',
    guidance: 'อ่านบริบทให้ชัดว่าความผิดพลาดเกิดจากการตั้งค่าสิทธิ์/ข้อมูลฝั่งลูกค้า หรือเกิดจากโครงสร้างพื้นฐาน/ซอฟต์แวร์ของผู้ให้บริการ'
  },
  {
    id: 2, cat: '4.3', title: 'IaaS guest OS patching',
    trap: 'คิดว่าผู้ให้บริการคลาวด์เป็นผู้ติดตั้ง Security Patch ให้ระบบปฏิบัติการบน Virtual Machine ในโมเดล IaaS',
    correct: 'ภายใต้โมเดล IaaS การติดตั้งและอัปเดต Security Patch ของระบบปฏิบัติการภายในเครื่องเสมือน (Guest OS) เป็นหน้าที่ของลูกค้า (Customer)',
    qual: 'ผู้ให้บริการดูแลเฉพาะฮาร์ดแวร์และ Hypervisor เบื้องล่าง เว้นแต่ลูกค้าจะใช้บริการจัดการเสริมเพิ่มเติมตามข้อตกลงแยกต่างหาก',
    guidance: 'เมื่อโจทย์ระบุเช่า VM / Compute Instance แบบ IaaS และพบช่องโหว่ใน Guest OS ให้พิจารณาหน้าที่ของลูกค้าเป็นหลัก'
  },
  {
    id: 3, cat: '4.3', title: 'PaaS and SaaS managed OS patching',
    trap: 'เข้าใจว่าลูกค้าต้องล็อกอินเข้าไปแพตช์ระบบปฏิบัติการของเซิร์ฟเวอร์ในโมเดล PaaS หรือ SaaS เอง',
    correct: 'ในโมเดล PaaS และ SaaS การดูแลและแพตช์ระบบปฏิบัติการที่ผู้ให้บริการบริหารจัดการ (Managed OS) เป็นหน้าที่ของ Cloud Service Provider (CSP)',
    qual: 'ใน PaaS บางบริการ ลูกค้าอาจยังต้องเลือกเวอร์ชันแพลตฟอร์มที่ยังรองรับหรืออนุมัติช่วงเวลาอัปเดต และลูกค้ายังคงรับผิดชอบโค้ดแอปพลิเคชันและข้อมูล',
    guidance: 'แยกให้ชัดระหว่าง "ช่องโหว่ในระบบปฏิบัติการเบื้องหลัง (CSP)" กับ "ช่องโหว่ในโค้ดแอปพลิเคชันหรือการตั้งค่าสิทธิ์ (Customer)"'
  },
  {
    id: 4, cat: '4.2', title: 'Public-facing services and DMZ',
    trap: 'นำเว็บเซิร์ฟเวอร์หรือบริการที่เปิดสู่สาธารณะไปวางปะปนในเครือข่ายภายในโดยตรงเพื่อความสะดวก',
    correct: 'บริการที่ต้องรับการเชื่อมต่อจากภายนอก (เช่น Public Web Server, Mail Gateway, Public DNS) ควรวางไว้ใน DMZ (Demilitarized Zone) เพื่อแยกพื้นผิวโจมตีออกจากเครือข่ายภายใน',
    qual: 'การวางใน DMZ เพียงอย่างเดียวไม่ได้แยกขาดอัตโนมัติ ต้องกำหนดนโยบายไฟร์วอลล์ระหว่าง DMZ กับเครือข่ายภายในแบบเข้มงวดร่วมด้วย',
    guidance: 'พิจารณาความจำเป็นในการเปิดรับผู้ใช้ภายนอกควบคู่การจำกัดผลกระทบหากเซิร์ฟเวอร์หน้าด่านถูกเจาะ'
  },
  {
    id: 5, cat: '4.2', title: 'Sensitive resources and DMZ placement',
    trap: 'วางฐานข้อมูลภายใน (Internal Database) หรือ Active Directory Domain Controller ไว้ใน DMZ เพื่อให้เว็บเซิร์ฟเวอร์เรียกใช้ง่าย',
    correct: 'ไม่ควรนำทรัพยากรความลับสูงอย่าง Internal Database หรือ Active Directory / Domain Controller ไปวางใน DMZ เพราะ DMZ มีความเสี่ยงถูกโจมตีจากอินเทอร์เน็ตสูงกว่าเครือข่ายภายใน',
    qual: 'หากเว็บใน DMZ ต้องดึงข้อมูลบางส่วน ควรส่งผ่าน API หรือเส้นทางที่จำกัดพอร์ตและยืนยันตัวตนชัดเจนผ่าน Internal Firewall',
    guidance: 'ประเมินว่าสินทรัพย์ใดไม่ควรเปิดรับความเสี่ยงจากโซนหน้าด่านและควรถูกแยกไว้ในโซนภายในหรือ Restricted Zone'
  },
  {
    id: 6, cat: '4.2', title: 'Segmentation and blast radius reduction',
    trap: 'ปล่อยให้ทุกแผนกและเซิร์ฟเวอร์อยู่ใน Flat Network เดียวกัน หรือคิดว่าการแบ่งชื่อ VLAN อย่างเดียวช่วยหยุดการแพร่กระจายได้แน่นอน',
    correct: 'Network Segmentation (หรือ Micro-Segmentation ในระดับเวิร์กโหลด) ที่มีการบังคับใช้นโยบายผ่าน Firewall/ACL ช่วยจำกัดเส้นทางที่ไม่ได้รับอนุญาต ลด Lateral Movement และลดขอบเขตความเสียหาย (Blast Radius)',
    qual: 'ประสิทธิผลขึ้นกับการบังคับใช้และทดสอบกฎ เส้นทางที่ยังเปิดไว้เพื่อธุรกิจอาจยังคงถูกนำไปใช้ได้ และความสามารถในการเข้าถึงไม่ได้แปลว่าถูกเจาะทุกเครื่องแล้ว',
    guidance: 'มองหาความต้องการจำกัดขอบเขตความเสียหายเมื่อเกิดการบุกรุกในเครือข่ายหนึ่งส่วน พร้อมตรวจสอบว่ามีการบังคับใช้นโยบายจริง'
  },
  {
    id: 7, cat: '4.2', title: 'Micro-Segmentation and East-West Traffic',
    trap: 'คิดว่า Perimeter Firewall ที่ขอบเขตภายนอกเพียงพอที่จะควบคุมการสื่อสารระหว่างเซิร์ฟเวอร์ภายในศูนย์ข้อมูล',
    correct: 'Micro-Segmentation ใช้ควบคุมทราฟฟิกในแนวราบ (East-West Traffic) ระหว่างเวิร์กโหลดหรือเซิร์ฟเวอร์แต่ละเครื่อง แม้จะอยู่ในซับเน็ตเดียวกัน',
    qual: 'ช่วยลดความเสี่ยง Lateral Movement ภายในได้เมื่อบำรุงรักษานโยบายถูกต้อง แต่ไม่รับประกันการป้องกันทั้งหมดหากช่องโหว่อยู่บนพอร์ตที่อนุญาตไว้',
    guidance: 'สังเกตบริบทการควบคุมระหว่างเวิร์กโหลดต่อเวิร์กโหลด (เช่น Web Tier ห้ามคุยตรงกับ DB Tier) แทนการกั้นแค่ขอบเขตภายนอก'
  },
  {
    id: 8, cat: '4.1', title: 'Switches and collision domains',
    trap: 'จำสับสนว่า Layer 2 Switch ไม่สามารถแยก Broadcast Domain ได้ในทุกกรณี หรือไม่เข้าใจบริบทของ Collision Domain',
    correct: 'Layer 2 Switch แยกแต่ละพอร์ตออกเป็น Collision Domain อิสระ (ต่างจาก Hub ที่แชร์ร่วมกัน 1 Domain) และโดยค่าเริ่มต้นทุกพอร์ตอยู่ใน Broadcast Domain เดียวกัน',
    qual: 'Layer 2 Switch สามารถแยก Broadcast Domain ได้เมื่อกำหนดค่า VLAN (IEEE 802.1Q) และในลิงก์ Full-Duplex Ethernet สมัยใหม่การชนกันของสัญญาณแบบ Shared Media แทบไม่เกิดขึ้น',
    guidance: 'พิจารณาความแตกต่างระหว่างพฤติกรรมค่าเริ่มต้นของสวิตช์กับการแยก Broadcast Domain ด้วย VLAN หรือ Router'
  },
  {
    id: 9, cat: '4.1', title: 'Routers and broadcast domains',
    trap: 'สับสนระหว่างบทบาทของ Switch ปกติกับ Router ในการกั้นทราฟฟิก Broadcast ข้ามเครือข่ายย่อย',
    correct: 'Router (Layer 3) แยก Broadcast Domain ออกจากกันในแต่ละอินเทอร์เฟซโดยไม่ส่งต่อ Broadcast ข้ามเครือข่ายตามค่าเริ่มต้น และทำหน้าที่จัดเส้นทางตาม IP Address',
    qual: 'นอกจาก Router แล้ว Layer 3 Switch และการแบ่ง VLAN บนสวิตช์ก็สามารถแยก Broadcast Domain ได้เช่นกัน',
    guidance: 'เมื่อโจทย์เน้นการเชื่อมต่อและจัดเส้นทางระหว่างเครือข่าย IP ต่างวงพร้อมกั้น Broadcast Domain ให้พิจารณาอุปกรณ์ระดับ Layer 3'
  },
  {
    id: 10, cat: '4.1', title: 'TCP connection-oriented communication',
    trap: 'คิดว่าการใช้ TCP รับประกันว่าข้อมูลหรือธุรกรรมระดับแอปพลิเคชันจะสำเร็จครบถ้วน 100% เสมอ',
    correct: 'TCP เป็นโพรโทคอลแบบ Connection-oriented ที่ทำ 3-Way Handshake (SYN, SYN-ACK, ACK) มีการจัดลำดับและส่งซ้ำแพ็กเก็ตที่สูญหายในระดับ Transport Layer',
    qual: 'การเชื่อมต่อ TCP ยังอาจล้มเหลวหรือถูกตัดขาดได้ และไม่ได้รับประกันความสำเร็จของตรรกะธุรกรรมในระดับ Application Layer',
    guidance: 'เชื่อมโยงคำอธิบายเรื่อง 3-Way Handshake, Ordered Byte Stream และการส่งซ้ำระดับ Transport เข้ากับ TCP'
  },
  {
    id: 11, cat: '4.1', title: 'UDP connectionless communication',
    trap: 'คิดว่า UDP เร็วกว่า TCP เสมอในทุกสถานการณ์ หรือคิดว่า DNS ใช้ได้เฉพาะ UDP เท่านั้น',
    correct: 'UDP เป็นโพรโทคอลแบบ Connectionless ไม่มี Handshake และไม่มีการส่งซ้ำหรือเรียงลำดับในตัว UDP เอง จึงเหมาะกับงานที่ทนการสูญหายบางส่วนได้ เช่น VoIP, Streaming และคำถาม DNS ทั่วไป',
    qual: 'ความเร็วและ Latency จริงขึ้นกับสภาพเครือข่ายและแอปพลิเคชัน นอกจากนี้แอปสามารถสร้างความน่าเชื่อถือบน UDP เองได้ (เช่น QUIC) และ DNS ใช้ทั้ง UDP และ TCP',
    guidance: 'วิเคราะห์ว่าโจทย์เน้นลักษณะไม่สร้างเซสชันและลด Overhead ของ Header หรือเน้นการรับประกันลำดับในระดับ Transport'
  },
  {
    id: 12, cat: '4.1', title: 'WPA3-Personal and SAE',
    trap: 'สับสนว่า WPA3 ทุกโหมดใช้กลไก SAE เหมือนกัน หรือเข้าใจว่า WPA3 ใช้ PSK แบบเดิมของ WPA2',
    correct: 'WPA3-Personal ใช้กลไก Simultaneous Authentication of Equals (SAE) แทนการยืนยันตัวตนด้วย PSK แบบเดิม (4-Way Handshake ยังทำงานต่อหลัง SAE) เพื่อป้องกันการโจมตีแบบสุ่มรหัสผ่านออฟไลน์ (Offline Dictionary Attack) และให้ Forward Secrecy',
    qual: 'WPA3-Enterprise ใช้การยืนยันตัวตนผ่าน IEEE 802.1X / EAP ร่วมกับเซิร์ฟเวอร์ยืนยันตัวตน (เช่น RADIUS) ไม่ใช่ SAE',
    guidance: 'แยกให้ชัดระหว่าง WPA3-Personal (SAE ป้องกัน Offline Dictionary) กับ WPA3-Enterprise (802.1X/EAP)'
  },
  {
    id: 13, cat: '4.1', title: 'Hidden SSID and MAC filtering limitations',
    trap: 'เชื่อว่าการปิดการแพร่ชื่อ Wi-Fi (Disable SSID Broadcast) และการทำ MAC Filtering เป็นมาตรการป้องกันการดักฟังหรือการปลอมตัวที่เพียงพอ',
    correct: 'การซ่อน SSID และการกรอง MAC Address ไม่ใช่มาตรการรักษาความปลอดภัยเชิงการเข้ารหัสที่แท้จริง (Security through Obscurity) เพราะผู้โจมตีสามารถดักจับเฟรมและปลอม MAC (MAC Spoofing) ได้ง่าย',
    qual: 'อาจใช้เป็นเครื่องมือจัดระเบียบหรือลดความสนใจเบื้องต้นได้ แต่ต้องพึ่งพาการเข้ารหัสและการยืนยันตัวตนที่แข็งแรงอย่าง WPA3 เป็นหลัก',
    guidance: 'หากตัวเลือกเปรียบเทียบมาตรการป้องกัน Wi-Fi ที่อ่อนแอกับมาตรการเข้ารหัสจริง ให้ระวังกับดัก Hidden SSID และ MAC Filtering'
  },
  {
    id: 14, cat: '4.1', title: 'IDS versus IPS',
    trap: 'เข้าใจว่า Passive IDS สามารถบล็อกหรือทิ้งแพ็กเก็ตอันตรายบนสายเครือข่ายได้ด้วยตัวเองเหมือน IPS',
    correct: 'IDS (Intrusion Detection System) เน้นการตรวจจับ บันทึก และแจ้งเตือน (Detective) ขณะที่ IPS (Intrusion Prevention System) วางขวางทางเดินข้อมูลเพื่อสกัดกั้นหรือทิ้งแพ็กเก็ตอันตรายได้ทันที (Preventive)',
    qual: 'รูปแบบการติดตั้งจริงอาจปรับโหมดได้ตามผลิตภัณฑ์ (เช่น IPS ในโหมดแจ้งเตือนอย่างเดียว) แต่บทบาทเชิงแนวคิดแยกชัดเจนระหว่าง Detection กับ Inline Prevention',
    guidance: 'อ่านคำสำคัญในโจทย์ว่าต้องการเพียง "ตรวจจับและแจ้งเตือน" หรือต้องการ "สกัดกั้น/ทิ้งแพ็กเก็ตแบบเรียลไทม์"'
  },
  {
    id: 15, cat: '4.3', title: 'Hybrid Cloud',
    trap: 'เรียกทุกระบบที่มีเซิร์ฟเวอร์ On-Premises เชื่อมกับ Public Cloud ว่าเป็น Hybrid Cloud โดยไม่พิจารณาว่าเป็น Private Cloud จริงหรือไม่ หรือสับสนกับ Multi-Cloud',
    correct: 'ตาม NIST SP 800-145 Hybrid Cloud คือการเชื่อมผสานโครงสร้างพื้นฐานคลาวด์ต่างชนิดกันตั้งแต่ 2 แบบขึ้นไป (เช่น Private Cloud กับ Public Cloud) ที่ยังคงเอกเทศแต่ถ่ายโอนข้อมูลหรือเวิร์กโหลดร่วมกันได้',
    qual: 'ในภาษาการตลาดอาจรวม On-Premises แบบเดิมด้วย แต่ระบบ On-Premises ไม่ได้เป็น Private Cloud โดยอัตโนมัติ และ Hybrid Cloud สามารถใช้ร่วมกับ Multi-Cloud ได้',
    guidance: 'มองหาองค์ประกอบ "สภาพแวดล้อมต่างชนิด (Private + Public) ที่เชื่อมประสานการทำงานร่วมกัน"'
  },
  {
    id: 16, cat: '4.3', title: 'Multi-Cloud',
    trap: 'เข้าใจว่า Multi-Cloud การันตีการขจัด Vendor Lock-in ได้สมบูรณ์และทำให้การบริหารจัดการง่ายขึ้น',
    correct: 'Multi-Cloud คือการใช้บริการจากผู้ให้บริการคลาวด์หลายรายพร้อมกัน (เช่น AWS, Azure, Google Cloud) เพื่อช่วยลดการพึ่งพาผู้ให้บริการรายเดียวและเลือกใช้จุดเด่นของแต่ละเจ้า',
    qual: 'Multi-Cloud ไม่ได้การันตีว่าจะหมดปัญหา Vendor Lock-in (หากผูกกับบริการเฉพาะของแต่ละเจ้า) และมักเพิ่มความซับซ้อนด้านความมั่นคงปลอดภัย ทักษะทีม และการเฝ้าระวัง',
    guidance: 'มองหาบริบท "ใช้ผู้ให้บริการคลาวด์ตั้งแต่ 2 รายขึ้นไปพร้อมกัน" เทียบกับ Hybrid Cloud (ต่างชนิด) และ Community Cloud (กลุ่มองค์กรที่มีข้อกำหนดร่วมกัน)'
  }
];

function mountTrapsExplorer(content, listen) {
  const host = content.querySelector('[data-re-interactive="d4r-traps-explorer"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  let query = '';
  let cat = 'all';

  function renderList() {
    const q = query.trim().toLowerCase();
    const list = EXAM_TRAPS.filter(t => {
      if (cat !== 'all' && t.cat !== cat) return false;
      if (!q) return true;
      return `${t.title} ${t.trap} ${t.correct} ${t.qual} ${t.guidance}`.toLowerCase().includes(q);
    });
    const statusEl = host.querySelector('[data-d4r-trap-status]');
    const listEl = host.querySelector('[data-d4r-trap-list]');
    if (statusEl) statusEl.textContent = `แสดง ${list.length} จาก ${EXAM_TRAPS.length} หัวข้อ`;
    if (!listEl) return;
    if (!list.length) {
      listEl.innerHTML = `<p class="d4r-empty">ไม่พบรายการที่ตรงกับคำค้นหา "<strong>${esc(query)}</strong>" — ลองใช้คำค้นอื่น เช่น VLAN, SAE, IaaS, DMZ หรือกดล้างตัวกรอง</p>`;
      return;
    }
    listEl.innerHTML = list.map(t => `
      <details class="d4r-trap-row">
        <summary class="d4r-trap-summary">
          <span class="d4r-trap-icon">${uiIcon('alert', 18)}</span>
          <span class="d4r-trap-head">
            <span class="d4r-trap-title">${esc(t.title)}</span>
            <span class="d4r-trap-brief">${esc(t.trap)}</span>
          </span>
          <span class="d4r-obj-tag">Obj ${esc(t.cat)}</span>
        </summary>
        <div class="d4r-trap-body">
          <p><strong>ความเข้าใจที่ถูกต้อง (Correct Understanding):</strong> ${t.correct}</p>
          <p><strong>เงื่อนไขและข้อยกเว้น (Important Qualification):</strong> ${t.qual}</p>
          <p class="d4r-trap-guide"><strong>แนวทางวิเคราะห์โจทย์ (Exam Guidance):</strong> ${t.guidance}</p>
        </div>
      </details>
    `).join('');
  }

  host.innerHTML = `
    <div class="d4r-widget-head">
      <div>
        <p class="d4r-eyebrow" lang="en">Searchable Misconception Reference · 16 Exam Traps</p>
        <h4 class="d4r-widget-title">Exam Traps Explorer: ตรวจสอบความเข้าใจผิดที่พบบ่อยทั้ง 16 ประเด็น</h4>
      </div>
    </div>
    <div class="d4r-toolbar">
      <label class="d4r-search-wrap">
        <span class="d4r-sr">ค้นหา Exam Trap (English หรือ ภาษาไทย)</span>
        <span class="d4r-search-icon">${uiIcon('search', 16)}</span>
        <input type="search" class="d4r-search" data-d4r-trap-search placeholder="ค้นหา EN/TH เช่น Patching, DMZ, SAE, UDP, Hybrid..." />
      </label>
      <div class="d4r-btn-row" role="group" aria-label="Filter exam traps by objective">
        <button type="button" class="d4r-btn is-active" data-d4r-trap-cat="all" aria-pressed="true">ทั้งหมด (16)</button>
        <button type="button" class="d4r-btn" data-d4r-trap-cat="4.1" aria-pressed="false">Obj 4.1 (7)</button>
        <button type="button" class="d4r-btn" data-d4r-trap-cat="4.2" aria-pressed="false">Obj 4.2 (4)</button>
        <button type="button" class="d4r-btn" data-d4r-trap-cat="4.3" aria-pressed="false">Obj 4.3 (5)</button>
        <button type="button" class="d4r-btn" data-d4r-trap-clear>ล้างตัวกรอง</button>
      </div>
    </div>
    <p class="d4r-status" role="status" aria-live="polite" data-d4r-trap-status></p>
    <div class="d4r-trap-list" data-d4r-trap-list></div>`;

  const searchInput = host.querySelector('[data-d4r-trap-search]');
  listen(searchInput, 'input', () => {
    query = searchInput.value;
    renderList();
  });
  host.querySelectorAll('[data-d4r-trap-cat]').forEach(btn => {
    listen(btn, 'click', () => {
      cat = btn.dataset.d4rTrapCat;
      host.querySelectorAll('[data-d4r-trap-cat]').forEach(b => {
        const active = b.dataset.d4rTrapCat === cat;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderList();
    });
  });
  listen(host.querySelector('[data-d4r-trap-clear]'), 'click', () => {
    query = '';
    cat = 'all';
    searchInput.value = '';
    host.querySelectorAll('[data-d4r-trap-cat]').forEach(b => {
      const active = b.dataset.d4rTrapCat === 'all';
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderList();
    searchInput.focus();
  });

  renderList();
}

/* ==========================================================================
   5. Keyword-to-Concept Matrix — All 12 Concepts + Recall Practice (Section 13)
   ========================================================================== */
const KEYWORD_CONCEPTS = [
  { id: 'kw-1', concept: 'Segmentation', keywords: 'Blast radius · Lateral movement · Divide network', purpose: 'แบ่งเครือข่ายเป็นส่วนย่อยและบังคับใช้นโยบายเพื่อลดขอบเขตความเสียหายและจำกัดการเคลื่อนที่ข้ามเขต', example: 'แยกเครือข่ายแผนกการเงินออกจากแผนกต้อนรับพร้อมบังคับใช้และทดสอบกฎ ACL/Firewall' },
  { id: 'kw-2', concept: 'DMZ', keywords: 'Public-facing servers · Buffer zone · Isolate internal DB', purpose: 'เขตกันชนแยกบริการที่เปิดรับผู้ใช้ภายนอกออกจากทรัพยากรและฐานข้อมูลในเครือข่ายภายใน', example: 'จัดวาง Public Web Server และ Mail Gateway ไว้ใน DMZ โดยมี Internal Firewall คั่นก่อนถึงฐานข้อมูล' },
  { id: 'kw-3', concept: 'Micro-Segmentation', keywords: 'East-West traffic · Workload level · Host-level firewall', purpose: 'ควบคุมการสื่อสารแนวราบระหว่างเซิร์ฟเวอร์หรือเวิร์กโหลดอย่างละเอียดแม้ในซับเน็ตเดียวกัน', example: 'ใช้ SDN หรือ Host Firewall บล็อกไม่ให้ Web Tier ติดต่อ Database Tier โดยตรง' },
  { id: 'kw-4', concept: 'Defense in Depth', keywords: 'Multiple layers · Complementary controls · Example layers', purpose: 'วางมาตรการหลายกลุ่มเสริมกันเพื่อลดการพึ่งพาจุดควบคุมเดียว (ไม่รับประกันความเป็นอิสระสมบูรณ์ของทุกชั้น)', example: 'ใช้ Perimeter Firewall, EDR, WAF, MFA และการเข้ารหัสข้อมูลทำงานร่วมกัน' },
  { id: 'kw-5', concept: 'Zero Trust', keywords: 'Never trust always verify · Implicit trust eliminated · Context', purpose: 'ยกเลิกความเชื่อถือจากตำแหน่งเครือข่าย ตรวจสอบตัวตน อุปกรณ์ และบริบทก่อนให้สิทธิ์เฉพาะทรัพยากร', example: 'เครื่องที่ต่อสาย LAN ในสำนักงานยังคงต้องผ่าน MFA และผ่านเกณฑ์ความปลอดภัยอุปกรณ์' },
  { id: 'kw-6', concept: 'IaaS Responsibility', keywords: 'Customer patches OS · Virtual machines · Infrastructure', purpose: 'ลูกค้าดูแลตั้งแต่ Guest OS, การแพตช์ และแอปพลิเคชันขึ้นไป ส่วน CSP ดูแลโครงสร้างพื้นฐานกายภาพและ Hypervisor', example: 'เช่า Amazon EC2 แล้วทีมผู้ดูแลของลูกค้าต้องอัปเดตแพตช์ Windows/Linux เอง' },
  { id: 'kw-7', concept: 'Customer Data Duty', keywords: 'Always customer responsibility · Data classification · IAM', purpose: 'ลูกค้ายังคงรับผิดชอบการจัดชั้นข้อมูล การตัดสินใจให้สิทธิ์ และการตั้งค่าที่ตนควบคุมในทุกโมเดล (CSP ดูแลตัวบริการที่ตนบริหาร)', example: 'องค์กรย้ายไฟล์ขึ้นบริการ SaaS แล้วผู้ดูแลตั้งค่าสิทธิ์แชร์เป็นสาธารณะจนข้อมูลรั่ว' },
  { id: 'kw-8', concept: 'Hybrid Cloud', keywords: 'On-premises + public · Cloud bursting · Local sensitive data', purpose: 'เชื่อมผสานโครงสร้างคลาวด์ต่างชนิด (เช่น Private Cloud กับ Public Cloud) ให้ทำงานและถ่ายโอนเวิร์กโหลดร่วมกันได้', example: 'เก็บฐานข้อมูลบัญชีไว้ใน Private Cloud ส่วนตัวและเชื่อมใช้พลังประมวลผลวิเคราะห์บน Public Cloud' },
  { id: 'kw-9', concept: 'Community Cloud', keywords: 'Shared regulatory requirements · Specific mission · Hospitals', purpose: 'โครงสร้างพื้นฐานคลาวด์ที่ใช้งานร่วมกันเฉพาะกลุ่มองค์กรที่มีพันธกิจ กฎหมาย หรือข้อกำหนดความปลอดภัยร่วมกัน', example: 'กลุ่มโรงพยาบาล 5 แห่งในภูมิภาคใช้คลาวด์ร่วมกันสำหรับระบบเวชระเบียนภายใต้มาตรฐานสาธารณสุขเดียวกัน' },
  { id: 'kw-10', concept: 'Multi-Cloud', keywords: 'Reduce single-vendor dependency · Multiple CSPs · AWS + Azure', purpose: 'ใช้บริการจากผู้ให้บริการคลาวด์หลายรายพร้อมกันเพื่อลดการพึ่งพารายเดียวและเลือกจุดเด่นแต่ละคลาวด์', example: 'รันเซิร์ฟเวอร์ประมวลผลบน AWS ร่วมกับบริการ AI บน Google Cloud และระบบตัวตนบน Microsoft Azure' },
  { id: 'kw-11', concept: 'WPA3 SAE', keywords: 'Simultaneous Authentication of Equals · Prevent offline dictionary', purpose: 'กลไกแลกเปลี่ยนกุญแจใน WPA3-Personal ที่ป้องกันการดักจับ Handshake ไปสุ่มรหัสผ่านแบบออฟไลน์', example: 'อัปเกรดเครือข่าย Wi-Fi สำนักงานขนาดเล็กจาก WPA2-PSK เป็น WPA3-Personal เพื่อป้องกัน Offline Dictionary Attack' },
  { id: 'kw-12', concept: 'AWS Security Group', keywords: 'Stateful · Instance level · Virtual firewall · Allow only', purpose: 'ไฟร์วอลล์เสมือนแบบ Stateful ระดับอินเทอร์เฟซ/ทรัพยากรใน AWS ที่ใช้กฎ Allow และอนุญาตทราฟฟิกตอบกลับของ flow เดิมอัตโนมัติ', example: 'เปิด Inbound TCP 443 บน Security Group แล้วแพ็กเก็ตตอบกลับของเซสชัน HTTPS นั้นผ่านออกได้โดยไม่ต้องเปิดกฎ Outbound ใหม่แยก' }
];

function mountKeywordMatrix(content, listen) {
  const host = content.querySelector('[data-re-interactive="d4r-keyword-matrix"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  let mode = 'reference'; // 'reference' | 'recall'
  let query = '';
  const revealed = new Set();

  function filtered() {
    const q = query.trim().toLowerCase();
    if (!q) return KEYWORD_CONCEPTS;
    return KEYWORD_CONCEPTS.filter(k =>
      `${k.concept} ${k.keywords} ${k.purpose} ${k.example}`.toLowerCase().includes(q)
    );
  }

  function renderBody() {
    const list = filtered();
    const statusEl = host.querySelector('[data-d4r-kw-status]');
    const bodyEl = host.querySelector('[data-d4r-kw-body]');
    if (statusEl) statusEl.textContent = mode === 'reference'
      ? `Quick Reference · แสดง ${list.length} จาก ${KEYWORD_CONCEPTS.length} แนวคิด`
      : `Recall Practice · แสดง ${list.length} จาก ${KEYWORD_CONCEPTS.length} ข้อ (เปิดเฉลยแล้ว ${revealed.size}/${KEYWORD_CONCEPTS.length})`;
    if (!bodyEl) return;

    if (!list.length) {
      bodyEl.innerHTML = `<p class="d4r-empty">ไม่พบคำสำคัญที่ตรงกับ "<strong>${esc(query)}</strong>" — ลองค้นคำอื่นหรือกดล้างคำค้นหา</p>`;
      return;
    }

    if (mode === 'reference') {
      bodyEl.innerHTML = `
        <div class="d4r-table-wrap" tabindex="0" role="region" aria-label="Keyword to concept quick reference table">
          <table class="d4r-table d4r-kw-table">
            <thead>
              <tr>
                <th>Concept</th>
                <th>English Exam Keywords</th>
                <th>Core Purpose (คำอธิบายไทย)</th>
                <th>Practical Example</th>
              </tr>
            </thead>
            <tbody>
              ${list.map(item => `
                <tr>
                  <td><strong>${esc(item.concept)}</strong></td>
                  <td><span class="d4r-kw-phrase">${esc(item.keywords)}</span></td>
                  <td>${esc(item.purpose)}</td>
                  <td>${esc(item.example)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>`;
      return;
    }

    // Recall Practice Mode — STRICT anti-leak: no concept name in heading, icon, aria-label, or adjacent text until revealed
    bodyEl.innerHTML = `
      <div class="d4r-recall-controls">
        <button type="button" class="d4r-btn" data-d4r-kw-all="show">เปิดเฉลยทั้งหมด (Reveal All)</button>
        <button type="button" class="d4r-btn" data-d4r-kw-all="hide">ซ่อนเฉลยทั้งหมด (Hide All)</button>
      </div>
      <div class="d4r-recall-list">
        ${list.map((item, idx) => {
          const isOpen = revealed.has(item.id);
          return `
            <div class="d4r-recall-item">
              <div class="d4r-recall-prompt">
                <div class="d4r-recall-clue">
                  <span class="d4r-recall-idx">Clue ${idx + 1}</span>
                  <p class="d4r-kw-phrase" lang="en">${esc(item.keywords)}</p>
                </div>
                <button type="button" class="d4r-btn ${isOpen ? 'is-active' : ''}" data-d4r-kw-reveal="${item.id}" aria-expanded="${isOpen}">
                  ${isOpen ? 'ซ่อนคำตอบ' : 'เฉลยแนวคิด'}
                </button>
              </div>
              ${isOpen ? `
                <div class="d4r-recall-answer">
                  <p class="d4r-recall-concept"><strong>${esc(item.concept)}</strong></p>
                  <p>${esc(item.purpose)}</p>
                  <p class="d4r-recall-ex"><strong>ตัวอย่างสถานการณ์:</strong> ${esc(item.example)}</p>
                </div>
              ` : ''}
            </div>`;
        }).join('')}
      </div>`;

    bodyEl.querySelectorAll('[data-d4r-kw-reveal]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => {
        const id = btn.dataset.d4rKwReveal;
        if (revealed.has(id)) revealed.delete(id);
        else revealed.add(id);
        renderBody();
      }));
    });
    bodyEl.querySelectorAll('[data-d4r-kw-all]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => {
        if (btn.dataset.d4rKwAll === 'show') KEYWORD_CONCEPTS.forEach(k => revealed.add(k.id));
        else revealed.clear();
        renderBody();
      }));
    });
  }

  host.innerHTML = `
    <div class="d4r-widget-head">
      <div>
        <p class="d4r-eyebrow" lang="en">Terminology Association · 12 Core Domain 4 Concepts</p>
        <h4 class="d4r-widget-title">Keyword-to-Concept Matrix: ตารางคำสำคัญและโหมดฝึกทบทวน</h4>
      </div>
      <div class="d4r-mode-group" role="group" aria-label="Keyword matrix display mode">
        <button type="button" class="d4r-btn is-active" data-d4r-kw-mode="reference" aria-pressed="true">Quick Reference</button>
        <button type="button" class="d4r-btn" data-d4r-kw-mode="recall" aria-pressed="false">Recall Practice</button>
      </div>
    </div>
    <div class="d4r-toolbar">
      <label class="d4r-search-wrap">
        <span class="d4r-sr">ค้นหาคำสำคัญหรือแนวคิด (EN/TH)</span>
        <span class="d4r-search-icon">${uiIcon('search', 16)}</span>
        <input type="search" class="d4r-search" data-d4r-kw-search placeholder="ค้นหา EN/TH เช่น Blast radius, Community, SAE, Stateful..." />
      </label>
      <button type="button" class="d4r-btn" data-d4r-kw-clear>ล้างคำค้นหา</button>
    </div>
    <p class="d4r-status" role="status" aria-live="polite" data-d4r-kw-status></p>
    <div data-d4r-kw-body></div>`;

  const searchInput = host.querySelector('[data-d4r-kw-search]');
  listen(searchInput, 'input', () => {
    query = searchInput.value;
    renderBody();
  });
  host.querySelectorAll('[data-d4r-kw-mode]').forEach(btn => {
    listen(btn, 'click', () => withFocusRestored(host, () => {
      mode = btn.dataset.d4rKwMode;
      host.querySelectorAll('[data-d4r-kw-mode]').forEach(b => {
        const active = b.dataset.d4rKwMode === mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderBody();
    }));
  });
  listen(host.querySelector('[data-d4r-kw-clear]'), 'click', () => {
    query = '';
    searchInput.value = '';
    renderBody();
    searchInput.focus();
  });

  renderBody();
}

/* ==========================================================================
   6. Integrated Case A — Enterprise Network Security Architecture Lab (§15)
   ========================================================================== */
function mountCaseArchitecture(content, listen) {
  const host = content.querySelector('[data-re-interactive="d4r-case-arch"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  let dmzOn = false;
  let segOn = false;
  let fwPolicyOn = false;

  function assess() {
    if (!dmzOn && !segOn && !fwPolicyOn) {
      return {
        kind: 'deny',
        summary: 'โครงสร้างแบบแบนราบ (Unsegmented Exposure): Public Web Server อยู่ในเครือข่ายเดียวกับเครื่องพนักงานและฐานข้อมูลโดยไม่มีนโยบายจำกัดข้ามเขต',
        paths: 'Internet → Web Server (HTTPS 443) · Web Server ↔ Employee Zone ↔ Database Zone (เปิดกว้างทั้งหมด)',
        exposure: 'หาก Public Web Server ถูกบุกรุก ผู้โจมตีมีเส้นทางเข้าถึงระดับเครือข่าย (Potential Reachability) ไปยังเครื่องพนักงานและฐานข้อมูลโดยตรง (ทั้งนี้ความสามารถเข้าถึงได้ยังไม่เท่ากับยืนยันว่าทุกเครื่องถูกเจาะแล้ว)',
        residual: 'ยังไม่มีเขตกันชน ไม่มีการแยกส่วน และไม่มีการกรองทราฟฟิกภายใน'
      };
    }
    if (!fwPolicyOn) {
      return {
        kind: 'warn',
        summary: `${dmzOn && segOn ? 'แบ่งโซน DMZ และแยก Segment เชิงตรรกะแล้ว แต่ยังไม่บังคับใช้นโยบายไฟร์วอลล์' : dmzOn ? 'วาง Web Server ใน DMZ แล้ว แต่ยังไม่แยก Employee/DB และยังไม่บังคับใช้กฎไฟร์วอลล์เข้มงวด' : 'แยก Employee และ Database เชิงตรรกะแล้ว แต่ Web Server ยังอยู่ภายในและไม่มีนโยบายไฟร์วอลล์กั้น'}`,
        paths: dmzOn
          ? 'Internet → Edge FW → DMZ Web (443) · DMZ Web → Internal FW (Open/Permissive) → Employee & Database (ยังเปิดเส้นทางกว้าง)'
          : 'Internet → Edge FW → Internal Web (443) · เส้นทางภายในระหว่าง Web, Employee และ Database ยังไม่ถูกสกัดกั้น',
        exposure: '<strong>บทเรียนสำคัญ:</strong> การวาง DMZ หรือแยกซับเน็ต/VLAN เชิงตรรกะเพียงอย่างเดียว <strong>ไม่ได้บล็อกทราฟฟิกอัตโนมัติ</strong> หากไม่บังคับใช้ Restrictive Inter-Zone Firewall Policy',
        residual: 'ยังคงเปิดรับเส้นทางเชื่อมต่อที่ไม่จำเป็น (เช่น Direct DB 3306 หรือพอร์ตบริหาร) จนกว่าจะบังคับใช้ Default Deny + Explicit Allow'
      };
    }
    if (dmzOn && segOn && fwPolicyOn) {
      return {
        kind: 'allow',
        summary: 'สถาปัตยกรรมครบทั้ง 3 องค์ประกอบ: DMZ กันชน + แยก Employee/Database + บังคับใช้ Restrictive Inter-Zone Firewall Policy',
        paths: '✓ Internet → DMZ Web (HTTPS 443) · ✓ DMZ Web → Database (เฉพาะ Approved App API Port) · ✕ Internet → Internal/DB (Denied at Edge FW) · ✕ Employee → Direct DB Admin (Denied at Internal FW)',
        exposure: 'ลดขอบเขตการเข้าถึงที่ไม่ได้รับอนุญาต (Reduced Potential Reachability / Blast Radius) พร้อมคงเส้นทางสื่อสารที่แอปพลิเคชันต้องใช้จริงไว้ผ่านกฎเฉพาะ',
        residual: 'สถาปัตยกรรมนี้ไม่ได้ปลอดภัย 100% — เส้นทางที่อนุญาตไว้ (เช่น HTTPS 443 เข้า DMZ และ Approved API เข้า DB) ยังอาจถูกโจมตีด้วยช่องโหว่ระดับแอปพลิเคชันหรือบัญชีที่ถูกขโมย จึงต้องใช้ WAF, MFA, Patching และ SIEM Monitoring ร่วมด้วย'
      };
    }
    if (dmzOn && !segOn && fwPolicyOn) {
      return {
        kind: 'warn',
        summary: 'มี DMZ และบังคับใช้ไฟร์วอลล์กั้นระหว่าง DMZ กับเครือข่ายภายในแล้ว แต่ Employee กับ Database ยังอยู่ร่วมโซนเดียวกัน',
        paths: '✓ Internet → DMZ Web (443) · ✓ DMZ → Internal (Approved API Only) · ! Employee ↔ Database (ยังอยู่ในโซนเดียวกัน ไม่มีขอบเขตกั้นกลาง)',
        exposure: 'ป้องกันการเข้าถึงตรงจากอินเทอร์เน็ตและจำกัดทราฟฟิกจาก DMZ ได้ดีขึ้น แต่หากเครื่องพนักงานติดมัลแวร์ยังคงมีเส้นทางตรงถึงฐานข้อมูลภายในโซนเดียวกัน',
        residual: 'ต้องแยก Employee Zone ออกจาก Database Zone เพื่อลด Blast Radius ภายใน'
      };
    }
    return {
      kind: 'warn',
      summary: 'แยก Employee/Database และเปิดนโยบายไฟร์วอลล์ภายในแล้ว แต่ Public Web Server ยังไม่ได้ย้ายเข้าสู่ DMZ',
      paths: '! Internet → Internal Web Server (443 เข้าสู่เครือข่ายภายในโดยตรง) · ✓ Internal FW กั้น Employee ✕→ Direct DB',
      exposure: 'บริการสาธารณะยังตั้งอยู่ในโซนภายใน ทำให้พื้นผิวโจมตีจากอินเทอร์เน็ตเข้ามาใกล้โครงสร้างภายในเกินจำเป็น',
      residual: 'ควรย้าย Public Web Server ไปไว้ใน DMZ เพื่อเพิ่มเขตกันชนหน้าด่าน'
    };
  }

  function renderSvg() {
    const webInDmz = dmzOn;
    const splitInternal = segOn;
    const enforce = fwPolicyOn;

    // Coordinates cleanly spaced inside 680x268
    const dmzBox = webInDmz
      ? `<rect x="234" y="20" width="144" height="104" rx="9" fill="var(--d4r-amber-bg)" stroke="var(--d4r-amber)" stroke-width="1.8" stroke-dasharray="6 4"/>
         <text x="306" y="40" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--d4r-amber)">DMZ Zone</text>
         <rect x="248" y="52" width="116" height="58" rx="7" fill="var(--d4r-surface)" stroke="var(--d4r-amber)" stroke-width="1.5"/>
         <text x="306" y="77" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">Public Web</text>
         <text x="306" y="95" text-anchor="middle" font-size="11" fill="var(--text-dim)">HTTPS 443</text>`
      : `<rect x="234" y="20" width="144" height="104" rx="9" fill="var(--d4r-slate-bg)" stroke="var(--d4r-slate)" stroke-width="1.3" stroke-dasharray="4 4"/>
         <text x="306" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-dim)">No DMZ Zone</text>
         <text x="306" y="86" text-anchor="middle" font-size="11" fill="var(--text-dim)">(Web Placed Inside)</text>`;

    const internalMarkup = splitInternal
      ? `<rect x="488" y="16" width="176" height="102" rx="9" fill="var(--d4r-blue-bg)" stroke="var(--d4r-blue)" stroke-width="1.7"/>
         <text x="576" y="37" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--d4r-blue)">Employee Zone</text>
         <text x="576" y="58" text-anchor="middle" font-size="12" fill="var(--text)">Staff Workstations</text>
         ${!webInDmz ? `<rect x="506" y="70" width="140" height="36" rx="6" fill="var(--d4r-amber-bg)" stroke="var(--d4r-amber)" stroke-width="1.4"/><text x="576" y="93" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--d4r-amber)">Public Web (Exposed)</text>` : `<text x="576" y="88" text-anchor="middle" font-size="11" fill="var(--text-dim)">${enforce ? 'Direct DB Admin Denied' : 'Open Internal Route'}</text>`}

         <rect x="488" y="142" width="176" height="106" rx="9" fill="var(--d4r-purple-bg)" stroke="var(--d4r-purple)" stroke-width="1.7"/>
         <text x="576" y="164" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--d4r-purple)">Database Zone</text>
         <text x="576" y="190" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">Sensitive DB</text>
         <text x="576" y="212" text-anchor="middle" font-size="11" fill="var(--text-dim)">${enforce ? 'Approved App API Only' : 'Broadly Reachable'}</text>`
      : `<rect x="488" y="16" width="176" height="232" rx="9" fill="var(--d4r-amber-bg)" stroke="var(--d4r-amber)" stroke-width="1.6" stroke-dasharray="5 4"/>
         <text x="576" y="40" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--d4r-amber)">Shared Internal Zone</text>
         <rect x="504" y="54" width="144" height="44" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-blue)" stroke-width="1.3"/>
         <text x="576" y="81" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">Employee PCs</text>
         ${!webInDmz ? `<rect x="504" y="110" width="144" height="44" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-amber)" stroke-width="1.4"/><text x="576" y="137" text-anchor="middle" font-size="12" font-weight="700" fill="var(--d4r-amber)">Public Web (:443)</text>` : ''}
         <rect x="504" y="${webInDmz ? '146' : '168'}" width="144" height="52" rx="6" fill="var(--d4r-surface)" stroke="var(--d4r-purple)" stroke-width="1.4"/>
         <text x="576" y="${webInDmz ? '176' : '198'}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Sensitive DB</text>`;

    // Arrows strictly matching selected controls (denied paths NEVER reach destination!)
    let pathsSvg = '';
    if (webInDmz) {
      // Internet -> Edge FW -> DMZ Web (HTTPS 443)
      pathsSvg += `<line x1="104" y1="74" x2="128" y2="74" stroke="var(--d4r-green)" stroke-width="2.4"/>${arrowHead(132, 74, 'right', 'var(--d4r-green)')}`;
      pathsSvg += `<line x1="208" y1="74" x2="240" y2="74" stroke="var(--d4r-green)" stroke-width="2.4"/>${arrowHead(246, 74, 'right', 'var(--d4r-green)')}`;
      if (enforce) {
        // DMZ -> Internal FW -> DB via Approved API ONLY
        pathsSvg += `<path d="M 364 88 L 392 88 L 392 146" fill="none" stroke="var(--d4r-green)" stroke-width="2.2"/>`;
        pathsSvg += `<path d="M 464 192 L 482 192" fill="none" stroke="var(--d4r-green)" stroke-width="2.4"/>${arrowHead(486, 192, 'right', 'var(--d4r-green)')}`;
        pathsSvg += `<text x="312" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="var(--d4r-green)">✓ Approved App API</text>`;
        // Blocked direct Internet -> Internal / Employee -> DB
        pathsSvg += `<line x1="208" y1="180" x2="264" y2="180" stroke="var(--d4r-red)" stroke-width="2.2" stroke-dasharray="4 3"/><line x1="264" y1="171" x2="264" y2="189" stroke="var(--d4r-red)" stroke-width="2.6"/>`;
        pathsSvg += `<text x="298" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="var(--d4r-red)">✕ Unapproved Paths Blocked</text>`;
        if (splitInternal) {
          pathsSvg += `<line x1="576" y1="118" x2="576" y2="132" stroke="var(--d4r-red)" stroke-width="2.2" stroke-dasharray="3 3"/><line x1="566" y1="132" x2="586" y2="132" stroke="var(--d4r-red)" stroke-width="2.4"/>`;
        }
      } else {
        // Permissive path from DMZ through Internal FW to Internal
        pathsSvg += `<path d="M 364 88 L 392 88 L 392 146" fill="none" stroke="var(--d4r-amber)" stroke-width="2.4"/>`;
        pathsSvg += `<line x1="464" y1="168" x2="482" y2="168" stroke="var(--d4r-amber)" stroke-width="2.4"/>${arrowHead(486, 168, 'right', 'var(--d4r-amber)')}`;
        pathsSvg += `<text x="310" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="var(--d4r-amber)">! Permissive (No Policy)</text>`;
      }
    } else {
      // Web inside Internal -> Internet enters directly through Edge FW to Internal
      pathsSvg += `<line x1="104" y1="132" x2="128" y2="132" stroke="var(--d4r-amber)" stroke-width="2.4"/>${arrowHead(132, 132, 'right', 'var(--d4r-amber)')}`;
      pathsSvg += `<line x1="208" y1="168" x2="386" y2="168" stroke="var(--d4r-amber)" stroke-width="2.4"/>${arrowHead(390, 168, 'right', 'var(--d4r-amber)')}`;
      if (splitInternal) {
        pathsSvg += `<path d="M 464 156 L 476 156 L 476 88 L 484 88" fill="none" stroke="var(--d4r-amber)" stroke-width="2.4"/>${arrowHead(488, 88, 'right', 'var(--d4r-amber)')}`;
      } else {
        pathsSvg += `<line x1="464" y1="168" x2="482" y2="168" stroke="var(--d4r-amber)" stroke-width="2.4"/>${arrowHead(486, 168, 'right', 'var(--d4r-amber)')}`;
      }
      if (splitInternal && enforce) {
        pathsSvg += `<line x1="576" y1="118" x2="576" y2="132" stroke="var(--d4r-red)" stroke-width="2.2" stroke-dasharray="3 3"/><line x1="566" y1="132" x2="586" y2="132" stroke="var(--d4r-red)" stroke-width="2.4"/>`;
      } else if (splitInternal) {
        pathsSvg += `<line x1="576" y1="118" x2="576" y2="136" stroke="var(--d4r-amber)" stroke-width="2.2"/>${arrowHead(576, 140, 'down', 'var(--d4r-amber)')}`;
      }
    }

    return `
      <div class="d4r-svg-scroll" tabindex="0" role="region" aria-label="Enterprise network security architecture interactive diagram">
        <svg viewBox="0 0 680 264" role="img" aria-label="Interactive enterprise network showing Internet, Edge Firewall, DMZ, Internal Firewall, Employee Zone, and Database Zone">
          <rect x="14" y="64" width="90" height="122" rx="8" fill="var(--d4r-slate-bg)" stroke="var(--d4r-slate)" stroke-width="1.5"/>
          <text x="59" y="118" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">Internet</text>
          <text x="59" y="138" text-anchor="middle" font-size="11" fill="var(--text-dim)">External</text>

          <rect x="134" y="56" width="74" height="136" rx="8" fill="var(--d4r-teal-bg)" stroke="var(--d4r-teal)" stroke-width="1.7"/>
          <text x="171" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="var(--d4r-teal)">Edge FW</text>
          <text x="171" y="135" text-anchor="middle" font-size="10.5" fill="var(--text-dim)">${enforce ? 'Restrictive' : 'Permissive'}</text>

          ${dmzBox}

          <rect x="392" y="132" width="72" height="92" rx="8" fill="${enforce ? 'var(--d4r-teal-bg)' : 'var(--d4r-slate-bg)'}" stroke="${enforce ? 'var(--d4r-teal)' : 'var(--d4r-slate)'}" stroke-width="1.7"/>
          <text x="428" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="${enforce ? 'var(--d4r-teal)' : 'var(--text-dim)'}">Internal</text>
          <text x="428" y="185" text-anchor="middle" font-size="11.5" font-weight="700" fill="${enforce ? 'var(--d4r-teal)' : 'var(--text-dim)'}">FW / ACL</text>
          <text x="428" y="204" text-anchor="middle" font-size="10.5" fill="var(--text-dim)">${enforce ? 'Enforced' : 'Open'}</text>

          ${internalMarkup}
          ${pathsSvg}
        </svg>
      </div>`;
  }

  function render() {
    const info = assess();
    const resClass = info.kind === 'allow' ? 'd4r-res-allow' : info.kind === 'warn' ? 'd4r-res-warn' : 'd4r-res-deny';

    host.innerHTML = `
      <div class="d4r-widget-head">
        <div>
          <p class="d4r-eyebrow" lang="en">Guided Practice Case A · Unscored Architecture Lab</p>
          <h4 class="d4r-widget-title">ออกแบบสถาปัตยกรรมเครือข่ายองค์กร (Public Web + Employee + Database)</h4>
        </div>
        <button type="button" class="d4r-btn" data-d4r-arch-reset>Reset Architecture</button>
      </div>
      <p class="d4r-case-prompt">ลองเปิด/ปิดมาตรการทั้ง 3 ข้อสลับกันเพื่อสังเกตความแตกต่างระหว่าง "การแยกเขตเชิงตรรกะ" กับ "การบังคับใช้นโยบายไฟร์วอลล์จริง"</p>

      <div class="d4r-toggle-grid" role="group" aria-label="Enterprise network architecture controls">
        <button type="button" class="d4r-toggle ${dmzOn ? 'is-on' : ''}" data-d4r-arch-toggle="dmz" aria-pressed="${dmzOn}">
          <span>1. Place Public Web Server in DMZ</span>
          <strong>${dmzOn ? 'Enabled' : 'Disabled'}</strong>
        </button>
        <button type="button" class="d4r-toggle ${segOn ? 'is-on' : ''}" data-d4r-arch-toggle="seg" aria-pressed="${segOn}">
          <span>2. Separate Employee &amp; Database Segments</span>
          <strong>${segOn ? 'Enabled' : 'Disabled'}</strong>
        </button>
        <button type="button" class="d4r-toggle ${fwPolicyOn ? 'is-on' : ''}" data-d4r-arch-toggle="fw" aria-pressed="${fwPolicyOn}">
          <span>3. Enforce Restrictive Inter-Zone Firewall Policies</span>
          <strong>${fwPolicyOn ? 'Enabled' : 'Disabled'}</strong>
        </button>
      </div>

      ${renderSvg()}

      <div class="d4r-result ${resClass}" aria-live="polite">
        <p><strong>สถานะสถาปัตยกรรม:</strong> ${info.summary}</p>
        <p><strong>เส้นทางการสื่อสาร (Paths &amp; Enforcement):</strong> ${info.paths}</p>
        <p><strong>ผลต่อขอบเขตการเปิดรับภัย (Potential Exposure):</strong> ${info.exposure}</p>
        <p><strong>ความเสี่ยงตกค้าง (Residual Risks):</strong> ${info.residual}</p>
      </div>`;

    host.querySelectorAll('[data-d4r-arch-toggle]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => {
        const key = btn.dataset.d4rArchToggle;
        if (key === 'dmz') dmzOn = !dmzOn;
        if (key === 'seg') segOn = !segOn;
        if (key === 'fw') fwPolicyOn = !fwPolicyOn;
        render();
      }));
    });
    listen(host.querySelector('[data-d4r-arch-reset]'), 'click', () => withFocusRestored(host, () => {
      dmzOn = false;
      segOn = false;
      fwPolicyOn = false;
      render();
    }));
  }

  render();
}

/* ==========================================================================
   7. Integrated Case B — Cloud Responsibility Investigation (§15)
   ========================================================================== */
const CLOUD_CASES = [
  {
    id: 'c1',
    situation: '1. เครื่อง Virtual Machine ที่องค์กรเช่าใช้งานแบบ IaaS มีช่องโหว่ร้ายแรงบนระบบปฏิบัติการ (Unpatched Guest OS)',
    correct: 'customer',
    explain: '<strong>Customer (ผู้ใช้บริการ):</strong> ในโมเดล IaaS ลูกค้าควบคุมและต้องรับผิดชอบการดูแลและติดตั้งแพตช์ Guest OS เอง — <em>ข้อควรทราบ:</em> CSP ยังคงรับผิดชอบความมั่นคงของ Hypervisor และโครงสร้างกายภาพเบื้องล่างตามเดิม'
  },
  {
    id: 'c2',
    situation: '2. ระบบปฏิบัติการเบื้องหลังของบริการ Managed PaaS ที่ผู้ให้บริการบริหารจัดการต้องได้รับการอัปเดตแพตช์ความปลอดภัย',
    correct: 'csp',
    explain: '<strong>Cloud Service Provider (CSP):</strong> ในโมเดล PaaS ผู้ให้บริการเป็นผู้ดูแลและอัปเดต Managed OS เบื้องหลังให้ — <em>ข้อควรทราบ:</em> ลูกค้ายังคงต้องดูแลซอร์สโค้ดแอปพลิเคชัน ข้อมูล และการเลือกเวอร์ชันแพลตฟอร์มที่รองรับตามเงื่อนไขบริการ'
  },
  {
    id: 'c3',
    situation: '3. ผู้ดูแลระบบขององค์กรตั้งค่าสิทธิ์แชร์โฟลเดอร์เอกสารลับบนบริการ SaaS เป็นแบบเปิดสาธารณะ (Public Sharing)',
    correct: 'customer',
    explain: '<strong>Customer (ผู้ใช้บริการ):</strong> ลูกค้าเป็นผู้กำหนดสิทธิ์การแชร์และนโยบายเข้าถึงข้อมูลที่ตนควบคุม จึงต้องแก้ไขการตั้งค่านั้น — <em>ข้อควรทราบ:</em> การที่ลูกค้าต้องแก้สิทธิ์แชร์ไม่ได้ลดทอนหน้าที่ของ CSP ในการรักษาความปลอดภัยของแพลตฟอร์ม Storage และระบบ IAM พื้นฐาน'
  },
  {
    id: 'c4',
    situation: '4. ระบบควบคุมการเข้า-ออกทางกายภาพ (Physical Access Controls) ของอาคารศูนย์ข้อมูลที่ผู้ให้บริการคลาวด์ดำเนินการเกิดความบกพร่อง',
    correct: 'csp',
    explain: '<strong>Cloud Service Provider (CSP):</strong> ความมั่นคงทางกายภาพของศูนย์ข้อมูลและฮาร์ดแวร์เป็นหัวใจของ Security OF the Cloud ที่ CSP รับผิดชอบ — <em>ข้อควรทราบ:</em> ลูกค้ายังคงควรเข้ารหัสข้อมูลสำคัญ (Encryption at Rest) เพื่อลดผลกระทบจากความเสี่ยงเชิงกายภาพร่วมด้วย'
  },
  {
    id: 'c5',
    situation: '5. โค้ดฟังก์ชันบนบริการ FaaS / Serverless ที่ทีมพัฒนาของลูกค้าเขียนขึ้นขาดการตรวจสอบอินพุต (Insecure Input Validation)',
    correct: 'customer',
    explain: '<strong>Customer (ผู้ใช้บริการ):</strong> ในโมเดล FaaS ลูกค้ารับผิดชอบความมั่นคงปลอดภัยของ Function Code, Dependencies, สิทธิ์ IAM Role และข้อมูล — <em>ข้อควรทราบ:</em> CSP ยังคงดูแลความมั่นคงของโครงสร้างรันไทม์และเซิร์ฟเวอร์เบื้องหลัง'
  }
];

function mountCaseCloud(content, listen) {
  const host = content.querySelector('[data-re-interactive="d4r-case-cloud"]');
  if (!host || host.dataset.simMounted) return;
  host.dataset.simMounted = 'true';

  const selections = new Map();

  function render() {
    host.innerHTML = `
      <div class="d4r-widget-head">
        <div>
          <p class="d4r-eyebrow" lang="en">Guided Practice Case B · Unscored Investigation (5 Scenarios)</p>
          <h4 class="d4r-widget-title">สืบสวนขอบเขตความรับผิดชอบบนคลาวด์ (Customer vs. Cloud Service Provider)</h4>
        </div>
        <button type="button" class="d4r-btn" data-d4r-case-reset>Reset All</button>
      </div>
      <p class="d4r-case-prompt">ระบุฝ่ายที่รับผิดชอบหลักในการแก้ไขแต่ละสถานการณ์ (สามารถเปลี่ยนคำตอบและลองใหม่ได้อิสระโดยไม่กระทบคะแนน Knowledge Review)</p>

      <div class="d4r-case-list">
        ${CLOUD_CASES.map(item => {
          const picked = selections.get(item.id);
          const isCorrect = picked && picked === item.correct;
          return `
            <div class="d4r-case-row">
              <p class="d4r-case-sit">${esc(item.situation)}</p>
              <div class="d4r-btn-row" role="group" aria-label="Identify responsible party for scenario ${item.id}">
                <button type="button" class="d4r-btn ${picked === 'customer' ? 'is-active' : ''}" data-d4r-case-choice="${item.id}:customer" aria-pressed="${picked === 'customer'}">Customer</button>
                <button type="button" class="d4r-btn ${picked === 'csp' ? 'is-active' : ''}" data-d4r-case-choice="${item.id}:csp" aria-pressed="${picked === 'csp'}">Cloud Service Provider (CSP)</button>
              </div>
              ${picked ? `
                <div class="d4r-case-fb ${isCorrect ? 'd4r-res-allow' : 'd4r-res-deny'}" aria-live="polite">
                  <p><strong>${isCorrect ? '✓ ถูกต้อง' : '✕ ลองทบทวนขอบเขตความรับผิดชอบอีกครั้ง'}</strong> — ${item.explain}</p>
                </div>
              ` : ''}
            </div>`;
        }).join('')}
      </div>`;

    host.querySelectorAll('[data-d4r-case-choice]').forEach(btn => {
      listen(btn, 'click', () => withFocusRestored(host, () => {
        const [id, choice] = btn.dataset.d4rCaseChoice.split(':');
        selections.set(id, choice);
        render();
      }));
    });
    listen(host.querySelector('[data-d4r-case-reset]'), 'click', () => withFocusRestored(host, () => {
      selections.clear();
      render();
    }));
  }

  render();
}

/* ==========================================================================
   Public Mount Entry Point
   ========================================================================== */
export function mountDomain4Review(content, listen) {
  if (!content) return;
  const section = content.querySelector('#domain-4-review');
  if (!section) return;
  mountDistinctionsExplorer(section, listen);
  mountCloudResponsibility(section, listen);
  mountAwsTrafficLab(section, listen);
  mountTrapsExplorer(section, listen);
  mountKeywordMatrix(section, listen);
  mountCaseArchitecture(section, listen);
  mountCaseCloud(section, listen);
}
