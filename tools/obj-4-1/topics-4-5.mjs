// Objective 4.1 topics 4.1.4–4.1.5 (Agent 01).
import { C, G, icon, glyph, h3, h4, part, rows, note, aside, sideBySide, fig, svg, t, box, ln, arrow, reveal, staticSim, quiz } from './kit.mjs';

const bin8 = n => n.toString(2).padStart(8, '0');

// ---------------- 4.1.4 ----------------
function ipv4Svg() {
  const ip = [192, 168, 1, 50], mask = [255, 255, 255, 0];
  const b = [];
  const octRow = (y, vals, title, netColor, hostColor) => {
    b.push(t(4, y - 8, title, { size: 13, w: 700, anchor: 'start' }));
    vals.forEach((v, i) => {
      const x = 4 + i * 88, c = i < 3 ? netColor : hostColor;
      b.push(box(x, y, 84, 52, c, { r: 6 }));
      b.push(t(x + 42, y + 21, String(v), { size: 16, w: 700 }));
      b.push(t(x + 42, y + 42, bin8(v), { size: 13, mono: true, fill: 'var(--text-dim)' }));
      if (i < 3) b.push(t(x + 88 - 2, y + 30, '.', { size: 16, w: 700 }));
    });
  };
  octRow(30, ip, 'IP address 192.168.1.50', C.blue, C.green);
  octRow(120, mask, 'Subnet mask /24 = 255.255.255.0', C.blue, C.green);
  // Brackets: network (first 24 bits) and host (last 8 bits).
  b.push(`<polyline points="6,184 6,192 262,192 262,184" fill="none" stroke="${C.blue}" stroke-width="2"/>`);
  b.push(`<polyline points="270,184 270,192 352,192 352,184" fill="none" stroke="${C.green}" stroke-width="2"/>`);
  b.push(t(134, 212, 'Network ID · 24 บิต', { size: 13, w: 700, fill: C.blue }));
  b.push(t(311, 212, 'Host ID · 8 บิต', { size: 13, w: 700, fill: C.green }));
  return svg('d41-ipv4-bits', 360, 222, 'ที่อยู่ 192.168.1.50 แบ่งเป็นสี่ octet ขนาด 8 บิต: 11000000, 10101000, 00000001 และ 00110010 subnet mask /24 คือ 255.255.255.0 หรือบิต 1 จำนวน 24 บิตตามด้วย 0 จำนวน 8 บิต จึงมี Network ID 24 บิตแรกและ Host ID 8 บิตสุดท้าย', b.join('\n'));
}

function classSvg() {
  const b = [];
  const bar = (y, name, net, note, color) => {
    b.push(t(4, y + 4, name, { size: 13, w: 700, anchor: 'start' }), t(356, y + 4, note, { size: 12, anchor: 'end', fill: 'var(--text-dim)' }));
    const W = 352, nw = W * net / 32;
    b.push(box(4, y + 12, nw, 28, color, { r: 4 }), t(4 + nw / 2, y + 31, `Network ${net}`, { size: 12, w: 600 }));
    b.push(box(4 + nw, y + 12, W - nw, 28, C.green, { r: 4 }), t(4 + nw + (W - nw) / 2, y + 31, `Host ${32 - net}`, { size: 12, w: 600 }));
  };
  bar(14, 'Class A · /8', 8, 'องค์กรใหญ่มาก', C.blue);
  bar(68, 'Class B · /16', 16, 'องค์กรขนาดกลาง', C.blue);
  bar(122, 'Class C · /24', 24, 'เครือข่ายเล็ก', C.blue);
  return svg('d41-classes', 360, 172, 'ระบบคลาสแบบดั้งเดิม: Class A ใช้ 8 บิตแรกเป็น network และ 24 บิตเป็น host, Class B ใช้ 16 ต่อ 16 และ Class C ใช้ 24 ต่อ 8', b.join('\n'));
}

function natSvg() {
  const b = [];
  b.push(box(4, 6, 148, 228, C.blue, { dash: true, fill: 'none', r: 10 }), t(78, 26, 'เครือข่ายภายใน', { size: 13, w: 700 }));
  [['192.168.1.10', 44], ['192.168.1.11', 112], ['192.168.1.12', 180]].forEach(([ip, y]) => {
    b.push(glyph('monitor', 12, y, C.text), t(40, y + 17, ip, { size: 12, anchor: 'start', mono: true }));
    b.push(ln(146, y + 12, 166, 120, C.dim, { sw: 1.5 }));
  });
  b.push(box(166, 92, 76, 56, C.amber, { r: 8 }), t(204, 114, 'NAT/PAT', { size: 13, w: 700 }), t(204, 134, 'gateway', { size: 12 }));
  b.push(t(204, 168, 'ภายนอก', { size: 12, fill: 'var(--text-dim)' }), t(204, 186, '203.0.113.5', { size: 12, mono: true }));
  b.push(arrow(242, 120, 282, 120, C.dim));
  b.push(glyph('globe', 292, 96, C.amber), t(304, 146, 'Internet', { size: 13, w: 700 }));
  b.push(t(305, 170, '198.51.100.20', { size: 12, mono: true }), t(305, 188, ':443', { size: 12, mono: true }));
  return svg('d41-nat', 360, 240, 'เครื่องภายในสามเครื่อง 192.168.1.10, .11 และ .12 ออกอินเทอร์เน็ตผ่าน NAT/PAT gateway ซึ่งใช้ที่อยู่ภายนอก 203.0.113.5 เพียงหมายเลขเดียว ไปยังเซิร์ฟเวอร์ 198.51.100.20 พอร์ต 443', b.join('\n'));
}

export function topic4() {
  const worked = (summary, steps) => reveal(summary, `<ol style="margin:0;padding-left:1.5em">${steps.map(s => `<li style="margin-top:var(--space-xs)">${s}</li>`).join('')}</ol>`);
  return [
    h3('topic-4-1-ipv4-cidr-nat', '4.1.4 IPv4 Addressing, Subnetting, Classes &amp; NAT: ระบบหมายเลขไอพีเวอร์ชัน 4'),
    '',
    'หัวข้อนี้ไล่จากโครงสร้างของที่อยู่หนึ่งตัว ไปสู่การแบ่ง subnet, ระบบคลาสในอดีต, ช่วงที่อยู่พิเศษ และจบที่ NAT ซึ่งทำให้หลายเครื่องใช้ที่อยู่สาธารณะร่วมกันได้',
    '',
    h4('binary', C.blue, 'IPv4 (Internet Protocol version 4): ที่อยู่ 32 บิต'),
    '',
    'IPv4 เป็นระบบระบุตำแหน่งเชิงตรรกะขนาด **32 บิต** แบ่งออกเป็น 4 ส่วนย่อยเรียกว่า อ็อกเท็ต (Octets) แต่ละอ็อกเท็ตมีขนาด 8 บิต (ค่า 0–255) เขียนคั่นด้วยจุดในรูปแบบตัวเลขฐานสิบ (Dotted-Decimal Notation เช่น 192.168.1.1) ที่อยู่ทุกตัวแบ่งออกเป็น 2 ส่วนหลักเสมอ:',
    '',
    rows([
      ['network', C.blue, '<strong>Network ID</strong> — ระบุว่าอุปกรณ์อยู่ในเครือข่ายย่อย (Subnet) ใด'],
      ['monitor', C.green, '<strong>Host ID</strong> — ระบุตัวตนเฉพาะของเครื่องอุปกรณ์ภายในเครือข่ายย่อยนั้น']
    ]),
    '',
    fig(ipv4Svg(), 'ตัวอย่าง 192.168.1.50/24: บิต 1 ใน subnet mask บอกว่าบิตตำแหน่งนั้นของที่อยู่เป็นส่วน network ส่วนบิต 0 เป็นส่วน host'),
    '',
    'ที่อยู่ยาว 32 บิตจึงมีรูปแบบทั้งหมด $2^{32}$ หรือประมาณ 4.3 พันล้านหมายเลข แต่ตัวเลขนี้ <em>ไม่ใช่</em> จำนวนที่อยู่สาธารณะที่แจกให้ใช้บนอินเทอร์เน็ตได้ เพราะบางช่วงสงวนไว้สำหรับ private, loopback, multicast และการใช้งานพิเศษอื่น',
    '',
    h4('calculator', C.blue, 'CIDR และการคำนวณ Subnet'),
    '',
    '**CIDR (Classless Inter-Domain Routing)** ใช้เครื่องหมายทับระบุจำนวนบิตของเน็ตเวิร์ก (Slash Notation) แทนการผูกกับคลาส เพื่อลดการสูญเสียหมายเลขไอพีในระบบคลาส เช่น /24 หมายถึง Subnet Mask 255.255.255.0 มีบิตของโฮสต์เหลือ 8 บิต รองรับหมายเลขไอพีได้ $2^8 = 256$ หมายเลข ใช้งานได้จริง 254 โฮสต์ เนื่องจากหัก Network Address และ Broadcast Address ออก',
    '',
    String.raw`$$\text{Total} = 2^{\,32-p}$$`,
    '',
    String.raw`$$\text{Usable} = 2^{\,32-p} - 2$$`,
    '',
    'โดย $p$ คือความยาว prefix (Total = จำนวนที่อยู่ทั้งหมด, Usable = จำนวนโฮสต์ที่ใช้ได้) สูตร Usable ใช้กับ prefix ไม่เกิน /30 ส่วน /31 และ /32 เป็นกรณีพิเศษตามตารางด้านล่าง',
    '',
    'ที่อยู่แรกของ subnet (บิต host เป็น 0 ทั้งหมด) คือ **Network Address** ที่อยู่สุดท้าย (บิต host เป็น 1 ทั้งหมด) คือ **Broadcast Address** ที่อยู่ระหว่างกลางคือโฮสต์ที่ใช้งานได้',
    '',
    staticSim('d41-subnet-calc', 'PRECOMPUTED TABLE · IPV4 SUBNET CALCULATOR', 'ผลคำนวณที่ตรวจแล้วสำหรับตัวอย่างมาตรฐาน', 'ตารางคำนวณไว้ล่วงหน้า ไม่ใช่เครื่องคำนวณที่พิมพ์ค่าได้ ใช้ฝึกตรวจคำตอบของตนเอง ตัวเลขทุกแถวคำนวณจากสูตรด้านบน ยกเว้น /31 และ /32 ซึ่งเป็นกรณีพิเศษ', [
      '',
      '@@grid',
      '| Input | Subnet mask | Network | Broadcast | ช่วงโฮสต์ | Total · Usable |',
      '| :--- | :--- | :--- | :--- | :--- | :--- |',
      '| `192.168.1.50/24` | 255.255.255.0 | 192.168.1.0 | 192.168.1.255 | .1 – .254 | 256 · 254 |',
      '| `192.168.1.130/25` | 255.255.255.128 | 192.168.1.128 | 192.168.1.255 | .129 – .254 | 128 · 126 |',
      '| `192.168.1.70/26` | 255.255.255.192 | 192.168.1.64 | 192.168.1.127 | .65 – .126 | 64 · 62 |',
      '| `10.0.0.1/8` | 255.0.0.0 | 10.0.0.0 | 10.255.255.255 | 10.0.0.1 – 10.255.255.254 | 16,777,216 · 16,777,214 |',
      '| `192.168.1.9/30` | 255.255.255.252 | 192.168.1.8 | 192.168.1.11 | .9 – .10 | 4 · 2 |',
      '| `10.0.0.0/31` (RFC 3021) | 255.255.255.254 | ไม่มีแยก | ไม่มี | ทั้ง .0 และ .1 | 2 · 2 (ลิงก์จุดต่อจุด) |',
      '| `10.0.0.5/32` | 255.255.255.255 | ที่อยู่เดียว | ไม่มี | 10.0.0.5 เท่านั้น | 1 · ใช้ระบุโฮสต์เดียว |',
      '',
      worked('วิธีคิดทีละขั้น: 192.168.1.70/26', [
        '/26 เหลือบิต host 32 − 26 = 6 บิต จึงมี $2^6$ = 64 ที่อยู่ต่อ subnet'.replace('$2^6$', '2<sup>6</sup>'),
        'อ็อกเท็ตสุดท้ายแบ่งเป็นช่วงละ 64: 0–63, 64–127, 128–191, 192–255',
        '70 อยู่ในช่วง 64–127 ดังนั้น Network = 192.168.1.64 และ Broadcast = 192.168.1.127',
        'โฮสต์ที่ใช้ได้คือ .65 ถึง .126 รวม 64 − 2 = 62 เครื่อง',
        'Mask: บิต 1 จำนวน 26 บิต อ็อกเท็ตสุดท้ายเป็น 11000000 = 192 จึงได้ 255.255.255.192'
      ]),
      worked('ข้อมูลไม่ถูกต้องควรถูกปฏิเสธอย่างไร', [
        'อ็อกเท็ตเกิน 255 เช่น 192.168.1.300 ไม่ใช่ IPv4 ที่ถูกต้อง เพราะ 8 บิตเก็บได้สูงสุด 255',
        'prefix ต้องอยู่ระหว่าง /0 ถึง /32 ค่าอย่าง /33 ไม่มีความหมาย',
        'ช่องว่างหรือที่อยู่ไม่ครบสี่อ็อกเท็ตต้องไม่ให้ผลลัพธ์ใด ๆ และต้องไม่แสดงผลเก่าค้างไว้',
        '/31 และ /32 ห้ามใช้สูตร −2 ตรง ๆ: /31 ใช้ทั้งสองที่อยู่บนลิงก์จุดต่อจุด ส่วน /32 ระบุเครื่องเดียว'
      ])
    ]),
    '',
    aside('Broadcast ขึ้นกับ prefix ไม่ใช่เลข .255', 'ใน 192.168.1.0/26 ที่อยู่ 192.168.1.127 คือ broadcast ของช่วง .64–.127 ส่วนใน 192.168.0.0/23 ที่อยู่ 192.168.0.255 เป็นโฮสต์ธรรมดาที่ใช้งานได้ เพราะบิต host ยังไม่เป็น 1 ทั้งหมด ต้องดู mask ก่อนเสมอ'),
    '',
    h4('layers', C.dim, 'การจัดหมวดหมู่ไอพีแบบคลาส (Classful Addressing): ระบบในอดีต'),
    '',
    'ก่อนมี CIDR ขนาดของ network ถูกกำหนดจากบิตแรก ๆ ของที่อยู่ ระบบนี้เป็นประวัติศาสตร์ที่ยังพบในข้อสอบ ปัจจุบันการจัดสรรและ routing ใช้ CIDR',
    '',
    fig(classSvg(), 'Default mask ของแต่ละคลาสในอดีต: ยิ่งคลาสสูง ส่วน network ยิ่งยาว จำนวนโฮสต์ต่อเครือข่ายยิ่งน้อย'),
    '',
    rows([
      ['tag', C.blue, '<strong>Class A</strong> — 1.0.0.0 – 126.255.255.255 (Default Subnet Mask: 255.0.0.0 หรือ /8) สำหรับองค์กรขนาดใหญ่มาก (ช่วงตามบิตแรกคือ 0–127 แต่ 0.0.0.0/8 และ 127.0.0.0/8 สงวนไว้ จึงมักเขียน 1–126)'],
      ['tag', C.blue, '<strong>Class B</strong> — 128.0.0.0 – 191.255.255.255 (Default Subnet Mask: 255.255.0.0 หรือ /16) สำหรับองค์กรขนาดกลาง'],
      ['tag', C.blue, '<strong>Class C</strong> — 192.0.0.0 – 223.255.255.255 (Default Subnet Mask: 255.255.255.0 หรือ /24) สำหรับเครือข่ายขนาดเล็ก'],
      ['radio', C.amber, '<strong>Class D</strong> — 224.0.0.0 – 239.255.255.255 สงวนไว้สำหรับการส่งข้อมูลแบบกลุ่มเฉพาะ (Multicast) ไม่มี default mask'],
      ['alert-triangle', C.dim, '<strong>Class E</strong> — 240.0.0.0 – 255.255.255.255 สงวนไว้สำหรับการทดลองและการวิจัย (Experimental) ยกเว้น 255.255.255.255 ซึ่งใช้เป็น limited broadcast']
    ]),
    '',
    h4('lock', C.green, 'ช่วงที่อยู่ส่วนตัวและที่อยู่พิเศษ'),
    '',
    'หมายเลขช่วง **RFC 1918 (Private IP Addresses)** ไม่สามารถนำไปใช้งานหรือจัดเส้นทางบนอินเทอร์เน็ตสาธารณะได้โดยตรง และสงวนไว้ใช้งานภายในองค์กร ชื่อ "Class A/B/C Private" เป็นชื่อเรียกตามความคุ้นเคย บล็อกจริงกำหนดด้วย CIDR',
    '',
    '@@keepwords',
    '| ช่วงที่อยู่ | CIDR | ประเภทและการใช้งาน |',
    '| :--- | :--- | :--- |',
    '| 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 | **RFC 1918** (Class A Private) |',
    '| 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 | **RFC 1918** (Class B Private) |',
    '| 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 | **RFC 1918** (Class C Private) |',
    '| 127.0.0.0 – 127.255.255.255 | 127.0.0.0/8 | **Loopback** ทดสอบย้อนกลับภายในเครื่อง 127.0.0.1 หมายถึง Localhost ไม่ใช่ RFC 1918 |',
    '| 169.254.0.0 – 169.254.255.255 | 169.254.0.0/16 | **Link-local / APIPA** ใช้บนลิงก์เดียว ไม่ใช่ RFC 1918 |',
    '',
    note('info', C.blue, '<strong>IPv4 Link-local / APIPA แยกจาก RFC 1918</strong> — สงวนบล็อก 169.254.0.0/16 สำหรับสื่อสารบนลิงก์เดียวกัน การเลือกที่อยู่อัตโนมัติตาม RFC 3927 ใช้ 169.254.1.0–169.254.254.255 โดยไม่ใช้ /24 แรกและสุดท้าย และเราเตอร์ไม่ส่งต่อทราฟฟิกนี้ออกนอกลิงก์ APIPA อาจถูกใช้เมื่อไม่สามารถรับที่อยู่จาก DHCP Server ได้ จึงมักเป็นสัญญาณว่า DHCP มีปัญหา'),
    '',
    aside('ส่วนเสริม · ช่วงพิเศษอื่นที่ใช้ในบทเรียนนี้', 'ตัวอย่างที่อยู่สาธารณะในบทนี้ เช่น 203.0.113.5 และ 198.51.100.20 มาจากบล็อกสำหรับเอกสาร (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24) ที่สงวนไว้เพื่อใช้ในตัวอย่าง จึงไม่ชี้ไปยังองค์กรจริง'),
    '',
    h4('arrow-left-right', C.amber, 'NAT (Network Address Translation) และ PAT'),
    '',
    'NAT คือกระบวนการแปลงหมายเลข Private IP ของอุปกรณ์ภายในให้เป็น Public IP เมื่อส่งข้อมูลออกสู่อินเทอร์เน็ต รูปแบบที่นิยมที่สุดคือ **PAT (Port Address Translation หรือ NAT Overload)** ซึ่งให้หลายเครื่องใช้ Public IP เพียงหนึ่งหรือสองหมายเลขร่วมกัน โดยใช้หมายเลขพอร์ตแยกแยะทราฟฟิกของแต่ละเครื่อง',
    '',
    fig(natSvg(), 'สามเครื่องภายในออกอินเทอร์เน็ตด้วยที่อยู่ภายนอกเดียวกัน 203.0.113.5 ตารางด้านล่างแสดงว่า gateway แยกแต่ละการเชื่อมต่อได้อย่างไร'),
    '',
    '@@compact',
    '| ภายใน (IP:พอร์ตต้นทาง) | หลังแปลง (IP:พอร์ต) | ปลายทาง |',
    '| :--- | :--- | :--- |',
    '| `192.168.1.10:51000` | `203.0.113.5:40001` | `198.51.100.20:443` |',
    '| `192.168.1.11:51000` | `203.0.113.5:40002` | `198.51.100.20:443` |',
    '| `192.168.1.12:52344` | `203.0.113.5:40003` | `198.51.100.20:443` |',
    '',
    rows([
      ['hash', C.amber, '<strong>การแปลงพอร์ต</strong> — สองเครื่องแรกบังเอิญใช้พอร์ตต้นทาง 51000 เหมือนกัน gateway จึงเปลี่ยนเป็นพอร์ตภายนอกคนละหมายเลข (40001, 40002) เพื่อแยกการเชื่อมต่อ'],
      ['refresh-cw', C.blue, '<strong>ทราฟฟิกขากลับ</strong> — คำตอบจากเซิร์ฟเวอร์ส่งมาที่ 203.0.113.5:40002 gateway ค้นตารางแล้วส่งต่อให้ 192.168.1.11:51000 ถ้าไม่มีรายการในตาราง ทราฟฟิกที่เริ่มจากภายนอกจะไปต่อไม่ได้ เว้นแต่ตั้ง port forwarding ไว้'],
      ['users', C.green, '<strong>NAT แบบอื่น</strong> — Static NAT จับคู่ภายในหนึ่งต่อภายนอกหนึ่งแบบถาวร Dynamic NAT ใช้พูลที่อยู่ภายนอก ส่วน PAT ให้หลายเครื่องใช้ที่อยู่เดียวโดยแยกด้วยพอร์ต จึงช่วยประหยัด IPv4 สาธารณะได้มากที่สุด']
    ]),
    '',
    `<div class="reading-callout tip">`,
    `<div class="reading-callout-header">`,
    `<svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
    `<span>จุดสังเกตสำหรับห้องสอบ: NAT ไม่ใช่ระบบเข้ารหัส</span>`,
    `</div>`,
    `<p>แม้ว่า NAT จะช่วยซ่อนโครงสร้างหมายเลขไอพีภายในองค์กร (Topology Hiding) แต่ <strong>NAT ไม่ใช่ระบบรักษาความปลอดภัย ไม่ใช่ระบบเข้ารหัสข้อมูล และไม่สามารถทดแทนไฟร์วอลล์ได้</strong> ข้อมูลที่ส่งผ่าน NAT ยังคงเดินทางในรูปแบบ Plaintext เว้นแต่จะมีการเข้ารหัสด้วย TLS หรือ IPsec เสริม และการที่เครื่องภายนอกเริ่มเชื่อมต่อเข้ามาเองไม่ได้ เป็นเพียงผลข้างเคียงของตารางแปลง ไม่ใช่นโยบายความปลอดภัยที่ออกแบบไว้</p>`,
    `</div>`,
    '',
    quiz('d4-414-check', '4.1.4 — IPv4 &amp; NAT Check', [
      { id: 'd4-414-subnet', correct: 'b223',
        en: 'A host is configured as 172.16.5.200/27. An administrator wants to know the broadcast address of the host&#39;s subnet.',
        enQ: 'What is the broadcast address?',
        th: 'โฮสต์หนึ่งตั้งค่าเป็น 172.16.5.200/27 ผู้ดูแลต้องการรู้ broadcast address ของ subnet ที่โฮสต์อยู่',
        thQ: 'Broadcast address คือข้อใด?',
        options: [
          { id: 'b255', en: '172.16.5.255', th: 'ที่อยู่ 172.16.5.255' },
          { id: 'b191', en: '172.16.5.191', th: 'ที่อยู่ 172.16.5.191' },
          { id: 'b223', en: '172.16.5.223', th: 'ที่อยู่ 172.16.5.223' },
          { id: 'b207', en: '172.16.5.207', th: 'ที่อยู่ 172.16.5.207' }
        ],
        why: '/27 มีบิต host 5 บิต ช่วงละ 32 ที่อยู่: …, 160–191, 192–223, 224–255 ค่า .200 อยู่ช่วง 192–223 จึงมี network .192 และ broadcast .223 ค่า .255 เป็น broadcast ถ้าเป็น /24 ค่า .191 เป็นปลายของช่วงก่อนหน้า และ .207 คือปลายช่วงถ้าคิดเป็น /28' },
      { id: 'd4-414-nat', correct: 'tls',
        en: 'A manager says remote branch traffic is safe from eavesdropping because every packet passes through PAT on the branch router before reaching the internet.',
        enQ: 'What is the BEST response?',
        th: 'ผู้จัดการคนหนึ่งบอกว่าทราฟฟิกของสาขาปลอดภัยจากการดักฟัง เพราะทุกแพ็กเก็ตผ่าน PAT บนเราเตอร์ของสาขาก่อนออกอินเทอร์เน็ต',
        thQ: 'คำตอบใดดีที่สุด?',
        options: [
          { id: 'agree', en: 'Agree, because PAT hides internal addresses from outside observers', th: 'เห็นด้วย เพราะ PAT ซ่อนที่อยู่ภายใน' },
          { id: 'tls', en: 'Disagree; PAT does not encrypt, so use TLS or IPsec', th: 'ไม่เห็นด้วย PAT ไม่ได้เข้ารหัส จึงควรใช้ TLS หรือ IPsec' },
          { id: 'static', en: 'Disagree; only static one-to-one NAT encrypts the payload', th: 'ไม่เห็นด้วย เพราะมีเพียง static NAT ที่เข้ารหัสข้อมูล' },
          { id: 'ports', en: 'Agree, because port numbers are randomized by PAT', th: 'เห็นด้วย เพราะ PAT สุ่มหมายเลขพอร์ต' }
        ],
        why: 'NAT และ PAT เปลี่ยนเฉพาะที่อยู่และพอร์ตใน header เนื้อหายังเป็น plaintext ถ้าไม่ได้เข้ารหัส การป้องกันการดักฟังต้องใช้ TLS หรือ IPsec การซ่อนที่อยู่ภายในหรือการเปลี่ยนพอร์ตไม่ได้ทำให้อ่านเนื้อหาไม่ได้ และ NAT ทุกแบบไม่เข้ารหัส' }
    ])
  ].join('\n');
}

// ---------------- 4.1.5 ----------------
function ipv6Svg() {
  const b = [];
  b.push(t(4, 16, 'IPv4 · 32 บิต · 4 octet × 8 บิต · ฐานสิบ', { size: 13, w: 700, anchor: 'start' }));
  ['192', '168', '1', '50'].forEach((v, i) => b.push(box(4 + i * 44, 26, 42, 30, C.blue, { r: 4 }), t(25 + i * 44, 46, v, { size: 13, mono: true })));
  b.push(t(186, 46, '← ยาวเพียง 1/4 ของ IPv6', { size: 12, anchor: 'start', fill: 'var(--text-dim)' }));
  b.push(t(4, 84, 'IPv6 · 128 บิต · 8 กลุ่ม × 16 บิต · ฐานสิบหก', { size: 13, w: 700, anchor: 'start' }));
  ['2001', '0db8', '85a3', '0000', '0000', '8a2e', '0370', '7334'].forEach((v, i) => {
    const c = i < 4 ? C.amber : C.green;
    b.push(box(4 + i * 44, 94, 42, 30, c, { r: 4 }), t(25 + i * 44, 114, v, { size: 13, mono: true }));
  });
  b.push(`<polyline points="6,132 6,140 178,140 178,132" fill="none" stroke="${C.amber}" stroke-width="2"/>`);
  b.push(`<polyline points="182,132 182,140 354,140 354,132" fill="none" stroke="${C.green}" stroke-width="2"/>`);
  b.push(t(92, 158, 'prefix 64 บิต (ตัวอย่าง)', { size: 12, w: 600, fill: C.amber }), t(268, 158, 'Interface ID 64 บิต', { size: 12, w: 600, fill: C.green }));
  b.push(t(4, 188, 'ย่อแล้ว: 2001:db8:85a3::8a2e:370:7334', { size: 13, anchor: 'start', mono: true }));
  return svg('d41-ipv6-bits', 360, 198, 'IPv4 มีสี่ octet ฐานสิบรวม 32 บิต ส่วน IPv6 มีแปดกลุ่มฐานสิบหกกลุ่มละ 16 บิตรวม 128 บิต ตัวอย่าง 2001:0db8:85a3:0000:0000:8a2e:0370:7334 แบ่งเป็น prefix 64 บิตและ Interface ID 64 บิตตามแบบแผนของ SLAAC ย่อเป็น 2001:db8:85a3::8a2e:370:7334', b.join('\n'));
}

function slaacSvg() {
  const b = [];
  const H = 70, R = 290;
  b.push(box(H - 50, 6, 100, 30, C.blue), t(H, 26, 'Host', { size: 14, w: 700 }));
  b.push(box(R - 50, 6, 100, 30, C.amber), t(R, 26, 'Router', { size: 14, w: 700 }));
  b.push(ln(H, 36, H, 330, 'var(--line)', { sw: 2, dash: true }), ln(R, 36, R, 330, 'var(--line)', { sw: 2, dash: true }));
  const step = (y, n, s) => t(180, y, `${n} ${s}`, { size: 13, w: 600 });
  b.push(step(62, '①', 'สร้าง link-local fe80::/64 + IID'));
  b.push(t(180, 80, 'แล้วตรวจซ้ำด้วย DAD', { size: 12, fill: 'var(--text-dim)' }));
  b.push(step(112, '②', 'Router Solicitation (RS)'), arrow(H, 122, R, 122, C.blue));
  b.push(step(156, '③', 'Router Advertisement (RA)'), arrow(R, 166, H, 166, C.amber));
  b.push(t(180, 186, 'prefix 2001:db8:1:1::/64', { size: 12, mono: true, fill: 'var(--text-dim)' }));
  b.push(step(220, '④', 'Host รวม prefix + IID'));
  b.push(t(180, 238, '2001:db8:1:1:<IID 64 บิต>', { size: 12, mono: true, fill: 'var(--text-dim)' }).replace('<IID 64 บิต>', '&lt;IID&gt;'));
  b.push(step(272, '⑤', 'DAD ตรวจว่าไม่ซ้ำ'));
  b.push(t(180, 290, 'Neighbor Solicitation ก่อนใช้งานจริง', { size: 12, fill: 'var(--text-dim)' }));
  b.push(step(322, '⑥', 'ใช้ที่อยู่ global ได้'));
  return svg('d41-slaac', 360, 336, 'ขั้นตอน SLAAC: Host สร้างที่อยู่ link-local และตรวจซ้ำด้วย DAD ส่ง Router Solicitation, Router ตอบ Router Advertisement พร้อม prefix 2001:db8:1:1::/64, Host รวม prefix กับ Interface Identifier, ตรวจ DAD อีกครั้งด้วย Neighbor Solicitation แล้วจึงใช้ที่อยู่ได้', b.join('\n'));
}

function transitionPanel(id, title, label, body) {
  return svg(id, 220, 170, label, [t(110, 18, title, { size: 15, w: 700 }), body].join('\n'), 320);
}
function transitionFigures() {
  const ds = [
    box(70, 34, 80, 40, C.blue), t(110, 52, 'Host', { size: 13, w: 700 }), t(110, 68, 'IPv4 + IPv6', { size: 12 }),
    ln(90, 74, 50, 120, C.blue), ln(130, 74, 170, 120, C.green),
    box(6, 120, 92, 34, C.blue, { r: 6 }), t(52, 142, 'IPv4 network', { size: 12 }),
    box(122, 120, 92, 34, C.green, { r: 6 }), t(168, 142, 'IPv6 network', { size: 12 })
  ].join('');
  const tun = [
    box(4, 40, 58, 34, C.green, { r: 6 }), t(33, 62, 'IPv6', { size: 13 }),
    box(158, 40, 58, 34, C.green, { r: 6 }), t(187, 62, 'IPv6', { size: 13 }),
    box(70, 34, 80, 46, C.dim, { r: 6, dash: true }), t(110, 52, 'IPv4 only', { size: 12 }), t(110, 70, 'network', { size: 12 }),
    ln(62, 57, 70, 57), ln(150, 57, 158, 57),
    box(22, 108, 176, 34, C.dim, { r: 4 }), box(90, 112, 104, 26, C.green, { r: 4 }),
    t(56, 130, 'IPv4 hdr', { size: 12, w: 600 }), t(142, 130, 'IPv6 packet', { size: 12, w: 600 }),
    t(110, 162, 'ห่อ IPv6 ไว้ใน IPv4', { size: 12, fill: 'var(--text-dim)' })
  ].join('');
  const tr = [
    box(4, 40, 62, 40, C.green, { r: 6 }), t(35, 58, 'IPv6-only', { size: 12 }), t(35, 74, 'client', { size: 12 }),
    box(80, 36, 60, 48, C.amber, { r: 6 }), t(110, 58, 'NAT64', { size: 13, w: 700 }), t(110, 74, '+ DNS64', { size: 12 }),
    box(154, 40, 62, 40, C.blue, { r: 6 }), t(185, 58, 'IPv4-only', { size: 12 }), t(185, 74, 'server', { size: 12 }),
    arrow(66, 60, 80, 60, C.dim), arrow(140, 60, 154, 60, C.dim),
    t(110, 116, 'แปลง header ระหว่าง', { size: 12 }), t(110, 134, 'IPv6 และ IPv4', { size: 12 }),
    t(110, 156, 'ไม่ได้ห่อซ้อนกัน', { size: 12, fill: 'var(--text-dim)' })
  ].join('');
  return sideBySide([
    transitionPanel('d41-ds', 'Dual-Stack', 'Dual-Stack: host เดียวเปิดทั้ง IPv4 และ IPv6 และคุยกับเครือข่าย IPv4 และ IPv6 โดยตรง', ds),
    transitionPanel('d41-tunnel', 'Tunneling', 'Tunneling: เกาะ IPv6 สองแห่งเชื่อมกันข้ามเครือข่าย IPv4 โดยห่อแพ็กเก็ต IPv6 ไว้ใน IPv4 header', tun),
    transitionPanel('d41-nat64', 'Translation', 'Translation: client IPv6-only คุยกับ server IPv4-only ผ่าน NAT64 ร่วมกับ DNS64 ซึ่งแปลง header ระหว่างสองโพรโทคอล', tr)
  ], 230);
}

export function topic5() {
  return [
    h3('topic-4-1-ipv6-architecture', '4.1.5 IPv6 Architecture, SLAAC &amp; Dual-Stack: การขยายขีดความสามารถสู่ IPv6'),
    '',
    'เนื่องจากหมายเลข IPv4 มีจำกัดและหมดลงแล้ว จึงมีการพัฒนา **IPv6 (Internet Protocol version 6)** ขึ้นมา โดยมีขนาดความยาวถึง **128 บิต** เขียนแทนด้วยเลขฐานสิบหก (Hexadecimal) แบ่งเป็น 8 กลุ่ม กลุ่มละ 16 บิต คั่นด้วยเครื่องหมายโคลอน (Colon) เช่น `2001:0db8:85a3:0000:0000:8a2e:0370:7334`',
    '',
    h4('binary', C.amber, 'โครงสร้างที่อยู่: IPv4 เทียบกับ IPv6'),
    '',
    fig(ipv6Svg(), 'ตัวอย่างใช้ช่วง 2001:db8::/32 ที่สงวนไว้สำหรับเอกสาร การแบ่ง prefix 64 บิตกับ Interface ID 64 บิตเป็นแบบแผนของ SLAAC บน LAN ทั่วไป ไม่ใช่ข้อบังคับของทุกเครือข่าย IPv6'),
    '',
    rows([
      ['list', C.amber, '<strong>กฎการย่อที่อยู่</strong> — (1) ตัดเลข 0 นำหน้าในแต่ละกลุ่ม เช่น 0db8 → db8 และ 0370 → 370 (2) ใช้ <code>::</code> แทนกลุ่มที่เป็น 0 ติดกันได้ <strong>เพียงครั้งเดียว</strong> ในหนึ่งที่อยู่ ไม่เช่นนั้นจะรู้ไม่ได้ว่าแต่ละช่วงยาวกี่กลุ่ม'],
      ['globe', C.blue, '<strong>มหาศาล</strong> — มีหมายเลขรองรับถึง 2<sup>128</sup> หรือราว 3.4 &times; 10<sup>38</sup> หมายเลข ทำให้อุปกรณ์มีที่อยู่ที่ route ได้ทั่วโลกโดยไม่ต้องพึ่ง NAT แต่ที่อยู่ที่ route ได้ไม่ได้แปลว่าเข้าถึงได้อย่างเสรี ยังต้องมีไฟร์วอลล์คุม'],
      ['lock', C.green, '<strong>การใช้ IPsec (IP Security)</strong> — IPv6 ใช้ IPsec ได้เมื่อรองรับและกำหนดค่าการใช้งานอย่างเหมาะสม แต่ที่อยู่ IPv6 เพียงอย่างเดียวไม่ได้เข้ารหัสหรือยืนยันความถูกต้องของทราฟฟิก'],
      ['radio', C.amber, '<strong>ยกเลิก Broadcast</strong> — แทนที่ด้วย <strong>Multicast</strong> (ส่งถึงกลุ่มที่สมัครรับ) และ <strong>Anycast</strong> (ส่งไปยังสมาชิกที่ใกล้ที่สุดในกลุ่มตามการเลือกเส้นทางของ routing) ช่วยลดทราฟฟิกที่ทุกเครื่องต้องรับโดยไม่จำเป็น']
    ]),
    '',
    '@@compact',
    '| ประเด็น | IPv4 | IPv6 |',
    '| :--- | :--- | :--- |',
    '| ความยาวที่อยู่ | 32 บิต | 128 บิต |',
    '| รูปแบบการเขียน | ฐานสิบ 4 octet คั่นด้วยจุด | ฐานสิบหก 8 กลุ่ม คั่นด้วยโคลอน ย่อด้วย `::` ได้ |',
    '| จำนวนที่อยู่ | 2<sup>32</sup> ≈ 4.3 พันล้าน | 2<sup>128</sup> ≈ 3.4 × 10<sup>38</sup> |',
    '| Broadcast | มี | ไม่มี ใช้ multicast และ anycast |',
    '| การตั้งที่อยู่อัตโนมัติ | DHCP (หรือ APIPA เมื่อ DHCP ล้มเหลว) | SLAAC และ/หรือ DHCPv6 |',
    '| ความจำเป็นของ NAT | ใช้มากเพื่อประหยัดที่อยู่ | ไม่จำเป็นเพื่อประหยัดที่อยู่ |',
    '',
    h4('refresh-cw', C.blue, 'SLAAC (Stateless Address Autoconfiguration)'),
    '',
    'SLAAC สร้างที่อยู่ IPv6 โดยใช้ **prefix ที่เราเตอร์ประกาศ** ร่วมกับ **Interface Identifier (IID)** ของอินเทอร์เฟซ โดยไม่ต้องมีเซิร์ฟเวอร์จดจำว่าแจกที่อยู่ใดให้ใคร (จึงเรียกว่า stateless):',
    '',
    fig(slaacSvg(), 'ลำดับย่อของ SLAAC: ลูกศรไปทางขวาคือ host ส่งถึง router ลูกศรไปทางซ้ายคือ router ตอบกลับ DAD (Duplicate Address Detection) ทำก่อนใช้ทุกที่อยู่ unicast'),
    '',
    note('key', C.green, '<strong>IID ไม่จำเป็นต้องมาจาก MAC Address</strong> — EUI-64 ที่สร้าง IID จาก MAC เป็นเพียงวิธีหนึ่งในอดีต ซึ่งทำให้ติดตามอุปกรณ์ข้ามเครือข่ายได้ ระบบปัจจุบันจำนวนมากใช้ IID แบบสุ่มหรือแบบคงที่ที่คาดเดาไม่ได้ (เช่น RFC 7217 และ temporary address ตาม RFC 8981) เพื่อความเป็นส่วนตัว'),
    '',
    aside('ส่วนเสริม · SLAAC กับ DHCPv6', 'Router Advertisement ยังบอกได้ว่าเครือข่ายใช้ DHCPv6 หรือไม่ องค์กรที่ต้องการบันทึกว่าเครื่องใดได้ที่อยู่ใดอาจใช้ DHCPv6 แบบ stateful ส่วน SLAAC ไม่มีเซิร์ฟเวอร์เก็บสถานะนี้'),
    '',
    h4('git-branch', C.amber, 'กลยุทธ์การเปลี่ยนผ่านจาก IPv4 สู่ IPv6 (Transition Strategies)'),
    '',
    transitionFigures(),
    '',
    rows([
      ['layers', C.blue, '<strong>Dual-Stack</strong> — อุปกรณ์และเราเตอร์เปิดใช้งานโพรโทคอล IPv4 และ IPv6 ควบคู่กันพร้อมกันในระดับการ์ดเครือข่ายและระบบปฏิบัติการ เป็นแนวทางที่ใช้แพร่หลายและมักแนะนำเป็นลำดับแรก แต่ต้องดูแลนโยบายความปลอดภัยและการเฝ้าระวังให้ครบทั้งสองโพรโทคอล'],
      ['package', C.dim, '<strong>Tunneling</strong> — การนำแพ็กเก็ต IPv6 มาห่อหุ้มไว้ในแพ็กเก็ต IPv4 เพื่อส่งผ่านเครือข่ายที่ยังรองรับเพียง IPv4 เช่น 6to4 หรือ Teredo'],
      ['arrow-left-right', C.amber, '<strong>Translation (NAT64 / DNS64)</strong> — การแปลงแพ็กเก็ตข้ามไปมาระหว่างอุปกรณ์ที่เป็น IPv6 ล้วนกับบริการที่เป็น IPv4 ล้วน <strong>DNS64</strong> สร้างคำตอบ AAAA สังเคราะห์ให้ชื่อที่มีแต่ IPv4 เพื่อให้ client IPv6-only ส่งทราฟฟิกไปยัง NAT64 ซึ่งแปลง header เป็น IPv4']
    ]),
    '',
    aside('สถานะของ 6to4 และ Teredo', 'ทั้งสองเป็นกลไกยุคเปลี่ยนผ่านที่ไม่ใช่แนวทางแนะนำสำหรับการติดตั้งใหม่: RFC 7526 (2015) ยกเลิกการใช้ 6to4 แบบ anycast relay ส่วน RFC 4380 เองระบุว่า Teredo เป็นทางเลือกสุดท้ายแบบชั่วคราว นอกจากนี้ tunnel ที่ไม่ได้ควบคุมยังอาจพาทราฟฟิก IPv6 ผ่านไฟร์วอลล์ที่ตรวจเพียง IPv4'),
    '',
    quiz('d4-415-check', '4.1.5 — IPv6 Check', [
      { id: 'd4-415-slaac', correct: 'privacy',
        en: 'A privacy review finds that laptops can be tracked across different Wi-Fi networks because the last 64 bits of their IPv6 addresses never change and contain the hardware address.',
        enQ: 'What is the MOST appropriate improvement?',
        th: 'การทบทวนด้านความเป็นส่วนตัวพบว่าแล็ปท็อปถูกติดตามข้ามเครือข่าย Wi-Fi ต่าง ๆ ได้ เพราะ 64 บิตสุดท้ายของที่อยู่ IPv6 ไม่เคยเปลี่ยนและมี hardware address อยู่',
        thQ: 'การปรับปรุงใดเหมาะสมที่สุด?',
        options: [
          { id: 'ipv4', en: 'Disable IPv6 on the laptops and use IPv4 addressing only', th: 'ปิด IPv6 และกลับไปใช้ IPv4 อย่างเดียว' },
          { id: 'broadcast', en: 'Enable IPv6 broadcast so addresses are shared', th: 'เปิด broadcast ของ IPv6 เพื่อให้ใช้ที่อยู่ร่วมกัน' },
          { id: 'longer', en: 'Use a longer router prefix such as /96 on each Wi-Fi network', th: 'ใช้ prefix ของเราเตอร์ที่ยาวขึ้น เช่น /96' },
          { id: 'privacy', en: 'Use random or opaque interface IDs instead of EUI-64', th: 'ใช้ Interface ID แบบสุ่มหรือคาดเดาไม่ได้แทน EUI-64' }
        ],
        why: 'ปัญหามาจาก IID แบบ EUI-64 ที่ฝัง MAC ไว้ การใช้ IID แบบสุ่มหรือแบบ opaque (เช่น RFC 7217 และ temporary address) แก้ตรงจุดโดยยังใช้ SLAAC ได้ IPv6 ไม่มี broadcast การเปลี่ยน prefix ไม่ลบ MAC ออกจาก IID และ /64 เป็นแบบแผนที่ SLAAC ต้องการ ส่วนการปิด IPv6 ทั้งหมดเกินความจำเป็น' },
      { id: 'd4-415-nat64', correct: 'nat64',
        en: 'A mobile network gives phones IPv6 addresses only, but some websites the phones must reach still have IPv4 addresses only.',
        enQ: 'Which transition approach BEST allows this communication?',
        th: 'เครือข่ายมือถือแห่งหนึ่งแจกเฉพาะที่อยู่ IPv6 ให้โทรศัพท์ แต่เว็บไซต์บางแห่งที่ต้องเข้าถึงยังมีเพียงที่อยู่ IPv4',
        thQ: 'แนวทางเปลี่ยนผ่านใดเหมาะที่สุดสำหรับการสื่อสารนี้?',
        options: [
          { id: 'nat64', en: 'NAT64 with DNS64', th: 'NAT64 ร่วมกับ DNS64' },
          { id: 'dual', en: 'Dual-stack on the phones', th: 'Dual-stack บนโทรศัพท์' },
          { id: 'apipa', en: 'APIPA addressing on the phones', th: 'ให้โทรศัพท์ใช้ที่อยู่ APIPA' },
          { id: 'rfc1918', en: 'Assigning RFC 1918 addresses to the websites', th: 'กำหนดที่อยู่ RFC 1918 ให้เว็บไซต์' }
        ],
        why: 'เมื่อ client มีเพียง IPv6 และเซิร์ฟเวอร์มีเพียง IPv4 ต้องแปลงระหว่างโพรโทคอล DNS64 สังเคราะห์ที่อยู่ IPv6 ให้ชื่อปลายทาง และ NAT64 แปลง header Dual-stack ต้องให้โทรศัพท์มีที่อยู่ IPv4 ด้วยซึ่งโจทย์ไม่มี APIPA เป็น link-local IPv4 ที่ใช้นอกลิงก์ไม่ได้ และ RFC 1918 เป็นที่อยู่ส่วนตัวที่ไม่ช่วยให้ IPv6 คุยกับ IPv4' }
    ])
  ].join('\n');
}
