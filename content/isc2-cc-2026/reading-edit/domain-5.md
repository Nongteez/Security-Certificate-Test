<p class="reading-lead">สรุปและเรียบเรียงเนื้อหาฉบับสมบูรณ์สำหรับเตรียมสอบ ISC2 Certified in Cybersecurity (CC) ฉบับปรับปรุงปี 2026 ใน Domain 5: Security Operations — การปฏิบัติการรักษาความมั่นคงปลอดภัย (น้ำหนักข้อสอบ 17.3%) ครอบคลุมการรักษาความมั่นคงปลอดภัยของข้อมูลและการจัดการวงจรชีวิตข้อมูล (Data Handling, Data Classification, Labeling, Masking, NIST SP 800-88 Data Sanitization, Data States at Rest/in Transit/in Use, Cryptography แบบ Symmetric/Asymmetric, Hashing, Digital Signatures, TPM vs. HSM), การปฏิบัติการด้านความปลอดภัยและการเฝ้าระวัง (Logging 4 ขั้นตอน Aggregation/Alerting/Reporting/Archiving, SIEM & Telemetry Correlation, Antivirus & EDR, DLP, SNMP Traps, Triage & Prioritization, Threat Actors, CTI & IOCs, MITRE ATT&CK Framework), การตอบสนองต่อเหตุการณ์ความมั่นคงปลอดภัย (Incident Response Goals, IRP & CSIRT Roles, The 6-Phase Incident Response Lifecycle, Evidence Handling & Chain of Custody, Tabletop vs. Technical Exercises), การปกป้องทรัพย์สิน (Asset Lifecycle Management 6 ขั้นตอน, EOL/EOS Risks & Compensating Controls, Configuration Management, Security Baselines & Drift, 5-Step Patch Management, 7-Step Change Management & CAB), และการทดสอบความมั่นคงปลอดภัย (Blue/Red/Purple Teaming, Vulnerability Assessment vs. Penetration Testing, Application Security Testing SAST vs. DAST, Threat Modeling & STRIDE, Physical Penetration Testing, และ Social Engineering Awareness: Phishing, Tailgating, Impersonation)</p>

<section class="reading-objective-section reading-structured-objective" id="obj-5-1">

## Objective 5.1: Understand Data Security

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>ข้อมูลสารสนเทศ (Data) คือทรัพย์สินที่มีค่าสูงสุดขององค์กรยุคใหม่ การทำความเข้าใจการจัดชั้นข้อมูล มาตรการเข้ารหัส การทำลายข้อมูลอย่างปลอดภัย และการปกป้องข้อมูลในทุกสภาวะ จึงเป็นรากฐานสำคัญที่สุดของความมั่นคงปลอดภัย:</p>

<section class="reading-structure-pilot">

<h3 id="topic-5-1-data-handling-classification">5.1.1 Data Handling, Governance &amp; Classification: การจัดการและจัดหมวดหมู่ข้อมูล</h3>

ก่อนจะเลือกเทคโนโลยีเข้ารหัสหรือระบบป้องกันใด ๆ องค์กรต้องตอบคำถามพื้นฐานให้ได้ก่อนว่า **"เรามีข้อมูลอะไรอยู่บ้าง สำคัญแค่ไหน และควรปฏิบัติต่อข้อมูลนั้นอย่างไรตั้งแต่วันที่สร้างจนถึงวันที่ทำลาย"** แนวคิดนี้เรียกว่า **Data Handling (การจัดการข้อมูล)** ซึ่งเป็นชุดนโยบาย กระบวนการ และแนวทางปฏิบัติที่ควบคุมการดูแลข้อมูลตลอด **Data Lifecycle (วงจรชีวิตของข้อมูล)**

#### วงจรชีวิตของข้อมูล (Data Lifecycle) และจุดควบคุมหลัก

โดยทั่วไป วงจรชีวิตข้อมูลแบ่งออกเป็น 6 ช่วงหลัก แต่ในระบบงานจริง **เส้นทางของข้อมูลแต่ละชุดอาจแตกต่างกันและไม่จำเป็นต้องผ่านครบทุกช่วง** เช่น ข้อมูลแคชชั่วคราวอาจไปจาก *Use* สู่ *Destroy* โดยไม่ผ่าน *Archive* หรือข้อมูลที่เก็บถาวรอาจถูกเรียกกลับมาใช้งานซ้ำใน *Use* ได้

<figure class="re-figure">
<svg id="d5-data-lifecycle" viewBox="0 0 780 248" width="740" height="236" role="img" aria-label="6-stage Data Lifecycle showing Create, Store, Use, Share, Archive, and Destroy with key security controls and non-mandatory path note">
  <rect x="8" y="8" width="764" height="232" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"/>
  <text x="26" y="34" font-size="14" font-weight="700" fill="var(--text)">Data Lifecycle — 6 ช่วงหลักและข้อพิจารณาด้านการปกป้องข้อมูล</text>
  <text x="26" y="53" font-size="11.5" fill="var(--text-dim)">เส้นทางจริงยืดหยุ่นตามประเภทข้อมูล: ไม่ใช่ทุกชุดข้อมูลต้องผ่านครบทั้ง 6 ช่วงตามลำดับตายตัว</text>

  <!-- Row 1: Create -> Store -> Use -->
  <rect x="24" y="70" width="228" height="66" rx="9" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.5"/>
  <text x="36" y="92" font-size="13" font-weight="700" fill="var(--re-viz-blue)">1. Create (สร้าง / รับเข้า)</text>
  <text x="36" y="110" font-size="11.2" fill="var(--text)">จัดชั้นความลับและติดฉลากตั้งแต่ต้น</text>
  <text x="36" y="125" font-size="10.8" fill="var(--text-dim)">เก็บเท่าที่จำเป็น (Data Minimization)</text>

  <path d="M252 103 L272 103" stroke="var(--text-dim)" stroke-width="1.8" fill="none"/>
  <polygon points="276,103 268,99 268,107" fill="var(--text-dim)"/>

  <rect x="276" y="70" width="228" height="66" rx="9" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.5"/>
  <text x="288" y="92" font-size="13" font-weight="700" fill="var(--re-viz-blue)">2. Store (จัดเก็บ)</text>
  <text x="288" y="110" font-size="11.2" fill="var(--text)">เข้ารหัส Data at Rest และคุม ACLs</text>
  <text x="288" y="125" font-size="10.8" fill="var(--text-dim)">สำรองข้อมูลและจำกัดสิทธิ์สื่อ</text>

  <path d="M504 103 L524 103" stroke="var(--text-dim)" stroke-width="1.8" fill="none"/>
  <polygon points="528,103 520,99 520,107" fill="var(--text-dim)"/>

  <rect x="528" y="70" width="228" height="66" rx="9" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.5"/>
  <text x="540" y="92" font-size="13" font-weight="700" fill="var(--re-viz-green)">3. Use (ประมวลผล / ใช้งาน)</text>
  <text x="540" y="110" font-size="11.2" fill="var(--text)">Least Privilege, Masking, Logging</text>
  <text x="540" y="125" font-size="10.8" fill="var(--text-dim)">ปกป้อง Data in Use และหน้าจอ</text>

  <!-- Connector down from Use to Share -->
  <path d="M642 136 L642 152" stroke="var(--text-dim)" stroke-width="1.8" fill="none"/>
  <polygon points="642,156 638,148 646,148" fill="var(--text-dim)"/>

  <!-- Row 2: Destroy <- Archive <- Share -->
  <rect x="528" y="156" width="228" height="66" rx="9" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.5"/>
  <text x="540" y="178" font-size="13" font-weight="700" fill="var(--re-viz-amber)">4. Share (แบ่งปัน / ส่งต่อ)</text>
  <text x="540" y="196" font-size="11.2" fill="var(--text)">เข้ารหัส Data in Transit (TLS/SFTP)</text>
  <text x="540" y="211" font-size="10.8" fill="var(--text-dim)">ตรวจนโยบาย DLP และยืนยันผู้รับ</text>

  <path d="M528 189 L508 189" stroke="var(--text-dim)" stroke-width="1.8" fill="none"/>
  <polygon points="504,189 512,185 512,193" fill="var(--text-dim)"/>

  <rect x="276" y="156" width="228" height="66" rx="9" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.5"/>
  <text x="288" y="178" font-size="13" font-weight="700" fill="var(--re-viz-amber)">5. Archive (จัดเก็บระยะยาว)</text>
  <text x="288" y="196" font-size="11.2" fill="var(--text)">คุม Retention Schedule ตามเกณฑ์</text>
  <text x="288" y="211" font-size="10.8" fill="var(--text-dim)">ปกป้องกุญแจและตรวจความสมบูรณ์</text>

  <path d="M276 189 L256 189" stroke="var(--text-dim)" stroke-width="1.8" fill="none"/>
  <polygon points="252,189 260,185 260,193" fill="var(--text-dim)"/>

  <rect x="24" y="156" width="228" height="66" rx="9" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="1.5"/>
  <text x="36" y="178" font-size="13" font-weight="700" fill="var(--re-viz-red)">6. Destroy (ทำลายเมื่อหมดอายุ)</text>
  <text x="36" y="196" font-size="11.2" fill="var(--text)">ล้างทำลายตาม NIST SP 800-88</text>
  <text x="36" y="211" font-size="10.8" fill="var(--text-dim)">Verify &amp; Validate ก่อนปล่อยสื่อ</text>
</svg>
<figcaption>รูปที่ 5.1.1: วงจรชีวิตข้อมูล 6 ช่วงหลักพร้อมจุดควบคุมสำคัญในแต่ละช่วง (ข้อมูลบางประเภทอาจข้ามช่วง Share หรือ Archive ได้ตามบริบท)</figcaption>
</figure>

#### ทำไมการจัดการข้อมูลจึงสำคัญ? (Importance of Data Handling)

<div class="re-concept-group">
<div class="re-concept-head">
  <svg viewBox="0 0 24 24" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" aria-hidden="true"><path d="M12 3v18M5 21h14M3 7h18M5 7l-3 7h6Zm14 0-3 7h6Z"/></svg>
  <h5>1. ความสอดคล้องกับกฎหมายและมาตรฐาน (Regulatory &amp; Standard Compliance)</h5>
</div>
<p>องค์กรต้องปฏิบัติตามข้อกำหนดที่บังคับใช้กับบริบทของตน เช่น <strong>GDPR (General Data Protection Regulation)</strong> สำหรับข้อมูลส่วนบุคคลในสหภาพยุโรป, <strong>HIPAA (Health Insurance Portability and Accountability Act)</strong> สำหรับข้อมูลสุขภาพในสหรัฐฯ เฉพาะกรณีที่เข้าเงื่อนไขหน่วยงาน ข้อมูล และบริบทที่กฎหมายกำหนด และ <strong>PCI DSS</strong> ซึ่งเป็น<strong>มาตรฐานความปลอดภัยของอุตสาหกรรมบัตรชำระเงิน (Industry Security Standard)</strong> ไม่ใช่กฎหมายคุ้มครองความเป็นส่วนตัวทั่วไป</p>
</div>

<div class="re-concept-group">
<div class="re-concept-head">
  <svg viewBox="0 0 24 24" fill="none" stroke="var(--re-viz-green)" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
  <h5>2. ป้องกันการรั่วไหลของข้อมูล (Preventing Data Breaches)</h5>
</div>
<p>แนวทางปฏิบัติที่ชัดเจนตั้งแต่การจำกัดสิทธิ์ การส่งต่อ ไปจนถึงการทำลาย ช่วยลดความเสี่ยงที่พนักงานจะส่งไฟล์สำคัญออกนอกองค์กรโดยไม่ตั้งใจ หรือทิ้งอุปกรณ์ที่มีข้อมูลค้างอยู่</p>
</div>

<div class="re-concept-group">
<div class="re-concept-head">
  <svg viewBox="0 0 24 24" fill="none" stroke="var(--re-viz-amber)" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="7" x2="7.01" y2="7"/><line x1="7" y1="17" x2="7.01" y2="17"/></svg>
  <h5>3. บริหารต้นทุนการจัดเก็บอย่างคุ้มค่า (Optimizing Storage Costs)</h5>
</div>
<p>การแยกข้อมูลที่จำเป็นต้องเก็บตามรอบอายุออกจากข้อมูลล้าสมัย ช่วยลดค่าใช้จ่ายด้านพื้นที่จัดเก็บและสำรองข้อมูล พร้อมลดพื้นผิวความเสี่ยง (Attack Surface) ที่องค์กรต้องคอยปกป้อง</p>
</div>

#### การจัดชั้นข้อมูล (Data Classification) — ตัวอย่างโครงสร้าง 4 ระดับ

**Data Classification** คือการจัดหมวดหมู่ข้อมูลตามระดับความอ่อนไหว (Sensitivity) ผลกระทบหากเกิดการรั่วไหลหรือเสียหาย และภาระผูกพันที่เกี่ยวข้อง เพื่อกำหนดมาตรการควบคุมให้เหมาะสม **โปรดจำไว้ว่าโครงสร้าง 4 ระดับด้านล่างเป็นเพียงตัวอย่างระบบการจัดชั้นขององค์กรหนึ่ง (Illustrative Organizational Scheme) ไม่ใช่ระบบบังคับสากลที่ใช้ชื่อเหมือนกันทุกแห่ง** และต้องแยก **ป้ายระดับชั้นขององค์กร (Classification Label)** ออกจาก **พันธกรณีตามกฎหมายหรือมาตรฐาน (Legal/Regulatory Obligations)** เพราะข้อมูลที่ถูกกำกับดูแลอาจไม่ได้อยู่ภายใต้ชื่อระดับชั้นเดียวกันในทุกองค์กร

<figure class="re-figure">
<svg id="d5-classification-tiers" viewBox="0 0 740 288" width="740" height="288" role="img" aria-label="Illustrative 4-tier organizational data classification hierarchy from Public to Regulated/Highly Sensitive">
  <rect x="8" y="8" width="724" height="272" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"/>
  <text x="26" y="34" font-size="14" font-weight="700" fill="var(--text)">ตัวอย่างลำดับชั้นการจัดข้อมูล 4 ระดับ (Illustrative Scheme — ไม่ใช่ชื่อบังคับสากล)</text>

  <!-- Tier 4 -->
  <rect x="24" y="48" width="692" height="50" rx="8" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="1.6"/>
  <rect x="24" y="48" width="8" height="50" rx="4" fill="var(--re-viz-red)"/>
  <text x="44" y="70" font-size="13.5" font-weight="700" fill="var(--re-viz-red)">4. Regulated / Highly Sensitive — ข้อมูลอ่อนไหวสูงสุดหรืออยู่ใต้ข้อกำหนดเฉพาะ</text>
  <text x="44" y="88" font-size="12" fill="var(--text)">ตัวอย่าง: PII (บัตรประชาชน, ชีวมิติ), PHI (ประวัติสุขภาพภายใต้เงื่อนไข HIPAA), CHD (หมายเลขบัตร/วันหมดอายุภายใต้ PCI DSS)</text>

  <!-- Tier 3 -->
  <rect x="24" y="106" width="692" height="50" rx="8" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.6"/>
  <rect x="24" y="106" width="8" height="50" rx="4" fill="var(--re-viz-amber)"/>
  <text x="44" y="128" font-size="13.5" font-weight="700" fill="var(--re-viz-amber)">3. Sensitive — ข้อมูลอ่อนไหวทางธุรกิจ (ผลกระทบร้ายแรงต่อความได้เปรียบ)</text>
  <text x="44" y="146" font-size="12" fill="var(--text)">ตัวอย่าง: ข้อมูลการเงิน, บันทึกธุรกรรม, ซอร์สโค้ดซอฟต์แวร์, ทรัพย์สินทางปัญญา, ความลับทางการค้า (Trade Secrets)</text>

  <!-- Tier 2 -->
  <rect x="24" y="164" width="692" height="50" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.6"/>
  <rect x="24" y="164" width="8" height="50" rx="4" fill="var(--re-viz-blue)"/>
  <text x="44" y="186" font-size="13.5" font-weight="700" fill="var(--re-viz-blue)">2. Internal / Confidential — ข้อมูลภายในองค์กร (ความเสียหายต่ำถึงปานกลาง)</text>
  <text x="44" y="204" font-size="12" fill="var(--text)">ตัวอย่าง: อีเมลสื่อสารภายใน, ผังองค์กร, บันทึกการประชุม, คู่มือนโยบายการปฏิบัติงานทั่วไป</text>

  <!-- Tier 1 -->
  <rect x="24" y="222" width="692" height="50" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.6"/>
  <rect x="24" y="222" width="8" height="50" rx="4" fill="var(--re-viz-green)"/>
  <text x="44" y="244" font-size="13.5" font-weight="700" fill="var(--re-viz-green)">1. Public — ข้อมูลเปิดเผยต่อสาธารณะ (ไม่ต้องซ่อนความลับ แต่ยังต้องปกป้อง Integrity &amp; Availability)</text>
  <text x="44" y="262" font-size="12" fill="var(--text)">ตัวอย่าง: เว็บไซต์บริษัท, ข่าวประชาสัมพันธ์, แคตตาล็อกสินค้า, รายงานประจำปี (ยังต้องป้องกันการแก้หน้าเว็บและส่งผ่าน HTTPS)</text>
</svg>
<figcaption>รูปที่ 5.1.2: ตัวอย่างโครงสร้างการจัดชั้นข้อมูล 4 ระดับ แสดงการไล่ระดับความอ่อนไหวควบคู่ความต้องการควบคุมที่เปลี่ยนไปในแต่ละระดับ</figcaption>
</figure>

#### หมวดหมู่ข้อมูลอ่อนไหวเฉพาะทางที่ออกสอบบ่อย (PII · PHI · CHD) และจุดแก้ไขความเข้าใจคลาดเคลื่อน

- **PII (Personally Identifiable Information):** ข้อมูลที่ระบุตัวบุคคลได้โดยตรงหรือเมื่อนำมาเชื่อมโยงกับข้อมูลอื่น เช่น เลขบัตรประชาชน เลขหนังสือเดินทาง ชื่อ–นามสกุลร่วมกับที่อยู่ และข้อมูลชีวมิติ
- **PHI (Protected Health Information):** ข้อมูลสุขภาพ ประวัติการรักษา และผลตรวจทางห้องปฏิบัติการ — การเข้าข่าย **HIPAA** ขึ้นอยู่กับว่าเป็นหน่วยงานภายใต้บังคับ (Covered Entity / Business Associate), ลักษณะของข้อมูล และบริบทที่กฎหมายกำหนด ไม่ใช่ทุกบันทึกเรื่องสุขภาพจะอยู่ใต้ HIPAA โดยอัตโนมัติ
- **CHD (Cardholder Data) vs. Sensitive Authentication Data (SAD) ภายใต้ PCI DSS:**
  - **CHD** คือข้อมูลผู้ถือบัตร เช่น หมายเลขบัตรหลัก (PAN), ชื่อผู้ถือบัตร, วันหมดอายุ และ Service Code
  - **รหัส CVV / CVC / Security Code จัดเป็น Sensitive Authentication Data (SAD) ไม่ใช่ CHD ทั่วไป** ภายใต้ข้อกำหนด PCI DSS ที่เกี่ยวข้อง **ห้ามเก็บรักษา Sensitive Authentication Data ไว้หลังจากผ่านการอนุมัติธุรกรรม (Post-Authorization) แม้จะเข้ารหัสแล้วก็ตาม** (ภายใต้เงื่อนไขของมาตรฐาน)

| ระดับการจัดชั้น (ตัวอย่าง) | เป้าหมายการควบคุมเด่น | ตัวอย่างข้อมูล | มาตรการควบคุมที่เหมาะสม |
| :--- | :--- | :--- | :--- |
| **Public** | รักษาความถูกต้องและความพร้อมใช้ (Integrity &amp; Availability) | เว็บไซต์บริษัท, ข่าวแจกสื่อ, แคตตาล็อก | ป้องกันการแก้ไขบิดเบือน, ใช้ HTTPS ป้องกันการดักแก้ระหว่างทาง, คุมสิทธิ์ผู้เผยแพร่ |
| **Internal / Confidential** | จำกัดการเข้าถึงเฉพาะพนักงาน | อีเมลภายใน, ผังองค์กร, นโยบายภายใน | ยืนยันตัวตนก่อนเข้าถึง, ควบคุมสิทธิ์ตามบทบาทพื้นฐาน |
| **Sensitive** | ปกป้องความลับและความได้เปรียบทางธุรกิจ | ข้อมูลการเงิน, ซอร์สโค้ด, ความลับทางการค้า | เข้ารหัสลับ, บังคับใช้ Least Privilege อย่างเข้มงวด, ตรวจบันทึกการเข้าถึง |
| **Regulated / Highly Sensitive** | ปฏิบัติตามข้อกำหนดกฎหมาย/มาตรฐานอย่างเคร่งครัด | PII, PHI (ภายใต้เงื่อนไข HIPAA), CHD (ภายใต้ PCI DSS) | เข้ารหัส Data at Rest/in Transit, Audit Logs ต่อเนื่อง, ห้ามเก็บ SAD หลังอนุมัติ, ทำลายสื่อตามมาตรฐาน |

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-1-data-labeling-tagging">5.1.2 Data Labeling &amp; Metadata Tagging: การติดฉลากข้อมูลและแท็กเมทาดาตา</h3>

การแบ่งระดับความลับไว้ในเอกสารนโยบายเพียงอย่างเดียวยังไม่ช่วยให้พนักงานหรือระบบอัตโนมัติรู้วิธีปฏิบัติต่อไฟล์แต่ละชิ้นได้จริง ในทางปฏิบัติจึงต้องแยก 3 บทบาทนี้ออกจากกันให้ชัดเจน:

1. **Classification (การจัดชั้น):** การตัดสินใจว่าข้อมูลมีความอ่อนไหวระดับใดและต้องดูแลตามเงื่อนไขใด
2. **Labeling (การติดฉลาก):** การสื่อสารหรือบันทึกผลการจัดชั้นลงบนเอกสารหรือไฟล์ (ทั้งแบบที่ตามองเห็นและแบบเมทาดาตาที่เครื่องอ่านได้)
3. **Enforcement (การบังคับใช้นโยบาย):** การนำกฎความปลอดภัยไปทำงานจริง เช่น การบล็อกการส่งออกโดยระบบ DLP การบังคับเข้ารหัส หรือการจำกัดสิทธิ์เข้าถึง — **ตัวฉลากเพียงอย่างเดียวไม่ได้บังคับใช้นโยบายด้วยตัวมันเอง**

#### เปรียบเทียบรูปแบบการติดฉลากในโลกจริง: กายภาพ vs. ดิจิทัลและเมทาดาตา

<div class="re-d5-doc-grid">
  <div class="re-d5-doc-card">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
      <strong style="font-size:0.875rem;">1. เอกสารกายภาพ (Physical Label)</strong>
      <span class="re-d5-stamp">CONFIDENTIAL</span>
    </div>
    <p style="font-size:0.875rem;margin:0 0 8px;color:var(--text-dim);">ตัวอย่าง: แฟ้มสัญญากระดาษ / กล่องเก็บเอกสาร / เทปสำรองข้อมูล</p>
    <ul style="margin:0;padding-inline-start:18px;font-size:0.875rem;">
      <li>ประทับตราหรือพิมพ์ข้อความชัดเจนบนหัวกระดาษ ท้ายกระดาษ และสันแฟ้ม เช่น <code>CONFIDENTIAL</code> หรือ <code>RESTRICTED</code></li>
      <li>ช่วยเตือนผู้ถือเอกสารให้จัดเก็บในตู้ล็อกและทำลายด้วยเครื่องย่อยก่อนทิ้ง</li>
      <li><strong>ข้อจำกัดรหัสสี (Color Coding):</strong> ใช้สี (เช่น แดง / เหลือง / เขียว) เป็น<strong>สัญญาณเสริมเท่านั้น ห้ามใช้สีเป็นตัวบ่งชี้เพียงอย่างเดียว</strong> เพราะเอกสารอาจถูกพิมพ์ขาวดำหรือผู้อ่านมีภาวะตาบอดสี</li>
    </ul>
  </div>
  <div class="re-d5-doc-card">
    <div class="re-d5-ribbon">
      <span>Sensitivity Label: Highly Confidential · Internal Only</span>
      <span style="font-family:var(--re-mono-font);font-size:0.7rem;white-space:nowrap;flex-shrink:0;">MIP / AIP</span>
    </div>
    <strong style="display:block;font-size:0.875rem;margin-bottom:6px;">2. เอกสารดิจิทัลและเมทาดาตา (Synthetic File Properties)</strong>
    <div class="re-d5-code-lines" style="border:1px solid var(--line);border-radius:6px;padding:8px 10px;font-size:0.75rem;">
      <div><strong>File:</strong> Q4-Payroll-Summary.xlsx (Synthetic)</div>
      <div><strong>Classification:</strong> Regulated / Highly Sensitive</div>
      <div><strong>LabelEngine:</strong> Microsoft Information Protection (MIP)</div>
      <div><strong>MetadataTag:</strong> MSIP_Label_id=9f3a... · Encrypted=True</div>
      <div><strong>VisualMarking:</strong> Header + Watermark Applied</div>
    </div>
    <p style="font-size:0.8125rem;margin:8px 0 0;color:var(--text-dim);">ระบบจัดการฉลากอย่าง <strong>Microsoft Information Protection (MIP)</strong> (ต่อยอดจาก <strong>Azure Information Protection — AIP</strong>) ฝังแท็กเมทาดาตาลงในคุณสมบัติไฟล์ที่รองรับ เช่น Word, Excel, PDF</p>
  </div>
</div>

#### ฉลากดิจิทัลทำงานร่วมกับระบบ DLP อย่างไร (และข้อจำกัดที่ต้องรู้)

เมื่อไฟล์ถูกติดแท็กเมทาดาตาแล้ว ระบบ **DLP (Data Loss Prevention)** ที่รองรับสามารถอ่านฉลากควบคู่กับการตรวจเนื้อหา เพื่อประเมินก่อนปล่อยไฟล์ออกนอกองค์กร:

<figure class="re-figure">
<svg id="d5-label-dlp-flow" viewBox="0 0 740 212" width="740" height="212" role="img" aria-label="Illustrative DLP policy evaluation flow reading a digital sensitivity label before external transfer">
  <rect x="8" y="8" width="724" height="196" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"/>
  <text x="24" y="32" font-size="13.5" font-weight="700" fill="var(--text)">ตัวอย่างการประเมินนโยบาย DLP จากฉลากดิจิทัลก่อนส่งออกนอกองค์กร (Illustrative Policy Decision)</text>

  <rect x="24" y="54" width="166" height="82" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.5"/>
  <text x="36" y="76" font-size="12.5" font-weight="700" fill="var(--re-viz-blue)">1. เอกสารที่ติดฉลาก</text>
  <text x="36" y="95" font-size="11.5" fill="var(--text)">Q4-Payroll.xlsx</text>
  <text x="36" y="112" font-size="11" fill="var(--text-dim)">Tag: Highly Confidential</text>
  <text x="36" y="126" font-size="11" fill="var(--text-dim)">ผู้ใช้แนบส่งอีเมลภายนอก</text>

  <path d="M190 95 L220 95" stroke="var(--text-dim)" stroke-width="1.8"/>
  <polygon points="224,95 216,91 216,99" fill="var(--text-dim)"/>

  <rect x="224" y="54" width="210" height="82" rx="8" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.5"/>
  <text x="236" y="76" font-size="12.5" font-weight="700" fill="var(--re-viz-amber)">2. DLP Policy Engine</text>
  <text x="236" y="95" font-size="11.5" fill="var(--text)">ตรวจ Metadata Tag + เนื้อหา</text>
  <text x="236" y="112" font-size="11" fill="var(--text-dim)">Rule: ห้ามส่งฉลากนี้ไปโดเมนภายนอก</text>
  <text x="236" y="126" font-size="11" fill="var(--text-dim)">(ขึ้นกับนโยบายและแพลตฟอร์มที่รองรับ)</text>

  <path d="M434 78 L472 78" stroke="var(--re-viz-red)" stroke-width="1.8"/>
  <polygon points="476,78 468,74 468,82" fill="var(--re-viz-red)"/>
  <path d="M434 114 L472 114" stroke="var(--re-viz-green)" stroke-width="1.8"/>
  <polygon points="476,114 468,110 468,118" fill="var(--re-viz-green)"/>

  <rect x="476" y="50" width="238" height="44" rx="8" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="1.5"/>
  <text x="488" y="69" font-size="12" font-weight="700" fill="var(--re-viz-red)">3A. บล็อก + แจ้งเตือน (Block / Alert)</text>
  <text x="488" y="85" font-size="11" fill="var(--text-dim)">ตรงกฎห้ามส่งออก และระบบบังคับใช้รองรับ</text>

  <rect x="476" y="102" width="238" height="44" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.5"/>
  <text x="488" y="121" font-size="12" font-weight="700" fill="var(--re-viz-green)">3B. อนุญาต / เข้ารหัสตามข้อยกเว้น</text>
  <text x="488" y="137" font-size="11" fill="var(--text-dim)">ผู้รับอยู่ในรายการอนุญาตหรือผ่านการอนุมัติ</text>

  <text x="24" y="170" font-size="11.2" fill="var(--text-dim)">ข้อจำกัดสำคัญ: เมทาดาตาอาจหลุดหายเมื่อแปลงไฟล์ ถ่ายภาพหน้าจอ หรือส่งผ่านระบบที่ไม่รองรับ</text>
  <text x="24" y="187" font-size="11.2" fill="var(--text-dim)">และการบล็อกอัตโนมัติของ DLP เกิดขึ้นได้เฉพาะเมื่อมีการตั้งค่านโยบายและกลไกบังคับใช้ที่รองรับจริง</text>
</svg>
<figcaption>รูปที่ 5.1.3: การแยกบทบาทระหว่างตัวฉลากเมทาดาตากับกลไกบังคับใช้นโยบาย DLP ในช่องทางส่งออก</figcaption>
</figure>

> **จุดระวังในการสอบ:** อย่าเข้าใจผิดว่า "ติดฉลากดิจิทัลแล้วเมทาดาตาจะติดไปกับไฟล์ตลอดกาลทุกกรณี" ในความเป็นจริงการแปลงข้ามรูปแบบไฟล์ (เช่น export เป็น CSV/plain text), การพิมพ์แล้วสแกนใหม่, หรือการส่งผ่านเครื่องมือที่ไม่รองรับ อาจทำให้แท็กเมทาดาตาสูญหายได้ และการบล็อกอัตโนมัติจะเกิดขึ้นได้เฉพาะเมื่อองค์กร **ตั้งค่านโยบาย (Policy)** และมี **กลไกบังคับใช้ (Enforcement)** ที่รองรับช่องทางนั้นจริง

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-1-data-masking-obfuscation">5.1.3 Data Masking &amp; Obfuscation: การพรางข้อมูลและการบดบังความลับ</h3>

หลายงานจำเป็นต้องใช้ข้อมูลที่มีโครงสร้างเหมือนของจริง แต่ผู้ปฏิบัติงานไม่ควรเห็นค่าความลับทั้งหมด **Data Masking (การพรางข้อมูล)** คือการซ่อน ปิดบังบางส่วน หรือแทนที่ค่าที่อ่อนไหวด้วยเครื่องหมายหรือค่าจำลอง โดยยังคงรักษารูปแบบความยาว (Data Format) ให้ใช้งานต่อตามขอบเขตที่ได้รับอนุญาตได้

#### ตัวอย่างการใช้งานจริง (Before vs. After)

- **ศูนย์บริการลูกค้า (Customer Support):** แสดงหมายเลขบัตรเครดิตเพียง 4 หลักท้าย เช่น `•••• •••• •••• 1234` เพื่อยืนยันตัวตนกับลูกค้า โดยเจ้าหน้าที่ทั่วไป **ไม่ได้รับอนุญาตให้เปิดดูเลขเต็ม 16 หลัก**
- **สภาพแวดล้อมพัฒนาและทดสอบ (Dev / Test / Staging):** นำสำเนาฐานข้อมูลมาผ่านกระบวนการแปลงข้อมูล (Static Masking / Synthetic Replacement) เพื่อแทนที่ชื่อ นามสกุล อีเมล และเลขบัญชีด้วยค่าสมมุติที่คงรูปแบบเดิม นักพัฒนาจึงทดสอบโค้ดและประสิทธิภาพได้โดยไม่นำข้อมูลลูกค้าจริงมาเสี่ยง

<div class="re-interactive" data-re-interactive="data-masking-sim"></div>

#### แยกความต่างให้ชัด: Data Masking vs. Pseudonymization vs. Anonymization

| เทคนิค | หลักการทำงาน | ลักษณะการย้อนกลับและข้อมูลต้นฉบับ | ตัวอย่างการใช้งาน |
| :--- | :--- | :--- | :--- |
| **Data Masking** | ปิดบังบางส่วน (เช่น `•••• 1234`) หรือแทนที่ด้วยค่าจำลองรูปแบบเดียวกัน | **ขึ้นกับวิธีใช้งาน** (Dynamic Masking ซ่อนเฉพาะการแสดงผล โดย**ไม่ได้ลบข้อมูลต้นฉบับในฐานข้อมูล** ส่วน Static Masking แปลงบนสำเนาสำหรับทดสอบ) | หน้าจอศูนย์บริการลูกค้า, สภาพแวดล้อม Dev / QA |
| **Pseudonymization** | แทนที่ตัวระบุบุคคลด้วยรหัสเทียม (Pseudonym / Token) | **ย้อนกลับระบุตัวตนได้** หากเข้าถึง**ตารางจับคู่หรือกุญแจที่แยกเก็บและปกป้องไว้ต่างหาก** (จึงยังมักถูกกำกับดูแลในฐานะข้อมูลส่วนบุคคลภายใต้หลายกรอบกฎหมาย) | งานวิจัย, การวิเคราะห์ข้อมูลทางการแพทย์หรือพฤติกรรมลูกค้า |
| **Anonymization** | ลบตัวระบุตัวบุคคลและปรับลดความละเอียด/จัดกลุ่มข้อมูล | มุ่ง**ป้องกันการระบุตัวบุคคลอย่างมีประสิทธิผลภายใต้บริบทที่เกี่ยวข้อง** แต่**ไม่ถือเป็นคำรับรองทางคณิตศาสตร์แบบไร้เงื่อนไข**ต่อเทคนิคเชื่อมโยงข้อมูล (Re-identification) ในอนาคตทุกชนิด | สถิติสาธารณะ, รายงานแนวโน้มเปิดเผยทั่วไป |

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-1-data-sanitization-destruction">5.1.4 Data Sanitization &amp; NIST SP 800-88: การล้างและทำลายสื่อบันทึกข้อมูล</h3>

เมื่อสื่อจัดเก็บข้อมูล (HDD, SSD/NVMe, เทปสำรองข้อมูล, แฟลชไดรฟ์) จะถูกนำกลับมาใช้ซ้ำ ส่งคืนผู้ให้เช่า บริจาค หรือปลดระวาง การกด Delete หรือ Quick Format ทั่วไปไม่เพียงพอเพราะมักลบเพียงตัวชี้ตำแหน่งไฟล์ **NIST SP 800-88 Rev. 2 (Guidelines for Media Sanitization)** นิยามการล้างทำลายข้อมูลว่าเป็นการทำให้การเข้าถึงข้อมูลเป้าหมาย**ไม่สามารถทำได้ในทางปฏิบัติภายใต้ระดับความพยายามที่กำหนด (Infeasible for a specified level of effort)** — ไม่ใช่คำรับรองว่ากู้คืนไม่ได้ 100% ตลอดไป

#### 3 วิธีหลักตาม NIST SP 800-88 Rev. 2 (เลือกตามบริบท ไม่ใช่ 3 ขั้นตอนบังคับทำตามลำดับ)

| วิธีหลัก | เป้าหมายและระดับความพยายามกู้คืน | ข้อพิจารณาตามชนิดสื่อและโอกาสใช้ซ้ำ | ความมั่นใจที่จำเป็น (Assurance) |
| :--- | :--- | :--- | :--- |
| **1. Clear** | ล้างพื้นที่ที่ผู้ใช้เข้าถึงได้ (User-addressable Storage) ด้วยวิธีเชิงตรรกะ เพื่อต้านการกู้คืนแบบง่ายผ่านอินเทอร์เฟซปกติ | โดยทั่วไป**ใช้ซ้ำได้** (ตามสื่อ/นโยบาย) แต่การเขียนทับ**ไม่รับประกันว่าครอบคลุมบล็อกสำรองของ SSD** | ต้อง Verification การรันและ Validation ให้ตรงระดับความเสี่ยงก่อนส่งต่อ |
| **2. Purge** | ทำให้การกู้ข้อมูลเป้าหมายด้วย**เทคนิคห้องปฏิบัติการขั้นสูง**ไม่อาจทำได้ในทางปฏิบัติ | มุ่งให้**ใช้ซ้ำได้หากสื่อและเทคนิครองรับ** เช่น คำสั่ง Purge เฉพาะสื่อ, **Cryptographic Erase (CE)** เมื่อครบเงื่อนไข, หรือ Degaussing (เฉพาะสื่อแม่เหล็กเท่านั้น — มักทำให้ใช้ต่อไม่ได้) | ตรวจผลด้วย Verification &amp; Validation; ชื่อคำสั่ง `Secure Erase` อย่างเดียวไม่พิสูจน์ผล |
| **3. Destroy** | ทำให้การกู้ข้อมูลระดับห้องปฏิบัติการขั้นสูงไม่อาจทำได้ในทางปฏิบัติ พร้อมยุติการใช้งานสื่อ | **ใช้ซ้ำไม่ได้** — ใช้กระบวนการทางกายภาพที่เหมาะกับสื่อและได้รับอนุมัติ (บดย่อย/เผา/ทำลายชิป) การเจาะรูหรือเปิดไม่ติดไม่ถือเป็นหลักฐานเพียงพอ | ตรวจกระบวนการ ชิ้นส่วน และหลักฐานทางกายภาพให้ผ่าน Validation ก่อนยอมรับ |

#### Cryptographic Erase (CE / Crypto-shredding) — เทคนิคของ Purge ไม่ใช่วิธีหลักลำดับที่ 4

**Cryptographic Erase (CE)** คือการทำให้ข้อมูลที่ถูกเข้ารหัสอยู่แล้วไม่สามารถอ่านได้ด้วยการล้างกุญแจเข้ารหัสเป้าหมาย (Target Encryption Key) แทนที่จะเขียนทับข้อมูลทุกบล็อก **CE จัดเป็นเทคนิคหนึ่งภายใต้ Purge เมื่อครบเงื่อนไขทั้งหมด ไม่ใช่วิธีหลักลำดับที่ 4** โดยความมีประสิทธิผลของ CE ขึ้นอยู่กับเงื่อนไขครบทุกข้อ ได้แก่: (1) ข้อมูลต้องถูกเข้ารหัสอย่างเหมาะสมตั้งแต่**ก่อนจัดเก็บ**, (2) สามารถล้าง**กุญแจเป้าหมายทุกสำเนา**ได้อย่างน่าเชื่อถือ, (3) พิจารณา **Escrowed Keys**, (4) **Backups**, และ (5) **สำเนา Plaintext** แยกต่างหาก รวมถึง (6) ตรวจสอบความเหมาะสมของชนิดสื่อและนโยบายองค์กร (ทั้งนี้ CE ไม่ถือเป็นคำรับรองแบบไร้เงื่อนไขต่อความสามารถในการกู้คืนในอนาคตทุกชนิด)

<figure class="re-figure">
<svg id="d5-crypto-erase-flow" viewBox="0 0 740 218" width="740" height="218" role="img" aria-label="Cryptographic Erase conceptual diagram showing encrypted stored data, target encryption key sanitization across all copies, and remaining ciphertext">
  <rect x="8" y="8" width="724" height="202" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"/>
  <text x="24" y="32" font-size="13.5" font-weight="700" fill="var(--text)">Cryptographic Erase (CE) — เทคนิคภายใต้ Purge ที่อาศัยการล้างกุญแจเป้าหมาย</text>

  <rect x="24" y="50" width="206" height="84" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.5"/>
  <text x="36" y="72" font-size="12.5" font-weight="700" fill="var(--re-viz-blue)">1. ข้อมูลที่เข้ารหัสไว้ก่อนแล้ว</text>
  <text x="36" y="91" font-size="11.5" fill="var(--text)">Ciphertext บนสื่อจัดเก็บ</text>
  <text x="36" y="108" font-size="11" fill="var(--text-dim)">ต้องเข้ารหัสด้วยอัลกอริทึมและกุญแจ</text>
  <text x="36" y="123" font-size="11" fill="var(--text-dim)">ที่เหมาะสมตั้งแต่ก่อนจัดเก็บข้อมูล</text>

  <path d="M230 92 L262 92" stroke="var(--text-dim)" stroke-width="1.8"/>
  <polygon points="266,92 258,88 258,96" fill="var(--text-dim)"/>

  <rect x="266" y="50" width="214" height="84" rx="8" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="1.6"/>
  <text x="278" y="72" font-size="12.5" font-weight="700" fill="var(--re-viz-red)">2. ล้างกุญแจเป้าหมายทุกสำเนา</text>
  <text x="278" y="91" font-size="11.5" fill="var(--text)">Sanitize Target Key Copies</text>
  <text x="278" y="108" font-size="11" fill="var(--text-dim)">รวมถึงตรวจสอบ Escrowed Keys,</text>
  <text x="278" y="123" font-size="11" fill="var(--text-dim)">Key Backups และ Plaintext Copies</text>

  <path d="M480 92 L512 92" stroke="var(--text-dim)" stroke-width="1.8"/>
  <polygon points="516,92 508,88 508,96" fill="var(--text-dim)"/>

  <rect x="516" y="50" width="200" height="84" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.5"/>
  <text x="528" y="72" font-size="12.5" font-weight="700" fill="var(--re-viz-green)">3. เหลือเพียงข้อมูลเข้ารหัส</text>
  <text x="528" y="91" font-size="11.5" fill="var(--text)">Ciphertext ที่ไร้กุญแจถอดรหัส</text>
  <text x="528" y="108" font-size="11" fill="var(--text-dim)">สื่ออาจใช้ต่อได้หากนโยบายอนุญาต</text>
  <text x="528" y="123" font-size="11" fill="var(--text-dim)">และผ่านการ Verify / Validate แล้ว</text>

  <text x="24" y="158" font-size="11.2" font-weight="600" fill="var(--re-viz-amber)">เงื่อนไขบังคับของ CE: ต้องเข้ารหัสก่อนเก็บ · ล้างกุญแจทุกสำเนา · ตรวจ Escrowed Keys / Backups / Plaintext แยกต่างหาก</text>
  <text x="24" y="175" font-size="11.2" font-weight="600" fill="var(--re-viz-amber)">และตรวจความเหมาะสมของสื่อและนโยบายก่อนยอมรับผล (ไม่ใช่วิธีหลักลำดับที่ 4)</text>
  <text x="24" y="194" font-size="11" fill="var(--text-dim)">หมายเหตุ: CE ไม่ใช่คำรับรองไร้เงื่อนไขต่อความสามารถในการถอดรหัสในอนาคตทุกชนิด หากเงื่อนไขไม่ครบต้องใช้วิธีอื่นแทน</text>
</svg>
<figcaption>รูปที่ 5.1.4: กลไกและเงื่อนไขความสมบูรณ์ของ Cryptographic Erase (CE) ในฐานะเทคนิคหนึ่งของ Purge</figcaption>
</figure>

#### ข้อพิจารณาเฉพาะตามชนิดสื่อบันทึกข้อมูล (Media-Specific Considerations)

- **HDD (Magnetic Hard Disk Drive):** เก็บข้อมูลบนจานแม่เหล็ก สามารถใช้การเขียนทับ (Clear), คำสั่งระดับเฟิร์มแวร์ที่รองรับ (Purge), การลบล้างสนามแม่เหล็ก (Degaussing ที่เหมาะสม — แต่มักทำให้ไดรฟ์ใช้งานต่อไม่ได้) หรือการบดทำลาย (Destroy)
- **SSD / NVMe (Flash Memory):** ใช้กลไก Wear Leveling และบล็อกสำรองที่ซ่อนอยู่ (Over-provisioning) การเขียนทับทั่วไปจึงอาจไม่ถึงตำแหน่งข้อมูลเดิมทั้งหมด และ **Degaussing ใช้ไม่ได้กับ SSD** เพราะ SSD เก็บประจุไฟฟ้าในเซลล์ NAND Flash ไม่ได้ใช้สนามแม่เหล็ก — นอกจากนี้ **การที่เครื่องมือมีคำสั่งชื่อ `Secure Erase` เพียงอย่างเดียวไม่ได้พิสูจน์โดยอัตโนมัติว่าการล้างข้อมูลสำเร็จ** ต้องตรวจสอบการรองรับของอุปกรณ์และผลลัพธ์จริง
- **Magnetic Tape (เทปแม่เหล็ก):** สื่อบันทึกแบบแม่เหล็ก รองรับ Degaussing ที่มีความเข้มสนามแม่เหล็กเหมาะกับชนิดเทป หรือการทำลายทางกายภาพตามนโยบาย
- **สื่อประเภทอื่น (Flash USB, Optical Disc, Paper):** ต้องเลือกวิธีตามโครงสร้างกายภาพของสื่อแต่ละชนิด (เช่น บดย่อย/เผาตามมาตรฐานที่อนุมัติ)

#### การตรวจความมั่นใจก่อนปล่อยสื่อ: Verification vs. Validation

ก่อนปล่อยสื่อออกนอกการควบคุมขององค์กร ต้องผ่านทั้งสองขั้นตอนของ Assurance เสมอ: **Verification** คือการตรวจสอบว่ากระบวนการล้างทำลายทำงานครบถ้วนและมีข้อผิดพลาดรายงานหรือไม่ ส่วน **Validation** คือการตัดสินใจว่าผลลัพธ์ที่ได้เพียงพอต่อเป้าหมายการปกป้องตามชนิดสื่อ ความอ่อนไหวของข้อมูล และระดับความเสี่ยงตามนโยบายหรือไม่ — **หากผลไม่ผ่านเกณฑ์ Validation ห้ามปล่อยสื่อเด็ดขาด และต้องดำเนินการเพิ่มเติม** (เช่น ใช้เทคนิคที่รองรับหรือทำลายทางกายภาพ)

<figure class="re-figure">
<svg id="d5-sanitization-assurance" viewBox="0 0 740 184" width="740" height="184" role="img" aria-label="Sanitization assurance decision flow distinguishing Verification from Validation and requiring further action if inadequate">
  <rect x="8" y="8" width="724" height="168" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"/>
  <text x="24" y="32" font-size="13.5" font-weight="700" fill="var(--text)">ขั้นตอน Assurance ก่อนปล่อยสื่อ: แยก Verification ออกจาก Validation</text>

  <rect x="24" y="48" width="212" height="84" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.5"/>
  <text x="36" y="70" font-size="12.5" font-weight="700" fill="var(--re-viz-blue)">1. Verification (ตรวจสอบการทำ)</text>
  <text x="36" y="89" font-size="11.5" fill="var(--text)">กระบวนการรันครบถ้วนหรือไม่?</text>
  <text x="36" y="106" font-size="11" fill="var(--text-dim)">ตรวจรหัสสถานะ รายงานข้อผิดพลาด</text>
  <text x="36" y="121" font-size="11" fill="var(--text-dim)">และหลักฐานการดำเนินงาน</text>

  <path d="M236 90 L264 90" stroke="var(--text-dim)" stroke-width="1.8"/>
  <polygon points="268,90 260,86 260,94" fill="var(--text-dim)"/>

  <rect x="268" y="48" width="222" height="84" rx="8" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.5"/>
  <text x="280" y="70" font-size="12.5" font-weight="700" fill="var(--re-viz-amber)">2. Validation (ประเมินความเพียงพอ)</text>
  <text x="280" y="89" font-size="11.5" fill="var(--text)">ผลลัพธ์ตรงเป้าหมายป้องกันหรือไม่?</text>
  <text x="280" y="106" font-size="11" fill="var(--text-dim)">เทียบกับชนิดสื่อ ความอ่อนไหวข้อมูล</text>
  <text x="280" y="121" font-size="11" fill="var(--text-dim)">และระดับความเสี่ยงตามนโยบาย</text>

  <path d="M490 72 L524 72" stroke="var(--re-viz-green)" stroke-width="1.8"/>
  <polygon points="528,72 520,68 520,76" fill="var(--re-viz-green)"/>
  <path d="M490 112 L524 112" stroke="var(--re-viz-red)" stroke-width="1.8"/>
  <polygon points="528,112 520,108 520,116" fill="var(--re-viz-red)"/>

  <rect x="528" y="46" width="188" height="44" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.5"/>
  <text x="540" y="65" font-size="12" font-weight="700" fill="var(--re-viz-green)">เพียงพอ → อนุมัติปล่อยสื่อ</text>
  <text x="540" y="81" font-size="11" fill="var(--text-dim)">บันทึกหลักฐานตามนโยบาย</text>

  <rect x="528" y="96" width="188" height="44" rx="8" fill="var(--panel)" stroke="var(--re-viz-red)" stroke-width="1.5"/>
  <text x="540" y="115" font-size="12" font-weight="700" fill="var(--re-viz-red)">ไม่เพียงพอ → ห้ามปล่อยสื่อ!</text>
  <text x="540" y="131" font-size="11" fill="var(--text-dim)">ดำเนินการเพิ่ม (เช่น ล้างซ้ำ/Destroy)</text>

  <text x="24" y="160" font-size="11.5" fill="var(--text-dim)">หลักสำคัญ: คำสั่งที่จบโดยไม่ขึ้น Error (Verified) ยังอาจไม่ผ่าน Validation หากวิธีนั้นไม่เหมาะกับชนิดสื่อหรือระดับความลับของข้อมูล</text>
</svg>
<figcaption>รูปที่ 5.1.5: เส้นทางการตัดสินใจด้าน Assurance — หากผลลัพธ์ไม่ผ่านเกณฑ์ Validation ห้ามปล่อยสื่อออกนอกการควบคุมโดยเด็ดขาด</figcaption>
</figure>

<figure class="reading-figure" style="max-width: 680px; margin: 20px auto;">
  <div class="reading-figure-img-wrap" style="aspect-ratio: 16/9; max-height: 320px;">
    <img src="assets/images/reading/physically-destroyed-hard-drive.jpg" alt="Physically shredded hard drive platters showing mechanical destruction" class="reading-figure-img" width="800" height="600" loading="lazy">
  </div>
  <figcaption class="reading-figcaption">
    <span class="reading-figure-badge badge-physical">NIST SP 800-88 · Physical Destruction</span>
    <strong>ตัวอย่างการทำลายสื่อทางกายภาพ (Physical Media Destruction):</strong> ฮาร์ดดิสก์ที่ผ่านเครื่องบดอุตสาหกรรมจนจานแม่เหล็กแตกเป็นชิ้นเล็ก แสดงลักษณะความเสียหายทางกายภาพ แต่<strong>ภาพถ่ายเพียงอย่างเดียวไม่ใช่หลักฐานพิสูจน์ว่าข้อมูลเป้าหมายถูกทำลายครบตามระดับที่กำหนด</strong> ต้องอาศัยการ Verification และ Validation กระบวนการที่เหมาะกับสื่อนั้นควบคู่กันเสมอ
    <span class="reading-figure-attr">ภาพ: Raysonho / Wikimedia Commons / CC0 1.0 Universal Public Domain</span>
  </figcaption>
</figure>

#### กรณีศึกษาธนาคาร: เลือก Clear, Purge และ Destroy ใน 3 กลุ่มอุปกรณ์

ธนาคารพาณิชย์กำลังปลดระวางสื่อจัดเก็บข้อมูล 3 กลุ่มที่มีความอ่อนไหวและปลายทางต่างกัน:

1. **แล็ปท็อปพนักงานทั่วไป 50 เครื่องที่จะบริจาคให้โรงเรียน → แนวทางตัวอย่าง: `Clear`** — ใช้ได้เฉพาะเมื่อผ่านการประเมินชนิดสื่อ ความอ่อนไหวของข้อมูล และนโยบายการส่งต่อว่า `Clear` เพียงพอ จากนั้นใช้เทคนิคเชิงตรรกะที่เหมาะกับสื่อและตรวจผลก่อนบริจาค (หากเป็น SSD และข้อมูลอ่อนไหวสูง การเขียนทับอย่างเดียวอาจไม่เพียงพอ)
2. **ไดรฟ์ NVMe SSD ในเซิร์ฟเวอร์ฐานข้อมูลลูกค้า 20 ตัวที่จะส่งคืนบริษัทเช่าซื้อ → แนวทางตัวอย่าง: `Purge`** — เลือกเทคนิคที่สื่อและเครื่องมือรองรับ หากใช้ Cryptographic Erase (CE) ต้องมีการเข้ารหัสข้อมูลไว้ก่อน ล้างกุญแจเป้าหมายทุกสำเนา พิจารณาสำรองข้อมูล/Plaintext แยกต่างหาก และตรวจยอมรับผลตามนโยบายโดยไม่ยึดเฉพาะชื่อคำสั่ง
3. **ฮาร์ดดิสก์เซิร์ฟเวอร์เก็บคีย์หลักระบบ Core Banking ที่หมดอายุ → แนวทางตัวอย่าง: `Destroy`** — เลือกเทคนิคทำลายทางกายภาพที่เหมาะกับชนิดสื่อและระดับความพยายามกู้คืนที่กำหนด ตรวจชิ้นส่วนและหลักฐานกระบวนการให้ผ่าน Validation ก่อนยอมรับ (โดยไม่กำหนดขนาดเศษชิ้นส่วนตายตัวแบบสากล และไม่ถือว่าภาพถ่ายหรือใบรับรองอย่างเดียวพิสูจน์ผลได้ครบ)

#### แบบฝึกตัดสินใจการล้างทำลายสื่อ (Media Sanitization Decision Check)

<div data-reading-quiz="d5-sanitization-check" data-review-title="5.1.4 — Media Sanitization Check">
<div data-review-question="d5-san-ssd-donate" data-review-correct="purge">
<p lang="en" data-review-stem>A hospital plans to donate NVMe SSDs that previously stored patient records. Organizational policy requires making advanced laboratory recovery infeasible while keeping the drives reusable if a supported technique succeeds and passes verification and validation. <strong>Which NIST SP 800-88 Rev. 2 sanitization method best aligns with this objective?</strong></p>
<p lang="th" data-review-stem-th hidden>โรงพยาบาลวางแผนบริจาคไดรฟ์ NVMe SSD ที่เคยเก็บเวชระเบียนผู้ป่วย นโยบายองค์กรกำหนดให้การกู้ข้อมูลด้วยเทคนิคห้องปฏิบัติการขั้นสูงไม่อาจทำได้ในทางปฏิบัติ พร้อมทั้งให้ไดรฟ์ยังนำกลับมาใช้ซ้ำได้หากเทคนิคที่รองรับทำงานสำเร็จและผ่านการ Verification และ Validation <strong>วิธีการล้างทำลายสื่อตาม NIST SP 800-88 Rev. 2 ข้อใดสอดคล้องกับเป้าหมายนี้มากที่สุด?</strong></p>
<ol type="A"><li data-review-option="clear" data-review-option-th="Clear (การล้างข้อมูลด้วยวิธีเชิงตรรกะ)">Clear</li><li data-review-option="purge" data-review-option-th="Purge (การล้างข้อมูลระดับลึกที่เหมาะกับสื่อ)">Purge</li><li data-review-option="destroy" data-review-option-th="Destroy (การทำลายสื่อทางกายภาพ)">Destroy</li><li data-review-option="degauss" data-review-option-th="Degaussing (การลบล้างสนามแม่เหล็ก)">Degaussing</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Purge</strong></p><p lang="th" data-review-explanation>Purge มุ่งทำให้การกู้คืนระดับห้องปฏิบัติการขั้นสูงไม่อาจทำได้ในทางปฏิบัติพร้อมคงความสามารถในการใช้สื่อซ้ำเมื่อเทคนิคและสื่อรองรับ (ภายใต้เงื่อนไข Verification และ Validation) ส่วน Clear ต้านเฉพาะการกู้แบบง่าย, Destroy ทำให้สื่อใช้ซ้ำไม่ได้ และ Degaussing ใช้ไม่ได้กับ SSD ที่เก็บข้อมูลแบบ Flash</p></details>
</div>
<div data-review-question="d5-san-ce-role" data-review-correct="purge-tech">
<p lang="en" data-review-stem>An IT team sanitizes the encryption keys of encrypted leased NVMe drives rather than overwriting every data block. <strong>How does NIST SP 800-88 Rev. 2 classify Cryptographic Erase (CE), and what is essential before accepting the result?</strong></p>
<p lang="th" data-review-stem-th hidden>ทีม IT ล้างกุญแจเข้ารหัสของไดรฟ์ NVMe ที่เช่าใช้งานและถูกเข้ารหัสไว้แล้ว แทนการเขียนทับข้อมูลทุกบล็อก <strong>NIST SP 800-88 Rev. 2 จัดประเภท Cryptographic Erase (CE) ไว้อย่างไร และสิ่งใดจำเป็นก่อนยอมรับผลลัพธ์?</strong></p>
<ol type="A"><li data-review-option="fourth" data-review-option-th="เป็นวิธีหลักลำดับที่สี่แยกจาก Purge และปลอดภัยโดยอัตโนมัติเมื่อชื่อคำสั่งรายงานว่าสำเร็จ">It is a fourth primary method separate from Purge and is automatically effective whenever a command reports success</li><li data-review-option="purge-tech" data-review-option-th="เป็นเทคนิคหนึ่งของ Purge ซึ่งขึ้นอยู่กับการเข้ารหัสไว้ก่อน การล้างกุญแจเป้าหมายทุกสำเนา และการตรวจผลตามนโยบาย">It is a Purge technique conditional on prior encryption, sanitizing all target-key copies, and verifying/validating against policy</li><li data-review-option="clear-tech" data-review-option-th="เป็นเทคนิคของ Clear ที่ใช้ได้กับเฉพาะฮาร์ดดิสก์จานแม่เหล็กเท่านั้น">It is a Clear technique applicable only to magnetic hard drives</li><li data-review-option="guarantee" data-review-option-th="เป็นวิธีรับประกันแบบไร้เงื่อนไขว่าข้อมูลจะไม่สามารถถูกกู้คืนได้ในอนาคตไม่ว่าจะมีสำเนาสำรองหรือไม่">It guarantees unconditionally that data can never be recovered in the future regardless of backups or escrowed keys</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>It is a Purge technique conditional on prior encryption, sanitizing all target-key copies, and verifying/validating against policy</strong></p><p lang="th" data-review-explanation>Cryptographic Erase (CE) เป็นเทคนิคภายใต้ Purge ไม่ใช่วิธีหลักลำดับที่ 4 และจะใช้ได้อย่างเหมาะสมก็ต่อเมื่อข้อมูลถูกเข้ารหัสอย่างถูกต้องก่อนจัดเก็บ ล้างกุญแจเป้าหมายครบทุกสำเนา พิจารณา Escrowed Keys/Backups/Plaintext แยกต่างหาก และผ่านการตรวจสอบรับรองผลตามนโยบาย</p></details>
</div>
<div data-review-question="d5-san-assurance" data-review-correct="validation">
<p lang="en" data-review-stem>A sanitization tool finishes running a command labeled "Secure Erase" with zero reported errors, yet the security officer determines that the drive model does not satisfy the organization’s policy requirements for releasing regulated records. <strong>Which assurance decision prevents releasing the drive?</strong></p>
<p lang="th" data-review-stem-th hidden>เครื่องมือล้างข้อมูลรันคำสั่งชื่อ "Secure Erase" เสร็จสิ้นโดยไม่รายงานข้อผิดพลาดใด ๆ แต่เจ้าหน้าที่ความมั่นคงปลอดภัยประเมินแล้วพบว่ารุ่นของไดรฟ์ดังกล่าวไม่เป็นไปตามเกณฑ์นโยบายขององค์กรสำหรับการปล่อยสื่อที่เคยเก็บข้อมูลควบคุม <strong>การตัดสินใจด้านความมั่นใจข้อใดที่ยับยั้งไม่ให้ปล่อยไดรฟ์ออกไป?</strong></p>
<ol type="A"><li data-review-option="verification" data-review-option-th="Verification — การตรวจว่าคำสั่งทำงานครบและไม่มีข้อผิดพลาดรายงาน">Verification — checking that the command completed with no reported errors</li><li data-review-option="validation" data-review-option-th="Validation — การตัดสินใจว่าผลลัพธ์เพียงพอต่อเป้าหมายการป้องกันสื่อ ข้อมูล และความเสี่ยงหรือไม่">Validation — deciding whether the outcome satisfies the protection objective for the media, data, and risk</li><li data-review-option="labeling" data-review-option-th="Labeling — การติดฉลากสีบนตัวไดรฟ์ก่อนส่งออก">Labeling — attaching a color-coded label to the drive before release</li><li data-review-option="degaussing" data-review-option-th="Degaussing — การลบล้างสนามแม่เหล็กบนชิปแฟลช">Degaussing — applying a magnetic field to flash memory chips</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Validation — deciding whether the outcome satisfies the protection objective for the media, data, and risk</strong></p><p lang="th" data-review-explanation>Verification ตรวจว่าคำสั่งรันเสร็จและมี Error หรือไม่ ส่วน Validation เป็นการตัดสินว่าผลลัพธ์นั้นเพียงพอต่อสื่อ ความอ่อนไหวของข้อมูล และระดับความเสี่ยงตามนโยบายหรือไม่ เมื่อไม่ผ่าน Validation ห้ามปล่อยสื่อและต้องดำเนินการเพิ่มเติม (เช่น ใช้เทคนิคที่รองรับหรือ Destroy)</p></details>
</div>
</div>

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-1-data-states-controls">5.1.5 Data States &amp; Protection Controls: 3 สถานะของข้อมูลและมาตรการคุ้มครอง</h3>

ข้อมูลเดียวกันในระบบคอมพิวเตอร์ไม่ได้อยู่นิ่งตลอดเวลา แต่มักดำรงอยู่ใน **3 สถานะ (Data States)** ที่แตกต่างกัน และ**เครื่องหรือระบบเดียวอาจมีข้อมูลอยู่ในหลายสถานะพร้อมกันได้** เช่น ไฟล์ฐานข้อมูลถูกเก็บแบบเข้ารหัสอยู่บน SSD (*Data at Rest*) ขณะเดียวกันบางระเบียนถูกถอดรหัสโหลดขึ้น RAM เพื่อประมวลผล (*Data in Use*) และส่งผลลัพธ์ผ่าน HTTPS ไปยังเว็บเบราว์เซอร์ของผู้ใช้ (*Data in Transit*)

<figure class="re-figure">
<svg id="d5-data-states-arch" viewBox="0 0 740 242" width="740" height="242" role="img" aria-label="Technical architecture showing the 3 data states: Data at Rest in storage, Data in Transit over network, and Data in Use in CPU and RAM">
  <rect x="8" y="8" width="724" height="226" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"/>
  <text x="24" y="34" font-size="14" font-weight="700" fill="var(--text)">สถาปัตยกรรม 3 สถานะของข้อมูล (Data States) และขอบเขตการปกป้อง</text>
  <text x="24" y="52" font-size="12" fill="var(--text-dim)">การปกป้องหนึ่งสถานะไม่ได้คุ้มครองอีกสถานะโดยอัตโนมัติ — ระบบเดียวอาจมีข้อมูลทั้ง 3 สถานะพร้อมกัน</text>

  <!-- State 1: At Rest -->
  <rect x="24" y="68" width="214" height="148" rx="10" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.6"/>
  <g transform="translate(38,80)" stroke="var(--re-viz-blue)" stroke-width="1.8" fill="none">
    <path d="M3 5c0-1.8 4-3 9-3s9 1.2 9 3-4 3-9 3-9-1.2-9-3Z"/>
    <path d="M3 5v12c0 1.8 4 3 9 3s9-1.2 9-3V5"/>
    <path d="M3 11c0 1.8 4 3 9 3s9-1.2 9-3"/>
  </g>
  <text x="68" y="96" font-size="13.5" font-weight="700" fill="var(--re-viz-blue)">Data at Rest</text>
  <text x="38" y="118" font-size="11.5" font-weight="600" fill="var(--text)">ตำแหน่ง: HDD, SSD, DB, Backup</text>
  <text x="38" y="136" font-size="11" fill="var(--text-dim)">ภัย: เครื่องหาย, ถอดดิสก์ไปต่อเครื่องอื่น</text>
  <text x="38" y="156" font-size="11.5" font-weight="600" fill="var(--text)">การควบคุม:</text>
  <text x="38" y="173" font-size="11" fill="var(--text)">FDE (BitLocker/FileVault), SED,</text>
  <text x="38" y="189" font-size="11" fill="var(--text)">TDE, ACLs, Physical Security</text>
  <text x="38" y="206" font-size="10.5" fill="var(--re-viz-amber)">ไม่ป้องกันหลัง OS ถอดรหัสใช้งานแล้ว</text>

  <!-- Arrow 1->2 -->
  <path d="M238 142 L262 142" stroke="var(--text-dim)" stroke-width="1.6" stroke-dasharray="4 3"/>

  <!-- State 2: In Transit -->
  <rect x="263" y="68" width="214" height="148" rx="10" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.6"/>
  <g transform="translate(277,80)" stroke="var(--re-viz-green)" stroke-width="1.8" fill="none">
    <circle cx="12" cy="12" r="9"/>
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
  </g>
  <text x="307" y="96" font-size="13.5" font-weight="700" fill="var(--re-viz-green)">Data in Transit</text>
  <text x="277" y="118" font-size="11.5" font-weight="600" fill="var(--text)">ตำแหน่ง: LAN, Wi-Fi, Internet</text>
  <text x="277" y="136" font-size="11" fill="var(--text-dim)">ภัย: Sniffing, Eavesdropping, MitM</text>
  <text x="277" y="156" font-size="11.5" font-weight="600" fill="var(--text)">การควบคุม:</text>
  <text x="277" y="173" font-size="11" fill="var(--text)">TLS 1.3 / HTTPS, IPsec VPN,</text>
  <text x="277" y="189" font-size="11" fill="var(--text)">SSH, SFTP, WPA3-Enterprise</text>
  <text x="277" y="206" font-size="10.5" fill="var(--text-dim)">ปกป้องข้อมูลขณะเคลื่อนข้ามเครือข่าย</text>

  <!-- Arrow 2->3 -->
  <path d="M477 142 L501 142" stroke="var(--text-dim)" stroke-width="1.6" stroke-dasharray="4 3"/>

  <!-- State 3: In Use -->
  <rect x="502" y="68" width="214" height="148" rx="10" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.6"/>
  <g transform="translate(516,80)" stroke="var(--re-viz-amber)" stroke-width="1.8" fill="none">
    <rect x="5" y="5" width="14" height="14" rx="2"/>
    <path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/>
  </g>
  <text x="546" y="96" font-size="13.5" font-weight="700" fill="var(--re-viz-amber)">Data in Use</text>
  <text x="516" y="118" font-size="11.5" font-weight="600" fill="var(--text)">ตำแหน่ง: RAM, CPU Cache, Screen</text>
  <text x="516" y="136" font-size="11" fill="var(--text-dim)">ภัย: RAM Dumps, Shoulder Surfing</text>
  <text x="516" y="156" font-size="11.5" font-weight="600" fill="var(--text)">การควบคุม (ต่างบทบาทกัน):</text>
  <text x="516" y="173" font-size="11" fill="var(--text)">Secure Enclaves, HW Memory Enc.,</text>
  <text x="516" y="189" font-size="11" fill="var(--text)">Homomorphic Enc., Privacy Filters</text>
  <text x="516" y="206" font-size="10.5" fill="var(--text-dim)">แต่ละเทคโนโลยีแก้ภัยเฉพาะด้านต่างกัน</text>
</svg>
<figcaption>รูปที่ 5.1.6: เปรียบเทียบตำแหน่ง ภัยคุกคาม และมาตรการปกป้องของข้อมูลทั้ง 3 สถานะ (Data at Rest · Data in Transit · Data in Use)</figcaption>
</figure>

#### เจาะลึกขอบเขตการป้องกันของแต่ละสถานะ (และข้อจำกัดที่ห้ามสับสน)

<div class="re-concept-group">
<h5>1. ข้อมูลขณะพักหรือจัดเก็บ (Data at Rest)</h5>
<p>คือข้อมูลที่บันทึกอยู่นิ่งบนสื่อถาวร เช่น ฮาร์ดดิสก์, SSD, ฐานข้อมูล และเทปสำรองข้อมูล ภัยหลักคือเครื่องสูญหาย แล็ปท็อปถูกขโมย หรือการถอดสื่อไปต่อเครื่องอื่น การควบคุมประกอบด้วย <strong>Full Disk Encryption (FDE)</strong> เช่น BitLocker (Windows) และ FileVault (macOS), <strong>Self-Encrypting Drives (SED)</strong>, <strong>Transparent Data Encryption (TDE)</strong> ระดับฐานข้อมูล, การควบคุมทางกายภาพ และสิทธิ์ระดับไฟล์ (ACLs)</p>
<p><strong>ข้อจำกัดสำคัญ:</strong> การเข้ารหัส Data at Rest <strong>ไม่ได้ปกป้องข้อมูลโดยอัตโนมัติหลังจากระบบที่ได้รับอนุญาตถอดรหัสข้อมูลขึ้นมาใช้งานแล้ว</strong> หากบัญชีผู้ใช้ถูกยึดครองหรือมัลแวร์รันภายใต้สิทธิ์ผู้ใช้นั้น ระบบจะส่งข้อมูลที่ถอดรหัสแล้วให้แอปพลิเคชันตามปกติ</p>
</div>

<div class="re-concept-group">
<h5>2. ข้อมูลขณะเคลื่อนที่หรือส่งผ่านเครือข่าย (Data in Transit / Data in Motion)</h5>
<p>คือข้อมูลที่เดินทางข้ามสาย LAN, Wi-Fi หรืออินเทอร์เน็ต ภัยหลักคือการดักฟัง (Eavesdropping / Sniffing) และการแทรกกลางดัดแปลงแพ็กเก็ต (Man-in-the-Middle — MitM) การควบคุมหลัก ได้แก่ <strong>TLS 1.3 / HTTPS</strong> สำหรับเว็บและ API, <strong>IPsec VPN</strong> สำหรับเชื่อมโยงเครือข่าย, <strong>SSH / SFTP</strong> สำหรับดูแลระบบและโอนไฟล์ และ <strong>WPA3-Enterprise</strong> สำหรับเครือข่ายไร้สาย</p>
</div>

<div class="re-concept-group">
<h5>3. ข้อมูลขณะประมวลผล (Data in Use) — แยกเทคโนโลยีให้ชัด ไม่ได้แทนกันได้ทั้งหมด</h5>
<p>คือข้อมูลที่โหลดอยู่ในหน่วยความจำชั่วคราว (RAM, CPU Cache, Registers) หรือกำลังแสดงบนหน้าจอ ภัยหลักคือการดัมป์หน่วยความจำ (Memory Scraping / RAM Dumps), มัลแวร์อ่านหน่วยความจำ และการแอบมองหน้าจอ (Shoulder Surfing) เทคโนโลยีแต่ละชนิดมีระดับการป้องกันต่างกันอย่างชัดเจน:</p>
<ul>
  <li><strong>Process Memory Isolation:</strong> ระบบปฏิบัติการแยกพื้นที่หน่วยความจำระหว่างโปรเซสเพื่อลดโอกาสที่แอปหนึ่งจะแอบอ่านข้อมูลของอีกแอป</li>
  <li><strong>Secure Enclaves และ Hardware Memory Encryption (เช่น Intel SGX, AMD SEV):</strong> สร้างเขตประมวลผลและเข้ารหัสหน่วยความจำระดับฮาร์ดแวร์เพื่อช่วยแยกข้อมูลขณะประมวลผลออกจากซอฟต์แวร์โฮสต์หรือไฮเปอร์ไวเซอร์ที่มีสิทธิ์สูง</li>
  <li><strong>Homomorphic Encryption:</strong> เทคนิคการเข้ารหัสเฉพาะทางที่อนุญาตให้คำนวณบางรูปแบบบนข้อมูลเข้ารหัสได้โดยไม่ต้องถอดรหัสก่อน (มีข้อจำกัดด้านต้นทุนการคำนวณและประเภทการดำเนินการ ไม่ใช่เครื่องมือทั่วไปสำหรับทุกแอป)</li>
  <li><strong>Clean Desk &amp; Privacy Filters:</strong> ลดความเสี่ยงการแอบมองหน้าจอหรือเอกสารทางกายภาพรอบโต๊ะทำงาน (ไม่ได้ป้องกันมัลแวร์อ่านหน่วยความจำ)</li>
</ul>
</div>

| สถานะของข้อมูล (Data State) | ตำแหน่งที่ข้อมูลอยู่ | ภัยคุกคามหลัก | เทคโนโลยีและมาตรการควบคุม |
| :--- | :--- | :--- | :--- |
| **Data at Rest** | HDD, SSD, ฐานข้อมูล, เทปสำรอง | อุปกรณ์สูญหาย, ถูกขโมยสื่อ | FDE (BitLocker, FileVault), SED, TDE, ACLs, Physical Controls |
| **Data in Transit** | สาย LAN, Wi-Fi, อินเทอร์เน็ต | Sniffing, Eavesdropping, MitM | TLS 1.3, HTTPS, IPsec VPN, SSH, SFTP, WPA3-Enterprise |
| **Data in Use** | RAM, CPU Cache, Registers, หน้าจอ | Memory Scraping, Shoulder Surfing | Process Isolation, Secure Enclaves (Intel SGX/AMD SEV), Hardware Memory Encryption, Homomorphic Encryption, Privacy Filters / Clean Desk |

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-1-cryptography-symmetric-asymmetric">5.1.6 Cryptography Foundations: Symmetric vs. Asymmetric: รากฐานการเข้ารหัสลับ</h3>

ควรแยกศัพท์สองคำนี้ให้ชัดตั้งแต่ต้น: **Cryptography (วิทยาการเข้ารหัสลับ)** คือศาสตร์ภาพรวมที่ครอบคลุมทั้งการเข้ารหัส (Encryption), ฟังก์ชันแฮช (Hashing), ลายมือชื่อดิจิทัล (Digital Signatures) และการจัดการกุญแจ ส่วน **Encryption (การเข้ารหัสข้อมูล)** เป็นเพียงสาขาย่อยหนึ่งที่มุ่งรักษา**ความลับ (Confidentiality)** โดยแปลง **Plaintext (ข้อมูลต้นฉบับที่อ่านได้)** ผ่าน **Algorithm (ขั้นตอนวิธี)** และ **Key (กุญแจ)** ให้เป็น **Ciphertext (ข้อมูลเข้ารหัส)** ซึ่งถอดรหัสกลับได้ด้วยกุญแจที่เหมาะสม

<figure class="re-figure">
<svg id="d5-encryption-primitives" viewBox="0 0 740 126" width="740" height="126" role="img" aria-label="Basic encryption and decryption flow from Plaintext through Algorithm and Key to Ciphertext and back to Plaintext">
  <rect x="8" y="8" width="724" height="110" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"/>
  <rect x="24" y="34" width="112" height="58" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1.4"/>
  <text x="80" y="59" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">Plaintext</text>
  <text x="80" y="77" text-anchor="middle" font-size="11" fill="var(--text-dim)">ข้อความอ่านได้</text>

  <path d="M136 63 L162 63" stroke="var(--text-dim)" stroke-width="1.8"/>
  <polygon points="166,63 158,59 158,67" fill="var(--text-dim)"/>

  <rect x="166" y="28" width="142" height="70" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.6"/>
  <text x="237" y="53" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--re-viz-blue)">Encrypt (Algorithm)</text>
  <text x="237" y="72" text-anchor="middle" font-size="11.5" fill="var(--text)">+ Encryption Key</text>
  <text x="237" y="88" text-anchor="middle" font-size="10.5" fill="var(--text-dim)">แปลงเพื่อรักษาความลับ</text>

  <path d="M308 63 L334 63" stroke="var(--text-dim)" stroke-width="1.8"/>
  <polygon points="338,63 330,59 330,67" fill="var(--text-dim)"/>

  <rect x="338" y="34" width="108" height="58" rx="8" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.5"/>
  <text x="392" y="59" text-anchor="middle" font-size="13" font-weight="700" fill="var(--re-viz-amber)">Ciphertext</text>
  <text x="392" y="77" text-anchor="middle" font-size="11" fill="var(--text-dim)">อ่านไม่เข้าใจ</text>

  <path d="M446 63 L472 63" stroke="var(--text-dim)" stroke-width="1.8"/>
  <polygon points="476,63 468,59 468,67" fill="var(--text-dim)"/>

  <rect x="476" y="28" width="142" height="70" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.6"/>
  <text x="547" y="53" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--re-viz-green)">Decrypt (Algorithm)</text>
  <text x="547" y="72" text-anchor="middle" font-size="11.5" fill="var(--text)">+ Decryption Key</text>
  <text x="547" y="88" text-anchor="middle" font-size="10.5" fill="var(--text-dim)">ถอดกลับเมื่อมีกุญแจตรง</text>

  <path d="M618 63 L640 63" stroke="var(--text-dim)" stroke-width="1.8"/>
  <polygon points="644,63 636,59 636,67" fill="var(--text-dim)"/>

  <rect x="644" y="34" width="76" height="58" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1.4"/>
  <text x="682" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Plaintext</text>
  <text x="682" y="77" text-anchor="middle" font-size="10.5" fill="var(--text-dim)">ต้นฉบับ</text>
</svg>
<figcaption>รูปที่ 5.1.7: องค์ประกอบพื้นฐานของการเข้ารหัสและถอดรหัส (Plaintext · Algorithm · Key · Ciphertext)</figcaption>
</figure>

#### 1. การเข้ารหัสแบบสมมาตร (Symmetric Encryption)

ใช้**กุญแจลับดอกเดียวกัน (Single Shared Secret Key)** ทั้งฝั่งเข้ารหัสและฝั่งถอดรหัส:
- **ความเหมาะสม:** ออกแบบมาให้มีประสิทธิภาพสูง เหมาะสำหรับ **Bulk Data Encryption** เช่น เข้ารหัสทั้งไดรฟ์ ฐานข้อมูล หรือไฟล์ขนาดใหญ่ (ความเร็วขึ้นกับฮาร์ดแวร์และการตั้งค่า ไม่ใช่อัตราตายตัวเหมือนกันทุกเครื่อง)
- **ความท้าทายหลัก:** **Key Distribution Problem (ปัญหาการแจกจ่ายกุญแจ)** ต้องส่งมอบและเก็บรักษากุญแจลับร่วมกันอย่างปลอดภัย หากกุญแจหลุดระหว่างทางหรือฝ่ายหนึ่งทำรั่ว ความลับจะเสียทันที และไม่สามารถใช้ยืนยันตัวตนผู้สร้างเพียงฝ่ายเดียว (Non-repudiation) เพราะทั้งสองฝ่ายถือกุญแจดอกเดียวกัน
- **ขั้นตอนวิธีสำคัญ:** **AES** (128, 192, 256 บิต — มาตรฐานหลักปัจจุบัน) และ **ChaCha20** (นิยมในงานเครือข่ายและอุปกรณ์พกพา) ส่วน **DES** (56 บิต) เลิกใช้งานแล้วเพราะขนาดกุญแจสั้นเกินไป และ **3DES (Triple DES)** ถูกจัดเป็นมาตรฐานเก่าที่กำลังปลดระวาง (Legacy / Deprecated) รวมถึง Blowfish ซึ่งเป็นอัลกอริทึมยุคเก่า

<div class="reading-formula-block">
  <div class="reading-formula-title">สูตรคำนวณจำนวนกุญแจสมมาตรแบบคู่ต่อคู่ (Pairwise Symmetric Keys)</div>
  <div class="reading-formula-equation">$K = \frac{n(n - 1)}{2}$</div>
  <p class="reading-formula-note"><strong>สมมุติฐาน:</strong> ผู้สื่อสารทุกคู่ต้องใช้กุญแจสมมาตรเฉพาะคู่แยกกัน 1 ดอก เช่น 5 คน = 10 กุญแจ, 10 คน = 45 กุญแจ, 100 คน = 4,950 กุญแจ และ 1,000 คน = 499,500 กุญแจ</p>
</div>

<div class="re-interactive" data-re-interactive="symmetric-key-calc"></div>

#### 2. วิทยาการเข้ารหัสแบบอสมมาตร (Asymmetric / Public-Key Cryptography)

ใช้**คู่กุญแจที่มีความสัมพันธ์ทางคณิตศาสตร์ (Key Pair)** คือ **Public Key** (เผยแพร่ได้) และ **Private Key** (เจ้าของเก็บเป็นความลับ) **จุดสำคัญที่มักเข้าใจผิดคือ ไม่ใช่ทุกอัลกอริทึมแบบอสมมาตรจะทำได้ครบทุกหน้าที่** จึงต้องแยกบทบาททั้ง 5 การดำเนินการออกจากกันให้ชัด:

1. **Public-Key Encryption:** เข้ารหัสด้วย *Public Key ของผู้รับ* เพื่อรักษาความลับ
2. **Private-Key Decryption:** ถอดรหัสด้วย *Private Key ของผู้รับ*
3. **Private-Key Signing:** สร้างลายมือชื่อดิจิทัลด้วย *Private Key ของผู้ลงนาม*
4. **Public-Key Verification:** ตรวจสอบลายมือชื่อด้วย *Public Key ที่เชื่อถือได้ของผู้ลงนาม*
5. **Key Agreement:** สองฝ่ายตกลงสร้างกุญแจลับร่วมกันผ่านช่องทางเปิดโดยไม่ต้องส่งกุญแจลับตรง ๆ

##### แยกตระกูลอัลกอริทึมแบบอสมมาตรและข้อควรระวัง

- **RSA (2048 / 4096 บิต):** รองรับทั้งบางรูปแบบของ Public-Key Encryption / Key Transport และ Digital Signatures (เช่น RSA-PSS)
- **ECC-based Schemes (Elliptic Curve Cryptography):** ไม่ใช่อัลกอริทึมเข้ารหัสเดี่ยว ๆ แต่เป็นกลุ่มกลไกบนเส้นโค้งวงรีที่ให้ความแข็งแกร่งเทียบเท่า RSA ด้วยขนาดกุญแจสั้นกว่ามาก เช่น **ECDH / ECDHE** (Key Agreement) และ **ECDSA / EdDSA** (Digital Signatures)
- **Diffie-Hellman (DH / ECDHE):** ออกแบบเฉพาะสำหรับ **Key Agreement** ไม่ได้ใช้เข้ารหัสข้อความโดยตรงหรือลงนามดิจิทัล
- **ข้อควรระวังเรื่อง Public Key:** แม้ Public Key จะเปิดเผยได้ แต่**ยังคงต้องมีกลไกยืนยันความสัมพันธ์ระหว่างตัวตนกับ Public Key ที่เชื่อถือได้** (เช่น Digital Certificates / PKI) มิฉะนั้นผู้โจมตีอาจสวมรอยส่ง Public Key ปลอมแทนได้

| มิติเปรียบเทียบ | Symmetric Encryption (สมมาตร) | Asymmetric Cryptography (อสมมาตร) |
| :--- | :--- | :--- |
| **โครงสร้างกุญแจ** | กุญแจลับร่วมกัน 1 ดอก (Shared Secret Key) | คู่กุญแจ Public Key + Private Key |
| **ความเหมาะสมด้านปริมาณข้อมูล** | เหมาะกับข้อมูลปริมาณมาก (Bulk Data, Disk Encryption) | ใช้ทรัพยากรคำนวณสูงกว่ามาก ไม่เหมาะเข้ารหัสไฟล์ขนาดใหญ่โดยตรง |
| **การจัดการกุญแจ** | ยากเมื่อจำนวนผู้ใช้มาก ($K = n(n-1)/2$) | Public Key เผยแพร่ได้ แต่ต้องมีระบบยืนยันตัวตนเจ้าของกุญแจ |
| **การใช้งานหลัก** | เข้ารหัสเนื้อหาไฟล์, Storage, ทราฟฟิกหลังตั้ง Session | Key Agreement / Key Transport, Digital Signatures, PKI |
| **ตัวอย่างอัลกอริทึม** | AES-128/192/256, ChaCha20 *(Legacy: DES, 3DES)* | RSA, ตระกูล ECC (ECDH, ECDSA), Diffie-Hellman |

#### 3. สถาปัตยกรรมการเข้ารหัสแบบผสมผสาน (Hybrid Encryption) — กรณี "อลิซและบ็อบ" ส่งไฟล์เงินเดือน 500 MB

"อลิซ" ผู้จัดการฝ่ายบัญชีต้องการส่งไฟล์สเปรดชีตเงินเดือนขนาด **500 MB** ให้ "บ็อบ" ฝ่ายบุคคลผ่านอินเทอร์เน็ต หากใช้ Symmetric อย่างเดียวจะติดปัญหาว่าจะส่งกุญแจลับให้บ็อบอย่างไรโดยไม่ถูกดักฟัง แต่หากใช้ Asymmetric เข้ารหัสไฟล์ 500 MB โดยตรงจะช้าเกินไป แนวทาง **Hybrid Encryption** จึงผสานจุดเด่นของทั้งสองโลกเข้าด้วยกันเป็น 6 ขั้นตอน:

<figure class="re-figure">
<svg id="d5-hybrid-encryption-flow" viewBox="0 0 740 240" width="740" height="240" role="img" aria-label="6-step Hybrid Encryption flow for Alice and Bob 500 MB payroll spreadsheet distinguishing symmetric payload encryption from asymmetric session key establishment">
  <rect x="8" y="8" width="724" height="224" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"/>
  <text x="24" y="34" font-size="14" font-weight="700" fill="var(--text)">Hybrid Encryption — อลิซส่งไฟล์เงินเดือน 500 MB ให้บ็อบอย่างปลอดภัย (6 ขั้นตอน)</text>

  <!-- Row 1: Steps 1 -> 2 -> 3 -->
  <rect x="24" y="50" width="212" height="68" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.5"/>
  <text x="36" y="71" font-size="12.5" font-weight="700" fill="var(--re-viz-blue)">1. สร้าง Session Key ชั่วคราว</text>
  <text x="36" y="89" font-size="11.5" fill="var(--text)">สุ่มกุญแจสมมาตร (เช่น AES-256)</text>
  <text x="36" y="105" font-size="11" fill="var(--text-dim)">สำหรับใช้เฉพาะการส่งครั้งนี้</text>

  <path d="M236 84 L260 84" stroke="var(--text-dim)" stroke-width="1.8"/>
  <polygon points="264,84 256,80 256,88" fill="var(--text-dim)"/>

  <rect x="264" y="50" width="212" height="68" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.5"/>
  <text x="276" y="71" font-size="12.5" font-weight="700" fill="var(--re-viz-blue)">2. เข้ารหัสไฟล์ด้วย Symmetric</text>
  <text x="276" y="89" font-size="11.5" fill="var(--text)">นำ Session Key เข้ารหัสไฟล์ 500 MB</text>
  <text x="276" y="105" font-size="11" fill="var(--text-dim)">ประมวลผลมีประสิทธิภาพกับข้อมูลใหญ่</text>

  <path d="M476 84 L500 84" stroke="var(--text-dim)" stroke-width="1.8"/>
  <polygon points="504,84 496,80 496,88" fill="var(--text-dim)"/>

  <rect x="504" y="50" width="212" height="68" rx="8" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.5"/>
  <text x="516" y="71" font-size="12.5" font-weight="700" fill="var(--re-viz-amber)">3. ปกป้อง/ตกลง Session Key</text>
  <text x="516" y="89" font-size="11.5" fill="var(--text)">ใช้กลไก Asymmetric ที่เหมาะสม</text>
  <text x="516" y="105" font-size="11" fill="var(--text-dim)">Key Transport / Key Agreement</text>

  <!-- Connector down -->
  <path d="M610 118 L610 136" stroke="var(--text-dim)" stroke-width="1.8"/>
  <polygon points="610,140 606,132 614,132" fill="var(--text-dim)"/>

  <!-- Row 2: Steps 6 <- 5 <- 4 -->
  <rect x="504" y="140" width="212" height="68" rx="8" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.5"/>
  <text x="516" y="161" font-size="12.5" font-weight="700" fill="var(--re-viz-amber)">4. ส่งข้อมูลข้ามเครือข่าย</text>
  <text x="516" y="179" font-size="11.5" fill="var(--text)">ส่งไฟล์เข้ารหัส + ข้อมูลกุญแจ</text>
  <text x="516" y="195" font-size="11" fill="var(--text-dim)">ที่ถูกปกป้องแล้วผ่านเครือข่ายเปิด</text>

  <path d="M504 174 L480 174" stroke="var(--text-dim)" stroke-width="1.8"/>
  <polygon points="476,174 484,170 484,178" fill="var(--text-dim)"/>

  <rect x="264" y="140" width="212" height="68" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.5"/>
  <text x="276" y="161" font-size="12.5" font-weight="700" fill="var(--re-viz-green)">5. กู้คืน/คำนวณ Session Key</text>
  <text x="276" y="179" font-size="11.5" fill="var(--text)">บ็อบใช้ Private Key ของตนถอดหรือ</text>
  <text x="276" y="195" font-size="11" fill="var(--text-dim)">คำนวณ Session Key ตามกลไกที่ใช้</text>

  <path d="M264 174 L240 174" stroke="var(--text-dim)" stroke-width="1.8"/>
  <polygon points="236,174 244,170 244,178" fill="var(--text-dim)"/>

  <rect x="24" y="140" width="212" height="68" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.5"/>
  <text x="36" y="161" font-size="12.5" font-weight="700" fill="var(--re-viz-green)">6. ถอดรหัสไฟล์ 500 MB</text>
  <text x="36" y="179" font-size="11.5" fill="var(--text)">บ็อบใช้ Session Key ถอดรหัส AES</text>
  <text x="36" y="195" font-size="11" fill="var(--text-dim)">ได้ไฟล์เงินเดือนต้นฉบับอย่างปลอดภัย</text>
</svg>
<figcaption>รูปที่ 5.1.8: สถาปัตยกรรม Hybrid Encryption แยกหน้าที่ระหว่าง Asymmetric (จัดตั้ง Session Key) กับ Symmetric (เข้ารหัสไฟล์ 500 MB)</figcaption>
</figure>

> **แยกกลไกให้แม่นในยุคปัจจุบัน (Key Transport vs. TLS 1.3 Key Agreement):** ในกรณีส่งไฟล์แบบ **OpenPGP** หรือตัวอย่างเชิงแนวคิดแบบ **Public-Key Key Transport** อลิซอาจเข้ารหัส Session Key ด้วย Public Key ของบ็อบแล้วให้บ็อบถอดด้วย Private Key แต่ในโปรโตคอลยุคใหม่อย่าง **TLS 1.3 ไม่ได้ใช้ RSA เข้ารหัส Session Key ส่งไปตรง ๆ** หากแต่ใช้ **Ephemeral Key Agreement (เช่น ECDHE)** เพื่อร่วมกันคำนวณ Session Key ชั่วคราวและให้คุณสมบัติ Forward Secrecy (และไม่ควรถือว่าเวลาเข้ารหัส 500 MB จะเท่ากับ 1 วินาทีตายตัวทุกเครื่อง เพราะเวลาจริงขึ้นกับ CPU, Storage I/O และซอฟต์แวร์)

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-1-hashing-digital-signatures">5.1.7 Hashing, Integrity &amp; Digital Signatures: แฮชและความถูกต้องสมบูรณ์</h3>

**Cryptographic Hash Function (ฟังก์ชันแฮชทางวิทยาการรหัสลับ)** คือฟังก์ชันทางเดียว (One-Way Function) ที่รับข้อมูลขนาดเท่าใดก็ได้แล้วคำนวณเป็นผลลัพธ์ความยาวคงที่ เรียกว่า **Hash Value, Message Digest หรือ Fingerprint** (เช่น SHA-256 ให้ผลลัพธ์ 256 บิต หรือ 64 อักขระฐานสิบหกเสมอ)

#### 5 คุณสมบัติสำคัญของฟังก์ชันแฮชทางวิทยาการรหัสลับ

1. **Determinism (ความแน่นอนของผลลัพธ์):** ข้อมูลนำเข้าชุดเดิมต้องได้ค่าแฮชเดิมทุกครั้ง ไม่มีความสุ่ม
2. **Preimage Resistance (ความต้านทานการย้อนหาต้นฉบับ):** เมื่อมีเพียงค่าแฮช เป็นไปไม่ได้ในทางคำนวณ (Computationally Infeasible) ที่จะย้อนกลับไปหาข้อมูลต้นฉบับ
3. **Second-Preimage Resistance (ความต้านทานการหาข้อความอื่นให้ตรงแฮชเดิม):** เมื่อกำหนดข้อความ A มาให้ เป็นไปไม่ได้ในทางคำนวณที่จะหาข้อความ B ที่ต่างกันแต่ได้แฮชเท่ากับ A
4. **Collision Resistance (ความต้านทานการชนกัน):** เป็นไปไม่ได้ในทางคำนวณที่จะหาข้อความคู่ใด ๆ ที่ต่างกันแต่ให้ค่าแฮชเหมือนกัน — **ข้อควรจำเชิงคณิตศาสตร์:** การชนกัน (Collision) *ไม่ได้เป็นไปไม่ได้ทางคณิตศาสตร์* เพราะจำนวนรูปแบบข้อมูลนำเข้ามีไม่จำกัดขณะที่ผลลัพธ์มีความยาวจำกัด ความปลอดภัยของฟังก์ชันแฮชจึงอยู่ที่**ความเป็นไปไม่ได้ในทางคำนวณ** (ส่วน **MD5** 128 บิต และ **SHA-1** 160 บิต ถูกพิสูจน์ว่าเกิด Collision ได้ในทางปฏิบัติแล้ว จึงไม่เหมาะกับงานความมั่นคงปลอดภัยยุคใหม่ ควรใช้ **SHA-256** หรือ **SHA-3**)
5. **Avalanche Effect (ปรากฏการณ์หิมะถล่ม):** การเปลี่ยนข้อมูลนำเข้าเพียงเล็กน้อย เช่น เติมจุดเดียว เปลี่ยนค่าแฮชผลลัพธ์อย่างรุนแรงจนดูไม่มีความสัมพันธ์กับค่าเดิม โดยการที่บิตผลลัพธ์เปลี่ยนประมาณครึ่งหนึ่ง (~50%) เป็น**ค่าคาดหวังเฉลี่ยในภาพรวม (Average Expectation) ไม่ใช่คำรับประกันต่อข้อมูลทุกคู่** (ตัวอย่างคู่ `ISC2 CC 2026` กับ `ISC2 CC 2026.` เปลี่ยนจริง 123 จาก 256 บิต หรือ 48.05%)

<div class="re-interactive" data-re-interactive="sha256-avalanche-sim"></div>

#### Hashing vs. Encryption — เปรียบเทียบตามวัตถุประสงค์

| มิติ | Encryption (การเข้ารหัส) | Cryptographic Hashing (การแฮช) |
| :--- | :--- | :--- |
| **เป้าหมายหลัก** | ปกป้อง **ความลับ (Confidentiality)** | สนับสนุนการตรวจ **ความถูกต้องสมบูรณ์ (Integrity)** เทียบกับค่าอ้างอิงที่เชื่อถือได้ |
| **ทิศทางกระบวนการ** | สองทาง (Reversible ด้วยกุญแจที่ถูกต้อง) | ทางเดียว (One-Way — ไม่ได้ออกแบบให้ถอดรหัสกลับ) |
| **การยืนยันตัวตนผู้ส่ง** | ขึ้นกับโหมดและโครงสร้างกุญแจที่ใช้ | **ค่าแฮชเปล่า ๆ ไม่สามารถยืนยันตัวตนผู้ส่งได้** (หากผู้โจมตีแก้ทั้งไฟล์และค่าแฮชบนหน้าเว็บพร้อมกัน ค่าแฮชจะยังคงตรงกัน) |
| **ตัวอย่างมาตรฐาน** | AES-256, ChaCha20, RSA | SHA-256, SHA-3 *(หลีกเลี่ยง MD5, SHA-1)* |

#### การแฮชรหัสผ่านและบทบาทของ Salt (Password Hashing)

ฟังก์ชันแฮชทั่วไปอย่าง **SHA-256 ถูกออกแบบให้ทำงานเร็วมาก** เพื่อตรวจไฟล์ขนาดใหญ่ แต่ความเร็วนี้กลับกลายเป็นจุดอ่อนเมื่อนำมาเก็บรหัสผ่าน เพราะผู้โจมตีสามารถใช้ GPU เดารหัสผ่านได้มหาศาลต่อวินาที ระบบจัดเก็บรหัสผ่านจึงต้องใช้ **Password Hashing Algorithms เฉพาะทาง** ที่ปรับความหน่วงได้ (**Work Factor**) ร่วมกับ **Salt (ค่าสุ่มเฉพาะตัวต่อผู้ใช้แต่ละคน)** เพื่อต้าน Rainbow Tables และทำให้รหัสผ่านเหมือนกันได้ค่าเก็บในฐานข้อมูลต่างกัน:

- **Memory-Hard Algorithms:** `Argon2id` (มาตรฐานแนะนำหลักในปัจจุบัน) และ `scrypt` ออกแบบให้ใช้ทั้งเวลาและหน่วยความจำสูงเพื่อลดความได้เปรียบของ GPU/ASIC
- **CPU / Work-Factor Algorithms:** `bcrypt` (เน้นการคำนวณแบบปรับรอบได้ ใช้หน่วยความจำจำกัด) และ `PBKDF2` (ใช้การวนรอบแฮชจำนวนมาก — **ไม่ได้เป็น Memory-Hard** จึงไม่ควรเหมารวมว่าอัลกอริทึมแฮชรหัสผ่านทุกตัวเป็น Memory-Hard)

<figure class="re-figure">
<svg id="d5-password-salting" viewBox="0 0 740 166" width="740" height="166" role="img" aria-label="Conceptual password salting diagram showing two users with identical synthetic passwords and distinct salts producing completely different stored hashes">
  <rect x="8" y="8" width="724" height="150" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"/>
  <text x="24" y="32" font-size="13.5" font-weight="700" fill="var(--text)">บทบาทของ Salt: รหัสผ่านสมมุติเหมือนกัน + Salt เฉพาะตัวคนละค่า → ผลลัพธ์ในฐานข้อมูลต่างกันสิ้นเชิง</text>

  <!-- User A -->
  <rect x="24" y="48" width="166" height="40" rx="7" fill="var(--panel)" stroke="var(--line)" stroke-width="1.3"/>
  <text x="34" y="65" font-size="11" font-weight="700" fill="var(--text-dim)">User A (Synthetic)</text>
  <text x="34" y="81" font-size="11.5" font-family="var(--re-mono-font)" fill="var(--text)">SyntheticPass!#01</text>

  <text x="197" y="72" font-size="13" font-weight="700" fill="var(--text-dim)">+</text>
  <rect x="210" y="48" width="132" height="40" rx="7" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.4"/>
  <text x="220" y="65" font-size="11" font-weight="700" fill="var(--re-viz-blue)">Salt A (Unique)</text>
  <text x="220" y="81" font-size="11.5" font-family="var(--re-mono-font)" fill="var(--text)">9f4c2a1b8e...</text>

  <path d="M342 68 L368 68" stroke="var(--text-dim)" stroke-width="1.6"/>
  <polygon points="372,68 364,64 364,72" fill="var(--text-dim)"/>

  <rect x="372" y="48" width="106" height="40" rx="7" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.4"/>
  <text x="425" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--re-viz-amber)">Argon2id</text>
  <text x="425" y="80" text-anchor="middle" font-size="10.5" fill="var(--text-dim)">Work Factor</text>

  <path d="M478 68 L504 68" stroke="var(--text-dim)" stroke-width="1.6"/>
  <polygon points="508,68 500,64 500,72" fill="var(--text-dim)"/>

  <rect x="508" y="48" width="208" height="40" rx="7" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.4"/>
  <text x="518" y="65" font-size="11" font-weight="700" fill="var(--re-viz-green)">Stored Hash A (Illustrative)</text>
  <text x="518" y="81" font-size="11" font-family="var(--re-mono-font)" fill="var(--text)">&#36;argon2id&#36;...&#36;7a91e4c0f2...</text>

  <!-- User B -->
  <rect x="24" y="102" width="166" height="40" rx="7" fill="var(--panel)" stroke="var(--line)" stroke-width="1.3"/>
  <text x="34" y="119" font-size="11" font-weight="700" fill="var(--text-dim)">User B (Synthetic)</text>
  <text x="34" y="135" font-size="11.5" font-family="var(--re-mono-font)" fill="var(--text)">SyntheticPass!#01</text>

  <text x="197" y="126" font-size="13" font-weight="700" fill="var(--text-dim)">+</text>
  <rect x="210" y="102" width="132" height="40" rx="7" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.4"/>
  <text x="220" y="119" font-size="11" font-weight="700" fill="var(--re-viz-blue)">Salt B (Unique)</text>
  <text x="220" y="135" font-size="11.5" font-family="var(--re-mono-font)" fill="var(--text)">d307b6e41c...</text>

  <path d="M342 122 L368 122" stroke="var(--text-dim)" stroke-width="1.6"/>
  <polygon points="372,122 364,118 364,126" fill="var(--text-dim)"/>

  <rect x="372" y="102" width="106" height="40" rx="7" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.4"/>
  <text x="425" y="119" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--re-viz-amber)">Argon2id</text>
  <text x="425" y="134" text-anchor="middle" font-size="10.5" fill="var(--text-dim)">Work Factor</text>

  <path d="M478 122 L504 122" stroke="var(--text-dim)" stroke-width="1.6"/>
  <polygon points="508,122 500,118 500,126" fill="var(--text-dim)"/>

  <rect x="508" y="102" width="208" height="40" rx="7" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.4"/>
  <text x="518" y="119" font-size="11" font-weight="700" fill="var(--re-viz-green)">Stored Hash B (Illustrative)</text>
  <text x="518" y="135" font-size="11" font-family="var(--re-mono-font)" fill="var(--text)">&#36;argon2id&#36;...&#36;3e08b915a6...</text>
</svg>
<figcaption>รูปที่ 5.1.9: แนวคิดการเติมค่าสุ่ม Salt เฉพาะผู้ใช้ร่วมกับฟังก์ชันแฮชรหัสผ่านเฉพาะทาง (ข้อมูลสมมุติทั้งหมด ไม่ใช่ข้อมูลจริง)</figcaption>
</figure>

#### ลายมือชื่อดิจิทัล (Digital Signatures) — แยกขั้นตอน Sign กับ Verify ให้ชัดเจน

**Digital Signature** ใช้กลไก Public-Key Cryptography (โดยการแฮชเป็นขั้นตอนภายในตามข้อกำหนดของอัลกอริทึมลายมือชื่อ) เพื่อสนับสนุน 3 คุณสมบัติหลักภายใต้เงื่อนไขที่เหมาะสม:
1. **Integrity:** ตรวจจับการแก้ไขข้อมูลที่ลงนามแล้ว
2. **Origin Authentication:** ยืนยันแหล่งที่มาได้เมื่อเชื่อถือความสัมพันธ์ระหว่างตัวตนผู้ลงนามกับ Public Key
3. **Non-repudiation:** สนับสนุนหลักฐานการลงนาม **ภายใต้เงื่อนไขการควบคุมรักษา Private Key (Private-Key Custody) และหลักฐานประกอบ** (ลายมือชื่อที่ผ่านการตรวจอย่างเดียวไม่พิสูจน์เจตนาของบุคคลได้หากกุญแจถูกขโมย)

ในการตรวจสอบลายมือชื่อ (Verify) ระบบจะรันขั้นตอนวิธีตรวจสอบตามอัลกอริทึมที่ใช้ (เช่น RSA-PSS, ECDSA หรือ EdDSA) ด้วยเอกสาร ลายมือชื่อ และ Public Key ที่เชื่อถือได้ — **การตรวจลายมือชื่อไม่ใช่การนำ Public Key มาถอดรหัสค่าแฮชเป็นสูตรทั่วไปเสมอไป** นอกจากนี้ การลงนามเพียงอย่างเดียว**ไม่ให้ความลับ (Confidentiality)** และ**ลายมือชื่อที่ถูกต้องไม่ได้พิสูจน์ว่าซอฟต์แวร์นั้นปราศจากมัลแวร์หรือช่องโหว่**

<figure class="re-figure">
<svg id="d5-digital-signature-flow" viewBox="0 0 740 232" width="740" height="232" role="img" aria-label="Separate Sign and Verify flows for Digital Signatures showing Sign with Private Key and Verify with Trusted Public Key">
  <rect x="8" y="8" width="724" height="216" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"/>
  <text x="24" y="33" font-size="13.5" font-weight="700" fill="var(--text)">กระบวนการ Digital Signature: แยกฝั่งลงนาม (Sign) ออกจากฝั่งตรวจสอบ (Verify)</text>

  <!-- Row 1: Signing -->
  <text x="24" y="56" font-size="12" font-weight="700" fill="var(--re-viz-blue)">ฝั่งผู้ลงนาม (Signing)</text>
  <rect x="24" y="64" width="218" height="48" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1.4"/>
  <text x="133" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Document + Signer’s Private Key</text>
  <text x="133" y="101" text-anchor="middle" font-size="10.5" fill="var(--text-dim)">เก็บ Private Key เป็นความลับเฉพาะเจ้าของ</text>

  <path d="M242 88 L272 88" stroke="var(--re-viz-blue)" stroke-width="1.8"/>
  <polygon points="276,88 268,84 268,92" fill="var(--re-viz-blue)"/>

  <rect x="276" y="64" width="168" height="48" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.6"/>
  <text x="360" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--re-viz-blue)">Sign Algorithm</text>
  <text x="360" y="101" text-anchor="middle" font-size="10.5" fill="var(--text-dim)">เช่น RSA-PSS / ECDSA / EdDSA</text>

  <path d="M444 88 L474 88" stroke="var(--re-viz-blue)" stroke-width="1.8"/>
  <polygon points="478,88 470,84 470,92" fill="var(--re-viz-blue)"/>

  <rect x="478" y="64" width="238" height="48" rx="8" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.5"/>
  <text x="597" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="var(--re-viz-amber)">Digital Signature (แนบกับเอกสาร)</text>
  <text x="597" y="101" text-anchor="middle" font-size="10.5" fill="var(--text-dim)">ไม่ได้ซ่อนข้อความ (ไม่ให้ Confidentiality)</text>

  <!-- Row 2: Verification -->
  <text x="24" y="138" font-size="12" font-weight="700" fill="var(--re-viz-green)">ฝั่งผู้ตรวจสอบ (Verification)</text>
  <rect x="24" y="146" width="248" height="52" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1.4"/>
  <text x="148" y="167" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Document + Signature + Trusted Public Key</text>
  <text x="148" y="185" text-anchor="middle" font-size="10.5" fill="var(--text-dim)">ต้องเชื่อถือความสัมพันธ์ระหว่างตัวตนกับ Public Key</text>

  <path d="M272 172 L298 172" stroke="var(--re-viz-green)" stroke-width="1.8"/>
  <polygon points="302,172 294,168 294,176" fill="var(--re-viz-green)"/>

  <rect x="302" y="146" width="168" height="52" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.6"/>
  <text x="386" y="167" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--re-viz-green)">Verify Algorithm</text>
  <text x="386" y="185" text-anchor="middle" font-size="10.2" fill="var(--text-dim)">ตรวจตามอัลกอริทึม (ไม่ถอดแฮชเสมอ)</text>

  <path d="M470 172 L496 172" stroke="var(--re-viz-green)" stroke-width="1.8"/>
  <polygon points="500,172 492,168 492,176" fill="var(--re-viz-green)"/>

  <rect x="500" y="146" width="216" height="52" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.5"/>
  <text x="608" y="167" text-anchor="middle" font-size="12" font-weight="700" fill="var(--re-viz-green)">Valid / Invalid</text>
  <text x="608" y="185" text-anchor="middle" font-size="10.5" fill="var(--text-dim)">ผ่าน = หลักฐานการลงนาม (ไม่ใช่ไร้ช่องโหว่)</text>
</svg>
<figcaption>รูปที่ 5.1.10: ขั้นตอนการสร้างลายมือชื่อ (Sign) และการตรวจสอบ (Verify) — ลายมือชื่อดิจิทัลไม่ได้เข้ารหัสเพื่อซ่อนเนื้อหา และลายมือชื่อที่ถูกต้องไม่ได้รับรองว่าซอฟต์แวร์ปลอดภัยจากมัลแวร์</figcaption>
</figure>

#### กรณีศึกษาการตรวจเฟิร์มแวร์เราเตอร์ (`router_fw_v4.2.bin` ขนาด 120 MB)

วิศวกรเครือข่ายดาวน์โหลดไฟล์อัปเดต `router_fw_v4.2.bin` (120 MB) จากเว็บไซต์ผู้ผลิต และตรวจทั้งค่า SHA-256 และลายมือชื่อดิจิทัลก่อนติดตั้งลงเราเตอร์หลัก:

<div class="re-d5-evidence-block">
  <div class="re-d5-evidence-bar">
    <span>หลักฐานคำสั่งตรวจสอบเฟิร์มแวร์ (Synthetic Terminal Output · Illustrative Fixture)</span>
    <span style="font-family:var(--re-mono-font);color:var(--text-dim);">router_fw_v4.2.bin · 120 MB</span>
  </div>
  <div class="re-d5-code-lines re-d5-evidence-pre">
    <div style="color:var(--text-dim);"># 1. Command — คำนวณค่า SHA-256 ของไฟล์ที่ดาวน์โหลดมา</div>
    <div>$ sha256sum router_fw_v4.2.bin</div>
    <div style="margin-top:8px;color:var(--text-dim);"># 2. Expected Reference (ค่าอ้างอิงสมมุติที่ผู้ผลิตประกาศ)</div>
    <div>b2e01a4deaafb14754ac768b32a50a6996f4ffcc69ec08e409767ad75cf53869  router_fw_v4.2.bin</div>
    <div style="margin-top:8px;color:var(--text-dim);"># 3. Computed Result (กรณีสมมุติ: ไฟล์ถูกดัดแปลงเพียง 1 บิตระหว่างทาง)</div>
    <div style="color:var(--re-viz-red);">ec3180c36446a2a2d2257165c047531a1eefef07a0deb94fed6525a7906dfae6  router_fw_v4.2.bin</div>
    <div style="margin-top:8px;color:var(--text-dim);"># 4. Signature Verification (ตรวจด้วย Trusted Publisher Public Key)</div>
    <div>$ fw-verify --pubkey vendor-trusted.pub --sig router_fw_v4.2.bin.sig router_fw_v4.2.bin</div>
    <div style="color:var(--re-viz-red);font-weight:700;">RESULT: INVALID SIGNATURE (digest mismatch against signed firmware image)</div>
  </div>
  <div class="re-d5-evidence-meta">
    <div><strong>การตีความ (Interpretation):</strong> ค่า SHA-256 ที่คำนวณได้ต่างจากค่าอ้างอิงอย่างสิ้นเชิงจาก Avalanche Effect แสดงว่าไฟล์เสียหายหรือถูกดัดแปลง นอกจากนี้ หากผู้โจมตีทำ MitM แอบแก้ทั้งไฟล์และค่าแฮชบนเว็บปลอมพร้อมกัน ลำพังค่าแฮชจะตรวจไม่พบ — การตรวจ <strong>Digital Signature ด้วย Public Key ที่เชื่อถือได้ของผู้ผลิต</strong> จึงเป็นด่านยืนยันทั้งความสมบูรณ์และแหล่งที่มา</div>
    <div><strong>การตัดสินใจด้านความปลอดภัย (Security Decision):</strong> <strong>ระงับการติดตั้งทันที (Abort Update)</strong> กักกันไฟล์ต้องสงสัย และดาวน์โหลดใหม่ผ่านช่องทางที่ยืนยันความน่าเชื่อถือแล้วพร้อมตรวจซ้ำจนผ่านทั้ง Integrity และ Signature Verification (และพึงจำว่าแม้ลายมือชื่อผ่านก็ไม่ได้พิสูจน์ว่าเฟิร์มแวร์ไร้บั๊กหรือมัลแวร์ 100%)</div>
  </div>
</div>

#### แบบฝึกตรวจสอบแนวคิดลายมือชื่อดิจิทัลและแฮช (Signature &amp; Integrity Check)

<div data-reading-quiz="d5-signature-check" data-review-title="5.1.7 — Hashing &amp; Signature Check">
<div data-review-question="d5-sig-bare-hash" data-review-correct="signature">
<p lang="en" data-review-stem>An attacker intercepts a software download page via Man-in-the-Middle and replaces both the installer file and the posted SHA-256 checksum on the webpage. <strong>Which mechanism directly addresses the limitation that a bare hash cannot authenticate the sender?</strong></p>
<p lang="th" data-review-stem-th hidden>ผู้โจมตีแทรกกลางหน้าเว็บดาวน์โหลดซอฟต์แวร์แบบ Man-in-the-Middle แล้วเปลี่ยนทั้งไฟล์ตัวติดตั้งและค่า SHA-256 ที่แสดงบนหน้าเว็บพร้อมกัน <strong>กลไกใดช่วยแก้ข้อจำกัดที่ว่าค่าแฮชเปล่า ๆ ไม่สามารถยืนยันแหล่งที่มาของผู้ส่งได้โดยตรง?</strong></p>
<ol type="A"><li data-review-option="md5" data-review-option-th="เปลี่ยนจาก SHA-256 ไปใช้ค่าแฮช MD5 บนหน้าเว็บเดียวกัน">Switching from SHA-256 to an MD5 checksum on the same webpage</li><li data-review-option="signature" data-review-option-th="การตรวจ Digital Signature ด้วย Public Key ที่เชื่อถือได้ของผู้ผลิต">Verifying a Digital Signature using the publisher’s trusted Public Key</li><li data-review-option="masking" data-review-option-th="การใช้ Data Masking ปิดบังชื่อไฟล์ก่อนดาวน์โหลด">Applying Data Masking to hide the filename before download</li><li data-review-option="salt" data-review-option-th="การเติม Salt แบบสุ่มเข้าไปในไฟล์ติดตั้งก่อนแจกจ่าย">Adding a random Salt to the installer file before distribution</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Verifying a Digital Signature using the publisher’s trusted Public Key</strong></p><p lang="th" data-review-explanation>ค่าแฮชเปล่า ๆ ใช้ตรวจเทียบข้อมูลแต่ไม่ยืนยันผู้ส่ง เพราะผู้โจมตีที่แก้ไขหน้าเว็บได้ย่อมเปลี่ยนค่าแฮชให้ตรงกับไฟล์ปลอมได้เช่นกัน การตรวจ Digital Signature ด้วย Public Key ที่เชื่อถือได้ของผู้ผลิตจะช่วยยืนยันทั้ง Integrity และ Origin Authentication เพราะผู้โจมตีไม่มี Private Key ของผู้ผลิต</p></details>
</div>
<div data-review-question="d5-sig-scope" data-review-correct="no-conf-or-harmless">
<p lang="en" data-review-stem>A router verifies a vendor’s firmware update with the vendor’s trusted public key and reports a valid digital signature. <strong>Which statement accurately describes the boundaries of what this valid signature proves?</strong></p>
<p lang="th" data-review-stem-th hidden>เราเตอร์ตรวจสอบไฟล์อัปเดตเฟิร์มแวร์ด้วย Public Key ที่เชื่อถือได้ของผู้ผลิตและรายงานว่าลายมือชื่อดิจิทัลถูกต้อง (Valid) <strong>ข้อความใดอธิบายขอบเขตของสิ่งที่ลายมือชื่อที่ถูกต้องนี้พิสูจน์ได้อย่างถูกต้อง?</strong></p>
<ol type="A"><li data-review-option="encrypted" data-review-option-th="พิสูจน์ว่าเนื้อหาเฟิร์มแวร์ถูกเข้ารหัสเป็นความลับและไม่มีใครอ่านได้">It proves the firmware contents are encrypted for confidentiality so nobody can read them</li><li data-review-option="harmless" data-review-option-th="รับประกันว่าเฟิร์มแวร์ปราศจากช่องโหว่หรือมัลแวร์โดยสมบูรณ์">It guarantees the firmware is completely free of vulnerabilities or malware</li><li data-review-option="no-conf-or-harmless" data-review-option-th="สนับสนุนความสมบูรณ์และแหล่งที่มาของการลงนาม แต่ไม่ได้ให้ Confidentiality และไม่ได้พิสูจน์ว่าซอฟต์แวร์ปลอดภัยจากอันตราย">It supports integrity and signing origin, but neither provides confidentiality nor proves the software is harmless</li><li data-review-option="intent" data-review-option-th="พิสูจน์เจตนาของวิศวกรผู้ลงนามได้โดยไม่ต้องตรวจสอบการเก็บรักษา Private Key">It proves the signing engineer’s human intent without needing evidence of Private Key custody</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>It supports integrity and signing origin, but neither provides confidentiality nor proves the software is harmless</strong></p><p lang="th" data-review-explanation>Digital Signature สนับสนุน Integrity, Origin Authentication และ Non-repudiation (ภายใต้เงื่อนไขการดูแล Private Key และหลักฐานประกอบ) แต่การลงนามเพียงอย่างเดียวไม่ได้เข้ารหัสเพื่อรักษาความลับ (Confidentiality) และไม่ได้พิสูจน์ว่าซอฟต์แวร์นั้นปราศจากมัลแวร์หรือช่องโหว่</p></details>
</div>
<div data-review-question="d5-sig-pw-hash" data-review-correct="argon2-salt">
<p lang="en" data-review-stem>An application team must store user password verifiers so that identical passwords produce distinct database entries and offline GPU guessing is substantially slowed. <strong>Which approach best satisfies these requirements?</strong></p>
<p lang="th" data-review-stem-th hidden>ทีมพัฒนาแอปพลิเคชันต้องจัดเก็บค่าตรวจสอบรหัสผ่านของผู้ใช้เพื่อให้รหัสผ่านที่เหมือนกันได้ค่าในฐานข้อมูลที่แตกต่างกันและชะลอการเดารหัสผ่านด้วย GPU แบบออฟไลน์ได้อย่างมาก <strong>แนวทางใดตอบโจทย์ความต้องการเหล่านี้ได้ดีที่สุด?</strong></p>
<ol type="A"><li data-review-option="raw-sha256" data-review-option-th="ใช้ SHA-256 แฮชรหัสผ่านโดยตรงโดยไม่ใส่ Salt เพื่อความรวดเร็ว">Hashing passwords directly with unsalted SHA-256 for speed</li><li data-review-option="argon2-salt" data-review-option-th="ใช้ฟังก์ชันแฮชรหัสผ่านเฉพาะทางที่ปรับ Work Factor ได้ เช่น Argon2id ร่วมกับค่าสุ่ม Salt เฉพาะผู้ใช้แต่ละคน">Using a tunable password-hashing function such as Argon2id with a unique random Salt per user</li><li data-review-option="md5-shared" data-review-option-th="ใช้ MD5 ร่วมกับ Salt คงที่ค่าเดียวสำหรับผู้ใช้ทั้งระบบ">Using MD5 with a single static Salt shared across all users</li><li data-review-option="aes-plain" data-review-option-th="เก็บเฉพาะความยาวของรหัสผ่านแทนการแฮช">Storing only the password length instead of a hash</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Using a tunable password-hashing function such as Argon2id with a unique random Salt per user</strong></p><p lang="th" data-review-explanation>Argon2id (หรือ scrypt/bcrypt/PBKDF2 ตามความเหมาะสมของระบบ โดย Argon2id และ scrypt เป็นแบบ memory-hard) ช่วยหน่วงเวลาการเดารหัสผ่านด้วย Work Factor และการเติม Salt เฉพาะตัวต่อผู้ใช้ช่วยป้องกัน Rainbow Tables และทำให้รหัสผ่านเหมือนกันได้ค่าแฮชต่างกัน</p></details>
</div>
</div>

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-1-tpm-vs-hsm">5.1.8 Hardware Security: TPM vs. HSM: การรักษาความปลอดภัยระดับฮาร์ดแวร์</h3>

การเก็บกุญแจเข้ารหัสลับไว้ในไฟล์ซอฟต์แวร์หรือระบบปฏิบัติการทั่วไปเสี่ยงต่อการถูกมัลแวร์อ่านและขโมย องค์กรจึงใช้**เขตป้องกันที่มีฮาร์ดแวร์รองรับ (Hardware-Backed Protection Boundaries)** เพื่อปกป้องกุญแจสำคัญ — แต่พึงระลึกเสมอว่าฮาร์ดแวร์ไม่ได้ทดแทนการควบคุมสิทธิ์และการตั้งค่าที่ถูกต้อง และไม่ใช่คำรับประกันความปลอดภัยสมบูรณ์ 100%

<figure class="re-figure">
<svg id="d5-tpm-vs-hsm-arch" viewBox="0 0 740 282" width="740" height="282" role="img" aria-label="Architecture comparison between TPM platform trust boundary and HSM cryptographic service boundary">
  <rect x="8" y="8" width="724" height="266" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"/>
  <text x="24" y="34" font-size="14" font-weight="700" fill="var(--text)">เปรียบเทียบสถาปัตยกรรม: TPM (ความเชื่อถือของแพลตฟอร์ม) vs. HSM (งานกุญแจของแอป/บริการ)</text>

  <!-- Left Panel: TPM -->
  <rect x="24" y="48" width="336" height="212" rx="10" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.6"/>
  <text x="40" y="72" font-size="13.5" font-weight="700" fill="var(--re-viz-blue)">TPM (ISO/IEC 11889) — Platform Trust</text>
  <text x="40" y="90" font-size="11" fill="var(--text-dim)">Discrete · Integrated · หรือ Firmware TPM (fTPM)</text>

  <rect x="40" y="102" width="304" height="34" rx="6" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"/>
  <text x="52" y="123" font-size="11.2" fill="var(--text)">1. UEFI Firmware → ส่ง Boot Measurements</text>

  <path d="M192 136 L192 150" stroke="var(--re-viz-blue)" stroke-width="1.6"/>
  <polygon points="192,154 188,146 196,146" fill="var(--re-viz-blue)"/>

  <rect x="40" y="154" width="304" height="40" rx="6" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="1.4"/>
  <text x="52" y="172" font-size="12" font-weight="700" fill="var(--re-viz-blue)">2. TPM (Hardware Root of Trust)</text>
  <text x="52" y="187" font-size="11" fill="var(--text-dim)">บันทึก PCR Measurements + ปกป้อง Key Material</text>

  <path d="M192 194 L192 208" stroke="var(--re-viz-blue)" stroke-width="1.6"/>
  <polygon points="192,212 188,204 196,204" fill="var(--re-viz-blue)"/>

  <rect x="40" y="212" width="304" height="36" rx="6" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"/>
  <text x="52" y="229" font-size="11.5" fill="var(--text)">3. OS / BitLocker (รับกุญแจถอดรหัสไดรฟ์เมื่อผ่านเงื่อนไข)</text>
  <text x="52" y="243" font-size="10.5" fill="var(--text-dim)">ไม่ได้ขังกุญแจถอดรหัสไดรฟ์ทุกชิ้นไว้ใน TPM ตลอดกาล</text>

  <!-- Right Panel: HSM -->
  <rect x="380" y="48" width="336" height="212" rx="10" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.6"/>
  <text x="396" y="72" font-size="13.5" font-weight="700" fill="var(--re-viz-green)">HSM — Application / Service Key Boundary</text>
  <text x="396" y="90" font-size="11" fill="var(--text-dim)">PCIe Card · Network Appliance · USB · Cloud HSM</text>

  <rect x="396" y="102" width="304" height="36" rx="6" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.2"/>
  <text x="408" y="124" font-size="11.2" fill="var(--text)">Authorized App (Root CA, Payment, Cloud)</text>

  <!-- Request down / Signature up -->
  <path d="M510 138 L510 164" stroke="var(--re-viz-amber)" stroke-width="1.8"/>
  <polygon points="510,168 506,160 514,160" fill="var(--re-viz-amber)"/>
  <text x="500" y="157" text-anchor="end" font-size="10.5" font-weight="600" fill="var(--re-viz-amber)">Signing Request</text>

  <path d="M590 168 L590 142" stroke="var(--re-viz-green)" stroke-width="1.8"/>
  <polygon points="590,138 586,146 594,146" fill="var(--re-viz-green)"/>
  <text x="600" y="157" font-size="10.5" font-weight="600" fill="var(--re-viz-green)">Signature</text>

  <rect x="396" y="168" width="304" height="80" rx="8" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="1.6" stroke-dasharray="5 3"/>
  <text x="408" y="189" font-size="12" font-weight="700" fill="var(--re-viz-green)">HSM Protection Boundary</text>
  <text x="408" y="207" font-size="11.5" fill="var(--text)">Non-Exportable Private Key อยู่ภายในขอบเขต</text>
  <text x="408" y="224" font-size="10.5" fill="var(--text-dim)">ดำเนินการลงนาม/เข้ารหัสภายในโมดูลแล้วส่งเฉพาะผลลัพธ์กลับ</text>
  <text x="408" y="240" font-size="10.5" fill="var(--text-dim)">(การ Backup/Wrapped Export ขึ้นกับรุ่นและนโยบายองค์กร)</text>
</svg>
<figcaption>รูปที่ 5.1.11: แยกบทบาทเชิงสถาปัตยกรรมระหว่าง TPM (ความเชื่อถือของอุปกรณ์/แพลตฟอร์ม) และ HSM (การบริหารกุญแจและปฏิบัติการคริปโตของบริการ)</figcaption>
</figure>

#### 1. TPM (Trusted Platform Module — ISO/IEC 11889)

- **รูปแบบการติดตั้ง:** ไม่จำเป็นต้องเป็นชิปแยกบัดกรีบนเมนบอร์ดเสมอไป อาจเป็น **Discrete TPM** (ชิปแยก), **Integrated TPM** (รวมในชิปเซ็ต/CPU) หรือ **Firmware TPM (fTPM)** ที่ทำงานภายใน Trusted Execution Environment
- **บทบาทหลัก:** สนับสนุน **Hardware Root of Trust** ของแพลตฟอร์ม สร้างและปกป้องกุญแจระดับเครื่อง รวมถึงช่วยปกป้องข้อมูลกุญแจของ **BitLocker** (โดยเมื่อผ่านเงื่อนไขสถานะบูตที่ตั้งไว้ กุญแจที่ใช้ถอดรหัสไดรฟ์จะถูกปล่อยให้ระบบปฏิบัติการนำไปใช้งาน ไม่ได้หมายความว่ากุญแจถอดรหัสไดรฟ์ทั้งหมดจะค้างอยู่ใน TPM ตลอดเวลา)
- **แยก Measured Boot ออกจาก Secure Boot ให้ชัด:**
  - **Measured Boot:** ซอฟต์แวร์บูตคำนวณค่าแฮชของส่วนประกอบบูตแต่ละชั้นแล้วบันทึกเก็บใน TPM เพื่อเป็น**หลักฐานตรวจสอบสภาพแพลตฟอร์ม** (เช่น ใช้ตัดสินใจว่าจะปล่อยกุญแจ BitLocker หรือไม่)
  - **Secure Boot:** เฟิร์มแวร์ **UEFI** ตรวจสอบลายมือชื่อดิจิทัลและนโยบายก่อนอนุญาตให้โหลดส่วนประกอบบูต — **ทั้ง Measured Boot และ Secure Boot ไม่ได้รับประกันว่าระบบปฏิบัติการหลังบูตจะปลอดมัลแวร์ 100%**

#### 2. HSM (Hardware Security Module)

- **รูปแบบและงานหลัก:** มีหลายรูปแบบ เช่น การ์ด **PCIe**, อุปกรณ์เครือข่าย (**Network Appliance**), อุปกรณ์ **USB** และบริการ **Cloud HSM / KMS** ใช้สร้าง ปกป้อง ใช้งาน และบริหารวงจรกุญแจสำคัญขององค์กร เช่น **Root CA Keys**, กุญแจระบบชำระเงิน (**Payment Systems**) และกุญแจบริการคลาวด์
- **การทำงานภายในขอบเขตป้องกัน:** แอปพลิเคชันที่ได้รับอนุญาตส่งคำขอให้ HSM ลงนามด้วย Private Key ที่ตั้งค่าไม่ให้ส่งออก (Non-Exportable) แล้วรับเฉพาะลายมือชื่อกลับมา ส่วนการสำรองกุญแจแบบปลอดภัยหรือ **Wrapped Export** ขึ้นอยู่กับความสามารถของโมดูลและนโยบายองค์กร
- **เงื่อนไขมาตรฐานและฮาร์ดแวร์ที่ห้ามเหมารวม:**
  - **FIPS 140 Validation:** ต้องตรวจใบรับรองเฉพาะของโมดูล รุ่นฮาร์ดแวร์/เฟิร์มแวร์ และโหมดการทำงานจริง **ไม่ใช่ HSM ทุกตัวที่ผ่านการรับรอง FIPS 140 Level 3 หรือ Level 4**
  - **Tamper Protection &amp; Zeroization:** กลไกตรวจจับการงัดแงะและการล้างกุญแจอัตโนมัติ (Zeroization) ขึ้นกับการออกแบบและเงื่อนไขของแต่ละรุ่น ไม่ใช่อุปกรณ์ทุกตัวจะล้างกุญแจทันทีในทุกสถานการณ์
  - **Throughput:** อัลกอริทึมที่รองรับและอัตราการประมวลผลขึ้นกับรุ่น ลักษณะงาน และการตั้งค่า ไม่มีตัวเลขรายการต่อวินาทีสากลที่ใช้แทน HSM ทุกเครื่องได้

| มิติเปรียบเทียบ | TPM (Trusted Platform Module) | HSM (Hardware Security Module) |
| :--- | :--- | :--- |
| **บทบาทหลัก (Primary Purpose)** | **ความเชื่อถือและกุญแจของแพลตฟอร์ม** (Platform Trust &amp; Device Keys) | **งานกุญแจและปฏิบัติการคริปโตของแอป/บริการ** (Application / Service Key Operations) |
| **รูปแบบ (Form Factors)** | Discrete, Integrated, หรือ Firmware TPM | PCIe, Network Appliance, USB, Cloud HSM |
| **ตัวอย่างการใช้งาน** | Measured Boot, ปกป้องกุญแจ BitLocker ระดับเครื่อง | Root CA Keys, ระบบชำระเงิน, Enterprise / Cloud Key Management |
| **มาตรฐานอ้างอิง** | ISO/IEC 11889 (ข้อกำหนด TPM) | ตรวจใบรับรอง FIPS 140 เฉพาะรุ่นและโหมด (ไม่ใช่ทุกตัวได้รับการรับรอง Level 3/4) |
| **การป้องกันทางกายภาพ** | ขึ้นกับรูปแบบการติดตั้งและแพลตฟอร์ม | Tamper Protection และ Zeroization ขึ้นกับการออกแบบของแต่ละรุ่น |

> **สรุปการเลือกใช้งาน:** **TPM** ตอบโจทย์ความเชื่อถือของ*แพลตฟอร์ม/อุปกรณ์หนึ่งเครื่อง* ส่วน **HSM** ตอบโจทย์การปกป้องและปฏิบัติการกุญแจของ*แอปพลิเคชันหรือบริการร่วมหลายระบบ* จึงไม่สามารถใช้แทนกันโดยอัตโนมัติได้

#### แบบฝึกเลือกใช้งาน TPM และ HSM (Hardware Security Selection Check)

<div data-reading-quiz="d5-tpm-hsm-check" data-review-title="5.1.8 — TPM vs. HSM Check">
<div data-review-question="d5-hw-hsm-ca" data-review-correct="hsm">
<p lang="en" data-review-stem>A financial institution needs a dedicated hardware boundary to generate, protect, and sign with Root Certificate Authority (CA) and payment-processing keys across multiple backend services, selecting a model whose FIPS 140 validation matches its compliance policy. <strong>Which hardware security solution best fits this service-level key-management requirement?</strong></p>
<p lang="th" data-review-stem-th hidden>สถาบันการเงินต้องการขอบเขตป้องกันระดับฮาร์ดแวร์เฉพาะทางเพื่อสร้าง ปกป้อง และใช้ลงนามด้วยกุญแจ Root Certificate Authority (CA) และกุญแจระบบประมวลผลการชำระเงินสำหรับบริการเบื้องหลังหลายระบบ โดยเลือกรุ่นที่มีการรับรอง FIPS 140 ตรงตามนโยบายความสอดคล้องขององค์กร <strong>โซลูชันความปลอดภัยระดับฮาร์ดแวร์ใดเหมาะสมกับงานบริหารกุญแจระดับบริการนี้มากที่สุด?</strong></p>
<ol type="A"><li data-review-option="tpm" data-review-option-th="Trusted Platform Module (TPM)">Trusted Platform Module (TPM)</li><li data-review-option="hsm" data-review-option-th="Hardware Security Module (HSM)">Hardware Security Module (HSM)</li><li data-review-option="privacy" data-review-option-th="Privacy Filter สำหรับหน้าจอ">Privacy Screen Filter</li><li data-review-option="degauss" data-review-option-th="อุปกรณ์ Degaussing">Degaussing Equipment</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Hardware Security Module (HSM)</strong></p><p lang="th" data-review-explanation>HSM ออกแบบมาสำหรับงานสร้าง ปกป้อง และปฏิบัติการคริปโตของแอปพลิเคชันและบริการสำคัญ เช่น Root CA Keys และระบบชำระเงิน (โดยต้องตรวจสอบใบรับรอง FIPS 140 รุ่นฮาร์ดแวร์/เฟิร์มแวร์ และโหมดการทำงานของโมดูลที่เลือก) ส่วน TPM เน้นความเชื่อถือและกุญแจระดับแพลตฟอร์มของอุปกรณ์แต่ละเครื่อง</p></details>
</div>
<div data-review-question="d5-hw-boot" data-review-correct="measured-vs-secure">
<p lang="en" data-review-stem>An endpoint security architect compares two startup controls on corporate laptops: one records cryptographic hashes of boot components inside the TPM as platform-state evidence, while the other uses UEFI firmware to verify component signatures against policy before loading them. <strong>Which pairing correctly identifies these two startup mechanisms?</strong></p>
<p lang="th" data-review-stem-th hidden>สถาปนิกความปลอดภัยอุปกรณ์ปลายทางเปรียบเทียบมาตรการควบคุมการเริ่มระบบ 2 กลไกบนแล็ปท็อปองค์กร: กลไกแรกบันทึกค่าแฮชของส่วนประกอบบูตลงใน TPM เพื่อเป็นหลักฐานสภาพแพลตฟอร์ม ส่วนกลไกที่สองใช้เฟิร์มแวร์ UEFI ตรวจสอบลายมือชื่อของส่วนประกอบเทียบกับนโยบายก่อนอนุญาตให้โหลด <strong>คู่ชื่อใดระบุกลไกทั้งสองได้อย่างถูกต้อง?</strong></p>
<ol type="A"><li data-review-option="secure-vs-measured" data-review-option-th="กลไกแรกคือ Secure Boot; กลไกที่สองคือ Measured Boot">First is Secure Boot; second is Measured Boot</li><li data-review-option="measured-vs-secure" data-review-option-th="กลไกแรกคือ Measured Boot; กลไกที่สองคือ Secure Boot">First is Measured Boot; second is Secure Boot</li><li data-review-option="both-hsm" data-review-option-th="ทั้งสองกลไกคือ HSM Zeroization">Both mechanisms are HSM Zeroization</li><li data-review-option="both-guarantee" data-review-option-th="กลไกแรกคือ Data Masking; กลไกที่สองรับประกันว่าเครื่องจะไม่มีมัลแวร์หลังบูต">First is Data Masking; second guarantees malware-free runtime after boot</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>First is Measured Boot; second is Secure Boot</strong></p><p lang="th" data-review-explanation>Measured Boot ทำหน้าที่วัดและบันทึกค่าแฮชของส่วนประกอบบูตลงใน TPM เพื่อเป็นหลักฐานสภาพแพลตฟอร์ม ส่วน Secure Boot ใช้เฟิร์มแวร์ UEFI ตรวจลายมือชื่อและบังคับนโยบายก่อนโหลด และทั้งสองกลไกไม่ได้รับประกันว่าระบบจะปลอดมัลแวร์ตลอดเวลาหลังบูต</p></details>
</div>
<div data-review-question="d5-hw-nuance" data-review-correct="model-dependent">
<p lang="en" data-review-stem>During a procurement review, a vendor claims that every HSM automatically carries FIPS 140 Level 4 validation and immediately zeroizes keys on any anomaly, and that a TPM must always be a discrete soldered chip. <strong>Which evaluation best reflects accurate hardware-security principles?</strong></p>
<p lang="th" data-review-stem-th hidden>ระหว่างการทบทวนจัดซื้อ ผู้ขายอ้างว่า HSM ทุกตัวได้รับการรับรอง FIPS 140 Level 4 โดยอัตโนมัติและล้างกุญแจทันทีเมื่อพบความผิดปกติใด ๆ รวมถึงอ้างว่า TPM ต้องเป็นชิปแยกที่บัดกรีบนเมนบอร์ดเสมอ <strong>การประเมินข้อใดสะท้อนหลักความมั่นคงปลอดภัยระดับฮาร์ดแวร์ได้อย่างถูกต้องที่สุด?</strong></p>
<ol type="A"><li data-review-option="all-true" data-review-option-th="คำกล่าวอ้างทั้งหมดถูกต้องเป็นมาตรฐานบังคับของทุกผลิตภัณฑ์">All claims are accurate universal requirements across every product</li><li data-review-option="model-dependent" data-review-option-th="คำกล่าวอ้างคลาดเคลื่อน: การรับรอง FIPS 140 และ Zeroization ขึ้นกับรุ่นและโหมดที่ตรวจสอบได้ ส่วน TPM มีได้ทั้ง Discrete, Integrated และ Firmware TPM">The claims are inaccurate: FIPS 140 validation and zeroization depend on the specific model and mode, and TPMs can be discrete, integrated, or firmware-based</li><li data-review-option="tpm-replaces-hsm" data-review-option-th="TPM สามารถใช้แทน HSM ในศูนย์ข้อมูลระดับองค์กรได้โดยอัตโนมัติในทุกกรณี">A TPM automatically replaces an enterprise data-center HSM in every case</li><li data-review-option="bitlocker-trapped" data-review-option-th="BitLocker เก็บกุญแจถอดรหัสไดรฟ์ทุกชิ้นไว้ภายในชิป TPM ตลอดกาลโดยไม่เคยส่งให้ระบบปฏิบัติการ">BitLocker permanently traps all drive-decryption key material inside the TPM without ever releasing it to the OS</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>The claims are inaccurate: FIPS 140 validation and zeroization depend on the specific model and mode, and TPMs can be discrete, integrated, or firmware-based</strong></p><p lang="th" data-review-explanation>ไม่ใช่ HSM ทุกตัวที่ผ่าน FIPS 140 Level 3 หรือ Level 4 ต้องตรวจสอบใบรับรอง รุ่น และโหมดการทำงานจริง การตอบสนองต่อการงัดแงะและ Zeroization ขึ้นกับการออกแบบของรุ่นนั้น ๆ ส่วน TPM สามารถเป็นได้ทั้ง Discrete, Integrated หรือ Firmware TPM และ BitLocker อาจปล่อยกุญแจถอดรหัสไดรฟ์ให้ OS เมื่อผ่านเงื่อนไขที่กำหนด</p></details>
</div>
</div>

</section>

</section>

<section class="reading-objective-section reading-structured-objective" id="obj-5-2">

## Objective 5.2: Understand Security Operations

นักวิเคราะห์ใน **Security Operations Center (SOC)** ต้องตอบให้ได้ว่าเกิดอะไรขึ้น หลักฐานชี้ไปทางไหน และควรตรวจสอบเรื่องใดก่อน บทนี้เริ่มจากการอ่านบันทึก แล้วใช้กรณีจำลองฝึกเชื่อมหลักฐานและตัดสินใจ เครื่องมือแต่ละชนิดมีหน้าที่ของตัวเองและใช้งานควบคู่กันได้

[โครงร่าง ISC2 CC ฉบับ 1 กันยายน 2026](https://www.isc2.org/certifications/cc/cc-certification-exam-outline) ระบุ Logging and Monitoring, Security Event Triage, Threat Actors, Cyber Threat Intelligence และ Threat Frameworks รายละเอียดพอร์ต ผลิตภัณฑ์ และรหัส ATT&CK ในบทนี้เป็นตัวอย่างประกอบการทำงาน

<h3 id="topic-5-2-logging-telemetry-audit">5.2.1 Logging, Telemetry &amp; Audit Trails</h3>

<strong>Log</strong> เป็นบันทึกเหตุการณ์ที่สังเกตได้ เช่น คำขอเชื่อมต่อ ผลการเข้าสู่ระบบ หรือข้อผิดพลาดของแอป <strong>Telemetry</strong> ครอบคลุมข้อมูลที่ระบบส่งเพื่อให้สังเกตการทำงานได้ เช่น Log ตัวนับ และกิจกรรมของโพรเซส

#### ไฟร์วอลล์เดียวกัน สองหน้าที่

| Logging · บันทึกเหตุการณ์ | Monitoring · เฝ้าระวังพฤติกรรม |
| --- | --- |
| ไฟร์วอลล์บันทึกการปฏิเสธแต่ละครั้งลงไฟล์หรือส่งไปยังระบบจัดเก็บ | ระบบเฝ้าระวังนับการปฏิเสธจากต้นทางเดียวกันในหน้าต่าง 60 วินาที |
| เปิดย้อนดูว่าเกิดอะไรขึ้นเมื่อเวลา 10:15 น. | ตัวอย่าง 2,140 รายการ เกินเกณฑ์จำลอง 1,000 รายการ จึงแจ้งเตือนให้ตรวจสอบการสแกนพอร์ต |

<figure class="reading-figure" data-teaching-focus="d52-firewall-log">
<figcaption>หลักฐานจำลอง · Firewall log แบบ normalized</figcaption>
<pre class="re-raw-log"><code>2026-11-05T10:15:00Z host=fw-01 event=connection src=192.0.2.24 dst=198.51.100.17 dport=443 proto=tcp action=deny
2026-11-05T10:15:01Z host=fw-01 event=connection src=192.0.2.24 dst=198.51.100.17 dport=22 proto=tcp action=deny</code></pre>
</figure>

การบันทึกเก็บหลักฐาน ส่วนการเฝ้าระวังต้องมีคนหรือกฎประเมินสัญญาณ จำนวนครั้งเพียงอย่างเดียวบอกได้ว่าควรตรวจต่อ ดูพอร์ตปลายทางและงานสแกนที่ได้รับอนุญาตประกอบด้วย

#### สำรวจแหล่ง Log

สถานการณ์และชื่อฟิลด์ในตัวสำรวจเป็นตัวอย่างจำลองในรูป normalized เพื่อฝึกอ่านหลักฐาน

<div data-teaching-focus="d52-logs" data-soc-explorer="logs">
<details class="re-self-check" name="d52-logs" open><summary><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5z"></path></svg> Authentication Logs</summary><p>การเข้าใช้สำเร็จ/ล้มเหลว การล็อกบัญชี และกิจกรรมที่เกี่ยวกับสิทธิ์เมื่อมีการบันทึก</p><pre class="re-raw-log"><code>2026-11-05T10:15:02Z host=dc-01 event=sign_in account=case-user outcome=failure reason=invalid_credentials</code></pre><p>ตรวจบัญชี ต้นทาง และรหัสผลก่อนเทียบ Log อื่น</p></details>
<details class="re-self-check" name="d52-logs"><summary><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 4h16v12H4zM8 21h8m-4-5v5"></path></svg> Operating System Logs</summary><p>การเริ่มและหยุดบริการ ข้อผิดพลาด Kernel และการเปลี่ยนไฟล์ระบบตามการตั้งค่า</p><pre class="re-raw-log"><code>2026-11-05T10:15:03Z host=srv-01 event=service_stop service=example-service outcome=success</code></pre><p>เทียบเวลาหยุดบริการกับการอัปเดตและผลกระทบ</p></details>
<details class="re-self-check" name="d52-logs"><summary><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 3h11l3 3v15H5zM8 10h8m-8 4h8m-8 4h5"></path></svg> Application Logs</summary><p>ความผิดพลาด ธุรกรรมล้มเหลว และสิทธิ์ในแอปพลิเคชัน</p><pre class="re-raw-log"><code>2026-11-05T10:15:04Z host=app-01 event=transaction account=case-user request_id=demo-071 outcome=failure</code></pre><p>ใช้ Request ID หาว่าธุรกรรมค้างที่ส่วนใด</p></details>
<details class="re-self-check" name="d52-logs"><summary><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 5h6v5H4zM14 14h6v5h-6zM10 8h7v6"></path></svg> Network and Firewall Logs</summary><p>ทราฟฟิก Ingress/Egress รวม Source/Destination IP, Port, Protocol และ Allow/Deny</p><pre class="re-raw-log"><code>2026-11-05T10:15:05Z host=fw-01 event=flow src=192.0.2.24 dst=198.51.100.17 dport=443 proto=tcp action=deny</code></pre><p>ยืนยันว่ามีการพยายามเชื่อมต่อและผลตามที่จุดตรวจเห็น</p></details>
<details class="re-self-check" name="d52-logs"><summary><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3l7 3v5c0 4-3 8-7 10-4-2-7-6-7-10V6zM9 12l2 2 4-4"></path></svg> Endpoint Security Logs</summary><p>ผลตรวจมัลแวร์ สคริปต์ผิดปกติ และ Telemetry จาก EDR</p><pre class="re-raw-log"><code>2026-11-05T10:15:06Z host=ws-01 event=process_start image=powershell.exe pid=4804 parent_pid=4216</code></pre><p>เชื่อม PID กับ Parent Process และกิจกรรมเครือข่าย</p></details>
<details class="re-self-check" name="d52-logs"><summary><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 17a4 4 0 1 1 1-8 5 5 0 0 1 10 1 4 4 0 0 1 0 7H6z"></path></svg> Cloud Audit Logs</summary><p>การเรียก Cloud API การแก้ IAM และการเปลี่ยน Infrastructure เช่นที่ AWS CloudTrail รองรับ</p><pre class="re-raw-log"><code>2026-11-05T10:15:07Z event=policy_update actor=demo-role resource=demo-bucket outcome=success</code></pre><p>ตรวจตัวตน Resource และการอนุมัติของการแก้ไข</p></details>
</div>

#### อ่านฟิลด์โดยเริ่มจากคำถาม

| ฟิลด์ | ตัวอย่างในหลักฐาน | คำถามที่ตอบได้ |
| --- | --- | --- |
| Timestamp | `2026-11-05T10:15:00Z` | บันทึกเมื่อไร ใช้เขตเวลาใด |
| Source Host | `host=fw-01` | อุปกรณ์ใดสร้างบันทึก แยกจาก IP ต้นทางของทราฟฟิก |
| Event Type | `event=connection` | บันทึกกิจกรรมชนิดใด |
| Identity | `account=case-user` ใน Authentication Log | บัญชีหรือโพรเซสใดเกี่ยวข้อง ไฟร์วอลล์ตัวอย่างไม่มีฟิลด์นี้ |
| Outcome | `action=deny` | ระบบปฏิเสธหรืออนุญาต |
| Context | `src`, `dst`, `dport`, `proto` | การเชื่อมต่อมาจากไหน ไปที่ไหน ผ่านอะไร |

ฟิลด์ที่มีจริงขึ้นกับแหล่ง เหตุการณ์ และการตั้งค่าเก็บข้อมูล เลือกฟิลด์ตามคำถามและตรวจสอบความครอบคลุมก่อนสรุปผล

#### ทดลองเรียงเวลาเมื่อแต่ละเครื่องเดินไม่ตรงกัน

สลับสภาพการบันทึกของเหตุการณ์ชุดเดียวกัน ตารางเรียงจาก **เวลาที่ถูกบันทึก** แล้ว จะเห็นว่าลำดับที่ผู้ตรวจรับรู้อาจเปลี่ยนไป

<div data-teaching-focus="d52-ntp" data-soc-explorer="ntp">
<details class="re-self-check" name="d52-ntp" open><summary>Unsynchronized clocks</summary><table><thead><tr><th scope="col">เวลาบันทึก (UTC)</th><th scope="col">แหล่ง</th><th scope="col">เหตุการณ์</th><th scope="col">คลาด</th></tr></thead><tbody><tr><th scope="row"><code>10:00:01</code></th><td>Endpoint</td><td>Process</td><td>-3 s</td></tr>
<tr><th scope="row"><code>10:00:04</code></th><td>Domain Controller</td><td>Authentication</td><td>+2 s</td></tr>
<tr><th scope="row"><code>10:00:07</code></th><td>Firewall</td><td>Connection</td><td>+7 s</td></tr></tbody></table><p>Endpoint ขึ้นก่อน Firewall เพราะนาฬิกาแต่ละเครื่องคลาดคนละทิศ</p></details>
<details class="re-self-check" name="d52-ntp"><summary>Synchronized clocks</summary><table><thead><tr><th scope="col">เวลาบันทึก (UTC)</th><th scope="col">แหล่ง</th><th scope="col">เหตุการณ์</th><th scope="col">คลาด</th></tr></thead><tbody><tr><th scope="row"><code>10:00:00</code></th><td>Firewall</td><td>Connection</td><td>0 s</td></tr>
<tr><th scope="row"><code>10:00:02</code></th><td>Domain Controller</td><td>Authentication</td><td>0 s</td></tr>
<tr><th scope="row"><code>10:00:04</code></th><td>Endpoint</td><td>Process</td><td>0 s</td></tr></tbody></table><p>Firewall → Domain Controller → Endpoint กลับมาตรงกับลำดับตัวอย่าง</p></details>
</div>

**Clock drift** คือการที่นาฬิกาคลาดกันเมื่อเวลาผ่านไป ใช้แหล่งเวลาที่เชื่อถือได้ เช่น **Network Time Protocol (NTP)** และใช้การยืนยันตัวตนของแหล่งเวลา เช่น **Network Time Security (NTS)** เมื่อรองรับ การจำกัดการเข้าถึงบริการเวลาช่วยลดความเสี่ยงจากการนำบริการไปสะท้อนทราฟฟิก ส่วนการยืนยันตัวตนช่วยป้องกันการปลอมแหล่งเวลา การแปลง Timezone เป็น UTC ช่วยเทียบรูปแบบเวลา ส่วนการซิงก์นาฬิกาช่วยลดความคลาดที่ต้นทาง เก็บ Log ดั้งเดิมไว้เพื่อให้ตรวจสอบความคลาดของบันทึกเก่าได้ [IETF RFC 8915 – Network Time Security](https://datatracker.ietf.org/doc/html/rfc8915)

#### จากบันทึกหลายเครื่องสู่หลักฐานสำหรับทีม

<figure class="reading-figure" data-teaching-focus="d52-archive">
<svg id="d52-archive-svg" viewBox="0 0 280 175" width="540" height="338" role="img" aria-label="Firewall, server, switch และ endpoint ส่งบันทึกเข้าศูนย์กลาง ซึ่งรองรับ alerting, reporting และ archiving แบบแยกกัน">
<text x="140" y="18" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Firewall · Server · Switch</text><text x="140" y="40" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Endpoint</text><line x1="140" y1="46" x2="140" y2="64" stroke="var(--accent, #2563eb)" stroke-width="1.6" /><polygon points="140,64 137,58 143,58" fill="var(--accent, #2563eb)" /><rect x="39" y="66" width="202" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="140" y="87" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Centralized Collection</text><line x1="140" y1="99" x2="46" y2="135" stroke="var(--accent, #2563eb)" stroke-width="1.6" /><polygon points="46,135 50.53019871035586,130.05254614526928 52.67608230999811,135.65568665544623" fill="var(--accent, #2563eb)" /><line x1="140" y1="99" x2="140" y2="135" stroke="var(--accent, #2563eb)" stroke-width="1.6" /><polygon points="140,135 137,129 143,129" fill="var(--accent, #2563eb)" /><line x1="140" y1="99" x2="234" y2="135" stroke="var(--accent, #2563eb)" stroke-width="1.6" /><polygon points="234,135 227.32391769000188,135.65568665544623 229.46980128964415,130.05254614526928" fill="var(--accent, #2563eb)" /><rect x="3" y="136" width="86" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="46" y="157" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Alerting</text><rect x="96" y="136" width="88" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="140" y="157" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Reporting</text><rect x="190" y="136" width="87" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="233.5" y="157" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Archiving</text>
</svg>
<figcaption>Firewall, server, switch และ endpoint ส่งบันทึกเข้าศูนย์กลาง ซึ่งรองรับ alerting, reporting และ archiving แบบแยกกัน</figcaption>
</figure>

- **Aggregation** รวม Log จากไฟร์วอลล์ เซิร์ฟเวอร์ สวิตช์ และ Endpoint เพื่อค้นร่วมกัน และรักษาสำเนาที่เครื่องต้นทางแก้โดยตรงไม่ได้เมื่อจำกัดสิทธิ์เหมาะสม
- **Alerting** ประเมินกฎหรือเกณฑ์และส่งสัญญาณให้ผู้รับผิดชอบ เช่น Login ล้มเหลว 20 ครั้งใน 5 นาที หรือ Antivirus ถูกปิดโดยไม่คาดคิด ตัวเลขเป็นเกณฑ์สมมติ
- **Reporting** สรุปแนวโน้มและผลการทำงาน ทั้งรายงานตามรอบ (Scheduled) เช่น สถิติการพบมัลแวร์และ Login ล้มเหลว รายงานตามคำขอ (On-demand) และรายงานหลักฐานตามข้อกำหนด (Compliance)
- **Archiving** รักษาข้อมูลตามช่วงเวลา (Retention) ที่กฎหมาย ข้อกำหนด สัญญา และนโยบายกำหนด เลือกระยะเวลาโดยดูประโยชน์สืบสวน ค่าใช้จ่าย และความเป็นส่วนตัว จำกัดสิทธิ์ เข้ารหัสตามความเหมาะสม ตรวจความสมบูรณ์และความพร้อมกู้คืน **Write Once, Read Many (WORM)** เป็นทางเลือกสำหรับลดการแก้ย้อนหลัง

**Audit trail** คือชุดหลักฐานที่โยงว่าใครทำอะไร เมื่อไร ที่ไหน และได้ผลอย่างไร ใช้สนับสนุน **Accountability** ส่วนการพิสูจน์แบบ **Non-repudiation** ยังต้องอาศัยการยืนยันตัวตน ความสมบูรณ์ และหลักฐานประกอบตามกรณี หากเหตุหนึ่งถูกตรวจพบหลังเริ่มบุกรุก 3–6 เดือน บันทึกย้อนหลังอาจช่วยหาจุดเริ่มต้น ช่วงก่อนถูกตรวจพบเรียกว่า **Dwell time** และระยะจริงต่างกันตามเหตุการณ์

<h3 id="topic-5-2-monitoring-siem-correlation">5.2.2 Security Monitoring, SIEM &amp; Telemetry Correlation</h3>

#### Agent-Based และ Agentless มองเห็นอะไร

| Agent-Based · เก็บจากภายในเครื่อง | Agentless · เก็บผ่านช่องทางที่มี |
| --- | --- |
| ติดตั้ง Agent บนเครื่องที่ตรวจ เช่น Endpoint Agent ส่งเหตุการณ์โพรเซสและระบบไฟล์ | ระบบเก็บดึงผ่าน WMI, SSH, SNMP หรือ API และอาจรับ Flow จาก NetFlow exporter |
| ได้รายละเอียดภายในมากขึ้นตามการตั้งค่า แลกกับ CPU หน่วยความจำ การติดตั้งและอัปเดต | ลดการลง Agent เพิ่ม ความละเอียดขึ้นกับอินเทอร์เฟซ สิทธิ์ และข้อมูลที่อุปกรณ์เปิดให้ |
| จุดตรวจอยู่ที่ Agent บนเครื่อง | อุปกรณ์อาจยังมี SNMP Agent หรือบริการจัดการในตัว |

#### Security Information and Event Management (SIEM)

แหล่งข้อมูลในตัวอย่างได้แก่ Firewall, Active Directory (AD), Endpoint Detection and Response (EDR) และ Cloud Audit

<figure class="reading-figure" data-teaching-focus="d52-pipeline">
<svg id="d52-pipeline-svg" viewBox="0 0 280 255" width="540" height="492" role="img" aria-label="Firewall, AD, EDR และ Cloud Audit ซิงก์เวลาที่ต้นทางและส่งเหตุการณ์ให้ SIEM ประมวลผลก่อนส่ง Alert ไปให้ SOC ตรวจ จากนั้นจึงสืบสวนหรือยกระดับตามหลักฐาน">
<rect x="52" y="5" width="176" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="140" y="26" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Firewall · AD · EDR · Cloud</text><rect x="52" y="58" width="176" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="140" y="79" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Ingest · Parse · Normalize</text><line x1="140" y1="37" x2="140" y2="57" stroke="var(--accent, #2563eb)" stroke-width="1.6" /><polygon points="140,57 137,51 143,51" fill="var(--accent, #2563eb)" /><rect x="52" y="111" width="176" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="140" y="132" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Correlate · Detect</text><line x1="140" y1="90" x2="140" y2="110" stroke="var(--accent, #2563eb)" stroke-width="1.6" /><polygon points="140,110 137,104 143,104" fill="var(--accent, #2563eb)" /><rect x="52" y="164" width="176" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="140" y="185" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Alert → SOC Triage</text><line x1="140" y1="143" x2="140" y2="163" stroke="var(--accent, #2563eb)" stroke-width="1.6" /><polygon points="140,163 137,157 143,157" fill="var(--accent, #2563eb)" />
<path d="M140 196v19m-3-6 3 6 3-6" fill="none" stroke="var(--accent, #2563eb)" stroke-width="1.6" stroke-dasharray="4 2" />
<rect x="52" y="216" width="176" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" />
<text x="140" y="237" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Investigate / Escalate</text>
</svg>
<figcaption>อุปกรณ์ซิงก์เวลาที่ต้นทางก่อนส่งข้อมูล เส้นประจาก SOC Triage หมายถึงสืบสวนหรือยกระดับตามหลักฐาน การตอบสนองใช้การอนุมัติตามนโยบายและอาจเชื่อม SOAR</figcaption>
</figure>

<strong>Ingestion และ aggregation</strong> รับและรวมข้อมูลไว้ที่เดียว <strong>Parsing</strong> อ่านฟิลด์จากรูปแบบต้นทาง <strong>Normalization</strong> ทำให้ชื่อฟิลด์และเวลาเทียบกันได้ <strong>Correlation</strong> ประเมินความสัมพันธ์ตามกฎ สถิติ หรือแบบจำลอง จากนั้น <strong>Alert generation</strong> สร้างรายการให้ SOC ตรวจ การตรวจจับใกล้เวลาจริงหรือย้อนหลังขึ้นกับระบบและความพร้อมของข้อมูล

แหล่งข้อมูลซิงก์นาฬิกาของตัวเองก่อนส่ง ส่วน SIEM จัดเวลาที่ได้รับให้อยู่ในรูปเดียวกัน การเปรียบเทียบคุณภาพกฎต้องดูแหล่งที่เก็บได้ การปรับเกณฑ์เพื่อลด **Alert Fatigue** และผลที่นักวิเคราะห์ตรวจยืนยัน เครื่องมือช่วยจัดกลุ่มหรือจัดลำดับสัญญาณได้ตามข้อมูลที่เห็น

Splunk Enterprise Security, ArcSight และ QRadar เป็นตัวอย่างผลิตภัณฑ์ที่พบในเอกสารเรียน ใช้ชื่อเพื่อรู้จักประเภทเครื่องมือ ส่วนโจทย์หลักคืออธิบายว่าการรวมและเชื่อมสัญญาณช่วยตรวจจับอย่างไร

#### ลองเชื่อมสัญญาณข้ามระบบ

<table><thead><tr><th scope="col">UTC / Source</th><th scope="col">Event</th><th scope="col">Account / Host</th><th scope="col">Source context / Severity</th></tr></thead><tbody><tr><th scope="row"><code>10:00:00</code> · Firewall</th><td>Port-scan signal</td><td><code>—</code> · <code>WS-01</code></td><td><code>192.0.2.24</code> · Low</td></tr>
<tr><th scope="row"><code>10:00:18</code> · Directory</th><td>50 failed authentications</td><td><code>case-user</code> · <code>WS-01</code></td><td><code>192.0.2.24</code> · Medium</td></tr>
<tr><th scope="row"><code>10:00:41</code> · Directory</th><td>Successful login (51st)</td><td><code>case-user</code> · <code>WS-01</code></td><td><code>192.0.2.24</code> · Medium</td></tr>
<tr><th scope="row"><code>10:00:58</code> · EDR</th><td>Suspicious PowerShell</td><td><code>case-user</code> · <code>WS-01</code></td><td><code>Session S-17</code> · Medium</td></tr></tbody></table>
<div data-teaching-focus="d52-correlation" data-soc-explorer="correlation">
<details class="re-self-check" name="d52-correlation" open><summary>Isolated Events</summary><p>หลักฐานจำลองที่อ่านทีละรายการ ระดับกำกับเป็นค่าฝึก ตัวสแกนและ PowerShell อาจมาจากงานที่ได้รับอนุญาต</p></details>
<details class="re-self-check" name="d52-correlation"><summary>Correlated Events</summary>
<p><strong>Potential Account Compromise</strong> · หน้าต่างเวลา 10:00:00–10:01:00 UTC</p>
<table><thead><tr><th scope="col">หลักฐานที่พิจารณาร่วมกัน</th><th scope="col">บริบทที่ใช้เชื่อม</th></tr></thead><tbody><tr><td>Firewall + Directory</td><td><code>192.0.2.24</code> และ <code>WS-01</code></td></tr><tr><td>Directory + EDR</td><td><code>case-user</code> และ <code>WS-01</code></td></tr></tbody></table>
<p>ตรวจยืนยันว่ากิจกรรม PowerShell อยู่ใน Session เดียวกันจริง ใช้หลักฐาน MFA เจ้าของ Session งานที่อนุมัติ และ Parent Process ประกอบก่อนยืนยันการบุกรุก เลือก Isolated Events เพื่อเล่นใหม่</p>
</details>
</div>

#### กรณี Password Spraying ข้ามห้าเซิร์ฟเวอร์

สมมติ Windows Server ห้าเครื่อง แต่ละเครื่องมีความพยายามเข้าสู่ระบบล้มเหลว 20 ครั้ง แยกดูก็อาจคล้ายการพิมพ์ผิดปกติ เมื่อตรวจเหตุการณ์ **4625** จากเซิร์ฟเวอร์ทั้งห้า พร้อมบริบทไฟร์วอลล์และ VPN Gateway จึงพบ 100 บัญชีที่ได้รับผลกระทบ รูปแบบนี้เข้ากับสมมติฐาน **Password Spraying** ซึ่งมักลองรหัสจำนวนไม่มากกับหลายบัญชีและอาจไม่ถึงเกณฑ์ล็อกบัญชีแต่ละราย

กฎสมมติสำหรับการฝึกใช้ **บัญชีต่างกันมากกว่า 10 บัญชี จากบริบทต้นทางเดียวกัน ใน 5 นาที บนเซิร์ฟเวอร์มากกว่า 2 เครื่อง** ร่วมกับจำนวนครั้งและผลการยืนยันตัวตนตามมา Authentication Log โดยทั่วไปไม่เก็บรหัสผ่านที่ลองกรอก การพบหลายเครื่องปลายทางบอกขอบเขตของเหตุ ส่วนคำว่า *distributed* ต้องมีหลักฐานถึงการกระจายแหล่งที่มา IP เดียวกันอาจเป็น NAT, Proxy หรือ VPN ของผู้ใช้หลายคน

ให้ตรวจความสอดคล้องของเวลา บัญชี โฮสต์ และหลักฐานอื่น ก่อนตัดสินว่าเป็น Incident การบล็อก IP แยกเครื่อง หรือระงับและกู้คืนบัญชีทำเมื่อได้รับอนุมัติและประเมินผลกระทบแล้ว ระบบอาจเชื่อมกับ **Security Orchestration, Automation and Response (SOAR)** เพื่อประสานขั้นตอนตาม playbook และสิทธิ์ที่องค์กรกำหนด

<h3 id="topic-5-2-edr-antivirus">5.2.3 Endpoint Detection &amp; Response (EDR) and Antivirus</h3>

Antivirus เน้นตรวจและป้องกันมัลแวร์บนอุปกรณ์ **Next-Generation Antivirus (NGAV)** เพิ่มการวิเคราะห์พฤติกรรมหรือแบบจำลอง ส่วน **EDR** ช่วยเห็นเหตุการณ์ก่อนและหลังสัญญาณเตือนเพื่อสืบสวนและตอบสนอง ผลิตภัณฑ์จริงอาจรวมความสามารถเหล่านี้เข้าด้วยกัน

| สิ่งที่ต้องการ | Traditional Antivirus | NGAV | EDR |
| --- | --- | --- | --- |
| Signature และ Heuristic | ลายเซ็นเป็นกลไกสำคัญ หลายรุ่นใช้ heuristic ด้วย | มักผสานลายเซ็นและ heuristic | อาจได้จากระบบรวมและข้อมูลตรวจจับ |
| Behavioral Detection | ขึ้นกับรุ่น | มักเน้นพฤติกรรมผิดปกติ | มองพฤติกรรมในบริบทและค้นย้อนหลัง |
| Telemetry ต่อเนื่อง | มักมีผลสแกนและการกักไฟล์ | ขึ้นกับรุ่นและบริการ | เก็บโพรเซส เครือข่าย หรือไฟล์ตามการตั้งค่า |
| Investigation และ Response | สแกน กักหรือลบตามนโยบาย | ป้องกันหรือกักตามพฤติกรรม | ไล่สายเหตุการณ์ เก็บข้อมูลและสั่งตอบสนองตามสิทธิ์ |
| Host Isolation | ไม่ใช่หน้าที่หลัก | ขึ้นกับผลิตภัณฑ์ | มีได้เมื่อผลิตภัณฑ์และนโยบายรองรับ |

มัลแวร์ใหม่หรือมัลแวร์แบบ **Polymorphic** อาจไม่ตรงลายเซ็นเดิม สัญญาณเสริม เช่น การแก้ Registry สำคัญ การเขียนไฟล์เข้ารหัสจำนวนมาก หรือการฉีดโค้ดเข้าโพรเซสอื่น ช่วยตั้งสมมติฐานเมื่อเก็บข้อมูลได้ ไม่มีเทคนิคใดรับประกันตรวจพบภัยใหม่ทั้งหมด

Antivirus มักสแกนแบบ **Real-time** และอัปเดตข้อมูลตรวจจับอัตโนมัติ **Quarantine** จำกัดการทำงานของไฟล์ต้องสงสัย ส่วนการยืนยันความปลอดภัยของทั้งเครื่องต้องตรวจหลักฐานเพิ่มเติม

#### ตรวจ Process Tree และกิจกรรมเครือข่าย

<figure class="reading-figure" data-teaching-focus="d52-process-tree">
<svg id="d52-process-tree-svg" viewBox="0 0 280 162" width="540" height="312" role="img" aria-label="Explorer starts Word, Word starts PowerShell. PowerShell records an outbound connection as associated activity, not as a child process.">
<g fill="none" stroke="var(--accent, #2563eb)" stroke-width="1.6"><rect x="24" y="3" width="142" height="31" rx="5"/><rect x="24" y="57" width="142" height="31" rx="5"/><rect x="24" y="111" width="142" height="31" rx="5"/><path d="M95 34v23m-4-6 4 6 4-6 M95 88v23m-4-6 4 6 4-6"/><path d="M166 127h28" stroke-dasharray="4 3"/></g>
<g fill="currentColor" text-anchor="middle" font-size="14" font-weight="600"><text x="95" y="24">explorer.exe</text><text x="95" y="78">WINWORD.EXE</text><text x="95" y="132">powershell.exe</text><text x="235" y="123">Outbound</text><text x="235" y="143">connection</text></g>
</svg>
<figcaption>ลูกศรแสดง parent–child process เส้นประเชื่อมกิจกรรมเครือข่ายกับโพรเซสเจ้าของ</figcaption>
</figure>

เลือกหลักฐานจำลองเพื่อดู PID และคำถามที่ควรตรวจต่อ

<div data-teaching-focus="d52-edr" data-soc-explorer="edr">
<details class="re-self-check" name="d52-edr" open><summary>explorer.exe · PID 1092</summary><p>Parent ของ Word ในตัวอย่าง ตรวจว่าการเปิดเอกสารเกิดจาก Session ผู้ใช้ที่คาดไว้</p></details>
<details class="re-self-check" name="d52-edr"><summary>WINWORD.EXE · PID 4216</summary><p>Parent PID 1092 · เปิดเอกสาร และเป็น Parent ของ PowerShell ตรวจแหล่งเอกสารและความสัมพันธ์ระหว่างเหตุการณ์</p></details>
<details class="re-self-check" name="d52-edr"><summary>powershell.exe · PID 4804</summary><p>Parent PID 4216 · เริ่มโพรเซสหลังเปิดเอกสาร ความสัมพันธ์นี้ควรตรวจต่อ เทียบกับงานอัตโนมัติที่ได้รับอนุมัติ</p></details>
<details class="re-self-check" name="d52-edr"><summary>Outbound connection · กิจกรรมของ PID 4804</summary><pre class="re-raw-log"><code>2026-11-05T10:00:59Z host=ws-01 pid=4804 dst=203.0.113.44 dport=443 event=connection</code></pre><p>หลักฐานจำลองแบบ normalized · การเชื่อมต่อเป็นกิจกรรมของโพรเซส ตรวจปลายทางและเวลาเทียบกับการสร้างโพรเซส</p></details>
</div>

#### ทดลองแยกเครื่อง

<div data-teaching-focus="d52-isolation" data-soc-explorer="isolation">
<details class="re-self-check" name="d52-isolation" open><summary>Connected</summary><figure class="reading-figure" data-teaching-focus="d52-host-connected">
<svg id="d52-host-connected-svg" viewBox="0 0 280 135" width="540" height="260" role="img" aria-label="เครื่องต้องสงสัยเชื่อมต่อเครือข่ายเดียวกับ Peer และ Server">
<rect x="4" y="8" width="118" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="63" y="29" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">WS-01</text><rect x="158" y="8" width="118" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="217" y="29" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Management</text><line x1="122" y1="24" x2="158" y2="24" stroke="var(--accent, #2563eb)" stroke-width="2" /><line x1="63" y1="40" x2="63" y2="68" stroke="var(--accent, #2563eb)" stroke-width="2" /><line x1="63" y1="68" x2="218" y2="68" stroke="var(--accent, #2563eb)" stroke-width="2" /><line x1="218" y1="68" x2="218" y2="98" stroke="var(--accent, #2563eb)" stroke-width="2" /><rect x="3" y="98" width="120" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="63" y="119" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Peer hosts</text><rect x="157" y="98" width="120" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="217" y="119" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Internal server</text><line x1="63" y1="68" x2="63" y2="98" stroke="var(--accent, #2563eb)" stroke-width="2" />
</svg>
<figcaption>เครื่องต้องสงสัยเชื่อมต่อเครือข่ายเดียวกับ Peer และ Server</figcaption>
</figure></details>
<details class="re-self-check" name="d52-isolation"><summary>Isolated</summary><figure class="reading-figure" data-teaching-focus="d52-host-isolated">
<svg id="d52-host-isolated-svg" viewBox="0 0 280 135" width="540" height="260" role="img" aria-label="เครื่องต้องสงสัยถูกตัดจาก Peer และ Server แต่มีช่องทางจัดการที่อนุญาต">
<rect x="4" y="8" width="118" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="63" y="29" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">WS-01</text><rect x="158" y="8" width="118" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="217" y="29" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Management</text><line x1="122" y1="24" x2="158" y2="24" stroke="var(--accent, #2563eb)" stroke-width="2" stroke-dasharray="4 3" /><line x1="63" y1="40" x2="63" y2="68" stroke="var(--accent, #2563eb)" stroke-width="2" stroke-dasharray="4 3" /><path d="M54 59l18 18m0-18L54 77" stroke="var(--accent, #2563eb)" stroke-width="2" /><line x1="218" y1="68" x2="218" y2="98" stroke="var(--accent, #2563eb)" stroke-width="2" /><rect x="3" y="98" width="120" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="63" y="119" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Peer hosts</text><rect x="157" y="98" width="120" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="217" y="119" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Internal server</text><line x1="63" y1="88" x2="63" y2="98" stroke="var(--accent, #2563eb)" stroke-width="2" /><line x1="63" y1="88" x2="218" y2="88" stroke="var(--accent, #2563eb)" stroke-width="2" />
</svg>
<figcaption>เครื่องต้องสงสัยถูกตัดจาก Peer และ Server แต่มีช่องทางจัดการที่อนุญาต</figcaption>
</figure></details>
</div>

การแยกเครื่องจำกัดการสื่อสารเพื่อควบคุมการแพร่กระจายตามความสามารถที่มี บางระบบยังอนุญาตให้ติดต่อ EDR Management หรือช่องทางที่ระบุไว้ ต้องตรวจผลกระทบต่อธุรกิจ สิทธิ์อนุมัติ และแผนกลับมาเชื่อมต่อ การโต้ตอบนี้ใช้ภาพและข้อมูลจำลอง

<h3 id="topic-5-2-dlp-controls">5.2.4 Data Loss Prevention (DLP) Across Environments</h3>

**Data Loss Prevention (DLP)** ตรวจข้อมูลอ่อนไหว เช่น ข้อมูลส่วนบุคคล (PII) ข้อมูลการเงิน ข้อมูลลูกค้า และทรัพย์สินทางปัญญา ระบุสถานะและตำแหน่งที่ต้องบังคับใช้ เช่น ข้อมูลในฐานข้อมูล (Data at Rest) เอกสารแนบที่กำลังส่ง (Data in Motion) หรือข้อมูลขณะคัดลอกไป USB (Data in Use บนเครื่องก่อนเขียนลงสื่อ)

<figure class="reading-figure" data-teaching-focus="d52-dlp-architecture">
<svg id="d52-dlp-architecture-svg" viewBox="0 0 280 140" width="540" height="270" role="img" aria-label="Endpoint DLP คุมที่อุปกรณ์, Network DLP ที่ Gateway, Cloud DLP ที่บริการคลาวด์ แต่ละตำแหน่งทำงานได้คู่ขนาน">
<rect x="8" y="9" width="126" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="71" y="30" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Endpoint</text><text x="205" y="30" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">USB / Print</text><rect x="8" y="56" width="126" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="71" y="77" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Network gateway</text><text x="205" y="77" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Email / Web</text><rect x="8" y="103" width="126" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="71" y="124" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Cloud service</text><text x="205" y="124" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">File sharing</text>
</svg>
<figcaption>Endpoint DLP คุมที่อุปกรณ์, Network DLP ที่ Gateway, Cloud DLP ที่บริการคลาวด์ แต่ละตำแหน่งทำงานได้คู่ขนาน</figcaption>
</figure>

- **Endpoint DLP** ตรวจการคัดลอกไป USB/สื่อภายนอก การใช้ Clipboard การพิมพ์ และการโอนไฟล์บนเครื่อง
- **Network DLP** ตรวจขาออก เช่น SMTP, HTTP/HTTPS และ FTP ในจุดที่มองเห็นข้อมูล อาจใช้แพทเทิร์น เช่น เลขบัตรประชาชนหรือเลขบัตรชำระเงิน 16 หลักร่วมกับบริบท สำหรับ HTTPS ต้องมีจุดมองเห็นที่ได้รับอนุญาต เช่น integration ที่ปลายทาง/แอป หรือการถอดรหัสตามนโยบาย
- **Cloud DLP** ตรวจไฟล์และสิทธิ์แชร์ใน Cloud Storage และ SaaS เช่น Google Drive, OneDrive หรือ Amazon S3 ควบคุม Public Sharing ตามการเชื่อมต่อและสิทธิ์ที่ให้ไว้

#### ซ้อมเลือกจุดบังคับใช้ DLP

<div data-teaching-focus="d52-dlp" data-soc-explorer="dlp">
<details class="re-self-check" name="d52-dlp" open><summary>คัดลอกข้อมูลลูกค้าไป USB</summary><p><strong>Endpoint DLP</strong> · บังคับที่เครื่องผู้ใช้ เมื่อไฟล์เข้าข่ายข้อมูลลูกค้า ให้บล็อกการเขียนลง USB และบันทึกเหตุ</p></details>
<details class="re-self-check" name="d52-dlp"><summary>ส่งข้อมูลอ่อนไหวทางอีเมล</summary><p><strong>Network DLP</strong> · Email Gateway ที่มีสิทธิ์เห็นเนื้อหาพบ Spreadsheet ข้อมูลบัตรชำระเงินแนบไปยังอีเมลส่วนตัว จึงกักไว้ให้เจ้าหน้าที่ตรวจ หรือบล็อกตามนโยบาย</p></details>
<details class="re-self-check" name="d52-dlp"><summary>เปิดแชร์ไฟล์ Cloud เป็น Public</summary><p><strong>Cloud DLP</strong> · บังคับที่บริการ SaaS หรือ Cloud Storage ยกเลิก Public Sharing และแจ้งเจ้าของไฟล์เพื่อกำหนดสิทธิ์ใหม่</p></details>
</div>

นโยบายอาจเลือก **Audit, Alert, Block, Quarantine, Restrict Sharing** หรือ **Require Approval** หลายจุดใช้ร่วมกันได้ เช่น อีเมลอาจถูกตรวจทั้งที่เครื่องผู้ส่งและที่ Email Gateway

<h3 id="topic-5-2-snmp-traps-network-monitoring">5.2.5 Network Monitoring &amp; Protocol Traps</h3>

**Simple Network Management Protocol (SNMP)** ใช้บริหารและเฝ้าดูสวิตช์ เราเตอร์ ไฟร์วอลล์ และเซิร์ฟเวอร์ วิธีจำคือสังเกตว่าใครส่งข้อความแรก และปลายทางใดรับข้อความนั้น

<div data-teaching-focus="d52-snmp" data-soc-explorer="snmp">
<details class="re-self-check" name="d52-snmp" open><summary>Polling</summary><figure class="reading-figure" data-teaching-focus="d52-snmp-polling">
<svg id="d52-snmp-polling-svg" viewBox="0 0 280 121" width="540" height="233" role="img" aria-label="Manager ส่งคำขอไปที่ UDP 161 ของอุปกรณ์และอุปกรณ์ส่งคำตอบกลับ">
<rect x="2" y="6" width="118" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="61" y="27" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Manager</text><rect x="150" y="6" width="128" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="214" y="27" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Device / Agent</text><text x="140" y="62" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Request → UDP 161</text><line x1="61" y1="71" x2="214" y2="71" stroke="var(--accent, #2563eb)" stroke-width="1.6" /><polygon points="214,71 208,74 208,68" fill="var(--accent, #2563eb)" /><text x="140" y="100" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Response</text><line x1="214" y1="109" x2="61" y2="109" stroke="var(--accent, #2563eb)" stroke-width="1.6" /><polygon points="61,109 67,106 67,112" fill="var(--accent, #2563eb)" />
</svg>
<figcaption>Manager ส่งคำขอไปที่ UDP 161 ของอุปกรณ์และอุปกรณ์ส่งคำตอบกลับ</figcaption>
</figure><p>Manager เริ่มตามรอบ เช่น ทุก 5 นาที เพื่ออ่านสถานะหรือค่าตัวนับ</p></details>
<details class="re-self-check" name="d52-snmp"><summary>SNMP Trap</summary><figure class="reading-figure" data-teaching-focus="d52-snmp-trap">
<svg id="d52-snmp-trap-svg" viewBox="0 0 280 85" width="540" height="164" role="img" aria-label="อุปกรณ์ส่ง Trap ไปยัง Manager ที่พอร์ต UDP 162">
<rect x="2" y="6" width="118" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="61" y="27" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Manager</text><rect x="150" y="6" width="128" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="214" y="27" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Device / Agent</text><text x="140" y="62" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">Trap → UDP 162 ที่ Manager</text><line x1="214" y1="72" x2="61" y2="72" stroke="var(--accent, #2563eb)" stroke-width="1.6" /><polygon points="61,72 67,69 67,75" fill="var(--accent, #2563eb)" />
</svg>
<figcaption>อุปกรณ์ส่ง Trap ไปยัง Manager ที่พอร์ต UDP 162</figcaption>
</figure><p>อุปกรณ์ส่งโดยไม่ต้องรอคำขอ เช่น Link Down อุณหภูมิหรือการใช้ CPU สูง อุปกรณ์ขัดข้อง หรือเหตุยืนยันตัวตนล้มเหลวที่ตั้งให้แจ้ง ข้อความ UDP อาจสูญหายได้ จึงใช้ร่วมกับการตรวจสถานะตามรอบ</p></details>
</div>

<div class="d52-snmp-levels" role="group" aria-label="SNMP versions and security levels">

| Version / Level | การยืนยันและการรักษาความลับ |
| --- | --- |
| SNMPv1 | ใช้ Community string · ไม่เข้ารหัส |
| SNMPv2c | ใช้ Community string · ไม่เข้ารหัส |
| SNMPv3 `noAuthNoPriv` | ไม่ยืนยันข้อความ · ไม่เข้ารหัส |
| SNMPv3 `authNoPriv` | ยืนยันข้อความและตรวจความสมบูรณ์ · ไม่เข้ารหัส |
| SNMPv3 `authPriv` | ยืนยันข้อความ · เข้ารหัสข้อมูลส่วนที่ป้องกันได้ |

</div>

Community string ใช้ร่วมกันเพื่อกำกับการเข้าถึงใน v1/v2c และเดินทางโดยไม่มีการเข้ารหัสในตัวโปรโตคอล สำหรับ SNMPv3 แบบ User-based Security Model เลือก `authPriv` เมื่อรองรับ ใช้อัลกอริทึมและสิทธิ์ที่เหมาะกับนโยบาย [IETF RFC 3417 – Transport mappings](https://datatracker.ietf.org/doc/html/rfc3417) · [IETF RFC 3414 – USM](https://datatracker.ietf.org/doc/html/rfc3414)

<h3 id="topic-5-2-alert-triage-prioritization">5.2.6 Alert Triage &amp; Risk Matrix Prioritization</h3>

**Triage** คือการตรวจสอบเบื้องต้นว่าควรสนใจสัญญาณใดก่อน แยกสิ่งที่ระบบเห็นจากข้อสรุปที่ต้องอาศัยหลักฐาน

เริ่มจากตรวจแหล่ง Alert และความครบของข้อมูล ตรวจบัญชีและทรัพย์สินที่เกี่ยวข้อง ประเมินขอบเขตและผลกระทบ แล้วพิจารณาว่าต้องเก็บหลักฐานใดก่อนยกระดับให้ทีม Incident Response

| สถานะ | กรณีเดียวกันในงาน SOC |
| --- | --- |
| **Event** · สิ่งที่สังเกตหรือบันทึกได้ | ผู้ใช้เข้าสู่ระบบตามปกติ เช่นเดียวกับการสร้างไฟล์หรือส่งคำขอ DNS ที่อาจเป็นกิจกรรมปกติ |
| **Alert** · สัญญาณให้ตรวจ | ระบบพบการเข้าสู่ระบบจากกรุงเทพฯ และต่างประเทศห่างกันน้อยผิดปกติ |
| **Incident** · เหตุที่กระทบหรือคุกคามความมั่นคงปลอดภัย | ตรวจยืนยันว่าผู้ไม่ได้รับอนุญาตเข้าถึงและดาวน์โหลดข้อมูลลูกค้า จึงใช้ Incident Response ตามแผน |

Event และ Alert ส่วนหนึ่งเป็นกิจกรรมปกติ ขณะที่ Incident อาจเริ่มจากการตรวจด้วยคนหรือรายงานภายนอกโดยไม่มี Alert ประเมินผลต่อ Confidentiality, Integrity และ Availability เมื่อต้องตัดสินใจเปิดกระบวนการรับมือ

#### ติดตามสมมติฐานบัญชีถูกยึด

| สิ่งที่สังเกต | สิ่งที่ควรตรวจ |
| --- | --- |
| Login ล้มเหลว 20 ครั้งใน 3 นาที | มีบัญชีใดบ้าง ต้นทางเดียวกันจริงหรือไม่ เป็นการพิมพ์ผิดหรือบริการตั้งค่าไว้ผิดได้หรือไม่ |
| มี Login สำเร็จครั้งถัดมา | ตรวจ Session, MFA และบริบทเวลาของบัญชี การสำเร็จยังไม่ยืนยันว่ารหัสผ่านถูกขโมย |
| PowerShell ขอสิทธิ์ระดับ Administrator | ตรวจผลอนุมัติ สิทธิ์ที่ได้รับ และงานดูแลระบบที่อธิบายได้ |
| เข้าถึงโฟลเดอร์การเงิน | ตรวจ Access Log ว่าเปิดหรืออ่านอะไร สิทธิ์เดิมรองรับหรือไม่ มีหลักฐานส่งข้อมูลออกหรือไม่ |
| SIEM สร้าง Potential Account Compromise | รวมหลักฐานเพื่อรับรองหรือหักล้างสมมติฐาน จัดความเร่งด่วน แล้วพิจารณาเปิด Incident |

#### ตรวจผลการตรวจจับ 4 แบบ

<div data-soc-explorer="confusion"><table><thead><tr><th scope="col">ผลตรวจ</th><th scope="col">มีภัยจริง</th><th scope="col">กิจกรรมปกติ</th></tr></thead><tbody><tr><th scope="row">มี Alert</th><td><details class="re-self-check" name="d52-confusion"><summary>True Positive</summary><p><strong>แจ้งเตือนและพบภัยจริง</strong> · ตรวจว่ากิจกรรมไฟล์ผิดนโยบายเป็นมัลแวร์จริง จึงเริ่มรับมือและเก็บหลักฐาน</p></details></td><td><details class="re-self-check" name="d52-confusion"><summary>False Positive</summary><p><strong>แจ้งเตือนแต่กิจกรรมปกติ</strong> · สคริปต์ทำรายงานที่อนุมัติไว้ถูกแจ้งเป็นมัลแวร์ งานตรวจเพิ่มและเกิด Alert Fatigue ได้เมื่อมีจำนวนมาก</p></details></td></tr>
<tr><th scope="row">ไม่มี Alert</th><td><details class="re-self-check" name="d52-confusion"><summary>False Negative</summary><p><strong>ไม่มีสัญญาณทั้งที่เป็นภัย</strong> · มัลแวร์ทำงานโดยไม่มี Alert ภัยอาจดำเนินต่อจนพบจากทางอื่น ความรุนแรงยังขึ้นกับผลกระทบ</p></details></td><td><details class="re-self-check" name="d52-confusion"><summary>True Negative</summary><p><strong>ไม่มีสัญญาณและกิจกรรมปกติ</strong> · การเปิดแอปตามปกติไม่สร้าง Alert ทีมไม่ต้องตรวจรายการนี้</p></details></td></tr></tbody></table></div>

#### จัดลำดับด้วยผลกระทบและความเร่งด่วน

เมทริกซ์นี้แสดงตัวอย่างนโยบาย SOC โดย **Business Impact** คือสิ่งที่ธุรกิจเสียหาย ส่วน **Urgency** คือเวลาที่มีให้ลงมือ สองมิตินี้ใช้กำหนดลำดับตอบสนอง ส่วน Risk Matrix แบบ Likelihood × Impact ประเมินระดับความเสี่ยงด้วยอีกคำถามหนึ่ง

<div class="re-interactive" data-re-interactive="soc-priority-matrix"></div>

พิจารณา **Severity, Detection Confidence, Likelihood, Asset Exposure, Asset Criticality, Business Impact** ร่วมกับบัญชีที่เกี่ยวข้อง หลักฐานว่ากำลังเกิดการโจมตี และนโยบาย สัญญาณล็อกอินบน Production Domain Controller ควรตรวจเร็ว ระดับ P1 ต้องมีหลักฐานและผลกระทบตามเกณฑ์ ส่วนการสแกนพอร์ตบน Lab ที่ไม่มีข้อมูลจริงอาจได้ P4 หรือ P5 เช่นเดียวกับมัลแวร์บนเครื่องทดสอบที่อาจเร่งด่วนน้อยกว่า Ransomware บน Production Database เกณฑ์ P1–P5 เป็นตัวอย่างเฉพาะองค์กร

#### หกสัญญาณที่ SOC ควรตรวจอย่างไร

<div data-teaching-focus="d52-use-cases" data-soc-explorer="use-cases">
<details class="re-self-check" name="d52-use-cases" open><summary>Multiple Failed Logins</summary><p>ความล้มเหลวซ้ำอาจเกิดจากการเดารหัสหรือ Password Spraying ดูบัญชี เวลา และแหล่ง 4625 แยกผู้ใช้พิมพ์ผิดกับบริการที่ใช้รหัสเดิม</p></details>
<details class="re-self-check" name="d52-use-cases"><summary>Impossible Travel</summary><p>กรุงเทพฯ กับลอนดอนห่างกัน 30 นาที ตรวจ Session, IP, บัญชีและเวลาเทียบระบบยืนยันตัวตน Corporate VPN อาจทำให้ตำแหน่งดูไกลกว่าจริง</p></details>
<details class="re-self-check" name="d52-use-cases"><summary>Privilege Abuse</summary><p>บัญชีทั่วไปเริ่มงานผู้ดูแลโดยไม่ได้รับอนุญาต หรือเปลี่ยนสิทธิ์โดยไม่พบ Change Request ตรวจ Audit Log ว่าการกระทำเกิดจริง ใครอนุมัติ และมีงานฉุกเฉินที่บันทึกแยกไว้หรือไม่</p></details>
<details class="re-self-check" name="d52-use-cases"><summary>Data Exfiltration</summary><p>ข้อมูลขาออกพุ่งนอกเวลางานไป IP ที่ไม่คุ้น ตรวจปริมาณ ทิศทาง เครื่องต้นทาง และชนิดข้อมูล เทียบการสำรองหรือซิงก์ที่อนุมัติ</p></details>
<details class="re-self-check" name="d52-use-cases"><summary>Suspicious PowerShell</summary><p>พบ Script แบบ Encoded หรือการดาวน์โหลดที่ผิดบริบท ตรวจ Parent Process, Session, Script logging และบันทึกงาน Remote Management อาจชอบด้วยนโยบาย</p></details>
<details class="re-self-check" name="d52-use-cases"><summary>Malware Outbreak</summary><p>หลาย Host รายงาน Hash เดียวกัน เทียบเวลาและผล EDR ว่าไฟล์ถูกรันหรือถูกกักหรือไม่ โปรแกรมที่องค์กรแจกจ่ายอาจเป็นสาเหตุร่วม</p></details>
</div>

<h3 id="topic-5-2-threat-actors-motivations">5.2.7 Threat Actors &amp; Motivations</h3>

ใช้แรงจูงใจ สิทธิ์เข้าถึง และรูปแบบเป้าหมายช่วยตั้งสมมติฐานของ **Threat Actor** ผลกระทบเพียงอย่างเดียวบอกประเภทผู้โจมตีไม่ได้

| กลุ่ม | แรงจูงใจและทรัพยากร | เป้าหมายและตัวอย่างกิจกรรม |
| --- | --- | --- |
| **Nation-State** | ผลประโยชน์ภูมิรัฐศาสตร์ จารกรรม หรือวินาศกรรม บางกลุ่มมีทุน เครื่องมือ และผู้เชี่ยวชาญสำหรับงานระยะยาว | รัฐบาล กองทัพ และโครงสร้างพื้นฐานสำคัญ |
| **Cybercriminals** | ผลประโยชน์ทางการเงิน มีตั้งแต่ผู้กระทำรายย่อยถึงเครือข่ายจัดตั้ง | ธนาคาร ธุรกิจ โรงพยาบาล เช่น Ransomware ขโมยข้อมูลบัตรเพื่อขาย และ Business Email Compromise (BEC) |
| **Hacktivists** | อุดมการณ์ทางการเมือง สังคม ศาสนา หรือสิ่งแวดล้อม ความสามารถและการรวมตัวแตกต่างกัน | องค์กรหรือหน่วยงานรัฐที่เป็นเป้าเชิงสัญลักษณ์ เช่น Website Defacement และ DDoS |
| **Insiders** | พนักงาน คู่ค้า หรือผู้รับเหมาที่มีสิทธิ์และรู้ระบบจริง | ทรัพย์สินทางปัญญาหรือข้อมูลลูกค้า ผู้มีเจตนาร้ายอาจขโมยเพื่อขายหรือทำลายเพราะความแค้นหรืออุดมการณ์ ส่วนกรณีไม่เจตนาอาจหลงกดลิงก์ Phishing หรือตั้งค่าแชร์ผิด |
| **Script Kiddies** | ลองของ เรียกร้องความสนใจ หรืออวดเพื่อน มักพึ่งเครื่องมือสำเร็จรูป | ระบบเปิดสู่สาธารณะที่มีจุดอ่อนชัดเจน เป้าหมายอาจถูกเลือกแบบไม่เจาะจง |

<strong>Advanced Persistent Threat (APT)</strong> อธิบายภัยที่มีทรัพยากรและความต่อเนื่องเพื่อไปให้ถึงเป้าหมาย ส่วน <strong>Nation-State</strong> อธิบายความเกี่ยวข้องกับรัฐ กิจกรรมครั้งเดียวหรือการใช้เครื่องมือชนิดหนึ่งยังไม่เพียงพอสำหรับการระบุผู้กระทำ

แหล่งเรียนบางชุดยกกลุ่มหัวรุนแรงเป็นอีกตัวอย่างของผู้ก่อภัยที่อาจมุ่งสร้างความเสียหาย ความหวาดกลัว หรือผลทางอุดมการณ์ ต้องตรวจหลักฐานก่อนระบุแรงจูงใจหรือกลุ่มในเหตุจริง

<h3 id="topic-5-2-cti-iocs-pyramid">5.2.8 Cyber Threat Intelligence (CTI) &amp; Indicators of Compromise</h3>

<strong>CTI</strong> คือข้อมูลภัยที่ผ่านการประเมินและมีบริบทพอจะใช้ตัดสินใจ IP หนึ่งค่าให้สิ่งที่จะค้นหา เมื่อรู้ที่มา ช่วงเวลา ความเชื่อมั่น และความเกี่ยวข้องกับทรัพย์สินขององค์กร จึงเลือกได้ว่าจะเฝ้าดู ตรวจย้อนหลัง หรือขอให้ทีมประเมินมาตรการ

<figure class="reading-figure" data-teaching-focus="d52-cti-flow">
<svg id="d52-cti-flow-svg" viewBox="0 0 280 199" width="540" height="384" role="img" aria-label="ตัวอย่าง 203.0.113.44 ผ่านการประเมินแหล่ง เวลา และความเกี่ยวข้อง ก่อนนำไปตัดสินใจค้นบันทึกย้อนหลัง">
<rect x="52" y="5" width="176" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="140" y="26" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">203.0.113.44 · Raw IP</text><rect x="52" y="58" width="176" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="140" y="79" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">เวลา · แหล่ง · ความมั่นใจ</text><line x1="140" y1="37" x2="140" y2="57" stroke="var(--accent, #2563eb)" stroke-width="1.6" /><polygon points="140,57 137,51 143,51" fill="var(--accent, #2563eb)" /><rect x="52" y="111" width="176" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="140" y="132" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">IOC เชื่อมกับบริบทองค์กร</text><line x1="140" y1="90" x2="140" y2="110" stroke="var(--accent, #2563eb)" stroke-width="1.6" /><polygon points="140,110 137,104 143,104" fill="var(--accent, #2563eb)" /><rect x="52" y="164" width="176" height="32" rx="6" fill="none" stroke="var(--accent, #2563eb)" /><text x="140" y="185" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">ค้น Log ในช่วงที่เกี่ยวข้อง</text><line x1="140" y1="143" x2="140" y2="163" stroke="var(--accent, #2563eb)" stroke-width="1.6" /><polygon points="140,163 137,157 143,157" fill="var(--accent, #2563eb)" />
</svg>
<figcaption>ตัวอย่าง 203.0.113.44 ผ่านการประเมินแหล่ง เวลา และความเกี่ยวข้อง ก่อนนำไปตัดสินใจค้นบันทึกย้อนหลัง</figcaption>
</figure>

CTI ช่วยถามว่า **ใคร** อาจมุ่งเป้ามาที่เรา, **แคมเปญใด** เกี่ยวกับภาคธุรกิจ, **พฤติกรรมหรือเครื่องมืออะไร** ที่พบ, **ช่องโหว่ใด** ถูกใช้ในทางที่ผิด, **Indicator ใด** ควรเฝ้าดู และ **ควรปรับมาตรการอย่างไร** เช่น ปรับกฎ SIEM ให้ตรงกับบริบท

| ระดับในบทนี้ | ผู้ใช้และการตัดสินใจ |
| --- | --- |
| **Strategic** | CISO และคณะกรรมการใช้แนวโน้มกับผลกระทบต่อธุรกิจเพื่อกำหนดงบประมาณและนโยบาย |
| **Operational** | หัวหน้าทีมใช้ข้อมูลกลุ่มผู้โจมตี แคมเปญ และเป้าหมายเพื่อประเมินความพร้อมและประสานงาน |
| **Tactical** | ทีมปฏิบัติการใช้พฤติกรรม เทคนิค และสิ่งบ่งชี้เพื่อปรับการตรวจจับและตั้งคำถามในการสืบสวน |

บางแนวทางแยก **Technical Intelligence** เป็นระดับที่สี่สำหรับ Indicator ที่เครื่องมือใช้ได้ เช่น IP และ Hash ตารางนี้ใช้การแบ่งสามระดับของต้นฉบับ [MITRE SOC Guide – สามระดับ](https://www.mitre.org/sites/default/files/2022-04/11-strategies-of-a-world-class-cybersecurity-operations-center.pdf#page=176) · [ENISA Threat Landscape – สี่ระดับ](https://www.enisa.europa.eu/sites/default/files/publications/WP2018%20O.1.2.1%20-%20ENISA%20Threat%20Landscape%202018.pdf#page=19)

#### สำรวจ Indicators of Compromise (IOCs)

IOC เป็นร่องรอยที่ช่วยตั้งสมมติฐานว่ามีกิจกรรมอันตรายหรือการบุกรุก หลักฐานแต่ละชนิดมีขอบเขตที่ใช้ยืนยันต่างกัน [NIST SP 800-150 – Cyber Threat Information Sharing](https://csrc.nist.gov/pubs/sp/800/150/final)

<div data-teaching-focus="d52-ioc" data-soc-explorer="ioc">
<details class="re-self-check" name="d52-ioc" open><summary>IP Address</summary><pre class="re-raw-log"><code>203.0.113.44</code></pre><p>ดู Network Flow, Firewall และ Proxy ว่า Host ใดติดต่อที่อยู่ของ C2 ที่รายงาน ตรวจช่วงเวลาและผู้ใช้ IP ร่วม</p></details>
<details class="re-self-check" name="d52-ioc"><summary>Domain Name</summary><pre class="re-raw-log"><code>redirect.example.test</code></pre><p>ดู DNS และ Proxy คำขอค้นชื่ออาจมาจากเครื่องมือสแกนหรือใช้งานร่วม ควรตรวจคำตอบ DNS และการเชื่อมต่อจริง</p></details>
<details class="re-self-check" name="d52-ioc"><summary>URL</summary><pre class="re-raw-log"><code>https://redirect.example.test/notice</code></pre><p>ดูรายการ URL ใน Email Gateway หรือ Proxy ที่มองเห็น Path เพื่อระบุหน้าที่เกี่ยวข้องกับ Phishing หรือไฟล์ต้องสงสัย การอยู่ในอีเมลไม่ได้แปลว่าเปิด</p></details>
<details class="re-self-check" name="d52-ioc"><summary>File Hash</summary><pre class="re-raw-log"><code>2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824</code></pre><p>SHA-256 ของ hello สำหรับการฝึก ใช้ EDR หรือคลังไฟล์ยืนยันว่า Bytes ตรงกับตัวอ้างอิง ไฟล์ถูกแก้จะเปลี่ยนค่า ระบบเดิมอาจพบ MD5 แต่ไม่เหมาะใช้ยืนยันความสมบูรณ์ในงานที่ต้องทนการชนกัน ส่วน Hash ที่ตรงบอกเพียงไฟล์ที่พบ ยังต้องตรวจว่ารันจริงหรือไม่</p></details>
<details class="re-self-check" name="d52-ioc"><summary>Registry Modification</summary><pre class="re-raw-log"><code>HKCU\Software\ExampleTraining\DemoFlag</code></pre><p>ตัวอย่างคีย์ที่ไม่มีผลต่อการเริ่มระบบ ใช้ Endpoint Audit ดูผู้แก้ เวลา และโปรแกรมที่แก้ การแก้ตำแหน่งที่เกี่ยวกับ Auto-start ในเหตุจริงอาจบ่งชี้ Persistence หรือมาจากการอัปเดตที่ได้รับอนุมัติ</p></details>
</div>

<strong>กรณี Threat Hunting</strong> ฟีดรายงาน IP ที่เคยเกี่ยวกับการโจมตีสถาบันการเงิน SOC ค้นประวัติ SIEM ย้อนหลัง 30 วัน พบสองเครื่องเคยเชื่อมต่อในสัปดาห์ก่อน จากนั้นตรวจเวลาที่ Indicator มีผล ผู้ใช้ IP ในช่วงนั้น บริการที่เข้าถึง กระบวนการบนเครื่อง และความเชื่อมั่นของแหล่ง ก่อนส่งหลักฐานให้ทีม IR พิจารณาตรวจพิสูจน์ IP แบบ Dynamic, Cloud และ CDN อาจมีผู้ใช้หลายรายหรือเปลี่ยนผู้ครอบครอง

#### Pyramid of Pain

David J. Bianco ใช้ภาพพีระมิดอธิบาย **ต้นทุนที่อาจเพิ่มแก่ผู้โจมตีเมื่อผู้ป้องกันตรวจจับหรือขัดขวางสิ่งนั้นได้** ระดับเป็นการเปรียบเทียบเชิงแนวคิด ใช้ประเมินการปรับตัวของผู้โจมตี ไม่ใช่ระดับความรุนแรงของ IOC หรือลำดับโจมตี [Pyramid of Pain ฉบับต้นทาง](https://detect-respond.blogspot.com/2013/03/the-pyramid-of-pain.html)

<figure class="reading-figure" data-teaching-focus="d52-pyramid">
<svg id="d52-pyramid-svg" viewBox="0 0 280 163" width="540" height="314" role="img" aria-label="Pyramid of Pain แบ่งหกชั้นจากฐาน Hash Values ขึ้นไปถึงพฤติกรรม TTPs">
<polygon points="140,8 140,8 161,33 119,33" fill="var(--accent, #2563eb)" fill-opacity="0.57" stroke="var(--accent, #2563eb)" /><text x="140" y="28" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">6</text><polygon points="119,33 161,33 182,58 98,58" fill="var(--accent, #2563eb)" fill-opacity="0.48" stroke="var(--accent, #2563eb)" /><text x="140" y="53" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">5</text><polygon points="98,58 182,58 203,83 77,83" fill="var(--accent, #2563eb)" fill-opacity="0.39" stroke="var(--accent, #2563eb)" /><text x="140" y="78" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">4</text><polygon points="77,83 203,83 224,108 56,108" fill="var(--accent, #2563eb)" fill-opacity="0.3" stroke="var(--accent, #2563eb)" /><text x="140" y="103" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">3</text><polygon points="56,108 224,108 245,133 35,133" fill="var(--accent, #2563eb)" fill-opacity="0.21" stroke="var(--accent, #2563eb)" /><text x="140" y="128" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">2</text><polygon points="35,133 245,133 266,158 14,158" fill="var(--accent, #2563eb)" fill-opacity="0.12" stroke="var(--accent, #2563eb)" /><text x="140" y="153" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">1</text>
</svg>
<figcaption>6 อยู่ยอดพีระมิด · 1 อยู่ฐาน เลือกแต่ละระดับด้านล่างเพื่ออ่านความหมาย</figcaption>
</figure>

<div data-teaching-focus="d52-pyramid" data-soc-explorer="pyramid">
<details class="re-self-check" name="d52-pyramid" open><summary>1 · Hash Values</summary><p>ต่ำที่สุดในแบบจำลอง · ไฟล์เปลี่ยนเพียงบิตเดียว ค่า Hash ก็เปลี่ยน</p></details>
<details class="re-self-check" name="d52-pyramid"><summary>2 · IP Addresses</summary><p>ต่ำ · ที่อยู่หรือ Proxy อาจเปลี่ยนได้และมีคนใช้ร่วม</p></details>
<details class="re-self-check" name="d52-pyramid"><summary>3 · Domain Names</summary><p>ต่ำถึงปานกลาง · ผู้โจมตีต้องเปลี่ยนชื่อที่อ้างถึงหรือจดชื่อใหม่</p></details>
<details class="re-self-check" name="d52-pyramid"><summary>4 · Network / Host Artifacts</summary><p>ปานกลาง · เปลี่ยนร่องรอย เช่น ลักษณะ Traffic หรือรูปแบบไฟล์บน Host</p></details>
<details class="re-self-check" name="d52-pyramid"><summary>5 · Tools</summary><p>สูง · ต้องเปลี่ยนหรือดัดแปลงเครื่องมือ เช่น เมื่อองค์กรตรวจพบร่องรอย Mimikatz หรือ Cobalt Strike</p></details>
<details class="re-self-check" name="d52-pyramid"><summary>6 · Tactics, Techniques and Procedures</summary><p>สูงสุดในแบบจำลอง · หากตรวจพฤติกรรมได้แม้เปลี่ยนเครื่องมือ ผู้โจมตีต้องปรับวิธีทำงาน</p></details>
</div>

<h3 id="topic-5-2-mitre-attack-framework">5.2.9 MITRE ATT&amp;CK Framework: TTPs</h3>

**MITRE ATT&CK (Adversarial Tactics, Techniques, and Common Knowledge)** เป็นฐานความรู้พฤติกรรมที่สังเกตจากเหตุจริง ทีมใช้ภาษากลางนี้จัดระเบียบข่าวกรอง เชื่อมหลักฐานเพื่อสืบสวน หาช่องว่างในการตรวจจับ และเลือกปรับมาตรการ ส่วน SIEM ทำหน้าที่รับและวิเคราะห์ Telemetry ขององค์กร

| ระดับ | คำถามที่ใช้แยก |
| --- | --- |
| **Tactic** | WHY · ผู้โจมตีพยายามบรรลุเป้าหมายใด |
| **Technique** | HOW · ใช้วิธีใดเพื่อไปถึงเป้าหมายนั้น |
| **Sub-technique** | วิธีเฉพาะแบบใดภายใน Technique |
| **Procedure** | มีหลักฐานว่าลงมือทำอย่างไรในกรณีที่สังเกต |

ตัวอย่างเป้าหมาย ได้แก่ **Initial Access** เพื่อเข้าถึงครั้งแรก, **Execution** เพื่อรันโค้ด, **Persistence** เพื่อรักษาการเข้าถึง, **Lateral Movement** เพื่อขยายไปยังระบบอื่น และ **Exfiltration** เพื่อนำข้อมูลออก Tactic ไม่มีลำดับตายตัว Technique เดียวอาจอยู่ใต้หลาย Tactics แบบฝึกนี้เลือกหนึ่งความสัมพันธ์เพื่อให้เทียบระดับได้ง่าย

ตัวอย่างเพิ่มเติมคือ **Privilege Escalation** เพื่อเพิ่มสิทธิ์ และ **Credential Access** เพื่อเข้าถึงข้อมูลรับรอง เช่น เมื่อหลักฐานเข้ากับ Technique *OS Credential Dumping* เอกสารรุ่นก่อนใช้ชื่อ **Defense Evasion** ในหัวข้อการหลีกเลี่ยงการตรวจจับ ส่วน [Enterprise Tactics ปัจจุบันของ MITRE](https://attack.mitre.org/tactics/enterprise/) แยก **Stealth** (ปกปิดกิจกรรม) กับ **Defense Impairment** (ลดความสามารถของระบบป้องกันและเฝ้าระวัง)

#### ลองจับคู่หลักฐานกับ ATT&CK

<div data-teaching-focus="d52-attack" data-soc-explorer="attack">
<details class="re-self-check" name="d52-attack" open><summary>Initial Access · Phishing</summary><p><strong>Tactic</strong> · Initial Access</p><p><strong>Technique</strong> · <a href="https://attack.mitre.org/techniques/T1566/">Phishing (T1566)</a></p><p><strong>Sub-technique</strong> · <a href="https://attack.mitre.org/techniques/T1566/002/">Spearphishing Link (T1566.002)</a></p><p><strong>Procedure จำลอง</strong> · หลักฐานอีเมลจำลองแสดงข้อความที่มีลิงก์ไปยังหน้าเลียนแบบการลงชื่อเข้าใช้ ตรวจอีเมลและประวัติเปิดลิงก์</p></details>
<details class="re-self-check" name="d52-attack"><summary>Execution · PowerShell</summary><p><strong>Tactic</strong> · Execution</p><p><strong>Technique</strong> · <a href="https://attack.mitre.org/techniques/T1059/">Command and Scripting Interpreter (T1059)</a></p><p><strong>Sub-technique</strong> · <a href="https://attack.mitre.org/techniques/T1059/001/">PowerShell (T1059.001)</a></p><p><strong>Procedure จำลอง</strong> · บันทึกโพรเซสจำลองแสดงว่า Word เริ่ม PowerShell ตรวจ Script logging เพื่อยืนยันว่ามีงานอะไรถูกรันจริง</p></details>
<details class="re-self-check" name="d52-attack"><summary>Lateral Movement · Pass the Hash</summary><p><strong>Tactic</strong> · Lateral Movement</p><p><strong>Technique</strong> · <a href="https://attack.mitre.org/techniques/T1550/">Use Alternate Authentication Material (T1550)</a></p><p><strong>Sub-technique</strong> · <a href="https://attack.mitre.org/techniques/T1550/002/">Pass the Hash (T1550.002)</a></p><p><strong>Procedure จำลอง</strong> · การวิเคราะห์หลักฐานตัวอย่างพบการนำวัสดุยืนยันตัวตนแบบแฮชที่ถูกนำออกไปกลับมาใช้เพื่อเข้าถึงเครื่องอื่น ตรวจข้อสรุปกับหลักฐานยืนยันตัวตนและปลายทาง</p></details>
</div>

การจับคู่เป็นข้อเสนอจากหลักฐานที่มี ควรตรวจแหล่งและระดับความมั่นใจก่อนอ้าง Procedure หรือระบุกลุ่มผู้โจมตี กรณีที่แสดงเป็นเรื่องจำลองเพื่อฝึกจำแนกพฤติกรรม

#### ทบทวนการตัดสินใจจากหลักฐาน

<div data-reading-quiz="d52-security-operations-review" data-review-title="Security Operations Knowledge Check">
<div data-review-question="d52-logging" data-review-correct="choice-2">
<p lang="en" data-review-stem>A firewall records denied connections and stores the records. Nobody evaluates those events. <strong>Which capability is present?</strong></p>
<p lang="th" data-review-stem-th hidden>ไฟร์วอลล์บันทึกและจัดเก็บการเชื่อมต่อที่ถูกปฏิเสธ โดยไม่มีการประเมินเหตุการณ์เหล่านั้น <strong>มีความสามารถใดอยู่</strong></p>
<ol><li data-review-option="choice-1" data-review-option-th="การเฝ้าระวังอย่างเดียว">Monitoring only</li><li data-review-option="choice-2" data-review-option-th="การบันทึกอย่างเดียว">Logging only</li><li data-review-option="choice-3" data-review-option-th="การเชื่อมโยง">Correlation</li><li data-review-option="choice-4" data-review-option-th="การรับมือเหตุการณ์">Incident response</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Logging only</strong></p><p lang="th" data-review-explanation>การเก็บบันทึกเป็น Logging ส่วน Monitoring ต้องประเมินสิ่งที่สังเกตได้</p></details>
</div>
<div data-review-question="d52-correlation" data-review-correct="choice-3">
<p lang="en" data-review-stem>A collector already holds logs from five servers. The analyst wants to identify related failures across different accounts within five minutes. <strong>Which capability most directly helps?</strong></p>
<p lang="th" data-review-stem-th hidden>ตัวเก็บมี Log จากห้าเซิร์ฟเวอร์ นักวิเคราะห์ต้องการหาเหตุยืนยันตัวตนล้มเหลวที่สัมพันธ์กันข้ามบัญชีภายในห้านาที <strong>ความสามารถใดช่วยได้โดยตรงที่สุด</strong></p>
<ol><li data-review-option="choice-1" data-review-option-th="การเก็บถาวร">Archiving</li><li data-review-option="choice-2" data-review-option-th="การแยกฟิลด์">Parsing</li><li data-review-option="choice-3" data-review-option-th="การเชื่อมเหตุการณ์">Event correlation</li><li data-review-option="choice-4" data-review-option-th="การจัดทำรายงาน">Reporting</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Event correlation</strong></p><p lang="th" data-review-explanation>Correlation ใช้ฟิลด์ที่สังเกตได้เชื่อมหลายเหตุการณ์ การรวมไว้ที่เดียวช่วยให้เข้าถึงข้อมูล</p></details>
</div>
<div data-review-question="d52-agent" data-review-correct="choice-4">
<p lang="en" data-review-stem>Monitoring software collects interface counters through a switch’s built-in management service without adding software to the switch. <strong>Which approach best describes this deployment?</strong></p>
<p lang="th" data-review-stem-th hidden>ซอฟต์แวร์เฝ้าระวังอ่านค่าตัวนับผ่านบริการจัดการที่มีในสวิตช์โดยไม่ติดตั้งซอฟต์แวร์บนสวิตช์เพิ่ม <strong>แนวทางใดตรงกับการติดตั้งนี้ที่สุด</strong></p>
<ol><li data-review-option="choice-1" data-review-option-th="การเฝ้าระวังแบบมี Agent">Agent-based monitoring</li><li data-review-option="choice-2" data-review-option-th="การแยกเครื่อง">Host isolation</li><li data-review-option="choice-3" data-review-option-th="การตรวจด้วยคน">Manual review</li><li data-review-option="choice-4" data-review-option-th="การเฝ้าระวังแบบ Agentless">Agentless monitoring</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Agentless monitoring</strong></p><p lang="th" data-review-explanation>ระบบเก็บไม่ต้องติดตั้ง Agent เพิ่ม อุปกรณ์ยังมีบริการจัดการในตัวได้</p></details>
</div>
<div data-review-question="d52-edr" data-review-correct="choice-1">
<p lang="en" data-review-stem>An analyst needs to reconstruct a process’s parent and its network activity before responding. <strong>Which is most directly useful?</strong></p>
<p lang="th" data-review-stem-th hidden>นักวิเคราะห์ต้องหาว่าโพรเซสเริ่มจากโพรเซสแม่ใดและติดต่อเครือข่ายอย่างไรก่อนตอบสนอง <strong>อะไรมีประโยชน์ตรงที่สุด</strong></p>
<ol><li data-review-option="choice-1" data-review-option-th="Telemetry เพื่อสืบสวนของ EDR">EDR investigation telemetry</li><li data-review-option="choice-2" data-review-option-th="การสแกนด้วยลายเซ็นอย่างเดียว">Signature-only scan</li><li data-review-option="choice-3" data-review-option-th="นโยบายแชร์บนคลาวด์">Cloud sharing policy</li><li data-review-option="choice-4" data-review-option-th="ค่าตัวนับอินเทอร์เฟซ">Interface counters</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>EDR investigation telemetry</strong></p><p lang="th" data-review-explanation>EDR ช่วยลำดับโพรเซสและหลักฐานเครือข่ายตามการตั้งค่าและข้อมูลที่มี</p></details>
</div>
<div data-review-question="d52-dlp" data-review-correct="choice-2">
<p lang="en" data-review-stem>A sensitive file is already in a SaaS repository. An employee changes its link to public. <strong>Which control can most directly restrict the sharing change?</strong></p>
<p lang="th" data-review-stem-th hidden>ไฟล์อ่อนไหวอยู่ในคลัง SaaS แล้ว พนักงานเปลี่ยนลิงก์ให้เป็นสาธารณะ <strong>มาตรการใดจำกัดการเปลี่ยนสิทธิ์แชร์ได้ตรงที่สุด</strong></p>
<ol><li data-review-option="choice-1" data-review-option-th="ข้อจำกัด USB">USB restrictions</li><li data-review-option="choice-2" data-review-option-th="Cloud DLP ที่เชื่อมกับคลังไฟล์">Cloud DLP integrated with the repository</li><li data-review-option="choice-3" data-review-option-th="การเฝ้าดู Flow เครือข่าย">Network flow monitoring</li><li data-review-option="choice-4" data-review-option-th="แอนติไวรัสที่เครื่องปลายทาง">Endpoint antivirus</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Cloud DLP integrated with the repository</strong></p><p lang="th" data-review-explanation>การบังคับใช้บนบริการคลาวด์เห็นการเปลี่ยนสิทธิ์แชร์ ณ จุดที่เกิดเหตุ</p></details>
</div>
<div data-review-question="d52-snmp" data-review-correct="choice-3">
<p lang="en" data-review-stem>A switch must notify a manager of a link failure without waiting for a request. SNMPv3 message authentication and privacy are required. <strong>Which combination meets both requirements?</strong></p>
<p lang="th" data-review-stem-th hidden>สวิตช์ต้องแจ้ง Manager เมื่อลิงก์ล่มโดยไม่รอคำขอ กำหนดให้ข้อความ SNMPv3 มี Authentication และ Privacy <strong>คู่ใดตรงข้อกำหนดทั้งสอง</strong></p>
<ol><li data-review-option="choice-1" data-review-option-th="Polling กับ authPriv">Polling with authPriv</li><li data-review-option="choice-2" data-review-option-th="Trap กับ noAuthNoPriv">Trap with noAuthNoPriv</li><li data-review-option="choice-3" data-review-option-th="Trap กับ authPriv">Trap with authPriv</li><li data-review-option="choice-4" data-review-option-th="Trap กับ authNoPriv">Trap with authNoPriv</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Trap with authPriv</strong></p><p lang="th" data-review-explanation>Trap เริ่มจากอุปกรณ์ ส่วน authPriv รองรับทั้งการยืนยันข้อความและการเข้ารหัส</p></details>
</div>
<div data-review-question="d52-triage" data-review-correct="choice-4">
<p lang="en" data-review-stem>A geographic sign-in alert is generated. The analyst later verifies that an approved corporate VPN caused the unusual location. <strong>How should the detection outcome be classified?</strong></p>
<p lang="th" data-review-stem-th hidden>เกิดการแจ้งเตือนตำแหน่งเข้าสู่ระบบ ต่อมานักวิเคราะห์ยืนยันว่าตำแหน่งผิดปกติเกิดจาก VPN องค์กรที่อนุมัติ <strong>ควรจำแนกผลการตรวจจับเป็นอะไร</strong></p>
<ol><li data-review-option="choice-1" data-review-option-th="ผลลบลวง">False negative</li><li data-review-option="choice-2" data-review-option-th="ผลลบจริง">True negative</li><li data-review-option="choice-3" data-review-option-th="ผลบวกจริง">True positive</li><li data-review-option="choice-4" data-review-option-th="ผลบวกลวง">False positive</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>False positive</strong></p><p lang="th" data-review-explanation>การแจ้งเตือนเกิดขึ้น แต่หลักฐานยืนยันว่ากิจกรรมปกติ ผลจึงเป็น False Positive</p></details>
</div>
<div data-review-question="d52-priority" data-review-correct="choice-1">
<p lang="en" data-review-stem>Under the example SOC matrix in this lesson, an alert has medium business impact and needs immediate action. <strong>What is the initial priority?</strong></p>
<p lang="th" data-review-stem-th hidden>ตามเมทริกซ์ SOC ตัวอย่างในบทนี้ Alert มีผลกระทบปานกลางและต้องลงมือทันที <strong>ควรให้ลำดับเบื้องต้นเท่าไร</strong></p>
<ol><li data-review-option="choice-1" data-review-option-th="P2">P2</li><li data-review-option="choice-2" data-review-option-th="P1">P1</li><li data-review-option="choice-3" data-review-option-th="P3">P3</li><li data-review-option="choice-4" data-review-option-th="P4">P4</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>P2</strong></p><p lang="th" data-review-explanation>จุดตัด Urgency สูงกับ Impact ปานกลางได้ P2 ใช้เป็นค่าเริ่มต้นตามตัวอย่างและตรวจหลักฐานตามนโยบายจริง</p></details>
</div>
<div data-review-question="d52-actor" data-review-correct="choice-2">
<p lang="en" data-review-stem>An employee deliberately uses an authorized account to copy and sell customer records. <strong>Which actor type best fits the case?</strong></p>
<p lang="th" data-review-stem-th hidden>พนักงานจงใจใช้บัญชีที่มีสิทธิ์เพื่อคัดลอกและขายข้อมูลลูกค้า <strong>ผู้ก่อเหตุประเภทใดตรงกับกรณีนี้ที่สุด</strong></p>
<ol><li data-review-option="choice-1" data-review-option-th="ผู้ก่อภัยที่มีรัฐสนับสนุน">Nation-state actor</li><li data-review-option="choice-2" data-review-option-th="บุคคลภายในที่จงใจทำอันตราย">Malicious insider</li><li data-review-option="choice-3" data-review-option-th="บุคคลภายในที่ประมาท">Negligent insider</li><li data-review-option="choice-4" data-review-option-th="นักเคลื่อนไหวทางไซเบอร์">Hacktivist</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Malicious insider</strong></p><p lang="th" data-review-explanation>สิทธิ์ที่มีอยู่ทำให้เข้าข่าย Insider และเจตนาขายข้อมูลทำให้เข้าข่าย Malicious</p></details>
</div>
<div data-review-question="d52-ioc" data-review-correct="choice-3">
<p lang="en" data-review-stem>A feed reports a shared cloud IP. Historical logs show two hosts connected to it last week. <strong>What should the analyst do next?</strong></p>
<p lang="th" data-review-stem-th hidden>ฟีดรายงาน IP คลาวด์ที่ใช้ร่วมกัน Log ย้อนหลังพบสองเครื่องเชื่อมต่อกับ IP นี้เมื่อสัปดาห์ก่อน <strong>นักวิเคราะห์ควรทำอะไรต่อ</strong></p>
<ol><li data-review-option="choice-1" data-review-option-th="สรุปว่าทั้งสองเครื่องถูกบุกรุก">Declare both hosts compromised</li><li data-review-option="choice-2" data-review-option-th="ละทิ้ง Indicator">Discard the indicator</li><li data-review-option="choice-3" data-review-option-th="ตรวจช่วงเวลา บริบทของบริการ และความเชื่อมั่น">Validate timing, service context, and confidence</li><li data-review-option="choice-4" data-review-option-th="ใช้ IP ระบุตัวตนไฟล์">Treat the IP as unique file identity</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Validate timing, service context, and confidence</strong></p><p lang="th" data-review-explanation>การพบ IP เริ่มต้นการสืบสวน ใช้แหล่งข้อมูลและบริบทเพิ่มเพื่อให้ตัดสินใจได้</p></details>
</div>
<div data-review-question="d52-pyramid" data-review-correct="choice-4">
<p lang="en" data-review-stem>A defense continues detecting an adversary’s behavior after its file hashes, infrastructure and tool names change. <strong>Which Pyramid of Pain level best describes the detection?</strong></p>
<p lang="th" data-review-stem-th hidden>มาตรการยังตรวจพบพฤติกรรมผู้โจมตีหลัง Hash โครงสร้างพื้นฐาน และชื่อเครื่องมือเปลี่ยนไป <strong>ตรงกับระดับใดใน Pyramid of Pain ที่สุด</strong></p>
<ol><li data-review-option="choice-1" data-review-option-th="Hash Values">Hash Values</li><li data-review-option="choice-2" data-review-option-th="IP Addresses">IP Addresses</li><li data-review-option="choice-3" data-review-option-th="Domain Names">Domain Names</li><li data-review-option="choice-4" data-review-option-th="Tactics, Techniques and Procedures">Tactics, Techniques and Procedures</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Tactics, Techniques and Procedures</strong></p><p lang="th" data-review-explanation>เมื่อมองเห็นพฤติกรรมแม้เครื่องมือและโครงสร้างพื้นฐานเปลี่ยนไป สิ่งที่ตรวจอยู่ระดับ TTPs</p></details>
</div>
<div data-review-question="d52-attack" data-review-correct="choice-1">
<p lang="en" data-review-stem>A team maps PowerShell execution to the specific PowerShell behavior under Command and Scripting Interpreter. <strong>What does the more specific ATT&amp;CK entry represent?</strong></p>
<p lang="th" data-review-stem-th hidden>ทีมจับคู่การรัน PowerShell กับพฤติกรรม PowerShell ที่เจาะจงภายใต้ Command and Scripting Interpreter <strong>รายการ ATT&amp;CK ที่เจาะจงขึ้นแทนอะไร</strong></p>
<ol><li data-review-option="choice-1" data-review-option-th="Sub-technique">Sub-technique</li><li data-review-option="choice-2" data-review-option-th="Tactic">Tactic</li><li data-review-option="choice-3" data-review-option-th="Procedure ที่สังเกตจากเหตุหนึ่ง">Procedure observed in one case</li><li data-review-option="choice-4" data-review-option-th="การระบุผู้ก่อเหตุ">Actor attribution</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Sub-technique</strong></p><p lang="th" data-review-explanation>T1059.001 คือ Sub-technique ส่วน Execution เป็น Tactic และรายละเอียดที่สังเกตในเหตุหนึ่งเป็น Procedure</p></details>
</div>
</div>

</section>

<section class="reading-objective-section reading-structured-objective" id="obj-5-3">

## Objective 5.3: Understand Incident Response (IR)

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>ไม่มีมาตรการป้องกันใดที่รับประกันความปลอดภัยได้สมบูรณ์ 100% ความพร้อมขององค์กรจึงวัดกันที่ความสามารถในการตัดสินใจตอบสนองอย่างมีโครงสร้างเมื่อเกิดเหตุ ตั้งแต่การจำกัดความเสียหาย การรักษาหลักฐาน การกู้คืนบริการอย่างปลอดภัย ไปจนถึงการถอดบทเรียนเพื่อพัฒนาต่อเนื่อง</p>

<section class="reading-structure-pilot">

<h3 id="topic-5-3-ir-goals-terminology">5.3.1 Incident Response Goals &amp; Terminology: เป้าหมายและคำนิยามหลัก</h3>

**Incident Response (IR — การตอบสนองต่อเหตุการณ์ความมั่นคงปลอดภัย)** คือความสามารถและกระบวนการที่มีโครงสร้างขององค์กรในการระบุ สืบสวน จัดการ บรรเทาผลกระทบ กู้คืนระบบ และเรียนรู้จากเหตุการณ์ด้านความมั่นคงปลอดภัยไซเบอร์ เช่น การรั่วไหลของข้อมูล (**Data Breach**), การโจมตีด้วยมัลแวร์ (**Malware Attack**), แรนซัมแวร์ (**Ransomware**), การเข้าถึงโดยไม่ได้รับอนุญาต (**Unauthorized Access**) และการยึดครองบัญชี (**Account Compromise**)

จากพื้นฐานการเฝ้าระวังใน Objective 5.2 การตอบสนองต่อเหตุการณ์เชื่อมโยงต่อเนื่องจาก **Security Events** (เหตุการณ์ที่บันทึกได้) ที่ถูกคัดกรองเป็น **Alerts** (สัญญาณแจ้งเตือน) และผ่านกระบวนการ **Detection**, **Triage** และ **Investigation** จนยืนยันหรือยกระดับ (**Escalation**) เป็น **Security Incident** ที่ต้องเข้าสู่การจัดการอย่างเป็นทางการ

ในมุมมองทางธุรกิจ การมีกระบวนการ IR ที่พร้อมใช้งานช่วยองค์กรใน 5 มิติหลัก ได้แก่ ลดการหยุดชะงักทางธุรกิจ (**Reduce Business Disruptions**), ลดความเสียหายทางการเงิน (**Mitigate Financial Losses**), ปกป้องข้อมูลและโครงสร้างพื้นฐานไอที (**Protect Data &amp; IT Infrastructure**), เพิ่มความยืดหยุ่นในการรับมือและฟื้นตัว (**Enhance Cyber Resilience**) และสนับสนุนการปฏิบัติตามข้อกำหนดที่เกี่ยวข้อง (**Support Compliance**)

<figure class="reading-figure" data-teaching-focus="d53-ir-goals">
<svg id="d53-ir-goals-svg" viewBox="0 0 680 314" width="680" height="314" role="img" aria-label="Incident Response at the center connected radially to four complementary goals: Contain and Minimize Blast Radius, Restore Normal Operations, Preserve Forensic Evidence, and Prevent Recurrence. These are complementary objectives, not four sequential phases.">
<line x1="252" y1="126" x2="188" y2="96" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2" stroke-dasharray="5 4"/>
<line x1="428" y1="126" x2="492" y2="96" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2" stroke-dasharray="5 4"/>
<line x1="252" y1="188" x2="188" y2="218" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2" stroke-dasharray="5 4"/>
<line x1="428" y1="188" x2="492" y2="218" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2" stroke-dasharray="5 4"/>
<rect x="242" y="114" width="196" height="86" rx="14" fill="#1d4ed8" stroke="#1d4ed8" stroke-width="2"/>
<text x="340" y="146" text-anchor="middle" fill="#ffffff" font-size="14.5" font-weight="700">Incident Response</text>
<text x="340" y="168" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="500">4 เป้าหมายที่ทำงานเสริมกัน</text>
<text x="340" y="187" text-anchor="middle" fill="#e2e8f0" font-size="12">(ไม่ใช่ 4 ขั้นตอนเรียงลำดับ)</text>
<rect x="6" y="14" width="242" height="86" rx="10" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-red, #dc2626)" stroke-width="1.8"/>
<text x="127" y="42" text-anchor="middle" fill="var(--re-viz-red, #dc2626)" font-size="13" font-weight="700">Contain &amp; Minimize Blast Radius</text>
<text x="127" y="64" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12.2">จำกัดรัศมีความเสียหายและหยุดลุกลาม</text>
<text x="127" y="84" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">แยกเครื่องติดเชื้อ · ระงับบัญชีถูกยึด</text>
<rect x="432" y="14" width="242" height="86" rx="10" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-green, #16a34a)" stroke-width="1.8"/>
<text x="553" y="42" text-anchor="middle" fill="var(--re-viz-green, #16a34a)" font-size="13" font-weight="700">Restore Normal Operations</text>
<text x="553" y="64" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12.2">ฟื้นฟูบริการหลักอย่างปลอดภัย</text>
<text x="553" y="84" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">ลด Downtime · ตรวจความพร้อม</text>
<rect x="6" y="214" width="242" height="86" rx="10" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-amber, #d97706)" stroke-width="1.8"/>
<text x="127" y="242" text-anchor="middle" fill="var(--re-viz-amber, #d97706)" font-size="13" font-weight="700">Preserve Forensic Evidence</text>
<text x="127" y="264" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12.2">รักษาความสมบูรณ์ของหลักฐานดิจิทัล</text>
<text x="127" y="284" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">สืบสวนภายใน · กำกับดูแล · กฎหมาย</text>
<rect x="432" y="214" width="242" height="86" rx="10" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.8"/>
<text x="553" y="242" text-anchor="middle" fill="var(--re-viz-blue, #2563eb)" font-size="13" font-weight="700">Prevent Recurrence</text>
<text x="553" y="264" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12.2">ลดโอกาสเกิดเหตุซ้ำด้วยบทเรียน</text>
<text x="553" y="284" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">อุดจุดอ่อน · ปรับปรุงแผนและ Control</text>
</svg>
<figcaption>เป้าหมายหลักทั้ง 4 ข้อของ Incident Response ทำงานส่งเสริมกันตลอดเหตุการณ์ ไม่ใช่ขั้นตอนที่ต้องเรียงลำดับ 1–4 แบบเส้นตรง</figcaption>
</figure>

- **จำกัดรัศมีความเสียหาย (Contain &amp; Minimize Blast Radius):** จำกัดจำนวนระบบและข้อมูลที่ได้รับผลกระทบ หยุดการแพร่กระจายของภัยคุกคาม และลดความเสียหายทางธุรกิจเพิ่มเติม เช่น การแยกเครื่องที่ติดมัลแวร์ออกจากเครือข่ายก่อนที่มัลแวร์จะลามไปยังเซิร์ฟเวอร์กลาง
- **ฟื้นฟูระบบงานให้กลับสู่สภาพปกติ (Restore Normal Operations):** ลดระยะเวลาหยุดชะงักของธุรกิจ (**Downtime**), คืนบริการที่จำเป็นอย่างปลอดภัย และตรวจสอบความพร้อมของระบบก่อนเปิดใช้งานจริง
- **รักษาความสมบูรณ์ของหลักฐานดิจิทัล (Preserve Forensic Evidence):** เก็บรักษาหลักฐานที่เกี่ยวข้องอย่างเป็นระบบเพื่อสนับสนุนการสืบสวนภายในและการตัดสินใจเชิงปฏิบัติการ ตลอดจนรองรับข้อกำหนดของหน่วยงานกำกับดูแล การดำเนินการทางวินัย หรือกระบวนการทางกฎหมายตามความเหมาะสม (ไม่ได้จำกัดเฉพาะการดำเนินคดีอาญาเท่านั้น)
- **ลดโอกาสเกิดเหตุการณ์ซ้ำ (Prevent Recurrence):** ระบุปัจจัยต้นเหตุ ปรับปรุงจุดอ่อนของมาตรการควบคุม และทบทวนขั้นตอนรับมือให้ดีขึ้น ทั้งนี้การปรับปรุงมาตรการช่วยลดความเสี่ยงในอนาคตได้อย่างมีนัยสำคัญ แต่ไม่ได้รับประกันว่าเหตุการณ์จะไม่มีวันเกิดขึ้นอีกเลย

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-3-irp-roles-csirt">5.3.2 Incident Response Plan (IRP) &amp; Roles: แผนและบทบาทหน้าที่ของทีม CSIRT</h3>

**Incident Response Plan (IRP)** คือเอกสารกรอบแนวทางปฏิบัติระดับองค์กรที่ได้รับความเห็นชอบจากผู้บริหาร ซึ่งกำหนดโครงสร้างการตอบสนองเมื่อเกิดเหตุการณ์สำคัญ ครอบคลุมตั้งแต่ **การอนุมัติจากผู้บริหาร (Management Approval)**, **ความรับผิดชอบของแต่ละบทบาท**, **ขั้นตอนการยกระดับเหตุการณ์ (Escalation Procedures)**, **ขอบเขตอำนาจในการตัดสินใจ (Decision-Making Authority)**, **แนวทางการสื่อสารภายในและภายนอก**, **การประสานงานระหว่างทีม**, **รายชื่อและผังติดต่อฉุกเฉิน (Emergency Contact Information / Call Tree)** และ **แนวทางการจัดการเหตุการณ์**

ในทางปฏิบัติ องค์กรมักแยก **IRP ภาพรวม** (กรอบนโยบาย บทบาท อำนาจตัดสินใจ และการประสานงาน) ออกจาก **Incident Playbooks** (คู่มือขั้นตอนเฉพาะประเภทเหตุการณ์ เช่น Ransomware Playbook หรือ Phishing Playbook) ทั้งนี้ **การมีแผนบนกระดาษเพียงอย่างเดียวไม่ได้รับประกันว่าการรับมือจะสำเร็จ** — ทีมต้องมีเครื่องมือที่ใช้งานได้จริง อำนาจตัดสินใจที่ชัดเจน และการฝึกซ้อมอย่างต่อเนื่อง

#### โครงสร้างทีมตอบสนองต่อเหตุการณ์ (CSIRT / CIRT)

ทีม **CSIRT (Computer Security Incident Response Team)** หรือ **CIRT** เป็นความร่วมมือแบบข้ามสายงาน (Cross-functional) ไม่ใช่ภาระของฝ่ายไอทีเพียงลำพัง อย่างไรก็ตาม **ไม่ได้หมายความว่าทุกองค์กรต้องมีโครงสร้างทีมเหมือนกันทุกประการ** — ขอบเขตหน้าที่และอำนาจจริงขึ้นอยู่กับขนาดองค์กร โครงสร้างการกำกับดูแล แผน IRP และอำนาจที่ได้รับมอบหมาย (**Delegated Authority**)

<div class="re-interactive" data-re-interactive="ir-csirt-explorer"></div>

#### แนวทางการจำแนกบทบาทสำหรับข้อสอบ (Role-Based Examination Guidance)

เมื่อเจอสถานการณ์ข้อสอบ ให้แยกประเภทความรับผิดชอบออกจากกันให้ชัดเจนระหว่าง **การลงมือทางเทคนิค**, **การประสานงานเชิงปฏิบัติการ**, **คำแนะนำทางกฎหมาย**, **การสื่อสารภายนอก**, **การจัดการด้านบุคลากร** และ **การกำกับดูแลเชิงกลยุทธ์**:

| บทบาทในทีม CSIRT | มิติความรับผิดชอบหลัก | หน้าที่สำคัญและขอบเขตอำนาจ | ตัวอย่างสถานการณ์แนวข้อสอบ |
| :--- | :--- | :--- | :--- |
| **Incident Commander** | Operational Coordination | ประสานงานภาพรวมและตัดสินใจหรือยกระดับเหตุการณ์ **ภายในอำนาจที่ได้รับมอบหมายตามแผน IRP** (ไม่ได้มีอำนาจไร้ขีดจำกัดในทุกองค์กร) | ประสานทุกฝ่ายและอนุมัติตัดระบบที่ได้รับผลกระทบตามเกณฑ์ที่แผน IRP มอบอำนาจไว้ |
| **Technical Leads / Security Analysts** | Technical Execution | วิเคราะห์ Log/หลักฐาน ประเมินขอบเขต ดำเนินการกักกัน กำจัดภัยคุกคาม และกู้คืนระบบตามที่ได้รับอนุมัติ | ตรวจวิเคราะห์ EDR Alert หาจำนวนโฮสต์ที่ติดเชื้อ และสั่ง Host Isolation |
| **Legal Counsel** | Legal Advice &amp; Obligations | ให้คำแนะนำด้านกฎหมาย ข้อบังคับการแจ้งเตือนหน่วยงานกำกับดูแล สิทธิ์องค์กร และกรอบการรักษาหลักฐาน | ประเมินว่าเหตุข้อมูลรั่วไหลต้องแจ้งหน่วยงานกำกับดูแลภายในกรอบเวลาใด |
| **Public Relations / Communications** | External Communications | จัดทำและเผยแพร่ข้อความสื่อสารภายนอกที่ได้รับอนุมัติต่อลูกค้า คู่ค้า และสื่อ บริหารผลกระทบต่อชื่อเสียง | เตรียมแถลงการณ์แจ้งสถานะบริการและช่องทางดูแลลูกค้าแทนการให้พนักงานทั่วไปให้ข่าวเอง |
| **Human Resources (HR)** | Personnel Management | สนับสนุนเหตุการณ์ที่เกี่ยวข้องกับบุคลากรภายใน กระบวนการสอบสวนภายใน และขั้นตอนทางวินัย | ประสานขั้นตอนทางวินัยและการสัมภาษณ์เมื่อพบพนักงานละเมิดนโยบายโอนข้อมูลองค์กร |
| **Executive Leadership** | Executive Oversight | กำกับดูแลความเสี่ยงระดับองค์กร จัดสรรทรัพยากร งบประมาณ และการตัดสินใจเชิงธุรกิจที่มีผลกระทบสูง | อนุมัติงบจ้างผู้เชี่ยวชาญ Forensics ภายนอกและตัดสินใจเชิงธุรกิจเมื่อกระทบสายการผลิตหลัก |

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-3-irp-lifecycle-phases">5.3.3 The 6-Phase Incident Response Lifecycle: 6 ขั้นตอนวงจรการตอบสนองต่อเหตุการณ์</h3>

บทเรียนนี้ใช้ **6 กิจกรรมเป็นแบบจำลองเพื่อการเรียน (Course Teaching Model)** เพื่อช่วยให้ผู้เรียนแยกวัตถุประสงค์ของแต่ละการตัดสินใจได้ชัดเจน ในเหตุการณ์จริง กิจกรรมเหล่านี้ **อาจดำเนินควบคู่กัน (Overlap) ทำซ้ำ (Repeat) หรือย้อนกลับมาทำใหม่ (Revisit)** เมื่อพบหลักฐานเพิ่มเติม **ไม่ใช่ลำดับบังคับสากลที่ NIST, ISO และ ISC2 กำหนดตรงกันทุกขั้นตอน**

<div class="re-interactive" data-re-interactive="ir-lifecycle-explorer"></div>

#### 1. Preparation (การเตรียมความพร้อม)

กิจกรรมที่ดำเนินการล่วงหน้าก่อนเกิดเหตุเพื่อสร้างความพร้อมเชิงระบบ (แม้จะมีความสำคัญอย่างยิ่งต่อความรวดเร็วและความแม่นยำ แต่ไม่ควรถือว่าเป็นกิจกรรมที่สำคัญที่สุดเพียงข้อเดียวในทุกสถานการณ์ เพราะความสำเร็จของการรับมือขึ้นกับทุกกิจกรรมที่ทำงานสอดคล้องกัน):
- จัดทำและทบทวนแผน **IRP**, นโยบายความมั่นคงปลอดภัย และ Incident Playbooks
- จัดตั้งและฝึกอบรมทีม **CSIRT** พร้อมจัดทำผังติดต่อสื่อสารยามฉุกเฉิน (**Emergency Call Tree**)
- จัดเตรียมเครื่องมือเฝ้าระวัง, ระบบสำรองข้อมูลที่พร้อมใช้งาน, ชุดอุปกรณ์เก็บหลักฐานดิจิทัล (**Forensic Jump Bags**) และมาตรฐานการตั้งค่าความปลอดภัย (**Security Baselines**)
- จัดฝึกซ้อมแผนรับมืออย่างสม่ำเสมอ เช่น **Tabletop Exercises** และ Technical Testing
- **คำถามหลัก:** *องค์กรพร้อมรับมือเหตุการณ์อย่างมีประสิทธิภาพแล้วหรือยัง?* · **คำกริยาแนวข้อสอบ:** `Prepare`, `Train`, `Establish`, `Develop`, `Exercise`

#### 2. Detection &amp; Analysis (การตรวจจับและวิเคราะห์)

ต่อยอดจากแนวทางการเฝ้าระวังและคัดกรองสัญญาณใน Objective 5.2 เพื่อยืนยันข้อเท็จจริงและกำหนดขอบเขตของเหตุการณ์:
- เฝ้าระวังและคัดกรองการแจ้งเตือน (**Alert Triage**) จาก **SIEM**, **EDR**, และ **Firewall**
- ตรวจสอบยืนยัน **False Positive** และตรวจสอบความถูกต้องของตัวบ่งชี้ (**IOC Validation**) จากหลักฐานหลายแหล่ง
- ประเมินขอบเขตของระบบและบัญชีที่ได้รับผลกระทบ (**Incident Scope**), ระดับความรุนแรงและผลกระทบทางธุรกิจ (**Severity &amp; Impact Assessment**) พร้อมเริ่มการสืบสวนบนฐานหลักฐาน
- **คำถามหลัก:** *เกิดอะไรขึ้น และระบบใดบ้างที่ได้รับผลกระทบ?* · **คำกริยาแนวข้อสอบ:** `Identify`, `Investigate`, `Validate`, `Assess`, `Determine scope`

#### 3. Containment (การควบคุมและจำกัดขอบเขตความเสียหาย)

เป้าหมายหลักคือหยุดยั้งความเสียหายที่กำลังดำเนินอยู่และป้องกันการแพร่กระจายไปยังระบบอื่น โดยแนวทางทางเทคนิคไม่ได้เหมือนกันทุกเหตุการณ์ — การเลือกมาตรการขึ้นอยู่กับ **ขอบเขตเหตุการณ์ (Scope)**, **หลักฐานที่มี**, **ผลกระทบทางธุรกิจ (Business Impact)**, **สิทธิ์การอนุมัติ (Authorization)**, **ความปลอดภัย (Safety)** และ **ข้อกำหนดการรักษาหลักฐาน (Evidence Preservation)**

การกักกันแบ่งออกเป็น 2 ระดับตามจังหวะเวลาและวัตถุประสงค์:
- **Short-term Containment (การกักกันระยะสั้น):** การลงมือทันทีเพื่อจำกัดความเสียหายที่กำลังเกิดขึ้น เช่น สั่ง **EDR Host Isolation**, แยกเครือข่าย (**Network Isolation / Segmentation**), ตัดการเชื่อมต่อเครือข่ายเมื่อเหมาะสม, บล็อกปลายทางอันตรายบนไฟร์วอลล์ หรือระงับบัญชีที่ถูกยึดครอง
- **Long-term Containment (การควบคุมระยะยาว):** การจัดสภาพแวดล้อมชั่วคราวที่ควบคุมความเสี่ยงและจำกัดสิทธิ์อย่างเข้มงวด เพื่อให้บริการทางธุรกิจที่จำเป็นเดินหน้าต่อไปได้ในระหว่างเตรียมการกำจัดต้นตอและกู้คืนถาวร **โดยห้ามนำเครื่องที่ติดเชื้อหรือยังไม่ปลอดภัยกลับมาต่อเข้าเครือข่าย Production โดยตรง**

<div class="re-interactive" data-re-interactive="ir-containment-compare"></div>

#### 4. Eradication (การกำจัดภัยคุกคามและแก้ไขต้นตอ)

มุ่งกำจัดชิ้นส่วนภัยคุกคามและปิดจุดอ่อนที่ทำให้เหตุการณ์เกิดขึ้นหรือคงอยู่:
- ลบมัลแวร์ เครื่องมือเจาะระบบ และ **Backdoors** หรือทำการล้างเครื่องและติดตั้งระบบปฏิบัติการใหม่จากอิมเมจที่เชื่อถือได้ (**Re-imaging**)
- แก้ไขบัญชีที่ถูกบุกรุก, บังคับรีเซ็ตรหัสผ่าน และเพิกถอนเซสชันหรือโทเค็นที่ยังใช้งานอยู่ (**Session &amp; Token Revocation**) ตามความเหมาะสม
- อุดช่องโหว่ (**Vulnerability Patching**) และแก้ไขการตั้งค่าที่เป็นสาเหตุต้นตอ (**Root-Cause Remediation**)
- *ข้อสังเกตเชิงวิชาการ:* การสร้างระบบใหม่ (**Rebuilding / Re-imaging**) สามารถสนับสนุนได้ทั้ง **Eradication** (กำจัดสิ่งแปลกปลอมและกลไกแฝงออกจากเครื่อง) และ **Recovery** (เตรียมระบบสะอาดพร้อมคืนบริการ) ขึ้นอยู่กับวัตถุประสงค์และบริบทของงาน
- **คำถามหลัก:** *เราจะกำจัดภัยคุกคามและแก้ไขเงื่อนไขที่เปิดทางให้โจมตีได้อย่างไร?* · **คำกริยาแนวข้อสอบ:** `Remove`, `Eliminate`, `Patch`, `Remediate`

#### 5. Recovery (การกู้คืนและคืนบริการอย่างปลอดภัย)

นำระบบและบริการกลับเข้าสู่การทำงานปกติอย่างมีการควบคุม หลังยืนยันแล้วว่าจุดอ่อนเดิมได้รับการแก้ไขและระบบปลอดภัยพอที่จะเปิดใช้งาน:
- กู้คืนข้อมูลจากระบบสำรองที่ตรวจสอบความสะอาดแล้ว (**Verified Backups**) — **ข้อควรระวังสำคัญ:** **Immutable Backup ไม่ได้แปลว่าเป็น Clean Backup โดยอัตโนมัติ** เพราะหากมัลแวร์แฝงอยู่ในระบบก่อนรอบสำรอง ข้อมูลที่ถูกสำรองไว้แบบแก้ไขไม่ได้ก็อาจมีไฟล์อันตรายติดมาด้วย จึงต้องตรวจสอบก่อนกู้คืนเสมอ
- ดำเนินการตรวจสอบความสมบูรณ์ของระบบ (**System Integrity Checks**), ทดสอบการทำงาน (**Functional Testing**) และตรวจสอบความปลอดภัย (**Security Validation**)
- นำระบบกลับเข้าสู่ **Production** แบบมีการควบคุม พร้อมเปิดการเฝ้าระวังอย่างใกล้ชิด (**Enhanced Monitoring**) เพื่อตรวจจับสัญญาณการกลับมาซ้ำ
- **คำถามหลัก:** *บริการที่ได้รับผลกระทบปลอดภัยเพียงพอที่จะกลับเข้าสู่การทำงานปกติแล้วหรือยัง?* · **คำกริยาแนวข้อสอบ:** `Restore`, `Validate`, `Reconnect`, `Return to service`

#### 6. Post-Incident Review (การทบทวนหลังเหตุการณ์ / Lessons Learned)

ทบทวนเหตุการณ์เพื่อนำบทเรียนไปยกระดับการป้องกัน การตรวจจับ และแผนการตอบสนองในอนาคต:
- จัดทำรายงานสรุปเหตุการณ์ (**Incident Reporting**), เรียบเรียงลำดับเวลา (**Timeline Reconstruction**) และวิเคราะห์สาเหตุรากเหง้า (**Root Cause Analysis — RCA**)
- ปรับปรุงมาตรการควบคุมความปลอดภัย (**Control Improvements**), กฎการตรวจจับ (**Detection Improvements**), แผน **IRP / Playbooks** และการฝึกอบรมพนักงาน เพื่อสร้างวงจรพัฒนาอย่างต่อเนื่อง (**Continuous Improvement**)
- *ข้อควรระวังเชิงปฏิบัติ:* การวิเคราะห์สาเหตุและการนำบทเรียนที่เป็นประโยชน์มาปรับปรุง **สามารถเริ่มทำได้ตั้งแต่ก่อนปิดเหตุการณ์อย่างเป็นทางการ** ไม่จำเป็นต้องรอจนทุกอย่างจบสิ้น และการนัดประชุมทบทวนภายใน **1–2 สัปดาห์** ในตัวอย่างเอกสารเรียนเป็นเพียงกรอบเวลาตัวอย่าง ไม่ใช่เส้นตายบังคับสากล

#### ความสัมพันธ์ระหว่างแบบจำลอง 6 กิจกรรมของบทเรียนกับ NIST SP 800-61 Rev. 3 และ CSF 2.0

ควรแยกให้ชัดเจนระหว่าง **แบบจำลองเพื่อการเรียน 6 กิจกรรม** (Course Teaching Model), **แบบจำลองรุ่นก่อนหน้า** (เช่น NIST SP 800-61 Rev. 2 แบบ 4 ขั้นตอน) และ **แนวทาง NIST ปัจจุบันคือ NIST SP 800-61 Rev. 3** (เผยแพร่ฉบับสมบูรณ์ เมษายน 2025) ซึ่งวางการตอบสนองต่อเหตุการณ์ไว้ภายใต้กรอบการบริหารความเสี่ยงของ **NIST Cybersecurity Framework (CSF) 2.0**

<figure class="reading-figure" data-teaching-focus="d53-nist-csf2">
<svg id="d53-nist-csf2-svg" viewBox="0 0 680 320" width="680" height="320" role="img" aria-label="Comparison showing how the course 6-activity teaching model relates to NIST SP 800-61 Rev. 3 within NIST CSF 2.0, where Govern, Identify, and Protect continuously support Detect, Respond, and Recover alongside continuous improvement without acting as a mandatory 6-step pipeline.">
<rect x="14" y="12" width="652" height="72" rx="10" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.6"/>
<text x="340" y="37" text-anchor="middle" fill="var(--re-viz-blue, #2563eb)" font-size="13" font-weight="700">Course 6-Activity Teaching Model (แบบจำลองเพื่อการเรียน)</text>
<text x="340" y="62" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12">Preparation · Detection &amp; Analysis · Containment · Eradication · Recovery · Review</text>
<line x1="340" y1="84" x2="340" y2="110" stroke="var(--text-dim, #64748b)" stroke-width="1.8" stroke-dasharray="4 3"/>
<polygon points="340,113 335,105 345,105" fill="var(--text-dim, #64748b)"/>
<rect x="14" y="116" width="652" height="190" rx="10" fill="var(--panel, #ffffff)" stroke="var(--line, #cbd5e1)" stroke-width="1.6"/>
<text x="340" y="140" text-anchor="middle" fill="var(--text, #0f172a)" font-size="13.5" font-weight="700">NIST SP 800-61 Rev. 3 (CSF 2.0 Community Profile)</text>
<rect x="28" y="154" width="298" height="96" rx="9" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-amber, #d97706)" stroke-width="1.8"/>
<text x="177" y="177" text-anchor="middle" fill="var(--re-viz-amber, #d97706)" font-size="12.5" font-weight="700">Continuous Risk &amp; Readiness</text>
<text x="177" y="200" text-anchor="middle" fill="var(--text, #0f172a)" font-size="13.5" font-weight="700">Govern · Identify · Protect</text>
<text x="177" y="222" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">สนับสนุนความพร้อมและลดความเสี่ยง</text>
<text x="177" y="240" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">(ทำต่อเนื่อง ไม่ต้องรอจบก่อนเกิดเหตุ)</text>
<rect x="354" y="154" width="298" height="96" rx="9" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-green, #16a34a)" stroke-width="1.8"/>
<text x="503" y="177" text-anchor="middle" fill="var(--re-viz-green, #16a34a)" font-size="12.5" font-weight="700">Core Incident Response</text>
<text x="503" y="200" text-anchor="middle" fill="var(--text, #0f172a)" font-size="13.5" font-weight="700">Detect · Respond · Recover</text>
<text x="503" y="222" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">ตรวจจับ วิเคราะห์ กักกัน กำจัด ฟื้นฟู</text>
<text x="503" y="240" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">(ไม่ใช่ Pipeline 6 ขั้นตอนตายตัว)</text>
<line x1="326" y1="202" x2="354" y2="202" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="354,202 347,197 347,207" fill="var(--re-viz-blue, #2563eb)"/>
<polygon points="326,202 333,197 333,207" fill="var(--re-viz-blue, #2563eb)"/>
<rect x="28" y="260" width="624" height="34" rx="7" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.4" stroke-dasharray="5 3"/>
<text x="340" y="282" text-anchor="middle" fill="var(--re-viz-blue, #2563eb)" font-size="12" font-weight="700">Continuous Improvement: บทเรียนจากเหตุการณ์ยกระดับทุกฟังก์ชันของ CSF 2.0</text>
</svg>
<figcaption>NIST SP 800-61 Rev. 3 เชื่อมงาน Incident Response เข้ากับทั้ง 6 ฟังก์ชันของ CSF 2.0 โดย Detect, Respond และ Recover เป็นแกนจัดการเหตุการณ์ ทำงานร่วมกับ Govern, Identify และ Protect อย่างต่อเนื่อง ไม่ใช่การบังคับลำดับ 6 ขั้นตอน</figcaption>
</figure>

#### ตารางคำกริยาชี้เป้าและการแยกแยะสำหรับข้อสอบ (Exam Verb Triggers)

| กิจกรรม (Teaching Model) | คำกริยาที่พบบ่อยในโจทย์ | คำถามหลักเพื่อการตัดสินใจ | ตัวอย่างการกระทำ |
| :--- | :--- | :--- | :--- |
| **Preparation** | Prepare, Train, Establish, Develop, Exercise, Backup, Call tree | องค์กรพร้อมรับมือหรือยัง? | จัดตั้ง CSIRT, ทำ Playbook, เตรียม Forensic Jump Bag |
| **Detection &amp; Analysis** | Identify, Investigate, Validate, Assess, Determine scope | เกิดอะไรขึ้นและกระทบแค่ไหน? | คัดกรอง EDR/SIEM Alert, ตรวจขอบเขตเซิร์ฟเวอร์ที่ได้รับผลกระทบ |
| **Containment** | **Stop spread**, **Isolate**, **Disconnect**, Quarantine, Segment | หยุดการลุกลามอย่างไร? | สั่ง EDR กักกันโฮสต์, แยก VLAN, บล็อก C2 บน Firewall |
| **Eradication** | **Remove**, **Eliminate**, **Patch**, **Remediate**, Delete backdoor | กำจัดต้นตอภัยอย่างไร? | ลบมัลแวร์/Backdoor, ปิดช่องโหว่ VPN, รีเซ็ตรหัสและเพิกถอน Token |
| **Recovery** | **Restore**, **Validate**, **Reconnect**, **Return to service** | คืนบริการอย่างปลอดภัยได้หรือยัง? | กู้คืนจาก Verified Clean Backup, ตรวจความสมบูรณ์และเปิดใช้งาน |
| **Post-Incident Review** | **Lessons learned**, Root cause analysis, Update IRP | เรียนรู้อะไรเพื่อปรับปรุง? | ทำ Timeline/RCA, ปรับกฎตรวจจับ/Patch Process และอัปเดต IRP |

**การแยกแยะ 3 กิจกรรมที่ออกสอบบ่อยที่สุด:**

| กิจกรรม | วัตถุประสงค์หลัก (Primary Purpose) | การกระทำตัวอย่าง (Representative Action) |
| :--- | :--- | :--- |
| **Containment** | จำกัดความเสียหายเพิ่มเติมและหยุดการลุกลาม | แยกเครื่องที่ติดเชื้อออกจากเครือข่าย (Isolate affected host) |
| **Eradication** | กำจัดภัยคุกคามและปิดจุดอ่อนที่เป็นต้นเหตุ | ลบมัลแวร์/Backdoor หรือติดตั้งแพตช์อุดช่องโหว่ |
| **Recovery** | นำบริการกลับมาทำงานอย่างปลอดภัยและตรวจสอบแล้ว | กู้คืนข้อมูลจากสำรองที่ตรวจความสะอาดแล้วและเฝ้าระวังต่อ |

*ข้อควรระวังในการทำข้อสอบ:* คำตอบที่ถูกต้องขึ้นอยู่กับ **วัตถุประสงค์และบริบทของการกระทำ** ในโจทย์ ไม่ใช่การท่องจำคำกริยาแบบตายตัว เพราะคำกริยาเดียวกัน (เช่น `Validate` หรือ `Rebuild`) อาจปรากฏได้ในมากกว่าหนึ่งกิจกรรมตามเป้าหมายของเหตุการณ์

#### กรณีศึกษาจำลองสถานการณ์ Ransomware แบบเปรียบเทียบ (Synthetic Educational Scenarios)

สำรวจกรณีศึกษาจำลองทั้ง 2 สถานการณ์จากบทเรียน — สังเกตความแตกต่างของ **ช่องทางบุกรุกเริ่มต้น (Initial Access)** ซึ่งส่งผลโดยตรงต่อการเลือกวิธี **Eradication** และ **Post-Incident Review** ที่ถูกต้อง (ไม่ปะปนมาตรการแก้ไขข้ามกรณีกัน):

<div class="re-interactive" data-re-interactive="ir-ransomware-explorer"></div>

**ตารางสรุปครบทั้ง 2 กรณีศึกษาจำลอง (Synthetic Comparison Summary — อ่านครบถ้วนแม้ไม่กดโต้ตอบ):**

| กิจกรรม | Case A: Malicious Email Attachment (แผนกบัญชี) | Case B: Unpatched VPN Vulnerability (แผนกจัดซื้อ) |
| :--- | :--- | :--- |
| **1. Preparation** | Immutable off-site backup, EDR, Ransomware Playbook | IRP, CSIRT, EDR, Immutable Cloud Backup, Tabletop Exercises |
| **2. Detection &amp; Analysis** | EDR แจ้งเตือนคำสั่งลบ Shadow Copies; ตรวจขอบเขตพบติดเชื้อ 3 เครื่องในแผนกบัญชี | Alert สมมติเวลา 09:15 น. บนเครื่องจัดซื้อ (EDR + SIEM พบการเข้ารหัสผิดปกติ); *หมายเหตุ:* การระบุสายพันธุ์ (เช่น LockBit ในตัวอย่างสมมติ) ต้องอาศัยหลักฐานยืนยันหลายแหล่ง ไม่สรุปจากพฤติกรรมเข้ารหัสหรือ Signature เดียว |
| **3. Containment** | สั่ง EDR แยกเครื่องติดเชื้อทั้ง 3 เครื่องทันทีเพื่อปกป้อง Network Share ส่วนกลาง | อนุมัติแยกโฮสต์แผนกจัดซื้อและบล็อกปลายทาง C2 ที่ตรวจสอบยืนยันแล้วบน External Firewall เพื่อปกป้องระบบอื่น |
| **4. Eradication** | ตรวจช่องทางแนบไฟล์อีเมล ลบเพย์โหลด Re-image เครื่องทั้ง 3 และจำกัดโดเมน C2 | อุดช่องโหว่ VPN ที่ไม่ได้แพตช์, Re-image จาก Gold Image ที่สะอาด, รีเซ็ตรหัสผ่านและเพิกถอน Session/Token ทั้งหมด |
| **5. Recovery** | กู้คืนไฟล์แผนกบัญชีจาก Clean Backup ที่ตรวจยืนยันแล้ว ทดสอบและเฝ้าระวังใกล้ชิด | ตรวจความสะอาดของ Immutable Backup คืนก่อนหน้า สแกนมัลแวร์ ตรวจความสมบูรณ์ คืนบริการพร้อมเฝ้าระวังใกล้ชิด (เช่น 48 ชม. ในตัวอย่างนี้) |
| **6. Post-Incident Review** | ทบทวนระบบคัดกรองอีเมล ปรับกฎ Mail Filter และอบรม Phishing Awareness ให้ตรงช่องทางเข้าจริง | ทำ Timeline และปรับปรุงกระบวนการ Patch Management สำหรับอุปกรณ์ขอบเครือข่าย (ไม่ใช่เน้นการอบรมไฟล์แนบอีเมลเป็นมาตรการหลักของกรณีช่องโหว่ VPN) |

<div data-reading-quiz="d53-ir-lifecycle-check" data-review-title="5.3.1–5.3.3 — Incident Response &amp; Lifecycle Decision Check">
<div data-review-question="d53-q1-containment" data-review-correct="opt-b">
<p lang="en" data-review-stem>A security analyst confirms that ransomware is actively spreading across several workstations. <strong>Which action should be taken to limit further damage?</strong></p>
<p lang="th" data-review-stem-th hidden>นักวิเคราะห์ความปลอดภัยยืนยันว่า Ransomware กำลังแพร่กระจายข้ามเครื่องคอมพิวเตอร์หลายเครื่องอยู่ในขณะนี้ <strong>ควรดำเนินการใดเพื่อจำกัดความเสียหายเพิ่มเติม?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="กู้คืนไฟล์จากข้อมูลสำรองล่าสุด">Restore files from the latest backup.</li><li data-review-option="opt-b" data-review-option-th="แยกเครื่องคอมพิวเตอร์ที่ได้รับผลกระทบออกจากเครือข่าย">Isolate the affected workstations.</li><li data-review-option="opt-c" data-review-option-th="จัดประชุมสรุปบทเรียนหลังเหตุการณ์">Conduct a lessons-learned meeting.</li><li data-review-option="opt-d" data-review-option-th="ติดตั้งระบบปฏิบัติการใหม่บนทุกเครื่องที่ได้รับผลกระทบ">Reinstall all affected operating systems.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Isolate the affected workstations.</strong></p><p lang="th" data-review-explanation>เมื่อภัยคุกคามกำลังแพร่กระจาย วัตถุประสงค์เร่งด่วนคือ Containment เพื่อหยุดการลุกลามไปยังระบบอื่น ส่วนการกู้คืน Backup (A) เป็น Recovery ซึ่งเสี่ยงติดซ้ำหากยังไม่กักกันและกำจัดต้นตอ การลง OS ใหม่ (D) เป็น Eradication/Recovery หลังหยุดการลามแล้ว และ Lessons Learned (C) เป็น Post-Incident Review</p></details>
</div>
<div data-review-question="d53-q2-csirt-role" data-review-correct="opt-c">
<p lang="en" data-review-stem>During a confirmed customer data breach, executives need advice on statutory breach-notification deadlines and legal obligations before issuing external statements. <strong>Which CSIRT role is most directly responsible for providing this guidance?</strong></p>
<p lang="th" data-review-stem-th hidden>ระหว่างเหตุการณ์ข้อมูลลูกค้ารั่วไหลที่ได้รับการยืนยันแล้ว ผู้บริหารต้องการคำแนะนำเรื่องกำหนดเวลาแจ้งเหตุตามกฎหมายและข้อผูกพันทางกฎหมายก่อนออกแถลงการณ์ภายนอก <strong>บทบาทใดในทีม CSIRT รับผิดชอบให้คำแนะนำนี้โดยตรงที่สุด?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="Public Relations / Communications">Public Relations / Communications</li><li data-review-option="opt-b" data-review-option-th="Technical Leads / Security Analysts">Technical Leads / Security Analysts</li><li data-review-option="opt-c" data-review-option-th="Legal Counsel">Legal Counsel</li><li data-review-option="opt-d" data-review-option-th="Human Resources">Human Resources</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Legal Counsel</strong></p><p lang="th" data-review-explanation>ฝ่ายกฎหมายรับผิดชอบให้คำแนะนำด้านข้อผูกพันทางกฎหมายและเงื่อนไขการแจ้งเตือนหน่วยงานกำกับดูแลโดยตรง จากนั้นจึงประสานกับ PR/Communications ในการร่างและเผยแพร่ข้อความสื่อสารภายนอกที่ได้รับอนุมัติ</p></details>
</div>
<div data-review-question="d53-q3-eradication-vs-recovery" data-review-correct="opt-a">
<p lang="en" data-review-stem>After isolating affected endpoints in a ransomware incident traced to an unpatched VPN appliance, responders patch the VPN vulnerability, remove persistence mechanisms, and revoke compromised session tokens. <strong>Which incident response activity do these actions primarily represent?</strong></p>
<p lang="th" data-review-stem-th hidden>หลังจากแยกเครื่องปลายทางที่ได้รับผลกระทบในเหตุ Ransomware ที่สืบพบว่าเข้าผ่านอุปกรณ์ VPN ที่ไม่ได้แพตช์ ทีมตอบสนองจึงติดตั้งแพตช์อุดช่องโหว่ VPN ลบกลไกแฝงตัว และเพิกถอนโทเค็นเซสชันที่ถูกบุกรุก <strong>การดำเนินการเหล่านี้จัดอยู่ในกิจกรรมตอบสนองใดเป็นหลัก?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="Eradication">Eradication</li><li data-review-option="opt-b" data-review-option-th="Short-term Containment">Short-term Containment</li><li data-review-option="opt-c" data-review-option-th="Recovery">Recovery</li><li data-review-option="opt-d" data-review-option-th="Detection &amp; Analysis">Detection &amp; Analysis</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Eradication</strong></p><p lang="th" data-review-explanation>การลบกลไกแฝงตัว การอุดช่องโหว่ VPN ที่เป็นทางเข้า และการเพิกถอน Session/Token ที่ถูกยึดครองมีเป้าหมายเพื่อกำจัดภัยคุกคามและปิดต้นตอของเหตุการณ์ ก่อนเข้าสู่การกู้คืนและเปิดบริการในขั้น Recovery</p></details>
</div>
<div data-review-question="d53-q4-immutable-backup" data-review-correct="opt-d">
<p lang="en" data-review-stem>An organization plans to restore a file server from an immutable cloud backup taken the night before ransomware encryption began. <strong>What should the team verify before returning the restored system to production?</strong></p>
<p lang="th" data-review-stem-th hidden>องค์กรวางแผนกู้คืน File Server จาก Immutable Cloud Backup ที่สำรองไว้เมื่อคืนก่อนเริ่มเกิดการเข้ารหัสของ Ransomware <strong>ทีมงานควรตรวจสอบสิ่งใดก่อนนำระบบที่กู้คืนกลับเข้าสู่ Production?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="ข้ามการสแกนมัลแวร์เพราะ Immutable Backup รับประกันว่าข้อมูลปลอดภัยคุกคามเสมอ">Skip malware scanning because immutable backups guarantee malware-free data.</li><li data-review-option="opt-b" data-review-option-th="ต่อเครื่องเดิมที่ติดเชื้อกลับเข้าเครือข่าย Production เพื่อเปรียบเทียบไฟล์แบบเรียลไทม์">Reconnect the compromised host to production to compare files in real time.</li><li data-review-option="opt-c" data-review-option-th="รอจัดประชุมทบทวนหลังเหตุการณ์ครบ 2 สัปดาห์ก่อนเริ่มแก้ช่องโหว่ต้นเหตุ">Wait until a formal two-week post-incident meeting before fixing the root cause.</li><li data-review-option="opt-d" data-review-option-th="ยืนยันว่าช่องโหว่ต้นเหตุถูกแก้ไขแล้ว และตรวจสอบความสะอาดและความสมบูรณ์ของข้อมูลสำรองก่อนเปิดใช้งาน">Confirm the underlying weakness is remediated and validate backup cleanliness and system integrity.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Confirm the underlying weakness is remediated and validate backup cleanliness and system integrity.</strong></p><p lang="th" data-review-explanation>Immutable Backup ป้องกันการแก้ไขหรือลบข้อมูลสำรองหลังบันทึก แต่ไม่ได้การันตีว่าไม่มีมัลแวร์แฝงมาก่อนรอบสำรอง จึงต้องตรวจความสะอาด ความสมบูรณ์ และยืนยันว่าอุดจุดอ่อนต้นเหตุแล้วก่อนคืนสู่ Production</p></details>
</div>
<div data-review-question="d53-q5-nist-csf2" data-review-correct="opt-b">
<p lang="en" data-review-stem>A governance team is aligning its incident response program with NIST SP 800-61 Rev. 3 and NIST CSF 2.0. <strong>Which statement most accurately describes this relationship?</strong></p>
<p lang="th" data-review-stem-th hidden>ทีมกำกับดูแลกำลังปรับโปรแกรม Incident Response ให้สอดคล้องกับ NIST SP 800-61 Rev. 3 และ NIST CSF 2.0 <strong>ข้อความใดอธิบายความสัมพันธ์นี้ได้ถูกต้องที่สุด?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="องค์กรต้องทำ Govern, Identify และ Protect ให้เสร็จสมบูรณ์ทั้งหมดก่อนจึงจะเริ่ม Detect หรือ Respond ได้">Organizations must finish Govern, Identify, and Protect completely before Detect or Respond can occur.</li><li data-review-option="opt-b" data-review-option-th="Detect, Respond และ Recover เป็นแกนจัดการเหตุการณ์ภายใต้ CSF 2.0 โดยมี Govern, Identify, Protect และการปรับปรุงต่อเนื่องช่วยสนับสนุน">Detect, Respond, and Recover address incidents within CSF 2.0, supported continuously by Govern, Identify, Protect, and continuous improvement.</li><li data-review-option="opt-c" data-review-option-th="NIST SP 800-61 Rev. 3 กำหนดให้ทุกองค์กรต้องปฏิบัติตามลำดับ 6 ขั้นตอนตายตัวห้ามข้ามหรือย้อนกลับ">NIST SP 800-61 Rev. 3 prescribes a rigid six-step mandatory pipeline that cannot overlap or repeat.</li><li data-review-option="opt-d" data-review-option-th="การเก็บรักษาหลักฐานดิจิทัลใช้เฉพาะเมื่อต้องการฟ้องร้องคดีอาญาในชั้นศาลเท่านั้น">Forensic evidence preservation applies only when pursuing criminal prosecution in court.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Detect, Respond, and Recover address incidents within CSF 2.0, supported continuously by Govern, Identify, Protect, and continuous improvement.</strong></p><p lang="th" data-review-explanation>NIST SP 800-61 Rev. 3 เชื่อม IR เข้ากับกรอบ CSF 2.0 โดย Detect, Respond และ Recover เป็นแกนจัดการเหตุการณ์ และทำงานสอดประสานอย่างต่อเนื่องกับ Govern, Identify, Protect และการปรับปรุงต่อเนื่อง ไม่ใช่ Pipeline 6 ขั้นตอนแบบบังคับตายตัว</p></details>
</div>
</div>

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-3-evidence-handling-chain-of-custody">5.3.4 Evidence Handling, Chain of Custody &amp; Forensic Readiness: นิติวิทยาศาสตร์ดิจิทัล</h3>

#### A. ความพร้อมด้านนิติวิทยาศาสตร์ดิจิทัล (Forensic Readiness)

**Forensic Readiness** คือความสามารถขององค์กรในการเก็บรักษาและใช้ประโยชน์จากหลักฐานดิจิทัลได้อย่างทันท่วงทีและน่าเชื่อถือเมื่อเกิดเหตุ องค์ประกอบสำคัญประกอบด้วย **บุคลากรที่ผ่านการฝึกอบรม**, **ขั้นตอนการเก็บหลักฐานที่เป็นมาตรฐาน**, **เครื่องมือที่เหมาะสมและตรวจสอบแล้ว**, **ชุดอุปกรณ์ฉุกเฉิน (Forensic Jump Bags)**, **คลังจัดเก็บหลักฐานที่ปลอดภัย**, **การจัดทำเอกสารอย่างต่อเนื่อง**, **การซิงโครไนซ์เวลา (Time Synchronization / NTP)**, **กรอบการอนุมัติที่ชัดเจน** และ **การควบคุมความสมบูรณ์ของหลักฐาน**

หลักฐานดิจิทัลที่ได้รับการเก็บรักษาอย่างถูกต้องไม่ได้มีประโยชน์เฉพาะการดำเนินคดีในชั้นศาลเท่านั้น แต่ยังสนับสนุน **การสืบสวนภายใน (Internal Investigation)**, **การตัดสินใจเชิงปฏิบัติการของทีม IR**, **ข้อกำหนดของหน่วยงานกำกับดูแล** และ **กระบวนการทางกฎหมายหรือวินัย** เมื่อจำเป็น

#### B. ความสมบูรณ์ของหลักฐานและการทำสำเนาแบบบิตต่อบิต (Evidence Integrity &amp; Bit-stream Acquisition)

สำหรับการเก็บหลักฐานจากสื่อบันทึกข้อมูลแบบออฟไลน์ (Offline Storage Acquisition) เป้าหมายคือการหลีกเลี่ยงการแก้ไขข้อมูลต้นฉบับและสร้างสำเนาที่ตรวจสอบความถูกต้องได้เพื่อใช้ในการตรวจพิสูจน์:

<figure class="reading-figure" data-teaching-focus="d53-offline-acquisition">
<svg id="d53-offline-acquisition-svg" viewBox="0 0 680 226" width="680" height="226" role="img" aria-label="Illustrative offline storage acquisition workflow: Original Storage Device connects through a Write-Blocker to Bit-stream Acquisition, producing a Forensic Image and Preserved Reference Copy, verified by equivalent-data SHA-256 Hash Verification, before forensic examiners analyze only the Working Copy.">
<rect x="10" y="10" width="660" height="30" rx="6" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-amber, #d97706)" stroke-width="1.3"/>
<text x="340" y="30" text-anchor="middle" fill="var(--re-viz-amber, #d97706)" font-size="12" font-weight="700">ILLUSTRATIVE OFFLINE STORAGE ACQUISITION WORKFLOW</text>
<rect x="10" y="54" width="118" height="78" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-red, #dc2626)" stroke-width="1.8"/>
<text x="69" y="80" text-anchor="middle" fill="var(--re-viz-red, #dc2626)" font-size="12.5" font-weight="700">Original Media</text>
<text x="69" y="99" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12">สื่อต้นฉบับ</text>
<text x="69" y="118" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Seal &amp; Store</text>
<line x1="128" y1="93" x2="144" y2="93" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="147,93 140,88 140,98" fill="var(--re-viz-blue, #2563eb)"/>
<rect x="147" y="54" width="116" height="78" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-amber, #d97706)" stroke-width="1.8"/>
<text x="205" y="80" text-anchor="middle" fill="var(--re-viz-amber, #d97706)" font-size="12.5" font-weight="700">Write-Blocker</text>
<text x="205" y="99" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12">กันการเขียนทับ</text>
<text x="205" y="118" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Read-Only</text>
<line x1="263" y1="93" x2="279" y2="93" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="282,93 275,88 275,98" fill="var(--re-viz-blue, #2563eb)"/>
<rect x="282" y="54" width="124" height="78" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.8"/>
<text x="344" y="80" text-anchor="middle" fill="var(--re-viz-blue, #2563eb)" font-size="12.5" font-weight="700">Bit-stream Image</text>
<text x="344" y="99" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12">สำเนาบิตต่อบิต</text>
<text x="344" y="118" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">+ Ref Copy</text>
<line x1="406" y1="93" x2="422" y2="93" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="425,93 418,88 418,98" fill="var(--re-viz-blue, #2563eb)"/>
<rect x="425" y="54" width="114" height="78" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-green, #16a34a)" stroke-width="1.8"/>
<text x="482" y="80" text-anchor="middle" fill="var(--re-viz-green, #16a34a)" font-size="12.5" font-weight="700">Hash Verify</text>
<text x="482" y="99" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12">เทียบ SHA-256</text>
<text x="482" y="118" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Equal Stream</text>
<line x1="539" y1="93" x2="555" y2="93" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="558,93 551,88 551,98" fill="var(--re-viz-blue, #2563eb)"/>
<rect x="558" y="54" width="112" height="78" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.8"/>
<text x="614" y="80" text-anchor="middle" fill="var(--re-viz-blue, #2563eb)" font-size="12.5" font-weight="700">Working Copy</text>
<text x="614" y="99" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12">วิเคราะห์บนสำเนา</text>
<text x="614" y="118" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Not Original</text>
<rect x="10" y="150" width="660" height="62" rx="8" fill="var(--panel, #ffffff)" stroke="var(--line, #cbd5e1)" stroke-width="1.4"/>
<text x="340" y="175" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12" font-weight="600">Original Media (ซีลรักษา) · Preserved Reference Copy (สำเนาอ้างอิง) · Working Copy (วิเคราะห์เท่านั้น)</text>
<text x="340" y="198" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">เทียบค่าแฮชบนข้อมูลที่สมมูลกัน (ไม่ใช่เทียบไฟล์ Container บีบอัดกับสื่อ Raw โดยตรง)</text>
</svg>
<figcaption>ขั้นตอนจำลองการทำสำเนาสื่อบันทึกแบบออฟไลน์ (Offline Bit-stream Acquisition) โดยใช้ Write-Blocker และวิเคราะห์เฉพาะบน Working Copy</figcaption>
</figure>

- **บทบาทของ Write-Blocker:** อุปกรณ์ (หรือกลไกซอฟต์แวร์ในบางกรณี) ที่สกัดกั้นคำสั่งเขียนลงสื่อต้นฉบับ เพื่อช่วยลดความเสี่ยงในการเปลี่ยนแปลงข้อมูลหรือ Timestamp ระหว่างการอ่านทำสำเนา
- **Forensic Image vs. File Backup:** การทำสำเนาแบบ **Bit-stream Acquisition (Forensic Image)** พยายามเก็บข้อมูลที่เข้าถึงได้ในระดับสื่อจัดเก็บ (Storage Level) รวมถึงพื้นที่นอกเหนือจากไฟล์ปกติที่มองเห็น (เช่น Unallocated Space หรือ Slack Space หากเทคโนโลยีสื่อและเครื่องมือรองรับ) ซึ่งต่างจากการ Backup ไฟล์ปกติที่คัดลอกเฉพาะไฟล์ที่ระบบไฟล์มองเห็น ทั้งนี้ข้อมูลที่เข้าถึงได้จริงขึ้นกับเทคโนโลยีสื่อจัดเก็บ (HDD/SSD/NVMe), อินเทอร์เฟซ, สภาพอุปกรณ์, การเข้ารหัส (Encryption) และเครื่องมือที่ใช้
- **การเทียบค่าแฮชบนข้อมูลที่สมมูลกัน (Equivalent-Data Hash Comparison):** หากบันทึกเป็น Forensic Container (เช่น E01/AFF4 ที่มีการบีบอัดหรือมี Header/Metadata เพิ่มเติม) ต้องเทียบค่าแฮชของ **ข้อมูลต้นฉบับที่อ่านได้ (Acquired Data Stream)** กับค่าแฮชของข้อมูลภายในที่เครื่องมือ Forensics ตรวจสอบ ไม่ใช่เทียบแฮชของไฟล์ Container ทั้งก้อนกับสื่อ Raw โดยตรง
- **Offline Acquisition vs. การเก็บหลักฐานรูปแบบอื่น:** **ไม่ควรสรุปว่าต้องปิดเครื่องเสมอหรือห้ามแตะต้องระบบที่เปิดอยู่เด็ดขาด** — ในโลกจริงต้องแยก **Offline Disk Acquisition** ออกจาก **Live System Acquisition** (การเก็บขณะระบบเปิดอยู่เพื่อรักษาข้อมูลที่หายเมื่อปิดไฟหรือข้อมูลบนดิสก์ที่เข้ารหัส), **Volatile Memory (RAM) Collection**, **Remote Evidence Collection** และ **Cloud Evidence Collection** (เช่น API snapshots และ Audit Logs) โดยชั่งน้ำหนักระหว่าง *การรักษาหลักฐานที่ผันผวนสูง* กับ *การลดการเปลี่ยนแปลงต่อระบบต้นฉบับ*

#### C. ทดลองตรวจยืนยันความสมบูรณ์ของหลักฐานด้วย SHA-256

ค่าแฮช SHA-256 ที่ตรงกัน (**Hash Match**) สนับสนุนอย่างแข็งแรงว่าชุดข้อมูลที่นำมาเปรียบเทียบไม่มีการเปลี่ยนแปลง ส่วนค่าแฮชที่ต่างกัน (**Hash Mismatch**) บ่งชี้ว่าข้อมูลแตกต่างกันและต้องสืบสวนหาสาเหตุ อย่างไรก็ตาม **ค่าแฮชที่ตรงกันไม่ได้พิสูจน์โดยลำพัง** ถึงความแท้จริงของแหล่งต้นกำเนิด ความชอบด้วยกฎหมายในการเก็บรวบรวม ความครบถ้วนของ Chain of Custody การระบุตัวผู้กระทำ (Attribution) หรือการรับฟังพยานหลักฐานในชั้นศาล

<div class="re-interactive" data-re-interactive="ir-evidence-hash"></div>

#### D. โซ่การเก็บรักษาพยานหลักฐาน (Chain of Custody)

**Chain of Custody** คือเอกสารบันทึกประวัติการครอบครองและการส่งมอบพยานหลักฐานอย่างต่อเนื่อง ตั้งแต่ขณะเก็บกู้จนถึงการเก็บรักษา การวิเคราะห์ และการนำเสนอ (หากมีกระบวนการทางกฎหมาย) โดยระบุรายละเอียดสำคัญ เช่น **รหัสหลักฐาน**, **วันเวลา**, **ผู้เก็บและผู้ส่งมอบ**, **ผู้รับมอบ**, **สถานที่**, **วัตถุประสงค์**, **สภาพของหลักฐาน/หมายเลขซีล** และ **หลักฐานการรับรองหรือลงนาม**

หากตรวจพบช่องว่างในเอกสาร (Missing Custody Record) ทีมต้องสืบสวนข้อเท็จจริงและ **บันทึกช่องว่างที่เกิดขึ้นอย่างโปร่งใส ห้ามเติมชื่อ เวลา หรือปลอมแปลงบันทึกย้อนหลังเด็ดขาด** ทั้งนี้ **ความไม่สมบูรณ์ของโซ่การเก็บรักษาหลักฐานอาจส่งผลต่อความน่าเชื่อถือ น้ำหนักพยานหลักฐาน หรือการรับฟังพยานหลักฐาน ขึ้นอยู่กับข้อเท็จจริงและข้อกำหนดทางกฎหมายที่เกี่ยวข้อง** (ไม่ได้แปลว่าศาลในทุกเขตอำนาจจะต้องปฏิเสธพยานหลักฐานนั้นโดยอัตโนมัติเสมอไป)

<div class="re-interactive" data-re-interactive="ir-chain-of-custody"></div>

#### E. เปรียบเทียบ Hash Verification กับ Chain of Custody

| มิติการเปรียบเทียบ | Hash Verification (การตรวจค่าแฮช) | Chain of Custody (โซ่การเก็บรักษาหลักฐาน) |
| :--- | :--- | :--- |
| **ลักษณะการควบคุม** | การตรวจยืนยันความสมบูรณ์เชิงเทคนิค (Technical integrity verification) | เอกสารประวัติการครอบครองและส่งมอบหลักฐาน (Documented handling history) |
| **คำถามหลักที่ตอบ** | ชุดข้อมูลที่นำมาเทียบมีการเปลี่ยนแปลงหรือไม่? | ใครเป็นผู้ถือครองหลักฐาน เมื่อใด ที่ไหน และเพื่อวัตถุประสงค์ใด? |
| **กลไกที่ใช้** | ค่าแฮชเชิงวิทยาการเข้ารหัส (Cryptographic digest เช่น SHA-256) | บันทึกการส่งมอบ, หมายเลขซีล และการลงนามรับรอง |
| **สิ่งที่สนับสนุน** | ความสมบูรณ์ของข้อมูล (Integrity) | ความรับผิดชอบและการตรวจสอบย้อนกลับ (Accountability &amp; Traceability) |

ทั้งสองกลไก **ทำงานเสริมซึ่งกันและกัน** และ **ไม่มีกลไกใดที่รับประกันการรับฟังพยานหลักฐานในชั้นศาลได้โดยลำพัง**

#### F. ลำดับความไม่เสถียรของข้อมูล (Order of Volatility &amp; RFC 3227)

หลัก **Order of Volatility** แนะนำให้พิจารณาเก็บหลักฐานที่สูญหายหรือเปลี่ยนแปลงได้เร็วที่สุดก่อนหลักฐานที่คงทนกว่า บทเรียนนี้สรุปเป็น **6 หมวดหลัก** เพื่อช่วยสร้างกรอบคิด โดยต้องทราบข้อเท็จจริงสำคัญ 2 ประการควบคู่กัน:
1. **ความต่างจาก RFC 3227 ฉบับเต็ม:** เอกสาร **RFC 3227 (Section 2.1)** นำเสนอลำดับเป็น *ตัวอย่างประกอบ* และระบุหมวด **Physical Configuration &amp; Network Topology** ไว้ระหว่าง Remote Logging กับ Archival Media ด้วย (บทเรียนนี้จึงอธิบายความต่างนี้โดยตรง ไม่แอบอ้างว่ารายการ 6 ข้อคือสำเนาคำต่อคำของ RFC)
2. **หลักการจัดลำดับ ไม่ใช่คำสั่งบังคับตายตัว:** การตัดสินใจเก็บจริงต้องคำนึงถึง **ความปลอดภัย (Safety)**, **สิทธิ์อนุมัติ (Authorization)**, **ความเกี่ยวข้องกับเหตุการณ์ (Relevance)**, **ความเป็นไปได้ทางเทคนิค (Feasibility — เช่น CPU Registers/Cache แทบเก็บไม่ได้ในงาน IR ปกติ)**, **ผลกระทบทางธุรกิจ**, **ผลข้างเคียงจากการเก็บ (Collection Side Effects)** และบริบทระบบสมัยใหม่ (เช่น Cloud, Ephemeral Containers, Disk Encryption และ Retention Limits ของ Remote Logs)

<div class="re-interactive" data-re-interactive="ir-volatility-explorer"></div>

**สรุป 6 หมวดหลักของ Order of Volatility (อ่านครบถ้วนแม้ไม่กดโต้ตอบ — เรียงจากผันผวนสูงไปคงทนกว่า):**

| ลำดับ | หมวดหลักฐาน | ลักษณะความผันผวนและคุณค่าทางการสืบสวน | ข้อพิจารณาเชิงปฏิบัติและหมายเหตุ RFC 3227 |
| :---: | :--- | :--- | :--- |
| **1** | **CPU Registers &amp; Cache** | เปลี่ยนระดับนาโนวินาทีและหายทันทีเมื่อไม่มีไฟ สะท้อนคำสั่งระดับต่ำที่กำลังประมวลผล | ในงาน IR ทั่วไปแทบไม่สามารถดึงเก็บได้อย่างสมบูรณ์โดยไม่รบกวนระบบ (Routine IR infeasibility) |
| **2** | **Routing Tables, ARP Cache, Kernel State &amp; RAM** | หายเมื่อปิดเครื่อง/รีสตาร์ต มีคุณค่าสูงมากสำหรับมัลแวร์ในหน่วยความจำ (Fileless), โพรเซส, การเชื่อมต่อสด และกุญแจบางชนิด | การเก็บ Memory Acquisition บนระบบเปิดอยู่ช่วยรักษาหลักฐานสำคัญ แต่ตัวเครื่องมือเองย่อมเปลี่ยนบางส่วนของ RAM จึงต้องบันทึกการกระทำไว้ |
| **3** | **Temporary File Systems (&amp; Swap / Paging Context)** | ไฟล์ชั่วคราวถูกสร้างและลบบ่อย อาจพบสคริปต์ตัวกลางหรือเพย์โหลดที่แตกไฟล์ไว้ชั่วคราว | **ข้อแตกต่างสำคัญ:** RFC 3227 จัด *Temporary File Systems* ไว้ลำดับนี้ ส่วน **Swap Space / Pagefile** ในระบบปฏิบัติการสมัยใหม่มักอยู่บนดิสก์ถาวร (Disk-backed) แม้เนื้อหาเปลี่ยนตามการสลับหน่วยความจำ |
| **4** | **Persistent Storage (HDDs &amp; SSDs)** | คงอยู่ได้แม้ปิดไฟ เก็บ OS, ไฟล์มัลแวร์, Local Logs และ Registry แต่ยังถูกเขียนทับ เข้ารหัส หรือเกิด TRIM บน SSD ได้ | หากเก็บแบบ Offline ใช้ Write-Blocker ทำ Bit-stream Image แต่ต้องคำนึงถึง Full-Disk Encryption ก่อนตัดสินใจปิดเครื่อง |
| **5** | **Remote Logging &amp; Monitoring Data** | เก็บบนระบบรวมศูนย์/คลาวด์ (SIEM, Firewall, VPN, EDR, Cloud Audit) ช่วยเห็นภาพรวมข้ามระบบ | มีข้อจำกัดตามรอบ **Retention Policy / Log Rotation** ต้องรีบส่งออกหรือล็อกการเก็บรักษา (Preserve/Hold) ก่อนหมดอายุ |
| **6** | **Archival Media, Backups &amp; Tapes** | คงทนและเปลี่ยนแปลงน้อยที่สุดใน 6 หมวดหลัก ใช้เทียบ Baseline หรือเป็นแหล่งกู้คืนหลังตรวจความสะอาด | **RFC 3227 Section 2.1** ยังระบุหมวด *Physical Configuration &amp; Network Topology* ไว้ก่อน Archival Media ด้วย |

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-3-ir-exercises-tabletop-simulation">5.3.5 Incident Response Exercises: Tabletop vs. Technical Simulation: การฝึกซ้อมแผนรับมือเหตุฉุกเฉิน</h3>

แผน IRP ที่ไม่เคยถูกทดสอบมักเปิดเผยจุดบกพร่องเอาในวันเกิดเหตุจริง การฝึกซ้อม (**Incident Response Exercises**) จึงมีเป้าหมายเพื่อทดสอบความพร้อมก่อนเกิดเหตุ และช่วยค้นหาปัญหาสำคัญ 7 ด้าน ได้แก่ **ช่องว่างในแผน IRP**, **ความรับผิดชอบไม่ชัดเจน**, **ปัญหาการสื่อสาร**, **ทรัพยากรไม่เพียงพอ**, **ขั้นตอนที่ไม่มีประสิทธิภาพ**, **จุดอ่อนทางเทคนิค** และ **ความจำเป็นในการฝึกอบรมเพิ่มเติม**

<div class="re-ir-dual-svg">
<figure class="re-ir-figure-card" data-teaching-focus="d53-ttx-visual">
<svg id="d53-ttx-svg" viewBox="0 0 340 202" width="340" height="202" role="img" aria-label="Tabletop Exercise discussion illustration showing Facilitator guiding Executives, IT and Security, Legal Counsel, and Public Relations around a scenario table without attacking production systems.">
<rect x="88" y="68" width="164" height="62" rx="28" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.8"/>
<text x="170" y="95" text-anchor="middle" fill="var(--re-viz-blue, #2563eb)" font-size="13" font-weight="700">Tabletop Scenario</text>
<text x="170" y="114" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Discussion-Based</text>
<rect x="92" y="12" width="156" height="34" rx="7" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-amber, #d97706)" stroke-width="1.5"/>
<text x="170" y="34" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12" font-weight="600">Facilitator (ผู้ดำเนินซ้อม)</text>
<rect x="8" y="80" width="70" height="38" rx="7" fill="var(--panel-2, #f8fafc)" stroke="var(--line, #94a3b8)" stroke-width="1.4"/>
<text x="43" y="103" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12" font-weight="600">Execs</text>
<rect x="262" y="80" width="70" height="38" rx="7" fill="var(--panel-2, #f8fafc)" stroke="var(--line, #94a3b8)" stroke-width="1.4"/>
<text x="297" y="103" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12" font-weight="600">IT / Sec</text>
<rect x="28" y="150" width="128" height="38" rx="7" fill="var(--panel-2, #f8fafc)" stroke="var(--line, #94a3b8)" stroke-width="1.4"/>
<text x="92" y="174" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12" font-weight="600">Legal Counsel</text>
<rect x="184" y="150" width="128" height="38" rx="7" fill="var(--panel-2, #f8fafc)" stroke="var(--line, #94a3b8)" stroke-width="1.4"/>
<text x="248" y="174" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12" font-weight="600">PR / Comms</text>
<line x1="170" y1="46" x2="170" y2="68" stroke="var(--re-viz-amber, #d97706)" stroke-width="1.5"/>
</svg>
<figcaption><strong>Tabletop Exercise (TTX):</strong> อภิปรายสถานการณ์สมมติร่วมกันหลายสายงาน ความเสี่ยงต่อระบบงานจริงต่ำมากเพราะไม่ต้องรันการโจมตีบนระบบ Production</figcaption>
</figure>

<figure class="re-ir-figure-card" data-teaching-focus="d53-tech-sim-visual">
<svg id="d53-tech-sim-svg" viewBox="0 0 340 202" width="340" height="202" role="img" aria-label="Controlled technical simulation lab diagram showing isolated Cyber Range and Purple Team test network governed by Authorization, Rules of Engagement, and Safety Controls verifying SIEM, EDR, and isolation scripts.">
<rect x="10" y="10" width="320" height="182" rx="10" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-green, #16a34a)" stroke-width="1.6" stroke-dasharray="5 3"/>
<text x="170" y="33" text-anchor="middle" fill="var(--re-viz-green, #16a34a)" font-size="12" font-weight="700">CONTROLLED LAB / CYBER RANGE</text>
<rect x="22" y="48" width="132" height="50" rx="7" fill="var(--panel, #ffffff)" stroke="var(--re-viz-amber, #d97706)" stroke-width="1.5"/>
<text x="88" y="70" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12" font-weight="700">Simulated Event</text>
<text x="88" y="89" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Purple / Lab Test</text>
<line x1="154" y1="73" x2="182" y2="73" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.8"/>
<polygon points="186,73 179,68 179,78" fill="var(--re-viz-blue, #2563eb)"/>
<rect x="186" y="48" width="132" height="50" rx="7" fill="var(--panel, #ffffff)" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.5"/>
<text x="252" y="70" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12" font-weight="700">SIEM / EDR / Lab</text>
<text x="252" y="89" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Detect &amp; Isolate</text>
<rect x="22" y="114" width="296" height="62" rx="7" fill="var(--panel, #ffffff)" stroke="var(--line, #94a3b8)" stroke-width="1.4"/>
<text x="170" y="139" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12.2" font-weight="700">Safety Controls &amp; Rules of Engagement</text>
<text x="170" y="161" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Scope · Written Approval · Monitoring</text>
</svg>
<figcaption><strong>Technical Testing / Simulation:</strong> ทดสอบเครื่องมือและทักษะภาคปฏิบัติในขอบเขตที่ควบคุมและได้รับอนุมัติ ไม่จำเป็นต้องโจมตีระบบ Production จริง</figcaption>
</figure>
</div>

#### 1. การฝึกซ้อมบนโต๊ะ (Tabletop Exercise — TTX)

การฝึกซ้อมเชิงอภิปราย (**Discussion-based**) โดยมีผู้ดำเนินซ้อม (**Facilitator**) นำเสนอสถานการณ์สมมติ (เช่น *"Ransomware เข้ารหัส Critical Servers หลายเครื่องและมีข้อมูลลูกค้ารั่วไหล"*) ให้ผู้บริหาร ฝ่ายไอที/ความปลอดภัย ฝ่ายกฎหมาย และฝ่ายสื่อสารองค์กรร่วมกันอภิปรายบทบาท การยกระดับเหตุการณ์ การตัดสินใจ การสื่อสารฉุกเฉิน และการตรวจสอบความสมบูรณ์ของแผน IRP คำถามสำคัญที่มักใช้ในวงอภิปราย ได้แก่ *จะเกิดอะไรขึ้น? ใครรับผิดชอบตอบสนอง? ต้องแจ้งใครบ้าง? ต้องดำเนินการใด? ควรแยกระบบใด? และต้องเก็บข้อมูล/หลักฐานใดบ้าง?*

TTX มีค่าใช้จ่ายค่อนข้างต่ำและ **มีความเสี่ยงต่อระบบปฏิบัติการจริงต่ำมาก (Very Low Direct Operational Risk)** เพราะไม่ต้องรันการโจมตีบนระบบ Production (อย่างไรก็ตาม ควรหลีกเลี่ยงการกล่าวแบบสุดโต่งว่า "เสี่ยงเป็นศูนย์" เพราะยังมีต้นทุนเวลาหรือข้อจำกัดด้านการประสานงานที่ต้องบริหาร)

#### 2. การทดสอบและจำลองเชิงเทคนิค (Technical Testing / Controlled Live Simulation)

การทดสอบภาคปฏิบัติจริง (**Hands-on**) เพื่อพิสูจน์ว่า Technical Controls และ Procedures ทำงานได้จริงตามที่ออกแบบไว้ ไม่ใช่มีอยู่แค่บนเอกสาร เช่น การทดสอบใน **Cyber Range**, การซ้อมร่วมแบบ **Purple Team**, หรือการทดสอบเชิงเทคนิคแบบควบคุม ได้แก่ **Backup Restoration Testing**, **Incident Detection Testing (SIEM/EDR)**, **Alerting Mechanism Testing**, **Network Isolation Testing**, **Account Disabling Testing**, **Malware Containment Testing** และ **Disaster Recovery Testing**

การทดสอบเชิงเทคนิค **ไม่จำเป็นต้องโจมตีระบบ Production จริงเสมอไป** และต้องอยู่ภายใต้ **ขอบเขตที่ชัดเจน (Defined Scope)**, **การอนุมัติเป็นลายลักษณ์อักษร (Authorization)**, **สภาพแวดล้อมที่ควบคุมได้ (Controlled Environment)**, **มาตรการความปลอดภัย (Safety Controls)**, **กฎการปฏิบัติ (Rules of Engagement)** และ **การเฝ้าระวังอย่างใกล้ชิด**

#### ตารางเปรียบเทียบ Tabletop Exercise กับ Technical Testing / Simulation

| มิติการเปรียบเทียบ | Tabletop Exercise (TTX) | Technical Testing / Controlled Simulation |
| :--- | :--- | :--- |
| **รูปแบบการฝึกซ้อม (Format)** | เชิงอภิปรายสถานการณ์สมมติ (Discussion-based) | ลงมือปฏิบัติและทดสอบระบบจริง/จำลอง (Hands-on) |
| **ผู้เข้าร่วมหลัก (Participants)** | ผู้บริหาร, ผู้นำทีมไอที/ความปลอดภัย, ฝ่ายกฎหมาย, ฝ่ายสื่อสาร/PR | นักวิเคราะห์ SOC, วิศวกรความปลอดภัย, ผู้ดูแลระบบ, ทีม IR/Purple Team |
| **วัตถุประสงค์หลัก (Primary Objective)** | ตรวจบทบาท อำนาจตัดสินใจ การยกระดับ และการสื่อสารตามแผน IRP | พิสูจน์การทำงานของเครื่องมือ (SIEM/EDR/Backup) สคริปต์ และทักษะทีมเทคนิค |
| **เครื่องมือที่ใช้ (Tools)** | เอกสาร IRP, Playbooks, Call Tree, โจทย์สถานการณ์จำลอง | Cyber Range, สภาพแวดล้อมทดสอบ, SIEM/EDR, เครื่องมือ Backup/Isolation |
| **ความเสี่ยงต่อระบบจริง (Operational Risk)** | ต่ำมาก (ไม่กระทบหรือเปลี่ยนแปลงระบบ Production โดยตรง) | ต่ำถึงสูงขึ้นอยู่กับสภาพแวดล้อม (Lab แยกเสี่ยงต่ำกว่าทดสอบใกล้ Production) |
| **ความซับซ้อน (Complexity)** | ต่ำถึงปานกลาง | ปานกลางถึงสูง (ต้องตั้งค่าสภาพแวดล้อมและมาตรการความปลอดภัย) |
| **ต้นทุนเปรียบเทียบ (Relative Cost)** | ค่อนข้างต่ำ | สูงกว่า TTX (เวลา วิศวกรรม สภาพแวดล้อมจำลอง หรือผู้เชี่ยวชาญภายนอก) |
| **ผลลัพธ์ที่คาดหวัง (Expected Outcomes)** | ช่องว่างของแผน IRP, ความชัดเจนของบทบาท และ Action Items ปรับปรุงขั้นตอน | ผลยืนยันความแม่นยำของการตรวจจับ เวลาตอบสนอง และการแก้ไขจุดอ่อนทางเทคนิค |

*ความถี่ในการฝึกซ้อม:* ตัวอย่างแนวปฏิบัติในเอกสารเรียนมักเสนอให้ทำ TTX ปีละ 1–2 ครั้งเป็นเกณฑ์อ้างอิงเบื้องต้น แต่ **ไม่ใช่ข้อกำหนดบังคับสากล** — ความถี่ที่เหมาะสมขึ้นอยู่กับระดับความเสี่ยง นโยบาย ข้อกำหนดทางกฎหมาย/มาตรฐาน และการเปลี่ยนแปลงสำคัญของระบบหรือขั้นตอนขององค์กร

#### ทดสอบการตัดสินใจ: นิติวิทยาศาสตร์ดิจิทัลและการเลือกการฝึกซ้อม (Forensics &amp; Exercise Selection Scenarios)

<div data-reading-quiz="d53-forensics-exercises-check" data-review-title="5.3.4–5.3.5 — Digital Forensics &amp; IR Exercise Selection Check">
<div data-review-question="d53-q6-writeblocker" data-review-correct="opt-b">
<p lang="en" data-review-stem>A forensic examiner needs to acquire an offline SSD removed from a suspected compromised workstation while preserving the original drive intact. <strong>Which sequence best reflects sound offline forensic acquisition practice?</strong></p>
<p lang="th" data-review-stem-th hidden>ผู้ตรวจพิสูจน์หลักฐานดิจิทัลต้องเก็บข้อมูลจาก SSD แบบออฟไลน์ที่ถอดออกจากเครื่องต้องสงสัยโดยยังคงสภาพไดรฟ์ต้นฉบับไว้ <strong>ลำดับใดสะท้อนแนวปฏิบัติการเก็บหลักฐานแบบออฟไลน์ที่ถูกต้องที่สุด?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="เปิดเครื่องจาก SSD ต้นฉบับเพื่อคัดลอกไฟล์เอกสารสำคัญลงแฟลชไดรฟ์">Boot from the original SSD and copy key documents to a USB drive.</li><li data-review-option="opt-b" data-review-option-th="ต่อผ่าน Write-Blocker ทำ Bit-stream Image ตรวจเทียบค่าแฮชข้อมูลที่สมมูลกัน แล้ววิเคราะห์เฉพาะบน Working Copy">Connect through a write-blocker, create a bit-stream image, verify equivalent-data hashes, and analyze only a working copy.</li><li data-review-option="opt-c" data-review-option-th="คำนวณค่าแฮชของไฟล์ Container ที่บีบอัดแล้วไปเทียบกับสื่อ Raw ต้นฉบับโดยตรงเพื่อยืนยันว่าตรงกัน">Compare the hash of a compressed forensic container file directly against the raw source media to confirm a match.</li><li data-review-option="opt-d" data-review-option-th="ปิดเครื่องเป้าหมายทุกครั้งโดยไม่คำนึงถึงหลักฐานในหน่วยความจำหรือการเข้ารหัสดิสก์">Always power off every target device immediately regardless of volatile memory or disk encryption.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Connect through a write-blocker, create a bit-stream image, verify equivalent-data hashes, and analyze only a working copy.</strong></p><p lang="th" data-review-explanation>การเก็บแบบออฟไลน์ใช้ Write-Blocker เพื่อป้องกันการเขียนทับ สร้าง Bit-stream Image ตรวจยืนยันค่าแฮชบนข้อมูลที่สมมูลกัน และทำการวิเคราะห์เฉพาะบน Working Copy ส่วนตัวเลือก C ผิดเพราะไฟล์ Container ที่มี Metadata/Compression จะมีแฮชไม่ตรงกับ Raw Stream และตัวเลือก D ละเลยบริบท Live Acquisition/RAM/Encryption</p></details>
</div>
<div data-review-question="d53-q7-hash-vs-coc" data-review-correct="opt-c">
<p lang="en" data-review-stem>During an internal audit of an incident case, the forensic image's SHA-256 hash matches the original acquisition digest, but a 24-hour transfer between the evidence locker and the lab is undocumented. <strong>Which conclusion is most accurate?</strong></p>
<p lang="th" data-review-stem-th hidden>ระหว่างการตรวจสอบคดีเหตุการณ์ภายใน พบว่าค่าแฮช SHA-256 ของ Forensic Image ตรงกับค่าแฮชขณะเก็บหลักฐาน แต่ไม่มีบันทึกการส่งมอบช่วง 24 ชั่วโมงระหว่างคลังหลักฐานกับห้องปฏิบัติการ <strong>ข้อสรุปใดถูกต้องที่สุด?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="ค่าแฮชที่ตรงกันพิสูจน์การรับฟังหลักฐานในชั้นศาลได้สมบูรณ์แล้ว จึงไม่จำเป็นต้องสอบสวนช่องว่างบันทึก">The matching hash independently guarantees legal admissibility, so the missing transfer record needs no investigation.</li><li data-review-option="opt-b" data-review-option-th="เจ้าหน้าที่ควรเติมชื่อและเวลาย้อนหลังลงในแบบฟอร์มเพื่อให้ Chain of Custody ครบสมบูรณ์">Staff should backfill estimated names and timestamps into the form so the chain of custody appears complete.</li><li data-review-option="opt-c" data-review-option-th="ค่าแฮชสนับสนุนความสมบูรณ์ของข้อมูลที่เทียบ แต่ช่องว่าง Chain of Custody ต้องถูกสืบสวนและบันทึกอย่างโปร่งใสเพราะอาจกระทบน้ำหนักหรือการรับฟังหลักฐาน">The hash supports integrity of the compared data, but the custody gap must be investigated and documented transparently because it may affect evidentiary reliability, weight, or admissibility.</li><li data-review-option="opt-d" data-review-option-th="ศาลในทุกเขตอำนาจจะปฏิเสธพยานหลักฐานชิ้นนี้โดยอัตโนมัติทันทีโดยไม่พิจารณาข้อเท็จจริงอื่น">Courts in every jurisdiction will automatically reject the evidence immediately without considering surrounding facts.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>The hash supports integrity of the compared data, but the custody gap must be investigated and documented transparently because it may affect evidentiary reliability, weight, or admissibility.</strong></p><p lang="th" data-review-explanation>Hash Verification และ Chain of Custody เสริมซึ่งกันและกัน ค่าแฮชตรงกันไม่ได้พิสูจน์ Chain of Custody หรือการรับฟังในศาลโดยลำพัง ห้ามปลอมแปลงเอกสารย้อนหลัง และผลทางกฎหมายขึ้นอยู่กับข้อเท็จจริงและกฎหมายของแต่ละเขตอำนาจ</p></details>
</div>
<div data-review-question="d53-q8-volatility" data-review-correct="opt-a">
<p lang="en" data-review-stem>Responders suspect fileless malware is executing in memory on a running server and must decide what to collect first within approved incident procedures. <strong>Following the Order of Volatility principle, which evidence source should generally be prioritized ahead of persistent disk storage?</strong></p>
<p lang="th" data-review-stem-th hidden>ทีมตอบสนองสงสัยว่ามีมัลแวร์แบบ Fileless ทำงานอยู่ในหน่วยความจำบนเซิร์ฟเวอร์ที่เปิดอยู่และต้องตัดสินใจว่าจะเก็บข้อมูลใดก่อนตามขั้นตอนที่ได้รับอนุมัติ <strong>ตามหลัก Order of Volatility แหล่งหลักฐานใดโดยทั่วไปควรได้รับลำดับความสำคัญก่อนสื่อบันทึกถาวร (Disk)?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="หน่วยความจำ RAM, ตารางเราติ้ง และสถานะเครือข่าย/เคอร์เนลที่กำลังทำงานอยู่">Active RAM, routing tables, and live kernel/network state.</li><li data-review-option="opt-b" data-review-option-th="เทปสำรองข้อมูลออฟไลน์ของเดือนที่ผ่านมา">Offline archival backup tapes from the previous month.</li><li data-review-option="opt-c" data-review-option-th="บันทึก Log ระยะไกลที่เก็บไว้บนระบบ SIEM กลาง">Remote logs stored on the central SIEM platform.</li><li data-review-option="opt-d" data-review-option-th="แผนผังโครงสร้างเครือข่ายทางกายภาพที่พิมพ์เก็บไว้">Printed physical network topology diagrams.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Active RAM, routing tables, and live kernel/network state.</strong></p><p lang="th" data-review-explanation>ข้อมูลใน RAM ตารางเราติ้ง และสถานะเคอร์เนลมีความผันผวนสูงกว่าดิสก์ถาวร Remote Logs และสื่อสำรองออฟไลน์ และจำเป็นอย่างยิ่งต่อการสืบสวนมัลแวร์ที่ทำงานในหน่วยความจำ ทั้งนี้ยังคงต้องคำนึงถึงความปลอดภัย สิทธิ์อนุมัติ และผลข้างเคียงจากการเก็บข้อมูลด้วย</p></details>
</div>
<div data-review-question="d53-q9-exercise-1" data-review-correct="opt-b">
<p lang="en" data-review-stem>An organization wants to evaluate whether executives, legal counsel, and communications personnel understand their responsibilities during a data breach. <strong>Which type of incident response exercise is most appropriate?</strong></p>
<p lang="th" data-review-stem-th hidden>องค์กรต้องการประเมินว่าผู้บริหาร ฝ่ายกฎหมาย และฝ่ายสื่อสารองค์กรเข้าใจความรับผิดชอบของตนระหว่างเหตุข้อมูลรั่วไหลหรือไม่ <strong>การฝึกซ้อมรับมือเหตุการณ์รูปแบบใดเหมาะสมที่สุด?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="Technical Simulation">Technical Simulation</li><li data-review-option="opt-b" data-review-option-th="Tabletop Exercise">Tabletop Exercise</li><li data-review-option="opt-c" data-review-option-th="Backup Restoration Testing">Backup Restoration Testing</li><li data-review-option="opt-d" data-review-option-th="Malware Containment Testing">Malware Containment Testing</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Tabletop Exercise</strong></p><p lang="th" data-review-explanation>เมื่อเป้าหมายคือประเมินความเข้าใจบทบาท การตัดสินใจ และการประสานงานระหว่างผู้บริหาร ฝ่ายกฎหมาย และฝ่ายสื่อสารองค์กร การฝึกซ้อมเชิงอภิปราย (Tabletop Exercise) ตอบโจทย์ตรงที่สุดและมีความเสี่ยงต่อระบบปฏิบัติการต่ำมาก</p></details>
</div>
<div data-review-question="d53-q10-exercise-2" data-review-correct="opt-c">
<p lang="en" data-review-stem>A SOC manager wants to verify whether EDR detects simulated ransomware behavior and whether analysts can isolate affected endpoints effectively. <strong>Which exercise approach best meets this objective?</strong></p>
<p lang="th" data-review-stem-th hidden>ผู้จัดการ SOC ต้องการตรวจสอบยืนยันว่าเครื่องมือ EDR สามารถตรวจจับพฤติกรรม Ransomware จำลองได้จริง และนักวิเคราะห์สามารถแยกเครื่องที่ได้รับผลกระทบได้อย่างมีประสิทธิภาพหรือไม่ <strong>แนวทางการฝึกซ้อมใดตอบโจทย์วัตถุประสงค์นี้ได้ดีที่สุด?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="Tabletop Exercise">Tabletop Exercise</li><li data-review-option="opt-b" data-review-option-th="Executive Call Tree Review">Executive Call Tree Review</li><li data-review-option="opt-c" data-review-option-th="Technical Simulation">Technical Simulation</li><li data-review-option="opt-d" data-review-option-th="Policy Document Walkthrough">Policy Document Walkthrough</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Technical Simulation</strong></p><p lang="th" data-review-explanation>การพิสูจน์การทำงานจริงของกฎตรวจจับ EDR และความสามารถในการสั่ง Isolate Host ต้องใช้การทดสอบภาคปฏิบัติเชิงเทคนิค (Technical Testing / Controlled Simulation) ในขอบเขตที่ได้รับอนุมัติ ไม่ใช่การพูดคุยบนกระดาษเพียงอย่างเดียว</p></details>
</div>
<div data-review-question="d53-q11-exercise-3" data-review-correct="opt-a">
<p lang="en" data-review-stem>A newly established incident response team wants to validate escalation paths and emergency communications before investing in technical testing. <strong>Which exercise should the team conduct first?</strong></p>
<p lang="th" data-review-stem-th hidden>ทีมตอบสนองต่อเหตุการณ์ที่เพิ่งจัดตั้งขึ้นใหม่ต้องการตรวจสอบเส้นทางการยกระดับเหตุการณ์และการสื่อสารฉุกเฉินก่อนลงทุนทำ Technical Testing <strong>ทีมควรจัดฝึกซ้อมรูปแบบใดเป็นลำดับแรก?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="Tabletop Exercise">Tabletop Exercise</li><li data-review-option="opt-b" data-review-option-th="Live Fire Technical Simulation">Live Fire Technical Simulation</li><li data-review-option="opt-c" data-review-option-th="Production Network Isolation Drill">Production Network Isolation Drill</li><li data-review-option="opt-d" data-review-option-th="Disaster Recovery Failover Test">Disaster Recovery Failover Test</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Tabletop Exercise</strong></p><p lang="th" data-review-explanation>สำหรับทีมใหม่ที่ต้องการตรวจความชัดเจนของขั้นตอนการยกระดับเหตุการณ์ (Escalation) และการสื่อสารฉุกเฉินก่อนลงมือทดสอบทางเทคนิค Tabletop Exercise ช่วยค้นหาช่องว่างของแผนได้อย่างรวดเร็ว ต้นทุนต่ำ และลดความเสี่ยงต่อระบบงานจริง</p></details>
</div>
</div>

</section>

</section>

<section class="reading-objective-section reading-structured-objective" id="obj-5-4">

## Objective 5.4: Understand Asset Protection

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>การปกป้องทรัพย์สินขององค์กรตั้งอยู่บนหลักความชัดเจนของข้อมูลทรัพย์สิน การจัดการวงจรชีวิตและการหมดอายุการสนับสนุน การรักษาฐานการตั้งค่ามาตรฐาน (Security Baselines) การจัดการแพตช์บนฐานความเสี่ยง และการควบคุมการเปลี่ยนแปลงอย่างมีธรรมาภิบาล</p>

<section class="reading-structure-pilot">

<h3 id="topic-5-4-asset-lifecycle-management">5.4.1 Asset Lifecycle Management (ALM): การบริหารวงจรชีวิตทรัพย์สิน</h3>

**Asset Lifecycle Management (ALM)** คือกระบวนการระบุ จัดการ และปกป้องทรัพย์สินขององค์กรอย่างเป็นระบบ (ครอบคลุม Hardware, Software, Data, Servers และ Applications) ตั้งแต่การวางแผนจัดหาไปจนถึงการปลดระวาง หลักการพื้นฐานด้านความมั่นคงปลอดภัยคือ ***"เราไม่สามารถปกป้องสิ่งที่เราไม่รู้ว่ามีอยู่ได้ (You cannot protect what you do not know you have)"***

การมองเห็นทรัพย์สินอย่างครบถ้วน (**Asset Visibility**), บันทึกข้อมูลทรัพย์สินที่แม่นยำ, ความชัดเจนของเจ้าของทรัพย์สิน (**Asset Ownership**), การระบุตัวตน, สถานะการสนับสนุน (**Support Status**), ข้อมูลการตั้งค่า, สถานะวงจรชีวิต (**Lifecycle Status**) และความรับผิดชอบ (**Accountability**) เป็นรากฐานให้องค์กรทำ Patch Management, Incident Response และ EOL Management ได้จริง

#### ความแตกต่างระหว่าง Asset Inventory กับ CMDB

- **Asset Inventory (บัญชีทรัพย์สิน):** มุ่งบันทึกว่าองค์กรมีทรัพย์สินใดอยู่บ้าง พร้อมคุณสมบัติสำคัญ เช่น รหัสทรัพย์สิน, เจ้าของ, รุ่นซอฟต์แวร์/ฮาร์ดแวร์, สถานที่, ความสำคัญทางธุรกิจ, สถานะการสนับสนุน และสถานะการใช้งาน
- **Configuration Management Database (CMDB):** นอกจากข้อมูลรายการทรัพย์สินแล้ว ยังสามารถจัดเก็บ **Configuration Items (CIs)**, ความสัมพันธ์ (**Relationships**) และการพึ่งพากันของบริการ (**Service Dependencies**) เพื่อช่วยประเมินผลกระทบเมื่อต้องแก้ไขหรือรับมือเหตุการณ์ (ทั้งนี้ไม่ได้หมายความว่าทุกองค์กรต้องใช้ผลิตภัณฑ์ CMDB ยี่ห้อใดยี่ห้อหนึ่งโดยเฉพาะ)

#### วงจรชีวิตทรัพย์สิน 6 ระยะ (Course Teaching Model)

แบบจำลอง 6 ระยะด้านล่างเป็น **แบบจำลองเพื่อการเรียน (Course Teaching Model)** ไม่ใช่มาตรฐานสากลเพียงรูปแบบเดียว จุดสำคัญเชิงปฏิบัติคือระยะ **Maintain** และ **Monitor** **ดำเนินควบคู่และต่อเนื่องตลอดอายุการใช้งานของทรัพย์สิน** ไม่ใช่ต้องรอให้ Maintain จบก่อนแล้วจึงค่อยเริ่ม Monitor:

<div class="re-interactive" data-re-interactive="ap-alm-explorer"></div>

**สรุปสาระสำคัญทั้ง 6 ระยะ (อ่านครบถ้วนแม้ไม่กดโต้ตอบ):**
1. **Plan (วางแผน):** กำหนดความต้องการทางธุรกิจและข้อกำหนดความปลอดภัย, สเปกทรัพย์สิน, แผนจัดซื้อ และประเมินความเสี่ยงผู้ขาย (**Vendor Risk Assessment**)
2. **Acquire (จัดซื้อและขึ้นทะเบียน):** จัดซื้อ ตรวจรับ ติดแท็กทรัพย์สิน (**Asset Tag**), บันทึกลง Asset Inventory / CMDB และกำหนดเจ้าของทรัพย์สิน (**Asset Owner**)
3. **Deploy (ติดตั้งใช้งาน):** ติดตั้ง OS/ซอฟต์แวร์ที่อนุมัติ, ปรับใช้ **Security Baselines** และ System Hardening, ติดตั้ง EDR ตามความเหมาะสม และกำหนดสิทธิ์เข้าถึง
4. **Maintain (บำรุงรักษา — ทำต่อเนื่องคู่กับ Monitor):** ติดตั้ง Security Patches, อัปเดตซอฟต์แวร์/ฮาร์ดแวร์ และดูแลสุขภาพระบบ
5. **Monitor (เฝ้าระวัง — ทำต่อเนื่องคู่กับ Maintain):** ตรวจจับ **Configuration Drift**, สแกนหาช่องโหว่, ประเมินความสอดคล้อง และติดตามสถานะการสนับสนุนจากผู้ผลิต (**EOL/EOS**)
6. **Dispose (ปลดระวางอย่างควบคุม):** นำออกจากบริการ (**Decommissioning** — ทั้งนี้การหยุดใช้งาน **Retire** และการกำจัดอย่างปลอดภัย **Dispose** ไม่จำเป็นต้องเกิดขึ้นพร้อมกันในเหตุการณ์เดียว), ล้างหรือทำลายข้อมูลบนสื่ออย่างเหมาะสมตาม **NIST SP 800-88 Rev. 2** (เลือก Clear, Purge หรือ Destroy ตามชนิดสื่อและความเสี่ยง — *ไม่จำเป็นต้องทำลายทางกายภาพทุกชิ้น*; ดูรายละเอียดใน Objective 5.1 หัวข้อ 5.1.4), อัปเดตทะเบียนทรัพย์สิน, จัดทำเอกสารปลดระวาง และรีไซเคิลอย่างเหมาะสม

#### ตัวอย่างบัญชีทรัพย์สินจำลอง (Synthetic Asset Inventory)

| Asset ID | Hostname | Owner | Type / Criticality | Lifecycle Status | Support Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `AST-001` | `DC-01` | IT Operations | Directory Server · Critical | **In Service** | Supported |
| `AST-002` | `FW-01` | Network Security | Perimeter Firewall · Critical | **In Service** | Supported |
| `AST-003` | `FIN-PC-03` | Finance | Workstation · High | **In Service** | Supported |
| `AST-004` | `LEGACY-01` | Production | Legacy Control Host · High | **In Service** | **Unsupported** |

*ข้อสังเกตสำคัญ:* **Lifecycle Status** (สถานะการใช้งานจริงในองค์กร เช่น `In Service`, `Retired`, `Disposed`) เป็นคนละมิติกับ **Vendor Support Status** (`Supported` / `Unsupported`) — ทรัพย์สินที่หมดการสนับสนุนแล้วอย่าง `LEGACY-01` (`AST-004`) อาจยังคงอยู่ในสถานะ `In Service` และ **ห้ามตัดออกจากบัญชีทรัพย์สินปฏิบัติการโดยอัตโนมัติ** เพราะยิ่งต้องติดตามและใช้มาตรการควบคุมชดเชยอย่างเข้มงวด

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-4-eol-eos-compensating-controls">5.4.2 End of Life (EOL) / End of Support (EOS) Risks &amp; Compensating Controls: อุปกรณ์หมดอายุการใช้งาน</h3>

#### A. เปรียบเทียบ End of Life (EOL) กับ End of Support (EOS)

| แนวคิด | ความหมายทั่วไปในบทเรียน | ข้อควรระวังเชิงปฏิบัติและคำศัพท์เฉพาะผู้ผลิต |
| :--- | :--- | :--- |
| **End of Life (EOL)** | ผลิตภัณฑ์ถึงหมุดหมายวงจรชีวิตที่ผู้ผลิตกำหนด เช่น ยุติการจำหน่ายหรือหยุดพัฒนาฟีเจอร์ใหม่ แต่อาจยังมีแพตช์ความปลอดภัยสำคัญบางส่วน | นิยาม EOL/EOS แตกต่างกันไปตามแต่ละผู้ผลิต บางรายใช้คำว่า End of Sale (EoS), End of Service Life (EOSL) หรือ Mainstream/Extended Support |
| **End of Support (EOS)** | ผู้ผลิตยุติการสนับสนุนตามประเภทหรือช่วงเวลาที่กำหนด รวมถึงการหยุดออกแพตช์ความปลอดภัยตามรอบปกติ (ตัวอย่างเชิงประวัติศาสตร์ เช่น Windows 7 และ Windows Server 2008) | บางผลิตภัณฑ์อาจมีโปรแกรม **Extended Support** แบบมีค่าใช้จ่ายหรือออกแพตช์กรณีฉุกเฉินเป็นข้อยกเว้น จึงต้องตรวจสอบสถานะจริงจากนโยบาย Lifecycle ของผู้ผลิตเสมอ |

ระบบที่ไม่ได้รับแพตช์ความปลอดภัยตามรอบปกติมีความเสี่ยงสูงขึ้นมาก เพราะช่องโหว่ใหม่ที่ค้นพบอาจไม่ได้รับการแก้ไข ในทางปฏิบัติองค์กรอาจไม่สามารถเปลี่ยนระบบได้ทันที (เช่น เครื่องจักรในสายการผลิตอุตสาหกรรม หรือเครื่องมือแพทย์เฉพาะทางที่มีข้อจำกัดด้านฮาร์ดแวร์และการรับรอง) แนวทางจัดการสินทรัพย์ EOL จากบทเรียน ได้แก่ **Upgrade Software**, **Replace Device**, **Migrate to Supported Platform**, **Isolate System**, **Apply Compensating Controls** และ **Decommission Asset**

#### B. จำลองการปกป้องระบบที่หมดการสนับสนุนด้วยมาตรการชดเชย (Legacy System Protection)

<div class="re-interactive" data-re-interactive="ap-legacy-protection"></div>

**หลักการทำงานและขอบเขตของมาตรการควบคุมชดเชยทั้ง 4 ด้าน (อ่านครบถ้วนแม้ไม่กดโต้ตอบ):**
1. **Network Segmentation / Strict Isolation:** แยก `LEGACY-01` ไว้ในเซ็กเมนต์จำกัดที่มี **Firewall / ACL** บังคับใช้อย่างเข้มงวด ปิดกั้นเส้นทางที่ไม่ได้รับอนุญาตจากอินเทอร์เน็ตและ Corporate LAN พร้อมอนุญาตเฉพาะเส้นทางธุรกิจหรือการบริหารจัดการที่จำเป็น (เช่น ผ่าน Authorized Jump Host) — *ข้อควรระวัง:* การแยก **VLAN เพียงอย่างเดียวไม่ได้รับประกันการแยกขาด** หากไม่มี Firewall/ACL ควบคุมการส่งต่อทราฟฟิกข้ามเซ็กเมนต์
2. **Virtual Patching (Applicable WAF / IPS):** ตรวจกรองรูปแบบการโจมตีที่รองรับก่อนทราฟฟิกจะไปถึงบริการที่มีช่องโหว่ — *ข้อควรระวัง:* **WAF** เหมาะกับทราฟฟิกเว็บแอปพลิเคชัน/HTTP ที่รองรับ ส่วน **IPS** ขึ้นกับการมองเห็นทราฟฟิก โปรโตคอล ลายเซ็น และความสามารถในการตรวจจับ ทั้งสองไม่ใช่สิ่งทดแทนกันได้ในทุกโปรโตคอล และ Virtual Patching **ไม่ได้แก้ไขโค้ดที่มีช่องโหว่บนเครื่องเป้าหมาย**
3. **Access Restriction &amp; Least Privilege:** ปิดพอร์ตและเซอร์วิสที่ไม่จำเป็น คงไว้เฉพาะบริการที่ต้องใช้งานจริง ควบคู่กับการจำกัดสิทธิ์บัญชีผู้ดูแลผ่าน Jump Host ตามหลัก Least Privilege (การจำกัดระดับบริการและการจำกัดสิทธิ์ตัวตนทำงานเสริมกัน)
4. **Enhanced Telemetry:** ส่ง Log จากเครื่องและอุปกรณ์ควบคุมเข้าสู่ **SIEM / Log Collector** ซึ่งตั้งอยู่ใน Monitoring/Management Zone แยกต่างหากเพื่อตรวจจับและสืบสวนความผิดปกติ (SIEM ช่วยตรวจจับและตอบสนอง แต่ไม่ได้ป้องกันการโจมตีทั้งหมดโดยตรง)

**ความเสี่ยงคงเหลือ (Residual Risk):** แม้จะเปิดใช้งานมาตรการชดเชยครบทั้ง 4 ข้อ **ช่องโหว่เดิมในซอฟต์แวร์ยังคงอยู่ (The underlying vulnerability remains)** มาตรการชดเชยไม่ใช่ตัวแทนถาวรของระบบที่ได้รับการสนับสนุนในทุกกรณี องค์กรต้องกำหนด **Risk Ownership**, ทบทวนความเสี่ยงเป็นระยะ และวางแผนเปลี่ยนถ่ายหรือปลดระวางในที่สุด

#### C. เปรียบเทียบ Compensating Controls กับ Actual Patching

| มิติ | Compensating Controls (มาตรการควบคุมชดเชย) | Actual Patching (การติดตั้งแพตช์จริง) |
| :--- | :--- | :--- |
| **กลไกหลัก** | ลดการเปิดรับความเสี่ยงหรือผลกระทบ (Reduce exposure or impact) | แก้ไขข้อบกพร่องของซอฟต์แวร์ตามขอบเขตที่แพตช์ครอบคลุม |
| **สถานะช่องโหว่ต้นตอ** | ช่องโหว่เดิมในซอฟต์แวร์ยังคงอยู่ | เปลี่ยนแปลงซอฟต์แวร์ที่ได้รับผลกระทบเพื่อปิดช่องโหว่เป้าหมาย |
| **บทบาทเชิงเวลา** | สนับสนุนการบรรเทาความเสี่ยงชั่วคราวเมื่อยังไม่สามารถแพตช์หรือเปลี่ยนระบบได้ | แก้ไขช่องโหว่เป้าหมายได้เมื่อการติดตั้งและการยืนยันสำเร็จ |
| **การติดตามต่อ** | ต้องเฝ้าระวัง **Residual Risk**, มี Risk Owner และแผนเปลี่ยนถ่าย/ปลดระวาง | ต้องตรวจสอบยืนยันการติดตั้งและประสิทธิภาพหลังแพตช์ (Verify &amp; Audit) |

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-4-configuration-management-baselines">5.4.3 Configuration Management, Baselines &amp; Drift: การจัดการการตั้งค่าและฐานความปลอดภัย</h3>

**Configuration Management (การจัดการการตั้งค่า)** คือกระบวนการกำหนด ควบคุม บำรุงรักษา และตรวจสอบการตั้งค่าของฮาร์ดแวร์ ซอฟต์แวร์ และระบบเครือข่ายให้สอดคล้องกับสถานะที่ได้รับอนุมัติ (**Desired State**) องค์ประกอบสำคัญประกอบด้วย **Baselines**, **Updates**, **Patches**, **Change Control** และ **Configuration Auditing**

หากจัดการ Configuration ไม่ดี องค์กรจะเผชิญความเสี่ยงหลัก 4 ด้าน ได้แก่ **Unpatched Vulnerabilities** (ช่องโหว่ที่ไม่ได้แพตช์), **Insecure Configurations** (เปิดพอร์ตไม่จำเป็น ใช้รหัสผ่านเริ่มต้น หรือเข้ารหัสอ่อน), **Configuration Drift** (การตั้งค่าเบี่ยงเบนจาก Baseline) และ **Inconsistent System Behavior** (พฤติกรรมระบบไม่สม่ำเสมอหรือเกิดปัญหาความเข้ากันได้)

#### A. Security Baselines (ฐานการตั้งค่าความมั่นคงปลอดภัยที่ได้รับอนุมัติ)

<figure class="reading-figure" data-teaching-focus="d54-security-baseline">
<div class="re-ap-fig-scroll" tabindex="0" role="region" aria-label="Scrollable Security Baseline governance diagram">
<svg id="d54-baseline-svg" viewBox="0 0 680 218" width="680" height="218" role="img" aria-label="Security Baseline governance flow showing external hardening guidance such as CIS Benchmarks, DISA STIGs, NIST SP 800-128, and vendor recommendations tailored into role-specific organizational approved baselines, applied to applicable system groups, and verified through configuration auditing.">
<rect x="10" y="20" width="160" height="92" rx="9" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-amber, #d97706)" stroke-width="1.8"/>
<text x="90" y="45" text-anchor="middle" fill="var(--re-viz-amber, #d97706)" font-size="12.5" font-weight="700">External Guidance</text>
<text x="90" y="66" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12">CIS Benchmarks</text>
<text x="90" y="84" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12">DISA STIGs · NIST</text>
<text x="90" y="102" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Vendor Settings</text>
<line x1="170" y1="66" x2="196" y2="66" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="200,66 192,61 192,71" fill="var(--re-viz-blue, #2563eb)"/>
<rect x="200" y="20" width="166" height="92" rx="9" fill="#1d4ed8" stroke="#1d4ed8" stroke-width="1.8"/>
<text x="283" y="46" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="700">Approved Baseline</text>
<text x="283" y="68" text-anchor="middle" fill="#e2e8f0" font-size="12">ปรับตาม OS และบทบาท</text>
<text x="283" y="87" text-anchor="middle" fill="#e2e8f0" font-size="12">Desired State ที่อนุมัติ</text>
<text x="283" y="104" text-anchor="middle" fill="#e2e8f0" font-size="12">(Linux / Win / Firewall)</text>
<line x1="366" y1="66" x2="392" y2="66" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="396,66 388,61 388,71" fill="var(--re-viz-blue, #2563eb)"/>
<rect x="396" y="20" width="132" height="92" rx="9" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-green, #16a34a)" stroke-width="1.8"/>
<text x="462" y="47" text-anchor="middle" fill="var(--re-viz-green, #16a34a)" font-size="12.5" font-weight="700">System Group</text>
<text x="462" y="69" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12">กลุ่มระบบเป้าหมาย</text>
<text x="462" y="88" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Ports · Auth · Logs</text>
<line x1="528" y1="66" x2="552" y2="66" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="556,66 548,61 548,71" fill="var(--re-viz-blue, #2563eb)"/>
<rect x="556" y="20" width="114" height="92" rx="9" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.8"/>
<text x="613" y="47" text-anchor="middle" fill="var(--re-viz-blue, #2563eb)" font-size="12.5" font-weight="700">Audit / Verify</text>
<text x="613" y="69" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12">ตรวจเทียบ</text>
<text x="613" y="88" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">หา Drift</text>
<rect x="10" y="132" width="660" height="70" rx="8" fill="var(--panel, #ffffff)" stroke="var(--line, #cbd5e1)" stroke-width="1.4"/>
<text x="340" y="157" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12" font-weight="600">External Benchmarks ≠ Approved Org Baseline: ต้องปรับและทดสอบให้เหมาะกับ OS บทบาท และความเสี่ยงธุรกิจ</text>
<text x="340" y="181" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">ตัวอย่าง: ปิดพอร์ตไม่จำเป็น · ปิด Guest (Win) · Auth (NIST 800-63B) · Audit Logs</text>
</svg>
</div>
<figcaption>องค์กรนำแนวทางภายนอก (CIS Benchmarks, DISA STIGs, NIST SP 800-128, Vendor Settings) มาปรับและอนุมัติเป็น Security Baseline เฉพาะตามระบบปฏิบัติการและบทบาทของทรัพย์สิน</figcaption>
</figure>

- **แยกแนวทางภายนอกออกจาก Baseline ขององค์กร:** มาตรฐานอย่าง **CIS Benchmarks**, **DISA STIGs**, **NIST SP 800-128** และ Vendor-Recommended Settings (Microsoft, Cisco, AWS) เป็น *แนวทางอ้างอิง* ที่องค์กรต้องคัดเลือก ทดสอบ และอนุมัติให้เหมาะกับ **ระบบปฏิบัติการ, บทบาทของเครื่อง, ข้อกำหนดธุรกิจ และระดับความเสี่ยง** (เครื่องปลายทาง, เซิร์ฟเวอร์แอปพลิเคชัน, ไฟร์วอลล์ และอุปกรณ์เครือข่ายไม่ได้ใช้ Baseline ชุดเดียวกันทั้งหมด)
- **หมายเหตุด้านนโยบายรหัสผ่านสมัยใหม่ (NIST SP 800-63B Rev. 4):** แม้เอกสารเรียนดั้งเดิมจะยกตัวอย่าง "นโยบายรหัสผ่านที่ซับซ้อน" แต่แนวทางสมัยใหม่อย่าง **NIST SP 800-63B Rev. 4** **ไม่แนะนำการบังคับกฎผสมอักขระแบบตายตัว (Composition Rules)** หรือการบังคับเปลี่ยนรหัสผ่านตามรอบเวลาโดยไม่มีหลักฐานการรั่วไหล แต่เน้น **ความยาวขั้นต่ำ** (เช่น อย่างน้อย 8 ตัวอักษรเมื่อใช้ร่วมกับ MFA หรือ 15 ตัวอักษรเมื่อใช้เป็นปัจจัยเดียว), การตรวจเทียบกับ **Breached/Common Password Blocklists** และการรองรับ Password Manager

#### B. Configuration Drift และการจำลองการตรวจจับ (Configuration Drift Simulator)

**Configuration Drift** คือภาวะที่การตั้งค่าจริงของระบบเบี่ยงเบนไปจาก Approved Security Baseline ซึ่งอาจเกิดขึ้น **อย่างค่อยเป็นค่อยไป** หรือ **เกิดขึ้นทันที** (เช่น ผู้ดูแลระบบปิดไฟร์วอลล์ชั่วคราวเพื่อแก้ปัญหาเฉพาะหน้าแล้วลืมเปิดกลับ) และอาจเกิดได้ทั้งจาก **การเปลี่ยนแปลงโดยไม่ได้รับอนุญาต**, **Human Error**, **การเปลี่ยนแปลงที่ได้รับอนุมัติแต่ยังไม่ได้อัปเดต Baseline** หรือ **ข้อยกเว้นที่มีเอกสารรับรอง (Documented Exception)**

*ข้อควรระวังในการแก้ไข (Context-Aware Remediation):* **ไม่ควรสั่งย้อนค่าอัตโนมัติทุกครั้งที่พบความต่าง** — ต้องตรวจสอบก่อนว่าความต่างนั้นเป็นการแก้ไขโดยพลการหรือเป็น **Approved Change** ตัวอย่างเช่น หากทีมแอปพลิเคชันยื่น RFC และได้รับอนุมัติเปิดพอร์ตบริการใหม่สำหรับกลุ่มเซิร์ฟเวอร์ การดำเนินการที่ถูกต้องอาจเป็นการ **อัปเดต Approved Baseline** ให้ตรงกับสถานะใหม่ที่ได้รับอนุมัติ แทนการย้อนกลับไปปิดพอร์ตจนทำให้บริการล่ม

*การแยกสถานะจริงออกจากผลสแกน (Actual vs. Detected State):* เมื่อมีการเปลี่ยนแปลงค่าบนเครื่องจริง ผลสแกนความสอดคล้องครั้งก่อนจะกลายเป็น **ข้อมูลเก่า (Stale)** ทันทีจนกว่าจะทำการสแกนใหม่ และสัดส่วนรายการที่ตรงกับ Baseline (เช่น 6/6 รายการตัวอย่าง) สะท้อนเฉพาะชุดรายการที่ตรวจสอบเท่านั้น **ไม่ได้เป็นการรับรองความปลอดภัยหรือการปฏิบัติตามข้อกำหนดทั้งหมดของระบบ**

<div class="re-interactive" data-re-interactive="ap-config-drift"></div>

#### C. เครื่องมือจัดการการตั้งค่า (Configuration Management Tools)

องค์กรใช้เครื่องมืออัตโนมัติช่วยลดความผิดพลาดซ้ำๆ โดยแต่ละเครื่องมือมีรูปแบบและจุดเด่นแตกต่างกัน (ไม่ได้มีความสามารถหรือสถาปัตยกรรมเหมือนกันทั้งหมด):
- **Ansible:** เครื่องมือ Automation/Configuration Management แบบ Agentless (มักทำงานผ่าน SSH/WinRM) เหมาะกับการกำหนดค่าและปรับใช้ Playbook ข้ามเซิร์ฟเวอร์และอุปกรณ์เครือข่าย
- **Puppet / Chef:** แพลตฟอร์ม Configuration Management ที่นิยมใช้ Agent เพื่อบังคับใช้และตรวจสอบ Desired State บนเซิร์ฟเวอร์อย่างต่อเนื่อง
- **Microsoft Intune / SCCM (MECM):** เครื่องมือบริหารจัดการ Endpoint และนโยบายอุปกรณ์ (MDM/Endpoint Management) สำหรับกระจายนโยบายความปลอดภัยและแพตช์ในสภาพแวดล้อมองค์กร

<div data-reading-quiz="d54-asset-eol-drift-check" data-review-title="5.4.1–5.4.3 — Asset Visibility, Legacy Controls &amp; Configuration Drift Check">
<div data-review-question="d54-q1-inventory-status" data-review-correct="opt-c">
<p lang="en" data-review-stem>An enterprise asset review identifies a legacy server that no longer receives regular vendor security updates but is still running a manufacturing workflow. <strong>How should this asset be represented in asset records, and how does a CMDB extend a basic asset inventory?</strong></p>
<p lang="th" data-review-stem-th hidden>การทบทวนทรัพย์สินองค์กรพบเซิร์ฟเวอร์รุ่นเก่าที่ไม่ได้รับแพตช์ความปลอดภัยตามรอบปกติจากผู้ผลิตแล้ว แต่ยังคงรันงานสายการผลิตอยู่ <strong>ควรบันทึกสถานะทรัพย์สินนี้อย่างไร และ CMDB แตกต่างจาก Asset Inventory พื้นฐานอย่างไร?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="จัดเป็น Retired โดยอัตโนมัติเพราะหมดการสนับสนุนจากผู้ผลิต และ CMDB ใช้แทนรายการทรัพย์สินสำหรับอุปกรณ์ที่รองรับเท่านั้น">Mark it Retired automatically because vendor support ended; a CMDB replaces inventories only for supported hardware.</li><li data-review-option="opt-b" data-review-option-th="ลบออกจากบัญชีทรัพย์สินปฏิบัติการเพื่อหลีกเลี่ยงรายงานไม่ผ่านเกณฑ์ ส่วน CMDB เก็บเฉพาะหมายเลขซีเรียล">Remove it from operational inventory to avoid compliance alerts; a CMDB stores only hardware serial numbers.</li><li data-review-option="opt-c" data-review-option-th="บันทึกเป็น In Service ควบคู่สถานะ Unsupported เพื่อติดตามความเสี่ยง ส่วน CMDB สามารถเก็บ Configuration Items ความสัมพันธ์ และการพึ่งพาของบริการเพิ่มเติมได้">Record it as In Service with Unsupported status so risks stay tracked; a CMDB can additionally capture Configuration Items, relationships, and service dependencies.</li><li data-review-option="opt-d" data-review-option-th="บันทึกเป็น Disposed จนกว่าจะซื้อเครื่องใหม่ ส่วน CMDB บังคับให้ทุกองค์กรต้องใช้ซอฟต์แวร์ยี่ห้อเดียวกัน">Classify it as Disposed until replacement arrives; a CMDB requires every organization to adopt a single vendor platform.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Record it as In Service with Unsupported status so risks stay tracked; a CMDB can additionally capture Configuration Items, relationships, and service dependencies.</strong></p><p lang="th" data-review-explanation>Lifecycle Status (In Service) ต้องแยกจาก Vendor Support Status (Unsupported) ห้ามตัดเครื่องที่ยังใช้งานออกจากบัญชีทรัพย์สิน และ CMDB ต่อยอดจาก Asset Inventory ด้วยการเก็บ Configuration Items, service dependencies และความสัมพันธ์ระหว่างองค์ประกอบ</p></details>
</div>
<div data-review-question="d54-q2-legacy-exposure" data-review-correct="opt-b">
<p lang="en" data-review-stem>An organization operates a critical legacy industrial system that no longer receives regular security updates, and immediate replacement is not feasible. <strong>Which action would BEST reduce its exposure to network-based exploitation while a migration plan is prepared?</strong></p>
<p lang="th" data-review-stem-th hidden>องค์กรใช้งานระบบอุตสาหกรรมรุ่นเก่าที่มีความสำคัญยิ่งยวดซึ่งไม่ได้รับอัปเดตความปลอดภัยตามรอบปกติแล้ว และยังไม่สามารถเปลี่ยนเครื่องใหม่ได้ทันที <strong>การดำเนินการใดช่วยลดการเปิดรับความเสี่ยงจากการโจมตีผ่านเครือข่ายได้ดีที่สุดระหว่างเตรียมแผนย้ายระบบ?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="ย้ายเครื่องไปไว้ใน VLAN แยกชื่อใหม่โดยไม่ตั้งกฎ Firewall หรือ ACL เพราะ VLAN รับประกันการแยกขาดสมบูรณ์">Move the host to a separate VLAN name without Firewall or ACL rules because VLAN tags guarantee isolation.</li><li data-review-option="opt-b" data-review-option-th="บังคับใช้ Network Segmentation ที่คุมด้วย Firewall/ACL ร่วมกับการจำกัดพอร์ตและสิทธิ์เข้าถึง พร้อมติดตามความเสี่ยงคงเหลือ">Enforce firewall/ACL-backed network segmentation and restricted least-privilege access while tracking residual risk.</li><li data-review-option="opt-c" data-review-option-th="ส่ง Log เข้า SIEM เพียงอย่างเดียวเพราะ SIEM ป้องกันการโจมตีช่องโหว่ทุกประเภทได้โดยตรง">Forward logs to a SIEM alone because SIEM directly blocks all vulnerability exploitation.</li><li data-review-option="opt-d" data-review-option-th="ติดตั้ง Virtual Patching แล้วปิดความเสี่ยงเป็นศูนย์เพราะช่องโหว่ในซอฟต์แวร์ถูกลบออกแล้ว">Deploy virtual patching and close the risk as zero because the software vulnerability has been removed.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Enforce firewall/ACL-backed network segmentation and restricted least-privilege access while tracking residual risk.</strong></p><p lang="th" data-review-explanation>การแยกเซ็กเมนต์เครือข่ายที่มี Firewall/ACL ควบคุมร่วมกับ Access Restriction ลดพื้นที่การโจมตีผ่านเครือข่ายได้โดยตรง ส่วน VLAN อย่างเดียวไม่รับประกันการแยกขาด, SIEM เน้นตรวจจับไม่บล็อกทุกการโจมตี และ Virtual Patching ไม่ได้ลบช่องโหว่เดิมในซอฟต์แวร์</p></details>
</div>
<div data-review-question="d54-q3-virtual-patching" data-review-correct="opt-d">
<p lang="en" data-review-stem>A security team places an applicable IPS/WAF control in front of an unsupported legacy web application to mitigate known attack patterns. <strong>Which statement most accurately describes this compensating control?</strong></p>
<p lang="th" data-review-stem-th hidden>ทีมความปลอดภัยติดตั้งมาตรการ IPS/WAF ที่เหมาะสมไว้หน้าเว็บแอปพลิเคชันรุ่นเก่าที่หมดการสนับสนุนเพื่อบรรเทารูปแบบการโจมตีที่รู้จัก <strong>ข้อความใดอธิบายมาตรการควบคุมชดเชยนี้ได้ถูกต้องที่สุด?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="WAF และ IPS ใช้แทนกันได้สมบูรณ์กับทุกโปรโตคอลเครือข่ายโดยไม่ขึ้นกับการมองเห็นทราฟฟิก">WAF and IPS are completely interchangeable across all network protocols regardless of traffic visibility.</li><li data-review-option="opt-b" data-review-option-th="Virtual Patching แก้ไขโค้ดที่มีช่องโหว่บนเซิร์ฟเวอร์ปลายทางให้เหมือนการติดตั้งแพตช์จากผู้ผลิต">Virtual patching modifies the vulnerable code on the target server identically to a vendor patch.</li><li data-review-option="opt-c" data-review-option-th="การเปิดมาตรการชดเชยครบ 4 ข้อทำให้ไม่ต้องมีแผนปลดระวางหรือเจ้าของความเสี่ยงอีกต่อไป">Enabling four compensating controls eliminates the need for risk ownership or a retirement plan.</li><li data-review-option="opt-d" data-review-option-th="ช่วยกรองรูปแบบการโจมตีที่รองรับได้ แต่ช่องโหว่เดิมในซอฟต์แวร์ยังคงอยู่และต้องบริหารความเสี่ยงคงเหลือต่อไป">It mitigates supported attack patterns, but the underlying software vulnerability remains and requires ongoing residual-risk management.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>It mitigates supported attack patterns, but the underlying software vulnerability remains and requires ongoing residual-risk management.</strong></p><p lang="th" data-review-explanation>Virtual Patching ช่วยกรองทราฟฟิกโจมตีตามขอบเขตโปรโตคอลและการมองเห็นที่รองรับ แต่ไม่ได้แก้ไขช่องโหว่ต้นตอในตัวซอฟต์แวร์ จึงยังคงมีความเสี่ยงคงเหลือ (Residual Risk) และต้องมี Risk Owner กับแผนย้ายหรือปลดระวาง</p></details>
</div>
<div data-review-question="d54-q4-config-drift" data-review-correct="opt-a">
<p lang="en" data-review-stem>A configuration audit reveals that several production servers have settings that differ from their approved security baseline. <strong>What condition has been detected, and what should happen before automatically reverting every difference?</strong></p>
<p lang="th" data-review-stem-th hidden>การตรวจสอบการตั้งค่าพบว่าเซิร์ฟเวอร์ Production หลายเครื่องมีค่าที่แตกต่างไปจาก Approved Security Baseline <strong>ภาวะที่ตรวจพบเรียกว่าอะไร และควรทำสิ่งใดก่อนสั่งย้อนค่าความแตกต่างทุกจุดโดยอัตโนมัติ?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="Configuration Drift — ควรตรวจสอบว่าเป็นการแก้ไขโดยพลการหรือเป็นการเปลี่ยนแปลง/ข้อยกเว้นที่ได้รับอนุมัติก่อนตัดสินใจ Remediate หรืออัปเดต Baseline">Configuration Drift — verify whether deviations are unauthorized changes versus approved changes or documented exceptions before remediating or updating the baseline.</li><li data-review-option="opt-b" data-review-option-th="End of Support — ต้องสั่งปิดเครื่องทั้งหมดทันทีโดยไม่ต้องตรวจสอบบันทึกการเปลี่ยนแปลง">End of Support — shut down all affected servers immediately without checking change records.</li><li data-review-option="opt-c" data-review-option-th="Media Sanitization — ต้องทำลายฮาร์ดดิสก์ของเซิร์ฟเวอร์ทุกเครื่องที่ค่าไม่ตรง">Media Sanitization — physically destroy the storage drives of every non-matching server.</li><li data-review-option="opt-d" data-review-option-th="Configuration Drift — ต้องสั่งย้อนทุกความแตกต่างกลับอัตโนมัติเสมอแม้จะเป็นการเปลี่ยนแปลงที่ได้รับอนุมัติแล้ว">Configuration Drift — always revert every difference automatically even when backed by an approved change.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Configuration Drift — verify whether deviations are unauthorized changes versus approved changes or documented exceptions before remediating or updating the baseline.</strong></p><p lang="th" data-review-explanation>การเบี่ยงเบนจาก Baseline คือ Configuration Drift แต่อาจเกิดได้ทั้งจากความผิดพลาด/การแก้โดยพลการ หรือการเปลี่ยนแปลงที่ได้รับอนุมัติแต่ยังไม่ได้อัปเดต Baseline จึงต้องตรวจสอบบริบทก่อนตัดสินใจ Remediate, บันทึก Exception หรืออัปเดต Desired Baseline</p></details>
</div>
</div>

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-4-patch-management-process">5.4.4 The 5-Step Patch Management Process: กระบวนการจัดการแพตช์ 5 ขั้นตอน</h3>

**Patch Management (การจัดการแพตช์)** คือกระบวนการระบุ ประเมินความเสี่ยง ทดสอบ ติดตั้ง และตรวจสอบยืนยันชุดอัปเดตซอฟต์แวร์เพื่อแก้ไขช่องโหว่และข้อบกพร่องอย่างเป็นระบบ (แนวทาง **NIST SP 800-40 Rev. 4** วางกรอบงานนี้เป็นการบำรุงรักษาเชิงป้องกันระดับองค์กรครอบคลุมเครื่องปลายทาง เซิร์ฟเวอร์ OT มือถือ และคลาวด์)

ควรแยกความสัมพันธ์ของ 4 งานที่ทำงานประสานกัน: **Vulnerability Management** (ค้นหา ประเมิน และติดตามช่องโหว่) → **Patch Management** (เตรียม ทดสอบ ติดตั้ง และยืนยันอัปเดตซอฟต์แวร์) → **Change Management** (ควบคุมการประเมิน อนุมัติ และลงมือเปลี่ยนระบบอย่างปลอดภัย) → **Configuration Management** (รักษาและตรวจยืนยันสถานะ Desired State หลังการเปลี่ยนแปลง)

#### A. กระบวนการจัดการแพตช์ 5 ขั้นตอน (Course Teaching Model)

แบบจำลอง 5 ขั้นตอนด้านล่างเป็น **แบบจำลองเพื่อการเรียน** (ไม่ใช่กรอบงานเดียวที่ใช้ได้จริง) ในโลกจริงอาจมีการย้อนกลับไปประเมินซ้ำหากทดสอบไม่ผ่านหรือพบปัญหาหลังติดตั้ง และ **Emergency Patch** สำหรับช่องโหว่วิกฤตที่ถูกโจมตีจริงอาจใช้กรอบเวลาและขั้นตอนอนุมัติแบบเร่งด่วนต่างจากแพตช์รอบปกติ:

<div class="re-interactive" data-re-interactive="ap-patch-lifecycle"></div>

**สรุป 5 ขั้นตอนและหลักฐานผลลัพธ์ (อ่านครบถ้วนแม้ไม่กดโต้ตอบ):**
1. **Identify &amp; Monitor** (*Output: Affected Asset List*) — ติดตาม CVEs, Vendor Advisories และ Security Bulletins เทียบกับ Asset/Software Inventory
2. **Evaluate &amp; Assess** (*Output: Prioritized Patch Plan*) — ประเมิน Applicability, Severity, Known Exploitation, Exposure และ Business Criticality
3. **Test in Sandbox / Staging** (*Output: Test Results*) — ทดสอบ Compatibility, Functional Testing, Security Validation และ Operational Impact
4. **Deploy &amp; Roll Out** (*Output: Deployment Records*) — ติดตั้งใน Maintenance Window แบบควบคุม/Phased Rollout พร้อม Rollback Plan และการสื่อสารผู้เกี่ยวข้อง
5. **Verify &amp; Audit** (*Output: Verification Evidence*) — ตรวจยืนยันการติดตั้ง/เวอร์ชัน, สแกนประเมินช่องโหว่ซ้ำ, ตรวจ Service Health และเก็บหลักฐาน Audit *(หมายเหตุ: การผ่าน Verify ยืนยันเฉพาะแพตช์/ช่องโหว่เป้าหมาย ไม่ได้พิสูจน์ว่าระบบปราศจากช่องโหว่อื่นทั้งหมด)*

#### B. การจัดลำดับความสำคัญแพตช์บนฐานความเสี่ยง (CVSS-Only vs. Contextual Risk-Based)

ตามแนวทาง **FIRST CVSS** คะแนน **CVSS Base Score** วัด **ความรุนแรงเชิงเทคนิคพื้นฐาน (Intrinsic Technical Severity)** ไม่ใช่ความเสี่ยงทางธุรกิจทั้งหมดขององค์กร การจัดลำดับแพตช์ที่แม่นยำจึงต้องผสานบริบทความเสี่ยงและหลักฐานการโจมตีจริง (เช่น **CISA Known Exploited Vulnerabilities — KEV**) ควบคู่กับ Exposure, Asset Criticality, Business Impact, มาตรการควบคุมที่มีอยู่, ความพร้อมของแพตช์ และข้อจำกัดด้านปฏิบัติการ ทั้งนี้ **การยังไม่มีหลักฐานยืนยันการโจมตีไม่ได้พิสูจน์ว่าช่องโหว่นั้นจะไม่ถูกโจมตี**

<div class="re-interactive" data-re-interactive="ap-patch-priority"></div>

#### C. ห้องปฏิบัติการจำลองการติดตั้งแพตช์และการทำ Rollback (Staging vs. Production)

ทดสอบทั้ง 3 สถานการณ์จำลอง (`v2.4.0 → v2.4.1`) เพื่อแยกความแตกต่างระหว่าง **Operational Recovery (กู้คืนบริการให้กลับมาใช้ได้)**, **Successful Patch Installation (ลงแพตช์เสร็จ)** และ **Vulnerability Remediation (ปิดช่องโหว่สำเร็จและยืนยันแล้ว)**

*ข้อควรจำสำคัญเรื่อง Rollback:* เมื่อเกิดปัญหาบน Production แล้วต้องสั่งหยุด Rollout และทำ **Rollback** บริการอาจกลับมาทำงานได้ปกติ (Availability Restored) แต่ **การ Rollback ทำให้ช่องโหว่เดิมกลับมาเปิดอีกครั้ง** จึงห้ามบันทึกว่าแก้ไขช่องโหว่แล้ว ต้องประเมินความเสี่ยงใหม่และวางแผนแก้ไขรอบถัดไป นอกจากนี้ **ไม่ใช่ทุกแพตช์ที่สามารถถอนการติดตั้งได้อย่างปลอดภัย** กลยุทธ์ย้อนกลับจริงขึ้นกับลักษณะระบบ การเปลี่ยนแปลงข้อมูล และ Snapshot/Backup

<div class="re-interactive" data-re-interactive="ap-patch-deploy"></div>

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-4-change-management-process">5.4.5 The 7-Step Change Management Process &amp; CAB: กระบวนการจัดการการเปลี่ยนแปลง</h3>

**Change Management (การจัดการการเปลี่ยนแปลง)** คือกระบวนการควบคุมอย่างเป็นทางการในการร้องขอ ประเมินผลกระทบและความเสี่ยง อนุมัติ ทดสอบ ติดตั้ง ตรวจสอบ และบันทึกการเปลี่ยนแปลงต่อระบบไอที (เช่น การติดตั้งซอฟต์แวร์, อัปเดตเฟิร์มแวร์, เปลี่ยน Firewall Rules, แก้ไขการตั้งค่าเครือข่าย, อัปเกรดแอปพลิเคชัน หรือปรับนโยบายความปลอดภัย) เป้าหมายคือ **ลดความเสี่ยง** การหยุดชะงักที่ไม่คาดคิด ปัญหาความปลอดภัย และความผิดพลาดจากการตั้งค่า — *ทั้งนี้ Change Management ช่วยลดและควบคุมความเสี่ยง แต่ไม่ได้รับประกันการหยุดชะงักเป็นศูนย์ (Zero Downtime)*

#### A. เวิร์กโฟลว์การจัดการการเปลี่ยนแปลง 7 ขั้นตอนพร้อมเส้นทางข้อยกเว้น (Normal Change Teaching Model)

<figure class="reading-figure" data-teaching-focus="d54-change-workflow">
<div class="re-ap-fig-scroll" tabindex="0" role="region" aria-label="Scrollable 7-step Change Management workflow diagram">
<svg id="d54-change-workflow-svg" viewBox="0 0 680 322" width="680" height="322" role="img" aria-label="Seven-step normal change management workflow showing Request for Change, Impact and Risk Assessment, Review and Approval by CAB or Change Authority, Schedule and Plan, Test and Validate, Implement and Deploy, and Post-Implementation Review, with distinct exception paths for revision required, rejected termination, failed testing returning for reassessment, and failed implementation triggering rollback and verification.">
<!-- Row 1: Steps 1 -> 2 -> 3 -> 4 -->
<rect x="10" y="18" width="144" height="58" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.8"/>
<text x="82" y="42" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12.5" font-weight="700">1. Request (RFC)</text>
<text x="82" y="61" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">เหตุผล + Rollback</text>
<line x1="154" y1="47" x2="178" y2="47" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="182,47 174,42 174,52" fill="var(--re-viz-blue, #2563eb)"/>
<rect x="182" y="18" width="146" height="58" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.8"/>
<text x="255" y="42" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12.5" font-weight="700">2. Assess Risk</text>
<text x="255" y="61" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Impact &amp; Deps</text>
<line x1="328" y1="47" x2="352" y2="47" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="356,47 348,42 348,52" fill="var(--re-viz-blue, #2563eb)"/>
<rect x="356" y="18" width="150" height="58" rx="8" fill="#1d4ed8" stroke="#1d4ed8" stroke-width="1.8"/>
<text x="431" y="42" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="700">3. Review / Approve</text>
<text x="431" y="61" text-anchor="middle" fill="#e2e8f0" font-size="12">CAB / Authority</text>
<line x1="506" y1="47" x2="530" y2="47" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="534,47 526,42 526,52" fill="var(--re-viz-blue, #2563eb)"/>
<rect x="534" y="18" width="136" height="58" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.8"/>
<text x="602" y="42" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12.5" font-weight="700">4. Schedule</text>
<text x="602" y="61" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Window &amp; Notify</text>

<!-- Exception branches from Step 3: Revision vs Rejected -->
<path d="M 384 76 L 384 104 L 255 104 L 255 80" fill="none" stroke="var(--re-viz-amber, #d97706)" stroke-width="1.8" stroke-dasharray="5 3"/>
<polygon points="255,76 250,84 260,84" fill="var(--re-viz-amber, #d97706)"/>
<text x="296" y="124" text-anchor="middle" fill="var(--re-viz-amber, #d97706)" font-size="12" font-weight="700">Revision Required (แก้คำขอ)</text>
<line x1="472" y1="76" x2="472" y2="112" stroke="var(--re-viz-red, #dc2626)" stroke-width="1.8" stroke-dasharray="4 3"/>
<polygon points="472,116 467,108 477,108" fill="var(--re-viz-red, #dc2626)"/>
<rect x="412" y="116" width="132" height="32" rx="6" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-red, #dc2626)" stroke-width="1.5"/>
<text x="478" y="137" text-anchor="middle" fill="var(--re-viz-red, #dc2626)" font-size="12" font-weight="700">✕ Rejected (ยุติ)</text>

<!-- Connector 4 -> 5 -->
<path d="M 602 76 L 602 172" fill="none" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="602,176 597,168 607,168" fill="var(--re-viz-blue, #2563eb)"/>

<!-- Row 2: Steps 5 -> 6 -> 7 (right to left) -->
<rect x="526" y="176" width="144" height="58" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.8"/>
<text x="598" y="200" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12.5" font-weight="700">5. Test &amp; Validate</text>
<text x="598" y="219" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Staging Check</text>
<line x1="526" y1="205" x2="460" y2="205" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="456,205 464,200 464,210" fill="var(--re-viz-blue, #2563eb)"/>
<text x="491" y="196" text-anchor="middle" fill="var(--re-viz-green, #16a34a)" font-size="12" font-weight="700">Pass</text>

<rect x="298" y="176" width="158" height="58" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.8"/>
<text x="377" y="200" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12.5" font-weight="700">6. Implement</text>
<text x="377" y="219" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Deploy &amp; Monitor</text>
<line x1="298" y1="205" x2="210" y2="205" stroke="var(--re-viz-green, #16a34a)" stroke-width="2"/>
<polygon points="206,205 214,200 214,210" fill="var(--re-viz-green, #16a34a)"/>
<text x="252" y="196" text-anchor="middle" fill="var(--re-viz-green, #16a34a)" font-size="12" font-weight="700">Verified</text>

<rect x="10" y="176" width="196" height="58" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-green, #16a34a)" stroke-width="1.8"/>
<text x="108" y="200" text-anchor="middle" fill="var(--re-viz-green, #16a34a)" font-size="12.5" font-weight="700">7. Post-Impl Review</text>
<text x="108" y="219" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Document · Close / Follow-up</text>

<!-- Exception branches from Step 5 (Test Fail) & Step 6 (Impl Fail -> Rollback -> Verify -> PIR) -->
<rect x="464" y="264" width="206" height="44" rx="7" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-amber, #d97706)" stroke-width="1.5" stroke-dasharray="5 3"/>
<text x="567" y="283" text-anchor="middle" fill="var(--re-viz-amber, #d97706)" font-size="12" font-weight="700">Test Fails → Revise &amp; Re-assess</text>
<text x="567" y="300" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">(ขอประเมินและอนุมัติใหม่ตามขอบเขต)</text>
<line x1="598" y1="234" x2="598" y2="260" stroke="var(--re-viz-amber, #d97706)" stroke-width="1.8" stroke-dasharray="4 3"/>
<polygon points="598,264 593,256 603,256" fill="var(--re-viz-amber, #d97706)"/>

<rect x="10" y="264" width="424" height="44" rx="7" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-red, #dc2626)" stroke-width="1.5"/>
<text x="222" y="283" text-anchor="middle" fill="var(--re-viz-red, #dc2626)" font-size="12" font-weight="700">Impl Fails → Halt &amp; Approved Rollback → Verify &amp; Document in PIR</text>
<text x="222" y="300" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">(ห้ามปิดงานเป็นสำเร็จเมื่อติดตั้งล้มเหลว ต้องยืนยันผล Rollback และบันทึก)</text>
<line x1="377" y1="234" x2="377" y2="260" stroke="var(--re-viz-red, #dc2626)" stroke-width="1.8" stroke-dasharray="4 3"/>
<polygon points="377,264 372,256 382,256" fill="var(--re-viz-red, #dc2626)"/>
<path d="M 108 264 L 108 238" fill="none" stroke="var(--re-viz-red, #dc2626)" stroke-width="1.8" stroke-dasharray="4 3"/>
<polygon points="108,234 103,242 113,242" fill="var(--re-viz-red, #dc2626)"/>
</svg>
</div>
<figcaption>แบบจำลอง Normal Change 7 ขั้นตอนพร้อมเส้นทางข้อยกเว้น: แยก Revision Required ออกจาก Rejected (ยุติคำขอ), Test Fails ส่งกลับประเมินใหม่ และ Impl Fails ต้องทำ Rollback และตรวจยืนยันก่อนบันทึก PIR</figcaption>
</figure>

**รายละเอียด 7 ขั้นตอน (และข้อควรระวังเรื่องลำดับในโลกจริง):**
1. **Request for Change (RFC):** ยื่นคำขอระบุรายละเอียด เหตุผลทางธุรกิจ ผลกระทบที่คาดไว้ ขั้นตอนดำเนินการ และ **Rollback Plan**
2. **Impact &amp; Risk Assessment:** ประเมินความเสี่ยงด้านความปลอดภัย ผลกระทบต่อธุรกิจและความพร้อมใช้งาน (**Availability**), Dependencies และผลข้างเคียงที่อาจเกิด
3. **Review &amp; Approval (CAB / Change Authority):** พิจารณาอนุมัติ ปฏิเสธ (**Rejected — ยุติคำขอ**) หรือส่งกลับแก้ไข (**Revision Required**)
4. **Schedule &amp; Plan:** กำหนด **Maintenance Window**, แจ้งเตือนผู้มีส่วนได้ส่วนเสีย และเตรียมความพร้อมสำหรับการกู้คืน
5. **Test &amp; Validate:** ทดสอบใน Staging ด้านการทำงาน ความเข้ากันได้ และความปลอดภัย (หากไม่ผ่านอาจต้องปรับคำขอและประเมิน/อนุมัติซ้ำ)
6. **Implement &amp; Deploy:** ลงมือตามขั้นตอนที่อนุมัติพร้อมเฝ้าระวัง หากล้มเหลวต้องหยุดและทำ Rollback/Recovery แล้วตรวจยืนยันผลก่อนบันทึก
7. **Post-Implementation Review (PIR):** ตรวจยืนยันผลลัพธ์ว่าบรรลุวัตถุประสงค์ บันทึกบทเรียน/ปัญหา และปิดคำขอหรือกำหนดงานติดตามต่อ

*ข้อสังเกตเชิงปฏิบัติ:* 7 ขั้นตอนนี้เป็น **แบบจำลองเพื่อการเรียน** ไม่ใช่ลำดับบังคับเดียวสำหรับทุกองค์กร — ในหลายองค์กรอาจกำหนดให้ส่ง **Preliminary Staging Test Evidence** ตั้งแต่ก่อนอนุมัติขั้นสุดท้าย หรือใช้ **Conditional Approval** และด่านตรวจหลายระดับ

#### B. จำลองการตรวจคำขอเปลี่ยนแปลงไฟร์วอลล์ (RFC &amp; CAB Review)

<div class="re-interactive" data-re-interactive="ap-rfc-cab"></div>

#### C. คณะกรรมการที่ปรึกษาการเปลี่ยนแปลง (Change Advisory Board — CAB) และประเภทการเปลี่ยนแปลง

<figure class="reading-figure" data-teaching-focus="d54-cab-roles">
<div class="re-ap-fig-scroll" tabindex="0" role="region" aria-label="Scrollable Change Advisory Board roles diagram">
<svg id="d54-cab-svg" viewBox="0 0 680 184" width="680" height="184" role="img" aria-label="Illustrative multidisciplinary Change Advisory Board showing IT Operations reviewing availability, Security reviewing security risk, Business Owner reviewing business impact, and Service Owner reviewing service continuity, advising or participating in approval per organizational governance.">
<rect x="220" y="10" width="240" height="44" rx="9" fill="#1d4ed8" stroke="#1d4ed8" stroke-width="1.6"/>
<text x="340" y="37" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">CAB (Illustrative Roles)</text>
<line x1="260" y1="54" x2="90" y2="82" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.6"/>
<line x1="312" y1="54" x2="256" y2="82" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.6"/>
<line x1="368" y1="54" x2="424" y2="82" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.6"/>
<line x1="420" y1="54" x2="590" y2="82" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.6"/>
<rect x="10" y="82" width="156" height="62" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.6"/>
<text x="88" y="106" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12.5" font-weight="700">IT Operations</text>
<text x="88" y="128" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Availability</text>
<rect x="178" y="82" width="156" height="62" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-red, #dc2626)" stroke-width="1.6"/>
<text x="256" y="106" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12.5" font-weight="700">Security</text>
<text x="256" y="128" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Security Risk</text>
<rect x="346" y="82" width="156" height="62" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-amber, #d97706)" stroke-width="1.6"/>
<text x="424" y="106" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12.5" font-weight="700">Business Owner</text>
<text x="424" y="128" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Business Impact</text>
<rect x="514" y="82" width="156" height="62" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-green, #16a34a)" stroke-width="1.6"/>
<text x="592" y="106" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12.5" font-weight="700">Service Owner</text>
<text x="592" y="128" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">Service Continuity</text>
<text x="340" y="170" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">องค์ประกอบ CAB แตกต่างตามองค์กร และอาจทำหน้าที่ให้คำปรึกษา แนะนำ หรือร่วมอนุมัติตามนโยบาย</text>
</svg>
</div>
<figcaption>ตัวอย่างคณะกรรมการ CAB แบบสหสาขาวิชาชีพ — บทบาทและอำนาจอนุมัติขั้นสุดท้ายขึ้นอยู่กับโครงสร้างธรรมาภิบาลและประเภทการเปลี่ยนแปลงของแต่ละองค์กร</figcaption>
</figure>

**บริบทเสริมด้านประเภทการเปลี่ยนแปลง (Supplementary Context — นอกเหนือสไลด์หลักเพื่อความเข้าใจเชิงข้อสอบ):**
- **Standard Change:** การเปลี่ยนแปลงที่กำหนดขั้นตอนไว้ชัดเจน ความเสี่ยงค่อนข้างต่ำ และได้รับการอนุมัติล่วงหน้า (**Pre-authorized**) ภายใต้กระบวนการที่กำหนด
- **Normal Change:** การเปลี่ยนแปลงทั่วไปที่ต้องผ่านการประเมินผลกระทบและขออนุมัติตามนโยบาย Change Management
- **Emergency Change:** การเปลี่ยนแปลงเร่งด่วน (เช่น อุดช่องโหว่ Zero-day หรือแก้เหตุล่มวิกฤต) ที่ใช้กระบวนการประเมินและอนุมัติแบบเร่งรัด — **ไม่ได้หมายความว่าข้ามธรรมาภิบาล การบันทึกหลักฐาน หรือความรับผิดชอบทั้งหมด**

#### D. เปรียบเทียบ Configuration Management กับ Change Management และวงจรการอัปเดต Baseline

| ประเด็นเปรียบเทียบ | Configuration Management (การจัดการการตั้งค่า) | Change Management (การจัดการการเปลี่ยนแปลง) |
| :--- | :--- | :--- |
| **บทบาทหลัก** | รักษาสถานะการตั้งค่าที่ต้องการ (**Maintains Desired Configuration**) | ควบคุมกระบวนการเปลี่ยนแปลงระบบ (**Controls System Changes**) |
| **คำถามสำคัญสำหรับข้อสอบ** | ***What should the configuration be?*** (ระบบควรตั้งค่าอย่างไร) | ***How and when should changes occur?*** (เปลี่ยนอย่างไรและเมื่อใด) |
| **แนวคิดและเอกสารหลัก** | Security Baseline, Desired State, Drift · Inventory, CMDB, Configuration Records | RFC, Risk Assessment, Authorization · Change Records, Test Evidence, Rollback Plan |
| **การตรวจจับและป้องกัน** | ตรวจจับความเบี่ยงเบนจากการตั้งค่ามาตรฐาน (**Configuration Drift**) | ลดการเปลี่ยนแปลงที่ไม่ได้รับอนุญาต เสี่ยงสูง หรือทำให้เกิด Downtime |
| **ตัวอย่างในโลกจริง** | ตรวจยืนยันกฎไฟร์วอลล์เทียบกับ Approved Firewall Baseline | ยื่น RFC ขออนุมัติเปิดกฎไฟร์วอลล์ใหม่พร้อม Rollback Plan |

<figure class="reading-figure" data-teaching-focus="d54-baseline-update">
<div class="re-ap-fig-scroll" tabindex="0" role="region" aria-label="Scrollable authorized baseline update workflow diagram">
<svg id="d54-baseline-update-svg" viewBox="0 0 680 182" width="680" height="182" role="img" aria-label="Authorized baseline update flow showing Approved Baseline v1 leading to Proposed Change, Risk Assessment and Authorization, Testing and Controlled Implementation, Verification, and Approved Baseline v2 where applicable, noting that temporary exceptions remain separate from permanent baseline updates.">
<rect x="8" y="24" width="114" height="66" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-blue, #2563eb)" stroke-width="1.8"/>
<text x="65" y="51" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12" font-weight="700">Baseline v1</text>
<text x="65" y="71" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">(Approved)</text>
<line x1="122" y1="57" x2="140" y2="57" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="144,57 137,52 137,62" fill="var(--re-viz-blue, #2563eb)"/>
<rect x="144" y="24" width="118" height="66" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-amber, #d97706)" stroke-width="1.8"/>
<text x="203" y="51" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12" font-weight="700">Proposed RFC</text>
<text x="203" y="71" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">&amp; Assess</text>
<line x1="262" y1="57" x2="280" y2="57" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="284,57 277,52 277,62" fill="var(--re-viz-blue, #2563eb)"/>
<rect x="284" y="24" width="122" height="66" rx="8" fill="#1d4ed8" stroke="#1d4ed8" stroke-width="1.8"/>
<text x="345" y="51" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Authorize &amp;</text>
<text x="345" y="71" text-anchor="middle" fill="#e2e8f0" font-size="12">Test / Deploy</text>
<line x1="406" y1="57" x2="424" y2="57" stroke="var(--re-viz-blue, #2563eb)" stroke-width="2"/>
<polygon points="428,57 421,52 421,62" fill="var(--re-viz-blue, #2563eb)"/>
<rect x="428" y="24" width="106" height="66" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-green, #16a34a)" stroke-width="1.8"/>
<text x="481" y="51" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12" font-weight="700">Verify</text>
<text x="481" y="71" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">ยืนยันผล</text>
<line x1="534" y1="57" x2="552" y2="57" stroke="var(--re-viz-green, #16a34a)" stroke-width="2"/>
<polygon points="556,57 549,52 549,62" fill="var(--re-viz-green, #16a34a)"/>
<rect x="556" y="24" width="116" height="66" rx="8" fill="var(--panel-2, #f8fafc)" stroke="var(--re-viz-green, #16a34a)" stroke-width="1.8"/>
<text x="614" y="51" text-anchor="middle" fill="var(--re-viz-green, #16a34a)" font-size="12" font-weight="700">Baseline v2</text>
<text x="614" y="71" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">(If Desired)</text>
<rect x="8" y="108" width="664" height="58" rx="8" fill="var(--panel, #ffffff)" stroke="var(--line, #cbd5e1)" stroke-width="1.4"/>
<text x="340" y="132" text-anchor="middle" fill="var(--text, #0f172a)" font-size="12" font-weight="600">ไม่ใช่ทุกการเปลี่ยนแปลงที่ได้รับอนุมัติจะต้องแก้ Security Baseline ถาวรเสมอไป</text>
<text x="340" y="153" text-anchor="middle" fill="var(--text-dim, #475569)" font-size="12">อัปเดตเป็น Baseline v2 เฉพาะเมื่อเปลี่ยนสถานะมาตรฐานที่ต้องการ (ข้อยกเว้นชั่วคราวบันทึกแยกเป็น Exception)</text>
</svg>
</div>
<figcaption>การทำงานร่วมกันระหว่าง Change Management และ Configuration Management: เปลี่ยนจาก Baseline v1 สู่ v2 เฉพาะเมื่อการเปลี่ยนแปลงที่ได้รับอนุมัติปรับสถานะมาตรฐานที่ต้องการ</figcaption>
</figure>

**ตัวอย่างการทำงานเชื่อมโยงทั้งระบบ (End-to-End Integration):** เมื่อ **Vulnerability Management** ตรวจพบบริการที่มีช่องโหว่ → **Patch Management** ประเมินความเสี่ยงและเตรียม/ทดสอบอัปเดต → **Change Management** ควบคุมการอนุมัติ ตารางเวลา Rollback และการติดตั้ง → **Configuration Management** ตรวจยืนยันและรักษาสถานะมาตรฐานที่ได้รับอนุมัติ → และอัปเดต **Asset Inventory / CMDB** ให้เป็นปัจจุบัน

<div data-reading-quiz="d54-patch-change-check" data-review-title="5.4.4–5.4.5 — Patch Management &amp; Change Governance Check">
<div data-review-question="d54-q5-patch-priority" data-review-correct="opt-b">
<p lang="en" data-review-stem>An internet-facing critical VPN gateway has a vulnerability with a CVSS Base score of 8.1 and confirmed active exploitation, while an isolated low-criticality lab server has a vulnerability with a CVSS Base score of 9.8 and no confirmed exploitation. <strong>Which prioritization approach best guides remediation order?</strong></p>
<p lang="th" data-review-stem-th hidden>อุปกรณ์ VPN Gateway สำคัญยิ่งยวดที่เปิดสู่อินเทอร์เน็ตมีช่องโหว่คะแนน CVSS Base 8.1 ที่ยืนยันว่ามีการโจมตีจริงแล้ว ขณะที่เซิร์ฟเวอร์ห้องทดลองแยกเดี่ยวความสำคัญต่ำมีช่องโหว่คะแนน CVSS Base 9.8 ที่ยังไม่ยืนยันการโจมตี <strong>แนวทางการจัดลำดับความสำคัญใดเหมาะสมที่สุดในการกำหนดลำดับแก้ไข?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="ยึดคะแนน CVSS Base สูงสุดเสมอและแพตช์เซิร์ฟเวอร์ห้องทดลองก่อนทุกกรณี">Always patch the highest CVSS Base score first and remediate the isolated lab server before the VPN.</li><li data-review-option="opt-b" data-review-option-th="ใช้ Contextual Risk-Based Prioritization โดยพิจารณาความรุนแรง การโจมตีจริง Exposure และความสำคัญทางธุรกิจร่วมกัน">Apply contextual risk-based prioritization considering severity, confirmed exploitation, exposure, and business criticality together.</li><li data-review-option="opt-c" data-review-option-th="ยกเว้นการแพตช์เครื่องที่ยังไม่ยืนยันการโจมตีเพราะพิสูจน์แล้วว่าไม่สามารถถูกเจาะได้">Exempt systems without confirmed exploitation because absence of evidence proves they cannot be exploited.</li><li data-review-option="opt-d" data-review-option-th="เลื่อนการแพตช์ VPN ออกไปจนกว่าคะแนน CVSS Base จะถูกปรับขึ้นเกิน 9.0">Delay VPN patching until its CVSS Base score is revised above 9.0.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Apply contextual risk-based prioritization considering severity, confirmed exploitation, exposure, and business criticality together.</strong></p><p lang="th" data-review-explanation>CVSS Base วัดเพียงความรุนแรงเชิงเทคนิคพื้นฐาน ไม่ใช่ความเสี่ยงธุรกิจทั้งหมด การจัดลำดับความสำคัญต้องพิจารณาหลักฐานการโจมตีจริง (เช่น CISA KEV), Exposure, Asset Criticality และบริบทแวดล้อมร่วมกัน โดยไม่ละเลยว่าช่องโหว่ที่ยังไม่ยืนยันการโจมตีก็ยังอาจถูกโจมตีได้</p></details>
</div>
<div data-review-question="d54-q6-staging-test" data-review-correct="opt-c">
<p lang="en" data-review-stem>Before deploying a security patch to a mission-critical production application, an engineer wants to determine whether the update will break application dependencies or degrade stability. <strong>Which patch management activity directly addresses this concern?</strong></p>
<p lang="th" data-review-stem-th hidden>ก่อนติดตั้งแพตช์ความปลอดภัยบนแอปพลิเคชัน Production ที่มีความสำคัญยิ่งยวด วิศวกรต้องการตรวจสอบว่าชุดอัปเดตจะกระทบการพึ่งพาของแอปพลิเคชันหรือทำให้เสถียรภาพลดลงหรือไม่ <strong>กิจกรรมจัดการแพตช์ใดตอบโจทย์ความกังวลนี้โดยตรง?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="ติดตั้งแพตช์บน Production ทันทีแล้วรอดูการแจ้งปัญหาจากผู้ใช้งาน">Deploy directly to production and monitor user helpdesk tickets.</li><li data-review-option="opt-b" data-review-option-th="บันทึกเลขเวอร์ชันใหม่ใน Asset Inventory ก่อนเริ่มติดตั้ง">Update the software version in Asset Inventory prior to deployment.</li><li data-review-option="opt-c" data-review-option-th="ทดสอบแพตช์ด้านความเข้ากันได้และการทำงานในสภาพแวดล้อม Sandbox หรือ Staging ที่เหมาะสม">Test compatibility and functionality of the patch in an appropriate sandbox or staging environment.</li><li data-review-option="opt-d" data-review-option-th="ข้ามการทดสอบเพราะแพตช์ความปลอดภัยจากผู้ผลิตไม่เคยกระทบความเข้ากันได้">Skip testing because vendor security patches never affect compatibility.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Test compatibility and functionality of the patch in an appropriate sandbox or staging environment.</strong></p><p lang="th" data-review-explanation>การทดสอบใน Sandbox/Staging ช่วยตรวจพบปัญหาความเข้ากันได้และผลกระทบเชิงการทำงานก่อนนำแพตช์ขึ้น Production เพื่อป้องกันการหยุดชะงักของบริการหลัก</p></details>
</div>
<div data-review-question="d54-q7-prod-rollback" data-review-correct="opt-a">
<p lang="en" data-review-stem>After passing staging tests, a security patch causes an unexpected critical service failure during phased production rollout. <strong>What should the operations team do next, and how does that affect vulnerability status?</strong></p>
<p lang="th" data-review-stem-th hidden>หลังผ่านการทดสอบใน Staging แล้ว แพตช์ความปลอดภัยกลับทำให้เกิดความล้มเหลวของบริการวิกฤตอย่างไม่คาดคิดระหว่างการทยอยติดตั้งใน Production <strong>ทีมปฏิบัติการควรดำเนินการใดต่อไป และผลดังกล่าวกระทบสถานะช่องโหว่อย่างไร?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="หยุดการขยายผล ประเมินผลกระทบ ดำเนินการ Rollback/Recovery ตามแผนที่อนุมัติ ตรวจสุขภาพบริการ และประเมินความเสี่ยงใหม่เพราะช่องโหว่เดิมกลับมาเปิดอยู่">Halt further rollout, assess impact, execute the authorized rollback or recovery procedure, verify service health, and reassess risk because the original vulnerability remains exposed.</li><li data-review-option="opt-b" data-review-option-th="ดำเนินการติดตั้งให้ครบทุกเซิร์ฟเวอร์ที่เหลือต่อเพื่อให้ทุกเครื่องอยู่ในเวอร์ชันเดียวกัน">Continue deploying across remaining production servers so all nodes match the same version.</li><li data-review-option="opt-c" data-review-option-th="ดำเนินการ Rollback แล้วปิดรายการช่องโหว่ว่าแก้ไขสมบูรณ์แล้วเพราะบริการกลับมาออนไลน์">Execute rollback and mark the vulnerability fully remediated once the service returns online.</li><li data-review-option="opt-d" data-review-option-th="ปิดบันทึกการเปลี่ยนแปลงโดยไม่ต้องทำ Post-Implementation Review เพื่อลดความล่าช้า">Close the change record without documentation or Post-Implementation Review to save time.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Halt further rollout, assess impact, execute the authorized rollback or recovery procedure, verify service health, and reassess risk because the original vulnerability remains exposed.</strong></p><p lang="th" data-review-explanation>ต้องหยุดการขยายผลและกู้คืนบริการตามแผน Rollback/Recovery ที่ได้รับอนุมัติ พร้อมตรวจสุขภาพระบบ แต่ห้ามบันทึกว่าช่องโหว่ถูกแก้ไขแล้วเพราะการ Rollback ทำให้ระบบกลับไปสู่รุ่นเดิมที่มีช่องโหว่ จึงต้องประเมินความเสี่ยงและวางแผนแก้ไขใหม่</p></details>
</div>
<div data-review-question="d54-q8-firewall-change" data-review-correct="opt-d">
<p lang="en" data-review-stem>A network engineer plans to modify a production firewall rule to permit HTTPS traffic from an authorized internal subnet to a new business application. <strong>Which governance process controls how this modification is assessed, authorized, tested, and documented?</strong></p>
<p lang="th" data-review-stem-th hidden>วิศวกรเครือข่ายวางแผนแก้ไขกฎไฟร์วอลล์ Production เพื่ออนุญาตทราฟฟิก HTTPS จากซับเน็ตภายในที่ได้รับอนุญาตไปยังแอปพลิเคชันธุรกิจใหม่ <strong>กระบวนการกำกับดูแลใดควบคุมการประเมิน การอนุมัติ การทดสอบ และการบันทึกการแก้ไขนี้?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="Media Sanitization">Media Sanitization</li><li data-review-option="opt-b" data-review-option-th="Vulnerability Scanning">Vulnerability Scanning</li><li data-review-option="opt-c" data-review-option-th="Asset Disposal">Asset Disposal</li><li data-review-option="opt-d" data-review-option-th="Change Management">Change Management</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Change Management</strong></p><p lang="th" data-review-explanation>Change Management กำกับดูแลว่าการเปลี่ยนแปลงระบบจะเกิดขึ้นอย่างไรและเมื่อใด ตั้งแต่การยื่น RFC, Impact &amp; Risk Assessment, การพิจารณาอนุมัติ, การทดสอบ, การติดตั้งอย่างควบคุม ไปจนถึง Post-Implementation Review</p></details>
</div>
<div data-review-question="d54-q9-cm-vs-chg" data-review-correct="opt-c">
<p lang="en" data-review-stem>An IT team has an approved temporary firewall exception for a one-week vendor migration and also maintains standard hardening templates for all firewalls. <strong>Which statement accurately distinguishes Configuration Management from Change Management and baseline updates?</strong></p>
<p lang="th" data-review-stem-th hidden>ทีมไอทีมีข้อยกเว้นกฎไฟร์วอลล์ชั่วคราวที่ได้รับอนุมัติสำหรับการย้ายระบบ 1 สัปดาห์ และยังคงรักษาเทมเพลตมาตรฐานความแข็งแกร่งของไฟร์วอลล์ทั้งหมด <strong>ข้อความใดแยกแยะ Configuration Management จาก Change Management และการอัปเดต Baseline ได้ถูกต้อง?</strong></p>
<ol type="A"><li data-review-option="opt-a" data-review-option-th="การเปลี่ยนแปลงที่ได้รับอนุมัติทุกครั้งรวมถึงข้อยกเว้นชั่วคราวต้องถูกบันทึกเป็นการอัปเดต Security Baseline ถาวรเสมอ">Every approved change, including a temporary exception, must permanently modify the organization's security baseline.</li><li data-review-option="opt-b" data-review-option-th="Configuration Management และ Change Management เป็นกระบวนการที่แยกขาดจากกันและไม่ทำงานร่วมกัน">Configuration Management and Change Management are mutually exclusive processes that do not interact.</li><li data-review-option="opt-c" data-review-option-th="Configuration Management รักษาสถานะที่ควรจะเป็น (Desired State) ส่วน Change Management ควบคุมการเปลี่ยนแปลง และข้อยกเว้นชั่วคราวบันทึกแยกจาก Baseline ถาวรได้">Configuration Management maintains desired configuration states, Change Management controls how changes occur, and temporary exceptions can remain separate from permanent baseline updates.</li><li data-review-option="opt-d" data-review-option-th="คณะกรรมการ CAB มีอำนาจอนุมัติขั้นสุดท้ายเพียงผู้เดียวในทุกองค์กรสำหรับทุกประเภทการเปลี่ยนแปลง">The CAB always holds exclusive final approval authority across every organization and every change type.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Configuration Management maintains desired configuration states, Change Management controls how changes occur, and temporary exceptions can remain separate from permanent baseline updates.</strong></p><p lang="th" data-review-explanation>Configuration Management ตอบว่า "ระบบควรตั้งค่าอย่างไร" ส่วน Change Management ตอบว่า "การเปลี่ยนแปลงควรเกิดขึ้นอย่างไรและเมื่อใด" ทั้งสองทำงานเสริมกัน โดยจะอัปเดต Baseline ถาวรเฉพาะเมื่อสถานะมาตรฐานที่ต้องการเปลี่ยนไป ส่วนข้อยกเว้นชั่วคราวบันทึกแยกต่างหากได้ และอำนาจของ CAB ขึ้นกับธรรมาภิบาลและประเภทการเปลี่ยนแปลง</p></details>
</div>
</div>

</section>

</section>

<section class="reading-objective-section reading-structured-objective" id="obj-5-5">

## Objective 5.5: Understand Security Testing

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>การทดสอบความมั่นคงปลอดภัย (Security Testing) คือการประเมินประสิทธิภาพของมาตรการป้องกัน ค้นหาจุดอ่อน และจำลองการโจมตีเพื่อเสริมความแข็งแกร่งของระบบก่อนที่ศัตรูตัวจริงจะค้นพบ:</p>

<section class="reading-structure-pilot">

<h3 id="topic-5-5-security-teaming">5.5.1 Security Assessment Strategies &amp; Teaming: การทดสอบทีมสี Blue, Red &amp; Purple</h3>

ในการฝึกซ้อมและประเมินความพร้อมด้านความปลอดภัย องค์กรนิยมจัดทีมผู้เชี่ยวชาญออกเป็น 3 สี:

<section class="reading-definition-unit">
<h4>1. Blue Team (ทีมสีน้ำเงิน — ฝ่ายตั้งรับ):</h4>

ทีมวิศวกรความปลอดภัยที่มีหน้าที่ในการ **ปกป้องและเฝ้าระวังระบบขององค์กร**:
- เฝ้าระวังเหตุการณ์ผ่าน SIEM และ EDR
- ตรวจจับภัยคุกคาม คัดกรองเหตุการณ์ และเริ่มกระบวนการตอบสนองต่อเหตุการณ์ (Incident Response)
- เสริมความแข็งแกร่งของระบบ (Hardening) และออกล่าภัยคุกคามเชิงรุก (Threat Hunting)

</section>

<section class="reading-definition-unit">
<h4>2. Red Team (ทีมสีแดง — ฝ่ายรุก):</h4>

ทีมผู้เชี่ยวชาญที่ทำหน้าที่ **จำลองบทบาทเป็นผู้โจมตีในโลกจริง (Adversary Emulation)**:
- ใช้วิธีการ เครื่องมือ และยุทธวิธีเสมือนแฮกเกอร์จริงในการเจาะระบบ
- พยายามข้ามผ่านการป้องกัน เข้าถึงข้อมูลสำคัญ หรือยึดครองสิทธิ์ผู้ดูแลระบบสูงสุด (Domain Admin)
- มีเป้าหมายเพื่อทดสอบว่า ทีม Blue Team และระบบเฝ้าระวังขององค์กรสามารถตรวจจับและขัดขวางการโจมตีได้หรือไม่

</section>

<section class="reading-definition-unit">
<h4>3. Purple Team (ทีมสีม่วง — ฝ่ายผสานความร่วมมือ):</h4>

แนวคิดการผสานความร่วมมือแบบบูรณาการระหว่าง **Red Team และ Blue Team**:
- ในอดีต Red และ Blue มักทำงานแยกกัน ทำให้ Blue Team ไม่ทราบว่าตนพลาดการตรวจจับจุดใด
- Purple Teaming ให้ทั้งสองทีมทำงานเคียงข้างกันในเวลาจริง (Real-Time Collaboration): เมื่อ Red Team ทดสอบใช้เทคนิคการโจมตีใหม่ Blue Team จะสังเกตการณ์บนหน้าจอ SIEM ทันทีว่าระบบตรวจจับได้หรือไม่ หากตรวจไม่พบ ทั้งสองทีมจะช่วยกันปรับแต่งกฎการตรวจจับ (Detection Rules) ให้สามารถดักจับการโจมตีนั้นได้สำเร็จทันที

**วงจรการทำงานร่วมกัน 5 ขั้นตอนของ Purple Team (5-Step Collaborative Loop):**
1. **Simulate Attack (จำลองการโจมตี):** Red Team รันเทคนิคการโจมตีเฉพาะเจาะจงตามกรอบ MITRE ATT&amp;CK (เช่น OS Credential Dumping)
2. **Observe Detection (สังเกตการณ์การตรวจจับ):** Blue Team ตรวจดูหน้าจอ SIEM และ EDR ว่าได้รับโทรมาตรและมีการแจ้งเตือนหรือไม่
3. **Identify Gaps (ชี้จุดบกพร่อง):** หากตรวจไม่พบ ทั้งสองทีมร่วมกันวิเคราะห์ว่าขาด Log ใด หรือเงื่อนไขของกฎการตรวจจับยังไม่ครอบคลุม
4. **Improve Controls (ปรับปรุงมาตรการ):** Blue Team ปรับจูน Correlation Rule หรือสร้าง Signature ใหม่เพื่ออุดช่องว่างการตรวจจับทันที
5. **Retest &amp; Validate (ทดสอบซ้ำ):** Red Team จำลองการโจมตีเดิมซ้ำอีกครั้ง เพื่อยืนยันว่าระบบแจ้งเตือนได้อย่างถูกต้องและแม่นยำ

</section>

| ทีมความปลอดภัย | บทบาทหน้าที่ | กิจกรรมหลัก | เป้าหมายสูงสุด |
| :--- | :--- | :--- | :--- |
| **Blue Team** | ฝ่ายตั้งรับ (Defenders) | เฝ้าระวัง SIEM, ปรับแต่งไฟร์วอลล์, ทำ IR, กักกันมัลแวร์ | ปกป้องระบบและขัดขวางการโจมตี |
| **Red Team** | ฝ่ายรุก (Attackers) | จำลองการเจาะระบบ, เจาะผ่านช่องโหว่, ทำ Phishing | ค้นหาจุดอ่อนและทดสอบประสิทธิภาพของฝ่ายรับ |
| **Purple Team** | ผสานความร่วมมือ (Collaboration) | ซ้อมร่วมกันแบบเรียลไทม์, แลกเปลี่ยนข้อมูลเชิงลึก | ยกระดับขีดความสามารถการตรวจจับอย่างรวดเร็ว |


<div class="reading-semantic-diagram" data-diagram="purpleTeamLoop"></div>

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-5-vulnerability-assessment-pentest">5.5.2 Vulnerability Assessment vs. Penetration Testing: การสแกนช่องโหว่กับการเจาะระบบ</h3>

สองกระบวนการนี้มีเป้าหมายและขั้นตอนการทำงานที่แตกต่างกันอย่างชัดเจน:

<section class="reading-definition-unit">
<h4>Vulnerability Assessment (VA - การประเมินและสแกนหาช่องโหว่):</h4>

กระบวนการที่ใช้ **เครื่องมือสแกนอัตโนมัติ (Automated Vulnerability Scanners เช่น Nessus, Qualys, OpenVAS)** เพื่อค้นหาจุดอ่อน ซอฟต์แวร์ที่ยังไม่ได้อัปเดตแพตช์ หรือการตั้งค่าที่ผิดพลาดในระบบ:
- **เน้นความกว้าง (Breadth):** ตรวจสอบอุปกรณ์จำนวนมากในเวลาอันสั้น
- **ไม่มีการเจาะระบบจริง (No Exploitation):** เครื่องมือเพียงรายงานว่า "มีโอกาสมีช่องโหว่" แต่ไม่ได้พยายามส่งเพย์โหลดเข้าไปเจาะ จึงมีความเสี่ยงต่อระบบต่ำ
- **ผลลัพธ์:** รายการช่องโหว่ที่จัดลำดับตามความรุนแรง (CVSS Score)

</section>

<section class="reading-definition-unit">
<h4>Penetration Testing (Pentest - การทดสอบเจาะระบบ):</h4>

การจำลองการโจมตีเสมือนจริงโดยมนุษย์ (Ethical Hacker) ที่ได้รับ **การอนุญาตอย่างเป็นลายลักษณ์อักษร (Rules of Engagement - RoE)**:
- **เน้นความลึก (Depth):** ผู้ทดสอบจะพยายาม **ส่งโค้ดเจาะช่องโหว่จริง (Active Exploitation)** เพื่อพิสูจน์ว่าช่องโหว่นั้นสามารถสร้างความเสียหายต่อธุรกิจได้จริงหรือไม่
- **การเชื่อมโยงหลายช่องโหว่ (Chaining):** แฮกเกอร์มักนำจุดอ่อนความรุนแรงต่ำหลาย ๆ จุดมาร้อยเรียงต่อกันจนสามารถยึดระบบได้ทั้งหมด
- **ผลลัพธ์:** รายงานพิสูจน์หลักฐาน (Proof of Concept) และคำแนะนำในการปรับปรุงแก้ไข

</section>

| มิติการเปรียบเทียบ | Vulnerability Assessment (VA) | Penetration Testing (Pentest) |
| :--- | :--- | :--- |
| **วิธีการทำงาน** | สแกนอัตโนมัติด้วยซอฟต์แวร์ (Automated Tool) | ดำเนินการโดยผู้เชี่ยวชาญมนุษย์ (Human Expert) |
| **การเจาะระบบ (Exploit)** | **ไม่มีการเจาะจริง (Identify only)** | **มีการเจาะและขโมยสิทธิ์จริง (Active Exploit)** |
| **ขอบเขตการตรวจสอบ** | กว้างขวาง (Breadth) ครอบคลุมอุปกรณ์จำนวนมาก | เจาะจงและเจาะลึก (Depth) ตามเป้าหมายที่กำหนด |
| **ความเสี่ยงต่อระบบงาน** | ต่ำมาก (ทำงานได้ในเวลาปกติ) | ปานกลางถึงสูง (อาจทำให้บริการหยุดชะงัก) |
| **เอกสารบังคับก่อนเริ่ม** | ข้อตกลงทั่วไป | **เอกสารอนุญาตและกฎเกณฑ์ (Rules of Engagement)** |


</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-5-appsec-sast-dast">5.5.3 Application Security Testing: SAST vs. DAST: การทดสอบความปลอดภัยแอปพลิเคชัน</h3>

ในการพัฒนาซอฟต์แวร์ตามแนวคิด DevSecOps การตรวจหาช่องโหว่ในแต่ละขั้นตอนของวงจรการพัฒนาซอฟต์แวร์ (SDLC) ต้องการเครื่องมือที่ต่างกัน:

<div class="reading-semantic-diagram" data-diagram="securityTestingMatrix"></div>

<section class="reading-definition-unit">
<h4>SAST (Static Application Security Testing):</h4>

การทดสอบแบบ **กล่องขาว (White-box Testing)** ที่วิเคราะห์ซอร์สโค้ด (Source Code), ไบต์โค้ด, หรือไบนารีโดยตรง:
- ดำเนินการในขณะที่ **โปรแกรมยังไม่รันทำงาน (Code at Rest)** ในระยะเริ่มต้นของการพัฒนา (Coding Phase)
- สอดคล้องกับแนวคิด **"Shift-Left"** คือตรวจหาช่องโหว่ให้เร็วที่สุด ยิ่งพบเร็วเท่าไหร่ ค่าใช้จ่ายในการแก้ไขยิ่งต่ำลงเท่านั้น
- จุดแข็ง: ตรวจพบข้อผิดพลาดในไวยากรณ์โค้ด (Insecure Coding Practices), กุญแจรหัสผ่านที่ฝังแข็งอยู่ในโค้ด (Hardcoded Secrets), และช่องโหว่ SQL Injection ได้ถึงบรรทัดของโค้ด

</section>

<section class="reading-definition-unit">
<h4>DAST (Dynamic Application Security Testing):</h4>

การทดสอบแบบ **กล่องดำ (Black-box Testing)** ที่ทดสอบแอปพลิเคชันจากมุมมองภายนอกผ่านเครือข่าย:
- ดำเนินการในขณะที่ **แอปพลิเคชันกำลังรันทำงานจริง (Running Application)** ในสภาพแวดล้อมทดสอบ (Staging / QA)
- ผู้ทดสอบไม่เห็นซอร์สโค้ดภายใน แต่จะส่งคำขอ (HTTP Requests) ที่แฝงเพย์โหลดอันตรายเข้าไป แล้วสังเกตการตอบสนอง (HTTP Responses)
- จุดแข็ง: ตรวจจับปัญหาที่เกิดขึ้นเฉพาะตอนโปรแกรมทำงาน เช่น ปัญหาเซสชันการยืนยันตัวตน (Authentication Flaws), การตั้งค่าเซิร์ฟเวอร์ผิดพลาด (Server Misconfigurations), และปัญหาความปลอดภัยของ API

</section>

| คุณลักษณะ (Attribute) | SAST (Static Testing) | DAST (Dynamic Testing) |
| :--- | :--- | :--- |
| **มุมมองการทดสอบ** | White-box (มองเห็นซอร์สโค้ด) | Black-box (มองไม่เห็นซอร์สโค้ด) |
| **สภาวะของโปรแกรม** | **ไม่ต้องรันโปรแกรม (At Rest)** | **ต้องรันโปรแกรมทำงานจริง (In Runtime)** |
| **ช่วงเวลาใน SDLC** | ระยะเขียนโค้ดเริ่มต้น (Coding / Shift-Left) | ระยะทดสอบและติดตั้ง (Testing / Staging) |
| **สิ่งที่ตรวจจับได้ดี** | ไวยากรณ์ผิดพลาด, Hardcoded Passwords, SQLi | ปัญหาเซสชัน, Authentication, Server Config |
| **ความแม่นยำของตำแหน่ง** | ชี้เป้าได้ถึงหมายเลขบรรทัดของโค้ด | แจ้งเฉพาะ URL หรือพารามิเตอร์ที่พบปัญหา |


</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-5-threat-modeling-design">5.5.4 Threat Modeling in Secure System Design &amp; STRIDE: การสร้างแบบจำลองภัยคุกคาม</h3>

**Threat Modeling (การสร้างแบบจำลองภัยคุกคาม)** คือกระบวนการคิดเชิงวิเคราะห์โครงสร้างที่ดำเนินการใน **ระยะออกแบบสถาปัตยกรรม (Design Phase)** ก่อนที่จะเริ่มเขียนโค้ดบรรทัดแรก:
- มุ่งเน้นการวิเคราะห์เส้นทางการไหลของข้อมูล (Data Flow Diagrams - DFDs) และขอบเขตความเชื่อถือ (Trust Boundaries)
- การแก้ไขข้อบกพร่องเชิงสถาปัตยกรรมในระยะนี้มีต้นทุนต่ำที่สุด เมื่อเทียบกับการต้องมารื้อแก้ระบบหลังจากติดตั้งใช้งานแล้ว

<h4 class="reading-concept-group-title">กรอบการวิเคราะห์ภัยคุกคาม STRIDE:</h4>

แบบจำลองคลาสสิกที่พัฒนาโดย Microsoft เพื่อช่วยระบุภัยคุกคาม 6 หมวดหมู่:

- **S — Spoofing (การปลอมแปลงตัวตน):** การแอบอ้างเป็นบุคคลหรือระบบอื่น &rarr; ทำลาย *Authenticity* &rarr; ป้องกันด้วย: การยืนยันตัวตนที่เข้มงวด (MFA)
- **T — Tampering (การดัดแปลงแก้ไขข้อมูล):** การแอบเปลี่ยนข้อมูลขณะส่งหรือจัดเก็บ &rarr; ทำลาย *Integrity* &rarr; ป้องกันด้วย: Digital Signatures, Hashes
- **R — Repudiation (การปฏิเสธความรับผิดชอบ):** ผู้กระทำผิดอ้างว่าตนไม่ได้ทำ &rarr; ทำลาย *Non-repudiation* &rarr; ป้องกันด้วย: Audit Logs, Digital Signatures
- **I — Information Disclosure (การเปิดเผยข้อมูลความลับ):** ข้อมูลลับรั่วไหลสู่ผู้ไม่มีสิทธิ์ &rarr; ทำลาย *Confidentiality* &rarr; ป้องกันด้วย: Encryption, Access Control
- **D — Denial of Service (การปฏิเสธการให้บริการ):** การทำให้ระบบล่มหรือไม่สามารถใช้งานได้ &rarr; ทำลาย *Availability* &rarr; ป้องกันด้วย: Redundancy, Rate Limiting
- **E — Elevation of Privilege (การยกระดับสิทธิ์โดยมิชอบ):** ผู้ใช้ทั่วไปยกระดับเป็นผู้ดูแลระบบ &rarr; ทำลาย *Authorization* &rarr; ป้องกันด้วย: Least Privilege, RBAC

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-5-physical-penetration-testing">5.5.5 Physical Penetration Testing &amp; Facility Controls: การทดสอบความปลอดภัยทางกายภาพ</h3>

ความมั่นคงปลอดภัยไซเบอร์จะไร้ความหมายหากผู้ไม่หวังดีสามารถเดินเข้าไปหยิบฮาร์ดดิสก์ในห้องเซิร์ฟเวอร์ได้โดยตรง **Physical Penetration Testing** คือการทดสอบที่ได้รับอนุญาตเพื่อประเมินความแข็งแกร่งของมาตรการควบคุมทางกายภาพ:

- **การทดสอบรั้ว ประตู และกุญแจ:** ทดสอบความแข็งแรงของรั้วรอบอาคาร, การสะเดาะกลอนประตูห้องเซิร์ฟเวอร์, หรือการลอดผ่านช่องเพดาน
- **การทดสอบระบบตรวจจับทางกายภาพ:** ตรวจสอบมุมอับของกล้องวงจรปิด (CCTV), ความไวของเซนเซอร์ตรวจจับความเคลื่อนไหว (Motion Sensors), และความพร้อมของเจ้าหน้าที่รักษาความปลอดภัย
- **การตรวจสอบนโยบายโต๊ะและหน้าจอสะอาด (Clean Desk / Clear Screen):** ตรวจสอบว่าพนักงานแอบจดรหัสผ่านแปะไว้ใต้คีย์บอร์ด หรือทิ้งเอกสารลับไว้บนโต๊ะหลังเลิกงานหรือไม่

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-5-social-engineering-testing">5.5.6 Social Engineering Testing &amp; Awareness: การทดสอบวิศวกรรมสังคม</h3>

**Social Engineering (วิศวกรรมสังคม)** คือศิลปะในการหลอกลวงหรือโน้มน้าวใจมนุษย์ให้เปิดเผยข้อมูลความลับ ยอมละเมิดขั้นตอนความปลอดภัย หรือติดตั้งมัลแวร์ โดยโจมตีที่จุดอ่อนของมนุษย์ (ความกลัว ความโลภ ความเห็นอกเห็นใจ หรือความเกรงใจ):

<section class="reading-definition-unit">
<h4>1. Phishing (การหลอกลวงผ่านอีเมล):</h4>

- **Phishing (ทั่วไป):** การหว่านส่งอีเมลหลอกลวงจำนวนมากไปยังผู้รับแบบไม่เจาะจง อ้างว่าบัญชีถูกระงับเพื่อให้เหยื่อคลิกลิงก์ปลอม
- **Spear Phishing:** การเจาะจงเป้าหมายไปยังบุคคลหรือองค์กรใดองค์กรหนึ่งโดยเฉพาะ มีการหาข้อมูลเหยื่อมาล่วงหน้าเพื่อสร้างความน่าเชื่อถือ
- **Whaling:** การพุ่งเป้าโจมตีผู้บริหารระดับสูง (CEO, CFO) เพื่อสั่งโอนเงินหรือขโมยความลับระดับชาติ
- **Smishing &amp; Vishing:** การหลอกลวงผ่านข้อความ SMS (Smishing) หรือการโทรศัพท์พูดคุยด้วยเสียง (Vishing)

</section>

<section class="reading-definition-unit">
<h4>2. Tailgating / Piggybacking (การเดินตามหลังเข้าประตู):</h4>

การที่บุคคลที่ไม่ได้รับอนุญาตแอบเดินตามหลังพนักงานที่แตะคีย์การ์ดผ่านประตูความปลอดภัยเข้ามาในพื้นที่หวงห้ามโดยอาศัยความเกรงใจหรือความมีน้ำใจของพนักงาน
- **มาตรการป้องกัน:** การติดตั้งประตูกลสองชั้น (Mantraps / Security Portals), ประตูกลหมุนแบบเดินได้ทีละคน (Turnstiles), และการอบรมพนักงานให้กล้าปฏิเสธไม่ให้คนอื่นเดินตาม

</section>

<section class="reading-definition-unit">
<h4>3. Impersonation &amp; Pretexting (การสวมรอยเป็นบุคคลอื่น):</h4>

การสร้างตัวตนสมมุติและเรื่องราวหลอกลวง (Pretext) เพื่อให้เหยื่อหลงเชื่อ เช่น แต่งตัวเป็นช่างเทคนิคไอที ช่างซ่อมแอร์ พนักงานส่งเอกสาร หรือผู้ตรวจสอบบัญชี เพื่อขอเดินเข้าไปในห้องเซิร์ฟเวอร์หรือขอดูข้อมูลสำคัญ
- **มาตรการป้องกัน:** การบังคับใช้ขั้นตอนการยืนยันตัวตนอย่างเคร่งครัด (Verification Procedures) ห้ามอนุญาตให้บุคคลภายนอกเข้าพื้นที่โดยไม่มีเจ้าหน้าที่ประกบ (Escort) ตลอดเวลา

</section>

</section>

</section>

<section class="reading-objective-section reading-structured-objective" id="domain-5-review">

## Domain 5 Summary, Distinctions &amp; Scenarios: สรุปและแบบฝึกหัดทบทวน

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>รวบรวมประเด็นเปรียบเทียบที่ข้อสอบมักนำมาทดสอบความแม่นยำ กับดักข้อสอบที่พบบ่อย และสถานการณ์จำลอง 12 ข้อสำหรับประเมินความพร้อม:</p>

<section class="reading-structure-pilot">

<h3 id="topic-5-review-scenarios">5.6.1 Core Concept Distinctions &amp; Exam Traps</h3>

<h4 class="reading-concept-group-title">12 ประเด็นเปรียบเทียบสำคัญใน Domain 5 (Concept Distinctions):</h4>

- **1. Symmetric vs. Asymmetric Encryption:** Symmetric ใช้กุญแจเดียว รวดเร็ว เหมาะกับข้อมูลขนาดใหญ่ (AES); Asymmetric ใช้ 2 กุญแจ ช้ากว่า แต่แก้ปัญหาการส่งกุญแจและทำลายมือชื่อดิจิทัลได้ (RSA, ECC)
- **2. Hashing vs. Encryption:** Hashing เป็นกระบวนการทางเดียว ตรวจสอบความถูกต้องสมบูรณ์ (Integrity) ถอดรหัสกลับไม่ได้; Encryption เป็นสองทาง คุ้มครองความลับ (Confidentiality) ถอดรหัสกลับได้
- **3. TPM vs. HSM:** TPM สนับสนุนความเชื่อถือของแพลตฟอร์ม (Measured Boot / BitLocker) มีได้ทั้ง Discrete, Integrated และ Firmware; HSM ปกป้องและใช้งานกุญแจของแอป/บริการ รูปแบบ การรับรอง และการป้องกันขึ้นกับโมดูล / TPM: platform trust; HSM: application/service key operations, with module-specific capabilities and validation.
- **4. Data at Rest vs. Data in Transit vs. Data in Use:** At Rest ปกป้องด้วย Full Disk Encryption; In Transit ปกป้องด้วย TLS/IPsec; In Use ปกป้องด้วย Secure Enclaves และ Memory Isolation
- **5. Clear vs. Purge vs. Destroy:** Clear มุ่งต้านการกู้แบบง่าย; Purge มุ่งให้การกู้ระดับแล็บไม่อาจทำได้ในทางปฏิบัติ; Destroy เพิ่มการทำให้สื่อใช้จัดเก็บต่อไม่ได้ ทุกวิธีต้องเหมาะกับสื่อและตรวจผล / Clear targets simple recovery; Purge targets infeasible advanced recovery; Destroy also makes the media unusable. Match the method to the media and assess the outcome.
- **6. Event vs. Alert vs. Incident:** Event คือเรื่องปกติทั่วไป; Alert คือการแจ้งเตือนเมื่อเกินเกณฑ์; Incident คือเหตุการณ์ที่มีผลกระทบเชิงลบต่อสามเหลี่ยม CIA
- **7. False Positive vs. False Negative:** False Positive คือแจ้งเตือนผิดทั้งที่ไม่มีภัย ทำให้เกิด Alert Fatigue; False Negative คือมีภัยจริงแต่ตรวจไม่พบ ซึ่งอาจทำให้ภัยดำเนินต่อ แต่ต้องประเมินผลกระทบเทียบกับการเตือนผิดตามบริบท
- **8. Tabletop Exercise (TTX) vs. Technical Testing:** TTX ซ้อมแบบอภิปรายในห้องประชุม ไม่มีผลต่อระบบจริง; Technical Testing คือการลงมือปฏิบัติทดสอบระบบจริง
- **9. Containment vs. Eradication:** Containment คือการกักกันโรคเพื่อจำกัดวงความเสียหาย (ดึงสาย LAN); Eradication คือการกำจัดมัลแวร์และอุดช่องโหว่ให้สะอาด
- **10. EOL vs. EOS:** EOL หยุดขายแต่ยังออกแพตช์; EOS หยุดสนับสนุนและหยุดออกแพตช์โดยสิ้นเชิง ต้องใช้ Compensating Controls
- **11. Patch Management vs. Change Management:** Patch Management คือกระบวนการอัปเดตระบบ 5 ขั้นตอน; Change Management คือกระบวนการอนุมัติการเปลี่ยนแปลง 7 ขั้นตอนผ่าน CAB
- **12. SAST vs. DAST:** SAST คือการสแกนซอร์สโค้ดในระยะเริ่มต้น (Shift-Left) โดยโปรแกรมไม่ต้องทำงาน; DAST คือการทดสอบแอปพลิเคชันจากภายนอกขณะกำลังทำงานจริง

<h4 class="reading-concept-group-title">กับดักข้อสอบที่พบบ่อยใน Domain 5 (Exam Traps):</h4>

- บนคลาวด์หรือไดรฟ์เสมือน CE / Crypto-shredding อาจเหมาะเมื่อครบเงื่อนไขการเข้ารหัสและการล้างกุญแจรวมสำเนา ไม่ใช่คำตอบอัตโนมัติเพียงเพราะเข้าไม่ถึงฮาร์ดแวร์ / For cloud or virtual storage, consider CE only when encryption and key-sanitization conditions are met; lack of physical access alone does not make it sufficient.
- ถ้าข้อสอบถามถึงวิธีการกำจัดข้อมูลบนฮาร์ดดิสก์จานแม่เหล็กด้วยสนามแม่เหล็กเข้มข้น คำตอบคือ Degaussing แต่ห้ามตอบข้อนี้หากสื่อบันทึกเป็น SSD
- False Negative คือภัยจริงที่ตรวจไม่พบ ส่วน False Positive อาจสร้างภาระหรือหยุดบริการผิดพลาดได้ ต้องประเมินผลกระทบของทั้งสองตามบริบท (Assess both error types by context)
- ถ้าข้อสอบถามถึงขั้นตอนแรกสุดที่ต้องทำเมื่อเครื่องปลายทางติด Ransomware คำตอบคือ Containment (การกักกันโฮสต์หรือตัดการเชื่อมต่อเครือข่ายทันที)
- ถ้าข้อสอบถามถึงคณะกรรมการที่มีหน้าที่อนุมัติคำขอการเปลี่ยนแปลงระบบ คำตอบคือ Change Advisory Board (CAB)
- ถ้าข้อสอบถามถึงเครื่องมือตรวจหาช่องโหว่ซอร์สโค้ดตั้งแต่ระยะเริ่มพัฒนา (Shift-Left) คำตอบคือ SAST (Static Application Security Testing)
- ถ้าข้อสอบถามถึงการเดินตามหลังพนักงานผ่านประตูความปลอดภัย คำตอบคือ Tailgating หรือ Piggybacking
- ลายมือชื่อดิจิทัลใช้ Private Key ลงนาม และใช้ Public Key ที่สัมพันธ์กันและเชื่อถือได้ตรวจเอกสารกับลายมือชื่อ ไม่ใช่สูตรทั่วไปว่าเข้ารหัสแฮชแล้วถอดรหัสด้วย Public Key / Sign with the private key; verify the document and signature with the corresponding trusted public key. Signing alone provides no confidentiality.

#### สถานการณ์จำลองและแนวคิดการวิเคราะห์ (Review Scenarios)

:::scenario
id: 1
badge: Scenario 01
topic: Data Sanitization & NIST SP 800-88
situation: โรงพยาบาลจะบริจาค SSD ที่เคยเก็บข้อมูลผู้ป่วย ต้องการให้การกู้ข้อมูลระดับแล็บไม่อาจทำได้ในทางปฏิบัติและให้ไดรฟ์ยังใช้ต่อได้ โดยต้องตรวจวิธีที่รุ่นนั้นรองรับและยอมรับผลตามนโยบายก่อนส่งต่อ / A hospital plans to donate a patient-data SSD. It needs infeasible advanced recovery while retaining usability, subject to a supported technique and an accepted sanitization outcome.
question: ตาม NIST SP 800-88 Rev. 2 วิธีใดตรงกับเป้าหมายของกรณีนี้? / Which sanitization method matches this case's goal?
answer: Purge (ใช้เทคนิคที่เหมาะกับ SSD และตรวจผลแล้ว / SSD-appropriate technique with verified and validated results)
reasoning: Purge ตรงกับเป้าหมายการกู้ระดับแล็บและการใช้สื่อต่อ ต้องเลือกเทคนิคที่ SSD รองรับ โดย CE ใช้ได้เมื่อครบเงื่อนไขการเข้ารหัสและกุญแจ การ Degauss ไม่ใช้กับ SSD และชื่อ Secure Erase อย่างเดียวไม่พิสูจน์ผล ต้อง Verification และ Validation ก่อนยอมรับ / Purge matches the advanced-recovery goal while aiming to retain usability. Select a supported SSD technique; CE requires appropriate encryption and key conditions. Degaussing is unsuitable for SSDs, and a Secure Erase label alone is not proof. Verify completion and validate effectiveness.
:::

:::scenario
id: 2
badge: Scenario 02
topic: Data States & Cryptographic Controls
situation: ธนาคารพาณิชย์กำหนดนโยบายความมั่นคงปลอดภัยว่า หากเครื่องคอมพิวเตอร์แล็ปท็อปของพนักงานสูญหายหรือถูกขโมย ผู้ที่ได้เครื่องไปจะต้องไม่สามารถอ่านไฟล์เอกสารสัญญาหรือข้อมูลบัญชีลูกค้าที่บันทึกอยู่บนฮาร์ดดิสก์ได้เลย แม้จะถอดฮาร์ดดิสก์ไปต่อกับคอมพิวเตอร์เครื่องอื่นก็ตาม
question: มาตรการควบคุมความมั่นคงปลอดภัยข้อมูลในสถานะใด (Data State) และเทคโนโลยีใดที่ตอบโจทย์ความต้องการนี้โดยตรง?
answer: Data at Rest Protection — Full Disk Encryption (FDE / BitLocker)
reasoning: ข้อมูลที่ถูกบันทึกลงบนไดรฟ์จัดอยู่ในสถานะ Data at Rest (ข้อมูลขณะพักหรือจัดเก็บ) การป้องกันที่ตรงจุดที่สุดคือ Full Disk Encryption (FDE) เช่น BitLocker หรือการใช้ Self-Encrypting Drives (SED) ซึ่งจะเข้ารหัสทั้งไดรฟ์ด้วยอัลกอริทึมที่แข็งแกร่ง (AES) ทำให้หากไม่มีกุญแจถอดรหัส ข้อมูลในสื่อบันทึกจะไม่สามารถเปิดอ่านได้เลย
:::

:::scenario
id: 3
badge: Scenario 03
topic: Hybrid Cryptography & Key Exchange
situation: ในการออกแบบระบบโอนถ่ายไฟล์ความลับทางธุรกิจขนาดใหญ่ (10 GB) ข้ามเครือข่ายอินเทอร์เน็ต ทีมวิศวกรต้องการทั้งความเร็วในการประมวลผลสูง และความปลอดภัยสูงสุดในการส่งมอบกุญแจลับระหว่างต้นทางและปลายทางโดยที่ไม่มีกุญแจหลุดออกไประหว่างทาง
question: สถาปัตยกรรมการเข้ารหัสแบบใดที่นำข้อดีของการเข้ารหัสแบบสมมาตร (Symmetric) และแบบอสมมาตร (Asymmetric) มารวมกันเพื่อตอบโจทย์นี้?
answer: Hybrid Encryption (การเข้ารหัสแบบผสมผสาน)
reasoning: Hybrid Encryption นำจุดเด่นของทั้งสองระบบมาประสานกัน: ใช้อสมมาตร (Asymmetric เช่น RSA หรือ ECC) เพื่อแลกเปลี่ยน Session Key แบบสมมาตรอย่างปลอดภัย จากนั้นใช้การเข้ารหัสแบบสมมาตร (Symmetric เช่น AES-256) เข้ารหัสไฟล์ข้อมูลขนาดใหญ่ เนื่องจาก Symmetric มีความเร็วและประสิทธิภาพสูงกว่า Asymmetric นับร้อยเท่า
:::

:::scenario
id: 4
badge: Scenario 04
topic: Hardware Security Modules (HSM) vs. TPM
situation: ศูนย์ข้อมูลของสถาบันการเงินต้องการระบบสร้าง ปกป้อง และบริหาร Root CA Keys และ Financial Transaction Keys สำหรับบริการหลายระบบ โดยต้องเลือกรุ่นที่รองรับภาระงานและมีใบรับรอง FIPS 140-3 ตรงตามข้อกำหนดของกรณีนี้ / A financial institution needs shared CA/payment-key operations and must select a module whose capacity and FIPS 140-3 validation meet this case's requirements.
question: อุปกรณ์รักษาความมั่นคงปลอดภัยระดับฮาร์ดแวร์ชนิดใดที่เหมาะสมที่สุดสำหรับศูนย์ข้อมูลแห่งนี้?
answer: Hardware Security Module (HSM)
reasoning: HSM เหมาะกับงานกุญแจของบริการในกรณีนี้ แต่ต้องตรวจความสามารถและใบรับรองของโมดูลที่เลือก ส่วน TPM เน้นความเชื่อถือและกุญแจของแพลตฟอร์ม ไม่ได้จำกัดเฉพาะชิปแยกบนเมนบอร์ด / An HSM fits this service-key use case; verify the selected module's capabilities and certificate. A TPM focuses on platform trust and keys and need not be a discrete motherboard chip.
:::

:::scenario
id: 5
badge: Scenario 05
topic: SIEM & Log Correlation
situation: ระบบไฟร์วอลล์ตรวจพบการพยายามเชื่อมต่อผิดปกติจากอินเทอร์เน็ต แต่บันทึกเป็นเหตุการณ์ระดับต่ำ ขณะเดียวกันเครื่องเซิร์ฟเวอร์ Active Directory บันทึกการล็อกอินล้มเหลวติดต่อกัน 50 ครั้ง และเครื่องปลายทางของฝ่ายบัญชีตรวจพบการรันคำสั่ง PowerShell ที่น่าสงสัย
question: ระบบความมั่นคงปลอดภัยใดทำหน้าที่รวบรวมบันทึกเหตุการณ์ (Log Aggregation) จากอุปกรณ์ที่หลากหลายเหล่านี้มาวิเคราะห์ความสัมพันธ์ (Event Correlation) เพื่อแจ้งเตือนการโจมตีภาพรวม?
answer: SIEM (Security Information and Event Management)
reasoning: SIEM ทำหน้าที่รวบรวมข้อมูล Log จากแหล่งข้อมูลที่หลากหลาย (Firewall, AD, Endpoint, Network Devices) เข้าสู่ศูนย์กลาง และใช้กฎเกณฑ์ความสัมพันธ์ (Correlation Rules) ตรวจจับรูปแบบพฤติกรรมที่หากมองแยกกันจะไม่พบความผิดปกติ แต่เมื่อนำมาร้อยเรียงกันจะพบว่าเป็นขั้นตอนการโจมตีแบบบูรณาการ
:::

:::scenario
id: 6
badge: Scenario 06
topic: Security Alert Triage & Alert Fatigue
situation: เจ้าหน้าที่ศูนย์เฝ้าระวังความมั่นคงปลอดภัย (SOC) ได้รับการแจ้งเตือนจากระบบตรวจจับมากกว่า 5,000 ครั้งต่อวัน โดยพบว่ามากกว่า 95% เป็นการแจ้งเตือนกิจกรรมปกติของระบบ ส่งผลให้นักวิเคราะห์ทำงานหนักเกินไปและมองข้ามการแจ้งเตือนภัยคุกคามจริงที่แฝงเข้ามา
question: การเตือนกิจกรรมปกติว่าเป็นภัย (False Positive) สะสมทำให้เกิดอะไร และเหตุใดต้องประเมินผลกระทบของ False Positive กับ False Negative ตามบริบท?
answer: False Positive ที่สะสมอาจทำให้ Alert Fatigue; False Negative คือภัยจริงที่ไม่ถูกตรวจพบ ความรุนแรงของทั้งสองขึ้นกับผลกระทบและบริบท
reasoning: False Positive ที่สะสมอาจทำให้เจ้าหน้าที่ล้าและพลาดสัญญาณสำคัญ ขณะที่ False Negative ปล่อยให้ภัยจริงดำเนินต่อโดยไม่ถูกตรวจพบ ทั้งสองอาจรุนแรงได้ ต้องพิจารณาผลกระทบ ความเชื่อมั่น และความสำคัญของระบบ / False positives can cause fatigue or unnecessary disruption; false negatives leave real threats undetected. Assess impact and context rather than assuming one type is always worst.
:::

:::scenario
id: 7
badge: Scenario 07
topic: MITRE ATT&CK Taxonomy: Tactics vs. Techniques
situation: ในรายงานการวิเคราะห์ภัยคุกคามขั้นสูง ผู้เชี่ยวชาญระบุว่า "ผู้โจมตีพยายามดำเนินการในเป้าหมาย Lateral Movement (การเคลื่อนที่ในแนวราบ) โดยใช้วิธีการ Pass-the-Hash เพื่อขยายขอบเขตการเข้าถึงเซิร์ฟเวอร์เครื่องอื่นในโดเมน"
question: ตามโครงสร้างของ MITRE ATT&CK Framework คำว่า "Lateral Movement" และ "Pass-the-Hash" จัดอยู่ในหมวดหมู่ใดตามลำดับ?
answer: Lateral Movement คือ Tactic (เป้าหมาย/ทำไม) และ Pass-the-Hash คือ Technique (วิธีการ/ทำอย่างไร)
reasoning: ใน MITRE ATT&CK: Tactics คือ "ทำไม" หรือเป้าหมายทางยุทธวิธีของศัตรู (เช่น Initial Access, Persistence, Lateral Movement, Exfiltration) ส่วน Techniques คือ "ทำอย่างไร" หรือเทคนิควิธีการเฉพาะที่ศัตรูใช้เพื่อให้บรรลุเป้าหมายทางยุทธวิธีนั้น (เช่น Pass-the-Hash, Phishing, DLL Side-Loading)
:::

:::scenario
id: 8
badge: Scenario 08
topic: Incident Response Lifecycle: Containment
situation: ศูนย์ SOC ตรวจพบว่าคอมพิวเตอร์ของฝ่ายทรัพยากรบุคคลเครื่องหนึ่งติดมัลแวร์เรียกค่าไถ่ (Ransomware) และกำลังพยายามเข้ารหัสไฟล์แชร์ในเครือข่าย เจ้าหน้าที่จึงตัดการเชื่อมต่อสาย LAN และปิดสัญญาณ Wi-Fi ของเครื่องดังกล่าวทันที ก่อนที่จะเริ่มกระบวนการสแกนและลบมัลแวร์
question: การตัดการเชื่อมต่อเครือข่ายเพื่อหยุดยั้งการแพร่กระจายของมัลแวร์ จัดอยู่ในขั้นตอนใดของวงจรการตอบสนองต่อเหตุการณ์ความมั่นคงปลอดภัย (Incident Response Lifecycle)?
answer: Containment (การควบคุมและจำกัดขอบเขตความเสียหาย)
reasoning: ขั้นตอน Containment มีเป้าหมายเพื่อจำกัดรัศมีความเสียหาย (Blast Radius) และป้องกันไม่ให้ภัยคุกคามลุกลามไปยังระบบอื่น เช่น การกักกันโฮสต์ (Isolate Host) หรือปิดพอร์ตเชื่อมต่อ เมื่อจำกัดวงความเสียหายสำเร็จแล้ว จึงจะเข้าสู่ขั้นตอน Eradication (การกำจัดมัลแวร์และปิดช่องโหว่) และ Recovery (การกู้คืนระบบจากข้อมูลสำรอง)
:::

:::scenario
id: 9
badge: Scenario 09
topic: Incident Response Exercises: Tabletop vs. Technical
situation: ผู้บริหารระดับสูง ฝ่ายกฎหมาย ฝ่ายประชาสัมพันธ์ และทีมไอที นัดประชุมร่วมกันในห้องประชุมใหญ่เพื่อจำลองสถานการณ์สมมุติว่าบริษัทถูกขโมยฐานข้อมูลลูกค้าและถูกขู่กรรโชก โดยผู้เข้าร่วมประชุมได้ร่วมกันหารือถึงบทบาทหน้าที่ ช่องทางการสื่อสาร และกระบวนการตัดสินใจตามแผน IRP โดยไม่มีการแตะต้องระบบคอมพิวเตอร์จริง
question: การฝึกซ้อมแผนการตอบสนองต่อเหตุการณ์ในรูปแบบการอภิปรายจำลองสถานการณ์เช่นนี้ เรียกว่าอะไร?
answer: Tabletop Exercise (TTX) — การฝึกซ้อมบนโต๊ะหรือการซ้อมแบบจำลองการอภิปราย
reasoning: Tabletop Exercise (TTX) เป็นการฝึกซ้อมตามสถานการณ์จำลองเชิงอภิปราย (Discussion-based) ในห้องประชุม เพื่อทดสอบความเข้าใจในบทบาท อำนาจการตัดสินใจ และขั้นตอนประสานงานตามแผน IRP โดยไม่มีค่าใช้จ่ายสูงและไม่มีความเสี่ยงต่อระบบงานจริง ต่างจาก Technical Testing / Simulation ที่ต้องลงมือปฏิบัติต่อระบบคอมพิวเตอร์และเครือข่ายจริง
:::

:::scenario
id: 10
badge: Scenario 10
topic: Asset Protection & EOL Compensating Controls
situation: โรงงานผลิตแห่งหนึ่งมีเครื่องควบคุมสายการผลิตที่ใช้ระบบปฏิบัติการรุ่นเก่าซึ่งผู้ผลิตประกาศสิ้นสุดการสนับสนุน (End of Support - EOS) และไม่มีแพตช์ความปลอดภัยอีกต่อไป แต่โรงงานยังไม่สามารถเปลี่ยนเครื่องใหม่ได้เนื่องจากมูลค่าเครื่องจักรสูงมาก
question: มาตรการควบคุมชดเชย (Compensating Control) ใดที่มีประสิทธิภาพสูงสุดในการปกป้องอุปกรณ์ EOS นี้จากการถูกโจมตีผ่านเครือข่าย?
answer: Network Segmentation / Isolation (การแบ่งแยกเครือข่ายและกักกันระบบอย่างเข้มงวด)
reasoning: เมื่ออุปกรณ์เข้าสู่สภาวะ EOL/EOS และไม่สามารถอัปเดตแพตช์ความปลอดภัยได้ องค์กรต้องบังคับใช้ Compensating Controls โดยมาตรการที่ได้ผลที่สุดคือการแยกอุปกรณ์ออกไปอยู่ใน VLAN อิสระ (Isolated VLAN) หรือตัดขาดจากอินเทอร์เน็ตภายนอก พร้อมทั้งตั้งค่าไฟร์วอลล์กั้นการสื่อสารไม่ให้เข้าถึงระบบงานอื่น เพื่อลดโอกาสการถูกโจมตี
:::

:::scenario
id: 11
badge: Scenario 11
topic: Patch Management & Change Advisory Board (CAB)
situation: ผู้ดูแลระบบเซิร์ฟเวอร์ได้รับแจ้งช่องโหว่วิกฤตระดับ 9.8 บนเว็บแอปพลิเคชัน จึงรีบทดสอบแพตช์บนเซิร์ฟเวอร์ทดสอบ (Staging Environment) จากนั้นจัดทำเอกสารคำขอเปลี่ยนแปลง (RFC) พร้อมแผนการย้อนกลับ (Rollback Plan) เพื่อเสนอต่อคณะกรรมการเพื่อขออนุมัติติดตั้งในช่วงเวลาบำรุงรักษาระบบ (Maintenance Window)
question: คณะกรรมการที่มีหน้าที่ประเมินผลกระทบ ความเสี่ยง และอนุมัติคำขอการเปลี่ยนแปลงระบบในกระบวนการ Change Management คือใคร?
answer: CAB (Change Advisory Board) — คณะกรรมการที่ปรึกษาการเปลี่ยนแปลง
reasoning: CAB เป็นคณะกรรมการสหสาขาวิชาชีพที่ทำหน้าที่ประเมินคำขอเปลี่ยนแปลง (Request for Change - RFC) ในแง่ของความเสี่ยงต่อธุรกิจ ผลกระทบต่อระบบงาน และความพร้อมของแผนย้อนกลับ (Rollback Plan) เพื่อป้องกันไม่ให้การปรับปรุงระบบก่อให้เกิดความเสียหายหรือระบบหยุดชะงัก
:::

:::scenario
id: 12
badge: Scenario 12
topic: Security Testing: SAST vs. DAST
situation: ในกระบวนการพัฒนาซอฟต์แวร์ตามแนวคิด DevSecOps ทีมพัฒนาต้องการตรวจหาช่องโหว่ความปลอดภัย เช่น ข้อผิดพลาดในการเขียนโปรแกรม (Insecure Coding Practices) และข้อบกพร่อง SQL Injection ตั้งแต่ระยะเริ่มต้นที่เขียนโค้ดเสร็จ โดยไม่จำเป็นต้องคอมไพล์หรือเปิดให้แอปพลิเคชันทำงาน
question: เครื่องมือและวิธีการทดสอบความมั่นคงปลอดภัยของแอปพลิเคชันแบบใดที่ตอบโจทย์การทดสอบซอร์สโค้ดในระยะต้นนี้?
answer: SAST (Static Application Security Testing) — การทดสอบความปลอดภัยของแอปพลิเคชันแบบสถิต
reasoning: SAST เป็นการทดสอบแบบ White-box ที่วิเคราะห์ซอร์สโค้ด (Source Code) หรือไบนารีโดยตรงในขณะที่โปรแกรมยังไม่ทำงาน (At Rest) สอดคล้องกับแนวคิด "Shift-Left" ที่ตรวจพบช่องโหว่ได้ตั้งแต่เนิ่น ๆ ต่างจาก DAST ที่เป็นการทดสอบแบบ Black-box ซึ่งต้องรอให้แอปพลิเคชันรันทำงานจริงเพื่อทดสอบการตอบสนองผ่านเครือข่าย
:::

<h4 class="reading-concept-group-title">5 สถานการณ์บูรณาการแบบ SOC และ Incident Response (Integrated Scenarios A–E):</h4>

<section class="reading-definition-unit">
<h5>Scenario A: Account Compromise (การถูกยึดครองบัญชีและการวิเคราะห์แบบบูรณาการ):</h5>

- **สถานการณ์:** ตรวจพบการพยายามล็อกอินล้มเหลวหลายสิบครั้ง ตามด้วยการล็อกอินสำเร็จ การยกระดับสิทธิ์ผ่าน PowerShell และการเข้าถึงไฟล์ข้อมูลการเงินลับ
- **ขั้นตอนการวิเคราะห์และรับมือ:**
  1. *Authentication Logs* เป็นหลักฐานเริ่มต้นในการตรวจจับรหัสผ่านถูกสุ่มเดา
  2. *SIEM Event Correlation* เชื่อมโยงกิจกรรมทั้ง 4 เข้าด้วยกันเป็นเรื่องราวเดียว
  3. *Triage* ประเมินความรุนแรงระดับสูง (P1) เนื่องจากเกี่ยวข้องกับสิทธิ์ผู้ดูแลระบบ
  4. *Containment:* ระงับการใช้งานบัญชี (Disable Account) และตัดเซสชันการเชื่อมต่อทันที
  5. *Eradication:* บังคับรีเซ็ตรหัสผ่าน เปิดใช้งาน MFA และลบสคริปต์อันตราย
  6. *Recovery:* คืนสิทธิ์การใช้งานที่ปลอดภัย และตรวจสอบความถูกต้องของไฟล์
  7. *Post-Incident Review:* ปรับปรุงนโยบายรหัสผ่านและสร้างกฎ SIEM ตรวจจับการสุ่มรหัสผ่าน

</section>

<section class="reading-definition-unit">
<h5>Scenario B: EOL Server ถูกพบช่องโหว่วิกฤต (Legacy Server Vulnerability Management):</h5>

- **สถานการณ์:** เซิร์ฟเวอร์ฐานข้อมูลเก่าของระบบบัญชีหมดอายุการสนับสนุน (EOS) ผู้ผลิตไม่ทำแพตช์อุดช่องโหว่อีกต่อไป แต่ยังไม่สามารถเปลี่ยนเครื่องได้เนื่องจากความซับซ้อนของซอฟต์แวร์
- **ขั้นตอนการวิเคราะห์และรับมือ:**
  1. *Asset Inventory* ชี้เป้าว่าระบบนี้เป็นสินทรัพย์ที่มีความสำคัญทางธุรกิจสูง
  2. *Compensating Controls:* ดำเนินการตัดขาดเซิร์ฟเวอร์ออกจากอินเทอร์เน็ตทันที (Network Segmentation) และอนุญาตให้เฉพาะเครื่องเซิร์ฟเวอร์แอปพลิเคชันที่ระบุไอพีไว้เข้าถึงได้เท่านั้น
  3. เพิ่มระดับการเฝ้าระวัง *Enhanced Logging &amp; Monitoring* ส่ง Log ตรงเข้า SIEM ตลอด 24 ชั่วโมง
  4. นำแผนการย้ายระบบ (Migration Plan) เข้าสู่กระบวนการ *Change Management* เพื่อวางกรอบเวลาปลดระวางถาวร

</section>

<section class="reading-definition-unit">
<h5>Scenario C: Deployment ทำให้เกิด Configuration Drift บนไฟร์วอลล์ (Firewall Drift Remediation):</h5>

- **สถานการณ์:** มีการเปิดพอร์ตบริการทดสอบบนไฟร์วอลล์สู่สาธารณะเพื่อแก้ปัญหาด่วน แต่วิศวกรลืมปิดพอร์ตหลังจากทดสอบเสร็จ
- **ขั้นตอนการวิเคราะห์และรับมือ:**
  1. *Configuration Baseline* ระบุไว้ชัดเจนว่าพอร์ตดังกล่าวต้องปิดใช้งานสู่ภายนอก
  2. การตรวจสอบ *Configuration Audit* อัตโนมัติตรวจพบความเบี่ยงเบน (Configuration Drift)
  3. ตรวจสอบระบบ *Change Management* พบว่าไม่มีเอกสาร RFC อนุมัติการเปิดพอร์ตนี้
  4. ดำเนินการปิดพอร์ตดังกล่าวให้กลับคืนสู่ค่ามาตรฐานความปลอดภัยทันที
  5. บันทึกรายงานข้อผิดพลาดและทบทวนระเบียบวินัยการเปลี่ยนแปลงระบบ

</section>

<section class="reading-definition-unit">
<h5>Scenario D: การทดสอบความปลอดภัยของ Web Application ก่อน Go-Live (SDLC Security Testing):</h5>

- **สถานการณ์:** ธนาคารเตรียมเปิดตัวแอปพลิเคชัน Mobile Banking ตัวใหม่
- **ขั้นตอนการวิเคราะห์และรับมือ:**
  1. *Threat Modeling:* ดำเนินการตั้งแต่ช่วงออกแบบ (Design Phase) เพื่อระบุความเสี่ยง Account Takeover และ Credential Theft
  2. *SAST:* สแกนซอร์สโค้ดในระหว่างพัฒนา เพื่อค้นหาจุดบกพร่อง Insecure Coding และ Hardcoded Secrets
  3. *DAST:* ทดสอบแอปพลิเคชันขณะรันบน Staging เพื่อตรวจสอบ Session Management และ Input Validation
  4. *Vulnerability Scanning:* ตรวจสอบเวอร์ชันของ Web Server และ Open Source Libraries
  5. *Penetration Testing:* ว่าจ้างผู้เชี่ยวชาญอิสระเจาะระบบตามขอบเขตที่ได้รับอนุญาตเพื่อพิสูจน์การบุกรุกจริง

</section>

<section class="reading-definition-unit">
<h5>Scenario E: การฝึกซ้อมแบบ Purple Team เมื่อระบบตรวจจับไม่พบ (Collaborative Retesting):</h5>

- **สถานการณ์:** Red Team จำลองการขโมยรหัสผ่าน (Credential Dumping) แต่ Blue Team ไม่พบการแจ้งเตือนบน SIEM
- **ขั้นตอนการวิเคราะห์และรับมือ:**
  1. Red Team ชี้แจงลำดับคำสั่งและเวลาที่ใช้โจมตีให้ Blue Team ทราบ
  2. ทั้งสองทีมตรวจสอบ Log พบว่าเครื่องปลายทางไม่ได้เปิดการบันทึก Audit Process Creation
  3. Blue Team เปิดใช้งานการบันทึก Log และเขียนกฎ Correlation Rule ดักจับพฤติกรรมบน SIEM
  4. Red Team ทำการจำลองการโจมตีซ้ำ (Retest)
  5. Blue Team ยืนยันว่าหน้าจอ SIEM มีการแจ้งเตือน Alert เกิดขึ้นอย่างถูกต้องและรวดเร็ว

</section>

<h4 class="reading-concept-group-title">Cheat Sheet ทบทวนก่อนสอบ (Pre-Exam Fast Review):</h4>

<section class="reading-definition-unit">
<h5>คำจำแบบหนึ่งบรรทัด (One-Line Memory Cues):</h5>

- **Encryption:** ปกป้องความลับ (Confidentiality) ด้วยการแปลง Plaintext &rarr; Ciphertext
- **Hash:** การตรวจสอบความสมบูรณ์ทางเดียว (One-way Integrity Check) ไม่สามารถถอดรหัสกลับได้
- **Digital Signature:** ตรวจความสมบูรณ์และสนับสนุนหลักฐานแหล่งที่มาเมื่อเชื่อถือ Public Key และการควบคุม Private Key ไม่คุ้มครองความลับ / Integrity and origin evidence depend on trusted key association and custody; no confidentiality.
- **HSM:** อุปกรณ์ฮาร์ดแวร์ความปลอดภัยสูงเฉพาะทางสำหรับจัดเก็บและประมวลผลกุญแจเข้ารหัสลับ
- **Logging:** การบันทึกเหตุการณ์ (Record Events) ลงในแฟ้มข้อมูล
- **Monitoring:** การเฝ้าสังเกตและประเมินพฤติกรรม (Observe &amp; Evaluate) จากข้อมูล Log
- **SIEM:** รวม Log จากทุกแหล่งและทำ Event Correlation เพื่อตรวจจับภัยคุกคาม
- **DLP:** ควบคุมและป้องกันการรั่วไหลของข้อมูลความลับออกนอกองค์กร
- **SNMP Trap:** อุปกรณ์เครือข่ายส่งข้อความเตือนฉับพลันหาเซิร์ฟเวอร์บริหารจัดการโดยไม่ต้องรอถาม
- **Triage:** การคัดกรองและจัดลำดับความเร่งด่วนของการแจ้งเตือนภัย
- **Event Correlation:** การเชื่อมโยงเหตุการณ์หลายรายการที่สัมพันธ์กันเพื่อระบุการโจมตี
- **CTI (Cyber Threat Intelligence):** ข่าวกรองภัยคุกคามที่ผ่านการวิเคราะห์เพื่อใช้ตัดสินใจ
- **IOC (Indicator of Compromise):** ร่องรอยหรือหลักฐานทางดิจิทัลที่บ่งชี้ว่าระบบถูกบุกรุก
- **MITRE Tactic:** ทำไม (WHY / Attacker's Tactical Goal)
- **MITRE Technique:** อย่างไร (HOW / Specific Method Used)
- **IR Preparation:** การเตรียมความพร้อมล่วงหน้า (นโยบาย, ทีม CSIRT, Playbook, เครื่องมือ)
- **Detection &amp; Analysis:** การตรวจจับ ยืนยันภัย และประเมินขอบเขตความเสียหาย
- **Containment:** การจำกัดวงความเสียหายและหยุดยั้งการแพร่กระจาย (ดึงสาย LAN, กักกันโฮสต์)
- **Eradication:** การกำจัดต้นตอ มัลแวร์ แบ็คดอร์ และอุดช่องโหว่ความปลอดภัย
- **Recovery:** การกู้คืนระบบงานและข้อมูลจาก Clean Backup กลับมาให้บริการอย่างปลอดภัย
- **Post-Incident Review:** การประชุมถอดบทเรียน (Lessons Learned) เพื่อปรับปรุงแผน IRP
- **Tabletop Exercise:** การฝึกซ้อมแผนแบบอภิปรายจำลองสถานการณ์ในห้องประชุม (Discussion-based)
- **Technical Testing:** การลงมือปฏิบัติทดสอบมาตรการและระบบงานจริงในสภาพแวดล้อมควบคุม
- **Asset Lifecycle:** วงจรชีวิตสินทรัพย์ตั้งแต่ Plan &rarr; Acquire &rarr; Deploy &rarr; Maintain &rarr; Monitor &rarr; Dispose
- **EOL / EOS:** สินค้าหมดอายุการสนับสนุน ขาดแพตช์ความปลอดภัย
- **Compensating Controls:** มาตรการควบคุมชดเชยเพื่อบรรเทาความเสี่ยงเมื่อไม่สามารถใช้มาตรการหลักได้
- **Baseline:** ค่าการตั้งค่าความมั่นคงปลอดภัยขั้นต่ำที่ได้รับอนุมัติ (Desired State)
- **Configuration Drift:** ปรากฏการณ์ที่การตั้งค่าระบบค่อย ๆ เบี่ยงเบนออกจาก Baseline
- **Patch Management:** กระบวนการอุดช่องโหว่ 5 ขั้นตอน (Identify &rarr; Assess &rarr; Test &rarr; Deploy &rarr; Verify)
- **Change Management:** กระบวนการควบคุมการเปลี่ยนแปลง 7 ขั้นตอนผ่านการอนุมัติของ CAB
- **Blue Team:** ฝ่ายตั้งรับ เฝ้าระวัง และตอบสนองต่อเหตุการณ์ (Defenders)
- **Red Team:** ฝ่ายรุก จำลองบทบาทเป็นแฮกเกอร์จริงเพื่อทดสอบระบบ (Attackers)
- **Purple Team:** ผสานความร่วมมือระหว่าง Red และ Blue เพื่อยกระดับการตรวจจับ
- **Vulnerability Scanning:** การใช้เครื่องมืออัตโนมัติตรวจหาช่องโหว่ที่รู้จัก (Known Weaknesses)
- **Penetration Testing:** การจำลองการโจมตีที่ได้รับอนุญาตเพื่อพิสูจน์การเจาะระบบได้จริง (Exploitability)
- **SAST:** การสแกนวิเคราะห์ซอร์สโค้ดโดยไม่ต้องรันโปรแกรม (White-box / At Rest)
- **DAST:** การทดสอบแอปพลิเคชันขณะกำลังทำงานจริงผ่านเครือข่าย (Black-box / In Runtime)
- **Threat Modeling:** การวิเคราะห์ภัยคุกคามในระยะออกแบบระบบ (Design Phase) ก่อนเขียนโค้ด
- **Physical Pentest:** การทดสอบความแข็งแกร่งของมาตรการควบคุมทางกายภาพ (รั้ว ประตู ล็อค)
- **Phishing:** การหลอกลวงผ่านการสื่อสาร (อีเมล, SMS) เพื่อให้เหยื่อเปิดเผยข้อมูล
- **Tailgating:** การแอบเดินตามหลังผู้มีสิทธิ์ผ่านประตูความปลอดภัยเข้าสู่พื้นที่หวงห้าม
- **Impersonation:** การแอบอ้างสวมรอยเป็นบุคคลอื่น (เช่น ช่างไอที) เพื่อขอเข้าถึงระบบ

</section>

<section class="reading-definition-unit">
<h5>5 ลำดับกระบวนการสำคัญที่ควรท่องจำ (Key Process Sequences):</h5>

1. **Incident Response Teaching Model (6 กิจกรรม):** Preparation &rarr; Detection &amp; Analysis &rarr; Containment &rarr; Eradication &rarr; Recovery &rarr; Post-Incident Review เป็นภาพช่วยเรียน กิจกรรมอาจคาบเกี่ยวหรือย้อนกลับ ไม่ใช่ลำดับมาตรฐานบังคับ / A learning aid; activities can overlap or be revisited, rather than a mandatory standard sequence.
2. **Patch Management Process (5 ขั้นตอน):** Identify &rarr; Assess &rarr; Test &rarr; Deploy &rarr; Verify
3. **Change Management Process (7 ขั้นตอน):** Request &rarr; Assess &rarr; Approve (CAB) &rarr; Schedule &rarr; Test &rarr; Implement &rarr; Post-Implementation Review (PIR)
4. **Asset Lifecycle Management (6 ขั้นตอน):** Plan &rarr; Acquire &rarr; Deploy &rarr; Maintain &rarr; Monitor &rarr; Dispose
5. **Purple Team Collaborative Loop (5 ขั้นตอน):** Simulate Attack &rarr; Observe Detection &rarr; Identify Gaps &rarr; Improve Controls &rarr; Retest &amp; Validate

</section>

<section class="reading-definition-unit">
<h5>10 ข้อที่ต้องจำให้แม่นที่สุดสำหรับการสอบ ISC2 CC:</h5>

1. **SIEM ทำ Event Correlation:** ทำหน้าที่รวบรวม Log จากอุปกรณ์หลากหลายประเภทและเชื่อมโยงหาความสัมพันธ์ของเหตุการณ์เพื่อชี้เป้าภัยคุกคาม
2. **IOC เป็นหลักฐานที่ *อาจ* บ่งชี้ Compromise:** ไม่ใช่หลักฐานตัดสินเด็ดขาดเสมอ ต้องพิจารณาบริบท วันเวลา และค่าความเชื่อมั่นประกอบ
3. **MITRE ATT&amp;CK:** Tactics คือ **เป้าหมาย (Why)**, Techniques คือ **วิธีการ (How)**
4. **ความแตกต่างของ 3 ขั้นตอน IRP:** Containment = หยุดการลาม; Eradication = กำจัดสาเหตุ; Recovery = กู้คืนบริการ
5. **Tabletop vs. Technical:** Tabletop คือการประชุมอภิปรายจำลองบนโต๊ะ; Technical Testing คือการลงมือทดสอบระบบจริง
6. **EOL / EOS:** เพิ่มความเสี่ยงอย่างมากเพราะผู้ผลิตหยุดออกแพตช์ ต้องบังคับใช้ **Compensating Controls (การแบ่งแยกเครือข่าย/กักกัน)** ระหว่างรอเปลี่ยน
7. **Baseline vs. Drift:** Baseline คือค่ามาตรฐานที่ปลอดภัย (Desired State); Drift คือความเบี่ยงเบนที่เกิดขึ้นจากการแก้ไขระบบโดยพลการ
8. **Configuration vs. Change:** Configuration Management ดูแลว่าระบบ *ควรมีสถานะอย่างไร*; Change Management ควบคุมว่า *การแก้ไขควรเกิดขึ้นเมื่อใดและทำอย่างไร*
9. **SAST vs. DAST:** SAST ตรวจสอบซอร์สโค้ดโดยไม่ต้องรันโปรแกรม; DAST ทดสอบแอปพลิเคชันจากภายนอกขณะกำลังรันทำงานจริง
10. **กลวิธี Social Engineering:** Phishing คือหลอกผ่านข้อความ; Tailgating คือแอบเดินตามหลังคนอื่นผ่านประตู; Impersonation คือแอบอ้างสวมรอยเป็นบุคคลอื่น

</section>

</section>

</section>

