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