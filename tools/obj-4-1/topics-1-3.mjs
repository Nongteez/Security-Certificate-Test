// Objective 4.1 topics 4.1.1–4.1.3 (Agent 01).
import { C, G, icon, glyph, h3, h4, part, h4plain, rows, note, aside, sideBySide, fig, svg, t, box, ln, arrow, reveal, staticSim, quiz } from './kit.mjs';
import { copperFiberFigures, wiresharkFigure } from './real-images.mjs';

// ---------------- 4.1.1 ----------------
function scopeSvg() {
  const b = [];
  // WAN link between the two sites' routers.
  b.push(`<polyline points="110,100 150,100 150,22 164,22" fill="none" stroke="${C.dim}" stroke-width="2"/><polyline points="271,84 271,22 196,22" fill="none" stroke="${C.dim}" stroke-width="2"/>`);
  b.push(glyph('globe', 168, 10, C.amber));
  b.push(t(180, 50, 'WAN', { size: 14, w: 700 }));
  // Head-office LAN.
  b.push(box(6, 58, 166, 172, C.blue, { dash: true, fill: 'none' }));
  b.push(t(14, 78, 'LAN สำนักงานใหญ่', { size: 13, w: 700, anchor: 'start' }));
  b.push(box(68, 86, 42, 28, C.dim), glyph('router', 77, 88, C.blue, 0.8), t(62, 104, 'Router', { size: 13, anchor: 'end' }));
  b.push(ln(89, 114, 89, 124));
  b.push(box(68, 124, 42, 26, C.dim), glyph('network', 79, 126, C.green, 0.8), t(62, 142, 'Switch', { size: 13, anchor: 'end' }));
  b.push(ln(89, 150, 34, 172), ln(89, 150, 68, 172), ln(89, 150, 124, 172));
  b.push(glyph('monitor', 22, 172, C.text), glyph('monitor', 56, 172, C.text));
  b.push(box(104, 164, 62, 56, C.blue, { dash: true, fill: 'none', r: 10 }));
  b.push(glyph('wifi', 112, 172, C.blue), glyph('smartphone', 138, 172, C.text, 0.9));
  b.push(t(46, 214, 'PC ×2', { size: 13 }), t(135, 213, 'WLAN', { size: 13, w: 700 }));
  // Branch LAN.
  b.push(box(188, 58, 166, 172, C.blue, { dash: true, fill: 'none' }));
  b.push(t(196, 78, 'LAN สาขา', { size: 13, w: 700, anchor: 'start' }));
  b.push(box(250, 86, 42, 28, C.dim), glyph('router', 259, 88, C.blue, 0.8), t(298, 104, 'Router', { size: 13, anchor: 'start' }));
  b.push(ln(271, 114, 271, 124));
  b.push(box(250, 124, 42, 26, C.dim), glyph('network', 261, 126, C.green, 0.8), t(298, 142, 'Switch', { size: 13, anchor: 'start' }));
  b.push(ln(271, 150, 216, 172), ln(271, 150, 250, 172), ln(271, 150, 318, 172));
  b.push(glyph('monitor', 204, 172, C.text), glyph('monitor', 238, 172, C.text), glyph('server', 306, 172, C.text));
  b.push(t(228, 214, 'PC ×2', { size: 13 }), t(318, 214, 'Server', { size: 13 }));
  // PAN.
  b.push(box(6, 244, 348, 58, C.green, { dash: true, fill: 'none', r: 10 }));
  b.push(glyph('smartphone', 22, 261, C.text), glyph('bluetooth', 52, 261, C.blue, 0.9), glyph('headphones', 80, 261, C.text));
  b.push(t(118, 268, 'PAN · เครือข่ายส่วนบุคคล', { size: 13, w: 700, anchor: 'start' }));
  b.push(t(118, 288, 'มือถือ ↔ หูฟัง Bluetooth ระยะใกล้', { size: 13, anchor: 'start' }));
  return svg('d41-scope', 360, 308, 'ขอบเขตเครือข่าย: LAN สองแห่งคือสำนักงานใหญ่และสาขา แต่ละแห่งมี router และ switch ต่อเครื่อง PC โดยสำนักงานใหญ่มี WLAN ผ่าน access point และสาขามี server ทั้งสอง LAN เชื่อมกันผ่าน WAN ด้านล่างเป็น PAN ระหว่างสมาร์ตโฟนกับหูฟัง Bluetooth', b.join('\n'));
}

// One mini panel of the collision/broadcast comparison. hosts: 4 hosts at fixed x; groups describe BD outlines.
function domainPanel(id, title, label, body, counts) {
  return svg(id, 200, 222, label, [t(100, 18, title, { size: 15, w: 700 }), body, t(100, 208, counts, { size: 13, w: 600 })].join('\n'), 300);
}
const HX = [25, 75, 125, 175];
const host = (x, y, name, stroke = C.dim) => box(x - 20, y, 40, 24, stroke, { r: 5 }) + t(x, y + 17, name, { size: 13 });
function domainFigures() {
  const hub = [
    box(4, 30, 192, 156, C.amber, { dash: true, fill: 'none', r: 12 }),
    box(60, 46, 80, 30, C.dim), t(100, 66, 'Hub', { size: 14, w: 600 }),
    ...HX.map(x => ln(100, 76, x, 130)), ...HX.map((x, i) => host(x, 130, 'H' + (i + 1))),
    t(100, 174, 'หนึ่ง collision domain ร่วมกัน', { size: 12, fill: C.amber })
  ].join('');
  const sw = [
    box(4, 30, 192, 146, C.blue, { fill: 'none', r: 12 }),
    box(60, 46, 80, 30, C.dim), t(100, 66, 'L2 Switch', { size: 14, w: 600 }),
    ...HX.map(x => ln(100, 76, x, 130)),
    ...HX.map(x => box(x - 24, 100, 48, 60, C.amber, { dash: true, fill: 'none', r: 6 })),
    ...HX.map((x, i) => host(x, 130, 'H' + (i + 1))),
    t(100, 172, 'หนึ่ง broadcast domain', { size: 12, fill: C.blue })
  ].join('');
  const rt = [
    box(4, 76, 94, 100, C.blue, { fill: 'none', r: 10 }), box(102, 76, 94, 100, C.green, { fill: 'none', r: 10 }),
    box(66, 32, 68, 26, C.dim), t(100, 50, 'Router', { size: 13, w: 600 }),
    ln(80, 58, 50, 84), ln(120, 58, 150, 84),
    box(26, 84, 48, 22, C.dim, { r: 5 }), t(50, 100, 'SW-A', { size: 12 }), box(126, 84, 48, 22, C.dim, { r: 5 }), t(150, 100, 'SW-B', { size: 12 }),
    ln(50, 106, 25, 130), ln(50, 106, 75, 130), ln(150, 106, 125, 130), ln(150, 106, 175, 130),
    ...HX.map((x, i) => host(x, 130, 'H' + (i + 1))),
    t(51, 170, 'subnet A', { size: 12, fill: C.blue }), t(149, 170, 'subnet B', { size: 12, fill: C.green })
  ].join('');
  const vl = [
    box(4, 100, 94, 76, C.blue, { fill: 'none', r: 10 }), box(102, 100, 94, 76, C.green, { fill: 'none', r: 10 }),
    box(52, 46, 96, 30, C.dim), t(100, 66, 'Switch + VLAN', { size: 13, w: 600 }),
    ...HX.map(x => ln(100, 76, x, 130)), ...HX.map((x, i) => host(x, 130, 'H' + (i + 1))),
    t(51, 170, 'VLAN 10', { size: 12, fill: C.blue }), t(149, 170, 'VLAN 20', { size: 12, fill: C.green })
  ].join('');
  return sideBySide([
    domainPanel('d41-dom-hub', 'Hub (Layer 1)', 'Hub: สี่เครื่องอยู่ใน collision domain เดียวกันและ broadcast domain เดียวกัน', hub, 'Collision 1 · Broadcast 1'),
    domainPanel('d41-dom-switch', 'Layer 2 Switch', 'Switch: แต่ละพอร์ตแยก collision domain รวมสี่ แต่ทุกเครื่องยังอยู่ใน broadcast domain เดียว', sw, 'Collision 4 · Broadcast 1'),
    domainPanel('d41-dom-router', 'Router (Layer 3)', 'Router แยกสอง subnet: H1 H2 อยู่ subnet A ผ่าน SW-A และ H3 H4 อยู่ subnet B ผ่าน SW-B มี broadcast domain สองชุด', rt, 'ลิงก์แยก 6 · Broadcast 2'),
    domainPanel('d41-dom-vlan', 'VLAN Switch', 'Switch ที่แบ่ง VLAN: H1 H2 อยู่ VLAN 10 และ H3 H4 อยู่ VLAN 20 มี broadcast domain สองชุดบนสวิตช์ตัวเดียว', vl, 'Collision 4 · Broadcast 2')
  ], 220);
}

function accessSvg() {
  const lane = (y, color, ic, who, gate, res, resSub) => [
    box(4, y, 352, 62, color, { fill: 'none', r: 10 }),
    glyph(ic, 16, y + 19, color), t(48, y + 28, who, { size: 13, w: 700, anchor: 'start' }),
    arrow(108, y + 31, 136, y + 31, C.dim),
    t(188, y + 28, gate, { size: 12, fill: 'var(--text-dim)' }),
    arrow(240, y + 31, 254, y + 31, C.dim),
    t(305, y + 26, res, { size: 13, w: 700 }), t(305, y + 46, resSub, { size: 12, fill: 'var(--text-dim)' })
  ].join('');
  const b = [
    lane(6, C.blue, 'users', 'พนักงาน', 'บัญชีองค์กร', 'Intranet', 'ระบบภายใน'),
    lane(78, C.amber, 'building', 'คู่ค้า', 'ยืนยันตัวตน', 'Extranet', 'สิทธิ์บางส่วน'),
    lane(150, C.green, 'globe', 'สาธารณะ', 'ไม่จำกัดผู้ใช้', 'Internet', 'บริการสาธารณะ')
  ];
  return svg('d41-access', 360, 218, 'ขอบเขตการเข้าถึง: พนักงานใช้บัญชีองค์กรเข้า Intranet ระบบภายใน คู่ค้าผ่านการยืนยันตัวตนเข้า Extranet ได้สิทธิ์บางส่วน และบุคคลทั่วไปเข้าถึงบริการบน Internet โดยไม่จำกัดผู้ใช้', b.join('\n'));
}

export function topic1() {
  const domainCase = (title, uni, bc) => reveal(title, `<p><strong>Known unicast</strong> — ${uni}</p><p><strong>Broadcast</strong> — ${bc}</p>`);
  return [
    h3('topic-4-1-fundamentals-topologies', '4.1.1 Network Fundamentals &amp; Topologies: พื้นฐานเครือข่ายและขอบเขต'),
    '',
    '**Computer Network (เครือข่ายคอมพิวเตอร์)** คือกลุ่มของอุปกรณ์คอมพิวเตอร์ (Nodes หรือ Hosts) สองเครื่องขึ้นไปที่เชื่อมต่อถึงกันผ่านสื่อกลางในการสื่อสาร (Transmission Media) ทั้งแบบใช้สาย (Wired เช่น สายทองแดง UTP, ใยแก้วนำแสง Fiber Optic) หรือไร้สาย (Wireless เช่น คลื่นวิทยุ Radio Frequencies) เพื่อแลกเปลี่ยนข้อมูลและแบ่งปันทรัพยากรร่วมกัน',
    '',
    'หัวข้อนี้ตอบสามคำถามที่ใช้ต่อในทุกหัวข้อของ Objective 4.1: เครือข่ายครอบคลุม **พื้นที่** กว้างแค่ไหน, สัญญาณและ broadcast **กระจาย** ไปถึงใคร และ **ใครได้รับอนุญาต** ให้เข้าถึงเครือข่ายใด',
    '',
    h4('network', C.blue, 'ขอบเขตทางภูมิศาสตร์ของระบบเครือข่าย (Network Scope)'),
    '',
    fig(scopeSvg(), 'ตัวอย่างหนึ่งองค์กร: LAN สองแห่งอยู่คนละเมือง เชื่อมกันด้วย WAN ภายใน LAN สำนักงานใหญ่มี WLAN ผ่าน access point และด้านล่างคือ PAN ของผู้ใช้หนึ่งคน'),
    '',
    rows([
      ['building', C.blue, '<strong>LAN (Local Area Network)</strong> — เครือข่ายท้องถิ่นในขอบเขตจำกัด เช่น ภายในห้องทำงาน อาคารเดี่ยว หรือวิทยาเขตขนาดเล็ก มีความเร็วสูงและอัตราความผิดพลาดต่ำ'],
      ['globe', C.amber, '<strong>WAN (Wide Area Network)</strong> — เครือข่ายบริเวณกว้างที่เชื่อมต่อข้ามเมือง ประเทศ หรือข้ามทวีป เช่น เชื่อม LAN สำนักงานใหญ่กับ LAN สาขาในภาพ โดยมีอินเทอร์เน็ต (Internet) เป็นตัวอย่างของ WAN ที่ใหญ่ที่สุดในโลก'],
      ['wifi', C.blue, '<strong>WLAN (Wireless Local Area Network)</strong> — เครือข่ายท้องถิ่นแบบไร้สายตามมาตรฐาน IEEE 802.11 (Wi-Fi) ยังเป็น LAN เพียงแต่ใช้คลื่นวิทยุแทนสาย'],
      ['bluetooth', C.green, '<strong>PAN (Personal Area Network)</strong> — เครือข่ายส่วนบุคคลระยะใกล้มาก (ประมาณ 10 เมตรตามตัวอย่างทั่วไป ระยะจริงขึ้นกับคลาสของอุปกรณ์และสภาพแวดล้อม) เช่น การเชื่อมต่อผ่าน Bluetooth ระหว่างสมาร์ตโฟนกับหูฟังไร้สาย']
    ]),
    '',
    note('lock', C.green, '<strong>VPN (Virtual Private Network) ไม่ได้บอกขนาดพื้นที่</strong> — VPN คือเครือข่ายเสมือนส่วนตัวที่สร้างช่องทางเข้ารหัสข้อมูล (Encrypted Tunnel) ผ่านเครือข่ายสาธารณะที่ไม่ปลอดภัยอย่างอินเทอร์เน็ต จึงเป็น <em>กลไกเชิงตรรกะ</em> ที่ซ้อนอยู่บนเครือข่ายจริง เช่น วิ่งบน WAN ในภาพ ไม่ใช่ประเภทเครือข่ายตามขนาดแบบ LAN/WAN/PAN รายละเอียดอยู่ในหัวข้อ 4.1.9'),
    '',
    h4('git-branch', C.amber, 'Collision Domain และ Broadcast Domain'),
    '',
    'สองคำนี้ถามคนละคำถาม: <strong>Collision Domain</strong> ถามว่า "ถ้าสองเครื่องส่งพร้อมกัน สัญญาณจะชนกันไหม" ส่วน <strong>Broadcast Domain</strong> ถามว่า "ถ้าเครื่องหนึ่งส่ง broadcast ใครบ้างจะได้รับ"',
    '',
    rows([
      ['zap', C.amber, '<strong>Collision Domain (ขอบเขตการชนกันของสัญญาณ)</strong> — พื้นที่ทางตรรกะในเครือข่ายที่หากมีอุปกรณ์สองเครื่องส่งข้อมูลออกมาพร้อมกัน สัญญาณจะชนกัน (Collision) ทำให้อุปกรณ์อื่นต้องรอ อุปกรณ์อย่าง Hub สร้างเพียง 1 Collision Domain รวมกันทั้งหมด ในขณะที่ Switch แยกแต่ละพอร์ตออกเป็น 1 Collision Domain อิสระ'],
      ['radio', C.blue, '<strong>Broadcast Domain (ขอบเขตการแพร่สัญญาณ)</strong> — พื้นที่ในเครือข่ายที่เมื่ออุปกรณ์ส่งแพ็กเก็ตแบบ Broadcast อุปกรณ์ทุกตัวในขอบเขตนั้นจะได้รับข้อมูล Ethernet ใช้ที่อยู่ปลายทาง <code>FF:FF:FF:FF:FF:FF</code> ส่วน IPv4 subnet-directed broadcast มีบิตส่วน host เป็น 1 ทั้งหมด เช่น <code>192.168.1.255</code> สำหรับ <code>192.168.1.0/24</code> ต้องดู subnet mask ไม่ใช่ดูแค่ .255 Hub และ Switch ปกติไม่กั้น Broadcast Domain มีเพียงอุปกรณ์ Layer 3 อย่าง <strong>Router</strong> หรือการแบ่ง <strong>VLAN</strong> ที่แบ่งแยก Broadcast Domain ออกจากกัน']
    ]),
    '',
    domainFigures(),
    '',
    'อ่านภาพเรียงจากซ้ายไปขวา: Hub ทวนสัญญาณไปทุกพอร์ตจึงชนกันได้ทั้งหมด Switch แยกการชนเป็นรายพอร์ตแต่ broadcast ยังไปทุกพอร์ต Router ไม่ส่งต่อ broadcast ระดับ Layer 2 ข้าม interface จึงแยกเป็นสอง subnet ส่วน VLAN แบ่ง broadcast domain ได้บนสวิตช์ตัวเดียว',
    '',
    aside('ข้อชี้แจงทางเทคนิค', 'คำว่า "หนึ่งพอร์ตหนึ่ง collision domain" เป็นแนวคิดของ Ethernet แบบ half-duplex ในทางปฏิบัติ ลิงก์ switch แบบ full-duplex ส่งและรับได้พร้อมกันบนคนละคู่สาย จึง <strong>ปกติไม่เกิด collision</strong> ส่วนตัวเลข "ลิงก์แยก 6" ในภาพ router หมายถึงลิงก์จุดต่อจุดหกเส้น ไม่ได้แปลว่าทุกพอร์ต router เป็น collision domain เสมอไม่ว่าจะใช้เทคโนโลยีใด'),
    '',
    staticSim('d41-domain-explorer', 'STATIC CASE SET · NETWORK DOMAIN EXPLORER', 'ถ้า H1 ส่งข้อมูล ใครได้รับบ้าง', 'ชุดกรณีแบบเปิดดูตามภาพสี่แบบด้านบน ไม่ใช่ตัวจำลองสด ให้เดาผลก่อนเปิด Known unicast คือ switch รู้แล้วว่า MAC ปลายทางอยู่พอร์ตไหน', [
      domainCase('Hub · H1 ส่งถึง H3', 'Hub ไม่รู้จัก MAC จึงทวนสัญญาณไปทุกพอร์ต H2, H3 และ H4 ได้รับเฟรม แต่ H2 และ H4 ทิ้งเพราะ MAC ไม่ตรง เครื่องที่ดักฟังจึงเห็นทราฟฟิกของคนอื่นได้', 'ถึง H2, H3 และ H4 ทุกเครื่อง'),
      domainCase('L2 Switch · H1 ส่งถึง H3', 'Switch ดู MAC ปลายทางใน MAC Address Table แล้วส่งออกเฉพาะพอร์ตของ H3 ถ้ายังไม่รู้จัก MAC ปลายทาง (unknown unicast) จะ flood ไปทุกพอร์ตใน VLAN เดียวกันยกเว้นพอร์ตต้นทาง จนกว่าจะเรียนรู้', 'ถึง H2, H3 และ H4 เพราะ broadcast domain เดียวกัน'),
      domainCase('Router · H1 (subnet A) ส่งถึง H3 (subnet B)', 'H1 ส่งเฟรมถึง router ซึ่งเป็น default gateway router ตรวจ IP ปลายทาง แล้วส่งต่อออก interface ฝั่ง subnet B ไปยัง H3 ในเฟรมใหม่', 'ถึง H2 และ interface ฝั่ง A ของ router เท่านั้น router ไม่ส่งต่อ broadcast นี้ไป subnet B จึงไม่ถึง H3 และ H4'),
      domainCase('VLAN Switch · H1 (VLAN 10)', 'ถึง H2 ซึ่งอยู่ VLAN 10 เดียวกันได้โดยตรง แต่ถ้าจะถึง H3 ใน VLAN 20 ต้องผ่าน router หรือ Layer 3 switch ก่อน', 'ถึง H2 เท่านั้น ไม่ข้ามไป VLAN 20 แม้อยู่บนสวิตช์ตัวเดียวกัน')
    ]),
    '',
    h4('users', C.blue, 'ขอบเขตการเข้าถึงทางสถาปัตยกรรม: Intranet, Extranet และ Internet'),
    '',
    'สามคำนี้แบ่งตาม <strong>ใครได้รับอนุญาต</strong> ไม่ได้แบ่งตามขนาดพื้นที่เหมือน LAN/WAN',
    '',
    fig(accessSvg(), 'แต่ละแถวคือกลุ่มผู้ใช้ ประตูที่ต้องผ่าน และสิ่งที่เข้าถึงได้ ภาพนี้ไม่ได้หมายความว่าเครือข่ายทั้งสามต้องซ้อนกันทางกายภาพ'),
    '',
    rows([
      ['users', C.blue, '<strong>Intranet</strong> — เครือข่ายภายในองค์กรที่จำกัดให้เข้าถึงได้เฉพาะพนักงานขององค์กรเท่านั้น'],
      ['building', C.amber, '<strong>Extranet</strong> — เครือข่ายภายในที่เปิดให้คู่ค้า พันธมิตรทางธุรกิจ หรือลูกค้าที่ได้รับอนุญาตสามารถเข้าถึงได้บางส่วนผ่านการยืนยันตัวตนที่ปลอดภัย'],
      ['globe', C.green, '<strong>Internet</strong> — เครือข่ายสาธารณะทั่วโลกที่เชื่อมต่อเครือข่ายนับล้านเข้าด้วยกัน และไม่มีหน่วยงานใดหน่วยงานหนึ่งเป็นเจ้าของแต่เพียงผู้เดียว']
    ]),
    '',
    quiz('d4-411-check', '4.1.1 — Network Scope &amp; Domains Check', [
      { id: 'd4-411-vlan', correct: 'vlan',
        en: 'A small office has one managed Layer 2 switch. Broadcast traffic from the guest devices reaches the accounting workstations, and the budget does not allow replacing the switch.',
        enQ: 'What is the BEST way to separate the two broadcast domains?',
        th: 'สำนักงานเล็กแห่งหนึ่งมี managed Layer 2 switch เพียงตัวเดียว ทราฟฟิก broadcast จากอุปกรณ์ของแขกไปถึงเครื่องฝ่ายบัญชี และงบประมาณไม่พอเปลี่ยนสวิตช์',
        thQ: 'วิธีใดเหมาะที่สุดในการแยก broadcast domain ทั้งสองออกจากกัน?',
        options: [
          { id: 'hub', en: 'Connect the guest devices through a hub', th: 'ต่ออุปกรณ์ของแขกผ่าน hub' },
          { id: 'ports', en: 'Move the guest devices to different switch ports', th: 'ย้ายอุปกรณ์ของแขกไปพอร์ตอื่นของสวิตช์' },
          { id: 'vlan', en: 'Assign the two groups to separate VLANs', th: 'กำหนดสองกลุ่มให้อยู่คนละ VLAN' },
          { id: 'duplex', en: 'Enable full-duplex mode on every port', th: 'เปิดโหมด full-duplex ทุกพอร์ต' }
        ],
        why: 'VLAN แบ่ง broadcast domain บนสวิตช์ตัวเดิมได้ จึงตอบโจทย์โดยไม่ต้องเปลี่ยนอุปกรณ์ การย้ายพอร์ตยังอยู่ broadcast domain เดิม hub ทำให้ทุกอย่างแย่ลงเพราะรวม collision domain และ full-duplex ลด collision แต่ไม่กั้น broadcast ถ้าสองกลุ่มต้องคุยกันต้องผ่าน router หรือ Layer 3 switch' },
      { id: 'd4-411-extranet', correct: 'extranet',
        en: 'A manufacturer lets authenticated suppliers view only their own purchase orders on an internal portal. Employees use a separate internal wiki, and the public website is open to everyone.',
        enQ: 'Which term BEST describes the supplier portal?',
        th: 'ผู้ผลิตรายหนึ่งให้ซัพพลายเออร์ที่ยืนยันตัวตนแล้วดูเฉพาะใบสั่งซื้อของตนบนพอร์ทัลภายใน พนักงานใช้วิกิภายในแยกต่างหาก และเว็บไซต์สาธารณะเปิดให้ทุกคน',
        thQ: 'คำใดอธิบายพอร์ทัลของซัพพลายเออร์ได้ดีที่สุด?',
        options: [
          { id: 'intranet', en: 'Intranet', th: 'เครือข่าย Intranet' },
          { id: 'extranet', en: 'Extranet', th: 'เครือข่าย Extranet' },
          { id: 'internet', en: 'Internet', th: 'เครือข่าย Internet' },
          { id: 'pan', en: 'Personal area network', th: 'เครือข่ายส่วนบุคคล (PAN)' }
        ],
        why: 'Extranet คือส่วนของเครือข่ายภายในที่เปิดให้คู่ค้าภายนอกที่ยืนยันตัวตนแล้วเข้าถึงได้บางส่วน Intranet จำกัดเฉพาะพนักงาน (คือวิกิภายใน) Internet คือส่วนสาธารณะ (คือเว็บไซต์) และ PAN เป็นการแบ่งตามระยะทาง ไม่ใช่ตามสิทธิ์การเข้าถึง' }
    ])
  ].join('\n');
}

// ---------------- 4.1.2 ----------------
const OSI = [
  { n: 7, en: 'Application', th: 'ชั้นการประยุกต์', g: G.app, ic: 'app-window',
    fn: 'ทำหน้าที่เป็นจุดเชื่อมต่อระหว่างผู้ใช้งานหรือโปรแกรมประยุกต์กับบริการเครือข่าย',
    proto: 'HTTP, HTTPS, DNS, SSH, FTP, SFTP, SMTP, DHCP, Telnet', pdu: 'Data / Messages' },
  { n: 6, en: 'Presentation', th: 'ชั้นการนำเสนอข้อมูล', g: G.app, ic: 'file-text',
    fn: 'ทำหน้าที่จัดรูปแบบ แปลงรหัสข้อมูล (Data Formatting), การบีบอัดข้อมูล (Compression) และการเข้ารหัส/ถอดรหัสความปลอดภัย (Encryption / Decryption)',
    proto: 'TLS/SSL, ASCII, Unicode, JSON, XML, JPEG, MP4', pdu: 'Data' },
  { n: 5, en: 'Session', th: 'ชั้นเซสชัน', g: G.app, ic: 'link',
    fn: 'ทำหน้าที่สร้าง (Establish), บริหารจัดการ (Maintain) และยกเลิกการเชื่อมต่อเซสชัน (Terminate) ระหว่างสองแอปพลิเคชัน Session Layer เป็นแนวคิดการสร้าง บริหาร และยุติเซสชันระหว่างแอปพลิเคชัน ส่วน sockets เป็น API/นามธรรมของจุดปลายการสื่อสารที่แอปใช้เรียกบริการเครือข่าย ไม่ใช่โพรโทคอลประจำ Session Layer',
    proto: 'ตัวอย่างที่มักยกมา: RPC (Remote Procedure Call), NetBIOS', pdu: 'Data' },
  { n: 4, en: 'Transport', th: 'ชั้นการขนส่งข้อมูล', g: G.transport, ic: 'package',
    fn: 'ทำหน้าที่ส่งข้อมูลแบบจุดต่อจุดระหว่างโฮสต์ (Host-to-Host End-to-End Communication), ควบคุมการไหลของข้อมูล (Flow Control), ตรวจจับข้อผิดพลาด และกำหนดหมายเลขพอร์ต (Port Numbers)',
    proto: 'TCP (เน้นความน่าเชื่อถือ ตรวจสอบข้อมูล) และ UDP (ไม่มีการจับมือ ภาระน้อยกว่า)', pdu: '<strong>Segment</strong> (TCP) หรือ <strong>Datagram</strong> (UDP)' },
  { n: 3, en: 'Network', th: 'ชั้นเครือข่าย', g: G.network, ic: 'route',
    fn: 'ทำหน้าที่กำหนดหมายเลขที่อยู่เชิงตรรกะ (Logical IP Addressing) และเลือกเส้นทางการส่งข้อมูลข้ามเครือข่าย (Routing)',
    proto: 'IPv4, IPv6, ICMP, IPsec · อุปกรณ์: Routers, Layer 3 Switches', pdu: '<strong>Packet</strong>' },
  { n: 2, en: 'Data Link', th: 'ชั้นเชื่อมโยงข้อมูล', g: G.link, ic: 'network',
    fn: 'ทำหน้าที่ควบคุมการเข้าถึงสื่อกลาง (Media Access Control: MAC), กำหนดหมายเลขที่อยู่ทางกายภาพ (Physical MAC Address) และตรวจจับข้อผิดพลาดในระดับเฟรม แบ่งออกเป็น 2 ชั้นย่อย: LLC (Logical Link Control) และ MAC (Media Access Control)',
    proto: 'Ethernet (IEEE 802.3), Wi-Fi (IEEE 802.11) · อุปกรณ์: Switches, Bridges, Network Interface Cards (NIC)', pdu: '<strong>Frame</strong>' },
  { n: 1, en: 'Physical', th: 'ชั้นกายภาพ', g: G.phys, ic: 'cable',
    fn: 'ทำหน้าที่แปลงข้อมูลดิจิทัลให้เป็นสัญญาณทางกายภาพ (ไฟฟ้า, แสง, คลื่นวิทยุ) เพื่อส่งผ่านตัวกลาง',
    proto: 'สายทองแดง UTP (RJ45), ใยแก้วนำแสง (Fiber Optic), Hubs, Repeaters, เสาสัญญาณไร้สาย', pdu: '<strong>Bits</strong> (0 และ 1)' }
];
export { OSI };

function osiStack() {
  const groupLabel = (txt, color) => `<p style="margin:var(--space-md) 0 var(--space-xs);font-size:0.8125rem;font-weight:700;color:${color};letter-spacing:0.02em">${txt}</p>`;
  const row = L => `<div id="d41-osi-l${L.n}" style="display:flex;gap:var(--space-sm);align-items:flex-start;border:1px solid var(--line);border-left:6px solid ${L.g};border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)">${icon(L.ic, { size: 22, color: L.g, mt: 2 })}<div style="min-width:0;flex:1"><p style="margin:0;font-weight:700">Layer ${L.n} — ${L.en} Layer <span style="font-weight:400;color:var(--text-dim)">(${L.th})</span></p><p style="margin:var(--space-xs) 0 0">${L.fn}</p><p style="margin:var(--space-xs) 0 0;font-size:0.9375rem"><span style="color:var(--text-dim)">โพรโทคอล/มาตรฐาน/อุปกรณ์:</span> ${L.proto}</p><p style="margin:2px 0 0;font-size:0.9375rem"><span style="color:var(--text-dim)">PDU:</span> ${L.pdu}</p></div></div>`;
  const out = ['<div class="d41-osi-stack" style="margin-block:var(--space-lg)">'];
  out.push(groupLabel('LAYER 7–5 · ฟังก์ชันฝั่งแอปพลิเคชัน', G.app));
  OSI.slice(0, 3).forEach(L => out.push(row(L)));
  out.push(groupLabel('LAYER 4 · TRANSPORT', G.transport));
  out.push(row(OSI[3]));
  out.push(groupLabel('LAYER 3 · NETWORK', G.network));
  out.push(row(OSI[4]));
  out.push(groupLabel('LAYER 2 · DATA LINK', G.link));
  out.push(row(OSI[5]));
  out.push(groupLabel('LAYER 1 · PHYSICAL', 'var(--text-dim)'));
  out.push(row(OSI[6]));
  out.push('</div>');
  return out.join('\n');
}

function encapSvg() {
  // Five rows; each row shows the PDU after that stage on the sender side.
  const B = (x, w, y, label, color, fill = 'var(--panel)') => box(x, y, w, 30, color, { r: 4, fill }) + t(x + w / 2, y + 20, label, { size: 13, w: 600 });
  const rowLabel = (y, s) => t(4, y, s, { size: 13, w: 700, anchor: 'start' });
  const DATA = (x, y) => B(x, 132, y, 'Data', G.app);
  const b = [];
  let y = 22;
  b.push(rowLabel(y, 'L7–5 · Application data'), DATA(150, y + 8)); y += 58;
  b.push(rowLabel(y, 'L4 · TCP Segment'), B(100, 50, y + 8, 'TCP', G.transport), DATA(150, y + 8)); y += 58;
  b.push(rowLabel(y, 'L3 · IP Packet'), B(50, 50, y + 8, 'IP', G.network), B(100, 50, y + 8, 'TCP', G.transport), DATA(150, y + 8)); y += 58;
  b.push(rowLabel(y, 'L2 · Ethernet Frame'), B(4, 46, y + 8, 'Eth', G.link), B(50, 50, y + 8, 'IP', G.network), B(100, 50, y + 8, 'TCP', G.transport), DATA(150, y + 8), B(282, 48, y + 8, 'FCS', G.link)); y += 58;
  b.push(rowLabel(y, 'L1 · Bits บนสื่อกลาง'), t(4, y + 30, '1 0 1 1 0 0 1 0 1 1 1 0 0 1 0 1 …', { size: 14, anchor: 'start', mono: true, fill: 'var(--text-dim)' }));
  // Bracket notes for header / trailer.
  b.push(t(27, 268, 'header', { size: 12, fill: 'var(--text-dim)' }), t(306, 268, 'trailer', { size: 12, fill: 'var(--text-dim)' }));
  return svg('d41-encap', 336, 330, 'Encapsulation ฝั่งผู้ส่ง: ข้อมูลแอปพลิเคชันได้ TCP header เป็น segment ได้ IP header เป็น packet ได้ Ethernet header ด้านหน้าและ FCS trailer ด้านหลังเป็น frame แล้วส่งเป็นบิตบนสื่อกลาง', b.join('\n'), 520);
}

export function topic2() {
  const step = (n, html) => `<li style="margin-top:var(--space-xs)">${html}</li>`;
  return [
    h3('topic-4-1-osi-model', '4.1.2 OSI 7-Layer Reference Model: แบบจำลองอ้างอิง 7 ชั้น'),
    '',
    'ในปี 1984 องค์การระหว่างประเทศว่าด้วยการมาตรฐาน (ISO) ได้กำหนดมาตรฐาน **OSI 7-Layer Reference Model (Open Systems Interconnection)** ขึ้น เพื่อเป็นกรอบแนวคิดเชิงตรรกะสำหรับการออกแบบและทำความเข้าใจกระบวนการสื่อสารระหว่างระบบคอมพิวเตอร์ที่หลากหลาย',
    '',
    'แบบจำลองนี้แบ่งงานสื่อสารออกเป็นชั้น แต่ละชั้นให้บริการแก่ชั้นที่อยู่เหนือขึ้นไป ประโยชน์ด้านความมั่นคงปลอดภัยคือใช้ระบุได้ว่าภัยหรือ control หนึ่งทำงานที่ <em>ชั้นใด</em> เช่น การปลอม MAC อยู่ที่ Layer 2 ส่วนการกรองตาม IP อยู่ที่ Layer 3',
    '',
    h4('layers', C.blue, 'วิธีจำลำดับชั้น'),
    '',
    rows([
      ['arrow-up-right', C.blue, 'จากชั้นล่างสุด (Layer 1) ขึ้นไปสู่ชั้นบนสุด (Layer 7): <strong>P</strong>lease <strong>D</strong>o <strong>N</strong>ot <strong>T</strong>hrow <strong>S</strong>ausage <strong>P</strong>izza <strong>A</strong>way = Physical, Data Link, Network, Transport, Session, Presentation, Application'],
      ['info', C.dim, 'ส่วนเสริมสำหรับผู้ที่จำจากบนลงล่าง (Layer 7 → Layer 1): <strong>A</strong>ll <strong>P</strong>eople <strong>S</strong>eem <strong>T</strong>o <strong>N</strong>eed <strong>D</strong>ata <strong>P</strong>rocessing สองประโยคนี้เรียงชั้นเดียวกันแต่อ่านคนละทิศ']
    ]),
    '',
    h4('layers', C.blue, 'แบบจำลองทั้ง 7 ชั้น: หน้าที่ โพรโทคอล และหน่วยข้อมูล'),
    '',
    'อ่านจาก Layer 7 ลงไป Layer 1 ตามทิศที่ข้อมูลถูกเตรียมก่อนส่ง สีแถบด้านซ้ายแบ่งกลุ่มชั้นและใช้ชุดเดียวกับหัวข้อ 4.1.3 ชื่อกลุ่มเขียนกำกับไว้ทุกกลุ่ม',
    '',
    osiStack(),
    '',
    aside('ข้อชี้แจงทางเทคนิค', 'การจัด TLS ไว้ที่ Layer 6 เป็นการจับคู่ตามแนวคิด (เพราะทำหน้าที่เข้ารหัส) แต่ในทางปฏิบัติ TLS ทำงานเหนือ TCP และอยู่ใน Application layer ของ TCP/IP ส่วน SSL เป็นรุ่นเก่าที่เลิกใช้แล้ว RPC ก็เช่นกัน มักยกเป็นตัวอย่าง Layer 5 แต่โพรโทคอลจริงหลายตัวครอบคลุมหลายชั้นและไม่ได้ตรงกับชั้น OSI หนึ่งชั้นพอดี'),
    '',
    h4('cable', C.dim, 'Physical Layer: สายทองแดงเทียบกับใยแก้วนำแสง'),
    '',
    sideBySide([
      `<div style="border-top:4px solid var(--re-viz-amber);padding-top:var(--space-sm)"><p style="margin:0;display:flex;gap:var(--space-xs);align-items:flex-start">${icon('zap', { size: 22, color: C.amber, mt: 2 })}<strong>สายทองแดง UTP (RJ45)</strong></p><ul style="margin:var(--space-xs) 0 0;padding-left:1.25em"><li>ส่งข้อมูลเป็น <strong>สัญญาณไฟฟ้า</strong></li><li>ไวต่อสัญญาณรบกวนแม่เหล็กไฟฟ้า (EMI) และคลื่นวิทยุ (RFI) สายบิดเกลียวช่วยลดได้แต่ไม่ขจัด</li><li>สัญญาณไฟฟ้าแผ่ออกนอกสายได้ และการต่อสาย (tap) ทำได้ง่ายกว่า จึงต้องคุมการเข้าถึงทางกายภาพ</li></ul></div>`,
      `<div style="border-top:4px solid var(--re-viz-blue);padding-top:var(--space-sm)"><p style="margin:0;display:flex;gap:var(--space-xs);align-items:flex-start">${icon('sun', { size: 22, color: C.blue, mt: 2 })}<strong>ใยแก้วนำแสง (Fiber Optic)</strong></p><ul style="margin:var(--space-xs) 0 0;padding-left:1.25em"><li>ส่งข้อมูลด้วย <strong>คลื่นแสง (Photons)</strong> ผ่านแกนแก้วหรือพลาสติก</li><li>ทนต่อ EMI/RFI สูงมาก เพราะสัญญาณเป็นแสง ไม่ใช่ไฟฟ้า</li><li>ดักรับได้ยากกว่าสายทองแดงมาก <strong>แต่ไม่ใช่เป็นไปไม่ได้</strong> เช่น การดัดสายให้แสงรั่ว หรือการต่อ optical tap จึงยังต้องเข้ารหัสข้อมูลที่อ่อนไหว</li></ul></div>`
    ], 260),
    '',
    copperFiberFigures(),
    '',
    h4('package', C.green, 'Encapsulation และ Decapsulation: ข้อมูลถูกห่อทีละชั้น'),
    '',
    'เมื่อส่งข้อมูล ข้อมูลดิบจากแอปพลิเคชัน (Data) จะถูกเติมส่วนหัว (Header) ทีละชั้นจากบนลงล่าง เรียกว่า **Encapsulation** เมื่อฝั่งรับได้รับสัญญาณ จะถอดส่วนหัวออกทีละชั้นย้อนกลับขึ้นไปจนถึงแอปพลิเคชัน เรียกว่า **Decapsulation** ภาพด้านล่างใช้ตัวอย่างหน้าเว็บที่ส่งผ่าน TCP/IP บน Ethernet:',
    '',
    fig(encapSvg(), 'แต่ละแถวคือหน่วยข้อมูลหลังผ่านชั้นนั้น: Data → Segment (เติม TCP header ที่มีพอร์ต) → Packet (เติม IP header ที่มี IP ต้นทาง/ปลายทาง) → Frame (เติม Ethernet header ที่มี MAC และ FCS trailer ไว้ตรวจความผิดพลาด) → Bits'),
    '',
    staticSim('d41-encap-explorer', 'STATIC WALKTHROUGH · ENCAPSULATION EXPLORER', 'เดินทีละขั้น: ฝั่งผู้ส่งห่อ ฝั่งผู้รับแกะ', 'ลำดับขั้นแบบอ่านได้ทั้งหมด ไม่ใช่ตัวจำลองที่กด Next/Previous ได้ ตัวอย่างแบบง่าย: เว็บเบราว์เซอร์ส่งคำขอผ่าน TCP/IP บน Ethernet', [
      sideBySide([
        `<p style="margin:0;font-weight:700">ฝั่งผู้ส่ง (Encapsulation · บนลงล่าง)</p><ol style="margin:var(--space-xs) 0 0;padding-left:1.5em">${[
          'แอปพลิเคชันสร้างข้อมูล เช่น คำขอ HTTP (Data)',
          'TCP เติม header ที่มีพอร์ตต้นทาง พอร์ตปลายทาง และหมายเลขลำดับ ได้ <strong>Segment</strong>',
          'IP เติม header ที่มี IP ต้นทางและปลายทาง ได้ <strong>Packet</strong>',
          'Ethernet เติม header ที่มี MAC ต้นทางและปลายทางของ hop นี้ และต่อท้ายด้วย <strong>FCS trailer</strong> ได้ <strong>Frame</strong>',
          'การ์ดเครือข่ายส่งเฟรมออกเป็น <strong>Bits</strong> บนสื่อกลาง'
        ].map((s, i) => step(i, s)).join('')}</ol>`,
        `<p style="margin:0;font-weight:700">ฝั่งผู้รับ (Decapsulation · ล่างขึ้นบน)</p><ol style="margin:var(--space-xs) 0 0;padding-left:1.5em">${[
          'การ์ดเครือข่ายรับบิตแล้วประกอบกลับเป็นเฟรม',
          'ตรวจ FCS ถ้าไม่ตรงจะทิ้งเฟรม ถ้าตรงและ MAC ปลายทางเป็นของตน จะถอด Ethernet header และ trailer ออก',
          'IP ตรวจว่า IP ปลายทางเป็นของตน แล้วถอด IP header ส่ง segment ให้ TCP',
          'TCP เรียงลำดับข้อมูล ตอบรับ (ACK) และใช้พอร์ตปลายทางเลือกโปรแกรมที่ต้องรับ',
          'แอปพลิเคชันได้รับข้อมูลเดิม (Data)'
        ].map((s, i) => step(i, s)).join('')}</ol>`
      ], 260)
    ]),
    '',
    aside('ข้อจำกัดของตัวอย่าง', 'ภาพนี้เป็นแบบง่าย: ไม่ใช่ทุกชั้น OSI ที่เติม header แยกให้เห็นจริง Layer 5 และ 6 มักไม่มี header ของตนเอง ถ้าใช้ TLS จะมี record header ของ TLS อยู่ในส่วน Data ถ้าใช้ UDP แทน TCP หน่วยข้อมูล Layer 4 จะเรียกว่า <strong>Datagram</strong> และเมื่อผ่าน router แต่ละ hop จะถอดและสร้าง Ethernet header ใหม่ โดย IP header ยังอยู่'),
    '',
    quiz('d4-412-check', '4.1.2 — OSI Model Check', [
      { id: 'd4-412-pdu', correct: 'packet',
        en: 'A firewall rule allows or denies traffic only by comparing source and destination IP addresses.',
        enQ: 'At which OSI layer, and with which PDU, does this rule PRIMARILY operate?',
        th: 'กฎไฟร์วอลล์ข้อหนึ่งอนุญาตหรือปฏิเสธทราฟฟิกโดยเทียบเฉพาะ IP ต้นทางและปลายทาง',
        thQ: 'กฎนี้ทำงานที่ชั้น OSI ใดและกับหน่วยข้อมูลใดเป็นหลัก?',
        options: [
          { id: 'frame', en: 'Layer 2, frame', th: 'Layer 2 กับ Frame' },
          { id: 'segment', en: 'Layer 4, segment', th: 'Layer 4 กับ Segment' },
          { id: 'bits', en: 'Layer 1, bits', th: 'Layer 1 กับ Bits' },
          { id: 'packet', en: 'Layer 3, packet', th: 'Layer 3 กับ Packet' }
        ],
        why: 'IP address เป็นที่อยู่เชิงตรรกะของ Layer 3 ซึ่งหน่วยข้อมูลคือ Packet ถ้ากฎดูพอร์ตด้วยจะเกี่ยวกับ Layer 4 (Segment) Layer 2 ใช้ MAC address กับ Frame และ Layer 1 เป็นสัญญาณบิตที่ไม่มีที่อยู่' },
      { id: 'd4-412-fiber', correct: 'emi',
        en: 'A plant runs network cabling next to large electric motors and also wants cabling that is harder to tap than copper.',
        enQ: 'Which statement about fiber-optic cabling is MOST accurate?',
        th: 'โรงงานแห่งหนึ่งต้องเดินสายเครือข่ายใกล้มอเตอร์ไฟฟ้าขนาดใหญ่ และต้องการสายที่ดักสัญญาณได้ยากกว่าสายทองแดง',
        thQ: 'ข้อความใดเกี่ยวกับสายใยแก้วนำแสงถูกต้องที่สุด?',
        options: [
          { id: 'immune-tap', en: 'It is immune to interference and cannot be tapped', th: 'ไม่ได้รับผลจากสัญญาณรบกวนและดักสัญญาณไม่ได้เลย' },
          { id: 'emi', en: 'It resists EMI, but tapping is harder rather than impossible', th: 'ทนต่อ EMI แต่การดักสัญญาณทำได้ยากขึ้น ไม่ใช่เป็นไปไม่ได้' },
          { id: 'electric', en: 'It carries electrical signals that are shielded from motors', th: 'ส่งสัญญาณไฟฟ้าที่มีชีลด์ป้องกันจากมอเตอร์' },
          { id: 'layer2', en: 'It is a Layer 2 control that encrypts frames', th: 'เป็น control ระดับ Layer 2 ที่เข้ารหัสเฟรม' }
        ],
        why: 'ใยแก้วนำแสงส่งเป็นแสงจึงทนต่อ EMI/RFI สูงมาก และดักได้ยากกว่าทองแดง แต่ยังดักได้ด้วยวิธีเฉพาะ จึงไม่ควรบอกว่าดักไม่ได้เลย สายใยแก้วไม่ได้ส่งสัญญาณไฟฟ้า และเป็นสื่อกลาง Layer 1 ที่ไม่เข้ารหัสข้อมูลเอง' }
    ])
  ].join('\n');
}

// ---------------- 4.1.3 ----------------
function mappingSvg() {
  const top = 40, rh = 36, gap = 6;
  const y = i => top + i * (rh + gap);          // OSI row i (0 = Layer 7)
  const b = [t(80, 24, 'OSI Model · 7 ชั้น', { size: 14, w: 700 }), t(283, 24, 'TCP/IP · 4 ชั้น', { size: 14, w: 700 })];
  const color = [G.app, G.app, G.app, G.transport, G.network, G.link, G.link];
  OSI.forEach((L, i) => {
    b.push(box(4, y(i), 152, rh, color[i], { r: 6 }));
    b.push(`<rect x="4" y="${y(i)}" width="8" height="${rh}" rx="3" fill="${color[i]}"/>`);
    b.push(t(20, y(i) + 23, `${L.n} ${L.en}`, { size: 14, w: 600, anchor: 'start' }));
  });
  const groups = [
    { name: 'Application', rows: [0, 1, 2], c: G.app },
    { name: 'Transport', rows: [3], c: G.transport },
    { name: 'Internet', rows: [4], c: G.network },
    { name: 'Network Access', rows: [5, 6], c: G.link }
  ];
  groups.forEach(gr => {
    const y1 = y(gr.rows[0]), y2 = y(gr.rows[gr.rows.length - 1]) + rh;
    b.push(box(210, y1, 146, y2 - y1, gr.c, { r: 6 }));
    b.push(`<rect x="${348}" y="${y1}" width="8" height="${y2 - y1}" rx="3" fill="${gr.c}"/>`);
    b.push(t(279, (y1 + y2) / 2 + 5, gr.name, { size: 14, w: 700 }));
    gr.rows.forEach(r => b.push(ln(156, y(r) + rh / 2, 210, (y1 + y2) / 2, gr.c, { sw: 1.75 })));
  });
  return svg('d41-osi-tcpip', 360, top + 7 * (rh + gap) + 4, 'OSI ทางซ้ายเจ็ดชั้นจับคู่กับ TCP/IP ทางขวาสี่ชั้น: Application, Presentation และ Session รวมเป็น Application ของ TCP/IP, Transport ตรงกับ Transport, Network ตรงกับ Internet และ Data Link กับ Physical รวมเป็น Network Access', b.join('\n'), 600);
}

export function topic3() {
  return [
    h3('topic-4-1-tcp-ip-mapping', '4.1.3 TCP/IP 4-Layer Architecture Mapping: แบบจำลอง TCP/IP ในทางปฏิบัติ'),
    '',
    'ในขณะที่แบบจำลอง OSI ถูกสร้างขึ้นเพื่อเป็นมาตรฐานอ้างอิงทางทฤษฎี เครือข่ายอินเทอร์เน็ตที่ใช้งานจริงทั่วโลกสร้างขึ้นบนสถาปัตยกรรมที่พัฒนาภายใต้กระทรวงกลาโหมสหรัฐฯ (DoD / DARPA) เรียกว่า **TCP/IP Model (Internet Protocol Suite)** ซึ่งยุบรวมชั้นสื่อสารเหลือเพียง 4 ชั้นหลัก',
    '',
    h4('arrow-left-right', C.blue, 'วางสองแบบจำลองเทียบกัน'),
    '',
    fig(mappingSvg(), 'ซ้ายคือ OSI ขวาคือ TCP/IP ช่องที่สูงเท่ากันคือหน้าที่เดียวกัน เส้นเชื่อมแสดงความสัมพันธ์เชิงแนวคิด ไม่ใช่ทิศทางการไหลของแพ็กเก็ต'),
    '',
    rows([
      ['app-window', G.app, '<strong>Application (TCP/IP)</strong> = OSI Layer 7, 6 และ 5 รวมกัน เพราะในทางปฏิบัติแอปพลิเคชันจัดการรูปแบบข้อมูล การเข้ารหัส และเซสชันเอง'],
      ['package', G.transport, '<strong>Transport</strong> = OSI Layer 4 เหมือนกัน คือ TCP และ UDP พร้อมหมายเลขพอร์ต'],
      ['route', G.network, '<strong>Internet</strong> = OSI Layer 3 (Network) คือ IP และการเลือกเส้นทาง'],
      ['network', G.link, '<strong>Network Access / Link</strong> = OSI Layer 2 และ 1 รวมกัน คือการส่งเฟรมบนลิงก์และสัญญาณบนสื่อกลาง']
    ]),
    '',
    h4('table', C.blue, 'ตารางเปรียบเทียบ: หน่วยข้อมูล โพรโทคอล และ control ด้านความปลอดภัย'),
    '',
    'เลข (L1–L4) ในวงเล็บคือลำดับชั้นของ TCP/IP นับจากล่างขึ้นบน อย่าสับสนกับเลขชั้นของ OSI',
    '',
    '| OSI 7-Layer (ทฤษฎี) | TCP/IP 4-Layer (ใช้งานจริง) | Data Unit (PDU) | Key Protocols | Hardware &amp; Security Controls |',
    '| :--- | :--- | :--- | :--- | :--- |',
    '| Layer 7 Application · Layer 6 Presentation · Layer 5 Session | **Application Layer (L4)** | Data / Messages | HTTP, HTTPS, DNS, SSH, FTP, SMTP, DHCP | Application Proxy, Next-Gen Firewall (NGFW), Web Application Firewall (WAF) |',
    '| Layer 4 Transport | **Transport Layer (L3)** | Segment / Datagram | TCP, UDP | Stateful Inspection Firewall, Port Numbers / Sockets |',
    '| Layer 3 Network | **Internet Layer (L2)** | Packet | IPv4, IPv6, ICMP, IPsec | Routers, Layer 3 Switches, Packet-Filtering Firewall |',
    '| Layer 2 Data Link · Layer 1 Physical | **Network Access / Link Layer (L1)** | Frame / Bits | Ethernet, 802.11 Wi-Fi, ARP, MAC, สื่อทางกายภาพ | Layer 2 Switches, WAPs, Network Interface Cards (NICs), Hubs, สายสัญญาณ |',
    '',
    'ในแบบจำลอง TCP/IP 4 ชั้นนี้ **ARP** อยู่ในชั้น Link / Network Access ทำหน้าที่หา Link-layer address (MAC) ของปลายทางหรือ next hop บนลิงก์ IPv4 เดียวกัน',
    '',
    wiresharkFigure(),
    '',
    h4('shield', C.green, 'ทำไมต้องรู้ทั้งสองแบบจำลอง'),
    '',
    rows([
      ['target', C.blue, '<strong>จุดประสงค์ต่างกัน</strong> — OSI เป็นภาษากลางสำหรับอธิบายและแยกปัญหา ส่วน TCP/IP คือโครงสร้างที่โพรโทคอลบนอินเทอร์เน็ตใช้จริง ข้อสอบมักใช้เลขชั้น OSI เช่น "Layer 7 firewall"'],
      ['shield', C.green, '<strong>อุปกรณ์ความปลอดภัยถูกเรียกตามชั้นที่ตรวจได้ลึกที่สุด</strong> — packet filter ดูถึง Layer 3–4, stateful firewall ติดตามการเชื่อมต่อของ Layer 4, WAF และ NGFW ดูเนื้อหาระดับ Layer 7'],
      ['info', C.dim, '<strong>ของจริงไม่ได้ตรงชั้นพอดีเสมอ</strong> — ARP ทำงานระหว่าง Layer 2 กับ 3, TLS อยู่ระหว่าง Transport กับ Application และ NGFW ตัวเดียวตรวจได้หลายชั้น การจับคู่ชั้นจึงเป็นเครื่องมือคิด ไม่ใช่กฎตายตัว']
    ]),
    '',
    staticSim('d41-mapping-explorer', 'STATIC CASE SET · OSI / TCP-IP MAPPING', 'เปรียบเทียบชั้น TCP/IP กับชั้น OSI ที่ตรงกัน', 'แผนภาพด้านบนแสดงครบทุกคู่อยู่แล้ว ชุดนี้ให้ทดสอบความจำก่อนเปิดดู ไม่ใช่ตัวจำลองสด', [
      reveal('TCP/IP Application', '<p>ตรงกับ OSI Layer 7 Application, Layer 6 Presentation และ Layer 5 Session ตัวอย่าง: HTTP, DNS, SSH, TLS ตามการจับคู่เชิงแนวคิด</p>'),
      reveal('TCP/IP Transport', '<p>ตรงกับ OSI Layer 4 Transport: TCP (Segment) และ UDP (Datagram)</p>'),
      reveal('TCP/IP Internet', '<p>ตรงกับ OSI Layer 3 Network: IPv4, IPv6, ICMP, IPsec</p>'),
      reveal('TCP/IP Network Access', '<p>ตรงกับ OSI Layer 2 Data Link และ Layer 1 Physical: Ethernet, Wi-Fi, ARP, สายและสัญญาณ</p>')
    ]),
    '',
    quiz('d4-413-check', '4.1.3 — OSI / TCP-IP Mapping Check', [
      { id: 'd4-413-map', correct: 'app',
        en: 'A vendor describes its web application firewall as inspecting HTTP requests. A colleague asks where this fits in the four-layer TCP/IP model.',
        enQ: 'Which TCP/IP layer BEST matches the traffic the WAF inspects?',
        th: 'ผู้ขายอธิบายว่า web application firewall ของตนตรวจคำขอ HTTP เพื่อนร่วมงานถามว่าอยู่ชั้นใดของ TCP/IP 4 ชั้น',
        thQ: 'ชั้นใดของ TCP/IP ตรงกับทราฟฟิกที่ WAF ตรวจมากที่สุด?',
        options: [
          { id: 'transport', en: 'Transport', th: 'ชั้น Transport' },
          { id: 'internet', en: 'Internet', th: 'ชั้น Internet' },
          { id: 'app', en: 'Application', th: 'ชั้น Application' },
          { id: 'access', en: 'Network Access', th: 'ชั้น Network Access' }
        ],
        why: 'HTTP เป็นโพรโทคอลระดับแอปพลิเคชัน ซึ่งใน TCP/IP คือชั้น Application (รวม OSI Layer 5–7) Transport จัดการพอร์ตและการเชื่อมต่อ Internet จัดการ IP และเส้นทาง ส่วน Network Access จัดการเฟรมบนลิงก์ ชั้นล่างเหล่านี้จึงพาเนื้อหาคำขอ HTTP ไปเป็น payload โดยไม่ได้ตีความเนื้อหานั้น' },
      { id: 'd4-413-osi4', correct: 'combined',
        en: 'A student says that TCP/IP has fewer layers because it simply removes the OSI Session and Presentation functions.',
        enQ: 'Which statement BEST corrects the student?',
        th: 'นักศึกษาคนหนึ่งบอกว่า TCP/IP มีชั้นน้อยกว่าเพราะตัดหน้าที่ Session และ Presentation ของ OSI ทิ้งไป',
        thQ: 'ข้อความใดแก้ความเข้าใจนี้ได้ดีที่สุด?',
        options: [
          { id: 'combined', en: 'They still exist inside the TCP/IP Application layer', th: 'หน้าที่เหล่านั้นยังอยู่ในชั้น Application ของ TCP/IP' },
          { id: 'transport', en: 'Those functions moved into the TCP/IP Transport layer', th: 'หน้าที่เหล่านั้นย้ายไปอยู่ในชั้น Transport ของ TCP/IP' },
          { id: 'unneeded', en: 'Those functions are not needed on the modern internet', th: 'หน้าที่เหล่านั้นไม่จำเป็นบนอินเทอร์เน็ตสมัยใหม่' },
          { id: 'link', en: 'Those functions are handled by the Network Access layer', th: 'หน้าที่เหล่านั้นถูกจัดการโดยชั้น Network Access' }
        ],
        why: 'TCP/IP รวมหน้าที่ของ OSI Layer 5, 6 และ 7 ไว้ในชั้น Application เดียว แอปพลิเคชันและไลบรารี เช่น TLS ยังจัดการรูปแบบข้อมูล การเข้ารหัส และเซสชันอยู่ Transport ดูแลพอร์ตและการส่งระหว่างโฮสต์ ส่วน Network Access ดูแลลิงก์ ไม่ได้รับหน้าที่ระดับแอปพลิเคชัน' }
    ])
  ].join('\n');
}
