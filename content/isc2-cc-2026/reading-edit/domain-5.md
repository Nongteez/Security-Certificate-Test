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

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>การปฏิบัติการด้านความมั่นคงปลอดภัย (Security Operations) คือการเฝ้าระวัง วิเคราะห์ ตรวจจับ และรับมือกับภัยคุกคามที่เกิดขึ้นตลอด 24 ชั่วโมง โดยอาศัยข้อมูลโทรมาตร บันทึกเหตุการณ์ และเครื่องมืออัตโนมัติ:</p>

<section class="reading-structure-pilot">

<h3 id="topic-5-2-logging-telemetry-audit">5.2.1 Logging, Telemetry &amp; Audit Trails: บันทึกเหตุการณ์และเส้นทางการตรวจสอบ</h3>

**Log (บันทึกเหตุการณ์)** คือประวัติการบันทึกกิจกรรม คำขอ การทำงาน และความผิดปกติที่เกิดขึ้นในระบบคอมพิวเตอร์ เครือข่าย หรือแอปพลิเคชันอย่างต่อเนื่อง โดยระบุวัน เวลา (Timestamp), บัญชีผู้ใช้, หมายเลข IP, และเหตุการณ์ที่เกิดขึ้น

<section class="reading-definition-unit">
<h4>Logging vs. Monitoring: ความแตกต่างเชิงแนวคิดที่สำคัญ:</h4>

- **Logging (การบันทึก):** คือกระบวนการจัดเก็บรวบรวมข้อมูลเหตุการณ์ที่เกิดขึ้นในระบบ (Recording Events) ลงในไฟล์หรือฐานข้อมูล
- **Monitoring (การเฝ้าระวัง):** คือการติดตาม สังเกตการณ์ วิเคราะห์ และประเมินพฤติกรรมจากข้อมูล Log เหล่านั้นอย่างต่อเนื่องในเวลาจริง (Observing & Evaluating Behavior)
- **ตัวอย่างข้อสอบชวนคิด:** ไฟร์วอลล์บันทึก Log ว่ามีการปฏิเสธการเชื่อมต่อจากหมายเลข IP หนึ่งเมื่อเวลา 10:15 น. (นี่คือ Logging) ในขณะที่ระบบ Monitoring ตรวจพบว่า IP เดียวกันนี้พยายามเชื่อมต่อเข้ามาหลายพันครั้งภายในเวลาเพียง 60 วินาที จึงส่งสัญญาณแจ้งเตือนการสแกนพอร์ต (นี่คือ Monitoring)
- **ข้อสรุปสำคัญ:** *"การมี Log ไม่ได้หมายความว่ามีคนกำลังตรวจจับความผิดปกติ"* หากไม่มีการเฝ้าระวังและการตั้งเงื่อนไขเตือนภัยที่มีประสิทธิภาพ

</section>

<section class="reading-definition-unit">
<h4>6 แหล่ง Log สำคัญในระบบไอที (The 6 Essential Log Sources):</h4>

1. **Authentication Logs:** บันทึกการเข้าสู่ระบบสำเร็จ (Login Success), ล้มเหลว (Login Failure), การล็อกบัญชี (Lockout), และการยกระดับสิทธิ์
2. **Operating System Logs:** การเริ่มหรือหยุดบริการ (Service Start/Stop), ข้อผิดพลาดของเคอร์เนล, และการแก้ไขไฟล์ระบบ
3. **Application Logs:** ข้อผิดพลาดในการประมวลผล, ธุรกรรมล้มเหลว, และการเปลี่ยนแปลงสิทธิ์ภายในแอปพลิเคชัน
4. **Network &amp; Firewall Logs:** ข้อมูล Ingress/Egress, Source/Destination IP, Port, Protocol, และคำสั่ง Allow/Deny
5. **Endpoint Security Logs:** บันทึกการตรวจพบมัลแวร์, การเปิดสคริปต์ที่น่าสงสัย, และข้อมูลโทรมาตรจากระบบ EDR
6. **Cloud Audit Logs:** บันทึกการเรียกใช้ Cloud API (เช่น AWS CloudTrail), การปรับแต่งสิทธิ์ IAM, และการแก้ไข Infrastructure

</section>

<h4 class="reading-concept-group-title">ความสำคัญของ Log และเส้นทางการตรวจสอบ (Audit Trails):</h4>

- **กายวิภาคของ Log ที่มีคุณภาพ:** Log ที่สมบูรณ์ต้องมี 6 ข้อมูลหลักเสมอ: วันเวลา (Timestamp), อุปกรณ์ต้นกำเนิด (Source Host), ประเภทเหตุการณ์ (Event Type), ตัวตนของผู้ใช้/โปรเซส (Identity), ผลลัพธ์ (Success/Failure), และบริบทแวดล้อม (Context)
- **การระบุผู้รับผิดชอบ (Accountability &amp; Non-repudiation):** ทำให้ทราบได้อย่างชัดเจนว่าใคร ทำอะไร ที่ไหน เมื่อไหร่ และอย่างไร
- **ความสำคัญยิ่งยวดของ NTP (Network Time Protocol):** หากนาฬิกาของเซิร์ฟเวอร์แต่ละเครื่องไม่ตรงกัน การนำ Log จากไฟร์วอลล์และเซิร์ฟเวอร์มาเทียบเคียงลำดับเหตุการณ์จะผิดเพี้ยนไปหมด ดังนั้น ทุกระบบในองค์กรต้องซิงโครไนซ์เวลาผ่านเซิร์ฟเวอร์ NTP กลางที่มีการพิสูจน์ตัวตน (Cryptographic NTP Authentication) เพื่อป้องกันการปลอมแปลงเวลา (Time Spoofing) ซึ่งจะทำลายความน่าเชื่อถือของพยานหลักฐานดิจิทัล และต้องควบคุมการเข้าถึงเพื่อป้องกันการถูกใช้เป็นฐานโจมตีแบบ NTP Amplification DDoS
- **กรณีศึกษาการสืบสวนย้อนหลังผ่าน Archive (Dwell Time):** การโจมตีของกลุ่มแฮกเกอร์ขั้นสูงที่เพิ่งตรวจพบในเดือนนี้ หลักฐานมักบ่งชี้ว่าผู้โจมตีแฝงตัวอยู่ในระบบมาตั้งแต่ 3 ถึง 6 เดือนก่อนหน้า (Dwell Time) การจัดเก็บ Log เก่า (Archiving) อย่างปลอดภัยด้วยสื่อแบบ Write-Once-Read-Many (WORM) จึงจำเป็นอย่างยิ่งในการสืบสวนย้อนรอยหาจุดเริ่มต้นของการบุกรุก

<h4 class="reading-concept-group-title">4 ขั้นตอนการบริหารจัดการ Log (Four Stages of Logging):</h4>

1. **Log Aggregation (การรวบรวมบันทึกเข้าสู่ศูนย์กลาง):** ส่ง Log จากอุปกรณ์ทั้งหมด (Firewalls, Servers, Switches, Endpoints) มารวมไว้ที่เซิร์ฟเวอร์กลาง ป้องกันไม่ให้แฮกเกอร์เข้าไปลบ Log บนเครื่องที่ถูกเจาะ
2. **Alerting (การแจ้งเตือนภัย):** ตรวจจับเหตุการณ์ผิดปกติตามเกณฑ์ที่กำหนดและส่งการแจ้งเตือนไปยังเจ้าหน้าที่ SOC ทันที
3. **Reporting (การจัดทำรายงาน):** สรุปแนวโน้ม สถิติการตรวจจับ และรายงานความสอดคล้องตามกฎหมายสำหรับผู้บริหารและผู้ตรวจสอบ
4. **Archiving (การจัดเก็บถาวร):** จัดเก็บ Log เก่าลงในสื่อจัดเก็บระยะยาวที่มีคุณสมบัติ WORM เพื่อป้องกันการแก้ไข และเก็บรักษาไว้ตามระยะเวลาที่กฎหมายกำหนด (Retention Period) โดยไม่เก็บเกินความจำเป็นเพื่อจำกัดต้นทุนและความเสี่ยงด้านความเป็นส่วนตัว

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-2-monitoring-siem-correlation">5.2.2 Security Monitoring, SIEM &amp; Telemetry Correlation: การเฝ้าระวังและระบบ SIEM</h3>

<section class="reading-definition-unit">
<h4>Agent-Based vs. Agentless Monitoring:</h4>

- **Agent-Based Monitoring:** ติดตั้งโปรแกรมตัวแทน (Agent) ลงบนเครื่องเป้าหมายโดยตรง สามารถดึงข้อมูลระบบได้ละเอียด ลึกซึ้ง และมีประสิทธิภาพสูง แต่กินทรัพยากรเครื่องและต้องคอยอัปเดต Agent
- **Agentless Monitoring:** ใช้โพรโทคอลมาตรฐานเครือข่ายในการดึงข้อมูลจากระยะไกล (เช่น SNMP, WMI, SSH, NetFlow) ไม่ต้องติดตั้งโปรแกรมเพิ่มในเครื่องเป้าหมาย แต่ข้อมูลที่ได้อาจไม่ละเอียดเท่ากับการมี Agent

</section>

<section class="reading-definition-unit">
<h4>SIEM (Security Information and Event Management):</h4>

ระบบศูนย์กลางอัจฉริยะของศูนย์ปฏิบัติการเฝ้าระวังความมั่นคงปลอดภัย (SOC) ที่รวบรวมข้อมูล Log และเหตุการณ์จากอุปกรณ์ทุกชนิดมาจัดหมวดหมู่ให้เป็นมาตรฐานเดียวกัน (Normalization) และวิเคราะห์ความสัมพันธ์แบบเรียลไทม์

</section>

<section class="reading-definition-unit">
<h4>Event Correlation (การวิเคราะห์ความเชื่อมโยงของเหตุการณ์):</h4>

หัวใจสำคัญที่สุดของ SIEM คือการนำเหตุการณ์ที่เกิดขึ้นแยกจากกันมาร้อยเรียงเข้าด้วยกัน:
- *เหตุการณ์ที่ 1:* ไฟร์วอลล์ตรวจพบการสแกนพอร์ตจาก IP ภายนอก (ถือเป็นเหตุการณ์ความเสี่ยงต่ำ)
- *เหตุการณ์ที่ 2:* เครื่องโดเมนคอนโทรลเลอร์บันทึกการล็อกอินล้มเหลว 50 ครั้งใน 1 นาที (เสี่ยงปานกลาง)
- *เหตุการณ์ที่ 3:* มีการล็อกอินสำเร็จในครั้งที่ 51 นอกเวลาทำการ
- *เหตุการณ์ที่ 4:* เครื่องปลายทางมีการรันคำสั่ง PowerShell ที่น่าสงสัย
- **ผลลัพธ์ Correlation:** สมมติว่าเวลา 10:00–10:01 UTC เหตุการณ์ล็อกอินและ PowerShell เชื่อมกับบัญชี `analyst01` และเครื่อง `WS-01` พร้อม IP ต้นทางเดียวกัน ลำดับนี้สร้างสมมติฐานการบุกรุกที่ต้องตรวจสอบเวลา ตัวตน เครื่อง และคำสั่งจริง ก่อนยืนยันเหตุและจัดลำดับความเร่งด่วน / Correlate timestamps, account, host and source context; the sequence supports an investigation hypothesis, not automatic proof of compromise.

</section>

<div class="reading-semantic-diagram" data-diagram="siemTelemetryPipeline"></div>


<div class="reading-example-box">
  <div class="reading-example-title">สถานการณ์ตัวอย่างในโลกจริง (Realistic Operational Scenario): การตรวจจับการโจมตีข้ามเซิร์ฟเวอร์ด้วย SIEM Event Correlation</div>
  <div class="reading-example-step"><strong>1. สถานการณ์เริ่มต้น (Initial Situation):</strong> องค์กรมีเซิร์ฟเวอร์ 5 เครื่องในระบบงาน และได้รับเหตุการณ์ล็อกอินล้มเหลว (Event ID 4625) เฉลี่ยวันละหลายร้อยครั้งจากผู้ใช้ทั่วไปที่พิมพ์รหัสผ่านผิด หากดูแยกทีละเครื่องจะไม่มีอะไรผิดปกติ</div>
  <div class="reading-example-step"><strong>2. เหตุการณ์การโจมตีแบบ Password Spraying:</strong>
    <ul>
      <li>ผู้โจมตีสุ่มใช้รหัสผ่านยอดนิยมอย่าง "Winter2026!" ยิงทดสอบไปยังบัญชีพนักงาน 100 คนบนเซิร์ฟเวอร์ 5 เครื่องพร้อมกัน โดยเว้นช่วงไม่ให้บัญชีใดบัญชีหนึ่งถูกล็อก</li>
      <li>เซิร์ฟเวอร์แต่ละเครื่องบันทึกเฉพาะล็อกอินล้มเหลวเครื่องละ 20 ครั้ง ซึ่งผู้ดูแลระบบแต่ละเครื่องมองว่าเป็นเหตุการณ์ปกติ (Isolated Log Noise)</li>
    </ul>
  </div>
  <div class="reading-example-step"><strong>3. พลังของ SIEM Event Correlation (Connecting the Dots):</strong>
    <ul>
      <li>ระบบ SIEM ดึงล็อก (Log Ingestion &amp; Aggregation) จากเซิร์ฟเวอร์ทั้ง 5 เครื่อง, ไฟร์วอลล์, และ VPN Gateway มารวมที่ศูนย์กลาง</li>
      <li><strong>Correlation Rule:</strong> มีการตั้งกฎว่า <em>"หากมี IP แอดเดรสเดียวกัน พยายามล็อกอินล้มเหลวด้วยรหัสผ่านเดียวกัน ไปยังบัญชีผู้ใช้มากกว่า 10 บัญชี ภายในเวลา 5 นาที ข้ามเครื่องเซิร์ฟเวอร์มากกว่า 2 เครื่อง ให้จัดเป็นภัยคุกคามระดับสูง"</em></li>
      <li>เครื่องยนต์ Event Correlation ทำการจับคู่เวลา (Time-window), IP ต้นทาง และชื่อผู้ใช้ข้ามอุปกรณ์ทั้ง 5 เครื่องเข้าด้วยกัน แล้วสรุปเป็น <strong>High-Severity Alert: Distributed Password Spraying Attack</strong> ทันที</li>
    </ul>
  </div>
  <div class="reading-example-step"><strong>4. การตอบสนองอัตโนมัติ (Automated Containment):</strong> ระบบ SIEM สั่งการไปยังไฟร์วอลล์เพื่อขึ้นบัญชีดำบล็อก IP ของผู้โจมตี และแจ้งเตือนให้นักวิเคราะห์ SOC ดำเนินการรีเซ็ตรหัสผ่านบัญชีพนักงานที่มีความเสี่ยง</div>
  <div class="reading-example-takeaway">บทเรียนสำคัญ (Key Takeaway): Log Aggregation คือการรวบรวมล็อกมาไว้ที่เดียว แต่หัวใจสำคัญที่แท้จริงของ SIEM คือ Event Correlation ซึ่งเป็นการเชื่อมโยงความสัมพันธ์ของล็อกหลายร้อยรายการจากหลายอุปกรณ์เข้าด้วยกันตามเวลาและตรรกะ เพื่อตรวจจับการโจมตีที่ซับซ้อนซึ่งไม่สามารถมองเห็นได้จากการดูล็อกทีละเครื่อง</div>
</div>

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-2-edr-antivirus">5.2.3 Endpoint Detection &amp; Response (EDR) and Antivirus: การปกป้องเครื่องปลายทาง</h3>

<section class="reading-definition-unit">
<h4>Traditional Antivirus (แอนติไวรัสแบบดั้งเดิม):</h4>

ทำงานโดยอาศัยการตรวจจับด้วย **ลายเซ็น (Signature-based Detection)** คือเปรียบเทียบไฟล์กับฐานข้อมูลไวรัสที่รู้จัก หากแฮกเกอร์เขียนมัลแวร์ใหม่ (Zero-day) หรือปรับเปลี่ยนโค้ดเล็กน้อย (Polymorphic Malware) แอนติไวรัสแบบเดิมจะไม่สามารถตรวจจับได้

</section>

<section class="reading-definition-unit">
<h4>Next-Gen Antivirus (NGAV) &amp; EDR (Endpoint Detection and Response):</h4>

เทคโนโลยีการปกป้องเครื่องปลายทางยุคใหม่ที่ก้าวข้ามข้อจำกัดของลายเซ็น:
- **Heuristic &amp; Behavioral Analysis:** ตรวจสอบพฤติกรรมการทำงานของโปรแกรม เช่น การพยายามฉีดโค้ดเข้าไปในโพรเซสอื่น การแก้ไขรีจิสทรีสำคัญ หรือการพยายามเข้ารหัสไฟล์จำนวนมาก แม้จะไม่เคยรู้จักมัลแวร์ตัวนี้มาก่อนแต่หากพฤติกรรมเป็นอันตราย ระบบจะบล็อกทันที
- **Continuous Telemetry Recording:** บันทึกประวัติกิจกรรมทุกอย่างที่เกิดขึ้นบนเครื่อง (Process Tree, การเชื่อมต่อเครือข่าย, การเปิดไฟล์) เพื่อใช้ในการสืบสวน
- **Automated Host Isolation:** เมื่อตรวจพบภัยคุกคาม EDR สามารถตัดการเชื่อมต่อเครือข่ายของเครื่องนั้นโดยอัตโนมัติทันที เพื่อกักกันโรคไม่ให้แพร่ระบาดไปยังเครื่องอื่น

</section>

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-2-dlp-controls">5.2.4 Data Loss Prevention (DLP) Across Environments: การป้องกันข้อมูลรั่วไหล</h3>

**DLP (Data Loss Prevention)** คือชุดเทคโนโลยีที่ออกแบบมาเพื่อตรวจจับ ตรวจสอบ และป้องกันไม่ให้ข้อมูลสำคัญขององค์กรรั่วไหลออกไปภายนอกโดยไม่ได้รับอนุญาต โดยแบ่งการทำงานตามสถาปัตยกรรมออกเป็น 3 รูปแบบ:

- **Host-based / Endpoint DLP:** ติดตั้ง Agent บนคอมพิวเตอร์พนักงาน ทำหน้าที่ควบคุมการเสียบแฟลชไดรฟ์ USB, ป้องกันการก็อปปี้ข้อมูลลงคลิปบอร์ด, ควบคุมการสั่งพิมพ์เอกสาร และตรวจจับการถ่ายโอนไฟล์ลงสื่อภายนอก
- **Network DLP:** ติดตั้งอุปกรณ์หรือพร็อกซีที่ขอบเขตเครือข่าย คอยสแกนข้อมูลที่กำลังเดินทางออกจากองค์กร (Egress Traffic) ผ่านโพรโทคอลอีเมล (SMTP), เว็บ (HTTP/HTTPS), หรือ FTP เพื่อตรวจหาแพทเทิร์นข้อมูลสำคัญ เช่น หมายเลขบัตรประชาชน หรือเลขบัตรเครดิต 16 หลัก
- **Cloud DLP:** ตรวจสอบและบังคับใช้นโยบายความปลอดภัยบนพื้นที่จัดเก็บบนคลาวด์และแอปพลิเคชัน SaaS (เช่น Google Drive, OneDrive, AWS S3) เพื่อป้องกันการตั้งค่าแชร์ไฟล์เป็น Public สู่สาธารณะ

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-2-snmp-traps-network-monitoring">5.2.5 Network Monitoring &amp; Protocol Traps: การเฝ้าระวังเครือข่ายและกับดักโพรโทคอล</h3>

**SNMP (Simple Network Management Protocol)** คือโพรโทคอลมาตรฐานที่ใช้ในการบริหารและเฝ้าระวังอุปกรณ์เครือข่าย (เราเตอร์ สวิตช์ ไฟร์วอลล์ และเซิร์ฟเวอร์):

- **Polling (การดึงข้อมูลตามรอบ):** เซิร์ฟเวอร์บริหารจัดการ (SNMP Manager) จะส่งคำขอไปยังอุปกรณ์เป็นระยะ ๆ (เช่น ทุก 5 นาที) เพื่อสอบถามสถานะ
- **SNMP Traps (การแจ้งเตือนฉับพลัน):** เมื่อเกิดเหตุการณ์วิกฤตบนอุปกรณ์เครือข่าย (เช่น สายลิงก์สัญญาณขาด, อุณหภูมิเครื่องสูงเกินเกณฑ์, หรือมีการพยายามล็อกอินผิดพลาด) อุปกรณ์จะทำหน้าที่เป็น Agent ส่งข้อความแจ้งเตือน **แบบฉับพลันโดยไม่ต้องรอให้ถาม (Unsolicited Alert)** ไปยัง SNMP Manager ทันทีผ่านพอร์ต **UDP 162**
- **SNMPv3:** เป็นเวอร์ชันเดียวที่ปลอดภัยสำหรับองค์กร เนื่องจากเพิ่มระบบการยืนยันตัวตนและการเข้ารหัสลับข้อมูล (ต่างจาก SNMPv1 และ v2c ที่ส่งข้อมูลด้วยข้อความธรรมดาและใช้ Community String ที่คาดเดาง่าย)

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-2-alert-triage-prioritization">5.2.6 Alert Triage &amp; Risk Matrix Prioritization: การคัดกรองและการจัดลำดับความสำคัญ</h3>

ในแต่ละวัน ศูนย์ SOC อาจได้รับการแจ้งเตือนนับหมื่นรายการ การคัดกรองที่มีประสิทธิภาพจึงเป็นหัวใจสำคัญ:

<section class="reading-definition-unit">
<h4>Event vs. Alert vs. Incident: 3 คำสำคัญที่ห้ามสับสน:</h4>

- **Event (เหตุการณ์ทั่วไป):** สิ่งที่เกิดขึ้นในระบบที่สามารถสังเกตและบันทึกได้ เช่น ผู้ใช้เข้าสู่ระบบสำเร็จ, การสร้างไฟล์ใหม่, การส่งคำขอ DNS ส่วนใหญ่เป็นกิจกรรมปกติ
- **Alert (การแจ้งเตือน):** ข้อความเตือนที่ระบบสร้างขึ้นเมื่อตรวจพบ Event ที่ตรงตามเงื่อนไขหรือเกินขอบเขตที่ตั้งไว้ บ่งบอกว่าอาจมีความผิดปกติที่ต้องตรวจสอบ
- **Incident (เหตุการณ์ความมั่นคงปลอดภัย):** เหตุการณ์ที่มีผลกระทบในทางลบ (Adverse Impact) หรือเป็นภัยคุกคามต่อความลับ (Confidentiality), ความถูกต้องสมบูรณ์ (Integrity), หรือความพร้อมใช้งาน (Availability) ของระบบและข้อมูล ต้องมีการเปิดกระบวนการ Incident Response รับมือทันที
- **ตัวอย่างเชื่อมโยง:** ผู้ใช้พิมพ์รหัสผ่านถูกต้องเข้าสู่ระบบ = **Event**; มีการล็อกอินสำเร็จจากต่างประเทศในเวลาไล่เลี่ยกับการล็อกอินในกรุงเทพฯ = **Alert**; ตรวจพบว่าผู้โจมตีใช้รหัสผ่านที่ขโมยมาเข้าถึงฐานข้อมูลลูกค้าและดาวน์โหลดข้อมูล = **Incident**

</section>

<section class="reading-definition-unit">
<h4>Event Correlation: การเชื่อมโยงเหตุการณ์หาความจริง:</h4>

**Event Correlation** คือกระบวนการวิเคราะห์ความสัมพันธ์เชิงตรรกะและเวลาของเหตุการณ์หลายรายการที่บันทึกไว้ในระบบต่าง ๆ เพื่อตรวจจับการโจมตีที่ซับซ้อน ตัวอย่างลำดับเหตุการณ์ 5 ขั้นตอนที่ข้อสอบชอบยก:

1. **Multiple Failed Logins:** ตรวจพบการล็อกอินล้มเหลวต่อเนื่อง 20 ครั้งภายใน 3 นาทีบนเครื่องผู้ใช้ (การสุ่มรหัสผ่าน / Password Guessing)
2. **Successful Login:** มีการล็อกอินสำเร็จในครั้งถัดมา (บ่งชี้ว่า Credential ถูกเจาะสำเร็จ)
3. **Privilege Escalation:** บัญชีดังกล่าวเปิด PowerShell และพยายามขอใช้สิทธิ์ระดับ Administrator (การยกระดับสิทธิ์โดยมิชอบ)
4. **Access to Sensitive Files:** มีการเข้าถึงโฟลเดอร์ฐานข้อมูลการเงินของบริษัท (การเข้าถึงข้อมูลอ่อนไหว)
5. **Correlation Alert:** SIEM รวบรวม 4 เหตุการณ์นี้และสรุปผลแจ้งเตือนเป็น **Potential Account Compromise (การถูกยึดครองบัญชี)** พร้อมเปิด Incident ทันที

</section>

<section class="reading-definition-unit">
<h4>6 สถานการณ์จำลองการใช้งานในศูนย์ SOC (Common SOC Use Cases):</h4>

1. **Multiple Failed Logins:** การพยายามล็อกอินล้มเหลวซ้ำ ๆ บ่งชี้ถึงการโจมตีแบบ Brute-Force หรือ Password Spraying
2. **Impossible Travel:** มีการเข้าสู่ระบบจาก 2 สถานที่ห่างไกลกันในเวลาสั้นเกินกว่าจะเดินทางได้จริง (เช่น กรุงเทพฯ และ ลอนดอน ในเวลาห่างกัน 30 นาที) แต่อาจเกิด False Positive ได้หากผู้ใช้เชื่อมต่อผ่าน Corporate VPN
3. **Privilege Abuse:** บัญชีผู้ใช้ทั่วไปดำเนินการเปลี่ยนแปลงสิทธิ์ระบบโดยไม่มีเอกสาร Change Request รองรับ
4. **Data Exfiltration:** ปริมาณข้อมูลส่งออกภายนอกพุ่งสูงผิดปกติในช่วงนอกเวลาทำการ โดยเฉพาะการเชื่อมต่อไปยัง IP ปลายทางที่ไม่รู้จัก
5. **Suspicious PowerShell:** การสั่งรันคำสั่ง PowerShell แบบ Base64 Encoded หรือสั่งดาวน์โหลดไฟล์จากอินเทอร์เน็ตโดยตรงผ่านบรรทัดคำสั่ง
6. **Malware Outbreak:** มีการแจ้งเตือนไฟล์ที่มี Hash ต้องสงสัยแพร่กระจายไปยังคอมพิวเตอร์หลายเครื่องในเครือข่ายพร้อมกัน

</section>

<section class="reading-definition-unit">
<h4>False Positive vs. False Negative: ข้อสอบออกบ่อยมาก:</h4>

- **False Positive (การแจ้งเตือนผิดพลาด):** ระบบแจ้งเตือนว่ามีภัยคุกคาม แต่ความจริงเป็นกิจกรรมปกติ (เช่น แจ้งเตือนว่าพนักงานส่งมัลแวร์ ทั้งที่เป็นเพียงการส่งสคริปต์รายงานประจำวัน) ผลกระทบ: ก่อให้เกิดภาวะ **Alert Fatigue (ความเหนื่อยล้าจากการแจ้งเตือน)** ทำให้นักวิเคราะห์ทำงานหนักเกินไปและอาจมองข้ามภัยจริง
- **False Negative (การตรวจจับล้มเหลว / มองไม่เห็นภัย):** เกิดการโจมตีหรือมีมัลแวร์บุกรุกเข้ามาในระบบจริง แต่ระบบรักษาความปลอดภัย **ตรวจจับไม่พบและไม่มีการแจ้งเตือนใด ๆ** ผลกระทบ: **อาจปล่อยให้ภัยดำเนินต่อโดยไม่ถูกตรวจพบ แต่ความรุนแรงต้องประเมินตามผลกระทบและบริบท (Impact depends on context)** เพราะองค์กรจะไม่รู้ตัวว่าถูกเจาะระบบ

</section>

<section class="reading-definition-unit">
<h4>การจัดลำดับความสำคัญตามเมทริกซ์ความเสี่ยง (Risk Matrix Prioritization):</h4>

การจัดลำดับการตอบสนองของศูนย์ SOC ต้องประเมินจากหลายปัจจัยร่วมกัน ได้แก่ **Severity, Business Impact, Likelihood, Business Criticality, Asset Exposure, และ Urgency**:

| Urgency / Impact | High Impact (ผลกระทบสูง) | Medium Impact (ผลกระทบปานกลาง) | Low Impact (ผลกระทบต่ำ) |
| :--- | :--- | :--- | :--- |
| **High Urgency (เร่งด่วนสูง)** | **P1 (Critical):** โจมตีเซิร์ฟเวอร์หลัก | **P2 (Major):** ระบบงานสาขาย่อยติดขัด | **P3 (Moderate):** เครื่องพนักงาน 1 เครื่อง |
| **Medium Urgency (เร่งด่วนปานกลาง)** | **P2 (Major):** ช่องโหว่สำคัญบนระบบหลังบ้าน | **P3 (Moderate):** การตั้งค่าผิดพลาดทั่วไป | **P4 (Minor):** โปรแกรมแจ้งเตือนข้อผิดพลาด |
| **Low Urgency (เร่งด่วนต่ำ)** | **P3 (Moderate):** ระบบทดสอบถูกโจมตี | **P4 (Minor):** ข้อมูล Log ค้างส่ง | **P5 (Informational):** บันทึกสถิติเพื่อทบทวน |


- **เกณฑ์พิจารณาเปรียบเทียบ:** สัญญาณเตือน Suspicious Login บนเซิร์ฟเวอร์ Production Domain Controller ควรได้รับการตรวจสอบเร่งด่วน แต่ระดับ P1 ต้องประเมินหลักฐาน ขอบเขต และผลกระทบตามนโยบาย (Not every suspicious login is automatically P1) ในขณะที่การพยายามสแกนพอร์ตบนเซิร์ฟเวอร์ทดสอบในห้อง Lab ที่ไม่มีข้อมูลจริงจะถูกจัดเป็น **P4 หรือ P5**

</section>

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-2-threat-actors-motivations">5.2.7 Threat Actors &amp; Motivations: ผู้ก่อภัยคุกคามและแรงจูงใจ</h3>

การเข้าใจแรงจูงใจและความสามารถของผู้โจมตี ช่วยให้องค์กรออกแบบมาตรการป้องกันได้อย่างตรงจุด:

<section class="reading-definition-unit">
<h4>1. กลุ่มที่ได้รับการสนับสนุนจากรัฐบาล (Nation-State / APTs):</h4>

กลุ่มแฮกเกอร์ระดับสูงที่ได้รับทุนสนับสนุนจากรัฐบาลต่างชาติ (Advanced Persistent Threats) มีทรัพยากรมหาศาล ความเชี่ยวชาญสูงสุด และความอดทนในการฝังตัวระยะยาว แรงจูงใจหลัก: ผลประโยชน์ทางภูมิรัฐศาสตร์ การจารกรรมข้อมูลความลับระดับชาติ (Espionage) หรือการก่อวินาศกรรมโครงสร้างพื้นฐาน

</section>

<section class="reading-definition-unit">
<h4>2. อาชญากรไซเบอร์ (Cybercriminals):</h4>

กลุ่มอาชญากรรมที่มุ่งแสวงหา **ผลประโยชน์ทางการเงิน (Financial Gain)** เป็นหลัก ผ่านการปล่อยมัลแวร์เรียกค่าไถ่ (Ransomware), การขโมยข้อมูลบัตรเครดิตไปขายในดาร์กเว็บ, หรือการหลอกโอนเงินทางธุรกิจ (Business Email Compromise - BEC)

</section>

<section class="reading-definition-unit">
<h4>3. แฮกเกอร์นักกิจกรรม (Hacktivists):</h4>

บุคคลหรือกลุ่มบุคคลที่โจมตีระบบเพื่อขับเคลื่อน **อุดมการณ์ทางการเมือง สังคม ศาสนา หรือสิ่งแวดล้อม** เช่น การเจาะเว็บไซต์เพื่อเปลี่ยนหน้าประกาศ (Defacement) หรือการยิงถล่มด้วย DDoS เพื่อปิดกั้นการเข้าถึง

</section>

<section class="reading-definition-unit">
<h4>4. บุคคลภายในองค์กร (Insiders):</h4>

พนักงาน คู่ค้า หรือผู้รับเหมาที่มีสิทธิ์เข้าถึงระบบถูกต้องตามกฎหมาย:
- **Malicious Insider (ผู้ไม่ประสงค์ดี):** ใช้สิทธิ์ที่ตนมีขโมยข้อมูลเพื่อขายหรือทำลายระบบเพื่อแก้แค้น
- **Accidental / Negligent Insider (ความประมาทเลินเล่อ):** พนักงานทั่วไปที่เผลอกดลิงก์ฟิชชิ่ง หรือตั้งค่าความปลอดภัยผิดพลาดโดยไม่มีเจตนาร้าย

</section>

<section class="reading-definition-unit">
<h4>5. ผู้โจมตีมือใหม่ (Script Kiddies):</h4>

ผู้โจมตีที่มีทักษะทางเทคนิคต่ำ ใช้เครื่องมือและสคริปต์สำเร็จรูปที่ดาวน์โหลดจากอินเทอร์เน็ตในการโจมตีเป้าหมายแบบสุ่ม แรงจูงใจ: ความคึกคะนอง เรียกร้องความสนใจ หรืออวดเพื่อน

</section>

| ประเภท Threat Actor | แรงจูงใจหลัก | ระดับความสามารถและทรัพยากร | เป้าหมายทั่วไป |
| :--- | :--- | :--- | :--- |
| **Nation-State (APT)** | จารกรรมข้อมูล, ผลประโยชน์ประเทศ | สูงสุด (งบประมาณและเครื่องมือระดับชาติ) | รัฐบาล, กองทัพ, โครงสร้างพื้นฐานสำคัญ |
| **Cybercriminals** | **เงินและผลประโยชน์ทางเศรษฐกิจ** | ปานกลางถึงสูงมาก (จัดตั้งเป็นองค์กร) | ธนาคาร, องค์กรธุรกิจ, โรงพยาบาล |
| **Hacktivists** | อุดมการณ์, การเมือง, สังคม | ต่ำถึงปานกลาง | องค์กรที่ขัดต่ออุดมการณ์, หน่วยงานรัฐ |
| **Insiders** | เงิน, ความแค้น, หรือความประมาท | มีสิทธิ์เข้าถึงระบบภายในโดยตรง | ทรัพย์สินทางปัญญา, ฐานข้อมูลลูกค้า |
| **Script Kiddies** | ความสนุก, อวดโอ้, ลองของ | ต่ำมาก (ใช้เครื่องมือสำเร็จรูป) | ระบบที่มีช่องโหว่ชัดเจนและเปิดสู่สาธารณะ |


</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-2-cti-iocs-pyramid">5.2.8 Cyber Threat Intelligence (CTI) &amp; Indicators of Compromise: ข่าวกรองภัยคุกคาม</h3>

**CTI (Cyber Threat Intelligence)** คือข้อมูลข่าวกรองเกี่ยวกับภัยคุกคามและกลุ่มผู้โจมตีที่ผ่านการรวบรวม กลั่นกรอง วิเคราะห์บริบท และแปลงเป็นความรู้เชิงปฏิบัติการสำหรับช่วยตัดสินใจด้านความมั่นคงปลอดภัย (Actionable Security Knowledge)

<section class="reading-definition-unit">
<h4>6 คำถามหลักที่ CTI ช่วยให้องค์กรตอบได้:</h4>

- **ใครอาจโจมตีเรา? (Who might attack us?):** ระบุกลุ่ม Threat Actor และแรงจูงใจ
- **เรากำลังเผชิญภัยคุกคามใด? (What threats are we facing?):** แคมเปญการโจมตีที่มุ่งเป้ามายังอุตสาหกรรมเดียวกัน
- **ผู้โจมตีใช้วิธีการใด? (How do attackers operate?):** กลยุทธ์และเครื่องมือที่ใช้บุกรุก
- **ช่องโหว่ใดในระบบของเราที่ตกเป็นเป้าหมาย? (Which vulnerabilities are targeted?):** ช่องโหว่ที่มีโค้ดโจมตี (Exploit) แพร่หลาย
- **ควรเฝ้าดู Indicators ใดในระบบ? (What indicators should be monitored?):** ค่าแฮช IP หรือโดเมนที่เกี่ยวข้อง
- **ควรปรับมาตรการป้องกันอย่างไร? (How should defenses be adjusted?):** ปรับจูนไฟร์วอลล์และกฎ SIEM ให้ตรงเป้าหมาย

<p class="reading-note-text"><em>ข้อแตกต่างระหว่างข้อมูลดิบกับข่าวกรอง:</em> รายการ IP อันตรายที่เป็นเพียงตัวเลขดิบคือ Data แต่เมื่อนำมาวิเคราะห์ระบุกลุ่มแฮกเกอร์ ความน่าเชื่อถือ และความเกี่ยวข้องกับระบบงานขององค์กร นั่นคือ <strong>Threat Intelligence</strong> ที่นำไปใช้ตัดสินใจได้จริง</p>

</section>

<h4 class="reading-concept-group-title">3 ระดับของข่าวกรองภัยคุกคาม (3 Levels of CTI):</h4>

- **Strategic CTI (ระดับยุทธศาสตร์):** ภาพรวมความเสี่ยง แนวโน้มภัยคุกคาม และผลกระทบต่อธุรกิจ สำหรับผู้บริหารระดับสูง (CISO, Board of Directors) ใช้ตัดสินใจวางแผนงบประมาณและนโยบาย
- **Operational CTI (ระดับปฏิบัติการ):** ข้อมูลเจาะลึกเกี่ยวกับกลุ่มแฮกเกอร์ เทคนิค และแคมเปญการโจมตีเฉพาะ สำหรับหัวหน้าทีมความปลอดภัยใช้ประเมินความพร้อมขององค์กร
- **Tactical CTI (ระดับเทคนิค):** ตัวบ่งชี้ความเสียหายทางเทคนิค (IOCs) สำหรับส่งให้ระบบตรวจจับอัตโนมัติ (SIEM, Firewall, EDR) นำไปบล็อกการเชื่อมต่อทันที

<section class="reading-definition-unit">
<h5>5 ตัวบ่งชี้ความเสียหายทางเทคนิค (The 5 Core Indicators of Compromise - IOCs):</h5>

IOC คือหลักฐานหรือร่องรอยทางดิจิทัลที่บ่งชี้ว่าระบบคอมพิวเตอร์ถูกบุกรุกหรือมีกิจกรรมอันตรายเกิดขึ้น ประกอบด้วย 5 รูปแบบหลัก:

1. **Malicious IP Address:** หมายเลข IP ของเซิร์ฟเวอร์สั่งการ (Command &amp; Control - C2) หรือเครื่องที่ใช้โจมตี
2. **Suspicious Domain Name:** ชื่อโดเมนที่แฮกเกอร์จดทะเบียนไว้เพื่อหลอกล่อหรือใช้สื่อสารกับมัลแวร์
3. **Malicious URL:** ลิงก์ที่นำเหยื่อไปยังเว็บไซต์อันตราย หน้าฟิชชิ่ง หรือไฟล์ดาวน์โหลดมัลแวร์
4. **File Hash (MD5, SHA-256):** ลายพิมพ์ดิจิทัลของไฟล์มัลแวร์ ใช้สำหรับตรวจสอบเทียบเคียงไฟล์ในระบบ
5. **Unusual Registry Key Modification:** การแก้ไขค่าคีย์ในระบบรีจิสทรีของ Windows เพื่อให้มัลแวร์เริ่มทำงานอัตโนมัติทุกครั้งที่เปิดเครื่อง (Persistence)

**กรณีศึกษาการล่าภัยคุกคามใน SOC (Threat Hunting Scenario):**
Threat Intelligence Feed แจ้งเตือนหมายเลข IP อันตรายที่กลุ่มแฮกเกอร์เพิ่งใช้โจมตีสถาบันการเงิน &rarr; นักวิเคราะห์ SOC นำ IP ดังกล่าวไปค้นหาในประวัติ Log ของ SIEM ย้อนหลัง 30 วัน &rarr; ตรวจพบว่ามีเครื่องคอมพิวเตอร์ภายใน 2 เครื่องเคยติดต่อออกไปยัง IP นี้เมื่อสัปดาห์ก่อน &rarr; ทีม IR นำเครื่องดังกล่าวเข้าสู่กระบวนการตรวจพิสูจน์พยานหลักฐานทันที

*ข้อควรระวังในการใช้งาน IOC:* หมายเลข IP มีการเปลี่ยนแปลงผู้ใช้งานได้ตลอดเวลา (Dynamic IP) และอาจเป็น IP ของบริการ Cloud/CDN ที่มีเว็บไซต์ปกติใช้งานร่วมกัน นักวิเคราะห์จึงต้องตรวจสอบช่วงเวลา (Timestamp), บริบท, และค่าความเชื่อมั่น (Confidence Score) ควบคู่กันเสมอ

</section>

<h4 class="reading-concept-group-title">The Pyramid of Pain (พีระมิดแห่งความเจ็บปวด โดย David Bianco):</h4>

แบบจำลองที่อธิบายว่า การตรวจจับและบล็อกสิ่งใดที่สร้างความยากลำบากและเจ็บปวดต่อผู้โจมตีมากที่สุด:
1. **Hash Values (ง่ายที่สุดสำหรับเรา / ไม่เจ็บปวดสำหรับแฮกเกอร์):** แฮกเกอร์เพียงเปลี่ยนโค้ด 1 บิต ค่าแฮชก็เปลี่ยนแล้ว
2. **IP Addresses:** แฮกเกอร์เปลี่ยน IP พร็อกซีใหม่ได้ง่ายดาย
3. **Domain Names:** จดโดเมนใหม่ได้ในราคาไม่กี่บาท
4. **Network / Host Artifacts:** ร่องรอยที่สังเกตได้ในระบบ
5. **Tools:** เครื่องมือที่แฮกเกอร์ใช้ (เช่น Mimikatz, Cobalt Strike) การตรวจจับได้ทำให้แฮกเกอร์ต้องหาเครื่องมือใหม่
6. **TTPs (Tactics, Techniques &amp; Procedures - ยากที่สุดสำหรับเรา / เจ็บปวดสูงสุดสำหรับแฮกเกอร์):** พฤติกรรมและแบบแผนการโจมตี หากเราตรวจจับและบล็อกที่ระดับ TTPs ได้ แฮกเกอร์จะต้องเรียนรู้วิธีการโจมตีใหม่ทั้งหมด

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-2-mitre-attack-framework">5.2.9 MITRE ATT&amp;CK Framework: TTPs กรอบโครงสร้างวิเคราะห์ภัยคุกคาม</h3>

**MITRE ATT&CK (Adversarial Tactics, Techniques, and Common Knowledge)** คือฐานความรู้ระดับโลกที่รวบรวมพฤติกรรมการโจมตีในโลกแห่งความเป็นจริงของแฮกเกอร์ โดยจัดหมวดหมู่อย่างเป็นระบบเพื่อให้นักวิเคราะห์ความมั่นคงปลอดภัยเข้าใจบริบทการโจมตีได้อย่างแม่นยำ

<div class="reading-semantic-diagram" data-diagram="mitreAttackTacticTechnique"></div>

<h4 class="reading-concept-group-title">การแบ่งระดับชั้น TTPs ใน MITRE ATT&amp;CK:</h4>

<section class="reading-definition-unit">
<h5>1. Tactics (ยุทธวิธี — ทำไม / The "WHY"):</h5>

เป้าหมายสูงสุดที่ผู้โจมตีกำลังพยายามทำให้สำเร็จในแต่ละขั้นตอน เช่น:
- **Initial Access:** ต้องการเจาะเข้าสู่เครือข่ายเป็นก้าวแรก
- **Execution:** ต้องการสั่งรันโค้ดอันตรายบนเครื่องเหยื่อ
- **Persistence:** ต้องการฝังตัวในระบบแม้เครื่องจะถูกรีสตาร์ต
- **Lateral Movement:** ต้องการขยายการเข้าถึงจากเครื่องหนึ่งไปยังเซิร์ฟเวอร์เครื่องอื่น
- **Exfiltration:** ต้องการขโมยส่งข้อมูลสำคัญออกนอกองค์กร

</section>

<section class="reading-definition-unit">
<h5>2. Techniques (เทคนิค — ทำอย่างไร / The "HOW"):</h5>

วิธีการหรือเทคนิคเฉพาะทางที่ผู้โจมตีนำมาใช้เพื่อให้บรรลุเป้าหมายของ Tactic นั้น เช่น:
- ใน Tactic *Initial Access* อาจใช้เทคนิค **Phishing (T1566)**
- ใน Tactic *Lateral Movement* อาจใช้เทคนิค **Pass the Hash (T1550.002)**
- ใน Tactic *Execution* อาจใช้ Sub-technique **Command and Scripting Interpreter: PowerShell (T1059.001)**

**ชื่อกับรหัส (Names and IDs):** PowerShell และ Spearphishing Link เป็น Sub-techniques ของ Command and Scripting Interpreter (T1059) และ Phishing (T1566) ตามลำดับ จึงใช้รหัสย่อยของตนเองเมื่อระบุชื่อเฉพาะ / PowerShell and Spearphishing Link have their own sub-technique IDs; T1059 and T1566 identify their parent techniques.

</section>

<section class="reading-definition-unit">
<h5>3. Procedures (ขั้นตอนปฏิบัติการจริง — การลงมือทำ / The "EXECUTION"):</h5>

การลงมือปฏิบัติจริงในโลกความจริง คำสั่งคอมมานด์ไลน์ที่พิมพ์ หรือสายพันธุ์มัลแวร์ที่ตรวจพบ เช่น กลุ่ม APT29 ใช้งานเครื่องมือ Mimikatz ในการดึงรหัสผ่าน หรือสคริปต์คำสั่งดาวน์โหลดไฟล์เพย์โหลดเฉพาะเจาะจง

</section>

</section>

</section>

<section class="reading-objective-section reading-structured-objective" id="obj-5-3">

## Objective 5.3: Understand Incident Response (IR)

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>ไม่มีองค์กรใดที่ปลอดภัย 100% สิ่งสำคัญที่สุดเมื่อเกิดการบุกรุกคือความสามารถในการควบคุมความเสียหาย กู้คืนระบบ และรวบรวมหลักฐานอย่างเป็นระบบตามกระบวนการ Incident Response:</p>

<section class="reading-structure-pilot">

<h3 id="topic-5-3-ir-goals-terminology">5.3.1 Incident Response Goals &amp; Terminology: เป้าหมายและคำนิยามหลัก</h3>

**Incident Response (IR - การตอบสนองต่อเหตุการณ์ความมั่นคงปลอดภัย)** คือกระบวนการที่มีแบบแผนและโครงสร้างชัดเจนในการตรวจจับ ควบคุมความเสียหาย กำจัดภัยคุกคาม และกู้คืนระบบงานให้กลับสู่ภาวะปกติอย่างรวดเร็ว

<h4 class="reading-concept-group-title">เป้าหมายหลักของการตอบสนองต่อเหตุการณ์ (IR Goals):</h4>

- **จำกัดรัศมีความเสียหาย (Contain & Minimize Blast Radius):** หยุดยั้งไม่ให้ภัยคุกคามแพร่กระจายไปยังระบบสำคัญอื่น
- **ฟื้นฟูระบบงานให้กลับสู่สภาพปกติโดยเร็ว (Restore Normal Operations):** ลดเวลาหยุดชะงักของธุรกิจ (Downtime)
- **รักษาความสมบูรณ์ของหลักฐานดิจิทัล (Preserve Forensic Evidence):** บันทึกหลักฐานสำหรับการดำเนินคดีตามกฎหมาย
- **ป้องกันการเกิดเหตุการณ์ซ้ำ (Prevent Recurrence):** ถอดบทเรียนและอุดช่องโหว่เพื่อไม่ให้เกิดเหตุซ้ำในอนาคต

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-3-irp-roles-csirt">5.3.2 Incident Response Plan (IRP) &amp; Roles: แผนและบทบาทหน้าที่ของทีม CSIRT</h3>

**Incident Response Plan (IRP)** คือเอกสารแนวทางปฏิบัติที่ได้รับอนุมัติจากผู้บริหารระดับสูง ซึ่งระบุขั้นตอน ขั้นตอนการตัดสินใจ และความรับผิดชอบของบุคลากรเมื่อเกิดเหตุฉุกเฉิน

<h4 class="reading-concept-group-title">โครงสร้างทีมตอบสนองต่อเหตุการณ์ (CSIRT / CIRT):</h4>

ทีม **CSIRT (Computer Security Incident Response Team)** ต้องประกอบด้วยตัวแทนจากหลากหลายสายงาน ไม่ใช่เพียงทีมไอทีเท่านั้น:

- **Incident Commander (ผู้บัญชาการเหตุการณ์):** ผู้มีอำนาจสูงสุดในการสั่งการและตัดสินใจในภาวะวิกฤต (เช่น อนุมัติตัดระบบงานสำคัญเพื่อหยุดการแพร่ระบาด)
- **Technical Leads / Security Analysts:** ผู้เชี่ยวชาญด้านเทคนิค ทำหน้าที่วิเคราะห์ Log, กักกันมัลแวร์, และกู้คืนระบบ
- **ฝ่ายกฎหมาย (Legal Counsel):** ให้คำแนะนำเกี่ยวกับข้อบังคับทางกฎหมาย การแจ้งเตือนหน่วยงานกำกับดูแล และการรักษาสิทธิ์ขององค์กร
- **ฝ่ายสื่อสารองค์กรและประชาสัมพันธ์ (Public Relations / Communications):** ดูแลการแถลงข่าว การสื่อสารกับลูกค้า และการบริหารจัดการชื่อเสียงองค์กร ห้ามพนักงานทั่วไปให้ข่าวเด็ดขาด
- **ฝ่ายทรัพยากรบุคคล (Human Resources):** มีส่วนร่วมในกรณีที่เหตุการณ์เกิดจากการกระทำของพนักงานภายในองค์กร
- **ผู้บริหารระดับสูง (Executive Leadership):** รับทราบสถานการณ์และสนับสนุนทรัพยากร

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-3-irp-lifecycle-phases">5.3.3 The 6-Phase Incident Response Lifecycle: 6 ขั้นตอนวงจรการตอบสนองต่อเหตุการณ์</h3>

บทเรียนนี้ใช้ **6 กิจกรรมเป็นแบบจำลองเพื่อการเรียน (Teaching Model)** ตามภาพและตัวอย่างด้านล่าง กิจกรรมอาจคาบเกี่ยว ย้อนกลับ หรือทำซ้ำตามเหตุการณ์ ไม่ใช่ลำดับบังคับสากลที่ NIST, ISO หรือ ISC2 กำหนดตรงกัน / The six activities below are this course's teaching model. They can overlap, repeat or be revisited; they are not a universal sequence jointly prescribed by NIST, ISO and ISC2.

**บริบท NIST ปัจจุบัน (Current NIST context):** NIST SP 800-61 Rev. 3 เชื่อม IR กับ CSF 2.0 โดย Detect, Respond และ Recover เป็นแกนการตอบสนอง ส่วน Govern, Identify และ Protect สนับสนุนความพร้อมและการจัดการความเสี่ยง พร้อมปรับปรุงจากบทเรียนอย่างต่อเนื่อง / NIST SP 800-61 Rev. 3 places incident response within CSF 2.0: Detect, Respond and Recover address incidents, supported by broader Govern, Identify and Protect activities and continuous improvement. นี่ไม่ใช่การเปลี่ยนเป็นขั้นตอนบังคับใหม่หกข้อ / These functions are not a replacement six-step mandatory pipeline.

<div class="reading-semantic-diagram" data-diagram="irpLifecycle"></div>

<section class="reading-definition-unit">
<h4>1. Preparation (การเตรียมความพร้อม):</h4>

ขั้นตอนที่สำคัญที่สุดที่ต้องทำ **ก่อนเกิดเหตุการณ์จริง**:
- จัดทำและทบทวนแผน IRP และนโยบายความมั่นคงปลอดภัย
- จัดตั้งและอบรมทีม CSIRT พร้อมจัดทำผังการติดต่อสื่อสารยามฉุกเฉิน (Call Tree)
- จัดเตรียมเครื่องมือสำหรับเก็บหลักฐานดิจิทัล (Forensic Jump Bags)
- เสริมความแข็งแกร่งของระบบตามมาตรฐานขั้นต่ำ (Security Baselines) และซ้อมแผนรับมืออย่างสม่ำเสมอ

</section>

<section class="reading-definition-unit">
<h4>2. Detection &amp; Analysis (การตรวจจับและวิเคราะห์):</h4>

ขั้นตอนที่เริ่มเมื่อมีสัญญาณเตือนภัย:
- เฝ้าระวังและคัดกรองการแจ้งเตือนจากระบบ SIEM, EDR, และไฟร์วอลล์
- แยกแยะ False Positive ออกจากภัยคุกคามจริง
- ประเมินขอบเขตของระบบที่ได้รับผลกระทบ (Scope) และกำหนดระดับความรุนแรงของเหตุการณ์

</section>

<section class="reading-definition-unit">
<h4>3. Containment (การควบคุมและจำกัดขอบเขตความเสียหาย):</h4>

เป้าหมายคือหยุดยั้งไม่ให้ความเสียหายลุกลามไปยังระบบอื่น แบ่งเป็น:
- **Short-term Containment (การกักกันระยะสั้น):** ดึงสาย LAN, ปิดการเชื่อมต่อ Wi-Fi, สั่ง EDR กักกันโฮสต์ (Isolate Host), หรือบล็อก IP/Port บนไฟร์วอลล์ทันที
- **Long-term Containment (การควบคุมระยะยาว):** จัดสภาพแวดล้อมชั่วคราวที่ควบคุมความเสี่ยง เพื่อให้บริการที่จำเป็นทำงานได้ในวงจำกัดระหว่างรอการแก้ไขถาวร / Maintain limited essential services in a controlled temporary environment while permanent remediation is arranged.

</section>

<section class="reading-definition-unit">
<h4>4. Eradication (การกำจัดสาเหตุของภัยคุกคาม):</h4>

เมื่อควบคุมพื้นที่เกิดเหตุได้แล้ว จึงเริ่มกำจัดต้นเหตุของปัญหาทั้งหมด:
- ลบมัลแวร์ เครื่องมือเจาะระบบ และแบ็คดอร์ (Backdoors) ออกจากเครื่อง
- ล้างระบบและติดตั้งระบบปฏิบัติการใหม่จากอิมเมจที่ปลอดภัย (Re-imaging)
- ปิดหรือรีเซ็ตรหัสผ่านบัญชีผู้ใช้ทั้งหมดที่ถูกแฮกเกอร์ยึดครอง
- อัปเดตแพตช์อุดช่องโหว่ที่เป็นจุดเริ่มต้นของการถูกเจาะระบบ

</section>

<section class="reading-definition-unit">
<h4>5. Recovery (การกู้คืนระบบสู่สภาวะปกติ):</h4>

นำระบบงานและข้อมูลกลับมาเปิดให้บริการอย่างปลอดภัย:
- กู้คืนข้อมูลจากระบบสำรอง (Backup) ที่ตรวจสอบแล้วว่าสะอาดและไม่มีมัลแวร์แฝงอยู่
- ทดสอบการทำงานและความปลอดภัยก่อนเปิดให้บริการแก่ผู้ใช้งานทั่วไป
- เฝ้าระวังพฤติกรรมของระบบอย่างใกล้ชิดเพื่อป้องกันการกลับมาบุกรุกซ้ำ

</section>

<section class="reading-definition-unit">
<h4>6. Post-Incident Review (การทบทวนหลังเหตุการณ์ / Lessons Learned):</h4>

การทบทวนอย่างเป็นทางการหลังเหตุการณ์ช่วยปรับปรุงระบบ แต่ไม่ต้องรอให้กู้คืนเสร็จจึงเริ่มใช้บทเรียนที่พบ / A formal post-incident review supports improvement; useful lessons can be applied before recovery finishes.
- จัดประชุมตามกรอบเวลาที่องค์กรกำหนด เช่น ภายใน 1–2 สัปดาห์หลังเหตุการณ์ยุติในตัวอย่างนี้ ไม่ใช่กำหนดสากล / Use the organization's review schedule; one to two weeks is an example, not a universal deadline.
- ตอบคำถามสำคัญ: อะไรเกิดขึ้นบ้าง? แผนที่เตรียมไว้ได้ผลหรือไม่? มีจุดบกพร่องตรงไหน?
- จัดทำรายงานสรุปเหตุการณ์ฉบับสมบูรณ์ และนำข้อเสนอแนะกลับไปอัปเดตแผน IRP ในขั้นตอน Preparation เพื่อสร้างวงจรสู่การพัฒนาอย่างต่อเนื่อง

</section>

<section class="reading-definition-unit">
<h4>ตารางเปรียบเทียบคำกริยาชี้เป้าสำหรับข้อสอบ (Exam Verb Triggers):</h4>

| ขั้นตอน IRP | คำกริยาชี้เป้าในโจทย์ (Exam Keywords) | คำถามหลัก | ตัวอย่างการกระทำในสถานการณ์จริง |
| :--- | :--- | :--- | :--- |
| **Preparation** | Train, Establish playbook, Backup, Call tree | เตรียมพร้อมล่วงหน้าอย่างไร? | จัดตั้งทีม CSIRT, จัดทำ Playbook, จัดเตรียมเครื่องมือ Forensics |
| **Detection &amp; Analysis** | Identify, Scope, Investigate, Assess impact | เกิดอะไรขึ้นและลามไปถึงไหน? | ตรวจสอบ Alert บน EDR, สำรวจว่าเซิร์ฟเวอร์กี่เครื่องติดมัลแวร์ |
| **Containment** | **Stop spread**, **Isolate**, **Disconnect**, Quarantine | หยุดยั้งการลุกลามอย่างไร? | ดึงสาย LAN, สั่ง EDR ตัดขาดโฮสต์, บล็อกพอร์ตบนไฟร์วอลล์ |
| **Eradication** | **Remove malware**, **Delete backdoor**, **Patch flaw** | กำจัดต้นตอของภัยอย่างไร? | สแกนลบโทรจัน, ปิดบัญชีลับที่แฮกเกอร์สร้าง, อุดช่องโหว่ซอฟต์แวร์ |
| **Recovery** | **Restore**, **Rebuild**, **Return to service**, Reconnect | นำระบบกลับมาเปิดอย่างไร? | Restore ข้อมูลจาก Clean Backup, เปิดระบบให้ผู้ใช้กลับมาทำงาน |
| **Post-Incident Review** | **Lessons learned**, Root cause analysis, Update IRP | เรียนรู้อะไรเพื่อไม่ให้เกิดซ้ำ? | ประชุมทบทวนเหตุการณ์, ปรับปรุงกฎตรวจจับ, อบรมพนักงาน |


</section>

<section class="reading-definition-unit">
<h4>กรณีศึกษาจำลองสถานการณ์ Ransomware แบบครบวงจร 6 ขั้นตอน:</h4>

**สถานการณ์:** พนักงานแผนกบัญชีเปิดไฟล์เอกสารแนบในอีเมลหลอกลวง ทำให้มัลแวร์เรียกค่าไถ่ (Ransomware) เริ่มปฏิบัติการเข้ารหัสไฟล์และพยายามแพร่กระจายไปทั่วเครือข่าย:

1. **Phase 1: Preparation:** องค์กรมีการสำรองข้อมูลแบบ Immutable Backup (แก้ไขไม่ได้) ไว้นอกสถานที่ มีเครื่องมือ EDR และมีคู่มือ Ransomware Playbook พร้อมใช้งาน
2. **Phase 2: Detection &amp; Analysis:** ระบบ EDR ส่งสัญญาณเตือนเมื่อพบคำสั่งผิดปกติในการลบ Shadow Copies ทีมวิเคราะห์ประเมินขอบเขตพบเครื่องคอมพิวเตอร์ติดเชื้อแล้ว 3 เครื่อง
3. **Phase 3: Containment:** เจ้าหน้าที่สั่ง EDR ตัดการเชื่อมต่อเครือข่ายของเครื่องทั้ง 3 เครื่องทันที (Isolate Hosts) เพื่อหยุดยั้งไม่ให้มัลแวร์เข้ารหัสไฟล์บน Network Share กลาง
4. **Phase 4: Eradication:** ทีมงานตรวจพบช่องทางเข้าหลัก ลบไฟล์เพย์โหลดมัลแวร์ ทำการล้างเครื่องและลง OS ใหม่ (Re-imaging) และบล็อกโดเมน C2 บนเกตเวย์
5. **Phase 5: Recovery:** กู้คืนไฟล์ข้อมูลของแผนกบัญชีจากระบบสำรองข้อมูลที่สะอาด ทดสอบการทำงาน และเปิดให้พนักงานใช้งานพร้อมเฝ้าระวังพฤติกรรมอย่างใกล้ชิด
6. **Phase 6: Post-Incident Review:** ทีมงานประชุมสรุปเหตุการณ์ (PIR) ระบุสาเหตุรากเหง้า (RCA) ว่าระบบคัดกรองอีเมลปล่อยไฟล์แนบต้องสงสัยผ่านเข้ามา จึงทำการปรับปรุงกฎเกณฑ์ Mail Filter และส่งพนักงานเข้ารับการอบรม Phishing Simulation เพิ่มเติม

</section>


<div class="reading-example-box">
  <div class="reading-example-title">สถานการณ์ตัวอย่างในโลกจริง (Realistic Operational Scenario): การรับมือวิกฤตแรนซัมแวร์ตามวงจร Incident Response Lifecycle 6 ขั้นตอน</div>
  <div class="reading-example-step"><strong>1. Preparation (การเตรียมความพร้อม):</strong> องค์กรมีแผน IRP จัดตั้งทีม CSIRT มีการติดตั้งซอฟต์แวร์ EDR บนทุกเครื่อง และทำระบบสำรองข้อมูลแบบ Immutable Cloud Backup ตลอดจนซ้อมแผน Tabletop Exercise ทุกปี</div>
  <div class="reading-example-step"><strong>2. Detection &amp; Analysis (การตรวจจับและวิเคราะห์):</strong>
    <ul>
      <li>เวลา 09:15 น. ระบบ EDR ตรวจพบลักษณะการเข้ารหัสไฟล์ผิดปกติบนเครื่องของแผนกจัดซื้อ และแจ้งเตือนมายัง SIEM</li>
      <li>นักวิเคราะห์ SOC วิเคราะห์ Signature ยืนยันว่าคือแรนซัมแวร์ LockBit ที่พยายามเชื่อมต่อ C2 Server เพื่อดาวน์โหลดเพย์โหลดเพิ่มเติม</li>
    </ul>
  </div>
  <div class="reading-example-step"><strong>3. Containment (การควบคุมและกักกันความเสียหาย):</strong>
    <ul>
      <li><strong>Short-term Containment:</strong> ทีม CSIRT สั่ง EDR กักกันเครื่อง (Network Isolation) ตัดสัญญาณ Wi-Fi และดึงสาย LAN ทันทีเพื่อหยุดการแพร่กระจายไปยังเซิร์ฟเวอร์ส่วนกลาง</li>
      <li>บล็อกโดเมนและ IP ของ C2 Server บน External Firewall ทั่วทั้งองค์กร</li>
    </ul>
  </div>
  <div class="reading-example-step"><strong>4. Eradication (การกำจัดต้นตอ):</strong>
    <ul>
      <li>ตรวจพบว่าผู้โจมตีเข้ามาทางช่องโหว่ VPN ที่ไม่ได้แพตช์ ทีมความปลอดภัยจึงทำการติดตั้งแพตช์อุดช่องโหว่ VPN ทันที</li>
      <li>สั่งล้างระบบเครื่องที่ติดมัลแวร์ทั้งหมดและติดตั้งระบบปฏิบัติการใหม่จาก Gold Image ที่สะอาด (Re-imaging) พร้อมทั้งบังคับรีเซ็ตรหัสผ่านและโทเค็นเซสชันของบัญชีที่เกี่ยวข้องทั้งหมด</li>
    </ul>
  </div>
  <div class="reading-example-step"><strong>5. Recovery (การกู้คืนระบบ):</strong> ทีม IT กู้คืนไฟล์ข้อมูลจากระบบ Immutable Backup ของคืนก่อนหน้า ทำการตรวจสอบความสมบูรณ์และสแกนหามัลแวร์ซ้ำ จากนั้นเปิดระบบให้พนักงานจัดซื้อกลับมาทำงานตามปกติ พร้อมเฝ้าระวังทราฟฟิกเครือข่ายอย่างใกล้ชิดตลอด 48 ชั่วโมง</div>
  <div class="reading-example-step"><strong>6. Post-Incident Review / Lessons Learned (การทบทวนหลังเหตุการณ์):</strong> ทีม CSIRT และผู้บริหารประชุมทบทวนเหตุการณ์ บันทึก Timeline และช่องโหว่ นำข้อผิดพลาดมาปรับปรุงกระบวนการ Patch Management ให้มีระยะเวลาติดตั้งแพตช์เร็วขึ้น และจัดฝึกอบรมพนักงานเรื่องการสังเกตไฟล์แนบอันตรายเพิ่มเติม</div>
  <div class="reading-example-takeaway">บทเรียนสำคัญ (Key Takeaway): กระบวนการรับมือเหตุการณ์ความมั่นคงปลอดภัยต้องดำเนินตาม 6 ขั้นตอนของ NIST SP 800-61 / ISC2: การเตรียมพร้อม &rarr; การตรวจจับและวิเคราะห์ &rarr; การกักกัน &rarr; การกำจัดต้นตอ &rarr; การกู้คืนระบบ &rarr; และการสรุปบทเรียน โดยห้ามข้ามขั้นตอนการกักกัน (Containment) ก่อนไปเริ่มกำจัดมัลแวร์ เพื่อป้องกันไม่ให้มัลแวร์ลุกลามไปยังระบบอื่น</div>
</div>

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-3-evidence-handling-chain-of-custody">5.3.4 Evidence Handling, Chain of Custody &amp; Forensic Readiness: นิติวิทยาศาสตร์ดิจิทัล</h3>

การเก็บรวบรวมหลักฐานดิจิทัลต้องเป็นไปตามหลักการทางกฎหมาย เพื่อให้สามารถใช้เป็นพยานหลักฐานในชั้นศาลได้:

<section class="reading-definition-unit">
<h4>ความสมบูรณ์ของพยานหลักฐาน (Evidence Integrity &amp; Bit-stream Image):</h4>

ห้ามเปิดเครื่องหรือทำงานบนฮาร์ดดิสก์ของกลางโดยตรง เพราะการเปิดเครื่องจะเปลี่ยนแปลง Timestamp และข้อมูลในระบบ ต้องใช้อุปกรณ์ป้องกันการเขียนทับ (Write-Blocker) และทำสำเนาข้อมูลแบบบิตต่อบิต (Bit-stream Image หรือ Forensic Clone) จากนั้นคำนวณค่าแฮช (SHA-256) ของข้อมูลต้นฉบับและข้อมูลสำเนามาเทียบกัน หากค่าแฮชตรงกันจึงนำสำเนานั้นไปตรวจพิสูจน์

</section>

<section class="reading-definition-unit">
<h4>โซ่การเก็บรักษาพยานหลักฐาน (Chain of Custody):</h4>

เอกสารบันทึกประวัติการครอบครองพยานหลักฐานอย่างต่อเนื่องตั้งแต่เริ่มเก็บกู้จนถึงชั้นศาล ต้องระบุอย่างละเอียดว่า: ใครเป็นผู้เก็บหลักฐาน, เก็บเมื่อไหร่, เก็บที่ไหน, ถูกส่งมอบให้ใคร, วันเวลาใด, และเพื่อวัตถุประสงค์อะไร หากเอกสาร Chain of Custody ขาดตอนหรือมีช่องว่าง ศาลอาจปฏิเสธไม่รับฟังพยานหลักฐานชิ้นนั้นทันที

</section>

<section class="reading-definition-unit">
<h4>ลำดับความไม่เสถียรของข้อมูล (Order of Volatility - RFC 3227):</h4>

ข้อมูลดิจิทัลมีอายุขัยต่างกัน เมื่อต้องเก็บหลักฐาน ผู้ตรวจสอบต้องเก็บ **ข้อมูลที่สูญหายได้ง่ายที่สุดก่อนเสมอ**:
1. รีจิสทรีและแคชของหน่วยประมวลผล (CPU Registers & Cache) — *หายทันทีเมื่อไม่มีไฟ*
2. ตารางเราติ้ง, ตาราง ARP, แคชเคอร์เนล, และหน่วยความจำแรม (RAM)
3. ระบบไฟล์ชั่วคราวและ Swap Space
4. ข้อมูลบนฮาร์ดดิสก์ถาวรและสื่อบันทึกข้อมูล (Hard Drives, SSDs)
5. ข้อมูลการบันทึก Log บนเซิร์ฟเวอร์ระยะไกล
6. สื่อสำรองข้อมูลแบบเทปหรือไดรฟ์ออฟไลน์ (Backups & Tapes) — *คงทนยาวนานที่สุด*

</section>

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-3-ir-exercises-tabletop-simulation">5.3.5 Incident Response Exercises: Tabletop vs. Technical Simulation: การฝึกซ้อมแผนรับมือเหตุฉุกเฉิน</h3>

แผน IRP ที่เขียนไว้บนกระดาษแต่ไม่เคยซ้อม จะใช้งานไม่ได้จริงในยามวิกฤต องค์กรจึงต้องฝึกซ้อมอย่างสม่ำเสมอ:

<section class="reading-definition-unit">
<h4>1. การฝึกซ้อมบนโต๊ะ (Tabletop Exercise - TTX):</h4>

การฝึกซ้อมตามสถานการณ์จำลองเชิงอภิปราย (Discussion-based) ในห้องประชุม โดยมีผู้บริหาร ฝ่ายไอที ฝ่ายกฎหมาย และฝ่ายประชาสัมพันธ์เข้าร่วม:
- มีผู้นำเสนอสถานการณ์วิกฤตสมมุติ (เช่น เกิดการโจมตีด้วย Ransomware และข้อมูลลูกค้ารั่วไหล)
- ผู้เข้าร่วมประชุมร่วมกันอภิปรายบทบาท หน้าที่ ช่องทางการสื่อสาร และการตัดสินใจตามแผน IRP
- **ข้อดี:** ค่าใช้จ่ายต่ำ, ไม่มีความเสี่ยงต่อระบบงานจริง, มุ่งเน้นการประเมินความพร้อมในการประสานงานและการตัดสินใจเชิงบริหาร

</section>

<section class="reading-definition-unit">
<h4>2. การทดสอบและจำลองเชิงเทคนิค (Technical Testing / Live Simulation):</h4>

การทดสอบภาคปฏิบัติจริงในสภาพแวดล้อมจำลอง (Cyber Range, Purple Team, หรือ Live Fire):
- ทีมเทคนิคต้องเผชิญหน้ากับการโจมตีเสมือนจริงบนระบบคอมพิวเตอร์และเครือข่าย
- ตรวจสอบประสิทธิภาพของเครื่องมือ EDR, กฎการแจ้งเตือนของ SIEM, และสคริปต์กักกันโฮสต์
- **ข้อดี:** ตรวจสอบความพร้อมทางเทคโนโลยีและทักษะของทีมวิศวกรได้อย่างแท้จริง มีความซับซ้อนและค่าใช้จ่ายสูงกว่า TTX

</section>

| มิติการเปรียบเทียบ | Tabletop Exercise (TTX) | Technical Testing / Simulation |
| :--- | :--- | :--- |
| **รูปแบบการฝึกซ้อม** | อภิปรายจำลองสถานการณ์ในห้องประชุม (Discussion) | ลงมือปฏิบัติจริงบนระบบคอมพิวเตอร์ (Hands-on) |
| **ผู้เข้าร่วมหลัก** | ผู้บริหาร, ผู้นำทีมไอที, กฎหมาย, ประชาสัมพันธ์ | นักวิเคราะห์ความปลอดภัย, วิศวกรระบบ, SOC |
| **ความเสี่ยงต่อระบบจริง** | **ศูนย์ (ไม่มีความเสี่ยงต่อระบบงาน)** | ปานกลางถึงสูง (หากซ้อมบนระบบเครือข่ายจริง) |
| **จุดเน้นหลัก** | การตัดสินใจ, บทบาทหน้าที่, การสื่อสาร | ความแม่นยำของเครื่องมือ, การจับสัญญาณ Log, ฝีมือช่าง |
| **ความถี่ที่แนะนำ** | อย่างน้อยปีละ 1–2 ครั้ง | ซ้อมเป็นประจำหรือทำร่วมกับ Red/Blue Team |


</section>

</section>

<section class="reading-objective-section reading-structured-objective" id="obj-5-4">

## Objective 5.4: Understand Asset Protection

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>การปกป้องทรัพย์สินขององค์กรครอบคลุมการจัดการวงจรชีวิตฮาร์ดแวร์ ซอฟต์แวร์ และการควบคุมการเปลี่ยนแปลง การกำหนดมาตรฐานความปลอดภัย (Baselines) และกระบวนการ Patch Management ที่มีวินัย:</p>

<section class="reading-structure-pilot">

<h3 id="topic-5-4-asset-lifecycle-management">5.4.1 Asset Lifecycle Management (ALM): การบริหารวงจรชีวิตทรัพย์สิน</h3>

**Asset Lifecycle Management (ALM)** คือกระบวนการบริหารจัดการทรัพย์สินขององค์กรอย่างเป็นระบบตั้งแต่เริ่มต้นจัดหาไปจนถึงการปลดระวาง มีหลักการพื้นฐานคือ: *"เราไม่สามารถปกป้องสิ่งที่เราไม่รู้ว่ามีอยู่ได้"* องค์กรจึงต้องมีระบบบัญชีทรัพย์สิน (Asset Inventory / CMDB) ที่ถูกต้องและอัปเดตอยู่เสมอ

<div class="reading-semantic-diagram" data-diagram="assetLifecycleAndEol"></div>

<h4 class="reading-concept-group-title">6 ขั้นตอนของ Asset Lifecycle Management:</h4>

1. **Plan (วางแผน):** ประเมินความต้องการทางธุรกิจ กำหนดคุณสมบัติด้านความมั่นคงปลอดภัย และคัดเลือกผู้ขาย (Vendor Risk Assessment)
2. **Acquire (จัดซื้อและลงทะเบียน):** สั่งซื้ออุปกรณ์ ติดแท็กทรัพย์สิน (Asset Tag) และบันทึกข้อมูลเข้าสู่ฐานข้อมูลสินทรัพย์ (CMDB)
3. **Deploy (ติดตั้งใช้งาน):** ติดตั้งระบบปฏิบัติการและซอฟต์แวร์ตามมาตรฐานความปลอดภัย (Security Baseline) ติดตั้งระบบ EDR และกำหนดสิทธิ์การเข้าถึง
4. **Maintain (บำรุงรักษา):** อัปเดตซ่อมบำรุงตามรอบ ติดตั้ง Security Patches และตรวจสอบสุขภาพระบบ
5. **Monitor (เฝ้าระวังและตรวจสอบ):** ตรวจสอบการเบี่ยงเบนของการตั้งค่า (Configuration Drift), สแกนหาช่องโหว่, และประเมินความสอดคล้องตามมาตรฐาน
6. **Dispose (ปลดระวางและทำลาย):** ทำลายข้อมูลบนสื่อบันทึกตามมาตรฐาน NIST SP 800-88, บันทึกการจำหน่ายสินทรัพย์ออกจากบัญชี, และรีไซเคิลอย่างถูกวิธี

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-4-eol-eos-compensating-controls">5.4.2 End of Life (EOL) / End of Support (EOS) Risks &amp; Compensating Controls: อุปกรณ์หมดอายุการใช้งาน</h3>

<section class="reading-definition-unit">
<h4>EOL vs. EOS: ความแตกต่างที่สำคัญ:</h4>

- **End of Life (EOL):** ผู้ผลิตยุติการจัดจำหน่ายผลิตภัณฑ์และหยุดพัฒนาฟีเจอร์ใหม่ แต่อาจยังคงมีการปล่อยแพตช์ความปลอดภัยที่สำคัญอยู่
- **End of Support (EOS):** ผู้ผลิต **ยุติการสนับสนุนทางเทคนิคและหยุดการออกแพตช์ความปลอดภัยทั้งหมดโดยสิ้นเชิง** อุปกรณ์หรือระบบปฏิบัติการที่เข้าสู่สภาวะ EOS (เช่น Windows 7 หรือ Windows Server 2008) จะกลายเป็นเป้าหมายที่เปราะบางที่สุด เพราะหากมีช่องโหว่ใหม่เกิดขึ้น ผู้ผลิตจะไม่ทำแพตช์อุดช่องโหว่นั้นอีกต่อไป

</section>

<section class="reading-definition-unit">
<h4>มาตรการควบคุมชดเชย (Compensating Controls) สำหรับระบบ EOS:</h4>

ในบางกรณี องค์กรไม่สามารถเปลี่ยนอุปกรณ์ EOS ได้ทันที (เช่น เครื่องจักรในโรงงานผลิต หรือเครื่องมือแพทย์ที่มีมูลค่าหลายสิบล้านบาท) องค์กรจำเป็นต้องบังคับใช้ **Compensating Controls (มาตรการควบคุมชดเชย)** เพื่อบรรเทาความเสี่ยง:
1. **Network Segmentation / Strict Isolation:** ตัดขาดอุปกรณ์ EOS ออกจากอินเทอร์เน็ตภายนอก และแยกไปอยู่ใน VLAN อิสระ (Isolated VLAN) เพื่อป้องกันการแพร่กระจายของมัลแวร์
2. **Virtual Patching:** ติดตั้ง Web Application Firewall (WAF) หรือ Next-Gen IPS ขวางหน้า เพื่อตรวจจับและกรองโค้ดโจมตี (Exploit Payloads) ก่อนที่จะเดินทางไปถึงเครื่องที่มีช่องโหว่
3. **Access Restriction:** ปิดพอร์ตและเซอร์วิสที่ไม่จำเป็นทั้งหมด และบังคับใช้ Least Privilege อย่างเข้มงวด
4. **Enhanced Telemetry:** ส่งข้อมูล Log ของอุปกรณ์เข้า SIEM ตลอดเวลาเพื่อตรวจจับความผิดปกติอย่างใกล้ชิด

</section>

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-4-configuration-management-baselines">5.4.3 Configuration Management, Baselines &amp; Drift: การจัดการการตั้งค่าและฐานความปลอดภัย</h3>

**Configuration Management (การจัดการการตั้งค่า)** คือกระบวนการควบคุมและรักษาความสม่ำเสมอของการตั้งค่าฮาร์ดแวร์ ซอฟต์แวร์ และระบบเครือข่ายให้เป็นไปตามมาตรฐานที่ได้รับการอนุมัติ

<section class="reading-definition-unit">
<h4>Security Baselines (ฐานความมั่นคงปลอดภัยขั้นต่ำ):</h4>

ชุดการตั้งค่าความปลอดภัยมาตรฐานที่ผ่านการทดสอบและอนุมัติแล้วว่าต้องถูกนำไปปรับใช้กับอุปกรณ์ทุกเครื่องในองค์กร เช่น การปิดพอร์ตที่ไม่จำเป็น, การปิดสิทธิ์ Guest Account, การบังคับใช้นโยบายรหัสผ่านที่ซับซ้อน อ้างอิงตามมาตรฐานสากล เช่น **CIS Benchmarks** หรือ **DISA STIGs**

</section>

<section class="reading-definition-unit">
<h4>Configuration Drift (การเบี่ยงเบนของการตั้งค่า):</h4>

ปรากฏการณ์ที่การตั้งค่าของระบบค่อย ๆ เบี่ยงเบนออกจาก Baseline เดิมอย่างช้า ๆ อันเนื่องมาจากการแก้ไขเฉพาะหน้าของผู้ดูแลระบบ การติดตั้งซอฟต์แวร์เสริม หรือการทดสอบระบบที่ไม่มีการบันทึก การเกิด Drift ทำให้ระบบมีช่องโหว่ที่ไม่คาดคิด องค์กรจึงต้องใช้เครื่องมืออัตโนมัติ (เช่น Ansible, Puppet, Chef, Microsoft Intune) เพื่อตรวจสอบและดึงการตั้งค่าให้กลับสู่ Baseline ที่ถูกต้องตลอดเวลา

</section>

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-4-patch-management-process">5.4.4 The 5-Step Patch Management Process: กระบวนการจัดการแพตช์ 5 ขั้นตอน</h3>

**Patch Management (การจัดการแพตช์)** คือกระบวนการค้นหา จัดหา ทดสอบ และติดตั้งชุดอัปเดตซอฟต์แวร์ (Patches) เพื่อแก้ไขจุดบกพร่องและอุดช่องโหว่ความปลอดภัย โดยมี 5 ขั้นตอนมาตรฐาน:

1. **Identify &amp; Monitor (ตรวจหาช่องโหว่และติดตามข่าวสาร):** ติดตามการประกาศช่องโหว่ใหม่ (CVEs) และอัปเดตจากผู้ผลิตซอฟต์แวร์อย่างต่อเนื่อง
2. **Evaluate &amp; Assess (ประเมินความเสี่ยงและจัดลำดับความสำคัญ):** วิเคราะห์ว่าช่องโหว่นั้นส่งผลกระทบต่อระบบงานในองค์กรหรือไม่ โดยจัดลำดับความเร่งด่วนตามความเสี่ยงและระดับความสำคัญของระบบ
3. **Test in Sandbox / Staging (ทดสอบในสภาพแวดล้อมจำลอง):** ติดตั้งแพตช์บนเครื่องทดสอบที่ไม่ใช่ระบบจริง เพื่อตรวจสอบความเข้ากันได้ของระบบ (Compatibility) ป้องกันไม่ให้แพตช์ทำให้โปรแกรมทำงานผิดพลาด
4. **Deploy &amp; Roll Out (ติดตั้งและทยอยปรับใช้):** วางแผนติดตั้งแพตช์ในช่วงเวลาบำรุงรักษาระบบ (Maintenance Window) เพื่อลดผลกระทบต่อผู้ใช้งาน พร้อมทั้งจัดเตรียมแผนสำรองสำหรับการกู้คืน (Rollback Plan) หากเกิดปัญหา
5. **Verify &amp; Audit (ตรวจสอบยืนยันและประเมินผล):** สแกนระบบซ้ำเพื่อยืนยันว่าการติดตั้งแพตช์สำเร็จเรียบร้อย ช่องโหว่ถูกปิดสนิท และระบบทำงานได้อย่างมีเสถียรภาพ

</section>

<section class="reading-structure-pilot">

<h3 id="topic-5-4-change-management-process">5.4.5 The 7-Step Change Management Process &amp; CAB: กระบวนการจัดการการเปลี่ยนแปลง</h3>

**Change Management (การจัดการการเปลี่ยนแปลง)** คือกระบวนการควบคุมอย่างเป็นทางการเพื่อรองรับการเปลี่ยนแปลงระบบและสภาพแวดล้อมทางไอที เพื่อลดความเสี่ยงที่ระบบจะหยุดชะงัก (Downtime) หรือเกิดช่องโหว่ใหม่

<h4 class="reading-concept-group-title">7 ขั้นตอนของกระบวนการ Change Management:</h4>

1. **Request for Change (RFC):** ผู้ขอยื่นเอกสารคำขอเปลี่ยนแปลงอย่างเป็นทางการ ระบุรายละเอียด เหตุผลทางธุรกิจ ผลกระทบที่คาดว่าจะเกิดขึ้น และขั้นตอนการย้อนกลับ (Rollback Plan)
2. **Impact &amp; Risk Assessment:** ทีมวิศวกรประเมินผลกระทบและความเสี่ยงต่อความมั่นคงปลอดภัยและธุรกิจ
3. **Review &amp; Approve by CAB:** นำคำขอเข้าสู่การพิจารณาของ **Change Advisory Board (CAB)** ซึ่งเป็นคณะกรรมการสหสาขาวิชาชีพเพื่อพิจารณาอนุมัติ
4. **Schedule &amp; Plan:** กำหนดวัน เวลา และตารางเวลาการบำรุงรักษา (Maintenance Window) พร้อมแจ้งเตือนผู้มีส่วนได้ส่วนเสีย
5. **Test &amp; Validate:** ดำเนินการทดสอบการเปลี่ยนแปลงในสภาพแวดล้อม Staging อย่างละเอียด
6. **Implement &amp; Deploy:** ดำเนินการติดตั้งจริงตามขั้นตอนที่ได้รับอนุมัติอย่างเคร่งครัด
7. **Post-Implementation Review (PIR):** ประเมินผลลัพธ์หลังการติดตั้งว่าบรรลุวัตถุประสงค์หรือไม่ และบันทึกข้อผิดพลาดเพื่อปิดคำขอเปลี่ยนแปลง

| ประเด็นเปรียบเทียบ | Configuration Management (การจัดการการตั้งค่า) | Change Management (การจัดการการเปลี่ยนแปลง) |
| :--- | :--- | :--- |
| **บทบาทหลัก** | **Maintains Desired Configuration:** รักษาและคงสถานะความมั่นคงปลอดภัยที่ระบบควรจะเป็น | **Controls Changes to Systems:** ควบคุมกระบวนการปรับปรุง แก้ไข หรืออัปเกรดระบบ |
| **คำถามสำคัญสำหรับข้อสอบ** | **What Configuration Should Be:** ระบบควรถูกตั้งค่าอย่างไรให้ปลอดภัยและสม่ำเสมอ | **How &amp; When Changes Occur:** การเปลี่ยนแปลงควรดำเนินการเมื่อใด มีขั้นตอนและใครอนุมัติ |
| **รากฐานการทำงาน** | จัดทำ **Security Baselines** (CIS Benchmarks, STIGs) และ CMDB | ประเมินความเสี่ยง ทดสอบ Staging และอนุมัติผ่าน **CAB** |
| **การตรวจจับและป้องกัน** | ตรวจจับ **Configuration Drift** (การเบี่ยงเบนจากฐานมาตรฐาน) | ป้องกันปัญหา Downtime, ผลกระทบต่อธุรกิจ และการแก้ไขโดยพลการ |
| **ตัวอย่างในโลกจริง** | เทมเพลตการตั้งค่าพอร์ตและนโยบายบนไฟร์วอลล์ที่ได้รับอนุมัติแล้ว | เอกสาร RFC ยื่นขอเปิดพอร์ตบริการใหม่บนไฟร์วอลล์พร้อมแผน Rollback |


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

