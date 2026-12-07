<p class="reading-lead">Domain 2: Security Governance (น้ำหนักข้อสอบ 17.3% ตามโครงสร้าง ISC2 CC 2026) พาคุณทำความเข้าใจว่าองค์กรกำกับดูแลความมั่นคงปลอดภัยอย่างเป็นระบบได้อย่างไร ตั้งแต่การวางกรอบ <strong>Governance, Risk, and Compliance (GRC)</strong>, การออกแบบความต่อเนื่องทางธุรกิจและการกู้คืนระบบ (<strong>BC / DR</strong>), การสร้างวัฒนธรรมและภูมิคุ้มกันด้านบุคลากร (<strong>Security Awareness &amp; Culture</strong>), ไปจนถึงการวัดผลและรายงานต่อผู้บริหาร (<strong>Metrics, KPI/KRI &amp; Reporting</strong>)</p>

<section class="reading-objective-section reading-structured-objective" id="obj-2-1">

## Objective 2.1: Plan Governance, Risk, and Compliance (GRC)

ความมั่นคงปลอดภัยไซเบอร์ไม่ได้แยกตัวอยู่แค่ในห้องเซิร์ฟเวอร์ แต่ต้องเดินไปในทิศทางเดียวกับเป้าหมายของธุรกิจ บทนี้จะพาเห็นภาพว่า **GRC** เชื่อมการตัดสินใจของผู้บริหาร การจัดการความเสี่ยง การปฏิบัติตามข้อกำหนด กรอบมาตรฐาน เครื่องมือส่วนกลาง และ Risk Register เข้าด้วยกันอย่างเป็นระบบได้อย่างไร

<div id="topic-2-1-grc-foundations" class="reading-topic-anchor"></div>

### 2.1.1 GRC Foundations: 3 Pillars Defined

**GRC (Governance, Risk, and Compliance)** คือแนวทางแบบบูรณาการที่มีโครงสร้างและประสานงานกัน (**Structured and Coordinated Approach**) เพื่อบริหารความต้องการด้าน Cybersecurity และธุรกิจร่วมกัน แทนที่แต่ละฝ่ายจะต่างคนต่างกำหนดมาตรฐานของตนเอง

หลักคิดสำคัญที่ต้องจับให้ได้ตั้งแต่แรกคือ **Governance, Risk Management และ Compliance ไม่ใช่ขั้นตอนแบบเส้นตรง 1 → 2 → 3** ที่ต้องรอให้ส่วนหนึ่งเสร็จก่อนอีกส่วนจึงเริ่มได้ ทั้งสามเสาหลักเป็นหน้าที่ที่ทำงานประสานและเกื้อหนุนกันอย่างต่อเนื่องเพื่อสนับสนุน **Business Objectives** และ **Organizational Resilience**

<figure class="re-figure" tabindex="0">
<svg id="d2-grc-coordinated" class="reading-diagram-svg" viewBox="0 0 720 278" role="img" aria-label="แผนภาพความสัมพันธ์แบบประสานงานกันของ Governance, Risk Management และ Compliance ภายใต้ Business Objectives และ Organizational Resilience">
<rect x="20" y="14" width="680" height="58" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="1.75"></rect>
<text x="360" y="39" text-anchor="middle" font-size="16.5" style="font-weight:700" fill="var(--text)">Business Objectives &amp; Organizational Resilience</text>
<text x="360" y="60" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text-dim)">เป้าหมายทางธุรกิจและความสามารถในการยืนหยัดฟื้นตัวขององค์กร</text>
<line x1="126" y1="72" x2="126" y2="104" stroke="var(--line)" stroke-width="2"></line>
<line x1="360" y1="72" x2="360" y2="104" stroke="var(--line)" stroke-width="2"></line>
<line x1="594" y1="72" x2="594" y2="104" stroke="var(--line)" stroke-width="2"></line>
<circle cx="126" cy="72" r="3.5" fill="var(--re-viz-blue)"></circle>
<circle cx="360" cy="72" r="3.5" fill="var(--re-viz-amber)"></circle>
<circle cx="594" cy="72" r="3.5" fill="var(--re-viz-green)"></circle>
<rect x="20" y="104" width="212" height="158" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<rect x="20" y="104" width="212" height="5" rx="2" fill="var(--re-viz-blue)"></rect>
<g transform="translate(115, 118)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="9"></circle><polygon points="14.5 7.5 12.6 12.6 7.5 14.5 9.4 9.4 14.5 7.5"></polygon></g>
<text x="126" y="160" text-anchor="middle" font-size="16" style="font-weight:700" fill="var(--text)">Governance</text>
<text x="126" y="182" text-anchor="middle" font-size="13" style="font-weight:600" fill="var(--re-viz-blue)">Direction · Oversight</text>
<line x1="42" y1="196" x2="210" y2="196" stroke="var(--line)" stroke-width="1"></line>
<text x="126" y="219" text-anchor="middle" font-size="13.5" style="font-weight:400" fill="var(--text)">กำหนดทิศทางและนโยบาย</text>
<text x="126" y="242" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text-dim)">ระบุ Accountability ชัดเจน</text>
<line x1="232" y1="183" x2="254" y2="183" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="4 3"></line>
<rect x="254" y="104" width="212" height="158" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<rect x="254" y="104" width="212" height="5" rx="2" fill="var(--re-viz-amber)"></rect>
<g transform="translate(349, 118)" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 2L3 5.5v5c0 4.8 3.4 8.7 8 9.8 4.6-1.1 8-5 8-9.8v-5L11 2z"></path><line x1="11" y1="7.5" x2="11" y2="11.5"></line><line x1="11" y1="14.5" x2="11.01" y2="14.5"></line></g>
<text x="360" y="160" text-anchor="middle" font-size="16" style="font-weight:700" fill="var(--text)">Risk Management</text>
<text x="360" y="182" text-anchor="middle" font-size="13" style="font-weight:600" fill="var(--re-viz-amber)">Identify · Assess · Manage</text>
<line x1="276" y1="196" x2="444" y2="196" stroke="var(--line)" stroke-width="1"></line>
<text x="360" y="219" text-anchor="middle" font-size="13.5" style="font-weight:400" fill="var(--text)">ประเมินโอกาสและผลกระทบ</text>
<text x="360" y="242" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text-dim)">เลือกแนวทางจัดการความเสี่ยง</text>
<line x1="466" y1="183" x2="488" y2="183" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="4 3"></line>
<rect x="488" y="104" width="212" height="158" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<rect x="488" y="104" width="212" height="5" rx="2" fill="var(--re-viz-green)"></rect>
<g transform="translate(583, 118)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6l-4-4z"></path><polyline points="8 13 10.5 15.5 15 10.5"></polyline></g>
<text x="594" y="160" text-anchor="middle" font-size="16" style="font-weight:700" fill="var(--text)">Compliance</text>
<text x="594" y="182" text-anchor="middle" font-size="13" style="font-weight:600" fill="var(--re-viz-green)">Adhere · Fulfill</text>
<line x1="510" y1="196" x2="678" y2="196" stroke="var(--line)" stroke-width="1"></line>
<text x="594" y="219" text-anchor="middle" font-size="13.5" style="font-weight:400" fill="var(--text)">ทำตามกฎหมายและข้อบังคับ</text>
<text x="594" y="242" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text-dim)">มาตรฐาน นโยบาย และสัญญา</text>
</svg>
<figcaption>ทั้งสามเสาหลักทำงานประสานกันอย่างต่อเนื่อง (เส้นประสื่อถึงการประสานข้อมูล ไม่ใช่ลำดับขั้น 1 → 2 → 3) เพื่อขับเคลื่อนเป้าหมายธุรกิจและความทนทานขององค์กรร่วมกัน</figcaption>
</figure>

วิธีแยกสามเสาหลักให้ชัดเจนที่สุดคือดู **คำถามหลักที่แต่ละบทบาทต้องตอบในองค์กร**:

<ul class="re-rows">
<li><strong>Governance (การกำกับดูแล) — “องค์กรจะมุ่งหน้าไปในทิศทางใด และใครเป็นผู้รับผิดชอบ?”</strong><p>มุ่งเน้น <strong>Direction, Oversight และ Accountability</strong> คณะกรรมการและผู้บริหารระดับสูงกำหนดทิศทาง นโยบาย บทบาทหน้าที่ และขอบเขตอำนาจตัดสินใจ เพื่อให้การลงทุนและมาตรการความปลอดภัยสอดคล้องกับเป้าหมายทางธุรกิจ (Business Objectives) พร้อมกำกับติดตามผลอย่างต่อเนื่อง — <em>Governance ไม่ใช่การลงมือตั้งค่าเซิร์ฟเวอร์เอง</em> แต่คือการตัดสินใจทิศทางและกำหนดเจ้าของความรับผิดชอบ</p></li>
<li><strong>Risk Management (การบริหารความเสี่ยง) — “มีอะไรบ้างที่อาจขัดขวางไม่ให้องค์กรบรรลุเป้าหมาย?”</strong><p>มุ่งเน้น <strong>Identify, Assess และ Manage Risk</strong> โดยระบุภัยคุกคาม (Threats) และจุดอ่อน (Vulnerabilities) ที่อาจกระทบทรัพย์สินหรือเป้าหมายขององค์กร จากนั้นประเมินโอกาสเกิด (<strong>Likelihood</strong>) และความรุนแรงของผลกระทบ (<strong>Impact</strong>) เพื่อเลือกแนวทางจัดการความเสี่ยง (<strong>Risk Treatment</strong>) ที่เหมาะสม</p></li>
<li><strong>Compliance (การปฏิบัติตามข้อกำหนด) — “เรากำลังปฏิบัติตามพันธกรณีที่เกี่ยวข้องครบถ้วนหรือไม่?”</strong><p>ทำให้การดำเนินงานขององค์กรสอดคล้องกับข้อกำหนดที่บังคับใช้ทั้งหมด ครอบคลุม 5 แหล่งหลัก ได้แก่ กฎหมาย (<strong>Laws</strong>), กฎระเบียบจากหน่วยงานกำกับดูแล (<strong>Regulations</strong>), มาตรฐาน (<strong>Standards</strong>), นโยบายภายใน (<strong>Policies</strong>) และข้อตกลงตามสัญญา (<strong>Contractual Requirements</strong>)</p></li>
</ul>

<section class="re-example">
<h4>ตัวอย่างเชื่อมโยงทั้ง 3 เสาหลัก: บริษัทแอปพลิเคชันออนไลน์กับการใช้ MFA</h4>
<p>สมมติบริษัทให้บริการแอปพลิเคชันออนไลน์ที่จัดเก็บข้อมูลส่วนตัวของลูกค้า มาตรการเดียวกันอย่าง <strong>Multi-Factor Authentication (MFA)</strong> จะถูกขับเคลื่อนผ่านทั้งสามมุมมองพร้อมกัน:</p>
<ul class="re-rows">
<li><strong>Governance:</strong> ผู้บริหารอนุมัตินโยบายบังคับใช้ MFA สำหรับบัญชีพนักงานและระบบดูแลลูกค้า พร้อมมอบหมายให้หัวหน้าฝ่ายความปลอดภัยและเจ้าของระบบรับผิดชอบผลลัพธ์การนำไปใช้</li>
<li><strong>Risk Management:</strong> ทีมบริหารความเสี่ยงประเมินว่าบัญชีที่ยังไม่มี MFA มีโอกาสถูกขโมยรหัสผ่านสูงและอาจทำให้ข้อมูลลูกค้ารั่วไหล จึงจัดลำดับให้เร่งเปิด MFA กับ <strong>บัญชีสิทธิ์สูง (Privileged Accounts)</strong> ก่อนเป็นอันดับแรก</li>
<li><strong>Compliance:</strong> ทีมกำกับดูแลตรวจสอบว่ามาตรการควบคุมการเข้าถึงและหลักฐานการเปิดใช้งาน MFA สอดคล้องกับกฎหมายคุ้มครองข้อมูลและข้อกำหนดในสัญญาคู่ค้าที่เกี่ยวข้อง</li>
</ul>
<p class="re-takeaway"><strong>จุดแยกสำหรับข้อสอบ:</strong> โจทย์ที่เน้น <em>Direction / Oversight / Business Alignment / Accountability</em> ชี้ไปที่ <strong>Governance</strong> · โจทย์ที่เน้น <em>Likelihood / Impact / Treatment</em> ชี้ไปที่ <strong>Risk</strong> · โจทย์ที่เน้น <em>Laws / Regulations / Standards / Policies / Contracts / Evidence</em> ชี้ไปที่ <strong>Compliance</strong></p>
</section>

<div id="topic-2-1-purpose-of-grc" class="reading-topic-anchor"></div>

### 2.1.2 The Purpose of GRC

ก่อนจะเข้าใจว่า GRC มีไว้ทำไม ลองดูปัญหาที่เกิดขึ้นจริงเมื่อองค์กรไม่มีกรอบกลาง: ฝ่าย IT ดูแลเซิร์ฟเวอร์และเก็บรายการควบคุมของตนเอง ฝ่ายกฎหมายติดตามข้อบังคับแยกต่างหาก และฝ่ายความเสี่ยงบันทึกข้อมูลในเอกสารคนละชุด การทำงานแบบแยกส่วนหรือ **"ไซโล" (Siloed Approach)** ทำให้ข้อมูลไม่เชื่อมต่อกัน หลายทีมตรวจเรื่องเดิมซ้ำซ้อน และความเสี่ยงบางเรื่องตกหล่นเพราะไม่มีใครมองเห็นภาพรวม

วัตถุประสงค์หลักของ GRC จึงเป็นการเปลี่ยนการทำงานที่กระจัดกระจายให้เป็น **ระบบที่ประสานงานกันทั่วทั้งองค์กร (Integrated GRC)**:

<figure class="re-figure" tabindex="0">
<svg id="d2-grc-silo-to-integrated" class="reading-diagram-svg" viewBox="0 0 720 288" role="img" aria-label="แผนภาพเปรียบเทียบการทำงานแบบแยกส่วน Siloed Approach กับการทำงานแบบบูรณาการ Integrated GRC">
<rect x="14" y="14" width="306" height="260" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="167" y="40" text-anchor="middle" font-size="15.5" style="font-weight:700" fill="var(--re-viz-red)">Before: Siloed Approach</text>
<text x="167" y="60" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">ต่างฝ่ายต่างทำงานและเก็บข้อมูลแยกกัน</text>
<rect x="30" y="76" width="80" height="50" rx="7" fill="var(--panel)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="70" y="98" text-anchor="middle" font-size="13.5" style="font-weight:700" fill="var(--text)">IT</text>
<text x="70" y="116" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">บันทึกแยก</text>
<line x1="118" y1="74" x2="118" y2="130" stroke="var(--re-viz-red)" stroke-width="1.5" stroke-dasharray="3 3"></line>
<rect x="127" y="76" width="80" height="50" rx="7" fill="var(--panel)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="167" y="98" text-anchor="middle" font-size="13.5" style="font-weight:700" fill="var(--text)">Legal</text>
<text x="167" y="116" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">ข้อบังคับแยก</text>
<line x1="216" y1="74" x2="216" y2="130" stroke="var(--re-viz-red)" stroke-width="1.5" stroke-dasharray="3 3"></line>
<rect x="224" y="76" width="80" height="50" rx="7" fill="var(--panel)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="264" y="98" text-anchor="middle" font-size="13.5" style="font-weight:700" fill="var(--text)">Risk</text>
<text x="264" y="116" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">ไฟล์แยกชุด</text>
<line x1="34" y1="146" x2="300" y2="146" stroke="var(--line)" stroke-width="1"></line>
<circle cx="42" cy="170" r="3" fill="var(--re-viz-red)"></circle>
<text x="54" y="175" font-size="13" style="font-weight:400" fill="var(--text)">บันทึกแยกแผนก ข้อมูลไม่เชื่อมโยงกัน</text>
<circle cx="42" cy="197" r="3" fill="var(--re-viz-red)"></circle>
<text x="54" y="202" font-size="13" style="font-weight:400" fill="var(--text)">งานตรวจสอบและเก็บหลักฐานซ้ำซ้อน</text>
<circle cx="42" cy="224" r="3" fill="var(--re-viz-red)"></circle>
<text x="54" y="229" font-size="13" style="font-weight:400" fill="var(--text)">เกิดความเสี่ยงตกหล่นไม่มีผู้รับผิดชอบ</text>
<circle cx="42" cy="251" r="3" fill="var(--re-viz-red)"></circle>
<text x="54" y="256" font-size="13" style="font-weight:400" fill="var(--text)">นโยบายแต่ละหน่วยงานไม่สอดคล้องกัน</text>
<line x1="326" y1="144" x2="366" y2="144" stroke="var(--re-viz-blue)" stroke-width="2.5"></line>
<polygon points="366,138 378,144 366,150" fill="var(--re-viz-blue)"></polygon>
<rect x="384" y="14" width="322" height="260" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.5"></rect>
<text x="545" y="40" text-anchor="middle" font-size="15.5" style="font-weight:700" fill="var(--re-viz-green)">After: Integrated GRC</text>
<text x="545" y="60" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">ทุกฝ่ายประสานงานบนเป้าหมายธุรกิจเดียวกัน</text>
<rect x="444" y="74" width="202" height="30" rx="6" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.5"></rect>
<text x="545" y="94" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="var(--text)">Shared Business Objectives</text>
<line x1="485" y1="104" x2="444" y2="119" stroke="var(--re-viz-green)" stroke-width="1.6"></line>
<line x1="545" y1="104" x2="545" y2="119" stroke="var(--re-viz-green)" stroke-width="1.6"></line>
<line x1="605" y1="104" x2="646" y2="119" stroke="var(--re-viz-green)" stroke-width="1.6"></line>
<rect x="404" y="119" width="80" height="27" rx="6" fill="var(--panel)" stroke="var(--line)" stroke-width="1.2"></rect>
<text x="444" y="137" text-anchor="middle" font-size="12.5" style="font-weight:600" fill="var(--text)">IT</text>
<rect x="505" y="119" width="80" height="27" rx="6" fill="var(--panel)" stroke="var(--line)" stroke-width="1.2"></rect>
<text x="545" y="137" text-anchor="middle" font-size="12.5" style="font-weight:600" fill="var(--text)">Legal</text>
<rect x="606" y="119" width="80" height="27" rx="6" fill="var(--panel)" stroke="var(--line)" stroke-width="1.2"></rect>
<text x="646" y="137" text-anchor="middle" font-size="12.5" style="font-weight:600" fill="var(--text)">Risk</text>
<line x1="484" y1="132" x2="505" y2="132" stroke="var(--re-viz-green)" stroke-width="1.5" stroke-dasharray="3 2"></line>
<line x1="585" y1="132" x2="606" y2="132" stroke="var(--re-viz-green)" stroke-width="1.5" stroke-dasharray="3 2"></line>
<line x1="404" y1="158" x2="686" y2="158" stroke="var(--line)" stroke-width="1"></line>
<circle cx="412" cy="178" r="3" fill="var(--re-viz-green)"></circle>
<text x="424" y="183" font-size="13" style="font-weight:400" fill="var(--text)">ประสานงานทุกหน้าที่ภายใต้เป้าหมายร่วม</text>
<circle cx="412" cy="204" r="3" fill="var(--re-viz-green)"></circle>
<text x="424" y="209" font-size="13" style="font-weight:400" fill="var(--text)">นโยบายและมาตรการควบคุมสอดคล้องกัน</text>
<circle cx="412" cy="230" r="3" fill="var(--re-viz-green)"></circle>
<text x="424" y="235" font-size="13" style="font-weight:400" fill="var(--text)">แบ่งปันข้อมูลความเสี่ยงและหลักฐานร่วมกัน</text>
<circle cx="412" cy="256" r="3" fill="var(--re-viz-green)"></circle>
<text x="424" y="261" font-size="13" style="font-weight:400" fill="var(--text)">ระบุเจ้าของงานและผู้รับผิดชอบได้ชัดเจน</text>
</svg>
<figcaption>GRC เปลี่ยนการทำงานแบบไซโลที่ต่างแผนกต่างเก็บข้อมูลและตรวจซ้ำซ้อน ให้เชื่อมโยงกันภายใต้เป้าหมายทางธุรกิจเดียวกัน</figcaption>
</figure>

เมื่อองค์กรวางระบบแบบบูรณาการได้สำเร็จ GRC จะตอบโจทย์หลักทั้ง **7 ประการ** อย่างเป็นรูปธรรม:

<ul class="re-rows">
<li><strong>Align Cybersecurity with Business Objectives:</strong> ทำให้มาตรการและการลงทุนด้านความปลอดภัยสนับสนุนเป้าหมายทางธุรกิจ ไม่ใช่กลายเป็นอุปสรรคต่อการดำเนินงาน</li>
<li><strong>Identify and Manage Risks Systematically:</strong> มองเห็นและบริหารความเสี่ยงอย่างเป็นระบบในภาพรวมทั้งองค์กร</li>
<li><strong>Meet Legal and Regulatory Obligations:</strong> ปฏิบัติตามกฎหมายและข้อบังคับที่เกี่ยวข้องได้ครบถ้วน ทั้งจากภาครัฐ หน่วยงานกำกับดูแล ข้อผูกพันบุคคลที่สาม หรือข้อกำหนดในประเทศอื่นที่องค์กรเข้าไปดำเนินธุรกิจ</li>
<li><strong>Establish Consistent Policies and Controls:</strong> วางนโยบายและมาตรการควบคุมที่เป็นมาตรฐานเดียวกันทุกหน่วยงาน ไม่ลักลั่นกันเอง</li>
<li><strong>Improve Accountability:</strong> กำหนดเจ้าของงาน (Owners) สำหรับแต่ละความเสี่ยง นโยบาย และมาตรการควบคุมอย่างชัดเจน</li>
<li><strong>Support Informed Decision-Making:</strong> ส่งมอบข้อมูลความเสี่ยงและสถานะการควบคุมที่แม่นยำให้ผู้บริหารตัดสินใจบนพื้นฐานข้อเท็จจริง</li>
<li><strong>Reduce Duplication of Efforts:</strong> ลดงานด้านความปลอดภัยและ Compliance ที่ซ้ำซ้อน เช่น เก็บหลักฐานการควบคุมชุดเดียวเพื่อใช้ตอบโจทย์การตรวจสอบจากหลายกรอบข้อกำหนดที่มีขอบเขตตรงกัน</li>
</ul>

ลองดูตัวอย่างใน **บริษัทค้าปลีกออนไลน์ที่ต้องรักษาระบบรับคำสั่งซื้อให้ทำงานตลอด 24/7**: **Governance** กำหนดให้ระบบสั่งซื้อเป็นบริการวิกฤตของธุรกิจ, **Risk Management** ประเมินโอกาสระบบล่มและวางมาตรการควบคุมอย่าง MFA และ Backup, ส่วน **Compliance** ตรวจสอบข้อกำหนดการจัดเก็บข้อมูลลูกค้า — ทุกฝ่ายใช้เป้าหมายธุรกิจเดียวกันเป็นแกนกลางแทนการต่างคนต่างทำงานซ้ำซ้อน

<div id="topic-2-1-importance-of-grc" class="reading-topic-anchor"></div>

### 2.1.3 The Importance of GRC

หากหัวข้อก่อนหน้าตอบว่า GRC มีไว้เพื่อจัดระบบการทำงานอย่างไร หัวข้อนี้ชี้ให้เห็น **ผลลัพธ์เชิงธุรกิจที่ต่างกันอย่างชัดเจน** ระหว่างองค์กรที่มีการประสานงานด้าน GRC อย่างจริงจัง กับองค์กรที่ปล่อยให้แต่ละฝ่ายทำงานแยกส่วนโดยขาดกรอบกลาง:

<div class="re-compare">
<section class="re-compare-item">
<p class="re-status is-allowed">Effective GRC · ผลลัพธ์เมื่อประสานงานได้จริง</p>
<ul class="re-rows">
<li><strong>ลดความเสี่ยงไซเบอร์และธุรกิจ</strong> (Reduce Risk Exposure) ก่อนภัยคุกคามจะลุกลามเป็นเหตุรุนแรง</li>
<li><strong>ปกป้องข้อมูลและทรัพย์สินสำคัญ</strong> ทั้งข้อมูลลูกค้า ความลับทางการค้า และระบบหลักขององค์กร</li>
<li><strong>ปฏิบัติตามข้อกำหนดได้ครบถ้วน</strong> ช่วยหลีกเลี่ยงหรือลดค่าปรับทางการเงินและคดีความจากหน่วยงานกำกับดูแล</li>
<li><strong>ตัดสินใจได้ดีขึ้นและชัดเจนเรื่องผู้รับผิดชอบ</strong> มีข้อมูลความเสี่ยงจริงประกอบการอนุมัติงบประมาณและลำดับความสำคัญ</li>
<li><strong>เพิ่มความทนทานขององค์กร (Organizational Resilience)</strong> พร้อมรับมือ ปรับตัว และฟื้นตัวเมื่อเกิดเหตุไม่คาดคิด</li>
</ul>
</section>
<section class="re-compare-item">
<p class="re-status is-denied">Ineffective GRC · ผลเสียเมื่อขาดการประสานงาน</p>
<ul class="re-rows">
<li><strong>แนวปฏิบัติไม่สอดคล้องกัน (Inconsistent Security Practices)</strong> แต่ละแผนกตั้งมาตรฐานกันเองจนเกิดช่องโหว่ระหว่างหน่วยงาน</li>
<li><strong>ความเสี่ยงไม่ถูกระบุ (Unidentified Risks)</strong> ไม่มีภาพรวมว่าทรัพย์สินใดกำลังเผชิญภัยคุกคามหรือยังขาดมาตรการควบคุม</li>
<li><strong>ละเมิดข้อกำหนด (Compliance Violations)</strong> เสี่ยงต่อค่าปรับ บทลงโทษทางกฎหมาย และการสูญเสียความเชื่อมั่น</li>
<li><strong>ความรับผิดชอบคลุมเครือ (Poor Accountability)</strong> เมื่อเกิดปัญหาไม่มีเจ้าของงานที่ชัดเจนในการตัดสินใจและติดตามแก้ไข</li>
</ul>
</section>
</div>

ประเด็นสำคัญที่มักถูกหยิบมาทดสอบคือ **GRC เป็นแนวทางบริหารจัดการอย่างต่อเนื่อง (Continuous Management Approach)** ไม่ใช่เพียงการซื้อซอฟต์แวร์มาติดตั้งหรือการเขียนเอกสารนโยบายให้ครบตามรายการแล้วเก็บขึ้นหิ้ง เพราะความเสี่ยงและข้อกำหนดขององค์กรเปลี่ยนแปลงอยู่ตลอดเวลา

<div id="topic-2-1-frameworks-standards" class="reading-topic-anchor"></div>

### 2.1.4 GRC Frameworks and Standards

การวางโครงสร้าง GRC จากศูนย์โดยไม่มีแบบแผนทำได้ยากและเสี่ยงตกหล่น องค์กรจึงนิยมนำ **Frameworks (กรอบแนวทาง)** และ **Standards (มาตรฐาน)** ที่ได้รับการยอมรับในระดับสากลมาปรับใช้ให้เหมาะกับบริบทของตนเอง โดยใน ISC2 CC 2026 มี 3 กรอบหลักที่ต้องแยกบทบาทให้ขาด:

1. **NIST Cybersecurity Framework (NIST CSF):** กรอบแนวทางที่ยืดหยุ่นสำหรับ **การจัดการและลดความเสี่ยงด้านความมั่นคงปลอดภัยไซเบอร์ (Managing and Reducing Cybersecurity Risk)** ในรุ่น **NIST CSF 2.0** ประกอบด้วย 6 ฟังก์ชันหลัก ได้แก่ **Govern, Identify, Protect, Detect, Respond และ Recover** โดย **Govern** ทำหน้าที่เป็นฐานกำกับดูแลที่เชื่อมโยงและชี้นำการทำงานของอีก 5 ฟังก์ชันที่เหลือทั้งหมด ไม่ใช่ลำดับขั้นบังคับแบบเส้นตรง
2. **ISO/IEC 27001:** มาตรฐานสากลที่กำหนดข้อกำหนดสำหรับการจัดตั้ง นำไปปฏิบัติ บำรุงรักษา และปรับปรุงระบบบริหารจัดการความมั่นคงปลอดภัยสารสนเทศ หรือ **Information Security Management System (ISMS)** อย่างต่อเนื่อง และสามารถขอรับการตรวจประเมินเพื่อรับรองมาตรฐาน (**Certification**) ได้ ทั้งนี้ *การมีเพียงเอกสารนโยบายยังไม่ถือว่าผ่านข้อกำหนดของ ISMS หรือผ่านการรับรอง ISO/IEC 27001* เพราะต้องมีระบบบริหารจัดการ ความเสี่ยง การติดตามผล และการปรับปรุงต่อเนื่องจริง
3. **COBIT:** กรอบแนวทางของ ISACA สำหรับ **การกำกับดูแลและการบริหารจัดการ IT ระดับองค์กร (Governance and Management of Enterprise IT)** เดิมย่อมาจาก *Control Objectives for Information and Related Technologies* (ปัจจุบันใช้ชื่อ COBIT เป็นชื่อเฉพาะ) เน้นเชื่อมโยงเป้าหมายทางธุรกิจเข้ากับกระบวนการ การจัดสรรความรับผิดชอบ และการวัดผลด้านเทคโนโลยีสารสนเทศ

<figure class="re-figure" tabindex="0">
<svg id="d2-nist-csf2-govern" class="reading-diagram-svg" viewBox="0 0 720 286" role="img" aria-label="แผนภาพโครงสร้าง NIST CSF 2.0 แสดงฟังก์ชัน Govern ที่กำกับและชี้นำทั้ง 5 ฟังก์ชันได้แก่ Identify, Protect, Detect, Respond และ Recover โดยไม่ใช่ลำดับขั้นบังคับแบบเส้นตรง">
<rect x="20" y="14" width="680" height="66" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="2"></rect>
<text x="360" y="40" text-anchor="middle" font-size="16.5" style="font-weight:700" fill="var(--re-viz-blue)">GOVERN (GV) — Cross-Cutting Foundation</text>
<text x="360" y="63" text-anchor="middle" font-size="13.5" style="font-weight:400" fill="var(--text)">กำหนดกลยุทธ์ นโยบาย บทบาท ความรับผิดชอบ และกรอบความเสี่ยงเพื่อชี้นำทุกฟังก์ชัน</text>
<line x1="126" y1="80" x2="126" y2="108" stroke="var(--re-viz-blue)" stroke-width="1.6" stroke-dasharray="4 3"></line>
<line x1="360" y1="80" x2="360" y2="108" stroke="var(--re-viz-blue)" stroke-width="1.6" stroke-dasharray="4 3"></line>
<line x1="594" y1="80" x2="594" y2="108" stroke="var(--re-viz-blue)" stroke-width="1.6" stroke-dasharray="4 3"></line>
<circle cx="126" cy="80" r="3.5" fill="var(--re-viz-blue)"></circle>
<circle cx="360" cy="80" r="3.5" fill="var(--re-viz-blue)"></circle>
<circle cx="594" cy="80" r="3.5" fill="var(--re-viz-blue)"></circle>
<rect x="20" y="108" width="212" height="72" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="126" y="135" text-anchor="middle" font-size="15.5" style="font-weight:700" fill="var(--text)">Identify (ID)</text>
<text x="126" y="159" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text-dim)">รู้ทรัพย์สินและประเมินความเสี่ยง</text>
<rect x="254" y="108" width="212" height="72" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="360" y="135" text-anchor="middle" font-size="15.5" style="font-weight:700" fill="var(--text)">Protect (PR)</text>
<text x="360" y="159" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text-dim)">วางมาตรการป้องกันระบบและข้อมูล</text>
<rect x="488" y="108" width="212" height="72" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="594" y="135" text-anchor="middle" font-size="15.5" style="font-weight:700" fill="var(--text)">Detect (DE)</text>
<text x="594" y="159" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text-dim)">เฝ้าระวังและตรวจจับความผิดปกติ</text>
<line x1="243" y1="80" x2="243" y2="198" stroke="var(--re-viz-blue)" stroke-width="1.5" stroke-dasharray="4 3"></line>
<line x1="477" y1="80" x2="477" y2="198" stroke="var(--re-viz-blue)" stroke-width="1.5" stroke-dasharray="4 3"></line>
<circle cx="243" cy="80" r="3.5" fill="var(--re-viz-blue)"></circle>
<circle cx="477" cy="80" r="3.5" fill="var(--re-viz-blue)"></circle>
<rect x="116" y="198" width="228" height="72" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="230" y="225" text-anchor="middle" font-size="15.5" style="font-weight:700" fill="var(--text)">Respond (RS)</text>
<text x="230" y="249" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text-dim)">รับมือและจำกัดผลกระทบเมื่อเกิดเหตุ</text>
<rect x="376" y="198" width="228" height="72" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="490" y="225" text-anchor="middle" font-size="15.5" style="font-weight:700" fill="var(--text)">Recover (RC)</text>
<text x="490" y="249" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text-dim)">ฟื้นฟูระบบและบริการให้กลับมาปกติ</text>
</svg>
<figcaption>ใน NIST CSF 2.0 ฟังก์ชัน Govern ทำหน้าที่กำหนดทิศทางและเชื่อมโยงกับอีก 5 ฟังก์ชันอย่างต่อเนื่อง ทั้ง 6 ฟังก์ชันทำงานประสานกันตามบริบท ไม่ใช่ขั้นตอนบังคับที่ต้องเดินเรียงเป็นเส้นตรง</figcaption>
</figure>

| Framework / Standard | จุดเน้นหลัก (Core Focus) | คีย์เวิร์ดจำสอบ (Exam Cue) |
|---|---|---|
| **NIST CSF** | กรอบบริหารและลดความเสี่ยงไซเบอร์อย่างยืดหยุ่น (6 ฟังก์ชันใน CSF 2.0: Govern, Identify, Protect, Detect, Respond, Recover) | **Cybersecurity Risk** |
| **ISO/IEC 27001** | ข้อกำหนดการจัดตั้ง ปฏิบัติ บำรุงรักษา และปรับปรุงระบบบริหารความมั่นคงปลอดภัยสารสนเทศ (**ISMS**) พร้อมรองรับการรับรองมาตรฐาน | **ISMS Requirements** |
| **COBIT** | การกำกับดูแลและบริหารจัดการเทคโนโลยีสารสนเทศระดับองค์กรให้สอดคล้องกับคุณค่าทางธุรกิจ | **Enterprise IT Governance** |

#### แยกประเภท Framework, Standard, Law, Regulation และ Program ให้ถูกต้อง

ในงาน GRC คุณจะพบชื่อกรอบและข้อกำหนดหลายประเภทปรากฏร่วมกัน แต่ **ไม่ควรเหมารวมว่าทุกชื่อเป็นกฎหมายหรือเป็น Framework ประเภทเดียวกัน** และ **ไม่ได้แปลว่าทุกข้อกำหนดจะบังคับใช้กับทุกองค์กร** ความใช้บังคับขึ้นอยู่กับอุตสาหกรรม ประเภทข้อมูล สัญญา และเขตอำนาจศาลขององค์กรนั้น:

<ul class="re-rows">
<li><strong>Framework (กรอบแนวทาง):</strong> โครงสร้างช่วยจัดระบบการทำงานและการตัดสินใจ เช่น <strong>NIST CSF</strong>, <strong>COBIT</strong></li>
<li><strong>Management System Standard (มาตรฐานระบบบริหาร):</strong> ข้อกำหนดเชิงระบบที่สามารถตรวจประเมินและรับรองมาตรฐานได้ เช่น <strong>ISO/IEC 27001</strong></li>
<li><strong>Law / Regulation (กฎหมายและกฎระเบียบ):</strong> ข้อบังคับตามเขตอำนาจกฎหมาย เช่น <strong>GDPR</strong> (กฎระเบียบคุ้มครองข้อมูลส่วนบุคคลของสหภาพยุโรป), <strong>HIPAA</strong> (กฎหมายคุ้มครองข้อมูลสุขภาพในสหรัฐอเมริกา), <strong>SOX</strong> (กฎหมายสหรัฐฯ ด้านการควบคุมภายในและการรายงานทางการเงิน)</li>
<li><strong>Industry Standard (มาตรฐานอุตสาหกรรม):</strong> ข้อกำหนดจากภาคอุตสาหกรรมและสัญญา เช่น <strong>PCI DSS</strong> (มาตรฐานความปลอดภัยข้อมูลบัตรชำระเงิน)</li>
<li><strong>Compliance Program (โปรแกรมประเมินตามบริบทเฉพาะ):</strong> ข้อกำหนดประเมินความพร้อมในขอบเขตเฉพาะ เช่น <strong>CMMC</strong> (โปรแกรมประเมินความพร้อมด้าน Cybersecurity สำหรับห่วงโซ่อุปทานกระทรวงกลาโหมสหรัฐฯ)</li>
</ul>

> **Compliance ≠ Effective Security:** การปฏิบัติตามกฎหมายหรือมาตรฐานครบถ้วน (**Compliance**) เป็นสิ่งจำเป็นเพื่อตอบสนองพันธกรณีและวางเกณฑ์ขั้นต่ำ แต่ **ไม่ได้รับประกันความปลอดภัย 100%** เพราะภัยคุกคามเปลี่ยนแปลงเร็วกว่าข้อกำหนดเสมอ องค์กรจึงต้องบริหารความเสี่ยงอย่างต่อเนื่องควบคู่ไปกับการทำ Compliance

<div id="topic-2-1-grc-tools" class="reading-topic-anchor"></div>

### 2.1.5 Centralized GRC Tools and Platforms

เมื่อองค์กรเติบโตขึ้น การติดตามความเสี่ยง นโยบาย มาตรการควบคุม และข้อกำหนดหลายร้อยรายการด้วยไฟล์ Spreadsheet ที่แยกกระจัดกระจายตามแต่ละแผนกมักทำให้ข้อมูลล้าสมัย เวอร์ชันชนกัน ตรวจสอบย้อนหลังได้ยาก และต้องไล่ขอเอกสารซ้ำทุกไตรมาส **GRC Tools** จึงถูกนำมาใช้เป็นแพลตฟอร์มซอฟต์แวร์ส่วนกลางเพื่อ **รวมศูนย์และติดตามกิจกรรม GRC (Centralize + Track)** จากแหล่งข้อมูลเดียวกัน

<figure class="re-figure" tabindex="0">
<svg id="d2-grc-platform-hub" class="reading-diagram-svg" viewBox="0 0 720 326" role="img" aria-label="แผนภาพระบบแพลตฟอร์ม GRC ส่วนกลางที่ประสานข้อมูลจากหลายแผนกเข้าสู่ความสามารถหลัก 6 ประการ ได้แก่ Centralized Risk Registers, Policy Management, Compliance Tracking, Control Management, Audit Management และ Risk Assessments">
<text x="360" y="26" text-anchor="middle" font-size="13" style="font-weight:600" fill="var(--text-dim)">Departmental Records &amp; Evidence</text>
<rect x="34" y="38" width="144" height="34" rx="7" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.3"></rect>
<text x="106" y="60" text-anchor="middle" font-size="13" style="font-weight:600" fill="var(--text)">IT &amp; Security</text>
<rect x="200" y="38" width="144" height="34" rx="7" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.3"></rect>
<text x="272" y="60" text-anchor="middle" font-size="13" style="font-weight:600" fill="var(--text)">Legal &amp; Privacy</text>
<rect x="376" y="38" width="144" height="34" rx="7" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.3"></rect>
<text x="448" y="60" text-anchor="middle" font-size="13" style="font-weight:600" fill="var(--text)">Finance &amp; Audit</text>
<rect x="542" y="38" width="144" height="34" rx="7" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.3"></rect>
<text x="614" y="60" text-anchor="middle" font-size="13" style="font-weight:600" fill="var(--text)">Business Units</text>
<line x1="106" y1="72" x2="210" y2="100" stroke="var(--re-viz-blue)" stroke-width="1.6"></line>
<line x1="272" y1="72" x2="310" y2="100" stroke="var(--re-viz-blue)" stroke-width="1.6"></line>
<line x1="448" y1="72" x2="410" y2="100" stroke="var(--re-viz-blue)" stroke-width="1.6"></line>
<line x1="614" y1="72" x2="510" y2="100" stroke="var(--re-viz-blue)" stroke-width="1.6"></line>
<rect x="120" y="100" width="480" height="54" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="2"></rect>
<text x="360" y="124" text-anchor="middle" font-size="16" style="font-weight:700" fill="var(--re-viz-blue)">Centralized GRC Platform</text>
<text x="360" y="144" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text)">รวมศูนย์ข้อมูล · มอบหมายเจ้าของงาน · ใช้หลักฐานเดียวเชื่อมหลายมาตรฐาน</text>
<line x1="130" y1="154" x2="130" y2="178" stroke="var(--line)" stroke-width="1.6"></line>
<line x1="360" y1="154" x2="360" y2="178" stroke="var(--line)" stroke-width="1.6"></line>
<line x1="590" y1="154" x2="590" y2="178" stroke="var(--line)" stroke-width="1.6"></line>
<rect x="20" y="178" width="220" height="60" rx="8" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.4"></rect>
<text x="130" y="203" text-anchor="middle" font-size="14" style="font-weight:700" fill="var(--text)">Centralized Risk Registers</text>
<text x="130" y="224" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">ทะเบียนความเสี่ยงและสถานะกลาง</text>
<rect x="250" y="178" width="220" height="60" rx="8" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.4"></rect>
<text x="360" y="203" text-anchor="middle" font-size="14" style="font-weight:700" fill="var(--text)">Policy Management</text>
<text x="360" y="224" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">คุมเวอร์ชันและติดตามการรับทราบ</text>
<rect x="480" y="178" width="220" height="60" rx="8" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.4"></rect>
<text x="590" y="203" text-anchor="middle" font-size="14" style="font-weight:700" fill="var(--text)">Compliance Tracking</text>
<text x="590" y="224" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">เทียบสถานะข้ามหลายมาตรฐาน</text>
<rect x="20" y="252" width="220" height="60" rx="8" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.4"></rect>
<text x="130" y="277" text-anchor="middle" font-size="14" style="font-weight:700" fill="var(--text)">Control Management</text>
<text x="130" y="298" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">เจ้าของควบคุมและผลทดสอบ</text>
<rect x="250" y="252" width="220" height="60" rx="8" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.4"></rect>
<text x="360" y="277" text-anchor="middle" font-size="14" style="font-weight:700" fill="var(--text)">Audit Management</text>
<text x="360" y="298" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">รวมหลักฐานและสนับสนุน Auditor</text>
<rect x="480" y="252" width="220" height="60" rx="8" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.4"></rect>
<text x="590" y="277" text-anchor="middle" font-size="14" style="font-weight:700" fill="var(--text)">Risk Assessments</text>
<text x="590" y="298" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">ประเมินความเสี่ยงตามเกณฑ์กลาง</text>
</svg>
<figcaption>แพลตฟอร์ม GRC เชื่อมข้อมูลที่เคยกระจัดกระจายตามแต่ละแผนกเข้าสู่ศูนย์กลาง เพื่อรองรับทั้ง 6 ฟังก์ชันงานหลักและลดการเก็บหลักฐานซ้ำซ้อน</figcaption>
</figure>

ความสามารถหลัก **6 ประการ** ของแพลตฟอร์ม GRC ได้แก่:

<ul class="re-rows">
<li><strong>Centralized Risk Registers:</strong> รวมศูนย์บันทึกรายการความเสี่ยง ระดับความเสี่ยง และติดตามความคืบหน้าการแก้ไขจากจุดเดียว</li>
<li><strong>Policy Management:</strong> จัดเก็บนโยบาย ควบคุมเวอร์ชัน การทบทวนตามรอบ และติดตามการรับทราบนโยบายของพนักงาน</li>
<li><strong>Compliance Tracking:</strong> ติดตามสถานะการปฏิบัติตามข้อกำหนดหลายกรอบพร้อมกัน โดยสามารถเชื่อมโยงหลักฐานการควบคุมชุดเดียวเข้ากับหลายมาตรฐานที่มีขอบเขตตรงกันได้ (เช่น ใช้หลักฐาน MFA เดียวกันประกอบทั้ง ISO/IEC 27001 และ NIST CSF)</li>
<li><strong>Control Management:</strong> เก็บรายการ Security Controls ติดตามเจ้าของงาน ผลการทดสอบ และประสิทธิผลของการควบคุม</li>
<li><strong>Audit Management:</strong> รวบรวมหลักฐานการตรวจสอบ (Audit Evidence) จัดเตรียมรายงาน และอำนวยความสะดวกให้ผู้ตรวจสอบภายในและภายนอก</li>
<li><strong>Risk Assessments:</strong> สนับสนุนกระบวนการประเมินความเสี่ยงตามเกณฑ์ที่เป็นมาตรฐานเดียวกันทั้งองค์กร</li>
</ul>

<section class="re-example">
<h4>ตัวอย่างจำลองการทำงาน: จาก Excel 15 แผนกสู่ข้อมูลเชื่อมโยงใน GRC Platform (Illustrative / Synthetic Record)</h4>
<p>แทนที่ทีม Compliance จะต้องส่งอีเมลขอไฟล์ Excel จาก <strong>15 แผนกทุกไตรมาส</strong> เพื่อตรวจว่านโยบายและมาตรการควบคุมยังอัปเดตหรือไม่ แพลตฟอร์ม GRC จะผูกความเสี่ยง เจ้าของงาน นโยบาย มาตรการควบคุม หลักฐาน และข้อกำหนดที่เกี่ยวข้องเข้าด้วยกันในระเบียนเดียว ตัวอย่างจำลองด้านล่างแสดงความเชื่อมโยงภายในหน้าจอ GRC (<em>Synthetic / Illustrative</em>):</p>

| รายการเชื่อมโยง (Illustrative) | ข้อมูลที่ผูกไว้ในแพลตฟอร์ม GRC |
|---|---|
| **Risk ID &amp; Owner** | `R-014` · Ransomware on Critical Servers · **Owner:** IT Manager |
| **Linked Policy** | `POL-IAM-02` · Privileged Access &amp; MFA Policy (v2.1 · Reviewed) |
| **Linked Controls** | `CTRL-MFA-01` (Privileged MFA), `CTRL-EDR-03` (Endpoint EDR), `CTRL-BKP-02` (Immutable Backup) |
| **Shared Evidence** | `MFA-Enrollment-Audit-Q4.csv` + `Backup-Restore-Test-Log` *(1 ชุดหลักฐานใช้อ้างอิงร่วม)* |
| **Mapped Requirements** | ISO/IEC 27001 (Access &amp; Backup Controls) · NIST CSF 2.0 (`PR.AA` Access, `PR.DS` Data/Backups, `PR.IR` Resilience) · Partner SLA (ข้อตกลงระดับบริการคู่ค้า) |

<p class="re-takeaway"><strong>ขอบเขตสำคัญของเครื่องมือ:</strong> แพลตฟอร์ม GRC ช่วยรวมศูนย์ ติดตาม และประสานหลักฐานได้มีประสิทธิภาพขึ้น แต่ <strong>ไม่สามารถตัดสินใจยอมรับความเสี่ยง (Risk Acceptance) หรือรับผิดชอบ (Accountability) แทนมนุษย์ที่เป็น Risk Owner ได้</strong></p>
</section>

<div id="topic-2-1-risk-register" class="reading-topic-anchor"></div>

### 2.1.6 The Risk Register &amp; Risk Tracking

**Risk Register (ทะเบียนความเสี่ยง)** คือเอกสารบันทึกอย่างเป็นทางการขององค์กรที่รวบรวมรายการความเสี่ยงซึ่งได้รับการระบุและประเมินแล้ว (**Documented Record of Identified Organizational Risks**) โดยติดตามตั้งแต่ระดับความเสี่ยงดั้งเดิมก่อนนำมาตรการควบคุมมาลด (**Inherent Risk**) ไปจนถึงเจ้าของความเสี่ยง แผนจัดการ และความเสี่ยงคงเหลือหลังติดตั้งมาตรการควบคุม (**Residual Risk**)

ก่อนลงรายละเอียดทีละฟิลด์ ลองอ่าน **ตัวอย่างระเบียนจากกรณี Ransomware โจมตีเซิร์ฟเวอร์สำคัญ** เพื่อเห็นว่าฟิลด์ทั้งหมดทำงานร่วมกันอย่างไรในบันทึกเดียว:

<figure class="re-figure" tabindex="0">
<svg id="d2-risk-register-record" class="reading-diagram-svg" viewBox="0 0 720 406" role="img" aria-label="ตัวอย่างระเบียน Risk Register กรณี Ransomware โจมตีเซิร์ฟเวอร์สำคัญ แสดงครบทั้ง 12 ฟิลด์ โดยเน้น Inherent Risk ความเสี่ยงดั้งเดิมระดับ Critical และ Expected Residual Risk ระดับ Low to Medium หลังติดตั้งมาตรการควบคุมครบ">
<rect x="14" y="12" width="692" height="382" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<rect x="14" y="12" width="692" height="58" rx="12" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<text x="34" y="34" font-size="12" style="font-weight:700" fill="var(--text-dim)">RISK REGISTER RECORD · SCENARIO EXAMPLE</text>
<text x="34" y="57" font-size="16.5" style="font-weight:700" fill="var(--text)">Ransomware โจมตีและเข้ารหัสข้อมูลบนเซิร์ฟเวอร์สำคัญ</text>
<rect x="522" y="24" width="168" height="32" rx="16" fill="var(--panel-2)" stroke="var(--re-viz-amber)" stroke-width="1.5"></rect>
<circle cx="540" cy="40" r="4" fill="var(--re-viz-amber)"></circle>
<text x="552" y="45" font-size="13" style="font-weight:700" fill="var(--re-viz-amber)">Status: In Progress</text>
<rect x="30" y="84" width="322" height="62" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<text x="44" y="105" font-size="12" style="font-weight:600" fill="var(--text-dim)">AFFECTED ASSETS</text>
<text x="44" y="129" font-size="14" style="font-weight:600" fill="var(--text)">ระบบฐานข้อมูล ERP และฐานข้อมูลลูกค้า</text>
<rect x="368" y="84" width="322" height="62" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<text x="382" y="105" font-size="12" style="font-weight:600" fill="var(--text-dim)">RISK OWNER (ACCOUNTABLE)</text>
<text x="382" y="129" font-size="14" style="font-weight:600" fill="var(--text)">IT Manager หรือ CISO (ตามโครงสร้างองค์กร)</text>
<rect x="30" y="156" width="322" height="62" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<text x="44" y="177" font-size="12" style="font-weight:600" fill="var(--text-dim)">THREAT</text>
<text x="44" y="201" font-size="14" style="font-weight:400" fill="var(--text)">Ransomware และกลุ่มอาชญากรไซเบอร์</text>
<rect x="368" y="156" width="322" height="62" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<text x="382" y="177" font-size="12" style="font-weight:600" fill="var(--text-dim)">VULNERABILITY</text>
<text x="382" y="201" font-size="14" style="font-weight:400" fill="var(--text)">Phishing และช่องโหว่ซอฟต์แวร์ที่ยังไม่แพตช์</text>
<rect x="30" y="232" width="268" height="92" rx="10" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="2"></rect>
<text x="164" y="255" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-red)">INHERENT RISK RATING</text>
<text x="164" y="286" text-anchor="middle" font-size="21" style="font-weight:700" fill="var(--re-viz-red)">CRITICAL</text>
<text x="164" y="310" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text)">Likelihood: High · Impact: High</text>
<line x1="308" y1="278" x2="394" y2="278" stroke="var(--re-viz-blue)" stroke-width="2.5"></line>
<polygon points="394,272 406,278 394,284" fill="var(--re-viz-blue)"></polygon>
<text x="357" y="264" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="var(--re-viz-blue)">Mitigation</text>
<text x="357" y="299" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">4 Controls</text>
<rect x="414" y="232" width="276" height="92" rx="10" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="2" stroke-dasharray="5 3"></rect>
<text x="552" y="255" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-green)">EXPECTED RESIDUAL RISK</text>
<text x="552" y="286" text-anchor="middle" font-size="19" style="font-weight:700" fill="var(--re-viz-green)">LOW – MEDIUM</text>
<text x="552" y="310" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">คาดการณ์หลังติดตั้งครบ (ยังไม่ยืนยันผล)</text>
<rect x="30" y="334" width="660" height="48" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<text x="44" y="354" font-size="12" style="font-weight:600" fill="var(--text-dim)">TREATMENT STRATEGY: MITIGATION · CONTROLS DEPLOYED (4 LAYERS)</text>
<text x="44" y="374" font-size="13.5" style="font-weight:600" fill="var(--text)">1. EDR (Endpoint)   ·   2. Immutable &amp; Tested Backups   ·   3. Network Segmentation   ·   4. MFA</text>
</svg>
<figcaption>ตัวอย่างระเบียนใน Risk Register กรณี Ransomware: เปรียบเทียบ <strong>Inherent Risk</strong> (ความเสี่ยงดั้งเดิมก่อนใช้มาตรการควบคุม) กับกรอบเส้นประของ <strong>Expected Residual Risk</strong> ซึ่งเป็นการคาดการณ์หลังติดตั้งมาตรการครบทั้ง 4 ชั้น (สถานะยังอยู่ระหว่างติดตั้ง EDR และยังไม่ยืนยันผล) ทั้งนี้เกณฑ์จัดระดับความเสี่ยงขึ้นกับ Risk Rating Matrix ของแต่ละองค์กร ไม่ใช่สูตรคะแนนตายตัว</figcaption>
</figure>

#### แยกบทบาท Risk Owner (ผู้ถือความรับผิดชอบ) ออกจากทีมปฏิบัติการ

จุดที่ผู้เรียนมักเข้าใจคลาดเคลื่อนมากที่สุดใน Risk Register คือการเหมารวมว่า Risk Owner ต้องเป็นฝ่าย IT หรือวิศวกรที่ลงมือทำทุกอย่างเอง:

<div class="re-compare">
<section class="re-compare-item">
<p class="re-status is-allowed">Risk Owner · ผู้ถือความรับผิดชอบ (Accountability)</p>
<ul class="re-rows">
<li>ถืออำนาจตัดสินใจอนุมัติแนวทางจัดการความเสี่ยง (Mitigate, Avoid, Transfer หรือ Accept) และติดตามความคืบหน้าจนถึงระดับที่ยอมรับได้</li>
<li><strong>ฝ่าย IT ไม่ใช่เจ้าของความเสี่ยงทางธุรกิจทุกเรื่องโดยอัตโนมัติ</strong> — ความเสี่ยงที่เกี่ยวกับกระบวนการธุรกิจ การเงิน หรือกฎหมายควรมีผู้นำหน่วยธุรกิจที่เกี่ยวข้องเป็น Owner</li>
</ul>
</section>
<section class="re-compare-item">
<p class="re-status">Implementation Team · ทีมลงมือปฏิบัติ (Execution)</p>
<ul class="re-rows">
<li>ลงมือติดตั้งและตั้งค่ามาตรการควบคุมเชิงเทคนิค เช่น ติดตั้ง EDR, ตั้งค่า MFA, แบ่ง Network Segmentation และทดสอบการกู้คืน Backup</li>
<li>รายงานสถานะ หลักฐานการทดสอบ และข้อจำกัดที่พบกลับไปยัง Risk Owner เพื่อประกอบการตัดสินใจ</li>
</ul>
</section>
</div>

#### โครงสร้าง 12 ฟิลด์มาตรฐานใน Risk Register

| ฟิลด์ข้อมูล (Field) | ความหมายและบทบาทในการติดตามความเสี่ยง |
|---|---|
| **Risk Description** | คำอธิบายสถานการณ์ความเสี่ยงที่อาจเกิดขึ้นให้ชัดเจนและเข้าใจตรงกัน |
| **Affected Asset / Process** | ทรัพย์สิน ระบบ หรือกระบวนการทางธุรกิจที่จะได้รับผลกระทบ |
| **Threat** | ภัยคุกคามหรือเหตุการณ์ที่อาจก่อความเสียหาย (เช่น Ransomware, ภัยธรรมชาติ) |
| **Vulnerability** | จุดอ่อนหรือช่องโหว่ที่เปิดโอกาสให้ภัยคุกคามโจมตีได้สำเร็จ |
| **Likelihood** | โอกาสหรือความถี่ที่เหตุการณ์ความเสี่ยงจะเกิดขึ้น |
| **Impact** | ความรุนแรงของผลกระทบต่อธุรกิจหากเหตุการณ์เกิดขึ้นจริง |
| **Risk Rating** | ระดับความเสี่ยงจากการประเมินร่วมกันระหว่าง Likelihood และ Impact — เมื่อประเมินก่อนนำมาตรการควบคุมมาลดเรียกว่า **Inherent Risk** (ระดับอาจเป็นเชิงคุณภาพ เช่น Low/Medium/High/Critical หรือเชิงปริมาณตามเกณฑ์ของแต่ละองค์กร โดยไม่ใช่ทุกองค์กรจะใช้ตารางเกณฑ์เดียวกัน) |
| **Risk Owner** | บุคคลหรือตำแหน่งที่มีอำนาจและความรับผิดชอบ (Accountability) ต่อการตัดสินใจและติดตามความเสี่ยงนั้น |
| **Treatment Strategy** | แนวทางจัดการความเสี่ยงที่เลือกใช้ ได้แก่ **Mitigate** (ลดโอกาส/ผลกระทบ), **Avoid** (ยุติกิจกรรมที่ก่อความเสี่ยง), **Transfer / Share** (โอนหรือแบ่งภาระบางส่วน เช่น ประกันภัยไซเบอร์) หรือ **Accept** (ยอมรับความเสี่ยงที่เหลือโดยผู้มีอำนาจพร้อมบันทึกเหตุผล) |
| **Controls Deployed** | มาตรการควบคุมที่นำมาใช้ลดโอกาสเกิดหรือผลกระทบ (เช่น EDR, Immutable Backups, Network Segmentation, MFA) |
| **Current Status** | สถานะปัจจุบันของการดำเนินการ (เช่น Open, In Progress, Mitigated) |
| **Residual Risk** | ความเสี่ยงที่ยังคงหลงเหลืออยู่หลังจากนำมาตรการควบคุมมาใช้แล้ว — ตราบใดที่องค์กรยังดำเนินกิจกรรมนั้นต่อ การใช้มาตรการลดความเสี่ยง (Mitigation) ในทางปฏิบัติแทบไม่สามารถลดความเสี่ยงลงเหลือศูนย์ได้ จึงต้องประเมินว่าความเสี่ยงคงเหลืออยู่ในระดับที่องค์กรยอมรับได้หรือไม่ (มีเพียงการยุติกิจกรรมนั้นทั้งหมดผ่าน Avoidance เท่านั้นที่จะขจัดความเสี่ยงเฉพาะเรื่องนั้นออกได้) |

<section class="re-example">
<h4>บริบทปี 2026: การบันทึกความเสี่ยงสมัยใหม่อย่าง Shadow AI</h4>
<p>Risk Register ไม่ได้จำกัดอยู่แค่ภัยคุกคามแบบดั้งเดิมอย่าง Ransomware แต่ยังครอบคลุมความเสี่ยงใหม่ เช่น การที่พนักงานนำข้อมูลลับขององค์กรไปใช้งานกับเครื่องมือ Generative AI ภายนอกโดยไม่ได้รับอนุมัติ (<strong>Shadow AI</strong>) ซึ่งอาจทำให้ข้อมูลรั่วไหลหรือละเมิดข้อตกลงกับลูกค้า องค์กรจึงบันทึกเป็นรายการความเสี่ยง มอบหมาย Risk Owner กำหนดนโยบายการใช้งาน และติดตามมาตรการควบคุมอย่างเป็นระบบ</p>
<p class="re-takeaway"><strong>จุดแยกสำหรับข้อสอบ:</strong> Risk Register เป็น <strong>เครื่องมือบันทึกและติดตามความเสี่ยง (Documented Record &amp; Tracking)</strong> ไม่ใช่มาตรการป้องกันเชิงเทคนิคด้วยตัวมันเอง มาตรการอย่าง EDR, Backups, Segmentation และ MFA ต่างหากที่เป็น Controls</p>
</section>

</section>

<section class="reading-objective-section reading-structured-objective" id="obj-2-2">

## Objective 2.2: Understand redundancy

ไม่มีระบบ อาคาร หรือโครงสร้างพื้นฐานใดที่ทำงานได้โดยไม่เคยขัดข้องเลย แนวคิด **Redundancy (ความซ้ำซ้อนและทรัพยากรสำรอง)** จึงเชื่อมโยงเข้ากับ **Business Continuity (BC)** และ **Disaster Recovery (DR)** เพื่อลดการพึ่งพาจุดล้มเหลวเดียว (Single Point of Failure) ทำให้ธุรกิจยังเดินหน้าต่อไปได้และกู้คืนระบบ IT กลับมาได้ตามเวลาที่กำหนด

<div id="topic-2-2-bc-foundations" class="reading-topic-anchor"></div>

### 2.2.1 Business Continuity (BC) Foundations

**คำถามตั้งต้น:** *องค์กรจะยังคงดำเนินธุรกิจต่อไปได้อย่างไร เมื่อสภาพแวดล้อมการทำงานปกติใช้งานไม่ได้?*

**Business Continuity (BC)** คือ **ความสามารถขององค์กร (Organizational Capability)** ในการดำเนินกิจกรรมและบริการทางธุรกิจที่สำคัญต่อไปได้ทั้งในระหว่างและหลังเกิดเหตุหยุดชะงัก (**Disruption**) คำจำที่ตรงประเด็นที่สุดสำหรับข้อสอบคือ **"Keep the business running"**

สิ่งสำคัญที่ต้องแยกให้ขาดตั้งแต่แรกคือ **BC ไม่ใช่แค่การกู้คืนระบบ IT** แต่เป็นระบบนิเวศความต่อเนื่องทั้งองค์กรที่เชื่อม **Critical Operations** เข้ากับองค์ประกอบสนับสนุนทั้ง 5 มิติซึ่งทำงานเกื้อหนุนกันตลอดเวลา (ไม่ใช่ขั้นตอนเรียงลำดับ):

<figure class="re-figure" tabindex="0">
<svg id="d2-bc-ecosystem" class="reading-diagram-svg" viewBox="0 0 720 286" role="img" aria-label="แผนภาพระบบนิเวศ Business Continuity เชื่อม Critical Operations กับ 5 มิติสนับสนุน ได้แก่ People, Processes, Facilities, Suppliers และ Technology">
<line x1="360" y1="126" x2="146" y2="54" stroke="var(--line)" stroke-width="1.8" stroke-dasharray="4 3"></line>
<line x1="360" y1="126" x2="360" y2="54" stroke="var(--line)" stroke-width="1.8" stroke-dasharray="4 3"></line>
<line x1="360" y1="126" x2="574" y2="54" stroke="var(--line)" stroke-width="1.8" stroke-dasharray="4 3"></line>
<line x1="360" y1="168" x2="232" y2="220" stroke="var(--line)" stroke-width="1.8" stroke-dasharray="4 3"></line>
<line x1="360" y1="168" x2="488" y2="220" stroke="var(--line)" stroke-width="1.8" stroke-dasharray="4 3"></line>
<rect x="200" y="114" width="320" height="66" rx="12" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2"></rect>
<text x="360" y="142" text-anchor="middle" font-size="16.5" style="font-weight:700" fill="var(--re-viz-blue)">Critical Operations</text>
<text x="360" y="165" text-anchor="middle" font-size="13.5" style="font-weight:400" fill="var(--text)">Keep the business running · รักษางานหลักให้เดินต่อ</text>
<rect x="46" y="16" width="200" height="58" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<g transform="translate(60, 33)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="3.5"></circle><path d="M3 18v-1a5 5 0 0 1 10 0v1"></path><circle cx="16.5" cy="8" r="2.5"></circle><path d="M16.5 13a4 4 0 0 1 3.5 4v1"></path></g>
<text x="94" y="42" font-size="14.5" style="font-weight:700" fill="var(--text)">People</text>
<text x="94" y="61" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">บุคลากรและทีมทดแทน</text>
<rect x="260" y="16" width="200" height="58" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<g transform="translate(274, 33)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="13" y="12" width="7" height="7" rx="1.5"></rect><path d="M10 6.5h4a2 2 0 0 1 2 2V12"></path></g>
<text x="308" y="42" font-size="14.5" style="font-weight:700" fill="var(--text)">Processes</text>
<text x="308" y="61" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">ขั้นตอนและงานสำรอง</text>
<rect x="474" y="16" width="200" height="58" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<g transform="translate(488, 33)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="14" height="17" rx="1.5"></rect><line x1="8" y1="7" x2="10" y2="7"></line><line x1="12" y1="7" x2="14" y2="7"></line><line x1="8" y1="11" x2="10" y2="11"></line><line x1="12" y1="11" x2="14" y2="11"></line><path d="M9 20v-4h4v4"></path></g>
<text x="522" y="42" font-size="14.5" style="font-weight:700" fill="var(--text)">Facilities</text>
<text x="522" y="61" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">อาคารและพื้นที่สำรอง</text>
<rect x="122" y="212" width="220" height="58" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<g transform="translate(136, 229)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="12" height="9" rx="1.5"></rect><path d="M14 9h4l2 3v3h-6"></path><circle cx="6.5" cy="17" r="2"></circle><circle cx="16.5" cy="17" r="2"></circle></g>
<text x="170" y="238" font-size="14.5" style="font-weight:700" fill="var(--text)">Suppliers</text>
<text x="170" y="257" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">คู่ค้าและห่วงโซ่อุปทานสำรอง</text>
<rect x="378" y="212" width="220" height="58" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<g transform="translate(392, 229)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="16" height="6" rx="1.5"></rect><rect x="3" y="13" width="16" height="6" rx="1.5"></rect><circle cx="7" cy="7" r="0.8" fill="var(--re-viz-green)"></circle><circle cx="7" cy="16" r="0.8" fill="var(--re-viz-green)"></circle></g>
<text x="426" y="238" font-size="14.5" style="font-weight:700" fill="var(--text)">Technology</text>
<text x="426" y="257" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">ระบบ IT และโครงข่ายที่จำเป็น</text>
</svg>
<figcaption>ทั้ง 5 มิติเป็นองค์ประกอบสนับสนุนที่ทำงานร่วมกันเพื่อรักษากิจกรรมธุรกิจสำคัญ ไม่ใช่ลำดับขั้นตามเวลา — เทคโนโลยีจึงเป็นเพียงหนึ่งในห้ามิติของ Business Continuity</figcaption>
</figure>

<figure class="re-figure" tabindex="0">
<svg id="d2-bc-office-continuity" class="reading-diagram-svg" viewBox="0 0 720 164" role="img" aria-label="ตัวอย่างเมื่อสำนักงานหลักใช้งานไม่ได้ องค์กรย้ายพนักงานไปปฏิบัติงานจากสถานที่สำรองหรือทำงานทางไกลเพื่อให้ลูกค้ายังได้รับบริการต่อเนื่อง">
<rect x="16" y="16" width="292" height="132" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-red)" stroke-width="1.6"></rect>
<g transform="translate(32, 30)" fill="none" stroke="var(--re-viz-red)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="14" height="17" rx="1.5"></rect><line x1="2" y1="2" x2="20" y2="20"></line><path d="M9 20v-4h4v4"></path></g>
<text x="64" y="45" font-size="12.5" style="font-weight:700" fill="var(--re-viz-red)">DISRUPTED · สภาพแวดล้อมปกติหยุดชะงัก</text>
<text x="36" y="76" font-size="15.5" style="font-weight:700" fill="var(--text)">สำนักงานหลักเข้าใช้งานไม่ได้</text>
<text x="36" y="102" font-size="13.5" style="font-weight:400" fill="var(--text-dim)">ไฟดับ น้ำท่วม หรืออาคารถูกปิดชั่วคราว</text>
<text x="36" y="126" font-size="13" style="font-weight:400" fill="var(--text-dim)">พนักงานไม่สามารถเข้าปฏิบัติงานที่โต๊ะเดิมได้</text>
<line x1="320" y1="82" x2="386" y2="82" stroke="var(--re-viz-blue)" stroke-width="2.5"></line>
<polygon points="386,75 400,82 386,89" fill="var(--re-viz-blue)"></polygon>
<text x="360" y="68" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="var(--re-viz-blue)">BC Action</text>
<rect x="412" y="16" width="292" height="132" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.6"></rect>
<g transform="translate(428, 30)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="16" height="11" rx="1.5"></rect><line x1="1" y1="18" x2="21" y2="18"></line></g>
<text x="460" y="45" font-size="12.5" style="font-weight:700" fill="var(--re-viz-green)">CONTINUING · ธุรกิจยังให้บริการต่อได้</text>
<text x="432" y="76" font-size="15.5" style="font-weight:700" fill="var(--text)">ย้ายไปสถานที่สำรอง / Remote Work</text>
<text x="432" y="102" font-size="13.5" style="font-weight:400" fill="var(--text-dim)">พนักงานใช้แล็ปท็อปและช่องทางสำรองรับลูกค้า</text>
<text x="432" y="126" font-size="13" style="font-weight:400" fill="var(--text-dim)">บริการสำคัญยังเดินต่อแม้ยังไม่ได้กู้สำนักงานเดิม</text>
</svg>
<figcaption>แก่นของ Business Continuity คือการทำให้บริการลูกค้าเดินหน้าต่อได้ แม้สถานที่ทำงานหลักยังไม่กลับมาใช้งานได้</figcaption>
</figure>

#### เหตุหยุดชะงัก (Disruptions) 8 รูปแบบที่องค์กรต้องเตรียมรับมือ

เหตุรบกวนไม่ได้จำกัดอยู่แค่การโจมตีทางไซเบอร์ องค์กรจึงต้องเตรียมความต่อเนื่องให้ครอบคลุมเหตุการณ์ทั้ง 8 หมวดหลัก:

<figure class="re-figure" tabindex="0">
<svg id="d2-bc-disruptions" class="reading-diagram-svg" viewBox="0 0 720 260" role="img" aria-label="หมวดหมู่เหตุหยุดชะงัก 8 รูปแบบ ได้แก่ Natural Disasters, Loss of Facilities, Power Outages, Equipment Failures, Network Outages, Cyberattacks, Pandemics และ Supply-Chain Disruptions">
<rect x="16" y="14" width="336" height="52" rx="8" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"></rect>
<g transform="translate(28, 28)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a4 4 0 0 1 .5-7.9A5 5 0 0 1 14 4.5a3.5 3.5 0 0 1 1 6.9"></path><path d="M3 18c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 5 0"></path></g>
<text x="60" y="36" font-size="14" style="font-weight:700" fill="var(--text)">Natural Disasters</text>
<text x="60" y="55" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">อุทกภัย วาตภัย แผ่นดินไหว เพลิงไหม้</text>

<rect x="368" y="14" width="336" height="52" rx="8" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"></rect>
<g transform="translate(380, 28)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="14" height="17" rx="1.5"></rect><line x1="2" y1="2" x2="20" y2="20"></line></g>
<text x="412" y="36" font-size="14" style="font-weight:700" fill="var(--text)">Loss of Facilities</text>
<text x="412" y="55" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">สำนักงานใหญ่หรือดาต้าเซ็นเตอร์เข้าใช้งานไม่ได้</text>

<rect x="16" y="76" width="336" height="52" rx="8" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"></rect>
<g transform="translate(28, 90)" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L5 13h6l-1 9 9-12h-6z"></path></g>
<text x="60" y="98" font-size="14" style="font-weight:700" fill="var(--text)">Power Outages</text>
<text x="60" y="117" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">ไฟฟ้าหลักดับหรือระบบจ่ายพลังงานล้มเหลว</text>

<rect x="368" y="76" width="336" height="52" rx="8" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"></rect>
<g transform="translate(380, 90)" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="16" height="6" rx="1.5"></rect><rect x="3" y="13" width="16" height="6" rx="1.5"></rect><line x1="15" y1="15" x2="18" y2="18"></line></g>
<text x="412" y="98" font-size="14" style="font-weight:700" fill="var(--text)">Equipment Failures</text>
<text x="412" y="117" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">ฮาร์ดแวร์หลัก เมนเฟรม หรือสตอเรจเสียหาย</text>

<rect x="16" y="138" width="336" height="52" rx="8" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"></rect>
<g transform="translate(28, 152)" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8a12 12 0 0 1 16 0"></path><path d="M6.5 12a7.5 7.5 0 0 1 9 0"></path><circle cx="11" cy="16" r="1.2" fill="var(--re-viz-amber)"></circle><line x1="3" y1="3" x2="19" y2="19"></line></g>
<text x="60" y="160" font-size="14" style="font-weight:700" fill="var(--text)">Network Outages</text>
<text x="60" y="179" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">โครงข่ายสื่อสารหรือบริการอินเทอร์เน็ตล่ม</text>

<rect x="368" y="138" width="336" height="52" rx="8" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"></rect>
<g transform="translate(380, 152)" fill="none" stroke="var(--re-viz-red)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 2l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V5l7-3z"></path><line x1="11" y1="7" x2="11" y2="12"></line><circle cx="11" cy="15" r="0.8" fill="var(--re-viz-red)"></circle></g>
<text x="412" y="160" font-size="14" style="font-weight:700" fill="var(--text)">Cyberattacks</text>
<text x="412" y="179" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">Ransomware, DDoS และการบุกรุกเครือข่าย</text>

<rect x="16" y="200" width="336" height="52" rx="8" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"></rect>
<g transform="translate(28, 214)" fill="none" stroke="var(--re-viz-red)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="11" y1="7" x2="11" y2="15"></line><line x1="7" y1="11" x2="15" y2="11"></line></g>
<text x="60" y="222" font-size="14" style="font-weight:700" fill="var(--text)">Pandemics</text>
<text x="60" y="241" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">โรคระบาดร้ายแรงที่กระทบความพร้อมบุคลากร</text>

<rect x="368" y="200" width="336" height="52" rx="8" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"></rect>
<g transform="translate(380, 214)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="11" height="9" rx="1.5"></rect><path d="M13 9h4l2 3v3h-6"></path><circle cx="6" cy="17" r="1.8"></circle><circle cx="16" cy="17" r="1.8"></circle></g>
<text x="412" y="222" font-size="14" style="font-weight:700" fill="var(--text)">Supply-Chain Disruptions</text>
<text x="412" y="241" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">ห่วงโซ่อุปทานหรือผู้ให้บริการภายนอกหยุดกะทันหัน</text>
</svg>
<figcaption>ทั้ง 8 หมวดครอบคลุมตั้งแต่ภัยธรรมชาติและอาคารสถานที่ ระบบไฟฟ้า–ฮาร์ดแวร์–โครงข่าย ไปจนถึงภัยไซเบอร์ โรคระบาด และคู่ค้าภายนอก</figcaption>
</figure>

<div id="topic-2-2-bcp-components" class="reading-topic-anchor"></div>

### 2.2.2 The Business Continuity Plan (BCP)

**คำถามตั้งต้น:** *องค์กรต้องเตรียมอะไรไว้ล่วงหน้าก่อนเหตุหยุดชะงักจะเกิดขึ้น?*

แยกคำคู่สอบให้ชัดก่อนเริ่ม: **BC** คือ *ความสามารถขององค์กร* ในการเดินธุรกิจต่อเนื่อง ส่วน **Business Continuity Plan (BCP)** คือ **เอกสารแผนปฏิบัติการที่เป็นลายลักษณ์อักษร** ที่ระบุรายละเอียดไว้ล่วงหน้าว่าเมื่อเกิดเหตุหยุดชะงัก องค์กรจะรักษา **Critical Operations** อย่างไร

องค์ประกอบทั้ง 8 ส่วนของ BCP ทำหน้าที่เป็นคู่มืออ้างอิงเชิงปฏิบัติการที่ตอบคำถามสำคัญคนละข้อ (**ไม่ใช่ขั้นตอนที่ต้องทำเรียง 1 → 8 แบบตายตัว**):

<section class="re-example">
<h4><span class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="8" y1="13" x2="16" y2="13"></line><line x1="8" y1="17" x2="13" y2="17"></line></svg><span>เอกสารแผนปฏิบัติการตัวอย่าง: Business Continuity Plan (BCP · Illustrative Operational Blueprint)</span></span></h4>
<p><code>DOC-TYPE: OPERATIONAL REFERENCE · SCOPE: 8 CORE SECTIONS (NON-SEQUENTIAL)</code> — ในแผน BCP หนึ่งฉบับ แต่ละหมวดถูกจัดเตรียมไว้ล่วงหน้าเพื่อตอบคำถามเฉพาะหน้าของทีมรับมือเหตุฉุกเฉิน โดยสามารถหยิบใช้อ้างอิงควบคู่กันได้ทันที:</p>

| หมวดในแผน BCP | คำถามปฏิบัติการที่ตอบ (Operational Question) | ตัวอย่างรายละเอียดในแผน |
|---|---|---|
| <span class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect><path d="M10 6.5h4a2 2 0 0 1 2 2V14"></path></svg><strong>Critical Business Processes</strong></span> | กิจกรรมธุรกิจใดห้ามหยุดนาน? | การรับฝาก–ถอนเงิน การรับชำระเงิน หรือการจ่ายยาฉุกเฉิน |
| <span class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="9" cy="7" r="3.5"></circle><path d="M3 20v-1a5 5 0 0 1 10 0v1"></path><polyline points="16 11 18 13 22 9"></polyline></svg><strong>Roles and Responsibilities</strong></span> | ใครตัดสินใจและรับผิดชอบส่วนใด? | สายการบังคับบัญชา ผู้นำทีมบริหารความต่อเนื่อง และผู้ประสานแต่ละฝ่าย |
| <span class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg><strong>Communication Procedures</strong></span> | ต้องติดต่อใครและแจ้งเตือนอย่างไร? | แผนสื่อสารฉุกเฉินกับพนักงาน ผู้บริหาร ลูกค้า คู่ค้า และสื่อมวลชน |
| <span class="re-icon-inline is-green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="4" y="3" width="16" height="18" rx="1.5"></rect><line x1="9" y1="8" x2="11" y2="8"></line><line x1="13" y1="8" x2="15" y2="8"></line><path d="M9 21v-5h6v5"></path></svg><strong>Alternate Work Locations</strong></span> | พนักงานจะย้ายไปทำงานที่ไหน? | สำนักงานสำรอง สาขาต่างจังหวัด หรือระบบที่รองรับ Remote Work |
| <span class="re-icon-inline is-green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="9" cy="7" r="3"></circle><path d="M3 20v-1a5 5 0 0 1 10 0v1"></path><circle cx="17" cy="8" r="2.5"></circle><path d="M17 13a4 4 0 0 1 4 4v3"></path></svg><strong>Backup Personnel</strong></span> | ใครปฏิบัติหน้าที่แทนเมื่อคนหลักไม่พร้อม? | รายชื่อบุคลากรตัวแทนที่ผ่านการฝึกและมีสิทธิ์พร้อมทำงานทันที |
| <span class="re-icon-inline is-green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2" y="6" width="12" height="10" rx="1.5"></rect><path d="M14 9h4l3 3v4h-7"></path><circle cx="6.5" cy="18" r="2"></circle><circle cx="17.5" cy="18" r="2"></circle></svg><strong>Alternate Suppliers</strong></span> | คู่ค้าหรือผู้บริการรายใดทดแทนได้? | ผู้จัดส่งสินค้า วัตถุดิบ อะไหล่ หรือผู้ให้บริการสำรองที่มีข้อตกลงล่วงหน้า |
| <span class="re-icon-inline is-amber"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="6" rx="1.5"></rect><rect x="3" y="14" width="18" height="6" rx="1.5"></rect><circle cx="7" cy="7" r="0.8" fill="currentColor"></circle><circle cx="7" cy="17" r="0.8" fill="currentColor"></circle></svg><strong>Essential Technology &amp; Systems</strong></span> | ระบบขั้นต่ำใดที่ต้องใช้เดินธุรกิจ? | บัญชีระบบ แอปพลิเคชัน แล็ปท็อป และโครงข่ายขั้นต่ำที่จำเป็นต่อภาวะฉุกเฉิน |
| <span class="re-icon-inline is-amber"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><line x1="10" y1="6" x2="20" y2="6"></line><line x1="10" y1="12" x2="20" y2="12"></line><line x1="10" y1="18" x2="20" y2="18"></line><polyline points="4 6 5.5 7.5 8 5"></polyline><polyline points="4 12 5.5 13.5 8 11"></polyline><circle cx="5.5" cy="18" r="1.2"></circle></svg><strong>Recovery Priorities</strong></span> | กระบวนการใดต้องฟื้นฟูก่อน–หลัง? | ลำดับความเร่งด่วนในการฟื้นฟูฟังก์ชันงานต่าง ๆ ตามความสำคัญทางธุรกิจ |

<p class="re-takeaway"><strong>จุดแยกสำหรับข้อสอบ:</strong> <strong>BC</strong> = ความสามารถ/แนวคิดในการดำเนินธุรกิจต่อเนื่อง · <strong>BCP</strong> = เอกสารแผนปฏิบัติการที่รวบรวมองค์ประกอบทั้ง 8 ด้านไว้ล่วงหน้าเพื่อให้ทุกทีมหยิบใช้งานได้ทันที</p>
</section>

<div id="topic-2-2-bia" class="reading-topic-anchor"></div>

### 2.2.3 Business Impact Analysis (BIA)

**คำถามตั้งต้น:** *องค์กรจะตัดสินใจได้อย่างไรว่าสิ่งใดต้องกู้คืนก่อน และต้องกู้คืนเร็วแค่ไหน?*

ก่อนจะเลือกซื้อศูนย์สำรองราคาแพงหรือกำหนดเป้าหมายกู้คืนแบบคาดเดา องค์กรต้องประเมิน **ผลกระทบต่อธุรกิจ** อย่างเป็นระบบก่อนว่ากระบวนการใดสำคัญที่สุด มีจุดพึ่งพาอะไร และหากหยุดชะงักจะสร้างผลกระทบด้าน **การเงิน (Financial)**, **การดำเนินงาน (Operational)**, **กฎหมาย (Legal)**, **กฎระเบียบข้อบังคับ (Regulatory)** และ **ชื่อเสียง (Reputational)** มากน้อยเพียงใด กระบวนการที่ทำหน้าที่เป็น **สะพานเชื่อม (Bridge)** ระหว่างความต้องการของฝั่งธุรกิจกับข้อกำหนดการกู้คืนของฝั่งเทคโนโลยีคือ **Business Impact Analysis (BIA)**

<figure class="re-figure" tabindex="0">
<svg id="d2-bia-bridge" class="reading-diagram-svg" viewBox="0 0 720 226" role="img" aria-label="แผนภาพแสดงบทบาทของ BIA ที่เชื่อม Business Needs ไปสู่ IT Recovery Requirements ผ่าน 4 ผลลัพธ์หลัก ได้แก่ Critical Functions และ Dependencies, ผลกระทบทั้ง 5 ด้าน (Financial, Operational, Legal, Regulatory, Reputational), MTD และ Recovery Priorities">
<rect x="14" y="42" width="156" height="142" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
<g transform="translate(80, 52)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"></rect><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></g>
<text x="92" y="96" text-anchor="middle" font-size="15" style="font-weight:700" fill="var(--text)">Business Needs</text>
<text x="92" y="121" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text-dim)">บริการหลักขององค์กร</text>
<text x="92" y="143" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text-dim)">ความเสี่ยงด้านรายได้</text>
<text x="92" y="165" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text-dim)">กฎหมายและความเชื่อมั่น</text>
<line x1="170" y1="113" x2="200" y2="113" stroke="var(--re-viz-blue)" stroke-width="2.5"></line>
<polygon points="200,107 212,113 200,119" fill="var(--re-viz-blue)"></polygon>
<rect x="214" y="14" width="292" height="198" rx="11" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2"></rect>
<g transform="translate(222, 25)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></g>
<text x="376" y="44" text-anchor="middle" font-size="16" style="font-weight:700" fill="var(--re-viz-blue)">BIA · Business Impact Analysis</text>
<line x1="232" y1="58" x2="488" y2="58" stroke="var(--line)" stroke-width="1"></line>
<text x="234" y="85" font-size="13" style="font-weight:600" fill="var(--text)">• Critical Functions &amp; Dependencies</text>
<text x="234" y="115" font-size="13" style="font-weight:600" fill="var(--text)">• ผลกระทบ 5 ด้าน (การเงิน–กฎหมาย–ชื่อเสียง)</text>
<text x="234" y="145" font-size="13" style="font-weight:600" fill="var(--text)">• Maximum Tolerable Downtime (MTD)</text>
<text x="234" y="175" font-size="13" style="font-weight:600" fill="var(--text)">• Recovery Priorities (ลำดับการฟื้นฟู)</text>
<line x1="506" y1="113" x2="536" y2="113" stroke="var(--re-viz-green)" stroke-width="2.5"></line>
<polygon points="536,107 548,113 536,119" fill="var(--re-viz-green)"></polygon>
<rect x="550" y="42" width="156" height="142" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.5"></rect>
<g transform="translate(616, 52)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="6" rx="1.5"></rect><rect x="3" y="14" width="18" height="6" rx="1.5"></rect><circle cx="7" cy="7" r="0.8" fill="var(--re-viz-green)"></circle><circle cx="7" cy="17" r="0.8" fill="var(--re-viz-green)"></circle></g>
<text x="628" y="96" text-anchor="middle" font-size="15" style="font-weight:700" fill="var(--re-viz-green)">IT Recovery Req.</text>
<text x="628" y="121" text-anchor="middle" font-size="13" style="font-weight:600" fill="var(--text)">เป้าหมาย RTO &amp; RPO</text>
<text x="628" y="143" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">ลำดับกู้คืนระบบ IT</text>
<text x="628" y="165" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">เลือก Backup / Site</text>
</svg>
<figcaption>BIA ช่วยให้การลงทุนด้านเทคโนโลยียึดโยงกับผลกระทบทางธุรกิจทั้ง 5 ด้านจริง ไม่ใช่ตั้งค่า RTO/RPO ลอย ๆ — ทั้งนี้ผล BIA ชี้แนะเป้าหมายและลำดับความสำคัญ แต่ <strong>MTD ไม่ใช่สูตรคำนวณตรงสำหรับทั้ง RTO และ RPO</strong> เพราะ RPO ขึ้นกับอัตราการเปลี่ยนแปลงของข้อมูลและขีดความสามารถของระบบสำรองข้อมูลด้วย</figcaption>
</figure>

#### มิติผลกระทบทางธุรกิจที่ BIA ประเมินก่อนกำหนดเป้าหมายกู้คืน (5 ด้าน โดยจัด Legal และ Regulatory ไว้ในกลุ่มเดียวกัน)

<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"></circle><path d="M14.5 9.5c0-1.1-1.1-2-2.5-2s-2.5.9-2.5 2 1.1 2 2.5 2 2.5.9 2.5 2-1.1 2-2.5 2-2.5-.9-2.5-2"></path><line x1="12" y1="6" x2="12" y2="18"></line></svg><div><strong>Financial Impact (ผลกระทบทางการเงิน):</strong> ยอดขายที่หายไป รายได้สะดุด ค่าปรับ SLA และค่าใช้จ่ายในการกู้คืนฉุกเฉิน</div></li>
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg><div><strong>Operational Impact (ผลกระทบต่อการดำเนินงาน):</strong> คอขวดของงานบริการ งานค้างสะสม และการหยุดชะงักของกระบวนการที่พึ่งพากัน</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><line x1="12" y1="3" x2="12" y2="21"></line><path d="M5 7h14"></path><path d="M5 7l-2.5 6a3 3 0 0 0 5 0L5 7z"></path><path d="M19 7l-2.5 6a3 3 0 0 0 5 0L19 7z"></path></svg><div><strong>Legal &amp; Regulatory Impact (ผลกระทบทางกฎหมายและข้อบังคับ):</strong> การผิดสัญญาทางกฎหมายหรือข้อกำหนดกำกับดูแลที่บังคับใช้กับข้อมูลและบริการ</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 2l7 4v5c0 4.8-3 8.8-7 11-4-2.2-7-6.2-7-11V6l7-4z"></path><polyline points="9 12 11 14 15 10"></polyline></svg><div><strong>Reputational Impact (ผลกระทบต่อชื่อเสียงและความเชื่อมั่น):</strong> การสูญเสียความไว้วางใจของลูกค้า คู่ค้า และผู้มีส่วนได้ส่วนเสียในระยะยาว</div></li>
</ul>

#### การจัดสรรเวลา RTO ภายใต้เพดาน MTD (สัดส่วนเวลาจริง 4 ชั่วโมง)

**Maximum Tolerable Downtime (MTD)** คือเพดานระยะเวลาหยุดชะงักรวมสูงสุดที่ธุรกิจยอมรับได้ตั้งแต่เกิดเหตุจนกระบวนการธุรกิจกลับมาให้บริการจริง ดังนั้นเป้าหมายกู้คืนระบบ IT (**RTO**) ต้องอยู่ภายใต้เพดานบนสุดนี้ ($RTO \le MTD$) — หาก $RTO \gt MTD$ อาจเกิดผลกระทบเกินระดับที่องค์กรยอมรับได้ก่อนที่ฝ่าย IT จะกู้ระบบเสร็จสิ้น ที่สำคัญ การจัดสรรเวลาทั้งหมดให้ฝั่ง IT กู้เครื่องอาจทำให้ไม่เหลือเวลาสำหรับตรวจสอบข้อมูลและจัดการรายการค้าง (**Work Recovery Allowance**) ก่อนเปิดบริการจริง:

<figure class="re-figure" tabindex="0">
<svg id="d2-bia-mtd-rto-bar" class="reading-diagram-svg" viewBox="0 0 720 184" role="img" aria-label="แผนภาพสัดส่วนเวลาจริงเปรียบเทียบ MTD 4 ชั่วโมง โดยแบ่งเป็น RTO 3 ชั่วโมง (75 เปอร์เซ็นต์) และเวลาฟื้นฟูงานและตรวจสอบอีก 1 ชั่วโมง (25 เปอร์เซ็นต์)">
<text x="360" y="28" text-anchor="middle" font-size="15.5" style="font-weight:700" fill="var(--text)">MTD = 4 ชั่วโมง (เพดานเวลาหยุดชะงักรวมของธุรกิจ)</text>
<line x1="40" y1="42" x2="680" y2="42" stroke="var(--re-viz-red)" stroke-width="2"></line>
<line x1="40" y1="36" x2="40" y2="50" stroke="var(--re-viz-red)" stroke-width="2"></line>
<line x1="680" y1="36" x2="680" y2="50" stroke="var(--re-viz-red)" stroke-width="2"></line>
<rect x="40" y="60" width="478" height="60" rx="8" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="2"></rect>
<text x="279" y="87" text-anchor="middle" font-size="16.5" style="font-weight:700" fill="var(--re-viz-blue)">RTO = 3 ชั่วโมง (75%)</text>
<text x="279" y="109" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text)">เป้าหมายกู้คืนระบบ IT ให้พร้อมใช้งาน</text>
<rect x="522" y="60" width="158" height="60" rx="8" fill="var(--panel-2)" stroke="var(--re-viz-amber)" stroke-width="2"></rect>
<text x="601" y="87" text-anchor="middle" font-size="15.5" style="font-weight:700" fill="var(--re-viz-amber)">1 ชั่วโมง (25%)</text>
<text x="601" y="109" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text)">ตรวจข้อมูลและงานค้าง</text>
<line x1="40" y1="126" x2="40" y2="136" stroke="var(--text-dim)" stroke-width="1.5"></line>
<line x1="520" y1="126" x2="520" y2="136" stroke="var(--re-viz-blue)" stroke-width="1.5"></line>
<line x1="680" y1="126" x2="680" y2="136" stroke="var(--re-viz-red)" stroke-width="1.5"></line>
<text x="40" y="154" font-size="13" style="font-weight:700" fill="var(--text)">0 ชม.</text>
<text x="40" y="172" font-size="12" style="font-weight:400" fill="var(--text-dim)">เริ่มหยุดชะงัก</text>
<text x="516" y="154" text-anchor="end" font-size="13" style="font-weight:700" fill="var(--re-viz-blue)">3 ชม.</text>
<text x="516" y="172" text-anchor="end" font-size="12" style="font-weight:400" fill="var(--text-dim)">IT กู้คืนเสร็จ</text>
<text x="680" y="154" text-anchor="end" font-size="13" style="font-weight:700" fill="var(--re-viz-red)">4 ชม.</text>
<text x="680" y="172" text-anchor="end" font-size="12" style="font-weight:400" fill="var(--re-viz-red)">เพดาน MTD</text>
</svg>
<figcaption>ตัวอย่างการจัดสรรตามสัดส่วนจริง: หาก MTD = 4 ชั่วโมง การตั้ง RTO = 3 ชั่วโมงจะเหลือเวลาอีก 1 ชั่วโมงให้ฝ่ายธุรกิจตรวจสอบข้อมูลและเปิดบริการทันเวลา ทั้งนี้ <strong>การหยุดชะงักจริงเกิน MTD ไม่ได้หมายความว่าองค์กรจะล่มสลายเสมอไป</strong> แต่ชี้ว่าผลกระทบเกินขีดความทนทานที่วางแผนไว้และต้องทบทวนแผน</figcaption>
</figure>

นอกจากนี้ อย่าสับสนระหว่าง **BIA** กับ **Risk Assessment** ในข้อสอบ เพราะสองกระบวนการนี้ตอบคำถามคนละข้อกัน:

<div class="re-compare">
<section class="re-compare-item">
<p class="re-status is-allowed"><span class="re-icon-inline is-green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg><span>Business Impact Analysis (BIA)</span></span></p>
<ul class="re-rows">
<li><strong>คำถามหลัก:</strong> หากกระบวนการธุรกิจสำคัญหยุดชะงัก จะเกิดผลกระทบมากแค่ไหนและทนหยุดได้นานเท่าไร?</li>
<li><strong>ผลลัพธ์หลัก:</strong> Critical Functions, Dependencies, <strong>MTD</strong> และ <strong>Recovery Priorities</strong> (ป้อนสู่ BCP/DRP)</li>
</ul>
</section>
<section class="re-compare-item">
<p class="re-status"><span class="re-icon-inline is-amber"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><circle cx="12" cy="17" r="0.8" fill="currentColor"></circle></svg><span>Risk Assessment</span></span></p>
<ul class="re-rows">
<li><strong>คำถามหลัก:</strong> ภัยคุกคามและช่องโหว่ใดมีโอกาสเกิดขึ้น และจะส่งผลกระทบระดับใด?</li>
<li><strong>ผลลัพธ์หลัก:</strong> Threat/Vulnerability Analysis, Likelihood × Impact, <strong>Risk Rating</strong> และแนวทาง <strong>Risk Treatment</strong></li>
</ul>
</section>
</div>

<div id="topic-2-2-dr-it-scope" class="reading-topic-anchor"></div>

### 2.2.4 Disaster Recovery (DR) &amp; IT Scope

**คำถามตั้งต้น:** *หลังเกิดเหตุรบกวนร้ายแรง ฝ่าย IT ต้องกู้คืนอะไรบ้างอย่างเจาะจง?*

**Disaster Recovery (DR)** คือชุดของนโยบาย เครื่องมือทางเทคนิค และขั้นตอนปฏิบัติที่ออกแบบมาเพื่อ **กู้คืนโครงสร้างพื้นฐาน IT, ระบบคอมพิวเตอร์ และข้อมูล (IT Infrastructure, Systems, and Data)** หลังเกิดภัยพิบัติหรือเหตุรบกวนร้ายแรง ต่างจาก BC ที่ครอบคลุมคนและอาคาร เพราะ **DR มุ่งเน้นเฉพาะฝั่งเทคโนโลยี (IT-Focused Recovery)** ได้แก่ **Servers, Databases, Applications, Networks, Storage และ Data**

หลักคิดสำคัญทางสถาปัตยกรรมคือ **เมื่อศูนย์หลักล่มหรือเสียหาย เราไม่สามารถดึงข้อมูลสดมาจากเครื่องที่พังแล้วได้เสมอไป** การกู้คืนจึงอาศัย **ข้อมูลสำรองหรือการจำลองข้อมูลที่จัดเก็บไว้นอกสถานที่ก่อนเกิดเหตุ (Pre-Incident Off-Site Backup / Replication)** เพื่อนำมา Restore หรือ Failover บนสภาพแวดล้อมสำรอง:

<figure class="re-figure" tabindex="0">
<svg id="d2-dr-architecture" class="reading-diagram-svg" viewBox="0 0 720 330" role="img" aria-label="สถาปัตยกรรมเชิงแนวคิดของ Disaster Recovery แสดง Primary Environment ที่ล่ม และ Secondary Environment ที่กู้คืน Servers, Databases, Applications, Networks, Storage และ Data จาก Pre-Incident Backup หรือ Replication">
<rect x="12" y="14" width="206" height="218" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-red)" stroke-width="1.8" stroke-dasharray="5 3"></rect>
<text x="115" y="40" text-anchor="middle" font-size="14.5" style="font-weight:700" fill="var(--re-viz-red)">Primary Environment</text>
<text x="115" y="59" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--re-viz-red)">OFFLINE / UNAVAILABLE</text>
<rect x="20" y="74" width="92" height="40" rx="6" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<g transform="translate(24, 85)" fill="none" stroke="var(--text-dim)" stroke-width="1.5" aria-hidden="true"><rect x="1" y="2" width="14" height="5" rx="1"></rect><rect x="1" y="10" width="14" height="5" rx="1"></rect></g>
<text x="43" y="99" font-size="12" style="font-weight:600" fill="var(--text-dim)">Servers</text>
<rect x="118" y="74" width="92" height="40" rx="6" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<g transform="translate(122, 85)" fill="none" stroke="var(--text-dim)" stroke-width="1.5" aria-hidden="true"><path d="M2 5c0-1.7 2.7-3 6-3s6 1.3 6 3-2.7 3-6 3-6-1.3-6-3z"></path><path d="M2 5v8c0 1.7 2.7 3 6 3s6-1.3 6-3V5"></path></g>
<text x="140" y="99" font-size="12" style="font-weight:600" fill="var(--text-dim)">Databases</text>
<rect x="20" y="122" width="92" height="40" rx="6" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<g transform="translate(24, 133)" fill="none" stroke="var(--text-dim)" stroke-width="1.5" aria-hidden="true"><rect x="1" y="2" width="14" height="12" rx="1.5"></rect><line x1="1" y1="6" x2="15" y2="6"></line></g>
<text x="44" y="147" font-size="12" style="font-weight:600" fill="var(--text-dim)">Apps</text>
<rect x="118" y="122" width="92" height="40" rx="6" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<g transform="translate(122, 133)" fill="none" stroke="var(--text-dim)" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="6"></circle><line x1="2" y1="8" x2="14" y2="8"></line><path d="M8 2a8.5 8.5 0 0 1 0 12"></path><path d="M8 2a8.5 8.5 0 0 0 0 12"></path></g>
<text x="140" y="147" font-size="12" style="font-weight:600" fill="var(--text-dim)">Networks</text>
<rect x="20" y="170" width="92" height="40" rx="6" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<g transform="translate(24, 181)" fill="none" stroke="var(--text-dim)" stroke-width="1.5" aria-hidden="true"><rect x="1" y="3" width="14" height="10" rx="1.5"></rect><circle cx="11" cy="8" r="1.2"></circle></g>
<text x="44" y="195" font-size="12" style="font-weight:600" fill="var(--text-dim)">Storage</text>
<rect x="118" y="170" width="92" height="40" rx="6" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<g transform="translate(124, 181)" fill="none" stroke="var(--text-dim)" stroke-width="1.5" aria-hidden="true"><path d="M3 2h7l4 4v9H3z"></path><polyline points="10 2 10 6 14 6"></polyline></g>
<text x="145" y="195" font-size="12" style="font-weight:600" fill="var(--text-dim)">Data</text>

<line x1="218" y1="126" x2="290" y2="126" stroke="var(--re-viz-red)" stroke-width="1.8" stroke-dasharray="3 3"></line>
<text x="254" y="114" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-red)">✕ Lost</text>
<text x="254" y="146" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">Pre-Event</text>

<rect x="290" y="72" width="140" height="108" rx="10" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2"></rect>
<g transform="translate(348, 82)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 17h13a4 4 0 0 0 .5-7.9A5.5 5.5 0 0 0 8 7.5a4.5 4.5 0 0 0-3 9.5z"></path></g>
<text x="360" y="122" text-anchor="middle" font-size="13.5" style="font-weight:700" fill="var(--re-viz-blue)">Off-Site / Cloud</text>
<text x="360" y="143" text-anchor="middle" font-size="12.5" style="font-weight:600" fill="var(--text)">Backup &amp; Sync</text>
<text x="360" y="164" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">สำรองไว้ก่อนเหตุ</text>

<line x1="430" y1="126" x2="490" y2="126" stroke="var(--re-viz-green)" stroke-width="2.5"></line>
<polygon points="500,126 488,119 488,133" fill="var(--re-viz-green)"></polygon>
<text x="466" y="112" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-green)">Restore</text>

<rect x="502" y="14" width="206" height="218" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.8"></rect>
<text x="605" y="40" text-anchor="middle" font-size="14.5" style="font-weight:700" fill="var(--re-viz-green)">Secondary Environment</text>
<text x="605" y="59" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--re-viz-green)">FAILOVER / RECOVERY</text>
<rect x="510" y="74" width="92" height="40" rx="6" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.2"></rect>
<g transform="translate(514, 85)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.5" aria-hidden="true"><rect x="1" y="2" width="14" height="5" rx="1"></rect><rect x="1" y="10" width="14" height="5" rx="1"></rect></g>
<text x="533" y="99" font-size="12" style="font-weight:600" fill="var(--text)">Servers</text>
<rect x="608" y="74" width="92" height="40" rx="6" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.2"></rect>
<g transform="translate(612, 85)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.5" aria-hidden="true"><path d="M2 5c0-1.7 2.7-3 6-3s6 1.3 6 3-2.7 3-6 3-6-1.3-6-3z"></path><path d="M2 5v8c0 1.7 2.7 3 6 3s6-1.3 6-3V5"></path></g>
<text x="630" y="99" font-size="12" style="font-weight:600" fill="var(--text)">Databases</text>
<rect x="510" y="122" width="92" height="40" rx="6" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.2"></rect>
<g transform="translate(514, 133)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.5" aria-hidden="true"><rect x="1" y="2" width="14" height="12" rx="1.5"></rect><line x1="1" y1="6" x2="15" y2="6"></line></g>
<text x="534" y="147" font-size="12" style="font-weight:600" fill="var(--text)">Apps</text>
<rect x="608" y="122" width="92" height="40" rx="6" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.2"></rect>
<g transform="translate(612, 133)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="6"></circle><line x1="2" y1="8" x2="14" y2="8"></line><path d="M8 2a8.5 8.5 0 0 1 0 12"></path><path d="M8 2a8.5 8.5 0 0 0 0 12"></path></g>
<text x="630" y="147" font-size="12" style="font-weight:600" fill="var(--text)">Networks</text>
<rect x="510" y="170" width="92" height="40" rx="6" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.2"></rect>
<g transform="translate(514, 181)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.5" aria-hidden="true"><rect x="1" y="3" width="14" height="10" rx="1.5"></rect><circle cx="11" cy="8" r="1.2"></circle></g>
<text x="534" y="195" font-size="12" style="font-weight:600" fill="var(--text)">Storage</text>
<rect x="608" y="170" width="92" height="40" rx="6" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.2"></rect>
<g transform="translate(614, 181)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.5" aria-hidden="true"><path d="M3 2h7l4 4v9H3z"></path><polyline points="10 2 10 6 14 6"></polyline></g>
<text x="635" y="195" font-size="12" style="font-weight:600" fill="var(--text)">Data</text>

<rect x="12" y="246" width="696" height="70" rx="9" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<text x="360" y="273" text-anchor="middle" font-size="13.5" style="font-weight:600" fill="var(--text)">หลักการสำคัญ: เมื่อศูนย์หลักเสียหาย การกู้คืนอาศัย Backup/Replication ที่ส่งออกไว้นอกสถานที่ก่อนเกิดเหตุ</text>
<text x="360" y="298" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">ภาพนี้เป็นสถาปัตยกรรมเชิงแนวคิด (Conceptual Architecture) ไม่ใช่การรับรองผลการกู้คืนโดยไม่ผ่านการทดสอบจริง</text>
</svg>
<figcaption>Disaster Recovery มุ่งฟื้นฟูทั้ง 6 องค์ประกอบ IT (Servers, Databases, Applications, Networks, Storage, Data) ไปยังสภาพแวดล้อมสำรองจากข้อมูลที่สำรองหรือซิงก์ไว้นอกสถานที่ก่อนเกิดเหตุ</figcaption>
</figure>

คุณค่าและประโยชน์หลัก **5 ประการ** ของ Disaster Recovery ได้แก่:

<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15.5 14"></polyline></svg><div><strong>Minimize Downtime &amp; Enable Rapid Recovery:</strong> ลดระยะเวลาที่ระบบ IT หยุดชะงักและกู้คืนงาน IT สำคัญกลับมาให้เร็วและปลอดภัยที่สุด</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z"></path><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6"></path><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"></path></svg><div><strong>Protect Data Integrity &amp; Reduce Data Loss:</strong> ป้องกันการสูญหายของข้อมูลและยืนยันว่าข้อมูลที่กู้กลับมายังถูกต้องสมบูรณ์ ณ จุดเวลาที่เหมาะสม</div></li>
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="3"></rect><rect x="9" y="9" width="9" height="9" rx="1.5"></rect></svg><div><strong>Support Business Continuity:</strong> สนับสนุนให้แผนความต่อเนื่องทางธุรกิจ (BCP) เดินหน้าได้จริง เพราะบริการธุรกิจยุคใหม่พึ่งพาระบบ IT</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 2l7 4v5c0 4.8-3 8.8-7 11-4-2.2-7-6.2-7-11V6l7-4z"></path><polyline points="9 12 11 14 15 10"></polyline></svg><div><strong>Reduce Financial Losses &amp; Maintain Customer Trust:</strong> ลดความเสียหายทางรายได้ที่เกิดจากระบบล่มและรักษาความเชื่อมั่นของลูกค้าผ่านบริการที่เชื่อถือได้</div></li>
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><line x1="12" y1="3" x2="12" y2="21"></line><path d="M5 7h14"></path><path d="M5 7l-2.5 6a3 3 0 0 0 5 0L5 7z"></path><path d="M19 7l-2.5 6a3 3 0 0 0 5 0L19 7z"></path></svg><div><strong>Support Applicable Compliance Requirements:</strong> สนับสนุนการปฏิบัติตามข้อกำหนดที่เกี่ยวข้องกับการคุ้มครองและกู้คืนข้อมูลสำคัญ เช่น บริบทของ <strong>GDPR</strong> (ข้อมูลส่วนบุคคล PII) หรือ <strong>HIPAA</strong> (ข้อมูลสุขภาพ PHI) — <em>ทั้งนี้ แผน DR แบบทั่วไปไม่สามารถรับประกันการผ่านข้อบังคับได้โดยอัตโนมัติ เพราะกฎหมายแต่ละฉบับมีขอบเขตและเงื่อนไขเฉพาะที่แตกต่างกัน</em></div></li>
</ul>

<div id="topic-2-2-bc-vs-dr" class="reading-topic-anchor"></div>

### 2.2.5 BC vs. DR: Scope &amp; Relationship

**คำถามตั้งต้น:** *ทำไมธุรกิจยังสามารถให้บริการต่อได้ แม้ระบบ IT หลักหรือสำนักงานใหญ่จะใช้งานไม่ได้?*

คำตอบอยู่ที่การแยกบทบาทระหว่าง **Business Continuity (BC)** และ **Disaster Recovery (DR)** ให้ขาด: **BC** คือภาพใหญ่ระดับองค์กรที่ทำให้ธุรกิจดำเนินต่อได้ ส่วน **DR** คือความสามารถเฉพาะด้านการกู้คืนระบบ IT และข้อมูลที่ช่วยสนับสนุนให้แผน BC เดินหน้าได้จริง *(ความสัมพันธ์เชิงขอบเขตแบบ DR ⊂ BC สื่อถึงการสนับสนุนกันในเชิงแนวคิด ไม่ใช่ผังสายบังคับบัญชาของทุกองค์กร)*

<figure class="re-figure" tabindex="0">
<svg id="d2-bc-dr-scope" class="reading-diagram-svg" viewBox="0 0 720 268" role="img" aria-label="แผนภาพขอบเขตความสัมพันธ์แสดง Business Continuity เป็นขอบเขตระดับองค์กรทั้งหมด และ Disaster Recovery เป็นขอบเขตเฉพาะการกู้คืน IT และข้อมูลที่อยู่ภายในเพื่อสนับสนุน BC">
<rect x="16" y="14" width="688" height="240" rx="14" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="2"></rect>
<g transform="translate(36, 26)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="1.5"></rect><line x1="9" y1="8" x2="11" y2="8"></line><line x1="13" y1="8" x2="15" y2="8"></line><path d="M9 21v-5h6v5"></path></g>
<text x="68" y="45" font-size="17" style="font-weight:700" fill="var(--re-viz-blue)">BC — Keep the business running</text>
<text x="40" y="70" font-size="13.5" style="font-weight:400" fill="var(--text)">ขอบเขตระดับองค์กร (BCP): People · Processes · Facilities · Suppliers · Technology</text>
<rect x="40" y="90" width="212" height="142" rx="10" fill="var(--panel)" stroke="var(--line)" stroke-width="1.3"></rect>
<g transform="translate(54, 102)" fill="none" stroke="var(--text-dim)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="3"></circle><path d="M3 18v-1a4.5 4.5 0 0 1 9 0v1"></path><circle cx="16.5" cy="8" r="2.2"></circle><path d="M16.5 13a3.5 3.5 0 0 1 3 3.5V18"></path></g>
<text x="82" y="118" font-size="14" style="font-weight:700" fill="var(--text)">Non-IT Continuity</text>
<text x="58" y="146" font-size="13" style="font-weight:400" fill="var(--text-dim)">• สถานที่ทำงานสำรอง</text>
<text x="58" y="170" font-size="13" style="font-weight:400" fill="var(--text-dim)">• บุคลากรตัวแทนและคู่ค้า</text>
<text x="58" y="194" font-size="13" style="font-weight:400" fill="var(--text-dim)">• ขั้นตอน Manual ฉุกเฉิน</text>
<text x="58" y="218" font-size="13" style="font-weight:400" fill="var(--text-dim)">• สื่อสารลูกค้าและสาขา</text>
<rect x="272" y="90" width="408" height="142" rx="12" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="2"></rect>
<g transform="translate(292, 102)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="6" rx="1.5"></rect><rect x="3" y="14" width="18" height="6" rx="1.5"></rect><circle cx="7" cy="7" r="0.8" fill="var(--re-viz-green)"></circle><circle cx="7" cy="17" r="0.8" fill="var(--re-viz-green)"></circle></g>
<text x="324" y="119" font-size="16.5" style="font-weight:700" fill="var(--re-viz-green)">DR — Restore IT and data</text>
<text x="296" y="144" font-size="13" style="font-weight:400" fill="var(--text)">ขอบเขตเฉพาะด้านเทคโนโลยี (DRP) ที่สนับสนุนให้ BC เดินต่อได้</text>
<line x1="296" y1="158" x2="656" y2="158" stroke="var(--line)" stroke-width="1"></line>
<text x="296" y="184" font-size="13.5" style="font-weight:600" fill="var(--text)">Servers · Databases · Applications · Networks · Data</text>
<text x="296" y="210" font-size="13" style="font-weight:400" fill="var(--text-dim)">Backup Restore · Cloud Failover · Hot / Warm / Cold Sites</text>
</svg>
<figcaption>BC ครอบคลุมการเดินธุรกิจทั้งองค์กร ส่วน DR เจาะจงการกู้คืนระบบ IT และข้อมูลเพื่อสนับสนุน BC — ทั้งแผน BCP และ DRP ต้องประสานลำดับความสำคัญจากผล BIA ร่วมกัน</figcaption>
</figure>

| ประเด็นเปรียบเทียบ | Business Continuity (BC) | Disaster Recovery (DR) |
|---|---|---|
| **Primary Focus** | ทำให้ **ธุรกิจโดยรวมดำเนินต่อไปได้** ระหว่างและหลังเหตุหยุดชะงัก | **กู้คืนระบบ IT และข้อมูล** หลังเกิดภัยพิบัติหรือเหตุขัดข้อง |
| **Scope** | กว้างทั้งองค์กร: บุคลากร กระบวนการ อาคาร คู่ค้า กฎหมาย และเทคโนโลยี | เฉพาะด้าน IT: เซิร์ฟเวอร์ Virtual Machines ฐานข้อมูล แอปพลิเคชัน เครือข่าย และข้อมูล |
| **BCP vs. DRP** | **BCP** (Business Continuity Plan) | **DRP** (Disaster Recovery Plan) |
| **Role of BIA** | ใช้ BIA ระบุกระบวนการธุรกิจสำคัญและลำดับความสำคัญ | รับผล BIA ไปกำหนดลำดับการกู้คืนระบบ IT |
| **Recovery Metrics** | มุ่งเพดานความทนทานและการฟื้นฟูธุรกิจ (MTD, RTO และ business recovery) | พึ่งพาตัวชี้วัดทางเทคนิค **RTO** และ **RPO** เป็นหลัก |
| **Operational Examples** | ทำงานทางไกล เปิด Call Center สำรอง ติดต่อคู่ค้าสำรอง ใช้ขั้นตอน Manual | สลับใช้ Cloud Backup กู้ Virtual Machines กู้ฐานข้อมูลจาก Snapshot สลับไป Cloud Recovery Site |

#### สถานการณ์คู่ขนาน: ธนาคารพาณิชย์รับมือน้ำท่วมฉับพลัน 1.5 เมตร

ในช่วงฤดูมรสุม สำนักงานใหญ่และศูนย์ข้อมูลหลักของธนาคารริมแม่น้ำถูกน้ำท่วมฉับพลันสูง **1.5 เมตร** จนชั้นใต้ดินจมน้ำ ไฟฟ้าหลักดับ และเครื่องกำเนิดไฟฟ้าสำรองไม่สามารถทำงานได้ **ประธานคณะกรรมการบริหารความต่อเนื่อง (BC Team Lead)** และ **ผู้จัดการฝ่าย IT Disaster Recovery** **ไม่ได้รอให้ฝ่ายหนึ่งทำเสร็จก่อน** แต่ประกาศใช้ **BCP** และ **DRP** **ปฏิบัติการคู่ขนานกันทันที**:

<figure class="re-figure" tabindex="0">
<svg id="d2-flood-parallel" class="reading-diagram-svg" viewBox="0 0 720 362" role="img" aria-label="เหตุการณ์น้ำท่วม 1.5 เมตรที่สำนักงานใหญ่ธนาคาร แสดงการทำงานคู่ขนานของทีม BCP ที่ให้พนักงาน 300 คนทำงานทางไกลและเปิด Call Center สำรอง กับทีม DRP ที่กู้คืน Mobile Banking และ Core Banking API ภายใน 3 ชั่วโมง แม้สำนักงานใหญ่ใช้งานไม่ได้ 2 สัปดาห์">
<rect x="16" y="14" width="688" height="62" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-red)" stroke-width="1.8"></rect>
<g transform="translate(36, 26)" fill="none" stroke="var(--re-viz-red)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><circle cx="12" cy="17" r="0.8" fill="var(--re-viz-red)"></circle></g>
<text x="374" y="40" text-anchor="middle" font-size="16" style="font-weight:700" fill="var(--re-viz-red)">วิกฤตน้ำท่วมฉับพลัน 1.5 เมตร · ไฟฟ้าหลักและเครื่องปั่นไฟสำรองล้มเหลว</text>
<text x="374" y="62" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text)">ชั้นใต้ดินสำนักงานใหญ่และศูนย์ข้อมูลหลักใช้งานไม่ได้ — ทีม BCP และ DRP เริ่มทำงานพร้อมกัน</text>
<rect x="16" y="92" width="334" height="182" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="1.6"></rect>
<g transform="translate(32, 102)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="3"></circle><path d="M3 18v-1a4.5 4.5 0 0 1 9 0v1"></path><circle cx="16.5" cy="8" r="2.2"></circle><path d="M16.5 13a3.5 3.5 0 0 1 3 3.5V18"></path></g>
<text x="62" y="118" font-size="14.5" style="font-weight:700" fill="var(--re-viz-blue)">BCP Track · รักษาการดำเนินธุรกิจ</text>
<text x="36" y="152" font-size="22" style="font-weight:700" fill="var(--text)">300 Employees</text>
<text x="36" y="174" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">สินเชื่อและบริการทำงานทางไกลอย่างปลอดภัย</text>
<text x="36" y="202" font-size="13" style="font-weight:400" fill="var(--text)">• เปิด Alternate Call Center ที่สาขาต่างจังหวัด</text>
<text x="36" y="226" font-size="13" style="font-weight:400" fill="var(--text)">• ใช้ Manual Emergency รับฝาก–ถอนที่สาขาย่อย</text>
<text x="36" y="254" font-size="12.5" style="font-weight:600" fill="var(--re-viz-blue)">เป้าหมาย: บริการลูกค้าเดินต่อได้ทันที</text>
<rect x="370" y="92" width="334" height="182" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.6"></rect>
<g transform="translate(386, 102)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 17h13a4 4 0 0 0 .5-7.9A5.5 5.5 0 0 0 8 7.5a4.5 4.5 0 0 0-3 9.5z"></path></g>
<text x="416" y="118" font-size="14.5" style="font-weight:700" fill="var(--re-viz-green)">DRP Track · กู้คืนระบบ IT และข้อมูล</text>
<text x="390" y="152" font-size="22" style="font-weight:700" fill="var(--re-viz-green)">3 Hours</text>
<text x="390" y="174" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">กู้ Mobile Banking &amp; Core Banking API กลับมาได้</text>
<text x="390" y="202" font-size="13" style="font-weight:400" fill="var(--text)">• ตัดแยกศูนย์ข้อมูลหลักที่ถูกน้ำท่วมออก</text>
<text x="390" y="226" font-size="13" style="font-weight:400" fill="var(--text)">• Automated Failover สู่ Cloud ต่างภูมิภาค</text>
<text x="390" y="252" font-size="13" style="font-weight:400" fill="var(--text)">• กู้ Snapshot ล่าสุด + ตรวจ Database Integrity</text>
<rect x="16" y="286" width="688" height="62" rx="10" fill="var(--panel)" stroke="var(--line)" stroke-width="1.5"></rect>
<g transform="translate(28, 305)" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></g>
<text x="60" y="325" font-size="20" style="font-weight:700" fill="var(--re-viz-amber)">2 Weeks</text>
<line x1="156" y1="298" x2="156" y2="336" stroke="var(--line)" stroke-width="1.5"></line>
<text x="174" y="313" font-size="14.5" style="font-weight:700" fill="var(--text)">สำนักงานใหญ่ใช้งานไม่ได้นาน 2 สัปดาห์ — แต่ธุรกิจยังคงเดินหน้าตามปกติ</text>
<text x="174" y="335" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">ลูกค้าทำธุรกรรมบนแอปและติดต่อพนักงานได้ต่อเนื่อง เพราะ BCP และ DRP ประสานงานกันคนละหน้าที่</text>
</svg>
<figcaption>การทำงานคู่ขนานของ BCP และ DRP ช่วยแยกบทบาทชัด: BCP ทำให้พนักงาน 300 คนและบริการลูกค้าเดินต่อได้ ส่วน DRP กู้คืนระบบธนาคารกลับมาภายใน 3 ชั่วโมง แม้สำนักงานใหญ่จะปิดนานถึง 2 สัปดาห์</figcaption>
</figure>

<div id="topic-2-2-rto-rpo" class="reading-topic-anchor"></div>

### 2.2.6 RTO and RPO Recovery Metrics

**คำถามตั้งต้น:** *องค์กรยอมสูญเสียข้อมูลได้มากแค่ไหน และต้องกู้คืนการดำเนินงานได้เร็วเพียงใด?*

ทั้ง **RPO** และ **RTO** วัดด้วยหน่วย "เวลา" เหมือนกัน แต่มองจากจุดเกิดเหตุ (**Outage**) ไป **คนละทิศทาง** — ตัวอย่างเช่น หากเซิร์ฟเวอร์หลักเกิดไฟไหม้และดับลงเวลา **17:00 น.** โดยตั้งเป้า **RPO = 30 นาที** (ต้องมีข้อมูลสมบูรณ์อย่างน้อยถึง **16:30 น.**) และ **RTO = 1 ชั่วโมง** (ต้องกู้ระบบให้พร้อมภายใน **18:00 น.**) ช่วง **RTO 1 ชั่วโมง** จะยาวเป็น **2 เท่าของช่วง RPO 30 นาที** ตามสัดส่วนเวลาจริง:

<figure class="re-figure" tabindex="0">
<svg id="d2-rto-rpo-timeline" class="reading-diagram-svg" viewBox="0 0 720 258" role="img" aria-label="เส้นเวลาสัดส่วนจริง 1 ต่อ 2 เปรียบเทียบ RPO 30 นาทีนับย้อนหลังจาก 17:00 ไป 16:30 และ RTO 1 ชั่วโมงนับเดินหน้าจาก 17:00 ไป 18:00">
<rect x="54" y="16" width="232" height="68" rx="9" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="1.6"></rect>
<g transform="translate(68, 25)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z"></path><path d="M4 6v10c0 1.7 3.6 3 8 3s8-1.3 8-3V6"></path></g>
<text x="182" y="44" text-anchor="middle" font-size="17.5" style="font-weight:700" fill="var(--re-viz-blue)">RPO = 30 นาที ←</text>
<text x="170" y="68" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text)">มองย้อนหลัง: ข้อมูลที่ยอมเสียได้</text>
<rect x="298" y="16" width="368" height="68" rx="9" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.6"></rect>
<g transform="translate(314, 25)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15.5 14"></polyline></g>
<text x="492" y="44" text-anchor="middle" font-size="17.5" style="font-weight:700" fill="var(--re-viz-green)">RTO = 1 ชั่วโมง →</text>
<text x="482" y="68" text-anchor="middle" font-size="13" style="font-weight:400" fill="var(--text)">มองไปข้างหน้า: เป้าหมายกู้ระบบ IT (2× ช่วง RPO)</text>
<line x1="54" y1="134" x2="666" y2="134" stroke="var(--line)" stroke-width="2"></line>
<line x1="114" y1="134" x2="260" y2="134" stroke="var(--re-viz-blue)" stroke-width="5"></line>
<polygon points="102,134 116,126 116,142" fill="var(--re-viz-blue)"></polygon>
<line x1="280" y1="134" x2="606" y2="134" stroke="var(--re-viz-green)" stroke-width="5"></line>
<polygon points="618,134 604,126 604,142" fill="var(--re-viz-green)"></polygon>
<circle cx="90" cy="134" r="8" fill="var(--re-viz-blue)"></circle>
<circle cx="270" cy="134" r="10" fill="var(--re-viz-red)"></circle>
<circle cx="630" cy="134" r="8" fill="var(--re-viz-green)"></circle>
<text x="90" y="172" text-anchor="middle" font-size="16" style="font-weight:700" fill="var(--text)">16:30 น.</text>
<text x="90" y="194" text-anchor="middle" font-size="13" style="font-weight:600" fill="var(--re-viz-blue)">Valid Backup</text>
<text x="90" y="214" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">จุดสำรองที่กู้คืนได้</text>
<text x="270" y="172" text-anchor="middle" font-size="16" style="font-weight:700" fill="var(--re-viz-red)">17:00 น.</text>
<text x="270" y="194" text-anchor="middle" font-size="13" style="font-weight:700" fill="var(--re-viz-red)">Outage (T0)</text>
<text x="270" y="214" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">จุดเกิดเหตุระบบล่ม</text>
<text x="630" y="172" text-anchor="middle" font-size="16" style="font-weight:700" fill="var(--text)">18:00 น.</text>
<text x="630" y="194" text-anchor="middle" font-size="13" style="font-weight:600" fill="var(--re-viz-green)">Target IT Restore</text>
<text x="630" y="214" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">เป้าหมายระบบพร้อม</text>
</svg>
<figcaption><strong>ข้อจำกัดและสมมติฐานของภาพ:</strong> จุดสำรอง 16:30 น. เป็นสมมติฐานว่ามี Backup ที่กู้ได้จริงซึ่งสอดคล้องกับเป้าหมาย RPO 30 นาที ส่วน 18:00 น. คือ <strong>เป้าหมาย RTO 1 ชั่วโมง</strong> ไม่ใช่ผลกู้คืนที่ทดสอบแล้ว</figcaption>
</figure>

#### นิยามและบทบาทของ 4 ตัวชี้วัดการกู้คืน

<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z"></path><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6"></path><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"></path></svg><div><strong>Recovery Point Objective (RPO) — มองย้อนหลังเพื่อดู "ช่วงข้อมูลที่ยอมเสียได้"</strong><p>คือ <strong>Maximum Acceptable Data Loss Measured in Time</strong> กำหนดความถี่ของการทำ Backup หรือ Replication โดยตรง (คำถามจำ: <em>"ยอมเสียข้อมูลย้อนหลังได้นานกี่นาทีหรือกี่ชั่วโมง?"</em>)</p></div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15.5 14"></polyline></svg><div><strong>Recovery Time Objective (RTO) — มองไปข้างหน้าเพื่อดู "เป้าหมายเวลากู้คืนระบบ IT"</strong><p>คือ <strong>Target Maximum Restoration Interval</strong> ของระบบ IT หลังเกิดเหตุ ไม่ใช่เวลาหยุดชะงักรวมของธุรกิจทั้งหมด (คำถามจำ: <em>"ระบบ IT หยุดทำงานได้นานที่สุดเท่าไร?"</em>)</p></div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg><div><strong>Work Recovery Time (WRT) — เวลาฟื้นฟูงานหลังระบบ IT กลับมาแล้ว</strong><p>คือเวลาที่ใช้ตรวจความถูกต้องของข้อมูล (Integrity Checks), ทดสอบการเชื่อมต่อ และป้อนรายการธุรกรรมที่ค้างระหว่างระบบล่ม (Catch-up Data Entry) ก่อนเปิดบริการจริง</p></div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><circle cx="12" cy="17" r="0.8" fill="currentColor"></circle></svg><div><strong>Maximum Tolerable Downtime (MTD) — เพดานระยะเวลาหยุดชะงักรวมของธุรกิจ</strong><p>คือระยะเวลารวมสูงสุดตั้งแต่เกิดเหตุจนกระบวนการธุรกิจกลับมาทำงานปกติได้ หากเกิน MTD องค์กรอาจเผชิญผลกระทบเกินขีดความทนทานที่กำหนดไว้</p></div></li>
</ul>

#### แบบจำลองวางแผนอย่างง่าย:

$$MTD \ge RTO + WRT$$

แบบจำลองนี้เป็น **Simplified Planning Model** ที่สมมติว่าช่วง **RTO** และ **WRT** ไม่ซ้อนทับกัน (*ในทางปฏิบัติจริง กิจกรรมบางอย่างอาจทำซ้อนทับกันได้*) และหากการหยุดชะงักจริงเกิน MTD ไม่ได้หมายความว่าองค์กรจะอยู่รอดไม่ได้เสมอไป แต่สะท้อนว่าแผนต้องได้รับการทบทวน

#### ตัวอย่างการคำนวณจริง: เหตุ SAN Storage Controller ล่มในระบบ E-Commerce

แพลตฟอร์มช้อปปิ้งออนไลน์มียอดสั่งซื้อเฉลี่ย **1,000 รายการ/ชั่วโมง** และทำ Database Snapshot อัตโนมัติทุก **2 ชั่วโมง** (10:00, 12:00, 14:00, ...) ต่อมาเวลา **14:00 น.** คอนโทรลเลอร์ของ SAN Storage ล้มเหลวจน **Snapshot รอบ 14:00 น. เสียหายไปด้วย** เหลือจุดสำรองสมบูรณ์ล่าสุดเวลา **12:00 น.** ทีม IT กู้ระบบเสร็จเวลา **17:30 น.** และฝ่ายธุรกิจเปิดร้านกลับมาปกติเวลา **18:00 น.** โดยมีเป้าหมายจาก BIA คือ **RPO = 2 ชม.**, **RTO = 4 ชม.** และ **MTD = 5 ชม.**:

<figure class="re-figure" tabindex="0">
<svg id="d2-ecom-timeline" class="reading-diagram-svg" viewBox="0 0 720 278" role="img" aria-label="เส้นเวลาสัดส่วนจริงกรณี E-Commerce ล่มเวลา 14:00 น. แสดงช่วงข้อมูลหาย 2 ชั่วโมงหรือประมาณ 2,000 คำสั่งซื้อ (12:00 ถึง 14:00), กู้คืน IT จริง 3.5 ชั่วโมง (14:00 ถึง 17:30 เทียบเป้า RTO 4 ชั่วโมง), WRT 0.5 ชั่วโมง (17:30 ถึง 18:00) และเวลารวม 4.0 ชั่วโมงภายในเพดาน MTD 5 ชั่วโมง (19:00)">
<text x="360" y="26" text-anchor="middle" font-size="15" style="font-weight:700" fill="var(--text)">E-Commerce Incident Timeline · เทียบค่าจริง (Actual) กับเป้าหมาย (Target)</text>
<rect x="44" y="42" width="194" height="50" rx="8" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="1.6"></rect>
<text x="141" y="65" text-anchor="middle" font-size="16" style="font-weight:700" fill="var(--re-viz-blue)">≈ 2,000 orders</text>
<text x="141" y="84" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--text)">Data Loss 2 ชม. (≤ RPO 2h)</text>
<rect x="246" y="42" width="256" height="50" rx="8" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.6"></rect>
<text x="374" y="65" text-anchor="middle" font-size="16.5" style="font-weight:700" fill="var(--re-viz-green)">Actual IT = 3.5 ชม.</text>
<text x="374" y="84" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text)">เร็วกว่าเป้าหมาย RTO 4 ชม. (18:00)</text>
<rect x="510" y="42" width="150" height="50" rx="8" fill="var(--panel-2)" stroke="var(--re-viz-amber)" stroke-width="1.6"></rect>
<text x="585" y="65" text-anchor="middle" font-size="15" style="font-weight:700" fill="var(--re-viz-amber)">WRT = 0.5 ชม.</text>
<text x="585" y="84" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text)">กระทบยอดและงานค้าง</text>
<line x1="540" y1="92" x2="540" y2="124" stroke="var(--re-viz-amber)" stroke-width="1.5" stroke-dasharray="3 2"></line>
<line x1="56" y1="132" x2="668" y2="132" stroke="var(--line)" stroke-width="2"></line>
<line x1="80" y1="132" x2="240" y2="132" stroke="var(--re-viz-blue)" stroke-width="5"></line>
<line x1="240" y1="132" x2="520" y2="132" stroke="var(--re-viz-green)" stroke-width="5"></line>
<line x1="520" y1="132" x2="560" y2="132" stroke="var(--re-viz-amber)" stroke-width="5"></line>
<circle cx="80" cy="132" r="7" fill="var(--re-viz-blue)"></circle>
<circle cx="240" cy="132" r="9" fill="var(--re-viz-red)"></circle>
<circle cx="520" cy="132" r="7" fill="var(--re-viz-green)"></circle>
<circle cx="560" cy="132" r="7" fill="var(--re-viz-amber)"></circle>
<line x1="640" y1="112" x2="640" y2="150" stroke="var(--re-viz-red)" stroke-width="2" stroke-dasharray="3 2"></line>
<text x="80" y="164" text-anchor="middle" font-size="14" style="font-weight:700" fill="var(--text)">12:00</text>
<text x="80" y="182" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">Valid Snap</text>
<text x="240" y="164" text-anchor="middle" font-size="14" style="font-weight:700" fill="var(--re-viz-red)">14:00</text>
<text x="240" y="182" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--re-viz-red)">SAN Failed</text>
<line x1="520" y1="139" x2="508" y2="150" stroke="var(--re-viz-green)" stroke-width="1.4"></line>
<text x="514" y="166" text-anchor="end" font-size="14" style="font-weight:700" fill="var(--re-viz-green)">17:30</text>
<text x="514" y="184" text-anchor="end" font-size="12" style="font-weight:400" fill="var(--text-dim)">IT Ready</text>
<line x1="560" y1="139" x2="564" y2="150" stroke="var(--re-viz-amber)" stroke-width="1.4"></line>
<text x="556" y="166" text-anchor="start" font-size="14" style="font-weight:700" fill="var(--re-viz-amber)">18:00</text>
<text x="556" y="184" text-anchor="start" font-size="12" style="font-weight:400" fill="var(--text-dim)">Biz Open</text>
<text x="646" y="166" text-anchor="middle" font-size="14" style="font-weight:700" fill="var(--re-viz-red)">19:00</text>
<text x="646" y="184" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--re-viz-red)">MTD (5h)</text>
<rect x="44" y="202" width="632" height="62" rx="9" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.4"></rect>
<text x="360" y="229" text-anchor="middle" font-size="16" style="font-weight:700" fill="var(--re-viz-green)">Actual Total Interruption = 4.0 ชั่วโมง (3.5 + 0.5) · ภายในเพดาน MTD 5 ชั่วโมง</text>
<text x="360" y="252" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">เป้าหมาย RTO 4 ชม. อยู่ที่ 18:00 น. (กู้ IT จริงเสร็จก่อนเป้า 30 นาที) · เพดาน MTD 5 ชม. อยู่ที่ 19:00 น.</text>
</svg>
<figcaption>แยกค่าจริงออกจากเป้าหมายอย่างชัดเจน: ระบบ IT ใช้เวลาจริง 3.5 ชม. (เป้า RTO 4 ชม.) และหยุดชะงักรวม 4.0 ชม. (เพดาน MTD 5 ชม.)</figcaption>
</figure>

การคำนวณทีละขั้นจากเหตุการณ์นี้:

- **ประเมิน RPO:** `14:00 − 12:00 = 2 ชั่วโมง` ของข้อมูลที่สูญหาย คิดเป็นคำสั่งซื้อประมาณ **2,000 รายการ** ภายใต้สมมติฐานยอดสั่งซื้อเฉลี่ย 1,000 รายการ/ชม. — อยู่ในเกณฑ์เป้าหมาย **RPO 2 ชั่วโมง** ที่ผ่านการอนุมัติใน BIA
- **ประเมิน RTO:** `17:30 − 14:00 = 3.5 ชั่วโมง` — ทีมวิศวกรเปลี่ยนคอนโทรลเลอร์สำรอง เมานต์ Snapshot เวลา 12:00 น. และเริ่มระบบฐานข้อมูลใหม่ได้เร็วกว่าเป้าหมาย **RTO 4 ชั่วโมง**
- **ประเมิน WRT:** `18:00 − 17:30 = 0.5 ชั่วโมง` (30 นาที) สำหรับรันสคริปต์กระทบยอดรายการชำระเงินกับเกตเวย์ภายนอกและป้อนคำสั่งซื้อค้าง (Catch-up Data Entry)
- **ประเมิน MTD:** `3.5 + 0.5 = 4.0 ชั่วโมง` — ระยะหยุดชะงักรวมของธุรกิจอยู่ภายในเพดาน **MTD 5 ชั่วโมง** ทำให้ร้านเปิดให้บริการได้ปกติเวลา 18:00 น.

<div class="re-interactive" data-re-interactive="recovery-metrics-sim">
<p><strong>สรุปแบบสแตติก (Recovery Metrics Check):</strong> ที่ค่าตั้งต้นของตัวอย่าง E-Commerce (ข้อมูลหาย 2.0 ชม., กู้ระบบ IT 3.5 ชม., WRT 0.5 ชม.) ผลลัพธ์ผ่านเกณฑ์ RPO ≤ 2 ชม., RTO ≤ 4 ชม. และเวลารวม 4.0 ชม. ≤ MTD 5 ชม.</p>
</div>

<div id="topic-2-2-drp-sites" class="reading-topic-anchor"></div>

### 2.2.7 DRP, Backup &amp; Recovery Sites

**Disaster Recovery Plan (DRP)** แปลงเป้าหมาย **RTO** และ **RPO** จาก BIA ให้เป็นการออกแบบทางเทคนิคที่ปฏิบัติได้จริง โดยครอบคลุม 3 เสาหลักที่เชื่อมโยงกัน: **(A) กลยุทธ์การสำรองข้อมูล (Backup Strategies)**, **(B) ศูนย์กู้คืนระบบสำรอง (Disaster Recovery Sites)** และ **(C) ความซ้ำซ้อนและการสลับระบบ (Redundancy, Failover &amp; Failback)**

#### A. กลยุทธ์การสำรองข้อมูล (Backup Strategies)

**คำถามตั้งต้น:** *ชุดสำรองแต่ละแบบเก็บข้อมูลอะไร และต้องใช้ชุดใดบ้างตอนกู้คืน?*

ความแตกต่างระหว่าง **Full**, **Differential** และ **Incremental** ไม่ใช่แค่เรื่องชื่อเรียก แต่คือ **"ขอบเขตข้อมูลที่เก็บสะสมในแต่ละคืน"** ซึ่งกำหนดโดยตรงว่าตอนกู้คืนจะต้องหยิบชุดใดมาเรียงต่อกันบ้าง (เปรียบเทียบตัวอย่างรอบ **อาทิตย์–พุธ**):

<figure class="re-figure" tabindex="0">
<svg id="d2-backup-accumulation" class="reading-diagram-svg" viewBox="0 0 720 296" role="img" aria-label="แผนภาพเปรียบเทียบการสะสมบล็อกข้อมูลระหว่าง Full, Differential และ Incremental Backup ตั้งแต่วันอาทิตย์ถึงวันพุธ แสดงบล็อก BASE และส่วนเปลี่ยนแปลงรายวัน M, T, W ด้วยขนาดและลายเส้นที่ต่างกัน">
<text x="16" y="24" font-size="14" style="font-weight:700" fill="var(--text)">กลยุทธ์การสำรองข้อมูล</text>
<text x="234" y="24" text-anchor="middle" font-size="13.5" style="font-weight:700" fill="var(--text-dim)">Sun (เริ่มรอบ)</text>
<text x="366" y="24" text-anchor="middle" font-size="13.5" style="font-weight:700" fill="var(--text-dim)">Mon</text>
<text x="498" y="24" text-anchor="middle" font-size="13.5" style="font-weight:700" fill="var(--text-dim)">Tue</text>
<text x="634" y="24" text-anchor="middle" font-size="13.5" style="font-weight:700" fill="var(--text-dim)">Wed</text>
<line x1="16" y1="34" x2="704" y2="34" stroke="var(--line)" stroke-width="1"></line>

<rect x="16" y="44" width="688" height="68" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"></rect>
<text x="30" y="72" font-size="14.5" style="font-weight:700" fill="var(--re-viz-blue)">Full Backup</text>
<text x="30" y="95" font-size="12" style="font-weight:400" fill="var(--text-dim)">กู้คืน: 1 ชุดล่าสุด</text>
<rect x="204" y="56" width="60" height="44" rx="5" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2"></rect>
<text x="234" y="83" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="var(--re-viz-blue)">BASE</text>

<rect x="322" y="56" width="60" height="44" rx="5" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2"></rect>
<text x="352" y="83" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-blue)">BASE</text>
<rect x="384" y="56" width="24" height="44" rx="4" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.6" stroke-dasharray="4 2"></rect>
<text x="396" y="83" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-blue)">M</text>

<rect x="444" y="56" width="56" height="44" rx="5" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2"></rect>
<text x="472" y="83" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-blue)">BASE</text>
<rect x="502" y="56" width="23" height="44" rx="4" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.5" stroke-dasharray="4 2"></rect>
<text x="513.5" y="83" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-blue)">M</text>
<rect x="527" y="56" width="23" height="44" rx="4" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.5" stroke-dasharray="4 2"></rect>
<text x="538.5" y="83" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-blue)">T</text>

<rect x="572" y="56" width="52" height="44" rx="5" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2"></rect>
<text x="598" y="83" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-blue)">BASE</text>
<rect x="626" y="56" width="22" height="44" rx="4" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.5" stroke-dasharray="4 2"></rect>
<text x="637" y="83" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-blue)">M</text>
<rect x="650" y="56" width="22" height="44" rx="4" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.5" stroke-dasharray="4 2"></rect>
<text x="661" y="83" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-blue)">T</text>
<rect x="674" y="56" width="22" height="44" rx="4" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.5" stroke-dasharray="4 2"></rect>
<text x="685" y="83" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-blue)">W</text>

<rect x="16" y="122" width="688" height="68" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"></rect>
<text x="30" y="150" font-size="14.5" style="font-weight:700" fill="var(--re-viz-amber)">Differential</text>
<text x="30" y="173" font-size="12" style="font-weight:400" fill="var(--text-dim)">กู้คืน: 2 ชุด (Full+Diff)</text>
<rect x="204" y="134" width="60" height="44" rx="5" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2"></rect>
<text x="234" y="161" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="var(--re-viz-blue)">BASE</text>

<rect x="352" y="138" width="28" height="36" rx="5" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-dasharray="5 2"></rect>
<text x="366" y="161" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="var(--re-viz-amber)">M</text>

<rect x="468" y="136" width="28" height="40" rx="5" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-dasharray="5 2"></rect>
<text x="482" y="161" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="var(--re-viz-amber)">M</text>
<rect x="500" y="136" width="28" height="40" rx="5" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-dasharray="5 2"></rect>
<text x="514" y="161" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="var(--re-viz-amber)">T</text>

<rect x="588" y="134" width="28" height="44" rx="5" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="2"></rect>
<text x="602" y="161" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="var(--re-viz-amber)">M</text>
<rect x="620" y="134" width="28" height="44" rx="5" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="2"></rect>
<text x="634" y="161" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="var(--re-viz-amber)">T</text>
<rect x="652" y="134" width="28" height="44" rx="5" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="2"></rect>
<text x="666" y="161" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="var(--re-viz-amber)">W</text>

<rect x="16" y="200" width="688" height="68" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"></rect>
<text x="30" y="228" font-size="14.5" style="font-weight:700" fill="var(--re-viz-green)">Incremental</text>
<text x="30" y="251" font-size="12" style="font-weight:400" fill="var(--text-dim)">กู้คืน: เรียงครบทุกชุด</text>
<rect x="204" y="212" width="60" height="44" rx="5" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2"></rect>
<text x="234" y="239" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="var(--re-viz-blue)">BASE</text>

<rect x="352" y="216" width="28" height="36" rx="5" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-dasharray="2 2"></rect>
<text x="366" y="239" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="var(--re-viz-green)">M</text>

<rect x="484" y="216" width="28" height="36" rx="5" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-dasharray="2 2"></rect>
<text x="498" y="239" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="var(--re-viz-green)">T</text>

<rect x="620" y="216" width="28" height="36" rx="5" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-dasharray="2 2"></rect>
<text x="634" y="239" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="var(--re-viz-green)">W</text>

<text x="360" y="288" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--text-dim)">สัญลักษณ์บล็อกข้อมูล: [BASE] = ข้อมูลตั้งต้นวันอาทิตย์  ·  [M] [T] [W] = ส่วนที่เปลี่ยนแปลงของวันจันทร์ อังคาร พุธ</text>
</svg>
<figcaption>เปรียบเทียบจำนวนบล็อกที่ถูกเขียนลงสื่อในแต่ละคืน: Full เขียนฐานทั้งหมดซ้ำทุกวัน, Differential สะสมบล็อกส่วนต่างใหญ่ขึ้นเรื่อย ๆ จนครบ M+T+W ในชุดวันพุธล่าสุด (กรอบทึบสีอำพัน), ส่วน Incremental เขียนเฉพาะบล็อกของวันนั้นแยกทีละชิ้น (เส้นจุด)</figcaption>
</figure>

| กลยุทธ์ (Strategy) | สิ่งที่บันทึก (Contents) | รอบเวลาและพื้นที่สำรอง (Backup Window &amp; Storage) | ชุดข้อมูลตอนกู้คืน (Restore Dependencies) | ข้อแลกเปลี่ยนเชิงปฏิบัติ (Trade-offs) |
|---|---|---|---|---|
| **Full Backup** | ข้อมูลทั้งหมดในขอบเขตทุกครั้ง | ใช้เวลาและพื้นที่ต่อรอบมากที่สุด | **1 ชุด** (Full ล่าสุดชุดเดียว) | ขั้นตอนกู้คืนตรงไปตรงมาที่สุด แต่ไม่เหมาะทำถี่เกินไปกับข้อมูลขนาดใหญ่ |
| **Differential Backup** | ส่วนที่เปลี่ยนแปลงสะสม **นับจาก Full ล่าสุด** | ขนาดและเวลาสำรองโตขึ้นทุกวันจนถึงรอบ Full ถัดไป | **2 ชุด** (Full ล่าสุด + Diff ล่าสุด) | สมดุลดีระหว่างความซับซ้อนการกู้คืนกับพื้นที่จัดเก็บ; ข้ามชุด Diff วันก่อนหน้าได้ |
| **Incremental Backup** | ส่วนที่เปลี่ยนแปลง **นับจาก Backup ครั้งก่อนหน้า** (Full หรือ Incr) | มักใช้พื้นที่และเวลาสำรองต่อรอบน้อยเมื่ออัตราการเปลี่ยนข้อมูลต่ำ | **N ชุดเรียงลำดับ** (Full + Incr ทุกชุดต่อเนื่อง) | ประหยัดพื้นที่สำรองรายวัน แต่ขั้นตอนกู้คืนซับซ้อนกว่าและ **หากชุดกลางสายโซ่เสียจะกู้ชุดถัดไปไม่ได้** |

*หมายเหตุเทคนิคและหลักปฏิบัติการสำรองข้อมูลที่ต้องรู้:*

- **Archive Bit (ขึ้นอยู่กับผลิตภัณฑ์):** ในระบบสำรองไฟล์บางประเภทที่ใช้กลไก Archive Bit (*ไม่ใช่ทุกเอนจินสำรองข้อมูลหรือระบบ Snapshot สมัยใหม่*) **Full** และ **Incremental** จะล้างค่า Archive Bit หลังสำรองเสร็จ ส่วน **Differential** จะไม่ล้างค่านี้ จึงสำรองไฟล์ที่เปลี่ยนนับจาก Full ล่าสุดเสมอ
- **ความทนทานต่อภัยพิบัติและ Ransomware:** ควรจัดเก็บสำเนาไว้บน **Cloud Backups** หรือ **Off-site Storage** ตามหลัก **3-2-1 Backup** *(3 สำเนา, 2 สื่อจัดเก็บต่างชนิด, 1 สำเนานอกสถานที่)* เสริมด้วย **Immutable Backups** *(แก้ไขหรือลบก่อนกำหนดไม่ได้)* และ **Offline / Air-gapped Backups** เพื่อป้องกันผู้โจมตีเข้ารหัสหรือทำลายชุดสำรองไปพร้อมศูนย์หลัก
- **กฎเหล็กของการสำรองข้อมูล:** **Backup สำเร็จ ≠ Restore สำเร็จ** — การมี Job Status สีเขียวไม่ได้ยืนยันว่าข้อมูลสมบูรณ์จนกว่าจะผ่านการทดสอบกู้คืน (**Restore Testing**) และตรวจความถูกต้องของข้อมูลจริง

##### กรณีศึกษา: กู้คืนหลัง Ransomware เมื่อสื่อสำรองวันอังคารเสีย (CRC Read Error)

บริษัทโลจิสติกส์ถูก Ransomware เข้ารหัสไฟล์เซิร์ฟเวอร์ใน **วันพฤหัสบดี 15:00 น.** โดยมีนโยบายทำ **Full Backup ทุกคืนวันอาทิตย์ 02:00 น.** เมื่อล้างระบบและเริ่มกู้คืน ปรากฏว่าสื่อสำรองคืนวันอังคารเกิดข้อผิดพลาดในการอ่าน (**CRC Read Error**) — ลองดูความแตกต่างระหว่าง **ลำดับการสร้างสำรอง** กับ **ความพึ่งพาตอนกู้คืน (Restore Dependencies)**:

<figure class="re-figure" tabindex="0">
<svg id="d2-backup-chains" class="reading-diagram-svg" viewBox="0 0 720 326" role="img" aria-label="เปรียบเทียบผลกระทบเมื่อชุดสำรองวันอังคารเกิด CRC Read Error: Incremental สายโซ่ขาดที่วันอังคารทำให้วันพุธกู้ต่อไม่ได้ เหลือข้อมูลถึงแค่วันจันทร์ ส่วน Differential ใช้เพียง Sun Full และ Wed Diff จึงข้ามชุดวันจันทร์และอังคารและกู้คืนได้ถึงวันพุธ">
<text x="18" y="26" font-size="14.5" style="font-weight:700" fill="var(--text)">เหตุการณ์: Ransomware วันพฤหัสบดี 15:00 น. · สื่อสำรองคืนวันอังคารเสีย (CRC Read Error)</text>

<rect x="16" y="40" width="688" height="122" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-red)" stroke-width="1.6"></rect>
<text x="34" y="64" font-size="14" style="font-weight:700" fill="var(--re-viz-red)">Incremental Backup — สายโซ่ขาดที่วันอังคาร (กู้คืนได้ถึงแค่วันจันทร์)</text>
<rect x="34" y="80" width="122" height="48" rx="6" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.8"></rect>
<text x="95" y="101" text-anchor="middle" font-size="13" style="font-weight:700" fill="var(--re-viz-blue)">1. Sun Full</text>
<text x="95" y="120" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">✓ ใช้ได้</text>
<line x1="156" y1="104" x2="180" y2="104" stroke="var(--re-viz-green)" stroke-width="2"></line>
<polygon points="188,104 178,98 178,110" fill="var(--re-viz-green)"></polygon>
<rect x="188" y="80" width="126" height="48" rx="6" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.8"></rect>
<text x="251" y="101" text-anchor="middle" font-size="13" style="font-weight:700" fill="var(--re-viz-green)">2. Mon Incr</text>
<text x="251" y="120" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">✓ กู้ถึงจันทร์</text>
<line x1="314" y1="104" x2="338" y2="104" stroke="var(--re-viz-red)" stroke-width="2" stroke-dasharray="3 2"></line>
<polygon points="346,104 336,98 336,110" fill="var(--re-viz-red)"></polygon>
<rect x="346" y="80" width="150" height="48" rx="6" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="2"></rect>
<text x="421" y="101" text-anchor="middle" font-size="13" style="font-weight:700" fill="var(--re-viz-red)">3. Tue Incr ✕</text>
<text x="421" y="120" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--re-viz-red)">CRC Read Error</text>
<line x1="496" y1="104" x2="532" y2="104" stroke="var(--re-viz-red)" stroke-width="2" stroke-dasharray="3 3"></line>
<text x="514" y="95" text-anchor="middle" font-size="13" style="font-weight:700" fill="var(--re-viz-red)">✕</text>
<rect x="532" y="80" width="154" height="48" rx="6" fill="var(--panel)" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="4 3"></rect>
<text x="609" y="101" text-anchor="middle" font-size="13" style="font-weight:700" fill="var(--text-muted)">4. Wed Incr</text>
<text x="609" y="120" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--re-viz-red)">กู้ต่อไม่ได้ (ขาดสายโซ่)</text>
<text x="34" y="150" font-size="12" style="font-weight:400" fill="var(--text-dim)">ผลลัพธ์: แม้ Wed Incr จะยังอ่านได้ แต่ต้องพึ่งพาผลลัพธ์จาก Tue Incr ก่อน ข้อมูลวันอังคารและวันพุธจึงสูญหาย</text>

<rect x="16" y="176" width="688" height="142" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.6"></rect>
<text x="34" y="199" font-size="14" style="font-weight:700" fill="var(--re-viz-green)">Differential Backup — ใช้เพียง 2 ชุด (กู้คืนครบถึงวันพุธเมื่อ Sun Full และ Wed Diff สมบูรณ์)</text>
<path d="M 156 242 Q 294 218 432 242" fill="none" stroke="var(--re-viz-green)" stroke-width="2.5"></path>
<polygon points="440,244 429,235 427,247" fill="var(--re-viz-green)"></polygon>
<text x="294" y="218" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-green)">พึ่งพาตรง 2 ชุดเท่านั้น</text>
<rect x="34" y="236" width="122" height="48" rx="6" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.8"></rect>
<text x="95" y="257" text-anchor="middle" font-size="13" style="font-weight:700" fill="var(--re-viz-blue)">1. Sun Full</text>
<text x="95" y="276" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">✓ ฐานวันอาทิตย์</text>
<rect x="184" y="244" width="102" height="36" rx="6" fill="var(--panel)" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 3"></rect>
<text x="235" y="267" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-muted)">Mon (ข้าม)</text>
<rect x="296" y="244" width="118" height="36" rx="6" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="1.2" stroke-dasharray="3 3"></rect>
<text x="355" y="267" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--re-viz-red)">Tue ✕ (ข้าม)</text>
<rect x="442" y="236" width="244" height="48" rx="6" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="2"></rect>
<text x="564" y="257" text-anchor="middle" font-size="13" style="font-weight:700" fill="var(--re-viz-green)">2. Wed Diff (รวม Δจ.+อ.+พ.)</text>
<text x="564" y="276" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--re-viz-green)">✓ กู้คืนได้ครบถึงวันพุธ</text>
<text x="34" y="306" font-size="12" style="font-weight:400" fill="var(--text-dim)">ข้อสังเกต: ลำดับวันสร้างสำรอง (จ.→อ.→พ.) ต่างจากความพึ่งพาตอนกู้คืน ซึ่ง Differential ใช้เพียง Full + Diff ล่าสุด</text>
</svg>
<figcaption>เปรียบเทียบ Restore Dependency ในกรณีเกิด CRC Read Error คืนวันอังคาร: Incremental ขาดสายโซ่ทันที ขณะที่ Differential ข้ามชุดวันจันทร์และวันอังคารได้เมื่อ Sun Full และ Wed Diff ยังใช้งานได้</figcaption>
</figure>

<div class="re-interactive" data-re-interactive="backup-strategy-sim">
<p><strong>สรุปแบบสแตติก (Backup Chain Failure):</strong> เมื่อชุดสำรองวันอังคารเสียหาย (CRC Read Error) กลยุทธ์ Incremental จะกู้คืนได้ถึงแค่วันจันทร์เพราะสายโซ่ขาด ส่วน Differential ใช้เพียง Sun Full + Wed Diff จึงกู้คืนได้ถึงวันพุธเมื่อทั้งสองชุดยังสมบูรณ์</p>
</div>

#### B. ศูนย์กู้คืนระบบสำรอง (Disaster Recovery Sites)

**คำถามตั้งต้น:** *ทำไมระบบธุรกิจแต่ละประเภทจึงควรเลือกกลยุทธ์ศูนย์สำรองที่ต่างกัน?*

เมื่อศูนย์ข้อมูลหลักไม่สามารถใช้งานได้ องค์กรต้องสลับการทำงานไปยังสถานที่สำรองตามระดับ **ความพร้อมของโครงสร้างพื้นฐาน (Infrastructure Readiness)** และ **งบประมาณที่คุ้มค่ากับค่า MTD/RTO** จาก BIA โดยแบ่งเป็น 3 ระดับดั้งเดิมพร้อมทางเลือกยุคคลาวด์อย่าง **Cloud DR (DRaaS)**:

<figure class="re-figure" tabindex="0">
<svg id="d2-dr-sites-visual" class="reading-diagram-svg" viewBox="0 0 720 296" role="img" aria-label="แผนภาพเปรียบเทียบโครงสร้างพื้นฐานและความพร้อมของศูนย์สำรอง 4 รูปแบบ ได้แก่ Hot Site, Warm Site, Cold Site และ Cloud DR หรือ DRaaS">
<rect x="16" y="14" width="164" height="268" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-red)" stroke-width="1.8"></rect>
<text x="98" y="38" text-anchor="middle" font-size="15.5" style="font-weight:700" fill="var(--re-viz-red)">Hot Site</text>
<text x="98" y="57" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--text-dim)">ความพร้อมสูงสุด</text>
<rect x="28" y="68" width="140" height="46" rx="7" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<g transform="translate(40, 79)" fill="none" stroke="var(--re-viz-red)" stroke-width="1.6" aria-hidden="true"><rect x="2" y="2" width="16" height="7" rx="1.5"></rect><rect x="2" y="13" width="16" height="7" rx="1.5"></rect><circle cx="6" cy="5.5" r="0.8" fill="var(--re-viz-red)"></circle><circle cx="6" cy="16.5" r="0.8" fill="var(--re-viz-red)"></circle></g>
<g transform="translate(74, 79)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.6" aria-hidden="true"><path d="M2 5c0-1.8 3.5-3.2 8-3.2s8 1.4 8 3.2-3.5 3.2-8 3.2-8-1.4-8-3.2z"></path><path d="M2 5v10c0 1.8 3.5 3.2 8 3.2s8-1.4 8-3.2V5"></path></g>
<text x="108" y="96" font-size="12" style="font-weight:700" fill="var(--re-viz-green)">SYNC</text>
<text x="30" y="138" font-size="12" style="font-weight:600" fill="var(--text)">■ อาคารและไฟฟ้าพร้อม</text>
<text x="30" y="162" font-size="12" style="font-weight:600" fill="var(--text)">■ เซิร์ฟเวอร์ครบเทียบเท่า</text>
<text x="30" y="186" font-size="12" style="font-weight:600" fill="var(--text)">■ ตั้งค่าเครือข่ายพร้อม</text>
<text x="30" y="210" font-size="12" style="font-weight:600" fill="var(--re-viz-green)">■ ซิงก์/อัปเดตข้อมูลใกล้สุด</text>
<line x1="30" y1="232" x2="166" y2="232" stroke="var(--line)" stroke-width="1"></line>
<text x="98" y="255" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-red)">ต้นทุนสูงที่สุด</text>
<text x="98" y="272" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">นาที–ชม. (เชิงแนวโน้ม)</text>

<rect x="190" y="14" width="164" height="268" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-amber)" stroke-width="1.8"></rect>
<text x="272" y="38" text-anchor="middle" font-size="15.5" style="font-weight:700" fill="var(--re-viz-amber)">Warm Site</text>
<text x="272" y="57" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--text-dim)">พร้อมบางส่วน</text>
<rect x="202" y="68" width="140" height="46" rx="7" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<g transform="translate(214, 79)" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.6" aria-hidden="true"><rect x="2" y="2" width="16" height="7" rx="1.5"></rect><rect x="2" y="13" width="16" height="7" rx="1.5" stroke-dasharray="3 2"></rect></g>
<g transform="translate(248, 79)" fill="none" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="3 2" aria-hidden="true"><path d="M2 5c0-1.8 3.5-3.2 8-3.2s8 1.4 8 3.2-3.5 3.2-8 3.2-8-1.4-8-3.2z"></path><path d="M2 5v10c0 1.8 3.5 3.2 8 3.2s8-1.4 8-3.2V5"></path></g>
<text x="282" y="96" font-size="12" style="font-weight:600" fill="var(--text-dim)">LOAD</text>
<text x="204" y="138" font-size="12" style="font-weight:600" fill="var(--text)">■ อาคารและไฟฟ้าพร้อม</text>
<text x="204" y="162" font-size="12" style="font-weight:600" fill="var(--text)">◧ ฮาร์ดแวร์พร้อมบางส่วน</text>
<text x="204" y="186" font-size="12" style="font-weight:400" fill="var(--text-dim)">◧ ต้องตั้งค่าเพิ่มเติม</text>
<text x="204" y="210" font-size="12" style="font-weight:400" fill="var(--text-dim)">□ ต้อง Restore ข้อมูลก่อน</text>
<line x1="204" y1="232" x2="340" y2="232" stroke="var(--line)" stroke-width="1"></line>
<text x="272" y="255" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-amber)">ต้นทุนปานกลาง</text>
<text x="272" y="272" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">หลาย ชม.–2 วัน</text>

<rect x="364" y="14" width="164" height="268" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="1.8"></rect>
<text x="446" y="38" text-anchor="middle" font-size="15.5" style="font-weight:700" fill="var(--re-viz-blue)">Cold Site</text>
<text x="446" y="57" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--text-dim)">พื้นที่พื้นฐานเท่านั้น</text>
<rect x="376" y="68" width="140" height="46" rx="7" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<g transform="translate(388, 79)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.6" aria-hidden="true"><rect x="3" y="2" width="16" height="18" rx="1.5" stroke-dasharray="3 2"></rect><path d="M11 6l-3 5h3l-1 5 4-6h-3z"></path></g>
<text x="416" y="96" font-size="12" style="font-weight:600" fill="var(--text-dim)">SHELL ONLY</text>
<text x="378" y="138" font-size="12" style="font-weight:600" fill="var(--text)">■ อาคาร ไฟฟ้า แอร์ สาย</text>
<text x="378" y="162" font-size="12" style="font-weight:400" fill="var(--text-dim)">□ ไม่มีเซิร์ฟเวอร์ติดตั้ง</text>
<text x="378" y="186" font-size="12" style="font-weight:400" fill="var(--text-dim)">□ จัดหาและติดตั้งใหม่หมด</text>
<text x="378" y="210" font-size="12" style="font-weight:400" fill="var(--text-dim)">□ นำข้อมูลมา Restore ใหม่</text>
<line x1="378" y1="232" x2="514" y2="232" stroke="var(--line)" stroke-width="1"></line>
<text x="446" y="255" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-blue)">ต้นทุนต่ำที่สุด</text>
<text x="446" y="272" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">หลายวัน–สัปดาห์</text>

<rect x="538" y="14" width="166" height="268" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-dasharray="6 3"></rect>
<text x="621" y="38" text-anchor="middle" font-size="15.5" style="font-weight:700" fill="var(--re-viz-green)">Cloud DR</text>
<text x="621" y="57" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--text-dim)">DRaaS · ยืดหยุ่นตามแบบ</text>
<rect x="550" y="68" width="142" height="46" rx="7" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<g transform="translate(562, 79)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.6" aria-hidden="true"><path d="M5 17h13a4 4 0 0 0 .5-7.9A5.5 5.5 0 0 0 8 7.5a4.5 4.5 0 0 0-3 9.5z"></path></g>
<text x="594" y="96" font-size="12" style="font-weight:700" fill="var(--re-viz-green)">CLOUD DR</text>
<text x="552" y="138" font-size="12" style="font-weight:600" fill="var(--text)">◈ ไม่ต้องสร้างตึกเอง</text>
<text x="552" y="162" font-size="12" style="font-weight:600" fill="var(--text)">◈ เปิดใช้ข้ามภูมิภาคได้</text>
<text x="552" y="186" font-size="12" style="font-weight:400" fill="var(--text-dim)">◈ ความเร็วขึ้นกับสถาปัตย์</text>
<text x="552" y="210" font-size="12" style="font-weight:400" fill="var(--text-dim)">◈ ปรับเป็น Cold→Hot ได้</text>
<line x1="552" y1="232" x2="690" y2="232" stroke="var(--line)" stroke-width="1"></line>
<text x="621" y="255" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-green)">จ่ายตามการใช้งาน</text>
<text x="621" y="272" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">ไม่ยึดตำแหน่งตายตัว</text>
</svg>
<figcaption>สัญลักษณ์ความพร้อม (■ พร้อมแล้ว · ◧ บางส่วน · □ ยังไม่มี · ◈ ยืดหยุ่นตามสถาปัตยกรรม): Cloud DR (DRaaS) ไม่ได้อยู่จุดเดียวตายตัวบนกราฟต้นทุน–เวลา แต่ออกแบบให้ใกล้ Cold, Warm หรือ Hot ได้ตามงบประมาณและ RTO/RPO</figcaption>
</figure>

| ประเภทศูนย์สำรอง | ความพร้อมโครงสร้างและข้อมูล | ช่วงเวลากู้คืน* &amp; ต้นทุน | ระบบงานที่เหมาะสม | ข้อจำกัดที่ขึ้นกับการออกแบบ |
|---|---|---|---|---|
| **Hot Site** | ฮาร์ดแวร์และเครือข่ายพร้อมมาก ข้อมูลอาจซิงก์ต่อเนื่องหรือปรับปรุงจากสำรองล่าสุด | **เร็วที่สุด** *(นาที–ชม.)* · **ต้นทุนสูงที่สุด** | ระบบวิกฤตที่ยอมรับ downtime น้อยมาก (RTO สั้นมาก) | ไม่ได้แปลว่าข้อมูลเป็นปัจจุบันทันทีทุกกรณี ขึ้นกับรูปแบบ Replication และการทดสอบ |
| **Warm Site** | อาคาร ไฟฟ้า เครือข่าย และฮาร์ดแวร์บางส่วน ต้อง Restore ข้อมูลและตั้งค่าเพิ่ม | **ปานกลาง** *(หลาย ชม.–2 วัน)* · **ต้นทุนปานกลาง** | ระบบสำคัญที่ยอมรับช่วงหยุดชะงักได้ระดับหนึ่งและคุมงบ | ต้องเผื่อเวลาโอนย้ายข้อมูล ทดสอบแอป และปรับเครือข่าย |
| **Cold Site** | พื้นที่อาคาร ไฟฟ้า แอร์ และสายสัญญาณพื้นฐาน ไม่มีเซิร์ฟเวอร์หรือข้อมูล | **ช้าที่สุด** *(หลายวัน–สัปดาห์)* · **ต้นทุนต่ำที่สุด** | งานที่ไม่เร่งด่วนและยอมรับ downtime ได้หลายวัน | เสี่ยงติดคอขวดการจัดหาฮาร์ดแวร์เมื่อเกิดภัยพิบัติวงกว้าง |
| **Cloud DR (DRaaS)** | จำลองระบบและ Snapshot บนคลาวด์ข้ามภูมิภาค ปรับสเกลได้เมื่อเกิดเหตุ | **ยืดหยุ่นตามสถาปัตย์** · **จ่ายตามการใช้งาน** | องค์กรที่ต้องการแยกภูมิภาคโดยไม่ต้องสร้างศูนย์เอง | พึ่งพาอินเทอร์เน็ต สิทธิ์บัญชีคลาวด์ และค่าโอนข้อมูลเมื่อเปิดใช้งานจริง |

<p><em>*หมายเหตุเชิงวิชาการ:</em> ช่วงเวลากู้คืนในตารางเป็น <strong>แนวโน้มเชิงคุณภาพเปรียบเทียบเท่านั้น ไม่ใช่การรับประกันผล</strong> ระยะเวลากู้คืนจริงต้องยืนยันจากการออกแบบสถาปัตยกรรมและผลการทดสอบเทียบกับ RTO/RPO</p>

<section class="re-example">
<h4>การเลือกศูนย์สำรองให้คุ้มค่าตามผล BIA: กรณีเครือโรงพยาบาลเอกชน</h4>
<p>เครือโรงพยาบาลต้องออกแบบแผน DRP ให้กับ 2 ระบบที่มีระดับความวิกฤตต่างกันสุดขั้ว จึงไม่ควรใช้ศูนย์สำรองมาตรฐานเดียวกันทั้งหมด:</p>

<figure class="re-figure" tabindex="0">
<svg id="d2-hospital-bia-sites" class="reading-diagram-svg" viewBox="0 0 720 206" role="img" aria-label="เปรียบเทียบกรณีโรงพยาบาล: ระบบ Emergency EHR มี MTD 2 ชั่วโมงและ RTO 30 นาที เลือก Hot Site พร้อม Synchronous Replication ค่าประมาณการกู้คืนราว 15 นาที เทียบกับคลัง Billing Archive ย้อนหลัง 10 ปี มี MTD 14 วันและ RTO 7 วัน เลือก Cold Site และ Cloud Cold Storage">
<rect x="12" y="10" width="340" height="184" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-red)" stroke-width="1.8"></rect>
<g transform="translate(26, 23)" fill="none" stroke="var(--re-viz-red)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"></rect><line x1="12" y1="7" x2="12" y2="17"></line><line x1="7" y1="12" x2="17" y2="12"></line></g>
<text x="58" y="40" font-size="15" style="font-weight:700" fill="var(--re-viz-red)">Emergency EHR · Hot Site</text>
<text x="30" y="63" font-size="13" style="font-weight:400" fill="var(--text-dim)">สั่งยาและประวัติผู้ป่วยในห้องผ่าตัดฉุกเฉิน</text>
<text x="30" y="102" font-size="22" style="font-weight:700" fill="var(--text)">RTO 30 min</text>
<text x="190" y="102" font-size="22" style="font-weight:700" fill="var(--re-viz-green)">~15 min*</text>
<text x="30" y="125" font-size="13" style="font-weight:600" fill="var(--text-dim)">MTD = 2 ชม.</text>
<text x="190" y="125" font-size="13" style="font-weight:400" fill="var(--text-dim)">ค่าประมาณสลับระบบ</text>
<line x1="30" y1="140" x2="334" y2="140" stroke="var(--line)" stroke-width="1"></line>
<text x="30" y="162" font-size="13" style="font-weight:600" fill="var(--text)">Synchronous Data Replication (24/7)</text>
<text x="30" y="182" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">*ไม่ใช่ผลทดสอบจริง · ไม่การันตีว่าข้อมูลไม่สูญหาย</text>

<rect x="368" y="10" width="340" height="184" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="1.8"></rect>
<g transform="translate(382, 23)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="4" rx="1"></rect><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"></path><line x1="10" y1="13" x2="14" y2="13"></line></g>
<text x="414" y="40" font-size="15" style="font-weight:700" fill="var(--re-viz-blue)">Billing Archive · Cold Site</text>
<text x="386" y="63" font-size="13" style="font-weight:400" fill="var(--text-dim)">คลังใบเสร็จบัญชีย้อนหลัง 10 ปี (ตรวจบัญชีประจำปี)</text>
<text x="386" y="102" font-size="22" style="font-weight:700" fill="var(--text)">RTO 7 days</text>
<text x="550" y="102" font-size="22" style="font-weight:700" fill="var(--re-viz-blue)">14 days</text>
<text x="386" y="125" font-size="13" style="font-weight:600" fill="var(--text-dim)">เวลาจัดหาและติดตั้ง</text>
<text x="550" y="125" font-size="13" style="font-weight:400" fill="var(--text-dim)">เพดาน MTD</text>
<line x1="386" y1="140" x2="690" y2="140" stroke="var(--line)" stroke-width="1"></line>
<text x="386" y="162" font-size="13" style="font-weight:600" fill="var(--text)">Cold Site + Cloud Cold Storage</text>
<text x="386" y="182" font-size="12.5" style="font-weight:400" fill="var(--text-dim)">ประหยัดต้นทุนสูง · ไม่กระทบการดูแลผู้ป่วยประจำวัน</text>
</svg>
</figure>

<p><strong>ข้อจำกัดสำคัญที่ต้องรู้:</strong> สำหรับระบบ <strong>Emergency EHR</strong> ตัวเลขประมาณการราว <strong>15 นาที</strong> เป็นค่าประมาณเชิงตัวอย่างตามสถาปัตยกรรม ไม่ใช่ผลทดสอบที่ยืนยันแล้ว และแม้จะใช้ <strong>Synchronous Data Replication</strong> ก็ไม่ได้การันตีว่าข้อมูลจะไม่สูญหายเลยในทุกเงื่อนไข (เช่น ความเสียหายระดับตรรกะของข้อมูลหรือความล้มเหลวพร้อมกันหลายจุด) ขณะที่ <strong>Billing Archive</strong> (เอกสารย้อนหลัง 10 ปี) สามารถเลือก <strong>Cold Site</strong> ร่วมกับ <strong>Cloud Cold Storage</strong> ได้อย่างคุ้มค่าเพราะมีกรอบเวลา RTO ถึง 7 วัน</p>
<p class="re-takeaway"><strong>หลักคิดสำคัญ:</strong> ไม่มีศูนย์สำรองแบบใด "ดีที่สุดสำหรับทุกระบบ" องค์กรต้องเลือก Hot, Warm, Cold หรือ Cloud DR ให้สอดคล้องกับผลกระทบทางธุรกิจ (BIA), ค่า MTD/RTO, สถาปัตยกรรม และผลการทดสอบกู้คืนที่ยืนยันได้จริง</p>
</section>

#### C. ความซ้ำซ้อน การสลับไปสำรอง และการสลับกลับ (Redundancy, Failover &amp; Failback)

**คำถามตั้งต้น:** *จะเกิดอะไรขึ้นกับทราฟฟิกผู้ใช้เมื่อระบบหลักล่ม และเมื่อระบบหลักพร้อมกลับมาทำงานอีกครั้ง?*

ลองกดสลับทั้ง **3 สถานะ** ด้านล่างเพื่อติดตามเส้นทางทราฟฟิกและเงื่อนไขสำคัญก่อนทำการ Failback:

<div class="re-interactive" data-re-interactive="failover-state-sim">
<p><strong>สรุปแบบสแตติกของ 3 สถานะ (Active–Standby Architecture):</strong> (1) <strong>Normal Operations</strong> — ทราฟฟิกผู้ใช้เข้าสู่ Primary Server และมีการจำลองข้อมูลไปยัง Standby, (2) <strong>Failover</strong> — เมื่อ Primary ขัดข้อง Load Balancer สลับทราฟฟิกไปยัง Standby เพื่อให้บริการต่อ, (3) <strong>Failback</strong> — หลังซ่อม Primary เสร็จ ต้องผ่านการตรวจสอบเสถียรภาพและซิงก์ข้อมูลใหม่จาก Standby กลับมาก่อน จึงสลับทราฟฟิกกลับสู่ Primary อย่างปลอดภัย</p>
</div>

เพื่อไม่ให้สับสนในข้อสอบและการปฏิบัติงานจริง ให้แยกคำศัพท์ 4 คำนี้ออกจากกันให้ชัด:

<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="6" rx="1.5"></rect><rect x="3" y="14" width="18" height="6" rx="1.5"></rect><circle cx="7" cy="7" r="0.8" fill="currentColor"></circle><circle cx="7" cy="17" r="0.8" fill="currentColor"></circle></svg><div><strong>Redundancy (ความซ้ำซ้อน) ≠ Backup:</strong> คือการเตรียมส่วนประกอบสำรอง (เช่น Dual ISP, Load Balancer + Server สำรอง) เพื่อลด <strong>Single Point of Failure (SPOF)</strong> — <em>อย่างไรก็ตาม Redundancy ไม่ใช่ Backup และไม่รับประกัน 100% uptime เพราะยังอาจมีจุดพึ่งพาร่วม (Shared Dependencies) และหากข้อมูลถูก Ransomware เข้ารหัส ระบบที่ซิงก์แบบ Real-time อาจซิงก์ความเสียหายตามไปด้วย</em></div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line></svg><div><strong>Failover (การสลับไประบบสำรอง):</strong> กระบวนการเปลี่ยนเส้นทางการทำงานจากระบบหลักที่ขัดข้องไปยังระบบสำรอง (อัตโนมัติหรือกึ่งอัตโนมัติ) เพื่อลดระยะเวลาหยุดชะงัก</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="9 14 4 9 9 4"></polyline><path d="M20 20v-7a4 4 0 0 0-4-4H4"></path></svg><div><strong>Failback (การสลับกลับสู่ระบบหลัก):</strong> กระบวนการนำภาระงานกลับคืนสู่ระบบหลักหลังจากซ่อมแซมเสร็จแล้ว — <strong>ห้าม Failback ทันทีหลังเปลี่ยนฮาร์ดแวร์เสร็จ</strong> โดยยังไม่ตรวจสอบเสถียรภาพและ <strong>Resynchronize ข้อมูลใหม่</strong> ที่เกิดขึ้นระหว่างรันบน Standby มิฉะนั้นข้อมูลล่าสุดอาจสูญหายหรือเกิดความไม่สอดคล้อง</div></li>
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z"></path><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6"></path><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"></path></svg><div><strong>Backup (การสำรองข้อมูลย้อนหลัง):</strong> การจัดเก็บสำเนาข้อมูล ณ จุดเวลาต่าง ๆ แยกจากระบบปฏิบัติการ เพื่อกู้คืนเมื่อข้อมูลถูกลบ เสียหาย หรือถูกโจมตี</div></li>
</ul>

<div id="topic-2-2-dr-testing" class="reading-topic-anchor"></div>

### 2.2.8 DR Testing, Exercises &amp; Drills

**คำถามตั้งต้น:** *องค์กรจะมั่นใจได้อย่างไรว่าแผน Disaster Recovery ที่เขียนไว้ใช้ได้จริง?*

แผน DRP ที่เขียนไว้อย่างสมบูรณ์แบบบนกระดาษมักล้มเหลวในวันเกิดเหตุจริงด้วยปัญหาที่ดูธรรมดาแต่ร้ายแรง เช่น **สิทธิ์เข้าถึงระบบล้าสมัย (Outdated Access Permissions)**, **รายชื่อผู้ติดต่อฉุกเฉินเปลี่ยนไปแล้ว (Incorrect Emergency Contacts)**, **ไฟล์ Backup กู้คืนไม่ได้ (Unrecoverable Backup Files)** หรือ **จุดพึ่งพาเชิงปฏิบัติการที่ตกหล่น (Missing Operational Dependencies)** เช่น สคริปต์สลับ DNS หรือใบรับรองที่หมดอายุ

การทดสอบแผนอย่างสม่ำเสมอจึงมีจุดมุ่งหมายหลัก 3 ประการ: **(1) ยืนยันว่าขั้นตอนปฏิบัติได้จริง**, **(2) ฝึกบุคลากรให้คุ้นเคยกับบทบาทหน้าที่** และ **(3) ปรับปรุงแผนให้ทันสมัยตามระบบ IT ที่เปลี่ยนแปลงตลอดเวลา**

#### เปรียบเทียบ 5 รูปแบบการทดสอบแผน DRP (เชิงคุณภาพ)

ตารางด้านล่างเปรียบเทียบลักษณะ ความสมจริง ความเสี่ยง และต้นทุนของแต่ละรูปแบบ **เชิงคุณภาพ** (*ไม่ได้หมายความว่าทุกองค์กรต้องไต่ระดับเป็นลำดับขั้นตายตัว หรือต้องทำครบทั้ง 5 รูปแบบในทุกรอบปี*):

| รูปแบบการทดสอบ | ลักษณะกิจกรรม (Activity) | ความสมจริง (Realism) | ความเสี่ยงต่อระบบงานจริง (Operational Risk) | ต้นทุนและทรัพยากร (Cost &amp; Resources) |
|---|---|---|---|---|
| <span class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="3" width="14" height="18" rx="2"></rect><polyline points="9 9 10.5 10.5 13 8"></polyline><line x1="9" y1="15" x2="15" y2="15"></line></svg><strong>Checklist / Read-Through</strong></span> | สมาชิกแต่ละคนอ่านทบทวนเอกสาร DRP เพื่อตรวจข้อผิดพลาด รายชื่อ และข้อมูลล้าสมัย | ต่ำสุด *(ทบทวนเอกสาร)* | **ไม่มีความเสี่ยง** *(ไม่แตะระบบจริง)* | ต่ำสุด *(เวลาบุคคล)* |
| <span class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="9" cy="7" r="3"></circle><path d="M3 20v-1a5 5 0 0 1 10 0v1"></path><circle cx="17" cy="8" r="2.5"></circle><path d="M17 13a4 4 0 0 1 4 4v3"></path></svg><strong>Walkthrough / Tabletop</strong></span> | ทีมงานประชุมรอบโต๊ะอภิปรายบทบาทและการตัดสินใจตามสถานการณ์สมมติ | ปานกลาง *(ฝึกคิดและประสานงาน)* | **ไม่มีความเสี่ยง** *(ไม่แตะระบบจริง)* | ต่ำ *(จัดประชุม)* |
| <span class="re-icon-inline is-green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg><strong>Simulation / Functional Drill</strong></span> | จำลองเหตุฉุกเฉินและให้ทีมเทคนิคปฏิบัติจริงบางขั้นตอนในสภาพแวดล้อมแยก โดย **ไม่ปิดระบบหลัก** | สูง *(ทดสอบเครื่องมือจริง)* | ต่ำมาก *(แยกสภาพแวดล้อม)* | ปานกลาง *(เวลาทีมงาน)* |
| <span class="re-icon-inline is-amber"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="7" height="16" rx="1.5"></rect><rect x="14" y="4" width="7" height="16" rx="1.5"></rect></svg><strong>Parallel Testing</strong></span> | เปิดระบบที่ศูนย์สำรองและประมวลผลภาระงานตัวแทนหรือคู่ขนานไปพร้อมกับระบบหลัก | สูงมาก *(รันระบบกู้คืนจริง)* | ต่ำ *(ระบบหลักยังทำงานปกติ)* | สูง *(ทรัพยากรคู่ขนาน)* |
| <span class="re-icon-inline is-red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><circle cx="12" cy="17" r="0.8" fill="currentColor"></circle></svg><strong>Full Interruption / Cutover</strong></span> | ในขอบเขตที่อนุมัติ ให้ **หยุดระบบหลัก** และสลับภาระงานจริงทั้งหมดไปยังศูนย์สำรอง | **สูงสุด** *(เหมือนเกิดเหตุจริง)* | **สูงสุด** *(หากกู้ไม่ผ่าน ธุรกิจหยุดทันที)* | สูงสุด *(ต้องวางแผนและควบคุมเข้มงวด)* |

> <span class="re-icon-inline is-red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><circle cx="12" cy="17" r="0.8" fill="currentColor"></circle></svg><strong>หลักกำกับดูแลการทดสอบที่สำคัญ:</strong></span> องค์กรไม่จำเป็นต้องทำครบทั้ง 5 รูปแบบทุกรอบ แต่ควรใช้การทดสอบที่ไม่กระทบระบบจริง (Checklist / Tabletop) คัดกรองช่องโหว่ก่อนขยับสู่การฝึกเชิงปฏิบัติการ และ **การทดสอบแบบ Full Interruption / Cutover จะทำได้ก็ต่อเมื่อได้รับอนุมัติความเสี่ยงจากผู้บริหารระดับสูง (Senior Management Risk Approval) และจำกัดขอบเขตชัดเจนเท่านั้น**

#### แยกความต่างให้ชัด: Parallel Testing vs. Full Interruption / Cutover

<figure class="re-figure" tabindex="0">
<svg id="d2-parallel-vs-cutover" class="reading-diagram-svg" viewBox="0 0 720 304" role="img" aria-label="แผนภาพเปรียบเทียบ Parallel Testing ที่ทราฟฟิกผู้ใช้จริงยังคงอยู่ที่ Primary Prod ขณะศูนย์สำรองประมวลผลภาระงานทดสอบแยกส่วน กับ Full Interruption หรือ Cutover ที่ปิดระบบหลักในขอบเขตที่อนุมัติแล้วสลับทราฟฟิกผู้ใช้จริงทั้งหมดไปศูนย์สำรอง">
<rect x="16" y="14" width="334" height="276" rx="11" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="1.8"></rect>
<text x="183" y="40" text-anchor="middle" font-size="15.5" style="font-weight:700" fill="var(--re-viz-blue)">Parallel Testing</text>
<text x="183" y="60" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">ระบบหลักยังออนไลน์ · ทดสอบคู่ขนานไม่กระทบผู้ใช้</text>
<rect x="44" y="72" width="116" height="30" rx="15" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.4"></rect>
<text x="102" y="92" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-green)">Users (Live)</text>
<line x1="102" y1="102" x2="102" y2="122" stroke="var(--re-viz-green)" stroke-width="2.2"></line>
<polygon points="102,130 96,120 108,120" fill="var(--re-viz-green)"></polygon>
<rect x="200" y="72" width="128" height="30" rx="15" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.4" stroke-dasharray="4 2"></rect>
<text x="264" y="92" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--re-viz-blue)">Test Workload</text>
<line x1="264" y1="102" x2="264" y2="122" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-dasharray="3 2"></line>
<polygon points="264,130 258,120 270,120" fill="var(--re-viz-blue)"></polygon>
<rect x="34" y="132" width="136" height="66" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.8"></rect>
<text x="102" y="158" text-anchor="middle" font-size="13.5" style="font-weight:700" fill="var(--re-viz-green)">Primary Prod</text>
<text x="102" y="178" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--text)">ONLINE (ผู้ใช้จริง)</text>
<rect x="196" y="132" width="136" height="66" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-dasharray="5 2"></rect>
<text x="264" y="158" text-anchor="middle" font-size="13.5" style="font-weight:700" fill="var(--re-viz-blue)">Recovery Site</text>
<text x="264" y="178" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">ประมวลผลคู่ขนาน</text>
<rect x="34" y="212" width="298" height="64" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<text x="183" y="236" text-anchor="middle" font-size="12.5" style="font-weight:600" fill="var(--text)">• เทียบผลลัพธ์กับระบบหลักแบบแยกส่วน</text>
<text x="183" y="258" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">• คุมไม่ให้เกิด Side Effect ต่อข้อมูล Production จริง</text>

<rect x="370" y="14" width="334" height="276" rx="11" fill="var(--panel-2)" stroke="var(--re-viz-red)" stroke-width="1.8"></rect>
<text x="537" y="40" text-anchor="middle" font-size="15.5" style="font-weight:700" fill="var(--re-viz-red)">Full Interruption / Cutover</text>
<text x="537" y="60" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">หยุดระบบหลักในขอบเขตที่อนุมัติ · สลับงานจริงทั้งหมด</text>
<rect x="468" y="72" width="138" height="30" rx="15" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.6"></rect>
<text x="537" y="92" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--re-viz-amber)">Users (Cutover)</text>
<line x1="504" y1="102" x2="466" y2="128" stroke="var(--re-viz-red)" stroke-width="1.6" stroke-dasharray="3 3"></line>
<text x="472" y="116" font-size="12" style="font-weight:700" fill="var(--re-viz-red)">✕</text>
<line x1="570" y1="102" x2="606" y2="124" stroke="var(--re-viz-amber)" stroke-width="2.4"></line>
<polygon points="614,130 602,127 608,118" fill="var(--re-viz-amber)"></polygon>
<rect x="388" y="132" width="136" height="66" rx="8" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="1.8" stroke-dasharray="4 3"></rect>
<text x="456" y="158" text-anchor="middle" font-size="13.5" style="font-weight:700" fill="var(--re-viz-red)">Primary Prod</text>
<text x="456" y="178" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--re-viz-red)">HALTED (ปิดชั่วคราว)</text>
<rect x="550" y="132" width="136" height="66" rx="8" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="2"></rect>
<text x="618" y="158" text-anchor="middle" font-size="13.5" style="font-weight:700" fill="var(--re-viz-amber)">Recovery Site</text>
<text x="618" y="178" text-anchor="middle" font-size="12" style="font-weight:700" fill="var(--text)">ACTIVE (รับผู้ใช้จริง)</text>
<rect x="388" y="212" width="298" height="64" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1"></rect>
<text x="537" y="236" text-anchor="middle" font-size="12.5" style="font-weight:600" fill="var(--text)">• ความสมจริงสูงสุด และความเสี่ยงสูงสุด</text>
<text x="537" y="258" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--re-viz-red)">• ต้องได้รับ Senior Management Risk Approval</text>
</svg>
<figcaption>ความต่างสำคัญระหว่าง Parallel Testing และ Full Interruption คือเส้นทางทราฟฟิก Production จริง: Parallel คงระบบหลักไว้ปกติและรันงานทดสอบแยกส่วน ส่วน Full Interruption หยุดระบบหลักในขอบเขตที่อนุมัติเพื่อสลับผู้ใช้จริงไปที่ศูนย์สำรอง</figcaption>
</figure>

#### การบันทึกหลักฐานและปรับปรุงแผน: ตัวอย่างรายงานผลการซ้อม DR

การทดสอบ DR ที่มีคุณภาพไม่ได้จบลงแค่คำว่า **"ผ่าน" หรือ "ไม่ผ่าน"** แต่ต้องสร้าง **หลักฐานเชิงตัวเลข (Evidence)** และ **แผนแก้ไขที่มีผู้รับผิดชอบชัดเจน (Remediation Actions)** ด้านล่างนี้คือ **ตัวอย่างจำลองเพื่อการเรียนรู้ (Synthetic / Illustrative Teaching Example)** แสดงโครงสร้างข้อมูลที่ควรบันทึกหลังการซ้อมแผน:

<section class="re-example">
<h4><span class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="3" width="14" height="18" rx="2"></rect><polyline points="9 9 10.5 10.5 13 8"></polyline><line x1="9" y1="15" x2="15" y2="15"></line></svg><span>ตัวอย่างรายงานจำลอง (Synthetic / Illustrative DR Exercise Report) — Order Processing Service</span></span></h4>
<p><code>REPORT-ID: DR-EX-SYNTHETIC-01 · TARGET RTO: 60 MIN · ACTUAL: 75 MIN (+15 MIN OVER)</code> — <em>หมายเหตุ: รายงานนี้เป็นตัวอย่างจำลองเพื่อสาธิตองค์ประกอบของรายงานผลการซ้อม DR (แยกต่างหากจากกรณีศึกษาเดิมในเนื้อหา)</em></p>
<div class="reading-table-wrapper" role="region" tabindex="0" aria-label="Synthetic DR Exercise Report">
<table class="reading-table">
<thead>
<tr><th scope="col">หัวข้อที่บันทึกในรายงาน</th><th scope="col">ผลลัพธ์จากการซ้อม (Observed Evidence)</th></tr>
</thead>
<tbody>
<tr><td><strong>Recovery Time Target (RTO Target)</strong></td><td><code>60 นาที</code></td></tr>
<tr><td><strong>Actual Recovery Time</strong></td><td><code>75 นาที</code> — <strong>เกินเป้าหมาย +15 นาที</strong> (ต้องแก้ไขขั้นตอนที่ล่าช้า)</td></tr>
<tr><td><strong>Actual Recoverable Data Point</strong></td><td><code>13:45 UTC</code> <em>(บันทึกจุดเวลาข้อมูลที่กู้คืนและตรวจความถูกต้องได้จริง; ตัวอย่างนี้ไม่ได้กำหนดเวลาเกิดเหตุหรือเป้าหมาย RPO จึงไม่สรุปเกณฑ์ RPO)</em></td></tr>
<tr><td><strong>Missing Operational Dependency</strong></td><td>สคริปต์อัปเดต Secondary DNS (A/CNAME) ไม่มีสิทธิ์เข้าถึง Zone Credentials ทำให้วิศวกรต้องขออนุมัติและสลับ DNS ด้วยตนเอง</td></tr>
<tr><td><strong>Corrective Action</strong></td><td>สร้าง Scoped Service Account สำหรับระบบ DNS Failover อัปเดต DR Runbook และเพิ่มการตรวจสิทธิ์ Credential รายไตรมาส</td></tr>
<tr><td><strong>Responsible Owner &amp; Due Date</strong></td><td><code>Network &amp; Infrastructure Lead</code> · กำหนดแล้วเสร็จภายใน <code>14 วันทำการ</code></td></tr>
<tr><td><strong>Mandatory Retesting Requirement</strong></td><td>ต้องทำ <strong>Functional Drill ซ้ำเฉพาะขั้นตอน DNS Failover</strong> เพื่อยืนยันว่าเวลาจริงกลับมาอยู่ภายใน RTO 60 นาที ก่อนปิดประเด็น</td></tr>
</tbody>
</table>
</div>
<p class="re-takeaway"><strong>บทเรียนสำคัญ:</strong> คุณค่าที่แท้จริงของการซ้อม DR คือการค้นพบ "จุดพึ่งพาที่ตกหล่น" และช่องว่างเวลากู้คืนในวันซ้อม แล้วนำไปปิดช่องโหว่พร้อมทดสอบซ้ำก่อนเกิดเหตุจริง</p>
</section>

</section>

<section class="reading-objective-section reading-structured-objective" id="obj-2-3">

## Objective 2.3: Understand security awareness

แม้จะมีไฟร์วอลล์ การเข้ารหัส และแผนกู้คืนระบบที่ออกแบบไว้อย่างรอบคอบ แต่ความมั่นคงปลอดภัยขององค์กรยังคงต้องอาศัย **การตัดสินใจและพฤติกรรมของมนุษย์** ในทุกวัน หากบุคลากรหลงเชื่อคำสั่งปลอม เปิดเผยรหัสผ่าน หรืออนุมัติธุรกรรมโดยไม่ตรวจสอบ มาตรการทางเทคนิคหลายชั้นก็อาจถูกลดทอนประสิทธิผลลงได้ทันที

บทนี้จัดลำดับการเรียนรู้ให้เห็นความเชื่อมโยงด้านบุคลากรและวัฒนธรรมองค์กรอย่างเป็นระบบ ตั้งแต่ **ความรับผิดชอบร่วมกัน (Shared Responsibility)** → **บทบาทผู้นำ (Leadership)** → **โปรแกรมสร้างความตระหนักรู้ (Awareness)** → **จิตวิทยาการหลอกลวง (Human Manipulation)** → **การสังเกตและรับมือเชิงป้องกัน (Defensive Recognition &amp; Response)** → **การปกป้องรหัสผ่านและการยืนยันตัวตนสมัยใหม่ (Credential Protection)** *(หมายเหตุ: ลำดับดังกล่าวเป็นโครงสร้างเพื่อการเรียนรู้ ไม่ใช่ลำดับขั้นตอนการปฏิบัติงานที่ทุกองค์กรต้องทำเรียงข้อกัน)*

<div id="topic-2-3-security-culture" class="reading-topic-anchor"></div>

### 2.3.1 Security Culture as Shared Responsibility

**Security Culture (วัฒนธรรมความปลอดภัย)** คือสภาพแวดล้อมและค่านิยมร่วมกันภายในองค์กรที่มองว่า **ความมั่นคงปลอดภัยเป็นความรับผิดชอบร่วมกันของทุกคน (Shared Responsibility)** ไม่ใช่ภาระหน้าที่ของทีม Security หรือฝ่าย IT เพียงฝ่ายเดียว

อย่างไรก็ตาม *ความรับผิดชอบร่วมกันไม่ได้หมายความว่าทุกคนมีหน้าที่เหมือนกันทุกประการ* และไม่ได้ลบล้างความรับผิดชอบส่วนบุคคล (Individual Accountability) หรือหน้าที่เฉพาะทางของทีม Security และฝ่าย IT แต่หมายความว่าทุกบทบาทมีส่วนร่วมในขอบเขตงานของตนเอง

<figure class="re-figure" tabindex="0">
<svg id="d2-shared-responsibility" class="reading-diagram-svg" viewBox="0 0 720 318" role="img" aria-label="Shared Responsibility Model linking Executive Leadership, Employees, IT Operations, Security Teams, and Business Departments around shared security responsibility">
<line x1="360" y1="112" x2="360" y2="82" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="252" y1="142" x2="210" y2="128" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="468" y1="142" x2="510" y2="128" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="274" y1="194" x2="224" y2="232" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="446" y1="194" x2="496" y2="232" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-dasharray="4 3"/>
<rect x="242" y="114" width="236" height="82" rx="12" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2.2"/>
<g transform="translate(348, 123)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></g>
<text x="360" y="164" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--re-viz-blue)">Shared Security Responsibility</text>
<text x="360" y="185" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">ความรับผิดชอบร่วมตามบทบาท</text>
<rect x="200" y="12" width="320" height="68" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<g transform="translate(216, 25)" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></g>
<text x="252" y="40" font-size="14" font-weight="700" fill="var(--text)">Executive Leadership</text>
<text x="252" y="62" font-size="12.5" fill="var(--text-dim)">กำหนดทิศทาง งบประมาณ และเป็นแบบอย่าง</text>
<rect x="14" y="92" width="194" height="74" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<g transform="translate(26, 106)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></g>
<text x="58" y="122" font-size="14" font-weight="700" fill="var(--text)">Employees</text>
<text x="58" y="144" font-size="12.5" fill="var(--text-dim)">ปฏิบัติตามกฎและแจ้งเหตุ</text>
<rect x="512" y="92" width="194" height="74" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<g transform="translate(524, 106)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></g>
<text x="556" y="122" font-size="14" font-weight="700" fill="var(--text)">Security Teams</text>
<text x="556" y="144" font-size="12.5" fill="var(--text-dim)">เฝ้าระวัง ชี้แนะ และรับมือเหตุ</text>
<rect x="44" y="232" width="248" height="74" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<g transform="translate(58, 246)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="7" rx="1.5"/><rect x="2" y="14" width="20" height="7" rx="1.5"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/></g>
<text x="92" y="262" font-size="14" font-weight="700" fill="var(--text)">IT Operations</text>
<text x="92" y="284" font-size="12.5" fill="var(--text-dim)">ตั้งค่าระบบและแพตช์อย่างปลอดภัย</text>
<rect x="428" y="232" width="248" height="74" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<g transform="translate(442, 246)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="17" x2="13" y2="17"/></g>
<text x="476" y="262" font-size="14" font-weight="700" fill="var(--text)">Business Departments</text>
<text x="476" y="284" font-size="12.5" fill="var(--text-dim)">ออกแบบงานและปกป้องข้อมูลแผนก</text>
</svg>
<figcaption><strong>Shared Responsibility Model:</strong> ทุกฝ่ายเชื่อมโยงกับความมั่นคงปลอดภัยตามบทบาทเฉพาะของตน เส้นประแสดงการทำงานประสานกัน ไม่ได้หมายความว่าทุกตำแหน่งมีภาระหน้าที่เหมือนกัน หรือแทนที่ความรับผิดชอบเฉพาะทางของทีม Security</figcaption>
</figure>

#### พฤติกรรมสำคัญ 5 ประการของ Positive Security Culture

ในองค์กรที่มีวัฒนธรรมความปลอดภัยเชิงบวก พนักงานไม่ได้ปฏิบัติตามกฎเพียงเพราะกลัวถูกตรวจสอบ แต่หลอมรวมความปลอดภัยเป็นส่วนหนึ่งของงานประจำวันผ่านพฤติกรรมหลัก 5 ด้าน:

<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge is-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><polyline points="9 16 11 18 15 14"/></svg><div><strong>ให้ความสำคัญและมองเป็นหน้าที่ประจำวัน (Take Security Seriously &amp; Daily Responsibility):</strong> ถือว่าความมั่นคงปลอดภัยเป็นส่วนหนึ่งของงานประจำวันทุกขั้นตอน ไม่มองว่าเป็นงานเสริมที่ทำเฉพาะช่วงตรวจประเมิน</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><polyline points="9 15 11 17 15 13"/></svg><div><strong>ปฏิบัติตามนโยบายด้วยความเข้าใจ (Follow Security Policies):</strong> ยึดถือแนวปฏิบัติขององค์กรเพราะเข้าใจเหตุผลด้านความเสี่ยง ไม่พยายามหาทางลัดหรือหลบเลี่ยงมาตรการควบคุมเพื่อความสะดวกชั่วคราว</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg><div><strong>ปกป้องข้อมูลอ่อนไหว (Protect Sensitive Information):</strong> ระมัดระวังในการจัดเก็บ แชร์ และทำลายข้อมูลลูกค้า ข้อมูลการเงิน และข้อมูลภายในองค์กรทั้งในรูปแบบดิจิทัลและเอกสารกระดาษ</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><div><strong>กล้าซักถามเมื่อไม่แน่ใจ (Ask Questions When Unsure):</strong> หยุดตรวจสอบและสอบถามผู้เกี่ยวข้องหรือทีมความปลอดภัยก่อนตัดสินใจคลิกลิงก์ เปิดไฟล์แนบ หรือส่งข้อมูลสำคัญ</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg><div><strong>รายงานกิจกรรมที่น่าสงสัยทันที (Report Suspicious Activity):</strong> เช่น ตามตัวอย่างในบทเรียน เมื่อพนักงานได้รับอีเมลน่าสงสัย แทนที่จะคลิกลิงก์ด้วยความอยากรู้หรือลบเงียบ ๆ พนักงานกลับ <strong>รายงานไปยังศูนย์ปฏิบัติการความปลอดภัย (Security Operations Center: SOC) ทันที</strong></div></li>
</ul>

#### แยกความแตกต่าง: Security Awareness vs. Security Culture

ใช้สถานการณ์เดียวกันคือ **“พนักงานได้รับอีเมลน่าสงสัย”** เพื่อแยกความต่างระหว่าง *การรู้* กับ *การปฏิบัติร่วมกันจนเป็นปกติ*:

<div class="re-compare">
<section class="re-compare-item">
<h5 class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>Security Awareness — รู้และสังเกตเห็น (Knowing)</h5>
<p><strong>ในสถานการณ์อีเมลน่าสงสัย:</strong> พนักงานมองออกว่าอีเมลนี้มีลักษณะคล้าย Phishing และรู้ว่าไม่ควรคลิกลิงก์</p>
<p><strong>จุดเน้นข้อสอบ:</strong> ความรู้และความเข้าใจเกี่ยวกับความเสี่ยง นโยบาย และสิ่งที่ควรทำ (<em>Know threats and appropriate behaviors</em>)</p>
</section>
<section class="re-compare-item">
<h5 class="re-icon-inline is-green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>Security Culture — ปฏิบัติร่วมกันเป็นปกติ (Acting)</h5>
<p><strong>ในสถานการณ์อีเมลน่าสงสัย:</strong> การกดรายงานอีเมลต้องสงสัยให้ทีมความปลอดภัยกลายเป็นพฤติกรรมปกติที่พนักงานทำทันทีโดยไม่ลังเลและได้รับการสนับสนุนจากองค์กร</p>
<p><strong>จุดเน้นข้อสอบ:</strong> ค่านิยมและพฤติกรรมร่วมกันขององค์กร (<em>Shared responsibility in daily practice</em>)</p>
</section>
</div>

> **ข้อควรระวังเชิงวิชาการ:** การที่พนักงานคนหนึ่งรายงานอีเมลฟิชชิงได้ถูกต้องถือเป็น *สัญญาณเชิงบวก* แต่การกระทำของบุคคลเพียงคนเดียวในเหตุการณ์เดียวไม่ได้เป็นหลักฐานโดยลำพังว่าองค์กรทั้งแห่งสร้างวัฒนธรรมความปลอดภัยได้อย่างสมบูรณ์แล้ว

<div id="topic-2-3-security-leadership" class="reading-topic-anchor"></div>

### 2.3.2 Security Leadership &amp; Accountability

วัฒนธรรมความปลอดภัยไม่ได้เกิดขึ้นเองจากเอกสารนโยบายเพียงอย่างเดียว แต่ต้องอาศัยการขับเคลื่อนจากผู้บริหารระดับสูงและผู้นำองค์กรผ่านหลักการ **“Tone at the Top”** เพื่อกำหนดทิศทาง จัดสรรทรัพยากร และสร้างความชัดเจนด้านความรับผิดชอบ *(อย่างไรก็ตาม ความมุ่งมั่นของผู้นำเป็นปัจจัยสนับสนุนที่สำคัญ ไม่ใช่สิ่งที่รับประกันผลลัพธ์เชิงบวกได้โดยอัตโนมัติ หากขาดทรัพยากร การสื่อสาร และการติดตามผลอย่างต่อเนื่อง)*

<figure class="re-figure" tabindex="0">
<svg id="d2-leadership-influence" class="reading-diagram-svg" viewBox="0 0 720 272" role="img" aria-label="Security Leadership Influence model showing Commitment, Resources, Communication, and Lead by Example supporting Security Culture">
<rect x="160" y="14" width="400" height="60" rx="10" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="2"/>
<g transform="translate(182, 32)" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></g>
<text x="376" y="40" text-anchor="middle" font-size="15" font-weight="700" fill="var(--text)">Security Leadership — Tone at the Top</text>
<text x="376" y="61" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">ผู้บริหารระดับสูงและผู้นำด้านความปลอดภัย</text>
<line x1="250" y1="74" x2="96" y2="108" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="320" y1="74" x2="272" y2="108" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="400" y1="74" x2="448" y2="108" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="470" y1="74" x2="624" y2="108" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-dasharray="4 3"/>
<rect x="14" y="110" width="164" height="64" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<text x="96" y="137" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)">Commitment</text>
<text x="96" y="159" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">แสดงความจริงจังต่อเนื่อง</text>
<rect x="190" y="110" width="164" height="64" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<text x="272" y="137" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)">Resources</text>
<text x="272" y="159" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">งบ เครื่องมือ และเวลา</text>
<rect x="366" y="110" width="164" height="64" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<text x="448" y="137" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)">Communication</text>
<text x="448" y="159" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">ชี้แจงบทบาทและรับแจ้งเหตุ</text>
<rect x="542" y="110" width="164" height="64" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<text x="624" y="137" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)">Lead by Example</text>
<text x="624" y="159" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">ปฏิบัติตามกฎเดียวกัน</text>
<line x1="96" y1="174" x2="256" y2="206" stroke="var(--re-viz-green)" stroke-width="1.8"/>
<line x1="272" y1="174" x2="324" y2="206" stroke="var(--re-viz-green)" stroke-width="1.8"/>
<line x1="448" y1="174" x2="396" y2="206" stroke="var(--re-viz-green)" stroke-width="1.8"/>
<line x1="624" y1="174" x2="464" y2="206" stroke="var(--re-viz-green)" stroke-width="1.8"/>
<rect x="116" y="206" width="488" height="54" rx="10" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="2"/>
<text x="360" y="229" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--re-viz-green)">Supports Positive Security Culture &amp; Accountability</text>
<text x="360" y="249" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">เสริมสร้างวัฒนธรรมและพฤติกรรมปลอดภัย (เป็นแรงหนุน ไม่ใช่การการันตีอัตโนมัติ)</text>
</svg>
<figcaption><strong>บทบาทชี้นำของผู้นำ:</strong> ความจริงจัง ทรัพยากร การสื่อสาร และการทำให้ดูเป็นตัวอย่าง ช่วยเกื้อหนุนให้วัฒนธรรมความปลอดภัยเกิดขึ้นได้จริง แต่ยังต้องอาศัยการปฏิบัติและการติดตามผลทั่วทั้งองค์กร</figcaption>
</figure>

#### บทบาทความรับผิดชอบ 6 ประการของ Security Leadership

<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge is-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg><div><strong>1. Demonstrate Commitment (แสดงความมุ่งมั่น):</strong> แสดงให้เห็นอย่างต่อเนื่องว่าความปลอดภัยเป็นวาระสำคัญขององค์กร ไม่ใช่เพียงคำประกาศหลังเกิดเหตุละเมิด</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg><div><strong>2. Provide Appropriate Resources (จัดสรรทรัพยากรที่เหมาะสม):</strong> สนับสนุนงบประมาณ เครื่องมือ บุคลากร และจัดสรรเวลาทำงานให้พนักงานสามารถเข้าอบรมและปฏิบัติตามมาตรการได้อย่างแท้จริง</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg><div><strong>3. Support Security Awareness Programs (สนับสนุนโครงการสร้างความตระหนักรู้):</strong> ผลักดันและมีส่วนร่วมในกิจกรรมการเรียนรู้ด้านความปลอดภัยอย่างสม่ำเสมอตลอดทั้งปี</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="15" x2="12.01" y2="15"/></svg><div><strong>4. Encourage Incident Reporting (ส่งเสริมการรายงานเหตุการณ์):</strong> จัดเตรียมช่องทางแจ้งเหตุที่เข้าถึงง่าย และสร้างสภาพแวดล้อมที่พนักงานกล้ารายงานสิ่งผิดปกติหรือความผิดพลาดด้วยความสุจริตใจ</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg><div><strong>5. Lead by Example (ทำให้ดูเป็นตัวอย่าง):</strong> ปฏิบัติตามนโยบายความปลอดภัยด้วยตนเองอย่างเคร่งครัด ไม่ขอยกเว้นกฎให้ผู้บริหารระดับสูงเป็นกรณีพิเศษ</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><polyline points="9 14 11 16 15 12"/></svg><div><strong>6. Ensure Responsibilities Are Understood (ทำให้ทุกคนเข้าใจหน้าที่ของตน):</strong> สื่อสารขอบเขตความรับผิดชอบด้านความปลอดภัยของแต่ละบทบาทให้ชัดเจน พร้อมติดตามความรับผิดชอบต่อผลลัพธ์ (Accountability)</div></li>
</ul>

<section class="re-example">
<h4 class="re-icon-inline is-green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>ตัวอย่างประกอบ (Illustrative Policy Example): การนำเป็นแบบอย่างด้วยนโยบาย MFA</h4>
<p><strong>นโยบายองค์กรสมมติ:</strong> บัญชีอีเมลและระบบองค์กรทุกบัญชีต้องใช้การยืนยันตัวตนแบบหลายปัจจัย (<strong>MFA</strong>) โดยไม่มีข้อยกเว้นตามตำแหน่งงาน</p>
<div class="re-policy-strip">
<div class="re-policy-role">
<svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
<strong>CEO</strong>
<span class="re-policy-status">✓ ปฏิบัติตาม MFA ตามนโยบาย</span>
</div>
<div class="re-policy-role">
<svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
<strong>CFO</strong>
<span class="re-policy-status">✓ ปฏิบัติตาม MFA ตามนโยบาย</span>
</div>
<div class="re-policy-role">
<svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2" y="3" width="20" height="7" rx="1.5"/><rect x="2" y="14" width="20" height="7" rx="1.5"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/></svg>
<strong>IT Administrator</strong>
<span class="re-policy-status">✓ ปฏิบัติตาม MFA ตามนโยบาย</span>
</div>
<div class="re-policy-role">
<svg class="re-icon-badge is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
<strong>Employee</strong>
<span class="re-policy-status">✓ ปฏิบัติตาม MFA ตามนโยบาย</span>
</div>
</div>
<p class="re-takeaway"><strong>ประเด็นสำคัญ:</strong> เมื่อพนักงานเห็นว่า CEO และ CFO ใช้ MFA ด้วยตนเองโดยไม่ขอยกเว้น พนักงานย่อมรับรู้ว่ามาตรการนี้สำคัญจริง ซึ่งเป็นหัวใจของ <em>Lead by Example</em> (จำสอบ: <strong>Leadership = Commitment + Resources + Example + Accountability</strong>)</p>
</section>

#### สภาพแวดล้อมการรายงานเหตุ: Punitive vs. Blameless Reporting Environment

<div class="re-compare">
<section class="re-compare-item">
<h5 class="re-icon-inline is-red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>Punitive Reporting (เน้นตำหนิและลงโทษ)</h5>
<ul>
<li>พนักงานเกิดความกลัวว่าจะถูกตำหนิหรือถูกลงโทษหากเผลอคลิกลิงก์ผิดพลาด</li>
<li>นำไปสู่การรายงานล่าช้า หรือปกปิดเหตุการณ์ไว้ไม่แจ้งทีมความปลอดภัย</li>
<li>เปิดโอกาสให้ผู้โจมตีขยายผลจนความเสียหายรุนแรงขึ้นได้</li>
</ul>
</section>
<section class="re-compare-item">
<h5 class="re-icon-inline is-green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>Supportive / Blameless Reporting (เปิดกว้างรับแจ้งเหตุ)</h5>
<ul>
<li>สนับสนุนให้พนักงานรายงานเหตุผิดปกติหรือความผิดพลาดด้วยความสุจริตใจ (Good-Faith Reporting)</li>
<li>ทีมความปลอดภัยรับรู้เหตุการณ์ได้เร็วขึ้นมาก</li>
<li>เพิ่มโอกาสควบคุมขอบเขตและยับยั้งความเสียหายได้ทันท่วงที</li>
</ul>
</section>
</div>

> **ข้อจำกัดสำคัญของ Blameless Reporting:** การสร้างบรรยากาศที่ไม่ลงโทษผู้รายงานเหตุด้วยความสุจริตใจ **ไม่ได้ยกเลิกความรับผิดชอบ (Accountability)** สำหรับการจงใจละเมิดนโยบาย การทุจริต หรือการกระทำผิดโดยเจตนา (Deliberate Misconduct)

<div id="topic-2-3-awareness-programs" class="reading-topic-anchor"></div>

### 2.3.3 Security Awareness Programs

**Security Awareness** คือความเข้าใจของบุคลากรเกี่ยวกับความเสี่ยง ภัยคุกคาม นโยบาย และพฤติกรรมที่เหมาะสมด้านความมั่นคงปลอดภัยไซเบอร์ โดยมี **วัตถุประสงค์หลัก 5 ประการ** เพื่อให้พนักงานเข้าใจและปฏิบัติได้จริง:

<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><div><strong>1. Recognize Common Cybersecurity Threats:</strong> รู้จักและสังเกตเห็นภัยคุกคามที่พบบ่อยในงานประจำวัน เช่น ฟิชชิง มัลแวร์ และวิศวกรรมสังคม</div></li>
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><div><strong>2. Understand Security Responsibilities:</strong> เข้าใจบทบาทและหน้าที่ความรับผิดชอบด้านความปลอดภัยของตนเอง</div></li>
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg><div><strong>3. Understand Organizational Policies:</strong> รู้จักและเข้าใจนโยบายรวมถึงข้อปฏิบัติที่องค์กรกำหนด</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg><div><strong>4. Protect Information and Systems:</strong> รู้วิธีปกป้องข้อมูล อุปกรณ์ และบัญชีผู้ใช้งานของตนอย่างเหมาะสม</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg><div><strong>5. Recognize and Report Suspicious Activity:</strong> สังเกตสิ่งผิดปกติและรู้ช่องทางรายงานเหตุการณ์ได้อย่างทันท่วงที</div></li>
</ul>

#### โปรแกรมสร้างความตระหนักรู้ที่ต่อเนื่อง (Continuous Awareness Program)

การสร้างความตระหนักรู้ไม่ใช่กิจกรรมที่อบรมเพียงครั้งเดียวในวันเริ่มงานแล้วจบลง แต่ต้องดำเนินการอย่างต่อเนื่องผ่านหลายรูปแบบควบคู่กันไปตลอดอายุการทำงานของบุคลากร:

<figure class="re-figure" tabindex="0">
<svg id="d2-continuous-awareness" class="reading-diagram-svg" viewBox="0 0 720 264" role="img" aria-label="Non-sequential Continuous Security Awareness model with Onboarding, Annual Refresher, Phishing Simulations, and Role-Specific Training">
<line x1="258" y1="108" x2="196" y2="82" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="462" y1="108" x2="524" y2="82" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="258" y1="156" x2="196" y2="182" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="462" y1="156" x2="524" y2="182" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-dasharray="4 3"/>
<rect x="242" y="92" width="236" height="80" rx="12" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2.2"/>
<g transform="translate(348, 100)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></g>
<text x="360" y="140" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--re-viz-blue)">Continuous Awareness</text>
<text x="360" y="160" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">เสริมสร้างความรู้ต่อเนื่องตลอดปี</text>
<rect x="16" y="18" width="214" height="72" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<g transform="translate(28, 34)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></g>
<text x="62" y="48" font-size="14" font-weight="700" fill="var(--text)">Onboarding</text>
<text x="62" y="70" font-size="12.5" fill="var(--text-dim)">ปูพื้นฐานตั้งแต่วันเริ่มงาน</text>
<rect x="490" y="18" width="214" height="72" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<g transform="translate(502, 34)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></g>
<text x="536" y="48" font-size="14" font-weight="700" fill="var(--text)">Annual Refresher</text>
<text x="536" y="70" font-size="12.5" fill="var(--text-dim)">ทบทวนและอัปเดตภัยใหม่ประจำปี</text>
<rect x="16" y="174" width="214" height="72" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<g transform="translate(28, 190)" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></g>
<text x="62" y="204" font-size="14" font-weight="700" fill="var(--text)">Phishing Simulations</text>
<text x="62" y="226" font-size="12.5" fill="var(--text-dim)">ฝึกสังเกตและกดรายงานจริง</text>
<rect x="490" y="174" width="214" height="72" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<g transform="translate(502, 190)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></g>
<text x="536" y="204" font-size="14" font-weight="700" fill="var(--text)">Role-Specific Training</text>
<text x="536" y="226" font-size="12.5" fill="var(--text-dim)">ฝึกทักษะเฉพาะตามตำแหน่งงาน</text>
</svg>
<figcaption><strong>รูปแบบการเรียนรู้แบบต่อเนื่อง (Non-Sequential Model):</strong> กิจกรรมทั้ง 4 ด้านทำงานเสริมกันอย่างต่อเนื่องตามรอบปีและบทบาทหน้าที่ ไม่ใช่ลำดับขั้นบังคับ 4 ขั้นตอนเรียงลำดับตายตัว และควรวัดผลทั้งอัตราการเข้าร่วมและพฤติกรรมที่เปลี่ยนแปลงจริง</figcaption>
</figure>

#### แยกความแตกต่าง: Awareness vs. Training vs. Education

ในข้อสอบ ISC2 CC มักทดสอบการจำแนกจุดเน้นของทั้ง 3 รูปแบบออกจากกัน *(ทั้งสามกลุ่มนี้เสริมซึ่งกันและกันตามวัตถุประสงค์การเรียนรู้ ไม่ใช่ขั้นบันไดบังคับที่ต้องไต่เรียงลำดับ และกลุ่มเป้าหมายสามารถทับซ้อนกันได้ เช่น วิศวกรความปลอดภัยยังคงต้องผ่าน Awareness ทั่วไปและ Training เฉพาะทางด้วย)*:

<div class="re-concept-group">
<div class="re-icon-row"><svg class="re-icon-badge is-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg><div>
<p class="re-concept-title">Security Awareness — เน้น “รับรู้และสังเกตเห็น” (Recognize)</p>
<p><strong>เป้าหมาย:</strong> สร้างความเข้าใจความเสี่ยงพื้นฐาน สังเกตอีเมลหรือพฤติกรรมน่าสงสัย และรู้ช่องทางแจ้งเหตุที่ถูกต้อง (<em>What &amp; How to recognize</em>)</p>
<p><strong>ตัวอย่างกลุ่มเป้าหมาย:</strong> พนักงานทุกคนในองค์กร เช่น การแยกแยะอีเมลฟิชชิง ไม่แชร์รหัสผ่าน และการกดแจ้งเหตุเมื่อพบสิ่งผิดปกติ</p>
</div></div>
</div>

<div class="re-concept-group">
<div class="re-icon-row"><svg class="re-icon-badge is-lg is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg><div>
<p class="re-concept-title">Security Training — เน้น “ลงมือปฏิบัติทักษะเฉพาะทาง” (Perform)</p>
<p><strong>เป้าหมาย:</strong> พัฒนาทักษะเชิงปฏิบัติที่สอดคล้องกับหน้าที่งานเฉพาะตำแหน่ง (<em>How to perform role-specific skills</em>)</p>
<p><strong>ตัวอย่างกลุ่มเป้าหมาย:</strong> บุคลากรตามสายงาน เช่น การฝึกเขียนโค้ดอย่างปลอดภัย (Secure Coding) สำหรับนักพัฒนา หรือการตั้งค่ากฎ Firewall สำหรับผู้ดูแลระบบเครือข่าย</p>
</div></div>
</div>

<div class="re-concept-group">
<div class="re-icon-row"><svg class="re-icon-badge is-lg is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><div>
<p class="re-concept-title">Security Education — เน้น “เข้าใจเหตุผลเชิงทฤษฎีและกลยุทธ์” (Understand Why)</p>
<p><strong>เป้าหมาย:</strong> สร้างความเข้าใจเชิงลึกด้านทฤษฎี สถาปัตยกรรม การกำกับดูแล และกลยุทธ์ในระดับวิชาชีพ (<em>Why &amp; Strategic mastery</em>)</p>
<p><strong>ตัวอย่างกลุ่มเป้าหมาย:</strong> ผู้เชี่ยวชาญและผู้นำด้านความมั่นคงปลอดภัย เช่น การศึกษาด้าน Security Architecture, Governance หรือการศึกษาระดับปริญญาและคุณวุฒิวิชาชีพเฉพาะทาง</p>
</div></div>
</div>

<div class="re-interactive" data-re-interactive="ate-classifier-sim"></div>

<div id="topic-2-3-social-engineering-psychology" class="reading-topic-anchor"></div>

### 2.3.4 Social Engineering &amp; Psychology

**Social Engineering (วิศวกรรมสังคม)** คือการใช้ **การชักจูงทางจิตวิทยาหรือการหลอกลวง (Psychological Manipulation or Deception)** เพื่อหลอกล่อให้มนุษย์ **เปิดเผยข้อมูลลับโดยไม่ได้รับอนุญาต (Unauthorized Disclosure)** หรือ **กระทำการบางอย่างที่ไม่พึงประสงค์ (Unintended Actions)** เช่น คลิกลิงก์อันตราย โอนเงิน หรือเปิดประตูเข้าพื้นที่ควบคุม

จุดมุ่งเป้าหลักของการโจมตีลักษณะนี้คือ **การตัดสินใจของมนุษย์ (Human Element)** โดยผู้โจมตีไม่จำเป็นต้องเริ่มจากการเจาะช่องโหว่ทางซอฟต์แวร์ก่อนเสมอไป ตัวอย่างคลาสสิกจากบทเรียนคือ **ผู้โจมตีแอบอ้างเป็น IT Administrator แล้วขอรหัสผ่านจากพนักงาน** โดยอ้างว่าต้องรีบแก้ปัญหาระบบ

<figure class="re-figure" tabindex="0">
<svg id="d2-human-element-interaction" class="reading-diagram-svg" viewBox="0 0 720 264" role="img" aria-label="Interaction of Technical Controls, Organizational Policies, and Human Decisions showing Social Engineering targeting human judgment">
<rect x="20" y="20" width="206" height="92" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="1.8"/>
<g transform="translate(34, 34)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></g>
<text x="68" y="50" font-size="14" font-weight="700" fill="var(--text)">Technical Controls</text>
<text x="34" y="76" font-size="12.5" fill="var(--text-dim)">Firewall · Filter · MFA</text>
<text x="34" y="96" font-size="12.5" fill="var(--text-dim)">ช่วยกรองและลดความเสี่ยงทางระบบ</text>
<rect x="256" y="20" width="208" height="92" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.8"/>
<g transform="translate(270, 34)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><polyline points="9 15 11 17 15 13"/></g>
<text x="304" y="50" font-size="14" font-weight="700" fill="var(--text)">Policies &amp; Process</text>
<text x="270" y="76" font-size="12.5" fill="var(--text-dim)">Verification &amp; Approval</text>
<text x="270" y="96" font-size="12.5" fill="var(--text-dim)">วางกติกาและขั้นตอนตรวจสอบ</text>
<rect x="494" y="20" width="206" height="92" rx="10" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="2.2"/>
<g transform="translate(508, 34)" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></g>
<text x="542" y="50" font-size="14" font-weight="700" fill="var(--text)">Human Decisions</text>
<text x="508" y="76" font-size="12.5" fill="var(--text-dim)">การตัดสินใจของผู้ใช้งาน</text>
<text x="508" y="96" font-size="12.5" fill="var(--text-dim)">ประเมินความน่าเชื่อถือในหน้างาน</text>
<line x1="226" y1="66" x2="256" y2="66" stroke="var(--line)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="464" y1="66" x2="494" y2="66" stroke="var(--line)" stroke-width="1.8" stroke-dasharray="4 3"/>
<rect x="132" y="164" width="408" height="82" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-red)" stroke-width="2" stroke-dasharray="6 4"/>
<g transform="translate(148, 178)" fill="none" stroke="var(--re-viz-red)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></g>
<text x="184" y="194" font-size="14" font-weight="700" fill="var(--re-viz-red)">Social Engineering Vector</text>
<text x="148" y="218" font-size="12.5" fill="var(--text)">มุ่งชักจูงการตัดสินใจและอารมณ์ของมนุษย์โดยตรง</text>
<text x="148" y="236" font-size="12.5" fill="var(--text-dim)">ไม่ได้แปลว่า Technical Controls ไร้ประโยชน์ แต่ต้องทำงานร่วมกัน</text>
<line x1="540" y1="186" x2="594" y2="124" stroke="var(--re-viz-red)" stroke-width="2.2" stroke-dasharray="5 3"/>
<polygon points="600,116 587,121 597,130" fill="var(--re-viz-red)"/>
</svg>
<figcaption><strong>การทำงานร่วมกันของเทคโนโลยี นโยบาย และมนุษย์:</strong> Social Engineering พุ่งเป้าไปที่การตัดสินใจของมนุษย์ แต่มาตรการทางเทคนิค (เช่น Phishing-Resistant MFA, Email Filtering) และนโยบายตรวจสอบยังคงช่วยป้องกันและลดโอกาสความสำเร็จของการโจมตีได้</figcaption>
</figure>

#### ตัวกระตุ้นทางจิตวิทยา 6 ประการ (6 Psychological Triggers)

ผู้โจมตีมักอาศัยสัญชาตญาณและอารมณ์ปกติของมนุษย์ 6 ประการเพื่อเร่งรัดหรือบิดเบือนการตัดสินใจ และในเหตุการณ์จริงมักพบว่า **มีการใช้หลายตัวกระตุ้นร่วมกันพร้อมกัน** (เช่น อ้างอำนาจผู้บริหารควบคู่กับความเร่งด่วนและความกลัว):

<div class="re-concept-group">
<div class="re-icon-row"><svg class="re-icon-badge is-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><div>
<p class="re-concept-title">1. Trust (ความไว้วางใจ)</p>
<p><strong>กลไกทางจิตวิทยา:</strong> อาศัยความคุ้นเคยหรือภาพลักษณ์ที่น่าเชื่อถือเพื่อลดความระแวดระวังของเหยื่อ</p>
<p><strong>ตัวอย่างในที่ทำงาน:</strong> แอบอ้างเป็นเพื่อนร่วมงานในทีม หรือเจ้าหน้าที่ IT Support ที่พนักงานคุ้นเคยเพื่อขอรหัสผ่านหรือสิทธิ์เข้าถึง</p>
<p><strong>การรับมือเชิงป้องกัน:</strong> ยืนยันตัวตนผู้ร้องขอผ่านช่องทางทางการขององค์กรเสมอ และไม่เปิดเผยรหัสผ่านหรือรหัสใช้ครั้งเดียว (One-Time Password: OTP) ให้บุคคลใด แม้จะอ้างว่าเป็นฝ่าย IT</p>
</div></div>
</div>

<div class="re-concept-group">
<div class="re-icon-row"><svg class="re-icon-badge is-lg is-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><div>
<p class="re-concept-title">2. Fear (ความกลัว)</p>
<p><strong>กลไกทางจิตวิทยา:</strong> สร้างความตื่นตระหนกให้กลัวผลเสียรุนแรงหากไม่รีบปฏิบัติตามคำสั่ง</p>
<p><strong>ตัวอย่างในที่ทำงาน:</strong> ข่มขู่ว่าบัญชีอีเมลจะถูกปิดถาวร จะถูกตัดเงินเดือน หรือองค์กรจะถูกดำเนินคดีทางกฎหมายหากไม่กดลิงก์ยืนยัน</p>
<p><strong>การรับมือเชิงป้องกัน:</strong> หยุดพักเมื่อเจอข้อความข่มขู่ ตรวจสอบสถานะบัญชีโดยเข้าสู่พอร์ทัลทางการด้วยตนเองแทนการกดลิงก์ในข้อความ แล้วแจ้งทีมความปลอดภัย</p>
</div></div>
</div>

<div class="re-concept-group">
<div class="re-icon-row"><svg class="re-icon-badge is-lg is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg><div>
<p class="re-concept-title">3. Urgency (ความเร่งด่วน)</p>
<p><strong>กลไกทางจิตวิทยา:</strong> บีบคั้นด้วยกรอบเวลาอันสั้นเพื่อปิดกั้นเวลาคิดไตร่ตรองและการตรวจสอบตามขั้นตอนปกติ</p>
<p><strong>ตัวอย่างในที่ทำงาน:</strong> เร่งให้โอนเงินหรือยืนยันบัญชีภายใน 15–30 นาทีก่อนสิ้นวัน โดยอ้างว่าหากล่าช้าสัญญาธุรกิจจะถูกยกเลิก</p>
<p><strong>การรับมือเชิงป้องกัน:</strong> มองความเร่งด่วนผิดปกติเป็นสัญญาณเตือนภัยให้ “ชะลอและตรวจสอบ” ยึดขั้นตอนอนุมัติเดิมโดยไม่ข้ามการยืนยันตัวตน</p>
</div></div>
</div>

<div class="re-concept-group">
<div class="re-icon-row"><svg class="re-icon-badge is-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><circle cx="12" cy="10" r="2.5"/><path d="M8.5 16c.8-1.5 2-2.2 3.5-2.2s2.7.7 3.5 2.2"/></svg><div>
<p class="re-concept-title">4. Authority (การอ้างอำนาจ)</p>
<p><strong>กลไกทางจิตวิทยา:</strong> สวมรอยบุคคลที่มีตำแหน่งสูงหรืออำนาจตามกฎหมายเพื่อให้เหยื่อเกิดความเกรงใจและไม่กล้าทักท้วง</p>
<p><strong>ตัวอย่างในที่ทำงาน:</strong> แอบอ้างเป็น CEO, CFO, หัวหน้างาน, ผู้ตรวจสอบบัญชี หรือเจ้าหน้าที่หน่วยงานกำกับดูแลสั่งให้ส่งข้อมูลด่วน</p>
<p><strong>การรับมือเชิงป้องกัน:</strong> ตำแหน่งสูงไม่ได้เป็นเหตุผลในการข้ามขั้นตอนตรวจสอบ ต้องยืนยันคำสั่งผ่านช่องทางอิสระ (Out-of-Band Verification) ที่บันทึกไว้ในระบบองค์กร</p>
</div></div>
</div>

<div class="re-concept-group">
<div class="re-icon-row"><svg class="re-icon-badge is-lg is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg><div>
<p class="re-concept-title">5. Greed (ความโลภหรือสิ่งล่อใจ)</p>
<p><strong>กลไกทางจิตวิทยา:</strong> ล่อลวงด้วยผลประโยชน์ รางวัล หรือข้อเสนอที่ดีเกินจริงจนผู้รับมองข้ามความผิดปกติ</p>
<p><strong>ตัวอย่างในที่ทำงาน:</strong> อีเมลแจ้งว่าได้รับโบนัสพิเศษ บัตรของขวัญ หรือสิทธิ์สวัสดิการเฉพาะบุคคลโดยให้กรอกรหัสผ่านองค์กรเพื่อรับสิทธิ์</p>
<p><strong>การรับมือเชิงป้องกัน:</strong> ตรวจสอบประกาศสวัสดิการหรือโบนัสผ่านช่องทาง HR ทางการขององค์กรเท่านั้น ไม่กรอกรหัสผ่านบนลิงก์รับรางวัลภายนอก</p>
</div></div>
</div>

<div class="re-concept-group">
<div class="re-icon-row"><svg class="re-icon-badge is-lg is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg><div>
<p class="re-concept-title">6. Helpfulness (ความอยากช่วยเหลือ)</p>
<p><strong>กลไกทางจิตวิทยา:</strong> ใช้ความสุภาพและน้ำใจตามธรรมชาติของมนุษย์เพื่อขอความช่วยเหลือเล็ก ๆ น้อย ๆ ที่แฝงความเสี่ยง</p>
<p><strong>ตัวอย่างในที่ทำงาน:</strong> แกล้งทำเป็นเดือดร้อนขอให้ช่วยตรวจสอบข้อมูลด่วนเพื่อ “แก้ปัญหา” หรือถือของพะรุงพะรังขอให้ช่วยเปิดประตูเข้าพื้นที่ควบคุมให้</p>
<p><strong>การรับมือเชิงป้องกัน:</strong> ช่วยเหลือได้บนกรอบนโยบาย เช่น แนะนำผู้มาติดต่อให้ลงทะเบียนรับบัตรที่จุดต้อนรับ หรือส่งคำขอผ่านระบบ Ticket แทนการข้ามขั้นตอนตรวจสอบสิทธิ์</p>
</div></div>
</div>

<div id="topic-2-3-social-engineering-techniques" class="reading-topic-anchor"></div>

### 2.3.5 Common Social Engineering Techniques

เพื่อให้จำแนกเทคนิควิศวกรรมสังคมทั้ง **11 รูปแบบ** ได้อย่างแม่นยำทั้งในห้องสอบและในงานจริง ควรมองแยกตาม **มิติของการจำแนก** ได้แก่ (A) ระดับความเจาะจงเป้าหมาย, (B) ช่องทางการสื่อสาร, (C) การสร้างเรื่องราวปลอม, (D) การแอบเข้าพื้นที่ทางกายภาพ และ (E) เทคนิคทางกายภาพ/ฉวยโอกาสอื่น ๆ

#### A. ระดับความเจาะจงเป้าหมาย (Target Specificity): Phishing ⊃ Spear Phishing ⊃ Whaling

<figure class="re-figure" tabindex="0">
<svg id="d2-phishing-taxonomy" class="reading-diagram-svg" viewBox="0 0 720 278" role="img" aria-label="Nested taxonomy showing Phishing containing Spear Phishing, which contains Whaling">
<rect x="16" y="14" width="688" height="250" rx="14" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="2"/>
<text x="36" y="42" font-size="15.5" font-weight="700" fill="var(--re-viz-blue)">Phishing</text>
<text x="116" y="42" font-size="13" fill="var(--text-dim)">ข้อความหลอกให้คลิกลิงก์ เปิดไฟล์ หรือกรอกข้อมูล (รวมทั้ง Bulk และ Targeted)</text>
<rect x="44" y="66" width="632" height="178" rx="12" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="2"/>
<text x="64" y="94" font-size="15" font-weight="700" fill="var(--re-viz-amber)">Spear Phishing</text>
<text x="190" y="94" font-size="13" fill="var(--text-dim)">เจาะจงบุคคล แผนก หรือองค์กร พร้อมปรับแต่งเนื้อหาให้สมจริง</text>
<rect x="76" y="118" width="568" height="106" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-red)" stroke-width="2"/>
<g transform="translate(96, 134)" fill="none" stroke="var(--re-viz-red)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></g>
<text x="132" y="150" font-size="15" font-weight="700" fill="var(--re-viz-red)">Whaling</text>
<text x="132" y="176" font-size="13" fill="var(--text)">เจาะจงผู้บริหารระดับสูงหรือบุคคลสำคัญ (High-Profile Target: CEO, CFO, C-Level)</text>
<text x="132" y="200" font-size="12.5" fill="var(--text-dim)">คำใบ้ข้อสอบ: Executive · High-profile target · สั่งอนุมัติหรือโอนเงินมูลค่าสูง</text>
</svg>
<figcaption><strong>ความสัมพันธ์แบบซ้อนชั้นตามความเจาะจง:</strong> Phishing เป็นร่มใหญ่ที่ครอบคลุมทั้งแบบส่งหว่านวงกว้าง (<em>Bulk Phishing</em> เช่น อีเมลปลอมแจ้งพัสดุตกค้าง) และแบบเจาะจง (<em>Spear Phishing</em>) โดยมี <em>Whaling</em> เป็นกลุ่มย่อยที่มุ่งเป้าผู้บริหารระดับสูง — ไม่ควรมองว่า Phishing ทุกกรณีเป็น Bulk Phishing เสมอไป</figcaption>
</figure>

#### B. ช่องทางการสื่อสาร (Communication Channels): Email vs. Vishing vs. Smishing

ช่องทางการสื่อสารเป็น **คนละมิติ** กับความเจาะจงเป้าหมาย เหตุการณ์โจมตีแบบเจาะจงหนึ่งครั้งสามารถใช้หลายช่องทางร่วมกันได้ (เช่น ส่งอีเมลนำแล้วโทรตาม):

<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge is-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg><div><strong>Email-Based Phishing:</strong> การหลอกลวงผ่านอีเมลให้คลิกลิงก์ปลอม เปิดไฟล์แนบอันตราย หรือกรอกข้อมูลรับรองตัวตน (Exam cues: <em>Fraudulent message, Click link, Malicious attachment</em>)</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg><div><strong>Vishing (Voice Phishing):</strong> วิศวกรรมสังคมผ่าน<strong>เสียงหรือการโทรศัพท์</strong> เช่น โทรแอบอ้างเป็น IT Helpdesk ขอรหัสผ่าน หรืออ้างเป็นธนาคารขอรหัส OTP (Exam cues: <em>Voice, Phone call</em>)</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="11" x2="13" y2="11"/></svg><div><strong>Smishing (SMS Phishing):</strong> วิศวกรรมสังคมผ่าน<strong>ข้อความ SMS / Text Message</strong> บนมือถือ เช่น ข้อความปลอมเรื่องพัสดุตกค้างหรือบัญชีถูกระงับพร้อมลิงก์หลอก (Exam cues: <em>SMS, Text message</em>)</div></li>
</ul>

<figure class="reading-figure is-photo" data-real-image="d2-phishing-email">
<div class="reading-figure-img-wrap">
<img src="assets/images/reading/domain-2/phishing-email-sample-trustedbank.png" style="--w:549;--h:408" alt="ตัวอย่างอีเมลฟิชชิงจากธนาคารสมมุติชื่อ TrustedBank แจ้งว่ามีการพยายามถอนเงิน 135.25 ดอลลาร์จากต่างประเทศ และขอให้คลิกลิงก์เพื่อยืนยันข้อมูลส่วนตัว" class="reading-figure-img" width="549" height="408" loading="lazy" decoding="async">
</div>
<figcaption class="reading-figcaption">
<p class="reading-figure-title">ตัวอย่างจริง: อีเมล Phishing ปลอมเป็นธนาคาร (Phishing Email Sample)</p>
<p class="reading-figure-desc">อีเมลตัวอย่างนี้ใช้ชื่อธนาคารสมมุติ (TrustedBank) แต่มีรูปแบบเดียวกับฟิชชิงทางอีเมลจริง สัญญาณเตือน (Red Flags) ที่พบในอีเมลนี้:</p>
<p class="reading-figure-desc"><strong>1. Urgency / Fear</strong> อ้างว่ามีการถอนเงินจากต่างประเทศเพื่อให้รีบตอบสนอง · <strong>2. Credential Harvesting Link</strong> ขอให้คลิกลิงก์เพื่อ “verify your personal information” ข้อความลิงก์ที่มองเห็นอาจไม่ใช่ปลายทางจริง · <strong>3. Generic Greeting</strong> ทักทายว่า “Dear valued customer” แทนชื่อลูกค้า · <strong>4. Spelling Error</strong> คำว่า “recieved” สะกดผิด · <strong>5. False Legitimacy</strong> ใช้โลโก้และข้อความท้ายอีเมลให้ดูน่าเชื่อถือ</p>
<p class="reading-figure-desc">วิธีรับมือคือไม่คลิกลิงก์ในอีเมล แต่ติดต่อธนาคารผ่านช่องทางที่รู้จักอยู่แล้ว และรายงานอีเมลต่อทีมความปลอดภัย / Verify through a known channel; do not use the link in the message.</p>
<p class="reading-attribution">ภาพ: <a href="https://commons.wikimedia.org/wiki/File:PhishingTrustedBank.png">PhishingTrustedBank</a> โดย Andrew Levine (Wikimedia Commons) · สาธารณสมบัติ (Public domain) · ไม่ได้ดัดแปลง</p>
</figcaption>
</figure>

#### C. การสร้างเรื่องราวและบทบาทสมมุติ (Pretexting — มิติที่ทำงานร่วมข้ามช่องทาง)

**Pretexting** ไม่ใช่ชื่อช่องทางการสื่อสาร แต่คือการ **สร้างเรื่องราว สถานการณ์ หรือบทบาทสมมุติขึ้นล่วงหน้า (Fabricated Scenario / Identity)** เพื่อชักจูงให้เหยื่อเชื่อและให้ข้อมูล เช่น แอบอ้างเป็นผู้ตรวจสอบภายใน (Internal Auditor) ขอรายชื่อพนักงาน ดังนั้น Pretexting จึงไม่ได้แยกขาดจาก Phishing, Vishing, Smishing หรือ BEC แต่สามารถใช้ผสมผสานข้ามทุกช่องทางได้

<figure class="re-figure" tabindex="0">
<svg id="d2-pretexting-dimension" class="reading-diagram-svg" viewBox="0 0 720 236" role="img" aria-label="Pretexting as a cross-cutting fabricated story layer combining with Email Phishing, Voice Vishing, SMS Smishing, and BEC">
<rect x="44" y="16" width="632" height="72" rx="10" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="2.2"/>
<g transform="translate(62, 34)" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><circle cx="11" cy="13" r="2"/><path d="M8 18c.7-1.2 1.7-1.8 3-1.8s2.3.6 3 1.8"/></g>
<text x="100" y="46" font-size="15" font-weight="700" fill="var(--re-viz-amber)">Pretexting — เรื่องราวและบทบาทปลอม (Fabricated Story / Identity)</text>
<text x="100" y="69" font-size="13" fill="var(--text-dim)">เช่น อ้างเป็นผู้ตรวจสอบภายใน (Auditor), IT Support หรือผู้บริหารเดินทางต่างประเทศ</text>
<line x1="120" y1="88" x2="120" y2="136" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="280" y1="88" x2="280" y2="136" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="440" y1="88" x2="440" y2="136" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="600" y1="88" x2="600" y2="136" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-dasharray="4 3"/>
<rect x="34" y="138" width="172" height="78" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<text x="120" y="170" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">Email / Phishing</text>
<text x="120" y="194" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">ส่งเรื่องราวผ่านอีเมล</text>
<rect x="218" y="138" width="124" height="78" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<text x="280" y="170" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">Vishing</text>
<text x="280" y="194" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">โทรสวมบทบาท</text>
<rect x="378" y="138" width="124" height="78" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<text x="440" y="170" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">Smishing</text>
<text x="440" y="194" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">ส่งข้อความ SMS</text>
<rect x="514" y="138" width="172" height="78" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<text x="600" y="170" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">BEC / Multi-Channel</text>
<text x="600" y="194" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">อีเมลธุรกิจ + โทรกดดัน</text>
</svg>
<figcaption><strong>Pretexting ข้ามช่องทาง:</strong> Pretexting อธิบาย “เรื่องราวปลอมที่ใช้หลอก” จึงสามารถปรากฏร่วมกับ Phishing, Vishing, Smishing หรือ BEC ในเหตุการณ์เดียวกันได้ ไม่ใช่หมวดหมู่ที่แยกขาดจากกัน</figcaption>
</figure>

#### D. การแอบเข้าพื้นที่ควบคุมทางกายภาพ: Tailgating vs. Piggybacking

ความต่างสำคัญตามแนวทางบทเรียนนี้อยู่ที่ **การรับรู้และความยินยอมของผู้มีสิทธิ์ (Awareness &amp; Consent)** *(หมายเหตุ: ในเอกสารหรือมาตรฐานภายนอกบางแหล่งอาจใช้สองคำนี้ทับซ้อนกัน แต่สำหรับเนื้อหานี้ให้ยึดความต่างด้านการรับรู้และความยินยอมตามภาพด้านล่าง)*:

<figure class="re-figure" tabindex="0">
<svg id="d2-tailgating-vs-piggybacking" class="reading-diagram-svg" viewBox="0 0 720 296" role="img" aria-label="Comparison of Tailgating (following without awareness or consent) versus Piggybacking (entry with authorized person's courtesy assistance or consent)">
<rect x="12" y="12" width="338" height="272" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.6"/>
<text x="30" y="40" font-size="15" font-weight="700" fill="var(--re-viz-red)">Tailgating</text>
<rect x="126" y="22" width="208" height="24" rx="12" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="1.2"/>
<text x="230" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="var(--re-viz-red)">NO AWARENESS / NO CONSENT</text>
<rect x="206" y="64" width="130" height="148" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.4" stroke-dasharray="4 3"/>
<text x="271" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--re-viz-blue)">Restricted Area</text>
<line x1="206" y1="64" x2="206" y2="212" stroke="var(--re-viz-blue)" stroke-width="3"/>
<rect x="190" y="114" width="14" height="26" rx="2" fill="var(--re-viz-blue)"/>
<text x="176" y="106" text-anchor="middle" font-size="12" fill="var(--text-dim)">Door</text>
<circle cx="256" cy="126" r="11" fill="none" stroke="var(--re-viz-green)" stroke-width="2"/>
<path d="M240 166v-6a16 16 0 0 1 32 0v6" fill="none" stroke="var(--re-viz-green)" stroke-width="2"/>
<text x="266" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="var(--re-viz-green)">Authorized</text>
<text x="266" y="205" text-anchor="middle" font-size="12" fill="var(--text-dim)">(เดินนำ ไม่รู้ตัว)</text>
<circle cx="116" cy="126" r="11" fill="none" stroke="var(--re-viz-red)" stroke-width="2"/>
<path d="M100 166v-6a16 16 0 0 1 32 0v6" fill="none" stroke="var(--re-viz-red)" stroke-width="2"/>
<line x1="138" y1="146" x2="180" y2="146" stroke="var(--re-viz-red)" stroke-width="2" stroke-dasharray="4 3"/>
<polygon points="188,146 178,141 178,151" fill="var(--re-viz-red)"/>
<text x="108" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="var(--re-viz-red)">Unauthorized</text>
<text x="108" y="205" text-anchor="middle" font-size="12" fill="var(--text-dim)">(แอบเดินตามชิด)</text>
<text x="30" y="242" font-size="12.5" fill="var(--text)">แอบเดินตามผ่านประตูก่อนปิด โดยผู้มีสิทธิ์</text>
<text x="30" y="264" font-size="12.5" font-weight="700" fill="var(--text)">ไม่รู้ตัวหรือไม่ยินยอม</text>
<rect x="370" y="12" width="338" height="272" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.6"/>
<text x="388" y="40" font-size="15" font-weight="700" fill="var(--re-viz-amber)">Piggybacking</text>
<rect x="502" y="22" width="192" height="24" rx="12" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.2"/>
<text x="598" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="var(--re-viz-amber)">ASSISTANCE / CONSENT</text>
<rect x="564" y="64" width="130" height="148" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.4" stroke-dasharray="4 3"/>
<text x="629" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--re-viz-blue)">Restricted Area</text>
<line x1="564" y1="64" x2="564" y2="212" stroke="var(--re-viz-blue)" stroke-width="3"/>
<rect x="548" y="114" width="14" height="26" rx="2" fill="var(--re-viz-blue)"/>
<text x="534" y="106" text-anchor="middle" font-size="12" fill="var(--text-dim)">Door</text>
<circle cx="604" cy="126" r="11" fill="none" stroke="var(--re-viz-green)" stroke-width="2"/>
<path d="M588 166v-6a16 16 0 0 1 32 0v6" fill="none" stroke="var(--re-viz-green)" stroke-width="2"/>
<line x1="588" y1="142" x2="566" y2="142" stroke="var(--re-viz-green)" stroke-width="2.2"/>
<text x="624" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="var(--re-viz-green)">Authorized</text>
<text x="624" y="205" text-anchor="middle" font-size="12" fill="var(--text-dim)">(จับประตูเปิดให้)</text>
<circle cx="468" cy="126" r="11" fill="none" stroke="var(--re-viz-amber)" stroke-width="2"/>
<path d="M452 166v-6a16 16 0 0 1 32 0v6" fill="none" stroke="var(--re-viz-amber)" stroke-width="2"/>
<rect x="488" y="138" width="24" height="20" rx="3" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.6"/>
<text x="468" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="var(--re-viz-amber)">Unauthorized</text>
<text x="468" y="205" text-anchor="middle" font-size="12" fill="var(--text-dim)">(ขอความช่วยเหลือ)</text>
<text x="388" y="242" font-size="12.5" fill="var(--text)">อาศัยความเกรงใจหรือสุภาพให้ผู้มีสิทธิ์</text>
<text x="388" y="264" font-size="12.5" font-weight="700" fill="var(--text)">ช่วยจับประตูหรือเปิดให้เข้าพร้อมกัน</text>
</svg>
<figcaption><strong>การสังเกตและป้องกันการเข้าพื้นที่ทางกายภาพ:</strong> ป้องกันทั้งสองรูปแบบด้วยการแตะบัตรทีละคน (One Badge, One Entry), ตรวจให้ประตูควบคุมปิดสนิท และแนะนำผู้ไม่มีบัตรให้ติดต่อจุดลงทะเบียนผู้มาติดต่ออย่างสุภาพ</figcaption>
</figure>

#### E. เทคนิคทางกายภาพและฉวยโอกาสอื่น ๆ (Baiting, Shoulder Surfing, Dumpster Diving)

<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge is-xl is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="7" y="9" width="10" height="12" rx="2"/><path d="M9 9V4h6v5"/><line x1="10.5" y1="6.5" x2="10.5" y2="7.5"/><line x1="13.5" y1="6.5" x2="13.5" y2="7.5"/></svg><div><strong>Baiting (การวางเหยื่อล่อ):</strong> วางสื่อหรือสิ่งของล่อใจเพื่อกระตุ้นความอยากรู้อยากเห็นหรือความโลภ เช่น <em>ทิ้งแฟลชไดรฟ์ USB ติดมัลแวร์ไว้ในลานจอดรถ</em> เพื่อให้พนักงานเก็บไปเสียบเครื่อง (Exam cues: <em>USB drive dropped in parking lot, Curiosity trap</em>)<br><strong>การป้องกัน:</strong> ไม่เสียบสื่อบันทึกข้อมูลที่ไม่ทราบที่มาเข้ากับเครื่ององค์กร และนำส่งทีม IT/Security ตรวจสอบ</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/><line x1="18" y1="5" x2="22" y2="5"/><line x1="20" y1="3" x2="20" y2="7"/></svg><div><strong>Shoulder Surfing (การแอบมองข้ามไหล่):</strong> แอบมองหน้าจอ แป้นพิมพ์ หรือแป้นกดรหัส PIN ขณะเหยื่อกำลังป้อนข้อมูลลับในที่สาธารณะหรือพื้นที่ทำงานเปิด (Exam cues: <em>Looking over someone's shoulder, Spying on screen or PIN pad</em>)<br><strong>การป้องกัน:</strong> ติดฟิล์มกันมองข้าง (Privacy Screen), สังเกตสภาพแวดล้อมก่อนกรอกรหัสผ่าน และล็อกหน้าจอทุกครั้งเมื่อลุกจากโต๊ะ</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-xl is-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg><div><strong>Dumpster Diving (การคุ้ยถังขยะ):</strong> ค้นหาเอกสารลับ ใบเสร็จ แผนผังเครือข่าย หรือกระดาษจดรหัสผ่านที่ถูกทิ้งโดยไม่ได้ทำลายอย่างเหมาะสม (Exam cues: <em>Searching trash bins, Discarded sensitive paperwork, Unshredded</em>)<br><strong>การป้องกัน:</strong> ทำลายเอกสารลับด้วยเครื่องทำลายเอกสารแบบตัดละเอียด (Cross-Cut Shredding) และทิ้งในถังทำลายเอกสารควบคุมสิทธิ์</div></li>
</ul>

#### สรุปคำสำคัญสำหรับทบทวนข้อสอบ (All 11 Techniques Quick Index)

| เทคนิค (Technique) | มิติหลัก | คำใบ้สำคัญในข้อสอบ (Exam Keywords) |
|---|---|---|
| **Phishing** | ข้อความหลอก (กว้าง/เจาะจง) | Fraudulent message, Click link, Malicious attachment |
| **Spear Phishing** | ความเจาะจงเป้าหมาย | Targeted individual/department/org, Tailored information |
| **Whaling** | ความเจาะจง (ผู้บริหาร) | C-Level Executive, CEO, CFO, High-profile target |
| **Vishing** | ช่องทางเสียง/โทรศัพท์ | Voice, Phone call, Fake IT Helpdesk / Bank OTP call |
| **Smishing** | ช่องทาง SMS | SMS, Text message, Urgent parcel/account text |
| **Pretexting** | เรื่องราว/บทบาทปลอม | Fabricated scenario, Invented identity, Fake auditor |
| **Tailgating** | กายภาพ (ไม่รู้ตัว/ไม่ยินยอม) | Unauthorized person follows an authorized user without their awareness/consent |
| **Piggybacking** | กายภาพ (ยินยอม/เปิดให้) | Asking authorized person to hold door, Courtesy deception |
| **Baiting** | เหยื่อล่อทางกายภาพ | Dropped USB drive in parking lot, Curiosity trap |
| **Shoulder Surfing** | แอบมองหน้าจอ/PIN | Looking over shoulder, Spying on screen or PIN pad |
| **Dumpster Diving** | คุ้ยขยะหาเอกสารลับ | Searching trash bins, Unshredded sensitive paperwork |

#### F. บริบทวิศวกรรมสังคมยุคใหม่ (BEC &amp; AI-Assisted Deception)

ในการโจมตียุคปัจจุบัน ผู้โจมตีมักผสาน **Pretexting** เข้ากับ **Business Email Compromise (BEC)** (การสวมรอยหรือยึดช่องทางอีเมลธุรกิจเพื่อหลอกให้โอนเงินหรือส่งข้อมูลสำคัญ) ร่วมกับการใช้ **AI สร้างข้อความหลอกลวงที่ภาษาเป็นธรรมชาติ** และ **AI Voice Cloning** เลียนแบบน้ำเสียงผู้บริหาร ข้อคิดสำคัญเชิงป้องกันคือ **ภาษาที่สละสลวย หน้าตาอีเมลที่ดูเป็นทางการ หรือน้ำเสียงที่คุ้นเคย ไม่ใช่เครื่องยืนยันตัวตนที่แท้จริง**

<section class="re-example">
<h4 class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>กรณีศึกษาเชิงป้องกัน (BEC Investigation): "นิรันดร์" ฝ่ายบัญชีกับกลลวงผสมผสาน</h4>
<p><strong>บริบทกรณีศึกษาสมมติ:</strong> วันศุกร์สิ้นเดือน เวลา <strong>16:30 น.</strong> “นิรันดร์” นักบัญชีการเงินของบริษัทนำเข้าสินค้าได้รับอีเมลที่ปรากฏชื่อผู้ส่งเป็น <strong>CFO</strong> (ซึ่งผู้โจมตีรู้จากข้อมูลเปิดสาธารณะหรือ Open-Source Intelligence: OSINT ว่ากำลังเดินทางไปประชุมต่างประเทศ) สั่งให้รีบโอนเงิน <strong>1,500,000 บาท</strong> ไปยังบัญชีใหม่ก่อนเวลา <strong>17:00 น.</strong></p>

<div class="re-email-artifact">
<div class="re-email-banner">
<span>⚠ FICTIONAL CASE ARTIFACT · สรุปข้อมูลเพื่อฝึกสังเกต (ไม่ใช่แม่แบบอีเมลจริง)</span>
<span>Fri · Month-End · 16:30</span>
</div>
<div class="re-email-meta">
<div><strong>Display Name:</strong> CFO Office — Executive Finance</div>
<div><strong>Sender Address Warning:</strong> <code>cfo@acrne-import.example</code> <em>(โดเมนสมมติ RFC 2606 — สังเกตตัว <code>r+n</code> เลียนแบบ <code>m</code> ใน <code>acme-import.example</code> · Typosquatting)</em></div>
<div><strong>Subject Summary:</strong> คำสั่งเร่งด่วน — ชำระค่าสัญญาร่วมทุนต่างประเทศก่อน 17:00 น. มิฉะนั้นสัญญาถูกยกเลิก</div>
<div><strong>Payment Destination:</strong> <span class="re-status is-denied">NEW ACCOUNT · [REDACTED PLACEHOLDER]</span> (ไม่ตรงบัญชีคู่ค้าเดิมในระบบ)</div>
</div>
<div class="re-email-body">
<p><strong>สรุปสาระสำคัญที่ร้องขอ:</strong> อ้างอำนาจ CFO ขอให้ดำเนินการโอนเงิน <strong>THB 1,500,000</strong> ภายใน 30 นาทีโดยเร่งรัดให้ข้ามขั้นตอนอนุมัติปกติ พร้อมแนบใบแจ้งหนี้ปลอม</p>
<div class="re-email-attach"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg><span>Attachment Indicator: Invoice_JV_Placeholder.pdf (Non-executable · Fictional)</span></div>
</div>
</div>

<div class="re-interactive" data-re-interactive="bec-redflags-sim"></div>

<p><strong>เหตุการณ์ต่อเนื่องอีก 5 นาทีถัดมา (16:35 น. — Vishing + AI Voice Cloning):</strong> ผู้โจมตีโทรศัพท์เข้ามาพร้อมใช้ <strong>AI Voice Cloning</strong> เลียนแบบน้ำเสียงของ CFO เร่งรัดให้นิรันดร์โอนเงิน 1.5 ล้านบาททันที โดยอ้างว่ากำลังจะขึ้นเครื่องบินต่อและสัญญาณโทรศัพท์กำลังจะขาดหาย</p>

<figure class="re-figure" tabindex="0">
<svg id="d2-ai-voice-call" class="reading-diagram-svg" viewBox="0 0 720 176" role="img" aria-label="Illustrative conceptual call interface showing an incoming Vishing call 5 minutes later with illustrative AI Voice Cloning waveform">
<rect x="16" y="14" width="688" height="148" rx="12" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="1.8"/>
<g transform="translate(34, 34)" fill="none" stroke="var(--re-viz-red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></g>
<text x="72" y="46" font-size="15" font-weight="700" fill="var(--text)">Incoming Call · 16:35 (+5 min) — "CFO" (Unverified Voice)</text>
<text x="72" y="68" font-size="12.5" fill="var(--text-dim)">อ้างกำลังขึ้นเครื่อง สัญญาณจะขาดหาย และเร่งโอน THB 1,500,000 ทันที</text>
<rect x="34" y="84" width="404" height="56" rx="8" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.4"/>
<line x1="54" y1="112" x2="54" y2="112" stroke="var(--re-viz-amber)" stroke-width="3" stroke-linecap="round"/>
<line x1="68" y1="100" x2="68" y2="124" stroke="var(--re-viz-amber)" stroke-width="3" stroke-linecap="round"/>
<line x1="82" y1="92" x2="82" y2="132" stroke="var(--re-viz-amber)" stroke-width="3" stroke-linecap="round"/>
<line x1="96" y1="104" x2="96" y2="120" stroke="var(--re-viz-amber)" stroke-width="3" stroke-linecap="round"/>
<line x1="110" y1="90" x2="110" y2="134" stroke="var(--re-viz-red)" stroke-width="3" stroke-linecap="round"/>
<line x1="124" y1="98" x2="124" y2="126" stroke="var(--re-viz-red)" stroke-width="3" stroke-linecap="round"/>
<line x1="138" y1="94" x2="138" y2="130" stroke="var(--re-viz-amber)" stroke-width="3" stroke-linecap="round"/>
<line x1="152" y1="102" x2="152" y2="122" stroke="var(--re-viz-amber)" stroke-width="3" stroke-linecap="round"/>
<line x1="166" y1="92" x2="166" y2="132" stroke="var(--re-viz-red)" stroke-width="3" stroke-linecap="round"/>
<line x1="180" y1="100" x2="180" y2="124" stroke="var(--re-viz-amber)" stroke-width="3" stroke-linecap="round"/>
<text x="202" y="108" font-size="12.5" font-weight="700" fill="var(--re-viz-amber)">Illustrative AI Voice Waveform</text>
<text x="202" y="128" font-size="12" fill="var(--text-dim)">ภาพจำลองเพื่อการศึกษา (ไม่มีไฟล์เสียง)</text>
<rect x="454" y="84" width="232" height="56" rx="8" fill="var(--panel-2)" stroke="var(--re-viz-red)" stroke-width="1.4" stroke-dasharray="4 3"/>
<text x="570" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="var(--re-viz-red)">Familiar Voice ≠ Verified ID</text>
<text x="570" y="128" text-anchor="middle" font-size="12" fill="var(--text-dim)">ต้องยืนยันผ่านช่องทางอิสระเสมอ</text>
</svg>
<figcaption><strong>ภาพจำลองสายโทรศัพท์ AI Voice Cloning (Illustrative Only):</strong> น้ำเสียงที่คล้ายผู้บริหารไม่สามารถใช้แทนขั้นตอนการยืนยันตัวตนแบบ Out-of-Band และ Dual Authorization ได้</figcaption>
</figure>

<div class="re-interactive" data-re-interactive="bec-decision-sim"></div>

<details class="re-self-check">
<summary>เปิดดูผลลัพธ์ของกรณีศึกษา “นิรันดร์” (แนะนำให้ลองเลือกคำตอบด้านบนก่อนเปิดอ่าน)</summary>
<div class="re-outcome-banner">
<svg class="re-icon-badge is-lg is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
<div>
<p><strong>ผลลัพธ์กรณีศึกษา: THB 1,500,000 — ป้องกันการโอนเงินทุจริตได้สำเร็จในกรณีศึกษาสมมติ</strong></p>
<p>นิรันดร์ชะลอธุรกรรม ตรวจสอบโดเมนผู้ส่งจนพบ <strong>Typosquatting</strong>, ดำเนินการ <strong>Out-of-Band Verification</strong> (การตรวจสอบยืนยันผ่านช่องทางอิสระที่แยกจากอีเมลหรือสายที่สงสัย) ผ่านเลขานุการส่วนตัวและหมายเลขทางการของ CFO, ยึดหลัก <strong>Dual Authorization</strong> (การอนุมัติสองคน) และกดรายงาน <strong>Report Phishing</strong> ให้ทีม SOC บล็อกโดเมนพร้อมแจ้งเตือนทั้งองค์กร</p>
</div>
</div>
<p class="re-takeaway"><strong>บทเรียนสำคัญและขอบเขต:</strong> ความตระหนักรู้ของพนักงาน + ขั้นตอนตรวจสอบแบบ Out-of-Band + Dual Authorization + การแจ้งเหตุไปยัง SOC ช่วยลดความเสี่ยง BEC ได้อย่างมีนัยสำคัญ แต่ไม่มีมาตรการใดเพียงชุดเดียวที่รับประกันว่าจะป้องกันเหตุ BEC ได้ครบ 100% ทุกกรณี</p>
</details>
</section>

<div id="topic-2-3-password-protection" class="reading-topic-anchor"></div>

### 2.3.6 Password Protection &amp; Modern Authentication

การปกป้องข้อมูลประจำตัว (Credentials) ต้องอาศัยความร่วมมือที่แบ่งบทบาทชัดเจนระหว่าง **แนวปฏิบัติของผู้ใช้งาน (End Users)** และ **มาตรการควบคุมขององค์กร (Organizational Controls)**:

<div class="re-compare">
<section class="re-compare-item">
<h4 class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>A. แนวปฏิบัติของผู้ใช้ (7 User Practices)</h4>
<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg><div>ตั้งรหัสผ่านที่<strong>แข็งแรงและไม่ซ้ำกัน</strong> (Strong &amp; Unique Passwords)</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg><div><strong>ไม่ใช้รหัสผ่านซ้ำ</strong>ข้ามหลายบัญชีหรือหลายระบบ (No Password Reuse)</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/></svg><div><strong>ไม่แชร์รหัสผ่าน</strong>ให้ผู้อื่น แม้ผู้ขอจะอ้างเป็นฝ่าย IT (No Password Sharing)</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg><div>หลีกเลี่ยงข้อมูลที่<strong>คาดเดาได้ง่าย</strong> เช่น วันเกิด ชื่อ หรือชื่อบริษัท</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg><div>ใช้งาน <strong>Password Manager</strong> อย่างเหมาะสมเพื่อช่วยจัดเก็บรหัสผ่านเฉพาะของแต่ละระบบ</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg><div>เปิดใช้งาน <strong>MFA</strong> ในทุกบัญชีและบริการที่รองรับ</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg><div><strong>รายงานทันที</strong>เมื่อสงสัยว่าข้อมูลประจำตัวรั่วไหลหรือถูกเข้าถึงโดยไม่ได้รับอนุญาต</div></li>
</ul>
</section>
<section class="re-compare-item">
<h4 class="re-icon-inline is-green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="17" x2="13" y2="17"/></svg>B. มาตรการขององค์กร (5 Organizational Controls)</h4>
<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg><div><strong>Establish Authentication Policies:</strong> กำหนดนโยบายการยืนยันตัวตนตามระดับความเสี่ยง</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 7c0 1.66 3.58 3 8 3s8-1.34 8-3-3.58-3-8-3-8 1.34-8 3z"/><path d="M4 7v10c0 1.66 3.58 3 8 3s8-1.34 8-3V7"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg><div><strong>Protect Stored Credentials:</strong> ปกป้องข้อมูลรหัสผ่านที่จัดเก็บด้วย Password Hashing + Salt ห้ามเก็บเป็น Plaintext</div></li>
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1"/></svg><div><strong>Implement Access Controls (Least Privilege):</strong> จำกัดสิทธิ์เข้าถึงเฉพาะเท่าที่จำเป็นต่อหน้าที่งาน</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg><div><strong>Monitor Suspicious Authentication:</strong> เฝ้าระวังการล็อกอินผิดปกติ เช่น ล็อกอินจากต่างประเทศพร้อมกันหรือการสุ่มรหัสซ้ำ <em>(กิจกรรมผิดปกติเป็นสัญญาณให้ตรวจสอบ ยังไม่ใช่ข้อพิสูจน์อัตโนมัติว่าบัญชีถูกยึดแล้ว)</em></div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><circle cx="12" cy="11" r="2.5"/></svg><div><strong>Encourage Phishing-Resistant Auth:</strong> ส่งเสริมการยืนยันตัวตนที่ต้านทานฟิชชิง เช่น FIDO2 / WebAuthn เมื่อเหมาะสม</div></li>
</ul>
</section>
</div>

#### C. ความยาวรหัสผ่านตามแนวทาง NIST SP 800-63B-4

แนวทางสมัยใหม่ให้ความสำคัญกับ **ความยาวของรหัสผ่าน / Passphrase** และการตรวจสอบรหัสผ่านเทียบกับ **รายการรหัสผ่านที่เคยรั่วไหลหรือพบบ่อย (Blocklists)** มากกว่าการบังคับเปลี่ยนรหัสผ่านบ่อย ๆ โดยไม่มีเหตุอันควร สำหรับ **NIST SP 800-63B-4** กำหนดเกณฑ์ความยาวขั้นต่ำต่างกันตามบริบทการใช้งาน:

<figure class="re-figure" tabindex="0">
<svg id="d2-nist-password-length" class="reading-diagram-svg" viewBox="0 0 720 202" role="img" aria-label="NIST SP 800-63B-4 password length comparison: at least 15 characters for single-factor passwords versus minimum floor of 8 characters when used only with MFA">
<text x="20" y="34" font-size="14.5" font-weight="700" fill="var(--text)">NIST SP 800-63B-4 — เกณฑ์ความยาวขั้นต่ำตามรูปแบบการยืนยันตัวตน</text>
<text x="20" y="68" font-size="13.5" font-weight="700" fill="var(--text)">Single-Factor (ใช้รหัสผ่านเพียงปัจจัยเดียว)</text>
<rect x="20" y="78" width="540" height="32" rx="7" fill="#1d4ed8"/>
<text x="36" y="99" font-size="13.5" font-weight="700" fill="#ffffff">≥ 15 ตัวอักษร (Minimum 15 Characters)</text>
<text x="572" y="99" font-size="13" font-weight="700" fill="var(--re-viz-blue)">15+ chars</text>
<text x="20" y="140" font-size="13.5" font-weight="700" fill="var(--text)">MFA Only (ใช้รหัสผ่านเฉพาะเมื่อคู่กับ MFA เท่านั้น)</text>
<rect x="20" y="150" width="288" height="32" rx="7" fill="#b45309"/>
<text x="36" y="171" font-size="13.5" font-weight="700" fill="#ffffff">≥ 8 ตัวอักษร (Minimum Floor)</text>
<text x="320" y="171" font-size="12.5" fill="var(--text-dim)">เกณฑ์ต่ำสุดที่ยอมรับได้ ไม่ใช่ค่าที่แนะนำให้ตั้งแค่ 8 ตัว</text>
</svg>
<figcaption><strong>ข้อจำกัดสำคัญ:</strong> ตัวเลข ≥ 15 และ ≥ 8 ตัวอักษรเป็นข้อกำหนดของ <strong>NIST SP 800-63B-4</strong> ไม่ใช่กฎหมายสากลหรือเกณฑ์เดียวกันในทุกองค์กร และเกณฑ์ 8 ตัวอักษรเมื่อใช้ร่วมกับ MFA คือระดับต่ำสุดที่อนุญาต ไม่ใช่ความยาวที่แนะนำให้ทุกระบบลดลงมาใช้เพียง 8 ตัวอักษร</figcaption>
</figure>

#### D. การจัดเก็บรหัสผ่านอย่างปลอดภัย (Secure Password Storage)

ระบบที่ออกแบบอย่างปลอดภัยต้อง **ไม่เก็บรหัสผ่านเป็นข้อความธรรมดา (Plaintext)** และไม่ควรใช้ฟังก์ชันแฮชความเร็วสูงทั่วไป (เช่น SHA-256 เปล่า ๆ) เพียงอย่างเดียว เพราะผู้โจมตีสามารถสุ่มเดารหัสผ่านได้หลายพันล้านครั้งต่อวินาทีเมื่อฐานข้อมูลรั่วไหล ระบบจึงควรใช้ **Adaptive Password Hashing** (เช่น Argon2id, bcrypt หรือ PBKDF2 ตามความเหมาะสมของระบบ) ร่วมกับ **Unique Salt** และ **Cost / Work Factor**:

<figure class="re-figure" tabindex="0">
<svg id="d2-password-storage-flow" class="reading-diagram-svg" viewBox="0 0 720 228" role="img" aria-label="Secure Password Storage transformation: Password plus Unique Salt plus Cost/Work Factor into Adaptive Password Hash stored in Credential Store">
<rect x="12" y="24" width="188" height="54" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<text x="106" y="47" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)">User Password</text>
<text x="106" y="67" text-anchor="middle" font-size="12" fill="var(--text-dim)">ไม่เก็บเป็น Plaintext</text>
<rect x="12" y="92" width="188" height="54" rx="9" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.5"/>
<text x="106" y="115" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--re-viz-green)">+ Unique Salt</text>
<text x="106" y="135" text-anchor="middle" font-size="12" fill="var(--text-dim)">สุ่มเฉพาะบัญชี (ไม่ต้องเก็บลับ)</text>
<rect x="12" y="160" width="188" height="54" rx="9" fill="var(--panel-2)" stroke="var(--re-viz-amber)" stroke-width="1.5"/>
<text x="106" y="183" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--re-viz-amber)">+ Work Factor</text>
<text x="106" y="203" text-anchor="middle" font-size="12" fill="var(--text-dim)">หน่วงเวลาสุ่มรหัส (Cost)</text>
<line x1="200" y1="51" x2="236" y2="108" stroke="var(--re-viz-blue)" stroke-width="2"/>
<line x1="200" y1="119" x2="234" y2="119" stroke="var(--re-viz-green)" stroke-width="2"/>
<line x1="200" y1="187" x2="236" y2="130" stroke="var(--re-viz-amber)" stroke-width="2"/>
<polygon points="246,119 234,113 234,125" fill="var(--re-viz-blue)"/>
<rect x="248" y="72" width="184" height="94" rx="11" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2.2"/>
<text x="340" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="var(--re-viz-blue)">Password Hashing</text>
<text x="340" y="124" text-anchor="middle" font-size="12.5" fill="var(--text)">Argon2id · bcrypt · PBKDF2</text>
<text x="340" y="148" text-anchor="middle" font-size="12" fill="var(--text-dim)">One-Way · ช้าลงอย่างตั้งใจ</text>
<line x1="432" y1="119" x2="466" y2="119" stroke="var(--re-viz-blue)" stroke-width="2.2"/>
<polygon points="476,119 464,113 464,125" fill="var(--re-viz-blue)"/>
<rect x="478" y="54" width="230" height="130" rx="11" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="2"/>
<g transform="translate(494, 68)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7c0 1.66 3.58 3 8 3s8-1.34 8-3-3.58-3-8-3-8 1.34-8 3z"/><path d="M4 7v10c0 1.66 3.58 3 8 3s8-1.34 8-3V7"/></g>
<text x="528" y="84" font-size="14.5" font-weight="700" fill="var(--text)">Credential Store</text>
<text x="494" y="112" font-size="12.5" fill="var(--text)">1. Password Hash (ค่าแฮช)</text>
<text x="494" y="136" font-size="12.5" fill="var(--text)">2. Salt เฉพาะของแต่ละบัญชี</text>
<text x="494" y="160" font-size="12.5" fill="var(--text)">3. Algorithm &amp; Cost Parameters</text>
</svg>
<figcaption><strong>การทำงานของ Salt และ Work Factor:</strong> Salt ไม่จำเป็นต้องเป็นความลับ แต่ต้อง<em>ไม่ซ้ำกันในแต่ละผู้ใช้</em> เพื่อป้องกันตาราง Rainbow Table และทำให้รหัสผ่านที่เหมือนกันได้ค่าแฮชต่างกัน ส่วน Work Factor ช่วยหน่วงความเร็วของการโจมตีแบบเดารหัสผ่านออฟไลน์</figcaption>
</figure>

##### ตัวอย่างฐานข้อมูลข้อมูลประจำตัวสมมติ (Synthetic Credential Store)

*หมายเหตุสำคัญ: ค่าในตารางด้านล่างเป็น **Synthetic Placeholders เพื่ออธิบายหลักการเท่านั้น** ไม่ใช่ค่าแฮชที่คำนวณจริงและไม่ใช่ข้อมูลบัญชีจริง*

<div class="reading-table-wrapper" role="region" tabindex="0" aria-label="Synthetic Credential Store (Placeholder)">
<table class="reading-table">
<thead>
<tr>
<th scope="col">Username</th>
<th scope="col">Algorithm &amp; Cost (Illustrative)</th>
<th scope="col">Unique Salt (Placeholder)</th>
<th scope="col">Stored Password Hash (Shortened Placeholder)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="re-mono-cell">alice.example</td>
<td class="re-mono-cell">Argon2id (m=64MiB, t=3)</td>
<td class="re-mono-cell">s9a4f1c2e7b0</td>
<td class="re-mono-cell">&#36;argon2id&#36;...&#36;7K9mQp2xR4...</td>
</tr>
<tr>
<td class="re-mono-cell">bob.example</td>
<td class="re-mono-cell">Argon2id (m=64MiB, t=3)</td>
<td class="re-mono-cell">k3d8b6a1f9e4</td>
<td class="re-mono-cell">&#36;argon2id&#36;...&#36;X2wE5cH9yB...</td>
</tr>
<tr>
<td class="re-mono-cell">carol.example</td>
<td class="re-mono-cell">Argon2id (m=64MiB, t=3)</td>
<td class="re-mono-cell">m7e2c9d4a5f8</td>
<td class="re-mono-cell">&#36;argon2id&#36;...&#36;Q8rN1tV4jF...</td>
</tr>
</tbody>
</table>
</div>

สังเกตว่าแม้ในสถานการณ์สมมตินี้ `alice.example` และ `bob.example` จะตั้งรหัสผ่านเหมือนกันทุกตัวอักษร แต่เมื่อระบบสุ่ม **Unique Salt** ต่างกัน (`s9a4f1c2e7b0` เทียบกับ `k3d8b6a1f9e4`) ค่า **Password Hash** ที่จัดเก็บออกมาจะแตกต่างกันโดยสิ้นเชิง ทำให้ผู้โจมตีไม่สามารถดูจากฐานข้อมูลได้ว่าผู้ใช้สองคนตั้งรหัสผ่านซ้ำกัน

##### แยกให้ออก: Password Hashing vs. Encryption vs. Display Masking

| แนวคิด | วัตถุประสงค์หลัก (Purpose) | การย้อนกลับ (Reversibility) | ความสัมพันธ์กับการเก็บรหัสผ่าน |
|---|---|---|---|
| **Password Hashing (+ Salt &amp; Cost)** | ยืนยันว่ารหัสผ่านที่กรอกตรงกับของเดิมโดยไม่ต้องเก็บข้อความต้นฉบับ | **ทางเดียว (One-Way)** — ออกแบบมาเพื่อตรวจสอบ ไม่ได้ออกแบบให้ถอดกลับ | **วิธีหลักที่เหมาะสม** สำหรับการตรวจสอบและจัดเก็บรหัสผ่านใน Credential Store |
| **Encryption** | ปกป้องความลับของข้อมูล (Confidentiality) ขณะจัดเก็บหรือส่งผ่าน | **ย้อนกลับได้ (Reversible)** — ถอดรหัสกลับเป็นข้อมูลเดิมได้ด้วยคีย์ที่ถูกต้อง | อาจใช้เป็น*มาตรการเสริมแยกต่างหาก* (เช่น เข้ารหัสทั้งฐานข้อมูล) แต่ไม่ทดแทน Salted Password Hashing |
| **Display Masking** | ปิดบังอักขระบนหน้าจอ เช่น แสดง `••••••••` เพื่อลดการแอบมอง (Shoulder Surfing) | **ไม่เกี่ยวข้องกับการเก็บข้อมูล** — เป็นเพียงการแสดงผลฝั่งส่วนติดต่อผู้ใช้ | **ไม่ได้ปกป้องข้อมูลรหัสผ่านที่จัดเก็บ** ห้ามสับสนกับ Hashing หรือ Encryption |

#### E. ปัจจัยการยืนยันตัวตนและ MFA (Authentication Factor Categories)

**Multi-Factor Authentication (MFA)** ต้องใช้ปัจจัยยืนยันตัวตนอย่างน้อย **2 หมวดที่แตกต่างกัน** จาก 3 หมวดหลัก:
- **Something You Know (สิ่งที่คุณรู้):** เช่น Password, Passphrase, PIN
- **Something You Have (สิ่งที่คุณมี):** เช่น Hardware Security Key, OTP Device, Authenticator App บนอุปกรณ์ที่ลงทะเบียน
- **Something You Are (สิ่งที่คุณเป็น):** เช่น ลายนิ้วมือ (Fingerprint), การสแกนใบหน้า (Biometrics)

<div class="re-interactive" data-re-interactive="mfa-factor-sim"></div>

#### F. ข้อจำกัดของ MFA แบบดั้งเดิม (Traditional MFA Limitations)

แม้ MFA จะลดความเสี่ยงจากการรั่วไหลของรหัสผ่านได้อย่างมาก แต่ **MFA แต่ละชนิดไม่ได้มีระดับความต้านทานฟิชชิงเท่ากัน** และมีจุดอ่อนที่แตกต่างกัน:

<div class="re-compare">
<section class="re-compare-item">
<h5 class="re-icon-inline is-amber"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>SMS OTP / App OTP — เสี่ยงต่อ AiTM Phishing</h5>
<p>รหัส OTP แบบพิมพ์กรอกยังคงถูกหลอกได้ผ่านเว็บไซต์ปลอมแบบ <strong>Adversary-in-the-Middle (AiTM)</strong> ที่รับรหัสผ่านและรหัส OTP จากผู้ใช้แบบเรียลไทม์ไปใช้เข้าสู่ระบบจริงแทน (และ SMS ยังมีความเสี่ยงเพิ่มเติมด้านการดักจับหรือสลับซิม)</p>
</section>
<section class="re-compare-item">
<h5 class="re-icon-inline is-red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>Push-Based MFA — เสี่ยงต่อ MFA Fatigue</h5>
<p>การยืนยันแบบกดปุ่มอนุมัติบนแอปอาจถูกโจมตีด้วย <strong>MFA Fatigue (Prompt Bombing)</strong> โดยผู้โจมตีที่ได้รหัสผ่านแล้วส่งคำขอแจ้งเตือนซ้ำ ๆ เพื่อกดดันหรือทำให้ผู้ใช้เผลอกดยืนยันด้วยความรำคาญหรือเข้าใจผิด</p>
</section>
</div>

#### G. การยืนยันตัวตนที่ต้านทานฟิชชิง: FIDO2 / WebAuthn

**Phishing-Resistant Authentication** (เช่น **FIDO2 / WebAuthn** ผ่าน Hardware Security Keys หรือ Passkeys) ใช้การเข้ารหัสแบบกุญแจสาธารณะ (**Public-Key Cryptography**) ที่ผูก Credential เข้ากับโดเมน (**Origin &amp; RP ID**) ของบริการจริง โดย **Private Key จะไม่ถูกส่งออกไปให้เว็บไซต์** *(หมายเหตุ: Hardware Security Keys มักผูกติดกับอุปกรณ์ทางกายภาพ ส่วน Passkeys อาจเป็นแบบผูกกับอุปกรณ์เครื่องเดียวหรือแบบซิงก์ข้ามอุปกรณ์อย่างปลอดภัยภายใต้บัญชีแพลตฟอร์มของผู้ใช้ก็ได้ — ภาพด้านล่างเป็นภาพจำลองเชิงแนวคิด ไม่ใช่รายละเอียดโปรโตคอล WebAuthn ฉบับสมบูรณ์)*:

<figure class="re-figure" tabindex="0">
<svg id="d2-webauthn-origin-flow" class="reading-diagram-svg" viewBox="0 0 720 264" role="img" aria-label="Conceptual FIDO2 / WebAuthn public-key authentication flow showing Challenge, Origin and RP ID check, Private Key signing on Authenticator, and Public Key verification on Legitimate Relying Party">
<rect x="16" y="24" width="214" height="178" rx="11" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="2"/>
<g transform="translate(32, 38)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></g>
<text x="66" y="54" font-size="14.5" font-weight="700" fill="var(--text)">Authenticator</text>
<text x="32" y="80" font-size="12.5" fill="var(--text-dim)">Security Key / Passkey</text>
<rect x="30" y="96" width="186" height="50" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.4"/>
<text x="123" y="117" text-anchor="middle" font-size="13" font-weight="700" fill="var(--re-viz-green)">Private Key</text>
<text x="123" y="136" text-anchor="middle" font-size="12" fill="var(--text-dim)">อยู่ภายในเท่านั้น ไม่ส่งออก</text>
<text x="32" y="172" font-size="12" fill="var(--text)">ตรวจ RP ID &amp; ลงนาม Challenge</text>
<text x="32" y="190" font-size="12" fill="var(--text-dim)">เมื่อโดเมนตรงเท่านั้น</text>
<rect x="490" y="24" width="214" height="178" rx="11" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="2"/>
<g transform="translate(506, 38)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="7" rx="1.5"/><rect x="2" y="14" width="20" height="7" rx="1.5"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/></g>
<text x="540" y="54" font-size="14.5" font-weight="700" fill="var(--text)">Relying Party</text>
<text x="506" y="80" font-size="12.5" fill="var(--re-viz-blue)">login.example.com</text>
<rect x="504" y="96" width="186" height="50" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.4"/>
<text x="597" y="117" text-anchor="middle" font-size="13" font-weight="700" fill="var(--re-viz-blue)">Registered Public Key</text>
<text x="597" y="136" text-anchor="middle" font-size="12" fill="var(--text-dim)">ใช้ตรวจลายเซ็นดิจิทัล</text>
<text x="506" y="172" font-size="12" fill="var(--text)">ยืนยัน Challenge + Origin</text>
<text x="506" y="190" font-size="12" fill="var(--text-dim)">+ RP ID = example.com</text>
<line x1="488" y1="74" x2="244" y2="74" stroke="var(--re-viz-blue)" stroke-width="2.2"/>
<polygon points="232,74 244,68 244,80" fill="var(--re-viz-blue)"/>
<text x="360" y="64" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--re-viz-blue)">1. Authentication Challenge</text>
<line x1="232" y1="152" x2="476" y2="152" stroke="var(--re-viz-green)" stroke-width="2.2"/>
<polygon points="488,152 476,146 476,158" fill="var(--re-viz-green)"/>
<text x="360" y="140" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--re-viz-green)">2. Signed Response (Origin + RP ID)</text>
<text x="360" y="174" text-anchor="middle" font-size="12" fill="var(--text-dim)">ลงนาม Private Key · ตรวจ Public Key</text>
<rect x="16" y="216" width="688" height="36" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1.4"/>
<text x="360" y="239" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text)">Browser / Platform ทำหน้าที่ตรวจ Origin ที่ผู้ใช้เปิดอยู่จริงก่อนส่งให้ Authenticator ลงนาม</text>
</svg>
<figcaption><strong>ภาพจำลองเชิงแนวคิด FIDO2 / WebAuthn:</strong> เนื่องจากลายเซ็นผูกกับ Origin และ RP ID ที่เบราว์เซอร์ยืนยันและไม่ส่ง Private Key ออกจาก Authenticator เว็บไซต์ปลอมจึงไม่สามารถนำคำขอจากโดเมนอื่นมาหลอกรับข้อมูลยืนยันตัวตนไปใช้ซ้ำได้</figcaption>
</figure>

<div class="re-interactive" data-re-interactive="origin-bound-sim"></div>

#### H. ความเสี่ยงที่ยังคงเหลืออยู่ (Remaining Account Takeover Risks)

แม้ Phishing-Resistant Authentication จะช่วยยกระดับการป้องกันการหลอกขโมยข้อมูลรับรองตัวตนได้อย่างมาก แต่ **ไม่ใช่หลักประกันว่าจะป้องกันการยึดบัญชีได้ทุกกรณี** องค์กรและผู้ใช้ยังคงต้องดูแลมาตรการควบคู่กันอีก 3 ด้าน:

<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg><div><strong>Endpoint Security (ความปลอดภัยของเครื่องปลายทาง):</strong> หากเครื่องผู้ใช้ติดมัลแวร์ควบคุมเครื่อง ผู้โจมตีอาจใช้งานระบบต่อจากเครื่องนั้นได้แม้ผู้ใช้ล็อกอินด้วย FIDO2 แล้ว</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><div><strong>Session Protection (การปกป้องเซสชันหลังล็อกอิน):</strong> หาก Session Cookie หรือ Token ถูกขโมยหลังผ่านการยืนยันตัวตน ผู้โจมตีอาจสวมรอยเซสชันได้โดยไม่ต้องผ่านหน้าล็อกอินใหม่</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg><div><strong>Account Recovery Security (ความปลอดภัยของกระบวนการกู้คืนบัญชี):</strong> หากขั้นตอนรีเซ็ตบัญชีหรือ Helpdesk อนุญาตให้ปลดล็อกได้ง่ายเกินไป ผู้โจมตีอาจใช้ Social Engineering ข้ามมาตรการล็อกอินที่แข็งแรงผ่านช่องทางกู้คืนบัญชีแทน</div></li>
</ul>

</section>

<section class="reading-objective-section reading-structured-objective" id="obj-2-4">

## Objective 2.4: Measure cybersecurity effectiveness

การติดตั้งไฟร์วอลล์ การเปิดใช้งานระบบยืนยันตัวตนหลายปัจจัย (Multi-Factor Authentication: MFA) หรือการประกาศใช้นโยบายความมั่นคงปลอดภัยอย่างครบถ้วน **ยังไม่เพียงพอที่จะพิสูจน์ว่ามาตรการเหล่านั้นทำงานได้ผลจริง** องค์กรจึงต้อง **วัดผลและติดตามผลอย่างต่อเนื่อง (Measured and Monitored)** เพื่อประเมินประสิทธิผล ระบุช่องว่าง และนำข้อมูลจริงมาสื่อสารให้ผู้บริหารตัดสินใจบนพื้นฐานของความเสี่ยง

ตลอดทั้งบทนี้ เราจะใช้ข้อมูลสมมติชุดเดียวกันขององค์กรจำลอง **Northstar Retail Group (`northstar-retail.example`) ประจำเดือนพฤศจิกายน 2026 (วันตัดรอบ 30 พ.ย. 2026)** เพื่อแสดงให้เห็นว่าข้อมูลความปลอดภัยชุดหนึ่งถูกแปลงจากตัวเลขดิบ (Metric) ไปสู่การตีความ (KPI/KRI) การแสดงผลเชิงปฏิบัติการ (Dashboard) การประเมินเทียบเป้าหมาย (Scorecard) และรายงานอย่างเป็นทางการต่อผู้บริหาร (Cybersecurity Report) ได้อย่างไร

<div id="topic-2-4-measurement-rationale" class="reading-topic-anchor"></div>

### 2.4.1 Rationale for Security Measurement

การมี Security Control เพียงอย่างเดียวบอกได้แค่ว่าองค์กร “มีเครื่องมือ” แต่ไม่ได้บอกว่าเครื่องมือนั้นช่วยลดความเสี่ยงตามวัตถุประสงค์ได้จริงหรือไม่ การวัดและติดตามผลอย่างเป็นระบบช่วยองค์กรบรรลุ **วัตถุประสงค์หลัก 7 ประการ**:

<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge is-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg><div><strong>1. Verify Control Effectiveness (ตรวจสอบประสิทธิผลของมาตรการ):</strong> พิสูจน์ว่า Security Controls ที่ลงทุนติดตั้งไว้ทำงานได้จริงตามที่คาดหวัง เช่น วัดอัตราการตรวจจับของระบบเฝ้าระวังแทนการดูแค่ว่าติดตั้งเสร็จแล้ว</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><div><strong>2. Identify Weaknesses &amp; Gaps (ค้นหาจุดอ่อนและช่องว่าง):</strong> ตรวจพบจุดบกพร่องก่อนผู้โจมตี เช่น พบว่ายังมีเซิร์ฟเวอร์ 9 เครื่องที่ตกหล่นจากรอบแพตช์ หรือมีบัญชีสิทธิ์สูง 3 บัญชีที่ยังไม่ได้เปิด MFA</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg><div><strong>3. Track Security Performance Over Time (ติดตามผลงานตามช่วงเวลา):</strong> เปรียบเทียบแนวโน้มเดือนต่อเดือนเพื่อดูว่าสถานะกำลังดีขึ้นหรือแย่ลง เช่น อัตราการแพตช์ที่ขยับจาก 76% ในเดือนสิงหาคมมาเป็น 91% ในเดือนพฤศจิกายน</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg><div><strong>4. Support Risk-Based Decision Making (สนับสนุนการตัดสินใจบนฐานความเสี่ยง):</strong> ช่วยจัดลำดับความสำคัญของงบประมาณและบุคลากรไปยังจุดเสี่ยงสูงที่สุด แทนการตัดสินใจตามความรู้สึก</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><polyline points="9 15 11 17 15 13"/></svg><div><strong>5. Demonstrate Compliance (แสดงหลักฐานการปฏิบัติตามข้อกำหนด):</strong> เตรียมข้อมูลและหลักฐานเชิงปริมาณที่ตรวจสอบได้ให้แก่ผู้ตรวจสอบ (Auditors) และหน่วยงานกำกับดูแล</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><div><strong>6. Communicate with Management (สื่อสารสถานะต่อผู้บริหาร):</strong> แปลงข้อมูลเทคนิคที่ซับซ้อนให้เป็นภาพรวมความเสี่ยงและผลลัพธ์ที่ผู้บริหารและคณะกรรมการเข้าใจได้ตรงกัน</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-lg is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg><div><strong>7. Identify Areas for Continuous Improvement (ระบุจุดที่ต้องปรับปรุงต่อเนื่อง):</strong> นำช่องว่างที่พบเข้าสู่วงจรการแก้ไขและวัดผลซ้ำ ไม่ปล่อยให้รายงานจบลงแค่บนกระดาษ</div></li>
</ul>

#### วงจรการปรับปรุงอย่างต่อเนื่อง (Continuous Improvement Cycle)

คุณค่าของการวัดผลไม่ได้อยู่ที่การผลิตตัวเลขหรือรายงาน แต่คือการป้อนผลลัพธ์กลับเข้าสู่การปรับปรุงแก้ไขอย่างต่อเนื่อง *(อย่างไรก็ตาม การวัดผลเพียงอย่างเดียวไม่ได้รับประกันว่าความปลอดภัยจะดีขึ้นโดยอัตโนมัติ หากองค์กรไม่นำผลลัพธ์ไปดำเนินการแก้ไขจริง)*:

<figure class="re-figure" tabindex="0">
<svg id="d2-improvement-cycle" class="reading-diagram-svg" viewBox="0 0 720 278" role="img" aria-label="Continuous Improvement Cycle: 1 Set Goals, 2 Select Metrics, 3 Collect Data, 4 Compare Against Criteria, 5 Take Corrective Action, 6 Re-measure looping back to 1">
<rect x="24" y="18" width="194" height="68" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="1.8"/>
<text x="121" y="45" text-anchor="middle" font-size="14" font-weight="700" fill="var(--re-viz-blue)">1. Set Goals</text>
<text x="121" y="67" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">กำหนดวัตถุประสงค์และเกณฑ์</text>
<line x1="218" y1="52" x2="251" y2="52" stroke="var(--re-viz-blue)" stroke-width="2.2"/>
<polygon points="261,52 249,46 249,58" fill="var(--re-viz-blue)"/>
<rect x="263" y="18" width="194" height="68" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="1.8"/>
<text x="360" y="45" text-anchor="middle" font-size="14" font-weight="700" fill="var(--re-viz-blue)">2. Select Metrics</text>
<text x="360" y="67" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">เลือกตัวชี้วัดที่ตรงเป้าหมาย</text>
<line x1="457" y1="52" x2="490" y2="52" stroke="var(--re-viz-blue)" stroke-width="2.2"/>
<polygon points="500,52 488,46 488,58" fill="var(--re-viz-blue)"/>
<rect x="502" y="18" width="194" height="68" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="1.8"/>
<text x="599" y="45" text-anchor="middle" font-size="14" font-weight="700" fill="var(--re-viz-blue)">3. Collect Data</text>
<text x="599" y="67" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">เก็บข้อมูลสม่ำเสมอตามขอบเขต</text>
<line x1="599" y1="86" x2="599" y2="178" stroke="var(--re-viz-amber)" stroke-width="2.2"/>
<polygon points="599,188 593,176 605,176" fill="var(--re-viz-amber)"/>
<rect x="502" y="190" width="194" height="68" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-amber)" stroke-width="1.8"/>
<text x="599" y="217" text-anchor="middle" font-size="14" font-weight="700" fill="var(--re-viz-amber)">4. Compare Criteria</text>
<text x="599" y="239" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">เทียบผลจริงกับเกณฑ์และเป้า</text>
<line x1="502" y1="224" x2="469" y2="224" stroke="var(--re-viz-amber)" stroke-width="2.2"/>
<polygon points="459,224 471,218 471,230" fill="var(--re-viz-amber)"/>
<rect x="263" y="190" width="194" height="68" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.8"/>
<text x="360" y="217" text-anchor="middle" font-size="14" font-weight="700" fill="var(--re-viz-green)">5. Corrective Action</text>
<text x="360" y="239" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">ลงมือแก้ไขจุดอ่อนและช่องว่าง</text>
<line x1="263" y1="224" x2="230" y2="224" stroke="var(--re-viz-green)" stroke-width="2.2"/>
<polygon points="220,224 232,218 232,230" fill="var(--re-viz-green)"/>
<rect x="24" y="190" width="194" height="68" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.8"/>
<text x="121" y="217" text-anchor="middle" font-size="14" font-weight="700" fill="var(--re-viz-green)">6. Re-measure</text>
<text x="121" y="239" text-anchor="middle" font-size="12.5" fill="var(--text-dim)">วัดผลซ้ำเพื่อยืนยันผลลัพธ์</text>
<line x1="121" y1="190" x2="121" y2="98" stroke="var(--re-viz-green)" stroke-width="2.2" stroke-dasharray="5 3"/>
<polygon points="121,88 115,100 127,100" fill="var(--re-viz-green)"/>
<rect x="190" y="114" width="340" height="48" rx="9" fill="var(--panel)" stroke="var(--line)" stroke-width="1.4"/>
<text x="360" y="135" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">Continuous Feedback Loop</text>
<text x="360" y="153" text-anchor="middle" font-size="12" fill="var(--text-dim)">การวัดผลช่วยขับเคลื่อนการแก้ไข ไม่ใช่การันตีความปลอดภัยอัตโนมัติ</text>
</svg>
<figcaption><strong>วงจรการวัดผลและปรับปรุงต่อเนื่อง:</strong> เส้นประฝั่งซ้ายแสดงการป้อนข้อมูลกลับ (Feedback) จากการวัดผลซ้ำเพื่อทบทวนเป้าหมายหรือปรับมาตรการในรอบถัดไป</figcaption>
</figure>

<div id="topic-2-4-metrics-characteristics" class="reading-topic-anchor"></div>

### 2.4.2 Security Metrics Characteristics

**Security Metric (ตัวชี้วัดความปลอดภัย)** คือ **ค่าที่กำหนดนิยามและวัดได้อย่างชัดเจน (Defined Measurable Value)** เพื่อใช้ประเมินผลการดำเนินงาน (Performance) หรือประสิทธิผล (Effectiveness) ของกิจกรรม กระบวนการ หรือ Security Control

#### 4 รูปแบบพื้นฐานของตัวชี้วัด (Measurement Forms — ข้อมูลสมมติ Northstar Retail Group)

<div class="re-metric-strip">
<div class="re-metric-tile">
<span class="re-metric-kicker">Count (จำนวนนับ)</span>
<span class="re-metric-num is-red">12</span>
<span class="re-metric-sub">ช่องโหว่วิกฤต (Critical Vulnerabilities) ที่ยังเปิดค้าง ณ 30 พ.ย.</span>
</div>
<div class="re-metric-tile">
<span class="re-metric-kicker">Percentage (ร้อยละ)</span>
<span class="re-metric-num is-amber">91%</span>
<span class="re-metric-sub">เซิร์ฟเวอร์ในขอบเขตที่ติดตั้งแพตช์ครบตามเกณฑ์ (91/100)</span>
</div>
<div class="re-metric-tile">
<span class="re-metric-kicker">Ratio (อัตราส่วน)</span>
<span class="re-metric-num is-green">3 : 1</span>
<span class="re-metric-sub">สัดส่วนเหตุการณ์ที่แก้ไขแล้วต่อยังเปิดอยู่ (36 Resolved : 12 Open)</span>
</div>
<div class="re-metric-tile">
<span class="re-metric-kicker">Average (ค่าเฉลี่ย)</span>
<span class="re-metric-num">20 min</span>
<span class="re-metric-sub">เวลาเฉลี่ยในการตรวจพบจากตัวอย่าง 3 เหตุการณ์ (Sample MTTD)</span>
</div>
</div>

ตัวอย่างตัวชี้วัดในแต่ละขอบเขตงานด้านความมั่นคงปลอดภัยที่พบบ่อยในข้อสอบ (เช่น จำนวน Security Incidents, จำนวน Vulnerabilities, ร้อยละของระบบที่ติดตั้ง Patch, MTTD และ MTTR):

| ขอบเขตงาน (Security Area) | ตัวอย่าง Security Metric |
|---|---|
| **Vulnerability Management** | ร้อยละของช่องโหว่วิกฤต (Critical Vulnerabilities) ที่ได้รับการแก้ไขภายในเวลาที่กำหนด (เช่น ภายใน 15 วัน) |
| **Incident Response** | Mean Time to Respond (MTTR) — ระยะเวลาเฉลี่ยที่ใช้ตอบสนองต่อเหตุการณ์ความปลอดภัย |
| **Security Awareness** | ร้อยละของพนักงานที่ผ่านการอบรม Security Awareness Training ตามรอบปี |
| **Patch Management** | ร้อยละของระบบในขอบเขตที่ผ่านเกณฑ์การติดตั้ง Patch (เช่น 91 จาก 100 ระบบ = 91%) |

#### ตัวอย่างคำนวณ: Patch Compliance (91 จาก 100 เซิร์ฟเวอร์)

<section class="re-worked-example">
<h4 class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2" y="3" width="20" height="7" rx="1.5"/><rect x="2" y="14" width="20" height="7" rx="1.5"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/></svg>Worked Calculation: Patch Compliance — Northstar Retail Group (Nov 2026)</h4>
<p>ขอบเขตการวัด (In-Scope Inventory): เซิร์ฟเวอร์การผลิตทั้งหมด <strong>100 เครื่อง</strong> ณ วันตัดรอบ 30 พ.ย. 2026 พบว่าผ่านเกณฑ์การแพตช์ <strong>91 เครื่อง</strong> และยังไม่ผ่านเกณฑ์ <strong>9 เครื่อง</strong>:</p>

$$\text{Patch Compliance} = (91 \div 100) \times 100 = 91\text{ (91 percent)}$$

<figure class="re-figure" tabindex="0">
<svg id="d2-patch-100-grid" class="reading-diagram-svg" viewBox="0 0 720 228" role="img" aria-label="100-unit proportional server grid showing 91 compliant servers in green and 9 non-compliant servers in red, totaling 91 percent patch compliance">
<rect x="20" y="18" width="224" height="192" rx="10" fill="var(--panel)" stroke="var(--line)" stroke-width="1.4"/>
<g transform="translate(34, 30)">
<rect x="0" y="0" width="14" height="14" rx="2" fill="#15803d"/><rect x="20" y="0" width="14" height="14" rx="2" fill="#15803d"/><rect x="40" y="0" width="14" height="14" rx="2" fill="#15803d"/><rect x="60" y="0" width="14" height="14" rx="2" fill="#15803d"/><rect x="80" y="0" width="14" height="14" rx="2" fill="#15803d"/><rect x="100" y="0" width="14" height="14" rx="2" fill="#15803d"/><rect x="120" y="0" width="14" height="14" rx="2" fill="#15803d"/><rect x="140" y="0" width="14" height="14" rx="2" fill="#15803d"/><rect x="160" y="0" width="14" height="14" rx="2" fill="#15803d"/><rect x="180" y="0" width="14" height="14" rx="2" fill="#15803d"/>
<rect x="0" y="17" width="14" height="14" rx="2" fill="#15803d"/><rect x="20" y="17" width="14" height="14" rx="2" fill="#15803d"/><rect x="40" y="17" width="14" height="14" rx="2" fill="#15803d"/><rect x="60" y="17" width="14" height="14" rx="2" fill="#15803d"/><rect x="80" y="17" width="14" height="14" rx="2" fill="#15803d"/><rect x="100" y="17" width="14" height="14" rx="2" fill="#15803d"/><rect x="120" y="17" width="14" height="14" rx="2" fill="#15803d"/><rect x="140" y="17" width="14" height="14" rx="2" fill="#15803d"/><rect x="160" y="17" width="14" height="14" rx="2" fill="#15803d"/><rect x="180" y="17" width="14" height="14" rx="2" fill="#15803d"/>
<rect x="0" y="34" width="14" height="14" rx="2" fill="#15803d"/><rect x="20" y="34" width="14" height="14" rx="2" fill="#15803d"/><rect x="40" y="34" width="14" height="14" rx="2" fill="#15803d"/><rect x="60" y="34" width="14" height="14" rx="2" fill="#15803d"/><rect x="80" y="34" width="14" height="14" rx="2" fill="#15803d"/><rect x="100" y="34" width="14" height="14" rx="2" fill="#15803d"/><rect x="120" y="34" width="14" height="14" rx="2" fill="#15803d"/><rect x="140" y="34" width="14" height="14" rx="2" fill="#15803d"/><rect x="160" y="34" width="14" height="14" rx="2" fill="#15803d"/><rect x="180" y="34" width="14" height="14" rx="2" fill="#15803d"/>
<rect x="0" y="51" width="14" height="14" rx="2" fill="#15803d"/><rect x="20" y="51" width="14" height="14" rx="2" fill="#15803d"/><rect x="40" y="51" width="14" height="14" rx="2" fill="#15803d"/><rect x="60" y="51" width="14" height="14" rx="2" fill="#15803d"/><rect x="80" y="51" width="14" height="14" rx="2" fill="#15803d"/><rect x="100" y="51" width="14" height="14" rx="2" fill="#15803d"/><rect x="120" y="51" width="14" height="14" rx="2" fill="#15803d"/><rect x="140" y="51" width="14" height="14" rx="2" fill="#15803d"/><rect x="160" y="51" width="14" height="14" rx="2" fill="#15803d"/><rect x="180" y="51" width="14" height="14" rx="2" fill="#15803d"/>
<rect x="0" y="68" width="14" height="14" rx="2" fill="#15803d"/><rect x="20" y="68" width="14" height="14" rx="2" fill="#15803d"/><rect x="40" y="68" width="14" height="14" rx="2" fill="#15803d"/><rect x="60" y="68" width="14" height="14" rx="2" fill="#15803d"/><rect x="80" y="68" width="14" height="14" rx="2" fill="#15803d"/><rect x="100" y="68" width="14" height="14" rx="2" fill="#15803d"/><rect x="120" y="68" width="14" height="14" rx="2" fill="#15803d"/><rect x="140" y="68" width="14" height="14" rx="2" fill="#15803d"/><rect x="160" y="68" width="14" height="14" rx="2" fill="#15803d"/><rect x="180" y="68" width="14" height="14" rx="2" fill="#15803d"/>
<rect x="0" y="85" width="14" height="14" rx="2" fill="#15803d"/><rect x="20" y="85" width="14" height="14" rx="2" fill="#15803d"/><rect x="40" y="85" width="14" height="14" rx="2" fill="#15803d"/><rect x="60" y="85" width="14" height="14" rx="2" fill="#15803d"/><rect x="80" y="85" width="14" height="14" rx="2" fill="#15803d"/><rect x="100" y="85" width="14" height="14" rx="2" fill="#15803d"/><rect x="120" y="85" width="14" height="14" rx="2" fill="#15803d"/><rect x="140" y="85" width="14" height="14" rx="2" fill="#15803d"/><rect x="160" y="85" width="14" height="14" rx="2" fill="#15803d"/><rect x="180" y="85" width="14" height="14" rx="2" fill="#15803d"/>
<rect x="0" y="102" width="14" height="14" rx="2" fill="#15803d"/><rect x="20" y="102" width="14" height="14" rx="2" fill="#15803d"/><rect x="40" y="102" width="14" height="14" rx="2" fill="#15803d"/><rect x="60" y="102" width="14" height="14" rx="2" fill="#15803d"/><rect x="80" y="102" width="14" height="14" rx="2" fill="#15803d"/><rect x="100" y="102" width="14" height="14" rx="2" fill="#15803d"/><rect x="120" y="102" width="14" height="14" rx="2" fill="#15803d"/><rect x="140" y="102" width="14" height="14" rx="2" fill="#15803d"/><rect x="160" y="102" width="14" height="14" rx="2" fill="#15803d"/><rect x="180" y="102" width="14" height="14" rx="2" fill="#15803d"/>
<rect x="0" y="119" width="14" height="14" rx="2" fill="#15803d"/><rect x="20" y="119" width="14" height="14" rx="2" fill="#15803d"/><rect x="40" y="119" width="14" height="14" rx="2" fill="#15803d"/><rect x="60" y="119" width="14" height="14" rx="2" fill="#15803d"/><rect x="80" y="119" width="14" height="14" rx="2" fill="#15803d"/><rect x="100" y="119" width="14" height="14" rx="2" fill="#15803d"/><rect x="120" y="119" width="14" height="14" rx="2" fill="#15803d"/><rect x="140" y="119" width="14" height="14" rx="2" fill="#15803d"/><rect x="160" y="119" width="14" height="14" rx="2" fill="#15803d"/><rect x="180" y="119" width="14" height="14" rx="2" fill="#15803d"/>
<rect x="0" y="136" width="14" height="14" rx="2" fill="#15803d"/><rect x="20" y="136" width="14" height="14" rx="2" fill="#15803d"/><rect x="40" y="136" width="14" height="14" rx="2" fill="#15803d"/><rect x="60" y="136" width="14" height="14" rx="2" fill="#15803d"/><rect x="80" y="136" width="14" height="14" rx="2" fill="#15803d"/><rect x="100" y="136" width="14" height="14" rx="2" fill="#15803d"/><rect x="120" y="136" width="14" height="14" rx="2" fill="#15803d"/><rect x="140" y="136" width="14" height="14" rx="2" fill="#15803d"/><rect x="160" y="136" width="14" height="14" rx="2" fill="#15803d"/><rect x="180" y="136" width="14" height="14" rx="2" fill="#15803d"/>
<rect x="0" y="153" width="14" height="14" rx="2" fill="#15803d"/><rect x="20" y="153" width="14" height="14" rx="2" fill="#b91c1c"/><rect x="40" y="153" width="14" height="14" rx="2" fill="#b91c1c"/><rect x="60" y="153" width="14" height="14" rx="2" fill="#b91c1c"/><rect x="80" y="153" width="14" height="14" rx="2" fill="#b91c1c"/><rect x="100" y="153" width="14" height="14" rx="2" fill="#b91c1c"/><rect x="120" y="153" width="14" height="14" rx="2" fill="#b91c1c"/><rect x="140" y="153" width="14" height="14" rx="2" fill="#b91c1c"/><rect x="160" y="153" width="14" height="14" rx="2" fill="#b91c1c"/><rect x="180" y="153" width="14" height="14" rx="2" fill="#b91c1c"/>
</g>
<text x="272" y="54" font-size="30" font-weight="700" fill="var(--re-viz-amber)">91%</text>
<text x="348" y="48" font-size="14.5" font-weight="700" fill="var(--text)">Patch Compliance (91 / 100 Systems)</text>
<rect x="272" y="74" width="14" height="14" rx="3" fill="#15803d"/>
<text x="296" y="86" font-size="13.5" font-weight="700" fill="var(--text)">91 Compliant Systems (ผ่านเกณฑ์แพตช์)</text>
<rect x="272" y="104" width="14" height="14" rx="3" fill="#b91c1c"/>
<text x="296" y="116" font-size="13.5" font-weight="700" fill="var(--re-viz-red)">9 Non-Compliant Systems (ยังค้างแพตช์)</text>
<rect x="272" y="138" width="424" height="72" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.4"/>
<text x="288" y="162" font-size="13" font-weight="700" fill="var(--text)">ทำไมตัวส่วน (Denominator = 100) และขอบเขตจึงสำคัญ?</text>
<text x="288" y="183" font-size="12.5" fill="var(--text-dim)">หากเดือนหน้าตัดเซิร์ฟเวอร์เก่า 9 เครื่องออก ตัวเลขจะพุ่งเป็น 100% ทันที</text>
<text x="288" y="201" font-size="12.5" fill="var(--text-dim)">โดยที่ความเสี่ยงจริงไม่ได้หายไป — จึงต้องคงขอบเขตให้สม่ำเสมอทุกเดือน</text>
</svg>
<figcaption><strong>100-Unit Proportional Grid:</strong> แต่ละช่องแทนเซิร์ฟเวอร์ในขอบเขต 1 เครื่อง (เขียว 91 เครื่อง + แดง 9 เครื่อง = 100 เครื่อง) ช่วยให้เห็นทันทีว่าอีก 9 เครื่องที่เหลือคือช่องว่างที่ต้องติดตาม</figcaption>
</figure>
</section>

#### ลักษณะของตัวชี้วัดที่ดี 4 ประการ (Weak vs. Improved)

<div class="re-concept-group">
<div class="re-icon-row"><svg class="re-icon-badge is-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg><div>
<p class="re-concept-title">1. Relevant (ตรงประเด็นต่อวัตถุประสงค์)</p>
<p>ตัวชี้วัดต้องสอดคล้องโดยตรงกับเป้าหมายความปลอดภัยหรือความเสี่ยงที่ต้องการประเมิน</p>
<p><strong>ตัวอย่างที่อ่อน:</strong> นับจำนวนอีเมลทั้งหมดที่ระบบรับในแต่ละเดือน · <strong>ตัวอย่างที่ปรับปรุงแล้ว:</strong> ร้อยละของช่องโหว่วิกฤตบนเซิร์ฟเวอร์รับชำระเงินที่ได้รับการแพตช์ภายใน 15 วัน</p>
</div></div>
</div>

<div class="re-concept-group">
<div class="re-icon-row"><svg class="re-icon-badge is-lg is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="10" y2="15"/><line x1="14" y1="15" x2="16" y2="15"/></svg><div>
<p class="re-concept-title">2. Measurable (วัดค่าได้จริงและไม่กำกวม)</p>
<p>ต้องมีนิยามชัดเจนและวัดออกมาเป็นค่าที่ตรวจสอบซ้ำได้ ไม่ใช่ความเห็นส่วนตัว</p>
<p><strong>ตัวอย่างที่อ่อน:</strong> “ระบบส่วนใหญ่ดูค่อนข้างปลอดภัย” · <strong>ตัวอย่างที่ปรับปรุงแล้ว:</strong> “91 จาก 100 เซิร์ฟเวอร์การผลิตผ่านเกณฑ์ Patch Compliance (91%)”</p>
</div></div>
</div>

<div class="re-concept-group">
<div class="re-icon-row"><svg class="re-icon-badge is-lg is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg><div>
<p class="re-concept-title">3. Consistent (สม่ำเสมอทุกช่วงเวลา)</p>
<p>ต้องใช้ <strong>ขอบเขต (Scope)</strong>, <strong>วันตัดรอบ (Cut-off Date)</strong> และ <strong>วิธีเก็บข้อมูล (Data Collection Methodology)</strong> แบบเดียวกันในทุกรอบรายงาน เพื่อให้เปรียบเทียบแนวโน้มเดือนต่อเดือนได้อย่างเชื่อถือได้</p>
<p><strong>ตัวอย่างที่อ่อน:</strong> เดือนตุลาคมสแกนเฉพาะเครื่อง Linux วันที่ 15 ส่วนเดือนพฤศจิกายนสแกนเฉพาะ Windows วันที่ 30 · <strong>ตัวอย่างที่ปรับปรุงแล้ว:</strong> สแกนเซิร์ฟเวอร์การผลิตทั้ง 100 เครื่องด้วยเครื่องมือชุดเดียวกันทุกสิ้นเดือนเวลา 23:59 น.</p>
</div></div>
</div>

<div class="re-concept-group">
<div class="re-icon-row"><svg class="re-icon-badge is-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><div>
<p class="re-concept-title">4. Meaningful to the Intended Audience (มีความหมายต่อผู้รับสาร)</p>
<p>ข้อมูลชุดเดียวกันควรถูกเรียบเรียงให้อยู่ในระดับรายละเอียดที่ผู้อ่านแต่ละกลุ่มนำไปตัดสินใจได้จริง</p>
</div></div>
</div>

#### ข้อมูลชุดเดียวกัน ต่างกลุ่มผู้รับสาร (Same Data, Different Audience — Illustrative)

<div class="re-compare">
<section class="re-compare-item">
<h4 class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>Security Engineer (รายละเอียดเชิงปฏิบัติการ)</h4>
<p><em>บันทึกข้อมูลสมมติเพื่อการศึกษา (Illustrative Technical Record — ไม่ใช่หลักฐานองค์กรจริง):</em></p>
<div class="re-mono-block">Host: prod-srv-084..092 (9 non-compliant)<br>Severity: 4 hosts carry open Critical CVEs<br>Status: Pending maintenance window approval<br>Owner: Platform Ops Squad B</div>
<p><strong>นำไปใช้ตัดสินใจ:</strong> จัดลำดับแพตช์เครื่องที่มีช่องโหว่วิกฤตก่อน และประสานช่วงเวลา Maintenance Window เพื่อปิดช่องโหว่</p>
</section>
<section class="re-compare-item">
<h4 class="re-icon-inline is-green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>Executive Management (สรุปภาพรวมและข้อตัดสินใจ)</h4>
<p><strong>สรุปสถานะ:</strong> Patch Compliance อยู่ที่ <strong>91%</strong> (ต่ำกว่าเป้า 95% อยู่ 4 จุดเปอร์เซ็นต์) โดยมี 9 เครื่องค้างแพตช์</p>
<p><strong>นัยต่อความเสี่ยง:</strong> แนวโน้มดีขึ้นต่อเนื่องตั้งแต่ ส.ค. (76% → 91%) แต่ยังมีช่องว่างในระบบที่รองรับการชำระเงิน</p>
<p><strong>ข้อตัดสินใจที่ต้องการ:</strong> อนุมัติช่วง Maintenance Window พิเศษนอกเวลาทำการในสัปดาห์แรกของเดือนธันวาคม</p>
</section>
</div>

<div id="topic-2-4-mttd-mttr" class="reading-topic-anchor"></div>

### 2.4.3 Incident Response Metrics: MTTD &amp; MTTR

ในการประเมินความรวดเร็วของศูนย์ปฏิบัติการความปลอดภัย (Security Operations Center: SOC) และกระบวนการตอบสนองเหตุการณ์ มีตัวชี้วัดเชิงเวลาหลัก 2 ตัวที่ต้องแยกขอบเขตเวลาให้แม่นยำ:

<div class="re-compare">
<section class="re-compare-item">
<h4 class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>MTTD — Mean Time to Detect</h4>
<p><strong>เวลาเฉลี่ยในการตรวจพบ:</strong> ค่าเฉลี่ยระยะเวลาตั้งแต่เหตุการณ์ความปลอดภัยเริ่มเกิดขึ้นจริงในระบบ จนกระทั่งทีมความปลอดภัยหรือระบบตรวจจับ (เช่น Intrusion Detection System: IDS / Security Information and Event Management: SIEM) ตรวจพบเหตุการณ์นั้น</p>
</section>
<section class="re-compare-item">
<h4 class="re-icon-inline is-amber"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>MTTR — Mean Time to Respond (ต้องระบุนิยามให้ชัด)</h4>
<p><strong>นิยามหลักในบทเรียน Domain 2 นี้:</strong> <strong>Mean Time to Respond</strong> (เวลาเฉลี่ยตั้งแต่ตรวจพบจนถึงจุดสิ้นสุดการตอบสนองที่องค์กรนิยามไว้ เช่น การเริ่มคัดแยกหรือควบคุมเหตุเบื้องต้น)</p>
<p><strong>ข้อควรระวังสำคัญ:</strong> ในบริบทอื่น MTTR อาจหมายถึง <strong>Mean Time to Remediate, Repair, Restore หรือ Resolve</strong> ซึ่งมีจุดเริ่มต้นและจุดสิ้นสุด<em>ไม่เหมือนกัน</em> จึงต้องกำหนดเหตุการณ์เริ่มต้นและสิ้นสุดให้ชัดเจนทุกครั้งก่อนคำนวณหรือเปรียบเทียบ</p>
</section>
</div>

<figure class="re-figure" tabindex="0">
<svg id="d2-mttd-mttr-timeline" class="reading-diagram-svg" viewBox="0 0 720 236" role="img" aria-label="Single-incident timeline separating Incident Begins T0, Incident Detected T1, and Defined Response Completion Event T2, distinguishing individual TTD and TTR from multi-incident averages MTTD and MTTR">
<line x1="48" y1="88" x2="672" y2="88" stroke="var(--line)" stroke-width="2.5"/>
<rect x="64" y="64" width="280" height="48" rx="8" fill="#1d4ed8"/>
<text x="204" y="85" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">Individual Time to Detect (TTD)</text>
<text x="204" y="103" text-anchor="middle" font-size="12" fill="#e2e8f0">เกิดเหตุ → ตรวจพบ (1 เหตุการณ์)</text>
<rect x="356" y="64" width="296" height="48" rx="8" fill="#b45309"/>
<text x="504" y="85" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">Individual Time to Respond (TTR)</text>
<text x="504" y="103" text-anchor="middle" font-size="12" fill="#fef3c7">ตรวจพบ → สิ้นสุดการตอบสนองตามนิยาม</text>
<circle cx="64" cy="88" r="8" fill="var(--re-viz-red)" stroke="var(--panel)" stroke-width="2"/>
<text x="64" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="var(--re-viz-red)">T0</text>
<text x="64" y="52" text-anchor="middle" font-size="12" fill="var(--text)">Incident Begins</text>
<circle cx="350" cy="88" r="8" fill="var(--re-viz-blue)" stroke="var(--panel)" stroke-width="2"/>
<text x="350" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="var(--re-viz-blue)">T1</text>
<text x="350" y="52" text-anchor="middle" font-size="12" fill="var(--text)">Incident Detected</text>
<circle cx="652" cy="88" r="8" fill="var(--re-viz-green)" stroke="var(--panel)" stroke-width="2"/>
<text x="652" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="var(--re-viz-green)">T2</text>
<text x="652" y="52" text-anchor="middle" font-size="12" fill="var(--text)">Response Completed</text>
<rect x="34" y="138" width="652" height="82" rx="10" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.4"/>
<text x="52" y="164" font-size="13.5" font-weight="700" fill="var(--text)">อย่าสับสนระหว่าง “เวลาของเหตุการณ์เดียว” กับ “ค่าเฉลี่ย (Mean)”</text>
<text x="52" y="187" font-size="12.5" fill="var(--text-dim)">• 1 เหตุการณ์ = Individual Time to Detect (TTD) และ Individual Time to Respond (TTR)</text>
<text x="52" y="207" font-size="12.5" fill="var(--text-dim)">• ค่าเฉลี่ยหลายเหตุการณ์ = Mean Time to Detect (MTTD) และ Mean Time to Respond (MTTR)</text>
</svg>
<figcaption><strong>เส้นเวลาเหตุการณ์เดี่ยวเทียบกับค่าเฉลี่ย:</strong> ช่วง T1 → T2 ในภาพแสดงตัวอย่างนิยามของเวลาตอบสนอง (Detection จนถึง Defined Response Completion Event) หากองค์กรใช้นิยาม Remediate/Restore จุดสิ้นสุด T2 จะเลื่อนออกไปตามขอบเขตนั้น</figcaption>
</figure>

#### ตัวอย่างคำนวณ MTTD จากบันทึกเวลาสมมติ (Worked Example — 3-Incident Sample)

<section class="re-worked-example">
<h4 class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="10" y2="15"/><line x1="14" y1="15" x2="16" y2="15"/></svg>Synthetic Incident Timestamp Log (Illustrative 3-Incident Sample)</h4>
<p>ตารางด้านล่างเป็นบันทึกตัวอย่างสมมติ 3 เหตุการณ์ที่สร้างเวลาตรวจพบ (TTD) เท่ากับ <strong>10 นาที</strong>, <strong>20 นาที</strong> และ <strong>30 นาที</strong> ตามลำดับ <em>(เป็นชุดตัวอย่างแยกต่างหากสำหรับฝึกคำนวณ ไม่ใช่ประชากรทั้งหมด 48 เหตุการณ์ใน Dashboard)</em>:</p>

<div class="reading-table-wrapper" role="region" tabindex="0" aria-label="Synthetic Incident Timestamp Log for MTTD Calculation">
<table class="reading-table">
<thead>
<tr>
<th scope="col">Incident ID</th>
<th scope="col">Begins (T0)</th>
<th scope="col">Detected (T1)</th>
<th scope="col">TTD</th>
<th scope="col">Contained (T2)</th>
<th scope="col">TTR</th>
</tr>
</thead>
<tbody>
<tr>
<td class="re-mono-cell">INC-2026-1101</td>
<td class="re-mono-cell">09:00</td>
<td class="re-mono-cell">09:10</td>
<td class="re-mono-cell"><strong>10 min</strong></td>
<td class="re-mono-cell">09:22</td>
<td class="re-mono-cell">12 min</td>
</tr>
<tr>
<td class="re-mono-cell">INC-2026-1102</td>
<td class="re-mono-cell">14:05</td>
<td class="re-mono-cell">14:25</td>
<td class="re-mono-cell"><strong>20 min</strong></td>
<td class="re-mono-cell">14:43</td>
<td class="re-mono-cell">18 min</td>
</tr>
<tr>
<td class="re-mono-cell">INC-2026-1103</td>
<td class="re-mono-cell">16:15</td>
<td class="re-mono-cell">16:45</td>
<td class="re-mono-cell"><strong>30 min</strong></td>
<td class="re-mono-cell">17:15</td>
<td class="re-mono-cell">30 min</td>
</tr>
</tbody>
</table>
</div>

$$\text{MTTD} = (10 + 20 + 30) \div 3 = 60 \div 3 = 20\text{ นาที}$$

<p><strong>การเทียบเป้าหมาย:</strong> หากองค์กรกำหนดเป้าหมาย $\text{MTTD} \lt 60\text{ นาที}$ ค่าเฉลี่ย <strong>20 นาที</strong> ถือว่า <strong>ผ่านเกณฑ์เป้าหมาย</strong> (20 &lt; 60) อย่างไรก็ตาม <em>ค่าเฉลี่ยที่ผ่านเกณฑ์ไม่ได้พิสูจน์ว่าเหตุการณ์ทุกครั้งผ่านเป้าหมาย</em> (เช่น เหตุการณ์ 3 ครั้งที่ใช้เวลา 10, 10 และ 70 นาที จะได้ค่าเฉลี่ย 30 นาทีซึ่งผ่านเป้า ทั้งที่มี 1 เหตุการณ์ล่าช้าเกิน 60 นาที) จึงควรดูการกระจายตัวและเหตุการณ์ที่ใช้เวลานานที่สุดควบคู่กัน</p>
</section>

<div class="re-interactive" data-re-interactive="mttd-calc-sim"></div>

<div id="topic-2-4-kpi-vs-kri" class="reading-topic-anchor"></div>

### 2.4.4 Key Performance (KPI) vs. Risk (KRI) Indicators

ทั้ง **KPI (Key Performance Indicator)** และ **KRI (Key Risk Indicator)** ล้วนเป็น Security Metric ที่เลือกใช้ตาม **วัตถุประสงค์และคำถามที่ต้องการตอบ** ไม่ใช่การท่องจำชื่อตัวเลข:

<div class="re-compare">
<section class="re-compare-item">
<h4 class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>KPI — Key Performance Indicator</h4>
<p><strong>คำถามหลัก:</strong> <em>“เราดำเนินงานได้ดีเพียงใดเมื่อเทียบกับวัตถุประสงค์ที่กำหนดไว้?”</em> (How well are we performing against defined objectives?)</p>
<p><strong>บทบาท:</strong> วัดความสำเร็จและความก้าวหน้าเทียบกับเกณฑ์เป้าหมาย (Performance Target)</p>
</section>
<section class="re-compare-item">
<h4 class="re-icon-inline is-red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>KRI — Key Risk Indicator</h4>
<p><strong>คำถามหลัก:</strong> <em>“ระดับความเสี่ยงกำลังเปลี่ยนแปลงอย่างไร และมีสัญญาณเตือนเกินเกณฑ์แล้วหรือไม่?”</em> (How is risk exposure changing, and are warning thresholds exceeded?)</p>
<p><strong>บทบาท:</strong> ให้สัญญาณเตือนภัยล่วงหน้า (Early Warning) เพื่อรับมือก่อนความเสี่ยงลุกลามเป็นความเสียหายใหญ่</p>
</section>
</div>

#### กราฟคู่เปรียบเทียบในงาน Vulnerability Management (KPI vs. KRI)

<figure class="re-figure" tabindex="0">
<svg id="d2-kpi-vs-kri-charts" class="reading-diagram-svg" viewBox="0 0 720 278" role="img" aria-label="Paired charts comparing Vulnerability Management KPI (91 percent critical vulnerabilities patched within 15 days vs 95 percent target) against KRI (outstanding critical vulnerabilities rising from 6 to 12, crossing the threshold of fewer than 10)">
<rect x="12" y="14" width="338" height="250" rx="11" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<text x="28" y="40" font-size="14" font-weight="700" fill="var(--re-viz-blue)">KPI — Performance vs. Target</text>
<text x="28" y="60" font-size="12" fill="var(--text-dim)">% ช่องโหว่วิกฤตที่แพตช์ภายใน 15 วัน (SLA)</text>
<line x1="56" y1="208" x2="328" y2="208" stroke="var(--line)" stroke-width="1.4"/>
<line x1="56" y1="94" x2="328" y2="94" stroke="var(--re-viz-green)" stroke-width="1.8" stroke-dasharray="5 3"/>
<text x="50" y="98" text-anchor="end" font-size="12" font-weight="700" fill="var(--re-viz-green)">95%</text>
<text x="50" y="212" text-anchor="end" font-size="12" fill="var(--text-dim)">0%</text>
<text x="324" y="86" text-anchor="end" font-size="12" font-weight="700" fill="var(--re-viz-green)">Target ≥ 95%</text>
<rect x="108" y="99" width="76" height="109" rx="5" fill="#1d4ed8"/>
<text x="146" y="128" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">91%</text>
<text x="146" y="226" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">Actual (91%)</text>
<rect x="206" y="130" width="124" height="58" rx="8" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.4"/>
<text x="268" y="154" text-anchor="middle" font-size="13" font-weight="700" fill="var(--re-viz-amber)">Gap: -4 pp</text>
<text x="268" y="175" text-anchor="middle" font-size="12" fill="var(--text-dim)">ต่ำกว่าเป้า 4 จุด</text>
<text x="28" y="250" font-size="12" fill="var(--text-dim)">วัดความสำเร็จตามข้อตกลง SLA 15 วัน</text>
<rect x="370" y="14" width="338" height="250" rx="11" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<text x="386" y="40" font-size="14" font-weight="700" fill="var(--re-viz-red)">KRI — Risk Trend vs. Threshold</text>
<text x="386" y="60" font-size="12" fill="var(--text-dim)">จำนวนช่องโหว่วิกฤตที่ยังค้าง (Critical Backlog)</text>
<line x1="414" y1="208" x2="688" y2="208" stroke="var(--line)" stroke-width="1.4"/>
<line x1="414" y1="128" x2="688" y2="128" stroke="var(--re-viz-red)" stroke-width="1.8" stroke-dasharray="5 3"/>
<text x="408" y="132" text-anchor="end" font-size="12" font-weight="700" fill="var(--re-viz-red)">10</text>
<text x="408" y="212" text-anchor="end" font-size="12" fill="var(--text-dim)">0</text>
<text x="420" y="114" font-size="12" font-weight="700" fill="var(--re-viz-red)">Threshold &lt; 10</text>
<polyline points="452,160 524,144 596,128 668,112" fill="none" stroke="var(--re-viz-red)" stroke-width="2.5"/>
<circle cx="452" cy="160" r="4.5" fill="var(--re-viz-amber)"/><text x="452" y="149" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">6</text><text x="452" y="226" text-anchor="middle" font-size="12" fill="var(--text-dim)">Aug</text>
<circle cx="524" cy="144" r="4.5" fill="var(--re-viz-amber)"/><text x="524" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">8</text><text x="524" y="226" text-anchor="middle" font-size="12" fill="var(--text-dim)">Sep</text>
<circle cx="596" cy="128" r="4.5" fill="var(--re-viz-red)"/><text x="596" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--re-viz-red)">10</text><text x="596" y="226" text-anchor="middle" font-size="12" fill="var(--text-dim)">Oct</text>
<circle cx="668" cy="112" r="5.5" fill="var(--re-viz-red)"/><text x="668" y="98" text-anchor="middle" font-size="13" font-weight="700" fill="var(--re-viz-red)">12</text><text x="668" y="226" text-anchor="middle" font-size="12" fill="var(--text-dim)">Nov</text>
<text x="386" y="250" font-size="12" font-weight="600" fill="var(--re-viz-red)">เกินเพดาน &lt; 10 → ส่งสัญญาณเตือนความเสี่ยง</text>
</svg>
<figcaption><strong>ข้อควรแยกแยะที่สำคัญ:</strong> “ร้อยละของช่องโหว่วิกฤตที่แพตช์ภายใน 15 วัน” (Vulnerability SLA KPI) กับ “ร้อยละของเซิร์ฟเวอร์ที่ผ่านเกณฑ์ Patch Compliance” (หัวข้อ 2.4.2) เป็น <em>คนละตัวชี้วัดกัน</em> แม้ตัวอย่างสมมติในบทเรียนจะใช้ค่า 91% เหมือนกันก็ตาม</figcaption>
</figure>

#### ตัวอย่าง KRI สำคัญ 7 ประการที่พบในบทเรียนและข้อสอบ

<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge is-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><div><strong>Unpatched Critical Vulnerabilities:</strong> จำนวนช่องโหว่ระดับวิกฤตที่ยังไม่ได้รับการแก้ไข</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg><div><strong>Privileged Accounts Without MFA:</strong> จำนวนบัญชีผู้ดูแลระบบสิทธิ์สูงที่ยังไม่ได้เปิดใช้งาน MFA</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg><div><strong>Failed Security Controls:</strong> จำนวนมาตรการป้องกันที่หยุดทำงานหรือตรวจไม่ผ่านตามเกณฑ์</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2" y="3" width="20" height="7" rx="1.5"/><rect x="2" y="14" width="20" height="7" rx="1.5"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/></svg><div><strong>Unsupported Systems:</strong> จำนวนระบบปฏิบัติการหรือซอฟต์แวร์ที่หมดอายุการสนับสนุน (End-of-Life) และไม่ได้รับแพตช์ความปลอดภัยแล้ว</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 7c0 1.66 3.58 3 8 3s8-1.34 8-3-3.58-3-8-3-8 1.34-8 3z"/><path d="M4 7v10c0 1.66 3.58 3 8 3s8-1.34 8-3V7"/></svg><div><strong>Critical Systems Without Tested Backups:</strong> ร้อยละของระบบสำคัญที่ยังไม่มีการสำรองข้อมูลที่ผ่านการทดสอบกู้คืนจริง</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg><div><strong>Increasing Phishing Reports:</strong> แนวโน้มการแจ้งรายงานอีเมลน่าสงสัยที่เพิ่มสูงขึ้น <em>(ต้องตีความร่วมกับบริบทอื่นเสมอ — ดูตัวอย่างถัดไป)</em></div></li>
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg><div><strong>AI Model Drift:</strong> การเสื่อมถอยของความแม่นยำในโมเดลปัญญาประดิษฐ์ (Artificial Intelligence: AI) ด้านความปลอดภัยเมื่อรูปแบบพฤติกรรมหรือภัยคุกคามเปลี่ยนไปตามเวลา</div></li>
</ul>

<div class="re-interactive" data-re-interactive="kpi-kri-lens-sim"></div>

#### กับดักการตีความ: เมื่อ Phishing Reports เพิ่มสูงขึ้นต่อเนื่อง

<figure class="re-figure" tabindex="0">
<svg id="d2-phishing-reports-trend" class="reading-diagram-svg" viewBox="0 0 720 226" role="img" aria-label="Illustrative monthly phishing reports trend increasing from 18 in August to 26 in September, 39 in October, and 54 in November requiring corroborating evidence before interpretation">
<text x="24" y="32" font-size="14" font-weight="700" fill="var(--text)">Employee Phishing Reports (Aug–Nov 2026 · Illustrative)</text>
<line x1="60" y1="184" x2="412" y2="184" stroke="var(--line)" stroke-width="1.4"/>
<text x="52" y="188" text-anchor="end" font-size="12" fill="var(--text-dim)">0</text>
<text x="52" y="128" text-anchor="end" font-size="12" fill="var(--text-dim)">30</text>
<text x="52" y="68" text-anchor="end" font-size="12" fill="var(--text-dim)">60</text>
<rect x="86" y="148" width="48" height="36" rx="4" fill="#1d4ed8"/><text x="110" y="140" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">18</text><text x="110" y="204" text-anchor="middle" font-size="12" fill="var(--text-dim)">Aug</text>
<rect x="166" y="132" width="48" height="52" rx="4" fill="#1d4ed8"/><text x="190" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">26</text><text x="190" y="204" text-anchor="middle" font-size="12" fill="var(--text-dim)">Sep</text>
<rect x="246" y="106" width="48" height="78" rx="4" fill="#b45309"/><text x="270" y="98" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">39</text><text x="270" y="204" text-anchor="middle" font-size="12" fill="var(--text-dim)">Oct</text>
<rect x="326" y="76" width="48" height="108" rx="4" fill="#b45309"/><text x="350" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="var(--re-viz-amber)">54</text><text x="350" y="204" text-anchor="middle" font-size="12" fill="var(--text-dim)">Nov</text>
<rect x="434" y="48" width="268" height="156" rx="10" fill="var(--panel-2)" stroke="var(--re-viz-amber)" stroke-width="1.6"/>
<text x="450" y="74" font-size="13.5" font-weight="700" fill="var(--re-viz-amber)">ห้ามด่วนสรุปจากกราฟนี้เพียงอย่างเดียว</text>
<text x="450" y="100" font-size="12.5" font-weight="700" fill="var(--text)">1. การโจมตีอาจเพิ่มขึ้นจริง</text>
<text x="450" y="119" font-size="12" fill="var(--text-dim)">มีแคมเปญฟิชชิงพุ่งเป้าองค์กรมากขึ้น</text>
<text x="450" y="148" font-size="12.5" font-weight="700" fill="var(--re-viz-green)">2. หรือพนักงานตื่นตัวและรายงานเก่งขึ้น</text>
<text x="450" y="167" font-size="12" fill="var(--text-dim)">ผลจากการอบรม Security Awareness</text>
<text x="450" y="192" font-size="12" fill="var(--text)">ตรวจเพิ่ม: ปริมาณอีเมลขาเข้า + อัตราคลิก</text>
</svg>
<figcaption><strong>หลักฐานประกอบก่อนสรุปผล:</strong> จำนวนรายงานฟิชชิงที่เพิ่มขึ้นไม่ได้เท่ากับการถูกโจมตีสำเร็จที่เพิ่มขึ้นโดยอัตโนมัติ ต้องตรวจสอบปริมาณอีเมลฟิชชิงที่ Email Gateway บล็อกได้ สัดส่วนรายงานที่เป็นฟิชชิงจริง และอัตราการคลิกลิงก์ (Click-Through Rate) ควบคู่กัน</figcaption>
</figure>

| มิติเปรียบเทียบ | Key Performance Indicator (KPI) | Key Risk Indicator (KRI) |
|---|---|---|
| **Primary Focus** | **Performance** — ผลการดำเนินงานเทียบเป้าหมาย | **Risk** — แนวโน้มและสัญญาณเตือนความเสี่ยง |
| **Core Purpose** | วัดความก้าวหน้าสู่ Performance Objective | ส่งสัญญาณเตือนล่วงหน้า (Early Warning) ก่อนเกิดเหตุใหญ่ |
| **ตัวอย่างในองค์กร** | ร้อยละช่องโหว่วิกฤตที่แพตช์ภายใน 15 วัน (91% vs. เป้า 95%) | จำนวนช่องโหว่วิกฤตที่ยังค้าง (12 เกินเพดาน &lt; 10), บัญชีสิทธิ์สูงไร้ MFA |

<div id="topic-2-4-dashboards" class="reading-topic-anchor"></div>

### 2.4.5 Security Dashboards: Operational Visualization

**Security Dashboard** คือการนำเสนอข้อมูลและตัวชี้วัดด้านความมั่นคงปลอดภัยในรูปแบบ **ภาพและแผนภูมิ (Visual Representation)** เช่น **Charts, Graphs, Tables และ Trend Indicators** เพื่อช่วยให้ผู้ดูแลระบบและผู้บริหารมองเห็นสถานะปัจจุบันและแนวโน้มได้อย่างรวดเร็ว ตอบคำถามว่า *“ตอนนี้ภาพรวมและแนวโน้มของสถานการณ์ความปลอดภัยเป็นอย่างไร?”*

<div class="re-interactive" data-re-interactive="soc-dashboard-sim"></div>

#### สิ่งที่ผู้เรียนควรสังเกตและตีความจาก Dashboard ข้างต้น

<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg><div><strong>แนวโน้มเหตุการณ์เปลี่ยนแปลงตามรอบเวลา:</strong> ในเดือนพฤศจิกายนมีทั้งหมด 48 เหตุการณ์ (W1: 10, W2: 14, W3: 13, W4: 11) แก้ไขแล้ว 36 และยังเปิดอยู่ 12 เหตุการณ์ การดูแนวโน้มรายสัปดาห์ช่วยให้เห็นช่วงที่ปริมาณงานพุ่งสูง (W2)</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><div><strong>ช่องโหว่วิกฤตยังค้างอยู่เกินเกณฑ์:</strong> มี Critical Vulnerabilities เปิดอยู่ 12 รายการ (พร้อม High 28 และ Medium 45) ซึ่งเกินเพดานเตือนภัย &lt; 10</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg><div><strong>Patch Compliance ดีขึ้นต่อเนื่องแต่ยังไม่ถึงเป้า:</strong> ขยับจาก 76% (ส.ค.) → 82% (ก.ย.) → 88% (ต.ค.) → 91% (พ.ย.) แต่ยังคงต่ำกว่าเป้า 95% อยู่ 4 จุดเปอร์เซ็นต์</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg><div><strong>การเฝ้าระวังไม่ได้พิสูจน์ว่าองค์กรปลอดภัย:</strong> การมี Dashboard ที่สวยงามแสดงให้เห็นภาพรวมเชิงปฏิบัติการเท่านั้น แต่ไม่ได้รับประกันว่าองค์กรไม่มีการบุกรุกที่ยังไม่ถูกตรวจพบ</div></li>
</ul>

#### รอบการอัปเดตข้อมูล (Refresh Cadence: Periodic vs. Near Real-Time)

รูปแบบการแสดงผลเป็นกราฟไม่ได้รับประกันว่าข้อมูลเป็น Real-Time เสมอไป Dashboard อาจอัปเดตแบบ **Periodic** (เป็นรอบเวลา) หรือ **Near Real-Time** (ใกล้เวลาจริง) ขึ้นอยู่กับการเก็บข้อมูลและการประมวลผลเบื้องหลัง จึงต้องตรวจสอบ **Last Updated Timestamp** และคำนึงถึงความล่าช้าในการรวบรวมข้อมูลเสมอ:

<div class="re-interactive" data-re-interactive="refresh-cadence-sim"></div>

<div id="topic-2-4-scorecards" class="reading-topic-anchor"></div>

### 2.4.6 Security Scorecards: Benchmark Comparison

**Security Scorecard** คือเครื่องมือที่สรุปและเปรียบเทียบ **ผลงานจริง (Actual)** เทียบกับ **เป้าหมายที่กำหนดไว้ล่วงหน้า (Predefined Targets)** เพื่อชี้ช่องว่าง (Gaps) ติดตามความคืบหน้า สื่อสารต่อผู้บริหาร และสร้างความรับผิดชอบ (Accountability) ตอบคำถามว่า *“ผลงานจริงของเราบรรลุเกณฑ์เป้าหมายที่ตกลงกันไว้หรือยัง?”*

<div class="reading-table-wrapper" role="region" tabindex="0" aria-label="Security Scorecard comparing Actual values against Predefined Targets">
<table class="reading-table">
<thead>
<tr>
<th scope="col">ขอบเขตงาน (Metric Area)</th>
<th scope="col">เป้าหมาย (Target)</th>
<th scope="col">ผลงานจริง (Actual)</th>
<th scope="col">สถานะประเมิน (Status)</th>
<th scope="col">การตีความช่องว่าง (Gap Interpretation)</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Patch Compliance</strong></td>
<td class="re-mono-cell">≥ 95%</td>
<td class="re-mono-cell"><strong>91%</strong></td>
<td><span class="re-tag-pill is-warn">⚠ Needs Improvement</span></td>
<td>ต่ำกว่าเป้า <strong>-4 percentage points</strong> (ไม่ใช่ลดลง 4%)</td>
</tr>
<tr>
<td><strong>MFA Adoption</strong></td>
<td class="re-mono-cell">100%</td>
<td class="re-mono-cell"><strong>97%</strong></td>
<td><span class="re-tag-pill is-warn">⚠ Needs Improvement</span></td>
<td>ต่ำกว่าเป้า <strong>-3 percentage points</strong> (ยังมีบัญชีตกค้าง)</td>
</tr>
<tr>
<td><strong>Security Training</strong></td>
<td class="re-mono-cell">≥ 95%</td>
<td class="re-mono-cell"><strong>98%</strong></td>
<td><span class="re-tag-pill is-pass">✓ On Target</span></td>
<td>สูงกว่าเกณฑ์ขั้นต่ำ <strong>+3 percentage points</strong></td>
</tr>
<tr>
<td><strong>Critical Vulnerabilities</strong></td>
<td class="re-mono-cell">&lt; 10</td>
<td class="re-mono-cell"><strong>12</strong></td>
<td><span class="re-tag-pill is-fail">✕ Needs Attention</span></td>
<td>สูงเกินเพดาน &lt; 10 (ค่าที่ผ่านสูงสุดคือ 9 รายการ)</td>
</tr>
</tbody>
</table>
</div>

> **แยกให้ออก: Percentage Points (จุดเปอร์เซ็นต์) vs. Percentage Change (%):** ความต่างระหว่าง Actual `91%` กับ Target `95%` คือ **-4 percentage points (-4 pp)** ไม่ใช่การลดลง 4% เชิงสัดส่วนสัมพัทธ์ (เพราะ `-4 / 95 ≈ -4.21%`) การระบุหน่วยให้ถูกต้องช่วยป้องกันความคลาดเคลื่อนเมื่อรายงานต่อผู้บริหาร

#### ทิศทางการปรับปรุง (Direction of Improvement)

อย่าใช้กฎเหมารวมว่า *“Actual มากกว่า Target แปลว่าดีเสมอ”* เพราะทิศทางที่พึงประสงค์ขึ้นอยู่กับธรรมชาติของตัวชี้วัด ขอบเขตการวัด และวัตถุประสงค์ที่กำหนด:

<div class="re-compare">
<section class="re-compare-item">
<h4 class="re-icon-inline is-green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>ยิ่งสูงยิ่งดีโดยทั่วไป (Higher Is Generally Better)</h4>
<ul>
<li><strong>Patch Compliance:</strong> ร้อยละของระบบที่ผ่านเกณฑ์การติดตั้งแพตช์</li>
<li><strong>MFA Adoption:</strong> ร้อยละของบัญชีที่เปิดใช้งาน MFA</li>
<li><strong>Training Completion:</strong> ร้อยละของบุคลากรที่ผ่านการอบรมตามรอบ</li>
</ul>
</section>
<section class="re-compare-item">
<h4 class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>ยิ่งต่ำยิ่งดีโดยทั่วไป (Lower Is Generally Better)</h4>
<ul>
<li><strong>Critical Vulnerabilities:</strong> จำนวนช่องโหว่วิกฤตที่ยังเปิดค้าง</li>
<li><strong>MTTD:</strong> เวลาเฉลี่ยตั้งแต่เกิดเหตุจนตรวจพบ</li>
<li><strong>MTTR:</strong> เวลาเฉลี่ยในการตอบสนองเหตุการณ์ <em>(ข้อควรระวัง: การตอบสนองที่เร็วขึ้นไม่ได้รับประกันว่าคุณภาพการสอบสวนหรือการกำจัดต้นเหตุจะสูงขึ้นเสมอไป หากเร่งปิดเคสโดยไม่ตรวจให้ครบ)</em></li>
</ul>
</section>
</div>

<div class="re-interactive" data-re-interactive="scorecard-sim"></div>

<div id="topic-2-4-reports" class="reading-topic-anchor"></div>

### 2.4.7 Cybersecurity Reports: Formal Communication

**Cybersecurity Report** คือเอกสารรายงานทางการที่รวบรวมข้อมูลเชิงลึก บริบท การวิเคราะห์ และข้อเสนอแนะ เพื่อสื่อสารต่อ **ผู้บริหารระดับสูง (Executive Management), คณะกรรมการบริษัท (Board Members), ผู้ตรวจสอบ (Auditors) และหน่วยงานกำกับดูแล (Regulators)** ตอบคำถามว่า *“เกิดอะไรขึ้น เพราะอะไร มีนัยต่อความเสี่ยงอย่างไร และองค์กรควรตัดสินใจดำเนินการใดต่อไป?”*

#### องค์ประกอบหลัก 7 ประการของ Cybersecurity Report

<ul class="re-rows">
<li class="re-icon-row"><svg class="re-icon-badge is-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><div><strong>1. Security Incidents:</strong> สรุปจำนวน สถานะ และเหตุการณ์สำคัญในรอบรายงาน</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><div><strong>2. Vulnerability Status:</strong> ภาพรวมช่องโหว่ตามความรุนแรงและความคืบหน้าการแก้ไข</div></li>
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg><div><strong>3. Risk Trends:</strong> แนวโน้มการเพิ่มขึ้นหรือลดลงของความเสี่ยงเทียบกับรอบก่อนหน้า</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><polyline points="9 15 11 17 15 13"/></svg><div><strong>4. Compliance Findings:</strong> ผลประเมินการปฏิบัติตามนโยบาย มาตรฐาน และข้อกำหนดที่เกี่ยวข้อง</div></li>
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg><div><strong>5. Control Effectiveness:</strong> การประเมินว่ามาตรการควบคุมทำงานได้ตามวัตถุประสงค์หรือไม่</div></li>
<li class="re-icon-row"><svg class="re-icon-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg><div><strong>6. Security Metrics:</strong> ตัวชี้วัด KPI และ KRI พร้อมขอบเขตและวันตัดรอบที่ตรวจสอบได้</div></li>
<li class="re-icon-row"><svg class="re-icon-badge is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg><div><strong>7. Recommended Actions:</strong> <strong>ข้อเสนอแนะเชิงปฏิบัติและเชิงกลยุทธ์</strong> พร้อมเจ้าของงาน (Owner) และกำหนดเวลา เพื่อสนับสนุนการตัดสินใจของผู้บริหาร</div></li>
</ul>

#### ตัวอย่างเอกสารรายงานทางการ (Illustrative Executive Cybersecurity Report)

<article class="re-report-doc">
<header class="re-report-header">
<p class="re-report-kicker">ILLUSTRATIVE EXECUTIVE REPORT · SYNTHETIC DATA (NORTHSTAR RETAIL GROUP)</p>
<h4 class="re-report-title">Monthly Cybersecurity Posture &amp; Governance Report — November 2026</h4>
<div class="re-report-meta">
<span><strong>Reporting Period:</strong> 1–30 Nov 2026 (Cut-off 23:59 UTC+7)</span>
<span><strong>Intended Audience:</strong> Executive Management &amp; Audit Committee</span>
<span><strong>Prepared By:</strong> Information Security Office (Fictional)</span>
</div>
</header>
<div class="re-report-body">
<section class="re-report-sec">
<h5>Executive Summary</h5>
<p><strong>ข้อสังเกตที่ยืนยันแล้ว:</strong> ภาพรวมการแพตช์ปรับตัวดีขึ้นต่อเนื่องตลอดช่วง 4 เดือน (ส.ค. 76% → พ.ย. 91%) และอัตราการอบรมพนักงานสูงกว่าเป้าหมาย (98% vs. 95%) แต่ยังมีช่องว่างสำคัญ 3 จุด ได้แก่ ช่องโหว่วิกฤตค้าง 12 รายการ (เกินเกณฑ์ &lt; 10), เซิร์ฟเวอร์ค้างแพตช์ 9 เครื่อง (Patch Compliance 91% จาก 100 เครื่อง vs. เป้า 95%) และ MFA Adoption รวมทุกบัญชีอยู่ที่ 97% (เป้า 100%) โดยในจำนวนที่ยังขาดนี้มีบัญชีสิทธิ์สูง 3 บัญชีที่ยังไม่เปิด MFA รายงานนี้ไม่พบหลักฐานยืนยันการรั่วไหลของข้อมูลลูกค้าในรอบเดือนนี้</p>
</section>
<section class="re-report-sec">
<h5>Incident Summary &amp; Supporting Metrics</h5>
<p><strong>ข้อมูลประชากรรายเดือน:</strong> บันทึกเหตุการณ์ความปลอดภัยรวม <strong>48 เหตุการณ์</strong> (แก้ไขแล้ว 36 · เปิดดำเนินการอยู่ 12) โดยยังอยู่ระหว่างสอบสวนสาเหตุในเคสที่เปิดอยู่ <em>(หมายเหตุความสอดคล้องข้อมูล: ตัวอย่าง MTTD 20 นาทีจากหัวข้อ 2.4.3 เป็นกลุ่มตัวอย่างสมมติแยกต่างหาก 3 เหตุการณ์ ไม่ใช่ค่าเฉลี่ยของประชากรทั้ง 48 เหตุการณ์)</em></p>
</section>
<section class="re-report-sec">
<h5>Vulnerability Status &amp; Risk Trends</h5>
<p><strong>สถานะช่องโหว่ ณ 30 พ.ย.:</strong> Critical <strong>12</strong> · High <strong>28</strong> · Medium <strong>45</strong> (รวม 85 รายการ) โดยช่องโหว่วิกฤตเพิ่มขึ้นต่อเนื่องจาก 6 (ส.ค.) → 8 (ก.ย.) → 10 (ต.ค.) → 12 (พ.ย.) ส่วนรายงานฟิชชิงจากพนักงานเพิ่มขึ้นจาก 18 → 54 รายการ <strong>คำอธิบายที่เป็นไปได้:</strong> อาจเกิดจากแคมเปญโจมตีที่เพิ่มขึ้น หรือผลจากการอบรมที่ทำให้พนักงานแจ้งเหตุเก่งขึ้น จึงอยู่ระหว่างเทียบข้อมูลกับปริมาณอีเมลขาเข้าที่ถูกบล็อกบน Email Gateway</p>
</section>
<section class="re-report-sec">
<h5>Compliance Findings &amp; Control Effectiveness</h5>
<p><strong>การประเมินการปฏิบัติตามเกณฑ์:</strong> การที่ Patch Compliance (91%) และ MFA Adoption (97%) ต่ำกว่าเป้าหมายภายในองค์กรถือเป็น <strong>ช่องว่างเทียบกับเกณฑ์ภายใน (Internal Policy Gap)</strong> ที่ต้องเร่งปิด <em>แต่ไม่เท่ากับการละเมิดกฎหมายหรือข้อบังคับภายนอกโดยอัตโนมัติ</em> ด้าน Control Effectiveness พบว่าโครงการอบรมทำงานได้ตามเป้า (98%) ขณะที่กระบวนการอนุมัติ Maintenance Window ยังเป็นข้อจำกัดที่ทำให้การแพตช์เซิร์ฟเวอร์ล่าช้า (สะท้อนในตัวชี้วัด Patch Compliance)</p>
</section>
<section class="re-report-sec">
<h5>Recommended Actions (Owner &amp; Target Timeframe)</h5>
<div class="reading-table-wrapper" role="region" tabindex="0" aria-label="Executive Report Recommended Actions">
<table class="reading-table">
<thead>
<tr>
<th scope="col">Recommended Action</th>
<th scope="col">Responsible Owner</th>
<th scope="col">Target Timeframe</th>
</tr>
</thead>
<tbody>
<tr>
<td>อนุมัติ Maintenance Window นอกเวลาเพื่อปิดช่องโหว่วิกฤตบนเซิร์ฟเวอร์ที่ค้าง (ลด Critical ให้ &lt; 10)</td>
<td>IT Infrastructure Manager</td>
<td class="re-mono-cell">ภายใน 15 Dec 2026</td>
</tr>
<tr>
<td>บังคับเปิด MFA ให้บัญชีสิทธิ์สูงที่ตกค้างทั้ง 3 บัญชี พร้อมทบทวนสิทธิ์ชั่วคราว</td>
<td>IAM Lead</td>
<td class="re-mono-cell">ภายใน 10 Dec 2026</td>
</tr>
<tr>
<td>เทียบสถิติ Phishing Reports (54) กับข้อมูล Email Gateway เพื่อแยกสาเหตุและปรับการฝึกซ้อม</td>
<td>SOC Manager</td>
<td class="re-mono-cell">ภายใน 20 Dec 2026</td>
</tr>
</tbody>
</table>
</div>
</section>
</div>
</article>

#### ข้อมูลเดียวกัน (Patch Compliance = 91%) ผ่าน 3 เครื่องมือสื่อสาร

ทั้ง Dashboard, Scorecard และ Report ไม่ได้แยกขาดหรือแทนที่กัน แต่ทำงานเสริมกันตามวัตถุประสงค์ของการสื่อสาร:

<div class="re-compare">
<section class="re-compare-item">
<h4 class="re-icon-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>Dashboard — Visualize</h4>
<p>แสดงค่าปัจจุบัน <strong>91%</strong> พร้อมเส้นแนวโน้ม 4 เดือน (76% → 82% → 88% → 91%) เพื่อให้เห็นทิศทางทันที</p>
</section>
<section class="re-compare-item">
<h4 class="re-icon-inline is-amber"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><polyline points="9 14 11 16 15 12"/></svg>Scorecard — Compare</h4>
<p>เทียบ <strong>Actual 91%</strong> กับ <strong>Target ≥ 95%</strong> แสดงช่องว่าง <strong>-4 percentage points</strong> พร้อมสถานะ <em>Needs Improvement</em></p>
</section>
<section class="re-compare-item">
<h4 class="re-icon-inline is-green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>Report — Communicate</h4>
<p>อธิบายความหมาย ข้อจำกัด ช่องโหว่ที่ค้าง ข้อเสนอแนะ (Maintenance Window) เจ้าของงาน และกำหนดติดตามผล</p>
</section>
</div>

<div id="topic-2-4-memory-aid" class="reading-topic-anchor"></div>

### 2.4.8 The 6-Part Measurement Memory Aid

เพื่อทบทวนคำศัพท์สำคัญทั้ง 6 คำใน Objective 2.4 ให้เชื่อมโยงกันอย่างถูกต้อง เราแบ่งออกเป็น **2 กลุ่มตามหน้าที่** คือ **กลุ่มตัวชี้วัด (Measures)** และ **กลุ่มการสื่อสาร (Communication)** โดยย้ำหลักสำคัญ 2 ข้อคือ: (1) **KPI และ KRI เป็นชนิดหรือการใช้งานของ Metric** ไม่ใช่หมวดหมู่ที่แยกขาดจาก Metric และ (2) **ทั้ง 6 แนวคิดไม่ใช่ลำดับขั้นตอนบังคับที่ต้องทำเรียงข้อกัน** โดยเครื่องมือสื่อสารหนึ่งสามารถนำเสนอ Metric, KPI และ KRI ร่วมกันได้

<figure class="re-figure" tabindex="0">
<svg id="d2-measurement-memory-map" class="reading-diagram-svg" viewBox="0 0 720 278" role="img" aria-label="6-Part Measurement Memory Aid showing Measures group (Metric encompassing KPI and KRI) connected via non-sequential dashed links to Communication group (Dashboard, Scorecard, Report)">
<rect x="16" y="16" width="308" height="246" rx="12" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="2"/>
<text x="34" y="42" font-size="14.5" font-weight="700" fill="var(--re-viz-blue)">Group 1: Measures (สิ่งที่ใช้วัด)</text>
<rect x="32" y="56" width="276" height="190" rx="10" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="48" y="80" font-size="14" font-weight="700" fill="var(--text)">Metric → Measure</text>
<text x="48" y="100" font-size="12" fill="var(--text-dim)">ค่าที่กำหนดและวัดได้ (รวม KPI/KRI)</text>
<rect x="48" y="114" width="244" height="54" rx="8" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.6"/>
<text x="64" y="137" font-size="13.5" font-weight="700" fill="var(--re-viz-green)">KPI → Performance</text>
<text x="64" y="157" font-size="12" fill="var(--text-dim)">วัดความก้าวหน้าเทียบเป้าหมายผลงาน</text>
<rect x="48" y="178" width="244" height="54" rx="8" fill="var(--panel-2)" stroke="var(--re-viz-red)" stroke-width="1.6"/>
<text x="64" y="201" font-size="13.5" font-weight="700" fill="var(--re-viz-red)">KRI → Risk</text>
<text x="64" y="221" font-size="12" fill="var(--text-dim)">สัญญาณเตือนล่วงหน้าเมื่อความเสี่ยงเปลี่ยน</text>
<line x1="324" y1="86" x2="394" y2="86" stroke="var(--line)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="324" y1="141" x2="394" y2="141" stroke="var(--line)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="324" y1="205" x2="394" y2="205" stroke="var(--line)" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="324" y1="141" x2="394" y2="86" stroke="var(--line)" stroke-width="1.4" stroke-dasharray="3 4"/>
<line x1="324" y1="141" x2="394" y2="205" stroke="var(--line)" stroke-width="1.4" stroke-dasharray="3 4"/>
<rect x="396" y="16" width="308" height="246" rx="12" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="2"/>
<text x="414" y="42" font-size="14.5" font-weight="700" fill="var(--re-viz-green)">Group 2: Communication (การสื่อสาร)</text>
<rect x="412" y="58" width="276" height="56" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1.5"/>
<text x="428" y="82" font-size="13.5" font-weight="700" fill="var(--text)">Dashboard → Visualize</text>
<text x="428" y="102" font-size="12" fill="var(--text-dim)">แสดงภาพรวมและแนวโน้มตามรอบอัปเดต</text>
<rect x="412" y="124" width="276" height="56" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1.5"/>
<text x="428" y="148" font-size="13.5" font-weight="700" fill="var(--text)">Scorecard → Compare vs. Targets</text>
<text x="428" y="168" font-size="12" fill="var(--text-dim)">เทียบผลงานจริง (Actual) กับเป้าหมาย (Target)</text>
<rect x="412" y="190" width="276" height="56" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1.5"/>
<text x="428" y="214" font-size="13.5" font-weight="700" fill="var(--text)">Report → Communicate</text>
<text x="428" y="234" font-size="12" fill="var(--text-dim)">รายละเอียดเชิงลึกและข้อเสนอแนะผู้บริหาร</text>
</svg>
<figcaption><strong>ข้อควรจำเสริม:</strong> เส้นประเชื่อมแบบหลายต่อหลาย (Many-to-Many) แสดงว่า Metric, KPI และ KRI สามารถสื่อสารผ่าน Dashboard, Scorecard หรือ Report ร่วมกันได้ — อย่าลืมตรวจสอบคุณสมบัติตัวชี้วัดที่ดี (Relevant, Measurable, Consistent, Meaningful) และรอบอัปเดต (Refresh Cadence: Periodic หรือ Near Real-Time) เสมอ</figcaption>
</figure>

#### ตารางจับคีย์เวิร์ดในโจทย์สอบ (Exam Keyword Trigger Matrix)

| แนวคิด / เครื่องมือ | คำสำคัญที่พบบ่อยในโจทย์ (Exam Keywords) | วัตถุประสงค์หลัก (Primary Purpose) | ตัวอย่างการใช้งาน |
|---|---|---|---|
| **Metric** | Defined measurable value; Count, percentage, ratio or average | ค่าที่กำหนดและวัดอย่างสม่ำเสมอเพื่อประเมินผลงานหรือความเสี่ยง | จำนวนเหตุการณ์ 48 ครั้งในเดือนพฤศจิกายน |
| **KPI** | Performance target; Progress toward goal; Success rate | วัดความก้าวหน้าเทียบเป้าหมายการดำเนินงาน | ร้อยละช่องโหว่วิกฤตที่แพตช์ภายใน 15 วัน (เป้า ≥ 95%) |
| **KRI** | Early warning; Escalating risk; Threshold exceeded | เตือนภัยล่วงหน้าเมื่อระดับความเสี่ยงเพิ่มสูงขึ้น | บัญชีสิทธิ์สูงไร้ MFA (&gt; 0 บัญชี), ช่องโหว่วิกฤตค้าง 12 รายการ |
| **Dashboard** | Visual representation; Operational view; Trends *(refresh cadence varies)* | แสดงภาพรวมและแนวโน้มผ่านชาร์ต/กราฟ โดยความสดของข้อมูลขึ้นกับรอบอัปเดต | หน้าจอ SOC แสดงกราฟเหตุการณ์และแนวโน้มการแพตช์ |
| **Scorecard** | Actual vs. Target; Periodic benchmark; Gaps | เทียบผลงานจริงกับเป้าหมายที่ตกลงไว้เพื่อชี้ช่องว่าง | ตารางเทียบ Patch 91% กับเป้า 95% และ Critical 12 กับเกณฑ์ &lt; 10 |
| **Report** | Formal documentation; Detailed findings; Recommended actions | สื่อสารรายละเอียดเชิงลึกและข้อเสนอแนะต่อผู้บริหาร/ผู้ตรวจสอบ | รายงานความปลอดภัยรายเดือน/รายไตรมาสพร้อมแผนแก้ไขและเจ้าของงาน |

> **ข้อควรระวังสำหรับห้องสอบ:** คีย์เวิร์ดในตารางเป็นเพียง **คำใบ้เบื้องต้น ไม่ใช่กฎตายตัวสำหรับการเลือกคำตอบโดยอัตโนมัติ** ควรอ่านบริบทและจุดประสงค์หลักของคำถามทุกครั้ง โดยเฉพาะเมื่อโจทย์กล่าวถึงหลายเครื่องมือหรือใช้ข้อมูลชุดเดียวกันในมุมมองต่างกัน

<div class="re-interactive" data-re-interactive="measurement-quiz-sim"></div>

</section>

<section class="reading-objective-section reading-review-section reading-structured-objective" id="domain-2-review">

## Domain 2 Summary, Key Distinctions &amp; Review Scenarios

ส่วนนี้ทำหน้าที่เป็นหน้าทบทวนระดับภาพรวมของ **Domain 2: Security Governance** เพื่อเชื่อมโยงทั้ง 4 วัตถุประสงค์ (**2.1 GRC &amp; Risk**, **2.2 Redundancy / BC &amp; DR**, **2.3 Security Awareness &amp; Culture**, และ **2.4 Cybersecurity Measurement**) เข้าด้วยกัน พร้อมตารางเปรียบเทียบ 12 คู่แนวคิดที่สับสนบ่อย, กรณีศึกษาบูรณาการเหตุการณ์ Ransomware, คลังกับดักข้อสอบ 17 ข้อแบบค้นหาและกรองหมวดได้, แบบฝึกทบทวนสถานการณ์จำลอง 12 กรณี และชุดฝึกบูรณาการข้ามวัตถุประสงค์ 4 ข้อ

<div id="topic-2-review-scenarios" class="reading-topic-anchor"></div>
<span id="topic-2-4-review-scenarios" class="reading-topic-anchor" aria-hidden="true"></span>

### 1. ภาพรวมความเชื่อมโยงทั้ง 4 วัตถุประสงค์ของ Domain 2

**Security Governance** ไม่ใช่รายการเช็กลิสต์ที่ทำเรียงลำดับครั้งเดียวแล้วจบ (2.1 → 2.2 → 2.3 → 2.4) แต่เป็น **ระบบนิเวศที่สี่องค์ประกอบทำงานเกื้อหนุนและป้อนข้อมูลกลับถึงกันตลอดเวลา** — นโยบายและความเสี่ยง (2.1) กำหนดระดับความพร้อมในการรับมือเหตุหยุดชะงัก (2.2) และหัวข้อการสร้างวัฒนธรรมความปลอดภัย (2.3) ขณะที่ตัวชี้วัดและรายงาน (2.4) สะท้อนผลลัพธ์จริงกลับมายังผู้บริหารเพื่อปรับทิศทางการกำกับดูแลและการจัดสรรงบประมาณอย่างต่อเนื่อง

<figure class="re-figure" tabindex="0">
<svg id="d2-review-system-map" viewBox="0 0 760 452" role="img" aria-label="แผนภาพระบบนิเวศ Domain 2 แสดงความเชื่อมโยงแบบไม่เป็นเส้นตรงระหว่าง 2.1 GRC, 2.2 BC และ DR, 2.3 Awareness และ Culture, และ 2.4 Security Measurement โดยมี Security Governance เป็นศูนย์กลาง">
  <rect x="8" y="8" width="744" height="436" rx="14" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
  <text x="380" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="var(--text)">Domain 2: Security Governance System Map (Non-Sequential)</text>
  <text x="380" y="60" text-anchor="middle" font-size="13" fill="var(--text-dim)">ทั้ง 4 วัตถุประสงค์ทำงานร่วมกันและป้อนข้อมูลกลับถึงกันอย่างต่อเนื่อง ไม่ใช่ขั้นตอนเรียงเส้นตรง</text>

  <line x1="250" y1="186" x2="318" y2="210" stroke="var(--re-viz-blue)" stroke-width="2" stroke-dasharray="5 4"/>
  <line x1="510" y1="186" x2="442" y2="210" stroke="var(--re-viz-green)" stroke-width="2" stroke-dasharray="5 4"/>
  <line x1="250" y1="306" x2="318" y2="282" stroke="var(--re-viz-amber)" stroke-width="2" stroke-dasharray="5 4"/>
  <line x1="510" y1="306" x2="442" y2="282" stroke="var(--re-viz-red)" stroke-width="2" stroke-dasharray="5 4"/>

  <line x1="296" y1="134" x2="464" y2="134" stroke="var(--line)" stroke-width="1.6" stroke-dasharray="4 4"/>
  <line x1="296" y1="358" x2="464" y2="358" stroke="var(--line)" stroke-width="1.6" stroke-dasharray="4 4"/>
  <line x1="162" y1="186" x2="162" y2="306" stroke="var(--line)" stroke-width="1.6" stroke-dasharray="4 4"/>
  <line x1="598" y1="186" x2="598" y2="306" stroke="var(--line)" stroke-width="1.6" stroke-dasharray="4 4"/>

  <rect x="28" y="82" width="268" height="104" rx="12" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2"/>
  <text x="44" y="108" font-size="15" font-weight="700" fill="var(--re-viz-blue)">2.1 Plan GRC &amp; Risk</text>
  <text x="44" y="130" font-size="13" fill="var(--text)">• Governance · Risk · Compliance</text>
  <text x="44" y="150" font-size="13" fill="var(--text)">• NIST CSF · ISO 27001 · COBIT</text>
  <text x="44" y="170" font-size="13" fill="var(--text-dim)">• Risk Register &amp; Risk Owner</text>

  <rect x="464" y="82" width="268" height="104" rx="12" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="2"/>
  <text x="480" y="108" font-size="15" font-weight="700" fill="var(--re-viz-green)">2.2 Redundancy (BC / DR)</text>
  <text x="480" y="130" font-size="13" fill="var(--text)">• BC / BCP (ทั้งธุรกิจ) · BIA · MTD</text>
  <text x="480" y="150" font-size="13" fill="var(--text)">• DR / DRP (IT) · RTO vs. RPO</text>
  <text x="480" y="170" font-size="13" fill="var(--text-dim)">• Backups · Recovery Sites · Drills</text>

  <rect x="28" y="306" width="268" height="104" rx="12" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="2"/>
  <text x="44" y="332" font-size="15" font-weight="700" fill="var(--re-viz-amber)">2.3 Awareness &amp; Culture</text>
  <text x="44" y="354" font-size="13" fill="var(--text)">• Shared Culture · Leadership</text>
  <text x="44" y="374" font-size="13" fill="var(--text)">• Social Engineering &amp; Psych</text>
  <text x="44" y="394" font-size="13" fill="var(--text-dim)">• Passwords · MFA · Reporting</text>

  <rect x="464" y="306" width="268" height="104" rx="12" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="2"/>
  <text x="480" y="332" font-size="15" font-weight="700" fill="var(--re-viz-red)">2.4 Measure Effectiveness</text>
  <text x="480" y="354" font-size="13" fill="var(--text)">• Metrics · MTTD &amp; MTTR</text>
  <text x="480" y="374" font-size="13" fill="var(--text)">• KPI (Performance) vs. KRI</text>
  <text x="480" y="394" font-size="13" fill="var(--text-dim)">• Dashboard · Scorecard · Report</text>

  <rect x="270" y="204" width="220" height="84" rx="14" fill="var(--panel)" stroke="var(--text)" stroke-width="2"/>
  <text x="380" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="var(--text)">Security Governance</text>
  <text x="380" y="254" text-anchor="middle" font-size="13" fill="var(--text-dim)">Alignment · Oversight</text>
  <text x="380" y="274" text-anchor="middle" font-size="13" fill="var(--text-dim)">Accountability Loop</text>

  <text x="380" y="122" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-dim)">Risk &amp; BIA ↔ RTO/RPO</text>
  <text x="380" y="432" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-dim)">KRI &amp; Phishing Metrics ↔ Training · Reports &amp; Scorecards ↔ Board Governance</text>
</svg>
<figcaption>รูปสรุป 2.R.1: แผนภาพเชื่อมโยง Domain 2 แบบไม่เป็นเส้นตรง — ทุกวัตถุประสงค์สื่อสารและป้อนข้อมูลย้อนกลับสู่ศูนย์กลาง Security Governance ร่วมกัน</figcaption>
</figure>

### 2. สรุปแก่นสำคัญรายวัตถุประสงค์ (Objectives 2.1–2.4)

<ul class="re-rows">
<li>
  <div class="re-icon-row">
    <svg class="re-icon-badge is-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
    <div>
      <strong>Objective 2.1 — Plan Governance, Risk, and Compliance (GRC)</strong>
      <p><strong>3 เสาหลัก:</strong> <em>Governance</em> กำหนดทิศทาง นโยบาย และความรับผิดชอบให้สอดคล้องเป้าหมายธุรกิจ · <em>Risk Management</em> ระบุ วิเคราะห์ ประเมิน และจัดการความเสี่ยงให้อยู่ในระดับที่ยอมรับได้ · <em>Compliance</em> ปฏิบัติตามกฎหมาย ข้อบังคับ สัญญา และนโยบายภายใน</p>
      <p><strong>กรอบมาตรฐานและเครื่องมือ:</strong> <strong>NIST CSF</strong> เน้นบริหารและลดความเสี่ยงไซเบอร์ · <strong>ISO/IEC 27001</strong> เน้นจัดตั้งและปรับปรุงระบบ ISMS อย่างต่อเนื่อง · <strong>COBIT</strong> เน้นกำกับดูแลและจัดการ IT ระดับองค์กร · <strong>GRC Tool</strong> เป็นเพียงซอฟต์แวร์ช่วยรวมศูนย์ (ไม่ใช่ตัวกลยุทธ์ GRC) ส่วน <strong>Risk Register</strong> คือทะเบียนกลางบันทึกความเสี่ยงที่ระบุ <strong>Risk Owner</strong> (ผู้มีอำนาจและรับผิดชอบสูงสุดต่อความเสี่ยงนั้น)</p>
    </div>
  </div>
</li>
<li>
  <div class="re-icon-row">
    <svg class="re-icon-badge is-lg is-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
    <div>
      <strong>Objective 2.2 — Understand Redundancy (BC, DR &amp; Recovery Metrics)</strong>
      <p><strong>ขอบเขต BC vs. DR:</strong> <strong>Business Continuity (BC)</strong> รักษาการดำเนินงานวิกฤตของทั้งธุรกิจ (People, Processes, Facilities, Suppliers, Technology) โดยมีเอกสารแผนคือ <strong>BCP</strong> · ส่วน <strong>Disaster Recovery (DR)</strong> โฟกัสการกู้คืนระบบ IT และข้อมูล โดยมีเอกสารแผนคือ <strong>DRP</strong> (<strong>DR ⊂ BC</strong>)</p>
      <p><strong>การวางแผนและตัวชี้วัดกู้คืน:</strong> ใช้ <strong>BIA</strong> ระบุกระบวนการสำคัญและ <strong>MTD</strong> จากนั้นตั้งเป้า <strong>RTO</strong> (เวลากู้คืนระบบเดินหน้าหลังเกิดเหตุ ต้องเผื่อเวลาตรวจสอบให้ทัน MTD) และ <strong>RPO</strong> (ช่วงเวลาข้อมูลย้อนหลังสูงสุดที่ยอมสูญเสียได้) เลือกกลยุทธ์ Backup (Full, Incremental, Differential + กฎ 3-2-1), ศูนย์สำรอง (Hot / Warm / Cold / Cloud DRaaS) และทดสอบแผนตั้งแต่ Checklist / Tabletop ไปจนถึง Simulation, Parallel และ Full Interruption</p>
    </div>
  </div>
</li>
<li>
  <div class="re-icon-row">
    <svg class="re-icon-badge is-lg is-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    <div>
      <strong>Objective 2.3 — Understand Security Awareness</strong>
      <p><strong>คนและวัฒนธรรม:</strong> <strong>Security Culture</strong> คือค่านิยมและพฤติกรรมร่วมที่ทุกคนเห็นว่าความปลอดภัยเป็นความรับผิดชอบร่วมกัน โดยมี <strong>Leadership</strong> เป็นแบบอย่างและจัดสรรทรัพยากร พร้อมจัด <strong>Security Awareness Program</strong> อย่างต่อเนื่องและปรับให้ตรงบทบาทงาน (Role-Based)</p>
      <p><strong>การป้องกัน Social Engineering &amp; การยืนยันตัวตน:</strong> รู้เท่าทันกลไกจิตวิทยา (Trust, Fear, Urgency, Authority, Greed, Helpfulness) และรูปแบบการโจมตี (Phishing / Bulk, Spear Phishing, Whaling, Vishing, Smishing, Pretexting, Tailgating, Baiting, BEC) ควบคู่สุขอนามัยรหัสผ่าน (Passphrases, Password Manager) และ <strong>MFA</strong> โดยเลือกปัจจัยที่ผูกกับต้นทาง (เช่น FIDO2 / Passkeys) เมื่อต้องต้านฟิชชิง</p>
    </div>
  </div>
</li>
<li>
  <div class="re-icon-row">
    <svg class="re-icon-badge is-lg is-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
    <div>
      <strong>Objective 2.4 — Measure Cybersecurity Effectiveness</strong>
      <p><strong>ตัวชี้วัดที่ดีและการวัดเวลาตอบสนอง:</strong> Security Metrics ที่ดีต้อง Relevant (เกี่ยวข้อง), Measurable (วัดได้), Consistent (วัดซ้ำได้สม่ำเสมอ) และ Meaningful to the Intended Audience (มีความหมายต่อผู้รับ) · ติดตามเวลาตอบสนองผ่าน <strong>MTTD</strong> (เวลาเฉลี่ยกว่าจะตรวจพบเหตุ) และ <strong>MTTR</strong> (Mean Time to Respond — ต้องระบุจุดเริ่มและจุดสิ้นสุดของการวัดให้ชัด เพราะในบริบทอื่น MTTR อาจหมายถึง Remediate/Restore)</p>
      <p><strong>KPI vs. KRI และ 3 เครื่องมือสื่อสาร:</strong> <strong>KPI</strong> วัดความก้าวหน้าเทียบเป้าหมายผลงาน (Performance) · <strong>KRI</strong> เตือนภัยล่วงหน้าถึงความเสี่ยงที่กำลังเปลี่ยนแปลง (Risk Exposure) · <strong>Dashboard</strong> = <em>Visualize</em> ภาพรวมและแนวโน้ม (Periodic / Near Real-Time) · <strong>Scorecard</strong> = <em>Compare</em> ผลงานจริงเทียบเป้า (Actual vs. Target) · <strong>Cybersecurity Report</strong> = <em>Communicate</em> รายละเอียดเชิงลึก ข้อค้นพบ และ Recommended Actions สำหรับผู้บริหาร</p>
    </div>
  </div>
</li>
</ul>

### 3. ตารางเปรียบเทียบ 12 คู่แนวคิดที่ออกสอบบ่อย (Concept Distinctions)

ตารางทั้ง 4 ชุดด้านล่างรวบรวม **12 คู่แนวคิดสำคัญของ Domain 2** แยกตามวัตถุประสงค์ เพื่อให้เทียบความต่างของขอบเขต บทบาท และหลักแยกแยะในสถานการณ์จริงได้ทันทีโดยไม่สับสนคำที่หน้าตาคล้ายกัน

#### 3.1 คู่แนวคิดใน Objective 2.1 (GRC &amp; Risk Register)

<div class="reading-table-wrapper" role="region" tabindex="0" aria-label="ตารางเปรียบเทียบคู่แนวคิดใน Objective 2.1: GRC vs GRC Tool และ Risk Register vs Risk Assessment">
<table>
  <thead>
    <tr>
      <th scope="col">คู่แนวคิด</th>
      <th scope="col">ฝั่ง A</th>
      <th scope="col">ฝั่ง B</th>
      <th scope="col">จุดแยกแยะสำคัญ</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>1. GRC vs. GRC Tool</strong></td>
      <td><strong>GRC</strong>: แนวทางและกลยุทธ์การกำกับดูแล บริหารความเสี่ยง และทำตามข้อกำหนดระดับองค์กร</td>
      <td><strong>GRC Tool</strong>: แพลตฟอร์มซอฟต์แวร์ที่ใช้ช่วยรวมศูนย์และติดตามข้อมูลงาน GRC</td>
      <td>แยก <em>กลยุทธ์/กรอบบริหาร</em> ออกจาก <em>ซอฟต์แวร์สนับสนุน</em></td>
    </tr>
    <tr>
      <td><strong>2. Risk Register vs. Risk Assessment</strong></td>
      <td><strong>Risk Register</strong>: เอกสารทะเบียนบันทึกรายการความเสี่ยงพร้อมสถานะและผู้รับผิดชอบ (Risk Owner)</td>
      <td><strong>Risk Assessment</strong>: กิจกรรมและกระบวนการระบุ วิเคราะห์ และประเมินระดับความเสี่ยง</td>
      <td>แยก <em>เอกสารบันทึกผล</em> ออกจาก <em>กระบวนการประเมิน</em></td>
    </tr>
  </tbody>
</table>
</div>

#### 3.2 คู่แนวคิดใน Objective 2.2 (BC, DR &amp; Recovery Metrics)

<div class="reading-table-wrapper" role="region" tabindex="0" aria-label="ตารางเปรียบเทียบคู่แนวคิดใน Objective 2.2: BC vs BCP, DR vs DRP, BC vs DR และ RTO vs RPO">
<table>
  <thead>
    <tr>
      <th scope="col">คู่แนวคิด</th>
      <th scope="col">ฝั่ง A</th>
      <th scope="col">ฝั่ง B</th>
      <th scope="col">จุดแยกแยะสำคัญ</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>3. BC vs. BCP</strong></td>
      <td><strong>Business Continuity (BC)</strong>: ความสามารถในการดำเนินธุรกิจต่อเนื่องระหว่างเหตุหยุดชะงัก</td>
      <td><strong>Business Continuity Plan (BCP)</strong>: เอกสารแผนปฏิบัติการที่ระบุขั้นตอนรักษาการดำเนินงานสำคัญ</td>
      <td>แยก <em>ความสามารถ/แนวคิด</em> ออกจาก <em>เอกสารแผน</em></td>
    </tr>
    <tr>
      <td><strong>4. DR vs. DRP</strong></td>
      <td><strong>Disaster Recovery (DR)</strong>: กระบวนการและความสามารถในการกู้คืนโครงสร้างพื้นฐาน IT และข้อมูล</td>
      <td><strong>Disaster Recovery Plan (DRP)</strong>: เอกสารแผนทางเทคนิคที่ระบุขั้นตอนและเครื่องมือฟื้นฟูระบบ IT</td>
      <td>แยก <em>ความสามารถกู้คืน IT</em> ออกจาก <em>เอกสารแผนเทคนิค</em></td>
    </tr>
    <tr>
      <td><strong>5. BC vs. DR</strong></td>
      <td><strong>BC</strong>: ครอบคลุมภาพรวมทั้งธุรกิจ (People, Processes, Facilities, Suppliers, Technology)</td>
      <td><strong>DR</strong>: เจาะจงฝั่ง IT (Systems, Networks, Servers, Data) โดย DR สนับสนุน BC (<strong>DR ⊂ BC</strong>)</td>
      <td>ถามทั้งธุรกิจ → BC · ถามกู้ระบบ/ข้อมูล IT → DR</td>
    </tr>
    <tr>
      <td><strong>6. RTO vs. RPO</strong></td>
      <td><strong>RTO</strong>: เป้าหมายเวลากู้คืนระบบเดินหน้าหลังเกิดเหตุ (ต้องเผื่อเวลาตรวจสอบและป้อนงานค้างให้ทัน MTD)</td>
      <td><strong>RPO</strong>: ช่วงเวลาของข้อมูลย้อนหลังสูงสุดที่ยอมสูญเสียได้นับย้อนกลับไปยังจุดสำรองล่าสุด</td>
      <td>RTO มอง<em>เดินหน้า</em> (หยุดได้นานสุดเท่าไร) · RPO มอง<em>ย้อนหลัง</em> (ยอมเสียข้อมูลกี่นาที/ชม.)</td>
    </tr>
  </tbody>
</table>
</div>

#### 3.3 คู่แนวคิดใน Objective 2.3 (Security Awareness &amp; Social Engineering)

<div class="reading-table-wrapper" role="region" tabindex="0" aria-label="ตารางเปรียบเทียบคู่แนวคิดใน Objective 2.3: Awareness vs Culture, Phishing vs Spear Phishing, Spear Phishing vs Whaling และ Vishing vs Smishing">
<table>
  <thead>
    <tr>
      <th scope="col">คู่แนวคิด</th>
      <th scope="col">ฝั่ง A</th>
      <th scope="col">ฝั่ง B</th>
      <th scope="col">จุดแยกแยะสำคัญ</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>7. Security Awareness vs. Security Culture</strong></td>
      <td><strong>Security Awareness</strong>: ความรู้ความเข้าใจและการสังเกตภัยคุกคามของแต่ละบุคคล</td>
      <td><strong>Security Culture</strong>: สภาพแวดล้อมและค่านิยมร่วมที่ทุกคนปฏิบัติจนเป็นนิสัยในชีวิตประจำวัน</td>
      <td>Awareness = <em>รู้</em> (ระดับบุคคล) · Culture = <em>ทำจนเป็นนิสัยร่วม</em> (ระดับองค์กร)</td>
    </tr>
    <tr>
      <td><strong>8. Phishing vs. Spear Phishing</strong></td>
      <td><strong>Phishing</strong>: ข้อความหลอกลวงเพื่อเอาข้อมูลหรือให้กระทำสิ่งที่เป็นอันตราย (แบบส่งวงกว้างเรียก <em>Bulk Phishing</em>)</td>
      <td><strong>Spear Phishing</strong>: ปรับแต่งข้อมูลเฉพาะเจาะจงไปยังบุคคล แผนก หรือองค์กรเป้าหมาย</td>
      <td>ดูว่าผู้โจมตี<em>หว่านวงกว้าง</em>หรือ<em>สืบข้อมูลเจาะจงเป้าหมาย</em></td>
    </tr>
    <tr>
      <td><strong>9. Spear Phishing vs. Whaling</strong></td>
      <td><strong>Spear Phishing</strong>: เจาะจงบุคคล ทีม หรือองค์กรใดก็ได้</td>
      <td><strong>Whaling</strong>: ประเภทย่อยที่พุ่งเป้าผู้บริหารระดับสูง (C-Level Executives) หรือบุคคลสำคัญโดยเฉพาะ</td>
      <td>ถ้าเหยื่อคือ CEO / CFO / บอร์ด → ตอบเจาะจงที่สุดคือ <strong>Whaling</strong></td>
    </tr>
    <tr>
      <td><strong>10. Vishing vs. Smishing</strong></td>
      <td><strong>Vishing</strong>: หลอกลวงผ่านเสียงหรือการโทรศัพท์ (Voice Phishing)</td>
      <td><strong>Smishing</strong>: หลอกลวงผ่านข้อความ SMS บนโทรศัพท์มือถือ (SMS Phishing)</td>
      <td>แยกตามช่องทางสื่อสาร: <strong>V</strong>oice (เสียง/โทร) vs. <strong>SM</strong>S (ข้อความสั้น)</td>
    </tr>
  </tbody>
</table>
</div>

#### 3.4 คู่แนวคิดใน Objective 2.4 (Measurement &amp; Reporting)

<div class="reading-table-wrapper" role="region" tabindex="0" aria-label="ตารางเปรียบเทียบคู่แนวคิดใน Objective 2.4: KPI vs KRI และ Dashboard vs Scorecard vs Report">
<table>
  <thead>
    <tr>
      <th scope="col">คู่แนวคิด</th>
      <th scope="col">ฝั่ง A</th>
      <th scope="col">ฝั่ง B / ฝั่ง C</th>
      <th scope="col">จุดแยกแยะสำคัญ</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>11. KPI vs. KRI</strong></td>
      <td><strong>KPI</strong>: วัดความก้าวหน้าเทียบเป้าหมายการดำเนินงาน (Performance)</td>
      <td><strong>KRI</strong>: ส่งสัญญาณเตือนภัยล่วงหน้าถึงแนวโน้มการเปลี่ยนแปลงของความเสี่ยง (Risk Exposure)</td>
      <td>KPI ถาม <em>"ทำได้ตามเป้าไหม?"</em> · KRI ถาม <em>"ความเสี่ยงกำลังพุ่งไหม?"</em></td>
    </tr>
    <tr>
      <td><strong>12. Dashboard vs. Scorecard vs. Report</strong></td>
      <td><strong>Dashboard</strong> = <em>Visualize</em> (ภาพรวมและแนวโน้มตามรอบอัปเดต Periodic / Near Real-Time)</td>
      <td><strong>Scorecard</strong> = <em>Compare</em> (Actual vs. Target พร้อมสถานะ) · <strong>Cybersecurity Report</strong> = <em>Communicate</em> (รายละเอียดเชิงลึก ข้อค้นพบ และ Recommended Actions)</td>
      <td>แยกตามเจตนาหลัก: ดูภาพรวมเร็ว / เทียบผลงานกับเป้า / สื่อสารเชิงลึกและข้อเสนอแนะ</td>
    </tr>
  </tbody>
</table>
</div>

### 4. กรณีศึกษาบูรณาการทั้ง 4 วัตถุประสงค์: เหตุการณ์ Ransomware (กรณีศึกษาสมมุติ)

> **หมายเหตุ (Fictional Scenario):** **Meridian Logistics** เป็นบริษัทโลจิสติกส์สมมุติที่สร้างขึ้นเพื่อสาธิตวิธีที่แนวคิดทั้ง 4 วัตถุประสงค์ของ Domain 2 ทำงานควบคู่กันในเหตุการณ์เดียว — ตัวเลขและบริบทในกรณีนี้เป็นข้อมูลสมมุติเพื่อการเรียนรู้ ไม่ใช่สถิติอ้างอิงจากเหตุการณ์จริง

**บริบทเหตุการณ์:** เช้าวันอังคาร ผู้โจมตีส่งอีเมล **Spear Phishing** ถึงเจ้าหน้าที่จัดส่ง พร้อมโทร **Vishing** แอบอ้างเป็นทีม IT Support เพื่อกดดันให้บอกรหัสผ่านและรหัส OTP ก่อนเข้ายึดบัญชีสิทธิ์สูงที่ยังไม่ได้บังคับใช้ MFA และปล่อย **Ransomware** เข้ารหัสเซิร์ฟเวอร์จัดการคำสั่งซื้อ (Order Management Server) — เหตุการณ์เดียวนี้ไม่ได้จบที่ทีมเทคนิคทีมเดียว แต่เปิดใช้งาน **ทั้ง 4 มุมมองของ Domain 2 พร้อมกัน**

<figure class="re-figure" tabindex="0">
<svg id="d2-review-ransomware-lenses" viewBox="0 0 780 378" role="img" aria-label="แผนภาพกรณีศึกษาสมมุติ Meridian Logistics แสดง 4 มุมมองของ Domain 2 ที่ทำงานควบคู่กันเมื่อเกิดเหตุ Ransomware ผ่าน Spear Phishing และ Vishing">
  <rect x="8" y="8" width="764" height="362" rx="14" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
  <text x="390" y="36" text-anchor="middle" font-size="16" font-weight="700" fill="var(--text)">Fictional Case: Meridian Logistics Ransomware — 4 Concurrent Domain 2 Lenses</text>

  <rect x="186" y="52" width="408" height="60" rx="10" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="2"/>
  <text x="390" y="77" text-anchor="middle" font-size="14" font-weight="700" fill="var(--re-viz-red)">Trigger: Spear Phishing + Vishing → Ransomware</text>
  <text x="390" y="99" text-anchor="middle" font-size="13" fill="var(--text-dim)">Order Server ถูกเข้ารหัส · บัญชีสิทธิ์สูงไร้ MFA ถูกยึด</text>

  <line x1="390" y1="112" x2="390" y2="301" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 4"/>
  <line x1="390" y1="189" x2="366" y2="189" stroke="var(--re-viz-blue)" stroke-width="2"/>
  <line x1="390" y1="189" x2="414" y2="189" stroke="var(--re-viz-green)" stroke-width="2"/>
  <line x1="390" y1="301" x2="366" y2="301" stroke="var(--re-viz-amber)" stroke-width="2"/>
  <line x1="390" y1="301" x2="414" y2="301" stroke="var(--re-viz-red)" stroke-width="2"/>
  <circle cx="390" cy="189" r="4" fill="var(--text-dim)"/>
  <circle cx="390" cy="301" r="4" fill="var(--text-dim)"/>

  <rect x="20" y="142" width="346" height="94" rx="10" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.8"/>
  <text x="34" y="166" font-size="14" font-weight="700" fill="var(--re-viz-blue)">มุมมอง 2.1 — GRC, Risk &amp; Compliance</text>
  <text x="34" y="188" font-size="13" fill="var(--text)">• อัปเดต Risk Register และมอบ Risk Owner</text>
  <text x="34" y="208" font-size="13" fill="var(--text)">• ตรวจภาระแจ้งเหตุตามกฎหมาย/สัญญา</text>
  <text x="34" y="226" font-size="13" fill="var(--text-dim)">• ทบทวนควบคุมภายใต้ NIST CSF / ISO 27001</text>

  <rect x="414" y="142" width="346" height="94" rx="10" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.8"/>
  <text x="428" y="166" font-size="14" font-weight="700" fill="var(--re-viz-green)">มุมมอง 2.2 — BC / DR, Backup, RTO &amp; RPO</text>
  <text x="428" y="188" font-size="13" fill="var(--text)">• เปิด BCP: สลับช่องทางรับออเดอร์ (ฝั่งธุรกิจ)</text>
  <text x="428" y="208" font-size="13" fill="var(--text)">• รัน DRP: กู้ฐานข้อมูล Immutable Backup</text>
  <text x="428" y="226" font-size="13" fill="var(--text-dim)">• คุมให้ทัน RTO 4 ชม. และ RPO ไม่เกิน 15 นาที</text>

  <rect x="20" y="254" width="346" height="94" rx="10" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.8"/>
  <text x="34" y="278" font-size="14" font-weight="700" fill="var(--re-viz-amber)">มุมมอง 2.3 — Awareness, Culture &amp; Auth</text>
  <text x="34" y="300" font-size="13" fill="var(--text)">• แจ้งสาย Vishing ทันที (Blameless Culture)</text>
  <text x="34" y="320" font-size="13" fill="var(--text)">• ปรับ Role-Based Training ด้วยเคสกลลวงจริง</text>
  <text x="34" y="338" font-size="13" fill="var(--text-dim)">• เสริม MFA ต้านฟิชชิงโดยผู้นำสนับสนุน</text>

  <rect x="414" y="254" width="346" height="94" rx="10" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="1.8"/>
  <text x="428" y="278" font-size="14" font-weight="700" fill="var(--re-viz-red)">มุมมอง 2.4 — Metrics, KRI &amp; Board Report</text>
  <text x="428" y="300" font-size="13" fill="var(--text)">• วัด MTTD / MTTR และติดตาม KRI ไร้ MFA</text>
  <text x="428" y="320" font-size="13" fill="var(--text)">• Dashboard ดูสถานะ · Scorecard เทียบเป้า</text>
  <text x="428" y="338" font-size="13" fill="var(--text-dim)">• ส่ง Cybersecurity Report พร้อมข้อเสนอแนะ</text>
</svg>
<figcaption>รูปสรุป 2.R.2: กรณีศึกษาสมมุติ Meridian Logistics — เหตุการณ์ Ransomware เดียวสะท้อนการทำงานควบคู่กันของทั้ง 4 วัตถุประสงค์ใน Domain 2</figcaption>
</figure>

<div class="re-review-lens-grid">
  <div class="re-review-lens-card">
    <p><strong>ทำไมกรณีนี้ช่วยทำข้อสอบได้แม่นขึ้น?</strong> ในห้องสอบ โจทย์หนึ่งข้ออาจเล่าเหตุการณ์ Ransomware เดียวกัน แต่เปลี่ยนประโยคคำถามตอนท้าย เช่น ถามเรื่อง <em>การย้ายทีมไปรับออเดอร์ช่องทางสำรอง</em> → ตอบ <strong>BC</strong>, ถามเรื่อง <em>เวลากู้เซิร์ฟเวอร์ไม่เกิน 4 ชั่วโมง</em> → ตอบ <strong>RTO</strong>, ถามเรื่อง <em>เอกสารบันทึกความเสี่ยงพร้อมผู้รับผิดชอบ</em> → ตอบ <strong>Risk Register</strong></p>
  </div>
  <div class="re-review-lens-card">
    <p><strong>ข้อสังเกตเรื่องการป้อนกลับ (Feedback Loop):</strong> หลังเหตุสงบ ผลวัด <strong>MTTR</strong>, แนวโน้ม <strong>KRI</strong> และบทเรียนจาก <strong>Vishing</strong> จะถูกเขียนลงใน <strong>Cybersecurity Report</strong> เสนอผู้บริหาร เพื่อให้ผู้บริหารปรับปรุงนโยบาย GRC, เพิ่มงบฝึกซ้อม DRP และยกระดับ Awareness Program ให้รอบถัดไปแข็งแรงขึ้น</p>
  </div>
</div>

### 5. แนวทางวิเคราะห์ข้อสอบและ 17 กับดักสำคัญ (Exam Guidance &amp; High-Yield Traps)

> **หลักคิดสำคัญในห้องสอบ (ห้ามท่องจำคีย์เวิร์ดแบบตายตัว):** เมื่อเจอโจทย์ Domain 2 ให้อ่าน **เจตนาและบริบทของประโยคคำถาม** ด้วย 3 คำถามตรวจสอบก่อนเลือกคำตอบเสมอ:
> 1. โจทย์ถามถึง **"ความสามารถ / กระบวนการ"** หรือ **"เอกสารแผน / เครื่องมือซอฟต์แวร์"**? *(เช่น BC vs. BCP, DR vs. DRP, GRC vs. GRC Tool, Risk Assessment vs. Risk Register)*
> 2. ขอบเขตของสถานการณ์อยู่ที่ **"ทั้งองค์กร/การดำเนินธุรกิจ"** หรือ **"เฉพาะโครงสร้างพื้นฐาน IT และข้อมูล"**? *(BC vs. DR)*
> 3. ตัวชี้วัดหรือเครื่องมือสื่อสารนั้นมุ่ง **"เตือนความเสี่ยงล่วงหน้า (KRI)"**, **"วัดผลงานเทียบเป้า (KPI / Scorecard)"**, **"ดูภาพรวม/แนวโน้ม (Dashboard)"**, หรือ **"ให้รายละเอียดเชิงลึกพร้อมข้อเสนอแนะเชิงบริหาร (Cybersecurity Report)"**?

#### 5.1 คลังกับดักข้อสอบและจุดสังเกต 17 ข้อ (Filterable Exam Traps Reference)

ใช้ช่องค้นหาหรือเลือกหมวดวัตถุประสงค์เพื่อกรองจุดสังเกตที่สับสนบ่อยทั้ง 17 ข้อใน Domain 2 โดยคงบริบทแยกแยะตัวลวงไว้ครบถ้วน

<div data-reading-keywords>
<div data-keyword-category="documents" data-keyword-label="2.1 GRC &amp; Risk Register">
<h5>กลุ่ม 2.1 — GRC, Frameworks &amp; Risk Register (5 จุดเน้น)</h5>

| สถานการณ์ / จุดสังเกตในโจทย์ | แนวคิดที่ตรงและจุดแยกแยะตัวลวง |
|---|---|
| เอกสารบันทึกและติดตามรายการความเสี่ยงที่ระบุได้พร้อมสถานะ | **Risk Register** · แยกจาก *Risk Assessment* ซึ่งเป็นกระบวนการประเมิน ไม่ใช่เอกสารทะเบียน |
| ผู้มีอำนาจและความรับผิดชอบสูงสุดในการตัดสินใจจัดการความเสี่ยงนั้น | **Risk Owner** · ไม่โยนความรับผิดชอบทั้งหมดให้ฝ่าย IT หรือทีม Security เพียงฝ่ายเดียว |
| การจัดตั้ง นำไปใช้ บำรุงรักษา และปรับปรุงระบบ ISMS อย่างต่อเนื่อง | **ISO/IEC 27001** · มาตรฐานสากลสำหรับระบบ ISMS และรองรับการขอรับรอง |
| กรอบการกำกับดูแลและจัดการ IT ระดับองค์กรให้สอดคล้องเป้าหมายธุรกิจ | **COBIT** · เน้น Enterprise IT Governance ไม่ใช่เฉพาะการรับรอง ISMS |
| กรอบการจัดการและลดความเสี่ยงด้านความมั่นคงปลอดภัยไซเบอร์ | **NIST CSF** · เน้น Cyber Risk Management และสื่อสารความเสี่ยงข้ามฟังก์ชัน |

</div>
<div data-keyword-category="layers" data-keyword-label="2.2 BC/DR &amp; Recovery Metrics">
<h5>กลุ่ม 2.2 — Redundancy, BC/DR &amp; Recovery Metrics (4 จุดเน้น)</h5>

| สถานการณ์ / จุดสังเกตในโจทย์ | แนวคิดที่ตรงและจุดแยกแยะตัวลวง |
|---|---|
| รักษาการดำเนินงานวิกฤตของธุรกิจให้ทำต่อไปได้ระหว่างเหตุหยุดชะงัก | **BC / BCP** · ตรวจบริบทว่าถามความสามารถ (*BC*) หรือเอกสารแผน (*BCP*) |
| กู้คืนเซิร์ฟเวอร์ ฐานข้อมูล แอปพลิเคชัน หรือโครงข่าย IT หลังภัยพิบัติ | **DR / DRP** · ตรวจบริบทว่าถามกระบวนการกู้คืน (*DR*) หรือเอกสารแผนเทคนิค (*DRP*) |
| เป้าหมายระยะเวลาสูงสุดสำหรับกู้คืนระบบหรือบริการให้กลับมาทำงาน | **RTO (Recovery Time Objective)** · นับเดินหน้าหลังเกิดเหตุและต้องเผื่อเวลาให้ทัน MTD |
| ปริมาณข้อมูลย้อนหลังสูงสุดที่องค์กรยอมสูญเสียได้โดยวัดเป็นหน่วยเวลา | **RPO (Recovery Point Objective)** · นับย้อนกลับไปยังจุดสำรองข้อมูลล่าสุด |

</div>
<div data-keyword-category="shield" data-keyword-label="2.3 Awareness &amp; Social Engineering">
<h5>กลุ่ม 2.3 — Security Awareness &amp; Social Engineering (4 จุดเน้น)</h5>

| สถานการณ์ / จุดสังเกตในโจทย์ | แนวคิดที่ตรงและจุดแยกแยะตัวลวง |
|---|---|
| การชักจูงหรือหลอกลวงทางจิตวิทยาเพื่อเอาข้อมูลหรือให้เหยื่อกระทำการ | **Social Engineering** · ใช้จุดอ่อนทางจิตวิทยาของคน ไม่ใช่ช่องโหว่ซอฟต์แวร์เพียงอย่างเดียว |
| ฟิชชิงแบบเจาะจงที่พุ่งเป้าผู้บริหารระดับสูง (C-Level) หรือบุคคลสำคัญ | **Whaling** · ประเภทย่อยที่เจาะจงที่สุดของ Spear Phishing เมื่อเหยื่อคือ CEO/CFO |
| การหลอกลวงผ่านการโทรศัพท์หรือช่องทางเสียง | **Vishing (Voice Phishing)** · แยกจาก *Smishing* ซึ่งส่งผ่านข้อความ SMS |
| การสร้างเรื่องราวหรือบทบาทสมมุติขึ้นมาลวงให้เหยื่อไว้ใจและเปิดเผยข้อมูล | **Pretexting** · มักใช้ร่วมกับ Vishing หรือ Phishing เช่น แอบอ้างเป็น IT Support หรือ HR |

</div>
<div data-keyword-category="risk" data-keyword-label="2.4 Measurement &amp; Reporting">
<h5>กลุ่ม 2.4 — Measurement, KPI/KRI &amp; Reporting (4 จุดเน้น)</h5>

| สถานการณ์ / จุดสังเกตในโจทย์ | แนวคิดที่ตรงและจุดแยกแยะตัวลวง |
|---|---|
| สัญญาณเตือนภัยล่วงหน้าถึงแนวโน้มความเสี่ยงที่กำลังเพิ่มขึ้นหรือเปลี่ยนแปลง | **Key Risk Indicator (KRI)** · โฟกัสแนวโน้ม Risk Exposure ก่อนเหตุร้ายแรงเกิด |
| การวัดความก้าวหน้าเทียบกับเป้าหมายผลการดำเนินงานที่กำหนดไว้ | **Key Performance Indicator (KPI)** · โฟกัส Performance Target เช่น แพตช์ครบ ≥ 95% ใน 15 วัน |
| ตารางหรือเครื่องมือที่เปรียบเทียบผลงานจริง (Actual) กับเป้าหมาย (Target) | **Security Scorecard** · จุดเด่นคือเทียบ Actual vs. Target พร้อมสถานะชัดเจน |
| เอกสารทางการที่สรุปรายละเอียดเชิงลึก ข้อค้นพบ และข้อเสนอแนะเชิงบริหาร | **Cybersecurity Report** · สื่อสารข้อค้นพบและ Recommended Actions เสนอผู้บริหาร/บอร์ด |

</div>
</div>

### 6. แบบฝึกหัดทบทวนสถานการณ์จำลอง (Final Knowledge Check)

แบบฝึกทบทวนท้ายโดเมนแบ่งเป็น 2 ชุดที่มีบทบาทต่างกัน: ชุดแรก (**12 สถานการณ์หลัก**) ฝึกแยกแนวคิดเฉพาะจุดให้แม่นยำทีละข้อ ส่วนชุดที่สอง (**4 สถานการณ์บูรณาการ**) ฝึกเชื่อมโยงเหตุผลข้ามหลายวัตถุประสงค์พร้อมกัน — แบบฝึกเหล่านี้เป็นสื่อทบทวนเพื่อการเรียนรู้เท่านั้น ไม่ใช่ข้อสอบทางการของ ISC2 และผลคะแนนจากการฝึกไม่เป็นการคาดการณ์ผลสอบจริง

#### 6.1 ชุดสถานการณ์จำลองหลัก 12 กรณี (Domain 2 Core Review Scenarios)

อ่านโจทย์ภาษาอังกฤษทีละข้อแล้วเลือกคำตอบที่เหมาะสมที่สุดเพียง 1 ข้อ เพื่อรับคำอธิบายภาษาไทยทันที คะแนนสรุปอ้างอิงคำตอบครั้งแรกของแต่ละข้อ (สามารถกดทบทวนข้อที่ตอบผิดหรือเริ่มทำใหม่ได้ทุกเมื่อ)

<div data-reading-quiz="domain2-review" data-review-title="Domain 2 — Knowledge Review">
<div data-review-question="d2-s01-bc" data-review-correct="bc">
<p lang="en" data-review-stem>A company’s headquarters becomes temporarily unusable after an emergency flood. Management instructs staff to relocate immediately to an alternate work location so customer service continues without disruption. <strong>Which security governance concept best describes this action?</strong></p>
<p lang="th" data-review-stem-th hidden>สำนักงานใหญ่ของบริษัทไม่สามารถใช้งานได้ชั่วคราวหลังเกิดเหตุน้ำท่วมฉุกเฉิน ฝ่ายบริหารจึงสั่งการให้พนักงานย้ายไปยังสถานที่ทำงานสำรองทันทีเพื่อให้การบริการลูกค้าดำเนินต่อไปได้อย่างไม่หยุดชะงัก <strong>แนวคิดด้านการกำกับดูแลความมั่นคงปลอดภัยใดอธิบายการดำเนินการนี้ได้ดีที่สุด?</strong></p>
<ol type="A"><li data-review-option="dr" data-review-option-th="การกู้คืนจากภัยพิบัติ (DR)">Disaster Recovery (DR)</li><li data-review-option="bia" data-review-option-th="การวิเคราะห์ผลกระทบทางธุรกิจ (BIA)">Business Impact Analysis (BIA)</li><li data-review-option="bc" data-review-option-th="ความต่อเนื่องทางธุรกิจ (BC)">Business Continuity (BC)</li><li data-review-option="rto" data-review-option-th="เป้าหมายระยะเวลาการกู้คืน (RTO)">Recovery Time Objective (RTO)</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Business Continuity (BC)</strong></p><p lang="th" data-review-explanation>หัวใจของ Business Continuity (BC) คือการรักษาการดำเนินงานของกระบวนการธุรกิจที่สำคัญให้ดำเนินต่อไปได้ทั้งในระหว่างและหลังเกิดเหตุหยุดชะงัก โดยครอบคลุมทั้งคน กระบวนการ อาคารสถานที่ และคู่ค้า แตกต่างจาก DR ที่เน้นเฉพาะการกู้คืนระบบ IT และข้อมูล ส่วน BIA เป็นขั้นตอนวิเคราะห์ผลกระทบก่อนเกิดเหตุ ไม่ใช่การย้ายสถานที่ทำงานจริง</p></details>
</div>
<div data-review-question="d2-s02-rto" data-review-correct="rto">
<p lang="en" data-review-stem>A financial institution’s online transaction database suffers a severe outage. Executive leadership directs the IT recovery team to restore the database and resume service within a maximum of 2 hours after the incident. <strong>Which recovery metric does this 2-hour target represent?</strong></p>
<p lang="th" data-review-stem-th hidden>ฐานข้อมูลธุรกรรมออนไลน์ของสถาบันการเงินเกิดเหตุขัดข้องรุนแรง ผู้บริหารระดับสูงสั่งการให้ทีมกู้คืนด้าน IT กู้คืนฐานข้อมูลและกลับมาให้บริการภายในระยะเวลาสูงสุดไม่เกิน 2 ชั่วโมงหลังเกิดเหตุ <strong>ตัวชี้วัดการกู้คืนใดแทนเป้าหมายระยะเวลา 2 ชั่วโมงนี้?</strong></p>
<ol type="A"><li data-review-option="rto" data-review-option-th="เป้าหมายระยะเวลาการกู้คืน (RTO)">Recovery Time Objective (RTO)</li><li data-review-option="rpo" data-review-option-th="เป้าหมายจุดกู้คืนข้อมูล (RPO)">Recovery Point Objective (RPO)</li><li data-review-option="mtd" data-review-option-th="ระยะเวลาหยุดชะงักสูงสุดที่ยอมรับได้ (MTD)">Maximum Tolerable Downtime (MTD)</li><li data-review-option="mttr" data-review-option-th="ระยะเวลาเฉลี่ยในการตอบสนองเหตุการณ์ (MTTR)">Mean Time to Respond (MTTR)</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Recovery Time Objective (RTO)</strong></p><p lang="th" data-review-explanation>RTO คือเป้าหมายระยะเวลาสูงสุดสำหรับกู้คืนระบบ IT หรือบริการให้กลับมาทำงานหลังหยุดชะงัก โดยต้องเผื่อเวลาตรวจสอบและจัดการงานค้างให้ทัน MTD ด้วย คำถามจำคือ "ระบบหยุดได้นานที่สุดเท่าไร?" แตกต่างจาก RPO ที่มองย้อนหลังเรื่องข้อมูลที่ยอมสูญเสียได้ และ MTTR ซึ่งเป็นค่าเฉลี่ยเวลาตอบสนองเหตุการณ์ในอดีต</p></details>
</div>
<div data-review-question="d2-s03-rpo" data-review-correct="rpo">
<p lang="en" data-review-stem>A hospital’s data governance team specifies that if the electronic health record system fails, the organization can tolerate losing at most the last 15 minutes of recent transactions. Technical teams configure backups and data replication accordingly. <strong>Which metric corresponds to this 15-minute limit?</strong></p>
<p lang="th" data-review-stem-th hidden>ทีมกำกับดูแลข้อมูลของโรงพยาบาลกำหนดว่าหากระบบเวชระเบียนอิเล็กทรอนิกส์ล่ม องค์กรสามารถยอมรับการสูญเสียข้อมูลธุรกรรมล่าสุดย้อนหลังได้ไม่เกิน 15 นาที ทีมเทคนิคจึงตั้งค่าระบบสำรองข้อมูลและการทำสำเนาข้อมูลให้สอดคล้องกัน <strong>ตัวชี้วัดใดสอดคล้องกับขีดจำกัด 15 นาทีนี้?</strong></p>
<ol type="A"><li data-review-option="rto" data-review-option-th="เป้าหมายระยะเวลาการกู้คืน (RTO)">Recovery Time Objective (RTO)</li><li data-review-option="mttd" data-review-option-th="ระยะเวลาเฉลี่ยในการตรวจพบเหตุการณ์ (MTTD)">Mean Time to Detect (MTTD)</li><li data-review-option="wrt" data-review-option-th="ระยะเวลาการฟื้นฟูงานปฏิบัติการ (WRT)">Work Recovery Time (WRT)</li><li data-review-option="rpo" data-review-option-th="เป้าหมายจุดกู้คืนข้อมูล (RPO)">Recovery Point Objective (RPO)</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Recovery Point Objective (RPO)</strong></p><p lang="th" data-review-explanation>RPO คือปริมาณข้อมูลย้อนหลังสูงสุดที่องค์กรยอมรับว่าจะสูญเสียได้โดยวัดเป็นหน่วยเวลา คำถามจำคือ "ยอมเสียข้อมูลย้อนหลังได้นานแค่ไหน?" ในที่นี้ 15 นาทีหมายถึงจุดกู้คืนข้อมูล (Recovery Point) ต้องเก่าไม่เกิน 15 นาทีก่อนเกิดเหตุ แตกต่างจาก RTO และ WRT ซึ่งวัดเวลาการฟื้นฟูเดินหน้าหลังเกิดเหตุ</p></details>
</div>
<div data-review-question="d2-s04-risk-register" data-review-correct="risk-register">
<p lang="en" data-review-stem>A cybersecurity officer maintains a formal central document listing the organization’s assessed risks, including each threat, vulnerability, likelihood, impact, assigned Risk Owner, and treatment strategy. <strong>What is this document called?</strong></p>
<p lang="th" data-review-stem-th hidden>เจ้าหน้าที่ความมั่นคงปลอดภัยไซเบอร์จัดทำและดูแลเอกสารกลางอย่างเป็นทางการที่รวบรวมรายการความเสี่ยงที่ประเมินแล้วขององค์กร โดยระบุภัยคุกคาม ช่องโหว่ โอกาสเกิด ผลกระทบ ผู้รับผิดชอบความเสี่ยง (Risk Owner) และกลยุทธ์การจัดการของแต่ละรายการ <strong>เอกสารนี้เรียกว่าอะไร?</strong></p>
<ol type="A"><li data-review-option="risk-assessment" data-review-option-th="การประเมินความเสี่ยง (Risk Assessment)">Risk Assessment</li><li data-review-option="risk-register" data-review-option-th="ทะเบียนความเสี่ยง (Risk Register)">Risk Register</li><li data-review-option="bia" data-review-option-th="การวิเคราะห์ผลกระทบทางธุรกิจ (BIA)">Business Impact Analysis (BIA)</li><li data-review-option="grc-tool" data-review-option-th="เครื่องมือ GRC (GRC Tool)">GRC Tool</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Risk Register</strong></p><p lang="th" data-review-explanation>Risk Register คือเอกสารทะเบียนอย่างเป็นทางการที่รวบรวมรายการความเสี่ยงทั้งหมดที่องค์กรระบุได้ ใช้ติดตามสถานะ มอบหมายผู้รับผิดชอบความเสี่ยง (Risk Owner) และบันทึกแนวทางจัดการ แตกต่างจาก Risk Assessment ซึ่งเป็นกิจกรรมหรือกระบวนการประเมินความเสี่ยง และ GRC Tool ซึ่งเป็นแพลตฟอร์มซอฟต์แวร์สนับสนุน</p></details>
</div>
<div data-review-question="d2-s05-iso27001" data-review-correct="iso-27001">
<p lang="en" data-review-stem>An organization wants to establish, implement, maintain, and continually improve a formal Information Security Management System (ISMS) and pursue independent certification to assure financial-sector clients. <strong>Which international standard focuses on these ISMS requirements?</strong></p>
<p lang="th" data-review-stem-th hidden>องค์กรต้องการจัดตั้ง นำไปปฏิบัติ บำรุงรักษา และปรับปรุงระบบบริหารจัดการความมั่นคงปลอดภัยสารสนเทศ (ISMS) อย่างเป็นทางการและต่อเนื่อง รวมถึงขอรับการรับรองมาตรฐานจากผู้ตรวจประเมินอิสระเพื่อสร้างความเชื่อมั่นแก่ลูกค้ากลุ่มการเงิน <strong>มาตรฐานสากลใดมุ่งเน้นข้อกำหนดด้าน ISMS เหล่านี้?</strong></p>
<ol type="A"><li data-review-option="nist-csf" data-review-option-th="กรอบงานความมั่นคงปลอดภัยไซเบอร์ NIST (CSF)">NIST Cybersecurity Framework (CSF)</li><li data-review-option="cobit" data-review-option-th="COBIT">COBIT</li><li data-review-option="iso-27001" data-review-option-th="ISO/IEC 27001">ISO/IEC 27001</li><li data-review-option="nist-800-63" data-review-option-th="NIST SP 800-63">NIST SP 800-63</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>ISO/IEC 27001</strong></p><p lang="th" data-review-explanation>ISO/IEC 27001 เป็นมาตรฐานสากลที่กำหนดข้อกำหนดสำหรับการสร้าง นำไปปฏิบัติ บำรุงรักษา และปรับปรุงระบบบริหารจัดการความมั่นคงปลอดภัยสารสนเทศ (ISMS) อย่างต่อเนื่องและรองรับการรับรองมาตรฐาน ในขณะที่ NIST CSF เน้นการจัดการความเสี่ยงไซเบอร์ COBIT เน้นการกำกับดูแล IT ระดับองค์กร และ NIST SP 800-63 เน้นแนวทางการพิสูจน์ตัวตนดิจิทัล</p></details>
</div>
<div data-review-question="d2-s06-vishing" data-review-correct="vishing">
<p lang="en" data-review-stem>A customer service employee receives a phone call from someone claiming to be a senior IT Support engineer, warning that the employee’s account is being hacked and demanding their password and OTP immediately to lock the account. <strong>Which social engineering attack best describes this telephone-based deception?</strong></p>
<p lang="th" data-review-stem-th hidden>พนักงานบริการลูกค้าได้รับสายโทรศัพท์จากผู้ที่แอบอ้างว่าเป็นวิศวกรฝ่าย IT Support อาวุโส โดยเตือนว่าบัญชีของพนักงานกำลังถูกแฮกและเร่งรัดให้บอกรหัสผ่านและรหัส OTP ทันทีเพื่อล็อกบัญชี <strong>การโจมตีแบบวิศวกรรมสังคมใดอธิบายการหลอกลวงผ่านโทรศัพท์นี้ได้ดีที่สุด?</strong></p>
<ol type="A"><li data-review-option="vishing" data-review-option-th="Vishing (ฟิชชิงผ่านเสียง)">Vishing (Voice Phishing)</li><li data-review-option="smishing" data-review-option-th="Smishing (ฟิชชิงผ่าน SMS)">Smishing (SMS Phishing)</li><li data-review-option="whaling" data-review-option-th="การโจมตีแบบ Whaling">Whaling</li><li data-review-option="baiting" data-review-option-th="การโจมตีแบบ Baiting">Baiting</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Vishing (Voice Phishing)</strong></p><p lang="th" data-review-explanation>Vishing คือการหลอกลวงแบบวิศวกรรมสังคมที่ใช้เสียงหรือการโทรศัพท์เป็นช่องทางหลัก โดยมักแอบอ้างอำนาจ (Authority) สร้างความเร่งด่วน (Urgency) และใช้เรื่องแต่ง (Pretexting) เพื่อลวงเอาข้อมูลสำคัญ แตกต่างจาก Smishing ที่ใช้ข้อความ SMS, Whaling ที่พุ่งเป้าผู้บริหารระดับสูง และ Baiting ที่ใช้สื่อหรือข้อเสนอมาล่อใจ</p></details>
</div>
<div data-review-question="d2-s07-whaling" data-review-correct="whaling">
<p lang="en" data-review-stem>An attacker researches a company’s Chief Financial Officer (CFO) in depth and sends a carefully crafted email attempting to trick the CFO into approving an urgent international wire transfer. <strong>Which type of phishing attack does this scenario describe?</strong></p>
<p lang="th" data-review-stem-th hidden>ผู้โจมตีสืบค้นข้อมูลของประธานเจ้าหน้าที่ฝ่ายการเงิน (CFO) ของบริษัทอย่างละเอียด แล้วส่งอีเมลที่ออกแบบอย่างแนบเนียนเพื่อหลอกให้ CFO อนุมัติการโอนเงินระหว่างประเทศอย่างเร่งด่วน <strong>สถานการณ์นี้คือการโจมตีแบบฟิชชิงประเภทใด?</strong></p>
<ol type="A"><li data-review-option="bulk-phishing" data-review-option-th="การส่งฟิชชิงแบบหว่านวงกว้าง (Bulk Phishing)">Bulk Phishing</li><li data-review-option="smishing" data-review-option-th="การโจมตีแบบ Smishing">Smishing</li><li data-review-option="pretexting" data-review-option-th="การสร้างเรื่องแอบอ้าง (Pretexting)">Pretexting</li><li data-review-option="whaling" data-review-option-th="การโจมตีแบบ Whaling">Whaling</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Whaling</strong></p><p lang="th" data-review-explanation>Whaling เป็นประเภทย่อยที่เจาะจงที่สุดของ Spear Phishing โดยพุ่งเป้าไปยังบุคคลสำคัญหรือผู้บริหารระดับสูง (C-Level Executives เช่น CEO หรือ CFO) เพราะมีอำนาจอนุมัติการเงินและเข้าถึงข้อมูลความลับระดับสูง แตกต่างจาก Bulk Phishing ที่ส่งหว่านวงกว้าง Smishing ที่ใช้ SMS และ Pretexting ซึ่งเป็นเทคนิคสร้างบทบาทสมมุติ</p></details>
</div>
<div data-review-question="d2-s08-kri" data-review-correct="kri">
<p lang="en" data-review-stem>A risk management team observes that the number of privileged administrator accounts without MFA enabled has been rising steadily, signaling growing exposure to credential compromise before a breach occurs. <strong>How should the team classify this measure?</strong></p>
<p lang="th" data-review-stem-th hidden>ทีมบริหารความเสี่ยงสังเกตพบว่าจำนวนบัญชีผู้ดูแลระบบที่มีสิทธิพิเศษซึ่งยังไม่ได้เปิดใช้งาน MFA เพิ่มขึ้นอย่างต่อเนื่อง ซึ่งส่งสัญญาณถึงระดับการเปิดรับความเสี่ยงต่อการถูกยึดครองข้อมูลรับรองที่สูงขึ้นก่อนจะเกิดเหตุละเมิดจริง <strong>ทีมควรจัดตัววัดนี้เป็นตัวชี้วัดประเภทใด?</strong></p>
<ol type="A"><li data-review-option="kpi" data-review-option-th="ตัวชี้วัดผลการดำเนินงานหลัก (KPI)">Key Performance Indicator (KPI)</li><li data-review-option="kri" data-review-option-th="ตัวชี้วัดความเสี่ยงหลัก (KRI)">Key Risk Indicator (KRI)</li><li data-review-option="rpo" data-review-option-th="เป้าหมายจุดกู้คืนข้อมูล (RPO)">Recovery Point Objective (RPO)</li><li data-review-option="mttd" data-review-option-th="ระยะเวลาเฉลี่ยในการตรวจพบเหตุการณ์ (MTTD)">Mean Time to Detect (MTTD)</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Key Risk Indicator (KRI)</strong></p><p lang="th" data-review-explanation>KRI คือตัวชี้วัดที่ให้สัญญาณเตือนภัยล่วงหน้า (Early Warning Indicator) ว่าแนวโน้มความเสี่ยงขององค์กรกำลังเพิ่มสูงขึ้นหรือเปลี่ยนแปลงก่อนเกิดเหตุร้ายแรงจริง ในขณะที่ KPI วัดความก้าวหน้าเทียบเป้าหมายผลการดำเนินงาน และ MTTD วัดเวลาเฉลี่ยกว่าจะตรวจพบเหตุการณ์</p></details>
</div>
<div data-review-question="d2-s09-kpi" data-review-correct="kpi">
<p lang="en" data-review-stem>Security operations sets a target to patch at least 95% of systems with critical vulnerabilities within 15 days and tracks monthly progress against that goal. <strong>Which type of metric is being tracked?</strong></p>
<p lang="th" data-review-stem-th hidden>ฝ่ายปฏิบัติการความมั่นคงปลอดภัยตั้งเป้าหมายที่จะอัปเดตแพตช์อย่างน้อย 95% ของระบบที่มีช่องโหว่วิกฤตภายใน 15 วัน และติดตามความก้าวหน้ารายเดือนเทียบกับเป้าหมายดังกล่าว <strong>กำลังติดตามตัวชี้วัดประเภทใดอยู่?</strong></p>
<ol type="A"><li data-review-option="kpi" data-review-option-th="ตัวชี้วัดผลการดำเนินงานหลัก (KPI)">Key Performance Indicator (KPI)</li><li data-review-option="kri" data-review-option-th="ตัวชี้วัดความเสี่ยงหลัก (KRI)">Key Risk Indicator (KRI)</li><li data-review-option="mttr" data-review-option-th="ระยะเวลาเฉลี่ยในการตอบสนองเหตุการณ์ (MTTR)">Mean Time to Respond (MTTR)</li><li data-review-option="rto" data-review-option-th="เป้าหมายระยะเวลาการกู้คืน (RTO)">Recovery Time Objective (RTO)</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Key Performance Indicator (KPI)</strong></p><p lang="th" data-review-explanation>KPI วัดความก้าวหน้าไปสู่เป้าหมายการดำเนินงานที่กำหนดไว้อย่างชัดเจน ตอบคำถามว่า "เราดำเนินงานได้ตามเป้าหมายหรือไม่?" (ในที่นี้คือ ≥ 95% ภายใน 15 วัน) แตกต่างจาก KRI ที่เตือนภัยแนวโน้มความเสี่ยง และ MTTR ที่วัดเวลาตอบสนองเหตุการณ์เฉลี่ย</p></details>
</div>
<div data-review-question="d2-s10-scorecard" data-review-correct="scorecard">
<p lang="en" data-review-stem>During a quarterly review, the security lead presents a summary table comparing actual performance (91% patch rate) against a predefined target (95%) and labels the status as "Needs Improvement." <strong>Which communication tool is the security lead presenting?</strong></p>
<p lang="th" data-review-stem-th hidden>ในการทบทวนประจำไตรมาส หัวหน้าฝ่ายความมั่นคงปลอดภัยนำเสนอตารางสรุปเปรียบเทียบผลงานจริง (อัตราการแพตช์ 91%) กับเป้าหมายที่กำหนดไว้ล่วงหน้า (95%) พร้อมระบุสถานะว่า "Needs Improvement" <strong>หัวหน้าฝ่ายความมั่นคงปลอดภัยกำลังนำเสนอด้วยเครื่องมือสื่อสารประเภทใด?</strong></p>
<ol type="A"><li data-review-option="dashboard" data-review-option-th="แดชบอร์ดความมั่นคงปลอดภัย (Security Dashboard)">Security Dashboard</li><li data-review-option="risk-register" data-review-option-th="ทะเบียนความเสี่ยง (Risk Register)">Risk Register</li><li data-review-option="scorecard" data-review-option-th="สกอร์การ์ดความมั่นคงปลอดภัย (Security Scorecard)">Security Scorecard</li><li data-review-option="report" data-review-option-th="รายงานความมั่นคงปลอดภัยไซเบอร์ (Cybersecurity Report)">Cybersecurity Report</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Security Scorecard</strong></p><p lang="th" data-review-explanation>Security Scorecard ทำหน้าที่สรุปและเปรียบเทียบผลงานจริง (Actual) เทียบกับเป้าหมายที่กำหนดล่วงหน้า (Target) พร้อมแสดงสถานะ เช่น On Target หรือ Needs Improvement เพื่อให้ผู้บริหารเห็นช่องว่างได้ชัดเจน แตกต่างจาก Dashboard ที่เน้นภาพรวมแนวโน้มเชิงปฏิบัติการ และ Report ที่ให้รายละเอียดเชิงลึกพร้อมข้อเสนอแนะ</p></details>
</div>
<div data-review-question="d2-s11-dashboard" data-review-correct="dashboard">
<p lang="en" data-review-stem>A SOC Manager needs a visual screen showing current operational security status—combining incident trend graphs, patch-compliance charts, and risk-level indicators—to support rapid operational awareness. <strong>Which tool BEST meets this need?</strong></p>
<p lang="th" data-review-stem-th hidden>ผู้จัดการ SOC ต้องการหน้าจอแสดงภาพสถานะความมั่นคงปลอดภัยเชิงปฏิบัติการในปัจจุบัน โดยรวมกราฟแนวโน้มเหตุการณ์ แผนภูมิความสอดคล้องการแพตช์ และตัวบ่งชี้ระดับความเสี่ยง เพื่อช่วยให้รับรู้สถานการณ์ปฏิบัติการได้อย่างรวดเร็ว <strong>เครื่องมือใดตอบโจทย์ความต้องการนี้ได้ดีที่สุด?</strong></p>
<ol type="A"><li data-review-option="scorecard" data-review-option-th="สกอร์การ์ดความมั่นคงปลอดภัย (Security Scorecard)">Security Scorecard</li><li data-review-option="dashboard" data-review-option-th="แดชบอร์ดความมั่นคงปลอดภัย (Security Dashboard)">Security Dashboard</li><li data-review-option="report" data-review-option-th="รายงานความมั่นคงปลอดภัยไซเบอร์ (Cybersecurity Report)">Cybersecurity Report</li><li data-review-option="bcp" data-review-option-th="แผนความต่อเนื่องทางธุรกิจ (BCP)">Business Continuity Plan (BCP)</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Security Dashboard</strong></p><p lang="th" data-review-explanation>Security Dashboard เน้นการนำเสนอข้อมูลและตัวชี้วัดในรูปแบบภาพ (Visual Representation) เช่น กราฟ แผนภูมิแนวโน้ม และตัวบ่งชี้สถานะ ตามรอบอัปเดต Periodic หรือ Near Real-Time เพื่อให้ทีมมองเห็นภาพรวมสถานการณ์ปัจจุบันได้รวดเร็ว แตกต่างจาก Scorecard ที่เน้นเทียบเป้า และ Report ที่เน้นการสื่อสารเชิงลึก</p></details>
</div>
<div data-review-question="d2-s12-report" data-review-correct="report">
<p lang="en" data-review-stem>Senior executives and the Board of Directors request a formal document providing comprehensive details on annual security incidents, compliance audit findings, control effectiveness, risk trends, and strategic recommended actions to guide next year’s budget. <strong>Which communication format best fulfills this need?</strong></p>
<p lang="th" data-review-stem-th hidden>ผู้บริหารระดับสูงและคณะกรรมการบริษัทขอเอกสารทางการที่ให้รายละเอียดอย่างครอบคลุมเกี่ยวกับเหตุการณ์ความมั่นคงปลอดภัยประจำปี ผลการตรวจประเมินความสอดคล้อง ประสิทธิผลของการควบคุม แนวโน้มความเสี่ยง และข้อเสนอแนะเชิงกลยุทธ์เพื่อประกอบการจัดสรรงบประมาณปีถัดไป <strong>รูปแบบการสื่อสารใดตอบโจทย์ความต้องการนี้ได้ดีที่สุด?</strong></p>
<ol type="A"><li data-review-option="dashboard" data-review-option-th="แดชบอร์ดความมั่นคงปลอดภัย (Security Dashboard)">Security Dashboard</li><li data-review-option="scorecard" data-review-option-th="สกอร์การ์ดความมั่นคงปลอดภัย (Security Scorecard)">Security Scorecard</li><li data-review-option="risk-register" data-review-option-th="ทะเบียนความเสี่ยง (Risk Register)">Risk Register</li><li data-review-option="report" data-review-option-th="รายงานความมั่นคงปลอดภัยไซเบอร์ (Cybersecurity Report)">Cybersecurity Report</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Cybersecurity Report</strong></p><p lang="th" data-review-explanation>Cybersecurity Report คือเอกสารทางการที่สื่อสารรายละเอียดเชิงลึก (Detailed Communication) ครอบคลุมเหตุการณ์ความปลอดภัย ผลการตรวจสอบความสอดคล้อง ประสิทธิผลของการควบคุม แนวโน้มความเสี่ยง และข้อเสนอแนะเชิงกลยุทธ์ (Recommended Actions) เพื่อสนับสนุนการตัดสินใจและงบประมาณของผู้บริหารระดับสูงและบอร์ด</p></details>
</div>
</div>

#### 6.2 แบบฝึกบูรณาการข้ามวัตถุประสงค์ (Cross-Objective Synthesis Check)

ชุดนี้ใช้กรณีสมมุติ (รวมถึงบริบทของ **Meridian Logistics**) เพื่อทดสอบการเชื่อมโยง 2 แนวคิดข้ามวัตถุประสงค์ของ Domain 2 พร้อมกันในสถานการณ์เดียว — แยกบทบาทจาก 12 สถานการณ์หลักข้างต้น และไม่กระทบระบบ Quiz หลัก

<div data-reading-quiz="domain2-synthesis" data-review-title="Domain 2 — Synthesis Check">
<div data-review-question="d2-syn-1" data-review-correct="risk-owner-bia">
<p lang="en" data-review-stem>During the fictional Meridian Logistics recovery planning review, the Chief Operations Officer formally accepts accountability for supply-chain outage risks, while planners analyze which shipping workflows are mission-critical and determine their Maximum Tolerable Downtime (MTD) before setting backup schedules. <strong>Which cross-objective pair of Domain 2 concepts matches the executive’s accountability role and the planning analysis?</strong></p>
<p lang="th" data-review-stem-th hidden>ในการทบทวนแผนการกู้คืนของกรณีสมมุติ Meridian Logistics ประธานเจ้าหน้าที่ฝ่ายปฏิบัติการ (COO) รับผิดชอบอย่างเป็นทางการต่อความเสี่ยงการหยุดชะงักของห่วงโซ่อุปทาน ขณะที่ทีมวางแผนวิเคราะห์ว่าขั้นตอนการจัดส่งใดมีความสำคัญระดับวิกฤตและกำหนดระยะเวลาหยุดชะงักสูงสุดที่ยอมรับได้ (MTD) ก่อนวางตารางสำรองข้อมูล <strong>คู่แนวคิดข้ามวัตถุประสงค์ของ Domain 2 คู่ใดตรงกับบทบาทความรับผิดชอบของผู้บริหารและการวิเคราะห์เพื่อวางแผนดังกล่าว?</strong></p>
<ol type="A"><li data-review-option="grc-tool-drp" data-review-option-th="เครื่องมือ GRC (GRC Tool) และแผนการกู้คืนจากภัยพิบัติ (DRP)">GRC Tool and Disaster Recovery Plan (DRP)</li><li data-review-option="risk-owner-bia" data-review-option-th="ผู้รับผิดชอบความเสี่ยง (Risk Owner) และการวิเคราะห์ผลกระทบทางธุรกิจ (BIA)">Risk Owner and Business Impact Analysis (BIA)</li><li data-review-option="risk-assessment-bcp" data-review-option-th="การประเมินความเสี่ยง (Risk Assessment) และแผนความต่อเนื่องทางธุรกิจ (BCP)">Risk Assessment and Business Continuity Plan (BCP)</li><li data-review-option="compliance-failover" data-review-option-th="การปฏิบัติตามข้อกำหนด (Compliance) และการสลับไปยังระบบสำรอง (Failover)">Compliance and Failover</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Risk Owner and Business Impact Analysis (BIA)</strong></p><p lang="th" data-review-explanation>เชื่อมโยง Objective 2.1 และ 2.2 เข้าด้วยกัน — ผู้บริหารที่รับผิดชอบและมีอำนาจตัดสินใจต่อความเสี่ยงด้านห่วงโซ่อุปทานคือ Risk Owner (2.1) ส่วนการวิเคราะห์กระบวนการวิกฤตและกำหนดเพดาน Maximum Tolerable Downtime (MTD) ก่อนวางแผนสำรองคือ Business Impact Analysis หรือ BIA (2.2) ซึ่งแตกต่างจาก DRP/BCP ที่เป็นเอกสารแผนปฏิบัติการ และ GRC Tool ที่เป็นเพียงซอฟต์แวร์สนับสนุน</p></details>
</div>
<div data-review-question="d2-syn-2" data-review-correct="culture-failback">
<p lang="en" data-review-stem>In the fictional Meridian Logistics ransomware incident, a dispatcher immediately reports a suspicious IT-impersonation phone call without fear of punishment, helping limit the blast radius while IT executes technical restoration from offline immutable backups and verifies clean system integrity before switching traffic back to the primary site. <strong>Which cross-objective combination is illustrated by the dispatcher’s reporting environment and IT’s controlled return to the primary site?</strong></p>
<p lang="th" data-review-stem-th hidden>ในเหตุการณ์ Ransomware ของกรณีสมมุติ Meridian Logistics เจ้าหน้าที่ประสานงานขนส่งรีบแจ้งสายโทรศัพท์ต้องสงสัยที่แอบอ้างเป็นฝ่าย IT ทันทีโดยไม่กลัวถูกลงโทษ ซึ่งช่วยจำกัดขอบเขตความเสียหาย ขณะที่ฝ่าย IT ดำเนินการกู้คืนระบบทางเทคนิคจากชุดสำรองแบบออฟไลน์ที่ไม่สามารถแก้ไขได้ (Immutable Backup) และตรวจสอบความสะอาดสมบูรณ์ของระบบก่อนสลับทราฟฟิกกลับสู่ศูนย์หลัก <strong>คู่แนวคิดข้ามวัตถุประสงค์ใดสะท้อนสภาพแวดล้อมการรายงานของเจ้าหน้าที่และการสลับกลับสู่ศูนย์หลักอย่างมีการควบคุมของฝ่าย IT?</strong></p>
<ol type="A"><li data-review-option="awareness-bcp" data-review-option-th="ความตระหนักรู้รายบุคคล (Individual Awareness) และแผนความต่อเนื่องทางธุรกิจ (BCP)">Individual Awareness and Business Continuity Plan (BCP)</li><li data-review-option="punitive-failover" data-review-option-th="การฝึกอบรมความตระหนักรู้ (Security Awareness Training) และการสลับไปยังระบบสำรอง (DR Failover)">Security Awareness Training and DR Failover</li><li data-review-option="training-rpo" data-review-option-th="การฝึกอบรมตามบทบาทหน้าที่ (Role-Based Training) และเป้าหมายจุดกู้คืนข้อมูล (RPO)">Role-Based Training and Recovery Point Objective (RPO)</li><li data-review-option="culture-failback" data-review-option-th="วัฒนธรรมความมั่นคงปลอดภัยที่ไม่กล่าวโทษ (Blameless Security Culture) และการสลับกลับสู่ระบบหลัก (DR Failback)">Blameless Security Culture and DR Failback</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Blameless Security Culture and DR Failback</strong></p><p lang="th" data-review-explanation>เชื่อมโยง Objective 2.3 และ 2.2 เข้าด้วยกัน — สภาพแวดล้อมที่พนักงานกล้าแจ้งสายหลอกลวงทันทีโดยไม่กลัวถูกตำหนิคือ Blameless Security Culture (2.3) ส่วนการตรวจสอบความสะอาดและความสมบูรณ์ของระบบหลังฟื้นฟูจาก Immutable Backup ก่อนสลับกลับสู่ศูนย์หลักอย่างปลอดภัยคือขั้นตอน Failback ใน Disaster Recovery (2.2) แตกต่างจาก Failover ซึ่งเป็นการสลับไปยังระบบสำรองขณะเกิดเหตุ ส่วน Awareness Training หรือ Individual Awareness อธิบายได้เพียงความรู้ของบุคคล ไม่ได้อธิบายว่าทำไมพนักงานจึงกล้ารายงานโดยไม่กลัวถูกลงโทษ และ RPO เป็นเป้าหมายด้านข้อมูล ไม่ใช่ขั้นตอนการสลับกลับ</p></details>
</div>
<div data-review-question="d2-syn-3" data-review-correct="origin-mfa-dual-metric">
<p lang="en" data-review-stem>After deploying FIDO2 passkeys that cryptographically bind login responses to the legitimate website domain, a company notices that employee-submitted phishing reports doubled in the following quarter. <strong>Which authentication property protects against lookalike login sites, and why must analysts interpret the doubled report count cautiously?</strong></p>
<p lang="th" data-review-stem-th hidden>หลังจากนำ FIDO2 Passkeys ซึ่งผูกการตอบสนองการเข้าสู่ระบบเข้ากับโดเมนเว็บไซต์จริงด้วยการเข้ารหัสมาใช้งาน บริษัทสังเกตพบว่าจำนวนรายงานฟิชชิงที่พนักงานส่งเข้ามาเพิ่มขึ้นเป็นสองเท่าในไตรมาสถัดมา <strong>คุณสมบัติการพิสูจน์ตัวตนใดช่วยป้องกันเว็บล็อกอินปลอมที่เลียนแบบหน้าตา และเหตุใดนักวิเคราะห์จึงต้องตีความจำนวนรายงานที่เพิ่มขึ้นสองเท่านี้ด้วยความระมัดระวัง?</strong></p>
<ol type="A"><li data-review-option="origin-mfa-dual-metric" data-review-option-th="การพิสูจน์ตัวตนที่ผูกกับโดเมนต้นทาง (Origin-Bound Authentication); รายงานที่เพิ่มขึ้นอาจสะท้อนการรายงานที่ดีขึ้น ไม่ใช่เพียงการโจมตีที่มากขึ้น">Origin-bound authentication; the rise may reflect better reporting, not only more attacks</li><li data-review-option="sms-otp-kpi" data-review-option-th="รหัส OTP แบบอิงเวลา (TOTP); รายงานที่เพิ่มขึ้นน่าจะเกิดจากพนักงานรายงานอีเมลปกติมากเกินไปหลังการอบรม">Time-based OTP codes; the rise most likely means staff now over-report harmless email</li><li data-review-option="password-masking-kri" data-review-option-th="การอนุมัติผ่าน Push Notification; รายงานที่เพิ่มขึ้นบ่งชี้ว่าปริมาณการโจมตีเพิ่มขึ้นราวสองเท่า">Push-notification approval; the rise indicates attack volume roughly doubled</li><li data-review-option="single-factor-mttd" data-review-option-th="รหัสผ่านแบบ Passphrase ที่ยาวขึ้น; รายงานที่เพิ่มขึ้นควรอ่านเป็น KRI ว่าความเสี่ยงสูงขึ้น">Longer passphrases; the rise should be read as a KRI showing higher risk</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Origin-bound authentication; the rise may reflect better reporting, not only more attacks</strong></p><p lang="th" data-review-explanation>เชื่อมโยง Objective 2.3 และ 2.4 เข้าด้วยกัน — FIDO2/Passkeys ใช้การผูกตัวตนกับโดเมนต้นทาง (Origin-Bound Authentication, 2.3) จึงป้องกันเว็บฟิชชิงปลอมเลียนแบบได้ดี ส่วนจำนวนรายงานอีเมลฟิชชิงที่เพิ่มขึ้นต้องตีความด้วยความระมัดระวัง (2.4) เพราะอาจเกิดจากพนักงานตื่นตัวและรายงานเก่งขึ้น หรืออาจเกิดจากปริมาณการโจมตีจริงที่สูงขึ้น ไม่สามารถสรุปทางเดียวโดยไม่ดูบริบทประกอบ ส่วน TOTP, Push Approval และ Passphrase ไม่ได้ผูกกับโดเมน ผู้ใช้จึงยังถูกหลอกให้กรอกหรือกดอนุมัติบนเว็บปลอมได้ และการสรุปว่าพนักงานรายงานเกินจริง การโจมตีเพิ่มเป็นสองเท่า หรือความเสี่ยงสูงขึ้น ล้วนเป็นการตีความทางเดียวจากตัวเลขเดียว</p></details>
</div>
<div data-review-question="d2-syn-4" data-review-correct="scorecard-cobit">
<p lang="en" data-review-stem>A quarterly summary table reveals that actual third-party vendor audit completion is 78% against a 95% target ("Needs Improvement"). Senior leadership uses this gap to realign IT oversight policies with business objectives under an enterprise IT governance framework and allocate budget for remediation. <strong>Which cross-objective pair connects the benchmark comparison tool with the enterprise IT governance framework?</strong></p>
<p lang="th" data-review-stem-th hidden>ตารางสรุปประจำไตรมาสแสดงให้เห็นว่าอัตราการตรวจประเมินคู่ค้าภายนอกที่ทำได้จริงอยู่ที่ 78% เทียบกับเป้าหมาย 95% ("Needs Improvement") ผู้บริหารระดับสูงใช้ช่องว่างนี้เพื่อปรับนโยบายการกำกับดูแล IT ให้สอดคล้องกับเป้าหมายทางธุรกิจภายใต้กรอบการกำกับดูแล IT ระดับองค์กร และจัดสรรงบประมาณเพื่อแก้ไข <strong>คู่แนวคิดข้ามวัตถุประสงค์ใดเชื่อมโยงเครื่องมือเปรียบเทียบตามเกณฑ์เป้าหมายกับกรอบการกำกับดูแล IT ระดับองค์กร?</strong></p>
<ol type="A"><li data-review-option="dashboard-iso27001" data-review-option-th="แดชบอร์ดความมั่นคงปลอดภัย (Security Dashboard) และ ISO/IEC 27001">Security Dashboard and ISO/IEC 27001</li><li data-review-option="kri-bia" data-review-option-th="ตัวชี้วัดความเสี่ยงหลัก (KRI) และการวิเคราะห์ผลกระทบทางธุรกิจ (BIA)">Key Risk Indicator (KRI) and Business Impact Analysis (BIA)</li><li data-review-option="scorecard-cobit" data-review-option-th="สกอร์การ์ดความมั่นคงปลอดภัย (Security Scorecard) และ COBIT">Security Scorecard and COBIT</li><li data-review-option="report-vishing" data-review-option-th="ตัวชี้วัดผลการดำเนินงานหลัก (KPI) และ ISO/IEC 27002">Key Performance Indicator (KPI) and ISO/IEC 27002</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Security Scorecard and COBIT</strong></p><p lang="th" data-review-explanation>เชื่อมโยง Objective 2.4 และ 2.1 เข้าด้วยกัน — ตารางที่เปรียบเทียบผลงานจริง (78%) กับเป้าหมายที่กำหนดล่วงหน้า (95%) พร้อมระบุสถานะคือ Security Scorecard (2.4) ส่วนกรอบมาตรฐานที่เน้นการกำกับดูแลและจัดแนว IT ระดับองค์กรให้สอดคล้องเป้าหมายธุรกิจคือ COBIT (2.1) ซึ่งต่างจาก Dashboard ที่เน้นภาพรวมเชิงปฏิบัติการ และ ISO/IEC 27001 ที่เน้นข้อกำหนดระบบ ISMS ส่วน KPI คือตัวเลขที่ถูกวัด (78%) ไม่ใช่เครื่องมือนำเสนอการเทียบเป้า และ ISO/IEC 27002 เป็นแนวทางมาตรการควบคุม ไม่ใช่กรอบการกำกับดูแล IT ระดับองค์กร ขณะที่ KRI กับ BIA ไม่ได้ทำหน้าที่เปรียบเทียบผลงานจริงกับเป้า</p></details>
</div>
</div>

</section>