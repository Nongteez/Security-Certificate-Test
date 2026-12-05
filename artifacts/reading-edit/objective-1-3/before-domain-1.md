<p class="reading-lead">เอกสารรวบรวมและเรียบเรียงเนื้อหาฉบับสมบูรณ์สำหรับ <strong>Domain 1: Security Principles</strong> (น้ำหนักข้อสอบ 24%) ครอบคลุมหลักการพื้นฐานด้านความมั่นคงปลอดภัยไซเบอร์ การบริหารความเสี่ยง การกำกับดูแล นโยบาย มาตรการควบคุม และประมวลจริยธรรมวิชาชีพของ ISC2 เพื่อสร้างความเข้าใจเชิงลึกสำหรับเตรียมสอบ</p>

<section id="obj-1-1" class="reading-objective-section reading-structured-objective">

## Objective 1.1: Understand cybersecurity concepts

หัวข้อนี้ว่าด้วยรากฐานที่สำคัญที่สุดของความมั่นคงปลอดภัยสารสนเทศ การเข้าใจว่าเรากำลังปกป้องอะไร จากภัยคุกคามใด ด้วยหลักการและกลไกพื้นฐานอย่างไร

<div id="topic-1-1-core-concepts" class="reading-topic-anchor"></div>

### 1.1.1 Core Security Concepts & Assets

**Information Security (InfoSec)** คือการปกป้องข้อมูลและระบบสารสนเทศจากการเข้าถึง การเปิดเผย การแก้ไข การทำลาย หรือการหยุดชะงักโดยไม่ได้รับอนุญาต โดยต้องรักษาสมดุลระหว่าง **ความปลอดภัย (Security)** กับ **ความต้องการและความคล่องตัวทางธุรกิจ (Business Needs)**

#### แยกสิ่งที่มีค่าออกจากสิ่งที่อาจทำให้เสียหาย

ลองนึกถึงฐานข้อมูลลูกค้าที่องค์กรต้องปกป้อง ฐานข้อมูลคือ **Asset** การตั้งค่าระบบผิดคือ **Vulnerability** ส่วนผู้ที่พยายามใช้จุดอ่อนนั้นคือ **Threat Actor** เทคนิคที่ใช้ประโยชน์จากจุดอ่อนเรียกว่า **Exploit**

คนเดียวกันอาจถูกเรียกว่า **Threat** เมื่อเรามองว่าเป็นแหล่งที่มาของอันตราย และเป็น **Threat Actor** เมื่อเราระบุว่าใครเป็นผู้ลงมือ ส่วนเหตุอย่างน้ำท่วมเป็น Threat ได้โดยไม่ต้องมีผู้ลงมือ

ข้อมูลจะรั่วไหลหรือไม่ยังขึ้นกับเงื่อนไข หากจุดอ่อนถูกใช้สำเร็จ องค์กรอาจเสียเงินหรือเสียชื่อเสียง **Risk** จึงหมายถึงทั้งโอกาสและผลกระทบที่อาจเกิดขึ้น มาตรการอย่าง MFA ช่วยลดโอกาสเมื่อเส้นทางเข้าถึงอาศัยการสวมรอยบัญชี ส่วนมาตรการจำกัดความเสียหายช่วยลดผลกระทบ ยังต้องดูว่ามาตรการตรงกับจุดอ่อนในเหตุการณ์นั้นหรือไม่

<figure class="re-figure">
<svg id="d1-concept-relationships" viewBox="0 0 640 340" role="img" aria-label="ตัวอย่างฐานข้อมูลลูกค้า ผู้โจมตีอาจใช้จุดอ่อนในการตั้งค่าผ่านเทคนิค exploit จนข้อมูลรั่วไหล มาตรการควบคุมช่วยลดโอกาสและผลกระทบ ขณะที่ไฟไหม้หรือน้ำท่วมเป็นภัยที่ไม่มีผู้โจมตี">
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><path d="M180 90H250M390 90H460M320 130V175"/><polyline points="240 84 250 90 240 96"/><polyline points="450 84 460 90 450 96"/><polyline points="314 165 320 175 326 165"/></g>
<g fill="var(--text)" font-size="20" text-anchor="middle">
<text x="95" y="80" font-weight="600">Threat Actor</text><text x="95" y="110">ผู้พยายามโจมตี</text>
<text x="320" y="58" font-size="20">อาจใช้ Exploit</text><text x="320" y="90" font-weight="600">Vulnerability</text><text x="320" y="120">การตั้งค่าผิด</text>
<text x="545" y="80" font-weight="600">Asset</text><text x="545" y="110">ฐานข้อมูลลูกค้า</text>
<text x="320" y="200" font-weight="600">ข้อมูลอาจรั่วไหล</text><text x="320" y="232">เสียเงิน · เสียชื่อเสียง</text>
<text x="320" y="300" font-weight="600" fill="var(--blue)">Controls ลดโอกาส / ผลกระทบ</text><text x="320" y="330" font-size="20">Risk พิจารณาทั้งโอกาสและขนาดความเสียหาย</text>
</g>
</svg>
<figcaption>ความสัมพันธ์ในตัวอย่างการโจมตีฐานข้อมูล การมีช่องโหว่ยังไม่ยืนยันว่าถูกโจมตีสำเร็จ ภัยอย่างไฟไหม้ น้ำท่วม หรือไฟดับเกิดได้โดยไม่มี Threat Actor</figcaption>
</figure>

#### คำศัพท์รากฐานที่ต้องแยกความหมายให้ชัดเจน

| คำศัพท์ | ความหมายและตัวอย่าง |
|---|---|
| **Asset (ทรัพย์สิน)** | สิ่งที่มีคุณค่าต่อองค์กร ซึ่งหากสูญหาย เสียหาย หรือรั่วไหลจะเกิดผลกระทบ เช่น ฐานข้อมูลลูกค้า, ระบบชำระเงิน, ทรัพย์สินทางปัญญา, บุคลากร |
| **Threat (ภัยคุกคาม)** | สิ่ง เหตุการณ์ หรือบุคคลที่อาจก่อให้เกิดอันตรายหรือสร้างความเสียหายต่อ Asset เช่น แฮกเกอร์, มัลแวร์, แรนซัมแวร์, ไฟไหม้, น้ำท่วม, ไฟดับ |
| **Threat Actor (ผู้ก่อภัยคุกคาม)** | ตัวบุคคลหรือกลุ่มบุคคลที่ลงมือหรือพยายามก่อให้เกิดภัยคุกคาม เช่น อาชญากรไซเบอร์ (Cybercriminals), พนักงานภายในที่ประสงค์ร้าย (Insider Threats), รัฐสนับสนุน (Nation-State) |
| **Vulnerability (ช่องโหว่)** | จุดอ่อนหรือข้อบกพร่องในระบบ กระบวนการ หรือมาตรการควบคุม ที่ผู้ก่อภัยคุกคามอาจใช้ประโยชน์ หรือเหตุการณ์คุกคามอาจกระตุ้นให้เกิดความเสียหาย เช่น เซิร์ฟเวอร์ที่ยังไม่ได้ติดตั้ง Patch, การตั้งค่าความปลอดภัยผิดพลาด (Misconfiguration), รหัสผ่านที่คาดเดาง่าย |
| **Exploit (การใช้ประโยชน์จากช่องโหว่)** | วิธีการ โค้ดโปรแกรม หรือเทคนิคที่ใช้เจาะผ่านจุดอ่อนของระบบ เช่น สคริปต์ยิงเจาะช่องโหว่ซอฟต์แวร์, Phishing Email ที่อาศัยจุดอ่อนของการตรวจสอบข้อความหรือกระบวนการยืนยันคำขอเพื่อหลอกขอรหัสผ่าน |
| **Risk (ความเสี่ยง)** | โอกาสและผลกระทบของความเสียหายที่อาจเกิดขึ้นเมื่อ Threat อาศัย Vulnerability สร้างผลกระทบต่อ Asset เช่น โอกาสที่ฐานข้อมูลลูกค้าจะถูกขโมยและสร้างผลเสียหายทางการเงินและชื่อเสียง |
| **Control / Safeguard (มาตรการควบคุม)** | กลไก นโยบาย หรือเทคโนโลยีที่นำมาติดตั้งเพื่อลดโอกาสหรือผลกระทบของความเสี่ยง เช่น Multi-Factor Authentication (MFA), Firewall, นโยบายความปลอดภัย |



**แยก Threat กับ Vulnerability ให้ชัด** ภัยคือสิ่งที่อาจก่อความเสียหาย ทั้งคนใน คนภายนอก หรือเหตุธรรมชาติ ส่วนช่องโหว่คือจุดอ่อนที่เอื้อให้เกิดความเสียหาย เช่น Unpatched Server และ Misconfiguration การพบจุดอ่อนจึงยังสรุปว่าถูกแฮกไม่ได้ ต้องดูว่ามีการใช้ประโยชน์สำเร็จหรือมี Control ชดเชยปิดกั้นอยู่หรือไม่

<div id="topic-1-1-cia-triad" class="reading-topic-anchor"></div>

### 1.1.2 The CIA Triad — Confidentiality, Integrity, Availability

แกนกลางของ Information Security ทุกเรื่องสร้างอยู่บนเป้าหมายหลัก 3 ประการที่ทำงานเสริมกัน (ไม่ใช่ขั้นตอนเรียงลำดับ) เรียกว่า **CIA Triad** โดยตอบคำถามพื้นฐาน 3 ข้อกับข้อมูลชุดเดียวกัน:

- **Confidentiality (การรักษาความลับ):** *ใครเห็นข้อมูลนี้ได้บ้าง?* — ป้องกันการเปิดเผยข้อมูลแก่ผู้ไม่มีสิทธิ์ (**Unauthorized Disclosure**)
- **Integrity (ความถูกต้องและสมบูรณ์):** *ข้อมูลยังถูกต้องเชื่อถือได้หรือไม่?* — ป้องกันการแก้ไขหรือปลอมแปลงโดยมิชอบ (**Unauthorized Modification / Tampering**)
- **Availability (ความพร้อมใช้งาน):** *ผู้มีสิทธิ์เปิดใช้ได้ทันเวลาที่ต้องการหรือไม่?* — ลดการหยุดชะงัก (**Downtime**) ให้ระบบพร้อมใช้งานต่อเนื่อง

<figure class="re-figure">
<svg id="d1-cia-overview" viewBox="0 0 640 170" role="img" aria-label="CIA เป็นสามเป้าหมายที่เสริมกัน Confidentiality ใครเห็นข้อมูล Integrity เชื่อถือข้อมูลได้ไหม Availability ผู้มีสิทธิ์ใช้ได้เมื่อจำเป็น">
<g fill="none" stroke="var(--blue)" stroke-width="2.5"><rect x="92" y="32" width="28" height="24" rx="3"/><path d="M98 32v-8a8 8 0 0 1 16 0v8M307 20l16-6 16 6v18l-16 16-16-16zM315 33l6 6 10-13"/><rect x="520" y="16" width="32" height="17" rx="3"/><rect x="520" y="39" width="32" height="17" rx="3"/><path d="M526 25h3M526 48h3"/></g>
<g fill="var(--text)" font-size="20" text-anchor="middle"><text x="106" y="92" font-weight="600">Confidentiality</text><text x="106" y="126">ใครเห็นได้</text><text x="323" y="92" font-weight="600">Integrity</text><text x="323" y="126">ข้อมูลเชื่อถือได้ไหม</text><text x="536" y="92" font-weight="600">Availability</text><text x="536" y="126">ใช้ได้เมื่อจำเป็นไหม</text></g>
</svg>
<figcaption>ใช้สามคำถามกับข้อมูลชุดเดียวกัน เป้าหมายทั้งสามต้องทำงานร่วมกัน</figcaption>
</figure>

#### Confidentiality — การรักษาความลับ

ข้อมูลต้องถูกเข้าถึงและเปิดเผยต่อ **ผู้ที่ได้รับอนุญาตเท่านั้น (Authorized Individuals Only)** โดยมุ่งเน้นการป้องกัน **Unauthorized Disclosure**

**มาตรการควบคุมหลัก (Controls):**

- **Encryption (การเข้ารหัสข้อมูล):** แปลงข้อมูลให้อ่านไม่ออกหากไม่มีกุญแจถอดรหัส
- **Access Control & Permissions:** จำกัดสิทธิ์การอ่านไฟล์และระบบ
- **Data Classification (การจัดชั้นความลับ):** กำหนดระดับความลับ เช่น Public, Internal, Confidential, Restricted
- **Data Masking (การบดบังข้อมูลบางส่วน):** ซ่อนข้อมูลอ่อนไหวบางส่วนเพื่อป้องกันการมองเห็น เช่น แสดงเฉพาะเลข 4 หลักสุดท้ายของบัตรเครดิต
- **Need to Know:** อนุญาตให้เข้าถึงเฉพาะข้อมูลที่จำเป็นต่อการปฏิบัติหน้าที่เท่านั้น
- **Multi-Factor Authentication (MFA):** ป้องกันการสวมรอยเข้าถึงข้อมูล

<div class="reading-scenario-inline">
  <strong>สถานการณ์จำลอง:</strong> แฮกเกอร์เจาะระบบขโมย Customer Database ออกไป แม้ข้อมูลจะไม่ถูกแก้ไขหรือลบทิ้ง แต่บุคคลที่ไม่ควรเห็นได้เห็น → กระทบ <strong>Confidentiality</strong>
</div>

<div class="reading-keyword-takeaway">
  <strong>คีย์เวิร์ดในข้อสอบ:</strong> <em>Confidentiality = Who can SEE it? / Secret / Unauthorized Disclosure</em>
</div>

การเข้ารหัสยังใช้กับอีเมลและไฟล์เพื่อให้เฉพาะผู้รับที่มีสิทธิ์อ่านได้ ส่วน **Non-Disclosure Agreement (NDA)** เป็นข้อตกลงทางกฎหมาย เช่น ระหว่างนายจ้างกับลูกจ้าง เพื่อกำหนดหน้าที่รักษาความลับขององค์กรและลดการเปิดเผยต่อสาธารณะหรือคู่แข่ง

#### Integrity — ความถูกต้องและความสมบูรณ์ของข้อมูล

กรุ๊ปเลือดที่ถูกเปลี่ยนเพียงช่องเดียวอาจเปลี่ยนการรักษาทั้งหมด ลองเทียบค่าต่อไปนี้จากกรณีโรงพยาบาลที่จะอ่านต่อด้านล่าง

<div class="re-compare">
<section class="re-compare-item"><strong>ข้อมูลที่ถูกต้อง</strong><p><code>O-Positive</code></p></section>
<section class="re-compare-item"><strong>ค่าที่ถูกแก้ไขโดยมิชอบ</strong><p><code>AB</code></p></section>
</div>

**ผลที่ต้องป้องกันคือการตัดสินใจรักษาจากข้อมูลผิด** ระบบตรวจจับการเปลี่ยนแปลงได้ด้วย Hash และ Digital Signature เมื่อเทียบกับหลักฐานอ้างอิงที่เชื่อถือได้

ข้อมูลต้อง **ไม่ถูกแก้ไข ดัดแปลง หรือทำลายโดยไม่ได้รับอนุญาต** และสามารถตรวจสอบความถูกต้องได้ตลอดวงจรชีวิต เพื่อป้องกัน **Unauthorized Modification / Tampering**

**มาตรการควบคุมหลัก (Controls):**

- **Hashing (การคำนวณค่าแฮช):** ใช้สร้างค่าสรุปข้อมูลทางเดียวเพื่อตรวจสอบว่าไฟล์หรือข้อความถูกดัดแปลงหรือไม่ (เช่น SHA-256)
- **Digital Signatures (ลายมือชื่อดิจิทัล):** ยืนยันทั้งความถูกต้องของข้อมูล (Integrity) และผู้ลงนาม (Authenticity)
- **Access Permissions:** จำกัดสิทธิ์ในการแก้ไขหรือลบข้อมูล (Write / Delete permissions)
- **Change Management (การบริหารการเปลี่ยนแปลง):** มีขั้นตอนอนุมัติ บันทึก และติดตามการแก้ไขระบบ
- **File Integrity Monitoring (FIM) & Audit Logs:** ตรวจจับเมื่อมีการเปลี่ยนแปลงไฟล์สำคัญ

<div class="reading-scenario-inline">
  <strong>สถานการณ์จำลอง:</strong> ผู้โจมตีแทรกแซงฐานข้อมูลระบบธนาคารแล้วเปลี่ยนยอดเงินในบัญชี ข้อมูลยังเปิดอ่านได้ ระบบยังออนไลน์ปกติ แต่เนื้อหาถูกเปลี่ยนแปลง → กระทบ <strong>Integrity</strong>
</div>

<div class="reading-keyword-takeaway">
  <strong>คีย์เวิร์ดในข้อสอบ:</strong> <em>Integrity = Can I TRUST the data? / Correct / Tampering / Alteration</em>
</div>

<div class="re-explanation">
  <p><strong>จุดสับสนยอดฮิต (Hashing vs. Encryption)</strong></p>
  <div class="reading-callout-group">
    <div class="reading-callout-item">
      <p><strong>Hashing (ฟังก์ชันทางเดียว — One-way):</strong> คำนวณค่าสรุปข้อมูลเพื่อเปรียบเทียบความถูกต้อง ไม่สามารถถอดกลับมาเป็นข้อความต้นฉบับได้</p>
    </div>
    <div class="reading-callout-item">
      <p><strong>Encryption (กระบวนการสองทาง — Two-way):</strong> เข้ารหัสเพื่อให้เป็นความลับ และสามารถถอดรหัส (Decryption) กลับมาอ่านได้ด้วยกุญแจที่ถูกต้อง</p>
    </div>
  </div>
</div>

ความสำคัญของ Integrity เห็นได้ในธุรกรรมธนาคารด้วย ยอดโอน **&#36;10,000** ที่ถูกลบเลขศูนย์หนึ่งตัวกลายเป็น **&#36;1,000** ทำให้ข้อมูลยังอยู่แต่ความหมายเปลี่ยนไป การตรวจไฟล์ดาวน์โหลดด้วย Checksum หรือ Hash ต้องเทียบกับค่าจากแหล่งที่เชื่อถือได้ ต้นฉบับยก MD5 และ SHA เป็นตัวอย่าง แต่ MD5 มีข้ออ่อนด้าน Collision จึงควรใช้ Hash ที่เหมาะกับงานความมั่นคงปลอดภัย เช่น SHA-256 รวมถึงตรวจลายมือชื่อดิจิทัลของอีเมลและป้องกันการแก้ไข Log หรือรายการฐานข้อมูลโดยผู้ไม่มีสิทธิ์

#### Availability — ความพร้อมใช้งาน

ระบบ ข้อมูล และทรัพยากรต้อง **พร้อมให้ผู้มีสิทธิ์เข้าใช้งานตามเวลาที่จำเป็นและข้อกำหนดบริการ** โดยมีเป้าหมายสำคัญคือการลด **Downtime** และสนับสนุนความต่อเนื่องทางธุรกิจเมื่อเผชิญภัยคุกคาม เช่น Hardware Failure, ไฟดับ (Power Outage), การโจมตี DDoS, Ransomware เข้ารหัส, Network Outage, Maintenance Failure หรือภัยธรรมชาติ

**มาตรการควบคุมหลัก (Controls):**

- **Redundancy (ความซ้ำซ้อนของอุปกรณ์):** มีชิ้นส่วนสำรอง เช่น Power Supply คู่, RAID ฮาร์ดดิสก์
- **Failover & Load Balancing:** การกระจายทราฟฟิกและสลับระบบอัตโนมัติเมื่อเครื่องหลักล่ม
- **Uninterruptible Power Supply (UPS) & Backup Generators:** สำรองพลังงานไฟฟ้า
- **Redundant Network / Multiple ISPs:** มีผู้ให้บริการอินเทอร์เน็ตมากกว่า 1 เจ้า
- **Data Backups & Disaster Recovery (DR):** มีแผนและข้อมูลสำรองสำหรับกู้คืนระบบ

<div class="reading-keyword-takeaway">
  <strong>คีย์เวิร์ดในข้อสอบ:</strong> <em>Availability = Can I ACCESS it when needed? / Accessible / Downtime / Redundancy</em>
</div>

แม้การบำรุงรักษาตามแผน เช่น อัปเกรด Firmware หรือระบบปฏิบัติการ ก็อาจทำให้หยุดบริการ จึงต้องเตรียมลดผลกระทบต่อผู้ใช้ไว้ด้วย สำเนาหรือ Replica ของข้อมูลบน Cloud อาจช่วยให้เข้าถึงต่อได้เมื่อ Storage Server ตัวหนึ่งเสีย ส่วน Disaster Recovery Site ช่วยย้ายบริการเมื่อสถานที่หลักได้รับผลกระทบจากไฟไหม้ น้ำท่วม หรือพายุ ทั้งนี้ต้องเตรียมและทดสอบการสลับใช้งานตามแผน

**ตัวอย่างสถาปัตยกรรมเพิ่ม Availability:**

<figure class="re-figure">
<svg id="d1-availability-topology" viewBox="0 0 640 290" role="img" aria-label="ผู้ใช้ส่งคำขอผ่าน Load Balancer ที่ตรวจ Health Check ไปยัง Web Server 01 และ 02 ซึ่ง Active ส่วน Server 03 อยู่ Standby เพื่อทดแทนเมื่อจำเป็น">
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><circle cx="52" cy="115" r="12"/><path d="M32 152v-10a20 20 0 0 1 40 0v10M82 134h85M340 134h20V54h70M360 134h70"/><polyline points="157 128 167 134 157 140"/>
<path d="M360 134v80h70" stroke-dasharray="5 4"/>
<rect x="170" y="97" width="170" height="76" rx="6"/>
<rect x="430" y="25" width="38" height="50" rx="3"/><path d="M436 37h26M436 47h26M436 61h6"/>
<rect x="430" y="105" width="38" height="50" rx="3"/><path d="M436 117h26M436 127h26M436 141h6"/>
<rect x="430" y="185" width="38" height="50" rx="3" stroke-dasharray="5 4"/><path d="M436 197h26M436 207h26M436 221h6"/></g>
<g fill="var(--text)" font-size="20"><text x="20" y="185">Users</text><text x="184" y="127" font-weight="600">Load Balancer</text><text x="184" y="154">Health Check</text><text x="483" y="45" font-weight="600">Server 01</text><text x="483" y="70">Active</text><text x="483" y="125" font-weight="600">Server 02</text><text x="483" y="150">Active</text><text x="483" y="205" font-weight="600">Server 03</text><text x="483" y="230">Standby</text></g>
</svg>
<figcaption>Web Server 01 และ 02 รับงานตามปกติ เครื่อง 03 เตรียมทดแทนเมื่อจำเป็น ลูกศรเป็นเส้นทางคำขอ ส่วน Health Check ใช้ตรวจว่าเครื่องใดพร้อมรับงาน</figcaption>
</figure>

Load Balancer กระจายทราฟฟิกและช่วยเปลี่ยนเส้นทางไปเครื่องที่ยังพร้อมใช้งาน ความต่อเนื่องยังขึ้นกับการตั้งค่า การสลับระบบ ความจุสำรอง และความพร้อมของ Load Balancer เอง จึงช่วยลด Downtime ได้โดยไม่รับประกันว่าบริการจะไม่หยุดเลย



เมื่อเข้าใจเป้าหมายและมาตรการของทั้ง 3 ด้านแล้ว ลองดูว่าในระบบเวชระเบียนชุดเดียวกันแต่ละเสาหลักทำงานร่วมกันอย่างไร:

<section class="re-example">
<h4>กรณีศึกษารวม 3 เสาหลัก: ระบบเวชระเบียนโรงพยาบาล (Hospital EHR System)</h4>
<p>โรงพยาบาลจัดเก็บข้อมูลประวัติการรักษา ผลตรวจเลือด และคำสั่งผ่าตัดของผู้ป่วย 100,000 รายบนระบบคลาวด์ ซึ่งข้อมูลนี้มีผลโดยตรงต่อชีวิตและความเป็นส่วนตัวของผู้ป่วย</p>
<ul class="re-rows">
<li><strong>Confidentiality</strong><p>พยาบาลแผนกศัลยกรรมเข้าดูผลเลือดของผู้ป่วยที่ตนดูแลได้ แต่ระบบบล็อกไม่ให้เจ้าหน้าที่ฝ่ายการตลาดหรือบุคคลภายนอกเปิดดูเวชระเบียน โดยปกป้องข้อมูลขณะส่งผ่านเครือข่าย (<strong>In-Transit</strong>) ด้วยโปรโตคอลการสื่อสารแบบเข้ารหัส เช่น <strong>TLS</strong> (ซึ่งอาจเลือกใช้อัลกอริทึมอย่าง AES-256) และเข้ารหัสข้อมูลขณะจัดเก็บ (<strong>At-Rest</strong>) ด้วย <strong>AES-256</strong></p></li>
<li><strong>Integrity</strong><p>กรุ๊ปเลือดของผู้ป่วย <code>O-Positive</code> ต้องไม่ถูกเปลี่ยนเป็น <code>AB</code> โดยไม่ได้ตั้งใจหรือถูกแฮกเกอร์แก้ไข ระบบใช้ <strong>Cryptographic Hash (SHA-256)</strong> และบันทึก <strong>Digital Signature</strong> ของแพทย์ผู้สั่งยาเพื่อตรวจจับการปลอมแปลง โดยค่าแฮชทำหน้าที่ตรวจจับว่าข้อมูลถูกเปลี่ยนแปลง ส่วนการระงับหรือปฏิเสธคำสั่งจ่ายยาเกิดขึ้นเมื่อตรรกะตรวจสอบของแอปพลิเคชันพบว่าค่าแฮชหรือลายเซ็นดิจิทัลไม่ตรงกัน</p></li>
<li><strong>Availability</strong><p>ห้องผ่าตัดฉุกเฉินต้องการเข้าถึงข้อมูลแพ้ยาของผู้ป่วยทันทีตลอด 24/7 โรงพยาบาลจึงติดตั้ง Redundant Database Server, ระบบสำรองไฟฟ้า (UPS + เครื่องปั่นไฟดีเซล), และคู่สายอินเทอร์เน็ตสำรอง (Dual ISP) เพื่อลดโอกาสที่ระบบจะล่มแม้ไฟฟ้าดับหรือสายสื่อสารขาด</p></li>
</ul>
<p><strong>ผลต่อผู้ป่วย:</strong> ผู้ป่วยได้รับการรักษาที่ถูกต้อง ลดความเสี่ยงจากการตัดสินใจโดยอาศัยข้อมูลกรุ๊ปเลือดที่ผิด ข้อมูลส่วนตัวไม่รั่วไหลสู่สาธารณะ และแพทย์ผ่าตัดเข้าถึงข้อมูลได้ทันท่วงทีในภาวะวิกฤต</p>
<p class="re-takeaway">ความปลอดภัยที่แท้จริงต้องรักษาสมดุลของเสาหลักทั้งสาม (Security in Balance) หากข้อมูลเป็นความลับอย่างยิ่งยวดแต่แพทย์เปิดดูไม่ได้ในห้องผ่าตัด ความปลอดภัยนั้นย่อมล้มเหลวในภารกิจจริง</p>
</section>

#### อ่านสถานการณ์แล้วดูว่าคุณสมบัติใดเสียไป

| สถานการณ์ในโจทย์ | หลักการที่เด่นที่สุด | คำอธิบายเหตุผล |
|---|---|---|
| ข้อมูลเงินเดือนพนักงานรั่วไหลออกสู่สาธารณะ | **Confidentiality** | มีการเปิดเผยข้อมูลลับแก่ผู้ไม่มีสิทธิ์ |
| ผู้โจมตีเปลี่ยนเลขบัญชีรับเงินในใบแจ้งหนี้ | **Integrity** | ข้อมูลถูกดัดแปลงแก้ไขจนไม่ถูกต้อง |
| เว็บไซต์ระบบลงทะเบียนล่มเพราะทราฟฟิก DDoS มหาศาล | **Availability** | ผู้ใช้ที่ถูกต้องไม่สามารถเข้าถึงระบบได้ |
| ผู้โจมตีดักจับข้อมูลที่วิ่งบนเครือข่ายที่ไม่ได้เข้ารหัส (Wiretapping / Sniffing) | **Confidentiality** | ข้อมูลความลับถูกผู้ไม่มีสิทธิ์ดักอ่าน |
| ผู้โจมตีส่งโค้ด SQL Injection เพื่อเปลี่ยนยอดเงินในฐานข้อมูล | **Integrity** | ฐานข้อมูลถูกแก้ไขดัดแปลงอย่างไม่ถูกต้อง |
| บัญชีผู้ดูแลระบบถูกขโมยรหัสผ่านผ่านการทำ Credential Dumping | **Confidentiality** | รหัสผ่านลับถูกเปิดเผยแก่ผู้ไม่ได้รับอนุญาต |
| Ransomware เข้ารหัสไฟล์ในเครื่องและระบบหยุดชะงัก | **Availability** *(และอาจกระทบ I/C)* | โจทย์มักเน้นผลกระทบที่ระบบทำงานไม่ได้ แต่ต้องดูบริบทคำถาม |

<div class="re-explanation">
  <p><strong>เทคนิคจับคีย์เวิร์ดข้อสอบ</strong></p>
  <div class="reading-callout-group">
    <div class="reading-callout-item">
      <p><strong>Confidentiality:</strong> พบคำว่า <em>Disclosed, Leaked, Snooped, Read, Stolen data</em></p>
    </div>
    <div class="reading-callout-item">
      <p><strong>Integrity:</strong> พบคำว่า <em>Altered, Modified, Tampered, Corrupted, Forged</em></p>
    </div>
    <div class="reading-callout-item">
      <p><strong>Availability:</strong> พบคำว่า <em>Downtime, Disrupted, Outage, Offline, Inaccessible</em></p>
    </div>
  </div>
</div>


คำอย่าง Disclosed หรือ Altered ช่วยชี้ประเด็นได้ แต่ให้ตัดสินจากผลกระทบและบริบททั้งหมด โดยเฉพาะเหตุที่กระทบมากกว่าหนึ่งด้าน เช่น Ransomware

<div id="topic-1-1-identification-authentication" class="reading-topic-anchor"></div>

### 1.1.3 Identification & Authentication (AAA)

ก่อนเปิดไฟล์ ระบบต้องแยกให้ได้ว่า **ผู้ใช้กล่าวอ้างว่าเป็นใคร ยืนยันคำกล่าวอ้างได้ไหม และมีสิทธิ์เปิดอะไร** สามคำถามนี้ทำหน้าที่ต่างกัน ส่วนหลักฐานของการพยายามเข้าถึงต้องบันทึกได้ทั้งกรณีสำเร็จและล้มเหลว

**AAA** ย่อมาจาก Authentication, Authorization และ Accounting ส่วน Identification เป็นการกล่าวอ้างตัวตนที่ใช้ก่อนพิสูจน์ตัวตนในกระบวนการนี้

<figure class="re-figure">
<svg id="d1-access-process" viewBox="0 0 640 250" role="img" aria-label="Identification กล่าวอ้างตัวตน ตามด้วย Authentication พิสูจน์ตัวตน และ Authorization ตรวจสิทธิ์ ส่วน Accounting บันทึกเหตุการณ์ที่เกี่ยวข้องตลอดทั้งกระบวนการรวมถึงความพยายามที่ล้มเหลว">
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><path d="M185 85h30M415 85h30"/><polyline points="205 79 215 85 205 91"/><polyline points="435 79 445 85 435 91"/><path d="M105 125v45M320 125v45M535 125v45" stroke-dasharray="4 5"/><path d="M32 170h576v62H32z"/></g>
<g fill="var(--text)" font-size="20" text-anchor="middle"><text x="105" y="70" font-weight="600">Identification</text><text x="105" y="102">กล่าวอ้างตัวตน</text><text x="320" y="70" font-weight="600">Authentication</text><text x="320" y="102">พิสูจน์ตัวตน</text><text x="535" y="70" font-weight="600">Authorization</text><text x="535" y="102">ตรวจสิทธิ์</text><text x="320" y="197" font-weight="600">Accounting</text><text x="320" y="223">บันทึกเหตุการณ์ที่เกี่ยวข้อง · สำเร็จและล้มเหลว</text></g>
</svg>
<figcaption>ลูกศรแสดงตัวอย่างการเข้าถึงแบบล็อกอิน เส้นประเชื่อมแต่ละบทบาทกับการบันทึกหลักฐาน Accounting ทำงานสนับสนุนตลอดกระบวนการ</figcaption>
</figure>

#### Identification — การระบุตัวตน

ขั้นตอนที่ผู้ใช้ **กล่าวอ้างว่าตนเองคือใคร (Claiming Identity)** เช่น การกรอก Username, การป้อน User ID, หรือการแตะบัตรพนักงาน

*หมายเหตุสำคัญ:* Identification ยังไม่ใช่การพิสูจน์ความจริง เป็นเพียงแค่การบอกชื่อหรือตัวตนเท่านั้น

#### Authentication — การพิสูจน์ตัวตน

ขั้นตอนที่ระบบ **ตรวจสอบและพิสูจน์ว่าผู้ใช้เป็นบุคคลนั้นจริงตามที่กล่าวอ้าง (Proving Identity)** เช่น การตรวจสอบ Password, การตรวจลายนิ้วมือ, หรือการรับรหัส OTP

#### ผู้ใช้ทำอะไร แล้วระบบตรวจอะไร

| แนวคิด | สิ่งที่ผู้ใช้ทำ | สิ่งที่ระบบทำ |
|---|---|---|
| **Identification** · Claim Identity | ป้อน Username, User ID หรือแตะสมาร์ตการ์ด | รับคำกล่าวอ้างและค้นหาประวัติผู้ใช้ ยังไม่ได้พิสูจน์ว่าเป็นเจ้าของตัวตน |
| **Authentication** · Prove Identity | ป้อน Password, OTP หรือสแกนลายนิ้วมือ | ตรวจหลักฐานว่าใช้ยืนยันตัวตนตามคำกล่าวอ้างได้หรือไม่ |
| **Authorization** · Grant Permissions | ขอเปิดไฟล์หรือรันโปรแกรม | ประเมินสิทธิ์ด้วย ACL หรือบทบาท RBAC ว่าทำกับทรัพยากรนั้นได้ไหม |
| **Accounting / Auditing** · Track Actions | ใช้ระบบหรือพยายามเข้าถึง | บันทึกกิจกรรม เวลา และผลลัพธ์เพื่อตรวจย้อนหลัง รวมถึงคำขอที่ไม่สำเร็จ |

ลองแยกคำว่า **บอกชื่อ** ออกจาก **พิสูจน์ตัวตน** การรู้ Username ของใครสักคนทำได้เพียงกล่าวอ้างเป็นคนนั้น ยังไม่ใช่หลักฐานว่าเราเป็นเจ้าของบัญชี หัวข้อถัดไปจะดูว่าระบบใช้หลักฐานกี่ประเภทเพื่อเพิ่มความมั่นใจได้อย่างไร

<div id="topic-1-1-mfa" class="reading-topic-anchor"></div>

### 1.1.4 Multi-Factor Authentication (MFA)

**MFA** คือการพิสูจน์ตัวตนโดยใช้ปัจจัยตั้งแต่ **2 ประเภทที่แตกต่างกันขึ้นไป (Two or More Independent Factors)**

คำว่า **หลายปัจจัย** ให้นับประเภทของหลักฐานที่ตรวจอย่างอิสระ การถามความลับสองข้อยังอาศัยหลักฐานประเภทเดียวกัน จึงควรเข้าใจทั้งสิ่งที่ระบบตรวจและวิธีที่หลักฐานนั้นอาจล้มเหลว

<figure class="re-figure">
<svg id="d1-mfa-factors" viewBox="0 0 640 155" role="img" aria-label="ปัจจัย MFA สามประเภท Know คือความรู้ Have คือสิ่งที่ครอบครอง และ Are คือชีวมิติ">
<g fill="none" stroke="var(--blue)" stroke-width="2.5"><circle cx="98" cy="35" r="10"/><path d="M108 35h26v8h-8v-8M120 35v9"/><rect x="306" y="15" width="30" height="44" rx="4"/><path d="M318 52h6M513 54v-8a22 22 0 0 1 44 0v8M520 59V45a15 15 0 0 1 30 0v14M528 63V45a7 7 0 0 1 14 0v18"/></g>
<g fill="var(--text)" font-size="20" text-anchor="middle"><text x="106" y="95" font-size="24" font-weight="600">Know</text><text x="106" y="128">สิ่งที่คุณรู้</text><text x="320" y="95" font-size="24" font-weight="600">Have</text><text x="320" y="128">สิ่งที่คุณมี</text><text x="535" y="95" font-size="24" font-weight="600">Are</text><text x="535" y="128">สิ่งที่คุณเป็น</text></g>
</svg>
</figure>

| ประเภทหลักฐาน | ตัวอย่างและข้อควรเข้าใจ |
|---|---|
| **Something You Know** · Knowledge | ความลับในความทรงจำ เช่น Password, PIN, Passphrase และ Security Questions แบบเดิม ซึ่งคาดเดาหรือสืบค้นคำตอบได้จึงไม่ใช่แนวทางสมัยใหม่ที่แนะนำ ความลับเหล่านี้เสี่ยงต่อ Brute Force, Shoulder Surfing และ Phishing |
| **Something You Have** · Possession | สิ่งที่ครอบครอง เช่น Smart Card, Hardware Token อย่าง RSA SecurID, FIDO2 Security Key อย่าง YubiKey หรือสมาร์ตโฟนที่ใช้ Authenticator App / SMS OTP |
| **Something You Are** · Inherence | คุณลักษณะชีวมิติ เช่น Fingerprint, Face Recognition, Iris Scan และ Voiceprint |

**Location Context ใช้ประกอบการประเมินความเสี่ยง** พิกัด GPS, IP Geolocation หรือ Corporate IP Subnet ช่วยบอกบริบทของคำขอ ส่วน Somewhere You Are เป็นสัญญาณเสริม การใช้ Password ร่วมกับ IP สำนักงานเพียงอย่างเดียวยังไม่นับเป็น MFA

#### ลองนับประเภทของหลักฐาน

| ชุดที่ระบบตรวจ | คำตัดสิน | เหตุผล |
|---|---|---|
| Username + Password + PIN | หลักฐานประเภทเดียว | Username เป็นคำกล่าวอ้าง ส่วน Password และ PIN เป็น Know ทั้งคู่ เรียก Multi-Credential ได้ |
| Password + Fingerprint | ใช้เป็น MFA ได้ | Know ร่วมกับ Are เมื่อระบบตรวจปัจจัยทั้งสองอย่างอิสระจริง |

<details class="re-self-check"><summary>ถ้าเพิ่ม PIN อีกหนึ่งชุดจาก Password เดิม จะได้ปัจจัยเพิ่มไหม</summary><p>ยังเป็น Knowledge ประเภทเดิม การนับ MFA จึงต้องดูประเภทและความเป็นอิสระของหลักฐาน แยกจากจำนวนช่องที่ให้ผู้ใช้กรอก</p></details>

#### อุปกรณ์จริงตรวจหลักฐานต่างกันอย่างไร

<div class="re-compare">
  <figure class="reading-figure">
    <div class="reading-figure-img-wrap">
      <img src="assets/images/reading/yubikey-5-nfc-token.png" alt="YubiKey 5 NFC Hardware Security Token" class="reading-figure-img" width="450" height="300" loading="lazy">
    </div>
    <figcaption class="reading-figcaption">
      <div class="reading-figure-header">
        <span class="reading-figure-badge badge-have">Something You Have</span>
        <h5 class="reading-figure-title">Cryptographic Hardware Security Key</h5>
      </div>
      <p class="reading-figure-desc">ตัวอย่างกุญแจความปลอดภัยฮาร์ดแวร์ (YubiKey 5 NFC) พิสูจน์ตัวตนด้วยกุญแจเข้ารหัสลับภายในชิป (FIDO2 / WebAuthn) ช่วยป้องกันการดักจับรหัสผ่านและการโจมตีแบบฟิชชิ่งได้อย่างมีประสิทธิภาพสูง เพราะใช้กลไกการยืนยันตัวตนด้วยกุญแจสาธารณะที่ผูกกับโดเมน (Origin-bound)</p>
      <div class="reading-attribution">ภาพ: Wikimedia Commons (CC BY-SA 4.0 โดย FelixLadd)</div>
    </figcaption>
  </figure>

  <figure class="reading-figure">
    <div class="reading-figure-img-wrap">
      <img src="assets/images/reading/datacenter-biometric-scanner.jpg" alt="Data Center Biometric Fingerprint Access Control Scanner" class="reading-figure-img" width="280" height="380" loading="lazy">
    </div>
    <figcaption class="reading-figcaption">
      <div class="reading-figure-header">
        <span class="reading-figure-badge badge-are">Something You Are</span>
        <h5 class="reading-figure-title">Biometric Access Control Scanner</h5>
      </div>
      <p class="reading-figure-desc">ตัวอย่างเครื่องสแกนลายนิ้วมือควบคุมการเข้าออก Data Center (Macquarie Telecom) เปรียบเทียบลักษณะทางกายภาพกับข้อมูลที่ลงทะเบียนไว้ แต่ยังอาจยอมรับผิดคน ปฏิเสธเจ้าของตัวจริง หรือถูกปลอมแปลงได้ จึงต้องปกป้องเซนเซอร์และข้อมูลชีวมิติ / Biometric matching can make errors or face spoofing; protect the sensor and biometric data.</p>
      <div class="reading-attribution">ภาพ: Wikimedia Commons (CC BY 3.0 โดย Lgate74)</div>
    </figcaption>
  </figure>
</div>


กุญแจ FIDO2 / WebAuthn ผูกการยืนยันตัวตนกับ Origin ของเว็บไซต์ จึงช่วยต้าน Phishing ได้ ขณะที่ Biometric Matching ต้องคำนึงถึงการยอมรับผิดคน การปฏิเสธเจ้าของจริง การปลอมแปลง และการปกป้องทั้งเซนเซอร์กับข้อมูลชีวมิติ

<div id="topic-1-1-authorization-accounting" class="reading-topic-anchor"></div>

### 1.1.5 Authorization & Accounting

การล็อกอินตอบว่า **ระบบยืนยันตัวตนได้ไหม** ส่วนการเปิดไฟล์ต้องตอบอีกคำถามว่า **คนนี้มีสิทธิ์ทำอะไรกับไฟล์นั้น** ลองอ่านคำขอของอลิซกับบ็อบแล้วดูว่าระบบบันทึกอะไรไว้

#### Authorization — การกำหนดและอนุญาตสิทธิ์

เกิดขึ้น **หลังจาก** Authentication สำเร็จในตัวอย่างการล็อกอินทั่วไป ทั้งนี้นโยบาย Authorization อาจอนุญาตผู้ใช้ที่ยังไม่ล็อกอินให้อ่านข้อมูลสาธารณะได้ ระบบจะตัดสินใจว่าผู้ใช้คนนี้มีสิทธิ์ทำอะไรกับทรัพยากรใดได้บ้าง (**Permissions / Privileges**)

- นาย A ล็อกอินผ่าน (Authentication สำเร็จ)
- นาย A อ่านไฟล์รายงานยอดขายได้ (Read Authorized)
- นาย A พยายามลบไฟล์ระบบ แต่ระบบปฏิเสธ (Delete Unauthorized)

#### Accounting (Auditing) — การบันทึกและตรวจสอบย้อนหลัง

การบันทึก ติดตาม และเก็บบันทึกประวัติกิจกรรมที่ระบบติดตาม (**Tracking & Logging Activities**) เพื่อบันทึกข้อมูลสำคัญ: ใครทำอะไร ที่ไหน เมื่อไร และเกิดผลลัพธ์อย่างไร (*Who, What, When, Where, Success/Failure*) เช่น System Event Logs, Access Logs, Network Flow Logs, และ Audit Trails

วัตถุประสงค์หลักคือการใช้ในการสืบสวนคดีความมั่นคงปลอดภัย (Forensics), เฝ้าระวังความผิดปกติ, และสร้าง **Accountability** ที่ตรวจสอบย้อนหลังได้

บันทึกอาจครอบคลุม Login, Logout, Command Execution, Resource Access และ System Usage ให้เลือกเหตุการณ์ที่ต้องติดตามตามความจำเป็นของระบบ

#### สรุปคำถามเพื่อแยก 4 แนวคิดในการเข้าถึง (Four Access Concepts)

| คำถามหลักในข้อสอบ | ขั้นตอนที่เกี่ยวข้อง |
|---|---|
| *"Who are you?"* | **Identification** |
| *"Prove that you are who you claim to be."* | **Authentication** |
| *"What actions and resources are you permitted to access?"* | **Authorization** |
| *"What did you do, and what evidence is recorded?"* | **Accounting** |



<section class="re-example">
<h4>ตัวอย่าง: ล็อกอินผ่านเหมือนกัน แต่เปิดไฟล์ได้คนเดียว</h4>
<p>นายชาร์ลี ผู้ดูแลความปลอดภัย ตั้งนโยบายบนเซิร์ฟเวอร์กลางให้เฉพาะ Senior Accountant ในแผนกบัญชีอ่านไฟล์ลับ <code>Q4_Audit_Report.xlsx</code> ได้ แผนกอื่นไม่มีสิทธิ์เข้าถึง</p>
<p>อลิซต้องเปิดไฟล์เพื่อกระทบยอดบัญชี ส่วนบ็อบพบ URL บนระบบแชร์แล้วลองเปิดดู ลองคิดว่าถ้าทั้งสองคนยืนยันตัวตนผ่าน ระบบจะให้ทั้งคู่เปิดไฟล์ได้หรือไม่</p>
<figure class="re-figure">
<svg id="d1-authorization-decision" viewBox="0 0 640 330" role="img" aria-label="Alice Finance Senior และ Bob Marketing Intern ยืนยันตัวตนผ่านทั้งคู่ Access Control Engine ประเมินสิทธิ์อ่าน Q4 Audit Report ตามนโยบาย Alice ได้รับอนุญาต ส่วน Bob ถูกปฏิเสธ แต่ละผลผูกกับคำขอของคนเดิม">
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><path d="M188 72h48v48h9M188 200h48v-48h9M415 120h25V72h20M415 152h25v48h20"/><rect x="245" y="92" width="170" height="90" rx="6"/><polyline points="450 66 460 72 450 78"/><polyline points="450 194 460 200 450 206"/><path d="M320 182v65"/><rect x="280" y="248" width="80" height="58" rx="4"/><path d="M294 263h52M294 277h52M294 291h32"/></g>
<g fill="var(--text)" font-size="20"><text x="10" y="40" font-weight="600">Alice · ผ่าน MFA</text><text x="10" y="71">Finance_Senior</text><text x="10" y="169" font-weight="600">Bob · ผ่าน MFA</text><text x="10" y="200">Marketing_Intern</text><text x="327" y="119" text-anchor="middle" font-weight="600">Access</text><text x="327" y="145" text-anchor="middle" font-weight="600">Control Engine</text><text x="327" y="173" text-anchor="middle">Policy</text><text x="475" y="68" font-weight="600">อนุญาตให้อ่าน</text><text x="475" y="99">Read Permitted</text><text x="475" y="196" font-weight="600">ปฏิเสธคำขอ</text><text x="475" y="227">403 Forbidden</text><text x="380" y="277">ไฟล์รายงาน</text><text x="380" y="305">Q4 Audit Report</text></g>
<g fill="none" stroke-width="3"><path d="M475 35l7 7 13-16" stroke="var(--green)"/><path d="M475 157l15-15m-15 0 15 15" stroke="var(--red)"/></g>
</svg>
<figcaption>แต่ละเส้นเป็นคำขออ่านจากคนเดิมผ่านการประเมินนโยบาย ไฟล์เป้าหมายคือ Q4_Audit_Report.xlsx และนโยบายกำหนดให้ Finance_Senior อ่านได้เท่านั้น</figcaption>
</figure>

<h5>อ่านหลักฐานจาก Central Audit Log และชั้น HTTP</h5>
<p>ในชั้นเว็บ/API ระบบตอบกลับคำขอของบ็อบด้วย <code>HTTP 403 Forbidden</code> (ไม่ใช่ <code>401 Unauthorized</code> เพราะบ็อบยืนยันตัวตนผ่านแล้ว แต่ไม่มีสิทธิ์ตามนโยบาย Authorization) ส่วนระบบหลังบ้านบันทึกเหตุการณ์เดียวกันลงใน Central Audit Log ด้วยโครงสร้างฟิลด์ของตนเองโดยใช้สถานะ <code>DENIED_UNAUTHORIZED</code> — ซึ่งระบุว่าคำขออ่านถูกปฏิเสธ หลักฐานนี้ยังสรุปไม่ได้ว่าเขาอ่านไฟล์สำเร็จหรือยืนยันตัวตนล้มเหลว</p>
<p>กรณีนี้ระบุแยกไว้แล้วว่าทั้งคู่ผ่าน Authentication สำเร็จ ส่วน <code>403</code> เพียงค่าเดียวในระบบอื่นไม่ได้ยืนยันว่าได้ล็อกอินสำเร็จเสมอ ต้องดูการยืนยันตัวตนและนโยบายประกอบ</p>
<p><strong>บันทึกการเข้าถึงจาก Central Audit Log (วันที่ 5 พฤศจิกายน 2026 เวลา UTC · เก็บแบบป้องกันการแก้ไขในตัวอย่างนี้):</strong></p>
<ul class="re-log-summary re-rows">
<li><strong>09:14:02</strong> · <code>alice@corp</code> · <code>Finance_Senior</code> · <span class="re-status is-allowed">อ่านสำเร็จ</span></li>
<li><strong>09:14:48</strong> · <code>bob@corp</code> · <code>Marketing_Intern</code> · <span class="re-status is-denied">ถูกปฏิเสธ</span></li>
</ul>
<div class="re-raw-log" role="region" aria-label="บันทึกการเข้าถึงไฟล์ต้นฉบับ" tabindex="0">

```text
[2026-11-05 09:14:02 UTC] USER="alice@corp" ROLE="Finance_Senior" ACTION="READ" TARGET="Q4_Audit_Report.xlsx" STATUS="SUCCESS"
[2026-11-05 09:14:48 UTC] USER="bob@corp" ROLE="Marketing_Intern" ACTION="READ" TARGET="Q4_Audit_Report.xlsx" STATUS="DENIED_UNAUTHORIZED"
```

</div>
<p><strong>ตัวอย่างผลตอบกลับชั้นเว็บ HTTP/1.1 ที่คู่กัน (Synthetic Fixture · แยกชั้นโปรโตคอลออกจาก Audit Log):</strong></p>
<div class="re-raw-log" role="region" aria-label="ตัวอย่างผลตอบกลับ HTTP 403 Forbidden แบบจำลอง" tabindex="0">

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json
X-Request-Id: req-2026-9048

{"error":"role_not_permitted","required_role":"Finance_Senior"}
```

</div>
<p>นโยบายช่วยปกป้องข้อมูลการเงินจากการเข้าถึงโดยคนในที่ไม่มีสิทธิ์ ส่วน Log ช่วยให้ผู้ตรวจสอบภายนอกตามได้ว่าใครเปิดหรือพยายามเปิดเอกสารเมื่อใด</p>
<p class="re-takeaway"><strong>สิ่งที่ควรจำ</strong> Authentication ยืนยันว่าเป็นใคร, Authorization ตัดสินว่าเข้าถึงได้ไหม และ Accounting เก็บหลักฐานว่าคำขอนั้นเกิดอะไรขึ้น</p>
</section>

<div id="topic-1-1-privacy-data-protection" class="reading-topic-anchor"></div>

### 1.1.6 Non-repudiation, Privacy & Data Protection

การรู้ว่าใครล็อกอิน การตามได้ว่าใครทำอะไร และการมีหลักฐานไว้โต้แย้งการปฏิเสธภายหลัง เป็นความต้องการที่เกี่ยวข้องกัน แต่ต้องใช้หลักฐานและการควบคุมต่างกัน เมื่อข้อมูลเกี่ยวข้องกับบุคคล เรายังต้องถามด้วยว่าเก็บและใช้ข้อมูลนั้นได้เพื่ออะไร

#### จากตัวตนไปถึงความรับผิดชอบ

**Authentication** ตรวจหลักฐานยืนยันตัวตนขณะเข้าถึง ส่วน **Accountability** ทำให้เชื่อมกิจกรรมกับผู้รับผิดชอบได้ ต้องมีตัวตนเฉพาะบุคคล (Unique Identity) และบันทึกที่ปลอดภัย (Secure Logs) เพื่อใช้ตรวจสอบย้อนหลัง

**Non-repudiation** คือความสามารถในการนำหลักฐานที่น่าเชื่อถือมาประกอบการโต้แย้งเมื่อมีการปฏิเสธว่าเคยกระทำหรือส่งข้อมูลนั้น หลักฐานสำคัญได้แก่ Digital Signature ร่วมกับโครงสร้างกุญแจสาธารณะ **PKI** และการประทับเวลาที่เชื่อถือได้ **Timestamping**

น้ำหนักของหลักฐานยังขึ้นกับความน่าเชื่อถือและการควบคุมกุญแจ ตัวตน และหลักฐานประกอบ ลายมือชื่อดิจิทัลช่วยผูกข้อมูลกับกุญแจผู้ลงนาม แต่ยังต้องตรวจบริบทก่อนสรุปว่าบุคคลนั้นมีเจตนากระทำอย่างไร

#### Privacy ถามมากกว่าว่าใครเปิดดูได้

**Privacy** คุ้มครอง Personally Identifiable Information (**PII**) หรือ Personal Data ตลอดวงจรชีวิต ตั้งแต่ Collection, Processing, Storage, Transfer ไปจนถึง Disposal ตัวอย่างเช่น บริษัทอาจเข้ารหัสข้อมูลลูกค้าไว้อย่างดี แต่ยังต้องพิจารณาวัตถุประสงค์ ฐานกฎหมาย และความโปร่งใสของการนำข้อมูลไปใช้ด้วย

<figure class="re-figure">
<svg id="d1-privacy-relationships" viewBox="0 0 640 280" role="img" aria-label="Data Subject มีสิทธิตามกฎหมายที่ใช้บังคับ Data Controller กำหนดวัตถุประสงค์และวิธีการ และออกคำสั่งให้ Data Processor ประมวลผลแทน ความสัมพันธ์นี้ไม่ใช่ขั้นตอนตามเวลาและไม่ได้หมายความว่าต้องใช้ความยินยอมทุกกรณี">
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><path d="M180 150h60M395 150h60"/><polyline points="230 144 240 150 230 156"/><polyline points="190 144 180 150 190 156"/><polyline points="445 144 455 150 445 156"/></g>
<g fill="var(--text)" font-size="20" text-anchor="middle"><text x="95" y="78" font-weight="600">Data Subject</text><text x="95" y="113">บุคคลที่ข้อมูลระบุถึง</text><text x="320" y="78" font-weight="600">Data Controller</text><text x="320" y="113">กำหนดทำไม / อย่างไร</text><text x="545" y="78" font-weight="600">Data Processor</text><text x="545" y="113">ประมวลผลแทน</text><text x="205" y="190">สิทธิ / หน้าที่</text><text x="430" y="190">คำสั่ง</text><text x="320" y="250" fill="var(--blue)">อำนาจตัดสินใจและหน้าที่สัมพันธ์กัน</text></g>
</svg>
<figcaption>อ่านเป็นความสัมพันธ์ทางอำนาจและความรับผิดชอบ สิทธิของเจ้าของข้อมูลขึ้นกับกฎหมายที่ใช้บังคับ และต้องขอความยินยอมเมื่อใช้ Consent เป็นฐานกฎหมาย</figcaption>
</figure>

- **Data Subject** เป็นบุคคลธรรมดาที่ข้อมูลระบุไปถึง เช่น นายสมชาย ลูกค้า หรือพนักงานในองค์กร
- **Data Controller** อาจเป็นบุคคลธรรมดา นิติบุคคล หน่วยงาน หรือองค์กรที่กำหนดวัตถุประสงค์และวิธีประมวลผลโดยลำพังหรือร่วมกัน (Determines Purpose and Means) เช่น บริษัทค้าปลีกที่เก็บข้อมูลลูกค้า
- **Data Processor** ประมวลผลในนามและตามคำสั่งของ Controller (Processes on behalf of Controller) เช่น Cloud Provider ที่รับฝากฐานข้อมูลภายใต้บทบาทนี้

**Data Ownership & Authority Boundaries** กำหนดทั้งอำนาจตัดสินใจและความรับผิดชอบด้าน Security และ Compliance การเก็บข้อมูลไว้ในระบบขององค์กรยังต้องเคารพสิทธิของ Data Subject ตามกฎหมาย เช่น GDPR หรือ PDPA พร้อมพิจารณาฐานกฎหมายที่ใช้กับการประมวลผลนั้น ตาม GDPR Consent เป็นฐานกฎหมายหนึ่งที่ใช้ได้ตามเงื่อนไข

เริ่มจัดการจาก **Data Inventory** เพื่อรู้ว่ามีข้อมูลประเภทใดและอยู่ที่ใด จากนั้นใช้ **Data Retention** กำหนดระยะเก็บและเงื่อนไขทำลายเมื่อหมดความจำเป็น เช่น เอกสารภาษีพนักงานที่อาจต้องเก็บ 7 ปีเมื่อกฎหมายที่ใช้บังคับกำหนดระยะนั้น

**Right to Be Forgotten** เป็นสิทธิร้องขอให้ลบข้อมูลภายใต้เงื่อนไขที่เกี่ยวข้อง องค์กรต้องตรวจเหตุที่ต้องเก็บต่อ เช่น หน้าที่ตามกฎหมายภาษีหรือกฎหมายฟอกเงิน ก่อนตัดสินคำขอ การได้รับคำขอลบจึงยังต้องผ่านการพิจารณาข้อกำหนดเหล่านี้

| มิติ | Confidentiality | Privacy |
|---|---|---|
| คำถามที่ใช้คิด | ใครมีสิทธิ์เห็นข้อมูล | จัดการข้อมูลส่วนบุคคลเพื่ออะไรและภายใต้สิทธิใด |
| เป้าหมาย | ป้องกัน Unauthorized Disclosure | คุ้มครองสิทธิ Data Subject ตามกฎหมายที่เกี่ยวข้อง |
| ขอบเขต | ข้อมูลลับทุกชนิด เช่น Trade Secrets, Financial Data, Source Code และ PII | ข้อมูลส่วนบุคคลที่ระบุตัวบุคคลได้ |
| เครื่องมือและหลักการ | Encryption, Access Control, Need to Know, Firewalls | Lawful Basis, Consent เมื่อเหมาะสม, Transparency, Purpose Limitation, Data Retention และสิทธิขอลบ |

Encryption จำกัดการเข้าถึงข้อมูล ส่วนการปฏิบัติตาม Privacy ต้องประเมินหน้าที่อื่นที่เกี่ยวข้องด้วย มาตรการเดียวจึงยังยืนยันการปฏิบัติตามกฎหมายทั้งหมดไม่ได้

#### Data Masking เปลี่ยนสิ่งที่แสดงให้เห็น

สำหรับ **Display / Dynamic Masking** ระบบพรางข้อมูล ณ จุดแสดงผล ให้เห็นเท่าที่จำเป็นต่อการทำงาน โดยข้อมูลต้นฉบับในฐานข้อมูลหลักยังคงอยู่ ลองดูข้อมูลสมมติเหล่านี้ โดยแยก **ค่าที่ระบบเก็บ** กับ **ค่าที่หน้าจอแสดง** ให้ชัด

| ข้อมูลสมมติที่ระบบเก็บ | การพราง | สิ่งที่ผู้ใช้เห็น |
|---|---|---|
| Payment Card / PAN · `4532 8912 3456 7890` | Mask Middle | Call Center เห็น `4532 •••• •••• 7890` |
| Citizen ID · `1-2345-67890-12-3` | Mask 5 Digits | หน้าเว็บแสดง `1-2345-•••••-12-3` |
| Email · `sarah.connor@example.com` | Mask Mailbox | หน้าขอรีเซ็ตรหัสผ่านแสดง `s•••••r@example.com` |

ตารางนี้แสดงค่าก่อนและหลังอย่างเปิดเผยเพื่อการเรียนรู้ หน้าจองานจริงควรเปิดเผยเฉพาะส่วนที่เหมาะกับสิทธิ์และงานนั้น

| เทคนิค | สิ่งที่เกิดกับข้อมูล | ใช้ตอบโจทย์ใด |
|---|---|---|
| **Masking** | พรางบางส่วนของค่าที่แสดง (Obfuscate Display) ข้อมูลจริงหลังบ้านยังอยู่ | จำกัดการมองเห็นตาม Privacy และ Need to Know |
| **Encryption** | แปลงเป็น Ciphertext ถอดกลับได้ด้วยกุญแจที่ถูกต้อง (Reversible) | ปกป้องความลับ |
| **Hashing** | สร้างค่าสรุปขนาดคงที่แบบทางเดียว (Irreversible) | ตรวจ Integrity เทียบกับค่าอ้างอิงที่เชื่อถือได้ |
| **Tokenization** | แทนข้อมูลด้วย Surrogate Token แบบสุ่มที่ไม่มีความสัมพันธ์ทางคณิตศาสตร์กับค่าจริง เก็บค่าจริงแยกใน Token Vault ที่มีความปลอดภัยสูงในรูปแบบตัวอย่างนี้ | ใช้ค่าตัวแทนในระบบที่ไม่จำเป็นต้องถือข้อมูลจริง |

#### Call Center ต้องใช้ข้อมูลส่วนใด

ลูกค้าโทรมาสอบถามยอดใช้จ่าย เจ้าหน้าที่ต้องยืนยันตัวตนผู้โทรตามกระบวนการของธนาคาร แต่ตาม **Need to Know** ไม่จำเป็นต้องเห็นเลขบัตรครบ 16 หลักหรือ CVV

ในกรณีสมมตินี้ เลขบัตร `4532-8901-2345-6789` ถูกเข้ารหัส At-Rest ด้วย **AES-256** การขโมยฮาร์ดดิสก์จึงอ่านค่าจริงได้ยากเมื่อไม่มีสิทธิ์เข้าถึงกุญแจและมีการปกป้องกุญแจอย่างเหมาะสม เมื่อแอปพลิเคชันดึงมาแสดง ระบบทำ Dynamic Masking ให้เห็นเพียง `••••-••••-••••-6789` และแสดงเลขประจำตัวเป็น `X-XXXX-XXXXX-89-0`

เจ้าหน้าที่ถามว่า “ขออนุญาตให้คุณลูกค้ายืนยันเลข 4 หลักสุดท้ายของบัตรเครดิตครับ” ลูกค้าตอบ `6789` จึงเทียบส่วนที่เห็นบนหน้าจอได้ การรู้สี่หลักท้ายเพียงอย่างเดียวยังต้องใช้ร่วมกับขั้นตอนยืนยันตัวตนอื่นตามนโยบายธนาคาร

การพรางลดข้อมูลที่คนแอบมองหน้าจอ (**Shoulder Surfing**) มัลแวร์ที่จับภาพหน้าจอ (**Screen Scraping**) หรือเจ้าหน้าที่ภายในที่ประสงค์ร้าย (**Insider Threat**) จะเห็นได้ แต่มัลแวร์ที่เข้าถึงข้อมูลจริงหรือกุญแจอาจยังสร้างความเสียหายได้ จึงต้องมีการควบคุมอื่นร่วมด้วย แนวทางนี้สนับสนุน Privacy และข้อกำหนดที่เกี่ยวข้อง เช่น **PCI DSS** โดยต้องตรวจข้อกำหนดทั้งหมดก่อนสรุปว่าปฏิบัติตามมาตรฐานแล้ว

สิ่งที่ควรจำคือ Masking พรางหน้าจอ ส่วน Encryption แปลงข้อมูลทางคณิตศาสตร์เป็น Ciphertext ที่ถอดกลับได้ด้วยกุญแจที่ถูกต้อง ทั้งสองทำงานร่วมกันเพื่อจำกัดการเปิดเผยข้อมูลคนละจุด

<div id="topic-1-1-zero-trust-defense-in-depth" class="reading-topic-anchor"></div>

### 1.1.7 Zero Trust & Defense in Depth

สองแนวคิดนี้ช่วยตอบคนละคำถามของระบบเดียวกัน **Zero Trust** ใช้ตัดสินว่าคำขอเข้าถึงครั้งนี้ควรได้รับอนุญาตแค่ไหน ส่วน **Defense in Depth** ใช้มาตรการหลายด้านให้ความล้มเหลวจุดเดียวมีโอกาสสร้างความเสียหายน้อยลง

#### Zero Trust ตรวจคำขอตามหลักฐานและบริบท

แนวคิด **Never Trust, Always Verify** ลดการให้ความเชื่อถือโดยอัตโนมัติเพียงเพราะผู้ใช้หรืออุปกรณ์อยู่ใน Internal Network แม้พนักงานเสียบ LAN ที่ออฟฟิศ ระบบยังต้องประเมินตัวตน สิทธิ์ และความปลอดภัยของเครื่องก่อนเข้าฐานข้อมูลลูกค้า

<figure class="re-figure">
<svg id="d1-zero-trust-decision" viewBox="0 0 640 320" role="img" aria-label="ผู้ใช้หรืออุปกรณ์ขอเข้าถึงทรัพยากร ผ่านการประเมินตัวตน สภาพอุปกรณ์ สิทธิ์ ความเสี่ยงและบริบท นโยบายอาจอนุญาตหรือปฏิเสธ พร้อมประเมินต่อเนื่อง">
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><path d="M150 148h65M390 148h60M390 170h35v70h40"/><polyline points="455 234 465 240 455 246"/><polyline points="205 142 215 148 205 154"/><polyline points="440 142 450 148 440 154"/><rect x="220" y="108" width="170" height="80" rx="6"/><path d="M305 80v28M305 188v65h-200v-65" stroke-dasharray="5 5"/><polyline points="99 198 105 188 111 198"/></g>
<g fill="var(--text)" font-size="20" text-anchor="middle"><text x="320" y="30">Identity · Device posture · Permissions</text><text x="320" y="64">Risk · Context</text><text x="90" y="139" font-weight="600">User / Device</text><text x="90" y="170">ขอเข้าถึง</text><text x="305" y="142" font-weight="600">Policy Evaluation</text><text x="305" y="174">ประเมินนโยบาย</text><text x="520" y="139" font-weight="600">อนุญาตตามสิทธิ์</text><text x="520" y="170">Resource</text><text x="520" y="267" font-weight="600">หรือปฏิเสธ</text><text x="305" y="291" fill="var(--blue)">ประเมินต่อเนื่องเมื่อเงื่อนไขเปลี่ยน</text></g>
</svg>
<figcaption>เส้นประสื่อการประเมินต่อเนื่องตามพฤติกรรมและความเสี่ยง ผลการตัดสินใช้หลักฐานของคำขอและนโยบายที่บังคับใช้ในขณะนั้น</figcaption>
</figure>

หลักการที่ใช้ร่วมกันคือยืนยันตัวตนและประเมินอุปกรณ์ตามบริบทของแต่ละคำขอ จำกัดสิทธิ์ด้วย **Least Privilege** แบ่งเครือข่ายละเอียดด้วย **Micro-segmentation** และติดตามพฤติกรรมกับความเสี่ยงแบบเรียลไทม์ แนวคิด **Assume Breach** ให้เตรียมพร้อมเสมือนอาจมีการบุกรุกเกิดขึ้นแล้ว เพื่อจำกัดการเคลื่อนที่และผลกระทบภายใน

#### Defense in Depth ให้มาตรการเสริมกันรอบทรัพย์สิน

เมื่อมาตรการหนึ่งล้มเหลว มาตรการอีกด้านอาจยังช่วยจำกัดการเข้าถึง ตรวจจับ หรือกู้คืนได้ ชั้นต่าง ๆ อาจมีจุดพึ่งพาร่วมกัน จึงยังต้องตรวจหาจุดล้มเหลวเดี่ยว (**Single Point of Failure**) และทดสอบว่ามาตรการทำงานร่วมกันจริง

<figure class="re-figure">
<svg id="d1-defense-layers" viewBox="0 0 640 390" role="img" aria-label="เจ็ดตัวอย่างชั้นป้องกันเสริมกันรอบข้อมูล People and Policies, Perimeter, Network, Identity and Access, Endpoint, Application and Data, Resilience and Response ไม่มีลูกศรลำดับเวลา">
<g fill="none" stroke="var(--line)" stroke-width="2"><rect x="10" y="12" width="420" height="360" rx="8"/><path d="M10 62h420M10 112h420M10 162h420M10 212h420M10 262h420M10 312h420M430 190h50"/><rect x="480" y="145" width="150" height="90" rx="6" stroke="var(--blue)"/></g>
<g fill="var(--text)" font-size="20"><text x="30" y="45">People &amp; Policies</text><text x="30" y="95">Perimeter</text><text x="30" y="145">Network</text><text x="30" y="195">Identity &amp; Access</text><text x="30" y="245">Endpoint</text><text x="30" y="295">Application &amp; Data</text><text x="30" y="345">Resilience &amp; Response</text><text x="555" y="183" text-anchor="middle" font-weight="600">Protected</text><text x="555" y="214" text-anchor="middle" font-weight="600">Data</text></g>
</svg>
<figcaption>ทั้งเจ็ดเป็นตัวอย่างหมวดป้องกันที่เสริมกันรอบทรัพย์สิน จำนวนและการจัดชั้นขึ้นกับระบบจริง มาตรการอาจทำงานพร้อมกันและไม่มีชั้นใดรับประกันการป้องกันทุกกรณี</figcaption>
</figure>

| ชั้นป้องกันในตัวอย่าง | มาตรการและสิ่งที่ช่วยปกป้อง |
|---|---|
| **People & Policies** | วัฒนธรรมความปลอดภัย นโยบาย Security Awareness และ Phishing Training |
| **Perimeter** | Edge Routers, Firewalls, Next-Gen Firewall, DDoS Shield และ VPN Gateways คัดกรองการเข้าถึงจากภายนอก |
| **Network** | Segmentation, VLANs, Micro-segmentation, Inter-VLAN ACLs และ Internal IDS/IPS ช่วยจำกัด Blast Radius |
| **Identity & Access** | MFA, Least Privilege / PoLP และ Role-Based Access Control / RBAC จำกัดการเข้าถึงตามสิทธิ์ |
| **Endpoint** | Endpoint Detection & Response / EDR, Antivirus, Host Firewalls และ Host Patching ปกป้องเครื่องลูกข่ายและเซิร์ฟเวอร์ |
| **Application & Data** | Secure Coding, Web Application Firewall / WAF และ Encryption ทั้ง At-Rest กับ In-Transit ลดการเปิดรับช่องโหว่และปกป้องข้อมูล |
| **Resilience & Response** | Immutable Backups, Incident Response Plan / IRP และ Disaster Recovery Plan / DRP ช่วยตอบสนองและฟื้นตัวเมื่อเกิดเหตุ |

#### เมื่อพนักงานเปิดไฟล์ Phishing

พนักงานฝ่ายจัดซื้อทำงานจากบ้าน ได้รับ Spear Phishing ที่ปลอมมัลแวร์เป็นใบเสนอราคา `Invoice_October.pdf.exe` ตัวอย่างนี้แสดงจุดที่มาตรการหลายด้านอาจช่วยได้ และมีแขนงสมมติเมื่อมาตรการหนึ่งเอาไม่อยู่

- **Email Security Gateway** ตรวจ Sender Domain และติดป้าย `[EXTERNAL EMAIL]` เพื่อเตือนผู้รับ แต่พนักงานยังเผลอเปิดไฟล์ได้
- **Endpoint EDR Protection** ตรวจพบความพยายามรัน PowerShell ที่ผิดปกติและกักกันไฟล์ (Quarantine) ตามเงื่อนไขตรวจจับในกรณีนี้
- **Zero Trust Network Access / ZTNA** หากมัลแวร์ยังขโมยรหัสผ่านและพยายาม Lateral Movement ไปฐานข้อมูล ระบบตัวอย่างปฏิเสธคำขอเมื่อเครื่องไม่ผ่าน Posture Check และไม่ผ่านการยืนยัน MFA ซ้ำ พร้อมใช้ Microsegmentation จำกัดเส้นทาง
- **Data Encryption & SIEM Monitoring** ข้อมูลยังเข้ารหัสด้วย AES-256 และระบบส่งเหตุการณ์เชื่อมต่อผิดปกติให้ทีม SOC ตรวจสอบแบบเรียลไทม์ตามการเฝ้าระวังที่ตั้งไว้

ในผลลัพธ์ของตัวอย่างนี้ แม้ Endpoint จะถูกโจมตี องค์กรยังจำกัดเหตุไม่ให้กลายเป็นข้อมูลรั่วไหลครั้งใหญ่ได้ การเข้ารหัส การตรวจจับ และการบล็อกยังขึ้นกับกุญแจ การตั้งค่า และเงื่อนไขจริงของการโจมตี จึงต้องประเมินความเสี่ยงที่เหลือต่อไป

**Zero Trust เป็น Trust & Access Philosophy** ที่ประเมินการเข้าถึงตามบริบท ส่วน **Defense in Depth เป็น Architecture Strategy** ที่วางการป้องกันเสริมกันหลายชั้น ทั้งสองใช้ร่วมกันได้เพื่อลดความเสี่ยงเมื่อมีความผิดพลาดหรือมาตรการล้มเหลว

</section>


<section id="obj-1-2" class="reading-objective-section reading-structured-objective">

## Objective 1.2: Understand risk management concepts

การบริหารความเสี่ยงคือหัวใจของการตัดสินใจด้านความปลอดภัย องค์กรไม่สามารถกำจัดความเสี่ยงให้เป็นศูนย์ได้ แต่ต้องเข้าใจ วัดผล และจัดการให้อยู่ในระดับที่ยอมรับได้
<div id="topic-1-2-risk-components" class="reading-topic-anchor"></div>

### 1.2.1 Risk Definition & Core Components

สมมติว่าเซิร์ฟเวอร์ฐานข้อมูลอยู่ในห้องที่อาจน้ำท่วม ก่อนตัดสินใจว่าจะย้ายเครื่องหรือเพิ่มระบบสำรอง ให้ตอบสองคำถามกับเหตุการณ์เดียวกันก่อน

| คำถาม | สิ่งที่ต้องประเมิน |
|---|---|
| **Likelihood** · เหตุมีโอกาสเกิดแค่ไหน | ดูประวัติและสภาพแวดล้อม เช่น โอกาสที่น้ำจะเข้าถึงเครื่อง หรือโอกาสที่ภัยคุกคามจะใช้จุดอ่อนสำเร็จ |
| **Impact** · ถ้าเกิดแล้วจะเสียหายแค่ไหน | พิจารณาค่ากู้คืนและรายได้ที่เสียไป งานที่หยุดชะงัก ผลทางกฎหมาย และความเสียหายต่อชื่อเสียง |

**Risk Level** คือผลจากการพิจารณาทั้งสองด้านร่วมกันเพื่อจัดลำดับความสำคัญ ระบบเก่าที่มีช่องโหว่ร้ายแรง เปิดรับอินเทอร์เน็ต และเก็บข้อมูลสำคัญ เป็นตัวอย่างที่ทั้งโอกาสและผลกระทบอาจสูง

#### อ่าน Risk Matrix จากสองแกน

แบบจำลองเชิงคุณภาพอย่างง่ายแบบหนึ่งกำหนดคะแนนให้แต่ละด้าน แล้วใช้ $\text{Risk} \approx \text{Likelihood} \times \text{Impact}$ องค์กรกำหนดคำอธิบายคะแนนและเกณฑ์แบ่งระดับให้เหมาะกับงานของตน และอาจใช้วิธีประเมินอื่นได้

<div class="reading-table-wrapper" tabindex="0" role="region" aria-label="Risk Matrix ตัวอย่าง 5 คูณ 5" data-teaching-focus="risk-matrix">
<table style="width:100%;table-layout:fixed" aria-label="คะแนนความเสี่ยงตามแถว Likelihood และคอลัมน์ Impact">
<thead><tr><th scope="col" style="width:34%">Likelihood ↓<br>Impact →</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th></tr></thead>
<tbody>
<tr><th scope="row">1 · Rare</th><td style="background-color:color-mix(in srgb,var(--re-viz-green) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">1 L</td><td style="background-color:color-mix(in srgb,var(--re-viz-green) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">2 L</td><td style="background-color:color-mix(in srgb,var(--re-viz-green) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">3 L</td><td style="background-color:color-mix(in srgb,var(--re-viz-green) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">4 L</td><td style="background-color:color-mix(in srgb,var(--re-viz-blue) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">5 M</td></tr>
<tr><th scope="row">2 · Unlikely</th><td style="background-color:color-mix(in srgb,var(--re-viz-green) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">2 L</td><td style="background-color:color-mix(in srgb,var(--re-viz-green) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">4 L</td><td style="background-color:color-mix(in srgb,var(--re-viz-blue) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">6 M</td><td style="background-color:color-mix(in srgb,var(--re-viz-blue) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">8 M</td><td style="background-color:color-mix(in srgb,var(--re-viz-blue) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">10 M</td></tr>
<tr><th scope="row">3 · Possible</th><td style="background-color:color-mix(in srgb,var(--re-viz-green) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">3 L</td><td style="background-color:color-mix(in srgb,var(--re-viz-blue) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">6 M</td><td style="background-color:color-mix(in srgb,var(--re-viz-blue) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem"><strong>9 M</strong></td><td style="background-color:color-mix(in srgb,var(--re-viz-amber) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">12 H</td><td style="background-color:color-mix(in srgb,var(--re-viz-amber) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">15 H</td></tr>
<tr><th scope="row">4 · Likely</th><td style="background-color:color-mix(in srgb,var(--re-viz-green) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">4 L</td><td style="background-color:color-mix(in srgb,var(--re-viz-blue) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">8 M</td><td style="background-color:color-mix(in srgb,var(--re-viz-amber) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">12 H</td><td style="background-color:color-mix(in srgb,var(--re-viz-amber) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">16 H</td><td style="background-color:color-mix(in srgb,var(--re-viz-red) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">20 C</td></tr>
<tr><th scope="row">5 · Almost Certain</th><td style="background-color:color-mix(in srgb,var(--re-viz-blue) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">5 M</td><td style="background-color:color-mix(in srgb,var(--re-viz-blue) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">10 M</td><td style="background-color:color-mix(in srgb,var(--re-viz-amber) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">15 H</td><td style="background-color:color-mix(in srgb,var(--re-viz-red) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">20 C</td><td style="background-color:color-mix(in srgb,var(--re-viz-red) 15%,var(--panel));color:var(--text);text-align:center;padding:0.25rem">25 C</td></tr>
</tbody>
</table>
</div>

**แกน Impact** 1 Insignificant · 2 Minor · 3 Moderate · 4 Major · 5 Severe

**เกณฑ์สมมติเพื่อการเรียนรู้** 1–4 = L (Low), 5–11 = M (Medium), 12–19 = H (High), 20–25 = C (Critical) ทั้งสเกลและเกณฑ์นี้เป็นตัวอย่างขององค์กรสมมติ องค์กรอาจใช้เกณฑ์อื่นตามวัตถุประสงค์และดุลยพินิจ

ลองอ่านแถว **Possible (3)** ตัดกับคอลัมน์ **Moderate (3)** จะได้ **9 · Medium** คะแนนช่วยจัดลำดับเพื่อพิจารณาต่อ หากต้องการเทียบความเสียหายเป็นเงิน ให้เริ่มจากมูลค่าที่คาดว่าจะเสียต่อเหตุหนึ่งครั้ง

<div id="topic-1-2-quantitative-risk" class="reading-topic-anchor"></div>

### 1.2.2 Quantitative Risk Analysis & Formulas

เซิร์ฟเวอร์ฐานข้อมูลมี **Asset Value (AV)** หรือมูลค่าทรัพย์สิน **&#36;10,000** หากน้ำท่วม คาดว่าจะสูญเสียมูลค่า 50% ของเครื่อง **Exposure Factor (EF)** จึงเท่ากับ **0.50** เราจะประมาณเงินที่เสียต่อครั้งก่อน แล้วจึงใช้ความถี่เพื่อประมาณความเสียหายต่อปี

#### SLE · คาดว่าจะเสียเท่าไรต่อครั้ง

**Single Loss Expectancy (SLE)** คือความเสียหายทางการเงินที่คาดจากเหตุหนึ่งครั้ง

<div class="reading-formula-equation" data-teaching-focus="sle-example">

$SLE = AV \times EF$

$\$10{,}000 \times 0.50 = \$5{,}000$ **ต่อครั้ง**

</div>

ตัวเลขนี้ใช้ EF ที่ประเมินไว้ ความเสียหายของน้ำท่วมแต่ละครั้งอาจมากหรือน้อยกว่า &#36;5,000 ได้ ถ้าคาดว่าเครื่องเดิมเสียมูลค่าทั้งหมด EF จะเป็น 100% และ SLE เป็น &#36;10,000 ต่อครั้ง ส่วนอาคารอีกแห่งที่น้ำท่วมจนเสียมูลค่า 70% ก็ใช้ EF 0.70 กับมูลค่าของอาคารนั้น

<h4 id="d1-aro-explanation">ARO · คาดว่าจะเกิดบ่อยแค่ไหน</h4>

**Annualized Rate of Occurrence (ARO)** คือความถี่ที่คาดเฉลี่ยในหน่วย **ครั้งต่อปี** หากสมมติว่าเกิดหนึ่งครั้งในรอบหลายปี ให้หารหนึ่งด้วยจำนวนปีในรอบนั้น

<div data-teaching-focus="aro-frequency">

| ความถี่โดยประมาณ | ARO (ครั้ง/ปี) |
|---|---:|
| ปีละสองครั้ง | 2 |
| ปีละครั้ง | 1 |
| เฉลี่ยหนึ่งครั้งในสองปี | 0.5 |
| เฉลี่ยหนึ่งครั้งในห้าปี | 0.2 |
| เฉลี่ยหนึ่งครั้งในสิบปี | 0.1 |

<p>ค่า <strong>0.2 ครั้ง/ปี</strong> อธิบายความถี่เฉลี่ยระยะยาว เหตุอาจเกิดเร็วกว่าหรือช้ากว่าปีที่ห้า และอาจไม่เกิดในช่วงที่วางแผนไว้เลย</p>
</div>

#### ALE · คาดว่าจะเสียเฉลี่ยเท่าไรต่อปี

**Annualized Loss Expectancy (ALE)** คือประมาณการความเสียหายเฉลี่ยต่อปี สองพื้นที่อาจมี SLE เท่ากันแม้ค่าความถี่น้ำท่วมต่างกัน

<div data-teaching-focus="ale-pipeline">

| คำนวณ | แทนค่า | ผลลัพธ์ |
|---|---|---|
| $SLE = AV \times EF$ | $\$10{,}000 \times 0.50$ | **&#36;5,000 ต่อครั้ง** |
| $ALE = SLE \times ARO$ · เหตุบ่อย | $\$5{,}000 \times 2$ | **&#36;10,000 ต่อปี** |
| $ALE = SLE \times ARO$ · เหตุเกิดน้อย | $\$5{,}000 \times 0.2$ | **&#36;1,000 ต่อปี** |

</div>

หน่วยของสูตรที่สองคือ **เงินต่อครั้ง × ครั้งต่อปี = เงินต่อปี** ค่าเฉลี่ย &#36;1,000 ต่อปีจึงใช้เปรียบเทียบทางเลือกได้ แม้บางปีจะไม่มีความเสียหายจริงเลย ตัวอย่างเดียวกันใช้กับแผ่นดินไหวได้ หากคาดความเสียหาย &#36;5,000 ต่อครั้งและความถี่ 5 ครั้งต่อปี จะได้ ALE &#36;25,000 ต่อปี

<details class="re-self-check">
<summary>ถ้า ARO เป็น 0.5 ครั้งต่อปี เซิร์ฟเวอร์เดิมมี ALE เท่าไร</summary>
<p>SLE ยังเท่ากับ &#36;5,000 ต่อครั้ง คูณ 0.5 ครั้งต่อปี ได้ ALE &#36;2,500 ต่อปี</p>
</details>

ในอีกตัวอย่างหนึ่ง หาก AV เท่ากับ 1,000,000 บาท และ EF เท่ากับ 20% จะได้ SLE 200,000 บาทต่อครั้ง ที่ ARO 0.5 ครั้งต่อปี จะได้ ALE 100,000 บาทต่อปี วิธีคำนวณนี้ใช้เพื่อประมาณผลกระทบทางการเงินตามสมมติฐานที่กำหนด

#### คิดความคุ้มค่าจากส่วนที่ลดได้

**Annual Loss-Reduction Benefit** คือ ALE ก่อนใช้มาตรการลบ ALE หลังใช้มาตรการ **Net Annual Benefit** คือผลประโยชน์นั้นลบต้นทุนมาตรการต่อปี ฐานเปรียบเทียบคือเงินที่คาดว่าจะประหยัดได้จริงจากมาตรการตามสมมติฐาน

<div data-teaching-focus="negative-net-benefit">

| กรณีมาตรการราคา &#36;5,000/ปี | USD/ปี |
|---|---:|
| ALE ก่อนใช้ | 10,000 |
| ALE หลังใช้ | 9,000 |
| ความเสียหายที่คาดว่าจะลดได้ | 1,000 |
| ต้นทุนมาตรการ | 5,000 |
| **ผลประโยชน์สุทธิ** | **−4,000** |

</div>

มาตรการนี้มีราคาต่ำกว่า ALE เดิม แต่ลดความเสียหายได้เพียง &#36;1,000 ต่อปี ส่วนมาตรการราคา **&#36;25,000 ต่อปี** ที่ใช้กับ ALE เดิม &#36;10,000 ต่อปี ก็เกินประโยชน์สูงสุดจากความเสี่ยงรายการนี้แม้จะลด ALE เหลือศูนย์ กฎหมาย สัญญา ความปลอดภัยของบุคคล และภารกิจองค์กรยังอาจเป็นเหตุให้ต้องลงทุนแม้ผลสุทธิทางการเงินติดลบ

#### Cloud Snapshot Replication คุ้มกับร้านค้าออนไลน์หรือไม่

บริษัท E-Commerce มีฐานข้อมูลคำสั่งซื้อและบัญชีลูกค้ามูลค่า &#36;200,000 และยังไม่มีระบบสำรองข้อมูลอัตโนมัติบนคลาวด์ หากฮาร์ดแวร์เสียหายรุนแรง บริษัทอาจสูญข้อมูลและโอกาสขาย ทีมประเมินว่าการทำ Automated Cloud Snapshot Replication ลด EF จาก 40% เหลือ 5% โดยใช้ความถี่ฮาร์ดแวร์เสียค่าเดิมที่ 0.5 ครั้งต่อปี

| ตัวแปร | ก่อนใช้ | หลังใช้ |
|---|---:|---:|
| AV | &#36;200,000 | &#36;200,000 |
| EF | 40% | 5% |
| SLE · USD/ครั้ง | 80,000 | 10,000 |
| ARO · ครั้ง/ปี | 0.5 | 0.5 |
| ALE · USD/ปี | 40,000 | 5,000 |

<figure class="re-figure">
<svg id="d1-ale-safeguard-roi" class="reading-diagram-svg" viewBox="0 0 520 245" role="img" aria-label="ก่อนใช้ 40,000 ดอลลาร์ต่อปี หลังใช้รวม 15,000 ดอลลาร์ต่อปี แบ่งเป็น ALE คงเหลือ 5,000 และต้นทุนควบคุม 10,000 ส่วนต่าง 25,000 เป็นผลประโยชน์สุทธิ">
<g fill="var(--text)" font-size="17">
<text x="26" y="26" font-weight="600">ก่อนใช้ · ALE 40,000 USD/ปี</text>
<text x="26" y="111" font-weight="600">หลังใช้ · รวม 15,000 USD/ปี</text>
<text x="26" y="238" text-anchor="middle">0</text>
<text x="146" y="238" text-anchor="middle">10k</text>
<text x="266" y="238" text-anchor="middle">20k</text>
<text x="386" y="238" text-anchor="middle">30k</text>
<text x="506" y="238" text-anchor="end">40k</text>
</g>
<path d="M26 37v178h480M146 207v8M266 207v8M386 207v8M506 207v8" fill="none" stroke="var(--text-dim)" stroke-width="1.5"/>
<rect x="26" y="42" width="480" height="25" fill="var(--re-viz-amber)"/>
<rect x="26" y="126" width="60" height="25" fill="var(--re-viz-amber)"/>
<rect x="86" y="126" width="120" height="25" fill="var(--re-viz-blue)"/>
<path d="M206 165v10h300v-10" fill="none" stroke="var(--re-viz-green)" stroke-width="2"/>
<text x="356" y="200" fill="var(--re-viz-green)" font-size="19" font-weight="700" text-anchor="middle">+25,000 USD/ปี</text>
</svg>
<figcaption>ทั้งสองแท่งเริ่มที่ศูนย์บนสเกลเดียวกัน สีเหลืองคือ ALE สีฟ้าคือต้นทุนมาตรการ หลังใช้เหลือ ALE 5,000 บวกต้นทุน 10,000 เท่ากับ 15,000 USD/ปี วงเล็บใต้พื้นที่ว่างแสดงส่วนต่างที่คาดว่าจะประหยัดได้</figcaption>
</figure>

ALE ลดลง **&#36;35,000 ต่อปี** หักต้นทุนมาตรการ **&#36;10,000 ต่อปี** เหลือผลประโยชน์สุทธิที่ประเมินได้ **+&#36;25,000 ต่อปี** ตัวเลขสนับสนุนการลงทุนภายใต้สมมติฐานนี้ ผู้บริหารยังต้องทดสอบการกู้คืนจริง ติดตามประสิทธิผลและค่าใช้จ่าย แล้วปรับประมาณการเมื่อข้อมูลเปลี่ยน

<div id="topic-1-2-risk-lifecycle" class="reading-topic-anchor"></div>

### 1.2.3 Risk Management Lifecycle

เดือนก่อนองค์กรอาจยอมรับความเสี่ยงของเซิร์ฟเวอร์หนึ่งเครื่องได้ แต่เมื่อย้ายบริการสำคัญมาลงเครื่องเดิม ผลกระทบอาจเปลี่ยน การบริหารความเสี่ยงจึงต้องวนกลับมาทบทวนทั้งข้อมูลและการตัดสินใจ

<figure class="re-figure">
<svg id="d1-risk-learning-cycle" class="reading-diagram-svg" viewBox="0 0 520 292" role="img" aria-label="วงจร Identify, Assess, Treat, Monitor แล้ววนกลับไป Identify การสื่อสารและรายงานเกิดตลอดวงจร">
<g fill="none" stroke="var(--blue)" stroke-width="2.5">
<path d="M158 55H340M452 78V200M355 234H168M68 200V78"/>
<polyline points="330,49 340,55 330,61"/><polyline points="446,190 452,200 458,190"/><polyline points="178,228 168,234 178,240"/><polyline points="62,88 68,78 74,88"/>
</g>
<g fill="var(--text)" text-anchor="middle" font-size="18">
<text x="93" y="47" font-weight="700">Identify</text><text x="93" y="70">ค้นหาและบันทึก</text>
<text x="424" y="47" font-weight="700">Assess</text><text x="424" y="70">ประเมินและจัดลำดับ</text>
<text x="424" y="227" font-weight="700">Treat</text><text x="424" y="251">เลือกวิธีรับมือ</text>
<text x="93" y="227" font-weight="700">Monitor</text><text x="93" y="251">ติดตามและทบทวน</text>
</g>
<rect x="123" y="106" width="274" height="77" rx="12" fill="var(--panel-2)" stroke="var(--line)"/>
<text x="260" y="138" text-anchor="middle" font-size="21" fill="var(--text)" font-weight="700">Communicate &amp; Report</text>
<text x="260" y="164" text-anchor="middle" font-size="17" fill="var(--text)">สื่อสารตลอดวงจร</text>
</svg>
<figcaption>ผลจาก Monitor กลับไปปรับรายการความเสี่ยงและการประเมิน ผู้บริหารและผู้มีส่วนได้เสียใช้ข้อมูลที่สื่อสารระหว่างทางเพื่อตัดสินใจและจัดสรรทรัพยากร</figcaption>
</figure>

- **Identify** เริ่มจากกำหนดขอบเขตธุรกิจและผู้เกี่ยวข้อง แล้วค้นหาและบันทึกทรัพย์สิน เช่น ฐานข้อมูลลูกค้าหรือเซิร์ฟเวอร์ ภัย เช่น ผู้โจมตี มัลแวร์ แรนซัมแวร์หรือน้ำท่วม จุดอ่อน เช่น ระบบขาดแพตช์ รหัสผ่านอ่อนหรือการตั้งค่าผิด และผลที่อาจตามมา เช่น ข้อมูลรั่ว ค่าเสียหาย ระบบหยุดงานหรือชื่อเสียงเสียหาย
- **Assess / Analyze** วิเคราะห์โอกาสและผลกระทบโดยคำนึงถึงมาตรการที่มีอยู่ แล้วเทียบกับเกณฑ์ที่ยอมรับได้ การประเมินเชิงคุณภาพอาจอาศัยดุลยพินิจผู้เชี่ยวชาญหรือการระดมความคิดเห็นเพื่อจัดระดับสูง กลาง ต่ำ เมื่อไม่มีข้อมูลตัวเลขละเอียดหรือไม่จำเป็นต้องใช้ ส่วนการประเมินเชิงปริมาณอาศัยข้อมูลและสมมติฐานที่วัดได้เพื่อประมาณค่า เช่น SLE และ ALE
- **Treat / Respond** เลือกว่าจะหลีกเลี่ยง ลด แบ่งภาระ หรือยอมรับความเสี่ยงตามบริบท
- **Monitor & Review** ตรวจว่ามาตรการยังได้ผล ธุรกิจหรือระบบเปลี่ยนไปอย่างไร และความเสี่ยงที่เคยยอมรับยังอยู่ในกรอบหรือไม่

ทบทวนเมื่อมี **เทคโนโลยีใหม่ อัปเกรดซอฟต์แวร์ครั้งใหญ่ กฎหมายหรือข้อบังคับใหม่ หรือภัยและช่องโหว่ที่เพิ่งพบ** รวมถึงช่องโหว่ zero-day รายงานระบุความเสี่ยงที่พบ สถานะ ผลกระทบที่อาจเกิด และสิ่งที่ทำเพื่อลดความเสี่ยง เพื่อให้ผู้รับรายงานเห็นสถานการณ์และเลือกจุดที่จะจัดสรรทรัพยากรได้

ภาพนี้เป็นแบบจำลองเพื่อการเรียนรู้ กรอบงานอาจจัดกลุ่มต่างกัน เช่น [NIST SP 800-39](https://csrc.nist.gov/pubs/sp/800/39/final) ใช้ **Frame, Assess, Respond และ Monitor**

<div id="topic-1-2-risk-treatment" class="reading-topic-anchor"></div>

### 1.2.4 Risk Treatment: The 4 Responses

เมื่อรู้แล้วว่าอะไรอาจเสียหายและเสียหายแค่ไหน ให้ดูว่าองค์กรจะเปลี่ยน **กิจกรรม โอกาสหรือผลกระทบ ผู้รับภาระ หรือการตัดสินใจรับความเสี่ยง** การกระทำคือสิ่งที่ใช้แยกคำตอบทั้งสี่แบบ

<h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12l2 2v12l-2 2H6l-2-2V6zM9 9h6v6H9z"/></svg> Avoidance · หยุดกิจกรรม</h4>

ยุติกิจกรรมที่ก่อความเสี่ยงเป้าหมาย เช่น งดให้บริการในภูมิภาคที่มีความเสี่ยงสูงจากสงครามหรือภัยไซเบอร์ เลิกใช้ผู้ขายที่มีประวัติความปลอดภัยไม่ดี หรือเลิกใช้ซอฟต์แวร์ที่มีช่องโหว่ร้ายแรงและไม่มีแพตช์ องค์กรพ้นความเสี่ยงจากกิจกรรมที่ยุติ แต่ยังต้องประเมินความเสี่ยงของทางเลือกใหม่และกิจกรรมอื่น

<h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6zM8 12l3 3 5-6"/></svg> Mitigation · ลดความเสี่ยง</h4>

ทำกิจกรรมต่อพร้อมมาตรการที่ลดโอกาสเกิด ลดผลกระทบ หรือช่วยทั้งสองอย่าง เช่น ใช้ Next-Gen Firewall, บังคับ MFA, ใช้ Antivirus หรือ EDR บนเครื่องผู้ใช้ จัดการแพตช์อย่างสม่ำเสมอ แบ่งเครือข่าย สำรองข้อมูล หรือเข้ารหัสข้อมูล แล้วตรวจว่ามาตรการเปลี่ยนความเสี่ยงได้ตามที่คาด

<h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h16m-4-4 4 4-4 4M21 16H5m4-4-4 4 4 4"/></svg> Transfer / Sharing · แบ่งภาระ</h4>

ให้บุคคลที่สามรับภาระบางส่วนตามข้อตกลง เช่น ซื้อ Cyber Insurance หรือทำสัญญากับ Cloud Provider หรือ MSSP โดยกำหนดระดับบริการ (SLA) การจ้างภายนอกอาจแบ่งหน้าที่และภาระตามสัญญา จึงต้องคิดเบี้ยประกันหรือค่าบริการด้วย องค์กรยังมีหน้าที่กำกับผู้ให้บริการและรับผิดชอบตามกฎหมายที่เกี่ยวข้อง

<div data-teaching-focus="cyber-insurance">

| ประกันอาจรับภาระ | สิ่งที่องค์กรยังต้องจัดการ |
|---|---|
| ความเสียหายทางการเงินจากเหตุที่กรมธรรม์คุ้มครอง เช่น ข้อมูลรั่วหรือระบบถูกโจมตี จ่ายตามเงื่อนไข วงเงิน และข้อยกเว้น | แก้ช่องโหว่ทางเทคนิค ฟื้นความไว้วางใจและชื่อเสียง รับผิดชอบการกำกับดูแลและหน้าที่ตามกฎหมาย |

</div>

<h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3h8v4H8zM8 5H5v16h14V5h-3M8 14l3 3 5-6"/></svg> Acceptance · อนุมัติให้รับความเสี่ยงไว้</h4>

ผู้มีอำนาจพิจารณาแล้วเลือกถือความเสี่ยงไว้โดยยังไม่เพิ่มมาตรการ เช่น โอกาสหรือผลกระทบต่ำ ความเสี่ยงอยู่ในกรอบ หรือค่าใช้จ่ายสูงเกินผลประโยชน์ที่คาดว่าจะลดได้ เซิร์ฟเวอร์ทดสอบภายในที่ไม่มีข้อมูลสำคัญมี ALE **&#36;50/ปี** ส่วนอุปกรณ์ป้องกันมีต้นทุน **&#36;2,000/ปี** ผู้บริหารจึงลงนามอนุมัติรับความเสี่ยงในกรณีนี้หลังพิจารณาข้อจำกัดด้านกฎหมาย สัญญา ความปลอดภัยและภารกิจ ต้นทุนเป็นเพียงข้อมูลประกอบการอนุมัติ

บางระบบบน LAN ส่วนตัวอาจมีโอกาสถูก DoS จากอินเทอร์เน็ตต่ำ แต่ยังต้องตรวจเส้นทางอื่นที่อาจทำให้บริการหยุดได้ ในตัวอย่างต้นทุน หากความเสียหายจาก DoS ที่มาตรการลดได้สูงสุดอยู่ที่ &#36;5,000 และมาตรการราคา &#36;7,000 **บนฐานเวลาเดียวกัน** เหตุผลด้านการเงินเพียงอย่างเดียวไม่สนับสนุนการลงทุน ผู้มีอำนาจยังต้องพิจารณากรอบความเสี่ยงและผลกระทบอื่นก่อนอนุมัติ

#### สี่การตัดสินใจในโครงการย้ายขึ้นคลาวด์

สถาบันการเงินกำลังพัฒนาแอปธุรกรรมออนไลน์บนคลาวด์ และพบความเสี่ยงหลายด้านในโครงการเดียว แต่ละการตัดสินใจจัดการปัญหาคนละเรื่อง ทีมจึงใช้หลายแนวทางร่วมกันตามระดับความเสี่ยง ต้นทุน และ Risk Appetite

<div data-teaching-focus="cloud-migration">

| การตัดสินใจ | เหตุผล |
|---|---|
| **Avoid** · ยกเลิกฟีเจอร์เก็บเลขบัตรบนเซิร์ฟเวอร์ของตนที่ฝ่ายการตลาดเสนอ ใช้ Payment Gateway ภายนอกที่สอดคล้องกับ PCI DSS | ถอนกิจกรรมจัดเก็บที่ประเมินว่าเสี่ยงสูง ยังต้องประเมินและติดตามความเสี่ยงจากผู้ให้บริการ |
| **Mitigate** · ใช้ TLS 1.3, WAF, การเข้ารหัสฐานข้อมูล และ MFA | TLS ปกป้องข้อมูลระหว่างส่งและลดความเสี่ยงจากการดักกลางทางเมื่อกำหนดค่าและตรวจสอบปลายทางอย่างถูกต้อง WAF ช่วยกรองคำขอเว็บ การเข้ารหัสฐานข้อมูลปกป้องข้อมูลที่จัดเก็บ และ MFA ลดความเสี่ยงจากการใช้รหัสผ่านที่รั่ว |
| **Transfer** · ทำประกันไซเบอร์วงเงิน **50 ล้านบาท** เผื่อผลกระทบจากข้อมูลลูกค้ารั่วครั้งใหญ่ | แบ่งภาระค่าเสียหายที่เข้าเงื่อนไข วงเงินเป็นเพดานความคุ้มครองตามสัญญา ยอดจ่ายจริงและหน้าที่ตามกฎหมายต้องพิจารณาแยกกัน |
| **Accept** · ผู้บริหารลงนามรับ Network Latency ข้ามภูมิภาค **0.05 วินาที (50 มิลลิวินาที)** ภายในกรอบที่อนุมัติ | ผลทดสอบของกรณีนี้ไม่พบผลกระทบต่อประสบการณ์ผู้ใช้ที่มีนัยสำคัญ และต้นทุนคู่สาย Dedicated สูงเกินความจำเป็น |

</div>

| คำสำคัญในข้อสอบ | พิจารณาจากการกระทำ |
|---|---|
| Eliminate, Terminate, Drop, Cancel activity, Stop service | **Avoid** · ยุติกิจกรรมที่สร้างความเสี่ยง |
| Implement safeguards, Controls, Reduce, Lower likelihood/impact | **Mitigate** · ปรับโอกาสหรือผลกระทบด้วยมาตรการ |
| Cyber Insurance, Warranty, Third-party contract, Financial shift | **Transfer** · แบ่งภาระตามข้อตกลง |
| Acknowledge, Retain, Tolerate, Formal executive sign-off, Low risk | **Accept** · ผู้มีอำนาจอนุมัติให้รับไว้ |

<div id="topic-1-2-inherent-residual-risk" class="reading-topic-anchor"></div>

### 1.2.5 Inherent Risk, Residual Risk, Risk Appetite & Tolerance

ก่อนพิจารณามาตรการควบคุม ให้ถามว่า **ความเสี่ยงของกิจกรรมนี้สูงแค่ไหน** หลังพิจารณามาตรการแล้ว ให้ถามอีกครั้งว่า **ยังเสี่ยงแค่ไหน และอยู่ในกรอบที่อนุมัติไว้หรือไม่** คำถามสองชุดนี้ช่วยแยกศัพท์ทั้งสี่คำ

#### ประเมินก่อนและหลังควบคุม

<div data-teaching-focus="inherent-residual">

| ก่อนพิจารณามาตรการ | หลังพิจารณาประสิทธิผลของมาตรการ |
|---|---|
| **Inherent Risk** · ความเสี่ยงดั้งเดิม ระบบใช้รหัสผ่านและมีความเสี่ยงสูงต่อการยึดบัญชีเมื่อข้อมูลยืนยันตัวตนรั่ว | **Residual Risk** · ความเสี่ยงที่ประเมินใหม่หลังคำนึงถึง MFA การใช้รหัสผ่านที่ขโมยมาเพียงอย่างเดียวเข้าระบบได้ยากขึ้น แต่ยังมีความเสี่ยงจากภัยที่เกี่ยวข้อง |

</div>

ตัวอย่างเช่น วิธี MFA บางแบบยังเสี่ยงต่อ **Adversary-in-the-Middle phishing** ขณะที่ MFA แบบผูกกับต้นทางมีความต้านทานฟิชชิงสูงกว่า ส่วนการขโมยเซสชัน (Session Theft) ยังเป็นอีกความเสี่ยงที่ต้องประเมิน ทีมจึงประเมินโอกาสและผลกระทบที่ยังเหลือโดยดูวิธีใช้งานจริงและใช้โมเดลที่เหมาะกับความเสี่ยง การเอาคะแนนก่อนใช้มาลบคะแนนมาตรการโดยตรงอาจให้ความหมายผิด โดยเฉพาะเมื่อคะแนนมาจากสเกลลำดับ

#### ทิศทางขององค์กรกับขอบเขตของบริการ

| คำ | ใช้ตัดสินใจระดับใด | ตัวอย่างสมมติของธนาคาร |
|---|---|---|
| **Risk Appetite** · ความเต็มใจรับความเสี่ยง | ทิศทางกว้างเกี่ยวกับประเภทและปริมาณความเสี่ยงที่พร้อมเปิดรับหรือถือไว้เพื่อให้บรรลุเป้าหมายธุรกิจ | มีความเต็มใจต่ำต่อการหยุดชะงักของบริการธุรกรรมสำคัญ |
| **Risk Tolerance** · ขอบเขตที่ยอมรับได้ | เกณฑ์หรือช่วงความเบี่ยงเบนที่ยอมให้เกิดในบริการ ระบบ หรือโครงการหนึ่ง วัดได้เจาะจงกว่าเมื่อมีตัวชี้วัดเหมาะสม | กำหนดเวลาหยุดชะงักสะสมของบริการไว้ไม่เกิน **15 นาทีต่อเดือน** |

อีกบริบทหนึ่งคือองค์กรที่มี Appetite ต่ำต่อข้อมูลสุขภาพรั่วไหลและกำหนด Tolerance เข้มงวดต่อการเข้าถึงโดยไม่มีสิทธิ์ ตัวเลข 15 นาทีในตัวอย่างธนาคารเป็นเกณฑ์สมมติเพื่อการเรียนรู้ องค์กรกำหนดขอบเขตให้สอดคล้องกับวัตถุประสงค์และข้อผูกพันจริง ส่วน Risk Appetite อาจระบุเป็นนโยบายเชิงคุณภาพได้

#### ตัดสินใจอย่างไรเมื่อยังมีความเสี่ยงเหลือ

<figure class="re-figure">
<svg id="d1-residual-risk-decision" class="reading-diagram-svg" viewBox="0 0 520 405" role="img" aria-label="แบบจำลองหลังวางมาตรการ ประเมิน inherent risk ใช้มาตรการ ประเมิน residual risk และเทียบขอบเขตที่อนุมัติ หากอยู่ในกรอบให้ผู้มีอำนาจพิจารณายอมรับ บันทึก และติดตาม หากเกินกรอบให้เลือกจัดการต่อแล้วประเมินใหม่">
<g fill="none" stroke="var(--text-dim)" stroke-width="2">
<path d="M260 42v21m0 39v23m0 40v25m0 58v19H127v42m133-42h133v42"/>
<polyline points="254,54 260,63 266,54"/><polyline points="254,116 260,125 266,116"/><polyline points="254,181 260,190 266,181"/>
<polyline points="121,300 127,309 133,300"/><polyline points="387,300 393,309 399,300"/>
<path d="M492 340h18V146H354" stroke-dasharray="5 4"/><polyline points="364,140 354,146 364,152"/>
</g>
<polygon points="260,190 405,219 260,248 115,219" fill="var(--panel-2)" stroke="var(--blue)" stroke-width="2"/>
<g text-anchor="middle" fill="var(--text)" font-size="18">
<text x="260" y="34" font-weight="600">Inherent Risk</text><text x="260" y="91">ใช้มาตรการควบคุม</text>
<text x="260" y="153" font-weight="600">ประเมิน Residual Risk</text><text x="260" y="225" font-weight="600">อยู่ในกรอบที่อนุมัติ?</text>
<text x="74" y="293">อยู่ในกรอบ</text><text x="448" y="293">เกินกรอบ</text>
<text x="127" y="333" font-weight="600">พิจารณาอนุมัติรับ</text><text x="127" y="361">บันทึกและติดตาม</text>
<text x="396" y="333" font-weight="600">เลือกจัดการต่อ</text><text x="396" y="361">ลด · แบ่งภาระ · หลีกเลี่ยง</text>
</g>
</svg>
<figcaption>ภาพนี้แสดงการประเมินหลังเลือกใช้มาตรการแล้ว องค์กรอาจเลือกหลีกเลี่ยงหรือแบ่งภาระตั้งแต่ต้นตามบริบทได้</figcaption>
</figure>

- **อยู่ในกรอบ** ให้เจ้าของความเสี่ยงหรือผู้บริหารที่ได้รับมอบหมายพิจารณาและอนุมัติตามนโยบาย อัปเดต **Risk Register** ด้วยเหตุผลและเงื่อนไขที่อนุมัติ แล้วติดตามต่อและทบทวนเมื่อสภาพแวดล้อมเปลี่ยน คะแนนที่อยู่ในกรอบเป็นข้อมูลให้ผู้มีอำนาจตัดสินใจ
- **เกินกรอบ** ให้เลือกทางจัดการเพิ่มตามสาเหตุ เช่น ลดความเสี่ยง แบ่งภาระกับบุคคลที่สาม หรือยุติกิจกรรมที่สร้างความเสี่ยง บันทึกการตัดสินใจแล้วประเมินความเสี่ยงที่เหลืออีกครั้ง

</section>

<section id="obj-1-3" class="reading-objective-section reading-structured-objective">

## Objective 1.3: Understand governance concepts

การกำกับดูแลความมั่นคงปลอดภัยสารสนเทศ (Security Governance) คือการกำหนดทิศทาง โครงสร้างอำนาจหน้าที่ และกติกาเพื่อให้มั่นใจว่ากิจกรรมด้านความปลอดภัยสอดคล้องกับเป้าหมายทางธุรกิจและกฎหมาย
<div id="topic-1-3-governance-fundamentals" class="reading-topic-anchor"></div>

### 1.3.1 Security Governance Fundamentals

**Security Governance** คือระบบความสัมพันธ์และกระบวนการที่คณะกรรมการบริหารและผู้บริหารระดับสูงใช้ในการ **ชี้นำ (Direct), ควบคุม (Control), และติดตามตรวจสอบ (Hold Accountable)** การดำเนินงานด้านความปลอดภัย

<h4 class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>แกนหลักของ Governance:</h4>
**Governance = Direction + Oversight + Accountability**

> **ข้อสอบมักถามความแตกต่าง:**  
> ผู้บริหารระดับสูงที่ทำหน้าที่ Governance **ไม่ใช่ผู้ที่ลงไปคอนฟิก Firewall หรือตั้งกฎบนเราเตอร์ด้วยตนเอง** แต่เป็นผู้กำหนดนโยบาย ทิศทาง การจัดสรรงบประมาณ การแต่งตั้งผู้รับผิดชอบ และการตรวจสอบว่าองค์กรกำลังมุ่งหน้าไปในทิศทางที่ถูกต้อง

<div id="topic-1-3-laws-regulations" class="reading-topic-anchor"></div>

### 1.3.2 Laws and Regulations

กฎหมายและข้อบังคับคือ **ข้อกำหนดที่มีผลผูกพันตามกฎหมาย (Legally Enforceable Requirements)** หากฝ่าฝืนจะมีบทลงโทษทั้งทางแพ่ง ทางอาญา หรือค่าปรับมหาศาล

<h4 class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>ตัวอย่างสำคัญที่มักพบในสื่อการเรียนและการสอบ:</h4>

<div class="reading-concept-item">
  <h5 class="reading-concept-heading">GDPR (General Data Protection Regulation)</h5>
  <p>GDPR คุ้มครองข้อมูลส่วนบุคคลตามขอบเขตการใช้บังคับของกฎหมาย เช่น การประมวลผลในบริบทกิจกรรมของสถานประกอบการในสหภาพยุโรป หรือการเสนอสินค้า/บริการแก่บุคคลที่อยู่ในสหภาพยุโรปหรือเฝ้าติดตามพฤติกรรมของบุคคลที่เกิดขึ้นที่นั่นตามเงื่อนไข Article 3 การมีสัญชาติ EU เพียงอย่างเดียวไม่ใช่เกณฑ์ตัดสิน</p>
</div>

<div class="reading-concept-item">
  <h5 class="reading-concept-heading">HIPAA (Health Insurance Portability and Accountability Act)</h5>
  <p>กฎหมายในสหรัฐอเมริกาที่เน้นการคุ้มครองข้อมูลสุขภาพของผู้ป่วย (Protected Health Information - PHI)</p>
</div>

<div class="reading-concept-item">
  <h5 class="reading-concept-heading">PCI DSS (Payment Card Industry Data Security Standard)</h5>
  <p>มาตรฐานความปลอดภัยสำหรับองค์กรที่มีการจัดเก็บ ประมวลผล หรือส่งต่อข้อมูลบัตรเครดิต/เดบิต (แม้จะเป็นมาตรฐานของกลุ่มอุตสาหกรรม แต่มีผลบังคับใช้ผ่านสัญญาระหว่างธนาคารและผู้ให้บริการ)</p>
</div>

<div class="reading-callout tip">
  <div class="reading-callout-header">
    <svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
    <span>หลักสำคัญเรื่องความสอดคล้อง (Applicability)</span>
  </div>
  <p>องค์กรแต่ละแห่งไม่ได้มีหน้าที่ต้องปฏิบัติตามกฎหมายหรือข้อบังคับทุกตัวบนโลก แต่ต้องพิจารณาจาก <strong>พื้นที่ตั้งทางภูมิศาสตร์ (Geography), อุตสาหกรรม (Industry), และประเภทของข้อมูล (Data Type)</strong> ที่ตนเองครอบครอง</p>
</div>

<div id="topic-1-3-security-frameworks" class="reading-topic-anchor"></div>

### 1.3.3 Security Frameworks

**Security Framework** คือโครงสร้างหรือพิมพ์เขียวที่เป็นระบบ (Structured Blueprint) สำหรับใช้เป็นแนวทางในการสร้าง ปรับปรุง และประเมินโปรแกรมความปลอดภัยขององค์กร

<h4 class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>ตัวอย่าง Framework ที่เป็นที่ยอมรับระดับสากล:</h4>

<div class="reading-concept-item">
  <h5 class="reading-concept-heading">NIST Cybersecurity Framework (NIST CSF)</h5>
  <p>กรอบการดำเนินงานยอดนิยม ประกอบด้วยฟังก์ชันหลัก (Identify, Protect, Detect, Respond, Recover, Govern) ช่วยให้องค์กรประเมินช่องว่างและยกระดับความมั่นคงปลอดภัย</p>
</div>

<div class="reading-concept-item">
  <h5 class="reading-concept-heading">ISO/IEC 27001</h5>
  <p>มาตรฐานสากลว่าด้วยการจัดทำ นำไปปฏิบัติ บำรุงรักษา และปรับปรุง <strong>ระบบบริหารจัดการความมั่นคงปลอดภัยสารสนเทศ (Information Security Management System - ISMS)</strong> มุ่งเน้นการบริหารความเสี่ยงและกระบวนการอย่างต่อเนื่อง</p>
</div>

<div class="reading-concept-item">
  <h5 class="reading-concept-heading">CIS Controls (Center for Internet Security Controls)</h5>
  <p>รายการแนวทางปฏิบัติและมาตรการป้องกันความปลอดภัยที่ได้รับการจัดลำดับความสำคัญตามความเร่งด่วน (Prioritized Safeguards) เพื่อรับมือกับการโจมตีทางไซเบอร์ที่พบบ่อยที่สุด</p>
</div>

<div id="topic-1-3-document-hierarchy" class="reading-topic-anchor"></div>

### 1.3.4 Security Document Hierarchy

<h4 class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 22 22 22 12 2"></polygon></svg>ลำดับชั้นของเอกสารความปลอดภัยเป็นหัวข้อที่ออกสอบบ่อยมาก และต้องแยกหน้าที่ของเอกสารแต่ละระดับให้ชัดเจน:</h4>

<div class="reading-semantic-diagram" data-diagram="documentHierarchy"></div>

| ประเภทเอกสาร | บทบาทหน้าที่ | ระดับการบังคับ | ตัวอย่างรูปธรรม |
|---|---|---|---|
| **Policy (นโยบาย)** | กำหนดทิศทางภาพกว้าง วิสัยทัศน์ และความคาดหวังของผู้บริหาร (Answers: *WHAT & WHY*) | **Mandatory (บังคับทุกคน)** | *"พนักงานทุกคนต้องใช้รหัสผ่านที่รัดกุมและปกป้องข้อมูลลูกค้า"* |
| **Standard (มาตรฐาน)** | กำหนดเกณฑ์ขั้นต่ำ ข้อกำหนดทางเทคนิคที่จำเพาะเจาะจงและวัดผลได้ (Answers: *EXACT SPECIFICATION*) | **Mandatory (บังคับทุกคน)** | *"บัญชีผู้ดูแลระบบต้องใช้ MFA ตามมาตรฐานที่องค์กรอนุมัติ"* |
| **Procedure (ขั้นตอนปฏิบัติ)** | คำแนะนำขั้นตอนการทำงานทีละขั้นแบบเป็นลำดับ (Answers: *HOW*) | **Mandatory (บังคับผู้ปฏิบัติ)** | *"ขั้นตอนการรีเซ็ตรหัสผ่าน: 1. เปิดเว็บพอร์ทัล 2. สแกนบัตร 3. ยืนยัน OTP 4. บันทึกผล"* |
| **Guideline (แนวทางปฏิบัติ)** | คำแนะนำ ข้อเสนอแนะ หรือ Best Practices เพื่อช่วยในการตัดสินใจ (Answers: *RECOMMENDATION*) | **Advisory (ไม่บังคับ ยืดหยุ่น)** | *"ข้อแนะนำในการสร้าง Passphrase ที่จำง่ายแต่เดายาก เช่น การนำคำ 4 คำมาร้อยเรียงกัน"* |

<div class="reading-callout tip">
  <div class="reading-callout-header">
    <svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
    <span>สูตรจำเร็วสำหรับข้อสอบ</span>
  </div>
  <div class="reading-callout-group">
    <div class="reading-callout-item">
      <h5 class="reading-concept-heading">Policy = WHAT</h5>
      <p>ทิศทางหลักการ วิสัยทัศน์ และความคาดหวังของผู้บริหาร (Mandatory)</p>
    </div>
    <div class="reading-callout-item">
      <h5 class="reading-concept-heading">Standard = REQUIRED SPECS</h5>
      <p>ข้อกำหนดขั้นต่ำที่จำเพาะเจาะจงและวัดผลได้ (Mandatory)</p>
    </div>
    <div class="reading-callout-item">
      <h5 class="reading-concept-heading">Procedure = HOW</h5>
      <p>ขั้นตอนการทำงานทีละสเต็ปแบบเป็นลำดับ (Mandatory)</p>
    </div>
    <div class="reading-callout-item">
      <h5 class="reading-concept-heading">Guideline = SHOULD</h5>
      <p>คำแนะนำหรือ Best Practice เพื่อช่วยตัดสินใจ (Advisory / ไม่บังคับ)</p>
    </div>
  </div>
</div>

<div id="topic-1-3-grc" class="reading-topic-anchor"></div>

### 1.3.5 Governance, Risk, and Compliance (GRC)

**GRC** คือการบูรณาการสามเสาหลักเข้าด้วยกันเพื่อให้องค์กรขับเคลื่อนไปข้างหน้าอย่างปลอดภัย:

<div class="reading-concept-item">
  <h4 class="reading-concept-heading">Governance</h4>
  <p>ชี้ทิศทาง กำหนดความรับผิดชอบ และดูแลภาพรวมเชิงกลยุทธ์</p>
</div>

<div class="reading-concept-item">
  <h4 class="reading-concept-heading">Risk Management</h4>
  <p>ระบุและจัดการกับความไม่แน่นอนที่อาจส่งผลกระทบต่อเป้าหมายขององค์กร</p>
</div>

<div class="reading-concept-item">
  <h4 class="reading-concept-heading">Compliance</h4>
  <p>ปฏิบัติตามกฎหมาย ระเบียบ ข้อบังคับ และเงื่อนไขสัญญาอย่างถูกต้อง</p>
</div>

<div class="reading-callout tip">
  <div class="reading-callout-header">
    <svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
    <span>ข้อคิดสำคัญสำหรับสอบ</span>
  </div>
  <p><strong>"Compliance is not equivalent to complete security."</strong></p>
  <p>การปฏิบัติตามมาตรฐานครบถ้วน (100% Compliant) ไม่ได้รับประกันว่าองค์กรจะปลอดภัย 100% การตรวจสอบและประเมินความเสี่ยงที่แท้จริงตามบริบทของตนเองยังคงเป็นสิ่งที่ต้องทำควบคู่กันเสมอ</p>
</div>

</section>


<section id="obj-1-4" class="reading-objective-section reading-structured-objective">

## Objective 1.4: Understand cybersecurity controls

มาตรการควบคุมความปลอดภัย (Security Controls) คือเครื่องมือ กลไก และกระบวนการที่นำมาใช้ป้องกัน ตรวจจับ และตอบสนองต่อความเสี่ยง การวิเคราะห์ข้อสอบต้องแยกให้ออกระหว่าง **Category (หมวดหมู่ของมาตรการ)** และ **Type / Function (หน้าที่การทำงานของมาตรการ)**
<div id="topic-1-4-control-categories" class="reading-topic-anchor"></div>

### 1.4.1 Security Control Categories

**คำศัพท์ในโครงร่างสอบ (Outline terminology):** โครงร่างสอบ CC ที่มีผล 1 กันยายน 2026 ระบุหมวด Technical, Administrative และ Physical; บทเรียนนี้แยกงานบริหาร (Managerial) และงานประจำวันโดยบุคลากร (Operational) เพื่อช่วยอธิบายด้าน Administrative / The CC outline effective 1 September 2026 names Technical, Administrative and Physical controls; this course explains administrative work through managerial and day-to-day operational activities.

<h4 class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>การแบ่งหมวดหมู่ตามลักษณะของกลไกหรือสิ่งที่นำมาดำเนินการ:</h4>

:::control-categories
- **Technical (Logical) Controls** (มาตรการทางเทคนิค)
- **Managerial (Administrative) Controls** (มาตรการเชิงบริหารจัดการ)
- **Operational Controls** (มาตรการเชิงปฏิบัติการ)
- **Physical Controls** (มาตรการทางกายภาพ)
:::

<figure class="reading-figure">
  <div class="reading-figure-img-wrap">
    <img src="assets/images/reading/optical-access-turnstiles.jpg" alt="Drop Arm Optical Turnstiles with integrated access control" class="reading-figure-img" width="720" height="400" loading="lazy">
  </div>
  <figcaption class="reading-figcaption">
    <div class="reading-figure-header">
      <span class="reading-figure-badge badge-physical">Physical Security Control</span>
      <h5 class="reading-figure-title">Optical Access Control Turnstiles (ระบบประตูปีกกั้นออปติคัล)</h5>
    </div>
    <p class="reading-figure-desc">ตัวอย่างมาตรการควบคุมทางกายภาพ (Physical Control) ที่ทำหน้าที่ร่วมกันทั้ง <strong>Preventive</strong> (สกัดกั้นการเข้าถึงโดยไม่ได้รับอนุญาต และช่วยจำกัดการเดินตามกันหรือ Tailgating / Piggybacking ตามการออกแบบและการใช้งาน) และ <strong>Detective</strong> (มีเซนเซอร์ตรวจจับและส่งสัญญาณเตือน Alarm เมื่อมีการบุกรุกหรือฝ่าแนวกั้น)</p>
    <div class="reading-attribution">ภาพ: Wikimedia Commons (CC BY-SA 4.0 โดย Fabtron)</div>
  </figcaption>
</figure>

<div id="topic-1-4-control-types" class="reading-topic-anchor"></div>

### 1.4.2 Security Control Types / Functions

<h4 class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>การแบ่งประเภทตามบทบาทหน้าที่ในการรับมือกับเหตุการณ์ (Timing & Purpose):</h4>

<div class="reading-semantic-diagram" data-diagram="controlTimeline"></div>

<div class="reading-concept-item">
  <h5 class="reading-concept-heading">1. Deterrent (ยับยั้ง / ขัดขวาง)</h5>
  <p>มุ่งทำให้ผู้ประสงค์ร้ายเกิดความกลัว ไม่กล้าลงมือทำ หรือเปลี่ยนใจยอมแพ้ตั้งแต่ยังไม่เริ่ม</p>
  <p><strong>ตัวอย่าง:</strong> ป้ายเตือนมีกล้องวงจรปิดหรือห้ามบุกรุก, กล้องวงจรปิดที่ติดตั้งให้เห็นเด่นชัด, ป้อมยามพร้อมเจ้าหน้าที่ยืนตรวจ</p>
  <div class="reading-keyword-takeaway">
    <strong>คีย์เวิร์ดในข้อสอบ:</strong> <em>Discourage, Warning signs, Visible presence, Don't even try</em>
  </div>
</div>

<div class="reading-concept-item">
  <h5 class="reading-concept-heading">2. Preventive (ป้องกัน / สกัดกั้น)</h5>
  <p>ปิดกั้นหรือสกัดกั้นไม่ให้การกระทำที่ไม่พึงประสงค์เกิดขึ้นได้สำเร็จ</p>
  <p><strong>ตัวอย่าง:</strong> Firewall บล็อกพอร์ตที่ไม่ปลอดภัย, ประตูล็อค, การใช้ MFA สกัดการเข้าสู่ระบบ, การเข้ารหัสข้อมูล, Mantrap ป้องกันการเดินตาม</p>
  <div class="reading-keyword-takeaway">
    <strong>คีย์เวิร์ดในข้อสอบ:</strong> <em>Block, Stop, Prevent, Keep out, Deny access</em>
  </div>
</div>

<div class="reading-concept-item">
  <h5 class="reading-concept-heading">3. Detective (ตรวจจับ / แจ้งเตือน)</h5>
  <p>ตรวจจับ ค้นหา และแจ้งเตือนเมื่อมีเหตุการณ์ผิดปกติหรือมีการละเมิดเกิดขึ้น</p>
  <p><strong>ตัวอย่าง:</strong> Intrusion Detection Systems (IDS), Audit Logs, การเฝ้าระวังความผิดปกติ (Log Monitoring), Motion Detectors</p>
  <div class="reading-keyword-takeaway">
    <strong>คีย์เวิร์ดในข้อสอบ:</strong> <em>Discover, Identify, Alert, Monitor, Audit trail</em>
  </div>
</div>

<div class="reading-concept-item">
  <h5 class="reading-concept-heading">4. Corrective (แก้ไข / บรรเทาผลกระทบ)</h5>
  <p>แก้ไข ฟื้นฟู หรือกำจัดความเสียหายหลังจากที่เหตุการณ์เกิดขึ้นแล้ว</p>
  <p><strong>ตัวอย่าง:</strong> การกำจัดมัลแวร์ออกจากเครื่อง, การลง Patch แก้ไขช่องโหว่หลังถูกเจาะ, การกู้คืนระบบจาก Backup</p>
  <div class="reading-keyword-takeaway">
    <strong>คีย์เวิร์ดในข้อสอบ:</strong> <em>Fix, Repair, Remediate, Restore system to normal</em>
  </div>
</div>

<div class="reading-concept-item">
  <h5 class="reading-concept-heading">5. Compensating (ชดเชย / มาตรการทดแทน)</h5>
  <p>มาตรการทางเลือกที่นำมาใช้ทดแทนชั่วคราวหรือถาวรเมื่อไม่สามารถติดตั้งมาตรการควบคุมหลักตามมาตรฐานได้ (เนื่องจากข้อจำกัดทางเทคนิคหรือต้นทุน)</p>
  <p><strong>ตัวอย่าง:</strong> เซิร์ฟเวอร์รุ่นเก่าไม่รองรับ MFA จึงต้องใช้การเพิ่มการเฝ้าระวัง Log อย่างเข้มข้น ร่วมกับการจำกัดการเข้าถึงเฉพาะผ่าน VPN ภายในเท่านั้น</p>
  <div class="reading-keyword-takeaway">
    <strong>คีย์เวิร์ดในข้อสอบ:</strong> <em>Alternative, Substitute, In place of primary control</em>
  </div>
</div>

<div class="reading-concept-item">
  <h5 class="reading-concept-heading">6. Directive (ชี้นำ / สั่งการ)</h5>
  <p>ชี้แนะ บังคับ หรือสั่งการให้บุคคลปฏิบัติตามแนวทางที่ถูกต้อง</p>
  <p><strong>ตัวอย่าง:</strong> นโยบายความปลอดภัย, ขั้นตอนการทำงาน, ป้ายบอกทางหนีไฟ</p>
</div>

<div class="reading-concept-item">
  <h5 class="reading-concept-heading">7. Recovery (กู้คืน)</h5>
  <p>ขั้นตอนเฉพาะในการฟื้นฟูสภาพแวดล้อมและข้อมูลให้กลับมาให้บริการได้ตามปกติหลังวิกฤต เช่น Disaster Recovery Plan Execution</p>
</div>

<div class="reading-callout tip">
  <div class="reading-callout-header">
    <svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
    <span>สูตรจำหน้าที่ของมาตรการ (Function Mnemonic; ไม่ใช่ลำดับตายตัว)</span>
  </div>
  <p><strong>"กลัว (Deterrent) → กัน (Preventive) → เจอ (Detective) → แก้ (Corrective)"</strong></p>
</div>

<div id="topic-1-4-overlapping-controls" class="reading-topic-anchor"></div>

### 1.4.3 Contextual & Overlapping Controls

กล้องหน้าประตูตัวเดียวกันอาจทำให้คนลังเลก่อนบุกรุก และช่วยให้เจ้าหน้าที่ตรวจพบหรือสืบสวนย้อนหลังได้ หน้าที่ของมันขึ้นกับ **สิ่งที่ทำในสถานการณ์นั้น** ส่วนหมวดหมู่ตอบว่าเป็นมาตรการลักษณะไหน ทั้งสองมิติเป็นแกนอิสระที่ไม่เรียงตามลำดับเวลา จึงใช้อธิบายอุปกรณ์เดียวกันได้พร้อมกัน

<figure class="re-figure">
<svg id="d1-overlapping-controls-matrix" class="reading-diagram-svg" viewBox="0 0 720 220" role="img" aria-label="ตารางเมทริกซ์สองแกนอิสระไร้ลูกศร แสดงแกนตั้งคือหมวดหมู่ Physical และ Technical และแกนนอนคือหน้าที่ Deterrent, Preventive และ Detective เพื่อชี้ว่า CCTV เป็น Physical ที่ทำหน้าที่ได้ทั้ง Deterrent และ Detective ส่วน Firewall เป็น Technical ที่ทำหน้าที่ได้ทั้ง Preventive และ Detective" focusable="false">
<text x="16" y="28" font-size="14" font-weight="700" fill="var(--text)">แกนตั้ง = Category (หมวดหมู่) · แกนนอน = Function (หน้าที่ในสถานการณ์ · ไม่มีลำดับเวลา)</text>
<rect x="176" y="44" width="166" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--line)"></rect>
<text x="259" y="66" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">Deterrent (ยับยั้งใจ)</text>
<rect x="354" y="44" width="166" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--line)"></rect>
<text x="437" y="66" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">Preventive (สกัดกั้น)</text>
<rect x="532" y="44" width="172" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--line)"></rect>
<text x="618" y="66" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">Detective (ตรวจจับ)</text>
<rect x="16" y="90" width="148" height="52" rx="6" fill="var(--diag-badge-blue-bg)" stroke="var(--re-viz-blue)"></rect>
<text x="90" y="121" text-anchor="middle" font-size="15" font-weight="700" fill="var(--diag-badge-blue-fg)">Physical</text>
<rect x="176" y="90" width="166" height="52" rx="6" fill="var(--bg)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<text x="259" y="113" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">CCTV (ติดเด่น)</text>
<text x="259" y="133" text-anchor="middle" font-size="13" fill="var(--diag-text-sub)">ทำให้ผู้บุกรุกลังเล</text>
<rect x="354" y="90" width="166" height="52" rx="6" fill="var(--bg)" stroke="var(--line)"></rect>
<text x="437" y="121" text-anchor="middle" font-size="14" fill="var(--diag-text-sub)">ประตูคีย์การ์ด / รั้ว</text>
<rect x="532" y="90" width="172" height="52" rx="6" fill="var(--bg)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<text x="618" y="113" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">CCTV (บันทึก/ดูสด)</text>
<text x="618" y="133" text-anchor="middle" font-size="13" fill="var(--diag-text-sub)">ตรวจพบและสืบย้อนหลัง</text>
<rect x="16" y="154" width="148" height="52" rx="6" fill="var(--diag-badge-green-bg)" stroke="var(--re-viz-green)"></rect>
<text x="90" y="185" text-anchor="middle" font-size="15" font-weight="700" fill="var(--diag-badge-green-fg)">Technical</text>
<rect x="176" y="154" width="166" height="52" rx="6" fill="var(--bg)" stroke="var(--line)"></rect>
<text x="259" y="185" text-anchor="middle" font-size="14" fill="var(--diag-text-sub)">Login Warning Banner</text>
<rect x="354" y="154" width="166" height="52" rx="6" fill="var(--bg)" stroke="var(--re-viz-green)" stroke-width="1.5"></rect>
<text x="437" y="177" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">Firewall (Block)</text>
<text x="437" y="197" text-anchor="middle" font-size="13" fill="var(--diag-text-sub)">ดรอปแพ็กเก็ตผิดปกติ</text>
<rect x="532" y="154" width="172" height="52" rx="6" fill="var(--bg)" stroke="var(--re-viz-green)" stroke-width="1.5"></rect>
<text x="618" y="177" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">Firewall (Alert/Log)</text>
<text x="618" y="197" text-anchor="middle" font-size="13" fill="var(--diag-text-sub)">แจ้งเตือนเหตุการณ์</text>
</svg>
<figcaption>ไม่มีลูกศรเรียงลำดับเวลา: กล้อง CCTV ตัวเดียวมีหมวดเป็น Physical เสมอ แต่ทำหน้าที่ได้ทั้ง Deterrent และ Detective พร้อมกันขึ้นกับบริบทที่พิจารณา</figcaption>
</figure>

| มาตรการ / หมวด | สิ่งที่ทำในสถานการณ์ | หน้าที่ที่อธิบายผล |
|---|---|---|
| **CCTV** · Physical | ติดกล้องเด่นหน้าประตูให้คนเห็น | **Deterrent** · ยับยั้งใจ |
| **CCTV** · Physical | เจ้าหน้าที่ดูกล้องสดหรือเปิดเทปสืบสวน | **Detective** · ตรวจจับหรือพบย้อนหลัง |
| **Firewall** · Technical | Drop หรือ Block แพ็กเก็ตที่ผิดปกติ | **Preventive** · สกัดกั้น |
| **Firewall** · Technical | บันทึก Connection Logs และแจ้ง Alert | **Detective** · ช่วยตรวจจับจากเหตุการณ์ที่บันทึกไว้ |

<details class="re-self-check">
<summary>ลองทดสอบความเข้าใจก่อนคลิกดูเหตุผล: ถ้ากล้องหน้าประตูติดให้เห็นชัดและมีเจ้าหน้าที่ดูกล้องสด ต้องเลือกเพียงหน้าที่เดียวหรือไม่?</summary>
<p>ไม่จำเป็นต้องมีเพียงหน้าที่เดียวในเชิงแนวคิด กรณีนี้อธิบายได้ทั้ง <strong>Deterrent</strong> และ <strong>Detective</strong> เพราะมีหลักฐานของทั้งสองหน้าที่ ขณะที่หมวดหมู่ของกล้องยังคงเป็น <strong>Physical</strong> หากข้อสอบให้เลือกคำตอบเดียว ให้ดูว่าโจทย์กำลังถามหมวดหมู่หรือหน้าที่ และเน้นผลลัพธ์ด้านใดเป็นหลัก</p>
</details>

<div class="reading-callout tip">
  <div class="reading-callout-header">
    <svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
    <span>วิธีวิเคราะห์ข้อสอบเรื่อง Security Controls 3 สเต็ป</span>
  </div>
  <ol>
    <li>โจทย์ถามหา <strong>หมวดหมู่ (Category)</strong> หรือถามหา <strong>หน้าที่ (Type/Function)</strong>?</li>
    <li>มาตรการนั้นทำงาน <strong>ก่อน (Before), ระหว่าง (During), หรือหลัง (After)</strong> เกิดเหตุ? ใช้เวลาเป็นบริบทประกอบ ไม่ใช่เกณฑ์ตายตัว เพราะ Detective อาจพบย้อนหลังและ Corrective อาจเริ่มขณะเกิดเหตุ</li>
    <li>เจตนาหลักที่โจทย์เน้นคือ <strong>ยับยั้งใจ, สกัดกั้น, ค้นหาตรวจจับ, หรือแก้ไขปัญหา</strong>?</li>
  </ol>
</div>

</section>


<section id="obj-1-5" class="reading-objective-section reading-structured-objective">

## Objective 1.5: Maintain professional and ethical conduct

บุคลากรด้านความมั่นคงปลอดภัยไซเบอร์มักถือครองสิทธิ์ระดับสูงในระบบ หน้าที่ด้านจริยธรรม ความรอบคอบระมัดระวัง และการปฏิบัติตามประมวลจริยธรรมของสถาบันจึงเป็นข้อกำหนดที่ไม่อาจละเลยได้
<div id="topic-1-5-code-of-conduct" class="reading-topic-anchor"></div>

### 1.5.1 Professional Code of Conduct & Authority Boundaries

หลักจรรยาบรรณวิชาชีพกำหนดแนวทางการปฏิบัติตนของผู้เชี่ยวชาญด้านไซเบอร์ โดยยึดถือหลักความซื่อสัตย์ ความน่าเชื่อถือ และความรับผิดชอบ

<h4 class="reading-concept-group-title">หลักการเรื่องสิทธิ์และขอบเขตอำนาจ (Technical Access $\neq$ Business Authorization):</h4>
> การที่ผู้ดูแลระบบมีความสามารถทางเทคนิค (Technical Capability) ในการเข้าถึงระบบได้ทุกอย่าง **ไม่ได้แปลว่าบุคคลนั้นมีสิทธิ์อันชอบธรรม (Authorized Right) ในการเข้าไปดูหรือแก้ไขข้อมูลเหล่านั้นตามอำเภอใจ**

<div class="reading-example-box">
  <strong>ตัวอย่างคลาสสิก (Technical Access $\neq$ Business Authorization):</strong><br>
  นาย ก. เป็น Domain Administrator ของบริษัท มีสิทธิ์เข้าถึงฮาร์ดดิสก์ของแผนก HR ได้โดยตรงทางเทคนิค แต่นาย ก. <strong>ไม่มีสิทธิ์</strong> เข้าไปเปิดอ่านไฟล์ประวัติเงินเดือนหรือข้อมูลสุขภาพของเพื่อนร่วมงาน เว้นแต่จะมีคำสั่งหรือวัตถุประสงค์ทางธุรกิจที่ได้รับอนุมัติอย่างเป็นทางการ
</div>

<div id="topic-1-5-due-care-due-diligence" class="reading-topic-anchor"></div>

### 1.5.2 Due Care vs. Due Diligence

สองคำนี้เป็นคำศัพท์ทางกฎหมายและความปลอดภัยที่มักทำให้สับสน:

#### 1. Due Care (ความระมัดระวังตามสมควร)

การลงมือกระทำในสิ่งที่สมเหตุสมผลและรับผิดชอบ เพื่อปกป้องทรัพย์สินและลดความเสี่ยง

<div class="reading-keyword-takeaway">
  <strong>แก่นสำคัญในข้อสอบ:</strong> <em>Due Care = DO / Take Action</em>
</div>

<h5 class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>ตัวอย่างการปฏิบัติ Due Care:</h5>

- การลง Patch อุดช่องโหว่ทันทีที่ได้รับแจ้ง
- การบังคับใช้นโยบายรหัสผ่านที่รัดกุม
- การติดตั้งโปรแกรมป้องกันไวรัสบนเครื่องคอมพิวเตอร์
- การฝึกอบรมพนักงานเรื่อง Phishing

#### 2. Due Diligence (ความพากเพียรตรวจสอบอย่างรอบคอบ)

การสืบค้น ตรวจสอบ ประเมินผล และติดตามสถานะความเสี่ยงอย่างต่อเนื่อง เพื่อให้รู้ว่าสิ่งที่ทำอยู่นั้นเหมาะสมและมีประสิทธิภาพจริงหรือไม่

<div class="reading-keyword-takeaway">
  <strong>แก่นสำคัญในข้อสอบ:</strong> <em>Due Diligence = CHECK / Verify / Investigate</em>
</div>

<h5 class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>ตัวอย่างการปฏิบัติ Due Diligence:</h5>

- การรัน Vulnerability Scan ตรวจสอบจุดอ่อนของเซิร์ฟเวอร์
- การทำ Risk Assessment ประจำปี
- การตรวจสอบประวัติและสถานะความปลอดภัยของ Vendor ก่อนเซ็นสัญญา
- การตรวจสอบผลการสแกนหลังจากการ Patch ว่าช่องโหว่ถูกปิดสนิทจริงหรือไม่

<h5 class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>วงจรการทำงานร่วมกันและตารางคำกริยาแยกแยะในข้อสอบ:</h5>

<div class="reading-semantic-diagram" data-diagram="dueCareDiligence"></div>

| คำกริยาในโจทย์ Due Care (DO) | คำกริยาในโจทย์ Due Diligence (CHECK) |
|---|---|
| **Implement** (นำไปติดตั้ง) | **Assess / Evaluate** (ประเมินผล) |
| **Apply** (ปรับใช้) | **Review / Audit** (ทบทวนและตรวจสอบ) |
| **Protect** (ปกป้อง) | **Monitor** (เฝ้าระวัง) |
| **Take Action** (ลงมือปฏิบัติ) | **Investigate** (สืบค้นหาข้อเท็จจริง) |
| **Patch** (อุดช่องโหว่) | **Verify** (ตรวจพิสูจน์ยืนยัน) |

<p class="reading-table-note"><em>หมายเหตุ: คำกริยาในแต่ละคอลัมน์เป็นตัวอย่างกลุ่มคำกริยาบ่งชี้ (Illustrative Verb Clusters) ที่พบบ่อยในข้อสอบ ไม่ใช่คู่คำที่มีความสัมพันธ์เทียบเท่ากันแบบ 1 ต่อ 1 ในแต่ละบรรทัด</em></p>

<div id="topic-1-5-isc2-ethics" class="reading-topic-anchor"></div>

### 1.5.3 ISC2 Code of Ethics (The 4 Canons)

สมาชิก ผู้ถือใบรับรอง และผู้สอบผ่านของ ISC2 ทุกคนมีข้อผูกพันเชิงบังคับ (**Mandatory Requirement**) ที่ต้องยึดมั่นและปฏิบัติตาม **ISC2 Code of Ethics (ประมวลจริยธรรมของ ISC2)** ซึ่งประกอบด้วย **คำปรารภ (Preamble)** และ **หลักจรรยาบรรณ 4 ข้อ (The 4 Canons)** โดยหากฝ่าฝืนอย่างร้ายแรงอาจถูกดำเนินการทางวินัย (**Disciplinary Action**) ไปจนถึงการเพิกถอนใบรับรอง (**Revocation of Certification**)

> **สาระสำคัญจากคำปรารภ (Code of Ethics Preamble):**  
> *"The safety and welfare of society and the common good, duty to our principals, and duty to each other, requires that we adhere, and be seen to adhere, to the highest ethical standards of behavior."*  
> **คำแปลเข้าใจง่าย:** ความปลอดภัยและสวัสดิภาพของสังคม ประโยชน์ส่วนรวม หน้าที่ต่อผู้ว่าจ้าง (Principals) และหน้าที่ต่อเพื่อนร่วมวิชาชีพ กำหนดให้เราต้อง **ยึดมั่น (adhere)** และ **แสดงให้เห็นเป็นที่ประจักษ์ (be seen to adhere)** ถึงมาตรฐานพฤติกรรมทางจริยธรรมในระดับสูงสุด

<h4 class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>ประมวลจริยธรรม 4 ข้อ (The Four Canons) พร้อมคำแปลศัพท์และตัวอย่าง:</h4>

<div class="reading-precedence-rule">
  <svg class="reading-rule-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
  <span><strong>การใช้ประมวลจริยธรรม (Applying the Canons):</strong> พิจารณาหน้าที่ตาม Canon ทั้งสี่ร่วมกับข้อเท็จจริงและบริบท หมายเลขใช้สำหรับอ้างอิงข้อ ไม่ได้ยืนยันอัลกอริทึมตัดสินความขัดแย้งแบบตายตัว <em>Use professional ethical judgment; numbering alone does not establish a universal conflict-resolution algorithm.</em></span>
</div>

<div class="reading-precedence-stack">
  <div class="reading-precedence-card tier-1">
    <div class="reading-precedence-header">
      <div class="reading-precedence-title-wrap">
        <span class="reading-precedence-num">01</span>
        <h4 class="reading-precedence-title">Canon 1: Protect society, the common good, necessary public trust and confidence, and the infrastructure</h4>
      </div>
      <span class="reading-precedence-badge">Canon 1</span>
    </div>
    <p class="reading-precedence-body">
      <strong>ปกป้องสังคม (Society), ประโยชน์ส่วนรวม (Common Good), ความไว้วางใจและความเชื่อมั่นของสาธารณะ (Public Trust &amp; Confidence) และโครงสร้างพื้นฐานสำคัญ (Infrastructure):</strong> พิจารณาความปลอดภัยของประชาชนและโครงสร้างพื้นฐานสำคัญ (เช่น ระบบไฟฟ้า น้ำประปา โรงพยาบาล การเงิน คมนาคม) เมื่อประเมินผลกระทบของการกระทำ รวมถึงเมื่อมีแรงกดดันจากผลประโยชน์องค์กรหรือคำสั่งผู้ว่าจ้าง<br>
      <strong>ตัวอย่างการปฏิบัติ (Do):</strong> แจ้งเตือนช่องโหว่ร้ายแรงในระบบสาธารณูปโภคหรืออุปกรณ์การแพทย์ผ่านช่องทางที่เหมาะสม (<strong>Responsible / Coordinated Disclosure</strong>) และปฏิเสธการปิดมาตรการความปลอดภัยที่อาจก่ออันตรายต่อชีวิตผู้ใช้งาน<br>
      <strong>ตัวอย่างการละเมิด (Don't):</strong> ปกปิดช่องโหว่ร้ายแรงที่กระทบความปลอดภัยของประชาชนเพื่อรักษาภาพลักษณ์บริษัท หรือนำโค้ดโจมตี (Exploit) ออกเผยแพร่ต่อสาธารณะทันทีจนผู้โจมตีนำไปใช้ทำลายระบบได้
    </p>
  </div>

  <div class="reading-precedence-card tier-2">
    <div class="reading-precedence-header">
      <div class="reading-precedence-title-wrap">
        <span class="reading-precedence-num">02</span>
        <h4 class="reading-precedence-title">Canon 2: Act honorably, honestly, justly, responsibly, and legally</h4>
      </div>
      <span class="reading-precedence-badge">Canon 2</span>
    </div>
    <p class="reading-precedence-body">
      <strong>ประพฤติตนอย่างมีเกียรติ (Honorably), ซื่อสัตย์ (Honestly), ยุติธรรม (Justly), มีความรับผิดชอบ (Responsibly) และถูกต้องตามกฎหมาย (Legally):</strong> ปฏิบัติตามกฎหมายอย่างเคร่งครัด ไม่โกหก ไม่บิดเบือนข้อเท็จจริง และรักษาความโปร่งใสในวิชาชีพ <em>(ข้อสังเกต: Canon 2 กำหนดหน้าที่เหล่านี้ร่วมกัน ไม่ควรอนุมานลำดับเหนือกว่ากันจากลำดับคำในประโยค การกระทำที่ไม่ผิดกฎหมายอาจยังขัดจริยธรรมหากเป็นการหลอกลวง บิดเบือนข้อเท็จจริง หรือไม่เป็นธรรม)</em><br>
      <strong>ตัวอย่างการปฏิบัติ (Do):</strong> รายงานผลการตรวจสอบความปลอดภัย (Audit Findings) ตามข้อเท็จจริงอย่างตรงไปตรงมา, ยอมรับข้อผิดพลาดเมื่อเกิดเหตุ (Accountability) และเปิดเผย <strong>Conflict of Interest</strong> (ผลประโยชน์ทับซ้อน) ทันที<br>
      <strong>ตัวอย่างการละเมิด (Don't):</strong> ปลอมแปลงหรือตัดทอนรายงานช่องโหว่เพื่อให้ผ่านเกณฑ์ Compliance, ใช้ซอฟต์แวร์ละเมิดลิขสิทธิ์, แอบสอดส่องข้อมูลส่วนตัวเพื่อนร่วมงานโดยไม่มีอำนาจ หรือกล่าวอ้างคุณวุฒิเกินจริงในเรซูเม่
    </p>
  </div>

  <div class="reading-precedence-card tier-3">
    <div class="reading-precedence-header">
      <div class="reading-precedence-title-wrap">
        <span class="reading-precedence-num">03</span>
        <h4 class="reading-precedence-title">Canon 3: Provide diligent and competent service to principals</h4>
      </div>
      <span class="reading-precedence-badge">Canon 3</span>
    </div>
    <p class="reading-precedence-body">
      <strong>ให้บริการแก่นายจ้างหรือผู้ว่าจ้าง (Principals = Employer, Client, Authorizing Entity) อย่างขยันขันแข็งรอบคอบ (Diligent) และมีความสามารถเหมาะสมกับงาน (Competent):</strong> รักษาความลับและผลประโยชน์ที่ชอบธรรมของผู้ว่าจ้าง (<strong>Confidentiality Obligation / NDA</strong>) ทำงานตามมาตรฐานที่ตกลงไว้อย่างเต็มที่ และไม่รับงานที่เกินขอบเขตความเชี่ยวชาญของตนโดยไม่แจ้งให้ทราบ<br>
      <strong>ตัวอย่างการปฏิบัติ (Do):</strong> ปฏิเสธงานตรวจสอบระบบเฉพาะทางที่ตนไม่ถนัดพร้อมแนะนำผู้เชี่ยวชาญที่เหมาะสม, จัดทำรายงานความเสี่ยงตามความเป็นจริง และเก็บรักษาข้อมูลลับของลูกค้าไม่ให้นำไปใช้ส่วนตัว<br>
      <strong>ตัวอย่างการละเมิด (Don't):</strong> รับงาน Penetration Test โดยไม่มีทักษะจนทำระบบลูกค้าล่ม, นำข้อมูลลูกค้าหรือซอร์สโค้ดของบริษัทเดิมไปใช้กับคู่แข่ง หรือทำงานเสริมให้คู่แข่งโดยเกิด Conflict of Interest
    </p>
  </div>

  <div class="reading-precedence-card tier-4">
    <div class="reading-precedence-header">
      <div class="reading-precedence-title-wrap">
        <span class="reading-precedence-num">04</span>
        <h4 class="reading-precedence-title">Canon 4: Advance and protect the profession</h4>
      </div>
      <span class="reading-precedence-badge">Canon 4</span>
    </div>
    <p class="reading-precedence-body">
      <strong>ส่งเสริม พัฒนา (Advance) และปกป้องชื่อเสียงเกียรติภูมิของวิชาชีพ (Protect the Profession):</strong> ร่วมแลกเปลี่ยนความรู้ ยกระดับมาตรฐานวิชาชีพด้านความมั่นคงปลอดภัยไซเบอร์ พัฒนาตนเองอย่างต่อเนื่อง (<strong>Professional Development / CPE</strong>) และไม่กระทำการใดที่ทำให้ความน่าเชื่อถือของวิชาชีพเสื่อมเสีย<br>
      <strong>ตัวอย่างการปฏิบัติ (Do):</strong> เป็นพี่เลี้ยงให้รุ่นน้อง (<strong>Mentoring</strong>), เข้าร่วมอบรมและเก็บหน่วยกิตการศึกษาต่อเนื่อง (CPE), แบ่งปันแนวปฏิบัติที่ดี (Best Practices) ที่ไม่เปิดเผยความลับขององค์กร และปฏิบัติตามข้อตกลงการสอบของ ISC2<br>
      <strong>ตัวอย่างการละเมิด (Don't):</strong> แชร์หรือซื้อขายข้อสอบจริง (<strong>Exam Brain Dumps / Violating Exam NDA</strong>), โจมตีหรือใส่ร้ายเพื่อนร่วมวิชาชีพอย่างไม่เป็นธรรม หรือแอบอ้างใช้ชื่อใบรับรอง ISC2 ทั้งที่ใบรับรองหมดอายุหรือยังไม่ผ่านการรับรอง
    </p>
  </div>
</div>

> **สูตรจำตัวอักษรย่อ (Mnemonic):**  
> "<strong class="reading-mnemonic-highlight">S - A - P - P</strong>"  
> <strong class="reading-mnemonic-highlight">S</strong>ociety → <strong class="reading-mnemonic-highlight">A</strong>ct honorably → <strong class="reading-mnemonic-highlight">P</strong>rincipals → <strong class="reading-mnemonic-highlight">P</strong>rofession

<h4 class="reading-subtopic-title">ตารางจับคู่สถานการณ์ข้อสอบกับ 4 Canons (Scenario-to-Canon Guide)</h4>

| สถานการณ์ที่พบบ่อยในข้อสอบ (Exam Scenario) | Canon ที่เกี่ยวข้องหลัก | คำอธิบายเหตุผล (Thai + English) |
|---|---|---|
| พบช่องโหว่ร้ายแรงในระบบควบคุมโรงพยาบาลหรือไฟฟ้าสาธารณะ แล้วผู้บริหารสั่งให้เก็บเงียบ | **Canon 1** *(Protect Society)* | กระทบความปลอดภัยสาธารณะและโครงสร้างพื้นฐานสำคัญ (**Public Safety &amp; Critical Infrastructure**) |
| ผู้ขายระบบ Security เสนอของขวัญราคาแพงหรือค่าคอมมิชชันให้กรรมการคัดเลือกจัดซื้อ | **Canon 2** *(Act Honorably &amp; Justly)* | เป็น **Conflict of Interest** (ผลประโยชน์ทับซ้อน) ทำลายความยุติธรรมและความซื่อสัตย์ ต้องปฏิเสธและเปิดเผย |
| หัวหน้าขอให้ปรับแก้หรือตัดข้อค้นพบความเสี่ยงสูงออกจากรายงาน Audit ก่อนส่งผู้ตรวจสอบภายนอก | **Canon 2** *(Act Honestly &amp; Legally)* | การบิดเบือนรายงานขัดต่อ **Honesty** และความโปร่งใสในการรายงานข้อเท็จจริง |
| ที่ปรึกษาได้รับมอบหมายให้ตรวจสอบระบบ ICS/SCADA ทั้งที่ไม่มีประสบการณ์ด้านนี้เลย | **Canon 3** *(Competent Service to Principals)* | ขัดหลัก **Professional Competence** ควรแจ้งข้อจำกัดอย่างตรงไปตรงมาและขอผู้เชี่ยวชาญร่วมทีม |
| นักวิเคราะห์นำรายชื่อลูกค้าและเอกสารสถาปัตยกรรมของบริษัทเก่าไปใช้กับที่ทำงานใหม่ | **Canon 3** *(Service to Principals)* | ละเมิด **Confidentiality Obligation** และหน้าที่รักษาผลประโยชน์อันชอบธรรมของนายจ้างเดิม |
| ผู้สอบผ่าน ISC2 CC นำโจทย์ข้อสอบจริงที่จำได้ไปโพสต์แจกในกลุ่มออนไลน์ | **Canon 4** *(Protect the Profession)* และ **Canon 2** | ทำลายความน่าเชื่อถือของใบรับรองและวิชาชีพ (**Exam Integrity / NDA Breach**) |
| วิศวกรความปลอดภัยเขียนบทความวิชาการ (ไม่เปิดเผยข้อมูลลับ) และเป็น Mentor ให้นักศึกษาใหม่ | **Canon 4** *(Advance the Profession)* | ส่งเสริมและพัฒนาบุคลากรในวงการไซเบอร์ (**Mentoring &amp; Knowledge Sharing**) |
| ค้นพบช่องโหว่ Zero-Day ในซอฟต์แวร์ยอดนิยม จึงแจ้งผู้ผลิตเป็นการส่วนตัวก่อนเผยแพร่สาธารณะ | **Canon 1** และ **Canon 2** | เป็น **Responsible Disclosure** ช่วยลดความเสียหายต่อผู้ใช้จำนวนมากและแสดงความรับผิดชอบ |

<div class="reading-example-box">
  <div class="reading-example-title"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg><strong>ตัวอย่างสถานการณ์จริง 1: ผลประโยชน์ทับซ้อนและการบิดเบือนรายงาน (Conflict of Interest &amp; Honest Reporting)</strong></div>
  <div class="reading-example-step"><strong>1. สถานการณ์ตั้งต้น (Initial Situation):</strong> สมชายเป็นนักวิเคราะห์ความปลอดภัยที่ได้รับมอบหมายให้ประเมินระบบ Cloud Firewall จากผู้ขาย 3 ราย โดยมีผู้ขายรายหนึ่งเป็นบริษัทที่ญาติสนิทของสมชายเป็นผู้ถือหุ้นใหญ่ และในรอบทดสอบพบว่าระบบของรายนั้นมีช่องโหว่การตั้งค่าสิทธิ์ที่สำคัญ</div>
  <div class="reading-example-step"><strong>2. ประเด็นจริยธรรมที่เกี่ยวข้อง (Ethical Issues):</strong>
    <ul>
      <li><em>Canon 2 (Act honorably, honestly, justly):</em> การเข้าร่วมคัดเลือกโดยไม่เปิดเผยความสัมพันธ์ทำให้เกิด <strong>Conflict of Interest (ผลประโยชน์ทับซ้อน)</strong> และทำลายความเป็นกลาง (Impartiality)</li>
      <li><em>Canon 3 (Diligent and competent service to principals):</em> นายจ้าง (Principal) คาดหวังผลการประเมินที่ตรงไปตรงมาและปกป้องผลประโยชน์ขององค์กร การปกปิดช่องโหว่ทำให้องค์กรเสี่ยงโดยไม่จำเป็น</li>
    </ul>
  </div>
  <div class="reading-example-step"><strong>3. แนวทางปฏิบัติที่ถูกต้อง (Proper Ethical Action):</strong> สมชายต้องแจ้งเปิดเผยผลประโยชน์ทับซ้อนต่อผู้บังคับบัญชาอย่างโปร่งใส (<strong>Disclose the Conflict of Interest</strong>), ขอถอนตัวจากการตัดสินคัดเลือกผู้ขาย (<strong>Recuse Himself</strong>) และส่งมอบข้อมูลผลการทดสอบทางเทคนิคตามข้อเท็จจริงครบถ้วนโดยไม่ตัดทอน</div>
  <div class="reading-example-takeaway">บทเรียนสำคัญ (Key Takeaway): ในข้อสอบ ISC2 หากเจอสถานการณ์ที่เกี่ยวข้องกับผลประโยชน์ส่วนตัว ของขวัญ หรือความสัมพันธ์กับผู้ขาย คำตอบที่ถูกต้องมักเริ่มจาก <strong>Disclose (เปิดเผย)</strong> และ <strong>Recuse / Decline (ถอนตัวหรือปฏิเสธ)</strong> เสมอ</div>
</div>

<div class="reading-example-box">
  <div class="reading-example-title"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg><strong>ตัวอย่างสถานการณ์จริง 2: ขอบเขตความเชี่ยวชาญและการเปิดเผยช่องโหว่อย่างรับผิดชอบ (Competence &amp; Responsible Disclosure)</strong></div>
  <div class="reading-example-step"><strong>1. สถานการณ์ตั้งต้น (Initial Situation):</strong> ระหว่างการทดสอบระบบภายในที่ได้รับอนุญาต (Authorized Testing) ทีมของมินตราบังเอิญพบช่องโหว่ร้ายแรงในซอฟต์แวร์ไลบรารีโอเพนซอร์สที่ใช้กันแพร่หลายในธนาคารหลายแห่ง ขณะเดียวกันลูกค้ายังชวนมินตรารับงานตรวจสอบระบบควบคุมโรงงานอุตสาหกรรม (OT/ICS) เพิ่มเติม ซึ่งมินตราไม่เคยมีประสบการณ์มาก่อน</div>
  <div class="reading-example-step"><strong>2. ประเด็นจริยธรรมและการตัดสินใจ (Ethical Analysis &amp; Actions):</strong>
    <ul>
      <li><em>กรณีช่องโหว่ในไลบรารีสาธารณะ (Canon 1 &amp; Canon 2):</em> แทนที่จะโพสต์รายละเอียดช่องโหว่ลงโซเชียลมีเดียทันทีเพื่อสร้างชื่อเสียง มินตราปรึกษาผู้รับผิดชอบและแจ้งผู้พัฒนาซอฟต์แวร์อย่างเป็นความลับตามแนวทาง <strong>Responsible / Coordinated Disclosure</strong> เพื่อให้มีเวลาออกแพตช์ก่อนสาธารณะรับรู้ ช่วยปกป้องผู้ใช้จำนวนมากและโครงสร้างพื้นฐานทางการเงิน</li>
      <li><em>กรณีงานตรวจสอบระบบ OT/ICS (Canon 3 — Competent Service):</em> มินตราชี้แจงกับลูกค้า (Principal) อย่างซื่อสัตย์ว่าตนยังขาดความเชี่ยวชาญเฉพาะทางด้าน OT/ICS จึงไม่รับทำเพียงลำพัง แต่เสนอให้เชิญผู้เชี่ยวชาญเฉพาะด้านมาร่วมดำเนินการแทน</li>
    </ul>
  </div>
  <div class="reading-example-takeaway">บทเรียนสำคัญ (Key Takeaway): การเป็นมืออาชีพตามประมวลจริยธรรม ISC2 ไม่ได้แปลว่าต้องรู้ทุกเรื่องหรือต้องเปิดเผยทุกอย่างต่อสาธารณะทันที แต่คือการรู้จัก <strong>ขอบเขตความสามารถของตน (Competence Boundary)</strong> และเลือกช่องทางลดอันตรายต่อสังคมอย่างรับผิดชอบ</div>
</div>

<div class="reading-callout info">
  <div class="reading-callout-header">
    <svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
    <span>กรณีศึกษาข้อสอบ: ภาวะกลืนไม่เข้าคายไม่ออกทางจริยธรรม (Ethical Dilemmas)</span>
  </div>
  <p><strong>สถานการณ์จำลอง:</strong> ผู้บริหารสั่งให้ผู้ดูแลระบบปกปิดรายงานช่องโหว่ความปลอดภัยร้ายแรงในระบบควบคุมการจ่ายน้ำประปาของเมือง (Critical Infrastructure) เนื่องจากกลัวผลกระทบต่อราคาหุ้นของบริษัท</p>
  <p><strong>แนวคิดการวิเคราะห์ตามหลักการ ISC2:</strong> เหตุการณ์นี้เกิดความขัดแย้งระหว่างหน้าที่ต่อผู้ว่าจ้าง (<strong>Canon 3:</strong> Diligent service to principals) กับความปลอดภัยของสังคม (<strong>Canon 1:</strong> Protect society, common good &amp; infrastructure)</p>
  <p><strong>แนวทางใช้ดุลยพินิจ (Professional judgment):</strong> คำนึงถึงความปลอดภัยของสาธารณะ เก็บรักษาหลักฐานที่เกี่ยวข้อง และขอคำแนะนำผ่านช่องทางที่มีอำนาจ เช่น ผู้รับผิดชอบด้านความปลอดภัยหรือฝ่ายกฎหมาย โดยพิจารณาหน้าที่ทั้งสี่ร่วมกับข้อเท็จจริง ไม่อนุมานว่ามีสิทธิปกปิด เปิดเผยข้อมูลต่อสาธารณะโดยพลการ หรือทำผิดกฎหมาย / Protect public welfare, preserve relevant evidence and seek guidance through authorized channels, such as security leadership or legal counsel, considering all four duties and the facts. Do not infer permission to conceal, disclose publicly without authorization or act illegally.</p>
</div>

<div class="reading-callout tip">
  <div class="reading-callout-header">
    <svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
    <span>คำศัพท์ภาษาอังกฤษที่พบบ่อยในข้อสอบ Ethics (Key Terms &amp; Exam Traps)</span>
  </div>
  <div class="reading-callout-group">
    <div class="reading-callout-item">
      <h5 class="reading-concept-heading">Principals (ผู้ว่าจ้าง / นายจ้าง / ลูกค้า)</h5>
      <p>ในข้อสอบ ISC2 คำว่า <em>Principals</em> ไม่ได้หมายถึง "ครูใหญ่" แต่หมายถึง <strong>Employer (นายจ้าง), Client (ลูกค้า) หรือ Authorizing Entity (ผู้มอบอำนาจ)</strong> ที่เราให้บริการอยู่ (Canon 3)</p>
    </div>
    <div class="reading-callout-item">
      <h5 class="reading-concept-heading">Legal vs. Ethical (ถูกกฎหมาย ≠ มีจริยธรรมเสมอไป)</h5>
      <p>การกระทำบางอย่างอาจยังไม่ผิดกฎหมายโดยตรง (<em>Not strictly illegal</em>) แต่ยังคงขัดต่อ <strong>Canon 2</strong> หากเป็นการหลอกลวง บิดเบือนข้อเท็จจริง หรือเอาเปรียบอย่างไม่เป็นธรรม</p>
    </div>
    <div class="reading-callout-item">
      <h5 class="reading-concept-heading">Conflict of Interest (ผลประโยชน์ทับซ้อน)</h5>
      <p>เมื่อผลประโยชน์ส่วนตัวหรือความสัมพันธ์ภายนอกกระทบต่อความเป็นกลาง ให้เลือกตัวเลือกที่มี <strong>Disclose (เปิดเผย)</strong> และ <strong>Recuse / Withdraw (ถอนตัวจากการตัดสินใจ)</strong></p>
    </div>
    <div class="reading-callout-item">
      <h5 class="reading-concept-heading">Authorized Escalation vs. Unauthorized Public Leak</h5>
      <p>เมื่อพบการกระทำผิดหรือช่องโหว่ร้ายแรง ให้ยึดช่องทางที่ได้รับอนุญาต (<strong>Security Leadership, Legal Counsel, Ethics Committee, Vendor CVD</strong>) และหลีกเลี่ยงตัวเลือกที่สั่งให้แอบปล่อยข้อมูลสู่สื่อหรือโซเชียลโดยพลการ</p>
    </div>
  </div>
</div>

<div id="topic-1-5-distinctions-scenarios" class="reading-topic-anchor"></div>

### 1.5.4 Concept Distinctions, Scenarios & Quick Review

#### 1. ตาราง 12 คู่คำที่มักสับสนในข้อสอบ (Concept Distinctions Matrix)

<div class="reading-distinction-grid">
  <div class="reading-distinction-card">
    <div class="reading-distinction-header">
      <span>1. Threat vs. Vulnerability</span>
    </div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Threat (ภัยคุกคาม)</strong>
        <div class="reading-distinction-desc">บุคคล สิ่ง หรือเหตุการณ์ภายในหรือภายนอกที่อาจก่ออันตราย (Insider, Hacker, Malware, Flood)</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Vulnerability (ช่องโหว่)</strong>
        <div class="reading-distinction-desc">จุดอ่อนภายในระบบที่เปิดโอกาสให้ถูกโจมตี (Unpatched Server, Weak Password)</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header">
      <span>2. Risk vs. Impact</span>
    </div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Risk (ความเสี่ยง)</strong>
        <div class="reading-distinction-desc">การพิจารณาโอกาสเกิด (Likelihood) ร่วมกับผลกระทบ (Impact) จากเหตุการณ์ที่ไม่แน่นอน</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Impact (ผลกระทบ)</strong>
        <div class="reading-distinction-desc">ขนาดหรือมูลค่าความเสียหายที่เกิดขึ้นจริงเมื่อระบบถูกโจมตี</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header">
      <span>3. Authentication vs. Authorization</span>
    </div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Authentication (พิสูจน์ตัวตน)</strong>
        <div class="reading-distinction-desc">ยืนยันว่าคุณคือบุคคลนั้นจริงหรือไม่ ("Prove who you are")</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Authorization (กำหนดสิทธิ์)</strong>
        <div class="reading-distinction-desc">ตัดสินว่าคุณมีสิทธิ์ทำอะไรกับระบบได้บ้าง ("What can you do")</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header">
      <span>4. Confidentiality vs. Privacy</span>
    </div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Confidentiality (ความลับ)</strong>
        <div class="reading-distinction-desc">ป้องกันไม่ให้ข้อมูลลับถูกเปิดเผยแก่ผู้ไม่มีสิทธิ์</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Privacy (ความเป็นส่วนตัว)</strong>
        <div class="reading-distinction-desc">สิทธิและการคุ้มครองข้อมูลส่วนบุคคล (PII) ตามกฎหมายและเจตนารมณ์ของเจ้าของข้อมูล</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header">
      <span>5. Integrity vs. Availability</span>
    </div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Integrity (ความถูกต้อง)</strong>
        <div class="reading-distinction-desc">ข้อมูลต้องไม่ถูกแก้ไขหรือทำลายโดยมิชอบ ("Can I trust the data?")</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Availability (ความพร้อมใช้)</strong>
        <div class="reading-distinction-desc">ระบบและข้อมูลพร้อมให้ผู้มีสิทธิ์เข้าถึงตามเวลาที่จำเป็นและข้อกำหนดบริการ ("Can I access it?")</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header">
      <span>6. Hashing vs. Encryption</span>
    </div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Hashing</strong>
        <div class="reading-distinction-desc">ฟังก์ชันทางเดียว (One-way) ใช้คำนวณค่าเพื่อตรวจสอบความถูกต้อง ไม่สามารถถอดรหัสกลับได้</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Encryption</strong>
        <div class="reading-distinction-desc">ฟังก์ชันสองทาง (Two-way) เข้ารหัสเพื่อรักษาความลับ และถอดรหัสกลับได้ด้วยกุญแจที่ถูกต้อง</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header">
      <span>7. Preventive vs. Detective</span>
    </div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Preventive (ป้องกัน)</strong>
        <div class="reading-distinction-desc">ปิดกั้นหรือสกัดกั้นการโจมตีไม่ให้เกิดขึ้น (Firewall drop, Door lock, MFA)</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Detective (ตรวจจับ)</strong>
        <div class="reading-distinction-desc">ตรวจจับ ค้นหา และแจ้งเตือนเมื่อเกิดความผิดปกติ (IDS, Log monitor, Motion sensor)</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header">
      <span>8. Corrective vs. Recovery</span>
    </div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Corrective (แก้ไข)</strong>
        <div class="reading-distinction-desc">แก้ไข เยียวยา หรือกำจัดมัลแวร์และอุดช่องโหว่เพื่อลดความเสียหาย</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Recovery (กู้คืน)</strong>
        <div class="reading-distinction-desc">ฟื้นฟูระบบและข้อมูลให้กลับมาให้บริการตามปกติหลังวิกฤต (DRP restore)</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header">
      <span>9. Risk Transfer vs. Risk Mitigation</span>
    </div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Risk Transfer (โอนความเสี่ยง)</strong>
        <div class="reading-distinction-desc">ย้ายเฉพาะภาระทางการเงินไปยังบุคคลภายนอก (ประกันภัยไซเบอร์)</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Risk Mitigation (ลดความเสี่ยง)</strong>
        <div class="reading-distinction-desc">ติดตั้งมาตรการทางเทคนิค/กระบวนการเพื่อลดโอกาสเกิดหรือผลกระทบโดยตรง</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header">
      <span>10. Policy vs. Procedure</span>
    </div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Policy (นโยบาย)</strong>
        <div class="reading-distinction-desc">ทิศทางภาพกว้าง วิสัยทัศน์ และความคาดหวังของผู้บริหารระดับสูง (WHAT & WHY)</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Procedure (ขั้นตอนปฏิบัติ)</strong>
        <div class="reading-distinction-desc">ขั้นตอนการลงมือปฏิบัติทีละขั้นแบบเป็นลำดับสำหรับผู้ใช้งาน (HOW)</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header">
      <span>11. Due Care vs. Due Diligence</span>
    </div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Due Care</strong>
        <div class="reading-distinction-desc">การลงมือกระทำในสิ่งที่สมเหตุสมผลและรับผิดชอบเพื่อปกป้องทรัพย์สิน (DO / Take Action)</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Due Diligence</strong>
        <div class="reading-distinction-desc">การสืบค้น ตรวจสอบ ประเมินผล และติดตามสถานะความเสี่ยงอย่างรอบคอบ (CHECK / Investigate)</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header">
      <span>12. Zero Trust vs. Defense in Depth</span>
    </div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Zero Trust</strong>
        <div class="reading-distinction-desc">ปรัชญาความเชื่อมั่นและการเข้าถึง ("Never Trust, Always Verify" ตรวจสอบทุกบริบท)</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Defense in Depth</strong>
        <div class="reading-distinction-desc">ยุทธศาสตร์สถาปัตยกรรมความปลอดภัยที่วางเกราะป้องกันหลายชั้นสอดประสานกัน</div>
      </div>
    </div>
  </div>
</div>

#### 2. ตัวอย่างโจทย์สถานการณ์ทบทวน (Review Scenarios)

:::scenario
id: 1
topic: CIA Triad
situation: ผู้โจมตีสามารถแก้ไขตัวเลขเงินเดือนในฐานข้อมูลโดยที่ระบบไม่ส่งสัญญาณเตือนใด ๆ
question: เหตุการณ์นี้ส่งผลกระทบต่อหลักการใดของ CIA มากที่สุด?
answer: Integrity
reasoning: เพราะข้อมูลถูกแก้ไขดัดแปลงให้ผิดเพี้ยนไปจากความจริง
:::

:::scenario
id: 2
topic: Access Control
situation: พนักงานกรอกรหัสผ่านผ่านเรียบร้อยแล้ว แต่เมื่อคลิกเปิดไฟล์โฟลเดอร์การเงิน ระบบแจ้งว่าไม่สามารถเข้าถึงได้
question: ปัญหานี้เกี่ยวข้องกับขั้นตอนใดของระบบควบคุมการเข้าถึง?
answer: Authorization
reasoning: เนื่องจาก Authentication ยืนยันตัวตนผ่านแล้ว แต่สิทธิ์การเข้าถึงไม่อนุญาต
:::

:::scenario
id: 3
topic: Risk Management
situation: บริษัทแห่งหนึ่งตัดสินใจซื้อกรมธรรม์ประกันภัยไซเบอร์ (Cyber Insurance) วงเงิน 50 ล้านบาท เพื่อคุ้มครองกรณีข้อมูลรั่วไหล
question: จัดเป็นกลยุทธ์การบริหารความเสี่ยงรูปแบบใด?
answer: Risk Transfer (Sharing)
reasoning: การโอนย้ายภาระทางการเงินไปยังบริษัทประกันภัย
:::

:::scenario
id: 4
topic: Professional Conduct
situation: เจ้าหน้าที่ความปลอดภัยนำโปรแกรม Vulnerability Scanner มาสแกนเซิร์ฟเวอร์ทั้งหมดในองค์กรเพื่อทำรายงานความเสี่ยง
question: การกระทำนี้สะท้อนถึงหลักการใดระหว่าง Due Care กับ Due Diligence?
answer: Due Diligence
reasoning: เนื่องจากเป็นการตรวจสอบ สืบค้น และประเมินความเสี่ยงอย่างรอบคอบ
:::

:::scenario
id: 5
topic: Professional Conduct
situation: เมื่อระบบสแกนพบช่องโหว่ระดับวิกฤต ทีมงานจึงเร่งดาวน์โหลดและติดตั้ง Security Patch ทันที
question: การลงมือติดตั้ง Patch สะท้อนถึงหลักการใด?
answer: Due Care
reasoning: เป็นการลงมือปฏิบัติเพื่อปกป้องทรัพย์สิน
:::

:::scenario
id: 6
topic: Risk Analysis
situation: ผู้บริหารพิจารณาแล้วพบว่า ค่าใช้จ่ายในการซื้ออุปกรณ์ป้องกัน DDoS มูลค่าปีละ 1,000,000 บาท สูงกว่าความเสียหายเฉลี่ยต่อปีที่คาดว่าจะเกิดขึ้น (ALE = 50,000 บาท) ผู้บริหารจึงลงนามอนุมัติไม่ซื้ออุปกรณ์และยอมรับความเสี่ยงนี้
question: จัดเป็นกลยุทธ์การบริหารความเสี่ยงรูปแบบใด?
answer: Risk Acceptance
reasoning: การยอมรับความเสี่ยงอย่างเป็นทางการเมื่อต้นทุนสูงกว่าผลประโยชน์
:::

:::scenario
id: 7
topic: Security Architecture
situation: องค์กรบังคับใช้นโยบายว่า แม้พนักงานจะล็อกอินผ่านคอมพิวเตอร์ที่ต่อสาย LAN ภายในอาคารสำนักงานใหญ่ ทุกคนยังต้องยืนยันตัวตนผ่าน MFA และระบบจะตรวจสอบสุขภาพของเครื่องก่อนอนุญาตให้เข้าถึงคลาวด์
question: สอดคล้องกับแนวคิดทางสถาปัตยกรรมความปลอดภัยใด?
answer: Zero Trust Architecture
reasoning: Never Trust, Always Verify ไม่ให้ความเชื่อถือโดยปริยายเพียงเพราะอยู่ภายในเครือข่าย
:::

:::scenario
id: 8
topic: Security Controls
situation: ป้ายเตือนขนาดใหญ่เขียนว่า *"พื้นที่หวงห้าม บันทึกภาพด้วยกล้องวงจรปิดตลอด 24 ชั่วโมง ผู้บุกรุกจะถูกดำเนินคดีตามกฎหมาย"*
question: ป้ายเตือนนี้ทำหน้าที่เป็น Security Control ประเภทใด?
answer: Deterrent Control
reasoning: มุ่งยับยั้งใจและขัดขวางไม่ให้ผู้ประสงค์ร้ายกล้าลงมือกระทำผิด
:::

#### 3. สรุป Keyword ลัดก่อนสอบ (Exam Keyword Cheat Sheet)

| Keyword ในโจทย์ข้อสอบ | เชื่อมโยงไปยังคำตอบ / แนวคิด |
|---|---|
| *Unauthorized disclosure / Read without permission* | **Confidentiality** |
| *Unauthorized modification / Tampering / Data altered* | **Integrity** |
| *Downtime / Service disruption / Inaccessible system* | **Availability** |
| *Claim identity / Who are you? — กล่าวอ้างตัวตน* | **Identification (การระบุตัวตน)** |
| *Prove the claimed identity / Prove it — พิสูจน์ตัวตนที่กล่าวอ้าง* | **Authentication (การพิสูจน์ตัวตน)** |
| *Permissions / Allowed actions / Read vs Write* | **Authorization** |
| *Logs / Audit trails / Trace actions* | **Accounting / Accountability** |
| *Evidence of transaction / Cannot deny sending* | **Non-repudiation** |
| *Threat exploits weakness* | **Vulnerability → Risk** |
| *Cease risky activity / Stop service* | **Risk Avoidance** |
| *Install patches / Deploy MFA / Lower impact* | **Risk Mitigation** |
| *Purchase cyber insurance / Third-party SLA* | **Risk Transfer** |
| *Formal executive sign-off / Cost exceeds benefit* | **Risk Acceptance** |
| *Risk remaining after controls deployed* | **Residual Risk** |
| *High-level management direction (WHAT)* | **Policy** |
| *Mandatory minimum specification (REQUIRED)* | **Standard** |
| *Step-by-step technical instructions (HOW)* | **Procedure** |
| *Advisory best practice recommendations (SHOULD)* | **Guideline** |
| *Reasonable steps taken to protect (DO)* | **Due Care** |
| *Investigate, assess, evaluate, verify (CHECK)* | **Due Diligence** |
| *Verify every access regardless of location* | **Zero Trust** |
| *Multiple layered safeguards / Redundant defenses* | **Defense in Depth** |
| *Society → Act honorably → Principals → Profession* | **ISC2 Code of Ethics (Canons 1–4)** |

</section>
