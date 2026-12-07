<section class="reading-objective-section reading-structured-objective" id="obj-4-3">

## Objective 4.3: Understand Cloud Security

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>การประมวลผลแบบคลาวด์นำมาซึ่งความยืดหยุ่นและการประหยัดต่อขนาด แต่ก็เปลี่ยนโฉมหน้าของความรับผิดชอบด้านความมั่นคงปลอดภัยไปอย่างสิ้นเชิง:</p>
<h3 id="topic-4-3-cloud-characteristics">4.3.1 Cloud Computing Foundations &amp; 5 Characteristics: คุณลักษณะสำคัญ 5 ประการ</h3>

ตามนิยามมาตรฐานของสถาบันมาตรฐานและเทคโนโลยีแห่งชาติสหรัฐฯ (**NIST SP 800-145**) ระบบประมวลผลแบบคลาวด์ (Cloud Computing) จะต้องมีคุณลักษณะจำเป็นพื้นฐานครบทั้ง 5 ประการ ดังนี้:

<section class="reading-concept-unit">
<h4>On-Demand Self-Service (การบริการตนเองตามความต้องการ):</h4>

- ผู้ใช้บริการสามารถร้องขอ จัดสรร และปรับเปลี่ยนทรัพยากรการประมวลผล (เช่น เวลาเซิร์ฟเวอร์ พื้นที่จัดเก็บข้อมูล) ได้ด้วยตนเองโดยอัตโนมัติผ่านหน้าเว็บหรือ API โดยไม่ต้องรอให้เจ้าหน้าที่ของผู้ให้บริการคลาวด์ดำเนินการให้

</section>

<section class="reading-concept-unit">
<h4>Broad Network Access (การเข้าถึงเครือข่ายที่กว้างขวาง):</h4>

- ทรัพยากรคลาวด์สามารถเข้าถึงได้ผ่านระบบเครือข่ายด้วยกลไกและมาตรฐานสากล รองรับการใช้งานจากอุปกรณ์ที่หลากหลาย เช่น แล็ปท็อป สมาร์ตโฟน แท็บเล็ต หรือเวิร์กสเตชัน

</section>

<section class="reading-concept-unit">
<h4>Resource Pooling (การรวมทรัพยากรไว้เป็นกลุ่มก้อน):</h4>

- ทรัพยากรคอมพิวเตอร์ของผู้ให้บริการ (ฮาร์ดแวร์ พื้นที่เก็บข้อมูล เครือข่าย) ถูกนำมารวมกันเป็นสระรวมเพื่อให้บริการแก่ลูกค้าหลายรายพร้อมกันในรูปแบบ **Multi-Tenancy** โดยมีระบบกั้นแยกในเชิงตรรกะ ลูกค้าจะไม่ทราบตำแหน่งทางกายภาพที่แน่นอนของเซิร์ฟเวอร์

</section>

<section class="reading-concept-unit">
<h4>Rapid Elasticity (ความยืดหยุ่นที่รวดเร็ว):</h4>

- ความสามารถในการเพิ่มขยาย (Scale Up / Scale Out) หรือลดขนาดทรัพยากร (Scale Down / Scale In) ได้อย่างรวดเร็วและเป็นอัตโนมัติตามปริมาณความต้องการใช้งานจริง ทำให้เสมือนว่ามีทรัพยากรไม่จำกัด

</section>

<section class="reading-concept-unit">
<h4>Measured Service (บริการที่วัดปริมาณการใช้งานได้):</h4>

- ระบบคลาวด์มีมิเตอร์วัดและควบคุมปริมาณการใช้ทรัพยากรอย่างโปร่งใส เช่น ปริมาณการประมวลผล พื้นที่จัดเก็บ ปริมาณข้อมูลรับส่ง เพื่อนำไปคิดค่าบริการตามการใช้งานจริง (**Pay-as-you-go**)

</section>
<h3 id="topic-4-3-service-models">4.3.2 Cloud Service Models (IaaS, PaaS, SaaS, FaaS): รูปแบบการให้บริการคลาวด์</h3>

บริการคลาวด์แบ่งออกเป็น 4 รูปแบบหลักตามระดับการควบคุมและการบริหารจัดการ:

<section class="reading-concept-unit">
<h4>IaaS (Infrastructure as a Service — บริการโครงสร้างพื้นฐาน):</h4>

- ผู้ให้บริการคลาวด์ (CSP) รับผิดชอบโครงสร้างพื้นฐานทางกายภาพ ฮาร์ดแวร์ ศูนย์ข้อมูล และระบบเวอร์ชวลไลเซชัน (Hypervisor)
- ลูกค้า (Customer) เช่าเครื่อง Virtual Machine (VM) และพื้นที่จัดเก็บ โดยลูกค้ามีสิทธิ์ควบคุมและรับผิดชอบตั้งแต่ **ระบบปฏิบัติการ (Guest OS), การติดตั้ง Security Patches, มิดเดิลแวร์, แอปพลิเคชัน, และข้อมูล**
- ตัวอย่าง: Amazon EC2, Microsoft Azure Virtual Machines, Google Compute Engine (GCE)

</section>

<section class="reading-concept-unit">
<h4>PaaS (Platform as a Service — บริการแพลตฟอร์ม):</h4>

- ผู้ให้บริการคลาวด์ดูแลฮาร์ดแวร์ ระบบเครือข่าย ระบบปฏิบัติการ และซอฟต์แวร์รันไทม์ (Runtime Environment) ให้ทั้งหมด
- ลูกค้าดูแล **การพัฒนาโค้ดแอปพลิเคชัน (Application Code), ข้อมูล (Data) และการตั้งค่าที่ตนควบคุม**
- ตัวอย่าง: AWS Elastic Beanstalk (รายละเอียดขึ้นอยู่กับบริการ: ลูกค้ายังต้องเลือกเวอร์ชันที่รองรับ ตั้งค่าการอัปเดต และย้าย platform branch เมื่อจำเป็น), Google App Engine, Microsoft Azure App Services

</section>

<section class="reading-concept-unit">
<h4>SaaS (Software as a Service — บริการซอฟต์แวร์สำเร็จรูป):</h4>

- ผู้ให้บริการคลาวด์ดูแลและบริหารจัดการระบบทั้งหมดตั้งแต่ฮาร์ดแวร์ ระบบปฏิบัติการ จนถึงตัวโปรแกรมแอปพลิเคชัน
- ลูกค้าเข้าใช้งานซอฟต์แวร์สำเร็จรูปผ่านเว็บเบราว์เซอร์ โดยลูกค้ามีหน้าที่ดูแลเฉพาะ **ข้อมูลของตนเอง และการจัดการสิทธิ์การเข้าถึงของผู้ใช้งาน (User Access Management)**
- ตัวอย่าง: Microsoft 365, Google Workspace, Salesforce, Dropbox

</section>

<section class="reading-concept-unit">
<h4>FaaS / Serverless (Function as a Service — บริการฟังก์ชันแบบไร้เซิร์ฟเวอร์):</h4>

- FaaS รันฟังก์ชันตามเหตุการณ์ (Event-Driven) และให้ผู้ให้บริการบริหารโครงสร้างพื้นฐาน หลายแผนรองรับการ scale-to-zero เมื่อว่าง แต่พฤติกรรมนี้ขึ้นอยู่กับบริการ แผน และการตั้งค่า เช่น การมี always-ready instance
- ตัวอย่าง: AWS Lambda, Google Cloud Functions, Azure Functions

</section>
<h3 id="topic-4-3-shared-responsibility">4.3.3 The Shared Responsibility Model: โมเดลความรับผิดชอบร่วม</h3>

ความเข้าใจผิดที่อันตรายที่สุดในระบบคลาวด์คือการคิดว่า *"เมื่อย้ายไประบบคลาวด์แล้ว ผู้ให้บริการจะดูแลความปลอดภัยทั้งหมดให้เรา"*

ในความเป็นจริง ความมั่นคงปลอดภัยบนคลาวด์เป็นพันธสัญญาความรับผิดชอบร่วมกัน (**Shared Responsibility Model**):
<section class="reading-concept-unit">
<h4>Security OF the Cloud (ความปลอดภัยของระบบคลาวด์):</h4>

เป็นหน้าที่ของผู้ให้บริการคลาวด์ (CSP) ในการดูแลรักษาศูนย์ข้อมูล อุปกรณ์ฮาร์ดแวร์ ระบบไฟฟ้า เครือข่ายแกนหลัก และซอฟต์แวร์ Hypervisor

</section>

<section class="reading-concept-unit">
<h4>Security IN the Cloud (ความปลอดภัยภายในระบบคลาวด์):</h4>

เป็นหน้าที่ของลูกค้า (Customer) ในการปกป้องข้อมูล การตั้งค่าไฟร์วอลล์ การจัดการสิทธิ์ผู้ใช้ และการดูแลแอปพลิเคชัน

</section>

ในภาพ Data Policy / IAM Policy หมายถึงการจัดชั้นข้อมูล การตัดสินใจให้สิทธิ์ และการตั้งค่าบัญชีที่ลูกค้าควบคุม ไม่ได้หมายความว่าลูกค้าดำเนินบริการ Storage หรือ IAM ทั้งหมดเอง ผู้ให้บริการยังรักษาความปลอดภัยของส่วนบริการที่ตนบริหาร รายละเอียดของโมเดลรวมถึง PaaS ให้ตรวจบริการและข้อตกลง

<div class="reading-semantic-diagram" data-diagram="cloudSharedResponsibility"></div>

<h4 class="reading-concept-group-title">ตารางเปรียบเทียบความรับผิดชอบ 8 ชั้นสถาปัตยกรรม (Shared Responsibility Matrix):</h4>

| ชั้นสถาปัตยกรรม (Architectural Layer) | On-Premises (ศูนย์ข้อมูลตนเอง) | IaaS (Infrastructure as a Service) | PaaS (Platform as a Service) | SaaS (Software as a Service) |
|---|---|---|---|---|
| **Customer-controlled data decisions/settings (การตัดสินใจและตั้งค่าข้อมูลที่ลูกค้าควบคุม)** | **Customer** | **Customer** | **Customer** | **Customer** |
| **Customer-controlled IAM decisions/settings (การตัดสินใจและตั้งค่า IAM ที่ลูกค้าควบคุม)** | **Customer** | **Customer** | **Customer** | **Customer** |
| **Application (โค้ดและการตั้งค่าแอป)** | **Customer** | **Customer** | **Customer** | **Cloud Provider (CSP)** |
| **Runtime &amp; Middleware (สภาพแวดล้อมรันไทม์)** | **Customer** | **Customer** | **Cloud Provider (CSP)** | **Cloud Provider (CSP)** |
| **Operating System (ระบบปฏิบัติการ OS)** | **Customer** | **Customer** | **Cloud Provider (CSP)** | **Cloud Provider (CSP)** |
| **Virtualization / Hypervisor** | **Customer** | **Cloud Provider (CSP)** | **Cloud Provider (CSP)** | **Cloud Provider (CSP)** |
| **Physical Hardware &amp; Network** | **Customer** | **Cloud Provider (CSP)** | **Cloud Provider (CSP)** | **Cloud Provider (CSP)** |
| **Physical Facilities / Datacenter** | **Customer** | **Cloud Provider (CSP)** | **Cloud Provider (CSP)** | **Cloud Provider (CSP)** |

<div class="reading-callout tip">
  <div class="reading-callout-header">
    <svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
    <span>ความรับผิดชอบที่ลูกค้ายังคงมี: การตัดสินใจและการตั้งค่าที่ตนควบคุม</span>
  </div>
  <p>ในทุกโมเดล (IaaS, PaaS, SaaS หรือ FaaS) ลูกค้ายังคงรับผิดชอบการตัดสินใจและการตั้งค่าที่ตนควบคุม แต่ผู้ให้บริการยังต้องรักษาความปลอดภัยของบริการจัดเก็บข้อมูลและระบบ IAM ที่ตนบริหาร ขอบเขตจริงขึ้นอยู่กับบริการและข้อตกลง:</p>
  <ul>
    <li><strong>Data &amp; Information (การจัดชั้นข้อมูลและการกำหนดผู้มีสิทธิ์เข้าถึง)</strong></li>
    <li><strong>Identity &amp; Access Management (บัญชี นโยบาย และสิทธิ์ที่ลูกค้าควบคุม)</strong></li>
  </ul>
</div>
<h3 id="topic-4-3-deployment-models">4.3.4 Cloud Deployment Models: รูปแบบการติดตั้งระบบคลาวด์</h3>

ตามมาตรฐาน NIST SP 800-145 รูปแบบการติดตั้งระบบคลาวด์แบ่งออกเป็น 4 รูปแบบหลัก:

<section class="reading-concept-unit">
<h4>Public Cloud (คลาวด์สาธารณะ):</h4>

- โครงสร้างพื้นฐานคลาวด์ที่เปิดให้บริการแก่สาธารณชนทั่วไปหรือกลุ่มอุตสาหกรรมขนาดใหญ่ ตาม NIST อาจเป็นขององค์กรธุรกิจ การศึกษา หรือรัฐบาล หรือหลายฝ่ายร่วมกัน ตัวอย่างผู้ให้บริการเชิงพาณิชย์ ได้แก่ AWS, Azure, Google Cloud
- ใช้ทรัพยากรร่วมกันหลายองค์กร (Multi-tenant) ประหยัดค่าใช้จ่ายและยืดหยุ่นสูงสุด

</section>

<section class="reading-concept-unit">
<h4>Private Cloud (คลาวด์ส่วนตัว):</h4>

- โครงสร้างพื้นฐานคลาวด์ที่สร้างขึ้นเพื่อใช้งานเฉพาะภายในองค์กรเดียวเท่านั้น (Single-tenant) อาจตั้งอยู่ในศูนย์ข้อมูลขององค์กรเอง (On-Premises) หรือจ้างให้ผู้ให้บริการภายนอกดูแลให้
- ให้การควบคุมเฉพาะทางและสภาพแวดล้อมเฉพาะองค์กร แต่ไม่รับประกันความปลอดภัยสูงกว่าทุกทางเลือก เหมาะสำหรับหน่วยงานที่มีข้อกำหนดด้านกฎระเบียบเข้มงวด

</section>

<section class="reading-concept-unit">
<h4>Hybrid Cloud (คลาวด์แบบผสมผสาน):</h4>

- ตาม NIST เป็นการเชื่อมโครงสร้างพื้นฐานคลาวด์ต่างกันตั้งแต่สองแห่ง (Private, Community หรือ Public) ที่ยังคงเป็นเอกเทศแต่เชื่อมให้ย้ายข้อมูล/แอปได้ เช่น Private Cloud กับ Public Cloud; ในการใช้คำทั่วไปของผู้ให้บริการอาจรวมระบบ on-premises แบบเดิมด้วย แต่ระบบ on-premises ไม่ได้เป็น Private Cloud โดยอัตโนมัติ
- ข้อมูลและแอปพลิเคชันสามารถถ่ายโอนข้ามกันได้อย่างราบรื่น ช่วยให้องค์กรเก็บข้อมูลความลับไว้ในศูนย์ข้อมูลส่วนตัว แต่สามารถยืมพลังประมวลผลจากพับลิกคลาวด์เมื่อมีความต้องการสูงขึ้น (**Cloud Bursting**)

</section>

<section class="reading-concept-unit">
<h4>Community Cloud (คลาวด์สำหรับกลุ่มองค์กรเฉพาะ):</h4>

- โครงสร้างพื้นฐานคลาวด์ที่สร้างขึ้นและแชร์กันเฉพาะกลุ่มองค์กรที่มีพันธกิจ กฎหมาย นโยบาย หรือข้อกำหนดความมั่นคงปลอดภัยร่วมกัน
- ตัวอย่าง: เครือข่ายโรงพยาบาลในภูมิภาคที่แชร์ระบบเวชระเบียนผู้ป่วยร่วมกัน, หรือกลุ่มธนาคารที่ใช้ระบบชำระเงินมาตรฐานเดียวกัน

</section>
<h3 id="topic-4-3-hybrid-vs-multicloud">4.3.5 Critical Deployment Distinction: ความแตกต่างระหว่าง Hybrid vs. Multi-Cloud</h3>

ข้อสอบ ISC2 CC มักทดสอบความเข้าใจระหว่างคำสองคำนี้อย่างสม่ำเสมอ:

<section class="reading-concept-unit">
<h4>Hybrid Cloud:</h4>

มุ่งเน้นไปที่การผสมผสานระหว่าง **สภาพแวดล้อมต่างชนิดกัน (Private + Public)** โดยมีเทคโนโลยีเชื่อมโยงเวิร์กโหลดเข้าด้วยกัน เช่น บริษัทเก็บฐานข้อมูลลูกค้าไว้ในPrivate Cloud ในดาต้าเซ็นเตอร์ของตนเอง แต่รันเว็บหน้าร้านบน AWS (Public)

</section>

<section class="reading-concept-unit">
<h4>Multi-Cloud:</h4>

มุ่งเน้นไปที่การใช้งาน **ผู้ให้บริการคลาวด์สาธารณะหลายรายพร้อมกัน (Multiple CSPs)** เช่น การใช้เซิร์ฟเวอร์ประมวลผลบน AWS ร่วมกับการใช้บริการ AI บน Google Cloud และใช้อีเมลบน Microsoft Azure เพื่อหลีกเลี่ยงการถูกผูกขาดจากผู้ให้บริการรายเดียว (**Vendor Lock-in**) และเพิ่มความทนทานต่อภัยพิบัติ

</section>

<h4 class="reading-concept-group-title">ตารางเปรียบเทียบ Hybrid Cloud vs. Multi-Cloud:</h4>

| <div class="reading-bilingual-term"><span class="reading-term-en">**Dimension**</span><span class="reading-term-th">(มิติการพิจารณา)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Hybrid Cloud**</span><span class="reading-term-th">(คลาวด์แบบผสมผสาน)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Multi-Cloud**</span><span class="reading-term-th">(คลาวด์หลายผู้ให้บริการ)</span></div> |
| :--- | :--- | :--- |
| **Core Architecture** | ผสมผสานระหว่าง **Private Cloud (อาจอยู่ On-Premises)** และ **Public Cloud** | ใช้งาน **Public Cloud หลายราย** พร้อมกัน (เช่น AWS + GCP + Azure) |
| **Primary Goal** | รักษาข้อมูลความลับไว้ในองค์กร แต่ยืมความยืดหยุ่นจากคลาวด์ | หลีกเลี่ยงการผูกขาด (Vendor Lock-in) และเลือกใช้จุดเด่นของแต่ละเจ้า |
| **Integration Level** | เชื่อมต่อข้อมูลและกระบวนการทำงานร่วมกันอย่างแนบแน่น | อาจทำงานแยกจากกันเป็นอิสระ หรือเชื่อมต่อกันผ่าน API |
| **Exam Trigger** | *"Private cloud integrated with public cloud"; "On-premises integrated with public cloud" เป็นคำใช้แบบกว้างของผู้ให้บริการ ต้องดูบริบท ไม่ใช่ทุกระบบในองค์กรเป็น Private Cloud* | *"Avoiding vendor lock-in", "Using two or more cloud service providers"* |
<h3 id="topic-4-3-cloud-network-controls">4.3.6 Cloud Network Architecture &amp; Security Controls: สถาปัตยกรรมเครือข่ายคลาวด์</h3>

การรักษาความปลอดภัยเครือข่ายบนระบบคลาวด์อาศัยการกำหนดค่าเชิงซอฟต์แวร์ (Software-Defined):

<section class="reading-concept-unit">
<h4>Virtual Private Cloud (VPC) / VNet:</h4>

เครือข่ายเสมือนส่วนตัวที่แยกเป็นเอกเทศบนระบบคลาวด์ของผู้ให้บริการ ทำให้ลูกค้าสามารถควบคุมการจัดสรรช่วงไอพี (CIDR Block), การสร้างเครือข่ายย่อย (Subnets), และตารางเส้นทาง (Route Tables) ได้เหมือนศูนย์ข้อมูลส่วนตัว

</section>

<section class="reading-concept-unit">
<h4>Public Subnet vs. Private Subnet:</h4>

- Public Subnet: เชื่อมต่อไปยัง **Internet Gateway (IGW)** โดยตรง เหมาะสำหรับวาง Load Balancer หรือ Bastion Host
- Private Subnet: ไม่มีเส้นทางตรงผ่าน Internet Gateway เซิร์ฟเวอร์ฐานข้อมูลต้องอยู่ในนี้ การออกไปยังอินเทอร์เน็ตต้องใช้เส้นทางและกลไกที่เหมาะสม เช่น **NAT Gateway** สำหรับ IPv4; อาจใช้ NAT instance หรือสำหรับ IPv6 ใช้ egress-only Internet Gateway ตามสถาปัตยกรรมและนโยบาย

</section>

<section class="reading-concept-unit">
<h4>ตัวอย่าง AWS VPC — Security Groups vs. Network ACLs (NACLs):</h4>

- **Security Group:** การกรองแบบ **Stateful** ที่ผูกกับทรัพยากร/อินเทอร์เฟซของ AWS (ไม่ใช่ Firewall ภายใน Guest OS) ทราฟฟิกตอบกลับของการเชื่อมต่อที่อนุญาตผ่านได้อัตโนมัติ กำหนดได้เฉพาะกฎ Allow
- **Network ACL (NACL):** ไฟร์วอลล์เสมือนระดับ **Subnet** มีคุณสมบัติเป็น **Stateless** (ต้องกำหนดกฎทั้งขาเข้าและขาออกแยกกันอย่างชัดเจน) รองรับทั้งกฎ Allow และ Deny เรียงลำดับตามหมายเลข Rule Number ผู้ให้บริการอื่นมีรายละเอียดต่างกัน เช่น Azure NSG เป็น Stateful และมีทั้ง Allow/Deny โดยผูกกับ subnet หรือ NIC ได้

</section>

</section>
