<p class="reading-lead">Domain 2: Security Governance (น้ำหนักข้อสอบ 17.3% ตามโครงสร้าง ISC2 CC 2026) พาคุณทำความเข้าใจว่าองค์กรกำกับดูแลความมั่นคงปลอดภัยอย่างเป็นระบบได้อย่างไร ตั้งแต่การวางกรอบ <strong>Governance, Risk, and Compliance (GRC)</strong>, การออกแบบความต่อเนื่องทางธุรกิจและการกู้คืนระบบ (<strong>BC / DR</strong>), การสร้างวัฒนธรรมและภูมิคุ้มกันด้านบุคลากร (<strong>Security Awareness &amp; Culture</strong>), ไปจนถึงการวัดผลและรายงานต่อผู้บริหาร (<strong>Metrics, KPI/KRI &amp; Reporting</strong>)</p>

<section class="reading-objective-section reading-structured-objective" id="obj-2-1">

## Objective 2.1: Plan Governance, Risk, and Compliance (GRC)

ความมั่นคงปลอดภัยไซเบอร์ไม่ได้แยกตัวอยู่แค่ในห้องเซิร์ฟเวอร์ แต่ต้องเดินไปในทิศทางเดียวกับเป้าหมายของธุรกิจ บทนี้จะพาเห็นภาพว่า **GRC** เชื่อมการตัดสินใจของผู้บริหาร การจัดการความเสี่ยง การปฏิบัติตามข้อกำหนด กรอบมาตรฐาน เครื่องมือส่วนกลาง และ Risk Register เข้าด้วยกันอย่างเป็นระบบได้อย่างไร

<div id="topic-2-1-grc-foundations" class="reading-topic-anchor"></div>

### 2.1.1 GRC Foundations: 3 Pillars Defined

**GRC (Governance, Risk, and Compliance)** คือแนวทางแบบบูรณาการที่มีโครงสร้างและประสานงานกัน (**Structured and Coordinated Approach**) เพื่อบริหารความต้องการด้าน Cybersecurity และธุรกิจร่วมกัน แทนที่แต่ละฝ่ายจะต่างคนต่างกำหนดมาตรฐานของตนเอง

หลักคิดสำคัญที่ต้องจับให้ได้ตั้งแต่แรกคือ **Governance, Risk Management และ Compliance ไม่ใช่ขั้นตอนแบบเส้นตรง 1 → 2 → 3** ที่ต้องรอให้ส่วนหนึ่งเสร็จก่อนอีกส่วนจึงเริ่มได้ ทั้งสามเสาหลักเป็นหน้าที่ที่ทำงานประสานและเกื้อหนุนกันอย่างต่อเนื่องเพื่อสนับสนุน **Business Objectives** และ **Organizational Resilience**

<figure class="re-figure">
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

<figure class="re-figure">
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

<figure class="re-figure">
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

<figure class="re-figure">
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

<figure class="re-figure">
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

ไม่มีระบบใดหรือสถานที่ใดที่ทำงานได้โดยไม่เคยขัดข้องเลย แนวคิด **Redundancy (ความซ้ำซ้อนและทรัพยากรสำรอง)** จึงช่วยให้องค์กรลดการพึ่งพาจุดล้มเหลวเดียว (Single Point of Failure) และเชื่อมต่อเข้ากับ **Business Continuity (BC)** และ **Disaster Recovery (DR)** เพื่อให้ธุรกิจดำเนินต่อได้และกู้คืนระบบ IT กลับมาได้ทันเวลา

<div id="topic-2-2-bc-foundations" class="reading-topic-anchor"></div>

### 2.2.1 Business Continuity (BC) Foundations

**Business Continuity (BC)** คือความสามารถขององค์กรในการ **ดำเนินกิจกรรมและบริการทางธุรกิจที่สำคัญต่อไปได้ทั้งในระหว่างและหลังเกิดเหตุหยุดชะงัก (Disruption)** คำจำที่ตรงประเด็นที่สุดสำหรับข้อสอบคือ **"Keep the business running"**

สิ่งสำคัญที่ต้องแยกให้ออกคือ **BC ไม่ได้จำกัดอยู่แค่เรื่อง IT** แต่ครอบคลุมภาพรวมทั้งองค์กร ได้แก่ **บุคลากร (People), กระบวนการทำงาน (Processes), อาคารสถานที่ (Facilities), คู่ค้าและห่วงโซ่อุปทาน (Suppliers) และเทคโนโลยี (Technology)** เช่น เมื่อสำนักงานหลักเข้าใช้งานไม่ได้ องค์กรจัดให้พนักงานทำงานจากสถานที่สำรองเพื่อให้บริการลูกค้าต่อได้ นั่นคือแก่นของ Business Continuity

เหตุหยุดชะงัก (Disruptions) 8 รูปแบบหลักที่องค์กรต้องวางแผนรับมือ ได้แก่:

<ul class="re-rows">
<li><strong>ด้านภัยธรรมชาติและสถานที่:</strong> <strong>Natural Disasters</strong> (อุทกภัย วาตภัย แผ่นดินไหว เพลิงไหม้) และ <strong>Loss of Facilities</strong> (อาคารสำนักงานหรือดาต้าเซ็นเตอร์เข้าใช้งานไม่ได้)</li>
<li><strong>ด้านโครงสร้างพื้นฐานและอุปกรณ์:</strong> <strong>Power Outages</strong> (ไฟฟ้าหลักดับหรือระบบจ่ายไฟล้มเหลว), <strong>Equipment Failures</strong> (ฮาร์ดแวร์หลักหรือสตอเรจเสียหาย) และ <strong>Network Outages</strong> (โครงข่ายสื่อสารหรืออินเทอร์เน็ตล่ม)</li>
<li><strong>ด้านภัยไซเบอร์ บุคลากร และภายนอก:</strong> <strong>Cyberattacks</strong> (Ransomware, DDoS, การบุกรุกระบบ), <strong>Pandemics</strong> (โรคระบาดที่ทำให้บุคลากรไม่สามารถมาปฏิบัติงานได้ตามปกติ) และ <strong>Supply-Chain Disruptions</strong> (ผู้ให้บริการหรือซัพพลายเออร์สำคัญหยุดชะงักกะทันหัน)</li>
</ul>

<div id="topic-2-2-bcp-components" class="reading-topic-anchor"></div>

### 2.2.2 The Business Continuity Plan (BCP)

หาก **BC** คือ "ความสามารถ" ขององค์กรในการดำเนินธุรกิจต่อเนื่อง **Business Continuity Plan (BCP)** ก็คือ **"เอกสารแผนปฏิบัติการ"** ที่ระบุไว้อย่างชัดเจนเป็นลายลักษณ์อักษรว่าองค์กรจะรักษา **Critical Operations** (งานสำคัญยิ่งยวด) ต่อไปได้อย่างไรเมื่อเกิดวิกฤต โดย BCP ที่สมบูรณ์มักครอบคลุมองค์ประกอบ 8 ประการ:

<ul class="re-rows">
<li><strong>Critical Business Processes:</strong> ระบุชัดเจนว่ากระบวนการธุรกิจใดห้ามหยุดนาน (เช่น การชำระเงิน การดูแลผู้ป่วยฉุกเฉิน หรือการบริการลูกค้าหลัก)</li>
<li><strong>Roles and Responsibilities:</strong> กำหนดสายการบังคับบัญชาและหน้าที่ความรับผิดชอบของแต่ละคนในทีมบริหารความต่อเนื่อง</li>
<li><strong>Communication Procedures:</strong> ขั้นตอนและช่องทางการสื่อสารฉุกเฉินกับพนักงาน ผู้บริหาร ลูกค้า คู่ค้า และหน่วยงานกำกับดูแล</li>
<li><strong>Alternate Work Locations:</strong> แผนย้ายไปทำงานที่สำนักงานสำรอง หรือเปลี่ยนไปทำงานทางไกล (Remote Work) เมื่ออาคารหลักใช้ไม่ได้</li>
<li><strong>Backup Personnel:</strong> รายชื่อบุคลากรตัวแทนที่ผ่านการฝึกและสามารถปฏิบัติหน้าที่แทนได้ทันทีหากผู้รับผิดชอบหลักไม่พร้อม</li>
<li><strong>Alternate Suppliers:</strong> รายชื่อผู้จัดหาสินค้า วัตถุดิบ หรือผู้ให้บริการสำรอง (เช่น ISP หรือผู้จำหน่ายอะไหล่สำรอง) ที่มีข้อตกลงล่วงหน้า</li>
<li><strong>Essential Technology &amp; Systems:</strong> รายการระบบและเครื่องมือขั้นต่ำที่จำเป็นต่อการขับเคลื่อนงานสำคัญระหว่างภาวะฉุกเฉิน</li>
<li><strong>Recovery Priorities:</strong> ลำดับความสำคัญว่ากระบวนการใดต้องกลับมาให้บริการก่อน-หลัง ตามความเร่งด่วนทางธุรกิจ</li>
</ul>

<div id="topic-2-2-bia" class="reading-topic-anchor"></div>

### 2.2.3 Business Impact Analysis (BIA)

ก่อนจะเขียนแผน BCP หรือเลือกซื้อศูนย์สำรองราคาแพง องค์กรต้องตอบคำถามพื้นฐานให้ได้ก่อนว่า *"งานไหนสำคัญที่สุด และถ้างานนั้นหยุดไป 1 ชั่วโมงหรือ 1 วัน จะเสียหายแค่ไหน?"* กระบวนการที่ตอบคำถามนี้คือ **Business Impact Analysis (BIA)**

**BIA** ทำหน้าที่เป็น **สะพานเชื่อม (Bridge)** ระหว่างความต้องการของฝั่งธุรกิจ (Business Needs) กับเป้าหมายการกู้คืนของฝั่งเทคโนโลยี (IT Recovery Requirements) โดยผลลัพธ์จาก BIA จะให้ข้อมูลสำคัญ 4 ด้าน:

<ul class="re-rows">
<li><strong>Critical Business Functions:</strong> ระบุฟังก์ชันงานหลักและทรัพยากรที่งานนั้นต้องพึ่งพา (Dependencies)</li>
<li><strong>Business Impact Assessment:</strong> ประเมินผลกระทบทั้งเชิงการเงิน การดำเนินงาน กฎหมาย/ข้อบังคับ และชื่อเสียง หากกระบวนการนั้นหยุดชะงัก</li>
<li><strong>Maximum Tolerable Downtime (MTD):</strong> กำหนดระยะเวลาหยุดชะงักรวมสูงสุดที่ธุรกิจสามารถทนรับได้ก่อนจะเกิดผลกระทบเกินระดับที่องค์กรยอมรับ</li>
<li><strong>Recovery Priorities:</strong> จัดลำดับความสำคัญในการฟื้นฟูงาน เพื่อส่งต่อเป็นข้อมูลตั้งต้นให้ทีม IT วางเป้าหมายการกู้คืน (RTO และ RPO)</li>
</ul>

#### ความสัมพันธ์ระหว่าง RTO กับเพดาน MTD

หลักคิดสำคัญที่ต้องเข้าใจคือ **RTO ≤ MTD** โดย **MTD** ทำหน้าที่เป็นเพดานบนสุด (Upper Bound Ceiling) ของระยะเวลาหยุดชะงักที่ธุรกิจยอมรับได้ ดังนั้น **RTO** (เป้าหมายเวลาที่ฝ่าย IT กู้คืนระบบให้พร้อมใช้งาน) จะต้องอยู่ภายใน MTD และเหลือเวลาส่วนหนึ่งไว้ให้ทีมงานตรวจสอบข้อมูลและจัดการรายการค้างก่อนเปิดบริการจริง หากวางแผนให้ **RTO &gt; MTD** ธุรกิจอาจได้รับผลกระทบเกินระดับที่ยอมรับได้ก่อนที่ระบบ IT จะกลับมาพร้อมใช้งาน *(อย่างไรก็ตาม การหยุดชะงักจริงเกิน MTD ไม่ได้แปลว่าองค์กรจะล่มสลายอย่างหลีกเลี่ยงไม่ได้ทุกกรณี แต่สะท้อนว่าผลกระทบเกินขีดความทนทานที่วางไว้และต้องทบทวนแผน)*

ทั้งนี้ BIA ชี้แนะลำดับความสำคัญและเพดานเวลา แต่ **MTD ไม่ใช่สูตรคำนวณตรงสำหรับทั้ง RTO และ RPO** เพราะค่า **RPO** ยังขึ้นอยู่กับอัตราการเปลี่ยนแปลงข้อมูลและสถาปัตยกรรมการสำรองข้อมูลด้วย และในข้อสอบอย่าสับสนระหว่าง **BIA** (วิเคราะห์ความสำคัญของงานและผลกระทบจากการหยุดชะงัก) กับ **Risk Assessment** (วิเคราะห์ภัยคุกคาม ช่องโหว่ และโอกาสเกิดเหตุ)

<div id="topic-2-2-dr-it-scope" class="reading-topic-anchor"></div>

### 2.2.4 Disaster Recovery (DR) &amp; IT Scope

**Disaster Recovery (DR)** คือชุดของนโยบาย เครื่องมือทางเทคนิค และขั้นตอนปฏิบัติที่ออกแบบมาเพื่อ **กู้คืนโครงสร้างพื้นฐาน IT, ระบบคอมพิวเตอร์, แอปพลิเคชัน, เครือข่าย และข้อมูล (IT Infrastructure, Systems, and Data)** หลังเกิดภัยพิบัติหรือเหตุรบกวนร้ายแรง

DR แตกต่างจาก BC ตรงที่ **DR มุ่งเน้นฝั่งเทคโนโลยีสารสนเทศโดยเฉพาะ (IT-Focused Recovery)** โดยมีจุดมุ่งหมายและคุณค่าสำคัญต่อองค์กรดังนี้:

<ul class="re-rows">
<li><strong>Minimize Downtime &amp; Ensure Rapid Recovery:</strong> ลดระยะเวลาที่ระบบ IT หยุดชะงักและกู้คืนงาน IT สำคัญกลับมาให้เร็วและปลอดภัยที่สุด</li>
<li><strong>Protect Data Integrity &amp; Prevent Loss:</strong> ป้องกันการสูญหายของข้อมูลและทำให้มั่นใจว่าข้อมูลที่กู้กลับมายังถูกต้องสมบูรณ์ ณ จุดเวลาที่เหมาะสม</li>
<li><strong>Support Business Continuity:</strong> สนับสนุนให้แผนความต่อเนื่องทางธุรกิจ (BCP) เดินหน้าได้จริง เพราะธุรกิจยุคใหม่พึ่งพาระบบ IT ในการให้บริการ</li>
<li><strong>Reduce Financial Losses &amp; Enhance Customer Trust:</strong> ลดความเสียหายทางรายได้ที่เกิดจากระบบล่มและรักษาความเชื่อมั่นของลูกค้าผ่านบริการที่เชื่อถือได้</li>
<li><strong>Support Compliance:</strong> ช่วยสนับสนุนการปฏิบัติตามข้อกำหนดที่เกี่ยวข้องกับการคุ้มครองและกู้คืนข้อมูลสำคัญ เช่น บริบทของ GDPR หรือ HIPAA <em>(ทั้งนี้ กฎหมายแต่ละฉบับมีเงื่อนไขต่างกัน จึงไม่ควรตีความว่าแผน DR รูปแบบเดียวเป็นข้อบังคับตายตัวสำหรับทุกองค์กร)</em></li>
</ul>

<div id="topic-2-2-bc-vs-dr" class="reading-topic-anchor"></div>

### 2.2.5 BC vs. DR: Scope &amp; Relationship

การแยกความแตกต่างระหว่าง **Business Continuity (BC)** และ **Disaster Recovery (DR)** เป็นหนึ่งในหัวข้อที่ข้อสอบ ISC2 CC ออกบ่อยที่สุด หลักคิดสั้น ๆ คือ **BC มองทั้งธุรกิจ ส่วน DR มุ่งกู้คืน IT เพื่อสนับสนุน BC** (ในตำรามักจำย่อว่า **DR ⊂ BC** เพื่อสื่อว่า DR เป็นส่วนประกอบทางเทคนิคภายใต้ภาพใหญ่ของความต่อเนื่องทางธุรกิจ โดยทั้งแผน BCP และ DRP ต้องทำงานประสานกันอย่างใกล้ชิด ไม่ใช่แทนที่กัน)

<figure class="re-figure">
<div class="re-compare">
<section class="re-compare-item">
<h5>Business Continuity (BC) — ภาพรวมทั้งองค์กร</h5>
<p>รักษาการดำเนินงานของธุรกิจที่สำคัญให้เดินต่อได้ระหว่างวิกฤต ครอบคลุม <strong>People, Processes, Facilities, Suppliers และ Technology</strong></p>
<p><em>ตัวอย่าง:</em> ย้ายพนักงานไปศูนย์สำรอง, เปิด Call Center สำรอง, ใช้ขั้นตอน Manual ชั่วคราว</p>
<p><em>เอกสารหลัก:</em> <strong>BCP</strong> (Business Continuity Plan)</p>
</section>
<section class="re-compare-item">
<h5>Disaster Recovery (DR) — เจาะจงฝั่ง IT</h5>
<p>กู้คืนโครงสร้างพื้นฐานเทคโนโลยีและข้อมูลให้กลับมาใช้งานได้ ครอบคลุม <strong>Servers, Databases, Applications, Networks และ Data</strong></p>
<p><em>ตัวอย่าง:</em> กู้ฐานข้อมูลจาก Backup, สลับระบบไป Cloud / Recovery Site (Hot, Warm, Cold)</p>
<p><em>เอกสารหลัก:</em> <strong>DRP</strong> (Disaster Recovery Plan)</p>
</section>
</div>
<figcaption>DR สนับสนุนความต่อเนื่องทางธุรกิจ (DR supports BC) ทั้งสองแผนต้องประสานลำดับความสำคัญจากผลการวิเคราะห์ BIA ร่วมกัน</figcaption>
</figure>

| ประเด็นเปรียบเทียบ | Business Continuity (BC) | Disaster Recovery (DR) |
|---|---|---|
| **Primary Focus** | ทำให้ **ธุรกิจโดยรวมดำเนินต่อไปได้** ระหว่างเหตุหยุดชะงัก | **กู้คืนระบบ IT และข้อมูล** หลังเกิดภัยพิบัติหรือเหตุขัดข้อง |
| **Scope** | กว้างทั้งองค์กร: บุคลากร กระบวนการ อาคาร คู่ค้า และเทคโนโลยี | เฉพาะด้าน IT: เซิร์ฟเวอร์ ฐานข้อมูล แอปพลิเคชัน เครือข่าย ข้อมูล |
| **Key Document** | **BCP** (Business Continuity Plan) | **DRP** (Disaster Recovery Plan) |
| **บทบาทของ BIA** | ใช้ BIA ระบุกระบวนการธุรกิจสำคัญและลำดับความสำคัญ | รับผล BIA ไปกำหนดลำดับการกู้คืนระบบ IT |
| **Recovery Metrics** | มุ่งความต้องการฟื้นฟูธุรกิจและเพดานเวลา เช่น MTD / RTO | พึ่งพาตัวชี้วัดทางเทคนิคอย่าง **RTO** และ **RPO** เป็นหลัก |

<section class="re-example">
<h4>สถานการณ์จริง: การประสานงาน BCP และ DRP เมื่อเกิดน้ำท่วมฉับพลัน</h4>
<p>ธนาคารพาณิชย์แห่งหนึ่งมีสำนักงานใหญ่และศูนย์ดาต้าเซ็นเตอร์ตั้งอยู่ริมแม่น้ำ ช่วงฤดูมรสุมเกิดน้ำท่วมสูง 1.5 เมตรเข้าชั้นใต้ดิน ทำให้ไฟฟ้าหลักดับและเครื่องปั่นไฟสำรองทำงานไม่ได้ ทั้งสองทีมจึงทำงานควบคู่กันทันที:</p>
<div class="re-compare">
<section class="re-compare-item">
<h5>การปฏิบัติการของทีม BCP (รักษาธุรกิจ)</h5>
<ul class="re-rows">
<li>ประกาศใช้แผน BCP เพื่อรักษางานบริการลูกค้าไม่ให้สะดุด</li>
<li>ให้พนักงานสินเชื่อและบริการลูกค้า 300 คนทำงานจากที่พักผ่านแล็ปท็อปและการเชื่อมต่อที่ปลอดภัย</li>
<li>เปิดศูนย์ Call Center สำรองที่สาขาต่างจังหวัดเพื่อรับสายแทนสำนักงานใหญ่</li>
<li>ใช้ขั้นตอน Manual Emergency Procedure สำหรับการรับฝาก-ถอนที่สาขาย่อยซึ่งยังเปิดได้</li>
</ul>
</section>
<section class="re-compare-item">
<h5>การปฏิบัติการของทีม DRP (กู้คืนระบบ IT)</h5>
<ul class="re-rows">
<li>ตัดการทำงานของศูนย์ข้อมูลหลักที่ถูกน้ำท่วมและเริ่มขั้นตอน DRP</li>
<li>ทำ Automated Failover สลับระบบฐานข้อมูลธุรกรรมไปยัง Cloud Recovery Site ในภูมิภาคอื่น</li>
<li>เชื่อมต่อ Snapshot ล่าสุดและตรวจสอบความสมบูรณ์ของฐานข้อมูล (Database Integrity Verification)</li>
<li>เปิดบริการ Mobile Banking และ Core Banking API บนคลาวด์กลับมาได้ภายใน 3 ชั่วโมง</li>
</ul>
</section>
</div>
<p><strong>ผลลัพธ์:</strong> ลูกค้ายังทำธุรกรรมผ่านแอปมือถือและติดต่อพนักงานได้ตามปกติ แม้อาคารสำนักงานใหญ่จะเข้าใช้งานไม่ได้นานถึง 2 สัปดาห์</p>
<p class="re-takeaway"><strong>บทเรียนสำคัญ:</strong> BCP ทำให้ "ธุรกิจเดินหน้าต่อได้" (คน สถานที่ ขั้นตอน คู่ค้า) ส่วน DRP "กู้คืนระบบ IT และข้อมูล" เพื่อให้แผน BCP สำเร็จได้จริง</p>
</section>

<div id="topic-2-2-rto-rpo" class="reading-topic-anchor"></div>

### 2.2.6 RTO and RPO Recovery Metrics

เมื่อวางแผนกู้คืนระบบ IT องค์กรต้องกำหนดเป้าหมายเชิงเวลา 2 ตัวชี้วัดหลักคือ **RPO** และ **RTO** ซึ่งใช้หน่วยเป็น "เวลา" เหมือนกันแต่ **มองไปคนละทิศทางจากจุดเกิดเหตุ**

<figure class="re-figure">
<svg id="d2-rto-rpo-timeline" class="reading-diagram-svg" viewBox="0 0 720 245" role="img" aria-label="เส้นเวลาเปรียบเทียบ RPO นับย้อนหลัง 30 นาทีจาก 17:00 ไป 16:30 และ RTO นับเดินหน้า 1 ชั่วโมงจาก 17:00 ไป 18:00">
<rect x="40" y="16" width="286" height="64" rx="8" fill="var(--panel-2)" stroke="var(--blue)" stroke-width="1.5"></rect>
<text x="183" y="42" text-anchor="middle" font-size="16" font-weight="700" fill="var(--blue)">RPO = 30 นาที (มองย้อนหลัง)</text>
<text x="183" y="65" text-anchor="middle" font-size="14" fill="var(--text)">ยอมรับข้อมูลสูญเสียย้อนหลังสูงสุด</text>
<rect x="394" y="16" width="286" height="64" rx="8" fill="var(--panel-2)" stroke="var(--green)" stroke-width="1.5"></rect>
<text x="537" y="42" text-anchor="middle" font-size="16" font-weight="700" fill="var(--green)">RTO = 1 ชั่วโมง (มองไปข้างหน้า)</text>
<text x="537" y="65" text-anchor="middle" font-size="14" fill="var(--text)">เป้าหมายเวลากู้คืนระบบ (เผื่อก่อน MTD)</text>
<line x1="50" y1="126" x2="670" y2="126" stroke="var(--line)" stroke-width="2"></line>
<line x1="138" y1="126" x2="346" y2="126" stroke="var(--blue)" stroke-width="4"></line>
<polygon points="128,126 142,118 142,134" fill="var(--blue)"></polygon>
<line x1="374" y1="126" x2="582" y2="126" stroke="var(--green)" stroke-width="4"></line>
<polygon points="592,126 578,118 578,134" fill="var(--green)"></polygon>
<circle cx="116" cy="126" r="8" fill="var(--blue)"></circle>
<circle cx="360" cy="126" r="10" fill="var(--red)"></circle>
<circle cx="604" cy="126" r="8" fill="var(--green)"></circle>
<text x="116" y="162" text-anchor="middle" font-size="16" font-weight="700" fill="var(--text)">16:30 น.</text>
<text x="116" y="185" text-anchor="middle" font-size="14" fill="var(--text-muted)">Last Valid Backup</text>
<text x="116" y="206" text-anchor="middle" font-size="14" fill="var(--text-muted)">จุดสำรองข้อมูลล่าสุด</text>
<text x="360" y="162" text-anchor="middle" font-size="16" font-weight="700" fill="var(--red)">17:00 น.</text>
<text x="360" y="185" text-anchor="middle" font-size="14" font-weight="600" fill="var(--red)">Disruption / Outage</text>
<text x="360" y="206" text-anchor="middle" font-size="14" fill="var(--text-muted)">จุดเกิดเหตุระบบล่ม</text>
<text x="604" y="162" text-anchor="middle" font-size="16" font-weight="700" fill="var(--text)">18:00 น.</text>
<text x="604" y="185" text-anchor="middle" font-size="14" fill="var(--text-muted)">Target Restoration</text>
<text x="604" y="206" text-anchor="middle" font-size="14" fill="var(--text-muted)">เป้าหมายระบบพร้อมใช้งาน</text>
</svg>
<figcaption><strong>สมมติฐานของภาพ (Illustrative assumptions):</strong> ภาพสมมติว่ามีจุดสำรองที่กู้คืนได้เวลา 16:30 น. และเกิดเหตุเวลา 17:00 น. จุดสำรองนี้ตรงกับขอบเขต RPO 30 นาทีในตัวอย่าง ส่วน 18:00 น. เป็นเป้าหมาย RTO 1 ชั่วโมง ไม่ใช่ผลกู้คืนที่ทดสอบแล้ว (The illustration assumes a recoverable 16:30 backup and a 17:00 outage; 18:00 is the one-hour RTO target, not a tested recovery outcome.)</figcaption>
</figure>

#### ความหมายและข้อแตกต่างของ 4 ตัวชี้วัดการกู้คืน

<ul class="re-rows">
<li><strong>Recovery Point Objective (RPO) — มองย้อนหลังเพื่อดู "ข้อมูลที่ยอมเสียได้"</strong><p>คือ <strong>Maximum Acceptable Data Loss Measured in Time</strong> หรือช่วงเวลาของข้อมูลย้อนหลังสูงสุดที่องค์กรยอมรับว่าจะสูญหายได้ (นับย้อนหลังจากจุดเกิดเหตุไปยังชุด Backup ล่าสุด เช่น 17:00 ← 16:30 = สูญเสียข้อมูลได้ไม่เกิน 30 นาที) ค่า RPO จึงเป็นตัวกำหนดความถี่ในการสำรองข้อมูล (Backup / Replication Frequency) โดยตรง</p><p><strong>คำถามจำ:</strong> <em>"ยอมเสียข้อมูลย้อนหลังได้นานกี่นาทีหรือกี่ชั่วโมง?"</em></p></li>
<li><strong>Recovery Time Objective (RTO) — มองไปข้างหน้าเพื่อดู "เวลากู้คืนระบบ IT"</strong><p>คือ <strong>Target Maximum Restoration Interval</strong> (มักเรียกสั้น ๆ ว่า Maximum Acceptable Downtime ของระบบ IT) นับเดินหน้าจากจุดเกิดเหตุจนระบบพร้อมใช้งาน (เช่น 17:00 → 18:00 = 1 ชั่วโมง) ทั้งนี้ RTO เป็นเป้าหมายสำหรับระบบ IT ไม่ใช่เวลาหยุดชะงักรวมของธุรกิจทั้งหมด และต้องเหลือเวลาให้ตรวจสอบระบบและทำรายการค้างเพื่อให้ธุรกิจกลับมาเดินหน้าได้ทัน MTD (เช่น MTD 4 ชั่วโมง อาจตั้ง RTO 3 ชั่วโมง และเผื่อเวลาตรวจสอบอีก 1 ชั่วโมง)</p><p><strong>คำถามจำ:</strong> <em>"ระบบ IT หยุดทำงานได้นานที่สุดเท่าไรหลังเกิดเหตุ?"</em></p></li>
<li><strong>Work Recovery Time (WRT) — เวลาฟื้นฟูงานหลังระบบ IT กลับมาแล้ว</strong><p>คือระยะเวลาที่ทีมงานต้องใช้ในการตรวจสอบความถูกต้องครบถ้วนของข้อมูล (Integrity Checks), ทดสอบการเชื่อมต่อ และป้อนข้อมูลธุรกรรมที่ค้างระหว่างระบบล่ม (Catch-up / Manual Data Entry) ก่อนเปิดให้บริการธุรกิจอย่างเป็นทางการ</p></li>
<li><strong>Maximum Tolerable Downtime (MTD) — เพดานระยะเวลาหยุดชะงักรวมของธุรกิจ</strong><p>คือระยะเวลารวมสูงสุดตั้งแต่เกิดเหตุขัดข้องจนกระบวนการทางธุรกิจกลับมาทำงานได้ตามปกติ หากเกิน MTD องค์กรอาจเผชิญความเสียหายรุนแรงเกินระดับที่ยอมรับได้</p></li>
</ul>

#### แบบจำลองการวางแผนอย่างง่าย: MTD ≥ RTO + WRT

$$MTD \ge RTO + WRT$$

ในแบบจำลองวางแผนอย่างง่ายนี้ (**Simplified Planning Model**) ระบบจะนับ **RTO** ตั้งแต่เริ่มหยุดชะงักจนระบบ IT พร้อมใช้งาน แล้วนับ **WRT** ต่อจนธุรกิจกลับมาดำเนินงาน โดยสมมติให้สองช่วงไม่ซ้อนทับกัน (*กิจกรรมจริงอาจซ้อนทับกันได้*) หากผลรวม **RTO + WRT &gt; MTD** แสดงว่าแผนจัดสรรเวลาเกินช่วงหยุดชะงักที่ธุรกิจยอมรับและจำเป็นต้องทบทวนแผน ทั้งนี้ *การหยุดชะงักจริงที่เกิน MTD ไม่ได้หมายความว่าองค์กรจะอยู่รอดไม่ได้เสมอไป* (An actual outage beyond MTD does not inevitably mean organizational failure)

<section class="re-worked-example">
<h4>ตัวอย่างการคำนวณจริง: ระบบ E-Commerce ล่มเวลา 14:00 น.</h4>
<p>แพลตฟอร์มช้อปปิ้งออนไลน์มียอดสั่งซื้อเฉลี่ย <strong>1,000 รายการ/ชั่วโมง</strong> และตั้งค่า Snapshot ฐานข้อมูลอัตโนมัติทุก 2 ชั่วโมง (10:00, 12:00, 14:00, ...) ต่อมาเวลา <strong>14:00 น.</strong> คอนโทรลเลอร์ของ SAN Storage ล้มเหลวจน Snapshot รอบ 14:00 เสียหายไปด้วย และระบบสั่งซื้อหยุดทำงานทันที โดยผล BIA กำหนดเป้าหมายไว้ที่ <strong>RPO = 2 ชั่วโมง</strong>, <strong>RTO = 4 ชั่วโมง</strong> และ <strong>MTD = 5 ชั่วโมง</strong></p>
<ul class="re-rows">
<li><strong>1. ตรวจ RPO (มองย้อนหลัง 14:00 ← 12:00):</strong> จุดสำรองสมบูรณ์ล่าสุดคือ <strong>12:00 น.</strong> ข้อมูลคำสั่งซื้อระหว่าง 12:00–14:00 น. หายไป <strong>2 ชั่วโมง</strong> (ราว 2,000 รายการ) — <span class="re-status is-allowed">ผ่านเกณฑ์ RPO (2 ชม. ≤ 2 ชม.)</span></li>
<li><strong>2. ตรวจ RTO (มองไปข้างหน้า 14:00 → 17:30):</strong> ทีม IT เปลี่ยนคอนโทรลเลอร์ เมานต์ Snapshot 12:00 น. และเปิดฐานข้อมูลเสร็จเวลา <strong>17:30 น.</strong> ใช้เวลาจริง <strong>3.5 ชั่วโมง</strong> — <span class="re-status is-allowed">ผ่านเกณฑ์ RTO (3.5 ชม. ≤ 4 ชม.)</span></li>
<li><strong>3. ตรวจ WRT และเพดาน MTD (17:30 → 18:00):</strong> ทีมงานใช้เวลา <strong>30 นาที (0.5 ชม.)</strong> กระทบยอดชำระเงินกับเกตเวย์และป้อนรายการค้างจนเปิดร้านได้เวลา <strong>18:00 น.</strong> รวมเวลาหยุดชะงักทั้งหมด = <code>3.5 + 0.5 = 4.0 ชั่วโมง</code> — <span class="re-status is-allowed">อยู่ภายในเพดาน MTD (4.0 ชม. ≤ 5 ชม.)</span></li>
</ul>
<p class="re-takeaway"><strong>จุดหลอกในข้อสอบ:</strong> อย่าสลับกันระหว่าง RPO กับ RTO — ทั้งคู่มีหน่วยเป็น "เวลา" แต่ <strong>RPO</strong> ถามเรื่อง <em>ช่วงข้อมูลที่ยอมเสียย้อนหลัง</em> ส่วน <strong>RTO</strong> ถามเรื่อง <em>เวลากู้คืนระบบเดินหน้า</em> และทั้งสองค่าคือ "เป้าหมาย" ไม่ใช่คำรับประกันว่ากู้จริงจะได้ตามนั้นโดยไม่ทดสอบ</p>
</section>

<div id="topic-2-2-drp-sites" class="reading-topic-anchor"></div>

### 2.2.7 DRP, Backup &amp; Recovery Sites

**Disaster Recovery Plan (DRP)** แปลงเป้าหมาย RTO และ RPO ให้กลายเป็นกลยุทธ์ทางเทคนิคที่ปฏิบัติได้จริง 2 ส่วนหลัก คือ **กลยุทธ์การสำรองข้อมูล (Backup Strategies)** และ **ศูนย์กู้คืนระบบสำรอง (Disaster Recovery Sites)** พร้อมแนวคิดเรื่องความซ้ำซ้อนและการสลับระบบ

#### 1. กลยุทธ์การสำรองข้อมูล 3 รูปแบบหลัก

การเลือกวิธี Backup ต้องชั่งน้ำหนักระหว่าง **เวลาที่ใช้สำรอง (Backup Window)**, **พื้นที่จัดเก็บ (Storage)** และ **จำนวนชุดข้อมูลที่ต้องใช้ตอนกู้คืน (Restore Dependencies)**:

| กลยุทธ์ (Strategy) | สิ่งที่บันทึก (What is Saved) | ชุดข้อมูลที่ต้องใช้กู้คืน (Restore Sets) | ข้อสังเกตเชิงปฏิบัติ |
|---|---|---|---|
| **Full Backup** | สำรองข้อมูลทั้งหมดในขอบเขตทุกครั้ง | **1 ชุด** (Full ล่าสุดชุดเดียว) | ใช้เวลาและพื้นที่ต่อรอบมากที่สุด แต่ขั้นตอนกู้คืนตรงไปตรงมาที่สุด |
| **Differential Backup** | สำรองเฉพาะส่วนที่เปลี่ยน **นับจาก Full ล่าสุด** | **2 ชุด** (Full ล่าสุด + Diff ล่าสุด) | ขนาดไฟล์โตขึ้นทุกวันจนกว่าจะถึงรอบ Full ถัดไป แต่กู้คืนใช้เพียง 2 ชุด |
| **Incremental Backup** | สำรองเฉพาะส่วนที่เปลี่ยน **นับจาก Backup ครั้งก่อนหน้า** (ไม่ว่า Full หรือ Incr) | **N ชุดเรียงลำดับ** (Full + ทุก Incr ต่อเนื่อง) | ประหยัดพื้นที่และรอบสำรองเล็กกว่าเมื่อข้อมูลเปลี่ยนน้อย แต่หากชุดกลางทางเสียสายโซ่จะขาด |

*หมายเหตุเทคนิค:* ในระบบสำรองไฟล์บางประเภทที่ใช้กลไก **Archive Bit** (ไม่ใช่ทุกผลิตภัณฑ์) Full และ Incremental จะล้างค่า Archive Bit เป็น 0 หลังสำรอง ส่วน Differential จะไม่ล้างค่านี้จึงบันทึกส่วนต่างสะสมจาก Full ล่าสุดเสมอ และในทางปฏิบัติควรเก็บสำเนาไว้บน **Cloud Backups / Off-site Storage** (เช่น หลัก 3-2-1 และสำเนาแบบ Immutable/Offline เพื่อรับมือ Ransomware) โดยจำไว้เสมอว่า **Backup สำเร็จ ≠ Restore สำเร็จ** จนกว่าจะทดสอบกู้คืนจริง

<figure class="re-figure">
<svg id="d2-backup-chains" class="reading-diagram-svg" viewBox="0 0 720 270" role="img" aria-label="เปรียบเทียบสายโซ่การกู้คืนเมื่อระบบล่มวันพฤหัสบดีก่อนรอบสำรองถัดไป: Differential ใช้ 2 ชุด ส่วน Incremental ต้องใช้ 4 ชุดเรียงลำดับ">
<text x="20" y="28" font-size="15" font-weight="700" fill="var(--text)">กรณีสมมติ: Full วันอาทิตย์ · ล่มวันพฤหัสบดี 09:00 น. (ก่อนรอบ Backup วันพฤหัส)</text>
<rect x="16" y="44" width="688" height="96" rx="10" fill="var(--panel-2)" stroke="var(--blue)" stroke-width="1.5"></rect>
<text x="32" y="70" font-size="15" font-weight="700" fill="var(--blue)">Differential Backup — กู้คืนด้วย 2 ชุด (Full + Diff ล่าสุด)</text>
<rect x="32" y="84" width="132" height="40" rx="6" fill="#1d4ed8"></rect>
<text x="98" y="109" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">1. Sun Full</text>
<line x1="164" y1="104" x2="210" y2="104" stroke="var(--blue)" stroke-width="2.5"></line>
<polygon points="218,104 206,97 206,111" fill="var(--blue)"></polygon>
<rect x="218" y="84" width="184" height="40" rx="6" fill="#b45309"></rect>
<text x="310" y="109" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">2. Wed Diff (จ.+อ.+พ.)</text>
<text x="424" y="109" font-size="14" fill="var(--text)">ข้ามชุดวันจันทร์และอังคารได้ทันที</text>
<rect x="16" y="156" width="688" height="100" rx="10" fill="var(--panel-2)" stroke="#c97a16" stroke-width="1.5"></rect>
<text x="32" y="182" font-size="15" font-weight="700" fill="#c97a16">Incremental Backup — ต้องกู้เรียงลำดับครบ 4 ชุด (สายโซ่ห้ามขาด)</text>
<rect x="32" y="196" width="118" height="40" rx="6" fill="#1d4ed8"></rect>
<text x="91" y="221" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">1. Sun Full</text>
<line x1="150" y1="216" x2="178" y2="216" stroke="var(--text-muted)" stroke-width="2"></line>
<polygon points="186,216 175,210 175,222" fill="var(--text-muted)"></polygon>
<rect x="186" y="196" width="130" height="40" rx="6" fill="#15803d"></rect>
<text x="251" y="221" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">2. Mon Incr</text>
<line x1="316" y1="216" x2="344" y2="216" stroke="var(--text-muted)" stroke-width="2"></line>
<polygon points="352,216 341,210 341,222" fill="var(--text-muted)"></polygon>
<rect x="352" y="196" width="130" height="40" rx="6" fill="#b91c1c"></rect>
<text x="417" y="221" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">3. Tue Incr !</text>
<line x1="482" y1="216" x2="510" y2="216" stroke="var(--text-muted)" stroke-width="2"></line>
<polygon points="518,216 507,210 507,222" fill="var(--text-muted)"></polygon>
<rect x="518" y="196" width="130" height="40" rx="6" fill="#15803d"></rect>
<text x="583" y="221" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">4. Wed Incr</text>
</svg>
<figcaption>ระยะเวลากู้คืนจริงขึ้นอยู่กับขนาดข้อมูลและระบบ แต่เชิงความพึ่งพา (Dependency): Differential ใช้เพียง 2 ชุด ขณะที่ Incremental หากชุดวันอังคาร (Tue Incr) เสียหาย จะไม่สามารถกู้ชุดวันพุธต่อได้</figcaption>
</figure>

<section class="re-example">
<h4>กรณีศึกษา: กู้คืนหลัง Ransomware เมื่อชุดสำรองวันอังคารเสียหาย</h4>
<p>บริษัทโลจิสติกส์ถูก Ransomware เข้ารหัสไฟล์เซิร์ฟเวอร์วันพฤหัสบดีเวลา 15:00 น. โดยมีนโยบายทำ Full Backup ทุกคืนวันอาทิตย์เวลา 02:00 น. เมื่อล้างระบบและเริ่มกู้คืน ปรากฏว่าสื่อสำรองของคืนวันอังคารเกิดข้อผิดพลาดในการอ่าน (CRC Read Error):</p>
<div class="re-compare">
<section class="re-compare-item">
<h5>หากใช้ Incremental Backup</h5>
<p>ต้องกู้เรียงลำดับ <code>Full (อาทิตย์) → Incr-1 (จันทร์) → Incr-2 (อังคาร) → Incr-3 (พุธ)</code> เมื่อ Incr-2 เสีย สายโซ่จึงขาดทันที</p>
<p class="re-status is-denied">กู้ข้อมูลวันอังคารและวันพุธต่อไม่ได้</p>
</section>
<section class="re-compare-item">
<h5>หากใช้ Differential Backup</h5>
<p>ใช้เพียง <code>Full (อาทิตย์) + Diff (พุธ)</code> เพราะชุดวันพุธรวบรวมการเปลี่ยนแปลงตั้งแต่วันอาทิตย์ไว้ทั้งหมดแล้ว</p>
<p class="re-status is-allowed">กู้คืนได้ครบถึงวันพุธแม้ชุดวันอังคารจะเสีย</p>
</section>
</div>
<p class="re-takeaway"><strong>สรุปเพื่อจำ:</strong> Incremental ประหยัดเวลาและพื้นที่ตอนสำรองรายวัน แต่เสี่ยงสายโซ่ขาดตอนกู้คืน ส่วน Differential ใช้พื้นที่สะสมมากขึ้นในแต่ละวันแต่กู้คืนด้วยเพียง 2 ชุดเสมอ</p>
</section>

#### 2. ศูนย์กู้คืนระบบสำรอง (Disaster Recovery Sites)

เมื่อศูนย์ข้อมูลหลักเสียหายจนไม่สามารถกู้คืนในพื้นที่เดิมได้ องค์กรต้องสลับการทำงานไปยังสถานที่สำรอง ซึ่งแบ่งตามระดับความพร้อมและต้นทุนเป็น 3 ระดับดั้งเดิม พร้อมทางเลือกสมัยใหม่อย่าง **Cloud DR (DRaaS)**:

| ประเภทศูนย์สำรอง | ความพร้อมของฮาร์ดแวร์และข้อมูล | ตัวอย่างระยะเวลากู้คืน* | ระดับต้นทุน | เหมาะกับระบบแบบใด |
|---|---|---|---|---|
| **Hot Site** | เตรียมระบบและทรัพยากรพร้อมมาก ข้อมูลอาจซิงก์ต่อเนื่องหรืออัปเดตจากสำรองล่าสุดตามการออกแบบ | เร็วที่สุด (ไม่กี่นาทีถึงไม่กี่ชั่วโมง) | สูงที่สุด | ระบบวิกฤตที่ยอมรับ downtime ได้น้อยมาก (RTO สั้นมาก) |
| **Warm Site** | มีโครงสร้างพื้นฐานและฮาร์ดแวร์บางส่วน ต้องนำข้อมูลสำรองมา Restore และตั้งค่าเพิ่มก่อนเปิดใช้ | ปานกลาง (หลายชั่วโมงถึง 1–2 วัน) | ปานกลาง | ระบบสำคัญที่ยอมรับช่วงหยุดชะงักได้ระดับหนึ่งและต้องการคุมงบ |
| **Cold Site** | มีเพียงพื้นที่อาคาร ไฟฟ้า แอร์ และสายสัญญาณพื้นฐาน ไม่มีเซิร์ฟเวอร์หรือข้อมูล ต้องจัดหาและติดตั้งใหม่ | ช้าที่สุด (หลายวันถึงหลายสัปดาห์) | ต่ำที่สุด | งานที่ไม่เร่งด่วนและยอมรับ downtime ได้หลายวัน |
| **Cloud DR (DRaaS)** | จำลองโครงสร้างพื้นฐานและ Snapshot บนคลาวด์ จ่ายตามทรัพยากรที่ใช้งานและเปิดเครื่องเมื่อเกิดเหตุ | เร็วถึงปานกลาง (ขึ้นกับการออกแบบ) | ยืดหยุ่นตามการใช้งาน | องค์กรที่ต้องการความยืดหยุ่นและแยกภูมิภาคโดยไม่ต้องสร้างตึกเอง |

*\*หมายเหตุสำคัญ:* ช่วงเวลากู้คืนในตารางเป็น **แนวโน้มเชิงเปรียบเทียบเท่านั้น ไม่ใช่การรับประกัน** แม้แต่ Hot Site ก็ไม่ได้แปลว่าข้อมูลเป็นปัจจุบันทันทีทุกกรณี ระยะเวลากู้คืนจริงขึ้นกับการออกแบบ สถาปัตยกรรมการซิงก์ข้อมูล และผลการทดสอบเทียบกับ RTO/RPO

<section class="re-example">
<h4>การเลือกศูนย์สำรองให้คุ้มค่าตามผล BIA: กรณีเครือโรงพยาบาลเอกชน</h4>
<p>เครือโรงพยาบาลต้องวางแผน DRP สำหรับ 2 ระบบที่มีความเร่งด่วนต่างกันอย่างสิ้นเชิง จึงไม่ควรใช้ศูนย์สำรองแบบเดียวกันทั้งหมด:</p>
<div class="re-compare">
<section class="re-compare-item">
<h5>ระบบเวชระเบียนฉุกเฉิน (EHR)</h5>
<p>ผล BIA ระบุ <strong>MTD = 2 ชั่วโมง</strong>, <strong>RTO = 30 นาที</strong> เพราะกระทบชีวิตผู้ป่วยในห้องผ่าตัดโดยตรง</p>
<p><strong>ทางเลือกที่เหมาะ:</strong> <strong>Hot Site</strong> พร้อม Synchronous Data Replication แม้ต้นทุนสูงที่สุดแต่สลับระบบได้ภายใน ~15 นาที ทันเกณฑ์ RTO 30 นาที</p>
</section>
<section class="re-compare-item">
<h5>คลังใบเสร็จบัญชีย้อนหลัง 10 ปี (Billing Archive)</h5>
<p>ผล BIA ระบุ <strong>MTD = 14 วัน</strong>, <strong>RTO = 7 วัน</strong> ใช้เพื่อการตรวจสอบบัญชีประจำปีเท่านั้น</p>
<p><strong>ทางเลือกที่เหมาะ:</strong> <strong>Cold Site</strong> ร่วมกับ Cloud Cold Storage ราคาประหยัด เพราะมีเวลาจัดหาและติดตั้งระบบได้ทันภายใน 7 วันโดยไม่สิ้นเปลืองงบประมาณ</p>
</section>
</div>
<p class="re-takeaway"><strong>หลักคิดสำคัญ:</strong> ไม่มีศูนย์สำรองแบบใดที่ "ดีที่สุดสำหรับทุกระบบ" การเลือก Hot, Warm, Cold หรือ Cloud DR ต้องอิงจากค่า MTD/RTO ที่ได้จาก BIA เพื่อสร้างสมดุลระหว่างต้นทุนและความอยู่รอดของภารกิจ</p>
</section>

นอกจากนี้ อย่าลืมเชื่อมโยงคำศัพท์พื้นฐานอีก 3 คำในบริบทความทนทาน: **Redundancy** คือการมีส่วนประกอบสำรองเพื่อลด Single Point of Failure (เช่น Dual ISP, Load Balancer + Server สำรอง — *ไม่เท่ากับ Backup*), **Failover** คือการสลับการทำงานไปยังระบบสำรองเมื่อระบบหลักขัดข้อง และ **Failback** คือการสลับกลับมายังระบบหลักเมื่อซ่อมแซมเสร็จสมบูรณ์

<div id="topic-2-2-dr-testing" class="reading-topic-anchor"></div>

### 2.2.8 DR Testing, Exercises &amp; Drills

แผน DRP ที่เขียนไว้อย่างสวยหรูแต่ไม่เคยนำมาทดสอบจริงอาจล้มเหลวทันทีเมื่อเกิดเหตุ เช่น สิทธิ์เข้าถึงล้าสมัย รายชื่อผู้ติดต่อเปลี่ยนไปแล้ว หรือไฟล์ Backup กู้คืนไม่ได้ การทดสอบแผนอย่างสม่ำเสมอจึงช่วย **ยืนยันว่าขั้นตอนใช้ได้จริง**, **ฝึกบุคลากรให้คุ้นเคยกับบทบาท** และ **ปรับปรุงแผนให้ทันสมัยตามระบบ IT ที่เปลี่ยนไป**

รูปแบบการทดสอบแผน DRP แบ่งตามระดับความสมจริงและความเสี่ยงต่อระบบงานจริงได้ 5 รูปแบบ:

| รูปแบบการทดสอบ | ลักษณะกิจกรรม | ความสมจริง | ความเสี่ยงต่อระบบงานจริง | ต้นทุนและทรัพยากร |
|---|---|---|---|---|
| **1. Checklist / Read-Through** | สมาชิกแต่ละคนอ่านทบทวนเอกสาร DRP เพื่อตรวจหาข้อผิดพลาดและข้อมูลที่ล้าสมัย | ต่ำสุด | **ไม่มีความเสี่ยง** (ไม่แตะระบบ) | ต่ำสุด |
| **2. Walkthrough / Tabletop** | ทีมงานประชุมรอบโต๊ะอภิปรายบทบาทและการตัดสินใจตามสถานการณ์สมมุติ | ปานกลาง | **ไม่มีความเสี่ยง** (ไม่แตะระบบ) | ต่ำ |
| **3. Simulation / Functional Drill** | จำลองเหตุฉุกเฉินและให้ทีมเทคนิคปฏิบัติจริงบางขั้นตอนโดย **ไม่ปิดระบบหลัก** | สูง | ต่ำมาก (แยกสภาพแวดล้อม) | ปานกลาง |
| **4. Parallel Testing** | เปิดระบบที่ศูนย์สำรองและประมวลผลธุรกรรมคู่ขนานไปพร้อมระบบหลัก | สูงมาก | ต่ำ (ระบบหลักยังทำงานปกติ) | สูง |
| **5. Full Interruption / Cutover** | ในขอบเขตที่อนุมัติ ให้หยุดระบบหลักและสลับภาระงานจริงทั้งหมดไปศูนย์สำรอง | **สูงสุด** | **สูงสุด** (หากกู้ไม่ผ่าน ธุรกิจสะดุดทันที) | สูงสุด |

> **ข้อควรจำด้านการกำกับดูแลและการทดสอบ:** ไม่จำเป็นที่ทุกองค์กรต้องทำครบทั้ง 5 รูปแบบในทุกครั้ง แต่แนวปฏิบัติที่ดีคือเริ่มจากวิธีที่ไม่มีผลกระทบต่อระบบจริง (Checklist / Tabletop) เพื่อหาจุดบกพร่องก่อนขยับไปสู่การทดสอบเชิงปฏิบัติการ (Simulation / Parallel) และ **การทดสอบแบบ Full Interruption จะทำได้ก็ต่อเมื่อได้รับอนุมัติความเสี่ยงจากผู้บริหารระดับสูงเท่านั้น** หลังจบการทดสอบทุกครั้งควรบันทึกผลลัพธ์จริง เช่น *Actual Recovery Time, Actual Recoverable Data Point, จุดพึ่งพาที่ตกหล่น และแผนแก้ไขพร้อมผู้รับผิดชอบและกำหนดเสร็จ*

</section>

<section class="reading-objective-section reading-structured-objective" id="obj-2-3">

## Objective 2.3: Understand security awareness

แม้จะมีไฟร์วอลล์ การเข้ารหัส และศูนย์สำรองที่แข็งแกร่งเพียงใด แต่หากบุคลากรในองค์กรหลงเชื่อกลลวงและส่งมอบรหัสผ่านหรืออนุมัติธุรกรรมให้ผู้โจมตีเอง มาตรการทางเทคนิคเหล่านั้นก็อาจถูกข้ามผ่านได้ทันที บทนี้จึงอธิบายการสร้างภูมิคุ้มกันด้านบุคลากรผ่าน **วัฒนธรรมความปลอดภัย (Security Culture)**, **ภาวะผู้นำ (Security Leadership)**, **การตระหนักรู้ (Security Awareness)**, **การรับมือวิศวกรรมสังคม (Social Engineering)** และ **การปกป้องรหัสผ่านและการยืนยันตัวตนสมัยใหม่**

<div id="topic-2-3-security-culture" class="reading-topic-anchor"></div>

### 2.3.1 Security Culture as Shared Responsibility

**Security Culture (วัฒนธรรมความปลอดภัย)** คือสภาพแวดล้อมและค่านิยมร่วมกันภายในองค์กรที่ถือว่า **ความมั่นคงปลอดภัยเป็นความรับผิดชอบร่วมกันของทุกคน (Shared Responsibility)** ไม่ใช่ภาระของฝ่าย IT หรือทีม Security เพียงฝ่ายเดียว

ในองค์กรที่มีวัฒนธรรมความปลอดภัยเข้มแข็ง พนักงานไม่ได้ทำตามกฎเพราะกลัวถูกจับผิด แต่ปฏิบัติจนเป็นนิสัยในงานประจำวัน:

<ul class="re-rows">
<li><strong>ให้ความสำคัญกับความปลอดภัยอย่างจริงจัง</strong> (Take security seriously) และมองเป็นส่วนหนึ่งของงานประจำวัน (Daily responsibility)</li>
<li><strong>ปฏิบัติตามนโยบายด้วยความเข้าใจ</strong> (Follow policies) ไม่พยายามหาทางลัดข้ามมาตรการควบคุม</li>
<li><strong>ปกป้องข้อมูลอ่อนไหว</strong> (Protect sensitive information) ทั้งข้อมูลลูกค้า ข้อมูลการเงิน และข้อมูลภายในองค์กร</li>
<li><strong>กล้าซักถามเมื่อไม่แน่ใจ</strong> (Ask questions when unsure) ก่อนตัดสินใจคลิก เปิดไฟล์ หรือส่งข้อมูล</li>
<li><strong>รายงานสิ่งผิดปกติทันที</strong> (Report suspicious activity) — เช่น เมื่อได้รับอีเมลน่าสงสัย แทนที่จะคลิกลิงก์ด้วยความอยากรู้ พนักงานกลับ <strong>กดรายงานไปยังทีม SOC ทันที</strong> ซึ่งถือเป็นสัญญาณชัดเจนของ Positive Security Culture</li>
</ul>

**แยกให้ออกระหว่าง Awareness กับ Culture:** *Security Awareness* คือการที่พนักงาน **"รู้และเข้าใจ"** ว่าอะไรคือความเสี่ยง (เช่น รู้วิธีสังเกตอีเมลฟิชชิง) ส่วน *Security Culture* คือการที่คนในองค์กร **"ปฏิบัติจริงร่วมกันจนเป็นปกติ"** (เช่น รายงานอีเมลฟิชชิงทันทีโดยไม่ลังเลและไม่กลัวถูกตำหนิ)

<div id="topic-2-3-security-leadership" class="reading-topic-anchor"></div>

### 2.3.2 Security Leadership &amp; Accountability

วัฒนธรรมความปลอดภัยไม่ได้เกิดขึ้นเองจากเอกสารนโยบาย แต่เริ่มต้นจากผู้บริหารระดับสูงและผู้นำองค์กรผ่านหลักการ **"Tone at the Top"** หากพนักงานเห็นว่าผู้บริหารใส่ใจความปลอดภัยอย่างจริงจัง พฤติกรรมปลอดภัยจึงจะเกิดขึ้นจริงทั้งองค์กร

บทบาทสำคัญ 6 ประการของ **Security Leadership** ได้แก่:

<ul class="re-rows">
<li><strong>Demonstrate Commitment:</strong> แสดงความมุ่งมั่นและจริงจังต่อความมั่นคงปลอดภัยอย่างสม่ำเสมอ ไม่ใช่พูดเฉพาะหลังเกิดเหตุ</li>
<li><strong>Provide Appropriate Resources:</strong> จัดสรรงบประมาณ เครื่องมือ บุคลากร และเวลาสำหรับการฝึกอบรมอย่างเพียงพอ</li>
<li><strong>Support Security Awareness Programs:</strong> เข้าร่วมและสนับสนุนโครงการสร้างความตระหนักรู้อย่างต่อเนื่อง</li>
<li><strong>Encourage Incident Reporting:</strong> สร้างบรรยากาศที่เปิดกว้างและไม่ลงโทษพนักงานที่รายงานความผิดพลาดหรือเหตุต้องสงสัยด้วยความสุจริตใจ (<strong>Blameless Reporting Environment</strong>) เพราะหากพนักงานกลัวถูกลงโทษ พวกเขาจะปกปิดเหตุจนความเสียหายลุกลาม</li>
<li><strong>Lead by Example (ทำให้ดูเป็นตัวอย่าง):</strong> ผู้บริหารต้องปฏิบัติตามกฎเดียวกันโดยไม่ขอยกเว้นตนเอง — ตัวอย่างชัดเจนคือเมื่อองค์กรบังคับใช้ <strong>MFA</strong> แล้ว CEO และ CFO ก็ใช้ MFA ด้วยตนเองอย่างสม่ำเสมอ พนักงานย่อมเห็นว่ามาตรการนี้สำคัญจริง</li>
<li><strong>Ensure Responsibilities Are Understood:</strong> สื่อสารให้ทุกคนเข้าใจบทบาทหน้าที่ด้านความปลอดภัยของตนชัดเจน แทนการโยนทุกเรื่องให้ทีม Security</li>
</ul>

<div id="topic-2-3-awareness-programs" class="reading-topic-anchor"></div>

### 2.3.3 Security Awareness Programs

**Security Awareness** คือความเข้าใจของบุคลากรเกี่ยวกับความเสี่ยง ภัยคุกคาม นโยบาย และพฤติกรรมที่เหมาะสมด้านความมั่นคงปลอดภัยไซเบอร์ โดยมีวัตถุประสงค์หลัก 5 ประการเพื่อให้พนักงานเข้าใจ:

1. **Common Cybersecurity Threats:** รู้จักภัยคุกคามที่พบบ่อยในงานประจำวัน (เช่น ฟิชชิง มัลแวร์ วิศวกรรมสังคม)
2. **Their Security Responsibilities:** เข้าใจบทบาทหน้าที่ของตนเองในการรักษาความปลอดภัย
3. **Organizational Security Policies:** รู้จักนโยบายและข้อปฏิบัติขององค์กร
4. **How to Protect Information and Systems:** รู้วิธีปกป้องข้อมูล อุปกรณ์ และบัญชีผู้ใช้งานของตน
5. **How to Recognize and Report Suspicious Activity:** สังเกตเห็นสิ่งผิดปกติและรู้ช่องทางรายงานเหตุได้ทันท่วงที

โปรแกรมที่ดีไม่ใช่การอบรมเพียงครั้งเดียวตอนเริ่มงานแล้วจบ แต่ควรทำต่อเนื่องผ่านการปฐมนิเทศ (Onboarding), การทบทวนประจำปี (Refresher), การจำลองฟิชชิง (Phishing Simulations) และการฝึกตามบทบาทหน้าที่ (Role-Specific Training)

#### แยกความแตกต่าง: Awareness vs. Training vs. Education

ในข้อสอบ ISC2 CC มักถามแยกแยะระดับของการพัฒนาบุคลากรทั้ง 3 คำนี้:

| ระดับการเรียนรู้ | จุดเน้นหลัก (Core Focus) | กลุ่มเป้าหมายและตัวอย่าง |
|---|---|---|
| **Security Awareness** *(ความตระหนักรู้)* | กระตุ้นให้ **"รับรู้และสังเกตเห็น"** ภัยคุกคาม นโยบาย และวิธีปฏิบัติเบื้องต้น (*What &amp; How to recognize*) | **พนักงานทุกคนในองค์กร** เช่น สังเกตอีเมลปลอม ไม่แชร์รหัสผ่าน รู้ช่องทางแจ้งเหตุ |
| **Security Training** *(การฝึกอบรมทักษะ)* | สร้าง **"ทักษะเชิงปฏิบัติเฉพาะทาง"** ตามบทบาทหน้าที่ (*How to perform specific skills*) | **บุคลากรตามตำแหน่งงาน** เช่น อบรม Secure Coding สำหรับนักพัฒนา หรือการตั้งค่า Firewall สำหรับผู้ดูแลระบบ |
| **Security Education** *(การศึกษาเชิงลึก)* | พัฒนาความเข้าใจเชิงทฤษฎี แนวคิด และการวางแผนกลยุทธ์ในระดับวิชาชีพ (*Why &amp; Strategic mastery*) | **ผู้เชี่ยวชาญ/ผู้นำด้านความปลอดภัย** เช่น การเรียนระดับปริญญาหรือการเตรียมสอบวิชาชีพด้าน Security Architecture / Governance |

<div id="topic-2-3-social-engineering-psychology" class="reading-topic-anchor"></div>

### 2.3.4 Social Engineering &amp; Psychology

**Social Engineering (วิศวกรรมสังคม)** คือการใช้ **การชักจูงทางจิตวิทยาหรือการหลอกลวง (Psychological Manipulation or Deception)** เพื่อชักนำให้มนุษย์ยอมกระทำบางสิ่ง (เช่น โอนเงิน คลิกลิงก์ เปิดประตู) หรือเปิดเผยข้อมูลลับ (เช่น รหัสผ่าน รหัส OTP) จุดโจมตีหลักจึงอยู่ที่ **การตัดสินใจและอารมณ์ของมนุษย์ (Human Element)** โดยไม่จำเป็นต้องอาศัยช่องโหว่ทางซอฟต์แวร์ก่อนเสมอไป

ตัวอย่างคลาสสิกคือผู้โจมตีแอบอ้างตัวเป็น **IT Administrator** แล้วโทรหรือส่งข้อความขอรหัสผ่านจากพนักงานโดยอ้างว่าต้องรีบแก้ปัญหาระบบด่วน โดยทั่วไปผู้โจมตีมักอาศัยแรงกระตุ้นทางจิตวิทยา 6 ประการ:

| ตัวกระตุ้นทางจิตวิทยา | กลไกที่ผู้โจมตีใช้หลอก | ตัวอย่างสถานการณ์ในที่ทำงาน |
|---|---|---|
| **Trust (ความไว้วางใจ)** | แอบอ้างเป็นบุคคลหรือหน่วยงานที่เหยื่อคุ้นเคยและเชื่อถือ | ปลอมตัวเป็นเพื่อนร่วมทีมหรือเจ้าหน้าที่ IT ที่คอยดูแลระบบ |
| **Fear (ความกลัว)** | สร้างความตื่นตระหนกให้กลัวผลเสียหากไม่ทำตาม | ขู่ว่าบัญชีจะถูกล็อก ถูกตัดสิทธิ์ หรือจะถูกดำเนินคดีทางกฎหมาย |
| **Urgency (ความเร่งด่วน)** | บีบเวลาให้รีบตัดสินใจทันทีจนไม่มีเวลาตรวจสอบ | สั่งให้โอนเงินหรือยืนยันบัญชีภายใน 15 นาทีก่อนระบบปิด |
| **Authority (การอ้างอำนาจ)** | สวมรอยผู้มีอำนาจสั่งการเพื่อให้เหยื่อเกรงใจและไม่กล้าทักท้วง | อ้างตัวเป็น CEO, CFO, ผู้ตรวจสอบบัญชี หรือเจ้าหน้าที่รัฐ |
| **Greed (ความโลภ)** | ล่อใจด้วยผลประโยชน์ รางวัล หรือข้อเสนอที่ดีเกินจริง | แจ้งว่าได้รับโบนัสพิเศษ บัตรของขวัญ หรือสิทธิ์พิเศษเฉพาะบุคคล |
| **Helpfulness (ความอยากช่วยเหลือ)** | ใช้ความมีน้ำใจของเหยื่อเพื่อขอความช่วยเหลือเล็ก ๆ น้อย ๆ | แกล้งถือของพะรุงพะรังขอให้เปิดประตูให้ หรือขอให้ช่วยเช็กข้อมูลด่วน |

<div id="topic-2-3-social-engineering-techniques" class="reading-topic-anchor"></div>

### 2.3.5 Common Social Engineering Techniques

เพื่อให้จำแนกเทคนิควิศวกรรมสังคมในข้อสอบได้แม่นยำ ควรมองแยกเป็น 3 กลุ่มตาม **ระดับความเจาะจงเป้าหมาย**, **ช่องทางและเรื่องราวปลอม** และ **การโจมตีทางกายภาพ**:

| เทคนิค (Technique) | กลไกและลักษณะสำคัญ | คำใบ้ในข้อสอบ (Exam Keywords) |
|---|---|---|
| **Phishing** | ข้อความหลอกลวงให้คลิกลิงก์ เปิดไฟล์แนบ หรือกรอกข้อมูลสำคัญ (การส่งหว่านวงกว้างมักเรียก *Bulk Phishing* ส่วนแบบเจาะจงคือ Spear Phishing / Whaling) | Fraudulent message, Click link, Malicious attachment |
| **Spear Phishing** | Phishing ที่ปรับแต่งข้อมูลเพื่อ **เจาะจงบุคคล แผนก หรือองค์กรใดองค์กรหนึ่ง** โดยเฉพาะ | Targeted individual/department, Tailored information |
| **Whaling** | รูปแบบย่อยของ Spear Phishing ที่พุ่งเป้า **ผู้บริหารระดับสูงหรือบุคคลสำคัญ (High-Profile Target)** | CEO, CFO, C-Level Executive, High-profile target |
| **Vishing** *(Voice Phishing)* | วิศวกรรมสังคมผ่าน **เสียงหรือการโทรศัพท์** | Voice, Phone call, Fake IT Helpdesk call |
| **Smishing** *(SMS Phishing)* | วิศวกรรมสังคมผ่าน **ข้อความ SMS / Text Message** บนมือถือ | SMS, Text message, Fake parcel/bank alert |
| **Pretexting** | การ **สร้างเรื่องราวหรือบทบาทสมมุติขึ้นล่วงหน้า** เพื่อชักจูงให้เหยื่อเชื่อและให้ข้อมูล (มักใช้ร่วมกับ Phishing, Vishing หรือ BEC) | Fabricated scenario, Invented identity/story, Fake auditor |
| **Tailgating** | แอบเดินตามผู้มีสิทธิ์ผ่านประตูควบคุมโดยที่เจ้าของสิทธิ์ **ไม่รู้ตัวหรือไม่ยินยอม** | Following closely without consent, Physical intrusion |
| **Piggybacking** | ขอเดินตามหรืออาศัยความเกรงใจให้ผู้มีสิทธิ์ **ยินยอมเปิดหรือจับประตูให้** | Asking authorized person to hold door, Courtesy deception |
| **Baiting** | วางเหยื่อล่อเพื่อกระตุ้นความอยากรู้อยากเห็นหรือความโลภ เช่น ทิ้ง USB ติดมัลแวร์ไว้ในลานจอดรถ | Dropped USB drive, Curiosity trap |
| **Shoulder Surfing** | แอบมองหน้าจอหรือแป้นพิมพ์ขณะเหยื่อกรอกรหัสผ่านหรือข้อมูลลับ | Looking over shoulder, Spying on screen/PIN |
| **Dumpster Diving** | คุ้ยถังขยะหาเอกสารลับ ใบเสร็จ หรือบันทึกรหัสผ่านที่ไม่ได้ทำลาย (Shredding) | Searching trash bins, Unshredded sensitive papers |

*ข้อสังเกตสำคัญปี 2026:* **Pretexting** คือมิติของ "เรื่องราวและบทบาทปลอม" จึงถูกใช้ผสมร่วมกับช่องทางอื่นได้เสมอ เช่น **Business Email Compromise (BEC)** และปัจจุบันผู้โจมตีมักใช้ **AI สร้างอีเมลที่แนบเนียน** รวมถึง **AI Deepfake Voice Cloning** เลียนแบบเสียงผู้บริหารเพื่อทำ Vishing ให้สมจริงยิ่งขึ้น

<section class="re-example">
<h4>กรณีศึกษา: การหยุดยั้ง BEC, Pretexting และ AI Voice Cloning ("นิรันดร์" ฝ่ายบัญชี)</h4>
<p><strong>1. สถานการณ์ตั้งต้น:</strong> เวลา <strong>16:30 น. วันศุกร์สิ้นเดือน</strong> "นิรันดร์" นักบัญชีการเงินได้รับอีเมลที่ปรากฏชื่อผู้ส่งเป็น CFO (ซึ่งกำลังเดินทางไปประชุมต่างประเทศ) หัวข้อว่า <em>"ด่วนที่สุด: โอนเงินชำระค่าสัญญาร่วมทุนต่างประเทศก่อน 17:00 น. มิฉะนั้นสัญญาจะถูกยกเลิก"</em> พร้อมแนบใบแจ้งหนี้และเลขบัญชีปลายทางใหม่</p>
<p><strong>2. กลลวงแบบผสมผสาน:</strong> ผู้โจมตีสืบข้อมูลจากโซเชียลมีเดีย (OSINT) จนรู้ว่า CFO อยู่บนเครื่องบิน จึงใช้ <strong>Pretexting</strong> บีบด้วย <strong>Urgency + Authority</strong> จากนั้นอีก 5 นาทีก็โทรเข้ามา (<strong>Vishing</strong>) พร้อมใช้ <strong>AI Voice Cloning</strong> เลียนแบบเสียง CFO เร่งให้โอนเงิน <strong>1.5 ล้านบาท</strong> ทันที โดยอ้างว่าสัญญาณกำลังจะขาดหายก่อนขึ้นเครื่องต่อ</p>
<p><strong>3. การรับมืออย่างถูกต้อง:</strong></p>
<ul class="re-rows">
<li>นิรันดร์สังเกตสัญญาณอันตราย (Red Flags): ความเร่งด่วนผิดปกติท้ายวันศุกร์ เลขบัญชีใหม่ และการสั่งข้ามขั้นตอนอนุมัติปกติ</li>
<li>ตรวจอีเมลแอดเดรสผู้ส่งอย่างละเอียดและพบว่าใช้โดเมนสะกดคล้ายของบริษัท (<strong>Typosquatting</strong>)</li>
<li>ปฏิบัติตามนโยบาย <strong>Dual Authorization (การอนุมัติสองคน)</strong> และ <strong>Out-of-Band Verification</strong> โดยติดต่อไปยังเลขานุการส่วนตัวและโทรเข้าหมายเลขทางการที่บันทึกไว้ของ CFO แทนการโทรกลับเบอร์ที่คนร้ายให้มา</li>
</ul>
<p><strong>4. ผลลัพธ์:</strong> ระงับการโอนเงิน 1.5 ล้านบาทได้ทันท่วงที และนิรันดร์กดปุ่ม <strong>Report Phishing</strong> ส่งหลักฐานให้ทีม SOC บล็อกโดเมนผู้โจมตีพร้อมแจ้งเตือนพนักงานทั้งองค์กร</p>
<p class="re-takeaway"><strong>บทเรียนสำคัญ:</strong> การป้องกัน Social Engineering ที่ได้ผลจริงต้องผสาน <em>ความตระหนักรู้ของบุคลากร + ขั้นตอนตรวจสอบแบบ Out-of-Band / Dual Authorization + ช่องทางรายงานเหตุที่รวดเร็ว</em></p>
</section>

<div id="topic-2-3-password-protection" class="reading-topic-anchor"></div>

### 2.3.6 Password Protection &amp; Modern Authentication

รหัสผ่านยังคงเป็นด่านยืนยันตัวตนหลักในหลายระบบ การปกป้องข้อมูลประจำตัว (Credentials) จึงต้องอาศัยความรับผิดชอบร่วมกันทั้งฝั่ง **ผู้ใช้งาน (End Users)** และ **องค์กร (Organization)**:

<div class="re-compare">
<section class="re-compare-item">
<h5>แนวปฏิบัติของพนักงานและผู้ใช้ (User Practices)</h5>
<ul class="re-rows">
<li>ตั้งรหัสผ่านที่แข็งแรงและไม่ซ้ำกัน (Strong &amp; Unique)</li>
<li>หลีกเลี่ยงการใช้รหัสผ่านซ้ำข้ามระบบ (No Password Reuse)</li>
<li>ไม่แชร์รหัสผ่านให้ผู้อื่นแม้ผู้ขอจะอ้างเป็นฝ่าย IT</li>
<li>หลีกเลี่ยงข้อมูลที่คาดเดาได้ง่าย เช่น วันเกิด หรือชื่อบริษัท</li>
<li>ใช้ <strong>Password Manager</strong> เมื่อเหมาะสม</li>
<li>เปิดใช้งาน <strong>MFA</strong> ทุกบัญชีที่รองรับ</li>
<li>รายงานทันทีเมื่อสงสัยว่าข้อมูลประจำตัวรั่วไหล</li>
</ul>
</section>
<section class="re-compare-item">
<h5>หน้าที่ขององค์กร (Organizational Controls)</h5>
<ul class="re-rows">
<li><strong>Establish Authentication Policies:</strong> กำหนดนโยบายยืนยันตัวตนตามระดับความเสี่ยง (เช่น บังคับใช้ MFA)</li>
<li><strong>Protect Stored Credentials:</strong> ปกป้องข้อมูลรหัสผ่านที่จัดเก็บอย่างปลอดภัย ห้ามเก็บเป็น Plaintext</li>
<li><strong>Implement Access Controls:</strong> จำกัดสิทธิ์ตามหลัก <strong>Least Privilege</strong></li>
<li><strong>Monitor Suspicious Authentication:</strong> เฝ้าระวังการล็อกอินผิดปกติ เช่น ล็อกอินพร้อมกันจากคนละประเทศ หรือการสุ่มรหัสซ้ำ</li>
<li><strong>Encourage Phishing-Resistant Auth:</strong> ส่งเสริมการยืนยันตัวตนที่ต้านทานฟิชชิงเมื่อเหมาะสม</li>
</ul>
</section>
</div>

#### จุดเน้นทางเทคนิคและข้อควรระวังสำหรับข้อสอบ

- **นโยบายความยาวรหัสผ่านตาม NIST SP 800-63B-4:** เน้นความยาวของ Passphrase และการตรวจเทียบกับรายการรหัสผ่านที่เคยรั่วไหล โดยตาม **NIST SP 800-63B-4** รหัสผ่านที่ใช้เป็นปัจจัยเดียว (Single-Factor) ต้องยาว **อย่างน้อย 15 ตัวอักษร** ส่วนกรณีที่ใช้เฉพาะร่วมกับ MFA อาจกำหนดสั้นลงได้แต่ **ไม่น้อยกว่า 8 ตัวอักษร** *(หมายเหตุ: ตัวเลขนี้เป็นข้อกำหนดเฉพาะของ NIST SP 800-63B-4 ไม่ใช่กฎหมายหรือเกณฑ์ตายตัวเหมือนกันทุกองค์กร)*
- **การจัดเก็บรหัสผ่านอย่างปลอดภัย:** ระบบต้องเก็บด้วย **Password Hashing ที่เหมาะสมร่วมกับ Unique Salt และค่า Cost (Work Factor)** ห้ามเก็บเป็นข้อความธรรมดา (Plaintext) และอย่าสับสนกับ **Encryption** (ซึ่งเป็นมาตรการเสริมที่ถอดรหัสกลับได้ แยกจาก Hashing &amp; Salting) หรือ **Display Masking** (การปิดบังตัวเลขบางส่วนตอนแสดงผลบนหน้าจอ)
- **MFA vs. Phishing-Resistant Authentication:**
  - **MFA** ต้องใช้ปัจจัยอย่างน้อย 2 ประเภทที่แตกต่างกัน (*Something You Know / Have / Are* — การใช้รหัสผ่านคู่กับ PIN ถือเป็นหมวด Know ทั้งคู่ จึงไม่ใช่ MFA)
  - แม้ MFA แบบดั้งเดิม (เช่น SMS OTP หรือ Push Notification) จะช่วยลดความเสี่ยงได้มาก แต่ยังอาจถูกหลอกด้วย **Adversary-in-the-Middle (AiTM)** หรือ **MFA Fatigue** ได้
  - องค์กรจึงควรส่งเสริม **Phishing-Resistant Authentication** (เช่น **FIDO2 / WebAuthn, Hardware Security Keys หรือ Passkeys**) ซึ่งใช้ Public-Key Cryptography ผูกกับโดเมนเว็บไซต์จริงโดยตรง (Origin-Bound) ช่วยต้านทานการหลอกส่งรหัสให้เว็บปลอมได้ดีขึ้น อย่างไรก็ตาม *ยังต้องปกป้องอุปกรณ์ เซสชัน และกระบวนการกู้คืนบัญชีควบคู่กัน ไม่ใช่การรับประกันว่าจะป้องกันการยึดบัญชีได้ทุกกรณี*

</section>

<section class="reading-objective-section reading-structured-objective" id="obj-2-4">

## Objective 2.4: Measure cybersecurity effectiveness

การติดตั้งเครื่องมือหรือเขียนนโยบายให้ครบถ้วนยังไม่เพียงพอที่จะยืนยันว่าองค์กรปลอดภัยจริง องค์กรจึงต้อง **วัดผลและติดตามผลอย่างต่อเนื่อง (Measured and Monitored)** เพื่อพิสูจน์ว่ามาตรการที่ลงทุนไปทำงานได้ตามวัตถุประสงค์และสื่อสารให้ผู้บริหารตัดสินใจบนข้อเท็จจริงได้

<div id="topic-2-4-measurement-rationale" class="reading-topic-anchor"></div>

### 2.4.1 Rationale for Security Measurement

การวัดและติดตามผลโครงการความมั่นคงปลอดภัยช่วยองค์กรบรรลุเป้าหมายสำคัญ 7 ประการ:

<ul class="re-rows">
<li><strong>Verify Control Effectiveness:</strong> ตรวจสอบว่า Security Controls ที่ติดตั้งไว้ทำงานได้จริงและลดความเสี่ยงได้ตามที่ตั้งใจ</li>
<li><strong>Identify Weaknesses &amp; Gaps:</strong> ค้นหาจุดอ่อน ข้อบกพร่อง หรือช่องว่างด้านความปลอดภัยก่อนที่ผู้โจมตีจะใช้ประโยชน์</li>
<li><strong>Track Security Performance Over Time:</strong> ติดตามความคืบหน้าและแนวโน้มของสถานะความปลอดภัยในแต่ละช่วงเวลา</li>
<li><strong>Support Risk-Based Decision Making:</strong> สนับสนุนการตัดสินใจจัดสรรงบประมาณและทรัพยากรบนพื้นฐานข้อมูลความเสี่ยงจริง</li>
<li><strong>Demonstrate Compliance:</strong> แสดงหลักฐานที่เป็นรูปธรรมต่อผู้ตรวจสอบและหน่วยงานกำกับดูแล</li>
<li><strong>Communicate with Management:</strong> แปลงข้อมูลเชิงเทคนิคให้เป็นข้อมูลที่ผู้บริหารและคณะกรรมการเข้าใจและนำไปตัดสินใจได้</li>
<li><strong>Identify Areas for Continuous Improvement:</strong> ชี้เป้ากระบวนการที่ต้องปรับปรุงอย่างต่อเนื่องตามวงจร <em>ตั้งเป้าหมาย → เลือกตัวชี้วัด → เก็บข้อมูลสม่ำเสมอ → เทียบเกณฑ์ → แก้ไข → วัดผลซ้ำ</em></li>
</ul>

<div id="topic-2-4-metrics-characteristics" class="reading-topic-anchor"></div>

### 2.4.2 Security Metrics Characteristics

**Security Metric (ตัวชี้วัดความปลอดภัย)** คือ **ค่าที่กำหนดและวัดได้ (Defined Measurable Value)** — เช่น จำนวน (Count), ร้อยละ (Percentage), อัตราส่วน (Ratio) หรือค่าเฉลี่ย (Average) — ที่ใช้ประเมินผลการดำเนินงาน (Performance) หรือประสิทธิผล (Effectiveness) ของกิจกรรม กระบวนการ หรือ Control ด้าน Cybersecurity

ตัวอย่างตัวชี้วัดที่พบในองค์กร ได้แก่ จำนวน Security Incidents, จำนวน Vulnerabilities, ร้อยละของระบบที่ติดตั้ง Patch, MTTD และ MTTR หรือจัดตามขอบเขตงานดังนี้:

| ขอบเขตงาน (Domain Area) | ตัวอย่าง Security Metric |
|---|---|
| **Vulnerability Management** | ร้อยละของช่องโหว่วิกฤต (Critical Vulnerabilities) ที่ได้รับการแก้ไขภายในเวลาที่กำหนด |
| **Incident Response** | MTTR — ระยะเวลาเฉลี่ยที่ใช้ตอบสนองต่อเหตุการณ์ความปลอดภัย |
| **Security Awareness** | ร้อยละของพนักงานที่ผ่านการอบรม Security Awareness Training |
| **Patch Management** | ร้อยละของระบบที่ผ่านเกณฑ์ข้อกำหนดการติดตั้ง Patch (เช่น 91 จาก 100 ระบบ = 91%) |

#### ลักษณะของตัวชี้วัดที่ดี 4 ประการ

<ul class="re-rows">
<li><strong>Relevant (ตรงประเด็น):</strong> เกี่ยวข้องโดยตรงกับวัตถุประสงค์ด้านความปลอดภัยหรือเป้าหมายธุรกิจที่ต้องการประเมิน</li>
<li><strong>Measurable (วัดค่าได้จริง):</strong> มีนิยามชัดเจน ไม่กำกวม และวัดออกมาเป็นค่าที่ตรวจสอบได้</li>
<li><strong>Consistent (สม่ำเสมอ):</strong> ใช้ขอบเขต (Scope) วันตัดรอบ (Cut-off Date) และวิธีเก็บข้อมูลแบบเดียวกันในทุกช่วงเวลา เพื่อให้เปรียบเทียบเดือนต่อเดือนได้อย่างน่าเชื่อถือ</li>
<li><strong>Meaningful to the Intended Audience (มีความหมายต่อผู้รับสาร):</strong> สื่อสารตรงกับสิ่งที่ผู้อ่านต้องใช้ตัดสินใจ (เช่น ผู้บริหารมองภาพรวมความเสี่ยง ขณะที่วิศวกรดูรายละเอียดเชิงปฏิบัติการ)</li>
</ul>

<div id="topic-2-4-mttd-mttr" class="reading-topic-anchor"></div>

### 2.4.3 Incident Response Metrics: MTTD &amp; MTTR

ในการวัดประสิทธิภาพการตรวจจับและรับมือเหตุการณ์ความปลอดภัย มีตัวชี้วัดเชิงเวลา 2 ตัวที่ออกสอบบ่อย:

<div class="re-compare">
<section class="re-compare-item">
<h5>MTTD — Mean Time to Detect</h5>
<p><strong>เวลาเฉลี่ยในการตรวจพบ:</strong> วัดตั้งแต่เหตุการณ์บุกรุกหรือความผิดปกติเริ่มเกิดขึ้นในระบบ จนกระทั่งทีมความปลอดภัยตรวจพบ</p>
<p>ค่า MTTD ยิ่งต่ำ สะท้อนว่าระบบเฝ้าระวังและตรวจจับ (Monitoring / IDS / SIEM) ทำงานได้เร็วขึ้น</p>
</section>
<section class="re-compare-item">
<h5>MTTR — Mean Time to Respond (ต้องระบุนิยามให้ชัด)</h5>
<p><strong>ตามกรอบบทเรียน Domain 2 นี้:</strong> หมายถึง <strong>เวลาเฉลี่ยในการตอบสนองต่อ Security Incident</strong></p>
<p><strong>ข้อควรระวังสำคัญ:</strong> คำย่อ MTTR ในวงการถูกใช้ได้หลายความหมาย (<em>Respond, Remediate, Repair หรือ Restore/Resolve</em>) จึงต้องระบุชื่อเต็มและจุดเริ่ม–จุดสิ้นสุดของการวัดทุกครั้งก่อนคำนวณหรือเปรียบเทียบ</p>
</section>
</div>

<section class="re-worked-example">
<h4>ตัวอย่างการคำนวณ MTTD (ค่าเฉลี่ย ไม่ใช่เหตุการณ์เดียว)</h4>
<p>ในรอบเดือนที่ผ่านมา องค์กรพบเหตุการณ์ความปลอดภัย 3 ครั้ง โดยแต่ละครั้งใช้เวลาตั้งแต่เกิดเหตุจนตรวจพบเท่ากับ <strong>10 นาที</strong>, <strong>20 นาที</strong> และ <strong>30 นาที</strong>:</p>
<p><code>MTTD = (10 + 20 + 30) / 3 = 20 นาที</code></p>
<p class="re-takeaway"><strong>ข้อควรจำ:</strong> MTTD และ MTTR เป็น <em>ค่าเฉลี่ยจากหลายเหตุการณ์</em> หากองค์กรตั้งเป้า MTTD &lt; 1 ชั่วโมง (60 นาที) ค่าเฉลี่ย 20 นาทีถือว่าอยู่ในเกณฑ์ที่กำหนด และเมื่อเจอคำว่า MTTR ในโจทย์ ให้ตรวจความหมายและขอบเขตเวลาที่โจทย์ระบุทุกครั้ง</p>
</section>

<div id="topic-2-4-kpi-vs-kri" class="reading-topic-anchor"></div>

### 2.4.4 Key Performance (KPI) vs. Risk (KRI) Indicators

การแยกแยะ **KPI** กับ **KRI** เป็นหัวใจสำคัญของ Objective 2.4 ทั้งสองอย่างล้วนเป็น Security Metric แต่ต่างกันที่ **คำถามที่ต้องการตอบและวัตถุประสงค์ในการตีความ**:

<div class="re-compare">
<section class="re-compare-item">
<h5>KPI — Key Performance Indicator</h5>
<p><strong>จุดเน้น:</strong> วัด <strong>ผลการดำเนินงาน (Performance)</strong> เทียบกับวัตถุประสงค์หรือเป้าหมายที่กำหนดไว้</p>
<p><strong>คำถามหลัก:</strong> <em>"เราทำได้ตามเป้าหมายที่ตั้งไว้แค่ไหน?"</em></p>
<p><strong>ตัวอย่าง:</strong> ร้อยละของช่องโหว่วิกฤตที่ติดตั้ง Patch ภายใน 15 วัน (เป้า ≥ 95%), ร้อยละของพนักงานที่ผ่านการอบรมตามกำหนด</p>
</section>
<section class="re-compare-item">
<h5>KRI — Key Risk Indicator</h5>
<p><strong>จุดเน้น:</strong> ให้ <strong>สัญญาณเตือนล่วงหน้า (Early Warning)</strong> ว่าความเสี่ยงขององค์กรกำลังเพิ่มขึ้นหรือลดลงก่อนเกิดเหตุใหญ่</p>
<p><strong>คำถามหลัก:</strong> <em>"ระดับความเสี่ยงกำลังเปลี่ยนแปลงไปในทิศทางใด?"</em></p>
<p><strong>ตัวอย่าง:</strong> จำนวนช่องโหว่วิกฤตที่ยังไม่แพตช์, จำนวนบัญชีสิทธิ์สูงที่ไม่มี MFA, จำนวน Control ที่ล้มเหลว, จำนวนระบบที่หมดอายุการสนับสนุน (Unsupported Systems), ร้อยละของระบบสำคัญที่ไม่มี Tested Backups, การเพิ่มขึ้นของ Phishing Reports และ <strong>AI Model Drift</strong> (ความแม่นยำของโมเดล AI ด้านความปลอดภัยที่เสื่อมลงตามเวลา)</p>
</section>
</div>

| มิติเปรียบเทียบ | Key Performance Indicator (KPI) | Key Risk Indicator (KRI) |
|---|---|---|
| **Primary Focus** | **Performance** (ความสำเร็จเทียบเป้าหมาย) | **Risk** (แนวโน้มและสัญญาณเตือนความเสี่ยง) |
| **Nature of Metric** | วัดความก้าวหน้าต่อ Performance Objective | เตือนภัยล่วงหน้า (Early Indication) ก่อนความเสี่ยงกลายเป็นเหตุใหญ่ |
| **ตัวอย่างคู่เปรียบเทียบ** | % ช่องโหว่วิกฤตที่แพตช์เสร็จภายใน 15 วัน | จำนวนช่องโหว่วิกฤตที่ยังค้างไม่ได้แพตช์ |

> **กับดักการตีความที่ควรระวัง:** (1) ตัวเลขเดียวกันอาจทำหน้าที่เป็นได้ทั้ง KPI หรือ KRI ขึ้นอยู่กับ **วัตถุประสงค์และวิธีตีความ** ไม่ได้ตัดสินจากชื่อตัวเลขเพียงอย่างเดียว และ (2) การที่ *Phishing Reports เพิ่มขึ้น* อาจหมายถึงองค์กรถูกโจมตีมากขึ้น **หรือ** พนักงานตื่นตัวและรายงานเก่งขึ้นก็ได้ จึงต้องพิจารณาบริบทและตัวชี้วัดอื่นประกอบเสมอ

<div id="topic-2-4-dashboards" class="reading-topic-anchor"></div>

### 2.4.5 Security Dashboards: Operational Visualization

**Security Dashboard** คือการนำเสนอข้อมูลและตัวชี้วัดความปลอดภัยในรูปแบบ **ภาพและแผนภูมิ (Visual Representation)** เช่น **Charts, Graphs, Tables และ Trend Indicators** เพื่อช่วยให้ผู้ดูแลระบบและผู้บริหารมองเห็นภาพรวมและแนวโน้มได้อย่างรวดเร็ว ตอบคำถามว่า *"ตอนนี้ภาพรวมและแนวโน้มของสถานการณ์ความปลอดภัยเป็นอย่างไร?"*

<section class="re-example">
<h4>สิ่งที่ Security Dashboard นิยมรวบรวมไว้ในหน้าจอเดียว</h4>
<ul class="re-rows">
<li><strong>Current Security Status:</strong> สถานะภาพรวมของระบบป้องกันและการแจ้งเตือนหลัก</li>
<li><strong>Security Incidents:</strong> จำนวนและแนวโน้มเหตุการณ์ที่เปิดอยู่หรือแก้ไขแล้วในรอบสัปดาห์/เดือน</li>
<li><strong>Vulnerability Levels:</strong> การกระจายตัวของช่องโหว่ตามระดับความรุนแรง (Critical / High / Medium)</li>
<li><strong>Patch Compliance &amp; Risk Trends:</strong> แนวโน้มอัตราการติดตั้งแพตช์และเส้นแนวโน้มความเสี่ยงเมื่อเทียบกับช่วงก่อนหน้า</li>
</ul>
<p class="re-takeaway"><strong>ข้อควรระวังเรื่องรอบอัปเดต (Refresh Cadence):</strong> Dashboard อาจอัปเดตเป็นระยะ (Periodic) หรือใกล้เวลาจริง (Near Real-Time) ขึ้นอยู่กับการเก็บข้อมูลและการออกแบบระบบรายงาน <em>รูปแบบภาพไม่ได้รับประกันว่าข้อมูลเป็น Real-Time เสมอไป</em> จึงควรตรวจสอบเวลาอัปเดตล่าสุด (Last Updated Timestamp) และบริบทของตัวเลขประกอบทุกครั้ง</p>
</section>

<div id="topic-2-4-scorecards" class="reading-topic-anchor"></div>

### 2.4.6 Security Scorecards: Benchmark Comparison

**Security Scorecard** คือเครื่องมือที่สรุปและเปรียบเทียบ **ผลงานจริง (Actual)** เทียบกับ **เป้าหมายที่กำหนดไว้ล่วงหน้า (Predefined Targets)** เพื่อช่วยติดตามความคืบหน้า ชี้จุดที่เป็นช่องว่าง (Gaps) สื่อสารต่อผู้บริหาร และสร้างความรับผิดชอบ (Accountability) ตอบคำถามว่า *"เราทำได้ถึงเป้าหมายที่ตกลงกันไว้หรือยัง?"*

ตัวอย่างตาราง Security Scorecard จากบทเรียน:

| ขอบเขตงาน (Area) | เป้าหมาย (Target) | ผลงานจริง (Actual) | สถานะประเมิน (Status) |
|---|---:|---:|---|
| **Patch Compliance** | 95% | 91% | **Needs Improvement** (ต่ำกว่าเป้า 4 จุด) |
| **MFA Adoption** | 100% | 97% | **Needs Improvement** (ยังมีบัญชีตกค้าง) |
| **Security Training** | 95% | 98% | **On Target** (สูงกว่าเกณฑ์เป้าหมาย) |
| **Critical Vulnerabilities** | &lt; 10 | 12 | **Needs Attention** (สูงเกินเพดานที่กำหนด) |

**วิธีอ่าน Scorecard ให้ถูกต้อง:** อย่าใช้กฎตายตัวว่า *"Actual มากกว่า Target แปลว่าดี"* เพราะบางตัวชี้วัดอย่าง **Patch Compliance, MFA Adoption และ Training Completion** ค่ายิ่งสูงยิ่งดี แต่สำหรับจำนวน **Critical Vulnerabilities** ค่ายิ่งต่ำยิ่งดี (Actual 12 เกินเกณฑ์ `< 10` จึงต้องเร่งแก้ไข)

<div id="topic-2-4-reports" class="reading-topic-anchor"></div>

### 2.4.7 Cybersecurity Reports: Formal Communication

**Cybersecurity Report** คือเอกสารรายงานทางการที่ให้ **ข้อมูลรายละเอียดเชิงลึก (Detailed Information)** เพื่อสื่อสารแก่ผู้บริหารระดับสูง คณะกรรมการบริษัท ผู้ตรวจสอบ (Auditors) หรือหน่วยงานกำกับดูแล ตอบคำถามว่า *"เกิดอะไรขึ้น เพราะอะไร มีผลกระทบอย่างไร และองค์กรควรตัดสินใจทำอะไรต่อไป?"*

เนื้อหาหลัก 7 ส่วนที่มักปรากฏใน Cybersecurity Report ได้แก่:

<ul class="re-rows">
<li><strong>Security Incidents:</strong> สรุปเหตุการณ์สำคัญ สาเหตุหลัก (Root Cause) และผลกระทบทางธุรกิจ</li>
<li><strong>Vulnerability Status:</strong> สถานะช่องโหว่สำคัญและความคืบหน้าการแก้ไข</li>
<li><strong>Risk Trends:</strong> แนวโน้มการเปลี่ยนแปลงของความเสี่ยงตลอดรอบรายงาน</li>
<li><strong>Compliance Findings:</strong> ผลการตรวจประเมินการปฏิบัติตามกฎหมาย มาตรฐาน และนโยบาย</li>
<li><strong>Control Effectiveness:</strong> ผลประเมินว่ามาตรการควบคุมทำงานได้ตามคาดหวังหรือไม่</li>
<li><strong>Security Metrics:</strong> ตัวเลขตัวชี้วัดประกอบหลักฐานการวิเคราะห์</li>
<li><strong>Recommended Actions:</strong> <strong>ข้อเสนอแนะเชิงกลยุทธ์และแผนแก้ไข</strong> พร้อมผู้รับผิดชอบและกำหนดเวลา เพื่อสนับสนุนการตัดสินใจของผู้บริหาร</li>
</ul>

<div class="re-compare">
<section class="re-compare-item">
<h5>Dashboard</h5>
<p><strong>Visualize</strong> — มองภาพรวมและแนวโน้มผ่านกราฟ/ตารางตามรอบอัปเดต</p>
</section>
<section class="re-compare-item">
<h5>Scorecard</h5>
<p><strong>Compare</strong> — เทียบผลงานจริง (Actual) กับเป้าหมาย (Target) เพื่อชี้ช่องว่าง</p>
</section>
<section class="re-compare-item">
<h5>Report</h5>
<p><strong>Communicate</strong> — อธิบายรายละเอียด สาเหตุ ผลกระทบ และข้อเสนอแนะ (Recommended Actions)</p>
</section>
</div>

<div id="topic-2-4-memory-aid" class="reading-topic-anchor"></div>

### 2.4.8 The 6-Part Measurement Memory Aid

เพื่อทบทวนคำศัพท์ทั้ง 6 คำใน Objective 2.4 โดยไม่สับสน เราสามารถจัดกลุ่มตาม **หน้าที่การใช้งาน** เป็น 2 กลุ่ม คือกลุ่ม **"สิ่งที่ใช้วัด" (Measures)** และกลุ่ม **"รูปแบบการสื่อสาร" (Communication)** ทั้งนี้ *การจัดกลุ่มนี้เป็นเครื่องมือช่วยจำ ไม่ใช่ลำดับขั้นตายตัวที่ทุกองค์กรต้องทำเรียงกัน* และรูปแบบนำเสนอหนึ่ง (เช่น Report หรือ Dashboard) สามารถรวบรวมตัวชี้วัดได้หลายประเภทพร้อมกัน

<figure class="re-figure">
<div class="re-compare">
<section class="re-compare-item">
<h5>กลุ่มที่ 1: ตัวชี้วัด (Measures)</h5>
<ul class="re-rows">
<li><strong>Metric → Measure</strong><p>ค่าที่กำหนดและวัดได้ (จำนวน ร้อยละ อัตราส่วน ค่าเฉลี่ย) เพื่อประเมินกิจกรรมหรือ Control</p></li>
<li><strong>KPI → Performance</strong><p>วัดความก้าวหน้าของผลการดำเนินงานเทียบกับวัตถุประสงค์ที่กำหนด</p></li>
<li><strong>KRI → Risk</strong><p>สัญญาณเตือนภัยล่วงหน้าเมื่อแนวโน้มความเสี่ยงเพิ่มขึ้นหรือลดลง</p></li>
</ul>
</section>
<section class="re-compare-item">
<h5>กลุ่มที่ 2: การนำเสนอและสื่อสาร (Communication)</h5>
<ul class="re-rows">
<li><strong>Dashboard → Visualize</strong><p>แสดงภาพรวมและแนวโน้มด้วยกราฟ/ตารางตามรอบอัปเดต (Periodic หรือ Near Real-Time)</p></li>
<li><strong>Scorecard → Compare against Targets</strong><p>เทียบผลจริง (Actual) กับเป้าหมาย (Target) เพื่อชี้จุดที่ต้องปรับปรุง</p></li>
<li><strong>Report → Communicate</strong><p>รายงานรายละเอียดเชิงลึก ผลตรวจ และข้อเสนอแนะเชิงบริหาร (Recommended Actions)</p></li>
</ul>
</section>
</div>
<figcaption><strong>รอบอัปเดต (Refresh cadence):</strong> Dashboard อาจอัปเดตเป็นระยะหรือใกล้เวลาจริงขึ้นกับการเก็บข้อมูลและการรายงาน; ตัวชี้วัดที่ดีควรมีคุณสมบัติ Relevant, Measurable, Consistent และ Meaningful</figcaption>
</figure>

#### ตารางจับคีย์เวิร์ดในโจทย์สอบ (Exam Keyword Trigger Matrix)

| แนวคิด / เครื่องมือ | คำสำคัญที่พบบ่อยในโจทย์ | วัตถุประสงค์หลัก | ตัวอย่างการใช้งาน |
|---|---|---|---|
| **Metric** | Defined measurable value; Count, percentage, ratio or average | ค่าที่กำหนดและวัดอย่างสม่ำเสมอเพื่อประเมินผลงานหรือความเสี่ยง | จำนวนช่องโหว่ที่ตรวจพบประจำเดือน |
| **KPI** | Performance target; Progress toward goal; Success rate | วัดความก้าวหน้าเทียบเป้าหมายการดำเนินงาน | ร้อยละของช่องโหว่วิกฤตที่แพตช์เสร็จใน 15 วัน (เป้า 95%) |
| **KRI** | Early warning; Escalating risk; Threshold exceeded | เตือนภัยล่วงหน้าเมื่อระดับความเสี่ยงเพิ่มสูงขึ้น | จำนวนบัญชีผู้ดูแลระบบสิทธิ์สูงที่ยังไม่มี MFA (&gt; 0 บัญชี) |
| **Dashboard** | Visual representation; Operational view; Trends *(refresh cadence varies)* | แสดงภาพรวมและแนวโน้มผ่านชาร์ต/กราฟ โดยความสดของข้อมูลขึ้นกับรอบอัปเดต | หน้าจอ SOC แสดงแนวโน้มเหตุการณ์ (เช่น แบบตั้งค่าอัปเดตใกล้เวลาจริง) |
| **Scorecard** | Actual vs. Target; Periodic benchmark; Gaps | เทียบผลงานจริงกับเป้าหมายที่ตกลงไว้เพื่อชี้ช่องว่าง | ตารางประเมินรายไตรมาสเทียบ Patch 91% กับเป้า 95% |
| **Report** | Formal documentation; Detailed findings; Recommended actions | สื่อสารรายละเอียดเชิงลึกและข้อเสนอแนะต่อผู้บริหาร/ผู้ตรวจสอบ | รายงานความปลอดภัยประจำปีเสนอต่อคณะกรรมการบริษัท |

*หมายเหตุการวิเคราะห์ข้อสอบ:* คีย์เวิร์ดในตารางเป็นแนวทางช่วยสังเกตเบื้องต้น แต่ควรอ่านบริบทและคำถามหลักของโจทย์เสมอ เพราะบางสถานการณ์อาจกล่าวถึงหลายเครื่องมือพร้อมกัน

</section>

<section class="reading-objective-section reading-review-section reading-structured-objective" id="domain-2-review">

## Domain 2 Summary, Key Distinctions &amp; Review Scenarios

ส่วนนี้รวบรวมจุดเปรียบเทียบที่สับสนบ่อยที่สุด 12 คู่, ข้อควรระวังสำหรับข้อสอบ 17 ข้อ และสถานการณ์จำลอง 12 กรณีครอบคลุมทั้ง 4 วัตถุประสงค์ใน Domain 2 เพื่อให้คุณทบทวนความเชื่อมโยงทั้งหมดได้ในที่เดียว

<div id="topic-2-review-scenarios" class="reading-topic-anchor"></div>

### Domain 2 Review &amp; Practical Analysis
<span id="topic-2-4-review-scenarios" class="reading-topic-anchor" aria-hidden="true"></span>

#### 1. 12 คู่แนวคิดที่มักสับสนในข้อสอบ (Concept Distinctions)

<ul class="re-rows">
<li><strong>1. GRC vs. GRC Tool</strong><p><strong>GRC</strong> คือแนวทางและกลยุทธ์การกำกับดูแล บริหารความเสี่ยง และทำตามข้อกำหนดระดับองค์กร — ส่วน <strong>GRC Tool</strong> คือแพลตฟอร์มซอฟต์แวร์ที่ใช้ช่วยรวมศูนย์และติดตามข้อมูลงาน GRC</p></li>
<li><strong>2. Risk Register vs. Risk Assessment</strong><p><strong>Risk Register</strong> คือเอกสารทะเบียนบันทึกรายการความเสี่ยงพร้อมสถานะและผู้รับผิดชอบ — ส่วน <strong>Risk Assessment</strong> คือกิจกรรมและกระบวนการระบุ วิเคราะห์ และประเมินระดับความเสี่ยง</p></li>
<li><strong>3. BC vs. BCP</strong><p><strong>Business Continuity (BC)</strong> คือความสามารถในการดำเนินธุรกิจต่อเนื่องระหว่างเหตุหยุดชะงัก — ส่วน <strong>BCP</strong> คือเอกสารแผนปฏิบัติการที่ระบุขั้นตอนรักษาการดำเนินงานสำคัญ</p></li>
<li><strong>4. DR vs. DRP</strong><p><strong>Disaster Recovery (DR)</strong> คือกระบวนการและความสามารถในการกู้คืนโครงสร้างพื้นฐาน IT และข้อมูล — ส่วน <strong>DRP</strong> คือเอกสารแผนทางเทคนิคที่ระบุขั้นตอนและเครื่องมือฟื้นฟูระบบ IT</p></li>
<li><strong>5. BC vs. DR</strong><p><strong>BC</strong> ครอบคลุมภาพรวมทั้งธุรกิจ (People, Processes, Facilities, Suppliers, Technology) — ส่วน <strong>DR</strong> เจาะจงฝั่ง IT (Systems, Networks, Servers, Data) โดย DR สนับสนุน BC (<strong>DR ⊂ BC</strong>)</p></li>
<li><strong>6. RTO vs. RPO</strong><p><strong>RTO</strong> คือเป้าหมายเวลากู้คืนระบบเดินหน้าหลังเกิดเหตุ (ต้องเผื่อเวลาตรวจสอบและป้อนงานค้างให้ทัน MTD) — ส่วน <strong>RPO</strong> คือช่วงเวลาของข้อมูลย้อนหลังสูงสุดที่ยอมสูญเสียได้นับย้อนกลับไปยังจุดสำรองล่าสุด</p></li>
<li><strong>7. Security Awareness vs. Security Culture</strong><p><strong>Security Awareness</strong> คือความรู้ความเข้าใจและการสังเกตภัยคุกคามของแต่ละบุคคล — ส่วน <strong>Security Culture</strong> คือสภาพแวดล้อมและค่านิยมร่วมที่ทุกคนปฏิบัติจนเป็นนิสัยในชีวิตประจำวัน</p></li>
<li><strong>8. Phishing vs. Spear Phishing</strong><p><strong>Phishing</strong> คือข้อความหลอกลวงเพื่อเอาข้อมูลหรือให้กระทำสิ่งที่เป็นอันตราย (แบบส่งวงกว้างเรียก <em>Bulk Phishing</em>) — ส่วน <strong>Spear Phishing</strong> ปรับแต่งข้อมูลเฉพาะเจาะจงไปยังบุคคล แผนก หรือองค์กรเป้าหมาย</p></li>
<li><strong>9. Spear Phishing vs. Whaling</strong><p><strong>Spear Phishing</strong> เจาะจงบุคคล ทีม หรือองค์กรใดก็ได้ — ส่วน <strong>Whaling</strong> เป็นประเภทย่อยที่พุ่งเป้าผู้บริหารระดับสูง (C-Level Executives) หรือบุคคลสำคัญโดยเฉพาะ</p></li>
<li><strong>10. Vishing vs. Smishing</strong><p><strong>Vishing</strong> หลอกลวงผ่านเสียงหรือการโทรศัพท์ (Voice) — ส่วน <strong>Smishing</strong> หลอกลวงผ่านข้อความ SMS บนโทรศัพท์มือถือ</p></li>
<li><strong>11. KPI vs. KRI</strong><p><strong>KPI</strong> วัดความก้าวหน้าเทียบเป้าหมายการดำเนินงาน (Performance) — ส่วน <strong>KRI</strong> ส่งสัญญาณเตือนภัยล่วงหน้าถึงแนวโน้มการเปลี่ยนแปลงของความเสี่ยง (Risk Exposure)</p></li>
<li><strong>12. Dashboard vs. Scorecard vs. Report</strong><p><strong>Dashboard</strong> = <em>Visualize</em> (ภาพรวมและแนวโน้มตามรอบอัปเดต Periodic / Near Real-Time) · <strong>Scorecard</strong> = <em>Compare</em> (Actual vs. Target) · <strong>Cybersecurity Report</strong> = <em>Communicate</em> (รายละเอียดเชิงลึก ข้อค้นพบ และ Recommended Actions)</p></li>
</ul>

#### 2. 17 จุดจำและกับดักข้อสอบสำคัญ (Exam Traps &amp; High-Yield Takeaways)

**กลุ่ม 2.1 — GRC, Frameworks &amp; Risk Register:**

- ถามถึง **"เอกสารบันทึกและติดตามรายการความเสี่ยงที่ระบุได้"** → **Risk Register**
- ถามถึง **"ผู้มีอำนาจและความรับผิดชอบสูงสุดในการจัดการความเสี่ยง"** → **Risk Owner**
- ถามถึง **"การจัดตั้งและปรับปรุงระบบ ISMS อย่างต่อเนื่อง"** → **ISO/IEC 27001**
- ถามถึง **"กรอบการกำกับดูแลและจัดการ IT ระดับองค์กร"** → **COBIT**
- ถามถึง **"กรอบการจัดการและลดความเสี่ยงด้านไซเบอร์"** → **NIST CSF**

**กลุ่ม 2.2 — Redundancy, BC/DR &amp; Recovery Metrics:**

- ถามถึง **"รักษาการดำเนินงานของธุรกิจให้ทำต่อไปได้"** → **BC / BCP** (แยกตามว่าถามความสามารถหรือเอกสารแผน)
- ถามถึง **"กู้คืนเซิร์ฟเวอร์ ฐานข้อมูล แอปพลิเคชัน หรือโครงข่าย IT"** → **DR / DRP**
- ถามถึง **"เป้าหมายระยะเวลาสูงสุดสำหรับกู้คืนระบบหรือบริการ"** → **RTO** (Recovery Time Objective)
- ถามถึง **"ปริมาณข้อมูลสูงสุดที่ยอมสูญเสียได้วัดเป็นเวลา"** → **RPO** (Recovery Point Objective)

**กลุ่ม 2.3 — Security Awareness &amp; Social Engineering:**

- ถามถึง **"การชักจูงหรือหลอกลวงทางจิตวิทยาเพื่อเอาข้อมูลหรือให้กระทำการ"** → **Social Engineering**
- ถามถึง **"การหลอกลวงพุ่งเป้าไปที่ผู้บริหารระดับสูง (C-Level)"** → **Whaling**
- ถามถึง **"การหลอกลวงผ่านการโทรศัพท์หรือเสียง"** → **Vishing**
- ถามถึง **"การสร้างเรื่องราวหรือสถานการณ์สมมุติขึ้นมาลวง"** → **Pretexting**

**กลุ่ม 2.4 — Measurement, KPI/KRI &amp; Reporting:**

- ถามถึง **"สัญญาณเตือนภัยล่วงหน้าถึงความเสี่ยงที่กำลังเพิ่มขึ้น"** → **Key Risk Indicator (KRI)**
- ถามถึง **"การวัดผลเทียบกับเป้าหมายการดำเนินงาน"** → **Key Performance Indicator (KPI)**
- ถามถึง **"การแสดงผลงานเปรียบเทียบ Actual vs. Target"** → **Security Scorecard**
- ถามถึง **"เอกสารสรุปรายละเอียดเชิงลึกและข้อเสนอแนะเชิงบริหาร"** → **Cybersecurity Report**

#### 3. สถานการณ์จำลองและแนวคิดการวิเคราะห์ (Review Scenarios)

:::scenario
id: 1
badge: Scenario 01
topic: Business Continuity (BC)
situation: สำนักงานใหญ่ของบริษัทประสบเหตุอุทกภัยฉุกเฉินจนอาคารใช้งานไม่ได้ชั่วคราว ฝ่ายบริหารได้สั่งการให้พนักงานย้ายไปปฏิบัติงานที่ศูนย์สำรอง (Alternate Work Location) ทันทีเพื่อให้บริการลูกค้าได้อย่างต่อเนื่องโดยไม่หยุดชะงัก
question: การดำเนินการขององค์กรในสถานการณ์นี้สอดคล้องกับแนวคิดด้านความมั่นคงปลอดภัยข้อใดมากที่สุด?
answer: Business Continuity (BC) — ความต่อเนื่องทางธุรกิจ
reasoning: หัวใจของ BC คือการรักษาการดำเนินงานของกระบวนการธุรกิจที่สำคัญ (Critical Business Operations) ให้ดำเนินต่อไปได้ทั้งในระหว่างและหลังเกิดเหตุหยุดชะงัก โดยมุ่งเน้นภาพรวมระดับองค์กร ทั้งคน กระบวนการ อาคารสถานที่ และคู่ค้า แตกต่างจาก DR ที่เน้นเฉพาะการกู้คืนระบบ IT Infrastructure และข้อมูล
:::

:::scenario
id: 2
badge: Scenario 02
topic: Recovery Time Objective (RTO)
situation: ระบบฐานข้อมูลการทำธุรกรรมออนไลน์ของสถาบันการเงินเกิดขัดข้องอย่างรุนแรง ทีมกู้คืนระบบ IT ได้รับคำสั่งจากผู้บริหารว่าระบบจะต้องได้รับการกู้คืนและเปิดให้บริการใหม่อีกครั้งภายในระยะเวลาไม่เกิน 2 ชั่วโมงหลังเกิดเหตุ
question: ระยะเวลาเป้าหมาย "2 ชั่วโมง" ที่ระบบยอมให้หยุดทำงานได้สูงสุดนี้ ตรงกับตัวชี้วัดใด?
answer: Recovery Time Objective (RTO) — เป้าหมายระยะเวลาการกู้คืน
reasoning: RTO คือเป้าหมายระยะเวลาสูงสุดสำหรับกู้คืนระบบ IT หรือบริการหลังหยุดชะงัก (Target Maximum Restoration Interval) ต้องวางแผนเวลาเตรียมกลับมาดำเนินธุรกิจให้ทัน MTD ด้วย คำถามจำคือ "ระบบหยุดได้นานที่สุดเท่าไร?" ในที่นี้คือ 2 ชั่วโมง ซึ่งเป็นเป้าหมายเวลาในการฟื้นฟูระบบให้กลับมาทำงานได้ตามปกติ
:::

:::scenario
id: 3
badge: Scenario 03
topic: Recovery Point Objective (RPO)
situation: ฝ่ายจัดการข้อมูลของโรงพยาบาลกำหนดข้อกำหนดว่า หากระบบคลังเวชระเบียนขัดข้อง องค์กรสามารถยอมรับการสูญเสียข้อมูลย้อนหลังได้สูงสุดไม่เกิน 15 นาทีของธุรกรรมล่าสุด ทีมเทคนิคจึงต้องจัดระบบ Backup และ Data Replication ให้มีความถี่สอดคล้องกับข้อกำหนดนี้
question: ข้อกำหนดการยอมรับการสูญเสียข้อมูลย้อนหลังสูงสุด "15 นาที" นี้ สอดคล้องกับตัวชี้วัดใด?
answer: Recovery Point Objective (RPO) — เป้าหมายจุดเวลาของการกู้คืนข้อมูล
reasoning: RPO คือปริมาณข้อมูลย้อนหลังสูงสุดที่องค์กรยอมรับว่าจะสูญเสียได้ โดยวัดเป็นหน่วยเวลา (Maximum Acceptable Data Loss Measured in Time) คำถามจำคือ "ยอมเสียข้อมูลย้อนหลังได้นานแค่ไหน?" ในที่นี้ 15 นาทีหมายถึงจุดกู้คืนข้อมูล (Recovery Point) จะต้องเก่าไม่เกิน 15 นาทีก่อนเกิดเหตุ
:::

:::scenario
id: 4
badge: Scenario 04
topic: Risk Register
situation: เจ้าหน้าที่ความมั่นคงปลอดภัยไซเบอร์กำลังจัดทำเอกสารกลางขององค์กรที่รวบรวมรายการความเสี่ยงที่ได้รับการประเมิน โดยมีการระบุรายละเอียดภัยคุกคาม (Threat), จุดอ่อน (Vulnerability), โอกาสเกิด (Likelihood), ผลกระทบ (Impact), ผู้รับผิดชอบ (Risk Owner) และแนวทางจัดการ (Treatment Strategy)
question: เอกสารบันทึกและติดตามรายการความเสี่ยงที่ระบุข้างต้นเรียกว่าอะไร?
answer: Risk Register — ทะเบียนความเสี่ยง
reasoning: Risk Register คือเอกสารบันทึกอย่างเป็นทางการที่รวบรวมรายการความเสี่ยงทั้งหมดที่องค์กรระบุได้ (Documented Record of Identified Organizational Risks) ทำหน้าที่เป็นศูนย์กลางในการติดตามสถานะ มอบหมายผู้รับผิดชอบความเสี่ยง (Risk Owner) และบันทึกแนวทางการควบคุมหรือลดความเสี่ยง
:::

:::scenario
id: 5
badge: Scenario 05
topic: GRC Frameworks (ISO 27001)
situation: องค์กรต้องการสร้างระบบบริหารจัดการความมั่นคงปลอดภัยสารสนเทศอย่างเป็นระบบและมีกระบวนการปรับปรุงพัฒนาอย่างต่อเนื่องตามมาตรฐานสากล เพื่อขอรับการรับรองและสร้างความเชื่อมั่นให้กับลูกค้าสถาบันการเงิน
question: กรอบมาตรฐานสากลใดที่เน้นข้อกำหนดในการจัดตั้งและปรับปรุง Information Security Management System (ISMS)?
answer: ISO/IEC 27001
reasoning: ISO/IEC 27001 เป็นมาตรฐานสากลที่กำหนดข้อกำหนดสำหรับการสร้าง นำไปปฏิบัติ บำรุงรักษา และปรับปรุงระบบบริหารจัดการความมั่นคงปลอดภัยสารสนเทศ (ISMS) อย่างต่อเนื่อง ในขณะที่ NIST CSF มุ่งเน้นการจัดการความเสี่ยงไซเบอร์ และ COBIT มุ่งเน้นการกำกับดูแล IT ระดับองค์กร
:::

:::scenario
id: 6
badge: Scenario 06
topic: Social Engineering (Vishing)
situation: พนักงานฝ่ายบริการลูกค้าได้รับโทรศัพท์จากบุคคลที่อ้างตัวว่าเป็นวิศวกรอาวุโสจากฝ่าย IT Support แจ้งว่าบัญชีของพนักงานกำลังถูกแฮกและขอให้พนักงานบอกรหัสผ่านและรหัส OTP ทันทีเพื่อทำการล็อกบัญชีฉุกเฉิน
question: การโจมตีแบบวิศวกรรมสังคม (Social Engineering) ที่ใช้การติดต่อผ่านเสียงทางโทรศัพท์นี้เรียกว่าอะไร?
answer: Vishing (Voice Phishing)
reasoning: Vishing คือการหลอกลวงแบบวิศวกรรมสังคมที่ใช้เสียงหรือโทรศัพท์ (Voice / Telephone) เป็นช่องทางในการชักจูง หลอกลวง หรือกดดันให้เหยื่อเปิดเผยข้อมูลสำคัญ โดยมักแอบอ้างอำนาจ (Authority) หรือสร้างสถานการณ์เร่งด่วน (Urgency)
:::

:::scenario
id: 7
badge: Scenario 07
topic: Social Engineering (Whaling)
situation: ผู้โจมตีได้ทำการสืบค้นข้อมูลเชิงลึกเกี่ยวกับประธานเจ้าหน้าที่ฝ่ายการเงิน (CFO) ของบริษัท จากนั้นส่งอีเมลที่ถูกออกแบบและใช้ถ้อยคำเฉพาะเจาะจงอย่างแนบเนียนเพื่อหลอกให้ CFO อนุมัติการโอนเงินเร่งด่วนไปยังบัญชีต่างประเทศ
question: การโจมตีแบบฟิชชิงที่พุ่งเป้าเจาะจงไปยังบุคคลระดับสูงหรือผู้บริหารระดับสูง (Executive) เรียกว่าอะไร?
answer: Whaling — การหลอกลวงระดับผู้บริหาร
reasoning: Whaling คือการโจมตีแบบฟิชชิงที่พุ่งเป้าหมายไปยังบุคคลระดับสูง (High-Profile Individuals หรือ C-Level Executives) โดยเฉพาะ เช่น CEO หรือ CFO เนื่องจากเป็นผู้มีอำนาจในการอนุมัติทางการเงินหรือเข้าถึงความลับระดับสูงขององค์กร
:::

:::scenario
id: 8
badge: Scenario 08
topic: Key Risk Indicators (KRI)
situation: ทีมบริหารความเสี่ยงกำลังตรวจสอบตัวชี้วัดความปลอดภัยและสังเกตเห็นว่า "จำนวนบัญชีผู้ดูแลระบบสิทธิ์สูง (Privileged Accounts) ที่ยังไม่ได้เปิดใช้งาน MFA" มีแนวโน้มเพิ่มขึ้นอย่างต่อเนื่อง ซึ่งชี้ให้เห็นว่าองค์กรกำลังมีความเสี่ยงจากการถูกขโมยข้อมูลประจำตัวเพิ่มสูงขึ้น
question: ตัวชี้วัดที่ทำหน้าที่เป็นสัญญาณเตือนล่วงหน้าถึงแนวโน้มความเสี่ยงที่กำลังเปลี่ยนแปลงนี้ จัดเป็นตัวชี้วัดประเภทใด?
answer: Key Risk Indicator (KRI) — ตัวชี้วัดความเสี่ยงสำคัญ
reasoning: KRI คือตัวชี้วัดที่ให้สัญญาณเตือนล่วงหน้า (Early Warning Indicator) ว่าความเสี่ยงขององค์กรกำลังเพิ่มขึ้นหรือลดลง มุ่งเน้นการเฝ้าระวังแนวโน้มความเสี่ยง (Risk Exposure) ก่อนที่จะเกิดเป็นเหตุการณ์ร้ายแรงจริง ในขณะที่ KPI จะวัดความก้าวหน้าเทียบกับเป้าหมายผลงาน
:::

:::scenario
id: 9
badge: Scenario 09
topic: Key Performance Indicators (KPI)
situation: ฝ่ายปฏิบัติการความปลอดภัยตั้งเป้าหมายว่า "ระบบที่มีช่องโหว่ระดับวิกฤต (Critical Vulnerabilities) จะต้องได้รับการติดตั้งแพตช์แก้ไขให้เสร็จสิ้นอย่างน้อย 95% ภายในระยะเวลา 15 วัน" และทำการติดตามผลการดำเนินงานทุกสิ้นเดือน
question: การวัดผลความก้าวหน้าเทียบกับเป้าหมายการดำเนินงานที่ระบุไว้นี้ จัดเป็นตัวชี้วัดประเภทใด?
answer: Key Performance Indicator (KPI) — ตัวชี้วัดประสิทธิภาพสำคัญ
reasoning: KPI วัดความก้าวหน้าไปสู่เป้าหมายการดำเนินงานที่กำหนดไว้อย่างชัดเจน (Measures Progress Toward a Specific Performance Target) ตอบคำถามว่า "เราดำเนินงานได้ตามเป้าหมายหรือไม่?" แตกต่างจาก KRI ที่เน้นการเตือนภัยเรื่องการเพิ่มขึ้นหรือลดลงของระดับความเสี่ยง
:::

:::scenario
id: 10
badge: Scenario 10
topic: Security Scorecards
situation: ในการประชุมประจำไตรมาส หัวหน้าฝ่ายความปลอดภัยได้นำเสนอตารางที่เปรียบเทียบผลการดำเนินงานจริง (Actual เช่น อัตราการติดตั้ง Patch ได้ 91%) เทียบกับเป้าหมายที่กำหนดไว้ (Target 95%) พร้อมทั้งระบุสถานะประเมินอย่างชัดเจนว่าเป็น "Needs Improvement"
question: เครื่องมือการสื่อสารที่เน้นการเปรียบเทียบผลงานจริงเทียบกับเป้าหมายที่กำหนดไว้ล่วงหน้านี้เรียกว่าอะไร?
answer: Security Scorecard — ตารางสรุปคะแนนประเมินความปลอดภัย
reasoning: Security Scorecard ทำหน้าที่สรุปและเปรียบเทียบผลงานจริง (Actual) เทียบกับวัตถุประสงค์หรือเป้าหมายที่กำหนดล่วงหน้า (Targets) พร้อมแสดงสถานะ (เช่น On Target, Needs Improvement) เพื่อให้ผู้บริหารมองเห็นช่องว่างในการดำเนินงานได้อย่างชัดเจน
:::

:::scenario
id: 11
badge: Scenario 11
topic: Security Dashboards
situation: ผู้จัดการศูนย์ปฏิบัติการความปลอดภัย (SOC Manager) ต้องการหน้าจอที่แสดงผลภาพรวมสถานะความปลอดภัยในปัจจุบันแบบ Real-time ประกอบด้วยแผนภูมิแนวโน้มเหตุการณ์ (Incident Trends), กราฟการปฏิบัติตามแพตช์ และแถบแสดงระดับความเสี่ยงเพื่อการตัดสินใจอย่างรวดเร็ว
question: เครื่องมือแสดงผลที่เน้นการนำเสนอข้อมูลในรูปแบบภาพ (Visual Representation) เพื่อดูสถานะปัจจุบันนี้เรียกว่าอะไร?
answer: Security Dashboard — แผงควบคุมความปลอดภัยแบบภาพรวม
reasoning: Security Dashboard เน้นการแสดงผลข้อมูลและตัวชี้วัดในรูปแบบภาพ (Visual Representation) เช่น ชาร์ต, กราฟ, ตารางสรุป และตัวบ่งชี้แนวโน้ม เพื่อช่วยให้ผู้ดูแลระบบมองเห็นภาพรวมของสถานการณ์ความปลอดภัยในปัจจุบันได้อย่างรวดเร็ว
:::

:::scenario
id: 12
badge: Scenario 12
topic: Cybersecurity Reports
situation: ผู้บริหารระดับสูงและคณะกรรมการบริษัทต้องการเอกสารทางการที่ให้รายละเอียดอย่างครบถ้วนเกี่ยวกับเหตุการณ์ความปลอดภัยที่เกิดขึ้นในรอบปี, ผลการตรวจสอบการปฏิบัติตามกฎหมาย (Compliance Findings), แนวโน้มความเสี่ยง และข้อเสนอแนะเชิงกลยุทธ์ (Recommended Actions) เพื่อจัดสรรงบประมาณในปีถัดไป
question: รูปแบบการสื่อสารข้อมูลความปลอดภัยที่ให้รายละเอียดและข้อเสนอแนะเพื่อการตัดสินใจเชิงบริหารนี้เรียกว่าอะไร?
answer: Cybersecurity Report — รายงานความมั่นคงปลอดภัยไซเบอร์
reasoning: Cybersecurity Report คือเอกสารที่จัดทำขึ้นเพื่อให้ข้อมูลรายละเอียดเชิงลึก (Detailed Communication) เกี่ยวกับเหตุการณ์, ผลการตรวจสอบ, ประสิทธิผลของการควบคุม, แนวโน้มความเสี่ยง และข้อเสนอแนะที่ควรดำเนินการ (Recommended Actions) เพื่อสนับสนุนการตัดสินใจของผู้บริหารระดับสูง
:::

</section>