// Objective 4.1 content builder (Agent 01). Pure function: returns the full Objective 4.1 slice.
// Topic builders live in tools/obj-4-1/*.mjs; shared helpers in tools/obj-4-1/kit.mjs.
import { C, icon, topicRule, quiz, convertTables } from './obj-4-1/kit.mjs';
import { topic1, topic2, topic3 } from './obj-4-1/topics-1-3.mjs';
import { topic4, topic5 } from './obj-4-1/topics-4-5.mjs';
import { topic6, topic7 } from './obj-4-1/topics-6-7.mjs';
import { topic8, topic9, topic10 } from './obj-4-1/topics-8-10.mjs';

function synthesis() {
  return [
    `<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;font-size:1.125rem;${topicRule}">${icon('graduation-cap', { size: 22, color: C.blue, mt: 2 })}<span>Objective 4.1 Knowledge Check: ทบทวนทั้งสิบหัวข้อ</span></h4>`,
    '',
    'ชุดนี้ผสมหัวข้อ 4.1.1–4.1.10 อ่านคำสำคัญในคำถาม เช่น BEST, MOST และ FIRST แล้วตัดตัวเลือกที่ถูกบางส่วนแต่ไม่ตอบสิ่งที่ถาม',
    '',
    quiz('d4-41-synthesis', 'Objective 4.1 — Network Security Synthesis', [
      { id: 'd4-41s-router', correct: 'router',
        en: 'A misbehaving device floods its subnet with broadcast frames. The other subnets in the building must not be affected.',
        enQ: 'Which device BEST contains the broadcast traffic to the original subnet?',
        th: 'อุปกรณ์เครื่องหนึ่งทำงานผิดปกติและส่งเฟรม broadcast ท่วม subnet ของตน ต้องไม่ให้ subnet อื่นในอาคารได้รับผลกระทบ',
        thQ: 'อุปกรณ์ใดจำกัดทราฟฟิก broadcast ไว้ใน subnet เดิมได้ดีที่สุด?',
        options: [
          { id: 'router', en: 'A router between the subnets', th: 'Router ระหว่าง subnet' },
          { id: 'hub', en: 'A hub between the subnets', th: 'Hub ระหว่าง subnet' },
          { id: 'repeater', en: 'A repeater to strengthen the signal', th: 'Repeater เพื่อขยายสัญญาณ' },
          { id: 'tap', en: 'A network TAP on the uplink', th: 'Network TAP บน uplink' }
        ],
        why: 'Router ไม่ส่งต่อ broadcast ระดับ Layer 2 ข้าม interface จึงกักไว้ใน subnet เดิม Hub และ repeater เป็นอุปกรณ์ Layer 1 ที่ทวนสัญญาณต่อไป ส่วน TAP คัดลอกทราฟฟิกเพื่อการตรวจ ไม่ได้กั้นอะไร' },
      { id: 'd4-41s-decap', correct: 'eth',
        en: 'A frame arrives at a server&#39;s network interface card from the local switch.',
        enQ: 'Which part does the receiver check and remove FIRST during decapsulation?',
        th: 'เฟรมหนึ่งมาถึงการ์ดเครือข่ายของเซิร์ฟเวอร์จากสวิตช์ในเครือข่าย',
        thQ: 'ระหว่าง decapsulation ฝั่งรับตรวจและถอดส่วนใดออกเป็นอันดับแรก?',
        options: [
          { id: 'tcp', en: 'The TCP header (ports)', th: 'ส่วนหัว TCP (พอร์ต)' },
          { id: 'ip', en: 'The IP header (addresses)', th: 'ส่วนหัว IP (ที่อยู่)' },
          { id: 'eth', en: 'The Ethernet header and trailer', th: 'ส่วนหัวและส่วนท้าย Ethernet' },
          { id: 'tls', en: 'The TLS record header (version)', th: 'ส่วนหัว TLS record (เวอร์ชัน)' }
        ],
        why: 'Decapsulation เริ่มจากชั้นล่างขึ้นบน การ์ดเครือข่ายตรวจ FCS และ MAC ปลายทางแล้วถอด Ethernet header กับ trailer ก่อน จากนั้น IP จึงถอด IP header ตามด้วย TCP ส่วน TLS อยู่ในส่วนข้อมูลที่แอปหรือไลบรารีจัดการทีหลัง' },
      { id: 'd4-41s-prefix', correct: 'p26',
        en: 'A new office segment needs 50 usable IPv4 host addresses. The team wants the smallest conventional subnet that fits.',
        enQ: 'Which prefix length is the BEST choice?',
        th: 'segment ใหม่ของสำนักงานต้องการที่อยู่โฮสต์ IPv4 ที่ใช้ได้ 50 ที่อยู่ ทีมต้องการ subnet แบบปกติที่เล็กที่สุดที่ยังพอ',
        thQ: 'ความยาว prefix ใดเหมาะที่สุด?',
        options: [
          { id: 'p24', en: '/24', th: 'ความยาว prefix /24' },
          { id: 'p27', en: '/27', th: 'ความยาว prefix /27' },
          { id: 'p25', en: '/25', th: 'ความยาว prefix /25' },
          { id: 'p26', en: '/26', th: 'ความยาว prefix /26' }
        ],
        why: '/26 มีบิต host 6 บิต ได้ 64 ที่อยู่ ใช้ได้ 64 − 2 = 62 ซึ่งพอสำหรับ 50 และเล็กที่สุดที่พอ /27 ใช้ได้เพียง 30 ไม่พอ ส่วน /25 (126) และ /24 (254) ใช้ได้แต่ใหญ่เกินความจำเป็น' },
      { id: 'd4-41s-ngfw', correct: 'tls',
        en: 'A next-generation firewall identifies an application by name, but it cannot see malware hidden inside that application&#39;s HTTPS sessions.',
        enQ: 'What is the MOST likely reason?',
        th: 'Next-generation firewall ระบุชื่อแอปพลิเคชันได้ แต่มองไม่เห็นมัลแวร์ที่ซ่อนอยู่ใน HTTPS session ของแอปนั้น',
        thQ: 'สาเหตุที่เป็นไปได้มากที่สุดคืออะไร?',
        options: [
          { id: 'tls', en: 'TLS inspection is off, so the payload stays encrypted', th: 'ไม่ได้เปิด TLS inspection เนื้อหาจึงยังถูกเข้ารหัส' },
          { id: 'stateless', en: 'NGFWs are stateless and cannot track application sessions', th: 'NGFW เป็นแบบ stateless จึงติดตาม session ไม่ได้' },
          { id: 'layer2', en: 'NGFWs only inspect Layer 2 frames', th: 'NGFW ตรวจได้เฉพาะเฟรม Layer 2' },
          { id: 'ids', en: 'The NGFW is connected out-of-band through a SPAN port', th: 'NGFW ต่อแบบ out-of-band ผ่าน SPAN port' }
        ],
        why: 'NGFW ตรวจเนื้อหา HTTPS ได้ต่อเมื่อตั้งค่าถอด TLS พร้อมใบรับรองที่ client เชื่อถือ ถ้าไม่ได้ถอด จะเห็นเพียงข้อมูลการเชื่อมต่อและชื่อแอป NGFW เป็น stateful และตรวจถึง Layer 7 ส่วนการต่อแบบ out-of-band ไม่ได้อธิบายว่าทำไมระบุแอปได้แต่มองไม่เห็นเนื้อหา' },
      { id: 'd4-41s-bt', correct: 'snarf',
        en: 'An employee&#39;s phone was left discoverable at a conference. Later, the employee&#39;s contact list and photos appear online, but no messages or calls were made from the phone.',
        enQ: 'Which Bluetooth attack BEST matches this incident?',
        th: 'โทรศัพท์ของพนักงานเปิดให้ค้นพบได้ระหว่างงานสัมมนา ต่อมารายชื่อผู้ติดต่อและรูปภาพของพนักงานปรากฏทางออนไลน์ แต่ไม่มีการโทรหรือส่งข้อความจากโทรศัพท์',
        thQ: 'การโจมตี Bluetooth ใดตรงกับเหตุการณ์นี้มากที่สุด?',
        options: [
          { id: 'jack', en: 'Bluejacking', th: 'การโจมตีแบบ Bluejacking' },
          { id: 'bug', en: 'Bluebugging', th: 'การโจมตีแบบ Bluebugging' },
          { id: 'evil', en: 'An evil twin access point', th: 'Evil twin access point ปลอม' },
          { id: 'snarf', en: 'Bluesnarfing', th: 'การโจมตีแบบ Bluesnarfing' }
        ],
        why: 'การขโมยข้อมูล เช่น รายชื่อและรูปภาพ โดยไม่ได้สั่งการอุปกรณ์คือ Bluesnarfing Bluejacking เป็นเพียงการส่งข้อความรบกวน Bluebugging คือการยึดควบคุมเพื่อโทรหรือส่งข้อความซึ่งโจทย์บอกว่าไม่เกิด และ evil twin เป็นการโจมตี Wi-Fi ไม่ใช่ Bluetooth' },
      { id: 'd4-41s-dns', correct: 'tcp53',
        en: 'A secondary DNS server cannot complete zone transfers from the primary. The firewall between them allows only UDP port 53.',
        enQ: 'Which rule change BEST resolves the problem?',
        th: 'DNS server สำรองทำ zone transfer จาก server หลักไม่สำเร็จ ไฟร์วอลล์ระหว่างสองเครื่องอนุญาตเฉพาะ UDP พอร์ต 53',
        thQ: 'การแก้กฎใดแก้ปัญหานี้ได้ดีที่สุด?',
        options: [
          { id: 'udp67', en: 'Allow UDP port 67 between the servers', th: 'อนุญาต UDP พอร์ต 67 ระหว่างสองเครื่อง' },
          { id: 'tcp443', en: 'Allow TCP port 443 between the servers', th: 'อนุญาต TCP พอร์ต 443 ระหว่างสองเครื่อง' },
          { id: 'tcp53', en: 'Allow TCP port 53 between the servers', th: 'อนุญาต TCP พอร์ต 53 ระหว่างสองเครื่อง' },
          { id: 'any', en: 'Allow all traffic between the servers', th: 'อนุญาตทราฟฟิกทั้งหมดระหว่างสองเครื่อง' }
        ],
        why: 'Zone transfer ของ DNS ใช้ TCP พอร์ต 53 การอนุญาต TCP 53 เฉพาะระหว่างสองเซิร์ฟเวอร์จึงแก้ได้ตรงจุดและยังจำกัดสิทธิ์ UDP 67 เป็นของ DHCP TCP 443 เป็นของ HTTPS และการเปิดทุกอย่างละเมิดหลัก least privilege' }
    ])
  ].join('\n');
}

// Inline HTML emphasis inside markdown paragraph lines is converted to markdown so the parser renders it.
function normaliseMarkdownLines(text) {
  return text.split('\n').map(l => {
    if (!l || l.startsWith('<') || l.startsWith('|') || l.startsWith('$$')) return l;
    return l.replace(/<strong>([^<]+)<\/strong>/g, '**$1**').replace(/<em>([^<]+)<\/em>/g, '*$1*').replace(/<code>([^<]+)<\/code>/g, '`$1`');
  }).join('\n');
}

export function buildSlice() {
  const parts = [
    '<section class="reading-objective-section reading-structured-objective" id="obj-4-1">',
    '',
    '## Objective 4.1: Understand Network Security',
    '',
    `<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>เครือข่ายคอมพิวเตอร์เป็นช่องทางหลักในการสื่อสารข้อมูล แต่ก็เป็นช่องทางหลักที่ผู้ไม่หวังดีใช้ในการโจมตีระบบ การทำความเข้าใจโครงสร้างและโพรโทคอลพื้นฐานจึงเป็นหัวใจสำคัญของความมั่นคงปลอดภัย:</p>`,
    '',
    topic1(), '', topic2(), '', topic3(), '', topic4(), '', topic5(), '', topic6(), '', topic7(), '', topic8(), '', topic9(), '', topic10(), '', synthesis(),
    '',
    '</section>',
    '',
    ''
  ];
  return normaliseMarkdownLines(convertTables(parts.join('\n')));
}
