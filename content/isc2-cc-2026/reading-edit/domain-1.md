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
<div class="reading-diag-desktop">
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
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-concept-relationships"><ul><li>ฐานข้อมูลลูกค้าเป็น Asset · การตั้งค่าที่เปิดกว้างเกินไปเป็น Vulnerability</li><li>ผู้ก่อภัยอาจใช้จุดอ่อนผ่าน Exploit จนข้อมูลรั่วไหล · โอกาสและผลกระทบประกอบกันเป็น Risk</li><li>มาตรการช่วยลดโอกาสเกิดหรือผลกระทบ ภัยธรรมชาติอาจเกิดโดยไม่มีผู้ก่อภัย</li></ul></div>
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
<div class="reading-diag-desktop">
<svg id="d1-cia-overview" viewBox="0 0 640 170" role="img" aria-label="CIA เป็นสามเป้าหมายที่เสริมกัน Confidentiality ใครเห็นข้อมูล Integrity เชื่อถือข้อมูลได้ไหม Availability ผู้มีสิทธิ์ใช้ได้เมื่อจำเป็น">
<g fill="none" stroke="var(--blue)" stroke-width="2.5"><rect x="92" y="32" width="28" height="24" rx="3"/><path d="M98 32v-8a8 8 0 0 1 16 0v8M307 20l16-6 16 6v18l-16 16-16-16zM315 33l6 6 10-13"/><rect x="520" y="16" width="32" height="17" rx="3"/><rect x="520" y="39" width="32" height="17" rx="3"/><path d="M526 25h3M526 48h3"/></g>
<g fill="var(--text)" font-size="20" text-anchor="middle"><text x="106" y="92" font-weight="600">Confidentiality</text><text x="106" y="126">ใครเห็นได้</text><text x="323" y="92" font-weight="600">Integrity</text><text x="323" y="126">ข้อมูลเชื่อถือได้ไหม</text><text x="536" y="92" font-weight="600">Availability</text><text x="536" y="126">ใช้ได้เมื่อจำเป็นไหม</text></g>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-cia-overview"><ul><li>Confidentiality · ใครเห็นข้อมูลได้</li><li>Integrity · เชื่อถือความถูกต้องของข้อมูลได้ไหม</li><li>Availability · ผู้มีสิทธิ์เข้าถึงได้เมื่อจำเป็นไหม</li></ul></div>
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
- **Multi-Factor Authentication (MFA):** ช่วยลดความเสี่ยงที่ผู้สวมรอยจะเข้าถึงข้อมูล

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

ความสำคัญของ Integrity เห็นได้ในธุรกรรมธนาคารด้วย ยอดโอน **&#36;10,000** ที่ถูกลบเลขศูนย์หนึ่งตัวกลายเป็น **&#36;1,000** ทำให้ข้อมูลยังอยู่แต่ความหมายเปลี่ยนไป การตรวจไฟล์ดาวน์โหลดด้วย Checksum หรือ Hash ต้องเทียบกับค่าจากแหล่งที่เชื่อถือได้ ตัวอย่างอัลกอริทึมที่พบบ่อยคือ MD5 และตระกูล SHA แต่ MD5 มีข้ออ่อนด้าน Collision จึงควรใช้ Hash ที่เหมาะกับงานความมั่นคงปลอดภัย เช่น SHA-256 รวมถึงตรวจลายมือชื่อดิจิทัลของอีเมลและป้องกันการแก้ไข Log หรือรายการฐานข้อมูลโดยผู้ไม่มีสิทธิ์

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
<div class="reading-diag-desktop">
<svg id="d1-availability-topology" viewBox="0 0 640 290" role="img" aria-label="ผู้ใช้ส่งคำขอผ่าน Load Balancer ที่ตรวจ Health Check ไปยัง Web Server 01 และ 02 ซึ่ง Active ส่วน Server 03 อยู่ Standby เพื่อทดแทนเมื่อจำเป็น">
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><circle cx="52" cy="115" r="12"/><path d="M32 152v-10a20 20 0 0 1 40 0v10M82 134h85M340 134h20V54h70M360 134h70"/><polyline points="157 128 167 134 157 140"/>
<path d="M360 134v80h70" stroke-dasharray="5 4"/>
<rect x="170" y="97" width="170" height="76" rx="6"/>
<rect x="430" y="25" width="38" height="50" rx="3"/><path d="M436 37h26M436 47h26M436 61h6"/>
<rect x="430" y="105" width="38" height="50" rx="3"/><path d="M436 117h26M436 127h26M436 141h6"/>
<rect x="430" y="185" width="38" height="50" rx="3" stroke-dasharray="5 4"/><path d="M436 197h26M436 207h26M436 221h6"/></g>
<g fill="var(--text)" font-size="20"><text x="20" y="185">Users</text><text x="184" y="127" font-weight="600">Load Balancer</text><text x="184" y="154">Health Check</text><text x="483" y="45" font-weight="600">Server 01</text><text x="483" y="70">Active</text><text x="483" y="125" font-weight="600">Server 02</text><text x="483" y="150">Active</text><text x="483" y="205" font-weight="600">Server 03</text><text x="483" y="230">Standby</text></g>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-availability-topology"><ul><li>ผู้ใช้ส่งคำขอผ่าน Load Balancer</li><li>Health Check ใช้ตรวจว่า Web Server 01 และ 02 พร้อมรับคำขอหรือไม่</li><li>Web Server 03 อยู่ Standby เพื่อรับหน้าที่ทดแทนเมื่อจำเป็น</li></ul></div>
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
<div class="reading-diag-desktop">
<svg id="d1-access-process" viewBox="0 0 640 250" role="img" aria-label="Identification กล่าวอ้างตัวตน ตามด้วย Authentication พิสูจน์ตัวตน และ Authorization ตรวจสิทธิ์ ส่วน Accounting บันทึกเหตุการณ์ที่เกี่ยวข้องตลอดทั้งกระบวนการรวมถึงความพยายามที่ล้มเหลว">
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><path d="M185 85h30M415 85h30"/><polyline points="205 79 215 85 205 91"/><polyline points="435 79 445 85 435 91"/><path d="M105 125v45M320 125v45M535 125v45" stroke-dasharray="4 5"/><path d="M32 170h576v62H32z"/></g>
<g fill="var(--text)" font-size="20" text-anchor="middle"><text x="105" y="70" font-weight="600">Identification</text><text x="105" y="102">กล่าวอ้างตัวตน</text><text x="320" y="70" font-weight="600">Authentication</text><text x="320" y="102">พิสูจน์ตัวตน</text><text x="535" y="70" font-weight="600">Authorization</text><text x="535" y="102">ตรวจสิทธิ์</text><text x="320" y="197" font-weight="600">Accounting</text><text x="320" y="223">บันทึกเหตุการณ์ที่เกี่ยวข้อง · สำเร็จและล้มเหลว</text></g>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-access-process"><ul><li>Identification · แจ้งว่าตัวตนคือใคร</li><li>Authentication · ตรวจหลักฐานยืนยันตัวตน</li><li>Authorization · ตัดสินสิทธิ์ตามนโยบาย</li><li>Accounting · บันทึกหลักฐานตลอดกระบวนการ รวมความพยายามที่ล้มเหลว</li></ul></div>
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
| **Authorization** · Grant Permissions | ขอเปิดไฟล์หรือรันโปรแกรม | ตัดสินจากรายการสิทธิ์ (Access Control List หรือ ACL) หรือสิทธิ์ตามบทบาท (Role-Based Access Control หรือ RBAC) ว่าทำกับทรัพยากรนั้นได้ไหม |
| **Accounting / Auditing** · Track Actions | ใช้ระบบหรือพยายามเข้าถึง | บันทึกกิจกรรม เวลา และผลลัพธ์เพื่อตรวจย้อนหลัง รวมถึงคำขอที่ไม่สำเร็จ |

ลองแยกคำว่า **บอกชื่อ** ออกจาก **พิสูจน์ตัวตน** การรู้ Username ของใครสักคนทำได้เพียงกล่าวอ้างเป็นคนนั้น ยังไม่ใช่หลักฐานว่าเราเป็นเจ้าของบัญชี หัวข้อถัดไปจะดูว่าระบบใช้หลักฐานกี่ประเภทเพื่อเพิ่มความมั่นใจได้อย่างไร

<div id="topic-1-1-mfa" class="reading-topic-anchor"></div>

### 1.1.4 Multi-Factor Authentication (MFA)

**MFA** คือการพิสูจน์ตัวตนโดยใช้ปัจจัยตั้งแต่ **2 ประเภทที่แตกต่างกันขึ้นไป (Two or More Independent Factors)**

คำว่า **หลายปัจจัย** ให้นับประเภทของหลักฐานที่ตรวจอย่างอิสระ การถามความลับสองข้อยังอาศัยหลักฐานประเภทเดียวกัน จึงควรเข้าใจทั้งสิ่งที่ระบบตรวจและวิธีที่หลักฐานนั้นอาจล้มเหลว

<figure class="re-figure">
<div class="reading-diag-desktop">
<svg id="d1-mfa-factors" viewBox="0 0 640 155" role="img" aria-label="ปัจจัย MFA สามประเภท Know คือความรู้ Have คือสิ่งที่ครอบครอง และ Are คือชีวมิติ">
<g fill="none" stroke="var(--blue)" stroke-width="2.5"><circle cx="98" cy="35" r="10"/><path d="M108 35h26v8h-8v-8M120 35v9"/><rect x="306" y="15" width="30" height="44" rx="4"/><path d="M318 52h6M513 54v-8a22 22 0 0 1 44 0v8M520 59V45a15 15 0 0 1 30 0v14M528 63V45a7 7 0 0 1 14 0v18"/></g>
<g fill="var(--text)" font-size="20" text-anchor="middle"><text x="106" y="95" font-size="24" font-weight="600">Know</text><text x="106" y="128">สิ่งที่คุณรู้</text><text x="320" y="95" font-size="24" font-weight="600">Have</text><text x="320" y="128">สิ่งที่คุณมี</text><text x="535" y="95" font-size="24" font-weight="600">Are</text><text x="535" y="128">สิ่งที่คุณเป็น</text></g>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-mfa-factors"><ul><li>Know · สิ่งที่รู้ เช่น Password หรือ PIN</li><li>Have · สิ่งที่ครอบครอง เช่น Security Key</li><li>Are · ลักษณะของร่างกาย เช่น ลายนิ้วมือ</li></ul></div>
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

<div data-reading-quiz="mfa-pin" data-review-title="MFA — Knowledge Check">
<div data-review-question="pin-and-password" data-review-correct="same">
<p lang="th" data-review-stem>ระบบหนึ่งให้ผู้ใช้กรอก Password แล้วตอบคำถามลับ (Security Question) ก่อนเข้าระบบ <strong>การตรวจสองขั้นนี้นับเป็น MFA ได้ไหม</strong></p>
<ol type="A"><li data-review-option="extra">ได้ เพราะมีข้อมูลลับสองชุด</li><li data-review-option="same">ไม่ได้ เพราะทั้งคู่เป็นปัจจัยประเภท Knowledge</li><li data-review-option="possession">ได้ เพราะคำตอบคำถามลับผูกกับประวัติส่วนตัวของผู้ใช้</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>ไม่ได้ เพราะทั้งคู่เป็นปัจจัยประเภท Knowledge</strong></p><p lang="th" data-review-explanation>ยังเป็น Knowledge ประเภทเดิม การนับ MFA จึงต้องดูประเภทและความเป็นอิสระของหลักฐาน แยกจากจำนวนช่องที่ให้ผู้ใช้กรอก</p></details>
</div>
</div>

#### อุปกรณ์จริงตรวจหลักฐานต่างกันอย่างไร

<div class="re-compare">
  <figure class="reading-figure">
    <div class="reading-figure-img-wrap">
      <img src="assets/images/reading/yubikey-5-nfc-token.png" style="--w:900;--h:600" alt="กุญแจความปลอดภัยฮาร์ดแวร์ YubiKey 5 NFC แบบ USB-A (Hardware Security Key)" class="reading-figure-img" width="900" height="600" loading="lazy">
    </div>
    <figcaption class="reading-figcaption">
      <div class="reading-figure-header">
        <span class="reading-figure-badge badge-have">Something You Have</span>
        <h5 class="reading-figure-title">Cryptographic Hardware Security Key</h5>
      </div>
      <p class="reading-figure-desc">ตัวอย่างกุญแจความปลอดภัยฮาร์ดแวร์ (YubiKey 5 NFC) พิสูจน์ตัวตนด้วยกุญแจเข้ารหัสลับภายในชิป (FIDO2 / WebAuthn) ช่วยป้องกันการดักจับรหัสผ่านและการโจมตีแบบฟิชชิ่งได้อย่างมีประสิทธิภาพสูง เพราะใช้กลไกการยืนยันตัวตนด้วยกุญแจสาธารณะที่ผูกกับโดเมน (Origin-bound)</p>
      <p class="reading-attribution">ภาพ: <a href="https://commons.wikimedia.org/wiki/File:YubiKey_5_NFC.png">YubiKey 5 NFC</a> โดย FelixLadd (Wikimedia Commons) · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · ไม่ได้ดัดแปลง</p>
    </figcaption>
  </figure>

  <figure class="reading-figure">
    <div class="reading-figure-img-wrap">
      <img src="assets/images/reading/datacenter-biometric-scanner.jpg" style="--w:281;--h:425" alt="เครื่องอ่านรูปทรงมือ (Hand Geometry Reader) ติดผนัง ผู้ใช้วางมือบนแท่นที่มีหมุดนำนิ้ว เหนือแท่นมีจอแสดงผลและแป้นกด PIN" class="reading-figure-img" width="281" height="425" loading="lazy">
    </div>
    <figcaption class="reading-figcaption">
      <div class="reading-figure-header">
        <span class="reading-figure-badge badge-are">Something You Are</span>
        <h5 class="reading-figure-title">Hand Geometry Reader (Biometric Access Control)</h5>
      </div>
      <p class="reading-figure-desc">ตัวอย่างเครื่องอ่านรูปทรงมือ (Hand Geometry Reader) ควบคุมการเข้าออกพื้นที่ ผู้ใช้วางมือตามหมุดนำนิ้ว แล้วระบบวัดขนาดและรูปทรงของนิ้วและฝ่ามือเทียบกับข้อมูลที่ลงทะเบียนไว้ แต่ยังอาจยอมรับผิดคน ปฏิเสธเจ้าของตัวจริง หรือถูกปลอมแปลงได้ จึงต้องปกป้องเซนเซอร์และข้อมูลชีวมิติ / Biometric matching can make errors or face spoofing; protect the sensor and biometric data.</p>
      <p class="reading-attribution">ภาพ: <a href="https://commons.wikimedia.org/wiki/File:Physical_security_access_control_with_a_fingerprint_scanner.jpg">Physical security access control with a fingerprint scanner</a> โดย Lgate74 (Wikimedia Commons) · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> · ไม่ได้ดัดแปลง</p>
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
<div class="reading-diag-desktop">
<svg id="d1-authorization-decision" viewBox="0 0 640 330" role="img" aria-label="Alice Finance Senior และ Bob Marketing Intern ยืนยันตัวตนผ่านทั้งคู่ Access Control Engine ประเมินสิทธิ์อ่าน Q4 Audit Report ตามนโยบาย Alice ได้รับอนุญาต ส่วน Bob ถูกปฏิเสธ แต่ละผลผูกกับคำขอของคนเดิม">
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><path d="M188 72h48v48h9M188 200h48v-48h9M415 120h25V72h20M415 152h25v48h20"/><rect x="245" y="92" width="170" height="90" rx="6"/><polyline points="450 66 460 72 450 78"/><polyline points="450 194 460 200 450 206"/><path d="M320 182v65"/><rect x="280" y="248" width="80" height="58" rx="4"/><path d="M294 263h52M294 277h52M294 291h32"/></g>
<g fill="var(--text)" font-size="20"><text x="10" y="40" font-weight="600">Alice · ผ่าน MFA</text><text x="10" y="71">Finance_Senior</text><text x="10" y="169" font-weight="600">Bob · ผ่าน MFA</text><text x="10" y="200">Marketing_Intern</text><text x="327" y="119" text-anchor="middle" font-weight="600">Access</text><text x="327" y="145" text-anchor="middle" font-weight="600">Control Engine</text><text x="327" y="173" text-anchor="middle">Policy</text><text x="475" y="68" font-weight="600">อนุญาตให้อ่าน</text><text x="475" y="99">Read Permitted</text><text x="475" y="196" font-weight="600">ปฏิเสธคำขอ</text><text x="475" y="227">403 Forbidden</text><text x="380" y="277">ไฟล์รายงาน</text><text x="380" y="305">Q4 Audit Report</text></g>
<g fill="none" stroke-width="3"><path d="M475 35l7 7 13-16" stroke="var(--green)"/><path d="M475 157l15-15m-15 0 15 15" stroke="var(--red)"/></g>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-authorization-decision"><ul><li>Alice และ Bob ยืนยันตัวตนผ่านทั้งคู่ และขออ่านไฟล์เดียวกัน</li><li>ระบบประเมินสิทธิ์จากนโยบาย · Alice อยู่ Finance_Senior จึงอ่านได้</li><li>Bob อยู่ Marketing_Intern จึงถูกปฏิเสธ ผลของแต่ละคำขอถูกบันทึกแยกกัน</li></ul></div>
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
<p><strong>ตัวอย่างบางส่วนของผลตอบกลับ HTTP/1.1 สมมติ</strong> · แสดงสถานะและเนื้อหาที่ใช้เทียบกับ Audit Log โดยละส่วนกำหนดขอบเขตของข้อความตอบกลับไว้</p>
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
<div class="reading-diag-desktop">
<svg id="d1-privacy-relationships" viewBox="0 0 640 280" role="img" aria-label="Data Subject มีสิทธิตามกฎหมายที่ใช้บังคับ Data Controller กำหนดวัตถุประสงค์และวิธีการ และออกคำสั่งให้ Data Processor ประมวลผลแทน ความสัมพันธ์นี้ไม่ใช่ขั้นตอนตามเวลาและไม่ได้หมายความว่าต้องใช้ความยินยอมทุกกรณี">
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><path d="M180 150h60M395 150h60"/><polyline points="230 144 240 150 230 156"/><polyline points="190 144 180 150 190 156"/><polyline points="445 144 455 150 445 156"/></g>
<g fill="var(--text)" font-size="20" text-anchor="middle"><text x="95" y="78" font-weight="600">Data Subject</text><text x="95" y="113">บุคคลที่ข้อมูลระบุถึง</text><text x="320" y="78" font-weight="600">Data Controller</text><text x="320" y="113">กำหนดทำไม / อย่างไร</text><text x="545" y="78" font-weight="600">Data Processor</text><text x="545" y="113">ประมวลผลแทน</text><text x="205" y="190">สิทธิ / หน้าที่</text><text x="430" y="190">คำสั่ง</text><text x="320" y="250" fill="var(--blue)">อำนาจตัดสินใจและหน้าที่สัมพันธ์กัน</text></g>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-privacy-relationships"><ul><li>Data Subject · เจ้าของข้อมูลมีสิทธิตามกฎหมาย</li><li>Data Controller · กำหนดวัตถุประสงค์และวิธีประมวลผล</li><li>Data Processor · ประมวลผลแทนตามที่ได้รับมอบหมาย</li></ul></div>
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
<div class="reading-diag-desktop">
<svg id="d1-zero-trust-decision" viewBox="0 0 640 320" role="img" aria-label="ผู้ใช้หรืออุปกรณ์ขอเข้าถึงทรัพยากร ผ่านการประเมินตัวตน สภาพอุปกรณ์ สิทธิ์ ความเสี่ยงและบริบท นโยบายอาจอนุญาตหรือปฏิเสธ พร้อมประเมินต่อเนื่อง">
<g fill="none" stroke="var(--text-dim)" stroke-width="2"><path d="M150 148h65M390 148h60M390 170h35v70h40"/><polyline points="455 234 465 240 455 246"/><polyline points="205 142 215 148 205 154"/><polyline points="440 142 450 148 440 154"/><rect x="220" y="108" width="170" height="80" rx="6"/><path d="M305 80v28M305 188v65h-200v-65" stroke-dasharray="5 5"/><polyline points="99 198 105 188 111 198"/></g>
<g fill="var(--text)" font-size="20" text-anchor="middle"><text x="320" y="30">Identity · Device posture · Permissions</text><text x="320" y="64">Risk · Context</text><text x="90" y="139" font-weight="600">User / Device</text><text x="90" y="170">ขอเข้าถึง</text><text x="305" y="142" font-weight="600">Policy Evaluation</text><text x="305" y="174">ประเมินนโยบาย</text><text x="520" y="139" font-weight="600">อนุญาตตามสิทธิ์</text><text x="520" y="170">Resource</text><text x="520" y="267" font-weight="600">หรือปฏิเสธ</text><text x="305" y="291" fill="var(--blue)">ประเมินต่อเนื่องเมื่อเงื่อนไขเปลี่ยน</text></g>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-zero-trust-decision"><ul><li>ผู้ใช้หรืออุปกรณ์ขอเข้าถึงทรัพยากร</li><li>นโยบายพิจารณาตัวตน สภาพอุปกรณ์ สิทธิ์ ความเสี่ยง และบริบท แล้วอนุญาตหรือปฏิเสธ</li><li>ติดตามและประเมินใหม่เมื่อพฤติกรรมหรือความเสี่ยงเปลี่ยน</li></ul></div>
<figcaption>เส้นประสื่อการประเมินต่อเนื่องตามพฤติกรรมและความเสี่ยง ผลการตัดสินใช้หลักฐานของคำขอและนโยบายที่บังคับใช้ในขณะนั้น</figcaption>
</figure>

หลักการที่ใช้ร่วมกันคือยืนยันตัวตนและประเมินอุปกรณ์ตามบริบทของแต่ละคำขอ จำกัดสิทธิ์ด้วย **Least Privilege** แบ่งเครือข่ายละเอียดด้วย **Micro-segmentation** และติดตามพฤติกรรมกับความเสี่ยงแบบเรียลไทม์ แนวคิด **Assume Breach** ให้เตรียมพร้อมเสมือนอาจมีการบุกรุกเกิดขึ้นแล้ว เพื่อจำกัดการเคลื่อนที่และผลกระทบภายใน

#### Defense in Depth ให้มาตรการเสริมกันรอบทรัพย์สิน

เมื่อมาตรการหนึ่งล้มเหลว มาตรการอีกด้านอาจยังช่วยจำกัดการเข้าถึง ตรวจจับ หรือกู้คืนได้ ชั้นต่าง ๆ อาจมีจุดพึ่งพาร่วมกัน จึงยังต้องตรวจหาจุดล้มเหลวเดี่ยว (**Single Point of Failure**) และทดสอบว่ามาตรการทำงานร่วมกันจริง

<figure class="re-figure">
<div class="reading-diag-desktop">
<svg id="d1-defense-layers" viewBox="0 0 640 390" role="img" aria-label="เจ็ดตัวอย่างชั้นป้องกันเสริมกันรอบข้อมูล People and Policies, Perimeter, Network, Identity and Access, Endpoint, Application and Data, Resilience and Response ไม่มีลูกศรลำดับเวลา">
<g fill="none" stroke="var(--line)" stroke-width="2"><rect x="10" y="12" width="420" height="360" rx="8"/><path d="M10 62h420M10 112h420M10 162h420M10 212h420M10 262h420M10 312h420M430 190h50"/><rect x="480" y="145" width="150" height="90" rx="6" stroke="var(--blue)"/></g>
<g fill="var(--text)" font-size="20"><text x="30" y="45">People &amp; Policies</text><text x="30" y="95">Perimeter</text><text x="30" y="145">Network</text><text x="30" y="195">Identity &amp; Access</text><text x="30" y="245">Endpoint</text><text x="30" y="295">Application &amp; Data</text><text x="30" y="345">Resilience &amp; Response</text><text x="555" y="183" text-anchor="middle" font-weight="600">Protected</text><text x="555" y="214" text-anchor="middle" font-weight="600">Data</text></g>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-defense-layers"><ul><li>มาตรการหลายชั้นช่วยคุ้มครองข้อมูลพร้อมกัน · ดูตัวอย่างแต่ละชั้นในตารางถัดไป</li><li>เมื่อชั้นหนึ่งพลาด ชั้นอื่นยังช่วยจำกัดการเข้าถึงหรือผลเสีย</li></ul></div>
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
<div class="reading-diag-desktop">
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
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-ale-safeguard-roi"><ul><li>ก่อนใช้ · ALE 40,000 USD/ปี</li><li>หลังใช้ · ALE 5,000 + ต้นทุนมาตรการ 10,000 = 15,000 USD/ปี</li><li>ส่วนต่างที่ประเมินได้ · ประหยัดสุทธิ 25,000 USD/ปี</li></ul></div>
<figcaption>ทั้งสองแท่งเริ่มที่ศูนย์บนสเกลเดียวกัน สีเหลืองคือ ALE สีฟ้าคือต้นทุนมาตรการ หลังใช้เหลือ ALE 5,000 บวกต้นทุน 10,000 เท่ากับ 15,000 USD/ปี วงเล็บใต้พื้นที่ว่างแสดงส่วนต่างที่คาดว่าจะประหยัดได้</figcaption>
</figure>

ALE ลดลง **&#36;35,000 ต่อปี** หักต้นทุนมาตรการ **&#36;10,000 ต่อปี** เหลือผลประโยชน์สุทธิที่ประเมินได้ **+&#36;25,000 ต่อปี** ตัวเลขสนับสนุนการลงทุนภายใต้สมมติฐานนี้ ผู้บริหารยังต้องทดสอบการกู้คืนจริง ติดตามประสิทธิผลและค่าใช้จ่าย แล้วปรับประมาณการเมื่อข้อมูลเปลี่ยน

<div id="topic-1-2-risk-lifecycle" class="reading-topic-anchor"></div>

### 1.2.3 Risk Management Lifecycle

เดือนก่อนองค์กรอาจยอมรับความเสี่ยงของเซิร์ฟเวอร์หนึ่งเครื่องได้ แต่เมื่อย้ายบริการสำคัญมาลงเครื่องเดิม ผลกระทบอาจเปลี่ยน การบริหารความเสี่ยงจึงต้องวนกลับมาทบทวนทั้งข้อมูลและการตัดสินใจ

<figure class="re-figure">
<div class="reading-diag-desktop">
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
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-risk-learning-cycle"><ul><li>Identify · ระบุความเสี่ยง → Assess · ประเมิน</li><li>Treat · จัดการ → Monitor · ติดตามและนำผลกลับไประบุความเสี่ยง</li><li>สื่อสารและรายงานได้ตลอดรอบ</li></ul></div>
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

| จุดประเมินในระบบบัญชี | สิ่งที่ใช้ตัดสิน |
|---|---|
| **Inherent Risk** · ก่อนคำนึงถึงมาตรการ | ประเมินโอกาสที่บุคคลภายนอกจะเข้าถึงบัญชีและผลเสียต่อข้อมูลหรือธุรกิจ โดยยังไม่คำนึงถึงการควบคุมการเข้าถึง |
| **Residual Risk** · ใช้รหัสผ่านอยู่แล้ว | รหัสผ่านเป็นมาตรการควบคุมหนึ่ง ความเสี่ยงจากการยึดบัญชีเมื่อรหัสผ่านรั่วคือความเสี่ยงที่เหลือภายใต้มาตรการนี้ และเป็นฐานเทียบก่อนเพิ่ม MFA |
| **Residual Risk** · ประเมินใหม่หลังเพิ่ม MFA | ใช้รหัสผ่านที่ขโมยมาเพียงอย่างเดียวเข้าระบบได้ยากขึ้น แต่ยังต้องประเมินความเสี่ยงที่เหลือตามวิธียืนยันตัวตนและการใช้งานจริง |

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
<div class="reading-diag-desktop">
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
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-residual-risk-decision"><ul><li>ประเมิน Inherent Risk แล้วประเมิน Residual Risk หลังคำนึงถึงมาตรการ</li><li>อยู่ในกรอบ · ส่งผู้มีอำนาจพิจารณายอมรับ บันทึก และติดตาม</li><li>เกินกรอบ · เลือกจัดการเพิ่มและประเมินใหม่</li></ul></div>
<figcaption>ภาพนี้แสดงการประเมินหลังเลือกใช้มาตรการแล้ว องค์กรอาจเลือกหลีกเลี่ยงหรือแบ่งภาระตั้งแต่ต้นตามบริบทได้</figcaption>
</figure>

- **อยู่ในกรอบ** ให้เจ้าของความเสี่ยงหรือผู้บริหารที่ได้รับมอบหมายพิจารณาและอนุมัติตามนโยบาย อัปเดต **Risk Register** ด้วยเหตุผลและเงื่อนไขที่อนุมัติ แล้วติดตามต่อและทบทวนเมื่อสภาพแวดล้อมเปลี่ยน คะแนนที่อยู่ในกรอบเป็นข้อมูลให้ผู้มีอำนาจตัดสินใจ
- **เกินกรอบ** ให้เลือกทางจัดการเพิ่มตามสาเหตุ เช่น ลดความเสี่ยง แบ่งภาระกับบุคคลที่สาม หรือยุติกิจกรรมที่สร้างความเสี่ยง บันทึกการตัดสินใจแล้วประเมินความเสี่ยงที่เหลืออีกครั้ง

</section>

<section id="obj-1-3" class="reading-objective-section reading-structured-objective">

## Objective 1.3: Understand governance concepts

องค์กรจะเปลี่ยนเป้าหมายด้านความปลอดภัยให้เป็นงานที่ทำได้จริงอย่างไร? ลองตามการตัดสินใจของร้านค้าออนไลน์สมมติ ตั้งแต่การกำหนดทิศทาง ค้นหาข้อกำหนดที่เกี่ยวข้อง ไปจนถึงตรวจผลและจัดการความเสี่ยงที่ยังเหลือ

<div id="topic-1-3-governance-fundamentals" class="reading-topic-anchor"></div>

### 1.3.1 Security Governance Fundamentals

ร้านค้าออนไลน์กำลังเปิดระบบรับคำสั่งซื้อ ทีมต้องปกป้องข้อมูลลูกค้าและเครือข่ายที่มีระบบสำคัญ พร้อมรักษาบริการให้ใช้งานได้ ใครกำหนดระดับความเสี่ยงที่ยอมรับได้ ใครจัดคนและงบ และใครตั้งกฎใน Firewall? ทั้งสามคำถามมีผลต่อการตัดสินใจคนละระดับ

**Security Governance** คือระบบความสัมพันธ์และกระบวนการที่คณะกรรมการและผู้บริหารระดับสูงใช้กำหนดทิศทาง กำกับการดำเนินงาน และมอบความรับผิดชอบ เพื่อให้มาตรการปกป้องทรัพย์สินสนับสนุนเป้าหมายธุรกิจ นโยบาย กฎหมาย และกรอบความเสี่ยงขององค์กร

<figure class="re-figure">
<div class="reading-diag-desktop">
<svg id="d1-governance-responsibilities" class="reading-diagram-svg" viewBox="0 0 520 228" role="img" aria-label="คณะกรรมการและผู้บริหารระดับสูงทำสามหน้าที่ควบคู่กัน คือ Direction กำหนดทิศทาง Oversight ติดตามผล และ Accountability กำหนดผู้รับผิดชอบ">
<rect x="92" y="8" width="336" height="64" rx="18" fill="var(--panel-2)" stroke="var(--line)"/>
<text x="260" y="34" fill="var(--text)" font-size="19" font-weight="700" text-anchor="middle">Board &amp; Senior Management</text>
<text x="260" y="57" fill="var(--text-dim)" font-size="17" text-anchor="middle">คณะกรรมการและผู้บริหารระดับสูง</text>
<path d="M260 72v23M85 117V95h350v22M260 95v22" fill="none" stroke="var(--blue)" stroke-width="2"/>
<g fill="none" stroke="var(--blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle cx="85" cy="141" r="16"/><path d="M79 147l3-10 10-3-3 10z"/>
<path d="M242 142q18-24 36 0-18 24-36 0z"/><circle cx="260" cy="142" r="5"/>
<rect x="423" y="125" width="24" height="33" rx="3"/><path d="M429 143l4 4 8-10"/>
</g>
<g fill="var(--text)" font-size="19" font-weight="700" text-anchor="middle">
<text x="85" y="188">Direction</text><text x="260" y="188">Oversight</text><text x="435" y="188">Accountability</text>
</g>
<g fill="var(--text-dim)" font-size="17" text-anchor="middle">
<text x="85" y="214">กำหนดทิศทาง</text><text x="260" y="214">กำกับและติดตาม</text><text x="435" y="214">ระบุผู้รับผิดชอบ</text>
</g>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-governance-responsibilities"><ul><li>Direction · กำหนดเป้าหมายและทิศทาง</li><li>Oversight · ติดตามผลและทักท้วงเมื่อเบี่ยงจากเป้าหมาย</li><li>Accountability · ระบุผู้รับผิดชอบต่อการตัดสินใจและผล</li></ul></div>
<figcaption>Governance = Direction + Oversight + Accountability คณะกรรมการและผู้บริหารใช้ทั้งสามบทบาทร่วมกัน เช่น อนุมัตินโยบายและกรอบทรัพยากร ระบุผู้รับผิดชอบ และสอบถามผลเทียบกับสิ่งที่อนุมัติ</figcaption>
</figure>

#### จากคำตัดสินไปถึงกฎบน Firewall

<figure class="re-figure">
<div class="reading-diag-desktop">
<svg id="d1-governance-role-flow" class="reading-diagram-svg" viewBox="0 0 520 265" role="img" aria-label="Governance ส่งทิศทางให้ Management Management แปลงเป็นแผนให้ Operations ผลการทำงานและข้อยกเว้นรายงานย้อนขึ้นไป">
<path d="M76 55v164m-7-9 7 9 7-9M445 219V55m-7 9 7-9 7 9" fill="none" stroke="var(--blue)" stroke-width="2.5"/>
<g fill="var(--text-dim)" font-size="17" text-anchor="middle"><text x="76" y="32">ทิศทางลง</text><text x="445" y="247">รายงานขึ้น</text></g>
<g fill="var(--text)" text-anchor="middle">
<text x="260" y="60" font-size="23" font-weight="700">Governance</text><text x="260" y="83" font-size="17">กำหนดว่าต้องปกป้องอะไร</text>
<text x="260" y="130" font-size="21" font-weight="700">Management</text><text x="260" y="153" font-size="17">แปลงทิศทางเป็นแผน</text>
<text x="260" y="200" font-size="21" font-weight="700">Operations</text><text x="260" y="223" font-size="17">ใช้มาตรการและติดตามเหตุ</text>
</g>
<path d="M143 101h234M143 171h234" stroke="var(--line)" fill="none"/>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-governance-role-flow"><ul><li>คณะกรรมการและผู้บริหารกำหนดทิศทางและทรัพยากรลงสู่ทีมปฏิบัติ</li><li>ทีมปฏิบัติรายงานผลและความเสี่ยงกลับขึ้นไปเพื่อทบทวน</li></ul></div>
<figcaption>เส้นทางส่งทิศทางและรายงานผลในองค์กรสมมติ บทบาทจริงอาจซ้อนกันและสายรายงานขึ้นกับโครงสร้างของแต่ละองค์กร</figcaption>
</figure>

ในกรณีนี้ **Governance** อนุมัติให้แยกเครือข่ายสำคัญและจัดสรรทรัพยากรระดับองค์กร **Management** วางแผน แบ่งงบ คน และความรับผิดชอบ กำหนดมาตรฐานการเปลี่ยนกฎ จากนั้น **Operations** โดย Network Security Engineers จึงตั้งกฎบน Firewall หรือเราเตอร์ตามแบบ ทดสอบ ดูเหตุการณ์ และรายงานผลหรือรายการยกเว้นกลับขึ้นไป

<div data-teaching-focus="firewall-rules">
<p><strong>Firewall Rules</strong> · ตัวอย่างสมมติสำหรับขอบเครือข่ายร้านค้า</p>

| Source | Destination | Service | Action |
|---|---|---|---|
| `Admin VLAN` | `Management Network` | `SSH` | <strong style="color:var(--re-viz-green)">Allow</strong> |
| `Guest VLAN` | `Database` | `Any` | <strong style="color:var(--re-viz-red)">Deny</strong> |
| `Internet` | `Web Server` | `HTTPS` | <strong style="color:var(--re-viz-green)">Allow</strong> |
| `Any` | `Any` | `Any` | <strong style="color:var(--re-viz-red)">Deny</strong> |

<p>ตัวกรองในตัวอย่างอ่านจากบนลงล่างและหยุดที่กฎแรกที่ตรงกัน แถวท้ายปฏิเสธคำขอที่ยังไม่ตรงกฎก่อนหน้า ส่วน Web Server เป็นปลายทางที่ตั้งใจเปิด HTTPS ตารางนี้ย่อให้เห็นหลักการอ่านกฎและใช้ชื่อระบบสมมติ</p>
</div>

เมื่อโจทย์ถามว่าใครอนุมัติหลักการ กำหนดเจ้าของความรับผิดชอบ หรือกำกับผล ให้มองที่ **Governance** ส่วนการลงมือเปลี่ยนและทดสอบกฎเป็นงาน **Operations**

<div id="topic-1-3-laws-regulations" class="reading-topic-anchor"></div>

### 1.3.2 Laws and Regulations

ร้านค้าเดียวกันเริ่มรับชำระด้วยบัตร ทีมงานจึงต้องถามว่า **ข้อกำหนดใดเกี่ยวข้องกับกิจกรรมที่ทำจริง** กฎหมายและข้อบังคับที่รัฐหรือหน่วยงานกำกับกำหนดมีผลผูกพันทางกฎหมาย (Legally Enforceable Requirements) การฝ่าฝืนอาจนำไปสู่ค่าปรับ ความรับผิดทางแพ่งหรืออาญาตามกรณี และความเสียหายต่อชื่อเสียง มาตรฐานอุตสาหกรรมอาจผูกพันผ่านข้อตกลงอีกทางหนึ่ง

<div data-teaching-focus="regulatory-classification">

| ข้อกำหนด | ประเภท | ประเด็นคุ้มครอง |
|---|---|---|
| <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" stroke-width="1.8" aria-hidden="true" style="vertical-align:middle"><circle cx="12" cy="7" r="4"/><path d="M4 22v-3a8 8 0 0 1 16 0v3"/></svg> **GDPR** | Regulation ของสหภาพยุโรป | ข้อมูลส่วนบุคคลและความเป็นส่วนตัว |
| <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" stroke-width="1.8" aria-hidden="true" style="vertical-align:middle"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 12h8m-4-4v8"/></svg> **HIPAA** | กฎหมายรัฐบาลกลางสหรัฐฯ | ข้อมูลสุขภาพที่ได้รับความคุ้มครอง (PHI) |
| <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" stroke-width="1.8" aria-hidden="true" style="vertical-align:middle"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h5"/></svg> **PCI DSS** | มาตรฐานอุตสาหกรรมบัตรชำระเงิน | ข้อมูลบัญชีบัตรและสภาพแวดล้อมที่เกี่ยวข้อง |

</div>

**General Data Protection Regulation (GDPR)** คุ้มครองข้อมูลส่วนบุคคล โดย Article 3 กำหนดขอบเขตการใช้บังคับเป็นสองกรณีหลัก:

- **Article 3(1) — มีสถานประกอบการใน EU:** หากการประมวลผลอยู่ในบริบทกิจกรรมของสถานประกอบการของผู้ควบคุมหรือผู้ประมวลผลใน EU กฎหมายใช้บังคับ แม้การประมวลผลจริงจะเกิดนอก EU
- **Article 3(2)(a) — ไม่มีสถานประกอบการใน EU แต่เสนอสินค้าหรือบริการ** แก่บุคคลที่อยู่ใน EU ไม่ว่าจะเก็บเงินหรือไม่
- **Article 3(2)(b) — ไม่มีสถานประกอบการใน EU แต่ติดตามพฤติกรรม** ของบุคคลที่เกิดขึ้นใน EU

สัญชาติของบุคคลเพียงอย่างเดียวจึงบอกขอบเขตการใช้บังคับไม่ได้ ต้องดูที่ตั้งสถานประกอบการและลักษณะกิจกรรมการประมวลผล [GDPR Article 3](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/)

**Health Insurance Portability and Accountability Act (HIPAA)** และกฎที่ออกตามกฎหมายคุ้มครอง **Protected Health Information (PHI)** ซึ่งโดยทั่วไปคือข้อมูลสุขภาพที่ระบุตัวบุคคลได้และอยู่ในขอบเขตของกฎ ทีมต้องตรวจว่านิติบุคคลเป็น Covered Entity เช่น แผนสุขภาพ สำนักหักบัญชีด้านสุขภาพ หรือผู้ให้บริการสุขภาพที่ทำธุรกรรมอิเล็กทรอนิกส์ที่กำหนด หรือเป็น Business Associate ที่ทำงานเกี่ยวกับ PHI แทน Covered Entity หรือไม่ [HHS · Covered Entities and Business Associates](https://www.hhs.gov/hipaa/for-professionals/covered-entities/index.html)

**Payment Card Industry Data Security Standard (PCI DSS)** ใช้ปกป้องข้อมูลบัตรเครดิตหรือเดบิต ทั้งการเก็บ ประมวลผล ส่งต่อ และระบบที่กระทบความปลอดภัยของสภาพแวดล้อมข้อมูลบัตร ภาระผูกพันอาจมาจากกติกาเครือข่ายบัตรและสัญญากับธนาคารผู้รับชำระหรือผู้ให้บริการ ขอบเขตขึ้นกับช่องทางรับชำระและระบบจริง แม้จ้างผู้ให้บริการภายนอกก็ยังต้องตรวจหน้าที่ส่วนที่องค์กรรับผิดชอบ [PCI SSC · PCI DSS](https://www.pcisecuritystandards.org/standards/pci-dss/) · [PCI SSC · Outsourced payment processing](https://www.pcisecuritystandards.org/faqs/1092/)

#### เริ่มประเมินจากกิจกรรมและข้อมูล

<figure class="re-figure">
<div class="reading-diag-desktop">
<svg id="d1-applicability-lenses" class="reading-diagram-svg" viewBox="0 0 520 207" role="img" aria-label="Geography Industry และ Data Type เป็นมิติประกอบการประเมินว่าข้อกำหนดใดใช้กับกิจกรรม">
<g fill="none" stroke="var(--blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle cx="86" cy="28" r="16"/><path d="M70 28h32m-16-16c-12 12-12 20 0 32m0-32c12 12 12 20 0 32"/>
<path d="M244 43V16l16-7 16 7v27zm10 0v-9h12v9m-15-20h3m12 0h3"/>
<path d="M420 12h18l8 8v24h-26zm18 0v9h8m-19 7h12m-12 8h12"/>
<path d="M86 91v29h348V91M260 91v45"/>
</g>
<g fill="var(--text)" text-anchor="middle" font-size="18" font-weight="600"><text x="86" y="74">Geography</text><text x="260" y="74">Industry</text><text x="434" y="74">Data Type</text></g>
<rect x="105" y="136" width="310" height="56" rx="15" fill="var(--panel-2)" stroke="var(--line)"/>
<text x="260" y="170" text-anchor="middle" font-size="21" font-weight="700" fill="var(--text)">Applicability Assessment</text>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-applicability-lenses"><ul><li>พิจารณาร่วมกันว่าองค์กรอยู่ภายใต้กฎหมายใด ใช้ข้อมูลหรือทำกิจกรรมแบบใด และมีสัญญากับใคร</li><li>แต่ละกรอบมีขอบเขตคนละแบบ ดูตัวอย่าง GDPR, HIPAA และ PCI DSS ด้านล่าง</li></ul></div>
<figcaption>ตรวจที่ตั้งและเขตอำนาจ อุตสาหกรรม และประเภทข้อมูล เช่น การเงิน สุขภาพ หรือข้อมูลส่วนบุคคล ควบคู่กับบริการ บทบาทขององค์กร และสัญญา จากนั้นตรวจเงื่อนไขเฉพาะในกฎหมายความมั่นคงไซเบอร์ กฎหมายความเป็นส่วนตัว และกฎคุ้มครองข้อมูลของเขตอำนาจที่เกี่ยวข้อง</figcaption>
</figure>

#### ลองตรวจขอบเขตจากข้อเท็จจริง

ทั้งสามกรณีเป็นตัวอย่างสมมติเพื่อฝึกวิเคราะห์ อ่านข้อมูลที่มีแล้วลองคิดว่าต้องถามอะไรเพิ่มก่อนเปิดคำอธิบาย

<div data-teaching-focus="applicability-explorer">
<details class="re-self-check">
<summary>ร้านค้าออนไลน์ไทยรับบัตรผ่านผู้ให้บริการชำระเงิน</summary>
<p><strong>PCI DSS เกี่ยวข้องกับกิจกรรมชำระเงิน</strong> ตรวจว่าข้อมูลบัตรผ่านระบบใด หน้าเช็กเอาต์อยู่ที่ใคร และสัญญากับผู้รับชำระกำหนดอย่างไร ข้อมูลเท่านี้ยังไม่ระบุขอบเขตและวิธีประเมินของร้านได้</p>
</details>
<details class="re-self-check">
<summary>โรงพยาบาลในสหรัฐฯ ใช้ระบบจัดเก็บข้อมูลผู้ป่วย</summary>
<p><strong>HIPAA อาจใช้บังคับ</strong> ตรวจประเภทกิจการ ธุรกรรมอิเล็กทรอนิกส์ที่กำหนด และบทบาทของผู้ให้บริการระบบต่อ PHI การมีข้อมูลสุขภาพอย่างเดียวบอกสถานะของทุกฝ่ายไม่ได้</p>
</details>
<details class="re-self-check">
<summary>บริษัท SaaS ไทยมุ่งเสนอขายบริการแก่บุคคลใน EU</summary>
<p><strong>GDPR อาจใช้บังคับ</strong> ตรวจว่ามีการประมวลผลข้อมูลส่วนบุคคลที่เกี่ยวกับการเสนอขายแก่คนที่อยู่ใน EU หรือไม่ รวมถึงสถานประกอบการและกิจกรรมติดตามพฤติกรรม การเปิดเว็บให้คนใน EU เข้าถึงได้เพียงอย่างเดียวยังไม่ยืนยันว่ามุ่งเสนอบริการ</p>
</details>
</div>

<div id="topic-1-3-security-frameworks" class="reading-topic-anchor"></div>

### 1.3.3 Security Frameworks

หลังร้านค้ารู้ว่าต้องปกป้องข้อมูลอะไรและอยู่ภายใต้ข้อกำหนดใด ทีมยังต้องจัดโปรแกรมความปลอดภัยให้ทำซ้ำและประเมินผลได้ **Security Framework** เป็นพิมพ์เขียว (Structured Blueprint) ช่วยจัดเป้าหมาย สร้างแนวปฏิบัติที่สม่ำเสมอ มองหาช่องว่าง และยกระดับความพร้อมตามความเสี่ยง

#### NIST CSF 2.0 ช่วยมองความพร้อมทั้งระบบ

<figure class="re-figure">
<div class="reading-diag-desktop">
<svg id="d1-csf-govern-hub" class="reading-diagram-svg" viewBox="0 0 520 272" role="img" aria-label="Govern อยู่กลางวง เชื่อม Identify Protect Detect Respond Recover โดยฟังก์ชันทั้งหมดทำงานต่อเนื่องและควบคู่กัน">
<path d="M260 88V55M312 118l71-26M298 162l55 45M222 162l-55 45M208 118l-71-26" fill="none" stroke="var(--blue)" stroke-width="2.2" stroke-linecap="round"/>
<circle cx="260" cy="136" r="53" fill="var(--panel-2)" stroke="var(--blue)" stroke-width="2"/>
<g fill="var(--text)" text-anchor="middle" font-weight="600" font-size="20">
<text x="260" y="42">Identify</text><text x="430" y="90">Protect</text><text x="380" y="232">Detect</text><text x="140" y="232">Respond</text><text x="90" y="90">Recover</text>
<text x="260" y="132" font-size="23" font-weight="700">Govern</text>
</g>
<text x="260" y="155" fill="var(--text-dim)" text-anchor="middle" font-size="17">กำกับทิศทาง</text>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-csf-govern-hub"><ul><li>Govern · กำหนดทิศทางและเชื่อมทั้งห้าหน้าที่</li><li>Identify · รู้จักความเสี่ยง และ Protect · ป้องกัน</li><li>Detect · ตรวจพบ, Respond · รับมือ และ Recover · กู้คืน</li></ul></div>
<figcaption>Govern กำหนดบริบท กลยุทธ์ นโยบาย บทบาท และการกำกับให้ฟังก์ชันอื่นใช้ร่วมกัน เส้นในภาพเชื่อมหน้าที่ที่ทำงานต่อเนื่องและควบคู่กัน <span class="reading-attribution"><a href="https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20">NIST CSF 2.0</a></span></figcaption>
</figure>

| Function | คำถามที่ร้านค้าใช้ประเมินตนเอง |
|---|---|
| **Govern** | ใครรับผิดชอบ และใช้กรอบอะไรตัดสินใจเรื่องความเสี่ยงและผู้ให้บริการ? |
| **Identify** | มีทรัพย์สิน การพึ่งพา และความเสี่ยงอะไรที่ต้องรู้ก่อนลงมือ? |
| **Protect** | จะใช้มาตรการอะไรทำให้ข้อมูลคำสั่งซื้อและบัญชีปลอดภัยขึ้น? |
| **Detect** | จะพบพฤติกรรมผิดปกติหรือเหตุที่อาจเกิดขึ้นได้อย่างไร? |
| **Respond** | เมื่อตรวจพบเหตุ จะตรวจสอบ จำกัดผลกระทบ และสื่อสารอย่างไร? |
| **Recover** | จะคืนบริการและตรวจความพร้อมหลังเหตุได้อย่างไร? |

#### ISO/IEC 27001 ช่วยให้ระบบบริหารปรับปรุงได้

**ISO/IEC 27001** คือมาตรฐานสากลที่ระบุข้อกำหนดสำหรับการจัดทำ นำไปปฏิบัติ รักษา และปรับปรุง **Information Security Management System (ISMS)** อย่างต่อเนื่อง องค์กรบริหารความเสี่ยงผ่านนโยบาย กระบวนการ และมาตรการที่เหมาะสม ผู้บริหารกำหนดความรับผิดชอบและทบทวนผลการดำเนินงาน [ISO/IEC 27001](https://www.iso.org/standard/27001)

<figure class="re-figure">
<div class="reading-diag-desktop">
<svg id="d1-isms-improvement" class="reading-diagram-svg" viewBox="0 0 520 216" role="img" aria-label="ตัวอย่างวงจร ISMS กำหนดขอบเขตและความเสี่ยง นำมาตรการไปใช้ ติดตามและรักษา แล้วนำผลไปปรับปรุงวนกลับ">
<g fill="none" stroke="var(--blue)" stroke-width="2.3" stroke-linejoin="round">
<path d="M156 57h204m-9-6 9 6-9 6M437 72v71m-6-9 6 9 6-9M365 170H158m9-6-9 6 9 6M83 143V72m-6 9 6-9 6 9"/>
</g>
<rect x="166" y="85" width="188" height="58" rx="29" fill="var(--panel-2)" stroke="var(--line)"/>
<g fill="var(--text)" text-anchor="middle" font-weight="600" font-size="19">
<text x="83" y="48">Establish</text><text x="437" y="48">Implement</text><text x="437" y="179">Maintain</text><text x="83" y="179">Improve</text><text x="260" y="111" font-size="24" font-weight="700">ISMS</text>
</g>
<text x="260" y="131" fill="var(--text-dim)" text-anchor="middle" font-size="17">บริหารตามความเสี่ยง</text>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-isms-improvement"><ul><li>กำหนดขอบเขตและความเสี่ยง วางมาตรการและนำไปใช้</li><li>ตรวจผลและเรียนรู้จากสิ่งที่พบ แล้วปรับปรุงระบบอย่างต่อเนื่อง</li></ul></div>
<figcaption>วงจรเพื่อการเรียนรู้ ทีมกำหนดขอบเขตและความเสี่ยง นำมาตรการไปใช้ ตรวจและรักษาการทำงาน แล้วใช้ผลทบทวนปรับระบบบริหาร ภาพนี้สรุปแนวคิดโดยย่อ ส่วนข้อกำหนดจริงให้อ่านจากมาตรฐาน</figcaption>
</figure>

เช่น หากการทดสอบพบว่ากู้ระบบคำสั่งซื้อไม่ทันเวลา ผู้บริหารและเจ้าของระบบต้องทบทวนความเสี่ยง จัดสรรงานแก้ และทดสอบผลใหม่ เอกสารนโยบายเป็นส่วนหนึ่งของระบบบริหารที่ต้องทำงานครบวงจร

#### CIS Controls ช่วยเลือกงานป้องกันที่ลงมือได้

**Center for Internet Security (CIS)** เป็นองค์กรไม่แสวงหากำไรที่จัดทำแนวปฏิบัติและเครื่องมือด้านความปลอดภัย **CIS Controls** รวมมาตรการที่จัดลำดับความสำคัญ (Prioritized Safeguards) เพื่อช่วยรับมือภัยไซเบอร์ที่พบบ่อย ตัวอย่างที่ร้านค้าอาจนำไปใช้ ได้แก่ ทำบัญชีทรัพย์สิน ตั้งค่าระบบอย่างปลอดภัย จัดการบัญชีผู้ใช้ ติดตามแก้ช่องโหว่ และทดสอบกู้ข้อมูล รายการนี้เป็นตัวอย่างบางส่วนสำหรับบทเรียน [CIS Controls List](https://www.cisecurity.org/controls/cis-controls-list)

<div data-teaching-focus="framework-comparison">

| แนวทาง | ผลที่ทีมใช้ทำงานต่อ |
|---|---|
| **NIST CSF 2.0** | ชุดผลลัพธ์ด้านไซเบอร์และโครงสร้างจัดการความเสี่ยง ใช้เห็นช่องว่างและกำหนดเป้าหมาย |
| **ISO/IEC 27001** | ข้อกำหนดระบบบริหาร ISMS ใช้จัดความรับผิดชอบ กระบวนการ และการปรับปรุง |
| **CIS Controls** | มาตรการปฏิบัติที่จัดลำดับความสำคัญ ใช้เลือกและติดตามงานป้องกัน |

</div>

ร้านค้าจึงใช้ CSF เพื่อระบุผลลัพธ์ที่ยังขาด ใช้ ISMS เพื่อกำหนดเจ้าของงานและติดตามการปรับปรุง และเลือกมาตรการ CIS ที่ตอบช่องว่างนั้นได้ในโปรแกรมเดียวกัน

<div id="topic-1-3-document-hierarchy" class="reading-topic-anchor"></div>

### 1.3.4 Security Document Hierarchy

เมื่อผู้บริหารบอกว่า «ต้องปกป้องบัญชีและข้อมูลลูกค้า» คนทำงานยังต้องรู้ว่าจะตรวจเกณฑ์ใด ทำงานตามขั้นตอนอะไร และใช้คำแนะนำใดประกอบการตัดสินใจ เอกสารสี่แบบช่วยตอบคำถามเหล่านี้คนละระดับ

<figure class="re-figure">
<div class="reading-diag-desktop">
<svg id="d1-security-document-pyramid" class="reading-diagram-svg" viewBox="0 0 520 350" role="img" aria-label="พีระมิดตัดยอด Policy กำหนดอะไรและทำไม Standard ระบุข้อกำหนด Procedure บอกวิธี ทั้งสามมีผลบังคับตามขอบเขต Guideline เป็นคำแนะนำโดยทั่วไป">
<polygon points="157,12 363,12 390,78 130,78" fill="var(--blue-bg)" stroke="var(--blue)" stroke-width="2"/>
<polygon points="127,85 393,85 420,151 100,151" fill="var(--blue-bg)" stroke="var(--blue)" stroke-width="2"/>
<polygon points="97,158 423,158 450,224 70,224" fill="var(--blue-bg)" stroke="var(--blue)" stroke-width="2"/>
<polygon points="67,231 453,231 480,297 40,297" fill="var(--panel-2)" stroke="var(--text-dim)" stroke-width="2" stroke-dasharray="6 4"/>
<g fill="var(--text)" text-anchor="middle" font-weight="700">
<text x="260" y="43" font-size="24">POLICY</text><text x="260" y="115" font-size="23">STANDARD</text><text x="260" y="188" font-size="23">PROCEDURE</text><text x="260" y="261" font-size="23">GUIDELINE</text>
</g>
<g fill="var(--text)" text-anchor="middle" font-size="17">
<text x="260" y="65">WHAT &amp; WHY</text><text x="260" y="137">REQUIRED SPECS</text><text x="260" y="210">HOW</text><text x="260" y="283">SHOULD</text>
</g>
<path d="M48 324h26" stroke="var(--blue)" stroke-width="3"/><text x="83" y="330" fill="var(--text)" font-size="17">บังคับตามขอบเขต</text>
<path d="M290 324h26" stroke="var(--text-dim)" stroke-width="3" stroke-dasharray="6 4"/><text x="325" y="330" fill="var(--text)" font-size="17">คำแนะนำทั่วไป</text>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-security-document-pyramid"><ul><li>Policy · กำหนดทิศทางและสิ่งที่ต้องทำ</li><li>Standard · ระบุเกณฑ์ขั้นต่ำที่ใช้บังคับ</li><li>Procedure · ลำดับวิธีทำงานในขอบเขต</li><li>Guideline · คำแนะนำที่ใช้ประกอบการเลือก</li></ul></div>
<figcaption>ชั้นบนสื่อทิศทางกว้าง ชั้นกลางแปลงทิศทางเป็นข้อกำหนดและวิธีปฏิบัติ ส่วนแนวทางด้านล่างช่วยให้ตัดสินใจได้ดีขึ้น ภาพนี้จัดระดับความละเอียดของเอกสารตามตัวอย่างองค์กร รูปแบบและชื่อเอกสารที่ใช้จริงอาจต่างกัน</figcaption>
</figure>

#### ดูเอกสารที่ทีมร้านค้าใช้จริงในสถานการณ์สมมติ

เอกสารจำลองต่อไปนี้อยู่ในงานปกป้องบัญชีเดียวกัน ลองสังเกตว่าบรรทัดไหนบอกผลที่องค์กรต้องการ บรรทัดไหนตรวจผ่านหรือไม่ผ่านได้ และบรรทัดไหนบอกลำดับลงมือ

<section data-teaching-focus="access-control-policy" style="border-inline-start:3px solid var(--blue);padding-inline-start:1rem">
<h5>Access Control Policy</h5>
<p><strong>ขอบเขตนโยบาย</strong> · พนักงานและผู้ใช้</p>
<p>พนักงานต้องใช้รหัสผ่านที่รัดกุมและปกป้องบัญชีผู้ใช้กับข้อมูลลูกค้าจากการเข้าถึงโดยไม่ได้รับอนุญาต เจ้าของระบบต้องกำหนดสิทธิ์ให้สอดคล้องกับหน้าที่และทบทวนผลการควบคุม</p>
</section>

นโยบายถ่ายทอด **ทิศทางและความคาดหวังของผู้บริหาร** รวมถึงหน้าที่และพฤติกรรมที่ยอมรับได้ องค์กรอาจมี Information Security Policy, Acceptable Use Policy และ Password Policy ร่วมกัน

<section data-teaching-focus="authentication-standard" style="border-block:1px solid var(--line);padding-block:0.75rem">
<h5>Authentication Security Standard</h5>

| ขอบเขต | เกณฑ์บังคับ |
|---|---|
| บัญชีสิทธิ์สูง (Privileged Accounts) | **MFA Required** · ใช้ FIDO2 Security Key หรือแอป Authenticator ที่องค์กรอนุมัติ · ห้ามใช้ SMS OTP |

<p><strong>ข้อยกเว้น</strong> ส่งให้ผู้มีอำนาจพิจารณาตามกระบวนการที่อนุมัติไว้ จัดทำหลักฐานความเสี่ยง เหตุผล และเงื่อนไขการทบทวน</p>
</section>

Standard ให้ **เกณฑ์ขั้นต่ำที่ตรวจและวัดได้** เช่น ความยาวขั้นต่ำและเงื่อนไขรหัสผ่านที่องค์กรกำหนดไว้ให้ตรวจอย่างสม่ำเสมอ ผู้ใช้ต้องผ่านกระบวนการอนุมัติเมื่อขอยกเว้น

<section data-teaching-focus="password-reset-procedure">
<h5>Password Reset Procedure</h5>
<p><strong>Procedure · ผู้รับผิดชอบและผู้ขอรีเซ็ตตามขั้นตอนขององค์กร</strong></p>
<ol class="re-steps">
<li class="re-step">เปิดพอร์ทัลแบบบริการตนเอง</li>
<li class="re-step">ยืนยันตัวตนพนักงานตามขั้นตอนสแกนบัตรที่องค์กรกำหนด</li>
<li class="re-step">ตรวจสอบ OTP ในช่องทางที่กำหนด</li>
<li class="re-step">เมื่อยืนยันผ่าน ให้ตั้งรหัสผ่านใหม่ตามข้อกำหนดขององค์กร</li>
<li class="re-step">บันทึกผลการดำเนินการ</li>
</ol>
</section>

Procedure ใช้ลำดับเมื่อผลของขั้นหนึ่งจำเป็นต่อขั้นถัดไป เมื่อองค์กรกำหนดให้ใช้ขั้นตอนนี้ ผู้ที่ทำงานในขอบเขตต้องทำตาม การรีเซ็ตนี้เป็นงานความปลอดภัยบัญชีคนละงานกับการเปิดใช้ MFA สำหรับบัญชีสิทธิ์สูง ตัวอย่างอื่นได้แก่ขั้นตอนสร้างบัญชีพนักงานใหม่และกู้คืนจากข้อมูลสำรอง คู่มือฝ่ายดูแลระบบอาจอธิบายลำดับเปิด IAM Portal เลือกผู้ใช้ รีเซ็ตรหัสผ่าน ตรวจว่าการยืนยันตัวตนกลับมาใช้ได้ และบันทึกการเปลี่ยนแปลง

<section data-teaching-focus="passphrase-guideline">
<h5>Passphrase Best Practices</h5>
<p><strong>Guideline · ผู้ใช้ที่ได้รับอนุญาตให้ตั้ง Passphrase</strong></p>
<p>เลือกวลีรหัสผ่านที่ยาว จำง่ายสำหรับตนเอง และคาดเดายาก เช่น โครงสร้างที่ประกอบด้วยคำที่ไม่เกี่ยวข้องกันสี่คำ</p>
<p><code>River</code> · <code>Orbit</code> · <code>Maple</code> · <code>Cloud</code></p>
<p>คำข้างต้นแสดงโครงสร้างเพื่อการเรียนรู้ สำหรับบัญชีจริงให้เลือกวลีที่ไม่เคยเผยแพร่</p>
</section>

Guideline ปรับตามบริบทได้ เช่น คำแนะนำด้านการตั้งค่าปลอดภัย การพัฒนาซอฟต์แวร์และการปกป้องข้อมูลอ่อนไหว เมื่อข้อแนะนำถูกนำไปกำหนดเป็นข้อผูกพัน ให้ยึดขอบเขตของข้อผูกพันนั้น นโยบายและมาตรฐานภายในมีอำนาจบังคับตามกติกาองค์กร ส่วนหน้าที่ตามกฎหมายเกิดจากกฎหมายหรือข้อบังคับที่เกี่ยวข้อง

| เอกสาร | คำถามใช้แยกประเภท | ผู้ที่ต้องใช้ในกรณีนี้ |
|---|---|---|
| **Policy** | องค์กรคาดหวังอะไรและเพราะอะไร | ผู้ใช้ พนักงาน และเจ้าของระบบตามขอบเขต |
| **Standard** | เกณฑ์ใดใช้ตัดสินว่าผ่าน | เจ้าของบัญชีสิทธิ์สูงและทีมที่ตรวจการตั้งค่า |
| **Procedure** | ต้องทำอะไรตามลำดับ | ผู้ขอรีเซ็ตและผู้รับผิดชอบงานนั้น |
| **Guideline** | แนวปฏิบัติใดช่วยเลือกทางที่เหมาะ | ผู้ตั้ง Passphrase ที่ต้องปฏิบัติตามข้อกำหนดบัญชีด้วย |

#### ลองแยกประเภทเอกสาร

เลือกประเภทเอกสารที่ตรงกับแต่ละข้อความ แล้วดูเหตุผลก่อนลองข้อต่อไป

<div data-reading-quiz="document-review" data-review-title="Governance Documents — Practice" data-teaching-focus="document-classification">
<div data-review-question="policy" data-review-correct="policy">
<p lang="th" data-review-stem>พนักงานต้องปกป้องข้อมูลลูกค้าจากการเข้าถึงโดยไม่มีสิทธิ์ <strong>ข้อความนี้เป็นเอกสารประเภทใด</strong></p>
<ol type="A"><li data-review-option="standard">Standard</li><li data-review-option="policy">Policy</li><li data-review-option="procedure">Procedure</li><li data-review-option="guideline">Guideline</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Policy</strong></p><p lang="th" data-review-explanation>กำหนดผลที่องค์กรคาดหวังในภาพกว้าง</p></details>
</div>
<div data-review-question="standard" data-review-correct="standard">
<p lang="th" data-review-stem>บัญชีสิทธิ์สูงต้องยืนยันตัวตนด้วย FIDO2 Security Key หรือแอป Authenticator ที่อนุมัติ และห้ามใช้ SMS OTP <strong>ข้อความนี้เป็นเอกสารประเภทใด</strong></p>
<ol type="A"><li data-review-option="procedure">Procedure</li><li data-review-option="guideline">Guideline</li><li data-review-option="policy">Policy</li><li data-review-option="standard">Standard</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Standard</strong></p><p lang="th" data-review-explanation>ระบุข้อกำหนดเฉพาะที่วัดและตรวจได้ (ชนิด Authenticator ที่ยอมรับและที่ห้ามใช้) กับบัญชีตามขอบเขต ต่างจาก Policy ที่บอกเพียงทิศทางกว้าง ๆ ว่าต้องปกป้องบัญชี</p></details>
</div>
<div data-review-question="procedure" data-review-correct="procedure">
<p lang="th" data-review-stem>เปิดพอร์ทัล ยืนยันตัวตน ตรวจ OTP แล้วบันทึกผล <strong>ข้อความนี้เป็นเอกสารประเภทใด</strong></p>
<ol type="A"><li data-review-option="procedure">Procedure</li><li data-review-option="standard">Standard</li><li data-review-option="policy">Policy</li><li data-review-option="guideline">Guideline</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Procedure</strong></p><p lang="th" data-review-explanation>เรียงการปฏิบัติที่ต้องทำเพื่อให้งานสำเร็จ</p></details>
</div>
<div data-review-question="guideline" data-review-correct="guideline">
<p lang="th" data-review-stem>ควรตั้ง Passphrase ยาวด้วยคำหลายคำที่ไม่เกี่ยวข้องกัน <strong>ข้อความนี้เป็นเอกสารประเภทใด</strong></p>
<ol type="A"><li data-review-option="policy">Policy</li><li data-review-option="standard">Standard</li><li data-review-option="guideline">Guideline</li><li data-review-option="procedure">Procedure</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Guideline</strong></p><p lang="th" data-review-explanation>แนะนำวิธีเลือกที่เหมาะสมภายในเกณฑ์ที่องค์กรบังคับ</p></details>
</div>
</div>

**Policy** = WHAT · **Standard** = REQUIRED SPECS · **Procedure** = HOW · **Guideline** = SHOULD

<div id="topic-1-3-grc" class="reading-topic-anchor"></div>

### 1.3.5 Governance, Risk, and Compliance (GRC)

ก่อนเปิดระบบคำสั่งซื้อ ร้านค้าต้องตัดสินใจให้ได้ว่าใครรับผิดชอบ ความเสี่ยงไหนต้องจัดการ และจะพิสูจน์อย่างไรว่าทำตามข้อกำหนดครบ **GRC** รวมคำถามทั้งสามไว้ในการตัดสินใจเดียวกัน เพื่อให้บริการเดินต่อได้และรักษาความไว้วางใจของลูกค้า

<figure class="re-figure">
<div class="reading-diag-desktop">
<svg id="d1-grc-shared-objectives" class="reading-diagram-svg" viewBox="0 0 520 240" role="img" aria-label="Governance Risk Management และ Compliance เชื่อมเข้ากับเป้าหมายธุรกิจร่วมกันโดยไม่มีลำดับบังคับ">
<path d="M97 77v52h326V77M260 102v47" stroke="var(--blue)" stroke-width="2" fill="none"/>
<g fill="var(--text)" text-anchor="middle" font-size="19" font-weight="600"><text x="97" y="35">Governance</text><text x="260" y="35">Risk</text><text x="260" y="59">Management</text><text x="423" y="35">Compliance</text></g>
<g fill="var(--text-dim)" text-anchor="middle" font-size="17"><text x="97" y="63">ทิศทางและเจ้าของงาน</text><text x="260" y="85">ความไม่แน่นอน</text><text x="423" y="63">หน้าที่ที่ใช้บังคับ</text></g>
<rect x="106" y="149" width="308" height="66" rx="16" fill="var(--panel-2)" stroke="var(--blue)" stroke-width="2"/>
<text x="260" y="177" text-anchor="middle" fill="var(--text)" font-size="22" font-weight="700">เป้าหมายธุรกิจร่วมกัน</text>
<text x="260" y="200" text-anchor="middle" fill="var(--text-dim)" font-size="17">ขายได้ต่อเนื่อง · ดูแลข้อมูลลูกค้า</text>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="d1-grc-shared-objectives"><ul><li>Governance กำหนดทิศทางให้ธุรกิจ</li><li>Risk Management จัดการความเสี่ยงต่อเป้าหมาย</li><li>Compliance ตรวจการปฏิบัติตามข้อผูกพันและหลักฐาน</li></ul></div>
</figure>

- **Governance** ผู้บริหารกำหนดทิศทางและความรับผิดชอบ เช่น ให้เจ้าของบริการรับผิดชอบความพร้อมของระบบคำสั่งซื้อและรายงานผลต่อผู้บริหาร
- **Risk Management** ทีมระบุและประเมินเหตุที่กระทบเป้าหมาย เช่น การขโมยบัญชีสิทธิ์สูง แล้วเลือกมาตรการและติดตามความเสี่ยงที่เหลือ
- **Compliance** เจ้าของกระบวนการตรวจข้อผูกพันจากกฎหมาย ระเบียบ ข้อกำหนด สัญญา และนโยบายที่เกี่ยวข้อง พร้อมเก็บหลักฐานว่าทำตามขอบเขตที่กำหนด

ข้อกำหนดเรื่องการเก็บ Log จึงมีผลต่อการเลือกมาตรการ เจ้าของความเสี่ยงใช้ข้อมูลจาก Log ประเมินผลต่อไป และผู้บริหารใช้ผลตรวจตัดสินใจเรื่องทรัพยากร การทำงานร่วมกันนี้จะขยายต่อใน Domain 2 Objective 2.1

#### ผ่านรายการตรวจครบ แล้วเหลืออะไรให้ดูต่อ

<div class="re-example" data-teaching-focus="compliance-versus-risk">
<p><strong>ผลตรวจสมมติของระบบคำสั่งซื้อ</strong></p>
<p style="font-size:1.375rem;line-height:1.35"><strong>4 จาก 4 รายการผ่าน</strong> · 100% ของรายการที่ประเมิน</p>

| หลักฐานที่ประเมินแล้ว | ความเสี่ยงที่ยังต้องประเมิน |
|---|---|
| <strong>ผ่าน</strong> · เปิด MFA ตามที่กำหนด | เซสชันที่ยืนยันตัวตนไปแล้วอาจถูกขโมย |
| <strong>ผ่าน</strong> · นโยบายได้รับอนุมัติ | เทคนิคหลอกลวงแบบใหม่อาจยังไม่อยู่ในแนวทางปฏิบัติ |
| <strong>ผ่าน</strong> · เก็บ Audit Log ตามระยะเวลาที่กำหนด | ผู้ให้บริการในห่วงโซ่อุปทานอาจเกิดเหตุที่กระทบร้านค้า |
| <strong>ผ่าน</strong> · ประเมินตามรอบเสร็จแล้ว | ช่องโหว่ใหม่อาจเพิ่งถูกเปิดเผยหลังวันตรวจ |

<p>ผลตรวจยืนยันเฉพาะรายการและช่วงเวลาที่ประเมิน การสรุปว่าปฏิบัติตามกฎหมายหรือมาตรฐานครบทั้งฉบับต้องตรวจขอบเขตและข้อกำหนดที่เกี่ยวข้องทั้งหมด ความปลอดภัยของบริการยังขึ้นกับความเสี่ยงที่เปลี่ยนระหว่างรอบตรวจด้วย</p>
</div>

แม้องค์กรปฏิบัติตามข้อกำหนดที่เกี่ยวข้องครบถ้วนแล้ว ความเสี่ยงด้านความปลอดภัยยังคงอยู่ หลังตรวจผ่าน ให้ใช้ข้อมูลเหตุการณ์ ช่องโหว่ และการเปลี่ยนแปลงของระบบกลับมาทบทวนความเสี่ยง แล้วให้ผู้รับผิดชอบเลือกมาตรการและตรวจประสิทธิผลรอบถัดไป

</section>


<section id="obj-1-4" class="reading-objective-section reading-structured-objective">

## Objective 1.4: Understand cybersecurity controls

**Security control** คือมาตรการที่องค์กรใช้จัดการความเสี่ยง เช่น กำหนดนโยบาย จำกัดการเข้าถึง ตรวจพบเหตุ หรือกู้บริการให้กลับมาใช้ได้ เวลาวิเคราะห์มาตรการหนึ่ง ให้ถามสองคำถามแยกกัน

<div class="re-compare" data-teaching-focus="category-and-function">
<div class="re-compare-item">
<h3><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 7h7l2 3h9v10H3zM3 7V4h7l2 3h8"></path></svg> Category · หมวดหมู่</h3>
<p><strong>มาตรการนี้เป็นอะไร?</strong> ดูลักษณะของกลไก งาน หรือสิ่งที่ใช้ควบคุม Firewall จัดเป็น <strong>Technical</strong> เพราะใช้เทคโนโลยีบังคับกฎเครือข่าย</p>
</div>
<div class="re-compare-item">
<h3><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="11" cy="12" r="8"></circle><circle cx="11" cy="12" r="4"></circle><path d="M11 12l9-9m-4 0h4v4"></path></svg> Function · หน้าที่</h3>
<p><strong>มาตรการนี้ทำอะไรในเหตุการณ์?</strong> Firewall เป็น <strong>Preventive</strong> เมื่อบล็อกทราฟฟิกที่ไม่ได้รับอนุญาต และช่วยทำหน้าที่ <strong>Detective</strong> เมื่อบันทึกหรือแจ้งเตือนจนทีมระบุเหตุผิดปกติได้</p>
</div>
</div>

หมวดหมู่กับหน้าที่เป็นคนละมิติ จึงตอบได้พร้อมกันว่ามาตรการเป็น **Technical** และทำหน้าที่ **Preventive** ในเหตุการณ์เดียวกัน

<div id="topic-1-4-control-categories" class="reading-topic-anchor"></div>

### 1.4.1 Security Control Categories

โครงร่างสอบ ISC2 CC ที่มีผล 1 กันยายน 2026 ระบุสามหมวด ได้แก่ **Technical, Administrative และ Physical** ในบทนี้ใช้ **Managerial** กับ **Operational** เพื่อแยกให้เห็นงานกำหนดทิศทางและงานที่บุคลากรทำจริงภายใต้ Administrative กรอบอื่นหรือสไลด์อาจแจกแจงหมวดต่างกัน ให้ใช้เกณฑ์ของโจทย์ประกอบ

<p class="reading-attribution"><a href="https://www.isc2.org/certifications/cc/cc-certification-exam-outline">ISC2 CC Exam Outline · Objective 1.4</a></p>

<figure class="re-figure" data-teaching-focus="control-hierarchy">
<div class="reading-diag-desktop">
<svg id="control-hierarchy-svg" class="reading-diagram-svg" viewBox="0 0 440 180" role="img" aria-label="Security Controls แบ่งเป็น Technical, Administrative และ Physical โดย Administrative แยกอธิบายเป็น Managerial และ Operational" focusable="false">
<text x="220" y="21" text-anchor="middle" font-size="19" font-weight="600" fill="var(--text)">Security Controls</text>
<path d="M220 31v18M75 63V49h292v14M220 49v14" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="8" y="63" width="134" height="39" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<text x="75" y="88" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">Technical</text>
<rect x="152" y="63" width="134" height="39" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<text x="219" y="88" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">Administrative</text>
<rect x="299" y="63" width="134" height="39" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<text x="366" y="88" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">Physical</text>
<path d="M220 103v22M152 138v-13h136v13" fill="none" stroke="var(--diag-text-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4"></path>
<rect x="87" y="140" width="130" height="32" rx="8" fill="var(--bg-subtle)" stroke="var(--line)" stroke-width="1.5"></rect>
<rect x="223" y="140" width="130" height="32" rx="8" fill="var(--bg-subtle)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="152" y="161" text-anchor="middle" font-size="15" font-weight="600" fill="var(--text)">Managerial</text>
<text x="288" y="161" text-anchor="middle" font-size="15" font-weight="600" fill="var(--text)">Operational</text>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="control-hierarchy-svg"><ul><li>ISC2 แบ่ง Technical, Administrative และ Physical</li><li>Managerial และ Operational เป็นการแบ่งงานย่อยใต้ Administrative เพื่อใช้เรียน</li></ul></div>
<figcaption>เส้นทึบแสดงหมวดตามโครงร่างสอบ เส้นประแสดงการแจกแจง Administrative ในบทเรียน</figcaption>
</figure>

#### Technical · กลไกทางเทคนิค

ซอฟต์แวร์ ฮาร์ดแวร์ และการตั้งค่าระบบช่วยบังคับกฎ คำว่า **Logical** มักใช้เมื่อพูดถึงการควบคุมในระบบหรือเครือข่าย มาตรการเหล่านี้ให้ผลตามการออกแบบและการตั้งค่า

<div data-teaching-focus="technical-control-examples">

| เครื่องมือ | ใช้ทำอะไร |
|---|---|
| **Firewall, ACL และ IPS** | Firewall คัดทราฟฟิกตามกฎ เราเตอร์ใช้ **Access Control List (ACL)** ระบุทราฟฟิกที่อนุญาตหรือปฏิเสธ และ **Intrusion Prevention System (IPS)** แบบ inline สามารถสกัดทราฟฟิกตามเงื่อนไขที่ตั้งไว้ |
| **Encryption** | รักษาความลับของข้อมูลต่อผู้ที่ไม่มีคีย์หรือสิทธิ์ถอดรหัส |
| **Antivirus และ EDR** | Antivirus และเครื่องมือเฝ้าระวังปลายทางอย่าง Endpoint Detection and Response (EDR) ช่วยค้นหาและรับมือสิ่งผิดปกติตามความสามารถของผลิตภัณฑ์ |
| **Password, Smart Card, Biometrics และ MFA** | กลไกยืนยันตัวตนใช้ปัจจัยอย่างรหัสผ่าน บัตร หรือชีวมิติ การยืนยันตัวตนหลายปัจจัย (Multi-Factor Authentication หรือ MFA) ต้องใช้ปัจจัยต่างประเภทมากกว่าหนึ่งประเภท |

</div>

#### Administrative · ทิศทางและงานประจำ

**Managerial** ครอบคลุมการวางแผน การกำกับดูแล และการตัดสินใจด้านความเสี่ยง นโยบายกำหนดเกณฑ์ที่องค์กรใช้ การประเมินความเสี่ยงและช่องโหว่ช่วยจัดลำดับงาน การจัดชั้นข้อมูลกำหนดระดับการปกป้อง ส่วน **Separation of Duties** แยกหน้าที่ที่อาจขัดกัน การคัดเลือกบุคลากร ตรวจประวัติ และกำกับผู้ขายก็อยู่ในมุมนี้เมื่อพิจารณาเกณฑ์และการตัดสินใจขององค์กร

**Operational** เน้น **คนและกระบวนการประจำวัน** เช่น จัดอบรม Security Awareness ตรวจงานสำรองและทดสอบกู้คืน คุมการเปลี่ยนแปลง จัดการค่าตั้งของระบบ และคุ้มครองหรือทำลายสื่อเก็บข้อมูล บุคลากรใช้เครื่องมืออัตโนมัติช่วยทำงานได้ ให้พิจารณาว่าโจทย์เน้นตัวเครื่องมือหรืองานที่คนกำกับและทำตามขั้นตอน

<div class="re-example" data-teaching-focus="backup-three-aspects">
<h5>ข้อมูลชุดเดียวอยู่ได้ด้วยทั้งนโยบาย คน และเครื่องมือ</h5>
<ul>
<li><strong>Managerial</strong> · ผู้บริหารกำหนดนโยบายให้สำรองข้อมูลสำคัญทุกวัน</li>
<li><strong>Operational</strong> · ทีมดูแลการสำรอง ตรวจผล และทดสอบว่านำข้อมูลกลับมาใช้ได้</li>
<li><strong>Technical</strong> · ซอฟต์แวร์สำรองและพื้นที่จัดเก็บสร้างและเก็บสำเนา</li>
</ul>
<p>ทั้งสามมุมสนับสนุนเป้าหมายเดียวกันคือมีข้อมูลที่กู้ได้ หากพื้นที่เก็บสำเนามีระบบควบคุมการเข้า ก็เพิ่มการคุ้มครองทางกายภาพอีกชั้น มาตรการหลายหมวดทำงานเสริมกันได้ตามหลัก <strong>Defense in Depth</strong> โดยเลือกแต่ละชั้นตามความเสี่ยงขององค์กร</p>
</div>

#### Physical · การคุ้มครองพื้นที่และทรัพย์สิน

รั้ว แสงสว่าง ยามและสุนัขเฝ้ายาม ประตูและตัวล็อก กล้อง CCTV ระบบสัญญาณเตือน เซนเซอร์ตรวจการเคลื่อนไหว และสายล็อกแล็ปท็อป ล้วนใช้ปกป้องคน พื้นที่ และทรัพย์สินทางกายภาพในบริบทที่เหมาะสม **Mantrap หรือ Access Control Vestibule** ใช้ประตูสองชั้นเพื่อควบคุมการผ่านเข้าไปอีกเขตตามการออกแบบ

<figure class="re-figure" data-teaching-focus="physical-facility">
<div class="reading-diag-desktop">
<svg id="physical-facility-svg" class="reading-diagram-svg" viewBox="0 0 440 282" role="img" aria-label="แนวรั้วล้อมพื้นที่ ป้อมยามและกล้องอยู่ใกล้ทางเข้า ผ่านประตูสองชั้นและจุดล็อกก่อนเข้าพื้นที่จำกัด" focusable="false">
<rect x="12" y="16" width="416" height="238" rx="2" fill="var(--bg)" stroke="var(--diag-text-sub)" stroke-width="1.5"></rect>
<path d="M12 254h178m60 0h178M190 254v-30h60v30" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M19 27h402M19 242h146M412 242h9" fill="none" stroke="var(--diag-text-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 5"></path>
<rect x="84" y="34" width="272" height="89" rx="3" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<text x="220" y="61" text-anchor="middle" font-size="20" font-weight="600" fill="var(--text)">พื้นที่จำกัด</text>
<g transform="translate(200 72)"><path d="M7 17h26v19H7zM12 17v-5a8 8 0 0 1 16 0v5M20 24v6" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<g transform="translate(300 70)"><path d="M5 29h30l-5-7v-8a10 10 0 0 0-20 0v8zM17 34h6" fill="none" stroke="var(--re-viz-red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="320" y="114" text-anchor="middle" font-size="14" font-weight="600" fill="var(--text)">Alarm</text>
<rect x="167" y="125" width="106" height="94" rx="2" fill="var(--bg-subtle)" stroke="var(--diag-text-sub)" stroke-width="1.5"></rect>
<path d="M168 131h104M168 214h104M188 132v18l20-18M251 214v-17l-20 17" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="220" y="177" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">Mantrap</text>
<rect x="39" y="160" width="91" height="56" rx="8" fill="var(--bg-subtle)" stroke="var(--line)" stroke-width="1.5"></rect>
<g transform="translate(64 158)"><path d="M20 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM8 35c0-14 24-14 24 0" fill="none" stroke="var(--diag-text-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="84" y="208" text-anchor="middle" font-size="15" font-weight="600" fill="var(--text)">ป้อมยาม</text>
<polygon points="343,172 271,232 389,232" fill="var(--bg-subtle)" stroke="var(--re-viz-green)" stroke-dasharray="4 4"></polygon>
<g transform="translate(320 135)"><path d="M3 11l26-5 4 13-26 5zM31 8l7-2 3 10-7 2M14 23l4 10h12" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="337" y="247" text-anchor="middle" font-size="14" font-weight="600" fill="var(--text)">แนวที่กล้องเห็น</text>
<text x="60" y="51" text-anchor="middle" font-size="15" font-weight="600" fill="var(--text)">รั้ว</text>
<text x="220" y="274" text-anchor="middle" font-size="15" font-weight="600" fill="var(--text)">ทางเข้า</text>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="physical-facility-svg"><ul><li>รั้วกำหนดขอบเขตสถานที่ ยามและกล้องเฝ้าระวังใกล้ทางเข้า</li><li>ประตูสองชั้น (Mantrap) และจุดล็อกคุมทางสู่พื้นที่จำกัด ส่วน Alarm ช่วยแจ้งเหตุ</li></ul></div>
<figcaption>ภาพผังสมมติ ตำแหน่งประตูสองชั้น ป้อมยาม และมุมกล้องช่วยให้เห็นว่ามาตรการทำงานคนละจุดในพื้นที่เดียวกัน</figcaption>
</figure>

<figure class="reading-figure" data-teaching-focus="optical-turnstile">
<div class="reading-figure-img-wrap">
<img src="assets/images/reading/optical-access-turnstiles.jpg" style="--w:960;--h:720" alt="ช่องทางผ่านที่มีแขนกั้นออปติคัลสำหรับควบคุมการเข้าพื้นที่" class="reading-figure-img" width="960" height="720" loading="lazy">
</div>
<figcaption class="reading-figcaption">
<h5 class="reading-figure-title">Optical Access Control Turnstiles</h5>
<p class="reading-figure-desc"><strong>Preventive</strong> · แขนกั้นจำกัดการผ่านโดยไม่มีสิทธิ์ และอาจลดการเดินตามกันแบบ Tailgating หรือ Piggybacking ตามการออกแบบและการใช้งาน</p>
<p class="reading-figure-desc"><strong>Detective</strong> · รุ่นที่มีเซนเซอร์อาจตรวจพบการผ่านผิดเงื่อนไขและแจ้งเจ้าหน้าที่หรือระบบเฝ้าระวังเมื่อกำหนด Alarm ไว้</p>
<p class="reading-attribution">ภาพ: <a href="https://commons.wikimedia.org/wiki/File:Drop_Arm_Optical_Turnstiles.jpg">Drop Arm Optical Turnstiles</a> โดย Fabtron (Wikimedia Commons) · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · ย่อขนาดภาพ</p>
</figcaption>
</figure>

<div id="topic-1-4-control-types" class="reading-topic-anchor"></div>

### 1.4.2 Security Control Types / Functions

ชื่อหน้าที่บอกผลที่มาตรการมุ่งให้เกิดในสถานการณ์หนึ่ง ทั้งเจ็ดหน้าที่อยู่ร่วมกันได้ **Directive** ใช้กำกับพฤติกรรมได้ตลอดการทำงาน **Detective** อาจพบเหตุทันทีหรือย้อนหลัง **Corrective** เริ่มได้ระหว่างเหตุ และอาจทับซ้อนกับ **Recovery** ส่วนทางเลือกแบบ **Compensating** สามารถทำหน้าที่อย่าง Preventive หรือ Detective ได้ด้วย

<figure class="re-figure" data-teaching-focus="control-function-taxonomy">
<div class="reading-diag-desktop">
<svg id="control-function-taxonomy-svg" class="reading-diagram-svg" viewBox="0 0 440 265" role="img" aria-label="แผนผังไม่มีลูกศร รวม Deterrent, Preventive, Detective, Corrective, Compensating, Directive และ Recovery รอบหน้าที่ของมาตรการ" focusable="false">
<path d="M220 42V104M139 121L98 91M139 143L110 158M301 121L345 91M301 143L328 158M197 161L108 224M243 161L332 224" fill="none" stroke="var(--diag-text-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="149" y="9" width="142" height="33" rx="8" fill="var(--bg-subtle)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="220" y="31" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">Preventive</text>
<rect x="2" y="58" width="142" height="33" rx="8" fill="var(--bg-subtle)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="73" y="80" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">Deterrent</text>
<rect x="297" y="58" width="142" height="33" rx="8" fill="var(--bg-subtle)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="368" y="80" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">Detective</text>
<rect x="2" y="158" width="142" height="33" rx="8" fill="var(--bg-subtle)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="73" y="180" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">Corrective</text>
<rect x="297" y="158" width="142" height="33" rx="8" fill="var(--bg-subtle)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="368" y="180" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">Directive</text>
<rect x="37" y="224" width="142" height="33" rx="8" fill="var(--bg-subtle)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="108" y="246" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">Recovery</text>
<rect x="261" y="224" width="142" height="33" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-green)" stroke-width="1.5"></rect>
<text x="332" y="246" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">Compensating</text>
<rect x="139" y="104" width="162" height="57" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<text x="220" y="128" text-anchor="middle" font-size="19" font-weight="600" fill="var(--text)">หน้าที่ของมาตรการ</text>
<text x="220" y="148" text-anchor="middle" font-size="14" font-weight="500" fill="var(--text)">ดูผลในบริบท</text>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="control-function-taxonomy-svg"><ul><li>ยับยั้งใจ (Deterrent) · สกัด (Preventive) · ค้นพบ (Detective)</li><li>แก้ปัญหา (Corrective) · ชดเชย (Compensating) · ชี้ทาง (Directive) · กู้คืน (Recovery)</li><li>หน้าที่เลือกตามผลในบริบทเดียวกันและใช้ร่วมกันได้</li></ul></div>
<figcaption>เส้นเชื่อมแสดงว่าทุกคำเป็นชื่อหน้าที่ในบทเรียน ส่วน Compensating ระบุความสัมพันธ์ของมาตรการทางเลือกกับมาตรการหลัก</figcaption>
</figure>

#### Deterrent · ยับยั้งใจ

ป้ายเตือน กล้องที่มองเห็นได้ชัด ไฟส่องสว่าง ยามและป้อมยามช่วยเปลี่ยนการรับรู้ของผู้ที่กำลังตัดสินใจว่าจะลงมือหรือไม่ ผลของป้ายเตือนคือทำให้ลังเล คนที่ยังพยายามเดินเข้าไปอาจต้องเจอประตูล็อกซึ่งเป็นอีกมาตรการหนึ่ง

การอบรมที่ทำให้พนักงานรับรู้การตรวจสอบและนโยบายที่แจ้งผลของการละเมิดอาจยับยั้งใจได้ด้วย ส่วนการแยกหน้าที่ช่วยสกัดเมื่อระบบหรือกระบวนการบังคับให้คนอื่นอนุมัติ

<figure class="re-figure" data-teaching-focus="visible-warning">
<div class="reading-diag-desktop">
<svg id="visible-warning-svg" class="reading-diagram-svg" viewBox="0 0 440 104" role="img" aria-label="ป้ายเตือนการเฝ้าระวังอยู่ในจุดที่เห็นชัดก่อนถึงทางเข้า" focusable="false">
<rect x="103" y="9" width="234" height="85" rx="5" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<g transform="translate(123 30)"><path d="M3 11l26-5 4 13-26 5zM31 8l7-2 3 10-7 2M14 23l4 10h12" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="243" y="46" text-anchor="middle" font-size="21" font-weight="600" fill="var(--text)">CCTV IN USE</text>
<text x="243" y="70" text-anchor="middle" font-size="16" font-weight="500" fill="var(--text)">พื้นที่มีการเฝ้าระวัง</text>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="visible-warning-svg"><ul><li>ตัวอย่างป้าย CCTV IN USE · แจ้งว่าพื้นที่มีการเฝ้าระวังเพื่อทำให้ผู้พบเห็นลังเลก่อนลงมือ</li></ul></div>
<figcaption>ตัวอย่างป้ายที่มุ่งให้ผู้พบเห็นลังเลก่อนลงมือ</figcaption>
</figure>

**คำใบ้** · Discourage, Warning signs, Visible presence, Don’t even try

#### Preventive · สกัดกั้น

หน้าที่นี้เกิดเมื่อมาตรการขัดขวางการกระทำหรือผลที่ไม่พึงประสงค์ ตัวอย่างเช่น Firewall ปฏิเสธการเชื่อมต่อ ประตูล็อกหรือ Mantrap ควบคุมการผ่าน Authentication ใช้ MFA หรือชีวมิติตามระบบ และ Least Privilege จำกัดสิทธิ์ที่ใช้ได้ การเข้ารหัสช่วยป้องกันการอ่านเนื้อหาโดยไม่มีคีย์

การหมุนเวียนงานอาจลดการผูกสิทธิ์กับคนเดิมเมื่อปรับสิทธิ์ตามหน้าที่ การจัดชั้นข้อมูลช่วยป้องกันเมื่อใช้กำหนดกฎเข้าถึงจริง ส่วนการทดสอบเจาะระบบที่ได้รับอนุญาตช่วยค้นหาช่องโหว่ ผลเชิงป้องกันเกิดเมื่อนำสิ่งที่พบไปแก้และลดโอกาสเกิดเหตุ

<figure class="re-figure" data-teaching-focus="preventive-firewall">
<div class="reading-diag-desktop">
<svg id="preventive-firewall-svg" class="reading-diagram-svg" viewBox="0 0 440 130" role="img" aria-label="ทราฟฟิกที่ไม่มีสิทธิ์จากภายนอกหยุดที่ Firewall และไม่ถึงระบบภายใน" focusable="false">
<g transform="translate(44 39)"><path d="M1 4h38v23H1zM20 28v9m-9 0h18" fill="none" stroke="var(--diag-text-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<g transform="translate(202 39)"><path d="M2 4h36v32H2zM2 14h36M2 25h36M13 4v10m14 0v11M14 25v11" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<g transform="translate(357 39)"><path d="M3 3h34v13H3zM3 22h34v13H3zM8 9h2m-2 19h2m5-19h16m-16 19h16" fill="none" stroke="var(--diag-text-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<path d="M92 58L177 58" fill="none" stroke="var(--re-viz-red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M169 54L177 58L169 62" fill="none" stroke="var(--re-viz-red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M184 52l12 12m0-12l-12 12" fill="none" stroke="var(--re-viz-red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="141" y="36" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">Denied</text>
<text x="64" y="106" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">ต้นทางภายนอก</text>
<text x="222" y="106" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">Firewall</text>
<text x="377" y="106" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">ระบบภายใน</text>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="preventive-firewall-svg"><ul><li>ทราฟฟิกที่ไม่ผ่านกฎมาจากภายนอกและหยุดที่ Firewall</li><li>เครื่องปลายทางในภาพจึงไม่ได้รับแพ็กเก็ตที่ถูกปฏิเสธผ่านเส้นทางนี้</li></ul></div>
<figcaption>เส้นของแพ็กเก็ตที่ถูกปฏิเสธสิ้นสุดที่จุดบังคับกฎ</figcaption>
</figure>

**คำใบ้** · Block, Stop, Prevent, Keep out, Deny access

#### Detective · ค้นพบ

**Intrusion Detection System (IDS)** เป็นกลไกทางเทคนิคที่ช่วยค้นหาการบุกรุก Security Logs, Audit Logs และ Log Monitoring ช่วยตรวจพบหรือสืบย้อนหลังจากพฤติกรรมผิดปกติ เซนเซอร์จับการเคลื่อนไหวที่ผิดเงื่อนไข ส่วน **Honeytoken** ใช้สิ่งลวงที่ไม่ควรถูกแตะต้องเป็นสัญญาณเมื่อมีคนเข้าถึง Passive Network IDS วิเคราะห์ **สำเนาทราฟฟิก** นอกเส้นทางหลักและส่งแจ้งเตือนได้ การตัดสินใจบล็อกเป็นหน้าที่ของมาตรการที่บังคับกฎได้ เช่น inline IPS หรือ Firewall ที่เกี่ยวข้อง

นอกระบบเครือข่าย ยาม สุนัขเฝ้ายาม สัญญาณเตือน และรายงานการละเมิดช่วยให้คนพบเหตุได้ การหมุนเวียนงานหรือการกำหนดให้ลาหยุดต่อเนื่อง (**Mandatory Vacation**) เปิดโอกาสให้ผู้รับช่วงสังเกตความผิดปกติเมื่อมีการตรวจสอบงานจริง

<figure class="re-figure" data-teaching-focus="passive-ids">
<div class="reading-diag-desktop">
<svg id="passive-ids-svg" class="reading-diagram-svg" viewBox="0 0 440 254" role="img" aria-label="ทราฟฟิกจริงผ่านสวิตช์ถึงระบบ ระบบส่งสำเนาจากสวิตช์ให้ IDS วิเคราะห์และแจ้งเตือน" focusable="false">
<g transform="translate(32 28)"><path d="M1 4h38v23H1zM20 28v9m-9 0h18" fill="none" stroke="var(--diag-text-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<g transform="translate(200 28)"><path d="M2 14h36v17H2zM8 22h3m5 0h3m5 0h3m5 0h1M11 9h18m-4-4l4 4-4 4" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<g transform="translate(356 28)"><path d="M3 3h34v13H3zM3 22h34v13H3zM8 9h2m-2 19h2m5-19h16m-16 19h16" fill="none" stroke="var(--diag-text-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<path d="M82 49L187 49" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M179 45L187 49L179 53" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M250 49L348 49" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M340 45L348 49L340 53" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="124" y="27" text-anchor="middle" font-size="15" font-weight="600" fill="var(--text)">ทราฟฟิกจริง</text>
<text x="52" y="91" text-anchor="middle" font-size="15" font-weight="600" fill="var(--text)">ต้นทาง</text>
<text x="220" y="91" text-anchor="middle" font-size="15" font-weight="600" fill="var(--text)">สวิตช์</text>
<text x="376" y="91" text-anchor="middle" font-size="15" font-weight="600" fill="var(--text)">ระบบปลายทาง</text>
<path d="M220 102L220 145" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4"></path>
<path d="M224 137L220 145L216 137" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="286" y="130" text-anchor="middle" font-size="15" font-weight="600" fill="var(--text)">สำเนาทราฟฟิก</text>
<g transform="translate(200 152)"><path d="M6 6h28v28H6zM13 13h14v14H13zM13 1v5m14-5v5m-14 28v5m14-5v5M1 13h5m-5 14h5m28-14h5m-5 14h5" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="220" y="221" text-anchor="middle" font-size="18" font-weight="600" fill="var(--text)">Passive IDS</text>
<path d="M249 172L350 172" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M342 168L350 172L342 176" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<g transform="translate(360 153)"><path d="M5 29h30l-5-7v-8a10 10 0 0 0-20 0v8zM17 34h6" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="380" y="220" text-anchor="middle" font-size="17" font-weight="600" fill="var(--text)">Alert</text>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="passive-ids-svg"><ul><li>ทราฟฟิกหลักเดินทางผ่านสวิตช์สู่ระบบปลายทาง</li><li>สวิตช์ส่งสำเนาให้ Passive IDS วิเคราะห์และแจ้งเตือน IDS ไม่ได้บล็อกทางหลัก</li></ul></div>
<figcaption>การออกจากเส้นทางหลักเป็นสำเนาจากพอร์ต Mirror จึงไม่วาง IDS เป็นด่านกั้นทราฟฟิก</figcaption>
</figure>

<div class="re-example" data-teaching-focus="ids-event">
<h5>เหตุการณ์ IDS สมมติ · Possible Port Scan</h5>
<p>เซนเซอร์พบทราฟฟิกจาก <code>192.0.2.25</code> ไปยัง <code>10.0.10.20</code> ที่ตรงกับลายเซ็นซึ่งอาจบ่งชี้การสำรวจพอร์ต ผลที่เซนเซอร์รายงานคือ <strong>Alert</strong></p>
<div class="re-raw-log" role="region" aria-label="บันทึกดิบจาก IDS สมมติ" tabindex="0">

```text
timestamp=2026-12-05T10:15:32Z
event_type=alert
src_ip=192.0.2.25
dest_ip=10.0.10.20
signature="Possible Port Scan"
action=alert
```

</div>
<p><code>action=alert</code> บอกว่าเซนเซอร์แจ้งเตือน เหตุการณ์นี้เพียงรายการเดียวบอกไม่ได้ว่าอุปกรณ์อื่นบล็อกทราฟฟิกหรือว่าระบบถูกเจาะสำเร็จ ข้อความนี้สร้างเพื่อสอนอ่านหลักฐานและใช้รูปแบบสมมติ</p>
</div>

**คำใบ้** · Discover, Identify, Alert, Monitor, Audit trail

#### Corrective · แก้ปัญหา

เมื่อพบเหตุ ทีมอาจใช้ Incident Response เพื่อแยกเครื่อง กำจัดมัลแวร์ แก้ค่าตั้ง หรืออุดช่องโหว่ที่ถูกใช้แล้ว การลง Patch อาจเป็น **Corrective** เมื่อปิดช่องโหว่ที่เกี่ยวข้องกับเหตุ หรือเป็น **Preventive** เมื่ออุดไว้ก่อนเกิดการใช้ช่องโหว่นั้น

Antivirus หรือเครื่องมือกำจัดมัลแวร์ทำหน้าที่แก้ไขเมื่อเอาสิ่งที่พบออก การวิเคราะห์หลักฐานดิจิทัลช่วยชี้ว่าต้องแก้อะไร ส่วนมาตรการทางวินัยอาจเป็นการแก้ไขเมื่อใช้รับมือการละเมิดที่เกิดขึ้นแล้วตามกระบวนการองค์กร

<figure class="re-figure" data-teaching-focus="workstation-remediation">
<div class="reading-diag-desktop">
<svg id="workstation-remediation-svg" class="reading-diagram-svg" viewBox="0 0 440 147" role="img" aria-label="ซ้ายพบมัลแวร์บนเครื่อง ขวานำตัวอย่างที่ตรวจพบออกแล้วและต้องตรวจยืนยันก่อนนำกลับใช้งาน" focusable="false">
<rect x="18" y="6" width="178" height="129" rx="8" fill="var(--bg-subtle)" stroke="var(--line)" stroke-width="1.5"></rect>
<rect x="244" y="6" width="178" height="129" rx="8" fill="var(--bg-subtle)" stroke="var(--line)" stroke-width="1.5"></rect>
<text x="107" y="28" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">ก่อนแก้ไข</text>
<text x="333" y="28" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">หลังแก้ไข</text>
<g transform="translate(81 46)"><path d="M1 4h38v23H1zM20 28v9m-9 0h18" fill="none" stroke="var(--diag-text-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<g transform="translate(110 59) scale(.55)"><path d="M12 9l-4-5m20 5l4-5M20 8a11 11 0 1 1 0 22 11 11 0 0 1 0-22zM20 15v14M9 15H3m6 7H3m28-7h6m-6 7h6M14 30l-5 5m17-5l5 5" fill="none" stroke="var(--re-viz-red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<g transform="translate(293 46)"><path d="M1 4h38v23H1zM20 28v9m-9 0h18" fill="none" stroke="var(--diag-text-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<g transform="translate(334 48) scale(.78)"><path d="M20 2L35 8v11c0 8-8 14-15 19C13 33 5 27 5 19V8zM13 20l5 5 10-11" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<path d="M202 67L238 67" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M230 63L238 67L230 71" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="107" y="115" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">ตรวจพบมัลแวร์</text>
<text x="333" y="107" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">นำรายการที่พบออก</text>
<text x="333" y="127" text-anchor="middle" font-size="14" font-weight="500" fill="var(--text)">รอตรวจความสมบูรณ์</text>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="workstation-remediation-svg"><ul><li>ก่อนแก้ · ตรวจพบมัลแวร์บนเครื่อง</li><li>หลังแก้ · เอารายการที่พบออก แล้วตรวจความสมบูรณ์ก่อนนำเครื่องกลับมาใช้</li></ul></div>
<figcaption>ตัวอย่างสมมติ การลบมัลแวร์ที่พบเป็นงานแก้ไข ทีมยังต้องตรวจระบบและประเมินก่อนคืนเครื่อง</figcaption>
</figure>

**คำใบ้** · Fix, Repair, Remediate, Restore system to normal

#### Compensating · ใช้ทางเลือกชดเชย

เซิร์ฟเวอร์รุ่นเก่าไม่รองรับ MFA ตามข้อกำหนด ทีมจึงเสนอ **จำกัดการเข้าถึงผ่าน VPN (Virtual Private Network) ให้เฉพาะผู้ได้รับอนุญาต** และ **เพิ่มการเฝ้าระวัง Log** การจำกัดเส้นทางช่วยป้องกัน และการเฝ้าระวังช่วยตรวจจับ เมื่อสองมาตรการถูกนำมาใช้แทนการยืนยันหลายปัจจัยบนเครื่องเดิม ความสัมพันธ์กับมาตรการหลักจึงเรียกว่า **Compensating**

<figure class="re-figure" data-teaching-focus="legacy-compensating">
<div class="reading-diag-desktop">
<svg id="legacy-compensating-svg" class="reading-diagram-svg" viewBox="0 0 440 241" role="img" aria-label="ผู้ได้รับอนุญาตผ่าน VPN จำกัดสิทธิ์ไปยังเครื่องรุ่นเก่า ที่ส่ง Log ไปให้ทีมเฝ้าระวัง" focusable="false">
<text x="220" y="24" text-anchor="middle" font-size="18" font-weight="600" fill="var(--text)">MFA บนเครื่องเดิมใช้ไม่ได้</text>
<g transform="translate(38 56)"><path d="M20 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM8 35c0-14 24-14 24 0" fill="none" stroke="var(--diag-text-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<g transform="translate(193 56)"><path d="M7 17h26v19H7zM12 17v-5a8 8 0 0 1 16 0v5M20 24v6" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<g transform="translate(352 56)"><path d="M3 3h34v13H3zM3 22h34v13H3zM8 9h2m-2 19h2m5-19h16m-16 19h16" fill="none" stroke="var(--diag-text-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<path d="M86 77L184 77" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M176 73L184 77L176 81" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M241 77L343 77" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M335 73L343 77L335 81" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="58" y="119" text-anchor="middle" font-size="15" font-weight="600" fill="var(--text)">ผู้ได้รับสิทธิ์</text>
<text x="213" y="119" text-anchor="middle" font-size="15" font-weight="600" fill="var(--text)">จำกัดผ่าน VPN</text>
<text x="372" y="119" text-anchor="middle" font-size="15" font-weight="600" fill="var(--text)">Legacy Server</text>
<path d="M372 132v48h-25" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4"></path>
<path d="M348 180L259 180" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4"></path>
<path d="M267 184L259 180L267 176" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<g transform="translate(207 161)"><path d="M8 3h25v34H8zM13 12h15m-15 7h15m-15 7h10" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="309" y="166" text-anchor="middle" font-size="15" font-weight="600" fill="var(--text)">ส่ง Log</text>
<text x="227" y="224" text-anchor="middle" font-size="17" font-weight="600" fill="var(--text)">เพิ่มการเฝ้าระวัง</text>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="legacy-compensating-svg"><ul><li>MFA ติดตั้งบนเครื่องเดิมไม่ได้ ผู้ได้รับสิทธิ์จึงเข้าผ่าน VPN ที่จำกัดการเข้าถึง</li><li>Legacy Server ส่ง Log ให้ทีมเฝ้าระวัง ส่วนนี้แยกจากเส้นทางเข้าถึง</li></ul></div>
<figcaption>เส้นทึบคือเส้นทางเข้าถึงที่จำกัด เส้นประคือส่งบันทึกออกจากระบบเพื่อเฝ้าระวัง</figcaption>
</figure>

ประเมินว่าทางเลือกบรรลุวัตถุประสงค์เดิมเพียงใด เหลือความเสี่ยงอะไร มีหลักฐานประสิทธิผลหรือไม่ และมาตรฐานหรือสัญญาที่เกี่ยวข้องอนุญาตหรือไม่ ให้ผู้มีอำนาจอนุมัติ บันทึกข้อยกเว้น และทบทวนตามรอบ ข้อยกเว้นอาจใช้ชั่วคราวหรือนานขึ้นตามความเหมาะสม ต้นทุนอย่างเดียวไม่พอสำหรับการอนุมัติ ตัวอย่างนี้ไม่ได้ระบุว่า VPN ใช้ MFA และมาตรการทางเลือกไม่เทียบเท่า MFA โดยอัตโนมัติ

นโยบายข้อยกเว้น การกำกับงานโดยหัวหน้า ขั้นตอนปฏิบัติ การเฝ้าระวัง หรือระบบสำรองอาจเป็นส่วนของมาตรการชดเชยเมื่อออกแบบและอนุมัติให้ทดแทนกลไกหลักตามความเสี่ยงที่ระบุ

**คำใบ้** · Alternative, Substitute, In place of primary control

#### Directive · ชี้ทางหรือกำหนดให้ทำ

<div class="re-example" data-teaching-focus="directive-examples">
<h5>คำสั่งในนโยบายกับกลไกที่นำคำสั่งไปใช้</h5>
<ul>
<li><strong>Directive</strong> · นโยบายกำหนดให้ปกป้องบัญชีสำคัญ มาตรฐานระบุว่าต้องใช้ MFA แบบใด ขั้นตอนการทำงานบอกว่าต้องตั้งค่าอย่างไร และป้ายทางหนีไฟชี้ทางออก</li>
<li><strong>Preventive</strong> · ระบบ MFA ปฏิเสธการเข้าสู่ระบบเมื่อผู้ใช้ยืนยันปัจจัยตามเงื่อนไขไม่ครบ</li>
<li><strong>Detective</strong> · ระบบเฝ้าระวังแจ้งเตือนเมื่อพบการเข้าสู่ระบบผิดปกติเพื่อให้ทีมตรวจสอบ</li>
</ul>
<p>มาตรฐาน แนวทาง คำสั่งด้วยวาจา และข้อกำหนดในสัญญาหรือข้อตกลงอาจชี้นำพฤติกรรมได้ด้วย ระดับการบังคับขึ้นกับข้อกำหนดและขอบเขตที่ใช้</p>
</div>

**คำใบ้** · Guide, Direct, Instruct, Require

#### Recovery · กู้ให้กลับมาใช้ได้

เป้าหมายคือ **คืนความพร้อมใช้งานของข้อมูล ระบบ หรือบริการ** ตามแผน เช่น เปิดใช้ Disaster Recovery Plan, ย้ายงานไปไซต์กู้คืน หรือกู้ข้อมูลจาก Backup ที่ใช้ได้ ทีมอาจกู้บริการด้วยระบบสำรองโดยไม่ต้องนำไฟล์กลับจาก Backup ทุกครั้ง

<figure class="re-figure" data-teaching-focus="backup-restoration">
<div class="reading-diag-desktop">
<svg id="backup-restoration-svg" class="reading-diagram-svg" viewBox="0 0 440 193" role="img" aria-label="สำเนาที่ใช้ได้ นำกลับ ตรวจสอบ แล้วเปิดบริการ ตามลำดับของกรณีตัวอย่าง" focusable="false">
<g transform="translate(54 18)"><path d="M4 9c0-10 32-10 32 0S4 19 4 9v20c0 10 32 10 32 0V9M4 19c0 10 32 10 32 0" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="74" y="81" text-anchor="middle" font-size="18" font-weight="600" fill="var(--text)">สำเนาที่ใช้ได้</text>
<g transform="translate(346 18)"><path d="M3 3h34v13H3zM3 22h34v13H3zM8 9h2m-2 19h2m5-19h16m-16 19h16" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="366" y="81" text-anchor="middle" font-size="18" font-weight="600" fill="var(--text)">กู้ข้อมูล</text>
<g transform="translate(346 114)"><path d="M20 2L35 8v11c0 8-8 14-15 19C13 33 5 27 5 19V8zM13 20l5 5 10-11" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="366" y="177" text-anchor="middle" font-size="18" font-weight="600" fill="var(--text)">ตรวจสอบ</text>
<g transform="translate(54 114)"><path d="M1 4h38v23H1zM20 28v9m-9 0h18" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="74" y="177" text-anchor="middle" font-size="18" font-weight="600" fill="var(--text)">เปิดบริการ</text>
<path d="M108 39L330 39" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M322 35L330 39L322 43" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M366 92L366 111" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M370 103L366 111L362 103" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M330 137L108 137" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M116 141L108 137L116 133" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="backup-restoration-svg"><ul><li>เลือกสำเนาที่ใช้ได้ → กู้ข้อมูล → ตรวจสอบผล → เปิดบริการเมื่อพร้อม</li></ul></div>
<figcaption>ลูกศรแสดงลำดับกู้ข้อมูลในกรณีสมมตินี้ ทีมตรวจว่าข้อมูลและบริการทำงานได้ก่อนเปิดให้ผู้ใช้กลับเข้าใช้งาน</figcaption>
</figure>

<div class="re-compare" data-teaching-focus="corrective-vs-recovery">
<div class="re-compare-item"><h5>Corrective · จัดการต้นเหตุหรือความเสียหาย</h5><p>กำจัดมัลแวร์และลง Patch ปิดช่องโหว่ที่ถูกใช้ ลดปัญหาที่พบและโอกาสเกิดซ้ำ</p></div>
<div class="re-compare-item"><h5>Recovery · คืนบริการ</h5><p>กู้ข้อมูลที่ใช้ได้ ตรวจสอบ และเปิดให้ผู้ใช้กลับมาทำงาน</p></div>
</div>

การกู้จาก Backup อาจเป็นได้ทั้งสองอย่าง เช่น ใช้สำเนาที่เชื่อถือได้เพื่อแทนข้อมูลที่เสียหาย (**Corrective**) และทำให้บริการกลับมาใช้ได้ (**Recovery**) ให้ดูผลที่โจทย์เน้น

**กลัว** · Deterrent  **กัน** · Preventive  **เจอ** · Detective  **แก้** · Corrective

ใช้สี่คำนี้ช่วยจำ พร้อมทบทวน **ชดเชย** · Compensating, **ชี้ทาง** · Directive และ **กู้คืน** · Recovery ทั้งเจ็ดหน้าที่เป็นคำอธิบายผลของการควบคุม จึงใช้ได้โดยไม่มีลำดับบังคับ

<div id="topic-1-4-overlapping-controls" class="reading-topic-anchor"></div>

### 1.4.3 Contextual & Overlapping Controls

ตอนติดกล้องให้เห็นชัด คนที่กำลังคิดจะบุกรุกอาจเปลี่ยนใจ ส่วนเจ้าหน้าที่ที่ดูกล้องสดหรือเปิดดูย้อนหลังอาจพบการเข้าพื้นที่โดยไม่มีสิทธิ์ **กล้องตัวเดียวทำได้ทั้งสองหน้าที่** ในระบบรักษาความปลอดภัยของอาคารนี้ การพบเหตุขึ้นอยู่กับการเฝ้าดู การทบทวนภาพ หรือการวิเคราะห์ที่เปิดใช้ กล้องบางตัวไม่มีการแจ้งเตือนอัตโนมัติ

<figure class="re-figure" data-teaching-focus="cctv-overlap">
<div class="reading-diag-desktop">
<svg id="cctv-overlap-svg" class="reading-diagram-svg" viewBox="0 0 440 160" role="img" aria-label="กล้อง CCTV เป็น Physical ในบริบทอาคาร เชื่อมไปยัง Deterrent และ Detective พร้อมกัน" focusable="false">
<g transform="translate(200 3)"><path d="M3 11l26-5 4 13-26 5zM31 8l7-2 3 10-7 2M14 23l4 10h12" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="220" y="65" text-anchor="middle" font-size="20" font-weight="600" fill="var(--text)">CCTV · Physical</text>
<path d="M220 76v17M108 109V93h224v16" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="10" y="109" width="196" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<rect x="234" y="109" width="196" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-green)" stroke-width="1.5"></rect>
<text x="108" y="137" text-anchor="middle" font-size="18" font-weight="600" fill="var(--text)">Deterrent</text>
<text x="332" y="137" text-anchor="middle" font-size="18" font-weight="600" fill="var(--text)">Detective</text>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="cctv-overlap-svg"><ul><li>CCTV เป็น Physical ในบริบทอาคาร</li><li>เห็นกล้องแล้วลังเลคือ Deterrent · ดูภาพเพื่อค้นพบเหตุคือ Detective</li></ul></div>
<figcaption>ติดให้เห็น → ยับยั้งใจ · ดูภาพ → ค้นพบเหตุ ทั้งสองหน้าที่เกิดกับกล้องตัวเดียว</figcaption>
</figure>

<figure class="reading-figure is-photo" data-real-image="d1-cctv-sign">
<div class="reading-figure-img-wrap">
<img src="assets/images/reading/domain-1/cctv-dome-camera-with-warning-sign.jpg" style="--w:960;--h:668" alt="กล้องวงจรปิดแบบโดมติดผนังด้านนอกอาคารร้านค้า ข้างกล้องมีป้ายเขียนว่า Security Cameras in Use" class="reading-figure-img" width="960" height="668" loading="lazy" decoding="async">
</div>
<figcaption class="reading-figcaption">
<p class="reading-figure-title">ตัวอย่างจริง: กล้อง CCTV แบบโดมคู่กับป้ายเตือน (Security Camera + Warning Signage)</p>
<p class="reading-figure-desc">ภาพนี้คือ Physical Control ชุดเดียวที่ทำงานได้สองหน้าที่ตามที่อธิบายด้านบน <strong>ป้ายเตือนและตัวกล้องที่มองเห็นได้</strong> ทำหน้าที่ <strong>Deterrent</strong> เพราะทำให้ผู้ที่คิดก่อเหตุรู้ว่ามีกล้องเฝ้าดูพื้นที่อยู่ ส่วน <strong>ภาพที่บันทึกไว้</strong> ทำหน้าที่ <strong>Detective</strong> เมื่อมีคนเฝ้าดูหรือนำภาพมาตรวจสอบเพื่อค้นพบเหตุการณ์</p>
<p class="reading-figure-desc">กล้องเองไม่ได้หยุดการบุกรุกทางกายภาพ จึงไม่ควรจัดเป็น Preventive โดยอัตโนมัติ / A visible camera deters, recorded footage detects; neither physically blocks entry.</p>
<p class="reading-attribution">ภาพ: <a href="https://commons.wikimedia.org/wiki/File:Vandal_dome-style_security_camera_next_to_signage_on_exterior_of_Target_store.jpg">Vandal dome-style security camera next to signage on exterior of Target store</a> โดย Myotus (Wikimedia Commons) · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · ย่อขนาดภาพ</p>
</figcaption>
</figure>

#### เทียบหมวดหมู่กับหน้าที่

อ่านหมวดทางซ้ายและหน้าที่ตามหัวคอลัมน์ หากเห็นคอลัมน์ไม่ครบ ให้เลื่อนตารางไปทางขวา หรือกด Tab ไปที่ตารางแล้วใช้ปุ่มลูกศร

<div data-teaching-focus="category-function-matrix">

| Category ↓ / Function | Deterrent | Preventive | Detective |
|---|---|---|---|
| **Physical** | **CCTV** ติดให้คนเห็น | **Door Lock** กั้นทางเข้า | **CCTV** ดูสดหรือย้อนหลัง |
| **Technical** | **Login Banner** ทำให้ลังเล | **Firewall** ปฏิเสธทราฟฟิก | **Firewall** มี Log ให้ตรวจ / **IDS** แจ้งเหตุ |

</div>

ตาราง **Category × Function** แสดงเฉพาะบริบทที่ยกมา รั้วหรือประตูคีย์การ์ดอาจช่วยกั้นทางเข้าในช่องเดียวกับตัวล็อก ส่วนยามอาจยับยั้งใจเมื่อยืนให้เห็น สกัดเมื่อห้ามเข้าพื้นที่ หรือตรวจพบเมื่อเฝ้าระวัง ตารางนี้เป็นตัวอย่าง จึงใช้สรุปไม่ได้ว่ามาตรการทำหน้าที่อื่นไม่ได้

**ACL ก็ใช้เหตุผลแบบเดียวกันได้** เมื่อกฎปฏิเสธการเข้าถึงจะทำหน้าที่ Preventive หากอุปกรณ์รองรับการบันทึกการเข้าถึงโดยกฎนั้นยังอนุญาต การนำบันทึกมาค้นหาเหตุย้อนหลังช่วยทำหน้าที่ Detective ผลในตัวอย่างนี้ขึ้นกับการกระทำที่กฎกำหนดและวิธีใช้หลักฐาน

<div data-teaching-focus="classification-cases">
<h4>ลองจัดประเภทจากพฤติกรรม</h4>
<details class="re-self-check" id="control-case-cctv"><summary>CCTV · ติดเด่นและมีคนเปิดดูภาพ</summary><p><strong>Physical · Deterrent และ Detective</strong> การติดให้เห็นมุ่งทำให้คนลังเล ส่วนการเปิดดูใช้ค้นหาเหตุที่เกิดขึ้นแล้วหรือกำลังเกิดขึ้น</p></details>
<details class="re-self-check" id="control-case-firewall"><summary>Firewall · ปฏิเสธทราฟฟิกและส่ง Log ไปเฝ้าระวัง</summary><p><strong>Technical · Preventive และมีส่วนช่วย Detective</strong> การปฏิเสธหยุดการเชื่อมต่อตามกฎ ทีมสามารถใช้ Log หรือ Alert ที่กำหนดไว้เพื่อพบความผิดปกติ</p></details>
<details class="re-self-check" id="control-case-lock"><summary>Door Lock · ประตูล็อกกั้นคนที่ไม่มีกุญแจ</summary><p><strong>Physical · Preventive</strong> ตัวล็อกบังคับเงื่อนไขการผ่านทางกายภาพ ในโจทย์นี้ไม่มีข้อมูลเรื่องเซนเซอร์หรือการแจ้งเตือน</p></details>
<details class="re-self-check" id="control-case-ids"><summary>IDS · วิเคราะห์สำเนาทราฟฟิกและแจ้งเตือน</summary><p><strong>Technical · Detective</strong> ระบบช่วยระบุสิ่งที่ควรตรวจสอบ โดยตัวเซนเซอร์แบบ passive ไม่ได้อยู่ในเส้นทางที่บล็อกแพ็กเก็ต</p></details>
</div>

#### อ่านกฎ Firewall แล้วชี้หน้าที่จากหลักฐาน

กรณีสมมติ อุปกรณ์ใน Guest Network พยายามเชื่อมต่อฐานข้อมูลภายใน ตัวอย่างใช้ TCP (Transmission Control Protocol) ซึ่งเป็นโพรโทคอลรับส่งข้อมูล กฎจำลองอ่านจากบนลงล่างและใช้กฎแรกที่ตรง ดูผลในคอลัมน์ Action และการเก็บหลักฐานในคอลัมน์ Logging ทางขวาสุด

<div data-teaching-focus="firewall-rules">

| กฎ | เงื่อนไขย่อ | Action | Logging |
|---|---|---|---|
| Allow HTTPS | Internet → Public Web, TCP/443 | Allow | Enabled |
| Block Guest to DB | Guest → Restricted DB, TCP/3306 | Deny | Enabled |
| Default Deny | ทราฟฟิกที่ไม่ตรงกฎข้างต้น | Deny | Enabled |

</div>

<figure class="re-figure" data-teaching-focus="guest-firewall-architecture">
<div class="reading-diag-desktop">
<svg id="guest-firewall-architecture-svg" class="reading-diagram-svg" viewBox="0 0 440 237" role="img" aria-label="Guest PC ส่งไปที่ Firewall และถูกปฏิเสธก่อนถึงฐานข้อมูล Firewall ส่งบันทึกไปให้ทีมเฝ้าระวัง" focusable="false">
<g transform="translate(37 40)"><path d="M1 4h38v23H1zM20 28v9m-9 0h18" fill="none" stroke="var(--diag-text-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<g transform="translate(200 40)"><path d="M2 4h36v32H2zM2 14h36M2 25h36M13 4v10m14 0v11M14 25v11" fill="none" stroke="var(--re-viz-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<g transform="translate(360 40)"><path d="M4 9c0-10 32-10 32 0S4 19 4 9v20c0 10 32 10 32 0V9M4 19c0 10 32 10 32 0" fill="none" stroke="var(--diag-text-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<path d="M85 58L174 58" fill="none" stroke="var(--re-viz-red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M166 54L174 58L166 62" fill="none" stroke="var(--re-viz-red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M182 51l13 13m0-13l-13 13" fill="none" stroke="var(--re-viz-red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="127" y="34" text-anchor="middle" font-size="16" font-weight="600" fill="var(--text)">TCP/3306</text>
<text x="57" y="103" text-anchor="middle" font-size="17" font-weight="600" fill="var(--text)">Guest PC</text>
<text x="57" y="124" text-anchor="middle" font-size="14" font-weight="500" fill="var(--text)">10.20.1.15</text>
<text x="220" y="103" text-anchor="middle" font-size="17" font-weight="600" fill="var(--text)">Firewall</text>
<text x="380" y="103" text-anchor="middle" font-size="17" font-weight="600" fill="var(--text)">Restricted DB</text>
<text x="380" y="124" text-anchor="middle" font-size="14" font-weight="500" fill="var(--text)">10.10.5.20</text>
<path d="M220 115L220 161" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4"></path>
<path d="M224 153L220 161L216 153" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="263" y="143" text-anchor="middle" font-size="15" font-weight="600" fill="var(--text)">ส่ง Log</text>
<g transform="translate(200 168)"><path d="M8 3h25v34H8zM13 12h15m-15 7h15m-15 7h10" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="220" y="225" text-anchor="middle" font-size="17" font-weight="600" fill="var(--text)">Security Monitoring</text>
</svg>
</div>
<div class="reading-diag-mobile" data-audit-diagram="guest-firewall-architecture-svg"><ul><li>Guest PC 10.20.1.15 ส่ง TCP/3306 ไปยังฐานข้อมูล 10.10.5.20</li><li>Firewall ปฏิเสธก่อนถึงฐานข้อมูลและส่ง Log ให้ทีมเฝ้าระวังผ่านเส้นทางอื่น</li></ul></div>
<figcaption>แพ็กเก็ตหยุดที่ Firewall เส้นประแสดงบันทึกที่ส่งให้ทีมเฝ้าระวังโดยแยกจากเส้นทางข้อมูล</figcaption>
</figure>

<div class="re-example" data-teaching-focus="firewall-event">
<h5>เหตุการณ์ Firewall สมมติ · ปฏิเสธการเชื่อมต่อฐานข้อมูล</h5>
<p>เครื่อง Guest <code>10.20.1.15</code> ส่ง TCP ไปยังพอร์ต <code>3306</code> ของฐานข้อมูล <code>10.10.5.20</code> กฎ <strong>Block Guest to DB</strong> ปฏิเสธแพ็กเก็ตและบันทึกเหตุการณ์</p>
<div class="re-raw-log" role="region" aria-label="บันทึกดิบจาก Firewall สมมติ" tabindex="0">

```text
timestamp=2026-12-05T10:25:41Z
src_ip=10.20.1.15
dst_ip=10.10.5.20
dst_port=3306
protocol=TCP
action=deny
rule="Block Guest to DB"
```

</div>
<ul>
<li><code>src_ip</code> และ <code>dst_ip</code> บอกต้นทางและปลายทางที่แพ็กเก็ตระบุ ส่วน <code>dst_port</code> และ <code>protocol</code> บอกพอร์ตและโพรโทคอลที่ใช้ในเหตุการณ์นี้</li>
<li><code>action=deny</code> คือผลการบังคับกฎ และ <code>rule</code> บอกว่ากฎใดใช้ตัดสิน</li>
</ul>
<p><strong>หลักฐาน</strong> · Firewall ปฏิเสธการเชื่อมต่อนี้ก่อนถึงฐานข้อมูล (<strong>Preventive</strong>) และมีบันทึกให้ทีมนำไปตรวจสอบ (<strong>Detective contribution</strong>)</p>
<p><strong>สิ่งที่ยังต้องตรวจ</strong> · ทีมเห็นเหตุทันทีหรือไม่ ต้นทางตั้งใจทำอะไร และมีเหตุสำเร็จผ่านช่องทางอื่นหรือไม่ Log รายการเดียวตอบคำถามเหล่านี้ไม่ได้</p>
</div>

<div data-teaching-focus="original-cctv-check">
<details class="re-self-check" id="control-original-cctv"><summary>กล้องหน้าประตูติดให้เห็นชัดและมีเจ้าหน้าที่ดูกล้องสด ต้องเลือกเพียงหน้าที่เดียวหรือไม่?</summary><p>ทั้ง <strong>Deterrent</strong> และ <strong>Detective</strong> อธิบายสถานการณ์นี้ได้ และกล้องอยู่ในหมวด <strong>Physical</strong> ถ้าข้อสอบให้เลือกคำตอบเดียว ให้ดูว่าถามหมวดหมู่หรือหน้าที่ แล้วหาผลหลักที่โจทย์กำลังเน้น</p></details>
</div>

<div class="re-example" data-teaching-focus="exam-reasoning">
<h4>วิเคราะห์โจทย์ใน 3 ขั้น</h4>
<ol>
<li><strong>อ่านมิติที่โจทย์ถาม</strong> · Category คือประเภทกลไก ส่วน Function คือผลของกลไกในสถานการณ์</li>
<li><strong>จับการกระทำและบริบท</strong> · ก่อน ระหว่าง และหลังเหตุช่วยอ่านเรื่อง แต่เวลาลำพังตัดสินหน้าที่ไม่ได้ เช่น การตรวจวิดีโอย้อนหลังยังเป็น Detective</li>
<li><strong>เลือกผลหลักจากหลักฐาน</strong> · ทำให้ลังเล, สกัด, ค้นพบ, แก้ปัญหา, ใช้แทน, ชี้ทาง หรือคืนบริการ</li>
</ol>
</div>

#### ลองตอบจากสถานการณ์

แบบฝึกจากกรณีสมมติสำหรับฝึกอ่านโจทย์ภาษาอังกฤษ เลือกคำตอบแล้วอ่านเหตุผลก่อนเลื่อนไปข้อถัดไป

<div data-reading-quiz="control-review" data-review-title="Security Controls — Practice" data-teaching-focus="controls-knowledge-check">
<div data-teaching-focus="controls-question-1" data-review-question="camera-category" data-review-correct="physical">
<p lang="en" data-review-stem>A security camera is installed prominently at a building entrance to discourage unauthorized entry. <strong>Which control category does the camera represent?</strong></p>
<p lang="th" data-review-stem-th hidden>กล้องวงจรปิดถูกติดตั้งไว้ในจุดที่มองเห็นชัดเจนบริเวณทางเข้าอาคารเพื่อทำให้ผู้ที่อาจลักลอบเข้าพื้นที่ลังเลที่จะลงมือ <strong>กล้องดังกล่าวจัดอยู่ในการควบคุมหมวดหมู่ใด?</strong></p>
<ol type="A"><li data-review-option="technical" data-review-option-th="การควบคุมเชิงเทคนิค">Technical</li><li data-review-option="physical" data-review-option-th="การควบคุมทางกายภาพ">Physical</li><li data-review-option="admin" data-review-option-th="การควบคุมเชิงบริหารจัดการ">Administrative</li><li data-review-option="detective" data-review-option-th="การควบคุมเชิงตรวจจับ">Detective</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Physical</strong></p><p lang="th" data-review-explanation>กล้องในบริบทอาคารใช้ดูแลพื้นที่ทางกายภาพ ส่วน Detective เป็นชื่อหน้าที่</p></details>
</div>
<div data-teaching-focus="controls-question-2" data-review-question="camera-deterrent" data-review-correct="deterrent">
<p lang="en" data-review-stem>A security camera is installed prominently to discourage potential intruders. <strong>Which control function is primarily demonstrated?</strong></p>
<p lang="th" data-review-stem-th hidden>กล้องวงจรปิดถูกติดตั้งไว้ในจุดที่มองเห็นชัดเจนเพื่อทำให้ผู้ที่อาจบุกรุกลังเลที่จะลงมือ <strong>หน้าที่ของการควบคุมใดที่แสดงให้เห็นเป็นหลัก?</strong></p>
<ol type="A"><li data-review-option="preventive" data-review-option-th="เชิงป้องกัน">Preventive</li><li data-review-option="corrective" data-review-option-th="เชิงแก้ไข">Corrective</li><li data-review-option="recovery" data-review-option-th="เชิงกู้คืน">Recovery</li><li data-review-option="deterrent" data-review-option-th="เชิงป้องปราม">Deterrent</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Deterrent</strong></p><p lang="th" data-review-explanation>คำว่า discourage บอกว่าผลที่ต้องการคือทำให้คนลังเลก่อนลงมือ</p></details>
</div>
<div data-teaching-focus="controls-question-3" data-review-question="camera-review" data-review-correct="detective">
<p lang="en" data-review-stem>A security officer reviews recorded CCTV footage to identify an unauthorized visitor. <strong>Which control function is primarily demonstrated?</strong></p>
<p lang="th" data-review-stem-th hidden>เจ้าหน้าที่รักษาความปลอดภัยตรวจสอบภาพ CCTV ที่บันทึกไว้เพื่อระบุตัวผู้มาเยือนที่ไม่ได้รับอนุญาต <strong>หน้าที่ของการควบคุมใดที่แสดงให้เห็นเป็นหลัก?</strong></p>
<ol type="A"><li data-review-option="detective" data-review-option-th="เชิงตรวจจับ">Detective</li><li data-review-option="directive" data-review-option-th="เชิงชี้นำหรือกำหนดแนวทาง">Directive</li><li data-review-option="compensating" data-review-option-th="เชิงชดเชย">Compensating</li><li data-review-option="preventive" data-review-option-th="เชิงป้องกัน">Preventive</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Detective</strong></p><p lang="th" data-review-explanation>เจ้าหน้าที่ใช้ภาพเพื่อระบุเหตุ การตรวจจับจึงเกิดย้อนหลังได้</p></details>
</div>
<div data-teaching-focus="controls-question-4" data-review-question="firewall-drop" data-review-correct="preventive">
<p lang="en" data-review-stem>A firewall drops unauthorized packets destined for a restricted database. <strong>Which control function is primarily demonstrated?</strong></p>
<p lang="th" data-review-stem-th hidden>Firewall ทิ้งแพ็กเก็ตที่ไม่ได้รับอนุญาตซึ่งมุ่งหน้าไปยังฐานข้อมูลที่มีการจำกัดสิทธิ์ <strong>หน้าที่ของการควบคุมใดที่แสดงให้เห็นเป็นหลัก?</strong></p>
<ol type="A"><li data-review-option="detective" data-review-option-th="เชิงตรวจจับ">Detective</li><li data-review-option="recovery" data-review-option-th="เชิงกู้คืน">Recovery</li><li data-review-option="preventive" data-review-option-th="เชิงป้องกัน">Preventive</li><li data-review-option="directive" data-review-option-th="เชิงชี้นำหรือกำหนดแนวทาง">Directive</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Preventive</strong></p><p lang="th" data-review-explanation>คำว่า drops แสดงว่ามาตรการสกัดทราฟฟิกไม่ให้ถึงฐานข้อมูลผ่านเส้นทางนี้</p></details>
</div>
<div data-teaching-focus="controls-question-5" data-review-question="legacy-mfa" data-review-correct="compensating">
<p lang="en" data-review-stem>A legacy system cannot support the required MFA mechanism. Approved alternative safeguards are introduced to address the associated risk. <strong>Which control type best describes the alternative safeguards?</strong></p>
<p lang="th" data-review-stem-th hidden>ระบบเก่า (Legacy System) ไม่สามารถรองรับกลไก MFA ที่กำหนดได้ จึงมีการนำมาตรการป้องกันทางเลือกที่ได้รับอนุมัติมาใช้เพื่อจัดการความเสี่ยงที่เกี่ยวข้อง <strong>ประเภทของการควบคุมใดที่อธิบายมาตรการทางเลือกเหล่านี้ได้ดีที่สุด?</strong></p>
<ol type="A"><li data-review-option="deterrent" data-review-option-th="เชิงป้องปราม">Deterrent</li><li data-review-option="recovery" data-review-option-th="เชิงกู้คืน">Recovery</li><li data-review-option="directive" data-review-option-th="เชิงชี้นำหรือกำหนดแนวทาง">Directive</li><li data-review-option="compensating" data-review-option-th="เชิงชดเชย">Compensating</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Compensating</strong></p><p lang="th" data-review-explanation>จุดชี้ขาดคือการเลือกมาตรการชดเชยเมื่อใช้มาตรการหลักไม่ได้</p></details>
</div>
<div data-teaching-focus="controls-question-6" data-review-question="camera-overlap" data-review-correct="both">
<p lang="en" data-review-stem>A visible CCTV camera discourages intruders while a security officer monitors its live footage. <strong>Which functions can coexist in this scenario?</strong></p>
<p lang="th" data-review-stem-th hidden>กล้อง CCTV ที่มองเห็นชัดเจนช่วยทำให้ผู้บุกรุกลังเลที่จะลงมือ ขณะเดียวกันเจ้าหน้าที่รักษาความปลอดภัยก็เฝ้าดูภาพสดจากกล้องนั้นไปด้วย <strong>หน้าที่ใดสามารถทำงานร่วมกันได้ในสถานการณ์นี้?</strong></p>
<ol type="A"><li data-review-option="deterrent" data-review-option-th="เชิงป้องปรามเท่านั้น">Deterrent only</li><li data-review-option="both" data-review-option-th="ทั้งเชิงป้องปรามและเชิงตรวจจับ">Both Deterrent and Detective</li><li data-review-option="detective" data-review-option-th="เชิงตรวจจับเท่านั้น">Detective only</li><li data-review-option="neither" data-review-option-th="ไม่ใช่ทั้งสองอย่าง">Neither</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Both Deterrent and Detective</strong></p><p lang="th" data-review-explanation>คนเห็นกล้องและอาจเปลี่ยนใจ ขณะเดียวกันเจ้าหน้าที่ใช้ภาพเพื่อระบุเหตุ จึงมีหลักฐานของทั้งสองหน้าที่</p></details>
</div>
</div>

</section>


<section id="obj-1-5" class="reading-objective-section reading-structured-objective">

## Objective 1.5: Maintain professional and ethical conduct

งานไซเบอร์มักให้สิทธิ์และข้อมูลที่คนอื่นเข้าถึงไม่ได้ คนที่ได้รับความไว้วางใจจึงต้องตอบได้ว่า **มีอำนาจทำอะไร ทำอย่างรอบคอบพอหรือยัง และใครอาจได้รับผลกระทบ** บทนี้ใช้สามคำถามนั้นกับงานดูแลระบบ การจัดการช่องโหว่ และการตัดสินใจเมื่อหน้าที่หลายด้านมาบรรจบกัน

<div id="topic-1-5-code-of-conduct" class="reading-topic-anchor"></div>

### 1.5.1 Professional Code of Conduct & Authority Boundaries

จรรยาบรรณวิชาชีพกำหนดพฤติกรรมที่คาดหวังจากคนทำงานไซเบอร์ รวมถึงการเคารพผู้อื่น การรักษาความลับ การปกป้องข้อมูล และการปฏิบัติตามกฎหมายและระเบียบที่เกี่ยวข้อง

<ul class="re-rows">
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M12 3v17M5 20h14M3 7h18M5 7l-4 7h8zm14 0-4 7h8z" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Integrity · ยึดความถูกต้อง</strong><p>บันทึกข้อค้นพบตามจริงแม้ผลตรวจไม่เป็นที่พอใจ และใช้เกณฑ์เดียวกันกับทุกฝ่าย</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M5 10h14v11H5zM8 10V6a4 4 0 0 1 8 0v4m-4 5v2" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Trustworthiness · รักษาความไว้วางใจ</strong><p>ใช้สิทธิ์เพื่อหน้าที่ที่ได้รับมอบหมาย รักษาความลับของข้อมูลที่คนอื่นฝากให้ดูแล</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M6 3h13v18H6zM9 8h7m-7 4h7m-7 4h7" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Accountability · รับผิดชอบและตรวจสอบได้</strong><p>ลงบันทึกการเปลี่ยนแปลง ยอมรับข้อผิดพลาด และแจ้งผู้รับผิดชอบเมื่อพบผลกระทบ</p></li>
</ul>

#### Technical Access ≠ Business Authorization

**Technical Access** ตอบว่าบัญชีทำอะไรได้ ส่วน **Business Authorization** ตอบว่าองค์กรอนุมัติให้ทำอะไรกับข้อมูลชุดใด เพื่อวัตถุประสงค์ใด สิทธิ์ระดับผู้ดูแลจึงใช้ได้ตามขอบเขตงานที่ได้รับอนุมัติ

กรณีสมมติ นาย ก. เป็น **Domain Administrator** ที่เข้าถึงพื้นที่จัดเก็บของ **HR File Server** ได้ เขาได้รับอนุมัติให้ตรวจสุขภาพระบบและบำรุงรักษาที่เก็บข้อมูลในช่วงเวลาที่กำหนด งานนี้ไม่ได้ครอบคลุมการเปิดอ่านหรือแก้รายละเอียดเงินเดือนและข้อมูลสุขภาพของเพื่อนร่วมงาน

<figure class="re-figure" data-teaching-focus="authority-boundary">
<h5>สิทธิ์ของบัญชีกับขอบเขตงานที่อนุมัติ</h5>
<div class="reading-diag-desktop">
<svg id="authority-boundary-svg" class="reading-diagram-svg" viewBox="0 0 440 230" role="img" aria-label="บัญชี Domain Administrator เข้าถึง HR File Server ทางเทคนิค การบำรุงรักษาได้รับอนุมัติ แต่ไม่มีอำนาจอ่านเงินเดือนและประวัติสุขภาพในกรณีนี้" focusable="false">
<g transform="translate(53 18)" stroke="var(--re-viz-blue)" stroke-width="1.65">
<path d="M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm-7 18v-3l4-4h6l4 4v3" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>
<g transform="translate(330 18)" stroke="var(--re-viz-blue)" stroke-width="1.65">
<path d="M2 4h20v7H2zM2 13h20v7H2zM5 7h1m-1 9h1m4-9h7m-7 9h7" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>
<path d="M111 38h183m-7-5 7 5-7 5" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="203" y="26" font-size="15" text-anchor="middle" fill="var(--text)">เข้าถึงทางเทคนิค</text>
<text x="65" y="69" font-size="15" text-anchor="middle" fill="var(--text)">Domain Admin</text>
<text x="342" y="69" font-size="17" text-anchor="middle" fill="var(--text)">HR File Server</text>
<path d="M342 76v14H78v22M225 90v22" fill="none" stroke="var(--diag-text-sub)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M342 90h24v22" fill="none" stroke="var(--diag-text-sub)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="9" y="113" width="137" height="100" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-green)" stroke-width="1.5"></rect>
<g transform="translate(66 125)" stroke="var(--re-viz-green)" stroke-width="1.65">
<path d="M3 21l8-8a6 6 0 0 0 8-8l-3 4-4-1-1-4a6 6 0 0 0-4 7l-5 8z" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="78" y="170" font-size="15" text-anchor="middle" fill="var(--text)">Maintenance</text>
<text x="78" y="194" font-size="15" text-anchor="middle" fill="var(--text)">อนุมัติตามใบงาน</text>
<rect x="152" y="113" width="137" height="100" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-amber)" stroke-width="1.5"></rect>
<g transform="translate(208 125)" stroke="var(--re-viz-amber)" stroke-width="1.65">
<path d="M5 2h9l5 5v15H5zM14 2v5h5M8 12h8m-8 4h8" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="220" y="170" font-size="15" text-anchor="middle" fill="var(--text)">Payroll</text>
<text x="220" y="194" font-size="15" text-anchor="middle" fill="var(--text)">นอกขอบเขตงาน</text>
<rect x="294" y="113" width="137" height="100" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-amber)" stroke-width="1.5"></rect>
<g transform="translate(350 125)" stroke="var(--re-viz-amber)" stroke-width="1.65">
<path d="M3 5h18v15H3zM9 2h6v3m-3 4v7m-3-3h6" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="362" y="170" font-size="15" text-anchor="middle" fill="var(--text)">Medical Records</text>
<text x="362" y="194" font-size="15" text-anchor="middle" fill="var(--text)">นอกขอบเขตงาน</text>
</svg>
</div>
<div class="reading-diag-mobile" data-ethics-mobile="authority-boundary"><p><strong>Domain Administrator → HR File Server</strong> · บัญชีเข้าถึงได้ทางเทคนิค</p><ul><li><strong>Maintenance</strong> · อนุมัติตามใบงาน</li><li><strong>Payroll และ Medical Records</strong> · เปิดได้ทางเทคนิค แต่การอ่านอยู่นอกขอบเขตงาน</li></ul></div>
<figcaption>การอนุมัติขึ้นกับวัตถุประสงค์ของงาน การอ่านไฟล์นอกขอบเขตยังต้องขออนุมัติ แม้บัญชีเปิดไฟล์ได้</figcaption>
</figure>

<div data-teaching-focus="hr-access-comparison">

| การกระทำในกรณีตัวอย่าง | บัญชีทำได้ | อนุมัติในงานนี้ |
|---|---|---|
| บำรุงรักษาตามใบงาน | ได้ | ได้ ภายในขอบเขตและเวลาที่อนุมัติ |
| เปิดอ่านประวัติเงินเดือน | ได้ | ไม่มีวัตถุประสงค์ที่อนุมัติให้เปิดอ่าน |
| เปิดอ่านข้อมูลสุขภาพ | ได้ | ไม่มีวัตถุประสงค์ที่อนุมัติให้เปิดอ่าน |

</div>

หากงานจำเป็นต้องใช้ข้อมูลจริง ให้ขออนุมัติตามขั้นตอน ระบุข้อมูลที่ต้องใช้และจำกัดการเข้าถึงเท่าที่จำเป็น การที่ไฟล์เปิดได้จริงไม่เปลี่ยนขอบเขตอำนาจ

<div data-reading-quiz="ethics-authority" data-review-title="Authority — Decision Check" data-teaching-focus="ethics-authority-check">
<div data-teaching-focus="ethics-authority-check" data-review-question="hr-authority" data-review-correct="authorize">
<p lang="en" data-review-stem>A domain administrator has file-level access to HR storage. Their approved change ticket covers storage maintenance only. A manager informally asks them to open a colleague’s medical file. <strong>What should the administrator do?</strong></p>
<p lang="th" data-review-stem-th hidden>ผู้ดูแลระบบโดเมนมีสิทธิ์เข้าถึงไฟล์ในพื้นที่จัดเก็บข้อมูล HR โดยใบงานเปลี่ยนแปลง (Change Ticket) ที่ได้รับอนุมัติครอบคลุมเฉพาะงานบำรุงรักษาพื้นที่จัดเก็บเท่านั้น ผู้จัดการคนหนึ่งมาขออย่างไม่เป็นทางการให้ช่วยเปิดแฟ้มประวัติการรักษาของเพื่อนร่วมงาน <strong>ผู้ดูแลระบบควรดำเนินการอย่างไร?</strong></p>
<ol type="A"><li data-review-option="readonly" data-review-option-th="เปิดดูแบบอ่านอย่างเดียว เพราะการดูโดยไม่แก้ไขอยู่ในขอบเขตสิทธิ์งานบำรุงรักษา">Open the file read-only, since viewing without changes falls within maintenance access.</li><li data-review-option="authorize" data-review-option-th="ปฏิเสธ และแนะนำให้ผู้จัดการใช้ขั้นตอนขออนุญาตที่อนุมัติไว้หากมีความจำเป็นอันชอบธรรม">Decline and refer the manager to the approved authorization process for any legitimate need.</li><li data-review-option="admin" data-review-option-th="เปิดดู เพราะคำขอของผู้จัดการทำให้เป็นความจำเป็นทางธุรกิจ และบัญชีผู้ดูแลมีสิทธิ์อยู่แล้ว">Open it, since the manager’s request makes it a business need and admin rights allow access.</li><li data-review-option="after-hours" data-review-option-th="ขอให้ผู้จัดการส่งคำขอทางอีเมลก่อน แล้วจึงเปิดไฟล์เพื่อให้มีหลักฐาน">Ask the manager to send the request by email first, then open the file so there is a record.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Decline and refer the manager to the approved authorization process for any legitimate need.</strong></p><p lang="th" data-review-explanation>สิทธิ์ระดับบัญชีและการเปิดแบบอ่านอย่างเดียวไม่ได้ให้อำนาจเปิดข้อมูลสุขภาพ ใบงานครอบคลุมเฉพาะการบำรุงรักษา คำขอของผู้จัดการ แม้ส่งเป็นอีเมล ก็ไม่ใช่การอนุมัติตามกระบวนการ จึงไม่ทำให้การเปิดข้อมูลสุขภาพมีอำนาจรองรับ</p></details>
</div>
</div>

<div id="topic-1-5-due-care-due-diligence" class="reading-topic-anchor"></div>

### 1.5.2 Due Care vs. Due Diligence

ทีมอาจลง Patch อย่างรวดเร็ว แต่ยังต้องตรวจว่าเลือกเครื่องถูกตัว แก้ปัญหาตรงจุด และบริการยังทำงานได้ **Due Care** เน้นการลงมือปกป้องอย่างสมเหตุสมผล ส่วน **Due Diligence** เน้นหาข้อเท็จจริง ประเมินว่ามาตรการเหมาะสมหรือไม่ และติดตามผลเมื่อความเสี่ยงเปลี่ยน

<div class="re-compare" data-teaching-focus="care-versus-diligence">
<div class="re-compare-item"><h4 class="reading-example-title"><svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M3 21l8-8a6 6 0 0 0 8-8l-3 4-4-1-1-4a6 6 0 0 0-4 7l-5 8z" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> <span><strong class="reading-mnemonic-highlight">DO</strong> · Due Care</span></h4><p>ใช้มาตรการที่สมเหตุสมผลเพื่อปกป้องทรัพย์สินและลดความเสี่ยง</p></div>
<div class="re-compare-item"><h4 class="reading-example-title"><svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M2 12q10-14 20 0-10 14-20 0zm7 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> <span><strong class="reading-mnemonic-highlight">CHECK</strong> · Due Diligence</span></h4><p>สืบค้น ประเมิน ติดตาม และตรวจยืนยันว่ามาตรการเหมาะสมและได้ผล</p></div>
</div>

#### สิ่งที่ทีมลงมือทำ

<ul class="re-rows">
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M3 15l12-12 6 6L9 21zM8 10l6 6m-4-8 6 6" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> ติดตั้ง Security Patch</strong><p>อุดช่องโหว่ตามลำดับความเสี่ยงและกระบวนการเปลี่ยนแปลงที่ได้รับอนุญาต</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M3 10a5 5 0 1 1 9 3L22 13v3h-3v3h-3v-3h-4a5 5 0 0 1-9-6z" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> บังคับใช้นโยบายรหัสผ่าน</strong><p>จัดการการยืนยันตัวตนและปกป้องข้อมูลที่มีความอ่อนไหว</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M12 2l8 4v6c0 4-4 7-8 10-4-3-8-6-8-10V6zm-4 10 3 3 5-6" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> ติดตั้ง Antivirus</strong><p>ใช้มาตรการปกป้องเครื่องปลายทางตามความเสี่ยง</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M2 4h20v12h-7l-4 4v-4H2zM6 8h12m-12 4h8" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> อบรม Phishing Awareness</strong><p>ฝึกให้พนักงานรู้จักและรายงานข้อความหลอกลวง</p></li>
</ul>

#### สิ่งที่ทีมตรวจและติดตาม

<ul class="re-rows">
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 4v2" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Vulnerability Scan</strong><p>สำรวจเครื่องที่อยู่ในขอบเขตเพื่อหาจุดอ่อน</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M3 4v17h18M6 17l5-6 4 2 5-6" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Risk Assessment</strong><p>ทบทวนความเสี่ยงตามรอบ เช่น ประจำปี และติดตามภัยคุกคามที่เปลี่ยนไป</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm10 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM1 20v-3l3-3h6l3 3v3m2-6h5l3 3v3" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Vendor Assessment</strong><p>ตรวจประวัติและหลักฐานความปลอดภัยของผู้ขายก่อนเซ็นสัญญา</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M3 12l5 5L21 4" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Post-patch Verification</strong><p>สแกนซ้ำและทบทวนว่ามาตรการที่ใช้แก้ข้อค้นพบได้จริง</p></li>
</ul>

#### จากผลสแกนสู่ผลที่ตรวจยืนยันได้

วงจรด้านล่างเป็นวิธีทำงานตัวอย่างของทีมจัดการช่องโหว่ การอนุมัติ เปลี่ยนระบบ และตรวจผลจริงปรับตามความเสี่ยง ขอบเขตงาน และข้อกำหนดขององค์กร

<figure class="re-figure" data-teaching-focus="ethics-care-cycle">
<h5>วงจรสแกน แก้ และยืนยัน</h5>
<div class="reading-diag-desktop">
<svg id="ethics-care-cycle-svg" class="reading-diagram-svg" viewBox="0 0 440 207" role="img" aria-label="สแกนและประเมินความเสี่ยงก่อนลง Patch จากนั้นตรวจยืนยันและประเมินต่อ ตัวอย่างวงจรปฏิบัติการ" focusable="false">
<rect x="24" y="8" width="174" height="74" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<text x="111" y="39" font-size="21" text-anchor="middle" fill="var(--text)">CHECK</text>
<text x="111" y="66" font-size="16" text-anchor="middle" fill="var(--text)">สแกนและประเมิน</text>
<rect x="242" y="8" width="174" height="74" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-green)" stroke-width="1.5"></rect>
<text x="329" y="39" font-size="21" text-anchor="middle" fill="var(--text)">DO</text>
<text x="329" y="66" font-size="16" text-anchor="middle" fill="var(--text)">ติดตั้ง Patch</text>
<rect x="242" y="120" width="174" height="74" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<text x="329" y="151" font-size="21" text-anchor="middle" fill="var(--text)">VERIFY</text>
<text x="329" y="178" font-size="16" text-anchor="middle" fill="var(--text)">สแกนซ้ำ</text>
<rect x="24" y="120" width="174" height="74" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<text x="111" y="151" font-size="21" text-anchor="middle" fill="var(--text)">ASSESS AGAIN</text>
<text x="111" y="178" font-size="16" text-anchor="middle" fill="var(--text)">ประเมินต่อเนื่อง</text>
<path d="M200 45h39m-7-5 7 5-7 5M330 83v34m-5-8 5 8 5-8M241 157h-40m7-5-7 5 7 5M111 118V85m-5 8 5-8 5 8" fill="none" stroke="var(--diag-text-sub)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
</div>
<div class="reading-diag-mobile" data-ethics-mobile="ethics-care-cycle"><ol><li><strong>CHECK</strong> · สแกนและประเมินความเสี่ยง</li><li><strong>DO</strong> · ติดตั้ง Patch ตามใบงานที่อนุมัติ</li><li><strong>VERIFY</strong> · สแกนซ้ำและตรวจการทำงาน</li><li><strong>ASSESS AGAIN</strong> · ติดตามความเสี่ยงต่อ แล้วเริ่มประเมินใหม่ตามความจำเป็น</li></ol></div>
<figcaption>ในกรณีนี้ CHECK, VERIFY และการติดตามต่อเป็น Due Diligence การติดตั้ง Patch เป็น Due Care</figcaption>
</figure>

<div class="re-example" data-teaching-focus="scan-verification">
<h5>บันทึกสมมติ · WEB-SRV-01</h5>
<p>ทีมพบข้อบกพร่องระดับ Critical หลังสแกนเครื่องที่อยู่ในขอบเขต ใบงานเปลี่ยนแปลงอนุมัติให้ติดตั้ง Patch เพื่อแก้ข้อค้นพบนี้ ทีมประเมินผลต่อบริการ เตรียมทางย้อนกลับ และใช้กระบวนการเปลี่ยนแปลงฉุกเฉินที่ได้รับอนุญาตหากต้องเร่งดำเนินการ</p>
<div class="re-raw-log" role="region" aria-label="ผลสแกนและผลยืนยันสมมติ" tabindex="0">

```text
Asset: WEB-SRV-01
Finding: LAB-2026-017
Initial severity: Critical
Initial status: Vulnerable
Change: CHG-1042
Remediation: Approved security patch
Patch: Installed
Verification: Rescan completed
Original finding: Not detected
```

</div>
<p><strong>สิ่งที่หลักฐานรองรับ</strong> · ทีมบันทึกว่าติดตั้ง Patch แล้ว และการสแกนซ้ำไม่พบข้อเดิมในขอบเขตที่ตรวจ</p>
<p><strong>สิ่งที่ต้องตรวจต่อ</strong> · ความพร้อมใช้งานของบริการ ข้อบกพร่องอื่น และความครอบคลุมของการสแกน ผลผ่านครั้งเดียวไม่รับรองว่าทั้งระบบปลอดภัย</p>
</div>

#### Prudent Person Rule · ผู้รับผิดชอบที่รอบคอบควรทำอย่างไร

ถามว่าคนที่มีหน้าที่และความสามารถใกล้เคียงกันจะค้นหาข้อเท็จจริงและลงมือป้องกันอย่างไรภายใต้ข้อมูล ทรัพยากร และความเสี่ยงที่มีในเวลานั้น ตัวอย่างเช่น เมื่อมีรายงานข้อบกพร่องร้ายแรงในบริการสำคัญ ควรประเมินความเสี่ยง แจ้งผู้มีอำนาจ เลือกมาตรการที่เหมาะสม และบันทึกผลตรวจ

การละเลยอย่างมากอาจเข้าข่าย **Gross Negligence** ตามมาตรฐานที่ใช้ และอาจนำไปสู่ผลทางวินัย ทางวิชาชีพ หรือทางกฎหมาย ผลขึ้นกับข้อเท็จจริง หน้าที่ กฎหมาย และเงื่อนไขที่เกี่ยวข้อง จึงสรุปไม่ได้ว่าสูญเสียความคุ้มครองทุกประเภทโดยอัตโนมัติ

<div class="re-compare" data-teaching-focus="care-verb-clusters">
<div class="re-compare-item"><h5>Due Care · คำที่ชี้การลงมือ</h5><p>Implement · Apply · Protect · Take Action · Patch</p></div>
<div class="re-compare-item"><h5>Due Diligence · คำที่ชี้การตรวจ</h5><p>Assess / Evaluate · Review / Audit · Monitor · Investigate · Verify</p></div>
</div>

ดูการกระทำและผลที่คำถามเน้นก่อนใช้คำใบ้ กลุ่มคำเหล่านี้ช่วยจำ และไม่ได้จับคู่กันทีละคำหรือใช้แทนนิยามทางกฎหมาย

<div id="topic-1-5-isc2-ethics" class="reading-topic-anchor"></div>

### 1.5.3 ISC2 Code of Ethics (The 4 Canons)

#### คำปรารภ · Preamble

<blockquote lang="en" data-teaching-focus="ethics-preamble">
<p>The safety and welfare of society and the common good, duty to our principals, and duty to each other, requires that we adhere, and be seen to adhere, to the highest ethical standards of behavior.</p>
<p>Therefore, strict adherence to this Code is a condition of certification.</p>
</blockquote>

หน้าที่ต่อสังคม ผู้ว่าจ้าง และเพื่อนร่วมวิชาชีพกำหนดให้ **ยึดมั่น** ในมาตรฐานจริยธรรมและ **ให้ผู้อื่นเห็นได้จากการปฏิบัติ** เช่น เปิดเผยผลประโยชน์ทับซ้อนและเก็บหลักฐานการตัดสินใจตามขั้นตอน การปฏิบัติตาม Code อย่างเคร่งครัดเป็นเงื่อนไขของการรับรอง

สมาชิกมีหน้าที่สนับสนุน Code และปฏิบัติตามขั้นตอนร้องเรียนเมื่อพบการละเมิดตามที่ ISC2 กำหนด สมาชิกที่จงใจหรือรู้อยู่แล้วว่าละเมิดอยู่ภายใต้การพิจารณาของคณะผู้ทรงวิชาชีพ ซึ่งอาจนำไปสู่การเพิกถอนใบรับรอง การละเลยขั้นตอนร้องเรียนเมื่อพบการละเมิดของสมาชิกอาจเข้าข่ายละเมิด Canon 4

ผู้ที่มีสถานะ **ISC2 Candidate** ต้องยืนยันและปฏิบัติตาม Code ขณะยังอยู่ในสถานะนั้น ผู้เข้าสอบมีภาระตาม Exam Agreement และข้อตกลงรักษาความลับของการสอบ (**Exam Non-Disclosure Agreement หรือ Exam NDA**) ตามขอบเขตที่ใช้ ส่วนผลสอบผ่านยังต้องแยกจากการได้รับใบรับรองหรือสมาชิกภาพ

<p class="reading-attribution"><a href="https://www.isc2.org/Ethics">ISC2 Code of Ethics</a> · <a href="https://www.isc2.org/policies-procedures/candidate-policies">Candidate Policies</a> · <a href="https://www.isc2.org/Exams/Exam-Agreement">Exam Agreement</a> · <a href="https://www.isc2.org/endorsement">Certification Application</a></p>

#### หน้าที่สี่ด้านในการตัดสินใจ

<figure class="re-figure" data-teaching-focus="four-canons-overview">
<h5>หน้าที่สี่ด้านประกอบการใช้ดุลยพินิจ</h5>
<div class="reading-diag-desktop">
<svg id="four-canons-overview-svg" class="reading-diagram-svg" viewBox="0 0 440 208" role="img" aria-label="Society, professional conduct, principals and profession connect to the same ethical decision without sequence" focusable="false">
<path d="M128 48h40l22 35m122-35h-40l-22 35M128 164h40l22-35m122 35h-40l-22-35" fill="none" stroke="var(--diag-text-sub)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="9" y="15" width="121" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<g transform="translate(57 24)" stroke="var(--re-viz-blue)" stroke-width="1.65">
<path d="M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm10 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM1 20v-3l3-3h6l3 3v3m2-6h5l3 3v3" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="69" y="69" font-size="17" text-anchor="middle" fill="var(--text)">Society</text>
<rect x="310" y="15" width="121" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<g transform="translate(358 24)" stroke="var(--re-viz-blue)" stroke-width="1.65">
<path d="M12 3v17M5 20h14M3 7h18M5 7l-4 7h8zm14 0-4 7h8z" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="370" y="69" font-size="17" text-anchor="middle" fill="var(--text)">Conduct</text>
<rect x="9" y="130" width="121" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<g transform="translate(57 139)" stroke="var(--re-viz-blue)" stroke-width="1.65">
<path d="M4 15l5 5h7l4-4-3-3h-4l-2-2H7zM4 15l-2 2" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="69" y="184" font-size="17" text-anchor="middle" fill="var(--text)">Principals</text>
<rect x="310" y="130" width="121" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<g transform="translate(358 139)" stroke="var(--re-viz-blue)" stroke-width="1.65">
<path d="M2 5h7l3 2 3-2h7v14h-7l-3 2-3-2H2zm10 2v14" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="370" y="184" font-size="17" text-anchor="middle" fill="var(--text)">Profession</text>
<rect x="151" y="78" width="138" height="55" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-green)" stroke-width="1.5"></rect>
<text x="220" y="111" font-size="19" text-anchor="middle" fill="var(--text)">ดุลยพินิจ</text>
</svg>
</div>
<div class="reading-diag-mobile" data-ethics-mobile="four-canons-overview"><ul><li><strong>Society</strong> · ใครได้รับผลกระทบต่อความปลอดภัย</li><li><strong>Conduct</strong> · ทางเลือกตรงกับหลักฐานและข้อผูกพันอย่างไร</li><li><strong>Principals</strong> · ผู้ว่าจ้างมีผลประโยชน์อันชอบธรรมด้านใด</li><li><strong>Profession</strong> · ทางเลือกส่งผลต่อความไว้วางใจในวิชาชีพอย่างไร</li></ul></div>
<figcaption>ทั้งสี่ด้านอาจเกี่ยวข้องพร้อมกัน ให้ดูว่าใครได้รับผลกระทบ สิทธิ์ของใครเกี่ยวข้อง และหลักฐานรองรับทางเลือกใด</figcaption>
</figure>

ใช้เลข Canon เพื่ออ้างถึงข้อ ขณะตัดสินสถานการณ์ให้ชั่งผลกระทบและหน้าที่ที่เกี่ยวข้องร่วมกับข้อเท็จจริง กฎหมาย ขอบเขตอำนาจ และขั้นตอนองค์กร

<div data-teaching-focus="ethics-canon-1">
<h4 class="reading-intro-label"><svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm10 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM1 20v-3l3-3h6l3 3v3m2-6h5l3 3v3" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> <span>Canon 1 · ปกป้องสังคม</span></h4>

<blockquote lang="en"><p>Protect society, the common good, necessary public trust and confidence, and the infrastructure.</p></blockquote>

**Society** คือผู้คนที่ต้องพึ่งพาระบบ **Common Good** คือประโยชน์ร่วม **Public Trust and Confidence** คือความเชื่อมั่นว่าบริการจะรักษาความปลอดภัยและรับผิดชอบเมื่อเกิดปัญหา **Infrastructure** คือระบบที่ทำให้บริการสำคัญเดินต่อได้ ตัวอย่างเช่น โรงพยาบาล ไฟฟ้า น้ำประปา การเงิน คมนาคม และบริการความปลอดภัยสาธารณะ

<p><span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M3 5h18v15H3zM9 2h6v3m-3 4v7m-3-3h6" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> สุขภาพ</span> · <span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M13 2L4 14h7l-1 8 10-12h-7z" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> ไฟฟ้า</span> · <span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13z" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> ประปา</span> · <span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M2 8l10-5 10 5zM5 8v10m7-10v10m7-10v10M2 21h20" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> การเงิน</span> · <span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M5 4h14v13H5zM8 17l-3 5m11-5 3 5M5 11h14m-11 3h1m6 0h1" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> คมนาคม</span> · <span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M12 3l10 17H2zM12 9v5m0 3v1" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> ความปลอดภัย</span></p>

เมื่อพบช่องโหว่ที่กระทบระบบสาธารณูปโภคหรือเครื่องมือแพทย์ ให้แจ้งผู้รับผิดชอบตามช่องทาง **Responsible / Coordinated Vulnerability Disclosure (CVD)** เพื่อให้มีโอกาสประเมินและลดอันตราย หากถูกขอให้ปิดมาตรการที่ป้องกันอันตรายต่อชีวิต ให้ทักท้วงและยกระดับเรื่องอย่างเหมาะสม การปิดบังภัยเพื่อรักษาภาพลักษณ์ หรือรีบเผยแพร่รายละเอียดอันตรายก่อนประสานผู้รับผิดชอบ อาจเพิ่มความเสี่ยงต่อผู้ใช้และสังคม

</div>

<div data-teaching-focus="ethics-canon-2">
<h4 class="reading-intro-label"><svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M12 3v17M5 20h14M3 7h18M5 7l-4 7h8zm14 0-4 7h8z" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> <span>Canon 2 · ประพฤติอย่างมีเกียรติ</span></h4>

<blockquote lang="en"><p>Act honorably, honestly, justly, responsibly, and legally.</p></blockquote>

<ul class="re-rows">
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M12 2l8 4v6c0 4-4 7-8 10-4-3-8-6-8-10V6zm-4 10 3 3 5-6" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Honorably</strong><p>รักษาความน่าเชื่อถือของวิชาชีพและกล้าทักท้วงเมื่อถูกขอให้ทำสิ่งที่ไม่เหมาะสม</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M5 2h9l5 5v15H5zM14 2v5h5M8 12h8m-8 4h8" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Honestly</strong><p>พูดและเขียนตามหลักฐาน รวมทั้งระบุสิ่งที่ยังยืนยันไม่ได้</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M12 3v17M5 20h14M3 7h18M5 7l-4 7h8zm14 0-4 7h8z" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Justly</strong><p>ใช้เกณฑ์เดียวกันและหลีกเลี่ยงอคติในการตัดสินผู้อื่น</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M3 12l5 5L21 4" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Responsibly</strong><p>รับผิดชอบต่อผลของงาน แก้ไขข้อผิดพลาดและแจ้งผู้เกี่ยวข้อง</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M2 8l10-5 10 5zM5 8v10m7-10v10m7-10v10M2 21h20" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Legally</strong><p>ปฏิบัติตามกฎหมายและระเบียบที่ใช้กับกิจกรรมนั้น</p></li>
</ul>

รายงาน Audit ตามข้อเท็จจริง รับผิดเมื่อทำผิดพลาด และเปิดเผยผลประโยชน์ทับซ้อน สิ่งที่ขัดต่อหลักนี้รวมถึงปรับแต่งรายงานเพื่อผ่าน Compliance ใช้ซอฟต์แวร์ละเมิดลิขสิทธิ์ เปิดข้อมูลส่วนตัวโดยไม่มีอำนาจ หรืออ้างคุณสมบัติเกินจริงในประวัติการทำงาน

**Legal** พิจารณาว่ากฎหมายที่ใช้กำหนดอะไร ส่วน **Ethical** พิจารณาความซื่อสัตย์ ความเป็นธรรม และความรับผิดชอบด้วย การกระทำที่กฎหมายอนุญาตในบริบทหนึ่งยังอาจผิดจริยธรรมได้ เช่น ใช้ช่องว่างของนโยบายของขวัญเพื่อรับประโยชน์แลกกับการให้คะแนนผู้ขายเป็นพิเศษ ข้อเท็จจริงของแต่ละกรณีต้องพิจารณาแยกกัน

<div class="re-example" data-teaching-focus="audit-report-comparison">
<h5>รายงานตรวจสอบสมมติ · ตัวเลขเปลี่ยนทั้งที่หลักฐานเดิม</h5>

| ระดับข้อค้นพบ | รายงานตามหลักฐาน | ฉบับที่จงใจตัดรายการ |
|---|---:|---:|
| **Critical** | **3** | **0** |
| High | 8 | 8 |
| Medium | 12 | 12 |

<p>ไม่มีผลตรวจใหม่รองรับการเปลี่ยนจาก 3 เป็น 0 การตัดข้อค้นพบเพื่อให้รายงานดูดีปิดบังความเสี่ยงและทำให้ผู้ตัดสินใจเข้าใจผิด หากประเมินระดับใหม่ได้จริง ควรบันทึกเหตุผลและหลักฐานไว้ในประวัติการแก้ไข</p>
</div>

</div>

<div data-teaching-focus="ethics-canon-3">
<h4 class="reading-intro-label"><svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M4 15l5 5h7l4-4-3-3h-4l-2-2H7zM4 15l-2 2" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> <span>Canon 3 · ให้บริการอย่างรอบคอบและมีความสามารถ</span></h4>

<blockquote lang="en"><p>Provide diligent and competent service to principals.</p></blockquote>

**Principals** ในบริบทนี้คือนายจ้าง ลูกค้า หรือหน่วยงานผู้มอบอำนาจให้เราทำงาน **Diligent** หมายถึงติดตามและตรวจสอบงานอย่างรอบคอบ **Competent** หมายถึงมีความสามารถพอกับขอบเขตและความเสี่ยงของงาน ให้บริการตามมาตรฐานที่ตกลงไว้ รักษาผลประโยชน์อันชอบธรรม และเก็บข้อมูลลูกค้าตามหน้าที่รักษาความลับหรือข้อตกลง **Non-Disclosure Agreement (NDA)** แจ้งความสัมพันธ์ที่อาจกระทบความเป็นกลางก่อนรับงานเสริมให้คู่แข่ง

ตัวอย่างงานเฉพาะทางคือ Operational Technology (OT) และ Industrial Control Systems (ICS) ซึ่งรวมระบบเฝ้าระวังและควบคุมการทำงานทางอุตสาหกรรม เช่น Supervisory Control and Data Acquisition (SCADA)

<figure class="re-figure" data-teaching-focus="competence-boundary">
<h5>เก่งงานหนึ่ง ไม่ได้แปลว่าพร้อมรับงานทุกประเภท</h5>
<div class="reading-diag-desktop">
<svg id="competence-boundary-svg" class="reading-diagram-svg" viewBox="0 0 440 173" role="img" aria-label="ความเชี่ยวชาญของที่ปรึกษาครอบคลุม Web, Network และการประเมินช่องโหว่ งาน OT และ ICS ต้องประสานผู้เชี่ยวชาญ" focusable="false">
<rect x="10" y="12" width="211" height="140" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<text x="115" y="44" font-size="19" text-anchor="middle" fill="var(--text)">ทำได้ในขอบเขต</text>
<text x="115" y="77" font-size="16" text-anchor="middle" fill="var(--text)">Web Security</text>
<text x="115" y="104" font-size="16" text-anchor="middle" fill="var(--text)">Network Security</text>
<text x="115" y="131" font-size="16" text-anchor="middle" fill="var(--text)">ประเมินช่องโหว่</text>
<path d="M238 19v130" fill="none" stroke="var(--diag-text-sub)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4"></path>
<g transform="translate(322 32)" stroke="var(--re-viz-amber)" stroke-width="1.65">
<path d="M3 21l8-8a6 6 0 0 0 8-8l-3 4-4-1-1-4a6 6 0 0 0-4 7l-5 8z" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="334" y="91" font-size="22" text-anchor="middle" fill="var(--text)">OT / ICS</text>
<text x="334" y="122" font-size="16" text-anchor="middle" fill="var(--text)">ขอผู้เชี่ยวชาญร่วม</text>
</svg>
</div>
<div class="reading-diag-mobile" data-ethics-mobile="competence-boundary"><ul><li><strong>ขอบเขตที่มีทักษะ</strong> · Web Security, Network Security และการประเมินช่องโหว่</li><li><strong>งาน OT / ICS</strong> · แจ้งข้อจำกัดและขอผู้เชี่ยวชาญร่วมก่อนรับส่วนที่เกินทักษะ</li></ul></div>
<figcaption>คุณสมบัติเฉพาะของระบบปฏิบัติการอุตสาหกรรมเป็นเหตุให้ต้องแจ้งข้อจำกัดและกำหนดขอบเขตร่วมกับลูกค้า</figcaption>
</figure>

เมื่อได้รับขอให้ทำงานเฉพาะทาง ให้ชี้แจงข้อจำกัดกับลูกค้า ขอผู้เชี่ยวชาญร่วม และทำเฉพาะส่วนที่ได้รับอนุญาตและมีความสามารถ รายงานความเสี่ยงตามที่พบและจำกัดการใช้ข้อมูลตามข้อตกลง ตัวอย่างที่ผิดหลักคือรับงานทดสอบระบบโดยขาดทักษะจนระบบลูกค้าล่ม หรือนำข้อมูลลับหรือซอร์สโค้ดจากนายจ้างเดิมไปใช้กับคู่แข่ง

</div>

<div data-teaching-focus="ethics-canon-4">
<h4 class="reading-intro-label"><svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M2 5h7l3 2 3-2h7v14h-7l-3 2-3-2H2zm10 2v14" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> <span>Canon 4 · ส่งเสริมและปกป้องวิชาชีพ</span></h4>

<blockquote lang="en"><p>Advance and protect the profession.</p></blockquote>

<ul class="re-rows">
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm10 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM1 20v-3l3-3h6l3 3v3m2-6h5l3 3v3" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Mentoring</strong><p>ช่วยรุ่นน้องเรียนรู้และให้เครดิตผู้มีส่วนร่วมอย่างเป็นธรรม</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M2 5h7l3 2 3-2h7v14h-7l-3 2-3-2H2zm10 2v14" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Professional Development / CPE</strong><p>อบรมและเรียนรู้ต่อเนื่อง พร้อมรักษามาตรฐานความรู้ที่ใช้กับงาน</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M2 4h20v12h-7l-4 4v-4H2zM6 8h12m-12 4h8" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Knowledge Sharing</strong><p>แบ่งปันแนวปฏิบัติที่ดีโดยไม่เปิดเผยข้อมูลลับหรือใช้ข้อมูลเกินขอบเขต</p></li>
</ul>

การเรียนรู้ต่อเนื่องทางวิชาชีพเรียกว่า **Continuing Professional Education (CPE)** กิจกรรมของผู้ถือใบรับรองอาจใช้ขอหน่วยกิตตามหลักเกณฑ์ของ ISC2

รักษาความน่าเชื่อถือของวิชาชีพและการสอบโดยไม่ซื้อ ขาย หรือเผยแพร่ข้อสอบจริงหรือ **Brain Dumps** ที่ขัด Exam NDA ไม่แอบอ้างชื่อใบรับรองที่หมดอายุหรือยังไม่ได้รับ และไม่ใส่ร้ายหรือปฏิบัติต่อเพื่อนร่วมวิชาชีพอย่างไม่เป็นธรรม ฝึกทำจากโจทย์ที่แต่งเพื่อการสอนและแบ่งปันแนวปฏิบัติที่ดีโดยรักษาข้อมูลลับ

<p class="reading-attribution"><a href="https://www.isc2.org/exams/non-disclosure-agreement">ISC2 Exam Non-Disclosure Agreement</a></p>

</div>

<div class="re-example" data-teaching-focus="ethics-sapp">
<h5><strong class="reading-mnemonic-highlight">S · A · P · P</strong></h5>
<p><strong>S</strong> Society · <strong>A</strong> Act honorably · <strong>P</strong> Principals · <strong>P</strong> Profession</p>
<p>ใช้จำคำหลักของ Canon ทั้งสี่ เวลาตัดสินใจให้พิจารณาหน้าที่ที่เกี่ยวข้องกับข้อเท็จจริงของกรณีนั้น</p>
</div>

#### สมชาย · เมื่อคนประเมินมีส่วนได้เสีย

ในกรณีสมมติ นักวิเคราะห์ชื่อสมชายได้รับมอบหมายให้ประเมิน **Cloud Firewall จากผู้ขายสามราย** ญาติสนิทเป็นผู้ถือหุ้นใหญ่ของผู้ขายรายหนึ่ง และการทดสอบพบจุดอ่อนด้านการกำหนดสิทธิ์ที่สำคัญในผลิตภัณฑ์รายนั้น ความสัมพันธ์อาจทำให้การให้คะแนนขาดความเป็นกลางหรือถูกตั้งคำถามแม้ยังไม่มีการแก้คะแนน

<figure class="re-figure" data-teaching-focus="somchai-conflict">
<h5>สมชายกับการคัดเลือกสามราย</h5>
<div class="reading-diag-desktop">
<svg id="somchai-conflict-svg" class="reading-diagram-svg" viewBox="0 0 440 227" role="img" aria-label="สมชายประเมินผู้ขาย A B C ญาติสนิทถือหุ้นใหญ่ใน B ซึ่งมีข้อค้นพบด้านสิทธิ์" focusable="false">
<g transform="translate(103 4)" stroke="var(--re-viz-blue)" stroke-width="1.65">
<path d="M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm-7 18v-3l4-4h6l4 4v3" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="115" y="52" font-size="17" text-anchor="middle" fill="var(--text)">สมชาย</text>
<g transform="translate(331 4)" stroke="var(--re-viz-amber)" stroke-width="1.65">
<path d="M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm10 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM1 20v-3l3-3h6l3 3v3m2-6h5l3 3v3" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="343" y="52" font-size="17" text-anchor="middle" fill="var(--text)">ญาติสนิท</text>
<path d="M160 31h130" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4"></path>
<text x="225" y="22" font-size="14" text-anchor="middle" fill="var(--text)">ความสัมพันธ์</text>
<path d="M115 57v30H61v30m0-30h185m15 0h130v30M208 87v30" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M343 58v16H254v45" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 4"></path>
<text x="319" y="104" font-size="16" text-anchor="middle" fill="var(--text)">ถือหุ้นใหญ่ใน B</text>
<rect x="12" y="120" width="101" height="47" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<text x="61" y="149" font-size="16" text-anchor="middle" fill="var(--text)">Vendor A</text>
<rect x="157" y="120" width="101" height="47" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-amber)" stroke-width="1.5"></rect>
<text x="208" y="149" font-size="16" text-anchor="middle" fill="var(--text)">Vendor B</text>
<rect x="332" y="120" width="101" height="47" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<text x="385" y="149" font-size="16" text-anchor="middle" fill="var(--text)">Vendor C</text>
<path d="M208 169v18" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="208" y="207" font-size="16" text-anchor="middle" fill="var(--text)">พบจุดอ่อนด้านสิทธิ์</text>
</svg>
</div>
<div class="reading-diag-mobile" data-ethics-mobile="somchai-conflict"><ul><li><strong>สมชาย</strong> · ประเมินผู้ขาย A, B และ C</li><li><strong>ญาติสนิท</strong> · เป็นผู้ถือหุ้นใหญ่ของผู้ขาย B</li><li><strong>ผู้ขาย B</strong> · ผลทดสอบพบจุดอ่อนด้านสิทธิ์</li></ul></div>
<figcaption>เส้นทึบแสดงงานประเมิน เส้นประแสดงความสัมพันธ์ส่วนตัวและส่วนได้เสียในผู้ขาย B</figcaption>
</figure>

1. **เปิดเผยความสัมพันธ์ (Disclose)** ให้ผู้บังคับบัญชาหรือผู้กำกับการคัดเลือกรู้ เพื่อจัดการความเสี่ยงต่อความเป็นกลางตาม **Canon 2**
2. **ถอนตัวจากการตัดสินที่ได้รับผลกระทบ (Recuse)** ตามขั้นตอนคัดเลือกในกรณีนี้ ให้ผู้ที่ไม่มีส่วนได้เสียประเมินแทน
3. **รักษาและส่งผลทดสอบครบถ้วน** เพื่อให้นายจ้างตัดสินจากหลักฐานจริงตาม **Canon 3** แยกการถอนตัวจากการรักษาความถูกต้องของข้อมูล วิธีจัดการความขัดแย้งในกรณีอื่นขึ้นกับข้อเท็จจริงและข้อกำหนดที่ใช้

#### มินตรา · สองขอบเขตในงานเดียวกัน

กรณีสมมติ ทีมของมินตราทดสอบระบบภายใน **ตามที่ได้รับอนุญาต** และพบช่องโหว่ร้ายแรงในไลบรารีโอเพนซอร์สที่หลายธนาคารใช้ ในเวลาเดียวกัน ลูกค้าชวนให้ตรวจระบบควบคุมโรงงาน **OT/ICS** เพิ่ม ทั้งที่มินตรายังไม่มีประสบการณ์เฉพาะด้าน

<div class="re-compare" data-teaching-focus="mintra-two-issues">
<div class="re-compare-item"><h5 class="reading-example-title"><svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M12 2l8 4v6c0 4-4 7-8 10-4-3-8-6-8-10V6zm-4 10 3 3 5-6" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> A · ผลกระทบต่อผู้ใช้ไลบรารี</h5><p>Canon 1 และ 2 · ประสานผู้รับผิดชอบภายในและผู้พัฒนาผ่านช่องทางที่เหมาะสม ให้เวลาประเมินและแก้ไข พิจารณาช่วงเวลาและรายละเอียดที่จะเปิดเผยตามความเสี่ยงและข้อผูกพัน</p></div>
<div class="re-compare-item"><h5 class="reading-example-title"><svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M3 21l8-8a6 6 0 0 0 8-8l-3 4-4-1-1-4a6 6 0 0 0-4 7l-5 8z" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> B · ขอบเขตงาน OT/ICS</h5><p>Canon 3 · แจ้งว่าตนยังขาดประสบการณ์เฉพาะทาง ไม่รับตรวจเพียงลำพัง ขอผู้เชี่ยวชาญที่เหมาะสม และรับผิดชอบเฉพาะส่วนที่ได้รับอนุญาตและทำได้</p></div>
</div>

#### ระบบน้ำประปา · เมื่อขอให้ปกปิดความเสี่ยง

ผู้บริหารสั่งให้ปิดรายงานช่องโหว่ร้ายแรงของระบบควบคุมการจ่ายน้ำของเมือง เพราะกลัวกระทบราคาหุ้น นี่เป็นกรณีสมมติที่หน้าที่ต่อสาธารณะและผลประโยชน์ขององค์กรต้องพิจารณาร่วมกัน ราคาหุ้นเป็นข้อกังวลของผู้ว่าจ้าง แต่การปิดบังความเสี่ยงร้ายแรงไม่ได้กลายเป็นหน้าที่ที่ชอบธรรมตาม Canon 3

<figure class="re-figure" data-teaching-focus="water-ethics-dilemma">
<h5>สามหน้าที่ในกรณีระบบน้ำประปา</h5>
<div class="reading-diag-desktop">
<svg id="water-ethics-dilemma-svg" class="reading-diagram-svg" viewBox="0 0 440 208" role="img" aria-label="พิจารณาความปลอดภัยสาธารณะ ความซื่อสัตย์ และผลประโยชน์อันชอบธรรมของผู้ว่าจ้างร่วมกัน" focusable="false">
<rect x="8" y="17" width="136" height="98" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<g transform="translate(63 28)" stroke="var(--re-viz-blue)" stroke-width="1.65">
<path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13z" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="75" y="81" font-size="18" text-anchor="middle" fill="var(--text)">สังคม</text>
<text x="75" y="103" font-size="14" text-anchor="middle" fill="var(--text)">ความปลอดภัย</text>
<rect x="152" y="17" width="136" height="98" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<g transform="translate(208 28)" stroke="var(--re-viz-blue)" stroke-width="1.65">
<path d="M5 2h9l5 5v15H5zM14 2v5h5M8 12h8m-8 4h8" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="220" y="81" font-size="18" text-anchor="middle" fill="var(--text)">ความซื่อสัตย์</text>
<text x="220" y="103" font-size="14" text-anchor="middle" fill="var(--text)">หลักฐานตรงจริง</text>
<rect x="296" y="17" width="136" height="98" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-blue)" stroke-width="1.5"></rect>
<g transform="translate(352 28)" stroke="var(--re-viz-blue)" stroke-width="1.65">
<path d="M4 15l5 5h7l4-4-3-3h-4l-2-2H7zM4 15l-2 2" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>
<text x="364" y="81" font-size="18" text-anchor="middle" fill="var(--text)">ผู้ว่าจ้าง</text>
<text x="364" y="103" font-size="14" text-anchor="middle" fill="var(--text)">ผลประโยชน์ชอบธรรม</text>
<path d="M75 116v20h289v-20m-144 0v31" fill="none" stroke="var(--diag-text-sub)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="101" y="148" width="238" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--re-viz-green)" stroke-width="1.5"></rect>
<text x="220" y="177" font-size="17" text-anchor="middle" fill="var(--text)">รักษาหลักฐานและยกระดับเรื่อง</text>
</svg>
</div>
<div class="reading-diag-mobile" data-ethics-mobile="water-ethics-dilemma"><ul><li><strong>สังคม</strong> · ประเมินความปลอดภัยของผู้ใช้น้ำ</li><li><strong>ความซื่อสัตย์</strong> · รักษาข้อค้นพบตามหลักฐาน</li><li><strong>ผู้ว่าจ้าง</strong> · พิจารณาผลประโยชน์อันชอบธรรมและใช้ช่องทางแจ้งที่เหมาะสม</li></ul><p><strong>จุดตัดสิน</strong> · รักษาหลักฐานและยกระดับเรื่องตามอำนาจ</p></div>
<figcaption>ข้อกังวลเรื่องราคาหุ้นอยู่ในบริบทผู้ว่าจ้าง แต่ไม่ได้ให้อำนาจปิดบังความเสี่ยงต่อสาธารณะ</figcaption>
</figure>

<div data-reading-quiz="ethics-water" data-review-title="Water Supply — Decision Check" data-teaching-focus="ethics-water-check">
<div data-teaching-focus="ethics-water-check" data-review-question="water-disclosure" data-review-correct="escalate">
<p lang="en" data-review-stem>Management asks an administrator to hide a serious weakness in a municipal water control system because a report could affect the company’s share price. <strong>What is the most appropriate initial response?</strong></p>
<p lang="th" data-review-stem-th hidden>ฝ่ายบริหารขอให้ผู้ดูแลระบบปกปิดจุดอ่อนร้ายแรงในระบบควบคุมการจ่ายน้ำประปาของเทศบาล เนื่องจากรายงานอาจส่งผลกระทบต่อราคาหุ้นของบริษัท <strong>การตอบสนองเบื้องต้นที่เหมาะสมที่สุดคือข้อใด?</strong></p>
<ol type="A"><li data-review-option="publish" data-review-option-th="แจ้งสาธารณะทันทีพร้อมรายละเอียดทางเทคนิคทั้งหมด เพื่อให้ประชาชนป้องกันตนเองได้">Notify the public immediately with the full technical details so residents can protect themselves.</li><li data-review-option="hide" data-review-option-th="ปฏิบัติตามไปก่อนเพราะการเปิดเผยเป็นอำนาจของฝ่ายบริหาร และยกประเด็นขึ้นในการตรวจรอบถัดไป">Comply for now, since disclosure is management’s decision, and raise the issue at the next audit.</li><li data-review-option="destroy" data-review-option-th="ติดต่อนักข่าวแบบไม่เปิดเผยตัว เพื่อให้จุดอ่อนถูกเปิดโปงโดยไม่เสี่ยงต่องานของตนเอง">Contact a journalist anonymously so the weakness is exposed without risking the employee’s job.</li><li data-review-option="escalate" data-review-option-th="รักษาหลักฐานไว้ และเร่งยกระดับผ่านช่องทางด้านความปลอดภัย กฎหมาย หรือจริยธรรมที่มีอำนาจ">Preserve the evidence and urgently escalate through authorized security, legal, or ethics channels.</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Preserve the evidence and urgently escalate through authorized security, legal, or ethics channels.</strong></p><p lang="th" data-review-explanation>ช่วยให้ผู้มีอำนาจประเมินอันตรายและดำเนินการตามกฎหมาย ความปลอดภัยสาธารณะต้องได้รับการพิจารณาจริง การนิ่งเฉยตามคำสั่ง หรือเผยแพร่ต่อสาธารณะหรือสื่อโดยพลการอาจทำให้คนได้รับอันตรายและการตรวจสอบยากขึ้น การรอรอบตรวจถัดไปปล่อยให้อันตรายต่อสาธารณะค้างอยู่ ส่วนการแจ้งสื่อหรือสาธารณะพร้อมรายละเอียดทางเทคนิคอาจเปิดช่องให้ผู้ไม่หวังดีโจมตีก่อนแก้ไข</p></details>
</div>
</div>

ก่อนเปิดเผยภายนอก ให้พิจารณากฎหมาย หน้าที่แจ้งเหตุ ขอบเขตอำนาจ และขั้นตอนที่ใช้ ขอคำแนะนำจากผู้นำด้านความปลอดภัย ฝ่ายกฎหมาย หรือหน่วยจริยธรรมตามกรณี พร้อมคุ้มครองหลักฐานและข้อมูลที่อ่อนไหว การเปิดเผยตามกฎหมายหรือช่องทางที่ประสานแล้วขึ้นกับสถานการณ์จริง

#### อ่านหลักที่เกี่ยวข้องจากสถานการณ์

<div data-teaching-focus="canon-guide">

| สถานการณ์ | Canon ที่เกี่ยวข้อง | เหตุผล |
| --- | --- | --- |
| ผู้บริหารสั่งเก็บเงียบเรื่องช่องโหว่ในโรงพยาบาลหรือระบบไฟฟ้า | 1 | คำนึงถึงโครงสร้างพื้นฐานและผลต่อสาธารณะ |
| ผู้ขายเสนอของขวัญราคาแพงหรือค่าคอมมิชชันให้กรรมการ | 2 | เปิดเผยและปฏิเสธผลประโยชน์ที่กระทบความเป็นธรรม |
| หัวหน้าขอตัดข้อค้นพบก่อนส่งรายงาน Audit | 2 | การปิดบังบิดเบือนหลักฐานและทำให้ผู้ตรวจเข้าใจผิด |
| รับทำงาน ICS/SCADA โดยขาดความสามารถ | 3 | แจ้งขอบเขตทักษะและขอผู้เชี่ยวชาญที่เหมาะสม |
| นำรายชื่อลูกค้าและผังของนายจ้างเก่าไปใช้ | 3 | เคารพหน้าที่รักษาความลับและผลประโยชน์อันชอบธรรมของผู้ว่าจ้างเดิม |
| แชร์ข้อสอบที่จำได้หลังสอบ CC | 4 และ 2 | ขัด Exam NDA และทำลายความน่าเชื่อถือของการสอบ |
| เขียนบทความที่รักษาข้อมูลลับและเป็นพี่เลี้ยง | 4 | พัฒนาคนและความรู้ที่ใช้ร่วมกัน |
| พบ Zero-Day และประสานผู้พัฒนาก่อนเปิดเผย | 1 และ 2 | ลดอันตรายต่อผู้ใช้และแสดงความรับผิดชอบ |

</div>

#### คำศัพท์ที่ใช้ตัดสินใจ

<ul class="re-rows">
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm10 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM1 20v-3l3-3h6l3 3v3m2-6h5l3 3v3" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Principals</strong><p>ฝ่ายที่มอบหมายและรับบริการ เช่น นายจ้างหรือลูกค้า</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M12 3v17M5 20h14M3 7h18M5 7l-4 7h8zm14 0-4 7h8z" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Legal / Ethical</strong><p>ตรวจสิ่งที่กฎหมายกำหนดควบคู่กับความซื่อสัตย์ ความเป็นธรรม และผลกระทบ</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M12 3l10 17H2zM12 9v5m0 3v1" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Conflict of Interest</strong><p>ความสัมพันธ์หรือประโยชน์ส่วนตัวที่อาจกระทบความเป็นกลาง</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M2 4h20v12h-7l-4 4v-4H2zM6 8h12m-12 4h8" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Disclose · Recuse / Withdraw</strong><p>แจ้งความขัดแย้งต่อผู้รับผิดชอบ การถอนตัวคือเว้นจากการตัดสินใจที่ได้รับผลกระทบเมื่อเหมาะสม</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M3 21l8-8a6 6 0 0 0 8-8l-3 4-4-1-1-4a6 6 0 0 0-4 7l-5 8z" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Competence Boundary</strong><p>ขอบเขตที่ทักษะและประสบการณ์เพียงพอสำหรับงานนั้น</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M3 12h17m-6-6 6 6-6 6" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Authorized Escalation</strong><p>แจ้งผ่านช่องทางที่มีอำนาจ เช่น Security Leadership, Legal Counsel หรือคณะจริยธรรม</p></li>
<li><strong class="reading-example-title"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M5 10h14v11H5zM8 10V6a4 4 0 0 1 8 0v4m-4 5v2" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg> Coordinated Disclosure · Unauthorized Public Leak</strong><p>การประสานผู้รับผิดชอบก่อนเปิดเผยต่างจากการปล่อยข้อมูลอ่อนไหวโดยพลการ จุดตัดสินอยู่ที่อำนาจ เวลา ช่องทาง และผลต่อผู้ใช้</p></li>
</ul>

<div id="topic-1-5-distinctions-scenarios" class="reading-topic-anchor"></div>

### 1.5.4 Concept Distinctions, Scenarios & Quick Review

#### คลังคำที่มักสับสน

แต่ละคู่ตอบคนละคำถาม ลองทายจากตัวอย่างว่าข้อสอบกำลังถามถึงสิ่งใดก่อนดูคำนิยาม

<div data-teaching-focus="concept-comparison-library">
<div data-teaching-focus="ethics-concept-1">
<h5 class="reading-example-title"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M5 9h14M7 10v6a5 5 0 0 0 10 0v-6l-3-5h-4zM8 4l2 3m6-3-2 3M2 12h5m10 0h5M2 17h5m10 0h5" stroke-linecap="round" stroke-linejoin="round"></path></svg> Threat และ Vulnerability</h5>
<ul><li><strong>Threat</strong> · บุคคล สิ่ง หรือเหตุจากภายในหรือภายนอกที่อาจก่ออันตราย เช่น Insider, Hacker, Malware หรือน้ำท่วม</li><li><strong>Vulnerability</strong> · จุดอ่อน เช่น เซิร์ฟเวอร์ที่ยังไม่ลง Patch หรือรหัสผ่านอ่อน</li></ul>
<p><strong>ลองแยกจากกรณี</strong> · น้ำท่วมเป็นภัย ส่วนการวางเครื่องสำรองไว้ในพื้นที่ที่น้ำเข้าถึงง่ายเป็นจุดอ่อน</p>
</div>
<div data-teaching-focus="ethics-concept-2">
<h5 class="reading-example-title"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M3 4v17h18M6 17l5-6 4 2 5-6" stroke-linecap="round" stroke-linejoin="round"></path></svg> Risk และ Impact</h5>
<ul><li><strong>Risk</strong> · พิจารณาโอกาสเกิดร่วมกับผลกระทบจากเหตุที่ไม่แน่นอน</li><li><strong>Impact</strong> · ขนาดผลที่คาดล่วงหน้าหรือวัดหลังเกิดเหตุ</li></ul>
<p><strong>ลองแยกจากกรณี</strong> · คาดว่าหยุดระบบหนึ่งวันเสียหนึ่งล้านบาทคือ Impact เมื่อนำโอกาสเกิดมาพิจารณาด้วยจึงเป็นการประเมิน Risk</p>
</div>
<div data-teaching-focus="ethics-concept-3">
<h5 class="reading-example-title"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M3 10a5 5 0 1 1 9 3L22 13v3h-3v3h-3v-3h-4a5 5 0 0 1-9-6z" stroke-linecap="round" stroke-linejoin="round"></path></svg> Authentication และ Authorization</h5>
<ul><li><strong>Authentication</strong> · ตรวจหลักฐานยืนยันตัวตนที่กล่าวอ้าง (Prove who you are)</li><li><strong>Authorization</strong> · ตัดสินว่าตัวตนนี้เข้าถึงหรือทำอะไรได้ (What can you do?)</li></ul>
<p><strong>ลองแยกจากกรณี</strong> · ผ่าน MFA แล้ว แต่ยังเปิดโฟลเดอร์การเงินไม่ได้ถ้าบทบาทไม่มีสิทธิ์</p>
</div>
<div data-teaching-focus="ethics-concept-4">
<h5 class="reading-example-title"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M5 10h14v11H5zM8 10V6a4 4 0 0 1 8 0v4m-4 5v2" stroke-linecap="round" stroke-linejoin="round"></path></svg> Confidentiality และ Privacy</h5>
<ul><li><strong>Confidentiality</strong> · เปิดเผยข้อมูลเฉพาะแก่ผู้มีสิทธิ์</li><li><strong>Privacy</strong> · การคุ้มครองและจัดการข้อมูลส่วนบุคคลตามวัตถุประสงค์ สิทธิของบุคคล และกฎหมายที่ใช้</li></ul>
<p><strong>ลองแยกจากกรณี</strong> · จำกัดคนอ่านไฟล์ HR คือ Confidentiality ส่วนการเก็บข้อมูลเท่าที่จำเป็นสัมพันธ์กับ Privacy</p>
</div>
<div data-teaching-focus="ethics-concept-5">
<h5 class="reading-example-title"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M3 12l5 5L21 4" stroke-linecap="round" stroke-linejoin="round"></path></svg> Integrity และ Availability</h5>
<ul><li><strong>Integrity</strong> · รักษาข้อมูลให้ถูกต้องและไม่ถูกแก้ไขหรือทำลายโดยมิชอบ</li><li><strong>Availability</strong> · ให้ผู้มีสิทธิ์เข้าถึงข้อมูลหรือบริการได้ตามเวลาที่ต้องใช้และข้อกำหนดบริการ</li></ul>
<p><strong>ลองแยกจากกรณี</strong> · ยอดเงินถูกแก้คือ Integrity เสียหาย ระบบเงินเดือนล่มจนเปิดใช้ไม่ได้คือ Availability</p>
</div>
<div data-teaching-focus="ethics-concept-6">
<h5 class="reading-example-title"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M3 15l12-12 6 6L9 21zM8 10l6 6m-4-8 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg> Hashing และ Encryption</h5>
<ul><li><strong>Hashing</strong> · คำนวณลายนิ้วมือแบบทางเดียวเพื่อตรวจความสมบูรณ์ เทียบกับค่าที่เชื่อถือได้ และอาจเดาข้อมูลต้นฉบับที่มีรูปแบบน้อยได้</li><li><strong>Encryption</strong> · แปลงให้อ่านไม่ได้เพื่อรักษาความลับและถอดคืนด้วยกุญแจที่เหมาะสม</li></ul>
<p><strong>ลองแยกจากกรณี</strong> · ตรวจ Hash ของไฟล์หลังดาวน์โหลด ส่วนการส่งไฟล์ลับใช้ Encryption เพื่อให้คนที่ได้รับสิทธิ์อ่านได้</p>
</div>
<div data-teaching-focus="ethics-concept-7">
<h5 class="reading-example-title"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M12 2l8 4v6c0 4-4 7-8 10-4-3-8-6-8-10V6zm-4 10 3 3 5-6" stroke-linecap="round" stroke-linejoin="round"></path></svg> Preventive และ Detective</h5>
<ul><li><strong>Preventive</strong> · สกัดไม่ให้การกระทำสำเร็จ เช่น Firewall drop, Door Lock หรือ MFA</li><li><strong>Detective</strong> · ค้นหาและแจ้งเหตุ เช่น IDS, Log Monitoring และ Motion Sensor</li></ul>
<p><strong>ลองแยกจากกรณี</strong> · Firewall อาจปฏิเสธแพ็กเก็ตและส่ง Log ให้ตรวจเหตุ มาตรการเดียวทำได้มากกว่าหนึ่งหน้าที่</p>
</div>
<div data-teaching-focus="ethics-concept-8">
<h5 class="reading-example-title"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M3 21l8-8a6 6 0 0 0 8-8l-3 4-4-1-1-4a6 6 0 0 0-4 7l-5 8z" stroke-linecap="round" stroke-linejoin="round"></path></svg> Corrective และ Recovery</h5>
<ul><li><strong>Corrective</strong> · ลดความเสียหายหรือแก้สาเหตุ เช่น กำจัดมัลแวร์หรืออุดช่องโหว่ที่พบ</li><li><strong>Recovery</strong> · กู้ข้อมูลและบริการ เช่น กู้จากสำเนาตาม DRP เพื่อเปิดใช้ใหม่</li></ul>
<p><strong>ลองแยกจากกรณี</strong> · กู้จากสำเนาชุดเดียวอาจทั้งแทนข้อมูลที่เสียและคืนบริการ ขึ้นกับผลที่คำถามเน้น</p>
</div>
<div data-teaching-focus="ethics-concept-9">
<h5 class="reading-example-title"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M12 3v17M5 20h14M3 7h18M5 7l-4 7h8zm14 0-4 7h8z" stroke-linecap="round" stroke-linejoin="round"></path></svg> Risk Transfer และ Risk Mitigation</h5>
<ul><li><strong>Risk Transfer</strong> · จัดสรรภาระหรือผลกระทบบางส่วนให้ฝ่ายอื่นตามเงื่อนไข โดยองค์กรยังมีความรับผิดชอบและความเสี่ยงที่เหลือ</li><li><strong>Risk Mitigation</strong> · ใช้มาตรการลดโอกาสเกิดหรือผลกระทบโดยตรง</li></ul>
<p><strong>ลองแยกจากกรณี</strong> · ประกันอาจรับภาระค่าเสียหายตามกรมธรรม์ ส่วนการติดตั้ง MFA ลดความเสี่ยงเข้าถึงบัญชี</p>
</div>
<div data-teaching-focus="ethics-concept-10">
<h5 class="reading-example-title"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M5 2h9l5 5v15H5zM14 2v5h5M8 12h8m-8 4h8" stroke-linecap="round" stroke-linejoin="round"></path></svg> Policy และ Procedure</h5>
<ul><li><strong>Policy</strong> · ทิศทางและความคาดหวังของผู้บริหารที่บอก WHAT และ WHY</li><li><strong>Procedure</strong> · วิธีลงมือทำเป็นลำดับที่บอก HOW</li></ul>
<p><strong>ลองแยกจากกรณี</strong> · นโยบายให้ปกป้องข้อมูลลูกค้า ขั้นตอนบอกว่าทีมต้องขออนุมัติและกู้ข้อมูลอย่างไร</p>
</div>
<div data-teaching-focus="ethics-concept-11">
<h5 class="reading-example-title"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M2 12q10-14 20 0-10 14-20 0zm7 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0" stroke-linecap="round" stroke-linejoin="round"></path></svg> Due Care และ Due Diligence</h5>
<ul><li><strong>Due Care</strong> · ลงมือปกป้องอย่างสมเหตุสมผล (DO)</li><li><strong>Due Diligence</strong> · สืบค้น ตรวจประเมิน ติดตาม และยืนยันผล (CHECK)</li></ul>
<p><strong>ลองแยกจากกรณี</strong> · สแกนหลัง Patch คือการตรวจ ส่วนการติดตั้ง Patch คือการลงมือ</p>
</div>
<div data-teaching-focus="ethics-concept-12">
<h5 class="reading-example-title"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M2 7l10-5 10 5-10 5zm0 5 10 5 10-5M2 17l10 5 10-5" stroke-linecap="round" stroke-linejoin="round"></path></svg> Zero Trust และ Defense in Depth</h5>
<ul><li><strong>Zero Trust</strong> · ตรวจตัวตน อุปกรณ์และบริบทตามนโยบาย โดยไม่เชื่อถืออัตโนมัติเพราะตำแหน่งที่ตั้ง</li><li><strong>Defense in Depth</strong> · ใช้หลายชั้นเสริมกันเพื่อลดผลหากชั้นหนึ่งล้มเหลว</li></ul>
<p><strong>ลองแยกจากกรณี</strong> · องค์กรตรวจอุปกรณ์ก่อนอนุญาตเข้าคลาวด์ พร้อมใช้การแบ่งเครือข่ายและป้องกันปลายทางร่วมกัน</p>
</div>
</div>

#### ทบทวนท้ายบทจากแปดสถานการณ์

แบบฝึกจากกรณีในบทเรียน อ่านโจทย์ภาษาอังกฤษ เลือกคำตอบเพื่อดูเหตุผลภาษาไทย คะแนนสะท้อนเฉพาะคำตอบครั้งแรกของการฝึกชุดนี้

<div data-reading-quiz="domain1-review" data-review-title="Domain 1 — Knowledge Review" data-teaching-focus="final-knowledge-review">
<div data-teaching-focus="ethics-review-question-1" data-review-question="payroll" data-review-correct="integrity">
<p lang="en" data-review-stem>An attacker changes salary amounts in the payroll database and no alert is generated. <strong>Which security property is most directly compromised by the changes?</strong></p>
<p lang="th" data-review-stem-th hidden>ผู้โจมตีเปลี่ยนแปลงตัวเลขเงินเดือนในฐานข้อมูลระบบจ่ายเงินเดือนโดยไม่มีการแจ้งเตือนใด ๆ เกิดขึ้น <strong>คุณสมบัติความปลอดภัยใดที่ถูกละเมิดโดยตรงมากที่สุดจากการเปลี่ยนแปลงดังกล่าว?</strong></p>
<ol type="A"><li data-review-option="availability" data-review-option-th="ความพร้อมใช้งาน">Availability</li><li data-review-option="confidentiality" data-review-option-th="การรักษาความลับ">Confidentiality</li><li data-review-option="integrity" data-review-option-th="ความถูกต้องครบถ้วนของข้อมูล">Integrity</li><li data-review-option="non-repudiation" data-review-option-th="การปฏิเสธความรับผิดไม่ได้">Non-repudiation</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Integrity</strong></p><p lang="th" data-review-explanation>ตัวเลขถูกแก้โดยไม่มีอำนาจ การไม่มี Alert เป็นเรื่องความสามารถในการตรวจพบ ส่วนผลตรงต่อ CIA คือความถูกต้องของข้อมูล</p></details>
</div>
<div data-teaching-focus="ethics-review-question-2" data-review-question="folder" data-review-correct="authorization">
<p lang="en" data-review-stem>An employee successfully authenticates with a password but receives an access-denied message when opening the finance folder. <strong>Which access-control decision explains the denial?</strong></p>
<p lang="th" data-review-stem-th hidden>พนักงานยืนยันตัวตนด้วยรหัสผ่านสำเร็จแล้ว แต่ได้รับข้อความปฏิเสธการเข้าถึงเมื่อพยายามเปิดโฟลเดอร์ฝ่ายการเงิน <strong>การตัดสินใจด้านการควบคุมการเข้าถึงข้อใดที่อธิบายการปฏิเสธนี้?</strong></p>
<ol type="A"><li data-review-option="authorization" data-review-option-th="การอนุญาตสิทธิ์">Authorization</li><li data-review-option="identification" data-review-option-th="การระบุตัวตน">Identification</li><li data-review-option="accounting" data-review-option-th="การบันทึกและตรวจสอบกิจกรรม">Accounting</li><li data-review-option="authentication" data-review-option-th="การยืนยันตัวตน">Authentication</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Authorization</strong></p><p lang="th" data-review-explanation>การยืนยันตัวตนผ่านแล้ว การเปิดโฟลเดอร์ขึ้นกับสิทธิ์ของพนักงาน</p></details>
</div>
<div data-teaching-focus="ethics-review-question-3" data-review-question="insurance" data-review-correct="transfer">
<p lang="en" data-review-stem>A company purchases a cyber insurance policy with THB 50 million coverage for a data breach. <strong>Which risk treatment does this illustrate?</strong></p>
<p lang="th" data-review-stem-th hidden>บริษัทซื้อกรมธรรม์ประกันภัยไซเบอร์วงเงินคุ้มครอง 50 ล้านบาทสำหรับกรณีข้อมูลรั่วไหล <strong>การดำเนินการนี้แสดงถึงแนวทางการจัดการความเสี่ยงแบบใด?</strong></p>
<ol type="A"><li data-review-option="acceptance" data-review-option-th="การยอมรับความเสี่ยง">Risk Acceptance</li><li data-review-option="mitigation" data-review-option-th="การลดความเสี่ยง">Risk Mitigation</li><li data-review-option="transfer" data-review-option-th="การโอนความเสี่ยง (การแบ่งปันความเสี่ยง)">Risk Transfer (Sharing)</li><li data-review-option="avoidance" data-review-option-th="การหลีกเลี่ยงความเสี่ยง">Risk Avoidance</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Risk Transfer (Sharing)</strong></p><p lang="th" data-review-explanation>กรมธรรม์จัดสรรภาระค่าเสียหายภายใต้เงื่อนไขให้บริษัทประกัน ส่วนที่เกินวงเงินหรือไม่ครอบคลุมยังต้องจัดการ</p></details>
</div>
<div data-teaching-focus="ethics-review-question-4" data-review-question="scan" data-review-correct="diligence">
<p lang="en" data-review-stem>A security officer uses an approved vulnerability scanner on all in-scope organizational servers to prepare a risk report. <strong>Which description best fits the scanning activity?</strong></p>
<p lang="th" data-review-stem-th hidden>เจ้าหน้าที่ความมั่นคงปลอดภัยใช้เครื่องมือสแกนช่องโหว่ที่ได้รับอนุมัติกับเซิร์ฟเวอร์ทั้งหมดในขอบเขตขององค์กรเพื่อจัดทำรายงานความเสี่ยง <strong>คำอธิบายข้อใดตรงกับกิจกรรมการสแกนนี้มากที่สุด?</strong></p>
<ol type="A"><li data-review-option="care" data-review-option-th="Due Care โดยลงมือแก้ไขระบบที่ได้รับผลกระทบ">Due Care by applying a fix to the affected systems</li><li data-review-option="diligence" data-review-option-th="Due Diligence โดยรวบรวมหลักฐานของช่องโหว่และความเสี่ยง">Due Diligence by collecting evidence of exposure</li><li data-review-option="verification" data-review-option-th="Due Diligence โดยยืนยันว่าการแก้ไขครั้งก่อนได้ผล">Due Diligence by confirming a previous fix worked</li><li data-review-option="mitigation" data-review-option-th="Due Care โดยปิดกั้นทราฟฟิกที่ส่งไปยังระบบที่ได้รับผลกระทบ">Due Care by blocking traffic to the affected systems</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Due Diligence by collecting evidence of exposure</strong></p><p lang="th" data-review-explanation>การค้นหาข้อเท็จจริงและประเมินเพื่อทำรายงานคือการตรวจสอบ (Due Diligence) และไม่ใช่การยืนยันผลการแก้ไขครั้งก่อน เพราะโจทย์เป็นการสแกนเพื่อจัดทำรายงานความเสี่ยง ไม่มีการแก้ไขก่อนหน้าให้ตรวจซ้ำ ส่วนการแก้ไขหรือปิดกั้นทราฟฟิกเป็นการลงมือ (Due Care)</p></details>
</div>
<div data-teaching-focus="ethics-review-question-5" data-review-question="patch" data-review-correct="care">
<p lang="en" data-review-stem>After a scan finds a critical weakness, a team promptly installs a security patch through its authorized change process. <strong>Which description fits the activity at the time of installation?</strong></p>
<p lang="th" data-review-stem-th hidden>หลังจากการสแกนพบจุดอ่อนระดับวิกฤต ทีมงานรีบติดตั้งแพตช์ความปลอดภัยผ่านกระบวนการเปลี่ยนแปลงที่ได้รับอนุมัติ <strong>คำอธิบายข้อใดตรงกับกิจกรรมในช่วงเวลาที่ทำการติดตั้ง?</strong></p>
<ol type="A"><li data-review-option="diligence" data-review-option-th="Due Diligence โดยสืบค้นช่องโหว่และความเสี่ยง">Due Diligence by investigating the exposure</li><li data-review-option="verification" data-review-option-th="Due Diligence โดยตรวจสอบผลลัพธ์ของการเปลี่ยนแปลง">Due Diligence by verifying the outcome of a change</li><li data-review-option="planning" data-review-option-th="Due Care โดยจัดวางมาตรการป้องกันชั่วคราว">Due Care by putting an interim safeguard in place</li><li data-review-option="care" data-review-option-th="Due Care โดยลงมือดำเนินการกับจุดอ่อนที่ตรวจพบ">Due Care by acting on the identified weakness</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Due Care by acting on the identified weakness</strong></p><p lang="th" data-review-explanation>โจทย์ถามการลงมืออุดช่องโหว่ (Due Care) ขั้นสแกนและตรวจซ้ำเป็นงานตรวจคนละช่วง และไม่ใช่มาตรการป้องกันชั่วคราว เพราะทีมติดตั้งแพตช์ที่แก้จุดอ่อนโดยตรง</p></details>
</div>
<div data-teaching-focus="ethics-review-question-6" data-review-question="ddos" data-review-correct="acceptance">
<p lang="en" data-review-stem>DDoS protection costs THB 1,000,000 per year. Estimated annualized loss expectancy (ALE) is THB 50,000. The authorized risk owner signs a decision to continue operating without the equipment and take responsibility for any remaining loss. <strong>Which risk treatment did the organization choose?</strong></p>
<p lang="th" data-review-stem-th hidden>ระบบป้องกัน DDoS มีค่าใช้จ่าย 1,000,000 บาทต่อปี ขณะที่ค่าคาดการณ์ความเสียหายต่อปี (ALE) อยู่ที่ 50,000 บาท ผู้รับผิดชอบความเสี่ยงที่มีอำนาจจึงลงนามตัดสินใจดำเนินงานต่อโดยไม่จัดซื้ออุปกรณ์และรับผิดชอบต่อความเสียหายที่อาจเหลืออยู่ <strong>องค์กรเลือกแนวทางการจัดการความเสี่ยงแบบใด?</strong></p>
<ol type="A"><li data-review-option="avoidance" data-review-option-th="การหลีกเลี่ยงความเสี่ยง">Risk Avoidance</li><li data-review-option="mitigation" data-review-option-th="การลดความเสี่ยง">Risk Mitigation</li><li data-review-option="transfer" data-review-option-th="การโอนความเสี่ยง">Risk Transfer</li><li data-review-option="acceptance" data-review-option-th="การยอมรับความเสี่ยง">Risk Acceptance</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Risk Acceptance</strong></p><p lang="th" data-review-explanation>หลักฐานชี้ขาดคือผู้บริหารที่มีอำนาจลงนามยอมรับความเสี่ยงที่เหลือ การที่ค่าป้องกันสูงกว่า ALE ไม่ได้บังคับให้ทุกองค์กรยอมรับ เพราะยังต้องดูความเสี่ยง ข้อกำหนด และผลกระทบอื่น</p></details>
</div>
<div data-teaching-focus="ethics-review-question-7" data-review-question="lan" data-review-correct="zero-trust">
<p lang="en" data-review-stem>Users on a wired LAN at headquarters still need MFA and a device-health check before reaching cloud services. <strong>Which access approach is most consistent with this policy?</strong></p>
<p lang="th" data-review-stem-th hidden>ผู้ใช้ที่เชื่อมต่อผ่านเครือข่าย LAN แบบมีสายภายในสำนักงานใหญ่ยังคงต้องผ่าน MFA และการตรวจสุขภาพอุปกรณ์ก่อนเข้าถึงบริการคลาวด์ <strong>แนวทางการเข้าถึงข้อใดที่สอดคล้องกับนโยบายนี้มากที่สุด?</strong></p>
<ol type="A"><li data-review-option="perimeter" data-review-option-th="ความเชื่อถือโดยปริยายตามตำแหน่งเครือข่าย">Implicit trust based on network location</li><li data-review-option="zero-trust" data-review-option-th="หลักการ Zero Trust">Zero Trust principles</li><li data-review-option="once" data-review-option-th="การตรวจสอบเพียงครั้งเดียวเมื่อเข้าสู่เครือข่ายครั้งแรก">One-time verification at initial network entry</li><li data-review-option="identity-only" data-review-option-th="การอนุญาตเข้าถึงโดยดูจากตัวตนผู้ใช้เพียงอย่างเดียว">Access based solely on user identity</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Zero Trust principles</strong></p><p lang="th" data-review-explanation>การตรวจ MFA และสภาพอุปกรณ์แม้อยู่ LAN ภายในสอดคล้องกับ Zero Trust เพราะตำแหน่งเครือข่ายอย่างเดียวไม่ให้ความเชื่อถือ แต่เงื่อนไขสองอย่างนี้ยังไม่ยืนยันว่าองค์กรติดตั้ง Zero Trust Architecture ครบทั้งระบบ</p></details>
</div>
<div data-teaching-focus="ethics-review-question-8" data-review-question="sign" data-review-correct="deterrent">
<p lang="en" data-review-stem>A large CCTV sign warns that a restricted area is recorded 24 hours a day and that trespassers may be prosecuted. <strong>Which function best describes the warning’s intended effect on potential trespassers?</strong></p>
<p lang="th" data-review-stem-th hidden>ป้ายแจ้งเตือน CCTV ขนาดใหญ่ระบุว่าพื้นที่หวงห้ามมีการบันทึกภาพตลอด 24 ชั่วโมงและผู้บุกรุกอาจถูกดำเนินคดีตามกฎหมาย <strong>หน้าที่ใดที่อธิบายผลที่ต้องการของคำเตือนต่อผู้ที่อาจบุกรุกได้ดีที่สุด?</strong></p>
<ol type="A"><li data-review-option="deterrent" data-review-option-th="เชิงป้องปราม">Deterrent</li><li data-review-option="preventive" data-review-option-th="เชิงป้องกัน">Preventive</li><li data-review-option="detective" data-review-option-th="เชิงตรวจจับ">Detective</li><li data-review-option="directive" data-review-option-th="เชิงชี้นำหรือกำหนดแนวทาง">Directive</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Deterrent</strong></p><p lang="th" data-review-explanation>ข้อความเกี่ยวกับการเฝ้าระวังและผลตามกฎหมายมุ่งทำให้ผู้บุกรุกลังเล จึงเป็น Deterrent ในกรณีนี้ การใช้ภาพ CCTV เพื่อค้นหาหรือสืบเหตุเป็น Detective ซึ่งเป็นหน้าที่ของการเฝ้าดู ไม่ใช่ตัวป้าย</p></details>
</div>
</div>

#### คำใบ้ก่อนสอบ

อ่านบริบทก่อนเลือกคำตอบ คำเดียวอาจหมายถึงหลายแนวคิดตามการกระทำและผลที่โจทย์ถาม เช่น SLA จะสัมพันธ์กับ Risk Transfer เมื่อข้อกำหนดจัดสรรภาระหรือผลกระทบจริง การมี SLA อย่างเดียวไม่ยืนยันว่าความเสี่ยงถูกโอน

<div data-teaching-focus="ethics-keyword-cheat-sheet" data-reading-keywords>
<div data-teaching-focus="keyword-group-1" data-keyword-category="shield" data-keyword-label="Security Principles">
<h5>หลักความปลอดภัย</h5>

| คำใบ้ในโจทย์ | แนวคิด |
|---|---|
| Unauthorized disclosure / Read without permission | **Confidentiality** · การรักษาความลับ |
| Unauthorized modification / Tampering / Data altered | **Integrity** · ความถูกต้องของข้อมูล |
| Downtime / Service disruption / Inaccessible system | **Availability** · ความพร้อมใช้งาน |
| Claim identity / Who are you? | **Identification** · การระบุตัวตน |
| Prove the claimed identity / Prove it | **Authentication** · การยืนยันตัวตน |
| Permissions / Allowed actions / Read vs Write | **Authorization** · การอนุญาตสิทธิ์ |
| Logs / Audit trails / Trace actions | **Accounting / Accountability** · การบันทึกและตรวจสอบความรับผิดชอบ |
| Evidence of transaction / Cannot deny sending | **Non-repudiation** · การปฏิเสธความรับผิดไม่ได้ |

</div>
<div data-teaching-focus="keyword-group-2" data-keyword-category="risk" data-keyword-label="Risk Management">
<h5>การจัดการความเสี่ยง</h5>

| คำใบ้ในโจทย์ | แนวคิด |
|---|---|
| Threat exploits weakness | **Vulnerability และผลต่อ Risk** · ช่องโหว่และความเสี่ยง |
| Cease risky activity / Stop service | **Risk Avoidance** · หลีกเลี่ยงความเสี่ยง |
| Install patches / Deploy MFA / Lower impact | **Risk Mitigation** · ลดความเสี่ยง |
| Purchase cyber insurance / Third-party SLA with actual allocation of liability | **Risk Transfer** · โอนความเสี่ยง |
| Formal executive sign-off / Cost exceeds benefit | **Risk Acceptance เมื่อผู้รับผิดชอบเลือกยอมรับ** · ยอมรับความเสี่ยง |
| Risk remaining after controls deployed | **Residual Risk** · ความเสี่ยงคงเหลือ |

</div>
<div data-teaching-focus="keyword-group-3" data-keyword-category="documents" data-keyword-label="Governance Documents">
<h5>เอกสารกำกับ</h5>

| คำใบ้ในโจทย์ | แนวคิด |
|---|---|
| High-level management direction (WHAT) | **Policy** · นโยบาย |
| Mandatory minimum specification (REQUIRED) | **Standard** · มาตรฐาน |
| Step-by-step technical instructions (HOW) | **Procedure** · ขั้นตอนปฏิบัติ |
| Advisory best practice recommendations (SHOULD) | **Guideline** · แนวทาง |

</div>
<div data-teaching-focus="keyword-group-4" data-keyword-category="ethics" data-keyword-label="Professional Ethics">
<h5>จริยธรรมวิชาชีพ</h5>

| คำใบ้ในโจทย์ | แนวคิด |
|---|---|
| Reasonable steps taken to protect (DO) | **Due Care** · ลงมือปกป้องอย่างสมเหตุสมผล |
| Investigate, assess, evaluate, verify (CHECK) | **Due Diligence** · ตรวจสอบอย่างรอบคอบ |
| Society / Act honorably / Principals / Profession | **ISC2 Code of Ethics · Four Canons** · ประมวลจริยธรรม |

</div>
<div data-teaching-focus="keyword-group-5" data-keyword-category="layers" data-keyword-label="Security Architecture">
<h5>สถาปัตยกรรมความปลอดภัย</h5>

| คำใบ้ในโจทย์ | แนวคิด |
|---|---|
| Verify every access regardless of location | **Zero Trust** · ไม่ให้ความเชื่อถือโดยปริยาย |
| Multiple layered safeguards / Redundant defenses | **Defense in Depth** · ป้องกันหลายชั้น |

</div>
</div>

</section>
