// Objective 5.3 — Incident Response Interactive Educational Widgets & Shared Offline FIPS 180-4 SHA-256

const SHA256_K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
];

export function sha256Bytes(text) {
  const bytes = new TextEncoder().encode(String(text));
  const bitLen = bytes.length * 8;
  const padLen = ((bytes.length + 9 + 63) & ~63);
  const buf = new Uint8Array(padLen);
  buf.set(bytes);
  buf[bytes.length] = 0x80;
  const view = new DataView(buf.buffer);
  view.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(padLen - 4, bitLen >>> 0, false);
  let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
  let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
  const w = new Uint32Array(64);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  for (let off = 0; off < padLen; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0;
      d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
  }
  const out = new Uint8Array(32);
  const ov = new DataView(out.buffer);
  [h0, h1, h2, h3, h4, h5, h6, h7].forEach((val, idx) => ov.setUint32(idx * 4, val, false));
  return out;
}

export function bytesToHex(arr) {
  return Array.from(arr, b => b.toString(16).padStart(2, '0')).join('');
}

export function sha256Hex(text) {
  return bytesToHex(sha256Bytes(text));
}

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const ICONS = {
  commander: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
  technical: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  legal: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="3" x2="12" y2="21"/><path d="M5 7h14"/><path d="M5 7l-2 6h4l-2-6z"/><path d="M19 7l-2 6h4l-2-6z"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',
  pr: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>',
  hr: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  executive: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 17v-5"/><path d="M12 17v-9"/><path d="M15 17v-3"/></svg>',
  cpu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1"/><line x1="9" y1="2" x2="9" y2="6"/><line x1="15" y1="2" x2="15" y2="6"/><line x1="9" y1="18" x2="9" y2="22"/><line x1="15" y1="18" x2="15" y2="22"/><line x1="2" y1="9" x2="6" y2="9"/><line x1="2" y1="15" x2="6" y2="15"/><line x1="18" y1="9" x2="22" y2="9"/><line x1="18" y1="15" x2="22" y2="15"/></svg>',
  ram: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="10" rx="2"/><line x1="6" y1="17" x2="6" y2="20"/><line x1="10" y1="17" x2="10" y2="20"/><line x1="14" y1="17" x2="14" y2="20"/><line x1="18" y1="17" x2="18" y2="20"/></svg>',
  temp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="14" x2="15" y2="14"/></svg>',
  disk: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="11" r="3"/><line x1="7" y1="17" x2="17" y2="17"/></svg>',
  remote: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><circle cx="6" cy="6.5" r="1"/><circle cx="6" cy="17.5" r="1"/></svg>',
  archive: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>'
};

const CSIRT_ROLES = [
  {
    id: 'commander',
    icon: ICONS.commander,
    en: 'Incident Commander',
    th: 'ผู้บัญชาการเหตุการณ์ (การประสานงานและอำนาจตัดสินใจตามแผน)',
    focus: 'Operational Coordination',
    responsibilities: [
      'ประสานงานภาพรวมของทีมตอบสนองทุกสายงานและกำหนดลำดับความสำคัญของงานตามแผน IRP',
      'ตัดสินใจเชิงปฏิบัติการหรือยกระดับเหตุการณ์ (Escalation) ภายในขอบเขตอำนาจที่องค์กรมอบหมาย (Delegated Authority)',
      'กำกับจังหวะการสื่อสารภายในและสรุปสถานการณ์ให้ผู้บริหารและผู้เกี่ยวข้องรับทราบอย่างต่อเนื่อง'
    ],
    decision: 'อนุมัติการตัดการเชื่อมต่อเซิร์ฟเวอร์ไฟล์สำคัญออกจากเครือข่ายภายในกรอบอำนาจของ IRP เพื่อหยุดการแพร่กระจายของ Ransomware พร้อมยกระดับแจ้งผู้บริหารเมื่อกระทบบริการหลักเกินเกณฑ์',
    coordination: 'เชื่อมโยง Technical Leads, Legal Counsel, PR/Communications, HR และ Executive Leadership ให้ตัดสินใจบนข้อมูลชุดเดียวกัน'
  },
  {
    id: 'technical',
    icon: ICONS.technical,
    en: 'Technical Leads / Security Analysts',
    th: 'หัวหน้าทีมเทคนิคและนักวิเคราะห์ความปลอดภัย',
    focus: 'Technical Execution',
    responsibilities: [
      'วิเคราะห์ Log, สัญญาณแจ้งเตือนจาก SIEM/EDR, โพรเซส และหลักฐานทางเทคนิคเพื่อประเมินขอบเขตเหตุการณ์',
      'ดำเนินการกักกัน (Containment), กำจัดภัยคุกคาม (Eradication), เก็บหลักฐานดิจิทัล และกู้คืนระบบตามที่ได้รับอนุมัติ',
      'ยืนยันความสะอาดและเสถียรภาพของระบบก่อนนำกลับเข้าใช้งานจริง'
    ],
    decision: 'ตรวจสอบ Alert การลบ Shadow Copies บน EDR ยืนยันโฮสต์ที่ได้รับผลกระทบ และสั่ง Host Isolation บนเครื่องปลายทางที่ได้รับอนุมัติ',
    coordination: 'รายงานข้อเท็จจริงทางเทคนิคและขอบเขตความเสียหายต่อ Incident Commander และประสาน IT Operations ในการกู้คืนระบบ'
  },
  {
    id: 'legal',
    icon: ICONS.legal,
    en: 'Legal Counsel',
    th: 'ฝ่ายกฎหมายและการกำกับดูแล',
    focus: 'Legal Advice & Obligations',
    responsibilities: [
      'ให้คำแนะนำด้านข้อผูกพันทางกฎหมาย สัญญา และหน้าที่การแจ้งเตือนหน่วยงานกำกับดูแล (เช่น PDPA, GDPR หรือข้อกำหนดภาคธุรกิจ)',
      'ตรวจสอบกรอบการเก็บและรักษาหลักฐานดิจิทัลเพื่อรองรับกระบวนการทางกฎหมายหรือข้อพิพาทหากเกิดขึ้น',
      'ช่วยประเมินความเสี่ยงทางกฎหมายก่อนเผยแพร่ข้อความสื่อสารภายนอกหรือประสานหน่วยงานบังคับใช้กฎหมาย'
    ],
    decision: 'ประเมินว่าเหตุข้อมูลลูกค้าหลุดเข้าเงื่อนไขการแจ้งหน่วยงานกำกับดูแลและเจ้าของข้อมูลตามกฎหมายที่เกี่ยวข้องหรือไม่ และกำหนดขอบเขตถ้อยคำที่ปลอดภัยต่อสิทธิ์ทางกฎหมายขององค์กร',
    coordination: 'ทำงานใกล้ชิดกับ Incident Commander, Executive Leadership, PR/Communications และ HR ในการแจ้งเตือนและการคุ้มครองสิทธิ์'
  },
  {
    id: 'pr',
    icon: ICONS.pr,
    en: 'Public Relations / Communications',
    th: 'ฝ่ายสื่อสารองค์กรและประชาสัมพันธ์',
    focus: 'External & Stakeholder Communications',
    responsibilities: [
      'จัดทำและประสานงานการสื่อสารภายนอกที่ได้รับอนุมัติไปยังลูกค้า คู่ค้า สื่อมวลชน และผู้มีส่วนได้ส่วนเสีย',
      'ดูแลความเป็นเอกภาพของสารที่เผยแพร่ (Single Voice) เพื่อลดความสับสนและบริหารผลกระทบต่อชื่อเสียงองค์กร',
      'สื่อสารแนวทางให้บุคลากรทั่วไปส่งต่อคำถามจากภายนอกผ่านช่องทางที่กำหนด แทนการให้ข้อมูลโดยพลการ'
    ],
    decision: 'จัดเตรียมแถลงการณ์แจ้งสถานะระบบขัดข้องและช่องทางช่วยเหลือลูกค้า โดยรอการตรวจสอบข้อเท็จจริงจาก Incident Commander และการตรวจถ้อยคำจากฝ่ายกฎหมายก่อนเผยแพร่',
    coordination: 'ประสานกับ Incident Commander, Legal Counsel และ Executive Leadership เพื่อให้ข้อมูลถูกต้องตรงกันและสอดคล้องกับข้อกฎหมาย'
  },
  {
    id: 'hr',
    icon: ICONS.hr,
    en: 'Human Resources',
    th: 'ฝ่ายทรัพยากรบุคคล',
    focus: 'Personnel & Insider Processes',
    responsibilities: [
      'สนับสนุนการจัดการเหตุการณ์ที่เกี่ยวข้องกับบุคลากรภายใน (เช่น การละเมิดนโยบายหรือ Insider Threat)',
      'ประสานกระบวนการด้านแรงงาน การสอบสวนภายใน และการดำเนินการทางวินัยอย่างเป็นธรรมและถูกระเบียบ',
      'ร่วมดูแลการสื่อสารภายในกับพนักงานและการระงับสิทธิ์ร่วมกับฝ่ายไอทีเมื่อจำเป็นตามขั้นตอน'
    ],
    decision: 'ประสานแผนการสัมภาษณ์และขั้นตอนทางวินัยร่วมกับฝ่ายกฎหมายเมื่อพบหลักฐานว่าบัญชีพนักงานถูกใช้โอนข้อมูลต้องห้ามออกนอกองค์กร',
    coordination: 'ประสานกับ Legal Counsel, Incident Commander และ IT/IAM เพื่อควบคุมความเสี่ยงด้านบุคคลและสิทธิ์การเข้าถึง'
  },
  {
    id: 'executive',
    icon: ICONS.executive,
    en: 'Executive Leadership',
    th: 'ผู้บริหารระดับสูง',
    focus: 'Strategic & Risk Oversight',
    responsibilities: [
      'กำกับดูแลความเสี่ยงระดับองค์กรและอนุมัติแผน IRP พร้อมขอบเขตอำนาจของทีม CSIRT ล่วงหน้า',
      'จัดสรรทรัพยากร งบประมาณ ผู้เชี่ยวชาญภายนอก (External DFIR) และการตัดสินใจเชิงธุรกิจที่มีผลกระทบสูง',
      'รับผิดชอบเชิงกำกับดูแล (Governance & Accountability) ต่อคณะกรรมการ ผู้ถือหุ้น และคู่ค้าหลัก'
    ],
    decision: 'อนุมัติงบประมาณฉุกเฉินเพื่อจ้างทีม Forensics ภายนอกและตัดสินใจเชิงธุรกิจเรื่องการหยุดสายการผลิตชั่วคราวเมื่อความเสี่ยงเกินเกณฑ์ที่ Incident Commander ได้รับมอบหมาย',
    coordination: 'รับรายงานสรุปจาก Incident Commander และประสานกับ Legal Counsel และ PR ในการตัดสินใจเชิงกลยุทธ์ระดับองค์กร'
  }
];

const LIFECYCLE_PHASES = [
  {
    id: 'preparation',
    num: '1',
    shortEn: 'Preparation',
    en: 'Preparation',
    th: 'การเตรียมความพร้อมก่อนเกิดเหตุ',
    objective: 'สร้างความพร้อมด้านนโยบาย แผน บุคลากร เครื่องมือ และข้อมูลสำรอง เพื่อให้ตอบสนองได้อย่างมีประสิทธิภาพเมื่อเกิดเหตุ',
    activities: [
      'จัดทำและทบทวน Incident Response Plan (IRP), นโยบายความปลอดภัย และ Incident Playbooks',
      'จัดตั้งและฝึกอบรมทีม CSIRT พร้อมจัดทำผังติดต่อฉุกเฉิน (Emergency Call Tree)',
      'จัดเตรียมเครื่องมือเฝ้าระวัง, ระบบสำรองข้อมูลที่ทดสอบแล้ว, Security Baselines และ Forensic Jump Bags',
      'จัดซ้อมแผน (เช่น Tabletop Exercises และ Technical Testing) เพื่อหาช่องว่างก่อนเกิดเหตุจริง'
    ],
    example: 'จัดทำ Ransomware Playbook ที่ระบุอำนาจการอนุมัติตัดระบบ ทดสอบการกู้คืน Backup และเตรียม Write-Blocker ใน Forensic Jump Bag',
    verbs: 'Prepare · Train · Establish · Develop · Exercise (เลือกตอบตามวัตถุประสงค์ของโจทย์ ไม่ใช่จับคำอย่างเดียว)',
    question: 'องค์กรมีความพร้อมด้านคน แผน อำนาจตัดสินใจ และเครื่องมือมากพอที่จะรับมือเหตุการณ์อย่างมีประสิทธิภาพหรือยัง?'
  },
  {
    id: 'detection',
    num: '2',
    shortEn: 'Detection & Analysis',
    en: 'Detection & Analysis',
    th: 'การตรวจจับและวิเคราะห์เหตุการณ์',
    objective: 'ระบุให้ได้ว่ามีเหตุการณ์เกิดขึ้นจริงหรือไม่ แยก False Positive ออกจากภัยคุกคาม ประเมินขอบเขต (Scope) และระดับความรุนแรง',
    activities: [
      'เฝ้าระวังและคัดกรอง (Triage) สัญญาณแจ้งเตือนจาก SIEM, EDR, Firewall และแหล่ง Telemetry อื่น',
      'ตรวจสอบยืนยัน IOCs และแยกแยะ False Positive ออกจากเหตุการณ์จริงด้วยหลักฐานหลายแหล่ง',
      'ประเมินขอบเขตของระบบและบัญชีที่ได้รับผลกระทบ (Scope) พร้อมจัดลำดับความรุนแรงและผลกระทบทางธุรกิจ',
      'เริ่มบันทึก Timeline และรักษาหลักฐานสำคัญประกอบการสืบสวนอย่างเป็นระบบ'
    ],
    example: 'EDR แจ้งเตือนคำสั่งลบ Shadow Copies บนเครื่องแผนกบัญชี นักวิเคราะห์ตรวจ SIEM/EDR ต่อจนพบว่ากระทบทั้งหมด 3 เครื่องและยังไม่ลามถึงเซิร์ฟเวอร์กลาง',
    verbs: 'Identify · Investigate · Validate · Assess · Determine scope',
    question: 'เกิดอะไรขึ้น มีระบบหรือบัญชีใดได้รับผลกระทบบ้าง และเหตุการณ์นี้รุนแรงเพียงใด?'
  },
  {
    id: 'containment',
    num: '3',
    shortEn: 'Containment',
    en: 'Containment',
    th: 'การควบคุมและจำกัดขอบเขตความเสียหาย',
    objective: 'หยุดการแพร่กระจายและจำกัดรัศมีความเสียหายโดยไม่ทำลายหลักฐานสำคัญหรือสร้างผลกระทบเกินจำเป็น',
    activities: [
      'Short-term Containment: สั่ง EDR Host Isolation, แยกเซ็กเมนต์เครือข่าย, ระงับบัญชีที่ถูกยึด หรือบล็อก C2 IP/Domain ที่ยืนยันแล้ว',
      'Long-term Containment: จัดสภาพแวดล้อมชั่วคราวที่ควบคุมความเสี่ยงและแยกจากเครื่องติดเชื้อ เพื่อให้บริการจำเป็นทำงานต่อได้ระหว่างเตรียมแก้ไขถาวร',
      'ชั่งน้ำหนักขอบเขตเหตุการณ์ ผลกระทบธุรกิจ สิทธิ์อนุมัติ ความปลอดภัย และการรักษาหลักฐานดิจิทัลก่อนลงมือ'
    ],
    example: 'สั่ง EDR แยกเครื่องที่กำลังเข้ารหัสไฟล์ออกจากเครือข่ายองค์กรทันที เพื่อป้องกันไม่ให้ Ransomware เข้ารหัส Network Share ส่วนกลาง',
    verbs: 'Stop spread · Isolate · Disconnect · Quarantine · Segment · Block',
    question: 'จะหยุดการลุกลามและจำกัดความเสียหายได้อย่างไร โดยยังรักษาหลักฐานและความปลอดภัยของบริการหลักไว้ได้?'
  },
  {
    id: 'eradication',
    num: '4',
    shortEn: 'Eradication',
    en: 'Eradication',
    th: 'การกำจัดภัยคุกคามและแก้ไขต้นตอ',
    objective: 'กำจัดชิ้นส่วนภัยคุกคามออกจากสภาพแวดล้อมและปิดจุดอ่อนที่เป็นช่องทางให้ผู้โจมตีเข้ามาหรือคงอยู่ได้',
    activities: [
      'ลบมัลแวร์ เครื่องมือโจมตี และ Backdoors หรือทำการล้างเครื่องและติดตั้งใหม่จากอิมเมจที่เชื่อถือได้ (Re-imaging)',
      'แก้ไขบัญชีที่ถูกบุกรุก รีเซ็ตรหัสผ่าน และเพิกถอน Session/Token ที่ยังใช้งานอยู่ (Session & Token Revocation)',
      'อุดช่องโหว่ (Patch Vulnerability) หรือแก้ไขการตั้งค่าที่ผิดพลาดที่เป็นต้นเหตุของการถูกเจาะระบบ',
      'หมายเหตุ: การ Rebuild/Re-image อาจคาบเกี่ยวและสนับสนุนได้ทั้ง Eradication (กำจัดสิ่งแปลกปลอม) และ Recovery (เตรียมระบบสะอาดเพื่อคืนบริการ)'
    ],
    example: 'ติดตั้งแพตช์อุดช่องโหว่ VPN ที่ถูกใช้เป็นทางเข้า ล้างเครื่องติดเชื้อเพื่อลง OS ใหม่จาก Gold Image และเพิกถอน Token เซสชันทั้งหมดของบัญชีที่เกี่ยวข้อง',
    verbs: 'Remove · Eliminate · Patch · Remediate · Delete backdoor',
    question: 'จะกำจัดภัยคุกคามและปิดเงื่อนไข/ช่องโหว่ที่เป็นต้นเหตุให้หมดไปได้อย่างไร?'
  },
  {
    id: 'recovery',
    num: '5',
    shortEn: 'Recovery',
    en: 'Recovery',
    th: 'การฟื้นฟูและคืนบริการอย่างปลอดภัย',
    objective: 'นำระบบและข้อมูลกลับมาให้บริการตามปกติอย่างมีการควบคุม หลังยืนยันแล้วว่าปลอดภัยและปิดจุดอ่อนเดิมแล้ว',
    activities: [
      'กู้คืนข้อมูลจากสำรองข้อมูลที่ตรวจสอบยืนยันความสะอาดแล้ว (Verified Clean Backup — Immutable Backup ไม่ได้สะอาดโดยอัตโนมัติ)',
      'ตรวจสอบความสมบูรณ์ของระบบ (Integrity Checks), ทดสอบการทำงาน (Functional Testing) และตรวจยืนยันความปลอดภัย (Security Validation)',
      'เปิดคืนระบบสู่ Production แบบควบคุมลำดับ พร้อมเฝ้าระวังพฤติกรรมอย่างใกล้ชิด (Enhanced Monitoring) เพื่อตรวจจับการกลับมาซ้ำ'
    ],
    example: 'กู้คืนไฟล์งานจาก Backup ที่ตรวจยืนยันว่าปลอดมัลแวร์ ทดสอบการทำงานของแอปพลิเคชัน เปิดให้ผู้ใช้เข้างาน และเฝ้าระวังทราฟฟิกใกล้ชิดต่อเนื่อง',
    verbs: 'Restore · Validate · Reconnect · Return to service · Verify clean backup',
    question: 'ต้นตอถูกแก้ไขแล้วหรือยัง และระบบที่กู้คืนปลอดภัยเพียงพอที่จะกลับเข้าสู่ Production หรือไม่?'
  },
  {
    id: 'review',
    num: '6',
    shortEn: 'Post-Incident Review',
    en: 'Post-Incident Review / Lessons Learned',
    th: 'การทบทวนหลังเหตุการณ์และปรับปรุงต่อเนื่อง',
    objective: 'วิเคราะห์สาเหตุรากเหง้า ถอดบทเรียน และปรับปรุงมาตรการควบคุม การตรวจจับ และแผน IRP เพื่อยกระดับความพร้อมในอนาคต',
    activities: [
      'จัดทำ Incident Report, ลำดับเหตุการณ์ (Timeline Reconstruction) และ Root Cause Analysis (RCA)',
      'ทบทวนว่าส่วนใดของแผนและเครื่องมือทำงานได้ดี และส่วนใดต้องปรับปรุง (การตรวจจับ, กระบวนการ, การอบรม)',
      'นำผลลัพธ์กลับไปอัปเดต IRP, Playbooks และ Controls ใน Preparation เป็นวงจรพัฒนาต่อเนื่อง (Continuous Improvement)',
      'หมายเหตุ: บทเรียนและการหาสาเหตุเริ่มนำไปใช้ได้ทันทีระหว่างเหตุการณ์ ไม่ต้องรอปิดเหตุการณ์เสมอไป และกรอบ 1–2 สัปดาห์เป็นเพียงตัวอย่างไม่ใช่กำหนดสากล'
    ],
    example: 'ประชุมทบทวนเหตุการณ์ สรุป Timeline ปรับปรุงกระบวนการจัดการแพตช์หรือกฎคัดกรองอีเมลให้ตรงกับช่องทางเข้าจริง และอัปเดต IRP',
    verbs: 'Lessons learned · Root cause analysis · Update IRP · Improve detection',
    question: 'เราเรียนรู้อะไรจากเหตุการณ์นี้ และต้องปรับปรุงมาตรการ แผน หรือการฝึกอบรมจุดใดเพื่อลดโอกาสเกิดซ้ำ?'
  }
];

const RANSOMWARE_CASES = {
  email: {
    id: 'email',
    title: 'Case A — Malicious Email Attachment (แผนกบัญชี)',
    badge: 'SYNTHETIC EDUCATIONAL SCENARIO · EMAIL INITIAL ACCESS',
    initialAccess: 'Malicious Email Attachment (ไฟล์เอกสารแนบในอีเมลหลอกลวง)',
    steps: [
      {
        phase: '1. Preparation',
        update: 'ก่อนเกิดเหตุ องค์กรเตรียมความพร้อมพื้นฐานด้านการสำรองข้อมูล การตรวจจับบนเครื่องปลายทาง และคู่มือรับมือ Ransomware ไว้แล้ว',
        evidence: 'Immutable off-site backups · EDR deployed on workstations · Approved Ransomware Playbook & Call Tree',
        action: 'ตรวจสอบความพร้อมของ Immutable Backup, กฎตรวจจับบน EDR และบทบาทผู้อนุมัติใน Ransomware Playbook ล่วงหน้า',
        why: 'การเตรียมแผนและข้อมูลสำรองล่วงหน้าช่วยลดเวลาตัดสินใจเมื่อเกิดเหตุจริง แต่ยังต้องตรวจสอบความสะอาดของ Backup ตอนกู้คืนเสมอ'
      },
      {
        phase: '2. Detection & Analysis',
        update: 'พนักงานแผนกบัญชีเปิดเอกสารแนบอันตราย ทำให้ Ransomware เริ่มเข้ารหัสไฟล์ ระบบ EDR แจ้งเตือนคำสั่งผิดปกติที่พยายามลบ Shadow Copies',
        evidence: 'EDR Alert: abnormal Shadow Copy deletion attempt · Process telemetry across Accounting subnet · Scope triage: 3 affected workstations',
        action: 'คัดกรองสัญญาณเตือน ตรวจยืนยันพฤติกรรมบนโฮสต์ และประเมินขอบเขตจนทราบว่ามีเครื่องได้รับผลกระทบ 3 เครื่อง',
        why: 'การระบุขอบเขต (Scope) ที่แม่นยำก่อนลงมือช่วยให้ทีมกักกันได้ครบทุกเครื่องที่ติดเชื้อ ไม่ปล่อยให้เครื่องที่หลงเหลือลุกลามต่อ'
      },
      {
        phase: '3. Containment',
        update: 'มัลแวร์กำลังพยายามเข้าถึงและเข้ารหัสไฟล์บน Network Share กลางของแผนกบัญชี',
        evidence: 'Active SMB access attempts from 3 Accounting workstations toward shared file storage',
        action: 'สั่ง EDR กักกันเครือข่าย (Isolate Hosts) ของเครื่องทั้ง 3 เครื่องทันทีภายใต้สิทธิ์ที่ได้รับอนุมัติ เพื่อปกป้อง Network Share กลาง',
        why: 'วัตถุประสงค์หลักขณะภัยกำลังลามคือจำกัดรัศมีความเสียหาย (Containment) การแยกเครื่องทันทีหยุดการเข้ารหัสไฟล์ส่วนกลางได้เร็วกว่าการรอวิเคราะห์เชิงลึกจนจบ'
      },
      {
        phase: '4. Eradication',
        update: 'เมื่อหยุดการแพร่กระจายแล้ว ทีมสืบสวนยืนยันช่องทางเริ่มต้นว่ามาจากเอกสารแนบอีเมลและพบปลายทางสื่อสาร C2 ที่เกี่ยวข้อง',
        evidence: 'Confirmed malicious email attachment delivery · Payload artifacts on 3 isolated hosts · Verified malicious C2 domain',
        action: 'ลบเพย์โหลดมัลแวร์ ล้างเครื่องและลงระบบปฏิบัติการใหม่ (Re-imaging) ทั้ง 3 เครื่อง และจำกัด/บล็อกโดเมน C2 ที่ตรวจสอบยืนยันแล้วบนเกตเวย์',
        why: 'การกำจัดมัลแวร์เพียงบางส่วนเสี่ยงต่อการหลงเหลือกลไกแฝง (Persistence) การ Re-image และปิดช่องทาง C2 ช่วยกำจัดภัยคุกคามออกอย่างทั่วถึง'
      },
      {
        phase: '5. Recovery',
        update: 'เครื่องแผนกบัญชีได้รับการติดตั้งระบบใหม่และผ่านการตรวจความสะอาดเรียบร้อยแล้ว',
        evidence: 'Verified clean accounting backup snapshot · Integrity & security validation checklist passed',
        action: 'กู้คืนไฟล์งานของแผนกบัญชีจาก Backup ที่ตรวจสอบแล้วว่าสะอาด ทดสอบการทำงานและความปลอดภัย แล้วเปิดใช้งานพร้อมเฝ้าระวังใกล้ชิด',
        why: 'การตรวจยืนยันความสะอาดก่อนกู้คืน (แม้จะเป็น Immutable Backup) และการเฝ้าระวังหลังคืนบริการช่วยป้องกันการนำไฟล์ติดเชื้อกลับเข้าระบบ'
      },
      {
        phase: '6. Post-Incident Review',
        update: 'บริการแผนกบัญชีกลับมาทำงานปกติ ทีม CSIRT ทบทวนสาเหตุรากเหง้า (RCA) ของการปล่อยเอกสารแนบอันตรายผ่านเข้ามาได้',
        evidence: 'Incident timeline · Mail gateway filter gap analysis · User reporting metrics',
        action: 'ปรับปรุงกฎคัดกรองไฟล์แนบบน Email Security Gateway และจัดอบรม/ฝึกซ้อม Phishing Awareness ให้สอดคล้องกับช่องทางโจมตีจริง พร้อมอัปเดต IRP',
        why: 'การปรับมาตรการป้องกันต้องตรงกับช่องทางเข้าจริง (Initial Access) ของเหตุการณ์นี้คืออีเมลหลอกลวง เพื่อลดโอกาสเกิดซ้ำอย่างตรงจุด'
      }
    ]
  },
  vpn: {
    id: 'vpn',
    title: 'Case B — Unpatched VPN Vulnerability (แผนกจัดซื้อ)',
    badge: 'SYNTHETIC EDUCATIONAL SCENARIO · UNPATCHED VPN ACCESS',
    initialAccess: 'Unpatched VPN Vulnerability (ช่องโหว่ระบบ VPN ที่ยังไม่ได้อัปเดตแพตช์)',
    steps: [
      {
        phase: '1. Preparation',
        update: 'ก่อนเกิดเหตุ องค์กรมีแผน IRP ทีม CSIRT เครื่องมือ EDR ระบบ Immutable Cloud Backup และมีการซ้อม Tabletop Exercise เพื่อสร้างความคุ้นเคยของบทบาท',
        evidence: 'Approved IRP & CSIRT roles · Enterprise EDR · Immutable Cloud Backup · Completed Tabletop Exercises (frequency based on org risk/policy)',
        action: 'เตรียมโครงสร้างทีม สิทธิ์อนุมัติ เครื่องมือเฝ้าระวัง และความพร้อมของแผนก่อนเกิดเหตุการณ์จริง',
        why: 'ความชัดเจนเรื่องบทบาทและสิทธิ์อนุมัติจากการซ้อมล่วงหน้าช่วยให้ทีมตัดสินใจกักกันได้ทันเวลาเมื่อสัญญาณเตือนดังขึ้น'
      },
      {
        phase: '2. Detection & Analysis',
        update: 'เวลา 09:15 น. (เวลาสมมติประกอบสถานการณ์) EDR และ SIEM แจ้งเตือนพฤติกรรมเข้ารหัสไฟล์ผิดปกติบนเครื่องแผนกจัดซื้อ พร้อมการเชื่อมต่อออกนอกระบบต้องสงสัย',
        evidence: '09:15 illustrative alert · Procurement workstation file-encryption telemetry (EDR + SIEM) · Illustrative hypothetical attribution (e.g., LockBit) requires corroborated multi-source indicators — encryption behavior or a single signature alone cannot prove ransomware family attribution',
        action: 'รวบรวม Telemetry จาก EDR และ SIEM ประเมินขอบเขตเครื่องและบัญชีที่ได้รับผลกระทบ และยืนยันตัวบ่งชี้ C2 จากหลักฐานหลายแหล่งก่อนสรุปสมมติฐาน',
        why: 'การด่วนสรุปชื่อกลุ่มหรือสายพันธุ์มัลแวร์จากพฤติกรรมเข้ารหัสหรือ Signature เพียงชิ้นเดียวอาจทำให้ประเมินขอบเขตและแนวทางรับมือคลาดเคลื่อน'
      },
      {
        phase: '3. Containment',
        update: 'ตรวจพบว่าโฮสต์แผนกจัดซื้อกำลังพยายามสื่อสารกับปลายทาง C2 ที่ตรวจสอบยืนยันแล้วและเสี่ยงลุกลามสู่ระบบส่วนกลาง',
        evidence: 'Authorized isolation decision · Verified malicious C2 IPs/domains · Procurement endpoint telemetry',
        action: 'ดำเนินการกักกันโฮสต์ (Authorized Endpoint Isolation) ตามแผน และบล็อกปลายทาง C2 ที่ยืนยันแล้วบน External Firewall เพื่อปกป้องระบบอื่น',
        why: 'การแยกเครื่องและตัดช่องทางสั่งการ (C2) ช่วยหยุดการขยายวงโจมตีและป้องกันการดาวน์โหลดเครื่องมือเพิ่มเติมในระหว่างการสืบสวน'
      },
      {
        phase: '4. Eradication',
        update: 'การสืบสวนพบร่องรอยการบุกรุกเข้ามาผ่านช่องโหว่ของอุปกรณ์ VPN ที่ยังไม่ได้แพตช์ พร้อมพบการใช้งานบัญชีที่ถูกยึดครอง',
        evidence: 'VPN appliance access/exploit logs · Unpatched CVE exposure · Compromised user/session artifacts',
        action: 'ติดตั้งแพตช์อุดช่องโหว่ VPN ทันที ล้างและติดตั้งเครื่องติดเชื้อใหม่จาก Gold Image ที่เชื่อถือได้ พร้อมรีเซ็ตรหัสผ่านและเพิกถอน Session/Token ทั้งหมดที่เกี่ยวข้อง',
        why: 'หากกู้คืนระบบโดยยังไม่แพตช์ช่องโหว่ VPN และไม่เพิกถอน Session/Token ผู้โจมตีสามารถกลับเข้ามาซ้ำผ่านช่องทางเดิมได้ทันที'
      },
      {
        phase: '5. Recovery',
        update: 'ช่องโหว่ VPN ถูกอุดแล้วและเครื่องปลายทางถูกสร้างใหม่จาก Gold Image ที่สะอาด',
        evidence: 'Prior-night Immutable Cloud Backup verified clean · Integrity checks & malware scan results · Illustrative 48-hour enhanced monitoring plan',
        action: 'ตรวจสอบความสะอาดของ Backup คืนก่อนหน้าก่อนกู้คืน ตรวจความสมบูรณ์และสแกนมัลแวร์ซ้ำ เปิดคืนบริการแบบควบคุม พร้อมเฝ้าระวังใกล้ชิด (เช่น 48 ชั่วโมงในตัวอย่างนี้ — ระยะเวลาจริงขึ้นกับความเสี่ยงของเหตุการณ์)',
        why: 'Immutable Backup ป้องกันการถูกแก้ไขหรือลบหลังบันทึก แต่ไม่ได้การันตีว่าข้อมูลก่อนสำรองปลอดมัลแวร์ จึงต้องตรวจยืนยันก่อนคืนสู่ Production เสมอ'
      },
      {
        phase: '6. Post-Incident Review',
        update: 'ระบบแผนกจัดซื้อทำงานปกติ ทีม CSIRT และผู้บริหารจัดทำ Timeline และวิเคราะห์ว่าทำไมช่องโหว่ VPN สำคัญจึงยังไม่ได้รับการแพตช์ทันเวลา',
        evidence: 'Reconstructed incident timeline · Patch SLA & vulnerability management review · Asset exposure audit',
        action: 'ปรับปรุงกระบวนการ Vulnerability & Patch Management ให้คัดกรองและแพตช์อุปกรณ์ขอบเครือข่าย (Internet-facing VPN) ได้เร็วขึ้น และปรับปรุงการเฝ้าระวัง (ไม่ใช่เน้นการอบรมไฟล์แนบอีเมลเป็นมาตรการหลัก เพราะต้นเหตุเหตุการณ์นี้คือช่องโหว่ VPN)',
        why: 'การทบทวนหลังเหตุการณ์ต้องเชื่อมโยงการแก้ไขกับ Root Cause ที่แท้จริงของเหตุการณ์นั้นๆ เพื่อลดความเสี่ยงเชิงระบบได้จริง'
      }
    ]
  }
};

const COC_EVENTS = [
  {
    step: '1',
    title: 'Evidence Collection (การเก็บพยานหลักฐาน)',
    time: '2026-04-14 10:20 UTC',
    from: 'FIN-PC-03 (Incident Scene)',
    to: 'N. Somchai (IR-Analyst-04)',
    location: 'Finance Wing, Desk 03 (HQ)',
    purpose: 'Authorized offline SSD removal & anti-static sealing',
    condition: 'Drive intact; sealed in tamper-evident bag SEAL-2026-0414-A',
    ack: 'Signed by N. Somchai & Witness K. Arun (Form COC-2026-001)'
  },
  {
    step: '2',
    title: 'Secure Storage (การจัดเก็บในคลังหลักฐาน)',
    time: '2026-04-14 11:05 UTC',
    from: 'N. Somchai (IR-Analyst-04)',
    to: 'P. Suda (Evidence Custodian)',
    location: 'Evidence Locker B-04 (Access-Controlled Vault)',
    purpose: 'Controlled storage prior to forensic acquisition',
    condition: 'Tamper-evident seal SEAL-2026-0414-A verified unbroken',
    ack: 'Dual-custody sign-off in Vault Log #EL-118'
  },
  {
    step: '3',
    title: 'Transfer for Forensic Examination (ส่งมอบเพื่อตรวจพิสูจน์)',
    time: '2026-04-15 08:30 UTC',
    from: 'P. Suda (Evidence Custodian)',
    to: 'Dr. T. Viroj (DFIR Examiner)',
    location: 'DFIR Lab Room 202 (Write-Blocker Station 2)',
    purpose: 'Bit-stream acquisition & hash verification of working copy',
    condition: 'Seal SEAL-2026-0414-A verified intact before opening in lab',
    ack: 'Signed transfer receipt #TR-402 by Custodian & Examiner'
  },
  {
    step: '4',
    title: 'Return to Secure Storage (ส่งคืนคลังหลักฐาน)',
    time: '2026-04-16 09:40 UTC',
    from: 'Dr. T. Viroj (DFIR Examiner)',
    to: 'P. Suda (Evidence Custodian)',
    location: 'Evidence Locker B-04 (Access-Controlled Vault)',
    purpose: 'Preservation of original SSD after verified working copy created',
    condition: 'Resealed in tamper-evident bag SEAL-2026-0416-B; hash documented',
    ack: 'Dual-custody sign-off in Vault Log #EL-124'
  }
];

const VOLATILITY_ITEMS = [
  {
    rank: 1,
    icon: ICONS.cpu,
    en: 'CPU Registers & Cache',
    th: 'รีจิสเตอร์และแคชของหน่วยประมวลผล',
    lifespan: 'เปลี่ยนแปลงระดับนาโนวินาที และสูญหายทันทีเมื่อไม่มีไฟเลี้ยง',
    why: 'เก็บสถานะคำสั่งและข้อมูลที่ซีพียูกำลังประมวลผลอยู่ ณ ขณะนั้น มีความผันผวนสูงที่สุดในระบบคอมพิวเตอร์',
    value: 'ในเชิงทฤษฎีสะท้อนคำสั่งระดับต่ำที่กำลังทำงานอยู่ แต่ในงานสืบสวนทั่วไปแทบไม่สามารถดึงเก็บได้อย่างสมบูรณ์โดยไม่รบกวนระบบ',
    considerations: 'ข้อควรระวังเชิงปฏิบัติ: การเก็บข้อมูล CPU Registers/Cache มักไม่พร้อมใช้งานจริงในงาน Incident Response ประจำวัน (Routine IR) จึงไม่ควรตีความว่าต้องเก็บได้ทุกเหตุการณ์'
  },
  {
    rank: 2,
    icon: ICONS.ram,
    en: 'Routing Tables, ARP Cache, Kernel State & RAM',
    th: 'ตารางเราติ้ง, ARP Cache, สถานะเคอร์เนล และหน่วยความจำแรม (RAM)',
    lifespan: 'เปลี่ยนแปลงตลอดเวลาและสูญหายเมื่อปิดเครื่องหรือรีสตาร์ต',
    why: 'ข้อมูลการทำงานสดของระบบปฏิบัติการและแอปพลิเคชันอาศัยพลังงานไฟฟ้าและถูกเขียนทับตลอดเวลาที่ระบบทำงาน',
    value: 'มีคุณค่าสูงมากต่อการสืบสวน: พบมัลแวร์ที่ทำงานในหน่วยความจำ (Fileless Malware), การเชื่อมต่อเครือข่ายที่เปิดอยู่, โพรเซส, บัญชีที่ล็อกอินอยู่ และกุญแจเข้ารหัสบางประเภท',
    considerations: 'การเก็บ RAM (Memory Acquisition) บนระบบที่เปิดอยู่ช่วยรักษาหลักฐานสำคัญ แต่ตัวเครื่องมือเก็บข้อมูลเองย่อมเปลี่ยนแปลงบางส่วนของหน่วยความจำ (Observer Effect) จึงต้องบันทึกการกระทำไว้'
  },
  {
    rank: 3,
    icon: ICONS.temp,
    en: 'Temporary File Systems (& Swap/Paging Context)',
    th: 'ระบบไฟล์ชั่วคราว (และบริบทของ Swap / Paging)',
    lifespan: 'อาจถูกลบเมื่อจบเซสชัน รีสตาร์ต หรือถูกเขียนทับเมื่อพื้นที่เต็ม',
    why: 'RFC 3227 จัด Temporary File Systems (เช่น /tmp หรือไฟล์ชั่วคราวของแอป) ไว้ลำดับนี้เพราะถูกสร้างและลบบ่อย ส่วน Swap Space / Pagefile ในระบบปฏิบัติการสมัยใหม่มักจัดเก็บอยู่บนดิสก์ (Disk-backed) แต่เนื้อหาเปลี่ยนตามการสลับหน่วยความจำและอาจถูกเข้ารหัสหรือเคลียร์ตอนปิดเครื่อง',
    value: 'อาจพบสคริปต์ตัวกลาง เพย์โหลดที่แตกไฟล์ไว้ชั่วคราว หรือเศษข้อมูลหน่วยความจำที่ถูกสลับลง Swap',
    considerations: 'แยกความเข้าใจให้ชัดว่าไฟล์ชั่วคราวบางส่วนอยู่ใน RAM (tmpfs) ขณะที่บางส่วนและ Swap อยู่บนสื่อจัดเก็บถาวร พฤติกรรมการคงอยู่จึงขึ้นกับระบบปฏิบัติการและการตั้งค่า'
  },
  {
    rank: 4,
    icon: ICONS.disk,
    en: 'Persistent Storage (HDDs & SSDs)',
    th: 'สื่อบันทึกข้อมูลถาวร (ฮาร์ดดิสก์และ SSD)',
    lifespan: 'คงอยู่ได้แม้ปิดไฟ แต่ยังเปลี่ยนแปลง ถูกเขียนทับ เข้ารหัส หรือถูกลบได้',
    why: 'ออกแบบให้เก็บข้อมูลระยะยาวโดยไม่ต้องมีไฟเลี้ยง แต่หากระบบยังทำงานอยู่หรือถูก Ransomware เข้ารหัส หรือเกิด TRIM/Wear-leveling บน SSD ข้อมูลเดิมก็อาจสูญหายได้',
    value: 'เก็บระบบปฏิบัติการ ไฟล์มัลแวร์ บันทึกเหตุการณ์ท้องถิ่น (Local Logs), Registry, ประวัติเบราว์เซอร์ และโครงสร้างไฟล์ระบบ',
    considerations: 'เมื่อเก็บแบบ Offline ควรใช้ Write-Blocker ทำ Bit-stream Image และตรวจ Hash แต่ต้องคำนึงถึง Full-Disk Encryption (เช่น BitLocker/FileVault) ที่อาจเข้าถึงไม่ได้หากปิดเครื่องก่อนเก็บกุญแจหรือสถานะที่จำเป็น'
  },
  {
    rank: 5,
    icon: ICONS.remote,
    en: 'Remote Logging & Monitoring Data',
    th: 'ข้อมูล Log และ Telemetry บนเซิร์ฟเวอร์ระยะไกล (SIEM / Cloud)',
    lifespan: 'อยู่นอกเครื่องที่ถูกบุกรุก แต่มีขีดจำกัดตามรอบการเก็บ (Retention Policy)',
    why: 'ถูกส่งออกไปเก็บบนระบบรวมศูนย์หรือคลาวด์ จึงไม่หายทันทีเมื่อปิดเครื่องปลายทาง แต่จะถูกลบอัตโนมัติเมื่อครบกำหนด Retention หรือถูกหมุนเวียน (Log Rotation)',
    value: 'ให้ภาพรวมข้ามระบบ (Firewall, VPN, AD, EDR, Cloud Audit Logs) และช่วยตรวจจับการพยายามลบ Log บนเครื่องท้องถิ่น',
    considerations: 'รีบส่งออกหรือล็อกการเก็บรักษา (Legal Hold / Preserve) ก่อนที่ Log จะหมดอายุตาม Retention Policy ของระบบหรือผู้ให้บริการคลาวด์'
  },
  {
    rank: 6,
    icon: ICONS.archive,
    en: 'Archival Media, Backups & Tapes',
    th: 'สื่อจัดเก็บถาวรระยะยาว ข้อมูลสำรอง และเทปออฟไลน์',
    lifespan: 'คงทนและเปลี่ยนแปลงน้อยที่สุดใน 6 หมวดหลักของบทเรียน',
    why: 'เป็นข้อมูลที่ถูกบันทึกแยกไว้แบบออฟไลน์หรือระยะยาว ไม่ได้ถูกเขียนทับตามการทำงานประจำวันของเครื่องเป้าหมาย',
    value: 'ใช้เปรียบเทียบสถานะระบบก่อนถูกบุกรุก (Baseline Comparison) และใช้เป็นแหล่งกู้คืนข้อมูลหลังตรวจสอบยืนยันความสะอาด',
    considerations: 'หมายเหตุ RFC 3227: มาตรฐาน RFC 3227 Section 2.1 ยังระบุหมวด "Physical Configuration & Network Topology" ไว้ก่อน Archival Media ด้วย (บทเรียนนี้สรุปเป็น 6 หมวดหลักเพื่อการเรียน)'
  }
];

function renderLifecycleSvg(activeId) {
  const nodes = [
    { id: 'preparation', num: '1', l1: 'Preparation', l2: 'เตรียมความพร้อม', x: 340, y: 56 },
    { id: 'detection', num: '2', l1: 'Detection &', l2: 'Analysis', x: 560, y: 136 },
    { id: 'containment', num: '3', l1: 'Containment', l2: 'กักกันความเสียหาย', x: 560, y: 274 },
    { id: 'eradication', num: '4', l1: 'Eradication', l2: 'กำจัดต้นตอ', x: 340, y: 346 },
    { id: 'recovery', num: '5', l1: 'Recovery', l2: 'ฟื้นฟูระบบ', x: 120, y: 274 },
    { id: 'review', num: '6', l1: 'Post-Incident', l2: 'Review', x: 120, y: 136 }
  ];
  const nodeMarkup = nodes.map(n => {
    const active = n.id === activeId;
    const fill = active ? '#1d4ed8' : 'var(--panel-2)';
    const stroke = active ? '#1d4ed8' : 'var(--line)';
    const textFill = active ? '#ffffff' : 'var(--text)';
    const subFill = active ? '#e2e8f0' : 'var(--text-dim)';
    return `
      <g>
        <rect x="${n.x - 86}" y="${n.y - 30}" width="172" height="60" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${active ? '2.5' : '1.5'}"/>
        <text x="${n.x}" y="${n.y - 5}" text-anchor="middle" fill="${textFill}" font-size="13.5" font-weight="700">${n.num}. ${n.l1}</text>
        <text x="${n.x}" y="${n.y + 15}" text-anchor="middle" fill="${subFill}" font-size="12" font-weight="500">${n.l2}</text>
      </g>`;
  }).join('');

  return `
    <svg viewBox="0 0 680 404" width="680" height="404" role="img" aria-label="Course 6-activity Incident Response lifecycle showing Preparation, Detection and Analysis, Containment, Eradication, Recovery, and Post-Incident Review with continuous improvement feedback and dashed revisit loops between Detection, Containment, and Eradication.">
      <!-- Primary educational cycle arrows -->
      <path d="M 428 66 Q 515 76 544 102" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/>
      <polygon points="548,106 538,103 545,96" fill="var(--re-viz-blue)"/>
      <path d="M 560 168 L 560 238" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/>
      <polygon points="560,244 555,235 565,235" fill="var(--re-viz-blue)"/>
      <path d="M 544 306 Q 512 334 432 344" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/>
      <polygon points="426,345 435,340 435,349" fill="var(--re-viz-blue)"/>
      <path d="M 252 344 Q 170 334 138 308" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/>
      <polygon points="133,304 143,306 137,313" fill="var(--re-viz-blue)"/>
      <path d="M 120 242 L 120 172" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/>
      <polygon points="120,166 115,175 125,175" fill="var(--re-viz-blue)"/>
      <!-- Continuous improvement feedback arrow -->
      <path d="M 138 104 Q 170 72 248 64" fill="none" stroke="var(--re-viz-green)" stroke-width="2.2" stroke-dasharray="6 4"/>
      <polygon points="254,63 245,59 246,69" fill="var(--re-viz-green)"/>
      <text x="155" y="54" text-anchor="middle" fill="var(--re-viz-green)" font-size="11.5" font-weight="700">Continuous Improvement</text>
      <!-- Dashed overlap / revisit loop in center -->
      <rect x="234" y="154" width="212" height="94" rx="10" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.6" stroke-dasharray="5 4"/>
      <text x="340" y="180" text-anchor="middle" fill="var(--re-viz-amber)" font-size="12.5" font-weight="700">Overlap &amp; Revisit Loops</text>
      <text x="340" y="201" text-anchor="middle" fill="var(--text)" font-size="12">กิจกรรมอาจทำควบคู่ ย้อนกลับ</text>
      <text x="340" y="220" text-anchor="middle" fill="var(--text)" font-size="12">หรือทำซ้ำได้เมื่อพบหลักฐานใหม่</text>
      <text x="340" y="238" text-anchor="middle" fill="var(--text-dim)" font-size="11.5">(Teaching Model ≠ Rigid Sequence)</text>
      <!-- Dashed connectors from center hub to Detection/Containment/Eradication -->
      <line x1="446" y1="176" x2="472" y2="154" stroke="var(--re-viz-amber)" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="446" y1="226" x2="472" y2="254" stroke="var(--re-viz-amber)" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="340" y1="248" x2="340" y2="314" stroke="var(--re-viz-amber)" stroke-width="1.5" stroke-dasharray="4 3"/>
      ${nodeMarkup}
    </svg>
  `;
}

function renderContainmentSvg(mode) {
  if (mode === 'short') {
    return `
      <svg viewBox="0 0 680 250" width="680" height="250" role="img" aria-label="Short-term containment architecture showing affected workstation WS-03 immediately isolated from the Corporate Network, Other Endpoints, and Internal Server, with only an authorized dashed EDR management channel remaining if configured.">
        <!-- Affected host -->
        <rect x="24" y="28" width="176" height="68" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-red)" stroke-width="2.2"/>
        <text x="112" y="54" text-anchor="middle" fill="var(--re-viz-red)" font-size="13.5" font-weight="700">Affected Endpoint</text>
        <text x="112" y="75" text-anchor="middle" fill="var(--text)" font-size="12.5">WS-03 (Isolated)</text>
        <!-- EDR / SOC Management -->
        <rect x="252" y="28" width="176" height="68" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="1.8"/>
        <text x="340" y="54" text-anchor="middle" fill="var(--re-viz-blue)" font-size="13.5" font-weight="700">EDR / SOC Console</text>
        <text x="340" y="75" text-anchor="middle" fill="var(--text-dim)" font-size="12">Authorized Management</text>
        <!-- Dashed management channel -->
        <line x1="200" y1="62" x2="252" y2="62" stroke="var(--re-viz-blue)" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="226" y="48" text-anchor="middle" fill="var(--re-viz-blue)" font-size="11" font-weight="700">Allow</text>
        <!-- Corporate Network Hub -->
        <rect x="24" y="156" width="176" height="66" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.8"/>
        <text x="112" y="183" text-anchor="middle" fill="var(--text)" font-size="13.5" font-weight="700">Corporate Network</text>
        <text x="112" y="203" text-anchor="middle" fill="var(--text-dim)" font-size="12">Production LAN / VLAN</text>
        <!-- Blocked link between WS-03 and Corporate Network -->
        <line x1="112" y1="96" x2="112" y2="156" stroke="var(--re-viz-red)" stroke-width="2.2" stroke-dasharray="4 4"/>
        <circle cx="112" cy="126" r="14" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="2"/>
        <line x1="105" y1="119" x2="119" y2="133" stroke="var(--re-viz-red)" stroke-width="2.2"/>
        <line x1="119" y1="119" x2="105" y2="133" stroke="var(--re-viz-red)" stroke-width="2.2"/>
        <text x="134" y="131" fill="var(--re-viz-red)" font-size="12" font-weight="700">BLOCKED (Isolated)</text>
        <!-- Other Endpoints & Internal Server -->
        <rect x="252" y="156" width="176" height="66" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.8"/>
        <text x="340" y="183" text-anchor="middle" fill="var(--re-viz-green)" font-size="13.5" font-weight="700">Other Endpoints</text>
        <text x="340" y="203" text-anchor="middle" fill="var(--text-dim)" font-size="12">Protected from Lateral Spread</text>
        <rect x="476" y="156" width="180" height="66" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.8"/>
        <text x="566" y="183" text-anchor="middle" fill="var(--re-viz-green)" font-size="13.5" font-weight="700">Internal Server</text>
        <text x="566" y="203" text-anchor="middle" fill="var(--text-dim)" font-size="12">Network Share / DB Protected</text>
        <line x1="200" y1="189" x2="252" y2="189" stroke="var(--re-viz-green)" stroke-width="2"/>
        <line x1="428" y1="189" x2="476" y2="189" stroke="var(--re-viz-green)" stroke-width="2"/>
        <!-- Status box -->
        <rect x="476" y="28" width="180" height="68" rx="10" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.6"/>
        <text x="566" y="53" text-anchor="middle" fill="var(--re-viz-amber)" font-size="12.5" font-weight="700">Immediate Goal</text>
        <text x="566" y="73" text-anchor="middle" fill="var(--text)" font-size="12">หยุดการลุกลามทันที</text>
        <text x="566" y="88" text-anchor="middle" fill="var(--text-dim)" font-size="11.5">(Stop active spread now)</text>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 680 264" width="680" height="264" role="img" aria-label="Long-term containment architecture showing compromised WS-03 remaining strictly quarantined off production while a controlled temporary segmented host handles limited essential services through strict firewall ACLs and enhanced monitoring.">
      <!-- Compromised host stays quarantined -->
      <rect x="14" y="20" width="200" height="68" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-red)" stroke-width="2.2"/>
      <text x="114" y="46" text-anchor="middle" fill="var(--re-viz-red)" font-size="12.5" font-weight="700">WS-03 (Quarantined)</text>
      <text x="114" y="66" text-anchor="middle" fill="var(--text)" font-size="11.5">คงสถานะกักกัน / ห้ามต่อกลับ Prod</text>
      <!-- Blocked path to Prod -->
      <line x1="114" y1="88" x2="114" y2="170" stroke="var(--re-viz-red)" stroke-width="2" stroke-dasharray="4 4"/>
      <circle cx="114" cy="128" r="13" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="2"/>
      <line x1="108" y1="122" x2="120" y2="134" stroke="var(--re-viz-red)" stroke-width="2"/>
      <line x1="120" y1="122" x2="108" y2="134" stroke="var(--re-viz-red)" stroke-width="2"/>
      <text x="134" y="132" fill="var(--re-viz-red)" font-size="11.5" font-weight="700">NEVER reconnected unsafe</text>
      <!-- Controlled Temporary Environment -->
      <rect x="242" y="16" width="418" height="96" rx="10" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="451" y="38" text-anchor="middle" fill="var(--re-viz-amber)" font-size="12.5" font-weight="700">Controlled Temporary Environment (Segmented &amp; Monitored)</text>
      <rect x="258" y="48" width="176" height="50" rx="8" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="1.8"/>
      <text x="346" y="70" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Clean Temporary Host</text>
      <text x="346" y="88" text-anchor="middle" fill="var(--text-dim)" font-size="11.5">Patched + Restricted Role</text>
      <rect x="468" y="48" width="176" height="50" rx="8" fill="var(--panel-2)" stroke="var(--re-viz-amber)" stroke-width="1.8"/>
      <text x="556" y="70" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Strict ACL + Logging</text>
      <text x="556" y="88" text-anchor="middle" fill="var(--text-dim)" font-size="11.5">Least-Privilege Ports Only</text>
      <line x1="434" y1="73" x2="468" y2="73" stroke="var(--re-viz-blue)" stroke-width="2"/>
      <!-- Production side -->
      <rect x="20" y="170" width="188" height="68" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.8"/>
      <text x="114" y="198" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Corporate Network</text>
      <text x="114" y="218" text-anchor="middle" fill="var(--text-dim)" font-size="11.8">Other Endpoints Protected</text>
      <rect x="242" y="170" width="192" height="68" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.8"/>
      <text x="338" y="198" text-anchor="middle" fill="var(--re-viz-green)" font-size="13" font-weight="700">Other Endpoints</text>
      <text x="338" y="218" text-anchor="middle" fill="var(--text-dim)" font-size="11.8">Normal Segmented Access</text>
      <rect x="468" y="170" width="192" height="68" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.8"/>
      <text x="564" y="198" text-anchor="middle" fill="var(--re-viz-green)" font-size="13" font-weight="700">Essential Internal Server</text>
      <text x="564" y="218" text-anchor="middle" fill="var(--text-dim)" font-size="11.8">Scoped Service Continuation</text>
      <line x1="208" y1="204" x2="242" y2="204" stroke="var(--re-viz-green)" stroke-width="2"/>
      <!-- Scoped allowed path from Controlled Temp to Essential Server -->
      <line x1="556" y1="98" x2="556" y2="170" stroke="var(--re-viz-green)" stroke-width="2"/>
      <polygon points="556,170 551,161 561,161" fill="var(--re-viz-green)"/>
      <text x="568" y="140" fill="var(--re-viz-green)" font-size="11.5" font-weight="700">Scoped ACL</text>
    </svg>
  `;
}

export function mountIrWidgets(content, listen) {
  if (!content) return;

  // 1. CSIRT Team Explorer (5.3.2)
  const csirtHost = content.querySelector('[data-re-interactive="ir-csirt-explorer"]');
  if (csirtHost && !csirtHost.dataset.simMounted) {
    csirtHost.dataset.simMounted = 'true';
    let selectedId = CSIRT_ROLES[0].id;
    csirtHost.innerHTML = `
      <div class="re-sim-header">
        <div>
          <p class="re-sim-eyebrow" lang="en">INTERACTIVE TEAM EXPLORER · CSIRT / CIRT ROLES</p>
          <h4 class="re-sim-title">สำรวจบทบาทและขอบเขตการตัดสินใจของทีม CSIRT (6 สายงาน)</h4>
        </div>
        <button type="button" class="re-sim-btn re-sim-reset" data-csirt-reset>Reset</button>
      </div>
      <p class="re-sim-note">เลือกแต่ละบทบาทเพื่อดูหน้าที่หลัก ตัวอย่างการตัดสินใจ และการประสานงาน — โครงสร้างและอำนาจจริงขึ้นอยู่กับขนาดองค์กร แผน IRP และอำนาจที่ได้รับมอบหมาย (ไม่มีรูปแบบตายตัวแบบเดียวสำหรับทุกองค์กร)</p>
      <div class="re-ir-role-grid" role="group" aria-label="CSIRT Roles">
        ${CSIRT_ROLES.map(r => `
          <button type="button" class="re-sim-btn re-ir-role-btn" data-csirt-role="${r.id}" aria-pressed="${r.id === selectedId}">
            <span class="re-ir-icon">${r.icon}</span>
            <span class="re-ir-role-label"><strong lang="en">${esc(r.en)}</strong><span>${esc(r.focus)}</span></span>
          </button>
        `).join('')}
      </div>
      <div class="re-ir-detail" data-csirt-panel aria-live="polite"></div>
    `;
    const panel = csirtHost.querySelector('[data-csirt-panel]');
    const render = () => {
      const role = CSIRT_ROLES.find(r => r.id === selectedId) || CSIRT_ROLES[0];
      csirtHost.querySelectorAll('[data-csirt-role]').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.csirtRole === role.id));
      });
      panel.innerHTML = `
        <div class="re-ir-detail-head">
          <span class="re-ir-icon">${role.icon}</span>
          <div>
            <h5 class="re-ir-detail-title"><span lang="en">${esc(role.en)}</span> — ${esc(role.th)}</h5>
            <p class="re-ir-detail-sub">ขอบเขตหลัก: <strong>${esc(role.focus)}</strong></p>
          </div>
        </div>
        <div class="re-ir-cols">
          <div>
            <p class="re-ir-label">หน้าที่รับผิดชอบหลัก (Primary Responsibilities)</p>
            <ul class="re-ir-list">${role.responsibilities.map(item => `<li>${esc(item)}</li>`).join('')}</ul>
          </div>
          <div>
            <p class="re-ir-label">ตัวอย่างการตัดสินใจในเหตุการณ์ (Example Decision)</p>
            <p class="re-ir-text">${esc(role.decision)}</p>
            <p class="re-ir-label">การประสานงาน (Coordination)</p>
            <p class="re-ir-text">${esc(role.coordination)}</p>
          </div>
        </div>
      `;
    };
    listen(csirtHost, 'click', e => {
      const btn = e.target.closest('[data-csirt-role]');
      if (btn && csirtHost.contains(btn)) {
        selectedId = btn.dataset.csirtRole;
        render();
        return;
      }
      if (e.target.closest('[data-csirt-reset]')) {
        selectedId = CSIRT_ROLES[0].id;
        render();
      }
    });
    render();
  }

  // 2. Interactive IR Lifecycle Explorer (5.3.3 A)
  const lifeHost = content.querySelector('[data-re-interactive="ir-lifecycle-explorer"]');
  if (lifeHost && !lifeHost.dataset.simMounted) {
    lifeHost.dataset.simMounted = 'true';
    let activePhase = LIFECYCLE_PHASES[0].id;
    lifeHost.innerHTML = `
      <div class="re-sim-header">
        <div>
          <p class="re-sim-eyebrow" lang="en">INTERACTIVE LIFECYCLE EXPLORER · 6-ACTIVITY TEACHING MODEL</p>
          <h4 class="re-sim-title">สำรวจวงจรการตอบสนองต่อเหตุการณ์ 6 กิจกรรม (Non-Linear Teaching Model)</h4>
        </div>
        <button type="button" class="re-sim-btn re-sim-reset" data-life-reset>Reset</button>
      </div>
      <p class="re-sim-note">เลือกกิจกรรมด้านล่างเพื่อดูเป้าหมาย กิจกรรมหลัก ตัวอย่างปฏิบัติ คำกริยาชี้เป้า และคำถามตัดสินใจ — เส้นประกลางภาพย้ำว่ากิจกรรมอาจ<strong>คาบเกี่ยว ทำซ้ำ หรือย้อนกลับได้</strong>เมื่อพบหลักฐานใหม่ และนำบทเรียนกลับไปพัฒนา Preparation อย่างต่อเนื่อง</p>
      <div class="re-ir-svg-wrap" data-life-svg tabindex="0" aria-label="Scrollable lifecycle diagram container"></div>
      <div class="re-sim-toolbar" role="group" aria-label="Incident Response Lifecycle Activities">
        ${LIFECYCLE_PHASES.map(p => `
          <button type="button" class="re-sim-btn" data-life-phase="${p.id}" aria-pressed="${p.id === activePhase}">${p.num}. ${esc(p.shortEn)}</button>
        `).join('')}
      </div>
      <div class="re-ir-detail" data-life-panel aria-live="polite"></div>
    `;
    const svgWrap = lifeHost.querySelector('[data-life-svg]');
    const panel = lifeHost.querySelector('[data-life-panel]');
    const render = () => {
      const p = LIFECYCLE_PHASES.find(x => x.id === activePhase) || LIFECYCLE_PHASES[0];
      svgWrap.innerHTML = renderLifecycleSvg(p.id);
      lifeHost.querySelectorAll('[data-life-phase]').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.lifePhase === p.id));
      });
      panel.innerHTML = `
        <div class="re-ir-detail-head">
          <div>
            <h5 class="re-ir-detail-title">${p.num}. <span lang="en">${esc(p.en)}</span> — ${esc(p.th)}</h5>
            <p class="re-ir-detail-sub"><strong>เป้าหมายหลัก:</strong> ${esc(p.objective)}</p>
          </div>
        </div>
        <div class="re-ir-cols">
          <div>
            <p class="re-ir-label">กิจกรรมสำคัญ (Key Activities)</p>
            <ul class="re-ir-list">${p.activities.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
          </div>
          <div>
            <p class="re-ir-label">คำถามหลักเพื่อการตัดสินใจ (Decision Question)</p>
            <p class="re-ir-callout">${esc(p.question)}</p>
            <p class="re-ir-label">ตัวอย่างปฏิบัติ (Practical Example)</p>
            <p class="re-ir-text">${esc(p.example)}</p>
            <p class="re-ir-label">คำกริยาชี้เป้าในข้อสอบ (Exam Verb Triggers)</p>
            <p class="re-ir-mono-note" lang="en">${esc(p.verbs)}</p>
          </div>
        </div>
      `;
    };
    listen(lifeHost, 'click', e => {
      const btn = e.target.closest('[data-life-phase]');
      if (btn && lifeHost.contains(btn)) {
        activePhase = btn.dataset.lifePhase;
        render();
        return;
      }
      if (e.target.closest('[data-life-reset]')) {
        activePhase = LIFECYCLE_PHASES[0].id;
        render();
      }
    });
    render();
  }

  // 3. Short-term vs. Long-term Containment Comparison (5.3.3 D)
  const containHost = content.querySelector('[data-re-interactive="ir-containment-compare"]');
  if (containHost && !containHost.dataset.simMounted) {
    containHost.dataset.simMounted = 'true';
    let mode = 'short';
    containHost.innerHTML = `
      <div class="re-sim-header">
        <div>
          <p class="re-sim-eyebrow" lang="en">INTERACTIVE ARCHITECTURE · SHORT-TERM VS. LONG-TERM CONTAINMENT</p>
          <h4 class="re-sim-title">เปรียบเทียบการกักกันระยะสั้น (Immediate Isolation) และระยะยาว (Controlled Temporary Environment)</h4>
        </div>
        <button type="button" class="re-sim-btn re-sim-reset" data-contain-reset>Reset</button>
      </div>
      <p class="re-sim-note">ต่อยอดแนวคิด Host Isolation จาก Objective 5.2: สลับสถานะเพื่อดูเส้นทางสื่อสารที่อนุญาตและถูกบล็อก — <strong>การกักกันระยะยาวไม่ใช่การต่อเครื่องติดเชื้อกลับเข้าเครือข่าย Production โดยตรง</strong></p>
      <div class="re-sim-toolbar" role="group" aria-label="Containment states">
        <button type="button" class="re-sim-btn" data-contain-mode="short" aria-pressed="true">Short-term Containment (แยกเครื่องทันที)</button>
        <button type="button" class="re-sim-btn" data-contain-mode="long" aria-pressed="false">Long-term Containment (สภาพแวดล้อมชั่วคราวควบคุมความเสี่ยง)</button>
      </div>
      <div class="re-ir-svg-wrap" data-contain-svg tabindex="0" aria-label="Scrollable containment architecture diagram container"></div>
      <div class="re-ir-detail" data-contain-panel aria-live="polite"></div>
    `;
    const svgWrap = containHost.querySelector('[data-contain-svg]');
    const panel = containHost.querySelector('[data-contain-panel]');
    const render = () => {
      svgWrap.innerHTML = renderContainmentSvg(mode);
      containHost.querySelectorAll('[data-contain-mode]').forEach(b => {
        b.setAttribute('aria-pressed', String(b.dataset.containMode === mode));
      });
      if (mode === 'short') {
        panel.innerHTML = `
          <h5 class="re-ir-detail-title">Short-term Containment — หยุดความเสียหายที่กำลังเกิดขึ้นทันที</h5>
          <div class="re-ir-cols">
            <div>
              <p class="re-ir-label">เส้นทางที่ถูกบล็อก (Blocked Paths)</p>
              <ul class="re-ir-list">
                <li><strong>WS-03 ✕ Corporate Network / Other Endpoints / Internal Server:</strong> ตัดการสื่อสารแนวราบ (Lateral Movement) และหยุดการเข้ารหัส Network Share</li>
                <li>บล็อก C2 IP/Domain ที่ยืนยันแล้วบน Firewall หรือระงับบัญชีที่ถูกยึดชั่วคราว</li>
              </ul>
            </div>
            <div>
              <p class="re-ir-label">เส้นทางที่อาจอนุญาตตามนโยบาย (Permitted Paths)</p>
              <ul class="re-ir-list">
                <li><strong>WS-03 ⇢ EDR / SOC Management:</strong> ช่องทางจัดการ/เก็บหลักฐานที่ได้รับอนุมัติ (ขึ้นกับการตั้งค่า EDR และนโยบาย)</li>
                <li>ปัจจัยตัดสินใจ: ขอบเขตเหตุการณ์, การรักษาหลักฐาน (เช่น หลีกเลี่ยงการปิดเครื่องทันทีหากต้องเก็บ RAM), ผลกระทบธุรกิจ, ความปลอดภัย และสิทธิ์อนุมัติ</li>
              </ul>
            </div>
          </div>
        `;
      } else {
        panel.innerHTML = `
          <h5 class="re-ir-detail-title">Long-term Containment — ประคองบริการจำเป็นในสภาพแวดล้อมชั่วคราวที่ควบคุมความเสี่ยง</h5>
          <div class="re-ir-cols">
            <div>
              <p class="re-ir-label">เส้นทางที่ยังคงถูกบล็อก (Blocked Paths)</p>
              <ul class="re-ir-list">
                <li><strong>Affected WS-03 ✕ Production Network:</strong> เครื่องที่ถูกบุกรุกยังคงถูกกักกันไว้เพื่อเก็บหลักฐานหรือรอ Re-image <strong>ห้ามต่อกลับเข้าเครือข่ายใช้งานจริง</strong></li>
                <li>ห้ามทราฟฟิกที่ไม่จำเป็นหรือพอร์ตบริหารจัดการกว้างๆ ข้ามออกจากเซ็กเมนต์ชั่วคราว</li>
              </ul>
            </div>
            <div>
              <p class="re-ir-label">เส้นทางที่อนุญาตแบบจำกัดขอบเขต (Scoped Temporary Paths)</p>
              <ul class="re-ir-list">
                <li><strong>Clean Temporary Host → Strict ACL + Enhanced Logging → Essential Internal Server:</strong> เปิดเฉพาะบริการที่ธุรกิจจำเป็นต้องใช้ผ่านโฮสต์สะอาด/เซ็กเมนต์แยกที่ติดตั้งแพตช์และตรวจจับเข้มข้น ระหว่างเตรียม Eradication และ Recovery ถาวร</li>
                <li>ไม่ใช่ทุกเหตุการณ์ต้องใช้ขั้นตอนทางเทคนิคเหมือนกัน — ขึ้นกับลักษณะระบบและแผน IRP ขององค์กร</li>
              </ul>
            </div>
          </div>
        `;
      }
    };
    listen(containHost, 'click', e => {
      const btn = e.target.closest('[data-contain-mode]');
      if (btn && containHost.contains(btn)) {
        mode = btn.dataset.containMode;
        render();
        return;
      }
      if (e.target.closest('[data-contain-reset]')) {
        mode = 'short';
        render();
      }
    });
    render();
  }

  // 4. Shared Ransomware Scenario Explorer — Case A & Case B (5.3.3)
  const rswHost = content.querySelector('[data-re-interactive="ir-ransomware-explorer"]');
  if (rswHost && !rswHost.dataset.simMounted) {
    rswHost.dataset.simMounted = 'true';
    let caseKey = 'email';
    let stepIdx = 0;
    rswHost.innerHTML = `
      <div class="re-sim-header">
        <div>
          <p class="re-sim-eyebrow" lang="en">SHARED SCENARIO EXPLORER · SYNTHETIC EDUCATIONAL CASES</p>
          <h4 class="re-sim-title">เปรียบเทียบการตัดสินใจรับมือ Ransomware 2 กรณีศึกษา (Email Attachment vs. Unpatched VPN)</h4>
        </div>
        <button type="button" class="re-sim-btn re-sim-reset" data-rsw-reset>Reset</button>
      </div>
      <div class="re-sim-toolbar" role="group" aria-label="Select ransomware scenario">
        <button type="button" class="re-sim-btn" data-rsw-case="email" aria-pressed="true">Case A: Malicious Email Attachment (บัญชี)</button>
        <button type="button" class="re-sim-btn" data-rsw-case="vpn" aria-pressed="false">Case B: Unpatched VPN Vulnerability (จัดซื้อ)</button>
      </div>
      <div class="re-ir-step-bar" role="group" aria-label="Scenario activities" data-rsw-steps></div>
      <div class="re-ir-detail" data-rsw-panel aria-live="polite"></div>
      <div class="re-ir-pager">
        <button type="button" class="re-sim-btn" data-rsw-prev>← Previous Activity</button>
        <span class="re-ir-step-count" data-rsw-count></span>
        <button type="button" class="re-sim-btn" data-rsw-next>Next Activity →</button>
      </div>
    `;
    const stepsEl = rswHost.querySelector('[data-rsw-steps]');
    const panel = rswHost.querySelector('[data-rsw-panel]');
    const countEl = rswHost.querySelector('[data-rsw-count]');
    const prevBtn = rswHost.querySelector('[data-rsw-prev]');
    const nextBtn = rswHost.querySelector('[data-rsw-next]');
    const render = () => {
      const scenario = RANSOMWARE_CASES[caseKey];
      const step = scenario.steps[stepIdx];
      rswHost.querySelectorAll('[data-rsw-case]').forEach(b => {
        b.setAttribute('aria-pressed', String(b.dataset.rswCase === caseKey));
      });
      stepsEl.innerHTML = scenario.steps.map((s, idx) => `
        <button type="button" class="re-sim-btn re-ir-step-pill" data-rsw-step="${idx}" aria-pressed="${idx === stepIdx}">${esc(s.phase)}</button>
      `).join('');
      panel.innerHTML = `
        <div class="re-ir-case-banner">
          <span class="re-ir-badge" lang="en">${esc(scenario.badge)}</span>
          <span class="re-ir-access-tag"><strong>Initial Access:</strong> ${esc(scenario.initialAccess)}</span>
        </div>
        <h5 class="re-ir-detail-title">${esc(scenario.title)} — ${esc(step.phase)}</h5>
        <div class="re-ir-scenario-grid">
          <div class="re-ir-scenario-cell">
            <p class="re-ir-label">อัปเดตสถานการณ์ (Incident Update)</p>
            <p class="re-ir-text">${esc(step.update)}</p>
          </div>
          <div class="re-ir-scenario-cell">
            <p class="re-ir-label">หลักฐานและข้อมูลประกอบ (Relevant Evidence)</p>
            <p class="re-ir-mono-note">${esc(step.evidence)}</p>
          </div>
          <div class="re-ir-scenario-cell">
            <p class="re-ir-label">การดำเนินการตอบสนอง (Response Action)</p>
            <p class="re-ir-text">${esc(step.action)}</p>
          </div>
          <div class="re-ir-scenario-cell is-highlight">
            <p class="re-ir-label">เหตุผลเชิงการตัดสินใจ (Why This Fits the Objective)</p>
            <p class="re-ir-text">${esc(step.why)}</p>
          </div>
        </div>
      `;
      countEl.textContent = `Activity ${stepIdx + 1} / ${scenario.steps.length}`;
      prevBtn.disabled = stepIdx === 0;
      nextBtn.disabled = stepIdx === scenario.steps.length - 1;
    };
    listen(rswHost, 'click', e => {
      const cBtn = e.target.closest('[data-rsw-case]');
      if (cBtn && rswHost.contains(cBtn)) {
        caseKey = cBtn.dataset.rswCase;
        stepIdx = 0;
        render();
        return;
      }
      const sBtn = e.target.closest('[data-rsw-step]');
      if (sBtn && rswHost.contains(sBtn)) {
        stepIdx = Number(sBtn.dataset.rswStep);
        render();
        return;
      }
      if (e.target.closest('[data-rsw-prev]') && stepIdx > 0) {
        stepIdx -= 1;
        render();
        return;
      }
      if (e.target.closest('[data-rsw-next]') && stepIdx < RANSOMWARE_CASES[caseKey].steps.length - 1) {
        stepIdx += 1;
        render();
        return;
      }
      if (e.target.closest('[data-rsw-reset]')) {
        caseKey = 'email';
        stepIdx = 0;
        render();
      }
    });
    render();
  }

  // 5. Evidence Integrity Verification (5.3.4 C — reuses shared FIPS 180-4 SHA-256)
  const evHashHost = content.querySelector('[data-re-interactive="ir-evidence-hash"]');
  if (evHashHost && !evHashHost.dataset.simMounted) {
    evHashHost.dataset.simMounted = 'true';
    const ORIGINAL_SAMPLE = 'abc';
    const ORIGINAL_HASH = sha256Hex(ORIGINAL_SAMPLE);
    let copySample = 'abc';
    evHashHost.innerHTML = `
      <div class="re-sim-header">
        <div>
          <p class="re-sim-eyebrow" lang="en">INTERACTIVE INTEGRITY CHECK · SHARED FIPS 180-4 SHA-256 · SYNTHETIC SAMPLE DATA</p>
          <h4 class="re-sim-title">จำลองการตรวจยืนยันความสมบูรณ์ของหลักฐานด้วยค่าแฮช SHA-256</h4>
        </div>
        <button type="button" class="re-sim-btn re-sim-reset" data-evhash-reset>Reset</button>
      </div>
      <p class="re-sim-note">ใช้ข้อความตัวอย่างแบบกำหนดผลลัพธ์ได้ (ไม่ใช่ Disk Image จริง) เพื่อสาธิตการเทียบค่าแฮชของข้อมูลสำเนาพยานหลักฐานกับค่าอ้างอิง โดยใช้เครื่องคำนวณ SHA-256 ชุดเดียวกับ Objective 5.1</p>
      <div class="re-sim-toolbar" role="group" aria-label="Evidence copy presets">
        <button type="button" class="re-sim-btn" data-evhash-preset="abc" aria-pressed="true">Matching Acquired Data ("abc")</button>
        <button type="button" class="re-sim-btn" data-evhash-preset="hello" aria-pressed="false">Modified Acquired Data ("hello")</button>
      </div>
      <div class="re-ir-hash-inputs">
        <label class="re-ir-field">
          <span>Original Sample Data (ข้อมูลต้นฉบับจำลอง)</span>
          <input type="text" value="${ORIGINAL_SAMPLE}" readonly aria-readonly="true">
        </label>
        <label class="re-ir-field">
          <span>Evidence Copy Sample (สำเนาที่ตรวจ — เลือกปุ่มหรือพิมพ์ทดสอบได้)</span>
          <input type="text" maxlength="80" value="${copySample}" data-evhash-input aria-label="Evidence copy sample data">
        </label>
      </div>
      <div class="re-ir-detail" data-evhash-output aria-live="polite"></div>
    `;
    const inputEl = evHashHost.querySelector('[data-evhash-input]');
    const outEl = evHashHost.querySelector('[data-evhash-output]');
    const render = () => {
      const copyHash = sha256Hex(copySample);
      const isMatch = copyHash === ORIGINAL_HASH;
      evHashHost.querySelectorAll('[data-evhash-preset]').forEach(b => {
        b.setAttribute('aria-pressed', String(b.dataset.evhashPreset === copySample));
      });
      outEl.innerHTML = `
        <div class="re-ir-digest-grid">
          <div class="re-ir-digest-box">
            <span class="re-ir-label">Original Sample: <code>${esc(ORIGINAL_SAMPLE)}</code> — Reference SHA-256</span>
            <code class="re-ir-digest-val" data-evhash-ref>${ORIGINAL_HASH}</code>
          </div>
          <div class="re-ir-digest-box">
            <span class="re-ir-label">Evidence Copy Sample: <code>${esc(copySample)}</code> — Evidence Copy SHA-256</span>
            <code class="re-ir-digest-val" data-evhash-copy>${copyHash}</code>
          </div>
        </div>
        <div class="re-ir-verdict ${isMatch ? 'is-match' : 'is-mismatch'}" data-evhash-result>
          <strong>${isMatch ? '✓ Hash Match — ค่าแฮชตรงกัน 100%' : '✕ Hash Mismatch — ค่าแฮชไม่ตรงกัน'}</strong>
          <p>${isMatch
            ? 'ค่าแฮชที่ตรงกันสนับสนุนอย่างแข็งแรงว่าชุดข้อมูลที่นำมาเปรียบเทียบไม่มีการเปลี่ยนแปลงตั้งแต่ขณะคำนวณค่าอ้างอิง จึงเหมาะสำหรับการวิเคราะห์บนสำเนาทำงาน (Working Copy)'
            : 'ค่าแฮชที่ต่างกันบ่งชี้ว่าข้อมูลที่นำมาเทียบไม่ตรงกับชุดอ้างอิง (อาจเกิดการแก้ไข การเสียหายระหว่างคัดลอก หรือเทียบคนละชุดข้อมูล) ทีมต้องหยุดและสืบสวนหาสาเหตุทันที'
          }</p>
          <p class="re-ir-caveat"><strong>ขอบเขตการพิสูจน์:</strong> ค่าแฮชที่ตรงกันช่วยยืนยันความสมบูรณ์ของข้อมูลที่เทียบเท่านั้น แต่<strong>ไม่ได้พิสูจน์โดยลำพัง</strong>ถึงความแท้จริงของแหล่งต้นกำเนิด ความชอบด้วยกฎหมายในการเก็บ ความครบถ้วนของ Chain of Custody การระบุตัวผู้กระทำ (Attribution) หรือการรับฟังพยานหลักฐานในชั้นศาล</p>
        </div>
      `;
    };
    listen(inputEl, 'input', () => {
      copySample = inputEl.value;
      render();
    });
    listen(evHashHost, 'click', e => {
      const pBtn = e.target.closest('[data-evhash-preset]');
      if (pBtn && evHashHost.contains(pBtn)) {
        copySample = pBtn.dataset.evhashPreset;
        inputEl.value = copySample;
        render();
        return;
      }
      if (e.target.closest('[data-evhash-reset]')) {
        copySample = ORIGINAL_SAMPLE;
        inputEl.value = copySample;
        render();
      }
    });
    render();
  }

  // 6. Interactive Chain of Custody Simulator (5.3.4 D)
  const cocHost = content.querySelector('[data-re-interactive="ir-chain-of-custody"]');
  if (cocHost && !cocHost.dataset.simMounted) {
    cocHost.dataset.simMounted = 'true';
    let hasGap = false;
    cocHost.innerHTML = `
      <div class="re-sim-header">
        <div>
          <p class="re-sim-eyebrow" lang="en">INTERACTIVE EVIDENCE TRACKING · SYNTHETIC CASE RECORD</p>
          <h4 class="re-sim-title">จำลองบันทึกโซ่การเก็บรักษาพยานหลักฐาน (Chain of Custody — EVD-2026-001)</h4>
        </div>
        <button type="button" class="re-sim-btn re-sim-reset" data-coc-reset>Reset</button>
      </div>
      <div class="re-ir-meta-strip">
        <span><strong>Evidence ID:</strong> <code>EVD-2026-001</code></span>
        <span><strong>Type:</strong> 512 GB NVMe SSD</span>
        <span><strong>Source:</strong> <code>FIN-PC-03</code></span>
        <span><strong>Initial Seal:</strong> <code>SEAL-2026-0414-A</code></span>
        <span><strong>Collector:</strong> N. Somchai</span>
      </div>
      <div class="re-sim-toolbar" role="group" aria-label="Chain of custody record state">
        <button type="button" class="re-sim-btn" data-coc-mode="complete" aria-pressed="true">Complete Custody Record (บันทึกครบต่อเนื่อง)</button>
        <button type="button" class="re-sim-btn" data-coc-mode="gap" aria-pressed="false">Missing Custody Record (จำลองช่องว่างบันทึก Event 3)</button>
      </div>
      <div class="re-ir-coc-timeline" data-coc-list></div>
      <div class="re-ir-detail" data-coc-analysis aria-live="polite"></div>
    `;
    const listEl = cocHost.querySelector('[data-coc-list]');
    const analysisEl = cocHost.querySelector('[data-coc-analysis]');
    const render = () => {
      cocHost.querySelectorAll('[data-coc-mode]').forEach(b => {
        b.setAttribute('aria-pressed', String((b.dataset.cocMode === 'gap') === hasGap));
      });
      listEl.innerHTML = COC_EVENTS.map((ev, idx) => {
        const missing = hasGap && idx === 2;
        if (missing) {
          return `
            <div class="re-ir-coc-item is-missing" data-coc-event="3">
              <div class="re-ir-coc-head">
                <span class="re-ir-coc-num">!</span>
                <strong>Event 3 — MISSING CUSTODY RECORD (ไม่มีบันทึกการส่งมอบเพื่อตรวจพิสูจน์)</strong>
                <span class="re-ir-coc-time">Unaccounted interval (46h 35m gap between Event 2 &amp; Event 4)</span>
              </div>
              <p class="re-ir-text">ไม่พบบันทึกว่าใครเบิกหลักฐาน <code>EVD-2026-001</code> ออกจาก Locker B-04 เมื่อใด ใครเป็นผู้รับมอบ หรือสภาพซีล <code>SEAL-2026-0414-A</code> ก่อนเข้าห้องปฏิบัติการเป็นอย่างไร</p>
            </div>
          `;
        }
        return `
          <div class="re-ir-coc-item" data-coc-event="${ev.step}">
            <div class="re-ir-coc-head">
              <span class="re-ir-coc-num">${ev.step}</span>
              <strong>${esc(ev.title)}</strong>
              <span class="re-ir-coc-time" lang="en">${esc(ev.time)}</span>
            </div>
            <dl class="re-ir-kv">
              <dt>From → To</dt><dd>${esc(ev.from)} → ${esc(ev.to)}</dd>
              <dt>Location</dt><dd>${esc(ev.location)}</dd>
              <dt>Purpose</dt><dd>${esc(ev.purpose)}</dd>
              <dt>Condition</dt><dd>${esc(ev.condition)}</dd>
              <dt>Sign-off</dt><dd>${esc(ev.ack)}</dd>
            </dl>
          </div>
        `;
      }).join('');
      analysisEl.innerHTML = hasGap ? `
        <div class="re-ir-verdict is-mismatch" data-coc-status>
          <strong>⚠ ตรวจพบช่องว่างความรับผิดชอบ (Accountability Gap — Event 3)</strong>
          <p>บันทึกการส่งมอบจาก Evidence Custodian ไปยัง DFIR Lab ขาดหาย ทำให้ไม่สามารถตรวจสอบย้อนกลับได้ในช่วงรอยต่อว่าหลักฐานอยู่ในความครอบครองของใครหรือถูกดัดแปลงหรือไม่</p>
          <p><strong>แนวทางปฏิบัติที่ถูกต้อง:</strong> ต้องสืบสวนหาข้อเท็จจริงจากบันทึกการเข้า-ออกห้องคลังและบันทึกห้องปฏิบัติการ และ<strong>บันทึกช่องว่างที่เกิดขึ้นอย่างโปร่งใส ห้ามสร้างหรือปลอมแปลงเอกสารย้อนหลังเด็ดขาด</strong></p>
          <p class="re-ir-caveat"><strong>ผลทางกฎหมายอย่างเป็นกลาง:</strong> ความไม่สมบูรณ์ของ Chain of Custody อาจส่งผลต่อความน่าเชื่อถือ น้ำหนักพยานหลักฐาน หรือการรับฟังพยานหลักฐาน ขึ้นอยู่กับข้อเท็จจริงและข้อกำหนดทางกฎหมายที่เกี่ยวข้อง (ไม่ได้แปลว่าศาลในทุกเขตอำนาจจะต้องปฏิเสธหลักฐานโดยอัตโนมัติเสมอไป)</p>
        </div>
      ` : `
        <div class="re-ir-verdict is-match" data-coc-status>
          <strong>✓ โซ่การเก็บรักษาต่อเนื่องครบถ้วน (Complete Custody Traceability)</strong>
          <p>บันทึกทั้ง 4 เหตุการณ์ระบุวันเวลา ผู้ส่งมอบ ผู้รับมอบ สถานที่ วัตถุประสงค์ สภาพซีล และลายเซ็นยืนยันอย่างต่อเนื่องตั้งแต่นาทีแรกที่เก็บกู้จนส่งคืนคลังหลักฐาน</p>
          <p class="re-ir-caveat"><strong>ข้อควรจำ:</strong> Chain of Custody ทำงานคู่กับค่าแฮช SHA-256 เพื่อเสริมความน่าเชื่อถือและการตรวจสอบย้อนกลับ แต่ไม่มีมาตรการใดมาตรการหนึ่งที่รับประกันการรับฟังในชั้นศาลได้โดยลำพัง</p>
        </div>
      `;
    };
    listen(cocHost, 'click', e => {
      const btn = e.target.closest('[data-coc-mode]');
      if (btn && cocHost.contains(btn)) {
        hasGap = btn.dataset.cocMode === 'gap';
        render();
        return;
      }
      if (e.target.closest('[data-coc-reset]')) {
        hasGap = false;
        render();
      }
    });
    render();
  }

  // 7. Interactive Order of Volatility Explorer (5.3.4 F)
  const volHost = content.querySelector('[data-re-interactive="ir-volatility-explorer"]');
  if (volHost && !volHost.dataset.simMounted) {
    volHost.dataset.simMounted = 'true';
    let selectedRank = 1;
    volHost.innerHTML = `
      <div class="re-sim-header">
        <div>
          <p class="re-sim-eyebrow" lang="en">INTERACTIVE SCALE · ORDER OF VOLATILITY (6 COURSE CATEGORIES + RFC 3227 NOTE)</p>
          <h4 class="re-sim-title">สำรวจลำดับความไม่เสถียรของข้อมูล (Order of Volatility)</h4>
        </div>
        <button type="button" class="re-sim-btn re-sim-reset" data-vol-reset>Reset</button>
      </div>
      <p class="re-sim-note">เลือกแต่ละชั้นเพื่อดูเหตุผลความไม่เสถียร คุณค่าทางการสืบสวน และข้อควรระวังในการเก็บหลักฐาน — ลำดับนี้เป็น<strong>หลักการจัดลำดับความสำคัญ (Collection-Priority Principle)</strong> ไม่ใช่ลำดับบังคับตายตัวที่ละเลยความปลอดภัย สิทธิ์อนุมัติ ความเป็นไปได้ทางเทคนิค หรือผลกระทบธุรกิจ</p>
      <div class="re-ir-vol-layout">
        <div class="re-ir-vol-scale" role="group" aria-label="Order of Volatility from most volatile to least volatile">
          <div class="re-ir-vol-dir" aria-hidden="true"><span>↑ Most Volatile (สูญหายเร็วที่สุด)</span></div>
          ${VOLATILITY_ITEMS.map(item => `
            <button type="button" class="re-sim-btn re-ir-vol-btn" data-vol-rank="${item.rank}" aria-pressed="${item.rank === selectedRank}">
              <span class="re-ir-vol-num">${item.rank}</span>
              <span class="re-ir-icon">${item.icon}</span>
              <span class="re-ir-vol-labels"><strong lang="en">${esc(item.en)}</strong><span>${esc(item.th)}</span></span>
            </button>
          `).join('')}
          <div class="re-ir-vol-dir is-bottom" aria-hidden="true"><span>↓ Least Volatile (คงทนยาวนานที่สุด)</span></div>
        </div>
        <div class="re-ir-detail" data-vol-panel aria-live="polite"></div>
      </div>
    `;
    const panel = volHost.querySelector('[data-vol-panel]');
    const render = () => {
      const item = VOLATILITY_ITEMS.find(v => v.rank === selectedRank) || VOLATILITY_ITEMS[0];
      volHost.querySelectorAll('[data-vol-rank]').forEach(b => {
        b.setAttribute('aria-pressed', String(Number(b.dataset.volRank) === item.rank));
      });
      panel.innerHTML = `
        <div class="re-ir-detail-head">
          <span class="re-ir-icon">${item.icon}</span>
          <div>
            <h5 class="re-ir-detail-title">ลำดับที่ ${item.rank}: <span lang="en">${esc(item.en)}</span></h5>
            <p class="re-ir-detail-sub">${esc(item.th)} · <strong>ลักษณะความคงอยู่:</strong> ${esc(item.lifespan)}</p>
          </div>
        </div>
        <p class="re-ir-label">เหตุใดจึงไม่เสถียรหรือคงทน (Volatility Characteristics)</p>
        <p class="re-ir-text">${esc(item.why)}</p>
        <p class="re-ir-label">คุณค่าทางการสืบสวน (Investigative Value)</p>
        <p class="re-ir-text">${esc(item.value)}</p>
        <p class="re-ir-label">ข้อพิจารณาในการเก็บหลักฐาน (Collection Considerations)</p>
        <p class="re-ir-callout">${esc(item.considerations)}</p>
      `;
    };
    listen(volHost, 'click', e => {
      const btn = e.target.closest('[data-vol-rank]');
      if (btn && volHost.contains(btn)) {
        selectedRank = Number(btn.dataset.volRank);
        render();
        return;
      }
      if (e.target.closest('[data-vol-reset]')) {
        selectedRank = 1;
        render();
      }
    });
    render();
  }
}
