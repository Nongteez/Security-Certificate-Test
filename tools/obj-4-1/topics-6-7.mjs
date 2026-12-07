// Objective 4.1 topics 4.1.6–4.1.7 (Agent 01).
import { C, G, icon, glyph, h3, h4, part, rows, note, aside, asideBlock, sideBySide, fig, svg, t, box, ln, arrow, reveal, staticSim, quiz } from './kit.mjs';

// ---------------- 4.1.6 ----------------
function seqSvg(id, title, label, msgs, color) {
  const L = 40, R = 180, b = [];
  b.push(t(110, 18, title, { size: 15, w: 700 }));
  b.push(box(L - 34, 28, 68, 28, C.blue, { r: 6 }), t(L, 47, 'Client', { size: 13, w: 600 }));
  b.push(box(R - 34, 28, 68, 28, C.amber, { r: 6 }), t(R, 47, 'Server', { size: 13, w: 600 }));
  b.push(ln(L, 56, L, 300, 'var(--line)', { dash: true }), ln(R, 56, R, 300, 'var(--line)', { dash: true }));
  msgs.forEach(m => {
    if (m.band) { b.push(box(L + 6, m.y - 15, R - L - 12, 24, color, { r: 4, fill: 'none', dash: true }), t(110, m.y + 2, m.band, { size: 12, w: 600, fill: color })); return; }
    const [x1, x2] = m.dir === 'r' ? [L, R] : [R, L];
    b.push(t(110, m.y - 6, m.text, { size: 13, w: 600 }), arrow(x1, m.y, x2, m.y, m.c || C.dim));
  });
  return svg(id, 220, 306, label, b.join('\n'), 340);
}

function lossSvg() {
  const b = [];
  const unit = (x, y, n, state) => {
    const c = state === 'lost' ? C.red : state === 'retx' ? C.green : C.blue;
    b.push(box(x, y, 40, 30, c, { r: 4, dash: state === 'lost' }), t(x + 20, y + 20, String(n), { size: 14, w: 700, fill: state === 'lost' ? C.red : 'var(--text)' }));
  };
  b.push(t(4, 18, 'TCP · หน่วยที่ 3 หาย', { size: 13, w: 700, anchor: 'start' }));
  [1, 2, 3, 4, 5].forEach((n, i) => unit(4 + i * 46, 28, n, n === 3 ? 'lost' : 'ok'));
  b.push(arrow(248, 43, 270, 43, C.dim), unit(276, 28, 3, 'retx'), t(296, 76, 'ส่งซ้ำ', { size: 12, fill: C.green }));
  b.push(t(4, 96, 'ผู้รับได้: 1 2 3 4 5 ครบและเรียงลำดับ', { size: 13, anchor: 'start' }));
  b.push(t(4, 132, 'UDP · หน่วยที่ 3 หาย', { size: 13, w: 700, anchor: 'start' }));
  [1, 2, 3, 4, 5].forEach((n, i) => unit(4 + i * 46, 142, n, n === 3 ? 'lost' : 'ok'));
  b.push(t(248, 162, 'ไม่ส่งซ้ำเอง', { size: 12, anchor: 'start', fill: 'var(--text-dim)' }));
  b.push(t(4, 210, 'แอปได้: 1 2 _ 4 5 แล้วตัดสินใจเองว่าจะทำอย่างไร', { size: 13, anchor: 'start' }));
  return svg('d41-loss', 360, 222, 'เปรียบเทียบเมื่อหน่วยข้อมูลที่ 3 หาย: TCP ส่งหน่วยที่ 3 ซ้ำ ผู้รับจึงได้ 1 ถึง 5 ครบตามลำดับ ส่วน UDP ไม่ส่งซ้ำ แอปได้ 1, 2, 4, 5 และต้องจัดการช่องว่างเอง', b.join('\n'));
}

export function topic6() {
  const tcp = seqSvg('d41-seq-tcp', 'TCP · Connection-oriented', 'ลำดับ TCP: client ส่ง SYN, server ตอบ SYN-ACK, client ส่ง ACK แล้วการเชื่อมต่อ established จากนั้น client ส่งข้อมูลและ server ตอบ ACK', [
    { y: 92, dir: 'r', text: '① SYN', c: C.blue },
    { y: 132, dir: 'l', text: '② SYN-ACK', c: C.amber },
    { y: 172, dir: 'r', text: '③ ACK', c: C.blue },
    { y: 206, band: '④ Established' },
    { y: 248, dir: 'r', text: '⑤ Data', c: C.blue },
    { y: 288, dir: 'l', text: 'ACK', c: C.amber }
  ], C.green);
  const udp = seqSvg('d41-seq-udp', 'UDP · Connectionless', 'ลำดับ UDP: client ส่ง datagram ทันทีโดยไม่มี handshake ของ transport layer ส่งต่อเนื่องสามชิ้น และ server อาจตอบกลับถ้าแอปออกแบบให้ตอบ', [
    { y: 92, dir: 'r', text: 'Datagram 1', c: C.blue },
    { y: 132, dir: 'r', text: 'Datagram 2', c: C.blue },
    { y: 172, dir: 'r', text: 'Datagram 3', c: C.blue },
    { y: 206, band: 'ไม่มี handshake ของ UDP' },
    { y: 248, dir: 'l', text: 'คำตอบ (ถ้าแอปตอบ)', c: C.amber }
  ], C.dim);
  const lossCase = (n, tcpTxt, udpTxt) => reveal(`ถ้าหน่วยที่ ${n} หาย`, `<p><strong>TCP</strong> — ${tcpTxt}</p><p><strong>UDP</strong> — ${udpTxt}</p>`);
  return [
    h3('topic-4-1-tcp-vs-udp', '4.1.6 Transport Layer Protocols (TCP vs. UDP): โพรโทคอลในระดับการขนส่ง'),
    '',
    'ในระดับ Transport Layer มี 2 โพรโทคอลหลักที่ทำหน้าที่แตกต่างกันอย่างสิ้นเชิง ความต่างเริ่มตั้งแต่ก่อนส่งข้อมูลชิ้นแรก: TCP ต้องสร้างการเชื่อมต่อก่อน ส่วน UDP ส่งได้ทันที',
    '',
    h4('arrow-left-right', C.blue, 'เปรียบเทียบลำดับการสื่อสาร'),
    '',
    sideBySide([tcp, udp], 240),
    '',
    'ทั้งสองภาพวาง client ไว้ซ้ายและ server ไว้ขวา ลูกศรชี้ทิศทางที่ข้อความเดินทาง TCP ใช้สามข้อความแรกเพียงเพื่อเริ่มการเชื่อมต่อ ส่วน UDP ใช้ข้อความแรกส่งข้อมูลได้เลย',
    '',
    sideBySide([
      `<div style="border-top:4px solid var(--re-viz-blue);padding-top:var(--space-sm)"><p style="margin:0;display:flex;gap:var(--space-xs);align-items:flex-start">${icon('link', { size: 22, color: C.blue, mt: 2 })}<strong>TCP (Transmission Control Protocol)</strong></p><ul style="margin:var(--space-xs) 0 0;padding-left:1.25em"><li><strong>Connection-Oriented:</strong> ต้องสร้างการเชื่อมต่อก่อนเริ่มส่งข้อมูลเสมอ ผ่านกระบวนการจับมือ 3 ขั้นตอน (<strong>3-Way Handshake: SYN → SYN-ACK → ACK</strong>)</li><li><strong>Reliable Delivery:</strong> ให้บริการข้อมูลไบต์แบบเรียงลำดับและเชื่อถือได้ ด้วยหมายเลขลำดับ (sequence number) การตอบรับ (ACK) และการส่งซ้ำ แต่การเชื่อมต่ออาจล้มเหลวได้</li><li><strong>Flow &amp; Congestion Control:</strong> ปรับอัตราการส่งเพื่อไม่ให้ฝั่งรับล้น (Sliding Window) และลดการส่งเมื่อเครือข่ายแออัด</li><li>มักใช้กับงานที่ต้องการข้อมูลเรียงลำดับและการส่งซ้ำ เช่น Web Browsing (HTTP/HTTPS), File Transfer (FTP/SFTP), Remote Terminal (SSH), อีเมล (SMTP/IMAP)</li></ul></div>`,
      `<div style="border-top:4px solid var(--re-viz-amber);padding-top:var(--space-sm)"><p style="margin:0;display:flex;gap:var(--space-xs);align-items:flex-start">${icon('zap', { size: 22, color: C.amber, mt: 2 })}<strong>UDP (User Datagram Protocol)</strong></p><ul style="margin:var(--space-xs) 0 0;padding-left:1.25em"><li><strong>Connectionless:</strong> ไม่มีการสร้างการเชื่อมต่อล่วงหน้า ไม่มีการจับมือ (No Handshake) ส่งข้อมูลออกไปได้ทันที</li><li><strong>Unreliable / Best-Effort:</strong> ไม่รับประกันว่าข้อมูลจะถึงปลายทาง ไม่มีการเรียงลำดับใหม่ และไม่มีการส่งซ้ำในตัว</li><li><strong>Low Overhead:</strong> UDP มี Header 8 ไบต์ เทียบกับ TCP อย่างน้อย 20 ไบต์ แต่ไม่ได้รับประกันว่าจะเร็วกว่า ความเร็วและความหน่วงขึ้นกับเครือข่ายและแอป</li><li>เหมาะกับงานแบบเรียลไทม์ที่ยอมรับการสูญเสียบางส่วน: Video/Audio Streaming, VoIP, เกมออนไลน์, DNS Queries, DHCP และ SNMP</li></ul></div>`
    ], 260),
    '',
    note('info', C.blue, '<strong>UDP ไม่มีความน่าเชื่อถือในตัว แต่แอปสร้างเองได้</strong> — แอปบน UDP อาจมีการตอบรับ การส่งซ้ำ หรือการเข้ารหัสของตนเอง เช่น QUIC ซึ่งเป็นฐานของ HTTP/3 ทำงานบน UDP แต่มีกลไกเชื่อมต่อและส่งซ้ำของตัวเอง'),
    '',
    h4('refresh-cw', C.green, 'เมื่อข้อมูลหายระหว่างทาง'),
    '',
    fig(lossSvg(), 'หน่วยข้อมูล 1–5 เป็นหน่วยเชิงแนวคิดเพื่อการสอน ไม่ใช่ sequence number จริงของ TCP ซึ่งนับเป็นไบต์'),
    '',
    staticSim('d41-loss-sim', 'STATIC CASE SET · TCP VS UDP PACKET LOSS', 'เปิดดูแต่ละกรณีหน่วยข้อมูลหาย หลังคาดผลเอง', 'ชุดกรณีแบบเปิดดู ไม่ใช่ตัวจำลองสด สมมติว่าการเชื่อมต่อ TCP ยังอยู่และการส่งซ้ำสำเร็จ ในเครือข่ายจริงถ้าเส้นทางขาดนานพอ TCP จะหมดเวลาและตัดการเชื่อมต่อ', [
      lossCase(1, 'ผู้รับยังส่งต่อหน่วยที่ 2–5 ให้แอปไม่ได้ เพราะ TCP ส่งข้อมูลตามลำดับ ต้องรอหน่วยที่ 1 ที่ส่งซ้ำมาถึงก่อน แล้วจึงส่งให้แอปครบทั้งหมด', 'แอปได้ 2, 3, 4, 5 โดยไม่มีหน่วยที่ 1 UDP ไม่รู้และไม่ขอส่งซ้ำ'),
      lossCase(3, 'ผู้รับเก็บ 4 และ 5 ไว้ ตอบรับว่ายังได้ถึงแค่ 2 ผู้ส่งจึงส่ง 3 ซ้ำ แอปได้ 1–5 ตามลำดับ', 'แอปได้ 1, 2, 4, 5 สำหรับเสียงหรือวิดีโอสด แอปมักข้ามช่วงที่หายแทนการรอ'),
      lossCase(5, 'ผู้ส่งไม่ได้รับ ACK ของหน่วยที่ 5 ภายในเวลาที่กำหนด จึงส่งซ้ำ ผู้รับได้ครบหลังล่าช้าเล็กน้อย', 'แอปได้ 1–4 หน่วยที่ 5 หายไปเฉย ๆ เว้นแต่แอปมีกลไกตรวจเอง')
    ]),
    '',
    h4('table', C.blue, 'ตารางเปรียบเทียบเชิงลึก TCP vs. UDP'),
    '',
    '| Feature | TCP | UDP |',
    '| :--- | :--- | :--- |',
    '| **Connection State** | Connection-Oriented (ต้องเชื่อมต่อก่อน) | Connectionless (ส่งข้อมูลได้ทันที) |',
    '| **Handshake** | 3-Way Handshake (SYN, SYN-ACK, ACK) | ไม่มีกระบวนการ Handshake |',
    '| **Data Reliability** | ข้อมูลไบต์เรียงลำดับและส่งซ้ำ แต่การเชื่อมต่ออาจล้มเหลว | Best-Effort; UDP เองไม่รับประกันลำดับหรือส่งซ้ำ |',
    '| **Ordering** | ส่งให้แอปตามลำดับเสมอ | ไม่เรียงลำดับให้ แอปอาจได้รับสลับลำดับ |',
    '| **Retransmission** | มีในตัว ใช้ ACK และตัวจับเวลา | ไม่มีในตัว แอปต้องทำเองถ้าต้องการ |',
    '| **Header Size** | 20–60 Bytes (มีฟิลด์ควบคุมมาก) | 8 Bytes คงที่ (เรียบง่าย น้ำหนักเบา) |',
    '| **Speed &amp; Latency** | มีภาระจากกลไกความเชื่อถือได้ ผลจริงขึ้นกับสภาพใช้งาน | ภาระพื้นฐานน้อยกว่า แต่ไม่รับประกันความเร็วหรือความหน่วง |',
    '| **Typical Use Cases** | เว็บ, อีเมล, การโอนย้ายไฟล์, ฐานข้อมูล | วิดีโอสตรีมมิง, VoIP, DNS, DHCP, เกมออนไลน์ |',
    '',
    `<div class="reading-example-box">`,
    `<div class="reading-example-title">สถานการณ์ตัวอย่างในโลกจริง (Realistic Operational Scenario): การเลือกระหว่าง TCP และ UDP — ธุรกรรมธนาคารเทียบกับการประชุมวิดีโอสด</div>`,
    `<div class="reading-example-step"><strong>1. สถานการณ์เริ่มต้น (Initial Situation):</strong> ฝ่ายสถาปัตยกรรมระบบของธนาคารกำลังพัฒนา 2 แอปพลิเคชัน: (1) บริการโอนเงินผ่านระบบโมบายแบงก์กิ้ง และ (2) ระบบ Video Conference สำหรับการประชุมผู้บริหารแบบเรียลไทม์</div>`,
    `<div class="reading-example-step"><strong>2. การเลือกใช้ TCP สำหรับระบบการเงิน (Reliability First):</strong>`,
    `<ul>`,
    `<li>ระบบโอนเงินต้องการความถูกต้องครบถ้วนของข้อมูล หากข้อมูลสูญหายแม้แต่ไบต์เดียวอาจทำให้ยอดเงินผิดพลาด</li>`,
    `<li>แอปพลิเคชันเลือกใช้ <strong>TCP (พอร์ต 443 HTTPS)</strong> ซึ่งสร้างการเชื่อมต่อผ่าน <strong>3-Way Handshake (SYN &rarr; SYN-ACK &rarr; ACK)</strong></li>`,
    `<li>หากเครือข่ายมีสัญญาณรบกวนและแพ็กเก็ตตกหล่น กลไก Sequence Number และ Acknowledgment ของ TCP จะส่งข้อมูลที่หายไปซ้ำ (Retransmission) จนได้รับครบ หรือจนการเชื่อมต่อหมดเวลาถ้าเครือข่ายขาดนานเกินไป</li>`,
    `<li>TCP รับประกันเฉพาะการส่งไบต์ระหว่างสองปลายทาง <strong>ไม่ได้ยืนยันว่าการโอนเงินสำเร็จ</strong> แอปและระบบธนาคารยังต้องตรวจยืนยันธุรกรรมเอง และ TLS ใน HTTPS คือส่วนที่ให้ความลับและการตรวจความถูกต้องเชิงคริปโต</li>`,
    `</ul>`,
    `</div>`,
    `<div class="reading-example-step"><strong>3. การเลือกใช้ UDP สำหรับการประชุมสด (Low Latency First):</strong>`,
    `<ul>`,
    `<li>ระบบ Video Conference ต้องการความหน่วงต่ำ (Low Latency) เพื่อให้ภาพและเสียงตรงกับเวลาจริงแบบไม่กระตุก</li>`,
    `<li>แอปพลิเคชันเลือกใช้ <strong>UDP</strong> ซึ่งเป็น <strong>Connectionless</strong> ไม่ต้องรอ Handshake ก่อนส่งข้อมูล และมี Header ขนาดเล็ก</li>`,
    `<li>หากมีแพ็กเก็ตภาพหรือเสียงหล่นหายไปในบางมิลลิวินาที ระบบจะข้ามไปประมวลผลเฟรมถัดไปทันทีโดยไม่ขอให้ส่งซ้ำ เพราะการนำเสียงย้อนหลังที่ตกหล่นมาเล่นซ้ำจะทำให้เสียงทับซ้อนและพูดคุยไม่รู้เรื่อง</li>`,
    `</ul>`,
    `</div>`,
    `<div class="reading-example-takeaway">บทเรียนสำคัญ (Key Takeaway): TCP มุ่งเน้นความน่าเชื่อถือ ความครบถ้วน และการจัดเรียงลำดับ (Connection-oriented, 3-Way Handshake, Retransmission) เหมาะกับการเงิน เว็บ และฐานข้อมูล ส่วน UDP มุ่งเน้นภาระน้อยและความหน่วงต่ำ (Connectionless, Best-effort, No built-in retransmission) เหมาะกับสตรีมมิงมัลติมีเดีย VoIP และ DNS โดยความเร็วจริงยังขึ้นกับเครือข่ายและแอป</div>`,
    `</div>`,
    '',
    quiz('d4-416-check', '4.1.6 — TCP vs UDP Check', [
      { id: 'd4-416-voip', correct: 'udp',
        en: 'A team is designing a voice-over-IP service. Late audio is useless to listeners, and short gaps are acceptable.',
        enQ: 'Which transport protocol is the BEST fit for the audio stream?',
        th: 'ทีมกำลังออกแบบบริการ VoIP เสียงที่มาถึงช้าไม่มีประโยชน์ต่อผู้ฟัง และยอมรับเสียงขาดช่วงสั้น ๆ ได้',
        thQ: 'โพรโทคอลการขนส่งใดเหมาะกับกระแสเสียงมากที่สุด?',
        options: [
          { id: 'tcp', en: 'TCP, because retransmission guarantees every packet arrives', th: 'TCP เพราะการส่งซ้ำรับประกันว่าทุกแพ็กเก็ตมาถึง' },
          { id: 'icmp', en: 'ICMP, because it has the smallest header', th: 'ICMP เพราะมี header เล็กที่สุด' },
          { id: 'arp', en: 'ARP, because it works on the local link', th: 'ARP เพราะทำงานบนลิงก์ท้องถิ่น' },
          { id: 'udp', en: 'UDP, because it does not wait to retransmit lost data', th: 'UDP เพราะไม่รอส่งข้อมูลที่หายซ้ำ' }
        ],
        why: 'งานเสียงสดให้ความสำคัญกับความหน่วงต่ำ UDP ไม่หยุดรอการส่งซ้ำ แอปจึงข้ามช่วงที่หายได้ การส่งซ้ำของ TCP ทำให้เสียงล่าช้าและไม่ได้รับประกันการส่งถึงเมื่อเครือข่ายขาด ICMP ใช้ส่งข้อความควบคุมและวินิจฉัย และ ARP ใช้หา MAC address ไม่ใช่โพรโทคอลขนส่งข้อมูลแอป' },
      { id: 'd4-416-reliable', correct: 'app',
        en: 'After a network outage, a customer&#39;s payment request may or may not have been processed. A developer argues that because the app uses TCP, the payment must have completed.',
        enQ: 'What is the BEST response?',
        th: 'หลังเครือข่ายขัดข้อง คำขอชำระเงินของลูกค้าอาจถูกประมวลผลหรือไม่ก็ได้ นักพัฒนาอ้างว่าแอปใช้ TCP การชำระเงินจึงต้องสำเร็จแน่นอน',
        thQ: 'คำตอบใดดีที่สุด?',
        options: [
          { id: 'agree', en: 'Agree, because TCP retransmits until the data arrives', th: 'เห็นด้วย เพราะ TCP ส่งซ้ำจนกว่าข้อมูลจะมาถึง' },
          { id: 'app', en: 'Disagree; the application must confirm the transaction itself', th: 'ไม่เห็นด้วย แอปต้องยืนยันธุรกรรมเอง' },
          { id: 'udp', en: 'Disagree; the app should switch to UDP for reliability', th: 'ไม่เห็นด้วย แอปควรเปลี่ยนเป็น UDP เพื่อความน่าเชื่อถือ' },
          { id: 'handshake', en: 'Agree, because the three-way handshake confirms each payment', th: 'เห็นด้วย เพราะ 3-way handshake ยืนยันการชำระเงินแต่ละครั้ง' }
        ],
        why: 'TCP ให้ไบต์เรียงลำดับและส่งซ้ำได้เฉพาะขณะที่การเชื่อมต่อยังอยู่ ถ้าการเชื่อมต่อขาด TCP บอกไม่ได้ว่าธุรกรรมฝั่งเซิร์ฟเวอร์เสร็จหรือไม่ แอปจึงต้องมีการยืนยันและกันการทำรายการซ้ำเอง handshake ใช้เริ่มการเชื่อมต่อ ไม่ได้ยืนยันธุรกรรม และ UDP ไม่มีการส่งซ้ำในตัว' }
    ])
  ].join('\n');
}

// ---------------- 4.1.7 ----------------
function muxSvg() {
  const b = [];
  b.push(box(4, 82, 116, 74, C.blue, { r: 8 }), t(62, 104, 'Client', { size: 14, w: 700 }), t(62, 124, '192.168.1.50', { size: 12, mono: true }));
  b.push(t(62, 144, 'หลายพอร์ต', { size: 11, fill: 'var(--text-dim)' }));
  const conn = (y, sp, dst, dport, proto, svc, c) => {
    b.push(arrow(120, 119, 214, y + 22, c, { sw: 1.75 }));
    b.push(t(166, y === 96 ? y - 10 : y + 6, `:${sp}`, { size: 12, mono: true, fill: c }));
    b.push(box(214, y, 142, 46, c, { r: 6 }), t(285, y + 19, `${svc} · ${proto}`, { size: 13, w: 700 }), t(285, y + 37, `${dst}:${dport}`, { size: 12, mono: true }));
  };
  conn(6, 50001, '203.0.113.10', 443, 'TCP', 'HTTPS', C.blue);
  conn(96, 50002, '203.0.113.53', 53, 'UDP', 'DNS', C.amber);
  conn(186, 50003, '198.51.100.22', 22, 'TCP', 'SSH', C.green);
  return svg('d41-mux', 360, 238, 'Client 192.168.1.50 เปิดสามการสื่อสารพร้อมกัน: พอร์ตต้นทาง 50001 ไป HTTPS ที่ 203.0.113.10 พอร์ต 443 ผ่าน TCP, พอร์ต 50002 ไป DNS ที่ 203.0.113.53 พอร์ต 53 ผ่าน UDP และพอร์ต 50003 ไป SSH ที่ 198.51.100.22 พอร์ต 22 ผ่าน TCP', b.join('\n'));
}

function rangeSvg() {
  const b = [];
  const seg = (x, w, c, name, range) => { b.push(box(x, 24, w, 40, c, { r: 4 }), t(x + w / 2, 42, name, { size: 12, w: 700 }), t(x + w / 2, 58, range, { size: 12, mono: true })); };
  seg(4, 96, C.blue, 'System', '0–1023');
  seg(104, 136, C.amber, 'User / Registered', '1024–49151');
  seg(244, 112, C.green, 'Dynamic', '49152–65535');
  b.push(t(180, 14, 'ช่วงพอร์ตตาม IANA (ความกว้างไม่ตามสเกล)', { size: 12, fill: 'var(--text-dim)' }));
  return svg('d41-port-ranges', 360, 72, 'ช่วงพอร์ตตาม IANA: System หรือ Well-known 0 ถึง 1023, User หรือ Registered 1024 ถึง 49151 และ Dynamic หรือ Private 49152 ถึง 65535 ความกว้างในภาพไม่ตามสเกล', b.join('\n'));
}

export function topic7() {
  const head = '| Port | Service | Transport | ความปลอดภัยและการใช้งาน |';
  const sep = '| :--- | :--- | :--- | :--- |';
  const group = (ic, color, title, lines) => [h4(ic, color, title, 'var(--space-lg)'), '', '@@keepwords', head, sep, ...lines, ''];
  return [
    h3('topic-4-1-ports-multiplexing', '4.1.7 Network Ports, Multiplexing &amp; Core Services: พอร์ตและการระบุบริการ'),
    '',
    '**Port Number (หมายเลขพอร์ต)** คือตัวเลขขนาด 16 บิต (มีค่าตั้งแต่ 0 ถึง 65,535) ที่ใช้ระบุกระบวนการทำงานหรือบริการแอปพลิเคชันเฉพาะเจาะจงบนระบบปฏิบัติการ IP address พาข้อมูลไปถึง <em>เครื่อง</em> ส่วนพอร์ตบอกว่าข้อมูลเป็นของ <em>โปรแกรมใด</em> บนเครื่องนั้น',
    '',
    h4('git-branch', C.blue, 'Socket และ Multiplexing'),
    '',
    'การจับคู่ระหว่าง `IP Address + Port Number` (เช่น `192.168.1.50:443`) เรียกว่า **Socket** ทำให้คอมพิวเตอร์เครื่องเดียวเปิดใช้งานหลายโปรแกรมพร้อมกันได้ผ่าน **Multiplexing**:',
    '',
    fig(muxSvg(), 'เครื่องเดียวคุยกับสามบริการพร้อมกัน แต่ละการสื่อสารมีพอร์ตต้นทางของตัวเอง ฝั่งปลายทางใช้พอร์ตมาตรฐานของบริการ'),
    '',
    note('hash', C.blue, '<strong>อะไรแยกการเชื่อมต่อแต่ละเส้นจริง ๆ</strong> — ระบบปฏิบัติการแยกการสื่อสารด้วยชุดข้อมูลห้าค่า (5-tuple): IP ต้นทาง, พอร์ตต้นทาง, IP ปลายทาง, พอร์ตปลายทาง และโพรโทคอล (TCP หรือ UDP) พอร์ตต้นทางเพียงค่าเดียวไม่ได้ระบุการเชื่อมต่อทุกเส้นโดยลำพัง เช่น TCP 53 กับ UDP 53 เป็นคนละ socket กัน'),
    '',
    h4('layers', C.amber, 'การแบ่งช่วงของหมายเลขพอร์ต (IANA Classification)'),
    '',
    fig(rangeSvg(), 'ช่วงแรกแคบที่สุดแต่เป็นที่อยู่ของบริการหลักส่วนใหญ่'),
    '',
    rows([
      ['shield', C.blue, '<strong>Well-Known / System Ports (0 – 1,023)</strong> — สงวนไว้สำหรับบริการหลักของระบบและโพรโทคอลมาตรฐานสากล'],
      ['tag', C.amber, '<strong>Registered / User Ports (1,024 – 49,151)</strong> — พอร์ตที่บริษัทหรือผู้พัฒนาซอฟต์แวร์สามารถลงทะเบียนใช้งานเฉพาะ'],
      ['refresh-cw', C.green, '<strong>Dynamic / Private / Ephemeral Ports (49,152 – 65,535)</strong> — พอร์ตชั่วคราวที่ระบบปฏิบัติการกำหนดให้ฝั่งเครื่องลูกข่าย (Client) เมื่อส่งคำขอออกไป']
    ]),
    '',
    aside('ข้อชี้แจงทางเทคนิค', 'ช่วงข้างต้นเป็นการจัดประเภทของ IANA ระบบปฏิบัติการเลือกช่วง ephemeral ของตนเองได้ เช่น Linux หลายรุ่นใช้ 32768–60999 ขณะที่ Windows ใช้ 49152–65535 กฎไฟร์วอลล์สำหรับทราฟฟิกขากลับจึงต้องดูระบบจริง'),
    '',
    h4('server', C.blue, 'ตารางหมายเลขพอร์ตสำคัญที่พบบ่อยในข้อสอบ ISC2 CC'),
    '',
    'จัดกลุ่มตามหน้าที่ของบริการ ทุกแถวมาจากตารางต้นฉบับ แถวที่มีป้าย "เสริม" เป็นข้อมูลเพิ่มเพื่อความถูกต้อง หมายเลขในตารางคือพอร์ตค่าเริ่มต้น บริการย้ายไปพอร์ตอื่นได้ และพอร์ตเดียวไม่ได้รับประกันว่าทราฟฟิกเป็นโพรโทคอลนั้นจริงหรือเข้ารหัสอยู่',
    '',
    ...group('globe', C.blue, 'บริการเว็บ', [
      '| **80** | HTTP (Hypertext Transfer) | TCP | **Insecure** เว็บไซต์ที่ไม่มีการเข้ารหัสข้อมูล |',
      '| **443** | HTTPS (HTTP Secure) | TCP (HTTP/3: UDP) | **Secure** เว็บที่เข้ารหัสด้วย TLS (SSL รุ่นเก่าเลิกใช้แล้ว) HTTP/3 ทำงานบน QUIC ซึ่งใช้ UDP โดยทั่วไปที่พอร์ต 443 |'
    ]),
    ...group('monitor', C.green, 'การเข้าถึงระยะไกล', [
      '| **22** | SSH / SFTP | TCP | **Secure** เข้ารหัสข้อมูลทั้งหมด ใช้แทน Telnet และ FTP |',
      '| **23** | Telnet | TCP | **Insecure** ข้อความธรรมดา ห้ามใช้งานในเครือข่ายปัจจุบัน |',
      '| **3389** | RDP (Remote Desktop Protocol) | TCP | รีโมตควบคุมหน้าจอ Windows จากระยะไกล ค่าเริ่มต้นคือ TCP 3389 บางรูปแบบใช้ UDP เสริม เช่น RDP Shortpath ควรจำกัดการเข้าถึงด้วย VPN หรือ gateway และ MFA ไม่เปิดตรงสู่อินเทอร์เน็ต |'
    ]),
    ...group('folder', C.amber, 'การโอนย้ายไฟล์', [
      '| **20 / 21** | FTP (File Transfer Protocol) | TCP | **Insecure** ส่งข้อมูลและรหัสผ่านเป็นข้อความธรรมดา (Plaintext) 21 คือช่องควบคุม 20 คือช่องข้อมูลใน active mode ส่วน passive mode ใช้พอร์ตข้อมูลที่เซิร์ฟเวอร์กำหนด |',
      '| **22** | SFTP (SSH File Transfer) | TCP | **Secure** โอนไฟล์ผ่านช่อง SSH ไม่เกี่ยวกับ FTP แม้ชื่อคล้ายกัน |',
      '| **990** | FTPS (FTP over TLS) | TCP | **Secure** การส่งไฟล์ FTP ภายใต้การเข้ารหัส TLS พอร์ต 990 คือแบบ implicit ส่วนแบบ explicit เริ่มที่ 21 แล้วขอ TLS |'
    ]),
    ...group('mail', C.blue, 'อีเมล', [
      '| **25** | SMTP (Simple Mail Transfer) | TCP | รับส่งอีเมลระหว่างเซิร์ฟเวอร์ เริ่มต้นเป็น Plaintext และอาจยกระดับด้วย STARTTLS |',
      '| **110** | POP3 (Post Office Protocol 3) | TCP | **Insecure** ดาวน์โหลดอีเมลลงเครื่องลูกข่าย ถ้าไม่ได้ยกระดับด้วย STARTTLS (คำสั่ง STLS ของ POP3) |',
      '| **143** | IMAP (Internet Message Access) | TCP | **Insecure** ซิงค์อีเมลบนเซิร์ฟเวอร์ ถ้าไม่ได้ใช้ STARTTLS |',
      '| **993** | IMAPS | TCP | **Secure** การเข้าถึงอีเมลผ่านการเข้ารหัส TLS ตั้งแต่เริ่ม (implicit TLS) |',
      '| **995** | POP3S | TCP | **Secure** การดึงอีเมลผ่านการเข้ารหัส TLS ตั้งแต่เริ่ม (implicit TLS) |',
      '| **587 / 465** (เสริม) | SMTP Submission | TCP | ช่องให้ผู้ใช้ส่งอีเมลเข้าเซิร์ฟเวอร์: 587 ใช้ STARTTLS และ 465 ใช้ implicit TLS |'
    ]),
    ...group('search', C.green, 'การแปลงชื่อและการแจกที่อยู่', [
      '| **53** | DNS (Domain Name System) | UDP / TCP | แปลงชื่อโฮสต์เป็นไอพี UDP สำหรับคำขอทั่วไป TCP สำหรับ Zone Transfer และคำตอบขนาดใหญ่ ระบบ DNS ต้องรองรับ TCP ด้วย ไม่ใช่เฉพาะ zone transfer |',
      '| **67 / 68** | DHCP (Dynamic Host Config) | UDP | เซิร์ฟเวอร์ฟังที่ 67 และเครื่องลูกข่ายใช้ 68 ในการขอรับไอพีอัตโนมัติ คำขอแรกของลูกข่ายเป็น broadcast เพราะยังไม่มีที่อยู่ |'
    ]),
    ...group('gauge', C.amber, 'การจัดการเครือข่าย', [
      '| **123** | NTP (Network Time Protocol) (เสริม) | UDP | ซิงก์นาฬิกาของเครื่องและอุปกรณ์ให้ตรงกัน เวลาที่ตรงกันจำเป็นต่อการเรียงลำดับ log และการสืบสวนเหตุการณ์ข้ามระบบ |',
      '| **161 / 162** | SNMP (Network Management) | UDP | จัดการและตรวจสอบอุปกรณ์เครือข่าย (161 รับคำสั่ง 162 รับ trap) เวอร์ชัน 1 และ 2c ส่ง community string เป็นข้อความธรรมดา เวอร์ชัน 3 เท่านั้นที่รองรับการยืนยันตัวตนและการเข้ารหัส |'
    ]),
    ...group('users', C.blue, 'บริการไดเรกทอรีและการยืนยันตัวตน (เสริม)', [
      '| **389** | LDAP (Lightweight Directory Access Protocol) (เสริม) | TCP / UDP | ค้นหาและยืนยันข้อมูลผู้ใช้และกลุ่มในไดเรกทอรี เช่น Active Directory ถ้าไม่ได้ยกระดับด้วย StartTLS ข้อมูลจะไม่ถูกเข้ารหัส |',
      '| **636** | LDAPS (LDAP over TLS) (เสริม) | TCP | **Secure** LDAP ที่เข้ารหัสด้วย TLS ตั้งแต่เริ่มเชื่อมต่อ |',
      '| **88** | Kerberos (เสริม) | TCP / UDP | ยืนยันตัวตนด้วย ticket ที่ออกโดย Key Distribution Center ผู้ใช้ไม่ต้องส่งรหัสผ่านไปยังทุกบริการ |'
    ]),
    rows([
      ['alert-triangle', C.amber, '<strong>พอร์ตไม่ได้พิสูจน์โพรโทคอล</strong> — ผู้โจมตีส่งทราฟฟิกอื่นผ่านพอร์ต 443 ได้ และบริการจริงอาจย้ายไปพอร์ตไม่มาตรฐาน การตรวจระดับแอป (เช่น NGFW) จึงดูเนื้อหาด้วย ไม่ใช่ดูแค่หมายเลขพอร์ต'],
      ['lock', C.green, '<strong>ทางเลือกที่ปลอดภัยกว่า</strong> — Telnet → SSH · FTP → SFTP หรือ FTPS · HTTP → HTTPS · POP3/IMAP → POP3S/IMAPS หรือ STARTTLS · SNMPv1/v2c → SNMPv3']
    ]),
    '',
    asideBlock('ส่วนเสริม · DNS และ DHCP ทำงานอย่างไร', [
      '<p style="margin:var(--space-xs) 0 0"><strong>DNS</strong> ไม่ได้ตอบแค่ IP แต่ตอบเป็น <em>ระเบียน (record)</em> ตามชนิดที่ถาม:</p>',
      '<ul style="margin:var(--space-xs) 0 0;padding-left:1.25em"><li><code>A</code> / <code>AAAA</code> — ชื่อ → IPv4 / IPv6</li><li><code>CNAME</code> — ชื่อแฝงที่ชี้ไปอีกชื่อหนึ่ง</li><li><code>MX</code> — เซิร์ฟเวอร์รับอีเมลของโดเมน</li><li><code>TXT</code> — ข้อความหรือนโยบาย เช่น SPF</li><li><code>NS</code> — name server ที่ดูแลโดเมน</li><li><code>PTR</code> — IP → ชื่อ (reverse lookup)</li></ul>',
      '<p style="margin:var(--space-sm) 0 0">ถ้าผู้โจมตีทำให้ resolver เก็บคำตอบปลอมไว้ (<strong>DNS poisoning</strong>) ผู้ใช้ที่พิมพ์ชื่อถูกต้องจะถูกพาไป IP ของผู้โจมตี <strong>DNSSEC</strong> แก้ปัญหานี้ด้วยลายเซ็นดิจิทัลที่ให้ resolver ตรวจว่าคำตอบมาจากเจ้าของโดเมนและไม่ถูกแก้ไข แต่ DNSSEC <strong>ไม่ได้เข้ารหัส</strong> คำถาม DNS ผู้ที่ดักฟังยังเห็นว่าถามชื่ออะไร</p>',
      '<p style="margin:var(--space-sm) 0 0"><strong>DHCPv4</strong> แจกค่าด้วยสี่ขั้น <strong>DORA</strong>:</p>',
      '<ol style="margin:var(--space-xs) 0 0;padding-left:1.5em"><li><strong>Discover</strong> — เครื่องใหม่ broadcast หาเซิร์ฟเวอร์</li><li><strong>Offer</strong> — เซิร์ฟเวอร์เสนอ IP</li><li><strong>Request</strong> — เครื่องขอรับข้อเสนอนั้น</li><li><strong>Acknowledge</strong> — เซิร์ฟเวอร์ยืนยัน พร้อม mask, gateway และ DNS</li></ol>',
      '<p style="margin:var(--space-sm) 0 0">เพราะขั้นแรกเป็น broadcast และเครื่องรับข้อเสนอที่มาถึงก่อน <strong>Rogue DHCP</strong> จึงแจก gateway หรือ DNS ปลอมเพื่อดักทราฟฟิกได้ ป้องกันด้วย <strong>DHCP snooping</strong> บนสวิตช์ ซึ่งยอมให้เฉพาะพอร์ตที่เชื่อถือส่ง Offer</p>'
    ].join('')),
    '',
    staticSim('d41-port-ref', 'REFERENCE NOTE · PORT LOOKUP TIP', 'วิธีหาพอร์ตในตารางด้านบน', 'ยังไม่มีช่องค้นหาในหน้านี้ ใช้ Ctrl+F (หรือ ⌘F) ของเบราว์เซอร์ค้นหาหมายเลขพอร์ตหรือชื่อโพรโทคอลในตารางด้านบนได้ ทุกแถวแสดงอยู่แล้วโดยไม่ซ่อน', [
      '<p style="margin:var(--space-sm) 0 0"><strong>คู่พอร์ตที่ควรจำ (ไม่เข้ารหัส → ทางเลือกที่เข้ารหัส)</strong></p>',
      '<p style="margin:var(--space-xs) 0 0;font-family:var(--font-mono, monospace)">Telnet 23 → SSH 22 · HTTP 80 → HTTPS 443 · FTP 21 → SFTP 22 หรือ FTPS 990 · POP3 110 → POP3S 995 · IMAP 143 → IMAPS 993 · SNMP v1/v2c → SNMPv3 (161)</p>',
      '<p style="margin:var(--space-xs) 0 0">ข้อสอบมักให้เลขพอร์ตมาแล้วถามว่าบริการใดไม่เข้ารหัส หรือควรเปลี่ยนไปใช้อะไรแทน</p>'
    ]),
    '',
    quiz('d4-417-check', '4.1.7 — Ports &amp; Services Check', [
      { id: 'd4-417-telnet', correct: 'ssh',
        en: 'An audit finds administrators managing switches over TCP port 23, and a packet capture shows their passwords in readable text.',
        enQ: 'What is the BEST replacement?',
        th: 'การตรวจสอบพบผู้ดูแลจัดการสวิตช์ผ่าน TCP พอร์ต 23 และการดักจับแพ็กเก็ตเห็นรหัสผ่านเป็นข้อความที่อ่านได้',
        thQ: 'สิ่งใดควรใช้ทดแทนมากที่สุด?',
        options: [
          { id: 'ftp', en: 'FTP on port 21', th: 'FTP พอร์ต 21' },
          { id: 'ssh', en: 'SSH on port 22', th: 'SSH พอร์ต 22' },
          { id: 'snmp', en: 'SNMPv2c on port 161', th: 'SNMPv2c พอร์ต 161' },
          { id: 'http', en: 'HTTP on port 80', th: 'HTTP พอร์ต 80' }
        ],
        why: 'พอร์ต 23 คือ Telnet ซึ่งส่งทุกอย่างเป็น plaintext SSH ให้ remote terminal ที่เข้ารหัสและเป็นทางเลือกมาตรฐาน FTP และ HTTP ก็เป็น plaintext และ SNMPv2c ส่ง community string แบบไม่เข้ารหัส อีกทั้งไม่ใช่ remote shell' },
      { id: 'd4-417-port', correct: 'inspect',
        en: 'A firewall allows all outbound TCP port 443 traffic because &quot;443 is always encrypted HTTPS.&quot; Investigators later find malware sending unencrypted commands over that port.',
        enQ: 'Which statement BEST explains the gap?',
        th: 'ไฟร์วอลล์อนุญาตทราฟฟิก TCP 443 ขาออกทั้งหมดเพราะ "443 คือ HTTPS ที่เข้ารหัสเสมอ" ต่อมาพบมัลแวร์ส่งคำสั่งที่ไม่เข้ารหัสผ่านพอร์ตนั้น',
        thQ: 'ข้อความใดอธิบายช่องโหว่นี้ได้ดีที่สุด?',
        options: [
          { id: 'inspect', en: 'Port numbers do not prove the protocol or encryption', th: 'หมายเลขพอร์ตบอกบริการค่าเริ่มต้น ไม่ได้ยืนยันโพรโทคอลหรือการเข้ารหัสจริง' },
          { id: 'udp', en: 'Malware can only use port 443 over UDP, never over TCP', th: 'มัลแวร์ใช้พอร์ต 443 ได้เฉพาะผ่าน UDP' },
          { id: 'well-known', en: 'Port 443 is in the dynamic range and cannot be filtered', th: 'พอร์ต 443 อยู่ในช่วง dynamic จึงกรองไม่ได้' },
          { id: 'source', en: 'The source port alone uniquely identifies every connection', th: 'พอร์ตต้นทางเพียงค่าเดียวระบุการเชื่อมต่อทุกเส้น' }
        ],
        why: 'พอร์ตเป็นเพียงข้อตกลงค่าเริ่มต้น โปรแกรมใดก็ส่งข้อมูลรูปแบบใดผ่าน 443 ได้ การตรวจเนื้อหาหรือ application identification จึงจำเป็น 443 อยู่ในช่วง system ports การเชื่อมต่อแยกด้วย 5-tuple ไม่ใช่พอร์ตต้นทางอย่างเดียว และมัลแวร์ใช้ TCP 443 ได้ตามโจทย์' }
    ])
  ].join('\n');
}
