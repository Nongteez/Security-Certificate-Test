// Real-world, licence-verified photographs and screenshots for Objective 4.1.
// Source, creator, licence and modifications are recorded in
// docs/plans/isc2-cc-2026/reading-edit/real-world-image-manifest.json (accessed 2026-12-07).

const COMMONS = 'https://commons.wikimedia.org/wiki/File:';
const LICENSES = {
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
};

function attribution({ file, creator, license, mod }) {
  const title = file.replace(/\.[a-z]+$/i, '').replace(/_/g, ' ');
  return `<p class="reading-attribution">ภาพ: <a href="${COMMONS}${file}">${title}</a> โดย ${creator} (Wikimedia Commons) · <a href="${LICENSES[license]}">${license}</a> · ${mod}</p>`;
}

function figure(o) {
  const cls = o.screenshot ? 'reading-figure is-screenshot' : 'reading-figure is-photo';
  const wrap = o.screenshot
    ? `<div class="reading-figure-img-wrap" tabindex="0" role="region" aria-label="${o.scrollLabel}">`
    : '<div class="reading-figure-img-wrap">';
  return [
    `<figure class="${cls}" data-real-image="${o.id}">`,
    wrap,
    `<img src="${o.src}" style="--w:${o.w};--h:${o.h}" alt="${o.alt}" class="reading-figure-img" width="${o.w}" height="${o.h}" loading="lazy" decoding="async">`,
    '</div>',
    '<figcaption class="reading-figcaption">',
    `<p class="reading-figure-title">${o.title}</p>`,
    ...o.desc.map((d) => `<p class="reading-figure-desc">${d}</p>`),
    ...(o.fullSize ? [`<p class="reading-figure-desc"><a href="${o.src}" target="_blank" rel="noopener">เปิดภาพขนาดเต็มในแท็บใหม่ (Open full-size image in a new tab)</a></p>`] : []),
    attribution(o),
    '</figcaption>',
    '</figure>',
  ].join('\n');
}

const grid = (...figs) => ['<div class="reading-figure-grid">', ...figs, '</div>'].join('\n');

// 4.1.2 — copper (RJ45) next to fiber (LC/SC).
export const copperFiberFigures = () => grid(
  figure({
    id: 'd4-rj45',
    src: 'assets/images/reading/domain-4/rj45-patch-cable-connector.jpg', w: 640, h: 768,
    alt: 'หัวต่อ RJ45 ของสายแลนสีแดง มองเห็นหน้าสัมผัสสีทอง 8 ขาและสายทองแดงคู่บิดเกลียวหลากสีภายในหัวต่อใส',
    title: 'สายทองแดง: หัวต่อ RJ45 (Twisted-Pair Copper)',
    desc: ['หน้าสัมผัสโลหะ 8 ขาเชื่อมกับลวดทองแดง 4 คู่ที่บิดเกลียวเพื่อลดสัญญาณรบกวน สายทองแดงส่ง<strong>สัญญาณไฟฟ้า</strong> จึงได้รับผลจาก EMI/RFI หัวต่อในภาพมีปลอกโลหะเพราะเป็นสายแบบมีชีลด์ (Shielded) ส่วนสาย UTP ใช้หัวต่อ RJ45 แบบเดียวกันแต่ไม่มีชีลด์'],
    file: 'Patch_cable_with_RJ45_connector.jpg', creator: 'www.heimnetzwerke.net', license: 'CC BY 4.0', mod: 'ครอปเฉพาะหัวต่อและย่อขนาด',
  }),
  figure({
    id: 'd4-fiber',
    src: 'assets/images/reading/fiber-optic-connectors.jpg', w: 1002, h: 969,
    alt: 'หัวต่อใยแก้วนำแสงแบบ LC (คู่ซ้าย ขนาดเล็ก) และ SC (คู่ขวา หัวสี่เหลี่ยม) แต่ละหัวมีฝาครอบกันฝุ่นสีขาวสวมที่ปลาย',
    title: 'ใยแก้วนำแสง: หัวต่อ LC และ SC (Fiber Optic)',
    desc: ['ไฟเบอร์ส่งข้อมูลด้วย<strong>คลื่นแสง</strong>ผ่านแกนแก้วที่อยู่กลางปลอกเซรามิก (Ferrule) ซึ่งในภาพถูกฝาครอบกันฝุ่นสีขาวสวมปิดไว้ จึงไม่ได้รับผลจาก EMI/RFI และดักรับข้อมูลได้ยากกว่าสายทองแดงมาก แต่ไม่ใช่ดักไม่ได้เลย จึงยังต้องเข้ารหัสข้อมูลที่อ่อนไหว'],
    file: 'Lc-sc-fiber-connectors.jpg', creator: 'Poil', license: 'CC BY-SA 3.0', mod: 'ไม่ได้ดัดแปลง',
  }),
);

// 4.1.3 — a real Wireshark capture decoded layer by layer.
export const wiresharkFigure = () => figure({
  id: 'd4-wireshark', screenshot: true, fullSize: true,
  scrollLabel: 'ภาพหน้าจอ Wireshark เลื่อนซ้ายขวาได้',
  src: 'assets/images/reading/domain-4/wireshark-dns-packet-layers.png', w: 1060, h: 200,
  alt: 'ภาพหน้าจอ Wireshark แสดงแพ็กเก็ตหมายเลข 248 เป็น DNS query จาก 192.168.0.101 ไป 192.168.0.1 และรายการถอดรหัสทีละชั้น: Frame, Ethernet II, Internet Protocol Version 4, User Datagram Protocol พอร์ตปลายทาง 53 และ Domain Name System (query)',
  title: 'ของจริงในเครื่องมือ: แพ็กเก็ต DNS หนึ่งตัวใน Wireshark',
  desc: [
    'Wireshark ถอดแพ็กเก็ตเดียวออกเป็นชั้นตามลำดับการห่อหุ้ม (Encapsulation) อ่านจากบนลงล่างแล้วเทียบกับ TCP/IP Model ได้ดังนี้:',
    '<strong>Ethernet II</strong> (MAC ต้นทาง/ปลายทาง) → Link / Network Access · <strong>Internet Protocol Version 4</strong> (192.168.0.101 → 192.168.0.1) → Internet · <strong>User Datagram Protocol</strong> (Dst Port 53) → Transport · <strong>Domain Name System (query)</strong> → Application · ส่วน <strong>Frame 248</strong> เป็นข้อมูลการดักจับของ Wireshark เอง ไม่ใช่ header ของโพรโทคอลใด',
  ],
  file: 'Wireshark_Network_Analyzer_Screen.png', creator: 'Laurachappell', license: 'CC BY-SA 4.0', mod: 'ครอปเฉพาะแถวแพ็กเก็ตและรายการชั้นโปรโตคอล',
});

// 4.1.8 — real network devices in a rack.
export const rackFigure = () => figure({
  id: 'd4-rack',
  src: 'assets/images/reading/domain-4/rack-switches-patch-panels-router.jpg', w: 960, h: 720,
  alt: 'ตู้แร็กขนาด 19 นิ้วที่มีแผงพักสาย (Patch Panel) สายแลนหลายเส้น สวิตช์อีเทอร์เน็ตสองตัว และเราเตอร์ขนาดเล็กหนึ่งตัว',
  title: 'ของจริงในตู้แร็ก: Patch Panel, Switch และ Router',
  desc: ['ในเครือข่ายจริง สายจากจุดต่าง ๆ ในอาคารมาสิ้นสุดที่ <strong>Patch Panel</strong> แล้วต่อสายสั้นเข้า <strong>Switch</strong> (Layer 2) ซึ่งเชื่อมเครื่องใน LAN เดียวกัน ส่วน <strong>Router</strong> (Layer 3) เป็นจุดที่ทราฟฟิกออกไปยังเครือข่ายอื่น อุปกรณ์หน้าตาคล้ายกล่องเหมือนกันแต่ทำงานคนละชั้น ดูหน้าที่จากตำแหน่งในเครือข่าย ไม่ใช่จากรูปร่าง'],
  file: '19-inch_rackmount_Ethernet_switches_and_patch_panels.jpg', creator: 'Dsimic', license: 'CC BY-SA 4.0', mod: 'ย่อขนาดภาพ',
});

// 4.1.8 — a real firewall appliance with labelled WAN and LAN ports.
export const firewallFigure = () => figure({
  id: 'd4-firewall',
  src: 'assets/images/reading/domain-4/firewall-appliance-wan-lan-ports.jpg', w: 960, h: 281,
  alt: 'แผงด้านหน้าของไฟร์วอลล์ Netgear ProSafe FVS336G มีพอร์ตที่ระบุว่า WAN 1, WAN 2 และพอร์ต LAN อีกสี่พอร์ต พร้อมไฟสถานะ',
  title: 'ของจริง: Firewall Appliance ที่แยกพอร์ต WAN และ LAN',
  desc: ['พอร์ต <strong>WAN</strong> ต่อเข้าเครือข่ายภายนอกที่ไม่ไว้วางใจ ส่วนพอร์ต <strong>LAN</strong> ต่อเข้าเครือข่ายภายใน ไฟร์วอลล์อยู่ตรง<strong>ขอบเขตความไว้วางใจ (Trust Boundary)</strong> และตรวจทราฟฟิกที่ข้ามระหว่างสองฝั่งตามนโยบาย อุปกรณ์รุ่นนี้เป็นไฟร์วอลล์สำหรับสำนักงานขนาดเล็ก ระดับการตรวจจริงขึ้นกับรุ่นและการตั้งค่า'],
  file: 'Netgear_ProSafe_Dual_WAN_VPN_Gigabit_Firewall_FVS336G_front.jpeg', creator: 'Zuzu', license: 'CC BY-SA 3.0', mod: 'ย่อขนาดภาพ',
});

// 4.1.9 — a ceiling-mounted enterprise access point.
export const accessPointFigure = () => figure({
  id: 'd4-ap',
  src: 'assets/images/reading/domain-4/ceiling-wireless-access-point.jpg', w: 649, h: 523,
  alt: 'Wireless Access Point ทรงกลมแบนสีขาวติดตั้งบนฝ้าเพดาน',
  title: 'ของจริง: Wireless Access Point บนฝ้าเพดาน',
  desc: ['Access Point ในองค์กรมักติดบนเพดานเพื่อกระจายคลื่นให้ทั่วพื้นที่ คลื่นวิทยุไม่หยุดที่ผนังห้อง จึงอาจรั่วออกไปถึงลานจอดรถหรืออาคารข้างเคียง ใครอยู่ในรัศมีก็รับสัญญาณได้ ความปลอดภัยจึงต้องพึ่งการเข้ารหัสและการยืนยันตัวตนในหัวข้อนี้ ไม่ใช่ขอบเขตทางกายภาพ'],
  file: 'Access_Point_UniFi.jpg', creator: 'Sabbo91', license: 'CC BY-SA 4.0', mod: 'ไม่ได้ดัดแปลง',
});

// 4.1.10 — a real PLC control panel in the field (OT).
export const plcFigure = () => figure({
  id: 'd4-plc', fullSize: true,
  src: 'assets/images/reading/domain-4/ot-plc-control-panel.jpg', w: 768, h: 1024,
  alt: 'ตู้ควบคุมอุตสาหกรรมเปิดฝา ภายในมี PLC พร้อมโมดูลอินพุตเอาต์พุต แผงขั้วต่อสาย และสวิตช์อีเทอร์เน็ตอุตสาหกรรม มีแล็ปท็อปวางอยู่ด้านหน้า',
  title: 'ของจริงในงาน OT: ตู้ควบคุม PLC ภาคสนาม',
  desc: ['ตามคำอธิบายของผู้ถ่าย ตู้ควบคุมนี้ใช้เก็บข้อมูลจากชุดถังเก็บของเหลว (Tank Battery) ภายในมี <strong>PLC</strong> พร้อมโมดูล I/O ที่ต่อสายไปยังเซนเซอร์และอุปกรณ์ภาคสนาม และมี<strong>สวิตช์อีเทอร์เน็ตอุตสาหกรรม</strong>เชื่อมเข้าเครือข่าย เมื่อ PLC ต่อเครือข่ายได้ ผู้โจมตีที่เข้าถึงเครือข่ายเดียวกันก็อาจเข้าถึงอุปกรณ์ควบคุมได้ จึงต้องแบ่งส่วนเครือข่าย OT ออกจาก IT และจำกัดการเข้าถึง'],
  file: 'PLC_Control_Panel.jpg', creator: 'sirdle', license: 'CC BY-SA 2.0', mod: 'ย่อขนาดภาพ',
});
