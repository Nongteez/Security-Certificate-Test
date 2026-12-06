import { domain5ReviewData as data } from './reading-domain5-review-data.js';
import { parseMarkdown } from '../../core/markdown-parser.js';

const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const prose = value => value.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
const groupFor = index => index < 5 ? '5.1' : index < 7 ? '5.2' : index < 9 ? '5.3' : index < 11 ? '5.4' : '5.5';
const cueGroup = index => index < 4 ? '5.1' : index < 15 ? '5.2' : index < 23 ? '5.3' : index < 30 ? '5.4' : '5.5';
const button = (label, value) => `<button type="button" class="re-sim-btn" data-choice="${value}">${label}</button>`;
const quizRows = [
  ['A hospital will donate an SSD that held patient information. Advanced laboratory recovery must be infeasible while the drive remains usable, subject to a supported technique and validated outcome.', 'Which sanitization category matches this goal?', ['Purge','Clear','Destroy','Degaussing'], ['Purge — กำจัดข้อมูลให้การกู้ขั้นสูงไม่อาจทำได้ในทางปฏิบัติ','Clear — ล้างข้อมูลต้านการกู้ทั่วไป','Destroy — ทำลายสื่อ','Degaussing — ล้างด้วยสนามแม่เหล็ก'], 0],
  ['A bank wants customer records on a stolen laptop to remain unreadable when the drive is connected to another computer, without the decryption key.', 'Which Data at Rest control most directly addresses this scenario?', ['Full disk encryption','Transport encryption','Data masking','Digital signature'], ['การเข้ารหัสทั้งดิสก์','การเข้ารหัสระหว่างส่ง','การพรางข้อมูล','ลายมือชื่อดิจิทัล'], 0],
  ['A team must transfer a confidential 10 GB file efficiently and establish the shared data-encryption key securely.', 'Which architecture best combines the required capabilities?', ['Hashing only','Hybrid encryption','Asymmetric encryption for the entire file','Masking'], ['การแฮชอย่างเดียว','การเข้ารหัสแบบผสม','การเข้ารหัสอสมมาตรสำหรับไฟล์ทั้งหมด','การพรางข้อมูล'], 1],
  ['A financial institution needs shared root-CA and payment-key operations. Its selected module must meet capacity and FIPS 140-3 validation requirements.', 'Which component most directly fits the service-key role?', ['TPM','HSM','Software key store','Self-encrypting drive'], ['TPM','HSM','ที่เก็บกุญแจในซอฟต์แวร์','ไดรฟ์ที่เข้ารหัสในตัว'], 1],
  ['Firewall records show unusual connections, Active Directory records 50 failed logins, and endpoint telemetry shows suspicious PowerShell activity.', 'Which system can centrally relate these observations?', ['DLP','Antivirus','SIEM','SNMP manager'], ['DLP','แอนติไวรัส','SIEM','SNMP Manager'], 2],
  ['A SOC receives more than 5,000 alerts daily and validates over 95% as normal activity. Analysts become fatigued and overlook relevant signals.', 'Which detection outcome is producing this workload?', ['False positive','False negative','True positive','True negative'], ['ผลบวกลวง','ผลลบลวง','ผลบวกจริง','ผลลบจริง'], 0],
  ['An analyst maps movement between systems and the use of stolen password hashes to authenticate.', 'Which mapping is accurate?', ['Lateral Movement is a technique and Pass the Hash a tactic','Both are tactics','Lateral Movement is a tactic and Pass the Hash is sub-technique T1550.002','Both are procedures'], ['Lateral Movement เป็น Technique และ Pass the Hash เป็น Tactic','ทั้งสองเป็น Tactic','Lateral Movement เป็น Tactic และ Pass the Hash เป็น Sub-technique T1550.002','ทั้งสองเป็น Procedure'], 2],
  ['A confirmed ransomware incident is spreading from an endpoint. The authorized team must limit further damage under its response plan.', 'Which activity most directly addresses that immediate goal?', ['Recovery','Post-incident review','Eradication only','Containment'], ['การกู้บริการ','การทบทวนหลังเหตุ','การกำจัดต้นเหตุอย่างเดียว','การจำกัดขอบเขตเหตุ'], 3],
  ['Executives, IT, legal and communications staff discuss their decisions in a simulated incident without exercising live technical systems.', 'Which exercise is being conducted?', ['Technical simulation','Tabletop exercise','Penetration testing','Vulnerability scanning'], ['การฝึกปฏิบัติทางเทคนิค','การฝึกอภิปราย Tabletop','การทดสอบเจาะระบบ','การสแกนช่องโหว่'], 1],
  ['A factory production controller runs an operating system past End of Support with no security patches. High machinery replacement costs prevent immediate replacement. The team must reduce network exposure while planning migration.', 'Which measure most directly limits unauthorized network access?', ['Create a VLAN without access rules','Increase logging without restricting access','Enforce segmentation and explicit firewall access rules','Plan future migration without interim access restrictions'], ['สร้าง VLAN โดยไม่มีกฎเข้าถึง','เพิ่ม Log โดยไม่จำกัดการเข้าถึง','บังคับแบ่งโซนและกฎไฟร์วอลล์ที่ระบุสิทธิ์ชัดเจน','วางแผนย้ายระบบโดยไม่จำกัดการเข้าถึงระหว่างรอ'], 2],
  ['A critical web application vulnerability has a CVSS Base score of 9.8. An administrator tests a patch in staging and submits an RFC with an impact assessment and rollback plan for a maintenance window.', 'Which group advises on risk and readiness before the designated change authority decides?', ['Change Authority','CAB','Implementation team','Service owner'], ['ผู้มีอำนาจอนุมัติการเปลี่ยนแปลง','CAB — คณะกรรมการที่ปรึกษาการเปลี่ยนแปลง','ทีมดำเนินการเปลี่ยนแปลง','เจ้าของบริการ'], 1],
  ['A DevSecOps team wants to find insecure coding practices and potential SQL injection in newly written source code, before compiling or running the application.', 'Which method directly fits the task?', ['DAST','Threat modeling','SAST','Vulnerability scanning'], ['DAST — ทดสอบแอปขณะทำงาน','Threat Modeling — วิเคราะห์ภัยจากการออกแบบ','SAST — วิเคราะห์ชิ้นงานโดยไม่ต้องรัน','การสแกนช่องโหว่'], 2],
];

const thaiQuiz = [
  ['โรงพยาบาลจะบริจาค SSD ที่มีข้อมูลผู้ป่วย ต้องการให้การกู้ระดับแล็บไม่อาจทำได้ในทางปฏิบัติและสื่อยังใช้ได้ โดยต้องใช้เทคนิคที่รองรับและยอมรับผลแล้ว','วิธีล้างสื่อหมวดใดตรงเป้าหมายนี้'],
  ['ธนาคารต้องการให้ข้อมูลลูกค้าบนแล็ปท็อปที่ถูกขโมยยังอ่านไม่ได้เมื่อต่อไดรฟ์กับเครื่องอื่นโดยไม่มีกุญแจถอดรหัส','มาตรการ Data at Rest ใดตอบเป้าหมายนี้โดยตรงที่สุด'],
  ['ทีมต้องส่งไฟล์ลับขนาด 10 GB ให้มีประสิทธิภาพและตั้งกุญแจสำหรับเข้ารหัสข้อมูลร่วมกันอย่างปลอดภัย','สถาปัตยกรรมใดรวมความสามารถที่ต้องการได้ดีที่สุด'],
  ['สถาบันการเงินต้องการปฏิบัติการกุญแจ Root CA และธุรกรรมชำระเงินร่วมกัน โมดูลที่เลือกต้องรองรับภาระงานและการรับรอง FIPS 140-3','อุปกรณ์ใดเหมาะกับกุญแจของบริการนี้ที่สุด'],
  ['ไฟร์วอลล์บันทึกการเชื่อมต่อผิดปกติ Active Directory บันทึก Login ล้มเหลว 50 ครั้ง และ Endpoint พบ PowerShell ที่น่าสงสัย','ระบบใดรวมและเชื่อมสิ่งที่สังเกตเหล่านี้ได้'],
  ['SOC รับมากกว่า 5,000 Alert ต่อวันและตรวจยืนยันมากกว่า 95% เป็นกิจกรรมปกติ นักวิเคราะห์ล้าจนมองข้ามสัญญาณที่เกี่ยวข้อง','ผลตรวจจับชนิดใดสร้างภาระงานนี้'],
  ['นักวิเคราะห์จับคู่การเคลื่อนที่ระหว่างระบบและการใช้แฮชรหัสผ่านที่ถูกขโมยเพื่อยืนยันตัวตน','การจำแนกใดถูกต้อง'],
  ['เหตุ Ransomware ที่ยืนยันแล้วกำลังลามจาก Endpoint ทีมที่ได้รับอำนาจต้องจำกัดความเสียหายเพิ่มตามแผนรับมือ','กิจกรรมใดตรงกับเป้าหมายทันทีนี้ที่สุด'],
  ['ผู้บริหาร IT กฎหมาย และสื่อสารองค์กรอภิปรายการตัดสินใจในเหตุจำลองโดยไม่ทดสอบระบบเทคนิคที่ใช้งานอยู่','กำลังฝึกแบบใด'],
  ['เครื่องควบคุมสายการผลิตใช้ระบบปฏิบัติการที่หมดการสนับสนุนและไม่มีแพตช์ เนื่องจากเครื่องจักรมีมูลค่าสูงจึงยังเปลี่ยนทันทีไม่ได้ ทีมต้องลดการเปิดรับภัยเครือข่ายระหว่างวางแผนย้ายระบบ','มาตรการใดจำกัดการเข้าถึงเครือข่ายโดยไม่ได้รับอนุญาตได้ตรงที่สุด'],
  ['เว็บแอปมีช่องโหว่ CVSS Base 9.8 ผู้ดูแลทดสอบแพตช์ใน Staging แล้วยื่น RFC พร้อมผลกระทบและแผน Rollback เพื่อติดตั้งใน Maintenance Window','กลุ่มใดให้คำแนะนำความเสี่ยงและความพร้อมก่อน Change Authority ตัดสินใจ'],
  ['ทีม DevSecOps ต้องการตรวจ Insecure Coding และ SQL Injection ใน Source Code ที่เขียนเสร็จ ก่อนคอมไพล์หรือรันแอป','วิธีใดตรงกับงานนี้'],
];

const distinctions = [
  [['Symmetric','ข้อมูลปริมาณมาก · กุญแจร่วม'],['Asymmetric','ตั้งกุญแจ/ลงนาม · คู่กุญแจ']],
  [['Hashing','Digest ทางเดียว · เทียบ Integrity'],['Encryption','Ciphertext · คืนข้อมูลด้วยกุญแจ']],
  [['TPM','ความเชื่อถือของ Platform'],['HSM','ปฏิบัติการกุญแจของบริการ']],
  [['At Rest','จัดเก็บ · FDE'],['In Transit','กำลังส่ง · TLS/IPsec'],['In Use','ประมวลผล · Isolation/Enclave']],
  [['Clear','ต้านการกู้แบบง่าย'],['Purge','ต้านการกู้ขั้นสูง'],['Destroy','ทำให้สื่อใช้จัดเก็บต่อไม่ได้']],
  [['Event','สิ่งที่สังเกตได้'],['Alert','สัญญาณให้ตรวจ'],['Incident','ผลหรือภัยต่อ CIA ที่ต้องจัดการ']],
  [['False Positive','เตือนทั้งที่ไม่มีภัย'],['False Negative','ภัยจริงที่ไม่ถูกเตือน']],
  [['Tabletop','อภิปรายการตัดสินใจ'],['Technical Testing','ลงมือในระบบที่อนุญาต']],
  [['Containment','จำกัดการลาม'],['Eradication','กำจัดต้นเหตุ']],
  [['EOL','หมุดหมายอายุผลิตภัณฑ์'],['EOS','ช่วงสิ้นสุดบริการตามผู้ผลิต']],
  [['Patch Management','อัปเดตและยืนยันผล'],['Change Management','ประเมินและกำกับการเปลี่ยน']],
  [['SAST','ชิ้นงานที่ไม่ต้องรัน'],['DAST','พฤติกรรมขณะรัน']],
];

function quizMarkup() {
  return `<div data-reading-quiz="domain5-review" data-review-title="Domain 5 Knowledge Review">${data.cases.map((source, i) => {
    const [scenario, question, options, translations, correct] = quizRows[i];
    const paras = [...source.html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(m => m[1]);
    const [scenarioTh, questionTh] = thaiQuiz[i];
    return `<div data-review-question="d5-source-${source.id}" data-review-correct="option-${correct}"><p lang="en" data-review-stem>${scenario} <strong>${question}</strong></p><p lang="th" data-review-stem-th hidden>${scenarioTh} <strong>${questionTh}</strong></p><ol>${options.map((option, n) => `<li data-review-option="option-${n}" data-review-option-th="${esc(translations[n])}">${option}</li>`).join('')}</ol><details><summary>คำตอบและเหตุผล</summary><p><strong>${options[correct]}</strong></p><p lang="th" data-review-explanation>${paras.at(-1)}</p></details></div>`;
  }).join('')}</div>`;
}

function mountFilter(host, entries, render, listen, withObjective = true, recall = false) {
  host.innerHTML = `<div class="d5-review-tools"><label>Search / ค้นหา <input type="search" data-search placeholder="English หรือ ไทย"></label>${withObjective ? '<label>Objective <select data-objective><option value="">ทั้งหมด</option>'+['5.1','5.2','5.3','5.4','5.5'].map(x=>`<option>${x}</option>`).join('')+'</select></label>' : ''}${recall ? '<label>Mode <select data-mode><option value="reference">Quick Reference</option><option value="recall">Recall Practice</option></select></label>' : ''}${button('ล้างการค้นหา','clear')}</div><p role="status" data-count></p><div data-items></div>`;
  const search = host.querySelector('[data-search]');
  const objective = host.querySelector('[data-objective]');
  const mode = host.querySelector('[data-mode]');
  const update = () => {
    const query = search.value.trim().toLocaleLowerCase();
    const filtered = entries.filter(entry => (!objective?.value || entry.group === objective.value) && (JSON.stringify(entry).toLocaleLowerCase().includes(query)));
    host.querySelector('[data-count]').textContent = `${filtered.length} / ${entries.length} รายการ`;
    host.querySelector('[data-items]').innerHTML = filtered.length ? filtered.map(entry => render(entry, mode?.value === 'recall')).join('') : '<p>ไม่พบรายการ ลองค้นคำอื่นหรือล้างตัวกรอง</p>';
  };
  listen(search, 'input', update);
  if (objective) listen(objective, 'change', update);
  if (mode) listen(mode, 'change', update);
  listen(host.querySelector('[data-choice="clear"]'), 'click', () => { search.value = ''; if (objective) objective.value = ''; update(); search.focus(); });
  update();
}

const trapGuidance = ["ดูสถานะการเข้ารหัสและสำเนากุญแจทั้งหมดก่อนเลือก CE","ดูชนิดสื่อ SSD ไม่ใช้สื่อแม่เหล็กในการบันทึกข้อมูล จึงไม่ล้างด้วย Degaussing","ดูผลกระทบจริงและความเชื่อมั่น ไม่จัดผลตรวจชนิดหนึ่งว่าร้ายแรงกว่าเสมอ","แยก Alert ที่ต้องตรวจจากเหตุที่ยืนยันและได้รับอำนาจให้จำกัดวง","แยกผู้ให้คำแนะนำ CAB จาก Change Authority ที่มีอำนาจตามนโยบาย","หาเงื่อนไขไม่ต้องรันโปรแกรมและชิ้นงาน Source/Compiled Code","ดูการเดินตามผ่านประตู แม้มีการแอบอ้างร่วมด้วย","ระบุกุญแจลงนามและกุญแจตรวจ รวมถึงความเชื่อถือของคู่กุญแจ"];

const misconceptions = [
  ['Cloud storage always requires crypto-shredding','Cloud ลบกุญแจอย่างเดียวก็พอ'],
  ['Degaussing sanitizes SSDs','ใช้สนามแม่เหล็กล้าง SSD ได้'],
  ['False negatives are always the worst result','False Negative ร้ายแรงกว่าเสมอ'],
  ['Every ransomware alert requires immediate disconnection','Alert Ransomware ทุกครั้งต้องตัดสายทันที'],
  ['CAB always approves changes','CAB อนุมัติทุกการเปลี่ยนแปลง'],
  ['SAST requires a running application','SAST ต้องรันแอป'],
  ['A badge holder may admit anyone following','เดินตามผู้มีบัตรถือว่าได้รับสิทธิ์'],
  ['Digital signatures make the document confidential','ลายมือชื่อทำให้ข้อความเป็นความลับ'],
];

function mountCases(host, listen) {
  const titles = ['A · Account Compromise','B · Legacy Server Protection','C · Firewall Configuration Drift','D · SDLC Security Testing','E · Purple Team Retesting'];
  host.innerHTML = titles.map((title, index) => `<section class="d5-integrated" data-case="${index}"><h5>${title}</h5><div data-case-body></div><details class="re-self-check"><summary>เชื่อมกับเหตุผลและขั้นตอนของกรณี</summary>${parseMarkdown(data.integrated[index].trimStart().replace(/^<summary>[\s\S]*?<\/summary>/, '').trim())}</details></section>`).join('');
  const a = host.querySelector('[data-case="0"] [data-case-body]');
  a.innerHTML = '<p>หลักฐานจำลองแบบ normalized · เลือกขอบเขตการสืบสวนก่อนตัดสินใจ</p><pre><code>10:00:00Z dc-01 account=case-user outcome=failure count=20\n10:02:00Z dc-01 account=case-user outcome=success session=S17\n10:03:00Z ws-01 session=S17 process=powershell.exe elevation=requested\n10:04:00Z fs-01 account=case-user path=finance/report.csv action=read</code></pre><div class="d5-review-tools">'+button('เชื่อมเหตุการณ์','correlate')+button('ประเมิน Incident','assess')+button('ตัดสินใจ Containment','contain')+button('พิจารณา Recovery','recover')+button('เริ่มใหม่','reset')+'</div><p data-result role="status">เริ่มจากเวลา บัญชี Session และขอบเขตหลักฐาน ผลการ Login สำเร็จยังไม่ยืนยันการยึดบัญชี</p>';
  const answers = { correlate:'บัญชีและเวลาเชื่อมเหตุได้ Session S17 โยง Login กับ Process ส่วน File Log ต้องตรวจ Session และสิทธิ์เพิ่ม', assess:'ตรวจ MFA เจ้าของบัญชี ผลยกระดับสิทธิ์ และการอนุมัติอ่านไฟล์ ก่อนยืนยัน Incident และกำหนดลำดับตามผลกระทบ', contain:'เมื่อหลักฐานและอำนาจรองรับ ให้ระงับ Session/บัญชีหรือจำกัดเครื่องที่เกี่ยวข้อง พิจารณาผลธุรกิจและเก็บหลักฐานที่จำเป็น', recover:'หลังจัดการต้นเหตุ ตรวจบัญชี กุญแจ สิทธิ์และความสมบูรณ์ของไฟล์ คืนบริการเป็นขั้นและเฝ้าดูการกลับมาของพฤติกรรม', reset:'เริ่มจากเวลา บัญชี Session และขอบเขตหลักฐาน ผลการ Login สำเร็จยังไม่ยืนยันการยึดบัญชี' };
  listen(a,'click',event=>{ const key=event.target.closest('[data-choice]')?.dataset.choice; if(answers[key])a.querySelector('[data-result]').textContent=answers[key]; });

  const b=host.querySelector('[data-case="1"] [data-case-body]');
  b.innerHTML='<p>LEGACY-01 ไม่มีแพตช์รองรับ · เปรียบเทียบผลของนโยบายการเข้าถึง</p><div class="d5-review-tools">'+button('Initial exposure','open')+button('Apply compensating controls','restricted')+'</div><div data-network></div><p data-risk role="status"></p>';
  const network = restricted => {
    b.querySelectorAll("[data-choice]").forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.choice===(restricted?"restricted":"open"))));
    b.querySelector('[data-network]').innerHTML=`<svg viewBox="0 0 280 275" role="img" aria-label="${restricted ? 'Restricted zone: firewall allows the approved application, blocks external access, and exports SIEM monitoring' : 'Initial exposure: external and approved application access share permissive rules; no added monitoring'}"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="8" y="8" width="110" height="34" rx="5"/><rect x="162" y="8" width="110" height="34" rx="5"/><rect x="25" y="80" width="230" height="132" rx="8" stroke-dasharray="5 3"/><rect x="75" y="106" width="130" height="30" rx="4"/><rect x="75" y="167" width="130" height="30" rx="4"/>${restricted ? '<path d="M63 42v29m-5-5 10 10m0-10-10 10" stroke="var(--re-viz-red)"/><path d="M217 42v22h-77v42"/>' : '<path d="M63 42v22h77v42m77-64v22h-77"/>'}<path d="M140 136v31m0 30v49"/></g><g text-anchor="middle" fill="currentColor" font-size="13"><text x="63" y="30">External</text><text x="217" y="30">Approved app</text><text x="140" y="99">${restricted?'Restricted zone':'Open zone'}</text><text x="140" y="126">${restricted?'Firewall / ACL':'Permissive rules'}</text><text x="140" y="187">LEGACY-01</text><text x="58" y="61">${restricted?'Deny ✕':'Allow'}</text><text x="225" y="61">${restricted?'App port ✓':'Allow'}</text><text x="140" y="264">${restricted?'SIEM monitoring':'No added monitoring'}</text></g></svg>`;
    b.querySelector('[data-risk]').textContent=restricted?'จำกัดโซนด้วย Firewall/ACL อนุญาตเฉพาะ App ที่ระบุและเฝ้าดูผล ช่องโหว่เดิมยังอยู่ ต้องมีเจ้าของความเสี่ยงและแผนย้ายระบบ':'ต้นทางภายนอกและภายในเข้าถึงได้กว้าง จึงเปิดรับภัยมาก';
  };
  listen(b,'click',event=>{const key=event.target.closest('[data-choice]')?.dataset.choice;if(key)network(key==='restricted');});network(false);

  const c=host.querySelector('[data-case="2"] [data-case-body]');let phase='initial';
  const config=()=>{c.innerHTML='<p>หลักฐานจำลอง · RFC-42 ยังไม่มีการอนุมัติเปิดพอร์ตทดสอบจากภายนอก</p><table><thead><tr><th>Rule</th><th>Approved</th><th>Actual</th></tr></thead><tbody><tr><td>Public test port</td><td>DENY</td><td>'+ (phase==='remediated'?'DENY ✓ Verified':'ALLOW · Drift')+'</td></tr><tr><td>Approved app</td><td>ALLOW</td><td>ALLOW</td></tr></tbody></table><div class="d5-review-tools">'+button('Audit configuration','audit')+button('Authorize and remediate','remediate')+button('Reset','reset')+'</div><p role="status">'+({initial:'ตรวจค่าปัจจุบันกับ Baseline ก่อนตัดสินใจ',audited:'พบ Drift ในกฎ Public test port ตรวจ RFC และผลกระทบก่อนแก้',remediated:'จำลองผู้มีอำนาจอนุมัติคืนค่า DENY แล้วอ่านค่าใหม่เพื่อยืนยัน ยังคงกฎ App ที่จำเป็น'}[phase])+'</p>';};
  listen(c,'click',event=>{const key=event.target.closest('[data-choice]')?.dataset.choice;if(key==='reset')phase='initial';if(key==='audit'&&phase!=='remediated')phase='audited';if(key==='remediate')phase=phase==='audited'?'remediated':phase;config();});config();

  const d=host.querySelector('[data-case="3"] [data-case-body]');
  const methods=[['Threat Modeling','ตรวจ Architecture, Assets, Trust Boundary เพื่อระบุข้อกำหนดก่อนและระหว่างออกแบบ ยังไม่พิสูจน์ implementation'],['SAST','วิเคราะห์ Source/Compiled Code ให้ตำแหน่งที่ควรแก้ เช่น Hardcoded Secret อาจเตือนผิดและไม่เห็น Runtime ทั้งหมด'],['DAST','ส่งคำขอให้แอป Staging ที่รันอยู่ ตรวจ Session และ Input ขอบเขตขึ้นกับเส้นทางและสิทธิ์ที่เข้าถึง'],['Vulnerability Scanning','ตรวจรุ่น บริการ และส่วนประกอบที่มีจุดอ่อนรู้จัก ต้องตรวจยืนยันและจัดลำดับ'],['Penetration Testing','ยืนยันผลกระทบภายในขอบเขตและ RoE ที่อนุมัติ เป็นภาพ ณ เวลาและเงื่อนไขทดสอบ']];
  d.innerHTML='<p>แต่ละวิธีตอบคนละคำถาม เลือกตามหลักฐานที่ต้องการและใช้ร่วมกันตามบริบท</p><div class="d5-review-tools">'+methods.map(([name],i)=>button(name,i)).join('')+'</div><p data-method role="status"></p>';
  const selectMethod=i=>{ d.querySelector('[data-method]').textContent=methods[i].join(' · '); d.querySelectorAll('[data-choice]').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.choice)===i))); };
  listen(d,'click',event=>{const key=event.target.closest('[data-choice]')?.dataset.choice;if(key!==undefined)selectMethod(Number(key));});selectMethod(0);

  const e=host.querySelector('[data-case="4"] [data-case-body]');let telemetry=false,logic=false,retested=false;
  const purple=()=>{e.innerHTML='<pre><code>14:00:00Z initial_event=process_creation host=ws-demo collector_received=false\nconfiguration audit_process_creation='+telemetry+' detection_rule='+logic+'\n'+(retested?'14:05:00Z retest_event=process_creation collector_received='+telemetry:'Retest delivery: not yet observed')+'</code></pre><div class="d5-review-tools">'+button('Investigate missing evidence','investigate')+button('Enable relevant logging','logging')+button('Improve detection logic','logic')+button('Retest','retest')+button('Reset','reset')+'</div><p data-purple-result role="status">'+(retested?(telemetry&&logic?'Retest produced the expected alert ✓ · ตรวจเวลาส่งและผลเทียบกิจกรรมปกติ ก่อนยอมรับ Validation':'Retest ยังไม่พบ Alert · ตรวจ Telemetry และ Logic ให้ครบ'):'ยังไม่แสดงผลตรวจสำเร็จ รอจำลอง Retest หลังเตรียมข้อมูลและ Logic')+'</p>';};
  listen(e,'click',event=>{const key=event.target.closest('[data-choice]')?.dataset.choice;if(!key)return;if(key==='logging'){telemetry=true;retested=false;}if(key==='logic'){logic=true;retested=false;}if(key==='retest')retested=true;if(key==='reset'){telemetry=false;logic=false;retested=false;}purple();if(key==='investigate')e.querySelector('[data-purple-result]').textContent='ตรวจ Endpoint แล้วพบ Process แต่ Collector ยังไม่ได้รับ Audit Process Creation จึงต้องแก้การเก็บ/ส่งข้อมูลก่อน จากนั้นประเมิน Logic แยกกัน';});purple();
  for (const interactive of [c, e]) {
    listen(interactive, 'click', event => {
      const choice = event.target.closest('[data-choice]')?.dataset.choice;
      if (choice) interactive.querySelector('[data-choice="' + choice + '"]')?.focus();
    });
  }
}

function processReferences() {
  const models = [
    ['Incident Response', ['Preparation', 'Detection and Analysis', 'Containment', 'Eradication', 'Recovery', 'Post-Incident Review'], 'loop', 'วนกลับเมื่อหลักฐานใหม่เปลี่ยนขอบเขต Containment, Analysis และ Eradication อาจคาบเกี่ยวกัน'],
    ['Patch Management', ['Identify', 'Assess', 'Test', 'Deploy', 'Verify'], 'gates', 'ผลทดสอบไม่ผ่านให้แก้หรือเลือกทางอื่นก่อน Deploy ถ้าติดตั้งล้มเหลวใช้ Rollback และยืนยันสถานะ'],
    ['Change Management', ['Request', 'Assess', 'Authorize', 'Schedule', 'Test', 'Implement', 'Review'], 'gates', 'CAB ให้คำแนะนำ Change Authority อนุมัติ อาจส่งกลับแก้หรือปฏิเสธ และมีทางอนุมัติฉุกเฉินตามนโยบาย'],
    ['Asset Lifecycle', ['Plan', 'Acquire', 'Deploy', 'Maintain ∥ Monitor', 'Dispose'], 'parallel', 'Maintain และ Monitor ทำงานต่อเนื่องร่วมกันระหว่างใช้งาน ปลดระวางพร้อมจัดการข้อมูลและปรับ Inventory'],
    ['Purple Teaming', ['Simulate', 'Observe', 'Identify gap', 'Improve', 'Retest'], 'loop', 'Retest ตรวจทั้งการส่ง Telemetry และ Logic ถ้ายังไม่ตรงเกณฑ์ให้กลับไปหาสาเหตุ แล้วทดสอบใหม่'],
  ];
  const node = (x,y,w,label) => `<rect x="${x}" y="${y}" width="${w}" height="30" rx="5" fill="none" stroke="currentColor"/><text x="${x+w/2}" y="${y+20}" text-anchor="middle" fill="currentColor" font-size="13">${label}</text>`;
  const edge = d => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
  return models.map(([name, steps, mode, note], i) => {
    let drawing;
    let height;
    if(mode === 'parallel') {
      drawing=node(40,4,200,'Plan / Acquire / Deploy')+edge('M140 34v20H65v18m75-18h75v18')+node(12,72,106,'Maintain')+node(162,72,106,'Monitor')+edge('M65 102v25h150v-25m-75 25v23')+node(70,150,140,'Dispose');height=188;
    } else if(mode === 'loop') {
      const names=i===0?['Prepare','Detect / Analyze','Contain / Eradicate','Recover / Review']:['Simulate','Observe','Find gap / Improve','Retest'];
      drawing=names.map((label,j)=>node(48,4+j*52,184,label)).join('')+edge('M140 34v22m-4-5 4 5 4-5m-4 35v22m-4-5 4 5 4-5m-4 35v22m-4-5 4 5 4-5M48 175H20V19h28m-6-4 6 4-6 4');height=200;
    } else {
      const names=i===1?['Identify / Assess','Test','Deploy','Verify']:['RFC / Assess','Authorize','Test / Implement','Review'];
      drawing=names.map((label,j)=>node(48,4+j*52,184,label)).join('')+edge('M140 34v22m-4-5 4 5 4-5m-4 35v22m-4-5 4 5 4-5m-4 35v22m-4-5 4 5 4-5M48 71H18V19h30m-6-4 6 4-6 4')+'<text x="140" y="219" text-anchor="middle" fill="currentColor" font-size="13">'+(i===1?'Failed test ↶ / Deploy failure → Rollback':'Rejected → Stop / Revise ↶')+'</text>';height=230;
    }
    return `<section class="d5-process-reference"><h5>${name}</h5><svg viewBox="0 0 280 ${height}" role="img" aria-label="${esc(name+' '+note)}">${drawing}</svg><p class="d5-process-feedback">${note}</p><details class="re-self-check"><summary>ดูรายละเอียดแบบจำลอง</summary><p>${prose(data.processes[i].text)}</p></details></section>`;
  }).join('');
}

export function mountDomain5Review(content, listen) {
  const root=content.querySelector('#domain-5-review');
  if(!root||root.dataset.learningMounted)return;
  root.dataset.learningMounted='true';
  const find=name=>root.querySelector(`[data-d5-review="${name}"]`);
  mountFilter(find('comparisons'),data.comparisons.map((x,i)=>({...x,index:i,group:groupFor(i)})),entry=>`<details class="re-self-check"><summary>${entry.group} · ${entry.term}</summary><div class="d5-comparison-parts">${distinctions[entry.index].map(([term,purpose])=>`<div><strong>${term}</strong><p>${purpose}</p></div>`).join('')}</div><p>${prose(entry.text)}</p><p class="d5-memory">คำจำ · ${distinctions[entry.index].map(x=>x[1]).join(' / ')}</p></details>`,listen);
  mountFilter(find('traps'),data.traps.map((text,i)=>({text,wrong:misconceptions[i],guidance:trapGuidance[i],group:groupFor(i)})),entry=>`<details class="re-self-check"><summary>${entry.wrong[0]}</summary><p class="d5-wrong">✕ ความเข้าใจคลาดเคลื่อน · ${entry.wrong[1]}</p><p class="d5-correct">✓ ความเข้าใจที่ถูกต้อง · ${prose(entry.text)}</p><p>แนวทำข้อสอบ · ${entry.guidance}</p></details>`,listen,false);
  find('quiz').innerHTML=quizMarkup();
  mountCases(find('integrated'),listen);
  find('processes').innerHTML=processReferences();
  mountFilter(find('cues'),data.cues.map((entry,i)=>({...entry,group:cueGroup(i)})),(entry,recall)=>recall?`<details class="re-self-check"><summary>${entry.group} · ${entry.term}</summary><p>${prose(entry.text)}</p></details>`:`<div class="d5-cue"><strong>${entry.term}</strong><span>${entry.group}</span><p>${prose(entry.text)}</p></div>`,listen,true,true);
}
