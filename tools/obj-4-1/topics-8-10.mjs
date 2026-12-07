// Objective 4.1 topics 4.1.8–4.1.10 (Agent 01).
import { C, G, icon, glyph, h3, h4, part, rows, note, aside, sideBySide, fig, svg, t, box, ln, arrow, reveal, staticSim, quiz } from './kit.mjs';
import { rackFigure, firewallFigure, accessPointFigure, plcFigure } from './real-images.mjs';

const dev = (x, y, w, ic, color, name, sub) =>
  box(x, y, w, 40, color, { r: 8 }) + glyph(ic, x + 6, y + 8, color) + t(x + 36, y + 18, name, { size: 13, w: 700, anchor: 'start' }) + t(x + 36, y + 34, sub, { size: 11, anchor: 'start', fill: 'var(--text-dim)' });

// ---------------- 4.1.8 ----------------
function deviceSvg() {
  const b = [];
  b.push(glyph('globe', 168, 4, C.amber), t(206, 22, 'Internet', { size: 13, w: 700, anchor: 'start' }));
  b.push(ln(180, 30, 180, 46));
  b.push(dev(80, 46, 200, 'shield', C.red, 'Firewall', 'กรองตามนโยบาย'));
  b.push(ln(180, 86, 180, 102));
  b.push(dev(80, 102, 200, 'router', C.amber, 'Router · L3', 'เลือกเส้นทางตาม IP'));
  b.push(ln(180, 142, 180, 158));
  b.push(dev(80, 158, 200, 'network', C.green, 'Switch · L2', 'ส่งต่อตาม MAC'));
  b.push(ln(150, 198, 60, 222), ln(180, 198, 180, 222), ln(210, 198, 300, 222));
  b.push(dev(4, 222, 112, 'wifi', C.blue, 'AP', 'L2 ไร้สาย'));
  b.push(dev(124, 222, 112, 'monitor', C.dim, 'PC', 'ปลายทาง'));
  b.push(dev(244, 222, 112, 'radio', C.dim, 'Hub · L1', 'ทวนทุกพอร์ต'));
  b.push(ln(60, 262, 60, 282), glyph('laptop', 48, 282, C.text));
  b.push(ln(302, 262, 272, 282), ln(302, 262, 332, 282), glyph('monitor', 260, 282, C.text), glyph('monitor', 320, 282, C.text));
  b.push(t(302, 322, 'segment เก่า', { size: 11, fill: 'var(--text-dim)' }));
  return svg('d41-devices', 360, 328, 'ตัวอย่างโทโพโลยี: Internet เชื่อมกับ Firewall ต่อด้วย Router ระดับ Layer 3 และ Switch ระดับ Layer 2 ซึ่งต่อ access point ที่มีแล็ปท็อป, PC และ hub ระดับ Layer 1 ที่มี PC สองเครื่องใน segment เก่า', b.join('\n'));
}

function idsIpsFigures() {
  const ids = [
    t(110, 18, 'IDS · Out-of-band', { size: 15, w: 700 }),
    glyph('globe', 6, 48, C.amber), arrow(32, 60, 72, 60, C.dim),
    box(72, 44, 64, 32, C.dim, { r: 6 }), t(104, 64, 'Switch', { size: 12 }),
    arrow(136, 60, 174, 60, C.dim), glyph('server', 182, 48, C.text),
    ln(104, 76, 104, 108, C.blue, { dash: true }), t(110, 98, 'SPAN/TAP', { size: 11, anchor: 'start', fill: C.blue }),
    box(70, 108, 68, 32, C.blue, { r: 6 }), t(104, 128, 'IDS', { size: 13, w: 700 }),
    arrow(138, 124, 172, 124, C.amber), glyph('bell', 176, 112, C.amber),
    t(110, 162, 'ได้สำเนา ตรวจแล้วแจ้งเตือน', { size: 12 }), t(110, 180, 'ทราฟฟิกจริงไปต่อแยกกัน', { size: 12, fill: 'var(--text-dim)' })
  ].join('');
  const ips = [
    t(110, 18, 'IPS · Inline', { size: 15, w: 700 }),
    glyph('globe', 6, 48, C.amber), arrow(32, 60, 72, 60, C.dim),
    box(72, 40, 64, 40, C.red, { r: 6 }), t(104, 65, 'IPS', { size: 13, w: 700 }),
    arrow(136, 60, 174, 60, C.green), glyph('server', 182, 48, C.text),
    glyph('ban', 92, 96, C.red), t(104, 136, 'ทิ้งแพ็กเก็ตที่ตรงนโยบาย', { size: 12 }),
    t(110, 162, 'อยู่บนเส้นทางจริง', { size: 12 }), t(110, 180, 'จึงตัดสินใจ allow/block ได้', { size: 12, fill: 'var(--text-dim)' })
  ].join('');
  return sideBySide([
    svg('d41-ids', 220, 190, 'IDS แบบ out-of-band: ทราฟฟิกจากอินเทอร์เน็ตผ่าน switch ไปยังเซิร์ฟเวอร์ตามปกติ switch ส่งสำเนาผ่าน SPAN หรือ TAP ให้ IDS ซึ่งตรวจแล้วส่งแจ้งเตือน', ids, 330),
    svg('d41-ips', 220, 190, 'IPS แบบ inline: ทราฟฟิกจากอินเทอร์เน็ตต้องผ่าน IPS ก่อนถึงเซิร์ฟเวอร์ IPS จึงทิ้งแพ็กเก็ตที่ตรงนโยบายได้', ips, 330)
  ], 240);
}

function proxySvg() {
  const b = [];
  const lane = (y, title, a, aSub, p, z, zSub, boundaryX, inside) => {
    b.push(t(4, y + 14, title, { size: 13, w: 700, anchor: 'start' }));
    b.push(box(4, y + 22, 104, 44, C.blue, { r: 6 }), t(56, y + 40, a, { size: 12, w: 600 }), t(56, y + 58, aSub, { size: 11, fill: 'var(--text-dim)' }));
    b.push(arrow(108, y + 44, 128, y + 44, C.dim), arrow(128, y + 44, 108, y + 44, C.dim).replace(/<line[^>]*\/>/, ''));
    b.push(box(128, y + 22, 92, 44, C.amber, { r: 6 }), t(174, y + 49, p, { size: 13, w: 700 }));
    b.push(arrow(220, y + 44, 240, y + 44, C.dim), arrow(240, y + 44, 220, y + 44, C.dim).replace(/<line[^>]*\/>/, ''));
    b.push(box(240, y + 22, 116, 44, C.green, { r: 6 }), t(298, y + 40, z, { size: 12, w: 600 }), t(298, y + 58, zSub, { size: 11, fill: 'var(--text-dim)' }));
    b.push(ln(boundaryX, y + 16, boundaryX, y + 74, C.red, { dash: true }), t(boundaryX, y + 88, inside, { size: 11, fill: C.red }));
  };
  lane(0, 'Forward Proxy · ตัวแทนของ client', 'Client', 'พนักงานภายใน', 'Forward', 'Server', 'เว็บไซต์ภายนอก', 230, 'ขอบเขตองค์กร ↔ อินเทอร์เน็ต');
  lane(104, 'Reverse Proxy · ตัวแทนของ server', 'Client', 'ผู้ใช้ภายนอก', 'Reverse', 'Backend', 'เซิร์ฟเวอร์จริง', 118, 'อินเทอร์เน็ต ↔ ขอบเขตองค์กร');
  return svg('d41-proxy', 360, 200, 'Forward proxy อยู่ฝั่งองค์กรของ client ภายใน รับคำขอแล้วไปยังเซิร์ฟเวอร์ภายนอกแทน ส่วน reverse proxy อยู่หน้าเซิร์ฟเวอร์ขององค์กร รับคำขอจาก client ภายนอกแล้วส่งต่อให้ backend', b.join('\n'));
}

export function topic8() {
  const idsCase = (title, idsTxt, ipsTxt) => reveal(title, `<p><strong>IDS</strong> — ${idsTxt}</p><p><strong>IPS</strong> — ${ipsTxt}</p>`);
  return [
    h3('topic-4-1-network-devices', '4.1.8 Network Devices &amp; Security Filtering: อุปกรณ์เครือข่ายและการกรองข้อมูล'),
    '',
    'อุปกรณ์ในระบบเครือข่ายทำหน้าที่ในระดับชั้นของแบบจำลอง OSI ที่แตกต่างกัน และมีบทบาทต่อความมั่นคงปลอดภัยไม่เท่ากัน ยิ่งอุปกรณ์ "เห็น" ข้อมูลได้ลึกกี่ชั้น ก็ยิ่งตัดสินใจได้ละเอียดเท่านั้น',
    '',
    h4('network', C.blue, 'อุปกรณ์แต่ละตัวอยู่ตรงไหนในเครือข่าย'),
    '',
    fig(deviceSvg(), 'ตัวอย่างโทโพโลยีเพื่อการสอน ไม่ใช่สถาปัตยกรรมบังคับ หลายองค์กรรวม router กับ firewall ไว้ในอุปกรณ์เดียว และ hub แทบไม่เหลือใช้แล้ว'),
    '',
    rows([
      ['radio', C.dim, '<strong>Hub (Layer 1)</strong> — อุปกรณ์ทวนสัญญาณแบบหลายพอร์ต เมื่อได้รับสัญญาณจากพอร์ตหนึ่งจะส่งกระจาย (Flood) ออกไปยังทุกพอร์ตที่เหลือ เป็น 1 Collision Domain รวมกันทั้งหมดและเป็น 1 Broadcast Domain <strong>ความเสี่ยง:</strong> เครื่องใดก็ตามที่ต่อเข้ากับ Hub ดักจับแพ็กเก็ต (Packet Sniffing) ของเครื่องอื่นได้ทั้งหมด'],
      ['network', C.green, '<strong>Switch (Layer 2)</strong> — อุปกรณ์สลับสัญญาณที่เรียนรู้และจดจำ MAC address ของแต่ละพอร์ตลงใน <strong>MAC Address Table (CAM Table)</strong> แยกแต่ละพอร์ตออกเป็น 1 Collision Domain อิสระ ช่วยเพิ่มประสิทธิภาพและลดการดักรับข้อมูลระหว่างเครื่องได้ดีกว่า Hub <strong>ความเสี่ยง:</strong> <strong>MAC Flooding</strong> และ <strong>ARP Spoofing</strong>'],
      ['git-branch', C.dim, '<strong>Bridge (Layer 2, ส่วนเสริม)</strong> — เชื่อมสอง segment และตัดสินใจส่งต่อด้วย MAC address แบบเดียวกับ switch ที่มีพอร์ตน้อย switch สมัยใหม่จึงเปรียบได้กับ bridge หลายพอร์ต'],
      ['wifi', C.blue, '<strong>Wireless Access Point (ส่วนเสริม)</strong> — เชื่อมอุปกรณ์ไร้สายเข้ากับ LAN แบบมีสาย ทำงานที่ Layer 1–2 ความปลอดภัยขึ้นกับการตั้งค่า WPA2/WPA3 ในหัวข้อ 4.1.9'],
      ['router', C.amber, '<strong>Router (Layer 3)</strong> — กำหนดเส้นทางการส่งแพ็กเก็ตระหว่างเครือข่ายย่อยที่ต่างกัน โดยพิจารณาจาก IP Address และ Routing Table ทำหน้าที่แบ่งแยก <strong>Broadcast Domain</strong> ไม่ให้การแพร่สัญญาณล้นข้ามเครือข่าย และมักรองรับการกรองข้อมูลเบื้องต้นผ่าน <strong>Access Control Lists (ACLs)</strong>']
    ]),
    '',
    aside('ข้อชี้แจงทางเทคนิค · MAC Flooding และ Broadcast', 'MAC flooding ส่ง MAC ปลอมจำนวนมากจนตาราง CAM เต็ม สวิตช์จึงเรียน MAC ใหม่ไม่ได้และ <strong>flood เฟรม unicast ที่ไม่รู้จักออกทุกพอร์ตใน VLAN เดียวกัน</strong> ผลจึงคล้าย hub แต่สวิตช์ไม่ได้กลายเป็น hub จริง และ VLAN อื่นไม่ได้รับผล ป้องกันด้วย port security ที่จำกัดจำนวน MAC ต่อพอร์ต ส่วน router ไม่ส่งต่อ broadcast ระดับ Layer 2 และค่าเริ่มต้นตามมาตรฐานคือไม่ส่งต่อ directed broadcast (RFC 2644) ข้อยกเว้นที่ตั้งใจ เช่น DHCP relay จะแปลงคำขอเป็น unicast ส่งต่อไปยังเซิร์ฟเวอร์'),
    '',
    rackFigure(),
    '',
    h4('shield', C.red, 'Firewall (ไฟร์วอลล์): สามระดับการตรวจ'),
    '',
    'ไฟร์วอลล์คืออุปกรณ์หรือซอฟต์แวร์ที่เป็นปราการควบคุมการเข้าออกของทราฟฟิกระหว่างเครือข่ายที่มีระดับความเชื่อถือต่างกัน ความต่างของแต่ละแบบอยู่ที่ <strong>ข้อมูลที่นำมาใช้ตัดสินใจ</strong>:',
    '',
    '@@compact',
    '| ข้อมูลที่ใช้ตัดสินใจ | Packet Filter (Stateless) | Stateful | NGFW |',
    '| :--- | :--- | :--- | :--- |',
    '| IP ต้นทาง/ปลายทาง | ✓ | ✓ | ✓ |',
    '| พอร์ตและโพรโทคอล | ✓ | ✓ | ✓ |',
    '| สถานะการเชื่อมต่อ | — | ✓ ตาราง state | ✓ |',
    '| ตัวตนของแอปพลิเคชัน | — | — | ✓ |',
    '| เนื้อหา (payload) | — | — | ✓ ถ้าไม่เข้ารหัส หรือถอด TLS ได้ |',
    '',
    rows([
      ['filter', C.dim, '<strong>Packet Filtering Firewall (Stateless)</strong> — ตรวจเฉพาะ Source/Dest IP และ Port ของแต่ละแพ็กเก็ตอย่างอิสระ ไม่จดจำสถานะการเชื่อมต่อ จึงต้องเขียนกฎให้ทราฟฟิกขากลับด้วย'],
      ['table', C.blue, '<strong>Stateful Inspection Firewall</strong> — ตรวจสอบและบันทึกสถานะการเชื่อมต่อ (State Table) เช่น หากเป็นการตอบกลับของเซสชันที่เครื่องภายในเริ่มเปิดก่อน จะอนุญาตให้ผ่านได้โดยอัตโนมัติ'],
      ['shield', C.red, '<strong>Next-Generation Firewall (NGFW)</strong> — ไฟร์วอลล์ยุคใหม่ที่ทำงานลึกถึง Layer 7 มีการตรวจสอบแพ็กเก็ตเชิงลึก (Deep Packet Inspection: DPI), ระบุแอปพลิเคชัน (Application Awareness), มักมีระบบ IPS ในตัว และ <em>สามารถ</em> ถอดรหัส SSL/TLS เพื่อตรวจหามัลแวร์ได้']
    ]),
    '',
    note('alert-triangle', C.amber, '<strong>NGFW ไม่ได้เห็นทุกอย่างโดยอัตโนมัติ</strong> — การตรวจเนื้อหาที่เข้ารหัสต้องตั้งค่า TLS inspection, ติดตั้งใบรับรองที่เครื่องลูกข่ายเชื่อถือ และมีนโยบายยกเว้นด้านความเป็นส่วนตัว (เช่น เว็บธนาคารหรือสุขภาพ) ถ้าไม่ได้ถอดรหัส NGFW เห็นเพียงข้อมูลบางส่วน เช่น ปลายทางและข้อมูลการเชื่อมต่อ ความสามารถจริงขึ้นกับผลิตภัณฑ์และการตั้งค่า'),
    '',
    firewallFigure(),
    '',
    h4('eye', C.blue, 'IDS vs. IPS'),
    '',
    idsIpsFigures(),
    '',
    rows([
      ['bell', C.blue, '<strong>IDS (Intrusion Detection System)</strong> — ทำงานแบบตรวจจับและแจ้งเตือน เชื่อมต่อแบบขนาน (Out-of-band ผ่าน Network TAP หรือ SPAN/mirror port) ตรวจพบพฤติกรรมผิดปกติแล้วส่ง Alert หรือ Log ไปยังผู้ดูแล แต่ไม่ได้อยู่บนเส้นทางข้อมูลจึงสกัดกั้นแพ็กเก็ตด้วยตัวเองไม่ได้'],
      ['ban', C.red, '<strong>IPS (Intrusion Prevention System)</strong> — ทำงานแบบสกัดกั้นเชิงรุก เชื่อมต่อขวางทางเดินข้อมูลโดยตรง (In-line) เมื่อตรวจพบภัยคุกคามตามนโยบาย จะตัดการเชื่อมต่อ (Reset TCP) หรือทิ้งแพ็กเก็ต (Drop Packet) ทันทีเพื่อปกป้องระบบ']
    ]),
    '',
    staticSim('d41-ids-ips-sim', 'STATIC CASE SET · IDS / IPS', 'ทราฟฟิกแบบเดียวกัน ผ่าน IDS และ IPS ได้ผลต่างกันอย่างไร', 'ชุดกรณีแบบเปิดดู ไม่ใช่ตัวจำลองสด สมมติว่า IPS ตั้งค่าให้บล็อก (prevention mode) ไม่ใช่โหมดเฝ้าดูอย่างเดียว และการตรวจจับขึ้นกับ signature หรือ behavior ที่มีอยู่ ไม่มีระบบใดตรวจจับได้ทุกภัย', [
      idsCase('ทราฟฟิกปกติ', 'ไม่แจ้งเตือน ทราฟฟิกไปถึงเซิร์ฟเวอร์ตามปกติ', 'ผ่านไปถึงเซิร์ฟเวอร์ (มีความหน่วงเพิ่มเล็กน้อยเพราะอยู่บนเส้นทาง)'),
      idsCase('SQL injection ที่ตรง signature', 'ส่ง alert ไป SIEM แต่แพ็กเก็ตต้นฉบับถึงเซิร์ฟเวอร์แล้ว', 'drop แพ็กเก็ตและบันทึก log เพย์โหลดไม่ถึงเซิร์ฟเวอร์'),
      idsCase('การโจมตีใหม่ที่ไม่มี signature (false negative)', 'ไม่แจ้งเตือน', 'ปล่อยผ่าน การวางระบบแบบ inline ไม่ได้ทำให้ตรวจจับได้มากขึ้น'),
      idsCase('ทราฟฟิกปกติที่ถูกจับผิด (false positive)', 'แจ้งเตือนผิด แต่ธุรกิจไม่สะดุด', 'บล็อกทราฟฟิกที่ถูกต้อง ผู้ใช้ได้รับผลกระทบ จึงต้องปรับจูนกฎก่อนเปิดโหมดบล็อก')
    ]),
    '',
    `<div class="reading-example-box">`,
    `<div class="reading-example-title">สถานการณ์ตัวอย่างในโลกจริง (Realistic Operational Scenario): การรับมือการโจมตี SQL Injection — ความแตกต่างระหว่าง IDS (Out-of-band) และ IPS (Inline)</div>`,
    `<div class="reading-example-step"><strong>1. สถานการณ์เริ่มต้น (Initial Situation):</strong> ผู้ไม่ประสงค์ดีบนอินเทอร์เน็ตพยายามส่งเพย์โหลด SQL Injection ผ่านทาง HTTP POST เพื่อดึงข้อมูลรหัสผ่านออกจากฐานข้อมูลขององค์กร</div>`,
    `<div class="reading-example-step"><strong>2. การทำงานของ IDS (Intrusion Detection System — โหมดตรวจจับ):</strong>`,
    `<ul>`,
    `<li>IDS ติดตั้งแบบ <strong>Out-of-band</strong> โดยรับสำเนาทราฟฟิกผ่านทาง SPAN Port / Network TAP</li>`,
    `<li>เมื่อสำเนาของแพ็กเก็ต SQL Injection มาถึง IDS จะวิเคราะห์ Signature และตรวจพบการโจมตีได้สำเร็จ</li>`,
    `<li><strong>ผลลัพธ์:</strong> IDS ส่ง Alert แจ้งเตือนไปยังหน้าจอ SIEM ของทีม SOC แต่เนื่องจาก IDS ไม่ได้ขวางอยู่บนเส้นทางหลัก แพ็กเก็ตอันตรายจึงยังเดินทางเข้าไปถึงเซิร์ฟเวอร์เป้าหมายได้ (Detection only, cannot block packets directly)</li>`,
    `</ul>`,
    `</div>`,
    `<div class="reading-example-step"><strong>3. การทำงานของ IPS (Intrusion Prevention System — โหมดป้องกัน):</strong>`,
    `<ul>`,
    `<li>IPS ติดตั้งแบบ <strong>Inline</strong> ขวางอยู่ตรงกลางเส้นทางจราจรของเครือข่ายก่อนถึงเซิร์ฟเวอร์</li>`,
    `<li>เมื่อแพ็กเก็ตอันตรายชุดเดียวกันเดินทางมาถึง ตัวประมวลผลของ IPS ตรวจจับ Signature ได้แบบเรียลไทม์</li>`,
    `<li><strong>ผลลัพธ์:</strong> IPS สั่ง <strong>Drop Packet</strong> อันตรายนั้นทิ้งทันที และบางผลิตภัณฑ์ยังสร้างกฎชั่วคราวบนไฟร์วอลล์เพื่อบล็อก IP แอดเดรสของผู้โจมตีได้ ทำให้เพย์โหลดนี้ไม่ถึงเว็บเซิร์ฟเวอร์</li>`,
    `</ul>`,
    `</div>`,
    `<div class="reading-example-takeaway">บทเรียนสำคัญ (Key Takeaway): IDS ทำงานแบบ Out-of-band หรือ Passive ผ่านการคัดลอกสัญญาณ จึงทำได้เพียงตรวจจับและส่งสัญญาณเตือน (Alert) แต่ไม่สามารถสกัดกั้นข้อมูลได้ ขณะที่ IPS ติดตั้งแบบ Inline อยู่ในทิศทางไหลของข้อมูล จึงสามารถสกัดกั้น (Block / Drop Packet / Reset Connection) ได้ก่อนที่แพ็กเก็ตจะถึงเป้าหมาย เฉพาะภัยที่ตรวจจับได้และตามนโยบายที่ตั้งไว้</div>`,
    `</div>`,
    '',
    h4('arrow-left-right', C.amber, 'Proxy Server (พร็อกซีเซิร์ฟเวอร์): Forward vs. Reverse'),
    '',
    fig(proxySvg(), 'ทั้งสองแบบรับคำขอแทนแล้วส่งต่อ ความต่างคือเป็นตัวแทนของฝั่งใด เส้นประสีแดงคือขอบเขตระหว่างองค์กรกับอินเทอร์เน็ต'),
    '',
    rows([
      ['users', C.blue, '<strong>Forward Proxy</strong> — ทำหน้าที่เป็นตัวแทนของเครื่องลูกข่ายภายในในการออกสู่อินเทอร์เน็ตภายนอก ช่วยซ่อนไอพีภายใน กรองเนื้อหาเว็บไซต์ (Content Filtering) และแคชข้อมูล'],
      ['server', C.green, '<strong>Reverse Proxy</strong> — ทำหน้าที่เป็นตัวแทนของเซิร์ฟเวอร์ภายในในการรับคำขอจากผู้ใช้บนอินเทอร์เน็ต ช่วยกระจายโหลด (Load Balancing), บีบอัดข้อมูล, และถอดรหัส TLS (SSL/TLS Offloading) แทนเซิร์ฟเวอร์ backend']
    ]),
    '',
    quiz('d4-418-check', '4.1.8 — Devices &amp; Filtering Check', [
      { id: 'd4-418-ids', correct: 'ids',
        en: 'A sensor receives copies of traffic from a switch mirror port. When it sees an exploit attempt, it records an alert in the SIEM, and the original packets still reach the server.',
        enQ: 'Which device is this MOST likely to be?',
        th: 'เซนเซอร์ตัวหนึ่งรับสำเนาทราฟฟิกจาก mirror port ของสวิตช์ เมื่อพบความพยายามเจาะระบบจะบันทึก alert ใน SIEM และแพ็กเก็ตต้นฉบับยังไปถึงเซิร์ฟเวอร์',
        thQ: 'อุปกรณ์นี้น่าจะเป็นข้อใดมากที่สุด?',
        options: [
          { id: 'ips', en: 'An inline IPS', th: 'IPS แบบ inline' },
          { id: 'stateful', en: 'A stateful firewall', th: 'ไฟร์วอลล์แบบ stateful' },
          { id: 'ids', en: 'An out-of-band IDS', th: 'IDS แบบ out-of-band' },
          { id: 'reverse', en: 'A reverse proxy', th: 'พร็อกซีแบบ reverse' }
        ],
        why: 'การรับสำเนาจาก mirror (SPAN) port และแจ้งเตือนโดยแพ็กเก็ตยังถึงปลายทาง คือพฤติกรรมของ IDS แบบ out-of-band IPS ต้องอยู่บนเส้นทางและบล็อกได้ ไฟร์วอลล์ก็อยู่บนเส้นทางและบังคับใช้นโยบาย ส่วน reverse proxy รับคำขอแทนเซิร์ฟเวอร์ ไม่ได้ทำงานจากสำเนาทราฟฟิก' },
      { id: 'd4-418-fw', correct: 'stateful',
        en: 'A firewall must allow replies to web requests that internal users start, while blocking new connections that external hosts try to start. The team wants to avoid opening broad inbound port ranges.',
        enQ: 'Which firewall capability is MOST important?',
        th: 'ไฟร์วอลล์ต้องอนุญาตคำตอบของคำขอเว็บที่ผู้ใช้ภายในเริ่มเอง และบล็อกการเชื่อมต่อใหม่ที่เครื่องภายนอกพยายามเริ่ม โดยไม่ต้องเปิดช่วงพอร์ตขาเข้ากว้าง ๆ',
        thQ: 'ความสามารถใดของไฟร์วอลล์สำคัญที่สุด?',
        options: [
          { id: 'stateless', en: 'Stateless filtering by destination port only', th: 'การกรองแบบ stateless ตามพอร์ตปลายทางอย่างเดียว' },
          { id: 'stateful', en: 'Stateful inspection with a connection state table', th: 'Stateful inspection ที่มีตารางสถานะการเชื่อมต่อ' },
          { id: 'nat', en: 'Port address translation for all outbound traffic', th: 'Port address translation สำหรับทราฟฟิกขาออกทั้งหมด' },
          { id: 'staticnat', en: 'Static NAT that maps each web server to a public IP', th: 'Static NAT ที่จับคู่เว็บเซิร์ฟเวอร์แต่ละเครื่องกับ IP สาธารณะ' }
        ],
        why: 'Stateful firewall บันทึกการเชื่อมต่อที่ภายในเริ่ม แล้วอนุญาตเฉพาะคำตอบที่ตรงกับรายการนั้น จึงไม่ต้องเปิดพอร์ตขาเข้ากว้าง Stateless ต้องเปิดช่วง ephemeral ไว้ล่วงหน้า PAT ไม่ใช่นโยบายความปลอดภัยที่ออกแบบไว้ และการ mirror ทราฟฟิกไม่ได้ควบคุมอะไร' }
    ])
  ].join('\n');
}

// ---------------- 4.1.9 ----------------
function bandSvg() {
  const b = [];
  b.push(`<circle cx="90" cy="100" r="80" fill="none" stroke="${C.amber}" stroke-width="2" stroke-dasharray="6 4"/>`);
  b.push(`<circle cx="90" cy="100" r="48" fill="none" stroke="${C.blue}" stroke-width="2"/>`);
  b.push(glyph('wifi', 78, 88, C.text));
  b.push(t(90, 132, '5 GHz', { size: 13, w: 700, fill: C.blue }), t(90, 170, '2.4 GHz', { size: 13, w: 700, fill: C.amber }));
  b.push(t(190, 40, '2.4 GHz', { size: 14, w: 700, anchor: 'start', fill: C.amber }));
  b.push(t(190, 60, 'ครอบคลุมกว้าง ทะลุผนังดีกว่า', { size: 12, anchor: 'start' }), t(190, 78, 'ช่องน้อย สัญญาณรบกวนมาก', { size: 12, anchor: 'start' }));
  b.push(t(190, 116, '5 GHz', { size: 14, w: 700, anchor: 'start', fill: C.blue }));
  b.push(t(190, 136, 'อัตราส่งสูงกว่า ช่องมากกว่า', { size: 12, anchor: 'start' }), t(190, 154, 'ระยะสั้นกว่า ทะลุผนังน้อยกว่า', { size: 12, anchor: 'start' }));
  return svg('d41-bands', 360, 190, 'เปรียบเทียบแนวโน้ม: วงกว้างแทน 2.4 GHz ที่ครอบคลุมกว้างและทะลุผนังดีกว่าแต่มีช่องน้อยและรบกวนมาก วงเล็กแทน 5 GHz ที่ส่งเร็วกว่ามีช่องมากกว่าแต่ระยะสั้นกว่า ขนาดวงไม่ใช่ระยะทางที่วัดจริง', b.join('\n'));
}

function vpnSvg() {
  const b = [];
  const tunnel = (x1, x2, y) => [
    `<rect x="${x1}" y="${y - 14}" width="${x2 - x1}" height="28" rx="14" fill="none" stroke="${C.green}" stroke-width="3"/>`,
    glyph('lock', (x1 + x2) / 2 - 10, y - 10, C.green, 0.85)
  ].join('');
  // Remote access
  b.push(t(4, 14, 'Remote Access VPN', { size: 14, w: 700, anchor: 'start' }));
  b.push(glyph('laptop', 8, 48, C.text), t(4, 90, 'แล็ปท็อป', { size: 11, anchor: 'start' }), t(4, 106, '+ VPN client', { size: 11, anchor: 'start' }));
  b.push(tunnel(40, 196, 62));
  b.push(t(118, 40, 'อินเทอร์เน็ต / Wi-Fi สาธารณะ', { size: 11, fill: 'var(--text-dim)' }));
  b.push(box(198, 46, 74, 32, C.green, { r: 6 }), t(235, 67, 'VPN GW', { size: 12, w: 700 }));
  b.push(ln(272, 62, 300, 62), glyph('server', 304, 50, C.text), t(316, 90, 'ระบบภายใน', { size: 11 }));
  b.push(t(286, 108, 'ไม่ผ่านทันเนลแล้ว', { size: 11, fill: C.amber }));
  // Site-to-site
  b.push(t(4, 144, 'Site-to-Site VPN', { size: 14, w: 700, anchor: 'start' }));
  b.push(box(4, 156, 60, 40, C.blue, { r: 6, dash: true }), t(34, 180, 'LAN สาขา', { size: 11 }));
  b.push(ln(64, 176, 78, 176), box(78, 160, 48, 32, C.amber, { r: 6 }), t(102, 181, 'FW', { size: 12, w: 700 }));
  b.push(tunnel(128, 232, 176));
  b.push(box(234, 160, 48, 32, C.amber, { r: 6 }), t(258, 181, 'FW', { size: 12, w: 700 }), ln(282, 176, 296, 176));
  b.push(box(296, 156, 60, 40, C.blue, { r: 6, dash: true }), t(326, 180, 'LAN HQ', { size: 11 }));
  b.push(t(180, 218, 'ทันเนลอยู่ระหว่างอุปกรณ์ขอบเครือข่ายสองฝั่ง', { size: 11, fill: 'var(--text-dim)' }));
  return svg('d41-vpn', 360, 226, 'Remote access VPN: ทันเนลเข้ารหัสอยู่ระหว่าง VPN client บนแล็ปท็อปกับ VPN gateway ขององค์กร ทราฟฟิกจาก gateway ถึงระบบภายในไม่ได้อยู่ในทันเนลแล้ว Site-to-site VPN: ทันเนลอยู่ระหว่างไฟร์วอลล์ของสาขากับไฟร์วอลล์ของสำนักงานใหญ่ เครื่องใน LAN ทั้งสองไม่ต้องมี VPN client', b.join('\n'));
}

export function topic9() {
  const wifi = (name, era, cipher, auth, status, ic, color) =>
    `<div style="flex:1 1 150px;min-width:0;border:1px solid var(--line);border-top:4px solid ${color};border-radius:8px;background:var(--panel);padding:var(--space-sm)"><p style="margin:0;display:flex;gap:var(--space-xs);align-items:flex-start">${icon(ic, { size: 20, color, mt: 2 })}<strong>${name}</strong></p><p style="margin:var(--space-xs) 0 0;font-size:0.875rem;color:var(--text-dim)">${era}</p><p style="margin:var(--space-xs) 0 0;font-size:0.9375rem">${cipher}</p><p style="margin:2px 0 0;font-size:0.9375rem">${auth}</p><p style="margin:var(--space-xs) 0 0;font-size:0.875rem;font-weight:700;color:${color}">${status}</p></div>`;
  return [
    h3('topic-4-1-wireless-security', '4.1.9 Wireless Security: Wi-Fi, Bluetooth &amp; VPN: ความมั่นคงปลอดภัยไร้สาย'),
    '',
    'ระบบเครือข่ายไร้สายส่งผ่านข้อมูลผ่านคลื่นวิทยุในที่โล่ง ทำให้ผู้โจมตีสามารถดักรับสัญญาณได้จากระยะไกลโดยไม่ต้องเข้าถึงสายสัญญาณทางกายภาพ หัวข้อนี้แบ่งเป็นสี่ส่วน: คลื่นและมาตรฐาน Wi-Fi, วิวัฒนาการการเข้ารหัส, Bluetooth และ VPN',
    '',
    part('wifi', C.blue, 'ส่วนที่ 1 · มาตรฐานเครือข่ายไร้สาย IEEE 802.11'),
    '',
    fig(bandSvg(), 'ภาพแสดงแนวโน้มเชิงเปรียบเทียบ ไม่ใช่ระยะที่วัดได้จริง ระยะและความเร็วจริงขึ้นกับสภาพแวดล้อม สัญญาณรบกวน ความกว้างช่องสัญญาณ ฮาร์ดแวร์ ข้อกำหนดของแต่ละประเทศ และมาตรฐานที่ใช้'),
    '',
    rows([
      ['radio', C.amber, 'ย่านความถี่ <strong>2.4 GHz</strong> — ส่งสัญญาณได้ไกล ทะลุสิ่งกีดขวางได้ดี แต่มีช่องสัญญาณน้อย (Channels 1, 6, 11 เท่านั้นที่ไม่ทับซ้อนกันเมื่อใช้ช่องกว้าง 20 MHz ตามแผนช่องของอเมริกาเหนือ บางประเทศเปิดถึงช่อง 13 จึงมีชุดอื่นได้) และมีสัญญาณรบกวนสูงจากอุปกรณ์อื่น เช่น Bluetooth และเตาไมโครเวฟ'],
      ['radio', C.blue, 'ย่านความถี่ <strong>5 GHz</strong> — อัตราการรับส่งข้อมูลเร็วกว่า มีช่องสัญญาณมากกว่า แต่ระยะทางส่งสั้นกว่าและทะลุสิ่งกีดขวางได้น้อยกว่า']
    ]),
    '',
    accessPointFigure(),
    '',
    'ยุคสมัยของมาตรฐาน:',
    '',
    `<div style="display:flex;flex-wrap:wrap;gap:var(--space-xs);align-items:center;margin-block:var(--space-md) var(--space-lg)">${['802.11b · 11 Mbps', '802.11g · 54 Mbps', '802.11n · Wi-Fi 4', '802.11ac · Wi-Fi 5', '802.11ax · Wi-Fi 6'].map((s, i, a) => `<span style="border:1px solid var(--line);border-radius:999px;padding:2px 12px;background:var(--panel);font-size:0.9375rem;white-space:nowrap">${s}</span>${i < a.length - 1 ? '<span style="color:var(--text-dim)" aria-hidden="true">→</span>' : ''}`).join('')}</div>`,
    '',
    part('lock', C.green, 'ส่วนที่ 2 · วิวัฒนาการของการเข้ารหัสความปลอดภัย Wi-Fi'),
    '',
    `<div style="display:flex;flex-wrap:wrap;gap:var(--space-sm);margin-block:var(--space-lg)">`,
    wifi('WEP', 'ยุคแรก', 'RC4 + IV 24 บิต', 'รหัสผ่านร่วม', 'ห้ามใช้', 'ban', C.red),
    wifi('WPA', 'มาตรการชั่วคราว', 'TKIP (บน RC4)', 'PSK หรือ 802.1X', 'ล้าสมัย', 'alert-triangle', C.amber),
    wifi('WPA2', 'IEEE 802.11i', 'AES-CCMP', 'PSK หรือ 802.1X', 'ยังใช้แพร่หลาย', 'shield', C.blue),
    wifi('WPA3', 'ปัจจุบัน', 'AES-CCMP · GCMP-256 เฉพาะโหมด Enterprise 192-bit', 'SAE หรือ 802.1X', 'แนะนำ', 'circle-check', C.green),
    `</div>`,
    '',
    rows([
      ['ban', C.red, '<strong>WEP (Wired Equivalent Privacy)</strong> — ใช้งานรหัสลับ RC4 ร่วมกับค่า Initialization Vector (IV) ขนาดสั้นเพียง 24 บิต ซึ่งส่งแบบไม่เข้ารหัส มีข้อบกพร่องทางคณิตศาสตร์ร้ายแรง ถูกถอดรหัสได้ภายในเวลาไม่กี่นาที <strong>ห้ามใช้งานโดยเด็ดขาด</strong>'],
      ['alert-triangle', C.amber, '<strong>WPA (Wi-Fi Protected Access)</strong> — พัฒนาขึ้นเป็นมาตรการชั่วคราวเพื่ออุดช่องโหว่ของ WEP โดยนำโพรโทคอล TKIP (Temporal Key Integrity Protocol) มาใช้ ปัจจุบันถูกยกเลิกและจัดว่าล้าสมัยแล้ว'],
      ['shield', C.blue, '<strong>WPA2 (IEEE 802.11i)</strong> — นำมาตรฐานการเข้ารหัสขั้นสูง <strong>AES (Advanced Encryption Standard)</strong> ร่วมกับ <strong>CCMP</strong> (Counter Mode Cipher Block Chaining Message Authentication Code Protocol) เป็นมาตรฐานหลักที่ใช้งานแพร่หลาย'],
      ['circle-check', C.green, '<strong>WPA3</strong> — มาตรฐานความปลอดภัยสูงสุดในปัจจุบัน ในโหมด Personal ใช้กระบวนการ <strong>SAE (Simultaneous Authentication of Equals)</strong> ป้องกันการโจมตีแบบสุ่มรหัสผ่านออฟไลน์ (Offline Dictionary Attacks) และมีคุณสมบัติ Forward Secrecy ในโหมด Enterprise มี <strong>โหมดความปลอดภัย 192 บิตเป็นทางเลือก</strong> สำหรับองค์กรที่ต้องการระดับสูง ไม่ใช่ทุกระบบ WPA3-Enterprise ที่ใช้โหมดนี้']
    ]),
    '',
    h4('key', C.blue, 'Personal เทียบกับ Enterprise'),
    '',
    sideBySide([
      `<div style="border-top:4px solid var(--re-viz-amber);padding-top:var(--space-sm)"><p style="margin:0;display:flex;gap:var(--space-xs);align-items:flex-start">${icon('key', { size: 22, color: C.amber, mt: 2 })}<strong>Personal (PSK / SAE)</strong></p><ul style="margin:var(--space-xs) 0 0;padding-left:1.25em"><li>ทุกคนใช้รหัสผ่านร่วมเดียวกัน (WPA2-PSK หรือ WPA3-SAE)</li><li>ถอนสิทธิ์รายบุคคลไม่ได้ ถ้ามีคนออกต้องเปลี่ยนรหัสทั้งเครือข่าย</li><li>เหมาะกับบ้านหรือสำนักงานขนาดเล็ก</li></ul></div>`,
      `<div style="border-top:4px solid var(--re-viz-blue);padding-top:var(--space-sm)"><p style="margin:0;display:flex;gap:var(--space-xs);align-items:flex-start">${icon('users', { size: 22, color: C.blue, mt: 2 })}<strong>Enterprise (802.1X)</strong></p><ul style="margin:var(--space-xs) 0 0;padding-left:1.25em"><li>ยืนยันตัวตนรายบุคคลหรือรายอุปกรณ์ผ่าน <strong>802.1X</strong> กับเซิร์ฟเวอร์ <strong>RADIUS</strong></li><li>ถอนสิทธิ์ผู้ใช้คนเดียวได้ทันที และมี log ว่าใครเชื่อมต่อ</li><li>เหมาะกับองค์กร (WPA2-Enterprise หรือ WPA3-Enterprise)</li></ul></div>`
    ], 260),
    '',
    `<div class="reading-callout warning">`,
    `<div class="reading-callout-header">`,
    `<svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    `<span>กับดักข้อสอบ: ความเชื่อผิด ๆ ด้านความปลอดภัย Wi-Fi</span>`,
    `</div>`,
    `<p>สองสิ่งต่อไปนี้ <strong>ไม่ใช่มาตรการรักษาความปลอดภัยที่แท้จริง</strong>:</p>`,
    `<ul>`,
    `<li><strong>MAC Address Filtering:</strong> ผู้โจมตีสามารถดักจับสัญญาณเพื่อดูหมายเลข MAC ของเครื่องที่ได้รับอนุญาต และทำการปลอมแปลง (Spoofing) ได้อย่างง่ายดาย</li>`,
    `<li><strong>Disable SSID Broadcast (ซ่อนชื่อ Wi-Fi):</strong> การซ่อน SSID เพียงละชื่อจากการประกาศเครือข่าย ไม่ได้หยุด Beacon ทั้งหมด และไม่ใช่การเข้ารหัสหรือการพิสูจน์ตัวตน ผู้สังเกตยังอาจทราบชื่อจากการสื่อสารระหว่างการค้นหาและเชื่อมต่อของลูกข่าย จึงควรใช้ WPA2/WPA3 และการตั้งค่าที่เหมาะสม</li>`,
    `</ul>`,
    `</div>`,
    '',
    aside('ส่วนเสริม · WPS และ Rogue AP', '<strong>WPS (Wi-Fi Protected Setup)</strong> ให้เชื่อมต่อด้วย PIN 8 หลักหรือการกดปุ่ม แต่ PIN ถูกตรวจทีละครึ่งจึงเดาได้ในจำนวนครั้งไม่มาก ผู้โจมตีที่ได้ PIN จะได้รหัสผ่าน Wi-Fi ไปด้วย จึงควร <strong>ปิด WPS เมื่อไม่จำเป็น</strong> และเปลี่ยนรหัสผ่านเริ่มต้นของ AP · <strong>Rogue AP</strong> คือ AP ที่ไม่ได้รับอนุญาตแต่เสียบเข้ากับเครือข่ายภายใน เช่น พนักงานนำเราเตอร์มาเสียบเอง จึงเปิดทางเข้า LAN ที่ข้ามการควบคุมทั้งหมด ต่างจาก <strong>Evil Twin</strong> ที่เป็น AP ปลอมชื่อเหมือนของจริงเพื่อหลอกให้ผู้ใช้เชื่อมต่อ ตรวจหาทั้งสองแบบด้วย Wireless IDS/IPS และการสำรวจคลื่นเป็นระยะ'),
    '',
    part('bluetooth', C.blue, 'ส่วนที่ 3 · ความปลอดภัยของระบบ Bluetooth'),
    '',
    'Bluetooth เป็นเครือข่ายไร้สายระยะสั้น (PAN) มาตรฐานรุ่นแรกเผยแพร่เป็น IEEE 802.15.1 ปัจจุบันข้อกำหนดดูแลโดย Bluetooth SIG ภัยสามแบบด้านล่างมีชื่อคล้ายกันแต่ผลต่างกันมาก:',
    '',
    '@@keepwords',
    '| ภัย | ผู้โจมตีทำอะไร | ผลกระทบหลัก |',
    '| :--- | :--- | :--- |',
    '| **Bluejacking** | การส่งข้อความหรือนามบัตรที่ไม่พึงประสงค์ไปยังอุปกรณ์ที่เปิดบลูทูธไว้โดยไม่ได้รับอนุญาต | ก่อความรำคาญ ไม่ทำให้ข้อมูลรั่วไหล (แต่ใช้หลอกล่อ social engineering ได้) |',
    '| **Bluesnarfing** | การเข้าถึงและขโมยข้อมูลลับจากอุปกรณ์ เช่น รายชื่อผู้ติดต่อ รูปภาพ หรือข้อความ | สูญเสีย **Confidentiality** |',
    '| **Bluebugging** | การเข้ายึดครองสิทธิ์ควบคุมอุปกรณ์เพื่อสั่งโทรออก ส่งข้อความ หรือดักฟังการสนทนา | สูญเสียการควบคุมอุปกรณ์ กระทบทั้ง **Confidentiality** และ **Integrity** |',
    '',
    note('shield', C.green, '<strong>แนวป้องกัน</strong> — ปิดโหมดให้ค้นพบได้ (discoverable) เมื่อไม่ใช้งาน จับคู่เฉพาะอุปกรณ์ที่รู้จัก ปฏิเสธคำขอจับคู่ที่ไม่ได้เริ่มเอง และอัปเดตเฟิร์มแวร์ระบบปฏิบัติการให้ทันช่องโหว่'),
    '',
    part('lock', C.green, 'ส่วนที่ 4 · เทคโนโลยี VPN (Virtual Private Network)'),
    '',
    fig(vpnSvg(), 'ทันเนลสีเขียวคือส่วนที่เข้ารหัส สังเกตว่าทันเนลจบที่ VPN gateway หรือไฟร์วอลล์ปลายทาง ไม่ได้ต่อยาวไปถึงเซิร์ฟเวอร์ปลายทาง'),
    '',
    rows([
      ['laptop', C.blue, '<strong>Remote Access VPN</strong> — พนักงานเชื่อมต่อจากภายนอก (Work from Home) ผ่านโปรแกรม Client เข้าสู่เครือข่ายสำนักงาน ทันเนลเริ่มที่อุปกรณ์ของผู้ใช้และจบที่ VPN gateway'],
      ['building', C.amber, '<strong>Site-to-Site VPN</strong> — เชื่อมต่อเครือข่ายของสาขาสองแห่งเข้าด้วยกันอย่างถาวรผ่านเราเตอร์หรือไฟร์วอลล์ เครื่องภายใน LAN ไม่ต้องติดตั้ง client เอง']
    ]),
    '',
    h4('shield', C.blue, 'IPsec (Internet Protocol Security): AH เทียบกับ ESP'),
    '',
    'IPsec เป็นชุดโพรโทคอลรักษาความปลอดภัยระดับ Layer 3 ประกอบด้วย 2 โพรโทคอลย่อยหลัก:',
    '',
    '@@compact',
    '| บริการ | AH (Authentication Header) | ESP (Encapsulating Security Payload) |',
    '| :--- | :--- | :--- |',
    '| Integrity &amp; Authentication | ✓ ตรวจความถูกต้องและต้นทาง | ✓ ตรวจความถูกต้องและต้นทาง |',
    '| Confidentiality (เข้ารหัส) | ✗ *ไม่เข้ารหัสข้อมูล* | ✓ เข้ารหัสได้ (เลือกเปิดตามการตั้งค่า) |',
    '| ส่วนที่ปกป้อง | payload และบางส่วนของ IP header | payload ใน transport mode หรือทั้งแพ็กเก็ตเดิมใน tunnel mode |',
    '| การใช้งาน | พบน้อย ใช้ร่วมกับ NAT ได้ยาก | นิยมใช้งานมากที่สุด เป็นฐานของ VPN ส่วนใหญ่ |',
    '',
    aside('ส่วนเสริม · Transport mode กับ Tunnel mode', 'Transport mode ปกป้อง payload ระหว่างสองโฮสต์โดยคง IP header เดิม Tunnel mode ห่อแพ็กเก็ตเดิมทั้งก้อนไว้ใน IP header ใหม่ จึงใช้กับ site-to-site VPN ระหว่าง gateway'),
    '',
    `<div class="reading-example-box">`,
    `<div class="reading-example-title">สถานการณ์ตัวอย่างในโลกจริง (Realistic Operational Scenario): การป้องกันพนักงานทำงานระยะไกลบน Wi-Fi สาธารณะด้วย VPN และ TLS</div>`,
    `<div class="reading-example-step"><strong>1. สถานการณ์เริ่มต้น (Initial Situation):</strong> "ชานนท์" วิศวกรซอฟต์แวร์นั่งทำงานในร้านกาแฟและเชื่อมต่ออินเทอร์เน็ตผ่าน Wi-Fi สาธารณะที่ไม่มีการตั้งรหัสผ่าน (Open Wi-Fi Network) เพื่อส่งรายงานสรุปผลกำไรเข้าสู่ระบบอินทราเน็ตของบริษัท</div>`,
    `<div class="reading-example-step"><strong>2. ภัยคุกคามบนเครือข่ายสาธารณะ (Threat Analysis):</strong>`,
    `<ul>`,
    `<li>ผู้โจมตีที่นั่งอยู่ในร้านกาแฟเดียวกันเปิดใช้งานโหมดดักฟังข้อมูล (Packet Sniffing) และสร้าง Evil Twin Access Point เพื่อดักจับข้อมูลที่วิ่งผ่านอากาศ</li>`,
    `<li>หากชานนท์ส่งข้อมูลโดยไม่ป้องกัน ผู้โจมตีจะสามารถดักขโมย Session Cookies และเนื้อหารายงานที่เป็นความลับได้</li>`,
    `</ul>`,
    `</div>`,
    `<div class="reading-example-step"><strong>3. การเปิดใช้งาน Remote Access VPN (Technical Defense):</strong>`,
    `<ul>`,
    `<li>ชานนท์เปิดใช้งานโปรแกรม <strong>Remote Access VPN</strong> บนแล็ปท็อปของบริษัท และยืนยันตัวตนด้วย MFA</li>`,
    `<li>ไคลเอนต์สร้างทันเนลที่เข้ารหัสด้วย <strong>IPsec / TLS Tunnel</strong> เชื่อมตรงไปยัง VPN Gateway ของสำนักงานใหญ่</li>`,
    `<li>แพ็กเก็ตทั้งหมดถูกห่อหุ้ม (Encapsulation) และเข้ารหัสด้วยอัลกอริทึม เช่น AES-256 <strong>ตลอดช่วงจากแล็ปท็อปถึง VPN Gateway</strong> หลังจาก gateway ทราฟฟิกเดินในเครือข่ายภายในตามปกติ การป้องกันต่อจากนั้นจึงขึ้นกับ TLS ของแอปและ control ภายใน</li>`,
    `</ul>`,
    `</div>`,
    `<div class="reading-example-step"><strong>4. ผลลัพธ์ความปลอดภัย (Security Outcome):</strong> ผู้โจมตีที่ดักฟังทราฟฟิกในร้านกาแฟจะมองเห็นเพียงแพ็กเก็ตที่ถูกเข้ารหัสวิ่งไปยัง IP แอดเดรสของ VPN Gateway เท่านั้น โดยไม่สามารถอ่านเนื้อหาหรือถอดรหัสข้อมูลภายในได้</div>`,
    `<div class="reading-example-takeaway">บทเรียนสำคัญ (Key Takeaway): Wi-Fi สาธารณะเป็นเครือข่ายที่ไม่น่าเชื่อถือ (Untrusted Network) การใช้งาน Remote Access VPN ที่มีการเข้ารหัสแข็งแรง (IPsec หรือ TLS) ช่วยสร้างช่องทางสื่อสารที่ปลอดภัยถึงขอบเครือข่ายองค์กร ปกป้องข้อมูลจากการดักฟังและ Man-in-the-Middle บนเครือข่ายสาธารณะ</div>`,
    `</div>`,
    '',
    quiz('d4-419-check', '4.1.9 — Wireless &amp; VPN Check', [
      { id: 'd4-419-wifi', correct: 'enterprise',
        en: 'A company with 400 staff uses one shared Wi-Fi password. When employees leave, IT must change the password on every device. Management wants individual accountability and quick revocation.',
        enQ: 'Which change BEST meets these goals?',
        th: 'บริษัทที่มีพนักงาน 400 คนใช้รหัสผ่าน Wi-Fi ร่วมกันหนึ่งชุด เมื่อพนักงานลาออก ฝ่าย IT ต้องเปลี่ยนรหัสผ่านบนทุกอุปกรณ์ ผู้บริหารต้องการให้ตรวจสอบได้รายบุคคลและถอนสิทธิ์ได้รวดเร็ว',
        thQ: 'การเปลี่ยนแปลงใดตอบเป้าหมายนี้ได้ดีที่สุด?',
        options: [
          { id: 'hidden', en: 'Hide the SSID and add MAC address filtering', th: 'ซ่อน SSID และเพิ่ม MAC address filtering' },
          { id: 'longer', en: 'Use a longer shared WPA2-Personal password', th: 'ใช้รหัสผ่านร่วม WPA2-Personal ที่ยาวขึ้น' },
          { id: 'wep', en: 'Switch to WEP with a 128-bit key', th: 'เปลี่ยนไปใช้ WEP ด้วยคีย์ 128 บิต' },
          { id: 'enterprise', en: 'Move to WPA3-Enterprise with 802.1X and RADIUS', th: 'เปลี่ยนเป็น WPA3-Enterprise ด้วย 802.1X และ RADIUS' }
        ],
        why: 'โหมด Enterprise ยืนยันตัวตนรายบุคคลผ่าน 802.1X/RADIUS จึงมี log รายคนและถอนสิทธิ์คนเดียวได้ รหัสผ่านร่วมที่ยาวขึ้นยังเป็นรหัสร่วม การซ่อน SSID และกรอง MAC เลี่ยงได้ง่ายและไม่ใช่การยืนยันตัวตน และ WEP ถูกเจาะได้ไม่ว่าคีย์ยาวเท่าใด' },
      { id: 'd4-419-ah', correct: 'esp',
        en: 'A site-to-site tunnel must keep payloads confidential from anyone observing the internet path, as well as verify integrity.',
        enQ: 'Which IPsec protocol MUST be used to meet the confidentiality requirement?',
        th: 'ทันเนล site-to-site ต้องรักษาความลับของ payload จากผู้ที่สังเกตเส้นทางบนอินเทอร์เน็ต และต้องตรวจความถูกต้องของข้อมูลด้วย',
        thQ: 'ต้องใช้โพรโทคอลใดของ IPsec เพื่อให้ได้การรักษาความลับ?',
        options: [
          { id: 'esp', en: 'ESP with encryption enabled', th: 'ESP ที่เปิดการเข้ารหัส' },
          { id: 'ah', en: 'AH in tunnel mode', th: 'AH ใน tunnel mode' },
          { id: 'ah-transport', en: 'AH in transport mode', th: 'AH ใน transport mode' },
          { id: 'nat', en: 'PAT on the firewalls at both sites', th: 'PAT บนไฟร์วอลล์ของทั้งสองไซต์' }
        ],
        why: 'ESP เป็นโพรโทคอลเดียวใน IPsec ที่ให้การเข้ารหัส และยังตรวจความถูกต้องได้ AH ตรวจความถูกต้องและต้นทางเท่านั้น ไม่เข้ารหัสไม่ว่าใช้ mode ใด และ PAT แปลงที่อยู่โดยไม่เข้ารหัส' }
    ])
  ].join('\n');
}

// ---------------- 4.1.10 ----------------
function threatFigures() {
  const ddos = [
    t(110, 18, 'DDoS', { size: 15, w: 700 }),
    ...[[10, 34], [10, 74], [10, 114], [10, 154]].map(([x, y]) => glyph('monitor', x, y, C.red, 0.85)),
    ...[46, 86, 126, 166].map(y => arrow(34, y, 150, 104, C.red, { sw: 1.5 })),
    glyph('server', 156, 92, C.text), t(168, 136, 'เป้าหมาย', { size: 12 }),
    t(110, 182, 'หลายแหล่งพร้อมกัน', { size: 12, fill: 'var(--text-dim)' })
  ].join('');
  const mitm = [
    t(110, 18, 'Man-in-the-Middle', { size: 15, w: 700 }),
    glyph('laptop', 8, 60, C.text), t(20, 104, 'ผู้ใช้', { size: 12 }),
    glyph('server', 188, 60, C.text), t(194, 104, 'เซิร์ฟเวอร์', { size: 12 }),
    box(84, 52, 52, 40, C.red, { r: 8 }), glyph('eye', 98, 60, C.red),
    arrow(34, 72, 84, 72, C.dim), arrow(136, 72, 186, 72, C.dim),
    ln(34, 140, 186, 140, 'var(--line)', { dash: true }), t(110, 132, 'เส้นทางที่ผู้ใช้คิดว่าเป็น', { size: 11, fill: 'var(--text-dim)' }),
    t(110, 170, 'ดักอ่านหรือแก้ไขระหว่างทาง', { size: 12 })
  ].join('');
  return sideBySide([
    svg('d41-ddos', 220, 190, 'DDoS: เครื่องหลายเครื่องส่งทราฟฟิกพร้อมกันไปยังเซิร์ฟเวอร์เป้าหมายเดียว', ddos, 330),
    svg('d41-mitm', 220, 190, 'Man-in-the-Middle: ผู้โจมตีแทรกตัวระหว่างผู้ใช้กับเซิร์ฟเวอร์ ทราฟฟิกผ่านผู้โจมตีซึ่งอ่านหรือแก้ไขได้ ขณะที่ผู้ใช้คิดว่าคุยกับเซิร์ฟเวอร์โดยตรง', mitm, 330)
  ], 240);
}

function segSvg(id, segmented) {
  const b = [];
  b.push(t(110, 18, segmented ? 'Segmented + นโยบาย' : 'Flat network', { size: 15, w: 700 }));
  b.push(box(6, 36, 70, 40, C.red, { r: 8 }), glyph('bug', 14, 44, C.red), t(56, 61, 'PC', { size: 12, w: 700 }));
  b.push(t(41, 92, 'ถูกเจาะ', { size: 11, fill: C.red }));
  const targets = [['HR', 40], ['App', 96], ['DB', 152]];
  if (!segmented) {
    targets.forEach(([n, y]) => { b.push(box(150, y - 4, 64, 34, C.dim, { r: 6 }), t(182, y + 18, n, { size: 12, w: 600 })); b.push(arrow(76, 56, 150, y + 13, C.red, { sw: 1.75 })); });
    b.push(t(110, 196, 'เข้าถึงได้ทุกเครื่อง', { size: 12, fill: C.red }));
  } else {
    b.push(`<rect x="104" y="30" width="16" height="156" rx="3" fill="${C.amber}"/>`, t(112, 200, 'FW', { size: 11, w: 700 }));
    targets.forEach(([n, y]) => b.push(box(150, y - 4, 64, 34, C.dim, { r: 6 }), t(182, y + 18, n, { size: 12, w: 600 })));
    b.push(arrow(76, 50, 104, 46, C.red, { sw: 1.75 }), glyph('ban', 120, 30, C.red, 0.7));
    b.push(arrow(76, 58, 104, 104, C.red, { sw: 1.75 }));
    b.push(arrow(120, 108, 150, 108, C.green, { sw: 1.75 }), t(135, 100, '443', { size: 10, fill: C.green }));
    b.push(arrow(76, 66, 104, 162, C.red, { sw: 1.75 }), glyph('ban', 120, 150, C.red, 0.7));
  }
  return svg(id, 220, 208, segmented
    ? 'เครือข่ายแบ่งส่วนพร้อมนโยบาย: PC ที่ถูกเจาะพยายามไปยัง HR, App และ DB ไฟร์วอลล์ระหว่างส่วนบล็อกเส้นทางไป HR และ DB และอนุญาตเฉพาะ HTTPS พอร์ต 443 ไปยัง App'
    : 'เครือข่ายแบน: PC ที่ถูกเจาะเข้าถึง HR, App และ DB ได้ทุกเครื่องโดยตรง', b.join('\n'), 330);
}

function purdueSvg() {
  const lv = [
    ['Level 4/5', 'Enterprise IT · อีเมล ERP อินเทอร์เน็ต', C.blue],
    ['Level 3.5', 'Industrial DMZ (IDMZ)', C.amber],
    ['Level 3', 'Site Operations · Historian', C.green],
    ['Level 2', 'Supervisory · HMI, SCADA', C.green],
    ['Level 1', 'Basic Control · PLC, RTU', C.green],
    ['Level 0', 'Physical Process · เซ็นเซอร์ วาล์ว', C.dim]
  ];
  const b = [];
  lv.forEach(([l, d, c], i) => {
    const y = 6 + i * 40;
    b.push(box(4, y, 352, 34, c, { r: 6, dash: l === 'Level 3.5' }), t(14, y + 22, l, { size: 13, w: 700, anchor: 'start' }), t(96, y + 22, d, { size: 12, anchor: 'start' }));
  });
  return svg('d41-purdue', 360, 248, 'ตัวอย่างการจัดชั้นแบบ Purdue: Level 4/5 Enterprise IT, Level 3.5 Industrial DMZ, Level 3 Site Operations, Level 2 Supervisory Control มี HMI และ SCADA, Level 1 Basic Control มี PLC และ RTU และ Level 0 กระบวนการทางกายภาพ', b.join('\n'));
}

function iotSvg() {
  const b = [];
  b.push(box(4, 24, 112, 150, C.amber, { r: 10, dash: true }), t(60, 16, 'IoT segment', { size: 12, w: 700 }));
  [['กล้อง IP', 40], ['หลอดไฟ', 84], ['เซนเซอร์', 128]].forEach(([n, y]) => b.push(glyph('cpu', 14, y, C.amber, 0.85), t(44, y + 15, n, { size: 12, anchor: 'start' })));
  b.push(`<rect x="136" y="24" width="18" height="150" rx="3" fill="${C.red}"/>`, t(145, 190, 'Firewall', { size: 11, w: 700 }));
  b.push(box(244, 24, 112, 64, C.green, { r: 8 }), t(300, 50, 'ระบบจัดการ', { size: 12, w: 700 }), t(300, 70, 'IoT / อัปเดต', { size: 12 }));
  b.push(box(244, 110, 112, 64, C.blue, { r: 8 }), t(300, 136, 'ระบบองค์กร', { size: 12, w: 700 }), t(300, 156, 'HR · ERP · DB', { size: 12 }));
  b.push(arrow(116, 56, 136, 56, C.green, { sw: 1.75 }), arrow(154, 56, 244, 56, C.green, { sw: 1.75 }), t(199, 44, 'อนุญาตเฉพาะ', { size: 11, fill: C.green }), t(199, 78, 'ที่จำเป็น', { size: 11, fill: C.green }));
  b.push(arrow(116, 142, 136, 142, C.red, { sw: 1.75 }), glyph('ban', 186, 130, C.red, 0.9), t(198, 168, 'ปฏิเสธ', { size: 11, fill: C.red }));
  return svg('d41-iot', 360, 198, 'อุปกรณ์ IoT อยู่ใน segment แยก ไฟร์วอลล์อนุญาตเฉพาะการสื่อสารที่จำเป็นไปยังระบบจัดการและอัปเดต IoT และปฏิเสธการเข้าถึงระบบองค์กรอย่าง HR, ERP และฐานข้อมูล', b.join('\n'));
}

export function topic10() {
  return [
    h3('topic-4-1-network-threats-iot', '4.1.10 Network Threats, Embedded Systems &amp; IoT Security: ภัยคุกคามและอุปกรณ์อัจฉริยะ'),
    '',
    'หัวข้อสุดท้ายรวมสามเรื่องที่เกี่ยวกัน: ภัยที่วิ่งบนเครือข่าย, ระบบควบคุมอุตสาหกรรมและระบบฝังตัว และอุปกรณ์ IoT ทั้งสามใช้แนวป้องกันร่วมคือการแบ่งส่วนเครือข่ายพร้อมนโยบายที่บังคับใช้จริง',
    '',
    part('alert-triangle', C.red, 'ส่วนที่ 1 · การจำแนกประเภทภัยคุกคามบนระบบเครือข่าย'),
    '',
    threatFigures(),
    '',
    '@@grid',
    '| ภัยคุกคาม | ทำงานอย่างไร | กระทบคุณสมบัติใด | แนวป้องกัน |',
    '| :--- | :--- | :--- | :--- |',
    '| **DoS / DDoS (Denial of Service)** | การโจมตีเพื่อทำให้บริการหรือระบบไม่สามารถใช้งานได้ DoS มาจากแหล่งเดียว ส่วน **DDoS (Distributed DoS)** มาจากหลายแหล่งพร้อมกัน มักเป็นเครื่องที่ติดมัลแวร์จำนวนมาก (**Botnet**) ภายใต้การสั่งการของ **Botmaster / C2 Server** | Availability | บริการกรองทราฟฟิกต้นทาง (scrubbing/CDN), จำกัดอัตรา, ออกแบบให้ขยายได้ |',
    '| **Man-in-the-Middle (MITM)** | ผู้โจมตีแทรกตัวอยู่ระหว่างกลางของการสื่อสาร เพื่อดักรับหรือเปลี่ยนแปลงข้อมูล เช่น ผ่านการทำ ARP Poisoning หรือ Rogue DHCP Server | Confidentiality, Integrity | TLS ที่ตรวจใบรับรอง, VPN, Dynamic ARP Inspection, DHCP snooping |',
    '| **Spoofing (การปลอมแปลง)** | การปลอมแปลงตัวตน เช่น IP Spoofing (ปลอมไอพีต้นทาง), MAC Spoofing หรือ Email Spoofing | Integrity, Authenticity | กรองที่อยู่ปลอมที่ขอบเครือข่าย, 802.1X, SPF/DKIM/DMARC สำหรับอีเมล |',
    '| **Sniffing (การดักฟังข้อมูล)** | การใช้เครื่องมืออย่าง Wireshark ดักจับแพ็กเก็ตที่วิ่งผ่านเครือข่าย หากไม่มีการเข้ารหัส ข้อมูลความลับจะถูกอ่านได้ทันที | Confidentiality | เข้ารหัส (TLS, SSH, VPN), ใช้ switch แทน hub, port security |',
    '| **Lateral Movement (การเคลื่อนที่ในแนวราบ)** | เมื่อผู้โจมตีเจาะระบบเครื่องแรกสำเร็จ (เช่น เครื่องพนักงานต้อนรับ) จะใช้เครื่องนั้นเป็นฐานสแกนหาช่องโหว่และขยายการควบคุมไปยังเซิร์ฟเวอร์อื่นในเครือข่าย | ทุกด้าน ขยายความเสียหาย | แบ่งส่วนเครือข่ายพร้อมนโยบาย, least privilege, เฝ้าระวังทราฟฟิกภายใน |',
    '',
    aside('ข้อชี้แจงทางเทคนิค · DDoS ไม่จำเป็นต้องมี botnet เสมอ', 'DDoS หมายถึงทราฟฟิกจากหลายแหล่ง ซึ่งมักมาจาก botnet แต่ก็อาจเกิดจากการสะท้อนและขยายทราฟฟิก (reflection/amplification) ผ่านเซิร์ฟเวอร์สาธารณะที่ตั้งค่าไม่รัดกุม หรือจากผู้ร่วมโจมตีที่สมัครใจ จำนวนเครื่องจึงไม่ได้ถึงหลักหมื่นหรือล้านเสมอไป'),
    '',
    h4('git-branch', C.amber, 'การแบ่งส่วนเครือข่ายกับการเคลื่อนที่ในแนวราบ'),
    '',
    sideBySide([segSvg('d41-seg-flat', false), segSvg('d41-seg-split', true)], 240),
    '',
    'ภาพซ้ายและภาพขวามีเครื่องที่ถูกเจาะเหมือนกัน ความต่างคือในเครือข่ายที่แบ่งส่วน ทุกเส้นทางระหว่างส่วนต้องผ่านจุดบังคับนโยบาย ซึ่งอนุญาตเฉพาะ HTTPS ไปยัง App และปฏิเสธเส้นทางอื่น',
    '',
    note('alert-triangle', C.amber, '<strong>การแบ่ง VLAN อย่างเดียวยังไม่พอ</strong> — VLAN แบ่ง broadcast domain แต่ถ้า router หรือ Layer 3 switch ระหว่าง VLAN อนุญาตทุกเส้นทาง ผู้โจมตีก็ยังเคลื่อนที่ได้ การป้องกันเกิดจาก <strong>นโยบายที่บังคับใช้</strong> ระหว่างส่วน เช่น ไฟร์วอลล์หรือ ACL ที่อนุญาตเฉพาะที่จำเป็น (รายละเอียดสถาปัตยกรรมอยู่ใน Objective 4.2)'),
    '',
    staticSim('d41-seg-explorer', 'STATIC COMPARISON · SEGMENTATION EXPLORER', 'เปรียบเทียบเครือข่ายแบนกับเครือข่ายแบ่งส่วน', 'ทั้งสองสถาปัตยกรรมแสดงคู่กันด้านบนแล้ว ไม่ใช่ปุ่มสลับแบบสด ด้านล่างสรุปผลของแต่ละเส้นทาง', [
      reveal('PC ที่ถูกเจาะ → HR', '<p><strong>Flat</strong> — เข้าถึงได้โดยตรง</p><p><strong>Segmented</strong> — ไฟร์วอลล์ปฏิเสธ เพราะไม่มีกฎที่อนุญาต</p>'),
      reveal('PC ที่ถูกเจาะ → App (HTTPS 443)', '<p><strong>Flat</strong> — เข้าถึงได้ทุกพอร์ต</p><p><strong>Segmented</strong> — อนุญาตเฉพาะ 443 ตามนโยบาย พอร์ตอื่นถูกปฏิเสธ App จึงยังต้องป้องกันตัวเองในระดับแอปพลิเคชัน</p>'),
      reveal('PC ที่ถูกเจาะ → DB', '<p><strong>Flat</strong> — เข้าถึงได้โดยตรง</p><p><strong>Segmented</strong> — ปฏิเสธ มีเพียง App ที่ได้รับอนุญาตให้คุยกับ DB</p>')
    ]),
    '',
    part('factory', C.green, 'ส่วนที่ 2 · ระบบฝังตัว (Embedded Systems) และระบบควบคุมทางอุตสาหกรรม (OT / ICS / SCADA)'),
    '',
    rows([
      ['factory', C.green, '<strong>OT (Operational Technology)</strong> — ฮาร์ดแวร์และซอฟต์แวร์ที่ตรวจวัดหรือควบคุมกระบวนการทางกายภาพโดยตรง เช่น สายการผลิต โรงไฟฟ้า ระบบน้ำ'],
      ['layers', C.green, '<strong>ICS (Industrial Control Systems)</strong> — ระบบควบคุมกลุ่มหนึ่งภายใน OT ซึ่ง <strong>SCADA</strong> เป็นรูปแบบหนึ่งที่ควบคุมและเก็บข้อมูลจากหลายพื้นที่ในระยะไกล'],
      ['cpu', C.amber, '<strong>PLC / RTU</strong> — อุปกรณ์ควบคุมระดับล่างที่สั่งงานมอเตอร์ วาล์ว และอ่านเซนเซอร์ RTU มักใช้ที่สถานีห่างไกล ทั้งสองเป็น <strong>ระบบฝังตัว</strong> คือคอมพิวเตอร์เฉพาะงานที่อยู่ในอุปกรณ์'],
      ['monitor', C.blue, '<strong>HMI (Human-Machine Interface)</strong> — หน้าจอที่ผู้ปฏิบัติงานใช้ดูสถานะและสั่งการกระบวนการ']
    ]),
    '',
    plcFigure(),
    '',
    h4('layers', C.green, 'Purdue Model: บริบทเสริมทางเลือก'),
    '',
    fig(purdueSvg(), 'ตัวอย่างการจัดกลุ่มระบบตามหน้าที่ (Optional architecture context) ไม่ใช่สถาปัตยกรรมบังคับสำหรับ OT ทุกระบบ และไม่ใช่เนื้อหาที่ต้องจำเป็นลำดับเลขในข้อสอบ'),
    '',
    rows([
      ['tag', C.dim, '<strong>Level 0 (Physical Process)</strong> — เซ็นเซอร์ วาล์ว มอเตอร์ และอุปกรณ์วัดค่าทางกายภาพ'],
      ['tag', C.green, '<strong>Level 1 (Basic Control)</strong> — อุปกรณ์ควบคุมพื้นฐาน เช่น Programmable Logic Controllers (PLCs) และ Remote Terminal Units (RTUs)'],
      ['tag', C.green, '<strong>Level 2 (Area Supervisory Control)</strong> — หน้าจอควบคุมของผู้ปฏิบัติงาน (Human-Machine Interface: HMI) และระบบควบคุม SCADA ประจำพื้นที่'],
      ['tag', C.green, '<strong>Level 3 (Site Operations)</strong> — ระบบบริหารการผลิตระดับโรงงาน, บันทึกประวัติกระบวนการ (Historians) และระบบอัปเดตระบบอุตสาหกรรม'],
      ['tag', C.amber, '<strong>Level 3.5 (Industrial DMZ — IDMZ)</strong> — ตัวอย่างเขตกันชนสำหรับควบคุมการสื่อสาร IT/OT ตามสถาปัตยกรรมและนโยบายที่เลือก'],
      ['tag', C.blue, '<strong>Level 4 / 5 (Enterprise IT &amp; Corporate Network)</strong> — เครือข่ายสำนักงานทั่วไป อีเมล ระบบ ERP และการเชื่อมต่ออินเทอร์เน็ตภายนอก']
    ]),
    '',
    h4('arrow-left-right', C.blue, 'IT เทียบกับ OT'),
    '',
    '| ประเด็น | IT ทั่วไป | OT / ICS |',
    '| :--- | :--- | :--- |',
    '| ผลของความล้มเหลว | ข้อมูลรั่วหรือบริการหยุด | อาจกระทบ **Safety** ชีวิต สิ่งแวดล้อม และกระบวนการทางกายภาพ |',
    '| ลำดับความสำคัญ | ขึ้นกับความเสี่ยงของระบบ ไม่ได้ให้ Confidentiality สูงสุดทุกกรณี | ต้องประเมิน Safety, ความเชื่อถือได้, ความพร้อมใช้งาน และผลต่อกระบวนการก่อนเปลี่ยนระบบ ลำดับความสำคัญขึ้นกับความเสี่ยงของงาน |',
    '| การหยุดระบบ | มักวางแผนรีบูตหรือแพตช์ได้ | ทำงาน Real-time ต่อเนื่อง หยุดเพื่อรีบูตหรือติดตั้งแพตช์ได้ยาก |',
    '| อายุระบบ | เปลี่ยนรุ่นทุกไม่กี่ปี | มักเป็นระบบเก่า (Legacy Systems) ที่ใช้งานนานหลายสิบปี |',
    '| โพรโทคอล | มักรองรับการยืนยันตัวตนและการเข้ารหัส | โพรโทคอลหลายตัวไม่มีการยืนยันตัวตนในตัว เช่น Modbus, BACnet |',
    '',
    note('shield', C.green, '<strong>การสื่อสารที่จำเป็นของ ICS/SCADA</strong> — แยก IT/OT และอนุญาตเฉพาะเส้นทางที่จำเป็นซึ่งควบคุมและตรวจสอบได้ตามความเสี่ยงและผลต่อกระบวนการ ใช้สถาปัตยกรรมที่เหมาะสม เช่น Firewall/DMZ ส่วน Data Diode เป็นทางเลือกสำหรับความต้องการสื่อสารทางเดียว ไม่ใช่กฎเส้นทางเดียวสำหรับทุกระบบ'),
    '',
    part('cpu', C.amber, 'ส่วนที่ 3 · ความเปราะบางของอุปกรณ์ IoT (Internet of Things)'),
    '',
    'IoT คืออุปกรณ์ขนาดเล็กที่มีเซ็นเซอร์และเชื่อมต่ออินเทอร์เน็ตได้ เช่น กล้องวงจรปิดอัจฉริยะ หลอดไฟอัจฉริยะ หรือเราเตอร์ตามบ้าน',
    '',
    rows([
      ['key', C.red, '<strong>รหัสผ่านเริ่มต้นจากโรงงาน</strong> — มักตั้ง Default Credentials เช่น admin/admin ไว้ ผู้โจมตีเดาได้ทันที'],
      ['refresh-cw', C.red, '<strong>ไม่มีช่องทางอัปเดตเฟิร์มแวร์</strong> — หลายรุ่นไม่ได้รับแพตช์ หรือผู้ผลิตเลิกสนับสนุนแล้ว'],
      ['bug', C.red, '<strong>ถูกนำไปเป็น Botnet</strong> — อุปกรณ์ที่เจาะได้ถูกรวมเป็นเครือข่าย Botnet เพื่อใช้โจมตีต่อ เช่น Mirai Botnet']
    ]),
    '',
    fig(iotSvg(), 'อุปกรณ์ IoT แยกอยู่ใน segment ของตัวเอง ไฟร์วอลล์อนุญาตเฉพาะการสื่อสารที่ต้องใช้ และปฏิเสธการเข้าถึงระบบองค์กร'),
    '',
    rows([
      ['git-branch', C.green, '<strong>แนวทางป้องกันที่ดีที่สุด</strong> — ต้อง <strong>แยกอุปกรณ์ IoT และ OT ออกไปไว้ใน VLAN หรือ Network Segment เฉพาะ</strong> และควบคุมการสื่อสารผ่านไฟร์วอลล์อย่างเข้มงวด ให้คุยได้เฉพาะปลายทางที่จำเป็น'],
      ['key', C.green, '<strong>จัดการ credential</strong> — เปลี่ยนรหัสผ่านเริ่มต้นทุกเครื่องก่อนเชื่อมต่อ และใช้รหัสไม่ซ้ำกัน'],
      ['refresh-cw', C.green, '<strong>อัปเดตเฟิร์มแวร์</strong> — ติดตามและติดตั้งแพตช์ของผู้ผลิตเป็นรอบ'],
      ['shield', C.amber, '<strong>Compensating controls</strong> — อุปกรณ์ที่แพตช์ไม่ได้หรือไม่มีการยืนยันตัวตน ต้องชดเชยด้วยการแยกเครือข่ายที่เข้มขึ้น การจำกัดปลายทาง การเฝ้าระวังพฤติกรรมผิดปกติ และวางแผนเปลี่ยนอุปกรณ์']
    ]),
    '',
    quiz('d4-4110-check', '4.1.10 — Threats, OT &amp; IoT Check', [
      { id: 'd4-4110-lateral', correct: 'policy',
        en: 'After a reception workstation is compromised, an attacker scans and reaches the finance database. The network team had already placed finance servers in their own VLAN, but inter-VLAN routing permits all traffic.',
        enQ: 'What should be done FIRST to limit this lateral movement?',
        th: 'หลังเครื่องของพนักงานต้อนรับถูกเจาะ ผู้โจมตีสแกนและเข้าถึงฐานข้อมูลการเงินได้ ทีมเครือข่ายแยกเซิร์ฟเวอร์การเงินไว้ใน VLAN ของตัวเองแล้ว แต่การ route ระหว่าง VLAN อนุญาตทราฟฟิกทั้งหมด',
        thQ: 'ควรทำสิ่งใดเป็นอันดับแรกเพื่อจำกัดการเคลื่อนที่ในแนวราบนี้?',
        options: [
          { id: 'more-vlans', en: 'Create additional VLANs for every department and floor', th: 'สร้าง VLAN เพิ่มให้ทุกแผนก' },
          { id: 'macfilter', en: 'Enable MAC filtering on every access switch port', th: 'เปิด MAC filtering ทุกพอร์ตของสวิตช์ปลายทาง' },
          { id: 'policy', en: 'Filter inter-VLAN traffic to allow only required flows', th: 'บังคับใช้การกรองระหว่าง VLAN ให้ผ่านเฉพาะทราฟฟิกที่จำเป็น' },
          { id: 'ipv6', en: 'Migrate the finance servers and database to IPv6 addressing', th: 'ย้ายเซิร์ฟเวอร์การเงินไปใช้ที่อยู่ IPv6' }
        ],
        why: 'VLAN แยก broadcast domain แต่ถ้าการ route ระหว่าง VLAN อนุญาตทุกอย่าง ผู้โจมตีก็ยังผ่านได้ สิ่งที่ขาดคือนโยบายที่บังคับใช้ระหว่างส่วน การเพิ่ม VLAN โดยไม่มีนโยบายไม่ช่วย hub ทำให้ดักฟังได้ง่ายขึ้น และ IPv6 ไม่ได้จำกัดการเข้าถึง' },
      { id: 'd4-4110-ot', correct: 'compensate',
        en: 'A water utility&#39;s PLCs run a protocol with no built-in authentication. The vendor no longer issues firmware updates, and stopping the process for replacement is not possible this year.',
        enQ: 'What is the MOST appropriate approach?',
        th: 'PLC ของการประปาแห่งหนึ่งใช้โพรโทคอลที่ไม่มีการยืนยันตัวตนในตัว ผู้ผลิตไม่ออกอัปเดตเฟิร์มแวร์แล้ว และปีนี้ยังหยุดกระบวนการเพื่อเปลี่ยนอุปกรณ์ไม่ได้',
        thQ: 'แนวทางใดเหมาะสมที่สุด?',
        options: [
          { id: 'patch-now', en: 'Force an immediate reboot to apply unofficial patches', th: 'บังคับรีบูตทันทีเพื่อติดตั้งแพตช์ที่ไม่เป็นทางการ' },
          { id: 'internet', en: 'Connect the PLCs to the corporate network for central monitoring', th: 'ต่อ PLC เข้าเครือข่ายองค์กรเพื่อเฝ้าระวังจากส่วนกลาง' },
          { id: 'ignore', en: 'Accept the risk, because OT always prioritizes availability over security', th: 'ยอมรับความเสี่ยง เพราะ OT ให้ความสำคัญกับความพร้อมใช้งานมากกว่าความปลอดภัยเสมอ' },
          { id: 'compensate', en: 'Isolate them and allow only required, monitored paths as compensating controls', th: 'แยกเครือข่ายและอนุญาตเฉพาะเส้นทางที่จำเป็นและมีการเฝ้าระวัง เป็น compensating controls' }
        ],
        why: 'เมื่อแพตช์หรือหยุดระบบไม่ได้ ต้องใช้ compensating controls คือแยกเครือข่ายและอนุญาตเฉพาะเส้นทางที่ควบคุมและเฝ้าระวังได้ พร้อมแผนเปลี่ยนอุปกรณ์ แพตช์ไม่เป็นทางการและการรีบูตกะทันหันเสี่ยงต่อ safety การต่อเข้าเครือข่ายองค์กรเพิ่มช่องทางโจมตี และลำดับความสำคัญของ OT ขึ้นกับความเสี่ยง ไม่ใช่กฎตายตัว' }
    ])
  ].join('\n');
}
