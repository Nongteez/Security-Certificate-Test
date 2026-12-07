<p class="reading-lead">สรุปและเรียบเรียงเนื้อหาฉบับสมบูรณ์สำหรับเตรียมสอบ ISC2 Certified in Cybersecurity (CC) ฉบับปรับปรุงปี 2026 ใน Domain 3: Identity and Access Management (IAM) Concepts — แนวคิดการบริหารตัวตนและการเข้าถึง (น้ำหนักข้อสอบ 20%) ครอบคลุมการบริหารจัดการวงจรชีวิตของตัวตนดิจิทัล (Identity Life Cycle Management: Joiner-Mover-Leaver, Provisioning, Periodic Access Review, Deprovisioning), กรอบมาตรฐานและเครื่องมืออัตลักษณ์ (NIST SP 800-63, Directory Services, IdPs), หลักการสิทธิ์ขั้นต่ำ (Principle of Least Privilege), การแบ่งแยกหน้าที่ความรับผิดชอบ (Segregation of Duties), และโมเดลการควบคุมการเข้าถึงเชิงตรรกะแบบครบวงจร (DAC, MAC, RBAC, ABAC)</p>

<section class="reading-objective-section reading-structured-objective" id="obj-3-1">

## Objective 3.1: Understand Identity Life Cycle Management

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>การบริหารจัดการตัวตนและการเข้าถึง (Identity and Access Management: IAM) เป็นรากฐานสำคัญที่สุดในการควบคุมความมั่นคงปลอดภัย:</p>

<h3 id="topic-3-1-jml-lifecycle" style="margin-top:var(--space-xl)">3.1.1 IAM Overview &amp; The JML Lifecycle: วงจรชีวิตตัวตนดิจิทัล</h3>

**IAM (Identity and Access Management)** คือนโยบาย กระบวนการ และเทคโนโลยีที่องค์กรใช้กำกับว่า **ใคร** เข้าถึง **ทรัพยากรใด** ได้ และ **ภายใต้เงื่อนไขใด** เป้าหมายคือให้ผู้ใช้ที่ถูกต้องเข้าถึงทรัพยากรที่จำเป็นได้ในเวลาที่เหมาะสม และกันผู้ไม่มีสิทธิ์ออกจากข้อมูลขององค์กร

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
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

<h4 style="margin-top:calc(var(--space-xl) + var(--space-xs))">ห้ากิจกรรมหลักของ IAM</h4>

งานของ IAM มักสรุปเป็นห้ากิจกรรมที่เกี่ยวข้องกัน **Identity → Access → Control → Review → Remove** ลูกศรนี้เป็นภาพช่วยจำ ไม่ใช่ขั้นตอนที่ทำครั้งเดียวจบ ผลการทบทวนอาจนำไปสู่การปรับสิทธิ์ใหม่ และการถอนสิทธิ์บางส่วนเกิดได้ทุกเมื่อที่สิทธิ์หมดความจำเป็น

<ul class="re-rows">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="user" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><span><strong>Identity</strong> — สร้างและระบุตัวตนดิจิทัลที่ไม่ซ้ำกันของผู้ใช้หรือระบบ</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="user-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg><span><strong>Access</strong> — ให้สิทธิ์ตามบทบาทและความจำเป็นของงาน (Provisioning)</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="lock" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg><span><strong>Control</strong> — บังคับใช้การยืนยันตัวตน การตรวจสิทธิ์ และหลักอย่าง Least Privilege ทุกครั้งที่มีการเข้าถึง</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="clipboard-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg><span><strong>Review</strong> — ทบทวนเป็นระยะว่าสิทธิ์ยังเหมาะสมกับงานปัจจุบันหรือไม่</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="user-minus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="22" y1="11" x2="16" y2="11"/></svg><span><strong>Remove</strong> — ถอนหรือปิดการเข้าถึงเมื่อไม่จำเป็นแล้ว (Deprovisioning)</span></li>
</ul>

เอกสารบางชุดเรียกภาพเดียวกันว่า Define Roles → Provisioning → Apply Access Controls → Access Review → Deprovisioning ซึ่งก็เป็นกรอบช่วยจำเช่นกัน

<h4 style="display:flex;align-items:flex-start;gap:10px;margin-top:calc(var(--space-xl) + var(--space-xs))"><svg class="re-icon" data-icon="refresh-cw" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg><span>วงจร Joiner–Mover–Leaver (JML)</span></h4>

ในทางปฏิบัติ องค์กรติดตามตัวตนตลอดช่วงที่ผู้ใช้เกี่ยวข้องกับองค์กรผ่านโมเดล **JML** ภาพด้านล่างไม่ได้บังคับให้ทุกคนต้องผ่าน Mover บางคนย้ายงานหลายครั้ง บางคนออกจากองค์กรโดยไม่เคยย้ายเลย ส่วน Periodic Access Review เกิดได้ในทุกช่วง

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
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

<ul class="re-rows" style="margin-block:var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="user-plus" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg><div style="min-width:0">
<p style="margin:0"><strong>Joiner</strong> <span style="color:var(--text-dim)">· พนักงานใหม่เริ่มงาน</span></p>
<p style="margin:var(--space-2xs) 0 0">สร้างตัวตนดิจิทัล (Identity Creation) และให้สิทธิ์เริ่มต้นตามบทบาท (<strong>Provisioning</strong>) หลังกำหนดบทบาทและหน้าที่ชัดเจนแล้ว</p>
<p style="margin:var(--space-2xs) 0 0;color:var(--text-dim)">ถ้าทำไม่ดี: ได้สิทธิ์เกินงานตั้งแต่วันแรก</p>
</div></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="arrow-right-left" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg><div style="min-width:0">
<p style="margin:0"><strong>Mover</strong> <span style="color:var(--text-dim)">· ย้ายแผนก เปลี่ยนตำแหน่ง หรือเลื่อนตำแหน่ง</span></p>
<p style="margin:var(--space-2xs) 0 0">ประเมินหน้าที่ใหม่ ให้สิทธิ์ที่งานใหม่ต้องใช้ และถอนสิทธิ์เดิมที่หมดความจำเป็น</p>
<p style="margin:var(--space-2xs) 0 0;color:var(--text-dim)">ถ้าทำไม่ดี: <strong>Privilege Accumulation</strong> หรือ <strong>Privilege Creep</strong> สิทธิ์เก่าค้างสะสม</p>
</div></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="user-minus" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="22" y1="11" x2="16" y2="11"/></svg><div style="min-width:0">
<p style="margin:0"><strong>Leaver</strong> <span style="color:var(--text-dim)">· ลาออก ถูกเลิกจ้าง หรือสัญญาสิ้นสุด</span></p>
<p style="margin:var(--space-2xs) 0 0">ถอนการเข้าถึงตามเวลาที่ได้รับอนุมัติ (<strong>Deprovisioning</strong>) เช่น Disable Account เพิกถอนสิทธิ์ และเรียกคืนอุปกรณ์</p>
<p style="margin:var(--space-2xs) 0 0;color:var(--text-dim)">ถ้าทำไม่ดี: อดีตพนักงานยังเข้าระบบได้</p>
</div></li>
</ul>

สำหรับ Leaver การเก็บหรือลบบัญชีและหลักฐานการตรวจสอบ (Audit Trail) ทำตามนโยบายการเก็บรักษาและข้อกำหนดที่เกี่ยวข้อง การ Disable บัญชีไม่ได้รับประกันว่า Log ทุกระบบถูกเก็บไว้เอง รายละเอียดอยู่ในหัวข้อ 3.1.5

<section class="re-example" style="margin-top:calc(var(--space-xl) + var(--space-xs))">
<h4 style="display:flex;align-items:flex-start;gap:10px"><svg class="re-icon" data-icon="arrow-right-left" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:2px"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg><span>ตัวอย่าง Mover: สมคิดย้ายจาก Finance ไป Helpdesk</span></h4>
<p>สมมติว่า <strong>นโยบายตัวอย่าง</strong> (Illustrative policy) ขององค์กรนี้ให้ Helpdesk รีเซ็ตรหัสผ่านของผู้ใช้ทั่วไปได้ แต่ไม่ให้เป็น Domain Administrator และไม่ให้อนุมัติจ่ายเงินใน ERP เมื่อสมคิดย้ายงาน ผู้ดูแลต้องพิจารณาสิทธิ์ทีละรายการ ไม่ใช่เพิ่มสิทธิ์ใหม่ทับของเดิม</p>
<div class="re-before-after" style="align-items:start">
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
<p>หลังเปลี่ยนสิทธิ์ ต้องตรวจสิทธิ์ที่มีผลจริง (Effective Access) ว่าตรงกับรายการหลังย้าย ลำดับว่าจะถอนก่อนหรือให้ก่อนเป็นไปตามนโยบายและการอนุมัติขององค์กร</p>
<p class="re-takeaway" style="display:flex;gap:10px;align-items:flex-start"><svg class="re-icon" data-icon="warning" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><span><strong>ข้อควรระวัง</strong> การถือหลายสิทธิ์พร้อมกันไม่ได้พิสูจน์ว่าละเมิด Segregation of Duties (SoD) โดยอัตโนมัติ สิทธิ์อนุมัติจ่ายเงินในกรณีนี้ผิดเพราะงานใหม่ไม่ต้องใช้และนโยบายตัวอย่างห้ามไว้</span></p>
</section>

<div class="reading-callout tip" role="note" style="margin-block:var(--space-xl) 0">
<div class="reading-callout-header"><svg class="re-icon" data-icon="graduation-cap" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><span>จุดเริ่มต้นของ IAM ที่ข้อสอบชอบถาม</span></div>
<p>ถ้ายังไม่รู้ว่างานต้องใช้สิทธิ์อะไร อย่าเพิ่ง <strong>Grant Access</strong> ให้ <strong>Define Roles and Responsibilities</strong> ก่อน การกำหนดบทบาทเป็นงานคนละขั้นกับการให้สิทธิ์ บทบาทบอกว่าคนนั้นทำหน้าที่อะไร ส่วนการให้สิทธิ์คือการเปิดการเข้าถึงจริงตามบทบาทที่อนุมัติแล้ว</p>
</div>

<h3 id="topic-3-1-roles-definition" style="margin-top:var(--space-2xl);padding-top:var(--space-lg);border-top:1px solid var(--line)">3.1.2 Roles Definition &amp; Permission Alignment: การกำหนดบทบาทหน้าที่</h3>

ก่อนให้สิทธิ์ องค์กรควรกำหนด **Roles and Responsibilities** ให้ชัด บทบาทเปรียบเหมือน “หมวก” ที่พนักงานสวม ถ้าองค์กรมี Network Administrator ห้าคน ก็กำหนดสิทธิ์ไว้ที่บทบาท Network Administrator ครั้งเดียว แล้วมอบบทบาทนั้นให้แต่ละคน แทนการไล่ตั้งสิทธิ์ทีละคน วิธีนี้บริหารง่ายกว่าและลดความผิดพลาด

<h4 style="margin-top:calc(var(--space-xl) + var(--space-xs))">Role · Permission · Access ไม่ใช่คำเดียวกัน</h4>

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-md) var(--space-lg)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="users" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:0px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><strong>Role · บทบาท</strong></p>
<p style="margin:0">หน้าที่หรือตำแหน่งงานที่องค์กรมอบหมาย</p>
<p style="margin:var(--space-xs) 0 0;color:var(--text-dim)">เช่น HR Manager, Database Administrator, Security Analyst</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="key" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:0px"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg><strong>Permission · สิทธิ์การกระทำ</strong></p>
<p style="margin:0">การกระทำเฉพาะที่อนุญาตต่อวัตถุหรือระบบ</p>
<p style="margin:var(--space-xs) 0 0;color:var(--text-dim)">เช่น Read, Write, Modify, Delete, Execute</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="log-in" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:0px"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg><strong>Access · การเข้าถึง</strong></p>
<p style="margin:0">ความสามารถที่จะเข้าใช้ระบบ แอปพลิเคชัน หรือข้อมูลตามสิทธิ์ที่ได้รับ</p>
<p style="margin:var(--space-xs) 0 0;color:var(--text-dim)">เช่น เปิด SIEM Dashboard ได้</p>
</div>
</div>

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-xl) var(--space-lg)">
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

<h4 style="display:flex;align-items:flex-start;gap:10px;margin-top:calc(var(--space-xl) + var(--space-xs))"><svg class="re-icon" data-icon="users" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><span>ห้าบทบาทตัวอย่างกับสิทธิ์ที่ควรได้</span></h4>

รายการนี้จับคู่บทบาทตัวอย่างกับงานหลัก (Primary Job Function) และสิทธิ์ที่จำเป็น (Required Access and Permissions) บรรทัด “ไม่ควรได้” คือสิทธิ์ที่ **ไม่ควรได้มาโดยอัตโนมัติ** เพียงเพราะถือบทบาทนั้น การกำหนดจริงขึ้นกับนโยบายและโครงสร้างงานขององค์กร

<ul class="re-rows" style="margin-block:var(--space-md) var(--space-lg)">
<li><p style="margin:0"><strong>HR Manager</strong> <span style="color:var(--text-dim)">· จัดการข้อมูลบุคลากรและเงินเดือน</span></p>
<p style="margin:var(--space-2xs) 0 0"><span class="re-status is-allowed">สิทธิ์ที่จำเป็น</span> Read/Write ระบบ HRIS ข้อมูลประวัติพนักงาน และเอกสารสัญญาจ้าง</p>
<p style="margin:var(--space-2xs) 0 0"><span class="re-status is-denied">ไม่ควรได้</span> Network Admin</p></li>
<li><p style="margin:0"><strong>Network Administrator</strong> <span style="color:var(--text-dim)">· ดูแลระบบเครือข่ายและเราเตอร์</span></p>
<p style="margin:var(--space-2xs) 0 0"><span class="re-status is-allowed">สิทธิ์ที่จำเป็น</span> Configure อุปกรณ์ Network, Switches, Firewalls และ VPN Gateways</p>
<p style="margin:var(--space-2xs) 0 0"><span class="re-status is-denied">ไม่ควรได้</span> อนุมัติจ่ายเงินเดือน (Payroll approval)</p></li>
<li><p style="margin:0"><strong>Database Administrator (DBA)</strong> <span style="color:var(--text-dim)">· จัดการฐานข้อมูลและโครงสร้างข้อมูล</span></p>
<p style="margin:var(--space-2xs) 0 0"><span class="re-status is-allowed">สิทธิ์ที่จำเป็น</span> จัดการ Database Instances, Schema, Backup/Restore และ User DB Privileges</p>
<p style="margin:var(--space-2xs) 0 0"><span class="re-status is-denied">ไม่ควรได้</span> เปิดไฟล์ HR ทุกไฟล์โดยไม่มีเหตุผลทางงาน</p></li>
<li><p style="margin:0"><strong>Security Analyst</strong> <span style="color:var(--text-dim)">· เฝ้าระวังภัยคุกคามและวิเคราะห์ล็อก</span></p>
<p style="margin:var(--space-2xs) 0 0"><span class="re-status is-allowed">สิทธิ์ที่จำเป็น</span> Read-only สำหรับ Security Logs, SIEM Dashboard และ EDR Alerts</p>
<p style="margin:var(--space-2xs) 0 0"><span class="re-status is-denied">ไม่ควรได้</span> อำนาจอนุมัติทางการเงินเต็มรูปแบบ</p></li>
<li><p style="margin:0"><strong>Finance Employee</strong> <span style="color:var(--text-dim)">· บันทึกและตรวจสอบธุรกรรมการเงิน</span></p>
<p style="margin:var(--space-2xs) 0 0"><span class="re-status is-allowed">สิทธิ์ที่จำเป็น</span> บันทึกใบเสร็จและใบแจ้งหนี้ในระบบ ERP / Accounting System <strong>โดยไม่มีสิทธิ์อนุมัติการจ่ายเงินของตนเอง</strong></p>
<p style="margin:var(--space-2xs) 0 0"><span class="re-status is-denied">ไม่ควรได้</span> Administrative access ของอุปกรณ์เครือข่าย</p></li>
</ul>

<p class="re-takeaway" style="display:flex;gap:10px;align-items:flex-start;margin-top:var(--space-lg)"><svg class="re-icon" data-icon="lightbulb" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg><span>ตัวอย่าง Finance Employee สรุปหลักนี้ได้ดี พนักงานการเงินต้องใช้ระบบบัญชีจึงได้สิทธิ์ระบบบัญชี แต่ “หมวก” การเงินไม่มีสิทธิ์ดูแลอุปกรณ์เครือข่ายติดมาด้วย</span></p>

<h3 id="topic-3-1-provisioning" style="margin-top:var(--space-2xl);padding-top:var(--space-lg);border-top:1px solid var(--line)">3.1.3 Identity Provisioning: ตัวอย่างกิจกรรม 6 ส่วนในการจัดสรรสิทธิ์</h3>

**Provisioning** คือกระบวนการสร้างตัวตนดิจิทัลและจัดสรรการเข้าถึงที่ผู้ใช้ต้องใช้เพื่อเริ่มทำงาน จำสั้น ๆ ว่า **Provisioning = Create Identity + Grant Required Access**

ก่อนให้สิทธิ์ใด ๆ ต้องมีสามอย่างครบ คือ ข้อมูลหน้าที่งานที่ตรวจสอบแล้ว ความจำเป็นทางธุรกิจ และการอนุมัติจากผู้มีอำนาจตามนโยบาย ข้อมูลตำแหน่งจาก HR ช่วยบอกว่าคนนี้ควรได้บทบาทใด แต่ผู้อนุมัติสิทธิ์ของแต่ละระบบคือผู้ที่นโยบายกำหนด เช่น หัวหน้างานหรือเจ้าของระบบ ไม่ใช่ว่า HR อนุมัติสิทธิ์ทุกระบบเสมอ

<h4 style="display:flex;align-items:flex-start;gap:10px;margin-top:calc(var(--space-xl) + var(--space-xs))"><svg class="re-icon" data-icon="user-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg><span>กิจกรรมหกส่วนของ Provisioning</span></h4>

กิจกรรมหกส่วนด้านล่างเป็นตัวอย่างของสิ่งที่ Provisioning อาจรวมไว้ จัดกลุ่มตามสองครึ่งของนิยาม **ไม่ใช่ลำดับมาตรฐานที่ต้องทำตามเลข** แต่ละองค์กรและแต่ละระบบอาจทำพร้อมกันหรือคนละลำดับ

<div class="re-compare" style="gap:var(--space-lg) var(--space-xl);margin-block:var(--space-md) var(--space-lg)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="id-card" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:0px"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6.17 15a3 3 0 0 1 5.66 0"/><path d="M16 10h2"/><path d="M16 14h2"/></svg><strong>สร้างตัวตน · Create Identity</strong></p>
<ul class="re-rows">
<li><strong>Creating User Account</strong> — สร้างบัญชีในระบบระบุตัวตนกลาง เช่น Active Directory หรือ Cloud Identity</li>
<li><strong>Assigning Unique Identity</strong> — กำหนดรหัสหรือชื่อผู้ใช้ที่ไม่ซ้ำใคร เพื่อระบุตัวตนและติดตามความรับผิดชอบ (Accountability)</li>
<li><strong>Issuing Authentication Credentials</strong> — ออกสิ่งที่ใช้ยืนยันตัวตน เช่น รหัสผ่านเริ่มต้น บัตร Smart Card (CAC / PIV) การลงทะเบียนโทเค็น MFA หรือไบโอเมตริกซ์</li>
</ul>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="key" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:0px"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg><strong>ให้สิทธิ์ที่จำเป็น · Grant Required Access</strong></p>
<ul class="re-rows">
<li><strong>Assigning Roles</strong> — ผูกบัญชีกับบทบาทตามข้อมูลตำแหน่งที่ตรวจสอบแล้ว</li>
<li><strong>Granting Permissions</strong> — ให้สิทธิ์อ่าน เขียน หรือแก้ไขตามบทบาท ซึ่งหลายระบบติดมากับบทบาทโดยอัตโนมัติ</li>
<li><strong>Providing Application Access</strong> — เปิดให้ใช้ระบบงานที่จำเป็น เช่น ERP, CRM, Email หรือสิทธิ์อ่านอย่างเดียวในพอร์ทัล HR เพื่อดูการลงเวลาของตนเอง</li>
</ul>
</div>
</div>

<h4 style="display:flex;align-items:flex-start;gap:10px;margin-top:calc(var(--space-xl) + var(--space-xs))"><svg class="re-icon" data-icon="file-text" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg><span>ระเบียนตัวตนหลัง Provisioning</span></h4>

ระเบียนด้านล่างเป็น **ข้อมูลสังเคราะห์ (Synthetic)** ที่แต่งขึ้นเพื่อการสอน ไม่ใช่ schema ของ Active Directory หรือผลิตภัณฑ์ใด และไม่มีรหัสผ่านหรือความลับจริง ลองสังเกตว่าตัวตน บทบาท สิทธิ์ แอปพลิเคชัน และ Credential อยู่คนละฟิลด์

<p style="margin:var(--space-lg) 0 var(--space-xs)"><strong>Identity record · Synthetic fixture · JSON</strong></p>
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

<h4 style="margin-top:calc(var(--space-xl) + var(--space-xs))">Smart Card เป็น Credential ประเภทหนึ่ง</h4>

<figure class="reading-figure is-photo" data-real-image="d3-piv">
<div class="reading-figure-img-wrap">
<img src="assets/images/reading/domain-3/piv-card-smart-chip-nist.jpg" style="--w:960;--h:813" alt="บัตร PIV ของหน่วยงานรัฐบาลสหรัฐฯ ถ่ายระยะใกล้ เห็นแผ่นสัมผัสชิปสีทองชัดเจน ส่วนรูปถ่ายและชื่อผู้ถือบัตรถูกเบลอไว้" class="reading-figure-img" width="960" height="813" loading="lazy" decoding="async">
</div>
<figcaption class="reading-figcaption">
<span class="reading-figure-badge badge-have">Something You Have · Cryptographic Smart Card</span>
<p class="reading-figure-title">บัตร Personal Identity Verification (PIV Smart Card)</p>
<p class="reading-figure-desc">แผ่นสัมผัสโลหะสีทองคือจุดเชื่อมต่อกับไมโครชิป (Integrated Circuit Chip) ซึ่งตามคำอธิบายของ NIST เก็บข้อมูลลายนิ้วมือ 2 นิ้ว หมายเลขที่ระบุตัวบุคคลในระบบ PIV, PIN ที่ไม่ถูกส่งออกจากบัตร และกุญแจเข้ารหัสลับ (Cryptographic Key) ที่ใช้พิสูจน์ตัวตนผู้ถือบัตร ชิปออกแบบให้ใช้กุญแจภายในขอบเขตที่ป้องกันไว้ตามการตั้งค่า แต่ไม่ใช่หลักประกันว่าดึงกุญแจออกไม่ได้ในทุกสถานการณ์ / A hardware token is designed to protect configured keys; protection is implementation-dependent.</p>
<p class="reading-attribution">ภาพ: <a href="https://commons.wikimedia.org/wiki/File:PIV_card_(5940484419).jpg">PIV card (5940484419)</a> โดย K. Talbott / National Institute of Standards and Technology (Wikimedia Commons) · สาธารณสมบัติ (Public domain, งานของรัฐบาลสหรัฐฯ) · ย่อขนาดภาพ · ข้อมูลส่วนบุคคลถูกเบลอโดยต้นฉบับ</p>
</figcaption>
</figure>

<h3 id="topic-3-1-access-review" style="margin-top:var(--space-2xl);padding-top:var(--space-lg);border-top:1px solid var(--line)">3.1.4 Access Review &amp; 6 Core Audit Findings: การทบทวนสิทธิ์เป็นระยะ</h3>

สิทธิ์ที่เคยถูกต้องในวันที่อนุมัติอาจไม่ถูกต้องอีกต่อไป คนย้ายงาน โครงการจบ ผู้รับเหมาหมดสัญญา หรือมีคนลืมถอนสิทธิ์เก่า องค์กรจึงทำ **Periodic Access Review** คือการตรวจเป็นระยะว่าสิทธิ์ของแต่ละคนยังเหมาะสมและจำเป็นอยู่หรือไม่ ผู้ร่วมตรวจได้แก่ ผู้จัดการสายงาน (Line Managers) เจ้าของข้อมูล (Data Owners) เจ้าของระบบ (System Owners) หรือผู้มีอำนาจตามที่นโยบายกำหนด

<h4 style="margin-top:calc(var(--space-xl) + var(--space-xs))">ข้อค้นพบหกแบบจากการทบทวน</h4>

การทบทวนมักพบข้อบกพร่องหกแบบ ซึ่งไม่ได้แยกขาดจากกัน บัญชีเดียวอาจเข้าหลายข้อพร้อมกัน เช่น สิทธิ์ที่ค้างจากการย้ายงานเป็นทั้ง Role Change, Privilege Accumulation และ Excessive Permission

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-md) var(--space-lg)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="key-plus" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:0px"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/><line x1="18" y1="14" x2="18" y2="20"/><line x1="15" y1="17" x2="21" y2="17"/></svg><strong>Excessive Permissions</strong></p>
<p style="margin:0">สิทธิ์มากกว่าที่งานต้องใช้</p>
<p style="margin:var(--space-xs) 0 0;color:var(--text-dim)">ตัวอย่าง: Analyst มีสิทธิ์ลบ Log ทั้งที่งานต้องอ่านอย่างเดียว</p>
<p style="margin:var(--space-2xs) 0 0"><strong>ตอบสนอง:</strong> ลดสิทธิ์</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="clock" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:0px"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg><strong>Unused Accounts</strong></p>
<p style="margin:0">บัญชีที่ไม่ได้ล็อกอินนานแต่ยังเปิดอยู่</p>
<p style="margin:var(--space-xs) 0 0;color:var(--text-dim)">ตัวอย่าง: เกิน 90 วันภายใต้นโยบายสมมติ เกณฑ์จริงกำหนดตามบริบทและนโยบายองค์กร</p>
<p style="margin:var(--space-2xs) 0 0"><strong>ตอบสนอง:</strong> ตรวจแล้วปิดหรือลบตามนโยบาย</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="ban" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:0px"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg><strong>Inappropriate Access</strong></p>
<p style="margin:0">สิทธิ์เข้าระบบที่ไม่เกี่ยวกับสายงานของตน</p>
<p style="margin:var(--space-xs) 0 0;color:var(--text-dim)">ตัวอย่าง: Network Administrator เข้าฐานข้อมูลได้</p>
<p style="margin:var(--space-2xs) 0 0"><strong>ตอบสนอง:</strong> ถอนหรือปรับสิทธิ์</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="arrow-right-left" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:0px"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg><strong>Role Changes</strong></p>
<p style="margin:0">ย้ายตำแหน่งแล้ว แต่สิทธิ์ยังไม่ถูกปรับ</p>
<p style="margin:var(--space-xs) 0 0;color:var(--text-dim)">ตัวอย่าง: วิศวกรเลื่อนเป็นผู้จัดการแต่ยังมีสิทธิ์งานวิศวกรรมเดิม</p>
<p style="margin:var(--space-2xs) 0 0"><strong>ตอบสนอง:</strong> Reconcile บทบาทกับสิทธิ์</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="layers" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:0px"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg><strong>Privilege Accumulation / Privilege Creep</strong></p>
<p style="margin:0">สิทธิ์เก่าสะสมจากหลายตำแหน่งเพราะไม่ถอนส่วนที่เลิกใช้</p>
<p style="margin:var(--space-xs) 0 0;color:var(--text-dim)">ตัวอย่าง: ย้ายมาสามแผนก ถือสิทธิ์ของทั้งสามแผนก</p>
<p style="margin:var(--space-2xs) 0 0"><strong>ตอบสนอง:</strong> ถอนสิทธิ์เก่าที่ไม่จำเป็น</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="unlink" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:0px"><path d="m18.84 12.25 1.72-1.71h-.02a5 5 0 0 0-.12-7.07 5 5 0 0 0-6.95 0l-1.72 1.71"/><path d="m5.17 11.75-1.71 1.71a5 5 0 0 0 .12 7.07 5 5 0 0 0 6.95 0l1.71-1.71"/><line x1="8" y1="2" x2="8" y2="5"/><line x1="2" y1="8" x2="5" y2="8"/><line x1="16" y1="19" x2="16" y2="22"/><line x1="19" y1="16" x2="22" y2="16"/></svg><strong>Orphaned Accounts</strong></p>
<p style="margin:0">บัญชีที่ไม่มีเจ้าของหรือผู้รับผิดชอบที่เหมาะสม</p>
<p style="margin:var(--space-xs) 0 0;color:var(--text-dim)">ตัวอย่าง: บัญชีของผู้ลาออกที่ยังไม่ถูกระงับ หรือบัญชีที่หาผู้รับผิดชอบไม่ได้</p>
<p style="margin:var(--space-2xs) 0 0"><strong>ตอบสนอง:</strong> ระบุเจ้าของหรือยกเลิก</p>
</div>
</div>

แยก **Unused** กับ **Orphaned** ให้ออก บัญชีที่ไม่ได้ใช้งานอาจยังมีเจ้าของชัดเจน ส่วนบัญชีที่ยังมีการใช้งานล่าสุดก็อาจเป็น Orphaned ได้ ถ้าหาผู้รับผิดชอบที่มีอำนาจไม่ได้ เพราะกิจกรรมบนบัญชี (Activity) ไม่ได้ยืนยันความเป็นเจ้าของ (Ownership) / Activity alone does not establish ownership.

<h4 style="display:flex;align-items:flex-start;gap:10px;margin-top:calc(var(--space-xl) + var(--space-xs))"><svg class="re-icon" data-icon="clipboard-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg><span>จากการตรวจพบสู่การแก้ไข</span></h4>

การทบทวนที่ได้ผลไม่จบที่การเซ็นรับทราบ ต้องเดินครบสี่ขั้นตามลำดับนี้ ตัวอย่างคลาสสิกในบทเรียนคือพนักงานที่ย้ายจาก Finance ไป IT มาหกเดือนแล้ว แต่ยังเปิด Financial Reporting System ได้ ทั้งที่นโยบายของงาน IT นี้ไม่ต้องใช้รายงานการเงิน

<ol class="re-steps" style="margin-top:var(--space-lg)">
<li class="re-step"><strong>Review</strong> — เทียบสิทธิ์ที่มีจริงกับหน้าที่ปัจจุบัน พบว่ายังอ่านรายงาน Finance ได้</li>
<li class="re-step"><strong>Authorized Decision</strong> — ผู้มีอำนาจตามนโยบายตัดสินให้ถอนสิทธิ์นั้น</li>
<li class="re-step"><strong>Apply</strong> — ถอนเฉพาะสิทธิ์ที่อนุมัติให้ถอน</li>
<li class="re-step"><strong>Verify</strong> — ตรวจว่าเปิดรายงาน Finance <span class="re-status is-denied">ไม่ได้แล้ว</span> และงาน IT ที่ยังอนุมัติไว้ <span class="re-status is-allowed">ยังทำได้</span></li>
</ol>

<h4 style="display:flex;align-items:flex-start;gap:10px;margin-top:calc(var(--space-xl) + var(--space-xs))"><svg class="re-icon" data-icon="layers" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:2px"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg><span>กรณีศึกษา: กานต์ย้ายจาก Finance Officer ไปเป็น Internal Auditor</span></h4>

<p>กานต์เริ่มงานเป็นเจ้าหน้าที่การเงิน (Finance Officer) มีสิทธิ์ในระบบ SAP บัญชีเจ้าหนี้ (Accounts Payable) รวมถึงอนุมัติใบจ่ายเงิน สามปีต่อมาเธอสอบย้ายภายในเป็นเจ้าหน้าที่ตรวจสอบภายใน (Internal Auditor) ฝ่าย IT ทำ Provisioning สิทธิ์ใหม่ให้ คืออ่านล็อกระบบและเข้าถึงรายงานตรวจสอบของทุกแผนก แต่ผู้จัดการการเงินคนเดิมไม่ได้แจ้งให้ถอนสิทธิ์เก่า และฝ่าย IT ก็ไม่ได้ตรวจสิทธิ์เดิมที่มีอยู่</p>
<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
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
<ul class="re-rows" style="margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="warning" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><span><strong>ทำไมเป็นปัญหา:</strong> กานต์ถือทั้งสิทธิ์อนุมัติจ่ายเงินของฝ่ายการเงินเดิมและสิทธิ์ตรวจสอบของฝ่ายตรวจสอบภายในพร้อมกัน ภายใต้นโยบายขององค์กรนี้ถือว่าขัดหลัก <strong>Segregation of Duties (SoD)</strong> อย่างร้ายแรง เพราะคนที่อนุมัติการจ่ายเงินไม่ควรเป็นคนตรวจงานนั้นเอง</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="clipboard-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg><span><strong>ตรวจพบอย่างไร:</strong> ในรอบ Quarterly Access Review เจ้าของระบบและผู้จัดการฝ่ายตรวจสอบเทียบสิทธิ์จริงกับ Job Function ปัจจุบัน ระบบ Identity Governance แจ้งเตือน SoD conflict และระบุว่าบัญชีมี Excessive Permissions จากบทบาทเดิมที่เลิกใช้แล้ว (Obsolete Permissions)</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="key-minus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:4px"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/><line x1="15" y1="17" x2="21" y2="17"/></svg><span><strong>แก้ไขอย่างไร:</strong> หลังผู้มีอำนาจตัดสิน ฝ่ายความปลอดภัยถอนสิทธิ์อนุมัติจ่ายเงินในระบบบัญชีทั้งหมดทันที แล้วตรวจว่าสิทธิ์ตรวจสอบที่อนุมัติไว้ยังใช้ได้ องค์กรยังกำหนดให้การเปลี่ยนบทบาทครั้งต่อไปต้องตรวจสิทธิ์ที่ยังจำเป็น ถอนสิทธิ์ที่เลิกใช้หรือขัดนโยบาย และตรวจผลตามลำดับที่อนุมัติ เพื่อกัน Privilege Creep ซ้ำ</span></li>
</ul>

<h4 style="display:flex;align-items:flex-start;gap:10px;margin-top:calc(var(--space-xl) + var(--space-xs))"><svg class="re-icon" data-icon="file-text" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg><span>หลักฐาน: Audit Log ของการถอนสิทธิ์</span></h4>

หลักฐานด้านล่างเป็น **Synthetic fixture** ในรูปแบบ JSON Lines หนึ่งบรรทัดต่อหนึ่งเหตุการณ์ (เลื่อนในกรอบไปทางขวาเพื่ออ่านจนจบบรรทัด) แสดงเฉพาะการถอนสิทธิ์และการตรวจผลในกรณีของกานต์ ชื่อบัญชีและโดเมนเป็นข้อมูลสมมติ

<p style="margin:var(--space-lg) 0 var(--space-xs)"><strong>Identity governance audit log · Synthetic fixture · JSON Lines · UTC</strong></p>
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

<p class="re-takeaway" style="display:flex;gap:10px;align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="lightbulb" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg><span><strong>สิ่งที่ควรจำ</strong> ช่วง Mover เสี่ยงต่อ Privilege Creep มากที่สุด Periodic Access Review เป็นกลไกที่ตรวจจับสิทธิ์ส่วนเกิน ส่วน Least Privilege เป็นเกณฑ์ที่ใช้ตัดสินว่าสิทธิ์ใดเกิน ทั้งสองจึงทำงานคู่กันเพื่อตัดสิทธิ์ก่อนนำไปสู่การทุจริตหรือช่องโหว่</span></p>

<h3 id="topic-3-1-deprovisioning" style="margin-top:var(--space-2xl);padding-top:var(--space-lg);border-top:1px solid var(--line)">3.1.5 Deprovisioning: Triggers &amp; Revocation Practices</h3>

**Deprovisioning** คือการถอน (Remove) หรือปิด (Disable) การเข้าถึงที่ไม่มีเหตุผลรองรับอีกต่อไป เป็นคู่ตรงข้ามของ Provisioning ฝั่งหนึ่ง Create / Grant อีกฝั่ง Remove / Disable และ **ไม่ได้แปลว่าต้องลบบัญชีทิ้งเสมอ**

<h4 style="margin-top:calc(var(--space-xl) + var(--space-xs))">สี่เหตุกระตุ้น (Triggers) และขอบเขตการถอน</h4>

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-md) var(--space-lg)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="user-x" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:0px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="17" y1="8" x2="22" y2="13"/><line x1="22" y1="8" x2="17" y2="13"/></svg><strong>Termination</strong></p>
<p style="margin:0;color:var(--text-dim)">ถูกเลิกจ้างหรือให้ออก</p>
<p style="margin:var(--space-xs) 0 0"><strong>ขอบเขตการถอน:</strong> ถอนทั้งหมดและระงับทันทีตามเวลาที่อนุมัติ เพื่อลด Insider Threat</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="log-out" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:0px"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg><strong>Resignation</strong></p>
<p style="margin:0;color:var(--text-dim)">ลาออกตามความสมัครใจ</p>
<p style="margin:var(--space-xs) 0 0"><strong>ขอบเขตการถอน:</strong> ถอนทั้งหมดเมื่อถึงวันสิ้นสุดการจ้าง (Offboarding เต็มรูปแบบ)</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="arrow-right-left" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:0px"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg><strong>Role Change</strong></p>
<p style="margin:0;color:var(--text-dim)">ย้ายบทบาทหรือย้ายฝ่าย</p>
<p style="margin:var(--space-xs) 0 0"><strong>ขอบเขตการถอน:</strong> ถอนเฉพาะสิทธิ์ที่หมดความจำเป็นและปรับให้ตรงหน้าที่ใหม่ตามนโยบาย บัญชียังใช้งานต่อ เช่น Network Administrator ย้ายฝ่ายต้องถอน Network Admin Privileges ที่ไม่จำเป็น</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="calendar-x" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:0px"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="10" y1="14" x2="14" y2="18"/><line x1="14" y1="14" x2="10" y2="18"/></svg><strong>Contract Expiration</strong></p>
<p style="margin:0;color:var(--text-dim)">สัญญาของ Vendor หรือพนักงานสัญญาจ้างสิ้นสุด</p>
<p style="margin:var(--space-xs) 0 0"><strong>ขอบเขตการถอน:</strong> ถอนการเข้าถึงที่ผูกกับสัญญาทั้งหมด</p>
</div>
</div>

<h4 style="display:flex;align-items:flex-start;gap:10px;margin-top:calc(var(--space-xl) + var(--space-xs))"><svg class="re-icon" data-icon="user-minus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="22" y1="11" x2="16" y2="11"/></svg><span>กิจกรรมหลักของ Deprovisioning</span></h4>

กิจกรรมหลักของ Deprovisioning มีสี่อย่าง แต่ละระบบอาจทำคนละลำดับ บางอย่างทำพร้อมกันได้ และบางแอปมีบัญชีของตัวเองที่ไม่ได้ผูกกับบัญชีกลาง จึงต้องตรวจแยก

<ul class="re-rows">
<li><strong>Disable Account</strong> — ผู้ดูแลปิดการใช้งานบัญชี บัญชียังอยู่แต่ล็อกอินไม่ได้</li>
<li><strong>Revoke Application Access</strong> — ถอนสิทธิ์แอปพลิเคชันและบริการคลาวด์ทั้งหมด</li>
<li><strong>Remove Group Memberships</strong> — นำบัญชีออกจากกลุ่มที่ให้สิทธิ์</li>
<li><strong>Revoke Privileged Access</strong> — ยกเลิกสิทธิ์ระดับผู้ดูแลระบบและโทเค็นการเข้าถึงทั้งหมด</li>
</ul>

<h4 style="margin-top:calc(var(--space-xl) + var(--space-xs))">Disable, Delete และ Account Lockout ไม่ใช่เรื่องเดียวกัน</h4>

<ul class="re-rows" style="margin-block:var(--space-md) var(--space-lg)">
<li><p style="margin:0"><strong>Disable Account</strong> <span style="color:var(--text-dim)">· เกิดจาก ผู้ดูแลสั่งปิดตามกระบวนการ Deprovisioning</span></p>
<p style="margin:var(--space-2xs) 0 0">บัญชีหลังจากนั้น: ยังอยู่ ล็อกอินไม่ได้ เหมาะเมื่อยังต้องพิจารณาการเก็บบัญชี หลักฐาน ความเป็นเจ้าของไฟล์ และระบบที่พึ่งพาบัญชีนั้น</p></li>
<li><p style="margin:0"><strong>Delete Account</strong> <span style="color:var(--text-dim)">· เกิดจาก ผู้ดูแลลบถาวรเมื่อนโยบายอนุญาต</span></p>
<p style="margin:var(--space-2xs) 0 0">บัญชีหลังจากนั้น: ถูกลบ อาจกระทบไฟล์หรือระบบที่ผูกกับบัญชี จึงมักไม่ลบทันที</p></li>
<li><p style="margin:0"><strong>Account Lockout</strong> <span style="color:var(--text-dim)">· เกิดจาก กลไกความปลอดภัยอัตโนมัติ มักเกิดจากลงชื่อเข้าใช้ผิดซ้ำ</span></p>
<p style="margin:var(--space-2xs) 0 0">บัญชีหลังจากนั้น: ถูกล็อกชั่วคราวหรือจนกว่าจะปลดล็อก ไม่ใช่การถอนสิทธิ์</p></li>
</ul>

การเลือก Disable แทน Delete ไม่ได้ยืนยันว่าทุก Log ถูกเก็บไว้ และการ Delete ก็ไม่ได้ทำให้ Log ทุกระบบหายไปเสมอ Log มักอยู่ในระบบอื่นที่มีนโยบายการเก็บของตัวเอง การเก็บหรือลบจึงต้องทำตามข้อกำหนดที่เกี่ยวข้อง

<h4 style="margin-top:calc(var(--space-xl) + var(--space-xs))">ถอนสิทธิ์ทันที แต่เก็บหลักฐานไว้ (ENR-D3-04)</h4>

สองเรื่องนี้เกิดพร้อมกันเมื่อมี Leaver Event และไม่ขัดกัน เพราะการเก็บหลักฐานไม่จำเป็นต้องคงสิทธิ์ล็อกอินไว้

<div class="re-compare" style="gap:var(--space-lg) var(--space-xl);margin-block:var(--space-md) var(--space-lg)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="user-minus" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-red);margin-top:0px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="22" y1="11" x2="16" y2="11"/></svg><strong>Access Revocation · ถอนการเข้าถึง</strong></p>
<p style="margin:0">เมื่อพนักงานพ้นสภาพหรือสิ้นสุดสัญญา บัญชีผู้ใช้ สิทธิ์เข้าระบบ กุญแจดิจิทัล และ Session tokens ทั้งหมดต้องถูกระงับหรือเพิกถอน <strong>ทันทีเมื่อถึงเวลามีผลที่ได้รับอนุมัติ</strong> เพื่อตัดความเสี่ยงจากการเข้าถึงโดยไม่ได้รับอนุญาตและภัยจากคนใน (Insider Threat)</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="archive" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:0px"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg><strong>Evidence Retention · เก็บหลักฐาน</strong></p>
<p style="margin:0">Access Logs, Transaction Logs และ Audit Trail ในอดีตของบุคคลนั้น <strong>ต้องไม่ถูกลบไปพร้อมการถอนสิทธิ์</strong> แต่ต้องเก็บรักษาตาม Retention Policy และข้อกำหนดทางกฎหมายหรือการกำกับดูแล เพื่อความพร้อมด้านนิติวิทยาศาสตร์ (Forensic Readiness) และการตรวจสอบความสอดคล้อง (Compliance Auditing)</p>
</div>
</div>

<h4 style="display:flex;align-items:flex-start;gap:10px;margin-top:calc(var(--space-xl) + var(--space-xs))"><svg class="re-icon" data-icon="warning" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:2px"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><span>ตัวอย่าง: Session ในแอปยังใช้ได้หลังปิดบัญชีกลาง</span></h4>

สัญญาจ้างของผู้รับเหมาสิ้นสุด และผู้ดูแลที่มีอำนาจถอนสิทธิ์แล้ว ระบบตัวอย่างนี้ (Illustrative) จำ Session ไว้ในแอปเอง การปิดบัญชีกลางจึงยังไม่ตัด Session ที่เปิดค้างอยู่ รายการด้านล่างแสดงสถานะทีละขั้น “ล็อกอินใหม่” หมายถึงการล็อกอินใหม่ผ่านบัญชีกลาง **พฤติกรรมนี้ไม่ได้เกิดเหมือนกันทุกแอป** บางระบบตัด Session ทันทีเมื่อบัญชีกลางถูกปิด

<ul class="re-rows" style="margin-block:var(--space-md) var(--space-lg)">
<li><p style="margin:0"><strong>0 · ก่อนถอนสิทธิ์</strong></p>
<p style="margin:var(--space-2xs) 0 0;display:flex;flex-wrap:wrap;gap:var(--space-2xs) var(--space-lg)"><span>ล็อกอินใหม่ <span class="re-status is-allowed">ใช้ได้</span></span><span>Session เดิมในแอป <span class="re-status is-allowed">ใช้ได้</span></span></p></li>
<li><p style="margin:0"><strong>1 · Disable บัญชีกลาง</strong></p>
<p style="margin:var(--space-2xs) 0 0;display:flex;flex-wrap:wrap;gap:var(--space-2xs) var(--space-lg)"><span>ล็อกอินใหม่ <span class="re-status is-denied">ถูกปฏิเสธ</span></span><span>Session เดิมในแอป <span class="re-status" style="border-color:var(--re-viz-amber);border-inline-start-style:dashed">ยังเปิดข้อมูลได้ · ยังเสี่ยง</span></span></p></li>
<li><p style="margin:0"><strong>2 · เพิกถอน Session ผ่านกลไกที่แอปรองรับ</strong></p>
<p style="margin:var(--space-2xs) 0 0;display:flex;flex-wrap:wrap;gap:var(--space-2xs) var(--space-lg)"><span>ล็อกอินใหม่ <span class="re-status is-denied">ถูกปฏิเสธ</span></span><span>Session เดิมในแอป <span class="re-status is-revoked">ถูกเพิกถอน</span></span></p></li>
<li><p style="margin:0"><strong>3 · ตรวจด้วย Session เดิม</strong></p>
<p style="margin:var(--space-2xs) 0 0;display:flex;flex-wrap:wrap;gap:var(--space-2xs) var(--space-lg)"><span>ล็อกอินใหม่ <span class="re-status is-denied">ถูกปฏิเสธ</span></span><span>Session เดิมในแอป <span class="re-status is-denied">ถูกปฏิเสธ · ยืนยันแล้ว</span></span></p></li>
</ul>

ขั้นสุดท้ายสำคัญที่สุด ต้องทดสอบด้วย Session เดิมจริงว่าถูกปฏิเสธ และเก็บหลักฐานการถอนกับการตรวจผลตามนโยบาย

<details class="re-self-check">
<summary>ลองคิด: ถ้าผู้ดูแลหยุดหลังขั้นที่ 1 แล้วปิดงาน จะเกิดอะไรขึ้น</summary>
<p>ผู้รับเหมายังอ่านข้อมูลผ่าน Session เดิมได้ต่อจนกว่า Session จะหมดอายุเอง แม้บัญชีกลางถูกปิดแล้ว การ Disable บัญชีจึงไม่พอสำหรับแอปลักษณะนี้ ต้องเพิกถอน Session และตรวจผลด้วย</p>
</details>

<div class="reading-callout info" role="note" style="margin-block:var(--space-xl) var(--space-lg)">
<div class="reading-callout-header"><svg class="re-icon" data-icon="bot" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M12 8V4"/><circle cx="12" cy="3" r="1"/><path d="M9 13h.01M15 13h.01"/><path d="M9 17h6"/></svg><span>ส่วนเสริม · Non-Human Identities: บอตและ Service Account ก็มีวงจร JML</span></div>
<p>แอปพลิเคชัน บริการ และบอต (เช่น Service Account ของระบบสำรองข้อมูล หรือบอตอนุมัติงานอัตโนมัติ) ต้องผ่านวงจรเดียวกับบัญชีคน: กำหนด <strong>ผู้รับผิดชอบ (Owner)</strong> วัตถุประสงค์ และ <strong>สิทธิ์เท่าที่จำเป็น (Least Privilege)</strong> ตอนสร้าง ทบทวนสิทธิ์เมื่องานเปลี่ยน และ <strong>ถอน Credential, Token และ API Key</strong> เมื่อเลิกใช้ ไม่ปล่อยให้บัญชีที่ไม่มีเจ้าของค้างอยู่</p>
<p style="margin-bottom:0">ใช้วิธียืนยันตัวตนที่เหมาะกับงานอัตโนมัติ (เช่น Certificate หรือ Managed Identity) เพราะคำขอ MFA ที่ต้องให้มนุษย์กดยืนยันทำงานโดยไม่มีคนดูแลไม่ได้ และยึด <strong>SoD</strong> เช่น บอตต้องไม่อนุมัติคำขอที่ตนเองสร้าง</p>
</div>

<h3 id="topic-3-1-iam-frameworks" style="margin-top:var(--space-2xl);padding-top:var(--space-lg);border-top:1px solid var(--line)">3.1.6 IAM Management Frameworks: NIST SP 800-63 vs CSF</h3>

องค์กรไม่ต้องออกแบบ IAM จากศูนย์ สามารถอ้างอิงกรอบมาตรฐานที่มีอยู่แล้ว NIST มีสองกรอบที่มักถูกถามคู่กัน และ **ขอบเขตต่างกันมาก** กรอบหนึ่งเจาะลึกเรื่องตัวตนดิจิทัล อีกกรอบมองการบริหารความเสี่ยงไซเบอร์ทั้งองค์กร

| กรอบ | ขอบเขต | IAM อยู่ตรงไหน |
|---|---|---|
| **NIST SP 800-63 Digital Identity Guidelines** | แนวทางเฉพาะทางเรื่อง Digital Identity | เป็นหัวใจของเอกสารทั้งชุด |
| **NIST Cybersecurity Framework (CSF) 2.0** | การบริหารความเสี่ยงไซเบอร์ในภาพรวมขององค์กร | เป็นหมวดหนึ่งภายใต้ฟังก์ชัน Protect |

<h4 style="display:flex;align-items:flex-start;gap:10px;margin-top:calc(var(--space-xl) + var(--space-xs))"><svg class="re-icon" data-icon="id-card" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6.17 15a3 3 0 0 1 5.66 0"/><path d="M16 10h2"/><path d="M16 14h2"/></svg><span>NIST SP 800-63: สามเรื่องที่เกี่ยวข้องกัน</span></h4>

SP 800-63 แบ่งเรื่องตัวตนดิจิทัลเป็นสามส่วน แต่ละส่วนมีระดับความเชื่อมั่น (Assurance Level) ของตัวเอง

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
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

<h4 style="display:flex;align-items:flex-start;gap:10px;margin-top:var(--space-2xl)"><svg class="re-icon" data-icon="shield" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg><span>NIST CSF 2.0: IAM เป็นส่วนหนึ่งของภาพใหญ่</span></h4>

CSF 2.0 มีหกฟังก์ชัน คือ **Govern, Identify, Protect, Detect, Respond และ Recover** Govern อยู่กลางภาพเพราะกำหนดทิศทาง บทบาท และนโยบายให้ทุกฟังก์ชัน ส่วนห้าฟังก์ชันรอบนอกดำเนินไปพร้อมกันอย่างต่อเนื่อง ไม่ใช่ขั้นตอนที่ทำทีละอย่าง งาน IAM อยู่ในหมวด **PR.AA · Identity Management, Authentication, and Access Control** ภายใต้ฟังก์ชัน **Protect**

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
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

<div class="reading-callout tip" role="note" style="margin-block:var(--space-xl) 0">
<div class="reading-callout-header"><svg class="re-icon" data-icon="graduation-cap" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><span>จำสอบ: สองกรอบ สองขอบเขต</span></div>
<p>NIST SP 800-63 → <strong>Digital Identity</strong> · NIST CSF → <strong>Broader Cybersecurity Risk Management</strong> ทั้งสองไม่ได้ใช้แทนกัน องค์กรอาจใช้ CSF วางกรอบความเสี่ยงทั้งหมด แล้วใช้ SP 800-63 เป็นแนวทางละเอียดของงาน Identity</p>
</div>

<h3 id="topic-3-1-iam-tools" style="margin-top:var(--space-2xl);padding-top:var(--space-lg);border-top:1px solid var(--line)">3.1.7 IAM Technology Stack: Directory Services, IdPs &amp; Access Platforms</h3>

องค์กรใช้เครื่องมือและเทคโนโลยี IAM เพื่อจัดการทั้งตัวตนและการเข้าถึง ความสามารถที่พบบ่อยตรงกับวงจรที่เรียนมา ได้แก่ User Account Management, Authentication, Authorization, Role Management, Access Provisioning, Access Reviews และ Deprovisioning เทคโนโลยีที่ใช้ทำงานเหล่านี้แบ่งความรับผิดชอบได้เป็นสามกลุ่ม

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-lg)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="database" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:0px"><path d="M3 5c0-1.66 4-3 9-3s9 1.34 9 3-4 3-9 3-9-1.34-9-3z"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg><strong>Directory Services</strong></p>
<p style="margin:0">ฐานข้อมูลกลางที่เก็บผู้ใช้ บัญชี กลุ่ม และสิทธิ์ขององค์กร</p>
<p style="margin:var(--space-xs) 0 0;color:var(--text-dim)">เช่น Microsoft Active Directory Domain Services หรือไดเรกทอรีที่ให้บริการผ่าน LDAP</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="fingerprint" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:0px"><path d="M2 12C2 6.5 6.5 2 12 2a10 10 0 0 1 8 4"/><path d="M5 19.5C5.5 18 6 15 6 12c0-.7.12-1.37.34-2"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M9 6.8a6 6 0 0 1 9 5.2c0 .47 0 1.17-.02 2"/></svg><strong>Identity Providers (IdPs)</strong></p>
<p style="margin:0">สร้าง จัดการ และตรวจสอบตัวตนดิจิทัลเพื่อการยืนยันตัวตน แล้วส่งผลยืนยันและ Claims ให้แอป</p>
<p style="margin:var(--space-xs) 0 0;color:var(--text-dim)">เช่น Okta, Microsoft Entra ID (ชื่อเดิม Azure Active Directory), Ping Identity</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="key" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:0px"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg><strong>Access Management Platforms</strong></p>
<p style="margin:0">บังคับใช้นโยบายการเข้าถึง จัดการ Single Sign-On (SSO) และ Multi-Factor Authentication (MFA)</p>
<p style="margin:var(--space-xs) 0 0;color:var(--text-dim)">เช่น แพลตฟอร์มหรือเกตเวย์ที่ตัดสินการเข้าถึงตามนโยบายและบริบท</p>
</div>
</div>

**LDAP (Lightweight Directory Access Protocol)** เป็น **โพรโทคอล** สำหรับเข้าถึงและค้นข้อมูลในบริการไดเรกทอรี ไม่ใช่ชื่อเรียกอีกชื่อของ Active Directory AD ใช้ LDAP ได้ และไดเรกทอรีอื่นก็ใช้ LDAP ได้เช่นกัน

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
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

<h4 style="margin-top:var(--space-2xl)">Federation และ SSO Protocols</h4>

เมื่อต้องเชื่อมตัวตนข้ามองค์กร (Federation) หรือทำ Single Sign-On (SSO) บนเว็บและคลาวด์ โพรโทคอลที่ออกสอบบ่อยมีสามตัว ภาพประกอบด้านล่างแสดงแนวคิดว่าใครออกอะไรให้ใคร ไม่ใช่ลำดับข้อความครบทุกขั้นของโพรโทคอล

<h5 style="display:flex;align-items:flex-start;gap:10px;margin-top:var(--space-xl);margin-bottom:var(--space-xs)"><svg class="re-icon" data-icon="network" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg><span>SAML 2.0 · Federated SSO</span></h5>

**SAML 2.0 (Security Assertion Markup Language)** ใช้ทำ Federated Authentication และ Enterprise Web SSO ผู้ใช้ยืนยันตัวตนกับ **Identity Provider (IdP)** แล้ว IdP ออก **SAML Assertion** ซึ่งเป็นเอกสาร XML ที่ลงนามดิจิทัล ส่งผ่านเบราว์เซอร์ไปยัง **Service Provider (SP)** คือแอปที่ผู้ใช้จะเข้า SP เชื่อถือ IdP จึงให้เข้าใช้โดยไม่ต้องล็อกอินใหม่ Assertion อาจพก Attribute เช่น แผนกหรือกลุ่มไปด้วย ซึ่ง SP ใช้ตัดสินสิทธิ์ต่อเอง

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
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

<h5 style="display:flex;align-items:flex-start;gap:10px;margin-top:var(--space-xl);margin-bottom:var(--space-xs)"><svg class="re-icon" data-icon="key" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg><span>OAuth 2.0 · Delegated Authorization</span></h5>

**OAuth 2.0 (Open Authorization)** เป็นโพรโทคอล **Delegated Authorization** ให้แอปเข้าถึง API แทนผู้ใช้โดยไม่ต้องรู้รหัสผ่านของผู้ใช้ เช่น อนุญาตให้แอปตารางนัดหมายอ่าน Google Calendar มีสี่บทบาท ผู้ใช้เจ้าของข้อมูล (**Resource Owner**) ให้ความยินยอม **Authorization Server** ออก **Access Token** ให้แอป (**Client**) แล้ว Client แนบ Token ไปเรียก API ที่ **Resource Server** OAuth 2.0 เพียงลำพัง **ไม่ใช่โพรโทคอลยืนยันตัวตน** Access Token บอกว่า Client ได้รับอนุญาตให้ทำอะไร ไม่ได้บอก Client ว่าผู้ใช้เป็นใคร รูปแบบของ Access Token ก็ไม่ได้ถูกบังคับ อาจเป็นสตริงทึบ (Opaque) หรือ JWT ก็ได้ แม้ข้อความตอบกลับที่ส่ง Token มามักเป็น JSON

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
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

<h5 style="display:flex;align-items:flex-start;gap:10px;margin-top:var(--space-xl);margin-bottom:var(--space-xs)"><svg class="re-icon" data-icon="fingerprint" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><path d="M2 12C2 6.5 6.5 2 12 2a10 10 0 0 1 8 4"/><path d="M5 19.5C5.5 18 6 15 6 12c0-.7.12-1.37.34-2"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M9 6.8a6 6 0 0 1 9 5.2c0 .47 0 1.17-.02 2"/></svg><span>OpenID Connect · Authentication Layer</span></h5>

**OpenID Connect (OIDC)** คือชั้นยืนยันตัวตน (Identity Layer) ที่สร้างบน OAuth 2.0 ใช้ทำ **Authentication** บนเว็บและมือถือ ตัวอย่างคือปุ่ม “Sign in with Google” ผู้ให้บริการตัวตน (**OpenID Provider**) ออก **ID Token** ให้แอปที่ขอล็อกอิน (**Relying Party**) ID Token เป็น JSON Web Token (JWT) ที่บอกว่าใครล็อกอิน ยืนยันเมื่อใด และออกให้แอปใด ส่วน Access Token ที่อาจได้มาพร้อมกันใช้เรียก API ตามหลัก OAuth ห้ามใช้สองอย่างนี้แทนกัน

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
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

<h5 style="margin-top:var(--space-xl);margin-bottom:var(--space-xs)">เทียบสามโพรโทคอล</h5>

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-md) var(--space-lg)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="margin:0 0 var(--space-xs)"><strong>SAML 2.0</strong></p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">หน้าที่หลัก</span>Federated Authentication และ Enterprise Web SSO ระดับองค์กร Assertion พก Attribute ที่ SP ใช้ตัดสินสิทธิ์ต่อได้</p>
<p style="margin:var(--space-xs) 0 0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Artifact และรูปแบบข้อมูล</span>SAML Assertion · XML ลงนาม</p>
<p style="margin:var(--space-xs) 0 0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">ใช้เมื่อ</span>เข้าแอปองค์กรด้วยบัญชีบริษัทข้ามโดเมนระหว่าง IdP กับ SP</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="margin:0 0 var(--space-xs)"><strong>OAuth 2.0</strong></p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">หน้าที่หลัก</span><strong>Authorization</strong> แบบมอบสิทธิ์ (Delegated Access) ไม่ใช่การยืนยันตัวตน</p>
<p style="margin:var(--space-xs) 0 0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Artifact และรูปแบบข้อมูล</span>Access Token · รูปแบบไม่บังคับ (Opaque หรือ JWT) ส่งมาในข้อความ JSON</p>
<p style="margin:var(--space-xs) 0 0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">ใช้เมื่อ</span>ให้แอปอ่าน Google Calendar ผ่าน API โดยไม่ต้องบอกรหัสผ่าน</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="margin:0 0 var(--space-xs)"><strong>OpenID Connect</strong></p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">หน้าที่หลัก</span><strong>Authentication</strong> ที่เป็น Identity Layer บน OAuth 2.0</p>
<p style="margin:var(--space-xs) 0 0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Artifact และรูปแบบข้อมูล</span>ID Token · JWT (และ Access Token เมื่อต้องเรียก API)</p>
<p style="margin:var(--space-xs) 0 0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">ใช้เมื่อ</span>ล็อกอินเว็บหรือแอปมือถือด้วย “Sign in with Google”</p>
</div>
</div>

<div class="reading-callout tip" role="note" style="margin-block:var(--space-xl) 0">
<div class="reading-callout-header"><svg class="re-icon" data-icon="graduation-cap" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><span>สูตรจำสามโพรโทคอล</span></div>
<p>SAML 2.0 = XML + Enterprise SSO · OAuth 2.0 = Authorization / Delegated API Access (ให้สิทธิ์แอป ไม่ใช่พิสูจน์ตัวตน) · OIDC = Authentication on top of OAuth 2.0 ด้วย ID Token แบบ JWT</p>
</div>

<h4 style="margin-top:var(--space-2xl)">Authentication vs. Authorization</h4>

<div class="re-compare" style="gap:var(--space-lg) var(--space-xl);margin-block:var(--space-md) var(--space-lg)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="fingerprint" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:0px"><path d="M2 12C2 6.5 6.5 2 12 2a10 10 0 0 1 8 4"/><path d="M5 19.5C5.5 18 6 15 6 12c0-.7.12-1.37.34-2"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M9 6.8a6 6 0 0 1 9 5.2c0 .47 0 1.17-.02 2"/></svg><strong>Authentication (AuthN)</strong></p>
<p style="margin:0">ตอบว่า <strong>คุณเป็นบุคคลที่กล่าวอ้างจริงหรือไม่</strong> (Prove the claimed identity) — ตรวจสอบยืนยันตัวตน</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="key" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:0px"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg><strong>Authorization (AuthZ)</strong></p>
<p style="margin:0">ตอบว่า <strong>คุณได้รับอนุญาตให้ทำอะไรได้บ้าง</strong> (What are you allowed to do?) — ตรวจสอบและให้สิทธิ์</p>
</div>
</div>

การยืนยันตัวตนสำเร็จไม่ได้แปลว่าเข้าถึงทรัพยากรได้ทุกอย่าง ระบบยังต้องตรวจสิทธิ์แยกในแต่ละคำขอ

<details class="re-self-check">
<summary>ลองคิด: พนักงานกด “Sign in with Google” สำเร็จ แต่เปิดหน้าอนุมัติงบประมาณไม่ได้ ระบบทำงานผิดหรือไม่</summary>
<p>ไม่ผิด OIDC ยืนยันแล้วว่าเขาเป็นใคร (AuthN ผ่าน) แต่นโยบายของแอปไม่ให้บทบาทของเขาอนุมัติงบประมาณ (AuthZ ปฏิเสธ) สองการตัดสินนี้เป็นคนละขั้น</p>
</details>

<div class="reading-callout info" role="note" style="margin-block:var(--space-xl) var(--space-lg)">
<div class="reading-callout-header"><svg class="re-icon" data-icon="activity" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/><circle cx="19" cy="8" r="1.5"/></svg><span>ส่วนเสริม · AI-Assisted Login Monitoring และพื้นฐาน MFA</span></div>
<p><strong>MFA</strong> ต้องใช้ปัจจัยต่างประเภท (สิ่งที่รู้ · สิ่งที่มี · สิ่งที่เป็น) Password + PIN ยังเป็นประเภทเดียว และ MFA ช่วยเพิ่มความมั่นใจด้าน AuthN เท่านั้น ไม่ได้ทำหน้าที่ AuthZ</p>
<p style="margin-bottom:0">ระบบวิเคราะห์พฤติกรรม (มักใช้ AI/ML) ช่วยพบการเข้าสู่ระบบผิดปกติ เช่น <strong>Impossible Travel</strong> ที่ล็อกอินจากสองประเทศห่างกันเกินกว่าจะเดินทางทัน สัญญาณนี้ <strong>ต้องตรวจสอบ ไม่ใช่หลักฐานเด็ดขาด</strong> (อาจมาจาก VPN) การตอบสนองตามนโยบายอาจเป็นการขอยืนยันตัวตนซ้ำ ยุติ Session หรือส่งต่อทีมความปลอดภัย และการวิเคราะห์ความเสี่ยงไม่ใช่ปัจจัย MFA เพิ่มอีกหนึ่งตัว</p>
</div>

<h3 id="topic-3-1-least-privilege" style="margin-top:var(--space-2xl);padding-top:var(--space-lg);border-top:1px solid var(--line)">3.1.8 Principle of Least Privilege (PoLP): หลักสิทธิ์ขั้นต่ำที่จำเป็น</h3>

**Principle of Least Privilege (PoLP)** คือการให้ผู้ใช้ บัญชีบริการ (Service Account) หรือโปรแกรมและโปรเซส ได้รับสิทธิ์เข้าถึงและกระทำต่อทรัพยากร **เท่าที่จำเป็นต่อการทำงานที่ได้รับอนุญาต** (Minimum Necessary Access) ไม่มากกว่าและไม่น้อยกว่า คำว่า “ขั้นต่ำ” ไม่ได้แปลว่าให้น้อยจนทำงานไม่ได้ และไม่ได้แปลว่าทุกคนในแผนกต้องได้สิทธิ์เท่ากันโดยไม่ดูหน้าที่ การให้สิทธิ์ Admin ไว้ “เผื่อ” ก็ขัดหลักนี้

เป้าหมายคือจำกัดความเสียหายที่อาจเกิดจากความผิดพลาดหรือการกระทำที่เป็นอันตราย ไม่ว่าจะตั้งใจหรือไม่ตั้งใจ ด้วยการตัดสิทธิ์ที่ไม่จำเป็นออก เช่น พนักงาน Finance ได้ Accounting Access เพื่อทำงาน แต่ไม่ได้ Network Admin Access ที่งานไม่ต้องใช้

<h4 style="margin-top:calc(var(--space-xl) + var(--space-xs))">ตัวอย่าง: สิทธิ์ของ Security Analyst</h4>

ตัวอย่างนี้ใช้ **นโยบายบทบาทสมมติ (Illustrative role policy)** ขององค์กรหนึ่ง ไม่ใช่นิยามสิทธิ์ของ Security Analyst ทุกที่ งานในนโยบายนี้คือเฝ้าดูและวิเคราะห์เหตุการณ์ จึงต้องใช้สิทธิ์อ่านสองรายการ

| สิทธิ์ | เผื่อไว้ | Least Privilege |
|---|---|---|
| Read Security Logs | <span class="re-status is-allowed">ให้</span> | <span class="re-status is-allowed">ให้</span> |
| Read SIEM Reports | <span class="re-status is-allowed">ให้</span> | <span class="re-status is-allowed">ให้</span> |
| Delete Security Logs | <span class="re-status" style="border-color:var(--re-viz-amber);border-inline-start-style:dashed">ให้ · เกินงาน</span> | <span class="re-status is-allowed">ไม่ให้ · ถูกต้อง</span> |
| Manage User Accounts | <span class="re-status" style="border-color:var(--re-viz-amber);border-inline-start-style:dashed">ให้ · เกินงาน</span> | <span class="re-status is-allowed">ไม่ให้ · ถูกต้อง</span> |
| System Administrator | <span class="re-status" style="border-color:var(--re-viz-amber);border-inline-start-style:dashed">ให้ · เกินงาน</span> | <span class="re-status is-allowed">ไม่ให้ · ถูกต้อง</span> |

ถ้าบัญชีแบบเผื่อไว้ถูกขโมย ผู้โจมตีลบ Log เพื่อปิดร่องรอยหรือสร้างบัญชีใหม่ได้ทันที บัญชีตาม Least Privilege ยังอ่านข้อมูลที่ได้รับสิทธิ์ได้ ความเสียหายจึงยังเกิดได้ แต่ขอบเขตแคบลงมาก

<h4 style="display:flex;align-items:flex-start;gap:10px;margin-top:calc(var(--space-xl) + var(--space-xs))"><svg class="re-icon" data-icon="list-checks" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/></svg><span>ลองเลือกชุดสิทธิ์</span></h4>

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

<h4 style="margin-top:calc(var(--space-xl) + var(--space-xs))">นำไปใช้อย่างไร</h4>

<ul class="re-rows">
<li><strong>Role-based permissions</strong> — กำหนดสิทธิ์ตามบทบาทงานจริง ไม่ให้แบบเหมารวม</li>
<li><strong>Regular reviews</strong> — ทบทวนสิทธิ์เป็นระยะ เพื่อตัดสิทธิ์ที่หมดความจำเป็นก่อนสะสม</li>
<li><strong>Strict enforcement</strong> — บังคับใช้การควบคุมการเข้าถึงอย่างเคร่งครัด และไม่ใช้บัญชีผู้ดูแลระบบทำงานประจำวัน</li>
</ul>

<h4 style="margin-top:calc(var(--space-xl) + var(--space-xs))">ประโยชน์สี่ข้อ</h4>

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-md) var(--space-lg)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="shield-alert" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:0px"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><strong>Mitigates Compromised Accounts</strong></p>
<p style="margin:0">เมื่อบัญชีถูกแฮกหรือ Credential ถูกขโมย ผู้โจมตีได้เพียงสิทธิ์ที่จำกัด ความเสียหายจึงลดลง</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="target" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:0px"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg><strong>Limits Insider Threat Blast Radius</strong></p>
<p style="margin:0">พนักงานที่ไม่พอใจหรือคิดร้ายทำความเสียหายได้เฉพาะในขอบเขตสิทธิ์ของตน</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="file-text" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:0px"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg><strong>Aids Audit and Compliance</strong></p>
<p style="margin:0">ชุดสิทธิ์ที่แคบและตรงงานตรวจทานง่ายกว่า และช่วยจำกัดว่าการกระทำแต่ละอย่างน่าจะมาจากบัญชีใดได้บ้าง ทำให้แสดงความสอดคล้องกับข้อกำหนดของมาตรฐานได้ง่ายขึ้น</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:flex-start;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="server" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:0px"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg><strong>Promotes System Stability</strong></p>
<p style="margin:0">ลดโอกาสที่ใครจะแก้หรือลบการตั้งค่าระบบโดยไม่ตั้งใจ ระบบจึงเสถียรขึ้น</p>
</div>
</div>

Least Privilege ลดผลกระทบ แต่ไม่ได้ป้องกันการถูกโจมตีหรือภัยจากคนในได้ทุกกรณี บัญชีที่มีสิทธิ์น้อยที่สุดก็ยังใช้สิทธิ์ที่มีอยู่ในทางที่ผิดได้ จึงต้องใช้ร่วมกับการทบทวนสิทธิ์และการเฝ้าระวัง

<div class="reading-callout tip" role="note" style="margin-block:var(--space-xl) 0">
<div class="reading-callout-header"><svg class="re-icon" data-icon="graduation-cap" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><span>จำสอบ</span></div>
<p>Least Privilege = Minimum Necessary Access คือสิทธิ์ที่ <strong>เพียงพอ</strong> ต่องาน โดยไม่มีสิทธิ์ที่ไม่จำเป็น</p>
</div>

</section>

<section class="reading-objective-section reading-structured-objective" id="obj-3-2">

## Objective 3.2: Understand Logical Access Controls

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>การควบคุมการเข้าถึงเชิงตรรกะตัดสินว่าใครหรือกระบวนการใดเข้าถึงระบบ แอปพลิเคชัน ข้อมูล และทรัพยากรดิจิทัลได้ ทำอะไรได้ และภายใต้เงื่อนไขใด</p>

<h3 id="topic-3-2-logical-controls" style="margin-top:var(--space-xl)">3.2.1 Logical vs. Physical Access Controls: สิ่งที่ถูกปกป้องเป็นตัวแบ่ง</h3>

การควบคุมการเข้าถึงแบ่งเป็นสองกลุ่มใหญ่ตาม **สิ่งที่ถูกปกป้อง** ไม่ใช่ตามว่าใช้ซอฟต์แวร์หรือฮาร์ดแวร์ กลุ่มแรกปกป้องทรัพยากรดิจิทัล กลุ่มที่สองปกป้องพื้นที่และอุปกรณ์ที่จับต้องได้

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-lg) var(--space-xl)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="monitor" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg><strong>Logical Access Controls · เชิงตรรกะ</strong></p>
<p style="margin:0 0 var(--space-xs)">ปกป้องระบบคอมพิวเตอร์ เครือข่าย ข้อมูล ฐานข้อมูล และแอปพลิเคชัน โดยกำหนดว่าใครทำอะไรกับทรัพยากรดิจิทัลได้ภายใต้เงื่อนไขใด</p>
<p style="margin:0 0 0">ใช้ได้ทั้งซอฟต์แวร์ ฮาร์ดแวร์ และนโยบาย เช่น <strong>รหัสผ่าน</strong>, <strong>ACL</strong> (Access Control List), <strong>การเข้ารหัสข้อมูล</strong> และ <strong>ไฟร์วอลล์</strong></p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="building" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg><strong>Physical Access Controls · ทางกายภาพ</strong></p>
<p style="margin:0 0 var(--space-xs)">ปกป้องสถานที่ อาคาร ห้องเซิร์ฟเวอร์ และอุปกรณ์ฮาร์ดแวร์ โดยกั้นหรือคัดกรองการเข้าถึงทางกายภาพโดยตรง</p>
<p style="margin:0 0 0">เช่น <strong>รั้ว</strong>, <strong>ประตูล็อก</strong>, <strong>ยามรักษาความปลอดภัย</strong> (Security Guards), <strong>บัตรผ่านเข้าออก</strong> (Access Badges) และ <strong>กล้องวงจรปิด</strong> (CCTV)</p>
</div>
</div>

ไฟร์วอลล์อาจเป็นอุปกรณ์ฮาร์ดแวร์ แต่ยังเป็น Logical Control เพราะคัดกรองการเข้าถึงเครือข่ายและข้อมูล ส่วนเครื่องอ่านบัตรหน้าห้องมีซอฟต์แวร์อยู่ข้างใน แต่เป็น Physical Control เพราะสิ่งที่ปกป้องคือพื้นที่

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="fingerprint" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M2 12C2 6.5 6.5 2 12 2a10 10 0 0 1 8 4"/><path d="M5 19.5C5.5 18 6 15 6 12c0-.7.12-1.37.34-2"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M9 6.8a6 6 0 0 1 9 5.2c0 .47 0 1.17-.02 2"/></svg><span>ชีวมิติใช้ได้ทั้งสองฝั่ง</span></h4>

การตรวจชีวมิติ (Biometric Matching) เช่น ลายนิ้วมือหรือม่านตา เป็นวิธียืนยันตัวตนที่ใช้ได้ทั้งสองกลุ่ม จะนับเป็นแบบใดขึ้นกับทรัพยากรที่มันเฝ้าอยู่

<ul class="re-rows" style="margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:12px;align-items:flex-start"><svg class="re-icon" data-icon="monitor" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg><span><strong>ปลดล็อกโน้ตบุ๊กหรือเข้าแอปด้วยลายนิ้วมือ</strong> — ปกป้องทรัพยากรดิจิทัล จึงทำหน้าที่เป็น Logical Access Control</span></li>
<li style="display:flex;gap:12px;align-items:flex-start"><svg class="re-icon" data-icon="building" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg><span><strong>เปิดประตูห้องเซิร์ฟเวอร์ด้วยลายนิ้วมือ</strong> — ปกป้องพื้นที่ จึงทำหน้าที่เป็น Physical Access Control</span></li>
</ul>

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-2xl)"><svg class="re-icon" data-icon="chart-line" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg><span>Biometric Performance: FAR, FRR และ CER</span></h4>

เครื่องชีวมิติไม่ได้ตอบว่า “ใช่หรือไม่ใช่” ตรง ๆ มันเทียบตัวอย่างที่สแกนได้กับแม่แบบที่ลงทะเบียนไว้ แล้วให้คะแนนความคล้าย จากนั้นใช้ **เกณฑ์ (Threshold)** ตัดสินว่ายอมรับหรือปฏิเสธ เกณฑ์นี้ทำให้เกิดความผิดพลาดได้สองทางที่สวนทางกัน

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-lg) var(--space-xl)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="user-check" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-red)"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg><strong>FAR · False Acceptance Rate</strong></p>
<p style="margin:0 0 var(--space-xs)">สัดส่วนครั้งที่ระบบ <strong>ยอมรับผู้ที่ไม่ใช่เจ้าของ</strong> (Impostor) ผิดพลาดนี้กระทบความปลอดภัยโดยตรง</p>
<p style="margin:0 0 0">บทเรียนนี้เรียกว่า <strong>Type II Error</strong></p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="user-x" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber)"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="17" y1="8" x2="22" y2="13"/><line x1="22" y1="8" x2="17" y2="13"/></svg><strong>FRR · False Rejection Rate</strong></p>
<p style="margin:0 0 var(--space-xs)">สัดส่วนครั้งที่ระบบ <strong>ปฏิเสธเจ้าของตัวจริง</strong> ผู้ใช้ต้องสแกนซ้ำ เสียเวลา และภาระ Helpdesk เพิ่มขึ้น บางตำราเรียกว่า <strong>Insult Rate</strong></p>
<p style="margin:0 0 0">บทเรียนนี้เรียกว่า <strong>Type I Error</strong></p>
</div>
</div>

<p style="display:flex;gap:10px;align-items:flex-start;margin-block:var(--space-lg)"><svg class="re-icon" data-icon="lightbulb" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg><span><strong>เรื่อง Type I และ Type II:</strong> การจับคู่ข้างบนใช้ตามแบบแผนของบทเรียนนี้ ซึ่งตั้งสมมติฐานว่าผู้ขอเข้าเป็นเจ้าของตัวจริง การปฏิเสธเจ้าของจึงเป็น Type I ถ้าตำราตั้งสมมติฐานกลับด้าน ชื่อทั้งสองจะสลับกัน จึงควรจำจากความหมาย “ยอมรับผิดคน” กับ “ปฏิเสธคนจริง” เป็นหลัก</span></p>

เมื่อปรับเกณฑ์ให้ **เข้มงวดขึ้น** FAR มักลดลง แต่ FRR มักเพิ่มขึ้น เมื่อปรับให้ **ผ่อนปรนลง** จะกลับกัน จุดที่สองเส้นตัดกันเรียกว่า **Crossover Error Rate (CER)** หรือ **Equal Error Rate (EER)**

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-xl) var(--space-lg)">
<svg id="d3-biometric-tradeoff" viewBox="0 0 400 330" role="img" aria-label="กราฟแนวคิดสมมติ แกนนอนคือความเข้มงวดของการจับคู่ที่เพิ่มขึ้นไปทางขวา แกนตั้งคืออัตราความผิดพลาด FAR เส้นทึบลดลงเมื่อเข้มงวดขึ้น FRR เส้นประเพิ่มขึ้นเมื่อเข้มงวดขึ้น สองเส้นตัดกันที่จุด CER หรือ EER ที่ตำแหน่ง B เกณฑ์ A ผ่อนปรน และ C เข้มงวด" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto">
<line x1="56" y1="30" x2="56" y2="250" stroke="var(--text-dim)" stroke-width="1.5"/>
<line x1="56" y1="250" x2="382" y2="250" stroke="var(--text-dim)" stroke-width="1.5"/><polygon points="382,245 382,255 392,250" fill="var(--text-dim)"/>
<text x="50" y="46" font-size="16" text-anchor="end" fill="var(--text-dim)" style="font-weight:400">10%</text>
<text x="50" y="254" font-size="16" text-anchor="end" fill="var(--text-dim)" style="font-weight:400">0%</text>
<text x="18" y="150" font-size="16" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400" transform="rotate(-90 18 150)">อัตราความผิดพลาด</text>
<line x1="120" y1="34" x2="120" y2="250" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="3 4"/><text x="120" y="274" font-size="18" text-anchor="middle" fill="var(--text)">A</text>
<line x1="220" y1="34" x2="220" y2="250" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="3 4"/><text x="220" y="274" font-size="18" text-anchor="middle" fill="var(--text)">B</text>
<line x1="320" y1="34" x2="320" y2="250" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="3 4"/><text x="320" y="274" font-size="18" text-anchor="middle" fill="var(--text)">C</text>
<path d="M56 40.0 C77.3 54.0 98.7 63.8 120 82.0 C153.3 110.4 186.7 160.8 220 187.0 C253.3 213.3 286.7 230.1 320 239.5 C341.3 245.5 362.7 243.9 384 245.8" fill="none" stroke="var(--re-viz-red)" stroke-width="3"/>
<path d="M56 245.8 C77.3 240.2 98.7 236.3 120 229.0 C153.3 217.6 186.7 215.0 220 187.0 C253.3 159.0 286.7 88.7 320 61.0 C337.3 46.6 354.7 47.0 372 40.0" fill="none" stroke="var(--re-viz-amber)" stroke-width="3" stroke-dasharray="9 6"/>
<text x="384" y="232" font-size="18" text-anchor="end" fill="var(--re-viz-red)">FAR</text>
<text x="384" y="24" font-size="18" text-anchor="end" fill="var(--re-viz-amber)">FRR</text>
<line x1="220" y1="146" x2="220" y2="179" stroke="var(--text)" stroke-width="1.5"/>
<circle cx="220" cy="187" r="6" fill="var(--text)"/>
<text x="220" y="140" font-size="17" text-anchor="middle" fill="var(--text)">CER / EER</text>
<text x="220" y="298" font-size="17" text-anchor="middle" fill="var(--text)">ความเข้มงวดของการจับคู่ →</text>
<text x="220" y="322" font-size="16" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">ค่าสมมติเพื่อการเรียนรู้ ไม่ใช่ผลวัดของอุปกรณ์จริง</text>
</svg>
<figcaption>เส้นทึบสีแดงคือ FAR เส้นประสีเหลืองคือ FRR จุด B คือจุดที่สองค่าเท่ากัน เส้นโค้งเป็นภาพแนวคิดสมมติ อุปกรณ์จริงแต่ละรุ่นมีรูปเส้นต่างกัน</figcaption>
</figure>

เลือกตำแหน่งเกณฑ์ A, B หรือ C ด้านล่างเพื่อดูว่าความผิดพลาดสองแบบเปลี่ยนไปอย่างไร เปิดได้ทีละตัวเลือก ปิดตัวเลือกที่เปิดอยู่เพื่อเริ่มใหม่ ตัวเลขทั้งหมดเป็น **ค่าสมมติเพื่อการเรียนรู้**

<details class="re-self-check" name="d3-bio-threshold">
<summary>A · เกณฑ์ผ่อนปรน</summary>
<div style="display:grid;grid-template-columns:3.2rem 1fr 3.4rem;gap:10px;align-items:center;margin-block:6px"><strong>FAR</strong><span style="display:block;height:12px;border-radius:6px;background:var(--line)"><span style="display:block;height:100%;width:80%;border-radius:6px;background:var(--re-viz-red)"></span></span><span>8%</span></div>
<div style="display:grid;grid-template-columns:3.2rem 1fr 3.4rem;gap:10px;align-items:center;margin-block:6px"><strong>FRR</strong><span style="display:block;height:12px;border-radius:6px;background:var(--line)"><span style="display:block;height:100%;width:10%;border-radius:6px;background:var(--re-viz-amber);background-image:repeating-linear-gradient(90deg,transparent 0 6px,var(--bg) 6px 9px)"></span></span><span>1%</span></div>
<p>คนจริงผ่านง่าย แทบไม่ต้องสแกนซ้ำ แต่โอกาสยอมรับผิดคนสูงที่สุดในสามตำแหน่ง เหมาะกับจุดที่มีมาตรการอื่นช่วยคัดกรองอยู่แล้ว</p>
</details>

<details class="re-self-check" name="d3-bio-threshold">
<summary>B · เกณฑ์ที่จุดตัด (CER / EER)</summary>
<div style="display:grid;grid-template-columns:3.2rem 1fr 3.4rem;gap:10px;align-items:center;margin-block:6px"><strong>FAR</strong><span style="display:block;height:12px;border-radius:6px;background:var(--line)"><span style="display:block;height:100%;width:30%;border-radius:6px;background:var(--re-viz-red)"></span></span><span>3%</span></div>
<div style="display:grid;grid-template-columns:3.2rem 1fr 3.4rem;gap:10px;align-items:center;margin-block:6px"><strong>FRR</strong><span style="display:block;height:12px;border-radius:6px;background:var(--line)"><span style="display:block;height:100%;width:30%;border-radius:6px;background:var(--re-viz-amber);background-image:repeating-linear-gradient(90deg,transparent 0 6px,var(--bg) 6px 9px)"></span></span><span>3%</span></div>
<p>FAR เท่ากับ FRR พอดี เป็นจุดอ้างอิงที่ดีสำหรับเปรียบเทียบเทคโนโลยี แต่ไม่ได้แปลว่าเป็นเกณฑ์ใช้งานที่ดีที่สุดสำหรับทุกพื้นที่</p>
</details>

<details class="re-self-check" name="d3-bio-threshold">
<summary>C · เกณฑ์เข้มงวด</summary>
<div style="display:grid;grid-template-columns:3.2rem 1fr 3.4rem;gap:10px;align-items:center;margin-block:6px"><strong>FAR</strong><span style="display:block;height:12px;border-radius:6px;background:var(--line)"><span style="display:block;height:100%;width:5%;border-radius:6px;background:var(--re-viz-red)"></span></span><span>0.5%</span></div>
<div style="display:grid;grid-template-columns:3.2rem 1fr 3.4rem;gap:10px;align-items:center;margin-block:6px"><strong>FRR</strong><span style="display:block;height:12px;border-radius:6px;background:var(--line)"><span style="display:block;height:100%;width:90%;border-radius:6px;background:var(--re-viz-amber);background-image:repeating-linear-gradient(90deg,transparent 0 6px,var(--bg) 6px 9px)"></span></span><span>9%</span></div>
<p>ยอมรับผิดคนน้อยลงมาก แต่คนจริงถูกปฏิเสธบ่อยขึ้นจนต้องสแกนซ้ำ เหมาะกับพื้นที่ที่ความเสียหายจากการปล่อยผิดคนรุนแรงกว่าความไม่สะดวก</p>
</details>

<p style="display:flex;gap:10px;align-items:flex-start;margin-block:var(--space-lg) var(--space-xl)"><svg class="re-icon" data-icon="lightbulb" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg><span><strong>CER ใช้เปรียบเทียบ ไม่ใช่สั่งให้ใช้:</strong> ค่า CER หรือ EER ต่ำบอกว่าเทคโนโลยีแม่นยำกว่า <strong>เมื่อทดสอบด้วยชุดข้อมูลและเงื่อนไขที่เทียบกันได้</strong> ส่วนเกณฑ์ใช้งานจริงควรเลือกตามความเสี่ยงของแต่ละพื้นที่ ซึ่งมักไม่ใช่จุดที่ FAR เท่ากับ FRR</span></p>

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="scan-eye" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="1"/><path d="M18.94 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.88 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.88 0"/></svg><span>สถานการณ์: ห้องนิรภัยเทียบกับประตูอัตโนมัติที่สนามบิน</span></h4>

องค์กรด้านความมั่นคงติดตั้งเครื่องสแกนม่านตา (Iris Scanner) สองจุดที่มีเป้าหมายต่างกันมาก จุดแรกคือประตูห้องนิรภัยเก็บข้อมูลลับทางทหาร จุดที่สองคือประตูผ่านอัตโนมัติ (Automated Border Gate) ที่สนามบินนานาชาติ

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-lg) var(--space-xl)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="vault" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="4"/><path d="M12 8v1M12 15v1M8 12h1M15 12h1"/><path d="M7 21v1M17 21v1"/></svg><strong>ห้องนิรภัย · เน้น FAR ต่ำ</strong></p>
<p style="margin:0 0 var(--space-xs)"><strong>เป้าหมาย</strong> ลดโอกาสที่ผู้ไม่มีสิทธิ์ผ่านเข้าไปให้ต่ำที่สุดเท่าที่ทำได้ แม้เจ้าหน้าที่ตัวจริงจะถูกปฏิเสธบ้าง</p>
<p style="margin:0 0 var(--space-xs)"><strong>การตั้งค่า</strong> ใช้เกณฑ์เข้มงวด (ใกล้ C) FAR ที่วัดได้ลดลง แต่ไม่ได้รับประกันว่าจะไม่มีการยอมรับผิดคนเลย</p>
<p style="margin:0 0 0"><strong>ผลข้างเคียง</strong> FRR สูงขึ้น เจ้าหน้าที่อาจต้องสแกน 2–3 ครั้ง ซึ่งยอมรับได้ในบริบทนี้ และมักใช้ร่วมกับบัตร PIN หรือผู้ควบคุมพื้นที่</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="plane" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg><strong>ประตูสนามบิน · เน้น FRR ต่ำ</strong></p>
<p style="margin:0 0 var(--space-xs)"><strong>เป้าหมาย</strong> ให้ผู้โดยสารหลายหมื่นคนต่อชั่วโมงผ่านได้ต่อเนื่อง ไม่เกิดคิวสะสมหน้าประตู</p>
<p style="margin:0 0 var(--space-xs)"><strong>การตั้งค่า</strong> ผ่อนเกณฑ์ลงเล็กน้อย (ใกล้ A) เพื่อให้คนจริงผ่านเร็วและ FRR ต่ำ</p>
<p style="margin:0 0 0"><strong>มาตรการเสริม</strong> FAR ที่สูงขึ้นถูกชดเชยด้วยเจ้าหน้าที่ตรวจซ้ำเป็นด่านที่สอง ผู้ที่ระบบปฏิเสธจะถูกส่งไปตรวจด้วยคน</p>
</div>
</div>

ทั้งสองจุดอาจใช้อุปกรณ์รุ่นเดียวกันและมีค่า CER เท่ากัน ต่างกันแค่ตำแหน่งเกณฑ์ที่เลือกตามความเสี่ยง ผู้จัดซื้อเปรียบเทียบ CER ของหลายรุ่นภายใต้การทดสอบที่เทียบกันได้ ส่วนผู้ดูแลพื้นที่เลือกเกณฑ์ใช้งาน

<div class="reading-callout tip" role="note" style="margin-block:var(--space-xl) var(--space-lg)">
<div class="reading-callout-header"><svg class="re-icon" data-icon="graduation-cap" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><span>จำสอบ: FAR กับ FRR</span></div>
<p><strong>FAR</strong> = ยอมรับผิดคน (Impostor Accepted) กระทบความปลอดภัย · <strong>FRR</strong> = ปฏิเสธคนจริง (Valid User Rejected) กระทบความสะดวก</p>
<p>เข้มงวดขึ้น → FAR ลง FRR ขึ้น · <strong>CER/EER</strong> = จุดที่ FAR = FRR ใช้เปรียบเทียบความแม่นยำของระบบ ค่ายิ่งต่ำยิ่งแม่นยำเมื่อเงื่อนไขทดสอบเทียบกันได้</p>
</div>

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-2xl)"><svg class="re-icon" data-icon="clipboard-check" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg><span>ตรวจผลจริงเทียบกับสิทธิ์ที่อนุมัติ</span></h4>

Logical Access Control ต้องบังคับใช้ได้จริง ไม่ใช่แค่เขียนไว้ในนโยบาย ตัวอย่างสมมติ: ผู้มีอำนาจตามนโยบายอนุมัติให้นักวิเคราะห์ **อ่านรายงานรายเดือนเท่านั้น** ไม่ให้แก้ Payroll และไม่ให้ดูแล Network แต่เมื่อทดสอบจริงกลับพบว่าแก้ Payroll ได้

<div class="reading-table-group">

| สิทธิ์ | อนุมัติไว้ | ผลตรวจก่อนแก้ | หลังแก้และทดสอบซ้ำ |
|---|---|---|---|
| อ่านรายงานรายเดือน | <span class="re-status is-allowed">ให้</span> | <span class="re-status is-allowed">ใช้ได้</span> | <span class="re-status is-allowed">อ่านได้ · ถูกต้อง</span> |
| แก้ไข Payroll | <span class="re-status is-denied">ไม่ให้</span> | <span class="re-status" style="border-color:var(--re-viz-amber)">ใช้ได้ · เกินอนุมัติ</span> | <span class="re-status is-denied">ถูกปฏิเสธ · ถูกต้อง</span> |
| ดูแล Network | <span class="re-status is-denied">ไม่ให้</span> | <span class="re-status is-denied">ถูกปฏิเสธ</span> | <span class="re-status is-denied">ถูกปฏิเสธ · ถูกต้อง</span> |

</div>

การตรวจซ้ำต้องได้ผลทั้งสองด้าน ด้านบวกคืองานที่อนุมัติยังทำได้ (อ่านรายงานสำเร็จ) ด้านลบคือสิ่งที่ไม่อนุมัติถูกปฏิเสธจริง (แก้ Payroll และดูแล Network ไม่ได้) ถ้าตรวจแค่ด้านเดียว อาจตัดสิทธิ์เกินจนงานหยุด หรือคิดว่าแก้แล้วทั้งที่ยังเปิดอยู่

<h3 id="topic-3-2-sod" style="margin-top:var(--space-2xl);padding-top:var(--space-lg);border-top:1px solid var(--line)">3.2.2 Segregation of Duties (SoD): แบ่งงานสำคัญให้หลายคน</h3>

**Segregation of Duties (SoD)** หรือ **Separation of Duties** คือหลักการควบคุมภายในที่แบ่งหน้าที่ซึ่งขัดกันในกระบวนการสำคัญ (Critical Tasks) ให้คนมากกว่าหนึ่งคนรับผิดชอบ เพื่อไม่ให้คนใดคนหนึ่งควบคุมงานที่อ่อนไหวได้ตั้งแต่ต้นจนจบ

ในทางปฏิบัติ องค์กรแยกขั้น **ขอ (Request)** **อนุมัติ (Approval)** และ **ดำเนินการหรือบันทึก (Execution / Recording)** ออกจากกัน และจำกัดสิทธิ์ที่ทับซ้อนกัน การแบ่งต้องบังคับใช้ผ่านสิทธิ์ในระบบด้วย ไม่ใช่แค่ตั้งชื่อตำแหน่งต่างกัน

<p style="display:flex;gap:10px;align-items:flex-start;margin-block:var(--space-lg)"><svg class="re-icon" data-icon="lightbulb" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg><span><strong>หลักสำคัญ:</strong> One Critical Process → Multiple Responsible Parties และผู้สร้างรายการต้องไม่อนุมัติรายการของตัวเอง</span></p>

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="workflow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><rect x="3" y="3" width="8" height="8" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg><span>ตัวอย่างธุรกรรมการเงินสามขั้น</span></h4>

ตัวอย่างจากบทเรียนแบ่งการจัดซื้อและจ่ายเงินเป็นสามหน้าที่ แต่ละคนเห็นและทำได้เฉพาะส่วนของตน

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-xl) var(--space-lg)">
<svg id="d3-sod-workflow" viewBox="0 0 400 456" role="img" aria-label="ตัวอย่างการแบ่งหน้าที่ในธุรกรรมการเงิน Employee A ฝ่าย Purchasing สร้างและส่ง Purchase Order จากนั้น Employee B ฝ่าย Payment Processing ตรวจ อนุมัติ และจ่ายเงิน จากนั้น Employee C หรือระบบ ฝ่าย Record Keeping บันทึก Transactions ตรวจ Bank Statement และกระทบยอด เส้นประแดงพร้อมกากบาทชี้จาก Employee A ไปที่ขั้น Approval แสดงว่า Employee A อนุมัติคำขอของตัวเองไม่ได้" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto">
<circle cx="40" cy="39" r="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><path d="M27 63 a13 13 0 0 1 26 0" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="76" y="36" font-size="18" fill="var(--text)">Employee A</text><text x="76" y="59" font-size="16" fill="var(--text-dim)" style="font-weight:400">Purchasing · Request</text><text x="76" y="82" font-size="17" fill="var(--text)" style="font-weight:400">สร้างและส่ง Purchase Order</text>
<line x1="70" y1="118" x2="330" y2="118" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="6 5"/>
<line x1="40" y1="100" x2="40" y2="139" stroke="var(--text-dim)" stroke-width="2"/><polygon points="35,138 45,138 40,146" fill="var(--text-dim)"/>
<circle cx="40" cy="175" r="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><path d="M27 199 a13 13 0 0 1 26 0" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="76" y="172" font-size="18" fill="var(--text)">Employee B</text><text x="76" y="195" font-size="16" fill="var(--text-dim)" style="font-weight:400">Payment Processing · Approval</text><text x="76" y="218" font-size="17" fill="var(--text)" style="font-weight:400">ตรวจและอนุมัติ PO แล้วจ่ายเงิน</text>
<line x1="70" y1="254" x2="330" y2="254" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="6 5"/>
<line x1="40" y1="236" x2="40" y2="275" stroke="var(--text-dim)" stroke-width="2"/><polygon points="35,274 45,274 40,282" fill="var(--text-dim)"/>
<circle cx="40" cy="311" r="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><path d="M27 335 a13 13 0 0 1 26 0" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="76" y="308" font-size="18" fill="var(--text)">Employee C หรือระบบ</text><text x="76" y="331" font-size="16" fill="var(--text-dim)" style="font-weight:400">Record Keeping · Reconciliation</text><text x="76" y="354" font-size="17" fill="var(--text)" style="font-weight:400">บันทึก Transactions</text><text x="76" y="376" font-size="17" fill="var(--text)" style="font-weight:400">ตรวจ Bank Statement และกระทบยอด</text>
<path d="M310 44 C 392 58, 394 186, 352 191" fill="none" stroke="var(--re-viz-red)" stroke-width="2.5" stroke-dasharray="7 5"/>
<polygon points="354,185 354,197 342,191" fill="var(--re-viz-red)"/>
<circle cx="380" cy="121" r="13" fill="var(--bg)" stroke="var(--re-viz-red)" stroke-width="2.5"/><path d="M374 115 l12 12 M386 115 l-12 12" stroke="var(--re-viz-red)" stroke-width="2.5"/>
<rect x="8" y="398" width="384" height="54" rx="8" fill="none" stroke="var(--re-viz-red)" stroke-width="1.5" stroke-dasharray="6 4"/>
<text x="200" y="421" font-size="17" text-anchor="middle" fill="var(--re-viz-red)">✗ A อนุมัติ PO ของตัวเองไม่ได้</text>
<text x="200" y="440" font-size="16" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">ตามนโยบายตัวอย่างในบทเรียนนี้</text>
</svg>
<figcaption>ลูกศรแสดงลำดับงาน เส้นประสีเทาคือขอบเขตหน้าที่ระหว่างคน ตัวอย่างนี้ใช้สามขั้นตามบทเรียน กระบวนการจริงอาจต้องการสองคนหรือมากกว่าตามความเสี่ยงของงาน</figcaption>
</figure>

ถ้า Employee A ซึ่งสร้าง Purchase Order สามารถอนุมัติและจ่ายเงินเองได้ A ก็สร้างผู้ขายปลอมแล้วโอนเงินให้ตัวเองได้โดยไม่มีใครเห็น การแยก B ออกมาทำให้ต้องมีอีกคนตรวจก่อนเงินออก และการให้ C หรือระบบกระทบยอดกับ Bank Statement ทำให้รายการผิดปกติถูกพบภายหลังได้

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="target" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg><span>SoD ช่วยอะไร</span></h4>

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-lg) var(--space-xl)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="banknote" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg><strong>Prevent Fraud</strong></p>
<p style="margin:0 0 0">คนเดียวสร้างและอนุมัติรายการให้ตัวเองไม่ได้ การทุจริตจึงทำยากขึ้นและถูกพบง่ายขึ้น</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="circle-alert" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><strong>Prevent Errors</strong></p>
<p style="margin:0 0 0">อีกคนตรวจงานก่อนดำเนินการต่อ ความผิดพลาดจากการกรอกหรือคำนวณจึงถูกจับได้เร็ว</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="ban" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg><strong>Prevent Unauthorized Actions</strong></p>
<p style="margin:0 0 0">ขั้นที่อ่อนไหวต้องผ่านผู้มีอำนาจอีกคน การกระทำนอกอำนาจจึงหยุดได้ก่อนเกิดผล</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="shield-alert" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><strong>Mitigate Insider Threats</strong></p>
<p style="margin:0 0 0">คนในที่คิดร้ายต้องหาคนร่วมมือ ความเสี่ยงจากคนคนเดียวจึงลดลง</p>
</div>
</div>

ผลที่ตามมาคือ **Accountability** ชัดขึ้น เพราะรู้ว่าใครทำขั้นใด การยับยั้งภัยจากคนใน (Deter Insider Threats) และความมั่นคงปลอดภัยโดยรวมที่แข็งแรงขึ้น

<p style="display:flex;gap:10px;align-items:flex-start;margin-block:var(--space-lg) var(--space-xl)"><svg class="re-icon" data-icon="warning" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><span><strong>ข้อจำกัด:</strong> SoD ลดโอกาสที่คนคนเดียวจะทำผิดได้ แต่ไม่รับประกันว่าป้องกันการทุจริตได้ทั้งหมด หลายคนยังสมรู้ร่วมคิดกันได้ (Collusion) และถ้าคนเดียวถือสิทธิ์ทั้งสามบทบาท การตั้งชื่อหน้าที่แยกกันก็ไม่มีผล</span></p>

<h3 id="topic-3-2-polp-vs-sod" style="margin-top:var(--space-2xl);padding-top:var(--space-lg);border-top:1px solid var(--line)">3.2.3 Least Privilege, SoD และ Need-to-Know: สามมิติที่ทำงานร่วมกัน</h3>

ทั้งสามหลักการลดความเสี่ยงจากการเข้าถึง แต่ตอบคำถามต่างกัน **Least Privilege** ถามว่าบัญชีนี้มีสิทธิ์มากเกินงานหรือไม่ **Segregation of Duties** ถามว่างานสำคัญถูกคนเดียวคุมทั้งหมดหรือไม่ และ **Need-to-Know** ถามว่างานนี้ต้องใช้ข้อมูลชุดนี้จริงหรือไม่

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-xl) var(--space-lg)">
<svg id="d3-control-dimensions" viewBox="0 0 400 600" role="img" aria-label="สามมุมมองของการจำกัดความเสี่ยง Least Privilege แนวดิ่งคือปริมาณสิทธิ์ของบัญชีหนึ่ง ตัดสิทธิ์ที่เกินงานออกแต่เก็บสิทธิ์ที่จำเป็นไว้ Segregation of Duties แนวนอนคือขั้นตอนงานเดียวที่กระจายให้หลายคน ขอ อนุมัติ บันทึก Need-to-Know คือชุดข้อมูลเฉพาะที่งานต้องใช้ โครงการที่ได้รับมอบหมายเปิดได้ ข้อมูลที่ไม่เกี่ยวกับงานไม่เปิดแม้ Clearance ถึง" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto">
<text x="8" y="22" font-size="18" fill="var(--text)">Least Privilege · แนวดิ่ง</text>
<text x="8" y="44" font-size="16" fill="var(--text-dim)" style="font-weight:400">สิทธิ์ของบัญชีหนึ่งบัญชี</text>
<rect x="40" y="60" width="176" height="30" rx="5" fill="none" stroke="var(--re-viz-amber)" stroke-width="2" stroke-dasharray="6 4"/><text x="52" y="81" font-size="16" fill="var(--text)" style="font-weight:400">Domain Admin</text>
<rect x="40" y="96" width="176" height="30" rx="5" fill="none" stroke="var(--re-viz-amber)" stroke-width="2" stroke-dasharray="6 4"/><text x="52" y="117" font-size="16" fill="var(--text)" style="font-weight:400">Delete Security Logs</text>
<line x1="30" y1="138" x2="226" y2="138" stroke="var(--re-viz-green)" stroke-width="2"/>
<rect x="40" y="146" width="176" height="30" rx="5" fill="none" stroke="var(--re-viz-green)" stroke-width="2"/><text x="52" y="167" font-size="16" fill="var(--text)" style="font-weight:400">Read SIEM Reports</text>
<rect x="40" y="182" width="176" height="30" rx="5" fill="none" stroke="var(--re-viz-green)" stroke-width="2"/><text x="52" y="203" font-size="16" fill="var(--text)" style="font-weight:400">Read Security Logs</text>
<text x="234" y="86" font-size="16" fill="var(--re-viz-amber)">เกินงาน</text>
<text x="234" y="106" font-size="16" fill="var(--text)" style="font-weight:400">→ ตัดออก</text>
<text x="234" y="143" font-size="16" fill="var(--re-viz-green)">พอดีกับงาน</text>
<text x="234" y="186" font-size="16" fill="var(--re-viz-green)">จำเป็น</text>
<text x="234" y="206" font-size="16" fill="var(--text)" style="font-weight:400">→ เก็บไว้</text>
<line x1="8" y1="236" x2="392" y2="236" stroke="var(--line)" stroke-width="1"/>
<text x="8" y="264" font-size="18" fill="var(--text)">Segregation of Duties · แนวนอน</text>
<text x="8" y="286" font-size="16" fill="var(--text-dim)" style="font-weight:400">งานสำคัญหนึ่งงานกระจายให้หลายคน</text>
<circle cx="60" cy="321" r="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><path d="M47 345 a13 13 0 0 1 26 0" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/>
<circle cx="200" cy="321" r="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><path d="M187 345 a13 13 0 0 1 26 0" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/>
<circle cx="340" cy="321" r="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><path d="M327 345 a13 13 0 0 1 26 0" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/>
<line x1="84" y1="330" x2="167" y2="330" stroke="var(--text-dim)" stroke-width="2"/><polygon points="166,325 166,335 174,330" fill="var(--text-dim)"/>
<line x1="224" y1="330" x2="307" y2="330" stroke="var(--text-dim)" stroke-width="2"/><polygon points="306,325 306,335 314,330" fill="var(--text-dim)"/>
<text x="60" y="372" font-size="17" text-anchor="middle" fill="var(--text)" style="font-weight:400">ขอ</text>
<text x="200" y="372" font-size="17" text-anchor="middle" fill="var(--text)" style="font-weight:400">อนุมัติ</text>
<text x="340" y="372" font-size="17" text-anchor="middle" fill="var(--text)" style="font-weight:400">บันทึก</text>
<line x1="8" y1="398" x2="392" y2="398" stroke="var(--line)" stroke-width="1"/>
<text x="8" y="426" font-size="18" fill="var(--text)">Need-to-Know · ข้อมูลเฉพาะงาน</text>
<text x="8" y="448" font-size="16" fill="var(--text-dim)" style="font-weight:400">Clearance ถึงระดับ แต่ต้องมีเหตุจำเป็นต่องานด้วย</text>
<path d="M47 470 h18 l8 8 v26 h-26 z" fill="none" stroke="var(--re-viz-green)" stroke-width="2"/>
<path d="M187 470 h18 l8 8 v26 h-26 z" fill="none" stroke="var(--re-viz-amber)" stroke-width="2" stroke-dasharray="4 3"/>
<path d="M327 470 h18 l8 8 v26 h-26 z" fill="none" stroke="var(--re-viz-amber)" stroke-width="2" stroke-dasharray="4 3"/>
<text x="60" y="528" font-size="16" text-anchor="middle" fill="var(--text)" style="font-weight:400">โครงการ A</text>
<text x="60" y="550" font-size="16" text-anchor="middle" fill="var(--re-viz-green)">ได้รับมอบหมาย</text>
<text x="200" y="528" font-size="16" text-anchor="middle" fill="var(--text)" style="font-weight:400">โครงการ B</text>
<text x="200" y="550" font-size="16" text-anchor="middle" fill="var(--re-viz-amber)">ไม่เกี่ยวกับงาน</text>
<text x="340" y="528" font-size="16" text-anchor="middle" fill="var(--text)" style="font-weight:400">แฟ้ม HR</text>
<text x="340" y="550" font-size="16" text-anchor="middle" fill="var(--re-viz-amber)">ไม่เกี่ยวกับงาน</text>
<text x="200" y="588" font-size="16" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">เปิดได้เฉพาะชุดข้อมูลที่งานต้องใช้</text>
</svg>
<figcaption>แนวดิ่งและแนวนอนเป็นภาพช่วยจำของบทเรียน แนวดิ่งหมายถึงปริมาณสิทธิ์ของบัญชีเดียว แนวนอนหมายถึงขั้นตอนงานที่ต่อกัน ไม่ได้หมายถึงลำดับชั้นในผังองค์กร</figcaption>
</figure>

Least Privilege ไม่ได้แปลว่าให้สิทธิ์น้อยที่สุดจนทำงานไม่ได้ สิทธิ์ที่จำเป็นต้องอยู่ครบ ส่วน Need-to-Know ต่างจากระดับสิทธิ์ ผู้ที่มี Clearance สูงก็ยังเปิดข้อมูลที่ไม่เกี่ยวกับงานของตนไม่ได้

<p style="display:flex;align-items:center;gap:8px;margin:var(--space-lg) 0 calc(-1 * var(--space-md));color:var(--text-dim);font-size:var(--re-support-size)"><svg class="re-icon" data-icon="arrow-right-left" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim)"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg><span>ตารางนี้มี 4 คอลัมน์ บนจอแคบเลื่อนภายในกรอบตารางไปทางขวาได้</span></p>

<div class="reading-table-group">

| มิติ | Least Privilege | Segregation of Duties | Need-to-Know |
|---|---|---|---|
| **Focus** | สิทธิ์ของบัญชีรายบุคคล | ขั้นตอนของกระบวนการทำงาน | ข้อมูลเฉพาะที่งานต้องใช้ |
| **Core Rule** | ให้ **Minimum Necessary Access** | งานสำคัญต้องมี **Multiple People** และห้ามอนุมัติรายการตัวเอง | เปิดได้เฉพาะข้อมูลที่งานที่ได้รับอนุญาตต้องใช้ แม้ Clearance จะถึง |
| **Primary Risk Mitigated** | บัญชีถูกแฮกแล้วความเสียหายลุกลาม (Blast Radius) | การทุจริต การฉ้อโกง และความผิดพลาดโดยคนคนเดียว | การเปิดเผยข้อมูลอ่อนไหวให้ผู้ที่ไม่มีเหตุจำเป็น |
| **Exam Keyword Triggers** | *Minimum necessary*, *Excessive permissions* | *Single person controls entire process*, *Approving own request* | *Clearance alone*, *Not assigned to the project* |

</div>

<p style="color:var(--text-dim);font-size:var(--re-support-size);margin-top:calc(-1 * var(--space-sm))">คำใบ้ในคอลัมน์ Need-to-Know เป็นตัวอย่างที่เพิ่มเพื่อช่วยแยกแนวคิด ไม่ได้มาจากสไลด์ของบทเรียน</p>

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="merge" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="m8 6 4-4 4 4"/><path d="M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22"/><path d="m20 22-5-5"/></svg><span>ใช้ร่วมกันได้ ไม่ต้องเลือกอย่างใดอย่างหนึ่ง</span></h4>

ทั้งสามเป็นหลักการ ไม่ใช่โมเดลควบคุมการเข้าถึงที่แข่งกัน ระบบจ่ายเงินหนึ่งระบบใช้ได้พร้อมกัน

<ul class="re-rows" style="margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:12px;align-items:flex-start"><svg class="re-icon" data-icon="key" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:4px"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg><span><strong>Least Privilege</strong> — เจ้าหน้าที่จัดซื้อมีสิทธิ์สร้าง Purchase Order แต่ไม่มีสิทธิ์ผู้ดูแลระบบ</span></li>
<li style="display:flex;gap:12px;align-items:flex-start"><svg class="re-icon" data-icon="users" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><span><strong>SoD</strong> — Purchase Order ที่เขาสร้าง ต้องให้อีกคนอนุมัติ</span></li>
<li style="display:flex;gap:12px;align-items:flex-start"><svg class="re-icon" data-icon="file-search" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><circle cx="11.5" cy="14.5" r="2.5"/><path d="M13.3 16.3 15 18"/></svg><span><strong>Need-to-Know</strong> — เขาเปิดได้เฉพาะเอกสารผู้ขายของรายการที่ตนรับผิดชอบ ไม่เห็นสัญญาของฝ่ายอื่น</span></li>
</ul>

<div class="reading-callout tip" role="note" style="margin-block:var(--space-xl) var(--space-lg)">
<div class="reading-callout-header"><svg class="re-icon" data-icon="graduation-cap" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><span>จำสอบ: แยกสามหลักการจากคำในโจทย์</span></div>
<p>สิทธิ์ของบัญชีเดียวเกินงาน → <strong>Least Privilege</strong> · คนเดียวทำครบทั้งขอและอนุมัติ → <strong>SoD</strong> · มี Clearance แต่ไม่ได้ทำงานที่ต้องใช้ข้อมูลนั้น → <strong>Need-to-Know</strong></p>
</div>

<h3 id="topic-3-2-dac" style="margin-top:var(--space-2xl);padding-top:var(--space-lg);border-top:1px solid var(--line)">3.2.4 Discretionary Access Control (DAC): เจ้าของเป็นผู้ตัดสิน</h3>

**DAC (Discretionary Access Control)** ให้ **เจ้าของทรัพยากร (Resource Owner)** หรือผู้ที่ได้รับมอบอำนาจควบคุม ตัดสินว่าใครเข้าถึงทรัพยากรนั้นได้และทำอะไรได้บ้าง สิทธิ์จึงขึ้นกับดุลยพินิจของเจ้าของ ไม่ได้มาจากผู้ดูแลส่วนกลางทั้งหมด

ดุลยพินิจนี้ยังอยู่ภายใต้ข้อจำกัดของระบบและนโยบายองค์กร เช่น นโยบายห้ามแชร์ข้อมูลออกนอกบริษัท และระบบยังเป็นผู้บังคับใช้สิทธิ์ที่เจ้าของกำหนด

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="file-key" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><circle cx="10" cy="16" r="2"/><path d="m16 10-4.5 4.5"/><path d="m15 11 1 1"/></svg><span>ACL: รายการสิทธิ์ที่ติดอยู่กับไฟล์</span></h4>

DAC มักบันทึกสิทธิ์ไว้ใน **Access Control List (ACL)** ที่ผูกกับวัตถุ แต่ละรายการระบุผู้ใช้หรือกลุ่มกับสิทธิ์ เช่น Read, Write หรือ Execute บางระบบรองรับรายการ Deny ที่ระบุชัดด้วย ACL ไม่ได้เป็นของ DAC เพียงอย่างเดียว ไฟร์วอลล์และระบบอื่นก็ใช้ ACL เช่นกัน

ตัวอย่างสมมติ: สุดาสร้างไฟล์ <code>Q3-Budget.xlsx</code> บนระบบแชร์ไฟล์ ในฐานะเจ้าของ เธอกำหนดสิทธิ์ดังนี้

<div class="reading-table-group">

| ผู้ใช้ | รายการใน ACL | ผลที่เกิดขึ้น |
|---|---|---|
| **สุดา (Owner)** | Full Control | อ่าน แก้ และเปลี่ยน ACL ได้ |
| **User A** | Read | <span class="re-status is-allowed">เปิดอ่านได้</span> แก้ไม่ได้ |
| **User B** | Read, Write | <span class="re-status is-allowed">อ่านและแก้ได้</span> |
| **User C** | ไม่มีรายการ | <span class="re-status is-denied">เปิดไม่ได้</span> เพราะไม่ได้รับสิทธิ์ |

</div>

User C ถูกปฏิเสธเพราะ **ไม่มีรายการที่ให้สิทธิ์** ไม่ใช่เพราะมีรายการ Deny ทั้งสองต่างกัน ในระบบอย่าง Windows NTFS รายการ Deny ที่ระบุชัดมักมีผลเหนือ Allow ที่ได้มาทางกลุ่ม และสิทธิ์อาจสืบทอด (Inheritance) จากโฟลเดอร์แม่ ตารางนี้จึงเป็นภาพย่อ ไม่ได้จำลองการประเมินของระบบใดทั้งหมด

ลองเลือกสิ่งที่สุดาทำกับ User C เพื่อดูว่าการตัดสินใจของเจ้าของเปลี่ยนสถานะการเข้าถึงอย่างไร เปิดได้ทีละตัวเลือก

<details class="re-self-check" name="d3-dac-share">
<summary>สุดาไม่เปลี่ยนอะไร</summary>
<p style="margin-bottom:var(--space-xs)"><strong>รายการ ACL ของ User C</strong> <code>ไม่มีรายการ</code></p>
<p>User C <span class="re-status is-denied">เปิดไม่ได้</span> ระบบไม่พบสิทธิ์ที่อนุญาต</p>
</details>

<details class="re-self-check" name="d3-dac-share">
<summary>สุดาเพิ่มสิทธิ์ Read ให้ User C</summary>
<p style="margin-bottom:var(--space-xs)"><strong>รายการ ACL ของ User C</strong> <code>User C : Read</code></p>
<p>User C <span class="re-status is-allowed">เปิดอ่านได้</span> แต่ <span class="re-status is-denied">บันทึกการแก้ไขไม่ได้</span> เพราะไม่มี Write</p>
</details>

<details class="re-self-check" name="d3-dac-share">
<summary>สุดาเพิ่มสิทธิ์ Read และ Write ให้ User C</summary>
<p style="margin-bottom:var(--space-xs)"><strong>รายการ ACL ของ User C</strong> <code>User C : Read, Write</code></p>
<p>User C <span class="re-status is-allowed">อ่านและแก้ได้</span> ถ้า User C ไม่จำเป็นต้องแก้ไฟล์นี้ นี่คือการแชร์เกินจำเป็น</p>
</details>

<details class="re-self-check" name="d3-dac-share">
<summary>สุดาพยายามแชร์ให้บัญชีนอกบริษัท</summary>
<p style="margin-bottom:var(--space-xs)"><strong>รายการที่สุดาพยายามเพิ่ม</strong> <code>external.partner : Read</code></p>
<p><span class="re-status is-denied">ระบบปฏิเสธการเพิ่มรายการ</span> ถ้านโยบายองค์กรห้ามแชร์ออกภายนอก ดุลยพินิจของเจ้าของยังอยู่ใต้ข้อจำกัดของระบบ</p>
</details>

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="terminal" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg><span>ตัวอย่างจริง: สิทธิ์ไฟล์บน Linux</span></h4>

บน Linux/Unix เจ้าของไฟล์เปลี่ยนสิทธิ์ของไฟล์ตัวเองได้ด้วย <code>chmod</code> โดยไม่ต้องขอผู้ดูแลระบบ นี่คือลักษณะของ DAC ตัวอย่างนี้เป็นข้อมูลสังเคราะห์

<div class="re-raw-log" role="region" aria-label="ตัวอย่างคำสั่งสังเคราะห์บน Linux ที่เจ้าของไฟล์เพิ่มสิทธิ์เขียนให้กลุ่ม" tabindex="0">

<pre class="reading-code-block"><code class="language-text" style="font-variant-ligatures:none">suda@ws01:~/finance&#36; ls -l q3-budget.xlsx&#10;-rw-r----- 1 suda finance 18432 Mar  3 09:14 q3-budget.xlsx&#10;suda@ws01:~/finance&#36; chmod g+w q3-budget.xlsx&#10;suda@ws01:~/finance&#36; ls -l q3-budget.xlsx&#10;-rw-rw---- 1 suda finance 18432 Mar  3 09:14 q3-budget.xlsx</code></pre>

</div>

<div class="reading-table-group">

| ส่วนของ <code>-rw-r-----</code> | ใคร | ความหมาย |
|---|---|---|
| <code>rw-</code> | เจ้าของ <code>suda</code> | อ่านและเขียนได้ |
| <code>r--</code> | กลุ่ม <code>finance</code> | อ่านได้อย่างเดียว ก่อน <code>chmod g+w</code> |
| <code>---</code> | ผู้ใช้อื่น | ไม่มีสิทธิ์ |

</div>

หลัง <code>chmod g+w</code> กลุ่ม finance ได้สิทธิ์เขียนเพิ่ม (<code>rw-</code>) ล็อกนี้แสดงว่าเจ้าของเปลี่ยนสิทธิ์เองได้ แต่ไม่ได้บอกว่าการให้สิทธิ์เขียนนั้นเหมาะสมกับงานหรือไม่ บน Windows ใช้หลักเดียวกันผ่าน NTFS Permissions ในหน้าต่าง Security ของไฟล์

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-lg) var(--space-xl)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="badge-check" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green)"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg><strong>ข้อดี</strong></p>
<p style="margin:0 0 var(--space-xs)"><strong>Flexible</strong> ยืดหยุ่น เจ้าของปรับสิทธิ์ได้ตามงานจริง</p>
<p style="margin:0 0 0"><strong>User-friendly</strong> ใช้งานง่าย และไม่ต้องรอผู้ดูแลส่วนกลางทุกครั้งที่เปลี่ยนสิทธิ์รายไฟล์</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="warning" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber)"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><strong>ข้อจำกัด</strong></p>
<p style="margin:0 0 var(--space-xs)">เจ้าของอาจตั้งสิทธิ์ผิดหรือแชร์กว้างเกินจำเป็น (<strong>Excessive Access</strong>)</p>
<p style="margin:0 0 0">โปรแกรมประสงค์ร้าย เช่น Trojan Horse ที่ทำงานด้วยบัญชีผู้ใช้ จะได้สิทธิ์ทั้งหมดของผู้ใช้นั้นด้วย และเพราะเจ้าของแก้ ACL ได้เอง โปรแกรมนั้นจึงใช้ดุลยพินิจของเจ้าของเปลี่ยนสิทธิ์หรือแชร์ไฟล์ต่อให้ผู้อื่นได้ ซึ่ง MAC ป้องกันไว้เพราะผู้ใช้เปลี่ยน Label เองไม่ได้ DAC อย่างเดียวจึงต้องใช้ร่วมกับมาตรการอื่น เช่น Anti-malware</p>
</div>
</div>

<p style="display:flex;gap:10px;align-items:flex-start;margin-block:var(--space-lg)"><svg class="re-icon" data-icon="graduation-cap" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><span><strong>จำสอบ:</strong> <code>DAC = Owner Decides</code> · คำใบ้ในโจทย์ Resource Owner, Owner grants permissions, File owner controls access</span></p>

<h3 id="topic-3-2-mac" style="margin-top:var(--space-2xl);padding-top:var(--space-lg);border-top:1px solid var(--line)">3.2.5 Mandatory Access Control (MAC): นโยบายส่วนกลางเป็นผู้ตัดสิน</h3>

**MAC (Mandatory Access Control)** บังคับใช้นโยบายที่ **ผู้มีอำนาจส่วนกลาง (Central Authority)** กำหนด ผู้ใช้ทั่วไปและเจ้าของทรัพยากรเปลี่ยนสิทธิ์ตามดุลยพินิจของตัวเองไม่ได้ ระบบตัดสินโดยเทียบป้ายกำกับของข้อมูลกับสิทธิ์ของผู้ขอ

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-lg) var(--space-xl)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="tag" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1"/></svg><strong>Security Classification / Label</strong></p>
<p style="margin:0 0 0">ติดอยู่กับวัตถุ (Object) เช่น ไฟล์หรือเอกสาร บอกระดับความลับของข้อมูล</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="id-card" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6.17 15a3 3 0 0 1 5.66 0"/><path d="M16 10h2"/><path d="M16 14h2"/></svg><strong>Security Clearance</strong></p>
<p style="margin:0 0 0">มอบให้ผู้ใช้ (Subject) หลังตรวจสอบประวัติตามนโยบาย บอกระดับข้อมูลที่ผู้นั้นได้รับความไว้วางใจ</p>
</div>
</div>

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-xl) var(--space-lg)">
<svg id="d3-mac-levels" viewBox="0 0 400 236" role="img" aria-label="ระดับชั้นความลับตัวอย่างจากต่ำไปสูง Unclassified Confidential Secret และ Top Secret ระดับที่สูงขึ้นจำกัดการเข้าถึงมากขึ้น" style="display:block;width:100%;max-width:440px;height:auto;margin:0 auto">
<rect x="8" y="26" width="320" height="40" rx="6" fill="none" stroke="var(--re-viz-blue)" stroke-width="3"/><text x="22" y="52" font-size="17" fill="var(--text)">Top Secret</text>
<rect x="8" y="76" width="270" height="40" rx="6" fill="none" stroke="var(--re-viz-blue)" stroke-width="2.5"/><text x="22" y="102" font-size="17" fill="var(--text)">Secret</text>
<rect x="8" y="126" width="220" height="40" rx="6" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="22" y="152" font-size="17" fill="var(--text)">Confidential</text>
<rect x="8" y="176" width="170" height="40" rx="6" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.5"/><text x="22" y="202" font-size="17" fill="var(--text)">Unclassified</text>
<line x1="372" y1="204" x2="372" y2="52" stroke="var(--text-dim)" stroke-width="2"/><polygon points="366,54 378,54 372,42" fill="var(--text-dim)"/>
<text x="372" y="30" font-size="16" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">สูง</text>
<text x="372" y="226" font-size="16" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">ต่ำ</text>
</svg>
<figcaption>ระดับชั้นความลับตัวอย่างจากบทเรียน ระดับยิ่งสูง ข้อมูลยิ่งอ่อนไหวและผู้ที่เข้าถึงได้ยิ่งจำกัด</figcaption>
</figure>

Clearance ที่สูงกว่าแสดงว่าผ่านเกณฑ์ระดับสำหรับข้อมูลชั้นต่ำกว่า แต่ไม่ได้แปลว่าเปิดเอกสารชั้นต่ำกว่าได้ทุกฉบับโดยอัตโนมัติ เงื่อนไขอื่นของนโยบายยังต้องผ่าน

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-xl) var(--space-lg)">
<svg id="d3-mac-decision" viewBox="0 0 400 470" role="img" aria-label="MAC เปรียบเทียบ Clearance ของผู้ใช้ กับ Classification Label ของเอกสาร ร่วมกับเงื่อนไข Need-to-Know ภายใต้นโยบายส่วนกลาง แล้วจึงตัดสินอนุญาตหรือปฏิเสธ เจ้าของเอกสารและผู้ใช้เปลี่ยนนโยบายเองไม่ได้" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto">
<rect x="8" y="8" width="184" height="104" rx="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/>
<circle cx="40" cy="47" r="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><path d="M27 71 a13 13 0 0 1 26 0" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/>
<text x="66" y="40" font-size="18" fill="var(--text)">Subject</text>
<text x="66" y="62" font-size="16" fill="var(--text-dim)" style="font-weight:400">ผู้ใช้</text>
<text x="20" y="98" font-size="16" fill="var(--text)">Clearance: Secret</text>
<rect x="208" y="8" width="184" height="104" rx="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/>
<path d="M222 30 h18 l8 8 v26 h-26 z" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/>
<text x="260" y="40" font-size="18" fill="var(--text)">Object</text>
<text x="260" y="62" font-size="16" fill="var(--text-dim)" style="font-weight:400">เอกสาร</text>
<text x="220" y="98" font-size="16" fill="var(--text)">Label: Confidential</text>
<rect x="110" y="130" width="180" height="58" rx="8" fill="none" stroke="var(--text-dim)" stroke-width="2"/>
<text x="200" y="154" font-size="17" text-anchor="middle" fill="var(--text)">Need-to-Know</text>
<text x="200" y="176" font-size="16" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">งานนี้ต้องใช้หรือไม่</text>
<line x1="56" y1="112" x2="56" y2="211" stroke="var(--text-dim)" stroke-width="2"/><polygon points="51,210 61,210 56,218" fill="var(--text-dim)"/>
<line x1="344" y1="112" x2="344" y2="211" stroke="var(--text-dim)" stroke-width="2"/><polygon points="339,210 349,210 344,218" fill="var(--text-dim)"/>
<line x1="200" y1="188" x2="200" y2="211" stroke="var(--text-dim)" stroke-width="2"/><polygon points="195,210 205,210 200,218" fill="var(--text-dim)"/>
<rect x="8" y="218" width="384" height="72" rx="8" fill="none" stroke="var(--text)" stroke-width="2"/>
<text x="200" y="246" font-size="18" text-anchor="middle" fill="var(--text)">Central Policy · นโยบายส่วนกลาง</text>
<text x="200" y="270" font-size="16" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">ระบบเทียบ Clearance กับ Label และเงื่อนไขอื่น</text>
<path d="M200 290 V302 M101 302 H299" fill="none" stroke="var(--text-dim)" stroke-width="2"/><line x1="101" y1="302" x2="101" y2="317" stroke="var(--text-dim)" stroke-width="2"/><polygon points="96,316 106,316 101,324" fill="var(--text-dim)"/><line x1="299" y1="302" x2="299" y2="317" stroke="var(--text-dim)" stroke-width="2"/><polygon points="294,316 304,316 299,324" fill="var(--text-dim)"/>
<rect x="8" y="324" width="186" height="50" rx="8" fill="none" stroke="var(--re-viz-green)" stroke-width="2"/>
<text x="101" y="355" font-size="16" text-anchor="middle" fill="var(--text)">อนุญาต · ผ่านทุกเงื่อนไข</text>
<rect x="206" y="324" width="186" height="50" rx="8" fill="none" stroke="var(--re-viz-red)" stroke-width="2" stroke-dasharray="6 4"/>
<text x="299" y="355" font-size="16" text-anchor="middle" fill="var(--text)">ปฏิเสธ · ขาดเงื่อนไขใด</text>
<rect x="8" y="398" width="384" height="64" rx="8" fill="none" stroke="var(--text-dim)" stroke-width="2"/>
<text x="200" y="424" font-size="17" text-anchor="middle" fill="var(--text)">เจ้าของเอกสารหรือผู้ใช้</text>
<text x="200" y="448" font-size="16" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">เปลี่ยนนโยบายหรือ Label ตามใจตัวเองไม่ได้</text>
</svg>
<figcaption>ระบบนำ Clearance, Label และ Need-to-Know ไปตัดสินภายใต้นโยบายส่วนกลาง ขาดเงื่อนไขใดเงื่อนไขหนึ่งก็ถูกปฏิเสธ</figcaption>
</figure>

<p style="display:flex;gap:10px;align-items:flex-start;margin-block:var(--space-lg)"><svg class="re-icon" data-icon="file-search" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><circle cx="11.5" cy="14.5" r="2.5"/><path d="M13.3 16.3 15 18"/></svg><span><strong>Clearance อย่างเดียวไม่พอ:</strong> ในตัวอย่างข้อมูลลับของรัฐ ผู้ใช้ต้องมี <strong>Need-to-Know</strong> ที่ชอบธรรม และผ่านเงื่อนไขอื่นของนโยบายด้วย ผู้มี Clearance ระดับ Top Secret ที่ไม่ได้อยู่ในโครงการก็ยังถูกปฏิเสธ Need-to-Know เสริมกับ Least Privilege แต่ไม่ใช่สิ่งเดียวกัน Least Privilege จำกัดปริมาณสิทธิ์ ส่วน Need-to-Know จำกัดชุดข้อมูลที่งานต้องใช้</span></p>

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="list-checks" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/></svg><span>ลองตัดสินแบบ MAC</span></h4>

แต่ละข้อใช้ **นโยบายอ่านข้อมูลลับแบบย่อ**: อนุญาตเมื่อ Clearance ถึงระดับ Label และมี Need-to-Know เท่านั้น นโยบาย MAC จริงและโมเดลความปลอดภัยแต่ละแบบมีกฎละเอียดกว่านี้ เช่น กฎการเขียน ลองตอบในใจก่อนเปิดดูเฉลย

<details class="re-self-check">
<summary>กรณี 1 · Clearance Secret · เอกสาร Confidential · ได้รับมอบหมายงานนี้</summary>
<p><span class="re-status is-allowed">อนุญาต</span> Clearance ถึงระดับ Label และมี Need-to-Know ครบทั้งสองเงื่อนไข</p>
</details>

<details class="re-self-check">
<summary>กรณี 2 · Clearance Confidential · เอกสาร Secret · ได้รับมอบหมายงานนี้</summary>
<p><span class="re-status is-denied">ปฏิเสธ</span> Clearance ต่ำกว่า Label แม้มีเหตุจำเป็นต่องานก็เปิดไม่ได้</p>
</details>

<details class="re-self-check">
<summary>กรณี 3 · Clearance Top Secret · เอกสาร Top Secret · ไม่ได้อยู่ในโครงการ</summary>
<p><span class="re-status is-denied">ปฏิเสธ</span> Clearance ถึงระดับ แต่ไม่มี Need-to-Know Clearance อย่างเดียวไม่พอ</p>
</details>

<details class="re-self-check">
<summary>กรณี 4 · เจ้าของเอกสาร Secret อยากให้เพื่อนที่ไม่มี Clearance ช่วยอ่าน</summary>
<p><span class="re-status is-denied">ปฏิเสธ</span> ใน MAC เจ้าของเปลี่ยนสิทธิ์ตามดุลยพินิจไม่ได้ นโยบายส่วนกลางเป็นผู้ตัดสิน</p>
</details>

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-lg) var(--space-xl)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="badge-check" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green)"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg><strong>ข้อดี</strong></p>
<p style="margin:0 0 0">จำกัดการเปิดเผยข้อมูลโดยไม่ได้รับอนุญาตได้เข้มงวด เพราะผู้ใช้เปลี่ยนนโยบายเองไม่ได้ แต่ไม่รับประกันว่าข้อมูลจะไม่รั่วในทุกกรณี</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="warning" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber)"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><strong>ข้อจำกัด</strong></p>
<p style="margin:0 0 0">ขาดความยืดหยุ่น (Inflexible) บริหารจัดการซับซ้อน (Complex to Manage) และมีต้นทุนการดำเนินงานสูง เพราะต้องจัดระดับข้อมูลและผู้ใช้ทั้งหมด</p>
</div>
</div>

MAC พบในเครือข่ายทางทหาร หน่วยงานความมั่นคงของรัฐ และระบบปฏิบัติการ **SELinux** ซึ่งบังคับใช้นโยบายแบบ Mandatory ที่ผู้ดูแลกำหนดไว้ แต่นโยบาย SELinux ส่วนใหญ่ควบคุมว่าโปรเซสประเภทใดเข้าถึงไฟล์ประเภทใดได้ (Type Enforcement) ไม่จำเป็นต้องใช้ระดับชั้นความลับแบบทหาร

<p style="display:flex;gap:10px;align-items:flex-start;margin-block:var(--space-lg)"><svg class="re-icon" data-icon="graduation-cap" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><span><strong>จำสอบ:</strong> <code>MAC = Security Labels + Central Policy</code> · คำใบ้ในโจทย์ Security Classification, Clearance, Confidential, Secret, Top Secret, Central Authority</span></p>

<h3 id="topic-3-2-rbac" style="margin-top:var(--space-2xl);padding-top:var(--space-lg);border-top:1px solid var(--line)">3.2.6 Role-Based Access Control (RBAC): บทบาทเป็นตัวกำหนดสิทธิ์</h3>

**RBAC (Role-Based Access Control)** ผูกสิทธิ์ (Permissions) ไว้กับ **บทบาท (Role)** ที่สะท้อนหน้าที่งาน แล้วมอบบทบาทให้ผู้ใช้ตามตำแหน่งงานจริง ผู้ใช้จึงได้สิทธิ์ผ่านบทบาท ไม่ได้ถูกตั้งสิทธิ์ทีละคน

<p style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-block:var(--space-md) var(--space-lg)"><svg class="re-icon" data-icon="users" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><strong>Users</strong><span aria-hidden="true">→</span><svg class="re-icon" data-icon="id-card" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6.17 15a3 3 0 0 1 5.66 0"/><path d="M16 10h2"/><path d="M16 14h2"/></svg><strong>Assigned Roles</strong><span aria-hidden="true">→</span><svg class="re-icon" data-icon="key" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green)"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg><strong>Permissions</strong></p>

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-xl) var(--space-lg)">
<svg id="d3-rbac-relation" viewBox="0 0 400 292" role="img" aria-label="ความสัมพันธ์แบบหลายต่อหลาย มาลีและวิภาใช้บทบาท Emergency Nurse ร่วมกัน ธนาได้รับสองบทบาทคือ Cardiologist และ Emergency Physician บทบาท Emergency Nurse ให้สิทธิ์บันทึกสัญญาณชีพและดูเวชระเบียน Cardiologist และ Emergency Physician ให้สิทธิ์ดูเวชระเบียนและสั่งยาควบคุม ตัวอย่างสมมติ" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto">
<text x="32" y="30" font-size="17" text-anchor="middle" fill="var(--text-dim)">Users</text>
<text x="154" y="30" font-size="17" text-anchor="middle" fill="var(--text-dim)">Roles</text>
<text x="326" y="30" font-size="17" text-anchor="middle" fill="var(--text-dim)">Permissions</text>
<line x1="60" y1="80" x2="98" y2="80" stroke="var(--re-viz-blue)" stroke-width="2"/>
<line x1="60" y1="150" x2="98" y2="80" stroke="var(--re-viz-blue)" stroke-width="2"/>
<line x1="60" y1="220" x2="98" y2="150" stroke="var(--re-viz-blue)" stroke-width="2"/>
<line x1="60" y1="220" x2="98" y2="220" stroke="var(--re-viz-blue)" stroke-width="2"/>
<line x1="210" y1="80" x2="256" y2="80" stroke="var(--re-viz-green)" stroke-width="2"/>
<line x1="210" y1="80" x2="256" y2="150" stroke="var(--re-viz-green)" stroke-width="2"/>
<line x1="210" y1="150" x2="256" y2="150" stroke="var(--re-viz-green)" stroke-width="2"/>
<line x1="210" y1="150" x2="256" y2="220" stroke="var(--re-viz-green)" stroke-width="2"/>
<line x1="210" y1="220" x2="256" y2="150" stroke="var(--re-viz-green)" stroke-width="2"/>
<line x1="210" y1="220" x2="256" y2="220" stroke="var(--re-viz-green)" stroke-width="2"/>
<rect x="4" y="60" width="56" height="40" rx="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="32" y="86" font-size="17" text-anchor="middle" fill="var(--text)">มาลี</text>
<rect x="4" y="130" width="56" height="40" rx="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="32" y="156" font-size="17" text-anchor="middle" fill="var(--text)">วิภา</text>
<rect x="4" y="200" width="56" height="40" rx="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="32" y="226" font-size="17" text-anchor="middle" fill="var(--text)">ธนา</text>
<rect x="98" y="54" width="112" height="52" rx="8" fill="none" stroke="var(--text)" stroke-width="2"/><text x="154" y="77" font-size="16" text-anchor="middle" fill="var(--text)">Emergency</text><text x="154" y="96" font-size="16" text-anchor="middle" fill="var(--text)">Nurse</text>
<rect x="98" y="124" width="112" height="52" rx="8" fill="none" stroke="var(--text)" stroke-width="2"/><text x="154" y="156" font-size="16" text-anchor="middle" fill="var(--text)">Cardiologist</text>
<rect x="98" y="194" width="112" height="52" rx="8" fill="none" stroke="var(--text)" stroke-width="2"/><text x="154" y="217" font-size="16" text-anchor="middle" fill="var(--text)">Emergency</text><text x="154" y="236" font-size="16" text-anchor="middle" fill="var(--text)">Physician</text>
<rect x="256" y="60" width="140" height="40" rx="8" fill="none" stroke="var(--re-viz-green)" stroke-width="2"/><text x="326" y="86" font-size="16" text-anchor="middle" fill="var(--text)" style="font-weight:400">บันทึกสัญญาณชีพ</text>
<rect x="256" y="130" width="140" height="40" rx="8" fill="none" stroke="var(--re-viz-green)" stroke-width="2"/><text x="326" y="156" font-size="16" text-anchor="middle" fill="var(--text)" style="font-weight:400">ดูเวชระเบียน</text>
<rect x="256" y="200" width="140" height="40" rx="8" fill="none" stroke="var(--re-viz-green)" stroke-width="2"/><text x="326" y="226" font-size="16" text-anchor="middle" fill="var(--text)" style="font-weight:400">สั่งยาควบคุม</text>
<text x="200" y="284" font-size="16" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">ชื่อ บทบาท และสิทธิ์เป็นตัวอย่างสมมติ</text>
</svg>
<figcaption>ผู้ใช้หลายคนใช้บทบาทเดียวกันได้ ผู้ใช้หนึ่งคนถือหลายบทบาทได้เมื่อนโยบายอนุญาต และสิทธิ์เดียวกันอาจอยู่ในหลายบทบาท สิทธิ์รวมของธนามาจากทั้งสองบทบาท</figcaption>
</figure>

บทบาทคือชุดสิทธิ์ตามหน้าที่งาน **ไม่ใช่ผู้อนุมัติ** การมอบบทบาทให้ใครยังต้องผ่านผู้มีอำนาจอนุมัติ การยืนยันตัวตน และการทบทวนสิทธิ์ตามปกติ

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="stethoscope" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/></svg><span>ตัวอย่างโรงพยาบาลและ ERP</span></h4>

<ul class="re-rows" style="margin-block:var(--space-md) var(--space-lg)">
<li><strong>Emergency Nurse</strong> — บันทึกสัญญาณชีพและดูเวชระเบียนผู้ป่วยในความดูแล แต่สั่งยาควบคุมไม่ได้</li>
<li><strong>Cardiologist</strong> — ดูเวชระเบียนและสั่งยาตามความเชี่ยวชาญ รวมถึงยาควบคุม</li>
<li><strong>Pharmacist</strong> — ตรวจและจ่ายยาตามใบสั่งแพทย์</li>
<li><strong>Finance Employee</strong> — บันทึกรายการบัญชีในระบบ ERP ขององค์กร</li>
</ul>

สิทธิ์ข้างบนเป็นตัวอย่างสมมติ ไม่ใช่กฎทางการแพทย์หรือขององค์กรใดโดยทั่วไป ตัวอย่างจากบทเรียนอีกแบบคือ HR Manager เข้าถึงระเบียนพนักงาน, IT Staff เข้าถึงการตั้งค่าระบบ และ Finance Employee เข้าถึงระบบบัญชี ถ้ามีพนักงานการเงินใหม่ 20 คน ผู้ดูแลมอบ Finance Role ครั้งเดียวต่อคนแทนการตั้งสิทธิ์ทีละรายการ

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-lg) var(--space-xl)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="refresh-cw" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg><strong>Administrative Simplicity</strong></p>
<p style="margin:0 0 0">แก้สิทธิ์ที่บทบาทครั้งเดียว มีผลกับทุกคนในบทบาทนั้น</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="copy" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><strong>Consistency</strong></p>
<p style="margin:0 0 0">คนในงานเดียวกันได้สิทธิ์ชุดเดียวกัน ลดความคลาดเคลื่อนรายบุคคล</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="trending-up" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg><strong>Scalability</strong></p>
<p style="margin:0 0 0">องค์กรโตขึ้นก็เพิ่มผู้ใช้เข้าบทบาทเดิมได้โดยไม่ต้องออกแบบใหม่</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="user-plus" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg><strong>Efficient Onboarding</strong></p>
<p style="margin:0 0 0">พนักงานใหม่เริ่มงานได้เร็วเมื่อได้รับบทบาทที่อนุมัติแล้ว</p>
</div>
</div>

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="warning" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber)"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><span>บทบาทที่ดีกับบทบาทที่มีปัญหา</span></h4>

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-lg) var(--space-xl)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="shield-check" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green)"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg><strong>Well-defined Role</strong></p>
<p style="margin:0 0 0">สะท้อนหน้าที่งานจริง มีสิทธิ์เท่าที่จำเป็น และแยกหน้าที่ที่ขัดกันออกจากกัน</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="layers" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber)"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg><strong>Role Explosion</strong></p>
<p style="margin:0 0 0">สร้างบทบาทย่อยมากเกินไปจนหลายร้อยบทบาท ทับซ้อนกัน ตรวจทานและดูแลยาก</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="key-plus" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber)"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/><line x1="18" y1="14" x2="18" y2="20"/><line x1="15" y1="17" x2="21" y2="17"/></svg><strong>Overprivileged Role</strong></p>
<p style="margin:0 0 0">บทบาทกว้างเกินไป ทุกคนที่ได้รับบทบาทนี้จึงได้สิทธิ์เกินงาน (Excessive Permissions)</p>
</div>
</div>

RBAC ช่วยให้ทำ Least Privilege และ SoD ง่ายขึ้น แต่ไม่รับประกันเองโดยอัตโนมัติ ผลลัพธ์ขึ้นกับการออกแบบบทบาทและการทบทวนอย่างต่อเนื่อง

<p style="display:flex;gap:10px;align-items:flex-start;margin-block:var(--space-lg)"><svg class="re-icon" data-icon="graduation-cap" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><span><strong>จำสอบ:</strong> <code>RBAC = Role Decides</code> · คำใบ้ในโจทย์ Job role, Job function, Predefined roles, Role-based permissions</span></p>

<h3 id="topic-3-2-abac" style="margin-top:var(--space-2xl);padding-top:var(--space-lg);border-top:1px solid var(--line)">3.2.7 Attribute-Based Access Control (ABAC): ประเมินคุณลักษณะกับนโยบาย</h3>

**ABAC (Attribute-Based Access Control)** ตัดสินแต่ละคำขอโดยนำ **คุณลักษณะ (Attributes)** ของผู้ขอ ทรัพยากร การกระทำที่ร้องขอ และบริบทแวดล้อม ไปประเมินกับนโยบาย ผลเป็นอนุญาตหรือปฏิเสธทีละคำขอ ไม่ได้ผูกกับบทบาทอย่างเดียว บทบาทเป็นเพียงคุณลักษณะหนึ่งได้

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-xl) var(--space-lg)">
<svg id="d3-abac-evaluation" viewBox="0 0 400 504" role="img" aria-label="ABAC รวมคุณลักษณะของผู้ใช้ ทรัพยากร สภาพแวดล้อม และอุปกรณ์ กับการกระทำที่ร้องขอไว้ในกรอบเดียว แล้วส่งทั้งหมดไปประเมินกับนโยบายในขั้น Policy Evaluation นโยบายเขียนและดูแลโดยผู้มีอำนาจแยกต่างหาก ผลคืออนุญาตหรือปฏิเสธทีละคำขอ แล้วระบบบังคับใช้ผลนั้น" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto">
<rect x="2" y="2" width="396" height="210" rx="10" fill="none" stroke="var(--text-dim)" stroke-width="1.5" stroke-dasharray="5 4"/>
<rect x="8" y="8" width="188" height="64" rx="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="20" y="34" font-size="17" fill="var(--text)">Subject</text><text x="20" y="58" font-size="16" fill="var(--text-dim)" style="font-weight:400">แผนก ตำแหน่ง สถานะ</text>
<rect x="204" y="8" width="188" height="64" rx="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="216" y="34" font-size="17" fill="var(--text)">Resource</text><text x="216" y="58" font-size="16" fill="var(--text-dim)" style="font-weight:400">ประเภท ความลับ เจ้าของ</text>
<rect x="8" y="82" width="188" height="64" rx="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="20" y="108" font-size="17" fill="var(--text)">Environment</text><text x="20" y="132" font-size="16" fill="var(--text-dim)" style="font-weight:400">เวลา วัน สถานที่</text>
<rect x="204" y="82" width="188" height="64" rx="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="216" y="108" font-size="17" fill="var(--text)">Device</text><text x="216" y="132" font-size="16" fill="var(--text-dim)" style="font-weight:400">เครื่องบริษัท เข้ารหัส</text>
<rect x="8" y="156" width="384" height="48" rx="8" fill="none" stroke="var(--re-viz-amber)" stroke-width="2"/>
<text x="20" y="186" font-size="17" fill="var(--text)">Requested Action</text>
<text x="380" y="186" font-size="16" text-anchor="end" fill="var(--text)" style="font-weight:400">Read · Write · Delete</text>
<line x1="106" y1="212" x2="106" y2="237" stroke="var(--text-dim)" stroke-width="2"/><polygon points="101,236 111,236 106,244" fill="var(--text-dim)"/>
<rect x="8" y="244" width="196" height="70" rx="8" fill="none" stroke="var(--text)" stroke-width="2"/>
<text x="106" y="272" font-size="18" text-anchor="middle" fill="var(--text)">Policy Evaluation</text>
<text x="106" y="296" font-size="16" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">ประเมินทีละคำขอ</text>
<rect x="230" y="244" width="162" height="70" rx="8" fill="none" stroke="var(--text-dim)" stroke-width="2" stroke-dasharray="6 4"/>
<text x="311" y="272" font-size="17" text-anchor="middle" fill="var(--text)">Policy</text>
<text x="311" y="296" font-size="16" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">ผู้ดูแลนโยบายเขียน</text>
<line x1="230" y1="279" x2="212" y2="279" stroke="var(--text-dim)" stroke-width="2" stroke-dasharray="4 3"/><polygon points="213,274 213,284 205,279" fill="var(--text-dim)"/>
<path d="M106 314 V328 M100 328 H300" fill="none" stroke="var(--text-dim)" stroke-width="2"/><line x1="100" y1="328" x2="100" y2="343" stroke="var(--text-dim)" stroke-width="2"/><polygon points="95,342 105,342 100,350" fill="var(--text-dim)"/><line x1="300" y1="328" x2="300" y2="343" stroke="var(--text-dim)" stroke-width="2"/><polygon points="295,342 305,342 300,350" fill="var(--text-dim)"/>
<rect x="8" y="350" width="184" height="50" rx="8" fill="none" stroke="var(--re-viz-green)" stroke-width="2"/>
<text x="100" y="381" font-size="17" text-anchor="middle" fill="var(--text)">Permit · อนุญาต</text>
<rect x="208" y="350" width="184" height="50" rx="8" fill="none" stroke="var(--re-viz-red)" stroke-width="2" stroke-dasharray="6 4"/>
<text x="300" y="381" font-size="17" text-anchor="middle" fill="var(--text)">Deny · ปฏิเสธ</text>
<line x1="200" y1="400" x2="200" y2="429" stroke="var(--text-dim)" stroke-width="2"/><polygon points="195,428 205,428 200,436" fill="var(--text-dim)"/>
<text x="200" y="460" font-size="17" text-anchor="middle" fill="var(--text)">ระบบบังคับใช้ผลการตัดสิน</text>
<text x="200" y="484" font-size="16" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">(Enforcement)</text>
</svg>
<figcaption>Policy Evaluation ประเมินคำขอตามนโยบาย ส่วนการเขียนและอนุมัตินโยบายเป็นงานของผู้ดูแลนโยบาย ทั้งสองเป็นคนละหน้าที่กัน</figcaption>
</figure>

ตัวอย่างคุณลักษณะที่นโยบายอาจใช้ (ไม่ใช่หมวดหมู่ตายตัวของ ABAC ทุกระบบ):

<ul class="re-rows" style="margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:12px;align-items:flex-start"><svg class="re-icon" data-icon="user" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><span><strong>Subject</strong> — แผนก, ตำแหน่งงาน, ระดับตำแหน่ง, สถานะการจ้างงาน</span></li>
<li style="display:flex;gap:12px;align-items:flex-start"><svg class="re-icon" data-icon="file-text" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg><span><strong>Resource</strong> — ระดับชั้นความลับ, แผนกเจ้าของข้อมูล, ประเภทไฟล์</span></li>
<li style="display:flex;gap:12px;align-items:flex-start"><svg class="re-icon" data-icon="globe" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg><span><strong>Environment</strong> — เวลาที่ร้องขอ, วันในสัปดาห์, ตำแหน่งที่ตั้ง, เครือข่ายที่เชื่อมต่อ</span></li>
<li style="display:flex;gap:12px;align-items:flex-start"><svg class="re-icon" data-icon="laptop" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/></svg><span><strong>Device</strong> — เครื่องบริษัทหรือส่วนตัว, สถานะการเข้ารหัส, สถานะซอฟต์แวร์ป้องกันไวรัส บางระบบจัดข้อมูลอุปกรณ์ไว้ใน Environment หรือ Subject แทน</span></li>
<li style="display:flex;gap:12px;align-items:flex-start"><svg class="re-icon" data-icon="mouse-pointer" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/><path d="m13 13 6 6"/></svg><span><strong>Requested Action</strong> — Read, Write หรือ Delete ต้องประเมินร่วมด้วยเสมอ ผู้ใช้และไฟล์เดียวกันอาจอ่านได้แต่ลบไม่ได้</span></li>
</ul>

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="scale" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg><span>นโยบายตัวอย่าง: สัญญาการเงิน</span></h4>

นโยบายจากบทเรียน: อนุญาตให้ **อ่าน** ไฟล์สัญญาการเงินได้ เมื่อผู้ใช้สังกัดแผนก Finance ใช้คอมพิวเตอร์ของบริษัทที่เข้ารหัส และร้องขอในเวลาทำการ 08:30–17:00 เท่านั้น เขียนเป็น Pseudocode ได้ดังนี้

<div class="re-raw-log" role="region" aria-label="Pseudocode ของนโยบาย ABAC สำหรับอ่านสัญญาการเงิน" tabindex="0">

<pre class="reading-code-block"><code class="language-text" style="font-variant-ligatures:none">ALLOW IF&#10;    subject.department == "Finance"&#10;    AND resource.type == "FinanceContract"&#10;    AND device.managed == true&#10;    AND device.encrypted == true&#10;    AND environment.time &gt;= "08:30"&#10;    AND environment.time &lt;= "17:00"&#10;    AND action == "read"&#10;&#10;OTHERWISE DENY</code></pre>

</div>

นี่คือ **Pseudocode เพื่อการเรียนรู้** ไม่ใช่ไวยากรณ์ของภาษานโยบายใด เช่น XACML ทรัพยากรในตัวอย่างคงที่คือไฟล์ <code>FY2026-Vendor-Contract.pdf</code> ซึ่งมี <code>resource.type = "FinanceContract"</code>

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="list-checks" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/></svg><span>ลองประเมินคำขอ</span></h4>

เลือกคำขอทีละรายการเพื่อดูว่าแต่ละเงื่อนไขผ่านหรือไม่ และผลลัพธ์เป็นอย่างไร ผู้ใช้และไฟล์เหมือนกันเกือบทุกรายการ ต่างกันแค่บริบทหรือการกระทำ ปิดรายการที่เปิดอยู่เพื่อเริ่มใหม่

<details class="re-self-check" name="d3-abac-request" data-abac-request='{"dept":"Finance","type":"FinanceContract","managed":true,"encrypted":true,"time":"10:15","action":"read"}' data-abac-expected="PERMIT">
<summary>คำขอ 1 · อรจาก Finance อ่านสัญญาด้วยโน้ตบุ๊กบริษัท 10:15</summary>
<p style="margin-bottom:var(--space-xs)"><strong>คำขอ</strong> โน้ตบุ๊กบริษัท · <code>action = "read"</code> · <code>time = "10:15"</code></p>
<ul class="re-rows" style="margin-block:0 var(--space-sm)">
<li><span class="re-status is-allowed">ผ่าน</span> <code>subject.department == "Finance"</code> · ค่าจริง <code>department = "Finance"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>resource.type == "FinanceContract"</code> · ค่าจริง <code>type = "FinanceContract"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>device.managed == true</code> · ค่าจริง <code>managed = true</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>device.encrypted == true</code> · ค่าจริง <code>encrypted = true</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>environment.time >= "08:30"</code> · ค่าจริง <code>time = "10:15"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>environment.time <= "17:00"</code> · ค่าจริง <code>time = "10:15"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>action == "read"</code> · ค่าจริง <code>action = "read"</code></li>
</ul>
<p><strong>ผลลัพธ์</strong> <span class="re-status is-allowed">PERMIT · อนุญาต</span> ทุกเงื่อนไขเป็นจริง นโยบายจึงอนุญาตเฉพาะการอ่าน</p>
</details>

<details class="re-self-check" name="d3-abac-request" data-abac-request='{"dept":"Finance","type":"FinanceContract","managed":true,"encrypted":true,"time":"10:15","action":"delete"}' data-abac-expected="DENY">
<summary>คำขอ 2 · อรคนเดิม ไฟล์เดิม แต่ขอลบ (delete)</summary>
<p style="margin-bottom:var(--space-xs)"><strong>คำขอ</strong> โน้ตบุ๊กบริษัท · <code>action = "delete"</code> · <code>time = "10:15"</code></p>
<ul class="re-rows" style="margin-block:0 var(--space-sm)">
<li><span class="re-status is-allowed">ผ่าน</span> <code>subject.department == "Finance"</code> · ค่าจริง <code>department = "Finance"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>resource.type == "FinanceContract"</code> · ค่าจริง <code>type = "FinanceContract"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>device.managed == true</code> · ค่าจริง <code>managed = true</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>device.encrypted == true</code> · ค่าจริง <code>encrypted = true</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>environment.time >= "08:30"</code> · ค่าจริง <code>time = "10:15"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>environment.time <= "17:00"</code> · ค่าจริง <code>time = "10:15"</code></li>
<li><span class="re-status is-denied">ไม่ผ่าน</span> <code>action == "read"</code> · ค่าจริง <code>action = "delete"</code></li>
</ul>
<p><strong>ผลลัพธ์</strong> <span class="re-status is-denied">DENY · ปฏิเสธ</span> เงื่อนไข <code>action == "read"</code> ไม่เป็นจริง นโยบายจึงตกไปที่ <code>OTHERWISE DENY</code></p>
</details>

<details class="re-self-check" name="d3-abac-request" data-abac-request='{"dept":"Finance","type":"FinanceContract","managed":true,"encrypted":true,"time":"18:40","action":"read"}' data-abac-expected="DENY">
<summary>คำขอ 3 · อรคนเดิม อ่านไฟล์เดิม เวลา 18:40</summary>
<p style="margin-bottom:var(--space-xs)"><strong>คำขอ</strong> โน้ตบุ๊กบริษัท · <code>action = "read"</code> · <code>time = "18:40"</code></p>
<ul class="re-rows" style="margin-block:0 var(--space-sm)">
<li><span class="re-status is-allowed">ผ่าน</span> <code>subject.department == "Finance"</code> · ค่าจริง <code>department = "Finance"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>resource.type == "FinanceContract"</code> · ค่าจริง <code>type = "FinanceContract"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>device.managed == true</code> · ค่าจริง <code>managed = true</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>device.encrypted == true</code> · ค่าจริง <code>encrypted = true</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>environment.time >= "08:30"</code> · ค่าจริง <code>time = "18:40"</code></li>
<li><span class="re-status is-denied">ไม่ผ่าน</span> <code>environment.time <= "17:00"</code> · ค่าจริง <code>time = "18:40"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>action == "read"</code> · ค่าจริง <code>action = "read"</code></li>
</ul>
<p><strong>ผลลัพธ์</strong> <span class="re-status is-denied">DENY · ปฏิเสธ</span> เงื่อนไข <code>environment.time <= "17:00"</code> ไม่เป็นจริง นโยบายจึงตกไปที่ <code>OTHERWISE DENY</code></p>
</details>

<details class="re-self-check" name="d3-abac-request" data-abac-request='{"dept":"Finance","type":"FinanceContract","managed":false,"encrypted":true,"time":"10:15","action":"read"}' data-abac-expected="DENY">
<summary>คำขอ 4 · อรคนเดิม อ่านจากมือถือส่วนตัวที่เข้ารหัส</summary>
<p style="margin-bottom:var(--space-xs)"><strong>คำขอ</strong> มือถือส่วนตัว · <code>action = "read"</code> · <code>time = "10:15"</code></p>
<ul class="re-rows" style="margin-block:0 var(--space-sm)">
<li><span class="re-status is-allowed">ผ่าน</span> <code>subject.department == "Finance"</code> · ค่าจริง <code>department = "Finance"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>resource.type == "FinanceContract"</code> · ค่าจริง <code>type = "FinanceContract"</code></li>
<li><span class="re-status is-denied">ไม่ผ่าน</span> <code>device.managed == true</code> · ค่าจริง <code>managed = false</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>device.encrypted == true</code> · ค่าจริง <code>encrypted = true</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>environment.time >= "08:30"</code> · ค่าจริง <code>time = "10:15"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>environment.time <= "17:00"</code> · ค่าจริง <code>time = "10:15"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>action == "read"</code> · ค่าจริง <code>action = "read"</code></li>
</ul>
<p><strong>ผลลัพธ์</strong> <span class="re-status is-denied">DENY · ปฏิเสธ</span> เงื่อนไข <code>device.managed == true</code> ไม่เป็นจริง นโยบายจึงตกไปที่ <code>OTHERWISE DENY</code></p>
</details>

<details class="re-self-check" name="d3-abac-request" data-abac-request='{"dept":"Finance","type":"FinanceContract","managed":true,"encrypted":false,"time":"10:15","action":"read"}' data-abac-expected="DENY">
<summary>คำขอ 5 · อรคนเดิม โน้ตบุ๊กบริษัทที่ปิดการเข้ารหัส</summary>
<p style="margin-bottom:var(--space-xs)"><strong>คำขอ</strong> โน้ตบุ๊กบริษัท · <code>action = "read"</code> · <code>time = "10:15"</code></p>
<ul class="re-rows" style="margin-block:0 var(--space-sm)">
<li><span class="re-status is-allowed">ผ่าน</span> <code>subject.department == "Finance"</code> · ค่าจริง <code>department = "Finance"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>resource.type == "FinanceContract"</code> · ค่าจริง <code>type = "FinanceContract"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>device.managed == true</code> · ค่าจริง <code>managed = true</code></li>
<li><span class="re-status is-denied">ไม่ผ่าน</span> <code>device.encrypted == true</code> · ค่าจริง <code>encrypted = false</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>environment.time >= "08:30"</code> · ค่าจริง <code>time = "10:15"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>environment.time <= "17:00"</code> · ค่าจริง <code>time = "10:15"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>action == "read"</code> · ค่าจริง <code>action = "read"</code></li>
</ul>
<p><strong>ผลลัพธ์</strong> <span class="re-status is-denied">DENY · ปฏิเสธ</span> เงื่อนไข <code>device.encrypted == true</code> ไม่เป็นจริง นโยบายจึงตกไปที่ <code>OTHERWISE DENY</code></p>
</details>

<details class="re-self-check" name="d3-abac-request" data-abac-request='{"dept":"HR","type":"FinanceContract","managed":true,"encrypted":true,"time":"10:15","action":"read"}' data-abac-expected="DENY">
<summary>คำขอ 6 · ภพจาก HR อ่านสัญญาด้วยโน้ตบุ๊กบริษัท 10:15</summary>
<p style="margin-bottom:var(--space-xs)"><strong>คำขอ</strong> โน้ตบุ๊กบริษัท · <code>action = "read"</code> · <code>time = "10:15"</code></p>
<ul class="re-rows" style="margin-block:0 var(--space-sm)">
<li><span class="re-status is-denied">ไม่ผ่าน</span> <code>subject.department == "Finance"</code> · ค่าจริง <code>department = "HR"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>resource.type == "FinanceContract"</code> · ค่าจริง <code>type = "FinanceContract"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>device.managed == true</code> · ค่าจริง <code>managed = true</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>device.encrypted == true</code> · ค่าจริง <code>encrypted = true</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>environment.time >= "08:30"</code> · ค่าจริง <code>time = "10:15"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>environment.time <= "17:00"</code> · ค่าจริง <code>time = "10:15"</code></li>
<li><span class="re-status is-allowed">ผ่าน</span> <code>action == "read"</code> · ค่าจริง <code>action = "read"</code></li>
</ul>
<p><strong>ผลลัพธ์</strong> <span class="re-status is-denied">DENY · ปฏิเสธ</span> เงื่อนไข <code>subject.department == "Finance"</code> ไม่เป็นจริง นโยบายจึงตกไปที่ <code>OTHERWISE DENY</code></p>
</details>

คำขอ 1 ได้รับอนุญาต แต่คำขอ 2–5 ถูกปฏิเสธ ทั้งที่เป็นอรคนเดิมกับไฟล์เดิม คำขอ 2 (ลบไฟล์) RBAC ก็ปฏิเสธได้เช่นกัน หากบทบาทไม่มีสิทธิ์ลบ แต่คำขอ 3–5 คือจุดที่ ABAC ต่างจาก RBAC: บทบาทและไฟล์เหมือนคำขอ 1 ทุกอย่าง ต่างกันแค่เวลา อุปกรณ์ หรือการเข้ารหัส ซึ่ง RBAC ที่ดูแค่ว่าผู้ใช้อยู่ในบทบาทใดมองไม่เห็น

<div class="reading-callout info" role="note" style="margin-block:var(--space-xl) var(--space-lg)">

<div class="reading-callout-header"><svg class="re-icon" data-icon="lightbulb" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg><span>บริบทวิชาการเพิ่มเติม (นอกสไลด์)</span></div>

<p>สไลด์ของบทเรียนไม่ได้ระบุข้อดีและข้อจำกัดของ ABAC ส่วนนี้จึงเป็นความรู้เสริม จุดเด่นคือ <strong>Fine-grained Access Control</strong> และ <strong>Context-aware Decisions</strong> ที่ประเมินเวลา สถานที่ และอุปกรณ์ได้ทุกครั้งที่ร้องขอ ข้อจำกัดคือ <strong>Policy Complexity</strong> และ <strong>Processing Overhead</strong> และกฎจำนวนมากต้องตรวจความถูกต้องและดูแลต่อเนื่อง (Rule Validation and Maintenance)</p>

<p>ABAC รองรับสถาปัตยกรรม Zero Trust ได้ดีเพราะตัดสินทีละคำขอตามบริบท แต่ ABAC ไม่ใช่ Zero Trust และไม่ได้ปลอดภัยหรือเหมาะกว่าโมเดลอื่นเสมอไป</p>

</div>

<p style="display:flex;gap:10px;align-items:flex-start;margin-block:var(--space-lg)"><svg class="re-icon" data-icon="graduation-cap" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><span><strong>จำสอบ:</strong> <code>ABAC = Attributes / Conditions</code> · คำใบ้ในโจทย์ Department, Device, Location, Time, Multiple Conditions</span></p>

<h3 id="topic-3-2-models-matrix" style="margin-top:var(--space-2xl);padding-top:var(--space-lg);border-top:1px solid var(--line)">3.2.8 Access Control Models Comparison: เทียบสี่โมเดล</h3>

**Access Control Model** อธิบายว่าระบบใช้อะไรเป็นฐานตัดสินว่า **ใครเข้าถึงทรัพยากรใดได้ และภายใต้เงื่อนไขใด** เพื่อให้การควบคุมสม่ำเสมอ บังคับใช้นโยบายความปลอดภัย ใช้หลัก Least Privilege และปกป้องข้อมูลสำคัญ ทั้งสี่โมเดลต่างกันที่ฐานของการตัดสิน

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-lg) var(--space-xl)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="file-key" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><circle cx="10" cy="16" r="2"/><path d="m16 10-4.5 4.5"/><path d="m15 11 1 1"/></svg><strong>DAC · Owner</strong></p>
<p style="margin:0 0 0">เจ้าของทรัพยากรให้สิทธิ์ตามดุลยพินิจ ภายในข้อจำกัดของระบบ</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="landmark" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg><strong>MAC · Label + Central Policy</strong></p>
<p style="margin:0 0 0">นโยบายส่วนกลางเทียบ Label ของข้อมูลกับ Clearance และ Need-to-Know</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="users" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><strong>RBAC · Role</strong></p>
<p style="margin:0 0 0">สิทธิ์ผูกกับบทบาทงาน ผู้ใช้ได้สิทธิ์จากบทบาทที่ได้รับ</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="sliders" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><line x1="21" y1="4" x2="14" y2="4"/><line x1="10" y1="4" x2="3" y2="4"/><line x1="21" y1="12" x2="12" y2="12"/><line x1="8" y1="12" x2="3" y2="12"/><line x1="21" y1="20" x2="16" y2="20"/><line x1="12" y1="20" x2="3" y2="20"/><line x1="14" y1="2" x2="14" y2="6"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="16" y1="18" x2="16" y2="22"/></svg><strong>ABAC · Attributes</strong></p>
<p style="margin:0 0 0">ประเมินคุณลักษณะ บริบท และการกระทำกับนโยบายทีละคำขอ</p>
</div>
</div>

ตารางด้านล่างแยก **ฐานการตัดสิน** ออกจาก **กลไกหลัก** ทุกโมเดลมีระบบเป็นผู้บังคับใช้ผลจริง (Enforcement) และมีผู้ดูแลกำหนดหรืออนุมัตินโยบายในระดับองค์กร ความต่างอยู่ที่ใครหรืออะไรเป็นตัวตัดสินสิทธิ์ของแต่ละคำขอ

<p style="display:flex;align-items:center;gap:8px;margin:var(--space-lg) 0 calc(-1 * var(--space-md));color:var(--text-dim);font-size:var(--re-support-size)"><svg class="re-icon" data-icon="arrow-right-left" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim)"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg><span>ตารางนี้มี 5 คอลัมน์ บนจอแคบเลื่อนภายในกรอบตารางไปทางขวาได้</span></p>

<div class="reading-table-group">

| Access Control Model | Decision Basis / Authority | Primary Mechanism | Typical Use Case / Environment | Exam Keyword Triggers |
|---|---|---|---|---|
| **DAC** (Discretionary) | **Resource Owner** หรือผู้ได้รับมอบอำนาจ ภายในข้อจำกัดของระบบ | ACL ที่ผูกกับไฟล์หรือวัตถุ | ระบบแชร์ไฟล์ทั่วไป, Windows NTFS, Unix Permissions | *Owner decides*, *File creator sets access*, *Discretion* |
| **MAC** (Mandatory) | **Central Authority** ผ่านนโยบายของระบบ | Security Labels เทียบกับ Subject Clearances และ Need-to-Know | ทางทหาร, หน่วยงานความมั่นคง, ระบบข้อมูลลับของรัฐ, SELinux | *Security classification*, *Clearance*, *Top Secret*, *Labels* |
| **RBAC** (Role-Based) | **Predefined Role** ที่สะท้อนหน้าที่งาน | Permissions ผูกกับ Roles และ Users ได้รับ Roles | องค์กรธุรกิจ, สถาบันการเงิน, โรงพยาบาล, ERP | *Job function*, *Predefined roles*, *Onboarding scalability* |
| **ABAC** (Attribute-Based) | **Policy** ที่ประเมินคุณลักษณะในขณะร้องขอ | Subject, Resource, Action และ Environment Attributes | ระบบคลาวด์, การเข้าถึงที่ขึ้นกับบริบท, สถาปัตยกรรม Zero Trust | *Attributes*, *Environmental conditions*, *Time / Location / Device* |

</div>

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-2xl)"><svg class="re-icon" data-icon="stethoscope" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/></svg><span>สถานการณ์: เวชระเบียนและเอกสารวิจัยในสี่โมเดล</span></h4>

โรงพยาบาลแห่งหนึ่งกำหนดให้บุคลากรเข้าถึงเอกสารและฐานข้อมูลเวชระเบียน แต่ละฝ่ายเลือกโมเดลที่เหมาะกับบริบทของตน

<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-lg) var(--space-xl)">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="file-key" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><circle cx="10" cy="16" r="2"/><path d="m16 10-4.5 4.5"/><path d="m15 11 1 1"/></svg><strong>DAC · นพ.สมชาย</strong></p>
<p style="margin:0 0 var(--space-xs)">นพ.สมชายสร้างไฟล์ผลวิจัย <code>Research_2026.docx</code> บนระบบแชร์ไฟล์ ในฐานะ Resource Owner เขากำหนดให้เพื่อนร่วมงานอ่านได้และไม่ให้คนอื่นเปิดได้เอง ภายใต้นโยบายข้อมูลของโรงพยาบาล</p>
<p style="margin:0 0 0">ผลลัพธ์ <span class="re-status is-allowed">เพื่อนที่ได้รับสิทธิ์อ่านได้</span></p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="landmark" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg><strong>MAC · นพ.สมเกียรติ</strong></p>
<p style="margin:0 0 var(--space-xs)">หน่วยวิจัยด้านความมั่นคงติดป้ายไฟล์เป็น Top Secret นพ.สมเกียรติมี Clearance ระดับ Top Secret แต่ไม่มี Need-to-Know ในโครงการนี้</p>
<p style="margin:0 0 0">ผลลัพธ์ <span class="re-status is-denied">ระบบส่วนกลางปฏิเสธ</span></p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="users" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><strong>RBAC · Emergency Nurse กับ Cardiologist</strong></p>
<p style="margin:0 0 var(--space-xs)">พยาบาลที่อยู่ใน Role Emergency Nurse บันทึกสัญญาณชีพได้ทันที แต่สั่งยาจำพวกสารเสพติดไม่ได้ เพราะสิทธิ์นั้นอยู่ใน Role แพทย์อย่าง Cardiologist</p>
<p style="margin:0 0 0">ผลลัพธ์ <span class="re-status is-allowed">บันทึกสัญญาณชีพได้</span> <span class="re-status is-denied">สั่งยาควบคุมไม่ได้</span></p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="sliders" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><line x1="21" y1="4" x2="14" y2="4"/><line x1="10" y1="4" x2="3" y2="4"/><line x1="21" y1="12" x2="12" y2="12"/><line x1="8" y1="12" x2="3" y2="12"/><line x1="21" y1="20" x2="16" y2="20"/><line x1="12" y1="20" x2="3" y2="20"/><line x1="14" y1="2" x2="14" y2="6"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="16" y1="18" x2="16" y2="22"/></svg><strong>ABAC · พยาบาลคนเดิม สองบริบท</strong></p>
<p style="margin:0 0 var(--space-xs)">ใช้แท็บเล็ตของโรงพยาบาลในกะ 08:00–16:00 ผ่าน Wi-Fi หอผู้ป่วย ระบบให้ดูประวัติผู้ป่วยได้ แต่ถ้าใช้สมาร์ตโฟนส่วนตัวเวลา 22:00 จากที่พัก Policy Engine ปฏิเสธ เพราะอุปกรณ์ เวลา และเครือข่ายไม่ตรงนโยบาย</p>
<p style="margin:0 0 0">ผลลัพธ์ <span class="re-status is-allowed">ในกะ · อนุญาต</span> <span class="re-status is-denied">นอกกะ · ปฏิเสธ</span></p>
</div>
</div>

<p style="display:flex;gap:10px;align-items:flex-start;margin-block:var(--space-lg) var(--space-xl)"><svg class="re-icon" data-icon="merge" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="m8 6 4-4 4 4"/><path d="M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22"/><path d="m20 22-5-5"/></svg><span><strong>ใช้ร่วมกันได้:</strong> สี่โมเดลไม่ใช่สถาปัตยกรรมที่ต้องเลือกเพียงหนึ่ง โรงพยาบาลเดียวกันใช้ DAC กับไฟล์วิจัย, RBAC กับระบบเวชระเบียน และเพิ่มเงื่อนไข ABAC ก่อนเปิดข้อมูลได้พร้อมกัน</span></p>

<h4 style="display:flex;align-items:center;gap:10px;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="list-checks" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/></svg><span>ลองระบุโมเดลจากฐานการตัดสิน</span></h4>

อ่านสถานการณ์ ถามตัวเองว่า “อะไรเป็นตัวตัดสินสิทธิ์” แล้วเปิดดูเฉลย

<details class="re-self-check">
<summary>1. เจ้าของโฟลเดอร์โครงการเพิ่มเพื่อนร่วมทีมให้แก้ไขไฟล์ได้เอง</summary>
<p><strong>DAC</strong> — เจ้าของทรัพยากรเป็นผู้ให้สิทธิ์ตามดุลยพินิจ</p>
</details>

<details class="re-self-check">
<summary>2. ระบบปฏิเสธเพราะเอกสารมีป้าย Secret แต่ผู้ใช้มี Clearance ระดับ Confidential</summary>
<p><strong>MAC</strong> — นโยบายส่วนกลางเทียบ Label กับ Clearance</p>
</details>

<details class="re-self-check">
<summary>3. พนักงานการเงินใหม่ 20 คนได้สิทธิ์ระบบบัญชีทันทีเมื่อได้รับ Finance Role</summary>
<p><strong>RBAC</strong> — สิทธิ์มาจากบทบาทงานที่กำหนดไว้ล่วงหน้า</p>
</details>

<details class="re-self-check">
<summary>4. อนุญาตเฉพาะเครื่องบริษัทที่เข้ารหัส ในเวลาทำการ และให้อ่านอย่างเดียว</summary>
<p><strong>ABAC</strong> — นโยบายประเมินหลายคุณลักษณะและการกระทำร่วมกัน</p>
</details>

<details class="re-self-check">
<summary>5. ระบบให้สิทธิ์พื้นฐานตาม Role แล้วตรวจอุปกรณ์และเวลาก่อนเปิดข้อมูลผู้ป่วย</summary>
<p><strong>RBAC ร่วมกับ ABAC</strong> — ระบบจริงผสมหลายโมเดลได้ โจทย์นี้ใช้ทั้งบทบาทและบริบท</p>
</details>

<div class="reading-callout tip" role="note" style="margin-block:var(--space-xl) var(--space-lg)">
<div class="reading-callout-header"><svg class="re-icon" data-icon="graduation-cap" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><span>จำสอบ: สี่โมเดลในหนึ่งบรรทัด</span></div>
<p><strong>DAC → Owner</strong> · <strong>MAC → Label + Central Policy</strong> · <strong>RBAC → Role</strong> · <strong>ABAC → Attributes / Conditions</strong></p>
<p>คู่ที่มักสับสน: DAC กับ RBAC ต่างกันที่เจ้าของให้สิทธิ์ หรือบทบาทกำหนดสิทธิ์ · MAC กับ ABAC ต่างกันที่ใช้ Label ภายใต้นโยบายกลาง หรือใช้หลายคุณลักษณะและเงื่อนไข</p>
</div>

</section>

<section class="reading-objective-section reading-review-section reading-structured-objective" id="domain-3-review">

## Domain 3 Summary, Key Distinctions &amp; Review Scenarios

ส่วนนี้เป็นชุดเครื่องมือทบทวนและแบบฝึกปฏิบัติสถานการณ์จำลองระดับ Domain-wide เพื่อเสริมสร้างความเข้าใจเชิงลึกสำหรับทั้ง 2 วัตถุประสงค์ใน Domain 3

<h3 id="topic-3-review-scenarios" style="display:flex;align-items:center;gap:10px;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="book-open" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg><span>Domain 3 Review &amp; Practical Analysis</span></h3>

<p style="margin-block:var(--space-sm) var(--space-md)">ทบทวนได้ 4 แบบ เรียงจากแยกแนวคิด ไปจนถึงลองวิเคราะห์สถานการณ์เอง</p>

<ol style="margin:0 0 var(--space-md)">
<li><strong>Concept Distinctions</strong> — 10 คู่แนวคิดที่มักสับสน</li>
<li><strong>Exam Traps</strong> — 14 คำบ่งชี้ในโจทย์ แบ่งเป็น 4 กลุ่ม เปิดดูคำตอบทีละข้อได้</li>
<li><strong>Keyword-to-Concept Matrix</strong> — 10 แนวคิด กับคำบ่งชี้ วัตถุประสงค์ และตัวอย่าง</li>
<li><strong>Review Scenarios</strong> — 12 สถานการณ์ ลองตอบก่อนเปิดเฉลย</li>
</ol>

<h3 id="topic-3-review-distinctions" style="display:flex;align-items:center;gap:10px;margin-top:56px;padding-top:var(--space-lg);border-top:1px solid var(--line)"><svg class="re-icon" data-icon="arrow-right-left" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg><span>1. คู่แนวคิดที่มักสับสนในข้อสอบ (Concept Distinctions)</span></h3>

<p style="margin-block:var(--space-sm) var(--space-md)">แต่ละคู่ด้านล่างแสดงจุดที่แยกสองแนวคิดออกจากกัน และบอกไว้ด้วยเมื่อสองแนวคิดซ้อนกันหรือใช้ร่วมกันได้</p>

<div data-review-pair="A1" style="margin-top:36px">
<h4 style="margin:0 0 var(--space-sm)">1. Provisioning vs. Deprovisioning</h4>
<p style="display:flex;gap:10px;align-items:flex-start;margin:0 0 var(--space-md)"><svg class="re-icon" data-icon="user-plus" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:2px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg><span><strong>Provisioning — Give Access</strong> กระบวนการจัดเตรียม สร้างตัวตนดิจิทัล และจัดสรรสิทธิ์การเข้าถึงให้แก่ผู้ใช้เริ่มต้นทำงาน</span></p>
<p style="display:flex;gap:10px;align-items:flex-start;margin:0"><svg class="re-icon" data-icon="user-minus" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-red);margin-top:2px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="22" y1="11" x2="16" y2="11"/></svg><span><strong>Deprovisioning — Remove / Disable Access</strong> กระบวนการเพิกถอนสิทธิ์ ระงับการใช้งาน หรือปิดบัญชีเมื่อหมดความจำเป็นหรือพ้นสภาพ</span></p>
</div>

<div data-review-pair="A2" style="margin-top:36px">
<h4 style="margin:0 0 var(--space-sm)">2. Access Review vs. Deprovisioning</h4>
<p style="margin:0 0 var(--space-md)"><strong>Periodic Access Review</strong> คือการตรวจสอบและทบทวนความถูกต้องของสิทธิ์ผู้ใช้งานเป็นระยะ เพื่อค้นหาสิทธิ์ตกค้างหรือสิทธิ์ที่เกินจำเป็น ส่วน <strong>Deprovisioning</strong> คือการลงมือปฏิบัติเพื่อเพิกถอนหรือระงับสิทธิ์การเข้าถึง ซึ่งเกิดขึ้นเมื่อมีเหตุการณ์กระตุ้น (Triggers) หรือหลังผลการตรวจพบ ในลำดับด้านล่าง ขั้น Revoke คือ Deprovisioning</p>
<ol class="re-flow" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,7.5rem),1fr));gap:var(--space-sm) var(--space-md)" aria-label="ลำดับเมื่อการทบทวนพบสิทธิ์ที่ไม่ถูกต้อง">
<li><strong>Review</strong><br>การทบทวนพบสิทธิ์ที่ไม่ถูกต้อง</li>
<li><strong>Authorized Decision</strong><br>ผู้มีอำนาจยืนยันว่าต้องถอน</li>
<li><strong>Revoke</strong><br>ลงมือถอนหรือระงับสิทธิ์</li>
<li><strong>Verify</strong><br>ตรวจว่าสิทธิ์ถูกถอนแล้วจริง</li>
</ol>
<p style="display:flex;gap:10px;align-items:flex-start;margin:var(--space-sm) 0 0;color:var(--text-dim);font-size:var(--re-support-size)"><svg class="re-icon" data-icon="lightbulb" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:3px"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg><span>ลำดับนี้คือกรณีที่ Review เป็นผู้พบปัญหา Deprovisioning ไม่จำเป็นต้องรอรอบการทบทวนเสมอไป เหตุการณ์อย่างการลาออกหรือสัญญาสิ้นสุดเป็น Trigger ให้ถอนสิทธิ์ได้ทันที</span></p>
</div>

<div data-review-pair="A3" style="margin-top:36px">
<h4 style="margin:0 0 var(--space-sm)">3. Principle of Least Privilege vs. Segregation of Duties</h4>
<p style="margin:0 0 var(--space-md)"><strong>PoLP</strong> ดูสิทธิ์ของบุคคลคนเดียว ส่วน <strong>SoD</strong> ดูว่างานสำคัญหนึ่งงานถูกแบ่งให้หลายคนหรือไม่ จึงใช้ทั้งสองหลักพร้อมกันได้</p>
<div class="re-compare" style="margin:var(--space-sm) 0 0">
<div class="re-compare-item">
<p style="margin:0 0 var(--space-xs)"><strong>Principle of Least Privilege (PoLP)</strong></p>
<p style="margin:0 0 var(--space-xs)">จำกัดสิทธิ์ของบุคคลคนเดียวให้มีเฉพาะเท่าที่จำเป็นต่องาน (Minimum Necessary Access) และยังเพียงพอให้ทำงานได้</p>
<p style="margin:0 0 var(--space-xs)"><span class="re-status is-allowed">Helpdesk รีเซ็ตรหัสผ่านผู้ใช้ได้</span></p>
<p style="margin:0 0 0"><span class="re-status is-denied">ไม่มีสิทธิ์ Domain Admin</span></p>
</div>
<div class="re-compare-item">
<p style="margin:0 0 var(--space-xs)"><strong>Segregation of Duties (SoD)</strong></p>
<p style="margin:0 0 var(--space-xs)">แบ่งขั้นตอนของกระบวนการงานสำคัญให้ใช้คนมากกว่าหนึ่งคนรับผิดชอบร่วมกัน (Multiple People) เพื่อลดความเสี่ยงการทุจริตและความผิดพลาด</p>
<p style="margin:0 0 var(--space-xs)"><span class="re-status is-allowed">ทำได้: ผู้ขอซื้อ → ผู้อนุมัติอีกคน</span></p>
<p style="margin:0 0 0"><span class="re-status is-denied">ห้าม: ผู้สร้างรายการอนุมัติรายการของตนเอง</span></p>
</div>
</div>
</div>

<div data-review-pair="A4" style="margin-top:36px">
<h4 style="margin:0 0 var(--space-sm)">4. Privilege Creep vs. Excessive Permissions</h4>
<p style="margin:0 0 0"><strong>Privilege Creep (Accumulation)</strong> คือการที่สิทธิ์ค่อย ๆ สะสมเพิ่มขึ้นจากการเปลี่ยนบทบาทหรือย้ายฝ่าย (Mover event) โดยสิทธิ์เดิมไม่ได้ถูกเพิกถอนออกไป ส่วน <strong>Excessive Permissions</strong> คือการมีสิทธิ์มากเกินความจำเป็น ซึ่งอาจได้รับเกินมาตั้งแต่เริ่มต้น (Provisioning) หรือเป็นสิทธิ์ที่กว้างเกินขอบเขตงานโดยรวม</p>
<figure class="re-figure" style="border:0;padding:0;margin:var(--space-md) 0 0">
<svg id="d3-review-creep" viewBox="0 0 400 272" role="img" aria-label="แผนภาพเปรียบเทียบ ซ้ายคือพนักงานที่เริ่มงานด้วยสิทธิ์ Finance แล้วย้ายไป IT ได้สิทธิ์ IT เพิ่ม แต่สิทธิ์ Finance เดิมไม่ถูกถอน ซึ่งคือ Privilege Creep ขวาคือพนักงานใหม่อีกคนที่ได้สิทธิ์ Admin เกินงานตั้งแต่วันแรก ทั้งสองกรณีลงเอยเป็น Excessive Permissions" style="display:block;width:100%;max-width:420px;height:auto;margin:0 auto">
<text x="70" y="22" font-size="17" text-anchor="middle" fill="var(--text)">เริ่มงาน</text>
<line x1="112" y1="16" x2="141" y2="16" stroke="var(--text-dim)" stroke-width="2"/><polygon points="140,11 140,21 148,16" fill="var(--text-dim)"/>
<text x="196" y="22" font-size="17" text-anchor="middle" fill="var(--text)">ย้ายไป IT</text>
<line x1="266" y1="6" x2="266" y2="176" stroke="var(--line)" stroke-width="1.5"/>
<text x="334" y="22" font-size="17" text-anchor="middle" fill="var(--text)">พนักงานใหม่</text>
<text x="334" y="44" font-size="17" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">อีกคน</text>
<rect x="18" y="60" width="104" height="32" rx="6" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="70" y="82" font-size="17" text-anchor="middle" fill="var(--text)" style="font-weight:400">Finance</text>
<rect x="144" y="60" width="104" height="32" rx="6" fill="none" stroke="var(--re-viz-amber)" stroke-width="2" stroke-dasharray="6 4"/><text x="196" y="82" font-size="17" text-anchor="middle" fill="var(--text)" style="font-weight:400">Finance</text>
<rect x="144" y="104" width="104" height="32" rx="6" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="196" y="126" font-size="17" text-anchor="middle" fill="var(--text)" style="font-weight:400">IT</text>
<rect x="282" y="60" width="104" height="32" rx="6" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="334" y="82" font-size="17" text-anchor="middle" fill="var(--text)" style="font-weight:400">Finance</text>
<rect x="282" y="104" width="104" height="32" rx="6" fill="none" stroke="var(--re-viz-red)" stroke-width="2" stroke-dasharray="6 4"/><text x="334" y="126" font-size="17" text-anchor="middle" fill="var(--text)" style="font-weight:400">Admin</text>
<text x="196" y="164" font-size="17" text-anchor="middle" fill="var(--re-viz-amber)">สิทธิ์เดิมค้าง</text>
<text x="334" y="164" font-size="17" text-anchor="middle" fill="var(--re-viz-red)">เกินตั้งแต่แรก</text>
<line x1="18" y1="198" x2="44" y2="198" stroke="var(--re-viz-amber)" stroke-width="3" stroke-dasharray="6 4"/>
<text x="54" y="204" font-size="17" fill="var(--text)" style="font-weight:400">สิทธิ์ที่ไม่ถูกถอนเมื่อย้ายงาน = Privilege Creep</text>
<line x1="18" y1="228" x2="44" y2="228" stroke="var(--re-viz-red)" stroke-width="3" stroke-dasharray="6 4"/>
<text x="54" y="234" font-size="17" fill="var(--text)" style="font-weight:400">สิทธิ์ที่ให้เกินงานตั้งแต่ Provisioning</text>
<text x="18" y="264" font-size="17" fill="var(--text-dim)" style="font-weight:400">ทั้งสองแบบทำให้เกิด Excessive Permissions</text>
</svg>
</figure>
<p style="display:flex;gap:10px;align-items:flex-start;margin:var(--space-sm) 0 0;color:var(--text-dim);font-size:var(--re-support-size)"><svg class="re-icon" data-icon="merge" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:3px"><path d="m8 6 4-4 4 4"/><path d="M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22"/><path d="m20 22-5-5"/></svg><span>สองคำนี้ไม่ได้แยกขาดจากกัน Privilege Creep เป็นสาเหตุหนึ่งของ Excessive Permissions แต่ไม่ใช่สาเหตุเดียว</span></p>
</div>

<div data-review-pair="A5" style="margin-top:36px">
<h4 style="margin:0 0 var(--space-sm)">5. DAC vs. MAC</h4>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:var(--space-xs) var(--space-lg)">
<p style="margin:0;color:var(--re-viz-blue)"><strong>Discretionary Access Control (DAC)</strong></p>
<p style="margin:0;color:var(--re-viz-green)"><strong>Mandatory Access Control (MAC)</strong></p>
</div>
<div data-aspect style="margin-top:var(--space-sm);padding-top:var(--space-sm);border-top:1px solid var(--line)">
<p style="margin:0 0 var(--space-xs);color:var(--text-dim);font-size:var(--re-support-size)">ใครกำหนดสิทธิ์</p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:var(--space-xs) var(--space-lg)">
<p style="margin:0"><strong>DAC:</strong> เจ้าของทรัพยากร (Resource Owner) ใช้ดุลยพินิจกำหนดสิทธิ์ให้ผู้อื่น</p>
<p style="margin:0"><strong>MAC:</strong> นโยบายระบบส่วนกลาง (Central Authority)</p>
</div>
</div>
<div data-aspect style="margin-top:var(--space-sm);padding-top:var(--space-sm);border-top:1px solid var(--line)">
<p style="margin:0 0 var(--space-xs);color:var(--text-dim);font-size:var(--re-support-size)">อิงอะไร</p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:var(--space-xs) var(--space-lg)">
<p style="margin:0"><strong>DAC:</strong> การตัดสินใจของเจ้าของ เช่น การตั้งค่าสิทธิ์ไฟล์</p>
<p style="margin:0"><strong>MAC:</strong> Security Labels และ Clearances ร่วมกับ Need-to-Know และนโยบาย</p>
</div>
</div>
<div data-aspect style="margin-top:var(--space-sm);padding-top:var(--space-sm);border-top:1px solid var(--line)">
<p style="margin:0 0 var(--space-xs);color:var(--text-dim);font-size:var(--re-support-size)">ผู้ใช้แก้เองได้ไหม</p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:var(--space-xs) var(--space-lg)">
<p style="margin:0"><strong>DAC:</strong> เจ้าของแก้ได้ ภายในขอบเขตที่ระบบและนโยบายองค์กรอนุญาต</p>
<p style="margin:0"><strong>MAC:</strong> ผู้ใช้แก้ไขเองไม่ได้</p>
</div>
</div>
<p style="display:flex;gap:10px;align-items:flex-start;margin:var(--space-sm) 0 0;color:var(--text-dim);font-size:var(--re-support-size)"><svg class="re-icon" data-icon="lightbulb" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:3px"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg><span>ดุลยพินิจของเจ้าของใน DAC ไม่ใช่อำนาจไร้ขีดจำกัด และ ACL ถูกใช้ได้ในหลายโมเดล ไม่ได้เป็นสัญลักษณ์ของ DAC เท่านั้น</span></p>
</div>

<div data-review-pair="A6" style="margin-top:36px">
<h4 style="margin:0 0 var(--space-sm)">6. RBAC vs. ABAC</h4>
<p style="margin:0 0 0"><strong>RBAC</strong> ผูกสิทธิ์กับตำแหน่งงานหรือบทบาทที่กำหนดไว้ล่วงหน้า (Predefined Job Roles) เหมาะสำหรับการขยายขนาดในองค์กร ส่วน <strong>ABAC</strong> ประเมินสิทธิ์แบบไดนามิกจากคุณลักษณะหลากหลายด้าน (Subject, Object, Requested Action, Environment และอาจใช้ Device Posture)</p>
<figure class="re-figure" style="border:0;padding:0;margin:var(--space-md) 0 0">
<svg id="d3-review-rbac-abac" viewBox="0 0 400 392" role="img" aria-label="แผนภาพสองแถว แถวบน RBAC ผู้ใช้ผูกกับบทบาท และบทบาทผูกกับสิทธิ์ แถวล่าง ABAC นำคุณลักษณะของผู้ใช้ ทรัพยากร และสภาพแวดล้อม รวมกับการกระทำที่ขอ เข้าสู่การประเมินนโยบายต่อคำขอนั้น แล้วได้ผลอนุญาตหรือปฏิเสธ" style="display:block;width:100%;max-width:420px;height:auto;margin:0 auto">
<text x="0" y="18" font-size="17" fill="var(--re-viz-blue)">RBAC</text>
<rect x="0" y="30" width="120" height="60" rx="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="60" y="54" font-size="17" text-anchor="middle" fill="var(--text)">Users</text><text x="60" y="77" font-size="17" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">ผู้ใช้</text>
<line x1="122" y1="60" x2="131" y2="60" stroke="var(--text-dim)" stroke-width="2"/><polygon points="130,55 130,65 138,60" fill="var(--text-dim)"/>
<rect x="140" y="30" width="120" height="60" rx="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="200" y="54" font-size="17" text-anchor="middle" fill="var(--text)">Roles</text><text x="200" y="77" font-size="17" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">บทบาท</text>
<line x1="262" y1="60" x2="271" y2="60" stroke="var(--text-dim)" stroke-width="2"/><polygon points="270,55 270,65 278,60" fill="var(--text-dim)"/>
<rect x="280" y="30" width="120" height="60" rx="8" fill="none" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="340" y="54" font-size="17" text-anchor="middle" fill="var(--text)">Permissions</text><text x="340" y="77" font-size="17" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">สิทธิ์</text>
<line x1="0" y1="116" x2="400" y2="116" stroke="var(--line)" stroke-width="1.5"/>
<text x="0" y="146" font-size="17" fill="var(--re-viz-green)">ABAC</text>
<rect x="0" y="158" width="190" height="60" rx="8" fill="none" stroke="var(--re-viz-green)" stroke-width="2"/><text x="95" y="182" font-size="17" text-anchor="middle" fill="var(--text)">Attributes</text><text x="95" y="205" font-size="17" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">ผู้ใช้ · ทรัพยากร · บริบท</text>
<rect x="210" y="158" width="190" height="60" rx="8" fill="none" stroke="var(--re-viz-green)" stroke-width="2"/><text x="305" y="182" font-size="17" text-anchor="middle" fill="var(--text)">Requested Action</text><text x="305" y="205" font-size="17" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">การกระทำที่ขอ</text>
<line x1="95" y1="218" x2="95" y2="243" stroke="var(--text-dim)" stroke-width="2"/><polygon points="90,242 100,242 95,250" fill="var(--text-dim)"/>
<line x1="305" y1="218" x2="305" y2="243" stroke="var(--text-dim)" stroke-width="2"/><polygon points="300,242 310,242 305,250" fill="var(--text-dim)"/>
<rect x="60" y="250" width="280" height="60" rx="8" fill="none" stroke="var(--text)" stroke-width="2"/><text x="200" y="274" font-size="17" text-anchor="middle" fill="var(--text)">Policy Evaluation</text><text x="200" y="297" font-size="17" text-anchor="middle" fill="var(--text-dim)" style="font-weight:400">ประเมินนโยบายต่อคำขอนี้</text>
<line x1="200" y1="310" x2="200" y2="329" stroke="var(--text-dim)" stroke-width="2"/><polygon points="195,328 205,328 200,336" fill="var(--text-dim)"/>
<rect x="120" y="336" width="160" height="48" rx="8" fill="none" stroke="var(--text-dim)" stroke-width="2" stroke-dasharray="6 4"/>
<text x="200" y="366" font-size="17" text-anchor="middle" fill="var(--text)">Permit / Deny</text>
</svg>
</figure>
<p style="display:flex;gap:10px;align-items:flex-start;margin:var(--space-sm) 0 0;color:var(--text-dim);font-size:var(--re-support-size)"><svg class="re-icon" data-icon="merge" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:3px"><path d="m8 6 4-4 4 4"/><path d="M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22"/><path d="m20 22-5-5"/></svg><span>สองโมเดลใช้ร่วมกันได้ เช่น ใช้บทบาทจาก RBAC เป็น Attribute หนึ่งในนโยบาย ABAC</span></p>
</div>

<div data-review-pair="A7" style="margin-top:36px">
<h4 style="margin:0 0 var(--space-sm)">7. Authentication vs. Authorization</h4>
<p style="margin:0 0 var(--space-sm)"><strong>Authentication (AuthN)</strong> คือการพิสูจน์ตัวตนที่ผู้ใช้กล่าวอ้าง (Prove the claimed identity) ผ่านข้อมูลประจำตัว เช่น รหัสผ่าน หรือไบโอเมตริกซ์ ส่วน <strong>Authorization (AuthZ)</strong> คือการตรวจสอบและกำหนดว่าผู้ใช้ที่ผ่านการยืนยันตัวตนแล้วมีสิทธิ์ทำอะไรได้บ้าง (What are you allowed to do?)</p>
<p style="margin:0 0 0"><strong>ตัวอย่าง:</strong> พนักงานฝ่ายขายคนหนึ่งเข้าระบบ HR แล้วพยายามเปิดข้อมูลเงินเดือนของทั้งบริษัท</p>
<ul class="re-rows" style="margin:var(--space-sm) 0 0">
<li style="display:flex;gap:12px;align-items:flex-start"><svg class="re-icon" data-icon="log-in" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:4px"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg><span><strong>AuthN</strong> — รหัสผ่านและ MFA ถูกต้อง <span class="re-status is-allowed">ผ่าน</span></span></li>
<li style="display:flex;gap:12px;align-items:flex-start"><svg class="re-icon" data-icon="ban" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-red);margin-top:4px"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg><span><strong>AuthZ</strong> — บทบาทฝ่ายขายไม่มีสิทธิ์ดูเงินเดือนทั้งบริษัท <span class="re-status is-denied">ปฏิเสธ</span></span></li>
</ul>
<p style="display:flex;gap:10px;align-items:flex-start;margin:var(--space-sm) 0 0;color:var(--text-dim);font-size:var(--re-support-size)"><svg class="re-icon" data-icon="lightbulb" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:3px"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg><span>ยืนยันตัวตนสำเร็จไม่ได้แปลว่าได้รับอนุญาต ทั้งสองขั้นตรวจคนละคำถาม (ตัวอย่างนี้เป็นสถานการณ์สมมติ)</span></p>
</div>

<div data-review-pair="A8" style="margin-top:36px">
<h4 style="margin:0 0 var(--space-sm)">8. Identity Proofing vs. Authentication</h4>
<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:var(--space-md) var(--space-xl);margin:var(--space-sm) 0 0">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="id-card" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6.17 15a3 3 0 0 1 5.66 0"/><path d="M16 10h2"/><path d="M16 14h2"/></svg><strong>Identity Proofing (SP 800-63A)</strong></p>
<p style="margin:0 0 var(--space-xs)">การตรวจสอบอัตลักษณ์และหลักฐานในโลกจริง (เช่น บัตรประชาชน) ก่อนการออกรหัสดิจิทัล (Enrollment)</p>
<p style="margin:0 0 0"><strong>เกิดเมื่อไร:</strong> โดยทั่วไปตอนลงทะเบียน ก่อนออกข้อมูลประจำตัว</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="key" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg><strong>Authentication (SP 800-63B)</strong></p>
<p style="margin:0 0 var(--space-xs)">การยืนยันว่าผู้ล็อกอินเป็นผู้ครอบครอง Authenticator หรือข้อมูลประจำตัวดิจิทัล (เช่น รหัสผ่าน โทเค็น) ที่ถูกต้องจริงในการใช้งานประจำวัน</p>
<p style="margin:0 0 0"><strong>เกิดเมื่อไร:</strong> ทุกครั้งที่เข้าใช้งาน</p>
</div>
</div>
</div>

<div data-review-pair="A9" style="margin-top:36px">
<h4 style="margin:0 0 var(--space-sm)">9. Logical vs. Physical Access Controls</h4>
<ul class="re-rows" style="margin:var(--space-sm) 0 0">
<li style="display:flex;gap:12px;align-items:flex-start"><svg class="re-icon" data-icon="monitor" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg><span><strong>Logical Access Controls</strong> — การควบคุมทางเทคโนโลยี ซอฟต์แวร์ และนโยบาย เพื่อจำกัดการเข้าถึงทรัพยากรดิจิทัล (Data, Systems, Networks) เช่น สิทธิ์บัญชี ACL กฎไฟร์วอลล์ และนโยบายรหัสผ่าน</span></li>
<li style="display:flex;gap:12px;align-items:flex-start"><svg class="re-icon" data-icon="door-open" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.56v16.88a.5.5 0 0 1-.6.49l-6-1.2A.5.5 0 0 1 6 20.24V5.76a.5.5 0 0 1 .4-.49l6-1.2a.5.5 0 0 1 .6.49z"/></svg><span><strong>Physical Access Controls</strong> — การควบคุมทางกายภาพ เพื่อป้องกันการเข้าถึงสถานที่ อาคาร ห้องเซิร์ฟเวอร์ และอุปกรณ์ฮาร์ดแวร์โดยตรง เช่น บัตรผ่านเข้าออก กุญแจ และยามรักษาความปลอดภัย</span></li>
</ul>
<p style="display:flex;gap:10px;align-items:flex-start;margin:var(--space-sm) 0 0;color:var(--text-dim);font-size:var(--re-support-size)"><svg class="re-icon" data-icon="lightbulb" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:3px"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg><span>Logical Controls ไม่ได้หมายถึงซอฟต์แวร์อย่างเดียว ยังรวมนโยบายและการตั้งค่าบนอุปกรณ์เครือข่าย สิ่งที่แยกสองแบบคือสิ่งที่ถูกป้องกัน ทรัพยากรดิจิทัลหรือพื้นที่และอุปกรณ์ทางกายภาพ</span></p>
</div>

<div data-review-pair="A10" style="margin-top:36px">
<h4 style="margin:0 0 var(--space-sm)">10. Disabling vs. Deleting Accounts</h4>
<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:var(--space-md) var(--space-xl);margin:var(--space-sm) 0 0">
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="user-x" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber)"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="17" y1="8" x2="22" y2="13"/><line x1="22" y1="8" x2="17" y2="13"/></svg><strong>Disable Account (ระงับการใช้งาน)</strong></p>
<p style="margin:0 0 var(--space-xs)">ปิดการใช้งานบัญชีโดยผู้ดูแล (Administrative Disable) บัญชียังอยู่และเปิดใช้ใหม่ได้</p>
<p style="margin:0 0 0">การเก็บบัญชีและ Audit Logs ต้องเป็นไปตามนโยบายและความสัมพันธ์ของระบบ</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="trash" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-red)"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg><strong>Delete Account (ลบทิ้งถาวร)</strong></p>
<p style="margin:0 0 var(--space-xs)">การลบบัญชีถาวร ต้องพิจารณานโยบายการเก็บรักษา หลักฐาน ความเป็นเจ้าของไฟล์ และระบบที่ยังผูกกับบัญชีนี้</p>
<p style="margin:0 0 0">ผลต่อ Audit Logs ขึ้นอยู่กับระบบ ไม่ใช่ว่าการลบบัญชีทำลาย Log เสมอไป</p>
</div>
<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">
<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)"><svg class="re-icon" data-icon="lock" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim)"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg><strong>Account Lockout</strong></p>
<p style="margin:0 0 var(--space-xs)">ระบบล็อกบัญชีอัตโนมัติ เช่น เมื่อใส่รหัสผ่านผิดเกินกำหนด มักเป็นการล็อกชั่วคราว แต่บางนโยบายต้องให้ผู้ดูแลปลดล็อก แตกต่างจาก Disable ที่ผู้ดูแลเป็นผู้สั่ง</p>
<p style="margin:0 0 0">ไม่ได้ออกแบบมาเพื่อเพิกถอนสิทธิ์ของผู้ที่พ้นสภาพ</p>
</div>
</div>
<p style="display:flex;gap:10px;align-items:flex-start;margin:var(--space-sm) 0 0;color:var(--text-dim);font-size:var(--re-support-size)"><svg class="re-icon" data-icon="shield-alert" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:3px"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><span>Disable ไม่ได้ปิดทุกเซสชันเสมอไป เซสชันหรือ Token ที่เปิดค้างอยู่อาจต้องเพิกถอนแยกต่างหาก</span></p>
</div>

<h3 id="topic-3-review-traps" style="display:flex;align-items:center;gap:10px;margin-top:56px;padding-top:var(--space-lg);border-top:1px solid var(--line)"><svg class="re-icon" data-icon="warning" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><span>2. ข้อสังเกตและจุดจำสำคัญสำหรับข้อสอบ (Exam Traps)</span></h3>

<p style="margin-block:var(--space-sm) var(--space-md)">อ่านคำบ่งชี้แล้วนึกคำตอบก่อน จากนั้นเปิดดูคำตอบและขอบเขตของคำนั้น</p>

<p style="display:flex;gap:10px;align-items:flex-start;margin:var(--space-sm) 0 0;color:var(--text-dim);font-size:var(--re-support-size)"><svg class="re-icon" data-icon="circle-alert" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:3px"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><span>คำบ่งชี้ช่วยให้จำแนวคิดได้เร็ว แต่ไม่ได้รับประกันคำตอบ ต้องอ่านบริบทของโจทย์ทั้งข้อทุกครั้ง</span></p>

<div data-trap-group="lifecycle" style="margin-top:var(--space-xl)">
<h4 style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-sm)"><svg class="re-icon" data-icon="refresh-cw" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg><span>Identity Lifecycle · วงจรชีวิตตัวตน (5)</span></h4>
<details class="re-self-check" data-review-trap="T01" style="margin:0;padding:var(--space-sm) 0;border:0;border-top:1px solid var(--line);border-radius:0;background:none">
<summary style="font-weight:400;color:var(--text)">โจทย์ถามถึง “ยังไม่ได้กำหนดบทบาทและสิทธิ์ที่งานต้องใช้ ก่อนให้สิทธิ์เข้าถึง (Grant Access) ควรทำอะไร”</summary>
<p style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Define Roles and Responsibilities</span></p>
<p style="margin:0;color:var(--text-dim)">คำบ่งชี้สำคัญคือ "ยังไม่ได้กำหนด" ถ้าโจทย์บอกว่าบทบาทกำหนดไว้แล้วและกำลังสร้างบัญชี คำถามมักเลื่อนไปที่ขั้น Provisioning</p>
</details>
<details class="re-self-check" data-review-trap="T02" style="margin:0;padding:var(--space-sm) 0;border:0;border-top:1px solid var(--line);border-radius:0;background:none">
<summary style="font-weight:400;color:var(--text)">โจทย์ถามถึง “กระบวนการสร้างบัญชี กำหนดบทบาท และให้สิทธิ์เข้าถึงเริ่มต้น”</summary>
<p style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Provisioning</span></p>
<p style="margin:0;color:var(--text-dim)">ครอบคลุมทั้งการสร้างตัวตน ผูกบทบาท ให้สิทธิ์ และออกข้อมูลประจำตัวเริ่มต้น ไม่ใช่แค่การสร้างบัญชีอย่างเดียว</p>
</details>
<details class="re-self-check" data-review-trap="T03" style="margin:0;padding:var(--space-sm) 0;border:0;border-top:1px solid var(--line);border-radius:0;background:none">
<summary style="font-weight:400;color:var(--text)">โจทย์ถามถึง “สิทธิ์เก่าสะสมเพิ่มขึ้นเรื่อย ๆ เมื่อพนักงานเปลี่ยนบทบาทหรือย้ายฝ่าย”</summary>
<p style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Privilege Accumulation / Privilege Creep</span></p>
<p style="margin:0;color:var(--text-dim)">Privilege Creep ทำให้เกิด Excessive Permissions ได้ แต่ Excessive Permissions อาจเกิดจากการให้สิทธิ์เกินตั้งแต่ต้นด้วย สองคำนี้จึงซ้อนกันได้ ไม่ได้แยกขาดจากกัน</p>
</details>
<details class="re-self-check" data-review-trap="T04" style="margin:0;padding:var(--space-sm) 0;border:0;border-top:1px solid var(--line);border-radius:0;background:none">
<summary style="font-weight:400;color:var(--text)">โจทย์ถามถึง “บัญชีของพนักงานที่ลาออกไปแล้วแต่ยังค้างอยู่ในระบบ”</summary>
<p style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Orphaned Accounts</span></p>
<p style="margin:0;color:var(--text-dim)">ตัดสินจากการที่บัญชีไม่มีเจ้าของหรือผู้ใช้ที่ได้รับอนุญาตแล้ว ไม่ใช่จากการไม่ได้ใช้งานอย่างเดียว บัญชีที่ไม่มีการใช้งานนาน ๆ อาจยังมีเจ้าของที่ถูกต้องอยู่</p>
</details>
<details class="re-self-check" data-review-trap="T05" style="margin:0;padding:var(--space-sm) 0;border:0;border-top:1px solid var(--line);border-radius:0;background:none">
<summary style="font-weight:400;color:var(--text)">โจทย์ถามถึง “การเพิกถอนสิทธิ์พนักงานที่ลาออก ควรทำอย่างไรเป็นแนวปฏิบัติที่ดีที่สุด”</summary>
<p style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Disable Account (ไม่ใช่ Delete Account ทันที)</span></p>
<p style="margin:0;color:var(--text-dim)">เป็นแนวปฏิบัติทั่วไปเมื่อองค์กรต้องเก็บบัญชีไว้ตรวจสอบหรือโอนไฟล์ การลบอาจเหมาะเมื่อพ้นระยะเก็บรักษาตามนโยบาย และเซสชันหรือ Token ที่เปิดค้างอาจต้องเพิกถอนแยกต่างหาก</p>
</details>
</div>

<div data-trap-group="principles" style="margin-top:var(--space-xl)">
<h4 style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-sm)"><svg class="re-icon" data-icon="scale" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg><span>Security Principles · หลักการความมั่นคงปลอดภัย (3)</span></h4>
<details class="re-self-check" data-review-trap="T06" style="margin:0;padding:var(--space-sm) 0;border:0;border-top:1px solid var(--line);border-radius:0;background:none">
<summary style="font-weight:400;color:var(--text)">โจทย์ถามถึง “ผู้สร้างรายการไม่สามารถอนุมัติรายการของตนเองได้”</summary>
<p style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Segregation of Duties (SoD)</span></p>
<p style="margin:0;color:var(--text-dim)">คำบ่งชี้คือการห้ามอนุมัติงานของตนเอง ซึ่งเป็นกฎหลักของ SoD</p>
</details>
<details class="re-self-check" data-review-trap="T07" style="margin:0;padding:var(--space-sm) 0;border:0;border-top:1px solid var(--line);border-radius:0;background:none">
<summary style="font-weight:400;color:var(--text)">โจทย์ถามถึง “หนึ่งกระบวนการสำคัญต้องใช้คนมากกว่าหนึ่งคนรับผิดชอบ”</summary>
<p style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Segregation of Duties (SoD)</span></p>
<p style="margin:0;color:var(--text-dim)">SoD ลดความเสี่ยงการทุจริตและความผิดพลาด แต่ไม่ได้รับประกันว่าจะไม่เกิดการทุจริต เพราะหลายคนยังสมรู้ร่วมคิดกันได้ (Collusion)</p>
</details>
<details class="re-self-check" data-review-trap="T08" style="margin:0;padding:var(--space-sm) 0;border:0;border-top:1px solid var(--line);border-radius:0;background:none">
<summary style="font-weight:400;color:var(--text)">โจทย์ถามถึง “จำกัดสิทธิ์ให้มีเฉพาะเท่าที่จำเป็นต่องาน”</summary>
<p style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Principle of Least Privilege (PoLP)</span></p>
<p style="margin:0;color:var(--text-dim)">ผู้ใช้ยังต้องมีสิทธิ์เพียงพอให้ทำงานได้ หลักการนี้ไม่ได้หมายถึงการให้สิทธิ์น้อยจนทำงานไม่ได้</p>
</details>
</div>

<div data-trap-group="models" style="margin-top:var(--space-xl)">
<h4 style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-sm)"><svg class="re-icon" data-icon="layers" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg><span>Access Control Models · โมเดลการควบคุมการเข้าถึง (5)</span></h4>
<details class="re-self-check" data-review-trap="T09" style="margin:0;padding:var(--space-sm) 0;border:0;border-top:1px solid var(--line);border-radius:0;background:none">
<summary style="font-weight:400;color:var(--text)">โจทย์ถามถึง “เจ้าของไฟล์เป็นผู้ตัดสินใจกำหนดสิทธิ์การเข้าถึงด้วยตนเอง”</summary>
<p style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">DAC (Discretionary Access Control)</span></p>
<p style="margin:0;color:var(--text-dim)">เจ้าของใช้ดุลยพินิจได้ภายในขอบเขตที่ระบบและนโยบายองค์กรอนุญาต ไม่ใช่อำนาจไร้ขีดจำกัด และ ACL ถูกใช้ในหลายโมเดล ไม่ได้เป็นของ DAC เท่านั้น</p>
</details>
<details class="re-self-check" data-review-trap="T10" style="margin:0;padding:var(--space-sm) 0;border:0;border-top:1px solid var(--line);border-radius:0;background:none">
<summary style="font-weight:400;color:var(--text)">โจทย์ถามถึง “การควบคุมการเข้าถึงโดยใช้ Security Classification, Labels และ Clearance”</summary>
<p style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">MAC (Mandatory Access Control)</span></p>
<p style="margin:0;color:var(--text-dim)">Clearance ที่สูงพออย่างเดียวยังไม่พอ ต้องมี Need-to-Know และผ่านนโยบายที่เกี่ยวข้องด้วย</p>
</details>
<details class="re-self-check" data-review-trap="T11" style="margin:0;padding:var(--space-sm) 0;border:0;border-top:1px solid var(--line);border-radius:0;background:none">
<summary style="font-weight:400;color:var(--text)">โจทย์ถามถึง “การควบคุมที่ผู้ใช้หรือเจ้าของไฟล์ไม่มีสิทธิ์เปลี่ยนแปลงการตั้งค่าได้เอง”</summary>
<p style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">MAC (Mandatory Access Control)</span></p>
<p style="margin:0;color:var(--text-dim)">นโยบายส่วนกลางเป็นผู้บังคับใช้ป้ายกำกับและกฎ ผู้ใช้ทั่วไปจึงเปลี่ยนเองไม่ได้</p>
</details>
<details class="re-self-check" data-review-trap="T12" style="margin:0;padding:var(--space-sm) 0;border:0;border-top:1px solid var(--line);border-radius:0;background:none">
<summary style="font-weight:400;color:var(--text)">โจทย์ถามถึง “การให้สิทธิ์เข้าถึงตามหน้าที่การทำงาน (Job Function / Role)”</summary>
<p style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">RBAC (Role-Based Access Control)</span></p>
<p style="margin:0;color:var(--text-dim)">บทบาทคือชุดสิทธิ์ที่ผูกกับหน้าที่งาน ไม่ใช่ผู้อนุมัติคำขอ การอนุมัติยังเป็นหน้าที่ของคนหรือกระบวนการ</p>
</details>
<details class="re-self-check" data-review-trap="T13" style="margin:0;padding:var(--space-sm) 0;border:0;border-top:1px solid var(--line);border-radius:0;background:none">
<summary style="font-weight:400;color:var(--text)">โจทย์ถามถึง “การควบคุมการเข้าถึงที่ประเมินเวลา สถานที่ อุปกรณ์ และแผนกแบบไดนามิก”</summary>
<p style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">ABAC (Attribute-Based Access Control)</span></p>
<p style="margin:0;color:var(--text-dim)">นโยบาย ABAC ประเมินผู้ใช้ ทรัพยากร การกระทำที่ขอ และสภาพแวดล้อมร่วมกัน และใช้ร่วมกับ RBAC ในระบบเดียวกันได้</p>
</details>
</div>

<div data-trap-group="identity" style="margin-top:var(--space-xl)">
<h4 style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-sm)"><svg class="re-icon" data-icon="id-card" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6.17 15a3 3 0 0 1 5.66 0"/><path d="M16 10h2"/><path d="M16 14h2"/></svg><span>Digital Identity · ตัวตนดิจิทัล (1)</span></h4>
<details class="re-self-check" data-review-trap="T14" style="margin:0;padding:var(--space-sm) 0;border:0;border-top:1px solid var(--line);border-radius:0;background:none">
<summary style="font-weight:400;color:var(--text)">โจทย์ถามถึง “การตรวจสอบความมีอยู่จริงของบุคคลในโลกจริงก่อนออกรหัสดิจิทัล”</summary>
<p style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Identity Proofing (NIST SP 800-63A)</span></p>
<p style="margin:0;color:var(--text-dim)">ต่างจาก Authentication (SP 800-63B) ที่ยืนยันทุกครั้งที่เข้าใช้ว่าผู้ล็อกอินคือผู้ครอบครองข้อมูลประจำตัวที่ถูกต้อง</p>
</details>
</div>

<h3 id="topic-3-review-quickref" style="display:flex;align-items:center;gap:10px;margin-top:56px;padding-top:var(--space-lg);border-top:1px solid var(--line)"><svg class="re-icon" data-icon="list-checks" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/></svg><span>3. สรุปคำสำคัญบ่งชี้แนวคิด (Keyword-to-Concept Matrix)</span></h3>

<p style="margin-block:var(--space-sm) var(--space-md)">แต่ละแถวคือหนึ่งแนวคิด (Concept · แนวคิดสำคัญ) พร้อม 3 มิติ: Exam Trigger Keywords (คำบ่งชี้ในโจทย์ข้อสอบ), Core Purpose (วัตถุประสงค์หลัก) และ Practical Scenario Example (ตัวอย่างสถานการณ์จริง)</p>

<p style="display:flex;gap:10px;align-items:flex-start;margin:var(--space-sm) 0 0;color:var(--text-dim);font-size:var(--re-support-size)"><svg class="re-icon" data-icon="circle-alert" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:3px"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><span>คำบ่งชี้เป็นเพียงตัวช่วยจำ คำเดียวกันอาจปรากฏในโจทย์ที่ถามแนวคิดอื่นได้</span></p>

<div data-review-matrix style="margin-top:var(--space-lg)">
<div data-review-concept="Provisioning" style="padding:var(--space-md) 0;border-top:1px solid var(--line)">
<p style="margin:0 0 var(--space-xs)"><strong>Provisioning</strong></p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:var(--space-xs) var(--space-lg)">
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Keywords · คำบ่งชี้</span>"Create identity", "Grant required access", "Onboarding"</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Purpose · วัตถุประสงค์</span>จัดสรรตัวตนดิจิทัลและสิทธิ์เริ่มต้นทำงาน</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Example · ตัวอย่าง</span>พนักงานใหม่ได้รับการสร้าง AD User และมอบสิทธิ์ ERP</p>
</div>
</div>
<div data-review-concept="Deprovisioning" style="padding:var(--space-md) 0;border-top:1px solid var(--line)">
<p style="margin:0 0 var(--space-xs)"><strong>Deprovisioning</strong></p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:var(--space-xs) var(--space-lg)">
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Keywords · คำบ่งชี้</span>"Disable access", "Termination", "Contract ended"</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Purpose · วัตถุประสงค์</span>ระงับและเพิกถอนสิทธิ์เมื่อหมดความจำเป็น</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Example · ตัวอย่าง</span>ระงับบัญชี VPN และอีเมลทันทีที่พนักงานพ้นสภาพ</p>
</div>
</div>
<div data-review-concept="Periodic Review" style="padding:var(--space-md) 0;border-top:1px solid var(--line)">
<p style="margin:0 0 var(--space-xs)"><strong>Periodic Review</strong></p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:var(--space-xs) var(--space-lg)">
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Keywords · คำบ่งชี้</span>"Regular review", "Audit findings", "Verify permissions"</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Purpose · วัตถุประสงค์</span>ตรวจสอบความถูกต้องของสิทธิ์เป็นระยะ</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Example · ตัวอย่าง</span>ผู้จัดการตรวจสอบรายชื่อสิทธิ์ของทีมงานทุก 3 เดือน</p>
</div>
</div>
<div data-review-concept="Privilege Creep" style="padding:var(--space-md) 0;border-top:1px solid var(--line)">
<p style="margin:0 0 var(--space-xs)"><strong>Privilege Creep</strong></p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:var(--space-xs) var(--space-lg)">
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Keywords · คำบ่งชี้</span>"Role change", "Accumulated rights", "Mover event"</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Purpose · วัตถุประสงค์</span>ระบุสิทธิ์ตกค้างจากการย้ายแผนก</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Example · ตัวอย่าง</span>ย้ายจาก Finance ไป IT แต่ยังเปิดดูไฟล์การเงินได้</p>
</div>
</div>
<div data-review-concept="Least Privilege" style="padding:var(--space-md) 0;border-top:1px solid var(--line)">
<p style="margin:0 0 var(--space-xs)"><strong>Least Privilege</strong></p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:var(--space-xs) var(--space-lg)">
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Keywords · คำบ่งชี้</span>"Minimum necessary access", "Limit blast radius"</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Purpose · วัตถุประสงค์</span>จำกัดความเสียหายไม่ให้ลุกลามเมื่อบัญชีถูกแฮก</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Example · ตัวอย่าง</span>Helpdesk รีเซ็ตรหัสผ่านได้แต่ไม่มีสิทธิ์ Domain Admin</p>
</div>
</div>
<div data-review-concept="SoD" style="padding:var(--space-md) 0;border-top:1px solid var(--line)">
<p style="margin:0 0 var(--space-xs)"><strong>SoD</strong></p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:var(--space-xs) var(--space-lg)">
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Keywords · คำบ่งชี้</span>"Multiple people", "Creator cannot approve", "Prevent fraud"</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Purpose · วัตถุประสงค์</span>ลดความเสี่ยงการทุจริตและความผิดพลาดร้ายแรง</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Example · ตัวอย่าง</span>ผู้ขอซื้อสินค้าต้องไม่ใช่บุคคลเดียวกับผู้อนุมัติจ่ายเงิน</p>
</div>
</div>
<div data-review-concept="DAC" style="padding:var(--space-md) 0;border-top:1px solid var(--line)">
<p style="margin:0 0 var(--space-xs)"><strong>DAC</strong></p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:var(--space-xs) var(--space-lg)">
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Keywords · คำบ่งชี้</span>"Resource owner decides", "File creator", "NTFS/ACL"</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Purpose · วัตถุประสงค์</span>ให้เจ้าของข้อมูลกำหนดสิทธิ์ตามดุลยพินิจ ภายในขอบเขตที่ระบบและนโยบายอนุญาต</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Example · ตัวอย่าง</span>ผู้สร้างไฟล์กำหนดสิทธิ์ Read/Write ให้เพื่อนร่วมงาน</p>
</div>
</div>
<div data-review-concept="MAC" style="padding:var(--space-md) 0;border-top:1px solid var(--line)">
<p style="margin:0 0 var(--space-xs)"><strong>MAC</strong></p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:var(--space-xs) var(--space-lg)">
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Keywords · คำบ่งชี้</span>"Security labels", "Clearance", "Central authority"</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Purpose · วัตถุประสงค์</span>บังคับใช้นโยบายส่วนกลางเพื่อจำกัดการเปิดเผยข้อมูล</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Example · ตัวอย่าง</span>ระบบทหารตรวจ Clearance, Need-to-Know และนโยบายที่เกี่ยวข้องก่อนอนุญาตให้อ่านเอกสารลับ</p>
</div>
</div>
<div data-review-concept="RBAC" style="padding:var(--space-md) 0;border-top:1px solid var(--line)">
<p style="margin:0 0 var(--space-xs)"><strong>RBAC</strong></p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:var(--space-xs) var(--space-lg)">
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Keywords · คำบ่งชี้</span>"Predefined role", "Job function", "Scalability"</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Purpose · วัตถุประสงค์</span>บริหารสิทธิ์พนักงานจำนวนมากอย่างเป็นระบบ</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Example · ตัวอย่าง</span>พยาบาลทุกคนในแผนกได้รับสิทธิ์ดูเวชระเบียนเหมือนกัน</p>
</div>
</div>
<div data-review-concept="ABAC" style="padding:var(--space-md) 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)">
<p style="margin:0 0 var(--space-xs)"><strong>ABAC</strong></p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:var(--space-xs) var(--space-lg)">
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Keywords · คำบ่งชี้</span>"Attributes", "Environment", "Time/Device/Location"</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Purpose · วัตถุประสงค์</span>ควบคุมการเข้าถึงแบบละเอียดตามบริบท</p>
<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">Example · ตัวอย่าง</span>เข้าถึงข้อมูลการเงินได้เฉพาะเครื่องบริษัทในเวลาทำการ</p>
</div>
</div>
</div>

<h3 id="topic-3-review-practice" style="display:flex;align-items:center;gap:10px;margin-top:56px;padding-top:var(--space-lg);border-top:1px solid var(--line)"><svg class="re-icon" data-icon="clipboard-list" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue)"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg><span>4. สถานการณ์จำลองและแนวคิดการวิเคราะห์ (Review Scenarios)</span></h3>

<p style="margin-block:var(--space-sm) var(--space-md)">อ่านสถานการณ์และลองตอบก่อน แล้วเปิดดูคำตอบ เหตุผล และหลักฐานสำคัญในโจทย์</p>

<div data-review-scenario="01" style="margin-top:36px;padding-top:var(--space-lg);border-top:1px solid var(--line)">
<h4 style="margin:0 0 var(--space-sm)"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size);font-weight:400">Scenario 01</span>ทีมพัฒนาซอฟต์แวร์ชุดใหม่ก่อนเปิดสิทธิ์</h4>
<p style="margin:0 0 var(--space-md)"><strong>สถานการณ์:</strong> องค์กรกำลังเริ่มรับพนักงานใหม่จำนวนมากในสายงานพัฒนาซอฟต์แวร์ โดยยังไม่ได้กำหนดบทบาทและสิทธิ์ที่แต่ละงานต้องใช้ ผู้บริหารฝ่ายความมั่นคงปลอดภัยได้กำชับทีม IT Admin ว่าก่อนที่จะเริ่มทำการอนุมัติหรือมอบสิทธิ์การเข้าถึง (Grant Access) ให้กับระบบฐานข้อมูลและซอร์สโค้ดของบริษัท จะต้องดำเนินการขั้นตอนใดให้แล้วเสร็จอย่างเป็นทางการก่อน</p>
<p style="margin:0 0 var(--space-md)"><strong>คำถาม:</strong> ขั้นตอนสำคัญที่สุดที่องค์กรต้องดำเนินการให้ชัดเจนก่อนทำการให้สิทธิ์การเข้าถึง (Grant Access) แก่ผู้ใช้คืออะไร?</p>
<details class="re-self-check" style="margin:0">
<summary>ลองตอบก่อน แล้วเปิดดูคำตอบ</summary>
<p data-answer style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Define Roles and Responsibilities — กำหนดบทบาทและหน้าที่ความรับผิดชอบ</span></p>
<p style="margin:0 0 var(--space-md);color:var(--text-dim);font-size:var(--re-support-size)">หัวข้อแนวคิด: Roles Definition &amp; Access Prerequisite</p>
<p data-explanation style="margin:0 0 var(--space-md)"><strong>เหตุผล:</strong> ตามหลักการบริหารจัดการตัวตนและการเข้าถึง (IAM) องค์กรจะต้องทำการ "กำหนดบทบาทและหน้าที่ความรับผิดชอบ (Define Roles and Responsibilities)" ให้ชัดเจนก่อนจัดสรรสิทธิ์ในกรณีที่ยังไม่กำหนดไว้ เพื่อให้ทราบว่าหน้าที่งาน (Job Function) นั้นต้องการสิทธิ์ใดบ้างที่จำเป็นอย่างแท้จริง การให้สิทธิ์โดยไม่มีการกำหนดบทบาทล่วงหน้าจะนำไปสู่ปัญหาการให้สิทธิ์เกินจำเป็น (Excessive Permissions)</p>
<div data-evidence>
<p style="margin:0 0 var(--space-xs)"><strong>หลักฐานสำคัญในโจทย์</strong></p>
<ul style="margin:0">
<li>"ยังไม่ได้กำหนดบทบาทและสิทธิ์ที่แต่ละงานต้องใช้" คือเงื่อนไขที่ยังขาดอยู่</li>
<li>คำถามถามถึงสิ่งที่ต้องทำ "ก่อน" Grant Access ไม่ใช่ขั้นการสร้างบัญชี</li>
</ul>
</div>
</details>
</div>

<div data-review-scenario="02" style="margin-top:36px;padding-top:var(--space-lg);border-top:1px solid var(--line)">
<h4 style="margin:0 0 var(--space-sm)"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size);font-weight:400">Scenario 02</span>พนักงานใหม่ฝ่ายการเงินวันแรก</h4>
<p style="margin:0 0 var(--space-md)"><strong>สถานการณ์:</strong> มีพนักงานใหม่เพิ่งเริ่มงานในแผนกการเงิน ฝ่ายบุคคลได้ส่งเอกสารส่งมอบงานให้ทีม IT เพื่อสร้างบัญชีผู้ใช้งานใหม่ กำหนดรหัสประจำตัวเฉพาะ (Unique ID) ผูกสิทธิ์ตามบทบาท Finance Staff มอบสิทธิ์เข้าถึงโฟลเดอร์งบประมาณ และออกบัตร Smart Card พร้อมรหัสผ่านเริ่มต้นสำหรับการยืนยันตัวตน</p>
<p style="margin:0 0 var(--space-md)"><strong>คำถาม:</strong> กระบวนการสร้างตัวตน มอบหมายบทบาท สิทธิ์ และการออกข้อมูลประจำตัวสำหรับเข้าใช้งานระบบทั้งหมดนี้ เรียกว่าอะไร?</p>
<details class="re-self-check" style="margin:0">
<summary>ลองตอบก่อน แล้วเปิดดูคำตอบ</summary>
<p data-answer style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Provisioning — การจัดสรรสิทธิ์และตัวตน</span></p>
<p style="margin:0 0 var(--space-md);color:var(--text-dim);font-size:var(--re-support-size)">หัวข้อแนวคิด: Identity Provisioning</p>
<p data-explanation style="margin:0 0 var(--space-md)"><strong>เหตุผล:</strong> Provisioning คือกระบวนการเตรียมและจัดสรรทรัพยากรตัวตน (Identity Lifecycle Management) ซึ่งครอบคลุมตั้งแต่การสร้าง User Account, การกำหนด Unique Identity, การผูก Roles, การให้ Permissions, การเปิดสิทธิ์เข้าถึง Applications ตลอดจนการออก Authentication Credentials เพื่อให้ผู้ใช้สามารถเริ่มต้นทำงานได้</p>
<div data-evidence>
<p style="margin:0 0 var(--space-xs)"><strong>หลักฐานสำคัญในโจทย์</strong></p>
<ul style="margin:0">
<li>สร้างบัญชีใหม่และกำหนด Unique ID</li>
<li>ผูกบทบาท Finance Staff และให้สิทธิ์โฟลเดอร์งบประมาณ</li>
<li>ออก Smart Card และรหัสผ่านเริ่มต้น ซึ่งเป็นข้อมูลประจำตัวเริ่มต้น</li>
</ul>
</div>
</details>
</div>

<div data-review-scenario="03" style="margin-top:36px;padding-top:var(--space-lg);border-top:1px solid var(--line)">
<h4 style="margin:0 0 var(--space-sm)"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size);font-weight:400">Scenario 03</span>ย้ายจากฝ่ายบริการลูกค้าไปฝ่ายการตลาด</h4>
<p style="margin:0 0 var(--space-md)"><strong>สถานการณ์:</strong> พนักงานคนหนึ่งเคยทำงานในฝ่ายบริการลูกค้า (Customer Support) และได้รับสิทธิ์เข้าถึงข้อมูลประวัติการซื้อของลูกค้า ต่อมาได้รับการเลื่อนตำแหน่งและย้ายไปอยู่ฝ่ายการตลาด (Marketing) แม้จะได้รับสิทธิ์ใหม่สำหรับงานการตลาดแล้ว แต่ทีม IT ไม่ได้เพิกถอนสิทธิ์เก่าของฝ่ายบริการลูกค้าออก ทำให้พนักงานรายนี้สามารถเข้าถึงข้อมูลของทั้งสองฝ่ายได้พร้อมกัน</p>
<p style="margin:0 0 var(--space-md)"><strong>คำถาม:</strong> ปัญหาสิทธิ์ที่เกิดขึ้นในสถานการณ์นี้เรียกว่าอะไร?</p>
<details class="re-self-check" style="margin:0">
<summary>ลองตอบก่อน แล้วเปิดดูคำตอบ</summary>
<p data-answer style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Privilege Accumulation / Privilege Creep — การสะสมสิทธิ์เกินจำเป็น</span></p>
<p style="margin:0 0 var(--space-md);color:var(--text-dim);font-size:var(--re-support-size)">หัวข้อแนวคิด: Privilege Accumulation / Creep</p>
<p data-explanation style="margin:0 0 var(--space-md)"><strong>เหตุผล:</strong> Privilege Accumulation หรือ Privilege Creep เกิดขึ้นเมื่อพนักงานเปลี่ยนบทบาท หน้าที่ หรือย้ายแผนก (Mover event) แล้วได้รับสิทธิ์ใหม่เพิ่มเข้ามา แต่สิทธิ์เดิมที่ไม่จำเป็นต่องานปัจจุบันไม่ถูกเพิกถอนออกไป ส่งผลให้สิทธิ์การเข้าถึงพอกพูนขึ้นเรื่อย ๆ จนละเมิดหลักการสิทธิ์ขั้นต่ำที่จำเป็น (Least Privilege)</p>
<div data-evidence>
<p style="margin:0 0 var(--space-xs)"><strong>หลักฐานสำคัญในโจทย์</strong></p>
<ul style="margin:0">
<li>มีการย้ายฝ่าย (Mover event) จาก Customer Support ไป Marketing</li>
<li>ได้สิทธิ์ใหม่ แต่สิทธิ์เก่าไม่ถูกเพิกถอน</li>
<li>ผลคือเข้าถึงข้อมูลของทั้งสองฝ่ายพร้อมกัน</li>
</ul>
</div>
</details>
</div>

<div data-review-scenario="04" style="margin-top:36px;padding-top:var(--space-lg);border-top:1px solid var(--line)">
<h4 style="margin:0 0 var(--space-sm)"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size);font-weight:400">Scenario 04</span>นโยบายขั้นตอนสั่งซื้อและจ่ายเงิน</h4>
<p style="margin:0 0 var(--space-md)"><strong>สถานการณ์:</strong> บริษัทกำหนดนโยบายทางการเงินว่า พนักงานผู้ทำหน้าที่กรอกข้อมูลคำขอสั่งซื้อสินค้า (Purchase Requisition) จะต้องไม่ใช่บุคคลเดียวกับผู้มีอำนาจกดอนุมัติการสั่งซื้อ (Payment Approval) และการกระทบยอดทางบัญชี (Reconciliation) จะต้องทำโดยเจ้าหน้าที่อีกคนหนึ่ง</p>
<p style="margin:0 0 var(--space-md)"><strong>คำถาม:</strong> นโยบายในสถานการณ์นี้สอดคล้องกับหลักการใดมากที่สุด?</p>
<details class="re-self-check" style="margin:0">
<summary>ลองตอบก่อน แล้วเปิดดูคำตอบ</summary>
<p data-answer style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Segregation of Duties (SoD) — การแบ่งแยกหน้าที่ความรับผิดชอบ</span></p>
<p style="margin:0 0 var(--space-md);color:var(--text-dim);font-size:var(--re-support-size)">หัวข้อแนวคิด: Segregation of Duties (SoD)</p>
<p data-explanation style="margin:0 0 var(--space-md)"><strong>เหตุผล:</strong> Segregation of Duties (SoD) หรือ Separation of Duties มีหลักการสำคัญคือ การแบ่งขั้นตอนการทำงานที่สำคัญ (Critical Tasks) ออกเป็นส่วน ๆ และมอบหมายให้ผู้ปฏิบัติงานมากกว่าหนึ่งคน (Multiple People) เพื่อลดความเสี่ยงการทุจริต (Fraud) ความผิดพลาด (Errors) และการกระทำโดยไม่ได้รับอนุญาต โดยกฎทองคือ "ผู้สร้างรายการต้องไม่สามารถอนุมัติรายการของตนเองได้" ทั้งนี้ SoD ลดความเสี่ยงได้มาก แต่ไม่ได้รับประกันว่าจะไม่มีการทุจริต หากหลายคนสมรู้ร่วมคิดกัน</p>
<div data-evidence>
<p style="margin:0 0 var(--space-xs)"><strong>หลักฐานสำคัญในโจทย์</strong></p>
<ul style="margin:0">
<li>ผู้กรอกคำขอสั่งซื้อต้องไม่ใช่ผู้อนุมัติ</li>
<li>การกระทบยอดทำโดยเจ้าหน้าที่อีกคน</li>
<li>ไม่มีใครทำกระบวนการสำคัญได้ครบตั้งแต่ต้นจนจบคนเดียว</li>
</ul>
</div>
</details>
</div>

<div data-review-scenario="05" style="margin-top:36px;padding-top:var(--space-lg);border-top:1px solid var(--line)">
<h4 style="margin:0 0 var(--space-sm)"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size);font-weight:400">Scenario 05</span>ขอบเขตงานของทีม Helpdesk</h4>
<p style="margin:0 0 var(--space-md)"><strong>สถานการณ์:</strong> ผู้บริหารระบบเครือข่ายตั้งค่านโยบายความปลอดภัยให้เจ้าหน้าที่ฝ่ายสนับสนุนด้านเทคนิค (Helpdesk) สามารถทำได้เพียงแค่การรีเซ็ตรหัสผ่านของผู้ใช้ทั่วไปเท่านั้น โดยไม่สามารถเข้าถึงฐานข้อมูลเงินเดือน ไม่สามารถแก้ไขไฟล์คอนฟิกูเรชันของไฟร์วอลล์ และไม่ได้รับสิทธิ์ Domain Admin</p>
<p style="margin:0 0 var(--space-md)"><strong>คำถาม:</strong> การกำหนดขอบเขตสิทธิ์ในสถานการณ์นี้สอดคล้องกับหลักการใดมากที่สุด?</p>
<details class="re-self-check" style="margin:0">
<summary>ลองตอบก่อน แล้วเปิดดูคำตอบ</summary>
<p data-answer style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Principle of Least Privilege (PoLP) — หลักการให้สิทธิ์ขั้นต่ำที่จำเป็น</span></p>
<p style="margin:0 0 var(--space-md);color:var(--text-dim);font-size:var(--re-support-size)">หัวข้อแนวคิด: Principle of Least Privilege (PoLP)</p>
<p data-explanation style="margin:0 0 var(--space-md)"><strong>เหตุผล:</strong> Principle of Least Privilege (PoLP) คือหลักการความมั่นคงปลอดภัยพื้นฐานที่กำหนดให้ผู้ใช้ ระบบ หรือกระบวนการ ได้รับสิทธิ์ในการเข้าถึงและทำงานเฉพาะเท่าที่จำเป็นอย่างแท้จริงต่อการทำหน้าที่ของตนเท่านั้น (Minimum Necessary Access) เพื่อลดผลกระทบหากบัญชีดังกล่าวถูกแฮกหรือถูกนำไปใช้ในทางที่ผิด สิทธิ์ที่เหลืออยู่ยังต้องเพียงพอให้ Helpdesk รีเซ็ตรหัสผ่านได้จริง</p>
<div data-evidence>
<p style="margin:0 0 var(--space-xs)"><strong>หลักฐานสำคัญในโจทย์</strong></p>
<ul style="margin:0">
<li>งานของ Helpdesk คือรีเซ็ตรหัสผ่านผู้ใช้ทั่วไป และยังทำได้</li>
<li>ไม่มีสิทธิ์ฐานข้อมูลเงินเดือน คอนฟิกไฟร์วอลล์ และ Domain Admin ซึ่งเกินงาน</li>
<li>เป็นการจำกัดสิทธิ์ของคนกลุ่มเดียว ไม่ใช่การแบ่งขั้นตอนงานให้หลายคน</li>
</ul>
</div>
</details>
</div>

<div data-review-scenario="06" style="margin-top:36px;padding-top:var(--space-lg);border-top:1px solid var(--line)">
<h4 style="margin:0 0 var(--space-sm)"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size);font-weight:400">Scenario 06</span>เอกสารผลการทดลองของนักวิจัย R&amp;D</h4>
<p style="margin:0 0 var(--space-md)"><strong>สถานการณ์:</strong> นักวิจัยในแผนก R&amp;D ได้สร้างเอกสารผลการทดลองลับขึ้นมาบนระบบแชร์ไฟล์ของแผนก ในฐานะผู้สร้างไฟล์ เธอจึงสามารถเปิดการตั้งค่าของไฟล์และเลือกกำหนดได้ด้วยตนเองว่าจะอนุญาตให้เพื่อนร่วมทีมคนใดอ่านได้ (Read) ใครแก้ไขได้ (Write) และใครที่ไม่ได้รับอนุญาตให้เข้าถึง</p>
<p style="margin:0 0 var(--space-md)"><strong>คำถาม:</strong> หลักการหรือโมเดลใดอธิบายการควบคุมในสถานการณ์นี้ได้ดีที่สุด?</p>
<details class="re-self-check" style="margin:0">
<summary>ลองตอบก่อน แล้วเปิดดูคำตอบ</summary>
<p data-answer style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Discretionary Access Control (DAC) — การควบคุมการเข้าถึงตามดุลยพินิจของเจ้าของ</span></p>
<p style="margin:0 0 var(--space-md);color:var(--text-dim);font-size:var(--re-support-size)">หัวข้อแนวคิด: Discretionary Access Control (DAC)</p>
<p data-explanation style="margin:0 0 var(--space-md)"><strong>เหตุผล:</strong> ในโมเดล Discretionary Access Control (DAC) ผู้เป็นเจ้าของข้อมูลหรือทรัพยากร (Resource Owner) มีดุลยพินิจในการกำหนดและเปลี่ยนแปลงสิทธิ์การเข้าถึงทรัพยากรนั้น ๆ ภายในขอบเขตที่ระบบและนโยบายองค์กรอนุญาต (เช่น สิทธิ์ NTFS หรือ Unix File Permissions) ข้อดีคือมีความยืดหยุ่นสูง แต่ข้อเสียคือเจ้าของอาจเผลอให้สิทธิ์ที่หละหลวมจนเกิดความเสี่ยงด้านความปลอดภัย</p>
<div data-evidence>
<p style="margin:0 0 var(--space-xs)"><strong>หลักฐานสำคัญในโจทย์</strong></p>
<ul style="margin:0">
<li>ผู้สร้างไฟล์เป็นผู้เลือกเองว่าใครอ่าน ใครแก้ไข และใครเข้าไม่ได้</li>
<li>การตัดสินใจอยู่ที่เจ้าของ ไม่ใช่ป้ายกำกับจากนโยบายส่วนกลาง</li>
</ul>
</div>
</details>
</div>

<div data-review-scenario="07" style="margin-top:36px;padding-top:var(--space-lg);border-top:1px solid var(--line)">
<h4 style="margin:0 0 var(--space-sm)"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size);font-weight:400">Scenario 07</span>เอกสารชั้นความลับในหน่วยงานความมั่นคง</h4>
<p style="margin:0 0 var(--space-md)"><strong>สถานการณ์:</strong> ในระบบสารสนเทศของหน่วยงานความมั่นคง เอกสารทุกฉบับจะถูกระบบตีตรากำกับระดับชั้นความลับอย่างเข้มงวด เช่น Confidential, Secret หรือ Top Secret ผู้ใช้งานจะสามารถเปิดอ่านเอกสารได้ก็ต่อเมื่อระดับความไว้วางใจหรือระดับการตรวจสอบประวัติ (Security Clearance) ของผู้ใช้นั้นมีระดับเท่ากับหรือสูงกว่าระดับชั้นความลับของเอกสาร และต้องมี Need-to-Know พร้อมผ่านนโยบายที่เกี่ยวข้องด้วย โดยผู้ใช้ไม่มีสิทธิ์เปลี่ยนแปลงป้ายกำกับของเอกสารด้วยตนเอง</p>
<p style="margin:0 0 var(--space-md)"><strong>คำถาม:</strong> หลักการหรือโมเดลใดอธิบายการควบคุมในสถานการณ์นี้ได้ดีที่สุด?</p>
<details class="re-self-check" style="margin:0">
<summary>ลองตอบก่อน แล้วเปิดดูคำตอบ</summary>
<p data-answer style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Mandatory Access Control (MAC) — การควบคุมการเข้าถึงแบบบังคับ</span></p>
<p style="margin:0 0 var(--space-md);color:var(--text-dim);font-size:var(--re-support-size)">หัวข้อแนวคิด: Mandatory Access Control (MAC)</p>
<p data-explanation style="margin:0 0 var(--space-md)"><strong>เหตุผล:</strong> Mandatory Access Control (MAC) เป็นโมเดลการควบคุมที่บังคับใช้นโยบายส่วนกลาง โดยอำนาจการตัดสินใจไม่ได้อยู่ที่ผู้ใช้หรือเจ้าของไฟล์ แต่อยู่ที่นโยบายของระบบส่วนกลาง (Central Authority) การเข้าถึงถูกควบคุมผ่านการเปรียบเทียบระหว่าง Security Label ของวัตถุ (Object) กับ Security Clearance ของผู้ใช้ (Subject) ร่วมกับ Need-to-Know และนโยบายที่เกี่ยวข้อง Clearance ที่สูงพออย่างเดียวจึงยังไม่พอ นิยมใช้ในองค์กรทางทหารและหน่วยงานรัฐบาลระดับสูง</p>
<div data-evidence>
<p style="margin:0 0 var(--space-xs)"><strong>หลักฐานสำคัญในโจทย์</strong></p>
<ul style="margin:0">
<li>เอกสารมีป้ายชั้นความลับที่ระบบกำหนด</li>
<li>ต้องมี Clearance เท่ากับหรือสูงกว่า และมี Need-to-Know พร้อมผ่านนโยบาย</li>
<li>ผู้ใช้เปลี่ยนป้ายกำกับเองไม่ได้</li>
</ul>
</div>
</details>
</div>

<div data-review-scenario="08" style="margin-top:36px;padding-top:var(--space-lg);border-top:1px solid var(--line)">
<h4 style="margin:0 0 var(--space-sm)"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size);font-weight:400">Scenario 08</span>กลุ่มสิทธิ์ในระบบเวชระเบียน</h4>
<p style="margin:0 0 var(--space-md)"><strong>สถานการณ์:</strong> โรงพยาบาลแห่งหนึ่งกำหนดกลุ่มสิทธิ์การใช้งานระบบเวชระเบียนอิเล็กทรอนิกส์ไว้ล่วงหน้า เช่น บทบาท "พยาบาลประจำตึก" สามารถดูประวัติคนไข้และบันทึกสัญญาณชีพได้, บทบาท "แพทย์เจ้าของไข้" สามารถสั่งยาได้, และบทบาท "เจ้าหน้าที่การเงิน" ดูได้เฉพาะข้อมูลค่ารักษาพยาบาล เมื่อมีพยาบาลใหม่เข้ามาทำงาน IT เพียงแค่กำหนดให้ผู้ใช้อยู่ในกลุ่มบทบาทพยาบาล ก็จะได้รับสิทธิ์ทั้งหมดที่พยาบาลพึงมีทันที</p>
<p style="margin:0 0 var(--space-md)"><strong>คำถาม:</strong> หลักการหรือโมเดลใดอธิบายการควบคุมในสถานการณ์นี้ได้ดีที่สุด?</p>
<details class="re-self-check" style="margin:0">
<summary>ลองตอบก่อน แล้วเปิดดูคำตอบ</summary>
<p data-answer style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Role-Based Access Control (RBAC) — การควบคุมการเข้าถึงตามบทบาทหน้าที่</span></p>
<p style="margin:0 0 var(--space-md);color:var(--text-dim);font-size:var(--re-support-size)">หัวข้อแนวคิด: Role-Based Access Control (RBAC)</p>
<p data-explanation style="margin:0 0 var(--space-md)"><strong>เหตุผล:</strong> Role-Based Access Control (RBAC) คือโมเดลที่ผูกสิทธิ์ (Permissions) ไว้กับบทบาทหน้าที่ (Roles) ภายในองค์กร จากนั้นจึงมอบหมายบทบาทนั้นให้กับผู้ใช้งาน โมเดลนี้ช่วยให้การบริหารจัดการสิทธิ์ทำได้ง่าย รวดเร็ว และรองรับการขยายตัวขององค์กร (Scalability) ได้เป็นอย่างดีเมื่อเทียบกับการให้สิทธิ์รายบุคคล</p>
<div data-evidence>
<p style="margin:0 0 var(--space-xs)"><strong>หลักฐานสำคัญในโจทย์</strong></p>
<ul style="margin:0">
<li>สิทธิ์ถูกกำหนดไว้ล่วงหน้ากับบทบาท เช่น พยาบาลประจำตึก แพทย์เจ้าของไข้ เจ้าหน้าที่การเงิน</li>
<li>พยาบาลใหม่ได้สิทธิ์ครบเพียงแค่ถูกใส่ในบทบาท</li>
</ul>
</div>
</details>
</div>

<div data-review-scenario="09" style="margin-top:36px;padding-top:var(--space-lg);border-top:1px solid var(--line)">
<h4 style="margin:0 0 var(--space-sm)"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size);font-weight:400">Scenario 09</span>เงื่อนไขระบบโอนเงินข้ามประเทศ</h4>
<p style="margin:0 0 var(--space-md)"><strong>สถานการณ์:</strong> บริษัทด้านการเงินแห่งหนึ่งกำหนดเงื่อนไขการเข้าถึงระบบโอนเงินข้ามประเทศไว้ว่า: ผู้ใช้จะต้องมีตำแหน่งเป็น "ผู้จัดการฝ่ายการเงิน", เข้าถึงผ่าน "คอมพิวเตอร์แล็ปท็อปของบริษัทที่มีการเข้ารหัสฮาร์ดดิสก์และต่อผ่านเครือข่ายสำนักงานเท่านั้น", และต้องทำรายการโอนเงิน "ในวันจันทร์-ศุกร์ ระหว่างเวลา 08:30 - 17:00 น." เท่านั้น หากอยู่นอกเงื่อนไขเหล่านี้ระบบจะปฏิเสธการเข้าถึงทันที</p>
<p style="margin:0 0 var(--space-md)"><strong>คำถาม:</strong> หลักการหรือโมเดลใดอธิบายการควบคุมในสถานการณ์นี้ได้ดีที่สุด?</p>
<details class="re-self-check" style="margin:0">
<summary>ลองตอบก่อน แล้วเปิดดูคำตอบ</summary>
<p data-answer style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Attribute-Based Access Control (ABAC) — การควบคุมการเข้าถึงตามคุณลักษณะและบริบท</span></p>
<p style="margin:0 0 var(--space-md);color:var(--text-dim);font-size:var(--re-support-size)">หัวข้อแนวคิด: Attribute-Based Access Control (ABAC)</p>
<p data-explanation style="margin:0 0 var(--space-md)"><strong>เหตุผล:</strong> Attribute-Based Access Control (ABAC) เป็นโมเดลการควบคุมขั้นสูงที่ประเมินคุณลักษณะ (Attributes) หลากหลายมิติอย่างยืดหยุ่นและละเอียด (Fine-grained) ได้แก่ Subject (ผู้ใช้), Object/Resource (ข้อมูล), Action (การกระทำ) และ Environment (เวลา, พิกัดสถานที่, ประเภทอุปกรณ์, สถานะความปลอดภัย) เพื่อตัดสินใจอนุญาตหรือปฏิเสธแบบเรียลไทม์ ทุกเงื่อนไขต้องผ่านครบสำหรับคำขอนั้น และในองค์กรจริงอาจใช้ร่วมกับ RBAC ได้</p>
<div data-evidence>
<p style="margin:0 0 var(--space-xs)"><strong>หลักฐานสำคัญในโจทย์</strong></p>
<ul style="margin:0">
<li>ผู้จัดการฝ่ายการเงิน → Subject Attribute</li>
<li>แล็ปท็อปของบริษัทที่เข้ารหัสฮาร์ดดิสก์ และต่อผ่านเครือข่ายสำนักงาน → Device &amp; Location Attributes</li>
<li>การโอนเงินข้ามประเทศ → Requested Action</li>
<li>จันทร์-ศุกร์ 08:30 - 17:00 น. → Environmental Attributes</li>
</ul>
</div>
</details>
</div>

<div data-review-scenario="10" style="margin-top:36px;padding-top:var(--space-lg);border-top:1px solid var(--line)">
<h4 style="margin:0 0 var(--space-sm)"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size);font-weight:400">Scenario 10</span>วันสุดท้ายของพนักงานฝ่ายขาย</h4>
<p style="margin:0 0 var(--space-md)"><strong>สถานการณ์:</strong> ตามนโยบายองค์กรต้องเก็บบัญชีที่ปิดใช้งานเพื่อการตรวจสอบและการโอนความเป็นเจ้าของไฟล์ พนักงานฝ่ายขายได้ยื่นใบลาออกและทำงานวันสุดท้ายเสร็จสิ้น ทีม IT ได้รับแจ้งคำสั่งจึงทำการระงับการใช้งานบัญชี (Disable Account), เพิกถอนสิทธิ์การเข้าถึง VPN, อีเมล และระบบ CRM ทั้งหมดทันที แต่ไม่ได้ทำการลบชื่อบัญชีและประวัติการทำรายการทิ้งไปจากฐานข้อมูล Active Directory เพื่อเก็บไว้ใช้ในการตรวจสอบย้อนหลัง (Audit Trail)</p>
<p style="margin:0 0 var(--space-md)"><strong>คำถาม:</strong> ควรเรียกกระบวนการนี้ว่าอะไร และควรเลือก Disable หรือ Delete เพราะเหตุใด?</p>
<details class="re-self-check" style="margin:0">
<summary>ลองตอบก่อน แล้วเปิดดูคำตอบ</summary>
<p data-answer style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Deprovisioning — การเพิกถอนสิทธิ์ โดยเลือก Disable เพื่อคงบัญชีไว้รองรับการตรวจสอบย้อนหลัง (Audit Trail) ตามนโยบาย</span></p>
<p style="margin:0 0 var(--space-md);color:var(--text-dim);font-size:var(--re-support-size)">หัวข้อแนวคิด: Identity Deprovisioning &amp; Account Retention</p>
<p data-explanation style="margin:0 0 var(--space-md)"><strong>เหตุผล:</strong> Deprovisioning คือการเพิกถอนหรือระงับสิทธิ์ทั้งหมดเมื่อหมดความจำเป็น (เช่น ลาออก ถูกเลิกจ้าง หรือหมดสัญญาจ้าง) และตามนโยบายการเก็บรักษาขององค์กรในสถานการณ์นี้ ไม่ควรลบบัญชีผู้ใช้ทิ้งทันที (Delete) แต่ควรระงับการใช้งาน (Disable) เพื่อคงประวัติการทำงานและบัญชีไว้ให้เชื่อมโยงกับบันทึกการตรวจสอบย้อนหลัง (Audit Logs) และป้องกันการสูญหายของความเป็นเจ้าของไฟล์ในระบบ การคงบัญชีไว้อย่างเดียวไม่ได้รับประกันว่า Audit Logs จะถูกเก็บ การเก็บ Log ขึ้นอยู่กับนโยบายการเก็บรักษาและการตั้งค่าของระบบ</p>
<div data-evidence>
<p style="margin:0 0 var(--space-xs)"><strong>หลักฐานสำคัญในโจทย์</strong></p>
<ul style="margin:0">
<li>นโยบายองค์กรกำหนดให้เก็บบัญชีที่ปิดใช้งานไว้เพื่อการตรวจสอบและโอนไฟล์</li>
<li>พนักงานพ้นสภาพ จึงระงับบัญชีและเพิกถอน VPN อีเมล และ CRM ทันที</li>
<li>ไม่ลบบัญชีและประวัติรายการ เพื่อใช้ตรวจสอบย้อนหลัง</li>
</ul>
</div>
</details>
</div>

<div data-review-scenario="11" style="margin-top:36px;padding-top:var(--space-lg);border-top:1px solid var(--line)">
<h4 style="margin:0 0 var(--space-sm)"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size);font-weight:400">Scenario 11</span>ผลตรวจบัญชี ERP ประจำไตรมาส</h4>
<p style="margin:0 0 var(--space-md)"><strong>สถานการณ์:</strong> ในการตรวจสอบความมั่นคงปลอดภัยประจำไตรมาส ผู้ตรวจสอบภายในพบว่ามีบัญชีผู้ใช้งานระบบ ERP จำนวน 8 บัญชีที่ยังคงเปิดใช้งานอยู่ ทั้งที่สัญญาจ้างของพนักงานภายนอก (Contractors) ที่เป็นเจ้าของบัญชีเหล่านั้นได้สิ้นสุดลงไปแล้วเมื่อ 3 เดือนก่อน</p>
<p style="margin:0 0 var(--space-md)"><strong>คำถาม:</strong> บัญชีผู้ใช้ที่ผู้ถือครองพ้นสภาพไปแล้วแต่ยังคงค้างอยู่ในระบบนี้เรียกว่าอะไร และกระบวนการใดที่ช่วยตรวจพบปัญหานี้ได้อย่างสม่ำเสมอ?</p>
<details class="re-self-check" style="margin:0">
<summary>ลองตอบก่อน แล้วเปิดดูคำตอบ</summary>
<p data-answer style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Orphaned Accounts (บัญชีไร้เจ้าของ) ตรวจพบผ่าน Periodic Access Review (การทบทวนสิทธิ์เป็นระยะ)</span></p>
<p style="margin:0 0 var(--space-md);color:var(--text-dim);font-size:var(--re-support-size)">หัวข้อแนวคิด: Periodic Access Review &amp; Orphaned Accounts</p>
<p data-explanation style="margin:0 0 var(--space-md)"><strong>เหตุผล:</strong> บัญชีที่ยังคงเปิดใช้งานค้างอยู่โดยไม่มีผู้รับผิดชอบหรือผู้ใช้งานจริงที่ได้รับอนุญาตหลงเหลืออยู่ เรียกว่า "Orphaned Accounts" ซึ่งมักเกิดจากกระบวนการ Deprovisioning ที่บกพร่อง การทำ "Periodic Access Review" หรือการตรวจสอบทบทวนสิทธิ์ของผู้ใช้งานในระบบอย่างสม่ำเสมอ เป็นมาตรการสำคัญในการค้นพบบัญชีเหล่านี้ จากนั้นจึงต้องดำเนินการแก้ไข เช่น ระงับหรือลบตามนโยบาย เพื่อลดความเสี่ยงจากการถูกนำไปใช้ในทางมิชอบ การทบทวนช่วยค้นพบ ส่วนการแก้ไขเป็นอีกขั้นหนึ่ง</p>
<div data-evidence>
<p style="margin:0 0 var(--space-xs)"><strong>หลักฐานสำคัญในโจทย์</strong></p>
<ul style="margin:0">
<li>พบ 8 บัญชี ERP ที่ยังเปิดใช้งาน</li>
<li>สัญญาของ Contractors ที่เป็นเจ้าของบัญชีสิ้นสุดไปแล้ว 3 เดือน จึงไม่มีผู้ใช้ที่ได้รับอนุญาตแล้ว</li>
<li>พบระหว่างการตรวจสอบประจำไตรมาส ซึ่งเป็นการทบทวนตามรอบ</li>
</ul>
</div>
</details>
</div>

<div data-review-scenario="12" style="margin-top:36px;padding-top:var(--space-lg);border-top:1px solid var(--line)">
<h4 style="margin:0 0 var(--space-sm)"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size);font-weight:400">Scenario 12</span>สมัครใช้พอร์ทัลบริการภาครัฐ</h4>
<p style="margin:0 0 var(--space-md)"><strong>สถานการณ์:</strong> ประชาชนต้องการสมัครใช้งานแอปพลิเคชันพอร์ทัลบริการภาครัฐ ในขั้นตอนแรก ผู้สมัครจะต้องเดินทางไปแสดงตนที่จุดบริการพร้อมแสดงบัตรประชาชนตัวจริงและสแกนใบหน้าเพื่อยืนยันว่าตนเองคือบุคคลที่มีตัวตนอยู่จริงตามกฎหมาย จากนั้นจึงได้รับสิทธิ์ให้ตั้งชื่อบัญชีและรหัสผ่านสำหรับการเข้าสู่ระบบในครั้งต่อไปจากที่บ้าน</p>
<p style="margin:0 0 var(--space-md)"><strong>คำถาม:</strong> ขั้นตอนการตรวจสอบเอกสารและอัตลักษณ์บุคคลในโลกจริงก่อนการออกบัตรประจำตัวดิจิทัลนี้ สอดคล้องกับฟังก์ชันใดของ NIST SP 800-63?</p>
<details class="re-self-check" style="margin:0">
<summary>ลองตอบก่อน แล้วเปิดดูคำตอบ</summary>
<p data-answer style="margin:0 0 var(--space-xs)"><span class="re-status" style="border-color:var(--re-viz-blue)">Identity Proofing &amp; Enrollment (NIST SP 800-63A) — การพิสูจน์ตัวตนในโลกจริง</span></p>
<p style="margin:0 0 var(--space-md);color:var(--text-dim);font-size:var(--re-support-size)">หัวข้อแนวคิด: NIST SP 800-63: Identity Proofing vs Authentication</p>
<p data-explanation style="margin:0 0 var(--space-md)"><strong>เหตุผล:</strong> ตามมาตรฐาน NIST SP 800-63 ฟังก์ชัน "Identity Proofing" (SP 800-63A) คือกระบวนการตรวจสอบความมีอยู่จริงและความถูกต้องของตัวตนบุคคลในโลกจริง (Real-world Identity Verification) ก่อนการออกข้อมูลประจำตัวดิจิทัล ในขณะที่ "Authentication" (SP 800-63B) คือการตรวจสอบว่าผู้ที่กำลังล็อกอินในระบบคือผู้ครอบครองข้อมูลประจำตัว (Authenticator) ที่ถูกต้องจริง</p>
<div data-evidence>
<p style="margin:0 0 var(--space-xs)"><strong>หลักฐานสำคัญในโจทย์</strong></p>
<ul style="margin:0">
<li>แสดงบัตรประชาชนตัวจริงและสแกนใบหน้าที่จุดบริการ ก่อนได้บัญชี</li>
<li>เกิดครั้งเดียวตอนสมัคร ส่วนการล็อกอินจากบ้านครั้งต่อไปเป็นอีกขั้นหนึ่ง</li>
</ul>
</div>
</details>
</div>

</section>