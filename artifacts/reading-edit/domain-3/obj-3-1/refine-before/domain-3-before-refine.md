<p class="reading-lead">สรุปและเรียบเรียงเนื้อหาฉบับสมบูรณ์สำหรับเตรียมสอบ ISC2 Certified in Cybersecurity (CC) ฉบับปรับปรุงปี 2026 ใน Domain 3: Identity and Access Management (IAM) Concepts — แนวคิดการบริหารตัวตนและการเข้าถึง (น้ำหนักข้อสอบ 20%) ครอบคลุมการบริหารจัดการวงจรชีวิตของตัวตนดิจิทัล (Identity Life Cycle Management: Joiner-Mover-Leaver, Provisioning, Periodic Access Review, Deprovisioning), กรอบมาตรฐานและเครื่องมืออัตลักษณ์ (NIST SP 800-63, Directory Services, IdPs), หลักการสิทธิ์ขั้นต่ำ (Principle of Least Privilege), การแบ่งแยกหน้าที่ความรับผิดชอบ (Segregation of Duties), และโมเดลการควบคุมการเข้าถึงเชิงตรรกะแบบครบวงจร (DAC, MAC, RBAC, ABAC)</p>

<section class="reading-objective-section reading-structured-objective" id="obj-3-1">

## Objective 3.1: Understand Identity Life Cycle Management

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>การบริหารจัดการตัวตนและการเข้าถึง (Identity and Access Management: IAM) เป็นรากฐานสำคัญที่สุดในการควบคุมความมั่นคงปลอดภัย:</p>

<h3 id="topic-3-1-jml-lifecycle">3.1.1 IAM Overview &amp; The JML Lifecycle: วงจรชีวิตตัวตนดิจิทัล</h3>

**IAM (Identity and Access Management)** คือนโยบาย กระบวนการ และเทคโนโลยีที่องค์กรใช้กำกับว่า **ใคร** เข้าถึง **ทรัพยากรใด** ได้ และ **ภายใต้เงื่อนไขใด** เป้าหมายคือให้ผู้ใช้ที่ถูกต้องเข้าถึงทรัพยากรที่จำเป็นได้ในเวลาที่เหมาะสม และกันผู้ไม่มีสิทธิ์ออกจากข้อมูลขององค์กร

<figure class="re-figure" style="border:0;padding:0">
<svg id="d3-iam-dimensions" viewBox="0 0 420 205" role="img" aria-label="IAM พิจารณาสามมิติร่วมกัน Who คือใคร เช่น ผู้ใช้ บัญชีบริการ โปรแกรม What คือทรัพยากรใด เช่น ระบบ แอปพลิเคชัน ข้อมูล และ Conditions คือเงื่อนไขใด เช่น บทบาท เวลา อุปกรณ์ การอนุมัติ" style="display:block;width:100%;max-width:470px;height:auto;margin:0 auto">
<g fill="none" stroke="var(--line)" stroke-width="1.5"><path d="M140 20V142M280 20V142"/></g>
<g fill="none" stroke="var(--text-dim)" stroke-width="1.5"><path d="M70 150v12h280v-12M210 162v8"/></g>
<g text-anchor="middle" fill="var(--text)">
<text x="70" y="40" font-size="20" fill="var(--re-viz-blue)">Who</text><text x="210" y="40" font-size="20" fill="var(--re-viz-blue)">What</text><text x="350" y="40" font-size="20" fill="var(--re-viz-blue)">Conditions</text>
<text x="70" y="66" font-size="16">ใคร</text><text x="210" y="66" font-size="16">ทรัพยากรใด</text><text x="350" y="66" font-size="16">เงื่อนไขใด</text>
</g>
<g text-anchor="middle" fill="var(--text-dim)" font-size="16">
<text x="70" y="96" style="font-weight:400">ผู้ใช้</text><text x="70" y="118" style="font-weight:400">บัญชีบริการ</text><text x="70" y="140" style="font-weight:400">โปรแกรม</text>
<text x="210" y="96" style="font-weight:400">ระบบ</text><text x="210" y="118" style="font-weight:400">แอปพลิเคชัน</text><text x="210" y="140" style="font-weight:400">ข้อมูล</text>
<text x="350" y="96" style="font-weight:400">บทบาท</text><text x="350" y="118" style="font-weight:400">เวลา · อุปกรณ์</text><text x="350" y="140" style="font-weight:400">การอนุมัติ</text>
</g>
<text x="210" y="192" text-anchor="middle" font-size="16" fill="var(--text)">IAM ตัดสินการเข้าถึงจากทั้งสามมิติร่วมกัน</text>
</svg>
<figcaption>ตัวอย่างในแต่ละคอลัมน์เป็นเพียงตัวอย่างประกอบ เงื่อนไขจริงกำหนดโดยนโยบายขององค์กร</figcaption>
</figure>

งานของ IAM มักสรุปเป็นห้ากิจกรรมที่เกี่ยวข้องกัน **Identity → Access → Control → Review → Remove** ลูกศรนี้เป็นภาพช่วยจำ ไม่ใช่ขั้นตอนที่ทำครั้งเดียวจบ ผลการทบทวนอาจนำไปสู่การปรับสิทธิ์ใหม่ และการถอนสิทธิ์บางส่วนเกิดได้ทุกเมื่อที่สิทธิ์หมดความจำเป็น

<ul class="re-rows">
<li><strong>Identity</strong> — สร้างและระบุตัวตนดิจิทัลที่ไม่ซ้ำกันของผู้ใช้หรือระบบ</li>
<li><strong>Access</strong> — ให้สิทธิ์ตามบทบาทและความจำเป็นของงาน (Provisioning)</li>
<li><strong>Control</strong> — บังคับใช้การยืนยันตัวตน การตรวจสิทธิ์ และหลักอย่าง Least Privilege ทุกครั้งที่มีการเข้าถึง</li>
<li><strong>Review</strong> — ทบทวนเป็นระยะว่าสิทธิ์ยังเหมาะสมกับงานปัจจุบันหรือไม่</li>
<li><strong>Remove</strong> — ถอนหรือปิดการเข้าถึงเมื่อไม่จำเป็นแล้ว (Deprovisioning)</li>
</ul>

เอกสารบางชุดเรียกภาพเดียวกันว่า Define Roles → Provisioning → Apply Access Controls → Access Review → Deprovisioning ซึ่งก็เป็นกรอบช่วยจำเช่นกัน

#### วงจร Joiner–Mover–Leaver (JML)

ในทางปฏิบัติ องค์กรติดตามตัวตนตลอดช่วงที่ผู้ใช้เกี่ยวข้องกับองค์กรผ่านโมเดล **JML** ภาพด้านล่างไม่ได้บังคับให้ทุกคนต้องผ่าน Mover บางคนย้ายงานหลายครั้ง บางคนออกจากองค์กรโดยไม่เคยย้ายเลย ส่วน Periodic Access Review เกิดได้ในทุกช่วง

<figure class="re-figure" style="border:0;padding:0">
<svg id="d3-jml-lifecycle" viewBox="0 0 420 356" role="img" aria-label="วงจร JML Joiner สร้างตัวตนและให้สิทธิ์เริ่มต้น จากนั้นตัวตนใช้งานตามบทบาทปัจจุบัน Mover เป็นวงย่อยด้านข้างที่ประเมินสิทธิ์ใหม่และเกิดซ้ำได้หลายครั้ง ตัวตนไปสู่ Leaver ได้โดยตรงแม้ไม่เคยเป็น Mover Leaver คือ Deprovisioning ถอนสิทธิ์และคืนอุปกรณ์ Periodic Access Review ครอบคลุมทุกช่วงของวงจร" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto">
<rect x="10" y="14" width="34" height="330" rx="17" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="27" y="179" transform="rotate(-90 27 179)" text-anchor="middle" font-size="16" fill="var(--re-viz-blue)">Periodic Access Review</text>
<g stroke="var(--re-viz-blue)" stroke-width="1.5" stroke-dasharray="3 3"><path d="M44 52H62M44 154H62M44 301H62"/></g>
<g fill="none" stroke-width="2"><rect x="62" y="14" width="200" height="76" rx="10" stroke="var(--re-viz-blue)"/><rect x="62" y="122" width="200" height="64" rx="10" stroke="var(--text-dim)"/><rect x="290" y="104" width="122" height="112" rx="10" stroke="var(--re-viz-amber)"/><rect x="62" y="258" width="200" height="86" rx="10" stroke="var(--re-viz-red)"/></g>
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><path d="M162 90V114M262 140H282M290 174H270M162 186V248"/></g>
<g fill="var(--text-dim)"><polygon points="156,112 162,121 168,112"/><polygon points="280,134 289,140 280,146"/><polygon points="272,168 263,174 272,180"/><polygon points="156,246 162,256 168,246"/></g>
<g text-anchor="middle" fill="var(--text)">
<text x="162" y="44" font-size="18">Joiner · เข้าใหม่</text><text x="162" y="72" font-size="16" style="font-weight:400">สร้างตัวตน · ให้สิทธิ์เริ่มต้น</text>
<text x="162" y="150" font-size="16">ใช้งานตามบทบาทปัจจุบัน</text><text x="162" y="174" font-size="16" style="font-weight:400">สิทธิ์ตามที่อนุมัติ</text>
<text x="351" y="132" font-size="18">Mover</text><text x="351" y="156" font-size="16" style="font-weight:400">ย้ายงาน · เลื่อน</text><text x="351" y="180" font-size="16" style="font-weight:400">ประเมินสิทธิ์ใหม่</text><text x="351" y="204" font-size="16" fill="var(--re-viz-amber)">เกิดซ้ำได้</text>
<text x="162" y="288" font-size="18">Leaver · พ้นสภาพ</text><text x="162" y="312" font-size="16" style="font-weight:400">Deprovisioning</text><text x="162" y="334" font-size="16" style="font-weight:400">ถอนสิทธิ์ · คืนอุปกรณ์</text>
</g>
<text x="174" y="232" font-size="16" fill="var(--text-dim)" style="font-weight:400">ออกได้แม้ไม่เคยเป็น Mover</text>
</svg>
<figcaption>Mover เป็นวงย่อยที่เกิดซ้ำได้หรือไม่เกิดเลย เส้นประด้านซ้ายแทน Periodic Access Review ที่เกิดได้ทุกช่วงของวงจร ไม่ใช่ขั้นตอนท้ายสุด</figcaption>
</figure>

| ช่วงและเหตุการณ์ | สิ่งที่ IAM ต้องทำ | ถ้าทำไม่ดี |
|---|---|---|
| **Joiner**<br>พนักงานใหม่เริ่มงาน | สร้างตัวตนดิจิทัล (Identity Creation) และให้สิทธิ์เริ่มต้นตามบทบาท (**Provisioning**) หลังกำหนดบทบาทและหน้าที่ชัดเจนแล้ว | ได้สิทธิ์เกินงานตั้งแต่วันแรก |
| **Mover**<br>ย้ายแผนก เปลี่ยนตำแหน่ง หรือเลื่อนตำแหน่ง | ประเมินหน้าที่ใหม่ ให้สิทธิ์ที่งานใหม่ต้องใช้ และถอนสิทธิ์เดิมที่หมดความจำเป็น | **Privilege Accumulation** หรือ **Privilege Creep** สิทธิ์เก่าค้างสะสม |
| **Leaver**<br>ลาออก ถูกเลิกจ้าง หรือสัญญาสิ้นสุด | ถอนการเข้าถึงตามเวลาที่ได้รับอนุมัติ (**Deprovisioning**) เช่น Disable Account เพิกถอนสิทธิ์ และเรียกคืนอุปกรณ์ | อดีตพนักงานยังเข้าระบบได้ |

สำหรับ Leaver การเก็บหรือลบบัญชีและหลักฐานการตรวจสอบ (Audit Trail) ทำตามนโยบายการเก็บรักษาและข้อกำหนดที่เกี่ยวข้อง การ Disable บัญชีไม่ได้รับประกันว่า Log ทุกระบบถูกเก็บไว้เอง รายละเอียดอยู่ในหัวข้อ 3.1.5

**จุดเริ่มต้นของ IAM ที่ข้อสอบชอบถาม:** ถ้ายังไม่รู้ว่างานต้องใช้สิทธิ์อะไร อย่าเพิ่ง **Grant Access** ให้ **Define Roles and Responsibilities** ก่อน การกำหนดบทบาทเป็นงานคนละขั้นกับการให้สิทธิ์ บทบาทบอกว่าคนนั้นทำหน้าที่อะไร ส่วนการให้สิทธิ์คือการเปิดการเข้าถึงจริงตามบทบาทที่อนุมัติแล้ว

<section class="re-example">
<h4>ตัวอย่าง Mover: สมคิดย้ายจาก Finance ไป Helpdesk</h4>
<p>สมมติว่า <strong>นโยบายตัวอย่าง</strong> (Illustrative policy) ขององค์กรนี้ให้ Helpdesk รีเซ็ตรหัสผ่านของผู้ใช้ทั่วไปได้ แต่ไม่ให้เป็น Domain Administrator และไม่ให้อนุมัติจ่ายเงินใน ERP เมื่อสมคิดย้ายงาน ผู้ดูแลต้องพิจารณาสิทธิ์ทีละรายการ ไม่ใช่เพิ่มสิทธิ์ใหม่ทับของเดิม</p>
<div class="re-before-after">
<div class="re-compare-item">
<p><strong>ก่อนย้าย · Finance</strong></p>
<ul class="re-rows">
<li>สิทธิ์ส่วนกลางที่ทุกคนใช้ <span class="re-status is-allowed">มีอยู่</span></li>
<li>อนุมัติจ่ายเงินใน ERP <span class="re-status is-allowed">มีอยู่</span></li>
</ul>
</div>
<div class="re-compare-item">
<p><strong>หลังย้าย · Helpdesk</strong></p>
<ul class="re-rows">
<li>สิทธิ์ส่วนกลางที่ยังมีเหตุผลรองรับ <span class="re-status is-allowed">คงไว้</span></li>
<li>อนุมัติจ่ายเงินใน ERP <span class="re-status is-revoked">ถอนแล้ว · ล้าสมัย</span></li>
<li>รีเซ็ตรหัสผ่านผู้ใช้ทั่วไป <span class="re-status is-allowed">ได้รับใหม่ · อนุมัติแล้ว</span></li>
<li>Domain Administrator <span class="re-status is-denied">ไม่อนุมัติ</span></li>
</ul>
</div>
</div>
<p>หลังเปลี่ยนสิทธิ์ ต้องตรวจสิทธิ์ที่มีผลจริง (Effective Access) ว่าตรงกับตารางขวา ลำดับว่าจะถอนก่อนหรือให้ก่อนเป็นไปตามนโยบายและการอนุมัติขององค์กร</p>
<p class="re-takeaway"><strong>ข้อควรระวัง</strong> การถือหลายสิทธิ์พร้อมกันไม่ได้พิสูจน์ว่าละเมิด Segregation of Duties (SoD) โดยอัตโนมัติ สิทธิ์อนุมัติจ่ายเงินในกรณีนี้ผิดเพราะงานใหม่ไม่ต้องใช้และนโยบายตัวอย่างห้ามไว้</p>
</section>

<h3 id="topic-3-1-roles-definition">3.1.2 Roles Definition &amp; Permission Alignment: การกำหนดบทบาทหน้าที่</h3>

ก่อนให้สิทธิ์ องค์กรควรกำหนด **Roles and Responsibilities** ให้ชัด บทบาทเปรียบเหมือน “หมวก” ที่พนักงานสวม ถ้าองค์กรมี Network Administrator ห้าคน ก็กำหนดสิทธิ์ไว้ที่บทบาท Network Administrator ครั้งเดียว แล้วมอบบทบาทนั้นให้แต่ละคน แทนการไล่ตั้งสิทธิ์ทีละคน วิธีนี้บริหารง่ายกว่าและลดความผิดพลาด

คำสามคำนี้ใช้คู่กันบ่อยแต่หมายถึงคนละสิ่ง:

| คำ | ความหมาย | ตัวอย่าง |
|---|---|---|
| **Role (บทบาท)** | หน้าที่หรือตำแหน่งงานที่องค์กรมอบหมาย | HR Manager, Database Administrator, Security Analyst |
| **Permission (สิทธิ์การกระทำ)** | การกระทำเฉพาะที่อนุญาตต่อวัตถุหรือระบบ | Read, Write, Modify, Delete, Execute |
| **Access (การเข้าถึง)** | ความสามารถที่จะเข้าใช้ระบบ แอปพลิเคชัน หรือข้อมูลตามสิทธิ์ที่ได้รับ | เปิด SIEM Dashboard ได้ |

<figure class="re-figure" style="border:0;padding:0">
<svg id="d3-role-alignment" viewBox="0 0 420 300" role="img" aria-label="Role Security Analyst ทำหน้าที่เฝ้าระวังภัยและวิเคราะห์ล็อก จึงต้องใช้การเข้าถึงแบบอ่านอย่างเดียวกับ Security Logs SIEM Dashboard และ EDR Alerts" style="display:block;width:100%;max-width:460px;height:auto;margin:0 auto">
<g fill="none" stroke-width="2"><rect x="30" y="8" width="360" height="72" rx="10" stroke="var(--re-viz-blue)"/><rect x="30" y="108" width="360" height="70" rx="10" stroke="var(--text-dim)"/><rect x="30" y="206" width="360" height="88" rx="10" stroke="var(--re-viz-green)"/></g>
<g stroke="var(--text-dim)" stroke-width="2"><path d="M210 80V100M210 178V198"/></g>
<g fill="var(--text-dim)"><polygon points="204,98 210,107 216,98"/><polygon points="204,196 210,205 216,196"/></g>
<g text-anchor="middle" fill="var(--text)">
<text x="210" y="38" font-size="18">Role · Security Analyst</text><text x="210" y="64" font-size="16" style="font-weight:400">บทบาทที่องค์กรกำหนด</text>
<text x="210" y="136" font-size="18">Job Function</text><text x="210" y="162" font-size="16" style="font-weight:400">เฝ้าระวังภัยและวิเคราะห์ล็อก</text>
<text x="210" y="234" font-size="18">Required Access</text><text x="210" y="258" font-size="16" style="font-weight:400">Read-only · Security Logs</text><text x="210" y="280" font-size="16" style="font-weight:400">SIEM Dashboard · EDR Alerts</text>
</g>
<g font-size="16" fill="var(--text-dim)" style="font-weight:400"><text x="222" y="96" style="font-weight:400">ทำหน้าที่</text><text x="222" y="194" style="font-weight:400">จึงต้องใช้</text></g>
</svg>
<figcaption>Role → Job Function → Required Access สิทธิ์ที่ได้ต้องสะท้อนหน้าที่งานจริงเท่านั้น</figcaption>
</figure>

ตารางนี้จับคู่บทบาทตัวอย่างกับงานหลักและสิทธิ์ที่จำเป็น บรรทัดสุดท้ายในแต่ละช่องคือสิทธิ์ที่ **ไม่ควรได้มาโดยอัตโนมัติ** เพียงเพราะถือบทบาทนั้น การกำหนดจริงขึ้นกับนโยบายและโครงสร้างงานขององค์กร

| บทบาท (Role) | งานหลัก (Primary Job Function) | สิทธิ์ที่จำเป็น (Required Access and Permissions) |
|---|---|---|
| **HR Manager** | จัดการข้อมูลบุคลากรและเงินเดือน | Read/Write ระบบ HRIS ข้อมูลประวัติพนักงาน และเอกสารสัญญาจ้าง<br>ไม่ควรได้: Network Admin |
| **Network Administrator** | ดูแลระบบเครือข่ายและเราเตอร์ | Configure อุปกรณ์ Network, Switches, Firewalls และ VPN Gateways<br>ไม่ควรได้: อนุมัติจ่ายเงินเดือน (Payroll approval) |
| **Database Administrator (DBA)** | จัดการฐานข้อมูลและโครงสร้างข้อมูล | จัดการ Database Instances, Schema, Backup/Restore และ User DB Privileges<br>ไม่ควรได้: เปิดไฟล์ HR ทุกไฟล์โดยไม่มีเหตุผลทางงาน |
| **Security Analyst** | เฝ้าระวังภัยคุกคามและวิเคราะห์ล็อก | Read-only สำหรับ Security Logs, SIEM Dashboard และ EDR Alerts<br>ไม่ควรได้: อำนาจอนุมัติทางการเงินเต็มรูปแบบ |
| **Finance Employee** | บันทึกและตรวจสอบธุรกรรมการเงิน | บันทึกใบเสร็จและใบแจ้งหนี้ในระบบ ERP / Accounting System **โดยไม่มีสิทธิ์อนุมัติการจ่ายเงินของตนเอง**<br>ไม่ควรได้: Administrative access ของอุปกรณ์เครือข่าย |

ตัวอย่าง Finance Employee สรุปหลักนี้ได้ดี พนักงานการเงินต้องใช้ระบบบัญชีจึงได้สิทธิ์ระบบบัญชี แต่ “หมวก” การเงินไม่มีสิทธิ์ดูแลอุปกรณ์เครือข่ายติดมาด้วย

<h3 id="topic-3-1-provisioning">3.1.3 Identity Provisioning: ตัวอย่างกิจกรรม 6 ส่วนในการจัดสรรสิทธิ์</h3>

**Provisioning** คือกระบวนการสร้างตัวตนดิจิทัลและจัดสรรการเข้าถึงที่ผู้ใช้ต้องใช้เพื่อเริ่มทำงาน จำสั้น ๆ ว่า **Provisioning = Create Identity + Grant Required Access**

ก่อนให้สิทธิ์ใด ๆ ต้องมีสามอย่างครบ คือ ข้อมูลหน้าที่งานที่ตรวจสอบแล้ว ความจำเป็นทางธุรกิจ และการอนุมัติจากผู้มีอำนาจตามนโยบาย ข้อมูลตำแหน่งจาก HR ช่วยบอกว่าคนนี้ควรได้บทบาทใด แต่ผู้อนุมัติสิทธิ์ของแต่ละระบบคือผู้ที่นโยบายกำหนด เช่น หัวหน้างานหรือเจ้าของระบบ ไม่ใช่ว่า HR อนุมัติสิทธิ์ทุกระบบเสมอ

กิจกรรมหกส่วนด้านล่างเป็นตัวอย่างของสิ่งที่ Provisioning อาจรวมไว้ จัดกลุ่มตามสองครึ่งของนิยาม **ไม่ใช่ลำดับมาตรฐานที่ต้องทำตามเลข** แต่ละองค์กรและแต่ละระบบอาจทำพร้อมกันหรือคนละลำดับ

<div class="re-compare">
<div class="re-compare-item">
<p><strong>สร้างตัวตน · Create Identity</strong></p>
<ul class="re-rows">
<li><strong>Creating User Account</strong> — สร้างบัญชีในระบบระบุตัวตนกลาง เช่น Active Directory หรือ Cloud Identity</li>
<li><strong>Assigning Unique Identity</strong> — กำหนดรหัสหรือชื่อผู้ใช้ที่ไม่ซ้ำใคร เพื่อระบุตัวตนและติดตามความรับผิดชอบ (Accountability)</li>
<li><strong>Issuing Authentication Credentials</strong> — ออกสิ่งที่ใช้ยืนยันตัวตน เช่น รหัสผ่านเริ่มต้น บัตร Smart Card (CAC / PIV) การลงทะเบียนโทเค็น MFA หรือไบโอเมตริกซ์</li>
</ul>
</div>
<div class="re-compare-item">
<p><strong>ให้สิทธิ์ที่จำเป็น · Grant Required Access</strong></p>
<ul class="re-rows">
<li><strong>Assigning Roles</strong> — ผูกบัญชีกับบทบาทตามข้อมูลตำแหน่งที่ตรวจสอบแล้ว</li>
<li><strong>Granting Permissions</strong> — ให้สิทธิ์อ่าน เขียน หรือแก้ไขตามบทบาท ซึ่งหลายระบบติดมากับบทบาทโดยอัตโนมัติ</li>
<li><strong>Providing Application Access</strong> — เปิดให้ใช้ระบบงานที่จำเป็น เช่น ERP, CRM, Email หรือสิทธิ์อ่านอย่างเดียวในพอร์ทัล HR เพื่อดูการลงเวลาของตนเอง</li>
</ul>
</div>
</div>

#### ระเบียนตัวตนหลัง Provisioning

ระเบียนด้านล่างเป็น **ข้อมูลสังเคราะห์ (Synthetic)** ที่แต่งขึ้นเพื่อการสอน ไม่ใช่ schema ของ Active Directory หรือผลิตภัณฑ์ใด และไม่มีรหัสผ่านหรือความลับจริง ลองสังเกตว่าตัวตน บทบาท สิทธิ์ แอปพลิเคชัน และ Credential อยู่คนละฟิลด์

<p><strong>Identity record · Synthetic fixture · JSON</strong></p>
<div class="re-raw-log" role="region" aria-label="ระเบียนตัวตนสังเคราะห์ของพนักงาน Finance ใหม่ในรูปแบบ JSON" tabindex="0">

```json
{
  "identityId": "ID-20431",
  "username": "napat.s@corp.example",
  "status": "active",
  "jobInfo": { "department": "Finance", "title": "Finance Employee", "source": "HR record (verified)" },
  "roles": ["Finance_Employee"],
  "permissions": ["erp:invoice.create", "erp:receipt.record"],
  "applications": ["ERP", "Email", "HR-Portal (read-only)"],
  "credentials": [
    { "type": "password", "state": "temporary-change-at-first-sign-in" },
    { "type": "authenticator-app", "state": "enrolled" }
  ],
  "approvals": [
    { "grant": "Finance_Employee", "approvedBy": "finance.manager@corp.example" }
  ]
}
```

</div>

- `identityId` และ `username` คือ **Unique Identity** ที่ใช้ผูกการกระทำกับบุคคล
- `jobInfo` มาจากข้อมูล HR ที่ตรวจสอบแล้ว แต่ `approvals` แสดงว่าผู้อนุมัติสิทธิ์คือหัวหน้าฝ่ายการเงิน
- `permissions` ไม่มี `erp:payment.approve` สอดคล้องกับข้อห้ามอนุมัติจ่ายเงินของตนเอง
- `credentials` บอกสถานะของวิธียืนยันตัวตน ไม่ใช่ตัวรหัสผ่าน

ระเบียนนี้บอกได้ว่าระบบจัดสรรอะไรไว้ แต่ไม่ได้พิสูจน์ว่าผู้ใช้ใช้สิทธิ์เหล่านั้นจริง หรือสิทธิ์ยังเหมาะสมในอีกหลายเดือนข้างหน้า ซึ่งเป็นงานของ Access Review

#### Smart Card เป็น Credential ประเภทหนึ่ง

<figure class="reading-figure" style="max-width: 680px; margin: 18px auto;">
  <div class="reading-figure-img-wrap" style="aspect-ratio: 16/9; max-height: 320px;">
    <img src="assets/images/reading/piv-smart-card-features.jpg" alt="U.S. Personal Identity Verification (PIV) Smart Card showing integrated circuit microchip contact pad and physical security features" class="reading-figure-img" width="1017" height="1013" loading="lazy">
  </div>
  <figcaption class="reading-figcaption">
    <span class="reading-figure-badge badge-have">Something You Have · Cryptographic Smart Card</span>
    <strong>บัตร Personal Identity Verification (PIV / CAC Smart Card):</strong> แผ่นสัมผัสโลหะสีทองคือไมโครชิป (Integrated Circuit Chip) ที่เก็บ Private Key และ Digital Certificate ชิปออกแบบให้ใช้กุญแจภายในขอบเขตที่ป้องกันไว้ตามการตั้งค่า แต่ไม่ใช่หลักประกันว่าดึงกุญแจออกไม่ได้ในทุกสถานการณ์ ระดับการป้องกันขึ้นกับการออกแบบและการใช้งานจริง / A hardware token is designed to protect configured keys; protection is implementation-dependent.
    <span class="reading-figure-attr">ภาพ: U.S. Government Accountability Office (GAO Report GAO-11-751) / Public Domain</span>
  </figcaption>
</figure>

<h3 id="topic-3-1-access-review">3.1.4 Access Review &amp; 6 Core Audit Findings: การทบทวนสิทธิ์เป็นระยะ</h3>

สิทธิ์ที่เคยถูกต้องในวันที่อนุมัติอาจไม่ถูกต้องอีกต่อไป คนย้ายงาน โครงการจบ ผู้รับเหมาหมดสัญญา หรือมีคนลืมถอนสิทธิ์เก่า องค์กรจึงทำ **Periodic Access Review** คือการตรวจเป็นระยะว่าสิทธิ์ของแต่ละคนยังเหมาะสมและจำเป็นอยู่หรือไม่ ผู้ร่วมตรวจได้แก่ ผู้จัดการสายงาน (Line Managers) เจ้าของข้อมูล (Data Owners) เจ้าของระบบ (System Owners) หรือผู้มีอำนาจตามที่นโยบายกำหนด

การทบทวนมักพบข้อบกพร่องหกแบบ ซึ่งไม่ได้แยกขาดจากกัน บัญชีเดียวอาจเข้าหลายข้อพร้อมกัน เช่น สิทธิ์ที่ค้างจากการย้ายงานเป็นทั้ง Role Change, Privilege Accumulation และ Excessive Permission

| ข้อค้นพบ | ความหมาย | ตัวอย่างและการตอบสนอง |
|---|---|---|
| **Excessive Permissions** | สิทธิ์มากกว่าที่งานต้องใช้ | Analyst มีสิทธิ์ลบ Log ทั้งที่งานต้องอ่านอย่างเดียว · ลดสิทธิ์ |
| **Unused Accounts** | บัญชีที่ไม่ได้ล็อกอินนานแต่ยังเปิดอยู่ | เกิน 90 วันภายใต้นโยบายสมมติ เกณฑ์จริงกำหนดตามบริบทและนโยบายองค์กร · ตรวจแล้วปิดหรือลบตามนโยบาย |
| **Inappropriate Access** | สิทธิ์เข้าระบบที่ไม่เกี่ยวกับสายงานของตน | Network Administrator เข้าฐานข้อมูลได้ · ถอนหรือปรับสิทธิ์ |
| **Role Changes** | ย้ายตำแหน่งแล้ว แต่สิทธิ์ยังไม่ถูกปรับ | วิศวกรเลื่อนเป็นผู้จัดการแต่ยังมีสิทธิ์งานวิศวกรรมเดิม · Reconcile บทบาทกับสิทธิ์ |
| **Privilege Accumulation / Privilege Creep** | สิทธิ์เก่าสะสมจากหลายตำแหน่งเพราะไม่ถอนส่วนที่เลิกใช้ | ย้ายมาสามแผนก ถือสิทธิ์ของทั้งสามแผนก · ถอนสิทธิ์เก่าที่ไม่จำเป็น |
| **Orphaned Accounts** | บัญชีที่ไม่มีเจ้าของหรือผู้รับผิดชอบที่เหมาะสม | บัญชีของผู้ลาออกที่ยังไม่ถูกระงับ หรือบัญชีที่หาผู้รับผิดชอบไม่ได้ · ระบุเจ้าของหรือยกเลิก |

แยก **Unused** กับ **Orphaned** ให้ออก บัญชีที่ไม่ได้ใช้งานอาจยังมีเจ้าของชัดเจน ส่วนบัญชีที่ยังมีการใช้งานล่าสุดก็อาจเป็น Orphaned ได้ ถ้าหาผู้รับผิดชอบที่มีอำนาจไม่ได้ เพราะกิจกรรมบนบัญชี (Activity) ไม่ได้ยืนยันความเป็นเจ้าของ (Ownership) / Activity alone does not establish ownership.

#### จากการตรวจพบสู่การแก้ไข

การทบทวนที่ได้ผลไม่จบที่การเซ็นรับทราบ ต้องเดินครบสี่ขั้นตามลำดับนี้ ตัวอย่างคลาสสิกในบทเรียนคือพนักงานที่ย้ายจาก Finance ไป IT มาหกเดือนแล้ว แต่ยังเปิด Financial Reporting System ได้ ทั้งที่นโยบายของงาน IT นี้ไม่ต้องใช้รายงานการเงิน

<ol class="re-steps">
<li class="re-step"><strong>Review</strong> — เทียบสิทธิ์ที่มีจริงกับหน้าที่ปัจจุบัน พบว่ายังอ่านรายงาน Finance ได้</li>
<li class="re-step"><strong>Authorized Decision</strong> — ผู้มีอำนาจตามนโยบายตัดสินให้ถอนสิทธิ์นั้น</li>
<li class="re-step"><strong>Apply</strong> — ถอนเฉพาะสิทธิ์ที่อนุมัติให้ถอน</li>
<li class="re-step"><strong>Verify</strong> — ตรวจว่าเปิดรายงาน Finance <span class="re-status is-denied">ไม่ได้แล้ว</span> และงาน IT ที่ยังอนุมัติไว้ <span class="re-status is-allowed">ยังทำได้</span></li>
</ol>

#### กรณีศึกษา: กานต์ย้ายจาก Finance Officer ไปเป็น Internal Auditor

<p>กานต์เริ่มงานเป็นเจ้าหน้าที่การเงิน (Finance Officer) มีสิทธิ์ในระบบ SAP บัญชีเจ้าหนี้ (Accounts Payable) รวมถึงอนุมัติใบจ่ายเงิน สามปีต่อมาเธอสอบย้ายภายในเป็นเจ้าหน้าที่ตรวจสอบภายใน (Internal Auditor) ฝ่าย IT ทำ Provisioning สิทธิ์ใหม่ให้ คืออ่านล็อกระบบและเข้าถึงรายงานตรวจสอบของทุกแผนก แต่ผู้จัดการการเงินคนเดิมไม่ได้แจ้งให้ถอนสิทธิ์เก่า และฝ่าย IT ก็ไม่ได้ตรวจสิทธิ์เดิมที่มีอยู่</p>
<figure class="re-figure" style="border:0;padding:0">
<svg id="d3-kant-privilege-timeline" viewBox="0 0 420 456" role="img" aria-label="ไทม์ไลน์สิทธิ์ของกานต์ ขั้นหนึ่ง Finance Officer มีสิทธิ์อนุมัติจ่ายเงินใน SAP ขั้นสอง ย้ายเป็น Internal Auditor ได้สิทธิ์อ่านล็อกและรายงานตรวจสอบใหม่ แต่สิทธิ์อนุมัติจ่ายเงินไม่ถูกถอน ขั้นสาม เกิด SoD conflict ตามนโยบายนี้ ขั้นสี่ Quarterly Access Review เทียบสิทธิ์จริงกับงานปัจจุบัน ขั้นห้า ถอนสิทธิ์อนุมัติจ่ายเงินตามคำตัดสินแล้วตรวจผล การอนุมัติจ่ายเงินถูกปฏิเสธ ส่วนการอ่านล็อกและรายงานยังใช้ได้" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto">
<path d="M22 24V440" stroke="var(--line)" stroke-width="2"/>
<g stroke-width="2"><circle cx="22" cy="25" r="7" fill="var(--re-viz-blue)" stroke="var(--re-viz-blue)"/><circle cx="22" cy="105" r="7" fill="var(--re-viz-blue)" stroke="var(--re-viz-blue)"/><circle cx="22" cy="225" r="7" fill="var(--re-viz-amber)" stroke="var(--re-viz-amber)"/><circle cx="22" cy="289" r="7" fill="var(--re-viz-blue)" stroke="var(--re-viz-blue)"/><circle cx="22" cy="357" r="7" fill="var(--re-viz-green)" stroke="var(--re-viz-green)"/></g>
<g fill="none" stroke-width="2"><rect x="44" y="42" width="250" height="32" rx="6" stroke="var(--re-viz-green)"/><rect x="44" y="122" width="250" height="32" rx="6" stroke="var(--re-viz-green)"/><rect x="44" y="162" width="250" height="32" rx="6" stroke="var(--re-viz-amber)" stroke-dasharray="6 4"/><rect x="44" y="374" width="250" height="32" rx="6" stroke="var(--re-viz-red)" stroke-dasharray="2 3"/><rect x="44" y="414" width="250" height="32" rx="6" stroke="var(--re-viz-green)"/></g>
<path d="M56 390H282" stroke="var(--re-viz-red)" stroke-width="1.5"/>
<g fill="var(--text)" font-size="17"><text x="44" y="31">1 · Finance Officer</text><text x="44" y="111">2 · ย้ายเป็น Internal Auditor</text><text x="44" y="231" fill="var(--re-viz-amber)">3 · SoD conflict ตามนโยบายนี้</text><text x="44" y="295">4 · Quarterly Access Review</text><text x="44" y="363">5 · ถอนตามคำตัดสิน แล้วตรวจผล</text></g>
<g fill="var(--text)" font-size="16"><text x="56" y="63" style="font-weight:400">อนุมัติจ่ายเงิน · SAP AP</text><text x="56" y="143" style="font-weight:400">อ่านล็อก · รายงานตรวจสอบ</text><text x="56" y="183" style="font-weight:400">อนุมัติจ่ายเงิน · SAP AP</text><text x="56" y="395" style="font-weight:400">อนุมัติจ่ายเงิน · SAP AP</text><text x="56" y="435" style="font-weight:400">อ่านล็อก · รายงานตรวจสอบ</text></g>
<g font-size="16"><text x="304" y="63" fill="var(--re-viz-green)">ใช้งาน</text><text x="304" y="143" fill="var(--re-viz-green)">ได้รับใหม่</text><text x="304" y="183" fill="var(--re-viz-amber)">ไม่ถูกถอน</text><text x="304" y="395" fill="var(--re-viz-red)">ถูกปฏิเสธ</text><text x="304" y="435" fill="var(--re-viz-green)">ยังใช้ได้</text></g>
<g fill="var(--text-dim)" font-size="16"><text x="44" y="255" style="font-weight:400">คนเดียวอนุมัติจ่ายเงินและตรวจงานนั้นได้</text><text x="44" y="319" style="font-weight:400">เทียบสิทธิ์จริงกับ Job Function ปัจจุบัน</text></g>
</svg>
<figcaption>เส้นประสีเหลืองคือสิทธิ์เก่าที่ค้างอยู่ เส้นขีดฆ่าสีแดงคือสิทธิ์ที่ถอนแล้ว สถานะเขียนกำกับเป็นข้อความทุกแถว</figcaption>
</figure>
<p><strong>ทำไมเป็นปัญหา:</strong> กานต์ถือทั้งสิทธิ์อนุมัติจ่ายเงินของฝ่ายการเงินเดิมและสิทธิ์ตรวจสอบของฝ่ายตรวจสอบภายในพร้อมกัน ภายใต้นโยบายขององค์กรนี้ถือว่าขัดหลัก <strong>Segregation of Duties (SoD)</strong> อย่างร้ายแรง เพราะคนที่อนุมัติการจ่ายเงินไม่ควรเป็นคนตรวจงานนั้นเอง</p>
<p><strong>ตรวจพบอย่างไร:</strong> ในรอบ Quarterly Access Review เจ้าของระบบและผู้จัดการฝ่ายตรวจสอบเทียบสิทธิ์จริงกับ Job Function ปัจจุบัน ระบบ Identity Governance แจ้งเตือน SoD conflict และระบุว่าบัญชีมี Excessive Permissions จากบทบาทเดิมที่เลิกใช้แล้ว (Obsolete Permissions)</p>
<p><strong>แก้ไขอย่างไร:</strong> หลังผู้มีอำนาจตัดสิน ฝ่ายความปลอดภัยถอนสิทธิ์อนุมัติจ่ายเงินในระบบบัญชีทั้งหมดทันที แล้วตรวจว่าสิทธิ์ตรวจสอบที่อนุมัติไว้ยังใช้ได้ องค์กรยังกำหนดให้การเปลี่ยนบทบาทครั้งต่อไปต้องตรวจสิทธิ์ที่ยังจำเป็น ถอนสิทธิ์ที่เลิกใช้หรือขัดนโยบาย และตรวจผลตามลำดับที่อนุมัติ เพื่อกัน Privilege Creep ซ้ำ</p>

หลักฐานด้านล่างเป็น **Synthetic fixture** ในรูปแบบ JSON Lines หนึ่งบรรทัดต่อหนึ่งเหตุการณ์ (เลื่อนในกรอบไปทางขวาเพื่ออ่านจนจบบรรทัด) แสดงเฉพาะการถอนสิทธิ์และการตรวจผลในกรณีของกานต์ ชื่อบัญชีและโดเมนเป็นข้อมูลสมมติ

<p><strong>Identity governance audit log · Synthetic fixture · JSON Lines · UTC</strong></p>
<div class="re-raw-log" role="region" aria-label="ล็อกสังเคราะห์ของการทบทวน ถอน และตรวจผลสิทธิ์อนุมัติจ่ายเงินของกานต์" tabindex="0">
<pre class="reading-code-block" style="white-space:pre;overflow-wrap:normal"><code class="language-text" style="white-space:pre;overflow-wrap:normal">{"ts":"2026-04-01T02:10:00Z","event":"access_review.finding","subject":"kant@corp.example","entitlement":"SAP_AP_PaymentApprover","current_role":"Internal_Auditor","finding":"OBSOLETE_PERMISSION","sod_rule":"PAYMENT_APPROVE_vs_AUDIT","reviewer":"audit.manager@corp.example","request_id":"rv-7731"}&#10;{"ts":"2026-04-01T03:42:10Z","event":"access_review.decision","subject":"kant@corp.example","entitlement":"SAP_AP_PaymentApprover","decision":"REVOKE","approved_by":"sap.owner@corp.example","request_id":"rv-7731"}&#10;{"ts":"2026-04-01T03:45:02Z","event":"entitlement.removed","subject":"kant@corp.example","entitlement":"SAP_AP_PaymentApprover","actor":"iga-connector","outcome":"SUCCESS","request_id":"rv-7731"}&#10;{"ts":"2026-04-01T04:05:19Z","event":"access.check","subject":"kant@corp.example","action":"payment.approve","resource":"SAP_AP","outcome":"DENIED","request_id":"rv-7731-verify-1"}&#10;{"ts":"2026-04-01T04:06:03Z","event":"access.check","subject":"kant@corp.example","action":"audit_report.read","resource":"Audit_Portal","outcome":"ALLOWED","request_id":"rv-7731-verify-2"}</code></pre>
</div>

| ฟิลด์ที่ควรอ่าน | ความหมายในเหตุการณ์นี้ |
|---|---|
| `event` | ลำดับ finding → decision → removed → access.check ตรงกับ Review → Decision → Apply → Verify |
| `approved_by` | ผู้อนุมัติการถอนคือเจ้าของระบบ SAP ไม่ใช่ตัวระบบอัตโนมัติ |
| `outcome` | `DENIED` สำหรับอนุมัติจ่ายเงิน และ `ALLOWED` สำหรับอ่านรายงานตรวจสอบ |
| `request_id` | ทุกบรรทัดขึ้นต้นด้วย `rv-7731` จึงโยงกลับไปยังรอบทบทวนเดียวกัน |

ล็อกนี้พิสูจน์ได้ว่าสิทธิ์ `SAP_AP_PaymentApprover` ถูกถอนและการทดสอบ ณ เวลานั้นได้ผลตามคาด แต่ไม่ได้พิสูจน์ว่าไม่มีสิทธิ์เดียวกันค้างอยู่ในระบบอื่นหรือ Session เดิม และไม่ได้พิสูจน์ว่าการตัดสินใจทบทวนถูกต้อง ต้องอาศัยหลักฐานส่วนอื่นประกอบ

<p class="re-takeaway"><strong>สิ่งที่ควรจำ</strong> ช่วง Mover เสี่ยงต่อ Privilege Creep มากที่สุด Periodic Access Review เป็นกลไกที่ตรวจจับสิทธิ์ส่วนเกิน ส่วน Least Privilege เป็นเกณฑ์ที่ใช้ตัดสินว่าสิทธิ์ใดเกิน ทั้งสองจึงทำงานคู่กันเพื่อตัดสิทธิ์ก่อนนำไปสู่การทุจริตหรือช่องโหว่</p>

<h3 id="topic-3-1-deprovisioning">3.1.5 Deprovisioning: Triggers &amp; Revocation Practices</h3>

**Deprovisioning** คือการถอน (Remove) หรือปิด (Disable) การเข้าถึงที่ไม่มีเหตุผลรองรับอีกต่อไป เป็นคู่ตรงข้ามของ Provisioning ฝั่งหนึ่ง Create / Grant อีกฝั่ง Remove / Disable และ **ไม่ได้แปลว่าต้องลบบัญชีทิ้งเสมอ**

| เหตุกระตุ้น (Trigger) | สถานการณ์ | ขอบเขตการถอน |
|---|---|---|
| **Termination** | ถูกเลิกจ้างหรือให้ออก | ถอนทั้งหมดและระงับทันทีตามเวลาที่อนุมัติ เพื่อลด Insider Threat |
| **Resignation** | ลาออกตามความสมัครใจ | ถอนทั้งหมดเมื่อถึงวันสิ้นสุดการจ้าง (Offboarding เต็มรูปแบบ) |
| **Role Change** | ย้ายบทบาทหรือย้ายฝ่าย | ถอนเฉพาะสิทธิ์ที่หมดความจำเป็นและปรับให้ตรงหน้าที่ใหม่ตามนโยบาย บัญชียังใช้งานต่อ เช่น Network Administrator ย้ายฝ่ายต้องถอน Network Admin Privileges ที่ไม่จำเป็น |
| **Contract Expiration** | สัญญาของ Vendor หรือพนักงานสัญญาจ้างสิ้นสุด | ถอนการเข้าถึงที่ผูกกับสัญญาทั้งหมด |

กิจกรรมหลักของ Deprovisioning มีสี่อย่าง แต่ละระบบอาจทำคนละลำดับ บางอย่างทำพร้อมกันได้ และบางแอปมีบัญชีของตัวเองที่ไม่ได้ผูกกับบัญชีกลาง จึงต้องตรวจแยก

<ul class="re-rows">
<li><strong>Disable Account</strong> — ผู้ดูแลปิดการใช้งานบัญชี บัญชียังอยู่แต่ล็อกอินไม่ได้</li>
<li><strong>Revoke Application Access</strong> — ถอนสิทธิ์แอปพลิเคชันและบริการคลาวด์ทั้งหมด</li>
<li><strong>Remove Group Memberships</strong> — นำบัญชีออกจากกลุ่มที่ให้สิทธิ์</li>
<li><strong>Revoke Privileged Access</strong> — ยกเลิกสิทธิ์ระดับผู้ดูแลระบบและโทเค็นการเข้าถึงทั้งหมด</li>
</ul>

#### Disable, Delete และ Account Lockout ไม่ใช่เรื่องเดียวกัน

| สถานะ | เกิดจาก | บัญชีหลังจากนั้น |
|---|---|---|
| **Disable Account** | ผู้ดูแลสั่งปิดตามกระบวนการ Deprovisioning | ยังอยู่ ล็อกอินไม่ได้ เหมาะเมื่อยังต้องพิจารณาการเก็บบัญชี หลักฐาน ความเป็นเจ้าของไฟล์ และระบบที่พึ่งพาบัญชีนั้น |
| **Delete Account** | ผู้ดูแลลบถาวรเมื่อนโยบายอนุญาต | ถูกลบ อาจกระทบไฟล์หรือระบบที่ผูกกับบัญชี จึงมักไม่ลบทันที |
| **Account Lockout** | กลไกความปลอดภัยอัตโนมัติ มักเกิดจากลงชื่อเข้าใช้ผิดซ้ำ | ถูกล็อกชั่วคราวหรือจนกว่าจะปลดล็อก ไม่ใช่การถอนสิทธิ์ |

การเลือก Disable แทน Delete ไม่ได้ยืนยันว่าทุก Log ถูกเก็บไว้ และการ Delete ก็ไม่ได้ทำให้ Log ทุกระบบหายไปเสมอ Log มักอยู่ในระบบอื่นที่มีนโยบายการเก็บของตัวเอง การเก็บหรือลบจึงต้องทำตามข้อกำหนดที่เกี่ยวข้อง

#### ถอนสิทธิ์ทันที แต่เก็บหลักฐานไว้ (ENR-D3-04)

สองเรื่องนี้เกิดพร้อมกันเมื่อมี Leaver Event และไม่ขัดกัน เพราะการเก็บหลักฐานไม่จำเป็นต้องคงสิทธิ์ล็อกอินไว้

<div class="re-compare">
<div class="re-compare-item">
<p><strong>Access Revocation · ถอนการเข้าถึง</strong></p>
<p>เมื่อพนักงานพ้นสภาพหรือสิ้นสุดสัญญา บัญชีผู้ใช้ สิทธิ์เข้าระบบ กุญแจดิจิทัล และ Session tokens ทั้งหมดต้องถูกระงับหรือเพิกถอน <strong>ทันทีเมื่อถึงเวลามีผลที่ได้รับอนุมัติ</strong> เพื่อตัดความเสี่ยงจากการเข้าถึงโดยไม่ได้รับอนุญาตและภัยจากคนใน (Insider Threat)</p>
</div>
<div class="re-compare-item">
<p><strong>Evidence Retention · เก็บหลักฐาน</strong></p>
<p>Access Logs, Transaction Logs และ Audit Trail ในอดีตของบุคคลนั้น <strong>ต้องไม่ถูกลบไปพร้อมการถอนสิทธิ์</strong> แต่ต้องเก็บรักษาตาม Retention Policy และข้อกำหนดทางกฎหมายหรือการกำกับดูแล เพื่อความพร้อมด้านนิติวิทยาศาสตร์ (Forensic Readiness) และการตรวจสอบความสอดคล้อง (Compliance Auditing)</p>
</div>
</div>

#### ตัวอย่าง: Session ในแอปยังใช้ได้หลังปิดบัญชีกลาง

สัญญาจ้างของผู้รับเหมาสิ้นสุด และผู้ดูแลที่มีอำนาจถอนสิทธิ์แล้ว ระบบตัวอย่างนี้ (Illustrative) จำ Session ไว้ในแอปเอง การปิดบัญชีกลางจึงยังไม่ตัด Session ที่เปิดค้างอยู่ ตารางแสดงสถานะทีละขั้น คอลัมน์ “ล็อกอินใหม่” หมายถึงการล็อกอินใหม่ผ่านบัญชีกลาง **พฤติกรรมนี้ไม่ได้เกิดเหมือนกันทุกแอป** บางระบบตัด Session ทันทีเมื่อบัญชีกลางถูกปิด

| ขั้นและการกระทำ | ล็อกอินใหม่ | Session เดิมในแอป |
|---|---|---|
| 0 · ก่อนถอนสิทธิ์ | <span class="re-status is-allowed">ใช้ได้</span> | <span class="re-status is-allowed">ใช้ได้</span> |
| 1 · Disable บัญชีกลาง | <span class="re-status is-denied">ถูกปฏิเสธ</span> | <span class="re-status" style="border-color:var(--re-viz-amber)">ยังเปิดข้อมูลได้ · ยังเสี่ยง</span> |
| 2 · เพิกถอน Session ผ่านกลไกที่แอปรองรับ | <span class="re-status is-denied">ถูกปฏิเสธ</span> | <span class="re-status is-revoked">ถูกเพิกถอน</span> |
| 3 · ตรวจด้วย Session เดิม | <span class="re-status is-denied">ถูกปฏิเสธ</span> | <span class="re-status is-denied">ถูกปฏิเสธ · ยืนยันแล้ว</span> |

ขั้นสุดท้ายสำคัญที่สุด ต้องทดสอบด้วย Session เดิมจริงว่าถูกปฏิเสธ และเก็บหลักฐานการถอนกับการตรวจผลตามนโยบาย

<details class="re-self-check">
<summary>ลองคิด: ถ้าผู้ดูแลหยุดหลังขั้นที่ 1 แล้วปิดงาน จะเกิดอะไรขึ้น</summary>
<p>ผู้รับเหมายังอ่านข้อมูลผ่าน Session เดิมได้ต่อจนกว่า Session จะหมดอายุเอง แม้บัญชีกลางถูกปิดแล้ว การ Disable บัญชีจึงไม่พอสำหรับแอปลักษณะนี้ ต้องเพิกถอน Session และตรวจผลด้วย</p>
</details>

<h3 id="topic-3-1-iam-frameworks">3.1.6 IAM Management Frameworks: NIST SP 800-63 vs CSF</h3>

องค์กรไม่ต้องออกแบบ IAM จากศูนย์ สามารถอ้างอิงกรอบมาตรฐานที่มีอยู่แล้ว NIST มีสองกรอบที่มักถูกถามคู่กัน และ **ขอบเขตต่างกันมาก** กรอบหนึ่งเจาะลึกเรื่องตัวตนดิจิทัล อีกกรอบมองการบริหารความเสี่ยงไซเบอร์ทั้งองค์กร

| กรอบ | ขอบเขต | IAM อยู่ตรงไหน |
|---|---|---|
| **NIST SP 800-63 Digital Identity Guidelines** | แนวทางเฉพาะทางเรื่อง Digital Identity | เป็นหัวใจของเอกสารทั้งชุด |
| **NIST Cybersecurity Framework (CSF) 2.0** | การบริหารความเสี่ยงไซเบอร์ในภาพรวมขององค์กร | เป็นหมวดหนึ่งภายใต้ฟังก์ชัน Protect |

#### NIST SP 800-63: สามเรื่องที่เกี่ยวข้องกัน

SP 800-63 แบ่งเรื่องตัวตนดิจิทัลเป็นสามส่วน แต่ละส่วนมีระดับความเชื่อมั่น (Assurance Level) ของตัวเอง

<figure class="re-figure" style="border:0;padding:0">
<svg id="d3-sp80063-areas" viewBox="0 0 420 330" role="img" aria-label="NIST SP 800-63 มีสามส่วนที่เกี่ยวข้องกันรอบ Digital Identity คือ SP 800-63A Identity Proofing ระดับ IAL, SP 800-63B Authentication ระดับ AAL และ SP 800-63C Federation ระดับ FAL เชื่อมด้วยเส้นธรรมดา ไม่ใช่ขั้นตอนตามลำดับ" style="display:block;width:100%;max-width:460px;height:auto;margin:0 auto">
<g stroke="var(--text-dim)" stroke-width="1.5"><path d="M210 107V84M168 205L132 240M252 205L288 240"/></g>
<circle cx="210" cy="165" r="58" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/>
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><rect x="120" y="8" width="180" height="76" rx="10"/><rect x="8" y="242" width="180" height="80" rx="10"/><rect x="232" y="242" width="180" height="80" rx="10"/></g>
<g text-anchor="middle" fill="var(--text)">
<text x="210" y="160" font-size="17">Digital</text><text x="210" y="182" font-size="17">Identity</text>
<text x="210" y="31" font-size="16" fill="var(--text-dim)" style="font-weight:400">SP 800-63A</text><text x="210" y="54" font-size="17">Identity Proofing</text><text x="210" y="75" font-size="16" fill="var(--re-viz-blue)">IAL</text>
<text x="98" y="266" font-size="16" fill="var(--text-dim)" style="font-weight:400">SP 800-63B</text><text x="98" y="289" font-size="17">Authentication</text><text x="98" y="311" font-size="16" fill="var(--re-viz-blue)">AAL</text>
<text x="322" y="266" font-size="16" fill="var(--text-dim)" style="font-weight:400">SP 800-63C</text><text x="322" y="289" font-size="17">Federation</text><text x="322" y="311" font-size="16" fill="var(--re-viz-blue)">FAL</text>
</g>
</svg>
<figcaption>เส้นเชื่อมไม่มีหัวลูกศร เพราะทั้งสามส่วนสัมพันธ์กันแต่ไม่ได้เป็นสายพานสามขั้นที่ทุกระบบต้องเดินผ่าน</figcaption>
</figure>

- **Identity Proofing (SP 800-63A)** — พิสูจน์ว่าบุคคลในโลกจริงเป็นผู้ที่อ้างว่าเป็นจริง ด้วยการตรวจหลักฐานตอนลงทะเบียน (Enrollment) ก่อนออกข้อมูลประจำตัวดิจิทัล วัดด้วย **Identity Assurance Level (IAL)**
- **Authentication (SP 800-63B)** — ยืนยันขณะใช้งานว่าผู้ที่กำลังเข้าระบบคือผู้ครอบครองเครื่องมือยืนยันตัวตน (Authenticator) ที่ผูกกับตัวตนนั้นจริง เช่น รหัสผ่าน โทเค็น MFA หรือ OTP วัดด้วย **Authenticator Assurance Level (AAL)**
- **Federation (SP 800-63C)** — ส่งต่อข้อมูลตัวตนและผลการยืนยันตัวตนข้ามขอบเขตความไว้วางใจระหว่างองค์กรหรือระบบ เช่น Single Sign-On วัดด้วย **Federation Assurance Level (FAL)**

Proofing กับ Authentication ต่างกันที่เวลาและคำถาม Proofing ถามครั้งแรกว่า “คนนี้มีตัวตนจริงตามที่อ้างไหม” ส่วน Authentication ถามทุกครั้งที่เข้าใช้ว่า “คนที่ล็อกอินตอนนี้คือเจ้าของ Credential นี้ไหม” ระบบที่ไม่ได้ใช้ Federation ก็ยังต้องมี Authentication และอาจต้องมี Proofing ตามระดับ IAL ที่บริการนั้นกำหนด (บางบริการยอมรับตัวตนที่ผู้ใช้แจ้งเองโดยไม่พิสูจน์) ส่วนแอปที่รับ Federation อาจพึ่งผลการยืนยันตัวตนจากองค์กรอื่นแทนการทำเองทั้งหมด

#### NIST CSF 2.0: IAM เป็นส่วนหนึ่งของภาพใหญ่

CSF 2.0 มีหกฟังก์ชัน คือ **Govern, Identify, Protect, Detect, Respond และ Recover** Govern อยู่กลางภาพเพราะกำหนดทิศทาง บทบาท และนโยบายให้ทุกฟังก์ชัน ส่วนห้าฟังก์ชันรอบนอกดำเนินไปพร้อมกันอย่างต่อเนื่อง ไม่ใช่ขั้นตอนที่ทำทีละอย่าง งาน IAM อยู่ในหมวด **PR.AA · Identity Management, Authentication, and Access Control** ภายใต้ฟังก์ชัน **Protect**

<figure class="re-figure" style="border:0;padding:0">
<svg id="d3-csf-functions" viewBox="0 0 420 356" role="img" aria-label="NIST CSF 2.0 มี Govern อยู่ตรงกลางเชื่อมกับห้าฟังก์ชันรอบนอก Identify, Protect, Detect, Respond และ Recover ไม่มีลูกศรลำดับ Protect ถูกเน้นและมีหมวด PR.AA คือ Identity Management, Authentication and Access Control" style="display:block;width:100%;max-width:460px;height:auto;margin:0 auto">
<g stroke="var(--text-dim)" stroke-width="1.5" stroke-dasharray="4 4"><path d="M210 134V94M263 173L301 160M243 235L266 268M177 235L154 268M157 173L119 160"/></g>
<circle cx="210" cy="190" r="56" fill="none" stroke="var(--re-viz-blue)" stroke-width="2.5"/>
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><circle cx="210" cy="50" r="44"/><circle cx="77" cy="147" r="44"/><circle cx="292" cy="303" r="44"/><circle cx="128" cy="303" r="44"/></g>
<circle cx="343" cy="147" r="44" fill="none" stroke="var(--re-viz-green)" stroke-width="3"/>
<g text-anchor="middle" fill="var(--text)" font-size="16">
<text x="210" y="187" font-size="18">Govern</text><text x="210" y="210" font-size="16" fill="var(--text-dim)">GV</text>
<text x="210" y="48">Identify</text><text x="210" y="69" font-size="16" fill="var(--text-dim)">ID</text>
<text x="343" y="145">Protect</text><text x="343" y="166" font-size="16" fill="var(--text-dim)">PR</text>
<text x="292" y="301">Detect</text><text x="292" y="322" font-size="16" fill="var(--text-dim)">DE</text>
<text x="128" y="301">Respond</text><text x="128" y="322" font-size="16" fill="var(--text-dim)">RS</text>
<text x="77" y="145">Recover</text><text x="77" y="166" font-size="16" fill="var(--text-dim)">RC</text>
<text x="343" y="214" fill="var(--re-viz-green)">PR.AA</text><text x="343" y="236" font-size="16" fill="var(--re-viz-green)">IAM อยู่ที่นี่</text>
</g>
</svg>
<figcaption>Govern เชื่อมทุกฟังก์ชันด้วยเส้นประ ห้าฟังก์ชันรอบนอกไม่มีลูกศรระหว่างกัน เพราะองค์กรทำทุกฟังก์ชันไปพร้อมกัน</figcaption>
</figure>

**จำสอบ:** NIST SP 800-63 → **Digital Identity** · NIST CSF → **Broader Cybersecurity Risk Management** ทั้งสองไม่ได้ใช้แทนกัน องค์กรอาจใช้ CSF วางกรอบความเสี่ยงทั้งหมด แล้วใช้ SP 800-63 เป็นแนวทางละเอียดของงาน Identity

<h3 id="topic-3-1-iam-tools">3.1.7 IAM Technology Stack: Directory Services, IdPs &amp; Access Platforms</h3>

องค์กรใช้เครื่องมือและเทคโนโลยี IAM เพื่อจัดการทั้งตัวตนและการเข้าถึง ความสามารถที่พบบ่อยตรงกับวงจรที่เรียนมา ได้แก่ User Account Management, Authentication, Authorization, Role Management, Access Provisioning, Access Reviews และ Deprovisioning เทคโนโลยีที่ใช้ทำงานเหล่านี้แบ่งความรับผิดชอบได้เป็นสามกลุ่ม

| เทคโนโลยี | หน้าที่หลัก | ตัวอย่าง |
|---|---|---|
| **Directory Services** | ฐานข้อมูลกลางที่เก็บผู้ใช้ บัญชี กลุ่ม และสิทธิ์ขององค์กร | Microsoft Active Directory Domain Services หรือไดเรกทอรีที่ให้บริการผ่าน LDAP |
| **Identity Providers (IdPs)** | สร้าง จัดการ และตรวจสอบตัวตนดิจิทัลเพื่อการยืนยันตัวตน แล้วส่งผลยืนยันและ Claims ให้แอป | Okta, Microsoft Entra ID (ชื่อเดิม Azure Active Directory), Ping Identity |
| **Access Management Platforms** | บังคับใช้นโยบายการเข้าถึง จัดการ Single Sign-On (SSO) และ Multi-Factor Authentication (MFA) | แพลตฟอร์มหรือเกตเวย์ที่ตัดสินการเข้าถึงตามนโยบายและบริบท |

**LDAP (Lightweight Directory Access Protocol)** เป็น **โพรโทคอล** สำหรับเข้าถึงและค้นข้อมูลในบริการไดเรกทอรี ไม่ใช่ชื่อเรียกอีกชื่อของ Active Directory AD ใช้ LDAP ได้ และไดเรกทอรีอื่นก็ใช้ LDAP ได้เช่นกัน

<figure class="re-figure" style="border:0;padding:0">
<svg id="d3-iam-stack" viewBox="0 0 420 352" role="img" aria-label="สถาปัตยกรรมเชิงตรรกะ ผู้ใช้ลงชื่อเข้าใช้กับ Identity Provider ซึ่งค้นข้อมูลบัญชีจาก Directory Service เช่นผ่าน LDAP Identity Provider ส่งผลยืนยันตัวตนให้ Access Management ผู้ใช้ขอใช้แอปผ่าน Access Management ซึ่งอนุญาตหรือปฏิเสธการเข้าถึง Protected App ตามนโยบาย" style="display:block;width:100%;max-width:470px;height:auto;margin:0 auto">
<g fill="none" stroke-width="2"><rect x="150" y="8" width="120" height="52" rx="10" stroke="var(--text-dim)"/><rect x="8" y="120" width="184" height="78" rx="10" stroke="var(--re-viz-blue)"/><rect x="228" y="120" width="184" height="78" rx="10" stroke="var(--re-viz-blue)"/><rect x="8" y="268" width="184" height="78" rx="10" stroke="var(--text-dim)"/><rect x="228" y="268" width="184" height="78" rx="10" stroke="var(--re-viz-green)"/></g>
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><path d="M170 60L116 112M250 60L304 112M100 198V268M192 159H220M320 198V260"/></g>
<g fill="var(--text-dim)"><polygon points="111,105 110,118 122,113"/><polygon points="298,113 310,118 309,105"/><polygon points="218,153 227,159 218,165"/><polygon points="314,258 320,267 326,258"/></g>
<g text-anchor="middle" fill="var(--text)">
<text x="210" y="40" font-size="17">ผู้ใช้ · User</text>
<text x="100" y="152" font-size="17">Identity Provider</text><text x="100" y="178" font-size="16" style="font-weight:400">ยืนยันตัวตน · ออก token</text>
<text x="320" y="152" font-size="16">Access Management</text><text x="320" y="178" font-size="16" style="font-weight:400">นโยบาย · SSO · MFA</text>
<text x="100" y="300" font-size="17">Directory Service</text><text x="100" y="326" font-size="16" style="font-weight:400">บัญชี · กลุ่ม · สิทธิ์</text>
<text x="320" y="300" font-size="17">Protected App</text><text x="320" y="326" font-size="16" style="font-weight:400">ทรัพยากรที่ปกป้อง</text>
</g>
<g font-size="16" fill="var(--text-dim)">
<text x="132" y="86" text-anchor="end" style="font-weight:400">ลงชื่อเข้าใช้</text><text x="290" y="86" style="font-weight:400">ขอใช้แอป</text>
<text x="210" y="110" text-anchor="middle" style="font-weight:400">ผลยืนยันตัวตน</text>
<text x="110" y="226" style="font-weight:400">LDAP · ค้นข้อมูล</text><text x="310" y="250" text-anchor="end" style="font-weight:400">อนุญาต / ปฏิเสธ</text>
</g>
</svg>
<figcaption>ภาพแยกความรับผิดชอบเชิงตรรกะ ไม่ใช่เส้นทางคำขอแบบเดียวของทุกระบบ ผลิตภัณฑ์จริงหนึ่งตัวมักรวมหลายบทบาท เช่น Microsoft Entra ID ทำได้ทั้งไดเรกทอรี IdP และนโยบายการเข้าถึง</figcaption>
</figure>

แยกให้ออกว่าแต่ละกล่องรับผิดชอบเรื่องใด Directory เก็บ **ระเบียน** ผู้ใช้ แต่ไม่จำเป็นต้องทำหน้าที่ IdP ทุกกรณี IdP **ยืนยันตัวตน** และรับรองผลให้แอป ส่วน Access Management **บังคับใช้นโยบาย** ว่าใครเข้าอะไรได้ภายใต้บริบทใด องค์กรหนึ่งอาจใช้สามระบบแยกกัน หรือใช้แพลตฟอร์มเดียวที่ทำครบก็ได้

#### Federation และ SSO Protocols

เมื่อต้องเชื่อมตัวตนข้ามองค์กร (Federation) หรือทำ Single Sign-On (SSO) บนเว็บและคลาวด์ โพรโทคอลที่ออกสอบบ่อยมีสามตัว ภาพประกอบด้านล่างแสดงแนวคิดว่าใครออกอะไรให้ใคร ไม่ใช่ลำดับข้อความครบทุกขั้นของโพรโทคอล

**SAML 2.0 (Security Assertion Markup Language)** ใช้ทำ Federated Authentication และ Enterprise Web SSO ผู้ใช้ยืนยันตัวตนกับ **Identity Provider (IdP)** แล้ว IdP ออก **SAML Assertion** ซึ่งเป็นเอกสาร XML ที่ลงนามดิจิทัล ส่งผ่านเบราว์เซอร์ไปยัง **Service Provider (SP)** คือแอปที่ผู้ใช้จะเข้า SP เชื่อถือ IdP จึงให้เข้าใช้โดยไม่ต้องล็อกอินใหม่ Assertion อาจพก Attribute เช่น แผนกหรือกลุ่มไปด้วย ซึ่ง SP ใช้ตัดสินสิทธิ์ต่อเอง

<figure class="re-figure" style="border:0;padding:0">
<svg id="d3-saml-concept" viewBox="0 0 420 180" role="img" aria-label="SAML 2.0 IdP ยืนยันตัวตนแล้วออก SAML Assertion ที่เป็น XML ลงนาม ลูกศรแสดงว่า Assertion ไปจาก IdP ถึงเบราว์เซอร์ของผู้ใช้ แล้วจากเบราว์เซอร์ไปยัง Service Provider ซึ่งเป็นแอปองค์กร" style="display:block;width:100%;max-width:460px;height:auto;margin:0 auto">
<g fill="none" stroke="var(--re-viz-blue)" stroke-width="2.5"><path d="M118 111H145M265 111H292"/></g>
<g fill="var(--re-viz-blue)"><polygon points="144,105 154,111 144,117"/><polygon points="291,105 301,111 291,117"/></g>
<g fill="none" stroke="var(--re-viz-blue)" stroke-width="1.5" stroke-dasharray="3 3"><path d="M132 62V98M278 62V98M132 62H278"/></g>
<g fill="none" stroke-width="2"><rect x="8" y="76" width="110" height="70" rx="10" stroke="var(--re-viz-blue)"/><rect x="155" y="76" width="110" height="70" rx="10" stroke="var(--text-dim)" stroke-dasharray="5 4"/><rect x="302" y="76" width="110" height="70" rx="10" stroke="var(--re-viz-green)"/></g>
<g text-anchor="middle" fill="var(--text)">
<text x="210" y="48" font-size="16" fill="var(--re-viz-blue)">SAML Assertion · XML ลงนาม</text>
<text x="63" y="106" font-size="18">IdP</text><text x="63" y="130" font-size="16" style="font-weight:400">ยืนยันตัวตน</text>
<text x="210" y="106" font-size="18">เบราว์เซอร์</text><text x="210" y="130" font-size="16" style="font-weight:400">ส่งต่อ</text>
<text x="357" y="106" font-size="18">SP</text><text x="357" y="130" font-size="16" style="font-weight:400">แอปองค์กร</text>
</g>
<text x="210" y="172" text-anchor="middle" font-size="16" fill="var(--text-dim)" style="font-weight:400">ตัวอย่าง: เข้าแอปคลาวด์ด้วยบัญชีบริษัท</text>
</svg>
<figcaption>Assertion เดินทางจาก IdP ผ่านเบราว์เซอร์ของผู้ใช้ไปยัง SP ทั้งสองฝั่งไม่จำเป็นต้องคุยกันโดยตรงในขั้นนี้</figcaption>
</figure>

**OAuth 2.0 (Open Authorization)** เป็นโพรโทคอล **Delegated Authorization** ให้แอปเข้าถึง API แทนผู้ใช้โดยไม่ต้องรู้รหัสผ่านของผู้ใช้ เช่น อนุญาตให้แอปตารางนัดหมายอ่าน Google Calendar มีสี่บทบาท ผู้ใช้เจ้าของข้อมูล (**Resource Owner**) ให้ความยินยอม **Authorization Server** ออก **Access Token** ให้แอป (**Client**) แล้ว Client แนบ Token ไปเรียก API ที่ **Resource Server** OAuth 2.0 เพียงลำพัง **ไม่ใช่โพรโทคอลยืนยันตัวตน** Access Token บอกว่า Client ได้รับอนุญาตให้ทำอะไร ไม่ได้บอก Client ว่าผู้ใช้เป็นใคร รูปแบบของ Access Token ก็ไม่ได้ถูกบังคับ อาจเป็นสตริงทึบ (Opaque) หรือ JWT ก็ได้ แม้ข้อความตอบกลับที่ส่ง Token มามักเป็น JSON

<figure class="re-figure" style="border:0;padding:0">
<svg id="d3-oauth-roles" viewBox="0 0 420 292" role="img" aria-label="OAuth 2.0 สี่บทบาท Resource Owner คือผู้ใช้ให้ความยินยอมกับ Authorization Server ซึ่งออก Access Token ให้ Client แล้ว Client ใช้ Token เรียก API ที่ Resource Server" style="display:block;width:100%;max-width:460px;height:auto;margin:0 auto">
<g fill="none" stroke-width="2"><rect x="4" y="8" width="170" height="96" rx="10" stroke="var(--text-dim)"/><rect x="246" y="8" width="170" height="96" rx="10" stroke="var(--re-viz-blue)"/><rect x="4" y="190" width="170" height="96" rx="10" stroke="var(--text-dim)"/><rect x="246" y="190" width="170" height="96" rx="10" stroke="var(--re-viz-green)"/></g>
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><path d="M176 64H236M300 104V146H89V180M176 244H236"/></g>
<g fill="var(--text-dim)"><polygon points="235,58 244,64 235,70"/><polygon points="83,179 89,188 95,179"/><polygon points="235,238 244,244 235,250"/></g>
<g text-anchor="middle" fill="var(--text)">
<text x="89" y="48" font-size="17">Resource Owner</text><text x="89" y="74" font-size="16" style="font-weight:400">ผู้ใช้เจ้าของข้อมูล</text>
<text x="331" y="36" font-size="17">Authorization</text><text x="331" y="58" font-size="17">Server</text><text x="331" y="84" font-size="16" style="font-weight:400">ออก Access Token</text>
<text x="89" y="230" font-size="17">Client</text><text x="89" y="256" font-size="16" style="font-weight:400">แอปที่ขอใช้ API</text>
<text x="331" y="230" font-size="17">Resource Server</text><text x="331" y="256" font-size="16" style="font-weight:400">API · Calendar</text>
</g>
<g text-anchor="middle" font-size="16" fill="var(--text-dim)"><text x="210" y="52" style="font-weight:400">ยินยอม</text><text x="200" y="138" fill="var(--re-viz-blue)">Access Token</text><text x="210" y="232" style="font-weight:400">Token</text></g>
</svg>
</figure>

**OpenID Connect (OIDC)** คือชั้นยืนยันตัวตน (Identity Layer) ที่สร้างบน OAuth 2.0 ใช้ทำ **Authentication** บนเว็บและมือถือ ตัวอย่างคือปุ่ม “Sign in with Google” ผู้ให้บริการตัวตน (**OpenID Provider**) ออก **ID Token** ให้แอปที่ขอล็อกอิน (**Relying Party**) ID Token เป็น JSON Web Token (JWT) ที่บอกว่าใครล็อกอิน ยืนยันเมื่อใด และออกให้แอปใด ส่วน Access Token ที่อาจได้มาพร้อมกันใช้เรียก API ตามหลัก OAuth ห้ามใช้สองอย่างนี้แทนกัน

<figure class="re-figure" style="border:0;padding:0">
<svg id="d3-oidc-concept" viewBox="0 0 420 200" role="img" aria-label="OpenID Connect ผู้ใช้ซึ่งเป็นเจ้าของบัญชียืนยันตัวตนกับ OpenID Provider เช่น Google แล้ว OpenID Provider ออก ID Token ให้ Relying Party ซึ่งเป็นแอปที่ขอให้ผู้ใช้ Sign in" style="display:block;width:100%;max-width:460px;height:auto;margin:0 auto">
<g fill="none" stroke-width="2"><rect x="110" y="8" width="200" height="70" rx="10" stroke="var(--re-viz-blue)"/><rect x="4" y="130" width="150" height="64" rx="10" stroke="var(--text-dim)"/><rect x="266" y="130" width="150" height="64" rx="10" stroke="var(--re-viz-green)"/></g>
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><path d="M90 128L136 84M284 84L328 122"/></g>
<g fill="var(--text-dim)"><polygon points="130,82 142,78 138,91"/><polygon points="321,123 333,128 331,115"/></g>
<g text-anchor="middle" fill="var(--text)">
<text x="210" y="38" font-size="17">OpenID Provider</text><text x="210" y="62" font-size="16" style="font-weight:400">เช่น Google</text>
<text x="79" y="158" font-size="17">ผู้ใช้</text><text x="79" y="182" font-size="16" style="font-weight:400">เจ้าของบัญชี</text>
<text x="341" y="158" font-size="17">Relying Party</text><text x="341" y="182" font-size="16" style="font-weight:400">แอปที่ให้ Sign in</text>
</g>
<text x="104" y="106" text-anchor="end" font-size="16" fill="var(--text-dim)" style="font-weight:400">ยืนยันตัวตน</text>
<text x="314" y="98" font-size="16" fill="var(--re-viz-green)">ID Token</text>
</svg>
</figure>

| โพรโทคอล | หน้าที่หลัก | Artifact และรูปแบบข้อมูล | ใช้เมื่อ |
|---|---|---|---|
| **SAML 2.0** | Federated Authentication และ Enterprise Web SSO ระดับองค์กร Assertion พก Attribute ที่ SP ใช้ตัดสินสิทธิ์ต่อได้ | SAML Assertion · XML ลงนาม | เข้าแอปองค์กรด้วยบัญชีบริษัทข้ามโดเมนระหว่าง IdP กับ SP |
| **OAuth 2.0** | **Authorization** แบบมอบสิทธิ์ (Delegated Access) ไม่ใช่การยืนยันตัวตน | Access Token · รูปแบบไม่บังคับ (Opaque หรือ JWT) ส่งมาในข้อความ JSON | ให้แอปอ่าน Google Calendar ผ่าน API โดยไม่ต้องบอกรหัสผ่าน |
| **OpenID Connect** | **Authentication** ที่เป็น Identity Layer บน OAuth 2.0 | ID Token · JWT (และ Access Token เมื่อต้องเรียก API) | ล็อกอินเว็บหรือแอปมือถือด้วย “Sign in with Google” |

**สูตรจำ:** SAML 2.0 = XML + Enterprise SSO · OAuth 2.0 = Authorization / Delegated API Access (ให้สิทธิ์แอป ไม่ใช่พิสูจน์ตัวตน) · OIDC = Authentication on top of OAuth 2.0 ด้วย ID Token แบบ JWT

#### Authentication vs. Authorization

- **Authentication (AuthN)** ตอบว่า **คุณเป็นบุคคลที่กล่าวอ้างจริงหรือไม่** (Prove the claimed identity) — ตรวจสอบยืนยันตัวตน
- **Authorization (AuthZ)** ตอบว่า **คุณได้รับอนุญาตให้ทำอะไรได้บ้าง** (What are you allowed to do?) — ตรวจสอบและให้สิทธิ์

การยืนยันตัวตนสำเร็จไม่ได้แปลว่าเข้าถึงทรัพยากรได้ทุกอย่าง ระบบยังต้องตรวจสิทธิ์แยกในแต่ละคำขอ

<details class="re-self-check">
<summary>ลองคิด: พนักงานกด “Sign in with Google” สำเร็จ แต่เปิดหน้าอนุมัติงบประมาณไม่ได้ ระบบทำงานผิดหรือไม่</summary>
<p>ไม่ผิด OIDC ยืนยันแล้วว่าเขาเป็นใคร (AuthN ผ่าน) แต่นโยบายของแอปไม่ให้บทบาทของเขาอนุมัติงบประมาณ (AuthZ ปฏิเสธ) สองการตัดสินนี้เป็นคนละขั้น</p>
</details>

<h3 id="topic-3-1-least-privilege">3.1.8 Principle of Least Privilege (PoLP): หลักสิทธิ์ขั้นต่ำที่จำเป็น</h3>

**Principle of Least Privilege (PoLP)** คือการให้ผู้ใช้ บัญชีบริการ (Service Account) หรือโปรแกรมและโปรเซส ได้รับสิทธิ์เข้าถึงและกระทำต่อทรัพยากร **เท่าที่จำเป็นต่อการทำงานที่ได้รับอนุญาต** (Minimum Necessary Access) ไม่มากกว่าและไม่น้อยกว่า คำว่า “ขั้นต่ำ” ไม่ได้แปลว่าให้น้อยจนทำงานไม่ได้ และไม่ได้แปลว่าทุกคนในแผนกต้องได้สิทธิ์เท่ากันโดยไม่ดูหน้าที่ การให้สิทธิ์ Admin ไว้ “เผื่อ” ก็ขัดหลักนี้

เป้าหมายคือจำกัดความเสียหายที่อาจเกิดจากความผิดพลาดหรือการกระทำที่เป็นอันตราย ไม่ว่าจะตั้งใจหรือไม่ตั้งใจ ด้วยการตัดสิทธิ์ที่ไม่จำเป็นออก เช่น พนักงาน Finance ได้ Accounting Access เพื่อทำงาน แต่ไม่ได้ Network Admin Access ที่งานไม่ต้องใช้

#### ตัวอย่าง: สิทธิ์ของ Security Analyst

ตัวอย่างนี้ใช้ **นโยบายบทบาทสมมติ (Illustrative role policy)** ขององค์กรหนึ่ง ไม่ใช่นิยามสิทธิ์ของ Security Analyst ทุกที่ งานในนโยบายนี้คือเฝ้าดูและวิเคราะห์เหตุการณ์ จึงต้องใช้สิทธิ์อ่านสองรายการ

| สิทธิ์ | เผื่อไว้ | Least Privilege |
|---|---|---|
| Read Security Logs | <span class="re-status is-allowed">ให้</span> | <span class="re-status is-allowed">ให้</span> |
| Read SIEM Reports | <span class="re-status is-allowed">ให้</span> | <span class="re-status is-allowed">ให้</span> |
| Delete Security Logs | <span class="re-status" style="border-color:var(--re-viz-amber)">ให้ · เกินงาน</span> | <span class="re-status is-allowed">ไม่ให้ · ถูกต้อง</span> |
| Manage User Accounts | <span class="re-status" style="border-color:var(--re-viz-amber)">ให้ · เกินงาน</span> | <span class="re-status is-allowed">ไม่ให้ · ถูกต้อง</span> |
| System Administrator | <span class="re-status" style="border-color:var(--re-viz-amber)">ให้ · เกินงาน</span> | <span class="re-status is-allowed">ไม่ให้ · ถูกต้อง</span> |

ถ้าบัญชีแบบเผื่อไว้ถูกขโมย ผู้โจมตีลบ Log เพื่อปิดร่องรอยหรือสร้างบัญชีใหม่ได้ทันที บัญชีตาม Least Privilege ยังอ่านข้อมูลที่ได้รับสิทธิ์ได้ ความเสียหายจึงยังเกิดได้ แต่ขอบเขตแคบลงมาก

#### ลองเลือกชุดสิทธิ์

นักวิเคราะห์คนใหม่ต้องเริ่มงานตามนโยบายบทบาทข้างบน ชุดสิทธิ์ใดตรงกับ Least Privilege เปิดดูคำตอบทีละชุด ปิดเพื่อเริ่มใหม่

<details class="re-self-check">
<summary>ชุด A: ไม่ให้สิทธิ์ใดเลยเพื่อความปลอดภัยสูงสุด</summary>
<p><span class="re-status is-denied">สิทธิ์ไม่พอ</span> ทำงานที่ได้รับมอบหมายไม่ได้ Least Privilege ไม่ได้ให้รางวัลกับการตัดสิทธิ์ทั้งหมด</p>
</details>
<details class="re-self-check">
<summary>ชุด B: Read Security Logs อย่างเดียว</summary>
<p><span class="re-status is-denied">สิทธิ์ไม่พอ</span> ยังขาด Read SIEM Reports ที่งานต้องใช้</p>
</details>
<details class="re-self-check">
<summary>ชุด C: Read Security Logs, Read SIEM Reports และ Delete Security Logs</summary>
<p><span class="re-status is-denied">สิทธิ์เกิน</span> Delete Security Logs ไม่จำเป็นต่องานและเปิดทางให้ลบหลักฐาน</p>
</details>
<details class="re-self-check">
<summary>ชุด D: Read Security Logs และ Read SIEM Reports</summary>
<p><span class="re-status is-allowed">พอดีกับงาน</span> นี่คือ Least Privilege สิทธิ์เพียงพอให้ทำงานได้และไม่มีสิทธิ์ที่ไม่จำเป็น</p>
</details>

#### นำไปใช้อย่างไร

<ul class="re-rows">
<li><strong>Role-based permissions</strong> — กำหนดสิทธิ์ตามบทบาทงานจริง ไม่ให้แบบเหมารวม</li>
<li><strong>Regular reviews</strong> — ทบทวนสิทธิ์เป็นระยะ เพื่อตัดสิทธิ์ที่หมดความจำเป็นก่อนสะสม</li>
<li><strong>Strict enforcement</strong> — บังคับใช้การควบคุมการเข้าถึงอย่างเคร่งครัด และไม่ใช้บัญชีผู้ดูแลระบบทำงานประจำวัน</li>
</ul>

#### ประโยชน์สี่ข้อ

| ประโยชน์ | ช่วยอย่างไร |
|---|---|
| **Mitigates Compromised Accounts** | เมื่อบัญชีถูกแฮกหรือ Credential ถูกขโมย ผู้โจมตีได้เพียงสิทธิ์ที่จำกัด ความเสียหายจึงลดลง |
| **Limits Insider Threat Blast Radius** | พนักงานที่ไม่พอใจหรือคิดร้ายทำความเสียหายได้เฉพาะในขอบเขตสิทธิ์ของตน |
| **Aids Audit and Compliance** | ชุดสิทธิ์ที่แคบและตรงงานตรวจทานง่ายกว่า และช่วยจำกัดว่าการกระทำแต่ละอย่างน่าจะมาจากบัญชีใดได้บ้าง ทำให้แสดงความสอดคล้องกับข้อกำหนดของมาตรฐานได้ง่ายขึ้น |
| **Promotes System Stability** | ลดโอกาสที่ใครจะแก้หรือลบการตั้งค่าระบบโดยไม่ตั้งใจ ระบบจึงเสถียรขึ้น |

Least Privilege ลดผลกระทบ แต่ไม่ได้ป้องกันการถูกโจมตีหรือภัยจากคนในได้ทุกกรณี บัญชีที่มีสิทธิ์น้อยที่สุดก็ยังใช้สิทธิ์ที่มีอยู่ในทางที่ผิดได้ จึงต้องใช้ร่วมกับการทบทวนสิทธิ์และการเฝ้าระวัง

<p class="re-takeaway"><strong>จำสอบ</strong> Least Privilege = Minimum Necessary Access คือสิทธิ์ที่ <strong>เพียงพอ</strong> ต่องาน โดยไม่มีสิทธิ์ที่ไม่จำเป็น</p>

</section>

<section class="reading-objective-section reading-structured-objective" id="obj-3-2">

## Objective 3.2: Understand Logical Access Controls

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>การควบคุมการเข้าถึงเชิงตรรกะคือกลไกทางซอฟต์แวร์และนโยบายที่กำกับดูแลการเข้าถึงทรัพยากรดิจิทัล:</p>
<h3 id="topic-3-2-logical-controls">3.2.1 Logical vs. Physical Access Controls: สถาปัตยกรรมการควบคุม</h3>

การควบคุมการเข้าถึงในระบบความมั่นคงปลอดภัยแบ่งออกเป็น 2 ประเภทใหญ่:

<section class="reading-concept-unit">
<h4>Logical Access Controls (การควบคุมการเข้าถึงเชิงตรรกะ):</h4>

คือกลไกทางเทคโนโลยี ฮาร์ดแวร์ ซอฟต์แวร์ และนโยบายที่ใช้เพื่อจำกัดและควบคุมการเข้าถึงทรัพยากรในรูปแบบดิจิทัล เช่น ระบบคอมพิวเตอร์ เครือข่าย ข้อมูล ฐานข้อมูล และแอปพลิเคชัน (ครอบคลุมรหัสผ่าน, รายการควบคุมการเข้าถึง ACL, การเข้ารหัสข้อมูล, ไฟร์วอลล์)

</section>

<section class="reading-concept-unit">
<h4>Physical Access Controls (การควบคุมการเข้าถึงทางกายภาพ):</h4>

คืออุปสรรคและมาตรการที่ใช้ป้องกันการเข้าถึงสถานที่ อาคาร ห้องเซิร์ฟเวอร์ หรืออุปกรณ์ฮาร์ดแวร์โดยตรง (เช่น รั้ว ประตูล็อก การ์ดรักษาความปลอดภัย กล้องวงจรปิด)

</section>
<h4>Biometric matching in access control — ความคลาดเคลื่อนในการตรวจชีวมิติ</h4>
<p>การตรวจชีวมิติใช้ได้กับการเข้าถึงทั้งดิจิทัลและกายภาพ ต้องแยกการยอมรับผิดคน (FAR) จากการปฏิเสธผู้ใช้จริง (FRR) และทดสอบเกณฑ์ให้เหมาะกับความเสี่ยง / Biometric matching may support logical or physical access; distinguish false acceptance from false rejection and test the threshold for the use case.</p>
<div class="reading-semantic-diagram" data-diagram="biometricSensitivityCurve"></div>

<div class="reading-example-box">
  <div class="reading-example-title">สถานการณ์ตัวอย่างในโลกจริง (Realistic Operational Scenario): การปรับตั้งค่าไบโอเมตริกซ์ — ห้องมั่นคงคลังอาวุธ (High Security) เทียบกับ ประตูตรวจบัตรสนามบิน (High Throughput)</div>
  <div class="reading-example-step"><strong>1. สถานการณ์เริ่มต้น (Initial Situation):</strong> องค์กรด้านความมั่นคงกำลังติดตั้งระบบสแกนม่านตา (Iris Scanner) ใน 2 พื้นที่ที่มีเป้าหมายต่างกันอย่างสิ้นเชิง: (1) ประตูทางเข้าห้องนิรภัยเก็บข้อมูลลับทางทหาร และ (2) ประตูทางผ่านอัตโนมัติ (Automated Border Gate) ที่สนามบินนานาชาติ</div>
  <div class="reading-example-step"><strong>2. การตั้งค่าพื้นที่ความมั่นคงสูง (Vault / Military: เน้น Low FAR):</strong>
    <ul>
      <li><strong>เป้าหมาย:</strong> ป้องกันไม่ให้ผู้ไม่มีสิทธิ์ผ่านเข้าไปได้โดยเด็ดขาด แม้จะยอมให้เจ้าหน้าที่ตัวจริงถูกปฏิเสธบ้างก็ตาม</li>
      <li><strong>การตั้งค่า:</strong> ปรับเพิ่มระดับความไว (High Sensitivity / Stringent Threshold) ส่งผลให้ <strong>False Acceptance Rate (FAR)</strong> ลดลงตามเกณฑ์ที่ทดสอบ แต่ไม่รับประกันว่าจะไม่ยอมรับผิดคน (Lower measured FAR, not zero-risk authentication)</li>
      <li><strong>ผลข้างเคียง:</strong> <strong>False Rejection Rate (FRR)</strong> สูงขึ้น เจ้าหน้าที่ตัวจริงอาจต้องสแกนม่านตาซ้ำ 2-3 ครั้งกว่าระบบจะยอมรับ แต่ในบริบทนี้ถือเป็นเรื่องยอมรับได้เพื่อแลกกับความปลอดภัยสูงสุด</li>
    </ul>
  </div>
  <div class="reading-example-step"><strong>3. การตั้งค่าพื้นที่ที่มีผู้คนหนาแน่น (Airport Turnstile: เน้น Low FRR & Throughput):</strong>
    <ul>
      <li><strong>เป้าหมาย:</strong> ระบายผู้โดยสารหลายหมื่นคนต่อชั่วโมง ไม่ให้เกิดคิวสะสมหรือการติดขัดที่หน้าประตู</li>
      <li><strong>การตั้งค่า:</strong> ปรับลดระดับความไวลงเล็กน้อยเพื่อให้ผู้โดยสารที่ถูกต้องเดินผ่านได้รวดเร็ว ช่วยให้ <strong>False Rejection Rate (FRR)</strong> ต่ำสุด โดยมีเจ้าหน้าที่รักษาความปลอดภัยตรวจซ้ำเป็นด่านที่สอง</li>
      <li><strong>จุดสมดุล (CER):</strong> ในการเลือกซื้ออุปกรณ์ ผู้จัดซื้อเปรียบเทียบ <strong>Crossover Error Rate (CER / EER)</strong> ภายใต้ชุดข้อมูลและเงื่อนไขทดสอบที่เทียบกันได้ ค่าต่ำอาจช่วยเปรียบเทียบระบบ แต่จุดที่ FAR เท่ากับ FRR ไม่จำเป็นต้องเป็นเกณฑ์ใช้งานที่เหมาะกับทุกพื้นที่ / Compare EER under comparable tests; the equal-error point is not every site’s operating threshold.</li>
    </ul>
  </div>
  <div class="reading-example-takeaway">บทเรียนสำคัญ (Key Takeaway): FAR (Type II Error) คือการยอมรับคนร้าย ส่วน FRR (Type I Error) คือการปฏิเสธคนดี การปรับระดับความไวของระบบไบโอเมตริกซ์ต้องสอดคล้องกับวัตถุประสงค์การใช้งาน: ระบบความมั่นคงสูงต้องการ FAR ต่ำสุด ขณะที่ระบบสาธารณะเน้น FRR ต่ำเพื่อความสะดวก และอุปกรณ์ที่ดีที่สุดคืออุปกรณ์ที่มีค่า CER ต่ำที่สุด</div>
</div>

</section>
<p><strong>ตัวอย่างสมมติ: สิทธิ์ที่อนุมัติเทียบกับผลจริง (Approved vs observed):</strong> ผู้มีอำนาจตามนโยบายอนุมัติให้นักวิเคราะห์อ่านรายงานรายเดือนเท่านั้น ไม่ให้แก้ Payroll หรือดูแล Network แต่ผลตรวจพบว่าแก้ Payroll ได้ ต้องแก้สิทธิ์ที่เกินและตรวจซ้ำว่าอ่านรายงานได้ ส่วนแก้ Payroll และดูแล Network ต้องถูกปฏิเสธ</p>
<p><strong>Illustrative check:</strong> The policy-designated approver authorizes only monthly-report reading, not payroll changes or network administration. Testing shows payroll changes also succeed. Correct the excess grant, then verify that report reading succeeds while payroll changes and network administration are denied.</p>

<h3 id="topic-3-2-sod">3.2.2 Segregation of Duties (SoD): การแบ่งแยกหน้าที่ความรับผิดชอบ</h3>

**Segregation of Duties (SoD)** หรือ **Separation of Duties** คือหลักการควบคุมภายในที่กำหนดให้กระบวนการทำงานที่มีความสำคัญอย่างยิ่งยวด (Critical Tasks) จะต้องถูกแบ่งขั้นตอนออกเป็นส่วน ๆ และกระจายให้ผู้ปฏิบัติงานมากกว่าหนึ่งคนทำร่วมกัน:

> **กฎทองของ SoD:** หนึ่งกระบวนการสำคัญ ต้องใช้คนมากกว่าหนึ่งคนรับผิดชอบ (<span class="reading-math-formula">Critical Process → Multiple People</span>) และผู้สร้างรายการต้องไม่สามารถอนุมัติรายการของตนเองได้

<h4 class="reading-concept-group-title">วัตถุประสงค์หลักของ SoD:</h4>
- ป้องกันการทุจริตและการยักยอกเงิน (Prevent Fraud)
- ป้องกันข้อผิดพลาดจากการปฏิบัติงาน (Prevent Errors)
- ป้องกันการกระทำโดยไม่ได้รับอนุญาต (Prevent Unauthorized Actions)
- ลดความเสี่ยงจากภัยคุกคามภายใน (Mitigate Insider Threats)

<h4 class="reading-concept-group-title">ตัวอย่างกระบวนการ 3 ขั้นตอนทางการเงิน (3-Stage Workflow):</h4>
1. **Purchasing / Request (การร้องขอซื้อ):** พนักงานคนที่หนึ่ง (Employee A) กรอกใบขอสั่งซื้อสินค้า
2. **Payment Processing / Approval (การอนุมัติการจ่ายเงิน):** ผู้จัดการหรือพนักงานคนที่สอง (Employee B) เป็นผู้ตรวจสอบและอนุมัติการจ่ายเงิน
3. **Record Keeping / Reconciliation (การบันทึกบัญชีและกระทบยอด):** เจ้าหน้าที่บัญชีหรือพนักงานคนที่สาม (Employee C) เป็นผู้ลงบันทึกและกระทบยอดบัญชี
<h3 id="topic-3-2-polp-vs-sod">3.2.3 Least Privilege vs. Segregation of Duties: การเปรียบเทียบเชิงลึก</h3>

แม้ว่าทั้งสองหลักการจะมุ่งเน้นการจำกัดความเสี่ยง แต่มีมิติการควบคุมที่แตกต่างกันอย่างชัดเจน:

<div class="reading-semantic-diagram" data-diagram="leastPrivilegeVsSod"></div>

| <div class="reading-bilingual-term"><span class="reading-term-en">**Comparison Aspect**</span><span class="reading-term-th">(มิติการเปรียบเทียบ)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Principle of Least Privilege (PoLP)**</span><span class="reading-term-th">(หลักสิทธิ์ขั้นต่ำ)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Segregation of Duties (SoD)**</span><span class="reading-term-th">(การแบ่งแยกหน้าที่)</span></div> |
| :--- | :--- | :--- |
| **Focus (จุดเน้น)** | มุ่งเน้นไปที่ **สิทธิ์ของบุคคล/บัญชีรายบุคคล** (Individual Permissions) | มุ่งเน้นไปที่ **ขั้นตอนของกระบวนการทำงาน** (Workflow / Process Steps) |
| **Core Rule (กฎหลัก)** | จำกัดสิทธิ์ให้มีเฉพาะ **สิทธิ์ขั้นต่ำที่จำเป็น** (Minimum Access) | แบ่งงานสำคัญให้มี **ผู้รับผิดชอบมากกว่าหนึ่งคน** (Multiple People) |
| **Primary Risk Mitigated** | บัญชีถูกแฮกแล้วสร้างความเสียหายลุกลาม (Blast Radius) | การทุจริต การฉ้อโกง และความผิดพลาดโดยคนเพียงคนเดียว (Fraud / Abuse) |
| **Keyword Trigger** | *"Minimum necessary", "Excessive permissions"* | *"Single person controls entire process", "Approving own request"* |

<div class="reading-callout info">
  <div class="reading-callout-header">
    <svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
    <span>ความสัมพันธ์แบบไตรภาคี: Least Privilege vs. Need to Know vs. Separation of Duties</span>
  </div>
  <p><strong>Least Privilege (สิทธิ์ต่ำสุด):</strong> จำกัดระดับสิทธิ์หรือสิทธิพิเศษ (Privileges/Permissions) เท่าที่จำเป็นต่อการปฏิบัติงาน (เช่น ให้สิทธิ์ Read-Only แทนที่จะเป็น Admin)</p>
  <p><strong>Need to Know (จำเป็นต้องทราบ):</strong> จำกัดการเข้าถึง <em>เนื้อหาข้อมูลเฉพาะส่วน (Specific Data Content)</em> แม้ผู้ใช้จะมีระดับ Clearance สูงก็ตาม หากงานชิ้นนั้นไม่จำเป็นต้องรู้ข้อมูลลับชุดนี้ ก็จะไม่มีสิทธิ์เปิดอ่าน</p>
  <p><strong>Separation of Duties (การแบ่งแยกหน้าที่):</strong> แบ่งขั้นตอนกระบวนการสำคัญให้ต้องใช้ <em>บุคคลมากกว่าหนึ่งคน</em> ในการดำเนินการจนเสร็จสิ้น เพื่อป้องกันการทุจริต</p>
</div>
<h3 id="topic-3-2-dac">3.2.4 Discretionary Access Control (DAC): การควบคุมตามดุลยพินิจของเจ้าของ</h3>

**DAC (Discretionary Access Control)** เป็นโมเดลการควบคุมการเข้าถึงที่กระจายอำนาจการตัดสินใจให้แก่ **"เจ้าของทรัพยากร" (Resource Owner)**:

<section class="reading-concept-unit">
<h4>ผู้มีอำนาจตัดสินใจ:</h4>

เจ้าของไฟล์หรือผู้สร้างทรัพยากร (Resource Owner)

</section>

<section class="reading-concept-unit">
<h4>กลไกการทำงาน:</h4>

เจ้าของสามารถกำหนดและเปลี่ยนแปลงสิทธิ์ (Permissions เช่น Read, Write, Execute, Deny) ให้กับผู้ใช้อื่นได้ตามความพึงพอใจของตนเอง โดยมักใช้รายการควบคุมการเข้าถึง (**Access Control Lists: ACLs**) กำกับไว้ที่ตัวไฟล์

</section>

<section class="reading-concept-unit">
<h4>ข้อดี:</h4>

ยืดหยุ่นสูง (Flexible), ใช้งานง่าย, ไม่ต้องพึ่งพาผู้ดูแลระบบส่วนกลางในทุกขั้นตอน

</section>

<section class="reading-concept-unit">
<h4>ข้อเสีย:</h4>

มีความเสี่ยงด้านความปลอดภัยสูง เจ้าของอาจเผลอเปิดสิทธิ์ที่หละหลวม และไม่สามารถป้องกันโปรแกรมประสงค์ร้าย (Trojan horse) ที่แอบอ้างสิทธิ์ของผู้ใช้ไปแก้ไขไฟล์ได้

</section>

<section class="reading-concept-unit">
<h4>ตัวอย่าง:</h4>

สิทธิ์การแชร์ไฟล์ใน Windows (NTFS Permissions), สิทธิ์ไฟล์ในระบบปฏิบัติการ Linux/Unix

</section>
<h3 id="topic-3-2-mac">3.2.5 Mandatory Access Control (MAC): การควบคุมแบบบังคับตามป้ายกำกับ</h3>

**MAC (Mandatory Access Control)** เป็นโมเดลการควบคุมการเข้าถึงที่บังคับใช้นโยบายส่วนกลาง โดยควบคุมจาก **"นโยบายของระบบส่วนกลาง" (Central Authority &amp; System Policy)**:

<section class="reading-concept-unit">
<h4>ผู้มีอำนาจตัดสินใจ:</h4>

นโยบายความมั่นคงปลอดภัยส่วนกลางของระบบ (Central Authority) ผู้ใช้หรือเจ้าของไฟล์ไม่มีสิทธิ์เปลี่ยนแปลงการตั้งค่าได้เอง

</section>

<section class="reading-concept-unit">
<h4>กลไกการทำงาน:</h4>

บังคับใช้ผ่านการเปรียบเทียบระหว่าง:

<section class="reading-concept-unit">
<h5>Security Classification / Label (ป้ายกำกับระดับความลับ):</h5>

ติดอยู่กับทรัพยากร/วัตถุ (Object) เช่น Unclassified, Confidential, Secret, Top Secret

</section>

<section class="reading-concept-unit">
<h5>Security Clearance (ระดับความไว้วางใจ):</h5>

มอบให้แก่ตัวผู้ใช้งาน (Subject) ผ่านการตรวจสอบประวัติอย่างละเอียด

</section>

> **ข้อสังเกตสำคัญสำหรับข้อสอบ (Exam Core Distinction):** การมีระดับความไว้วางใจเพียงอย่างเดียว (**Security Clearance alone**) ไม่ได้ให้อำนาจเข้าถึงข้อมูลลับโดยอัตโนมัติ ผู้ใช้ต้องมี **"ความจำเป็นในการรับรู้" (Need-to-Know)** ที่ถูกต้องชอบธรรมและผ่านเกณฑ์นโยบายการควบคุมการเข้าถึงด้วยเสมอ (Security clearance alone does not automatically authorize access; the user must also have a legitimate Need-to-Know and satisfy applicable access-control policy) ซึ่งเป็นการนำหลัก Least Privilege มาบังคับใช้ร่วมกับ MAC

</section>

<section class="reading-concept-unit">
<h4>ข้อดี:</h4>

ช่วยจำกัดการเปิดเผยข้อมูลโดยไม่ได้รับอนุญาต แต่ไม่รับประกันว่าจะป้องกันข้อมูลรั่วไหลได้ทุกกรณี

</section>

<section class="reading-concept-unit">
<h4>ข้อเสีย:</h4>

ขาดความยืดหยุ่น (Inflexible), มีความซับซ้อนในการบริหารจัดการสูงมาก และมีต้นทุนการดำเนินงานสูง

</section>

<section class="reading-concept-unit">
<h4>ตัวอย่าง:</h4>

ระบบเครือข่ายทางทหาร, หน่วยงานความมั่นคงของรัฐบาล, ระบบปฏิบัติการ SELinux

</section>
<h3 id="topic-3-2-rbac">3.2.6 Role-Based Access Control (RBAC): การควบคุมตามบทบาทหน้าที่</h3>

**RBAC (Role-Based Access Control)** เป็นโมเดลการควบคุมที่นิยมใช้งานมากที่สุดในองค์กรธุรกิจยุคปัจจุบัน:

<section class="reading-concept-unit">
<h4>ผู้มีอำนาจตัดสินใจ:</h4>

บทบาทหน้าที่การทำงานที่กำหนดไว้ล่วงหน้า (**Predefined Job Roles**)

</section>

<section class="reading-concept-unit">
<h4>กลไกการทำงาน:</h4>

สิทธิ์การเข้าถึง (Permissions) จะถูกผูกไว้กับบทบาทหน้าที่ (Roles เช่น บัญชี, วิศวกร, ผู้จัดการ) จากนั้นผู้ใช้งาน (Users) จะถูกกำหนดให้อยู่ในบทบาทที่สอดคล้องกับตำแหน่งงานจริงของตน

</section>

<section class="reading-concept-unit">
<h4>ข้อดี:</h4>

บริหารจัดการง่าย มีความสอดคล้อง (Consistency), รองรับการขยายตัวขององค์กรได้ดี (Scalability), เมื่อมีพนักงานใหม่เข้ามาเพียงแค่ผูกเข้ากับ Role ก็สามารถเริ่มงานได้ทันที

</section>

<section class="reading-concept-unit">
<h4>ข้อเสีย:</h4>

หากองค์กรมีบทบาทงานที่ซับซ้อนเกินไป อาจเกิดปัญหาบทบาทงอกงามจนควบคุมยาก (Role Explosion) หรือหากกำหนดบทบาทกว้างเกินไปผู้ใช้อาจได้รับสิทธิ์เกินจำเป็น

</section>

<section class="reading-concept-unit">
<h4>ตัวอย่าง:</h4>

ระบบจัดการสิทธิ์ในโรงพยาบาล (แพทย์, พยาบาล, เภสัชกร, การเงิน), ระบบ ERP ขององค์กรธุรกิจ

</section>
<h3 id="topic-3-2-abac">3.2.7 Attribute-Based Access Control (ABAC): การควบคุมตามคุณลักษณะและบริบท</h3>

**ABAC (Attribute-Based Access Control)** เป็นโมเดลการควบคุมการเข้าถึงยุคใหม่ที่มีความละเอียด (Fine-grained) และยืดหยุ่นสูงสุด โดยประเมินจาก **คุณลักษณะ (Attributes)** หลากหลายมิติร่วมกับนโยบายเชิงตรรกะแบบไดนามิก:

<section class="reading-concept-unit">
<h4>ผู้มีอำนาจตัดสินใจ:</h4>

เครื่องยนต์ประมวลผลนโยบาย (Policy Engine) ที่นำเอาค่าคุณลักษณะและเงื่อนไขสภาพแวดล้อมมาประเมินร่วมกันในขณะร้องขอ

</section>

<section class="reading-concept-unit">
<h4>ตัวอย่างคุณลักษณะและบริบทที่นโยบายอาจใช้ (ไม่ใช่หมวดหมู่ตายตัว):</h4>

- **Subject Attributes (คุณลักษณะของผู้ใช้):** แผนก, ตำแหน่งงาน, ระดับตำแหน่ง, สถานะการจ้างงาน
- **Object / Resource Attributes (คุณลักษณะของทรัพยากร):** ระดับชั้นความลับของไฟล์, แผนกเจ้าของข้อมูล, ประเภทของไฟล์
- **Environmental Attributes (คุณลักษณะของสภาพแวดล้อม):** เวลาที่ร้องขอ (Time of day), วันในสัปดาห์, พิกัดสถานที่ (Location / Geolocation), เครือข่ายที่เชื่อมต่อ (Subnet / Corporate IP)
- **Device Attributes (คุณลักษณะของอุปกรณ์):** ประเภทของอุปกรณ์ (Corporate Laptop vs. Personal Mobile), สถานะการเข้ารหัสเครื่อง, สถานะการติดตั้งซอฟต์แวร์ป้องกันไวรัส

</section>

<section class="reading-concept-unit">
<h4>Requested Action (การกระทำที่ร้องขอ):</h4>

ต้องประเมินร่วมกับคุณลักษณะและนโยบาย เช่น Read อาจอนุญาต แต่ Delete ไม่อนุญาต แม้เป็นผู้ใช้และไฟล์เดียวกัน

</section>

<section class="reading-concept-unit">
<h4>ตัวอย่างนโยบาย:</h4>

*"อนุญาตให้อ่าน (Read) ไฟล์สัญญาทางการเงินได้ ก็ต่อเมื่อ ผู้ใช้สังกัดแผนก Finance (Subject) และเชื่อมต่อผ่านคอมพิวเตอร์ของบริษัทที่มีการเข้ารหัส (Device) ในเวลาทำการ 08:30 - 17:00 น. (Environment) เท่านั้น"*

</section>

<div class="reading-callout tip">
  <div class="reading-callout-header">
    <svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
    <span>บันทึกขอบเขตการศึกษา: บริบทวิชาการเพิ่มเติมสำหรับ ABAC</span>
  </div>
  <p>ในเนื้อหาสไลด์การเรียนรู้เบื้องต้นได้ระบุโครงสร้างและคุณลักษณะของ ABAC ไว้อย่างชัดเจน แต่ไม่ได้ระบุรายละเอียดข้อดี-ข้อเสีย ในทางวิชาการและการสอบ ISC2 CC จุดเด่นสำคัญที่สุดของ ABAC คือ <strong>ความละเอียดระดับสูง (Fine-grained Context-Aware Access)</strong> และความสามารถในการประเมินเงื่อนไขเวลาและสถานที่ ส่วนข้อจำกัดคือ <strong>ความซับซ้อนในการประมวลผลนโยบาย (Processing Overhead)</strong> และการตรวจสอบความถูกต้องของกฎที่ซับซ้อน</p>
</div>
<h3 id="topic-3-2-models-matrix">3.2.8 Master Access Control Models Comparison Matrix: สรุปเปรียบเทียบ 4 โมเดล</h3>

การจดจำความแตกต่างระหว่างโมเดลการควบคุมการเข้าถึงทั้ง 4 แบบ เป็นจุดออกข้อสอบที่พบบ่อยที่สุดใน Domain 3:

<div class="reading-semantic-diagram" data-diagram="accessControlModels"></div>

| <div class="reading-bilingual-term"><span class="reading-term-en">**Access Control Model**</span><span class="reading-term-th">(โมเดลการควบคุม)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Decision Maker**</span><span class="reading-term-th">(ผู้ตัดสินใจให้สิทธิ์)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Primary Mechanism**</span><span class="reading-term-th">(กลไกหลักในการทำงาน)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Typical Use Case / Environment**</span><span class="reading-term-th">(สภาพแวดล้อมที่นิยมใช้)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Exam Keyword Triggers**</span><span class="reading-term-th">(คำสำคัญบ่งชี้ในข้อสอบ)</span></div> |
| :--- | :--- | :--- | :--- | :--- |
| **DAC (Discretionary)** | **Resource Owner** (เจ้าของทรัพยากร) | Access Control Lists (ACLs) กำกับที่ตัวไฟล์ | ระบบแชร์ไฟล์ทั่วไป, Windows NTFS, Unix Permissions | *"Owner decides", "File creator sets access", "Discretion"* |
| **MAC (Mandatory)** | **Central Authority** (นโยบายกลางของระบบ) | Security Labels &amp; Subject Clearances | ทางทหาร, หน่วยงานความมั่นคง, ระบบลับราชการ | *"Security Classification", "Clearance", "Top Secret", "Labels"* |
| **RBAC (Role-Based)** | **Predefined Role** (บทบาทหน้าที่งาน) | Permissions ผูกกับ Roles แล้ว User ผูกกับ Roles | องค์กรธุรกิจทั่วไป, สถาบันการเงิน, โรงพยาบาล | *"Job function", "Predefined roles", "Onboarding scalability"* |
| **ABAC (Attribute-Based)** | **Policy Engine** (ระบบประมวลผลนโยบาย) | Multiple Attributes (Subject, Object, Action, Environment) | ระบบคลาวด์ยุคใหม่, Zero Trust Architecture | *"Attributes", "Environmental conditions", "Time/Location/Device"* |

<div class="reading-example-box">
  <div class="reading-example-title">สถานการณ์ตัวอย่างในโลกจริง (Realistic Operational Scenario): การเปรียบเทียบการตัดสินใจให้สิทธิ์ใน 4 โมเดล (DAC, MAC, RBAC, ABAC)</div>
  <div class="reading-example-step"><strong>1. สถานการณ์เริ่มต้น (Initial Situation):</strong> องค์กรต้องการกำหนดนโยบายให้บุคลากรเข้าถึงเอกสารและฐานข้อมูลเวชระเบียน โดยแต่ละฝ่ายเลือกใช้โมเดลควบคุมการเข้าถึงที่เหมาะสมกับบริบทของตน</div>
  <div class="reading-example-step"><strong>2. การตัดสินใจในแต่ละโมเดล (Access Decision Mechanisms):</strong>
    <ul>
      <li><strong>Discretionary Access Control (DAC):</strong> นายแพทย์สมชายเป็นผู้สร้างไฟล์รายงานผลวิจัย "Research_2026.docx" บนระบบแชร์ไฟล์ ในฐานะ Resource Owner หมอสมชายสามารถคลิกขวาที่ไฟล์เพื่อกำหนดให้เพื่อนร่วมงานอ่านได้ และสั่งบล็อกคนอื่นได้ด้วยตนเองอย่างอิสระ (Owner sets ACLs)</li>
      <li><strong>Mandatory Access Control (MAC):</strong> หน่วยวิจัยด้านความมั่นคงกำหนดป้ายกำกับไฟล์เป็น <em>Top Secret</em> นายแพทย์สมเกียรติมี Security Clearance ระดับ <em>Top Secret</em> แต่หากไม่มี <strong>Need-to-Know</strong> ในโครงการนี้ ระบบส่วนกลางจะปฏิเสธการเข้าถึงทันที (Central Policy + Label + Clearance + Need-to-Know)</li>
      <li><strong>Role-Based Access Control (RBAC):</strong> ในระบบโรงพยาบาลส่วนหน้า มีการสร้าง Role เช่น <em>"Emergency Nurse"</em> และ <em>"Cardiologist"</em> พยาบาลที่ถูกบรรจุใน Role นี้จะได้รับสิทธิ์บันทึกสัญญาณชีพทันที แต่ไม่สามารถสั่งยาจำพวกสารเสพติดได้ ซึ่งสงวนไว้เฉพาะ Role แพทย์เท่านั้น (Predefined Job Roles)</li>
      <li><strong>Attribute-Based Access Control (ABAC):</strong> พยาบาลเข้าใช้งานระบบจากเครื่องแท็บเล็ตของโรงพยาบาลในเวลากะปฏิบัติงาน (08:00 - 16:00 น.) ผ่านเครือข่าย Wi-Fi ในหอผู้ป่วย &rarr; ระบบอนุญาตให้เข้าดูประวัติผู้ป่วยได้ แต่หากพยาบาลคนเดียวกันพยายามล็อกอินดูข้อมูลชุดเดิมจากสมาร์ตโฟนส่วนตัวเวลา 22:00 น. จากที่พัก &rarr; Policy Engine ของ ABAC จะปฏิเสธการเข้าถึงทันทีเนื่องจากเงื่อนไขเวลา สถานที่ และอุปกรณ์ไม่ตรงตามนโยบาย</li>
    </ul>
  </div>
  <div class="reading-example-takeaway">บทเรียนสำคัญ (Key Takeaway): DAC ให้สิทธิ์แก่เจ้าของไฟล์ตัดสินใจเอง, MAC บังคับใช้ตามระดับความลับและสิทธิ์ส่วนกลางจากระบบ, RBAC ยึดตามบทบาทหน้าที่งานในองค์กร, และ ABAC ประเมินแบบไดนามิกจากคุณลักษณะของผู้ใช้ ทรัพยากร และบริบทสภาพแวดล้อม (เวลา สถานที่ อุปกรณ์)</div>
</div>

</section>

<section class="reading-objective-section reading-review-section reading-structured-objective" id="domain-3-review">

## Domain 3 Summary, Key Distinctions &amp; Review Scenarios

ส่วนนี้เป็นชุดเครื่องมือทบทวนและแบบฝึกปฏิบัติสถานการณ์จำลองระดับ Domain-wide เพื่อเสริมสร้างความเข้าใจเชิงลึกสำหรับทั้ง 2 วัตถุประสงค์ใน Domain 3:
<h3 id="topic-3-review-scenarios">Domain 3 Review &amp; Practical Analysis</h3>
<span id="topic-3-review-distinctions" class="reading-topic-anchor" aria-hidden="true"></span>
<span id="topic-3-review-traps" class="reading-topic-anchor" aria-hidden="true"></span>
<span id="topic-3-review-quickref" class="reading-topic-anchor" aria-hidden="true"></span>

#### 1. ตารางเปรียบเทียบคำที่มักสับสนในข้อสอบ (Concept Distinctions)

<div class="reading-distinction-grid">
  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>1. Provisioning vs. Deprovisioning</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Provisioning</strong>
        <div class="reading-distinction-desc">กระบวนการจัดเตรียม สร้างตัวตนดิจิทัล และจัดสรรสิทธิ์การเข้าถึงให้แก่ผู้ใช้เริ่มต้นทำงาน (Give Access)</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Deprovisioning</strong>
        <div class="reading-distinction-desc">กระบวนการเพิกถอนสิทธิ์ ระงับการใช้งาน หรือปิดบัญชีเมื่อหมดความจำเป็นหรือพ้นสภาพ (Remove / Disable Access)</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>2. Access Review vs. Deprovisioning</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Periodic Access Review</strong>
        <div class="reading-distinction-desc">การตรวจสอบและทบทวนความถูกต้องของสิทธิ์ผู้ใช้งานเป็นระยะ เพื่อค้นหาสิทธิ์ตกค้างหรือสิทธิ์ที่เกินจำเป็น</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Deprovisioning</strong>
        <div class="reading-distinction-desc">การลงมือปฏิบัติเพื่อเพิกถอนหรือระงับสิทธิ์การเข้าถึงที่เกิดขึ้นทันทีเมื่อมีเหตุการณ์กระตุ้น (Triggers) หรือหลังผลการตรวจพบ</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>3. Principle of Least Privilege vs. Segregation of Duties</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Principle of Least Privilege (PoLP)</strong>
        <div class="reading-distinction-desc">จำกัดสิทธิ์ของบุคคลคนเดียวให้มีเฉพาะเท่าที่จำเป็นอย่างยิ่งยวดต่องาน (Minimum Necessary Access)</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Segregation of Duties (SoD)</strong>
        <div class="reading-distinction-desc">แบ่งขั้นตอนของกระบวนการงานสำคัญให้ใช้คนมากกว่าหนึ่งคนรับผิดชอบร่วมกัน (Multiple People) เพื่อป้องกันการทุจริต</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>4. Privilege Creep vs. Excessive Permissions</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Privilege Creep (Accumulation)</strong>
        <div class="reading-distinction-desc">การที่สิทธิ์ค่อย ๆ สะสมเพิ่มขึ้นจากการเปลี่ยนบทบาทหรือย้ายฝ่าย (Mover event) โดยสิทธิ์เดิมไม่ได้ถูกเพิกถอนออกไป</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Excessive Permissions</strong>
        <div class="reading-distinction-desc">การได้รับสิทธิ์มากเกินความจำเป็นตั้งแต่เริ่มต้น (Provisioning) หรือสิทธิ์ที่กว้างเกินขอบเขตงานโดยรวม</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>5. DAC vs. MAC</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Discretionary Access Control (DAC)</strong>
        <div class="reading-distinction-desc">เจ้าของทรัพยากร (Resource Owner) มีดุลยพินิจและอำนาจเด็ดขาดในการกำหนดสิทธิ์ให้ผู้อื่น</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Mandatory Access Control (MAC)</strong>
        <div class="reading-distinction-desc">นโยบายระบบส่วนกลาง (Central Authority) บังคับใช้สิทธิ์ตาม Security Labels และ Clearances ผู้ใช้แก้ไขเองไม่ได้</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>6. RBAC vs. ABAC</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Role-Based Access Control (RBAC)</strong>
        <div class="reading-distinction-desc">สิทธิ์ผูกกับตำแหน่งงานหรือบทบาทที่กำหนดไว้ล่วงหน้า (Predefined Job Roles) เหมาะสำหรับการขยายขนาดในองค์กร</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Attribute-Based Access Control (ABAC)</strong>
        <div class="reading-distinction-desc">สิทธิ์ถูกประเมินแบบไดนามิกจากคุณลักษณะหลากหลายด้าน (Subject, Object, Requested Action, Environment และอาจใช้ Device Posture)</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>7. Authentication vs. Authorization</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Authentication (AuthN)</strong>
        <div class="reading-distinction-desc">การพิสูจน์ตัวตนที่ผู้ใช้กล่าวอ้าง (Prove the claimed identity) ผ่านข้อมูลประจำตัว เช่น รหัสผ่าน หรือไบโอเมตริกซ์</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Authorization (AuthZ)</strong>
        <div class="reading-distinction-desc">การตรวจสอบและกำหนดว่าผู้ใช้ที่ผ่านการยืนยันตัวตนแล้วมีสิทธิ์ทำอะไรได้บ้าง (What are you allowed to do?)</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>8. Identity Proofing vs. Authentication</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Identity Proofing (NIST SP 800-63A)</strong>
        <div class="reading-distinction-desc">การตรวจสอบอัตลักษณ์และหลักฐานในโลกจริง (เช่น บัตรประชาชน) ก่อนการออกรหัสดิจิทัล (Enrollment)</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Authentication (NIST SP 800-63B)</strong>
        <div class="reading-distinction-desc">การยืนยันว่าผู้ล็อกอินเป็นผู้ครอบครองข้อมูลประจำตัวดิจิทัล (Tokens / Credentials) ที่ถูกต้องจริงในการใช้งานประจำวัน</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>9. Logical vs. Physical Access Controls</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Logical Access Controls</strong>
        <div class="reading-distinction-desc">การควบคุมทางเทคโนโลยี ซอฟต์แวร์ และนโยบาย เพื่อจำกัดการเข้าถึงทรัพยากรดิจิทัล (Data, Systems, Networks)</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Physical Access Controls</strong>
        <div class="reading-distinction-desc">การควบคุมทางกายภาพ เพื่อป้องกันการเข้าถึงสถานที่ อาคาร ห้องเซิร์ฟเวอร์ และอุปกรณ์ฮาร์ดแวร์โดยตรง</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>10. Disabling vs. Deleting Accounts</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Disable Account (ระงับการใช้งาน)</strong>
        <div class="reading-distinction-desc">ปิดการใช้งานบัญชีโดยผู้ดูแล (Administrative Disable) แตกต่างจาก Lockout; การเก็บบัญชีและ Audit Logs ต้องเป็นไปตามนโยบายและความสัมพันธ์ของระบบ</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Delete Account (ลบทิ้งถาวร)</strong>
        <div class="reading-distinction-desc">การลบบัญชีถาวร ต้องพิจารณานโยบายการเก็บรักษา หลักฐาน และความเป็นเจ้าของไฟล์ ผลต่อ Audit Logs ขึ้นอยู่กับระบบ ไม่ใช่ว่าการลบบัญชีทำลาย Log เสมอไป</div>
      </div>
    </div>
  </div>
</div>

#### 2. ข้อสังเกตและจุดจำสำคัญสำหรับข้อสอบ (Exam Traps)

- ถ้าข้อสอบถามถึง **"ยังไม่ได้กำหนดบทบาทและสิทธิ์ที่งานต้องใช้ ก่อนให้สิทธิ์เข้าถึง (Grant Access) ควรทำอะไร"** → ให้เลือก **Define Roles and Responsibilities**
- ถ้าข้อสอบถามถึง **"กระบวนการสร้างบัญชี กำหนดบทบาท และให้สิทธิ์เข้าถึงเริ่มต้น"** → ให้เลือก **Provisioning**
- ถ้าข้อสอบถามถึง **"สิทธิ์เก่าสะสมเพิ่มขึ้นเรื่อย ๆ เมื่อพนักงานเปลี่ยนบทบาทหรือย้ายฝ่าย"** → ให้เลือก **Privilege Accumulation / Privilege Creep**
- ถ้าข้อสอบถามถึง **"บัญชีของพนักงานที่ลาออกไปแล้วแต่ยังค้างอยู่ในระบบ"** → ให้เลือก **Orphaned Accounts**
- ถ้าข้อสอบถามถึง **"ผู้สร้างรายการไม่สามารถอนุมัติรายการของตนเองได้"** → ให้เลือก **Segregation of Duties (SoD)**
- ถ้าข้อสอบถามถึง **"หนึ่งกระบวนการสำคัญต้องใช้คนมากกว่าหนึ่งคนรับผิดชอบ"** → ให้เลือก **Segregation of Duties (SoD)**
- ถ้าข้อสอบถามถึง **"จำกัดสิทธิ์ให้มีเฉพาะเท่าที่จำเป็นอย่างยิ่งยวดต่องาน"** → ให้เลือก **Principle of Least Privilege (PoLP)**
- ถ้าข้อสอบถามถึง **"เจ้าของไฟล์เป็นผู้ตัดสินใจกำหนดสิทธิ์การเข้าถึงด้วยตนเอง"** → ตอบ **DAC (Discretionary Access Control)**
- ถ้าข้อสอบถามถึง **"การควบคุมการเข้าถึงโดยใช้ Security Classification, Labels และ Clearance"** → ตอบ **MAC (Mandatory Access Control)**
- ถ้าข้อสอบถามถึง **"การควบคุมที่ผู้ใช้หรือเจ้าของไฟล์ไม่มีสิทธิ์เปลี่ยนแปลงการตั้งค่าได้เอง"** → ตอบ **MAC (Mandatory Access Control)**
- ถ้าข้อสอบถามถึง **"การให้สิทธิ์เข้าถึงตามหน้าที่การทำงาน (Job Function / Role)"** → ตอบ **RBAC (Role-Based Access Control)**
- ถ้าข้อสอบถามถึง **"การควบคุมการเข้าถึงที่ประเมินเวลา สถานที่ อุปกรณ์ และแผนกแบบไดนามิก"** → ตอบ **ABAC (Attribute-Based Access Control)**
- ถ้าข้อสอบถามถึง **"การเพิกถอนสิทธิ์พนักงานที่ลาออก ควรทำอย่างไรเป็นแนวปฏิบัติที่ดีที่สุด"** → ตอบ **Disable Account** (ไม่ใช่ Delete Account ทันที)
- ถ้าข้อสอบถามถึง **"การตรวจสอบความมีอยู่จริงของบุคคลในโลกจริงก่อนออกรหัสดิจิทัล"** → ตอบ **Identity Proofing (NIST SP 800-63A)**

#### 3. ตารางสรุปคำสำคัญบ่งชี้แนวคิด (Keyword-to-Concept Matrix)

| <div class="reading-bilingual-term"><span class="reading-term-en">**Concept**</span><span class="reading-term-th">(แนวคิดสำคัญ)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Exam Trigger Keywords**</span><span class="reading-term-th">(คำค้นพบในโจทย์ข้อสอบ)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Core Purpose**</span><span class="reading-term-th">(วัตถุประสงค์หลัก)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Practical Scenario Example**</span><span class="reading-term-th">(ตัวอย่างสถานการณ์จริง)</span></div> |
| :--- | :--- | :--- | :--- |
| **Provisioning** | "Create identity", "Grant required access", "Onboarding" | จัดสรรตัวตนดิจิทัลและสิทธิ์เริ่มต้นทำงาน | พนักงานใหม่ได้รับการสร้าง AD User และมอบสิทธิ์ ERP |
| **Deprovisioning** | "Disable access", "Termination", "Contract ended" | ระงับและเพิกถอนสิทธิ์เมื่อหมดความจำเป็น | ระงับบัญชี VPN และอีเมลทันทีที่พนักงานพ้นสภาพ |
| **Periodic Review** | "Regular review", "Audit findings", "Verify permissions" | ตรวจสอบความถูกต้องของสิทธิ์เป็นระยะ | ผู้จัดการตรวจสอบรายชื่อสิทธิ์ของทีมงานทุก 3 เดือน |
| **Privilege Creep** | "Role change", "Accumulated rights", "Mover event" | ระบุสิทธิ์ตกค้างจากการย้ายแผนก | ย้ายจาก Finance ไป IT แต่ยังเปิดดูไฟล์การเงินได้ |
| **Least Privilege** | "Minimum necessary access", "Limit blast radius" | ป้องกันความเสียหายลุกลามเมื่อบัญชีถูกแฮก | Helpdesk รีเซ็ตรหัสผ่านได้แต่ไม่มีสิทธิ์ Domain Admin |
| **SoD** | "Multiple people", "Creator cannot approve", "Prevent fraud" | ป้องกันการทุจริตและความผิดพลาดร้ายแรง | ผู้ขอซื้อสินค้าต้องไม่ใช่บุคคลเดียวกับผู้อนุมัติจ่ายเงิน |
| **DAC** | "Resource owner decides", "File creator", "NTFS/ACL" | เจ้าของข้อมูลจัดการสิทธิ์ตามความพอใจ | ผู้สร้างไฟล์กำหนดสิทธิ์ Read/Write ให้เพื่อนร่วมงาน |
| **MAC** | "Security labels", "Clearance", "Central authority" | บังคับใช้นโยบายส่วนกลางเพื่อจำกัดการเปิดเผยข้อมูล | ระบบทหารตรวจ Clearance, Need-to-Know และนโยบายที่เกี่ยวข้องก่อนอนุญาตให้อ่านเอกสารลับ |
| **RBAC** | "Predefined role", "Job function", "Scalability" | บริหารสิทธิ์พนักงานจำนวนมากอย่างเป็นระบบ | พยาบาลทุกคนในแผนกได้รับสิทธิ์ดูเวชระเบียนเหมือนกัน |
| **ABAC** | "Attributes", "Environment", "Time/Device/Location" | ควบคุมการเข้าถึงแบบละเอียดตามบริบท | เข้าถึงข้อมูลการเงินได้เฉพาะเครื่องบริษัทในเวลาทำการ |

#### 4. สถานการณ์จำลองและแนวคิดการวิเคราะห์ (Review Scenarios)

:::scenario
id: 1
badge: Scenario 01
topic: Roles Definition & Access Prerequisite
situation: องค์กรกำลังเริ่มรับพนักงานใหม่จำนวนมากในสายงานพัฒนาซอฟต์แวร์ โดยยังไม่ได้กำหนดบทบาทและสิทธิ์ที่แต่ละงานต้องใช้ ผู้บริหารฝ่ายความมั่นคงปลอดภัยได้กำชับทีม IT Admin ว่าก่อนที่จะเริ่มทำการอนุมัติหรือมอบสิทธิ์การเข้าถึง (Grant Access) ให้กับระบบฐานข้อมูลและซอร์สโค้ดของบริษัท จะต้องดำเนินการขั้นตอนใดให้แล้วเสร็จอย่างเป็นทางการก่อน
question: ขั้นตอนสำคัญที่สุดที่องค์กรต้องดำเนินการให้ชัดเจนก่อนทำการให้สิทธิ์การเข้าถึง (Grant Access) แก่ผู้ใช้คืออะไร?
answer: Define Roles and Responsibilities — กำหนดบทบาทและหน้าที่ความรับผิดชอบ
reasoning: ตามหลักการบริหารจัดการตัวตนและการเข้าถึง (IAM) องค์กรจะต้องทำการ "กำหนดบทบาทและหน้าที่ความรับผิดชอบ (Define Roles and Responsibilities)" ให้ชัดเจนก่อนจัดสรรสิทธิ์ในกรณีที่ยังไม่กำหนดไว้ เพื่อให้ทราบว่าหน้าที่งาน (Job Function) นั้นต้องการสิทธิ์ใดบ้างที่จำเป็นอย่างแท้จริง การให้สิทธิ์โดยไม่มีการกำหนดบทบาทล่วงหน้าจะนำไปสู่ปัญหาการให้สิทธิ์เกินจำเป็น (Excessive Permissions)
:::

:::scenario
id: 2
badge: Scenario 02
topic: Identity Provisioning
situation: มีพนักงานใหม่เพิ่งเริ่มงานในแผนกการเงิน ฝ่ายบุคคลได้ส่งเอกสารส่งมอบงานให้ทีม IT เพื่อสร้างบัญชีผู้ใช้งานใหม่ กำหนดรหัสประจำตัวเฉพาะ (Unique ID) ผูกสิทธิ์ตามบทบาท Finance Staff มอบสิทธิ์เข้าถึงโฟลเดอร์งบประมาณ และออกบัตร Smart Card พร้อมรหัสผ่านเริ่มต้นสำหรับการยืนยันตัวตน
question: กระบวนการสร้างตัวตน มอบหมายบทบาท สิทธิ์ และการออกข้อมูลประจำตัวสำหรับเข้าใช้งานระบบทั้งหมดนี้ เรียกว่าอะไร?
answer: Provisioning — การจัดสรรสิทธิ์และตัวตน
reasoning: Provisioning คือกระบวนการเตรียมและจัดสรรทรัพยากรตัวตน (Identity Lifecycle Management) ซึ่งครอบคลุมตั้งแต่การสร้าง User Account, การกำหนด Unique Identity, การผูก Roles, การให้ Permissions, การเปิดสิทธิ์เข้าถึง Applications ตลอดจนการออก Authentication Credentials เพื่อให้ผู้ใช้สามารถเริ่มต้นทำงานได้
:::

:::scenario
id: 3
badge: Scenario 03
topic: Privilege Accumulation / Creep
situation: พนักงานคนหนึ่งเคยทำงานในฝ่ายบริการลูกค้า (Customer Support) และได้รับสิทธิ์เข้าถึงข้อมูลประวัติการซื้อของลูกค้า ต่อมาได้รับการเลื่อนตำแหน่งและย้ายไปอยู่ฝ่ายการตลาด (Marketing) แม้จะได้รับสิทธิ์ใหม่สำหรับงานการตลาดแล้ว แต่ทีม IT ไม่ได้เพิกถอนสิทธิ์เก่าของฝ่ายบริการลูกค้าออก ทำให้พนักงานรายนี้สามารถเข้าถึงข้อมูลของทั้งสองฝ่ายได้พร้อมกัน
question: ปรากฏการณ์ที่ผู้ใช้มีสิทธิ์ในระบบสะสมเพิ่มขึ้นเรื่อย ๆ จากการเปลี่ยนบทบาทหรือย้ายแผนกโดยไม่มีการลบสิทธิ์เก่าออก เรียกว่าอะไร?
answer: Privilege Accumulation / Privilege Creep — การสะสมสิทธิ์เกินจำเป็น
reasoning: Privilege Accumulation หรือ Privilege Creep เกิดขึ้นเมื่อพนักงานเปลี่ยนบทบาท หน้าที่ หรือย้ายแผนก (Mover event) แล้วได้รับสิทธิ์ใหม่เพิ่มเข้ามา แต่สิทธิ์เดิมที่ไม่จำเป็นต่องานปัจจุบันไม่ถูกเพิกถอนออกไป ส่งผลให้สิทธิ์การเข้าถึงพอกพูนขึ้นเรื่อย ๆ จนละเมิดหลักการสิทธิ์ขั้นต่ำที่จำเป็น (Least Privilege)
:::

:::scenario
id: 4
badge: Scenario 04
topic: Segregation of Duties (SoD)
situation: บริษัทกำหนดนโยบายทางการเงินว่า พนักงานผู้ทำหน้าที่กรอกข้อมูลคำขอสั่งซื้อสินค้า (Purchase Requisition) จะต้องไม่ใช่บุคคลเดียวกับผู้มีอำนาจกดอนุมัติการสั่งซื้อ (Payment Approval) และการกระทบยอดทางบัญชี (Reconciliation) จะต้องทำโดยเจ้าหน้าที่อีกคนหนึ่ง
question: นโยบายที่ป้องกันไม่ให้บุคคลใดบุคคลหนึ่งมีอำนาจดำเนินกระบวนการที่สำคัญตั้งแต่ต้นจนจบเพียงลำพังนี้ สอดคล้องกับหลักการใด?
answer: Segregation of Duties (SoD) — การแบ่งแยกหน้าที่ความรับผิดชอบ
reasoning: Segregation of Duties (SoD) หรือ Separation of Duties มีหลักการสำคัญคือ การแบ่งขั้นตอนการทำงานที่สำคัญ (Critical Tasks) ออกเป็นส่วน ๆ และมอบหมายให้ผู้ปฏิบัติงานมากกว่าหนึ่งคน (Multiple People) เพื่อป้องกันการทุจริต (Fraud) ความผิดพลาด (Errors) และการกระทำโดยไม่ได้รับอนุญาต โดยกฎทองคือ "ผู้สร้างรายการต้องไม่สามารถอนุมัติรายการของตนเองได้"
:::

:::scenario
id: 5
badge: Scenario 05
topic: Principle of Least Privilege (PoLP)
situation: ผู้บริหารระบบเครือข่ายตั้งค่านโยบายความปลอดภัยให้เจ้าหน้าที่ฝ่ายสนับสนุนด้านเทคนิค (Helpdesk) สามารถทำได้เพียงแค่การรีเซ็ตรหัสผ่านของผู้ใช้ทั่วไปเท่านั้น โดยไม่สามารถเข้าถึงฐานข้อมูลเงินเดือน ไม่สามารถแก้ไขไฟล์คอนฟิกูเรชันของไฟร์วอลล์ และไม่ได้รับสิทธิ์ Domain Admin
question: การจำกัดสิทธิ์การเข้าถึงทรัพยากรสารสนเทศให้มีเฉพาะเท่าที่จำเป็นอย่างยิ่งยวดต่อการปฏิบัติหน้าที่ตามตำแหน่งงานเท่านั้น สอดคล้องกับหลักการใด?
answer: Principle of Least Privilege (PoLP) — หลักการให้สิทธิ์ขั้นต่ำที่จำเป็น
reasoning: Principle of Least Privilege (PoLP) คือหลักการความมั่นคงปลอดภัยพื้นฐานที่กำหนดให้ผู้ใช้ ระบบ หรือกระบวนการ ได้รับสิทธิ์ในการเข้าถึงและทำงานเฉพาะเท่าที่จำเป็นอย่างแท้จริงต่อการทำหน้าที่ของตนเท่านั้น (Minimum Necessary Access) เพื่อลดผลกระทบหากบัญชีดังกล่าวถูกแฮกหรือถูกนำไปใช้ในทางที่ผิด
:::

:::scenario
id: 6
badge: Scenario 06
topic: Discretionary Access Control (DAC)
situation: นักวิจัยในแผนก R&amp;D ได้สร้างเอกสารผลการทดลองลับขึ้นมาบนระบบแชร์ไฟล์ของแผนก ในฐานะผู้สร้างไฟล์ เธอจึงสามารถเปิดการตั้งค่าของไฟล์และเลือกกำหนดได้ด้วยตนเองว่าจะอนุญาตให้เพื่อนร่วมทีมคนใดอ่านได้ (Read) ใครแก้ไขได้ (Write) และใครที่ถูกห้ามเข้าถึงอย่างเด็ดขาด
question: รูปแบบการควบคุมการเข้าถึงที่ให้อำนาจแก่ "เจ้าของทรัพยากร" (Resource Owner) เป็นผู้ตัดสินใจและกำหนดสิทธิ์แก่ผู้อื่นตามดุลยพินิจของตน เรียกว่าอะไร?
answer: Discretionary Access Control (DAC) — การควบคุมการเข้าถึงตามดุลยพินิจของเจ้าของ
reasoning: ในโมเดล Discretionary Access Control (DAC) ผู้เป็นเจ้าของข้อมูลหรือทรัพยากร (Resource Owner) มีสิทธิ์ขาดในการกำหนดและเปลี่ยนแปลงสิทธิ์การเข้าถึงทรัพยากรนั้น ๆ ได้ตามดุลยพินิจของตนเอง (เช่น สิทธิ์ NTFS หรือ Unix File Permissions) ข้อดีคือมีความยืดหยุ่นสูง แต่ข้อเสียคือเจ้าของอาจเผลอให้สิทธิ์ที่หละหลวมจนเกิดความเสี่ยงด้านความปลอดภัย
:::

:::scenario
id: 7
badge: Scenario 07
topic: Mandatory Access Control (MAC)
situation: ในระบบสารสนเทศของหน่วยงานความมั่นคง เอกสารทุกฉบับจะถูกระบบตีตรากำกับระดับชั้นความลับอย่างเข้มงวด เช่น Confidential, Secret หรือ Top Secret ผู้ใช้งานจะสามารถเปิดอ่านเอกสารได้ก็ต่อเมื่อระดับความไว้วางใจหรือระดับการตรวจสอบประวัติ (Security Clearance) ของผู้ใช้นั้นมีระดับเท่ากับหรือสูงกว่าระดับชั้นความลับของเอกสาร และต้องมี Need-to-Know พร้อมผ่านนโยบายที่เกี่ยวข้องด้วย โดยผู้ใช้ไม่มีสิทธิ์เปลี่ยนแปลงป้ายกำกับของเอกสารด้วยตนเอง
question: รูปแบบการควบคุมการเข้าถึงที่ถูกบังคับใช้โดยนโยบายกลางของระบบโดยพิจารณาจาก "ป้ายกำกับความลับ" (Security Labels) และ "ระดับความไว้วางใจ" (Clearance) ของผู้ใช้ เรียกว่าอะไร?
answer: Mandatory Access Control (MAC) — การควบคุมการเข้าถึงแบบบังคับ
reasoning: Mandatory Access Control (MAC) เป็นโมเดลการควบคุมที่บังคับใช้นโยบายส่วนกลาง โดยอำนาจการตัดสินใจไม่ได้อยู่ที่ผู้ใช้หรือเจ้าของไฟล์ แต่อยู่ที่นโยบายของระบบส่วนกลาง (Central Authority) การเข้าถึงถูกควบคุมผ่านการเปรียบเทียบระหว่าง Security Label ของวัตถุ (Object) กับ Security Clearance ของผู้ใช้ (Subject) นิยมใช้ในองค์กรทางทหารและหน่วยงานรัฐบาลระดับสูง
:::

:::scenario
id: 8
badge: Scenario 08
topic: Role-Based Access Control (RBAC)
situation: โรงพยาบาลแห่งหนึ่งกำหนดกลุ่มสิทธิ์การใช้งานระบบเวชระเบียนอิเล็กทรอนิกส์ไว้ล่วงหน้า เช่น บทบาท "พยาบาลประจำตึก" สามารถดูประวัติคนไข้และบันทึกสัญญาณชีพได้, บทบาท "แพทย์เจ้าของไข้" สามารถสั่งยาได้, และบทบาท "เจ้าหน้าที่การเงิน" ดูได้เฉพาะข้อมูลค่ารักษาพยาบาล เมื่อมีพยาบาลใหม่เข้ามาทำงาน IT เพียงแค่กำหนดให้ผู้ใช้อยู่ในกลุ่มบทบาทพยาบาล ก็จะได้รับสิทธิ์ทั้งหมดที่พยาบาลพึงมีทันที
question: รูปแบบการควบคุมการเข้าถึงที่กำหนดสิทธิ์ไว้กับ "บทบาทหน้าที่การทำงาน" (Job Roles) แล้วนำผู้ใช้ไปผูกไว้กับบทบาทเหล่านั้น เรียกว่าอะไร?
answer: Role-Based Access Control (RBAC) — การควบคุมการเข้าถึงตามบทบาทหน้าที่
reasoning: Role-Based Access Control (RBAC) คือโมเดลที่ผูกสิทธิ์ (Permissions) ไว้กับบทบาทหน้าที่ (Roles) ภายในองค์กร จากนั้นจึงมอบหมายบทบาทนั้นให้กับผู้ใช้งาน โมเดลนี้ช่วยให้การบริหารจัดการสิทธิ์ทำได้ง่าย รวดเร็ว และรองรับการขยายตัวขององค์กร (Scalability) ได้เป็นอย่างดีเมื่อเทียบกับการให้สิทธิ์รายบุคคล
:::

:::scenario
id: 9
badge: Scenario 09
topic: Attribute-Based Access Control (ABAC)
situation: บริษัทด้านการเงินแห่งหนึ่งกำหนดเงื่อนไขการเข้าถึงระบบโอนเงินข้ามประเทศไว้ว่า: ผู้ใช้จะต้องมีตำแหน่งเป็น "ผู้จัดการฝ่ายการเงิน" (Subject Attribute), เข้าถึงผ่าน "คอมพิวเตอร์แล็ปท็อปของบริษัทที่มีการเข้ารหัสฮาร์ดดิสก์และต่อผ่านเครือข่ายสำนักงานเท่านั้น" (Device &amp; Location Attributes), และต้องทำรายการโอนเงิน (Requested Action) "ในวันจันทร์-ศุกร์ ระหว่างเวลา 08:30 - 17:00 น." (Environmental Attributes) เท่านั้น หากอยู่นอกเงื่อนไขเหล่านี้ระบบจะปฏิเสธการเข้าถึงทันที
question: รูปแบบการควบคุมการเข้าถึงที่นำเอาคุณลักษณะหลายด้าน ทั้งตัวผู้ใช้ ทรัพยากร อุปกรณ์ และสภาพแวดล้อม มาประมวลผลร่วมกันแบบไดนามิก เรียกว่าอะไร?
answer: Attribute-Based Access Control (ABAC) — การควบคุมการเข้าถึงตามคุณลักษณะและบริบท
reasoning: Attribute-Based Access Control (ABAC) เป็นโมเดลการควบคุมขั้นสูงที่ประเมินคุณลักษณะ (Attributes) หลากหลายมิติอย่างยืดหยุ่นและละเอียด (Fine-grained) ได้แก่ Subject (ผู้ใช้), Object/Resource (ข้อมูล), Action (การกระทำ) และ Environment (เวลา, พิกัดสถานที่, ประเภทอุปกรณ์, สถานะความปลอดภัย) เพื่อตัดสินใจอนุญาตหรือปฏิเสธแบบเรียลไทม์
:::

:::scenario
id: 10
badge: Scenario 10
topic: Identity Deprovisioning &amp; Account Retention
situation: ตามนโยบายองค์กรต้องเก็บบัญชีที่ปิดใช้งานเพื่อการตรวจสอบและการโอนความเป็นเจ้าของไฟล์ พนักงานฝ่ายขายได้ยื่นใบลาออกและทำงานวันสุดท้ายเสร็จสิ้น ทีม IT ได้รับแจ้งคำสั่งจึงทำการระงับการใช้งานบัญชี (Disable Account), เพิกถอนสิทธิ์การเข้าถึง VPN, อีเมล และระบบ CRM ทั้งหมดทันที แต่ไม่ได้ทำการลบชื่อบัญชีและประวัติการทำรายการทิ้งไปจากฐานข้อมูล Active Directory เพื่อเก็บไว้ใช้ในการตรวจสอบย้อนหลัง (Audit Trail)
question: กระบวนการเพิกถอนสิทธิ์และระงับการเข้าถึงทรัพยากรเมื่อพนักงานสิ้นสุดสภาพการทำงานนี้ เรียกว่าอะไร และเหตุใดจึงควรใช้วิธี Disable มากกว่า Delete ทันที?
answer: Deprovisioning — การเพิกถอนสิทธิ์ โดยเลือก Disable เพื่อรักษาประวัติการตรวจสอบ (Audit Trail)
reasoning: Deprovisioning คือการเพิกถอนหรือระงับสิทธิ์ทั้งหมดเมื่อหมดความจำเป็น (เช่น ลาออก ถูกเลิกจ้าง หรือหมดสัญญาจ้าง) และตามนโยบายการเก็บรักษาขององค์กรในสถานการณ์นี้ ไม่ควรลบบัญชีผู้ใช้ทิ้งทันที (Delete) แต่ควรระงับการใช้งาน (Disable) เพื่อรักษาประวัติการทำงาน บันทึกการตรวจสอบย้อนหลัง (Audit Logs) และป้องกันการสูญหายของความเป็นเจ้าของไฟล์ในระบบ
:::

:::scenario
id: 11
badge: Scenario 11
topic: Periodic Access Review &amp; Orphaned Accounts
situation: ในการตรวจสอบความมั่นคงปลอดภัยประจำไตรมาส ผู้ตรวจสอบภายในพบว่ามีบัญชีผู้ใช้งานระบบ ERP จำนวน 8 บัญชีที่ยังคงเปิดใช้งานอยู่ ทั้งที่สัญญาจ้างของพนักงานภายนอก (Contractors) ที่เป็นเจ้าของบัญชีเหล่านั้นได้สิ้นสุดลงไปแล้วเมื่อ 3 เดือนก่อน
question: บัญชีผู้ใช้ที่ผู้ถือครองพ้นสภาพไปแล้วแต่ยังคงค้างอยู่ในระบบนี้เรียกว่าอะไร และกระบวนการใดที่ช่วยตรวจพบปัญหานี้ได้อย่างสม่ำเสมอ?
answer: Orphaned Accounts (บัญชีไร้เจ้าของ) ตรวจพบผ่าน Periodic Access Review (การทบทวนสิทธิ์เป็นระยะ)
reasoning: บัญชีที่ยังคงเปิดใช้งานค้างอยู่โดยไม่มีผู้รับผิดชอบหรือผู้ใช้งานจริงที่ได้รับอนุญาตหลงเหลืออยู่ เรียกว่า "Orphaned Accounts" ซึ่งมักเกิดจากกระบวนการ Deprovisioning ที่บกพร่อง การทำ "Periodic Access Review" หรือการตรวจสอบทบทวนสิทธิ์ของผู้ใช้งานในระบบอย่างสม่ำเสมอ เป็นมาตรการสำคัญในการค้นพบและกำจัดบัญชีเหล่านี้เพื่อลดความเสี่ยงจากการถูกนำไปใช้ในทางมิชอบ
:::

:::scenario
id: 12
badge: Scenario 12
topic: NIST SP 800-63: Identity Proofing vs Authentication
situation: ประชาชนต้องการสมัครใช้งานแอปพลิเคชันพอร์ทัลบริการภาครัฐ ในขั้นตอนแรก ผู้สมัครจะต้องเดินทางไปแสดงตนที่จุดบริการพร้อมแสดงบัตรประชาชนตัวจริงและสแกนใบหน้าเพื่อยืนยันว่าตนเองคือบุคคลที่มีตัวตนอยู่จริงตามกฎหมาย จากนั้นจึงได้รับสิทธิ์ให้ตั้งชื่อบัญชีและรหัสผ่านสำหรับการเข้าสู่ระบบในครั้งต่อไปจากที่บ้าน
question: ขั้นตอนการตรวจสอบเอกสารและอัตลักษณ์บุคคลในโลกจริงก่อนการออกบัตรประจำตัวดิจิทัลนี้ สอดคล้องกับฟังก์ชันใดของ NIST SP 800-63?
answer: Identity Proofing &amp; Enrollment (NIST SP 800-63A) — การพิสูจน์ตัวตนในโลกจริง
reasoning: ตามมาตรฐาน NIST SP 800-63 ฟังก์ชัน "Identity Proofing" (SP 800-63A) คือกระบวนการตรวจสอบความมีอยู่จริงและความถูกต้องของตัวตนบุคคลในโลกจริง (Real-world Identity Verification) ก่อนการออกข้อมูลประจำตัวดิจิทัล ในขณะที่ "Authentication" (SP 800-63B) คือการตรวจสอบว่าผู้ที่กำลังล็อกอินในระบบคือผู้ครอบครองข้อมูลประจำตัว (Authenticator) ที่ถูกต้องจริง
:::

</section>