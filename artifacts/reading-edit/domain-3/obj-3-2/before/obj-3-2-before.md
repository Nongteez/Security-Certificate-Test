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
