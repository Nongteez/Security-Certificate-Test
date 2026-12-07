<section class="reading-objective-section reading-structured-objective" id="obj-4-1">

## Objective 4.1: Understand Network Security

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>เครือข่ายคอมพิวเตอร์เป็นช่องทางหลักในการสื่อสารข้อมูล แต่ก็เป็นช่องทางหลักที่ผู้ไม่หวังดีใช้ในการโจมตีระบบ การทำความเข้าใจโครงสร้างและโพรโทคอลพื้นฐานจึงเป็นหัวใจสำคัญของความมั่นคงปลอดภัย:</p>

<section class="reading-structure-pilot">

<h3 id="topic-4-1-fundamentals-topologies">4.1.1 Network Fundamentals &amp; Topologies: พื้นฐานเครือข่ายและขอบเขต</h3>

**Computer Network (เครือข่ายคอมพิวเตอร์)** คือกลุ่มของอุปกรณ์คอมพิวเตอร์ (Nodes หรือ Hosts) สองเครื่องขึ้นไปที่เชื่อมต่อถึงกันผ่านสื่อกลางในการสื่อสาร (Transmission Media) ทั้งแบบใช้สาย (Wired เช่น สายทองแดง UTP, ใยแก้วนำแสง Fiber Optic) หรือไร้สาย (Wireless เช่น คลื่นวิทยุ Radio Frequencies) เพื่อวัตถุประสงค์ในการแลกเปลี่ยนข้อมูลและแบ่งปันทรัพยากรร่วมกัน

<h4 class="reading-concept-group-title">ขอบเขตทางภูมิศาสตร์ของระบบเครือข่าย (Network Scope):</h4>

<section class="reading-definition-unit">
<h5>LAN (Local Area Network):</h5>

เครือข่ายท้องถิ่นในขอบเขตจำกัด เช่น ภายในห้องทำงาน อาคารเดี่ยว หรือวิทยาเขตขนาดเล็ก มีความเร็วสูงและอัตราความผิดพลาดต่ำ

</section>

<section class="reading-definition-unit">
<h5>WAN (Wide Area Network):</h5>

เครือข่ายบริเวณกว้างที่เชื่อมต่อข้ามเมือง ประเทศ หรือข้ามทวีป โดยมีอินเทอร์เน็ต (Internet) เป็นตัวอย่างของ WAN ที่ใหญ่ที่สุดในโลก

</section>

<section class="reading-definition-unit">
<h5>WLAN (Wireless Local Area Network):</h5>

เครือข่ายท้องถิ่นแบบไร้สายตามมาตรฐาน IEEE 802.11 (Wi-Fi)

</section>

<section class="reading-definition-unit">
<h5>PAN (Personal Area Network):</h5>

เครือข่ายส่วนบุคคลระยะใกล้มาก (ประมาณ 10 เมตร) เช่น การเชื่อมต่อผ่าน Bluetooth ระหว่างสมาร์ตโฟนกับหูฟังไร้สาย

</section>

<section class="reading-definition-unit">
<h5>VPN (Virtual Private Network):</h5>

เครือข่ายเสมือนส่วนตัวที่สร้างช่องทางเข้ารหัสข้อมูล (Encrypted Tunnel) ผ่านเครือข่ายสาธารณะที่ไม่ปลอดภัยอย่างอินเทอร์เน็ต

</section>


<h4 class="reading-concept-group-title">การแบ่งขอบเขตการชนกันและการแพร่กระจายสัญญาณ (Collision &amp; Broadcast Domains):</h4>

<section class="reading-definition-unit">
<h5>Collision Domain (ขอบเขตการชนกันของสัญญาณ):</h5>

พื้นที่ทางตรรกะในเครือข่ายที่หากมีอุปกรณ์สองเครื่องส่งข้อมูลออกมาพร้อมกัน สัญญาณจะชนกัน (Collision) ทำให้อุปกรณ์อื่นต้องรอ อุปกรณ์อย่าง Hub สร้างเพียง 1 Collision Domain รวมกันทั้งหมด ในขณะที่ Switch แยกแต่ละพอร์ตออกเป็น 1 Collision Domain อิสระ

</section>

<section class="reading-definition-unit">
<h5>Broadcast Domain (ขอบเขตการแพร่สัญญาณ):</h5>

พื้นที่ในเครือข่ายที่เมื่ออุปกรณ์ส่งแพ็กเก็ตแบบ Broadcast (Ethernet ใช้ FF:FF:FF:FF:FF:FF; IPv4 subnet-directed broadcast มีบิตส่วน host เป็น 1 ทั้งหมด เช่น 192.168.1.255 สำหรับ 192.168.1.0/24 ต้องดู subnet mask ไม่ใช่ .255 เพียงอย่างเดียว) อุปกรณ์ทุกตัวในขอบเขตนั้นจะได้รับข้อมูล Hub และ Switch ปกติไม่สามารถกั้น Broadcast Domain ได้ มีเพียง **Router** หรือการแบ่ง **VLAN** เท่านั้นที่สามารถแบ่งแยก Broadcast Domain ออกจากกัน

</section>


<h4 class="reading-concept-group-title">ขอบเขตการเข้าถึงทางสถาปัตยกรรม:</h4>

<section class="reading-definition-unit">
<h5>Intranet:</h5>

เครือข่ายภายในองค์กรที่จำกัดให้เข้าถึงได้เฉพาะพนักงานขององค์กรเท่านั้น

</section>

<section class="reading-definition-unit">
<h5>Extranet:</h5>

เครือข่ายภายในที่เปิดให้คู่ค้า พันธมิตรทางธุรกิจ หรือลูกค้าที่ได้รับอนุญาตสามารถเข้าถึงได้บางส่วนผ่านการยืนยันตัวตนที่ปลอดภัย

</section>

<section class="reading-definition-unit">
<h5>Internet:</h5>

เครือข่ายสาธารณะทั่วโลกที่เชื่อมต่อเครือข่ายนับล้านเข้าด้วยกัน และไม่มีหน่วยงานใดหน่วยงานหนึ่งเป็นเจ้าของแต่เพียงผู้เดียว

</section>

</section>

<section class="reading-structure-pilot">

<h3 id="topic-4-1-osi-model">4.1.2 OSI 7-Layer Reference Model: แบบจำลองอ้างอิง 7 ชั้น</h3>

ในปี 1984 องค์การระหว่างประเทศว่าด้วยการมาตรฐาน (ISO) ได้กำหนดมาตรฐาน **OSI 7-Layer Reference Model (Open Systems Interconnection)** ขึ้น เพื่อเป็นกรอบแนวคิดเชิงตรรกะสำหรับการออกแบบและทำความเข้าใจกระบวนการสื่อสารระหว่างระบบคอมพิวเตอร์ที่หลากหลาย

หลักการจำลำดับชั้นของแบบจำลอง OSI จากชั้นล่างสุด (Layer 1) ไปสู่ชั้นบนสุด (Layer 7):
<span class="reading-math-formula">Please Do Not Throw Sausage Pizza Away (Layer 1 → Layer 7)</span>

รายละเอียดของแบบจำลองทั้ง 7 ชั้น:

<section class="reading-layer-unit">
<h4>Layer 7 — Application Layer (ชั้นการประยุกต์):</h4>

- ทำหน้าที่เป็นจุดเชื่อมต่อระหว่างผู้ใช้งานหรือโปรแกรมประยุกต์กับบริการเครือข่าย
- โพรโทคอลสำคัญ: HTTP, HTTPS, DNS, SSH, FTP, SFTP, SMTP, DHCP, Telnet
- หน่วยข้อมูล (PDU): Data / Messages

</section>

<section class="reading-layer-unit">
<h4>Layer 6 — Presentation Layer (ชั้นการนำเสนอข้อมูล):</h4>

- ทำหน้าที่จัดรูปแบบ แปลงรหัสข้อมูล (Data Formatting), การบีบอัดข้อมูล (Compression) และการเข้ารหัส/ถอดรหัสความปลอดภัย (Encryption / Decryption)
- มาตรฐานสำคัญ: TLS/SSL, ASCII, Unicode, JSON, XML, JPEG, MP4
- หน่วยข้อมูล (PDU): Data

</section>

<section class="reading-layer-unit">
<h4>Layer 5 — Session Layer (ชั้นเซสชัน):</h4>

- ทำหน้าที่สร้าง (Establish), บริหารจัดการ (Maintain) และยกเลิกการเชื่อมต่อเซสชัน (Terminate) ระหว่างสองแอปพลิเคชัน
- โพรโทคอลที่มักใช้เป็นตัวอย่าง: RPC (Remote Procedure Call), NetBIOS
- Session Layer เป็นแนวคิดการสร้าง บริหาร และยุติเซสชันระหว่างแอปพลิเคชัน ส่วน sockets เป็น API/นามธรรมของจุดปลายการสื่อสารที่แอปใช้เรียกบริการเครือข่าย ไม่ใช่โพรโทคอลประจำ Session Layer
- หน่วยข้อมูล (PDU): Data

</section>

<section class="reading-layer-unit">
<h4>Layer 4 — Transport Layer (ชั้นการขนส่งข้อมูล):</h4>

- ทำหน้าที่ส่งข้อมูลแบบจุดต่อจุดระหว่างโฮสต์ (Host-to-Host End-to-End Communication), ควบคุมการไหลของข้อมูล (Flow Control), ตรวจจับข้อผิดพลาด และกำหนดหมายเลขพอร์ต (Port Numbers)
- โพรโทคอลสำคัญ: TCP (เน้นความน่าเชื่อถือ ตรวจสอบข้อมูล) และ UDP (เน้นความรวดเร็ว ไม่มีการจับมือ)
- หน่วยข้อมูล (PDU): **Segment** (สำหรับ TCP) หรือ **Datagram** (สำหรับ UDP)

</section>

<section class="reading-layer-unit">
<h4>Layer 3 — Network Layer (ชั้นเครือข่าย):</h4>

- ทำหน้าที่กำหนดหมายเลขที่อยู่เชิงตรรกะ (Logical IP Addressing) และเลือกเส้นทางการส่งข้อมูลข้ามเครือข่าย (Routing)
- โพรโทคอลและอุปกรณ์: IPv4, IPv6, ICMP, IPsec, Routers, Layer 3 Switches
- หน่วยข้อมูล (PDU): **Packet**

</section>

<section class="reading-layer-unit">
<h4>Layer 2 — Data Link Layer (ชั้นเชื่อมโยงข้อมูล):</h4>

- ทำหน้าที่ควบคุมการเข้าถึงสื่อกลาง (Media Access Control: MAC), กำหนดหมายเลขที่อยู่ทางกายภาพ (Physical MAC Address), ตรวจจับข้อผิดพลาดในระดับเฟรม
- โพรโทคอลและอุปกรณ์: Ethernet (IEEE 802.3), Wi-Fi (IEEE 802.11), Switches, Bridges, Network Interface Cards (NIC)
- แบ่งออกเป็น 2 ชั้นย่อย: LLC (Logical Link Control) และ MAC (Media Access Control)
- หน่วยข้อมูล (PDU): **Frame**

</section>

<section class="reading-layer-unit">
<h4>Layer 1 — Physical Layer (ชั้นกายภาพ):</h4>

- ทำหน้าที่แปลงข้อมูลดิจิทัลให้เป็นสัญญาณทางกายภาพ (ไฟฟ้า, แสง, คลื่นวิทยุ) เพื่อส่งผ่านตัวกลาง
- อุปกรณ์และสื่อกลาง: สายทองแดง UTP (RJ45), ใยแก้วนำแสง (Fiber Optic), Hubs, Repeaters, เสาสัญญาณไร้สาย
- หน่วยข้อมูล (PDU): **Bits** (0 และ 1)

<figure class="reading-figure" style="max-width: 680px; margin: 18px auto;">
  <div class="reading-figure-img-wrap" style="aspect-ratio: 16/9; max-height: 320px;">
    <img src="assets/images/reading/fiber-optic-connectors.jpg" alt="LC and SC Fiber Optic Connectors showing ceramic ferrule and optical fiber core" class="reading-figure-img" width="1002" height="969" loading="lazy">
  </div>
  <figcaption class="reading-figcaption">
    <span class="reading-figure-badge badge-physical">Physical Layer Media · Fiber Optic vs. Copper</span>
    <strong>สื่อนำสัญญาณใยแก้วนำแสง (LC &amp; SC Fiber Optic Connectors):</strong> สายไฟเบอร์ออปติกส่งข้อมูลด้วยคลื่นแสง (Photons) ผ่านแกนแก้วหรือพลาสติกบริสุทธิ์ ทำให้มีจุดเด่นสำคัญสำหรับข้อสอบ: <em>ทนทานต่อสัญญาณรบกวนแม่เหล็กไฟฟ้า (Electromagnetic Interference - EMI) และสัญญาณคลื่นวิทยุ (RFI) 100%</em> อีกทั้งยังดักรับข้อมูล (Wiretapping / Eavesdropping) ได้ยากกว่าสายทองแดง UTP มาก
    <span class="reading-figure-attr">ภาพ: Poil / Wikimedia Commons / CC BY-SA 3.0</span>
  </figcaption>
</figure>

</section>

<h4 class="reading-concept-group-title">กระบวนการห่อหุ้มและการแกะข้อมูล (Encapsulation &amp; Decapsulation):</h4>

- **Encapsulation (จากบนลงล่าง):** เมื่อส่งข้อมูล ข้อมูลดิบจากแอปพลิเคชัน (Data) จะถูกเติมส่วนหัว (Header) ในแต่ละชั้น: Data → Segments (เติม TCP/UDP Header ที่มี Port) → Packets (เติม IP Header ที่มี Source/Dest IP) → Frames (เติม MAC Header และ FCS Trailer) → Bits (แปลงเป็นสัญญาณไฟฟ้าส่งออกไป)
- **Decapsulation (จากล่างขึ้นบน):** เมื่อฝั่งรับได้รับสัญญาณ จะทำการถอดส่วนหัวออกทีละชั้นย้อนกลับขึ้นไปจนถึงระดับแอปพลิเคชัน

</section>

<h3 id="topic-4-1-tcp-ip-mapping">4.1.3 TCP/IP 4-Layer Architecture Mapping: แบบจำลอง TCP/IP ในทางปฏิบัติ</h3>

ในขณะที่แบบจำลอง OSI ถูกสร้างขึ้นเพื่อเป็นมาตรฐานอ้างอิงทางทฤษฎี เครือข่ายอินเทอร์เน็ตที่ใช้งานจริงทั่วโลกนั้นสร้างขึ้นบนสถาปัตยกรรมของกระทรวงกลาโหมสหรัฐฯ (DoD / DARPA) เรียกว่า **TCP/IP Model (Internet Protocol Suite)** ซึ่งยุบรวมชั้นสื่อสารเหลือเพียง 4 ชั้นหลัก

<div class="reading-semantic-diagram" data-diagram="osiVsTcpIpModel"></div>

<h4 class="reading-concept-group-title">ตารางเปรียบเทียบความสัมพันธ์ระหว่างแบบจำลอง OSI และ TCP/IP:</h4>

| <div class="reading-bilingual-term"><span class="reading-term-en">**OSI 7-Layer Model**</span><span class="reading-term-th">(แบบจำลองทางทฤษฎี)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**TCP/IP 4-Layer Model**</span><span class="reading-term-th">(สถาปัตยกรรมใช้งานจริง)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Data Unit (PDU)**</span><span class="reading-term-th">(หน่วยข้อมูล)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Key Protocols**</span><span class="reading-term-th">(โพรโทคอลหลัก)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Hardware &amp; Security Controls**</span><span class="reading-term-th">(อุปกรณ์และมาตรการ)</span></div> |
| :--- | :--- | :--- | :--- | :--- |
| **Layer 7: Application**<br>**Layer 6: Presentation**<br>**Layer 5: Session** | **Application Layer (L4)** | Data / Messages | HTTP, HTTPS, DNS, SSH, FTP, SMTP, DHCP | Application Proxy, Next-Gen Firewall (NGFW), Web Application Firewall (WAF) |
| **Layer 4: Transport** | **Transport Layer (L3)** | Segment / Datagram | TCP, UDP | Stateful Inspection Firewall, Port Numbers / Sockets |
| **Layer 3: Network** | **Internet Layer (L2)** | Packet | IPv4, IPv6, ICMP, IPsec | Routers, Layer 3 Switches, Packet-Filtering Firewall |
| **Layer 2: Data Link**<br>**Layer 1: Physical** | **Network Access / Link Layer (L1)** | Frame / Bits | Ethernet, 802.11 Wi-Fi, ARP, MAC, สื่อทางกายภาพ | Layer 2 Switches, WAPs, Network Interface Cards (NICs), Hubs, สายสัญญาณ |

ในแบบจำลอง TCP/IP 4 ชั้นนี้ ARP อยู่ในชั้น Link / Network Access ทำหน้าที่หา Link-layer address ของปลายทางหรือ next hop บนลิงก์ IPv4 เดียวกัน
<h3 id="topic-4-1-ipv4-cidr-nat">4.1.4 IPv4 Addressing, Subnetting, Classes &amp; NAT: ระบบหมายเลขไอพีเวอร์ชัน 4</h3>

<h4 class="reading-concept-group-title">IPv4 (Internet Protocol version 4)</h4>

เป็นระบบระบุตำแหน่งเชิงตรรกะขนาด 32 บิต แบ่งออกเป็น 4 ส่วนย่อยเรียกว่า อ็อกเท็ต (Octets) โดยแต่ละอ็อกเท็ตมีขนาด 8 บิต เขียนคั่นด้วยจุดในรูปแบบตัวเลขฐานสิบ (Dotted-Decimal Notation เช่น 192.168.1.1) ทำให้มีหมายเลขไอพีทั้งหมด 2<sup>32</sup> หรือประมาณ 4.3 พันล้านหมายเลข

<h4 class="reading-concept-group-title">โครงสร้างของหมายเลขไอพีแบ่งออกเป็น 2 ส่วนหลักเสมอ:</h4>
<section class="reading-concept-unit">
<h5>Network ID:</h5>

ระบุว่าอุปกรณ์อยู่ในเครือข่ายย่อย (Subnet) ใด

</section>

<section class="reading-concept-unit">
<h5>Host ID:</h5>

ระบุตัวตนเฉพาะของเครื่องอุปกรณ์ภายในเครือข่ายย่อยนั้น

</section>

<h4 class="reading-concept-group-title">การจัดหมวดหมู่ไอพีแบบคลาส (Classful Addressing):</h4>
<section class="reading-concept-unit">
<h5>Class A:</h5>

1.0.0.0 – 126.255.255.255 (Default Subnet Mask: 255.0.0.0 หรือ /8) — สำหรับองค์กรขนาดใหญ่มาก

</section>

<section class="reading-concept-unit">
<h5>Class B:</h5>

128.0.0.0 – 191.255.255.255 (Default Subnet Mask: 255.255.0.0 หรือ /16) — สำหรับองค์กรขนาดกลาง

</section>

<section class="reading-concept-unit">
<h5>Class C:</h5>

192.0.0.0 – 223.255.255.255 (Default Subnet Mask: 255.255.255.0 หรือ /24) — สำหรับเครือข่ายขนาดเล็ก

</section>

<section class="reading-concept-unit">
<h5>Class D:</h5>

224.0.0.0 – 239.255.255.255 — สงวนไว้สำหรับการส่งข้อมูลแบบกลุ่มเฉพาะ (Multicast)

</section>

<section class="reading-concept-unit">
<h5>Class E:</h5>

240.0.0.0 – 255.255.255.255 — สงวนไว้สำหรับการทดลองและการวิจัย (Experimental)

</section>

- *หมายเหตุ:* ช่วง 127.0.0.0/8 ถูกสงวนไว้สำหรับการทดสอบย้อนกลับภายในเครื่อง (Loopback Testing) โดยมี 127.0.0.1 หมายถึง Localhost

<h4 class="reading-concept-group-title">ช่วงหมายเลขไอพีส่วนตัวตามมาตรฐาน RFC 1918 (Private IP Addresses):</h4>
หมายเลขเหล่านี้ไม่สามารถนำไปใช้งานหรือจัดเส้นทางบนอินเทอร์เน็ตสาธารณะได้โดยตรง และสงวนไว้ใช้งานภายในองค์กร:
<section class="reading-concept-unit">
<h5>Class A Private:</h5>

10.0.0.0 – 10.255.255.255 (ช่วง 10.0.0.0/8)

</section>

<section class="reading-concept-unit">
<h5>Class B Private:</h5>

172.16.0.0 – 172.31.255.255 (ช่วง 172.16.0.0/12)

</section>

<section class="reading-concept-unit">
<h5>Class C Private:</h5>

192.168.0.0 – 192.168.255.255 (ช่วง 192.168.0.0/16)

</section>

<h4 class="reading-concept-group-title">IPv4 Link-local / APIPA — แยกจาก RFC 1918:</h4>

สงวนบล็อก 169.254.0.0/16 สำหรับสื่อสารบนลิงก์เดียวกัน การเลือกที่อยู่อัตโนมัติตาม RFC 3927 ใช้ 169.254.1.0–169.254.254.255 โดยไม่ใช้ /24 แรกและสุดท้าย และเราเตอร์ไม่ส่งต่อทราฟฟิกนี้ออกนอกลิงก์ APIPA อาจถูกใช้เมื่อไม่สามารถรับที่อยู่จาก DHCP Server ได้

<h4 class="reading-concept-group-title">CIDR (Classless Inter-Domain Routing):</h4>
เพื่อแก้ปัญหาการสูญเสียหมายเลขไอพีในระบบคลาส จึงมีการใช้เครื่องหมายทับระบุจำนวนบิตของเน็ตเวิร์ก (Slash Notation) เช่น /24 หมายถึงมี Subnet Mask เป็น 255.255.255.0 มีบิตของโฮสต์เหลือ 8 บิต รองรับหมายเลขไอพีได้ 2<sup>8</sup> = 256 หมายเลข (ใช้งานได้จริง 254 โฮสต์ เนื่องจากหัก Network Address และ Broadcast Address ออกไป)

<h4 class="reading-concept-group-title">NAT (Network Address Translation):</h4>
กระบวนการแปลงหมายเลข Private IP ของอุปกรณ์ภายในเครือข่ายให้เป็น Public IP เพียงหนึ่งหรือสองหมายเลขเมื่อส่งข้อมูลออกสู่อินเทอร์เน็ต โดยรูปแบบที่นิยมที่สุดคือ **PAT (Port Address Translation หรือ NAT Overload)** ซึ่งใช้พอร์ตในการแยกแยะทราฟฟิกของแต่ละเครื่อง

<div class="reading-callout tip">
  <div class="reading-callout-header">
    <svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
    <span>จุดสังเกตสำหรับห้องสอบ: NAT ไม่ใช่ระบบเข้ารหัส</span>
  </div>
  <p>แม้ว่า NAT จะช่วยซ่อนโครงสร้างหมายเลขไอพีภายในองค์กร (Topology Hiding) แต่ <strong>NAT ไม่ใช่ระบบรักษาความปลอดภัย ไม่ใช่ระบบเข้ารหัสข้อมูล และไม่สามารถทดแทนไฟร์วอลล์ได้</strong> ข้อมูลที่ส่งผ่าน NAT ยังคงเดินทางในรูปแบบ Plaintext เว้นแต่จะมีการเข้ารหัสด้วย TLS หรือ IPsec เสริม</p>
</div>
<h3 id="topic-4-1-ipv6-architecture">4.1.5 IPv6 Architecture, SLAAC &amp; Dual-Stack: การขยายขีดความสามารถสู่ IPv6</h3>

เนื่องจากหมายเลข IPv4 มีจำกัดและหมดลงแล้ว จึงมีการพัฒนา **IPv6 (Internet Protocol version 6)** ขึ้นมา โดยมีขนาดความยาวถึง **128 บิต** เขียนแทนด้วยเลขฐานสิบหก (Hexadecimal) แบ่งเป็น 8 กลุ่ม กลุ่มละ 16 บิต คั่นด้วยเครื่องหมายโคลอน (Colon เช่น `2001:0db8:85a3:0000:0000:8a2e:0370:7334`)

<h4 class="reading-concept-group-title">คุณลักษณะเด่นของ IPv6:</h4>
- **มหาศาล:** มีหมายเลขรองรับถึง 2<sup>128</sup> หรือราว 3.4 &times; 10<sup>38</sup> หมายเลข ทำให้ทุกอุปกรณ์บนโลกสามารถมี Public IP ได้โดยไม่ต้องพึ่งพา NAT
- **การใช้ IPsec (IP Security):** IPv6 ใช้ IPsec ได้เมื่อรองรับและกำหนดค่าการใช้งานอย่างเหมาะสม แต่ที่อยู่ IPv6 เพียงอย่างเดียวไม่ได้เข้ารหัสหรือยืนยันความถูกต้องของทราฟฟิก / IPv6 can use properly supported and configured IPsec; IPv6 addressing alone does not encrypt or authenticate traffic.
- **ยกเลิก Broadcast:** แทนที่ด้วย **Multicast** (ส่งถึงกลุ่มเฉพาะ) และ **Anycast** (ส่งไปยังเครื่องที่ใกล้ที่สุดในกลุ่ม) ช่วยลดสัญญาณรบกวนในเครือข่ายได้อย่างมหาศาล
- **SLAAC (Stateless Address Autoconfiguration):** SLAAC สร้างที่อยู่ IPv6 โดยใช้ prefix ที่เราเตอร์ประกาศร่วมกับ Interface Identifier (IID) ของอินเทอร์เฟซ วิธีสร้าง IID ไม่จำเป็นต้องใช้ MAC Address; EUI-64 ที่อาศัย MAC เป็นเพียงวิธีหนึ่งในอดีต

<h4 class="reading-concept-group-title">กลยุทธ์การเปลี่ยนผ่านจาก IPv4 สู่ IPv6 (Transition Strategies):</h4>
<section class="reading-concept-unit">
<h5>Dual-Stack:</h5>

อุปกรณ์และเราเตอร์เปิดใช้งานโพรโทคอล IPv4 และ IPv6 ควบคู่กันไปพร้อมกันในระดับการ์ดเครือข่ายและระบบปฏิบัติการ เป็นแนวทางที่แนะนำที่สุด

</section>

<section class="reading-concept-unit">
<h5>Tunneling:</h5>

การนำแพ็กเก็ต IPv6 มาห่อหุ้มไว้ในแพ็กเก็ต IPv4 เพื่อส่งผ่านเครือข่ายที่ยังรองรับเพียง IPv4 เช่น 6to4 หรือ Teredo

</section>

<section class="reading-concept-unit">
<h5>Translation (NAT64 / DNS64):</h5>

การแปลงแพ็กเก็ตข้ามไปมาระหว่างอุปกรณ์ที่เป็น IPv6 ล้วนกับบริการที่เป็น IPv4 ล้วน

</section>
<h3 id="topic-4-1-tcp-vs-udp">4.1.6 Transport Layer Protocols (TCP vs. UDP): โพรโทคอลในระดับการขนส่ง</h3>

ในระดับ Transport Layer มี 2 โพรโทคอลหลักที่ทำหน้าที่แตกต่างกันอย่างสิ้นเชิง:

<section class="reading-concept-unit">
<h4>TCP (Transmission Control Protocol):</h4>

- **Connection-Oriented:** ต้องสร้างการเชื่อมต่อก่อนเริ่มส่งข้อมูลเสมอ ผ่านกระบวนการจับมือ 3 ขั้นตอน (**3-Way Handshake: SYN → SYN-ACK → ACK**)
- **Reliable Delivery:** ให้บริการข้อมูลไบต์แบบเรียงลำดับและเชื่อถือได้ ด้วยลำดับหมายเลขและการส่งซ้ำ แต่การเชื่อมต่ออาจล้มเหลว ความเชื่อถือได้ของ TCP ไม่ได้รับรองว่าธุรกรรมในแอปสำเร็จ หรือให้ความลับและการตรวจความถูกต้องเชิงคริปโต / TCP provides a reliable, in-order byte stream with sequencing and retransmission, but connections can fail. Transport reliability alone does not provide cryptographic protection or confirm application transaction completion.
- **Flow &amp; Congestion Control:** มีกลไกปรับความเร็วในการส่งข้อมูลเพื่อป้องกันไม่ให้ฝั่งรับล้น (Sliding Window)
- มักใช้กับงานที่ต้องการข้อมูลเรียงลำดับและการส่งซ้ำ เช่น Web Browsing (HTTP/HTTPS), File Transfer (FTP/SFTP), Remote Terminal (SSH), อีเมล (SMTP/IMAP) / Common uses needing ordered delivery and retransmission.

</section>

<section class="reading-concept-unit">
<h4>UDP (User Datagram Protocol):</h4>

- **Connectionless:** ไม่มีการสร้างการเชื่อมต่อล่วงหน้า ไม่มีการจับมือ (No Handshake) สามารถส่งข้อมูลออกไปได้ทันที
- **Unreliable / Best-Effort:** ไม่รับประกันว่าข้อมูลจะถึงปลายทางหรือไม่ ไม่มีการเรียงลำดับใหม่ และไม่มีการส่งซ้ำ
- **Low Overhead:** UDP มี Header 8 ไบต์ เทียบกับ TCP อย่างน้อย 20 ไบต์ แต่ไม่ได้รับประกันว่าจะเร็วกว่า; ความเร็วและความหน่วงขึ้นกับเครือข่ายและแอป / UDP has an 8-byte header versus TCP’s minimum 20 bytes; actual speed and latency depend on the network and application.
- เหมาะสำหรับงานที่ต้องการความเร็วแบบเรียลไทม์ และยอมรับการสูญเสียข้อมูลบางส่วนได้: Video/Audio Streaming, การโทรผ่านอินเทอร์เน็ต (VoIP), เกมออนไลน์, บริการค้นหาชื่อโดเมน (DNS Queries), การแจกไอพี (DHCP), และการตรวจสอบสถานะ (SNMP)

</section>

<h4 class="reading-concept-group-title">ตารางเปรียบเทียบเชิงลึก TCP vs. UDP:</h4>

| <div class="reading-bilingual-term"><span class="reading-term-en">**Feature**</span><span class="reading-term-th">(คุณลักษณะ)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**TCP**</span><span class="reading-term-th">(Transmission Control Protocol)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**UDP**</span><span class="reading-term-th">(User Datagram Protocol)</span></div> |
| :--- | :--- | :--- |
| **Connection State** | Connection-Oriented (ต้องเชื่อมต่อก่อน) | Connectionless (ส่งข้อมูลได้ทันที) |
| **Handshake** | 3-Way Handshake (SYN, SYN-ACK, ACK) | ไม่มีกระบวนการ Handshake |
| **Data Reliability** | ข้อมูลไบต์เรียงลำดับและส่งซ้ำ แต่การเชื่อมต่ออาจล้มเหลว (Reliable ordered stream; connection failure possible) | Best-Effort; UDP เองไม่รับประกันลำดับหรือส่งซ้ำ (No built-in ordering/retransmission) |
| **Header Size** | 20–60 Bytes (ซับซ้อน มีการควบคุม) | 8 Bytes คงที่ (เรียบง่าย น้ำหนักเบา) |
| **Speed &amp; Latency** | มีภาระจากกลไกความเชื่อถือได้; ผลจริงขึ้นกับสภาพใช้งาน (Context-dependent) | มีภาระพื้นฐานน้อยกว่า แต่ไม่รับประกันความเร็วหรือความหน่วง (No universal speed/latency guarantee) |
| **Typical Use Cases** | เว็บ, อีเมล, การโอนย้ายไฟล์, ฐานข้อมูล | วิดีโอสตรีมมิง, VoIP, DNS, DHCP, เกมออนไลน์ |

<div class="reading-semantic-diagram" data-diagram="tcpHandshakeVsUdp"></div>

<div class="reading-example-box">
  <div class="reading-example-title">สถานการณ์ตัวอย่างในโลกจริง (Realistic Operational Scenario): การเลือกระหว่าง TCP และ UDP — ธุรกรรมธนาคารเทียบกับการประชุมวิดีโอสด</div>
  <div class="reading-example-step"><strong>1. สถานการณ์เริ่มต้น (Initial Situation):</strong> ฝ่ายสถาปัตยกรรมระบบของธนาคารกำลังพัฒนา 2 แอปพลิเคชัน: (1) บริการโอนเงินผ่านระบบโมบายแบงก์กิ้ง และ (2) ระบบ Video Conference สำหรับการประชุมผู้บริหารแบบเรียลไทม์</div>
  <div class="reading-example-step"><strong>2. การเลือกใช้ TCP สำหรับระบบการเงิน (Reliability First):</strong>
    <ul>
      <li>ระบบโอนเงินต้องการความถูกต้องครบถ้วนของข้อมูล 100% หากข้อมูลสูญหายแม้แต่ไบต์เดียวอาจทำให้ยอดเงินผิดพลาด</li>
      <li>แอปพลิเคชันเลือกใช้ <strong>TCP (พอร์ต 443 HTTPS)</strong> ซึ่งสร้างการเชื่อมต่อผ่าน <strong>3-Way Handshake (SYN &rarr; SYN-ACK &rarr; ACK)</strong></li>
      <li>หากเครือข่ายมีสัญญาณรบกวนและแพ็กเก็ตตกหล่น กลไก Sequence Number และ Acknowledgment ของ TCP จะส่งแพ็กเก็ตที่หายไปซ้ำ (Retransmission) จนกว่าจะได้รับครบถ้วน</li>
    </ul>
  </div>
  <div class="reading-example-step"><strong>3. การเลือกใช้ UDP สำหรับการประชุมสด (Speed &amp; Low Latency First):</strong>
    <ul>
      <li>ระบบ Video Conference ต้องการความหน่วงต่ำที่สุด (Ultra-low Latency) เพื่อให้ภาพและเสียงตรงกับเวลาจริงแบบไม่กระตุก</li>
      <li>แอปพลิเคชันเลือกใช้ <strong>UDP</strong> ซึ่งเป็น <strong>Connectionless</strong> ไม่ต้องเสียเวลาทำ Handshake ก่อนส่งข้อมูล และไม่มี Header ขนาดใหญ่</li>
      <li>หากมีแพ็กเก็ตภาพหรือเสียงหล่นหายไปในบางมิลลิวินาที ระบบจะข้ามไปประมวลผลเฟรมถัดไปทันทีโดยไม่ขอให้ส่งซ้ำ เพราะการนำเสียงย้อนหลังที่ตกหล่นมาเล่นซ้ำจะทำให้เสียงทับซ้อนและพูดคุยไม่รู้เรื่อง</li>
    </ul>
  </div>
  <div class="reading-example-takeaway">บทเรียนสำคัญ (Key Takeaway): TCP มุ่งเน้นความน่าเชื่อถือ ความครบถ้วนของข้อมูล และการจัดเรียงลำดับ (Connection-oriented, 3-Way Handshake, Retransmission) เหมาะกับการเงิน เว็บ และฐานข้อมูล ส่วน UDP มุ่งเน้นความเร็ว ความหน่วงต่ำ และความเรียบง่าย (Connectionless, Best-effort, No retransmission) เหมาะกับสตรีมมิงมัลติมีเดีย VoIP และ DNS</div>
</div>

<h3 id="topic-4-1-ports-multiplexing">4.1.7 Network Ports, Multiplexing &amp; Core Services: พอร์ตและการระบุบริการ</h3>

**Port Number (หมายเลขพอร์ต)** คือตัวเลขขนาด 16 บิต (มีค่าตั้งแต่ 0 ถึง 65,535) ที่ใช้ระบุกระบวนการทำงานหรือบริการแอปพลิเคชันเฉพาะเจาะจงบนระบบปฏิบัติการ

<h4 class="reading-concept-group-title">แนวคิดของ Socket (ซ็อกเก็ต):</h4>
การจับคู่ระหว่าง `IP Address + Port Number` (เช่น `192.168.1.50:443`) ทำให้คอมพิวเตอร์เครื่องเดียวสามารถเปิดใช้งานหลายโปรแกรมพร้อมกันได้ผ่านการส่งสัญญาณสลับแบบ **Multiplexing**

<h4 class="reading-concept-group-title">การแบ่งช่วงของหมายเลขพอร์ต (IANA Classification):</h4>
<section class="reading-concept-unit">
<h5>Well-Known Ports (0 – 1,023):</h5>

สงวนไว้สำหรับบริการหลักของระบบและโพรโทคอลมาตรฐานสากล

</section>

<section class="reading-concept-unit">
<h5>Registered Ports (1,024 – 49,151):</h5>

พอร์ตที่บริษัทหรือผู้พัฒนาซอฟต์แวร์สามารถลงทะเบียนใช้งานเฉพาะ

</section>

<section class="reading-concept-unit">
<h5>Dynamic / Private / Ephemeral Ports (49,152 – 65,535):</h5>

พอร์ตชั่วคราวที่ระบบปฏิบัติการกำหนดให้กับฝั่งเครื่องลูกข่าย (Client) เมื่อส่งคำขอออกไป

</section>

<h4 class="reading-concept-group-title">ตารางหมายเลขพอร์ตสำคัญที่พบบ่อยในข้อสอบ ISC2 CC:</h4>

| <div class="reading-bilingual-term"><span class="reading-term-en">**Port Number**</span><span class="reading-term-th">(หมายเลขพอร์ต)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Protocol Name**</span><span class="reading-term-th">(ชื่อโพรโทคอล)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Transport**</span><span class="reading-term-th">(ระดับการขนส่ง)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Security Evaluation**</span><span class="reading-term-th">(ความปลอดภัยและการใช้งาน)</span></div> |
| :--- | :--- | :--- | :--- |
| **20 / 21** | FTP (File Transfer Protocol) | TCP | **Insecure** ส่งข้อมูลและรหัสผ่านเป็นข้อความธรรมดา (Plaintext) |
| **22** | SSH / SFTP | TCP | **Secure** เข้ารหัสข้อมูลทั้งหมด ใช้แทน Telnet และ FTP |
| **23** | Telnet | TCP | **Insecure** ข้อความธรรมดา ห้ามใช้งานในเครือข่ายปัจจุบัน |
| **25** | SMTP (Simple Mail Transfer) | TCP | รับส่งอีเมลระหว่างเซิร์ฟเวอร์ โดยเริ่มต้นเป็น Plaintext |
| **53** | DNS (Domain Name System) | UDP / TCP | แปลงชื่อโฮสต์เป็นไอพี (UDP สำหรับคำขอทั่วไป, TCP สำหรับ Zone Transfer) |
| **67 / 68** | DHCP (Dynamic Host Config) | UDP | เซิร์ฟเวอร์ (67) และเครื่องลูกข่าย (68) ในการขอรับไอพีอัตโนมัติ |
| **80** | HTTP (Hypertext Transfer) | TCP | **Insecure** เว็บไซต์ที่ไม่มีการเข้ารหัสข้อมูล |
| **110** | POP3 (Post Office Protocol 3) | TCP | **Insecure** ดาวน์โหลดอีเมลลงเครื่องลูกข่าย |
| **143** | IMAP (Internet Message Access) | TCP | **Insecure** ซิงค์อีเมลบนเซิร์ฟเวอร์ |
| **443** | HTTPS (HTTP Secure) | TCP | **Secure** เว็บไซต์ที่มีการเข้ารหัสผ่าน TLS/SSL |
| **990** | FTPS (FTP over TLS) | TCP | **Secure** การส่งไฟล์ FTP ภายใต้การเข้ารหัส TLS |
| **993** | IMAPS | TCP | **Secure** การเข้าถึงอีเมลผ่านการเข้ารหัส TLS |
| **995** | POP3S | TCP | **Secure** การดึงอีเมลผ่านการเข้ารหัส TLS |
| **161 / 162** | SNMP (Network Management) | UDP | จัดการและตรวจสอบอุปกรณ์เครือข่าย (เวอร์ชัน 3 เท่านั้นที่รองรับการเข้ารหัส) |
| **3389** | RDP (Remote Desktop Protocol) | TCP | รีโมตควบคุมหน้าจอ Windows จากระยะไกล |
<h3 id="topic-4-1-network-devices">4.1.8 Network Devices &amp; Security Filtering: อุปกรณ์เครือข่ายและการกรองข้อมูล</h3>

อุปกรณ์ในระบบเครือข่ายทำหน้าที่ในระดับชั้นของแบบจำลอง OSI ที่แตกต่างกัน และมีบทบาทต่อความมั่นคงปลอดภัยไม่เท่ากัน:

<section class="reading-concept-unit">
<h4>Hub (Layer 1):</h4>

- อุปกรณ์ทวนสัญญาณแบบหลายพอร์ต เมื่อได้รับสัญญาณจากพอร์ตหนึ่งจะส่งกระจาย (Broadcast / Flood) ออกไปยังทุกพอร์ตที่เหลือ
- เป็น 1 Collision Domain รวมกันทั้งหมด และเป็น 1 Broadcast Domain
- **ความเสี่ยง:** มีความปลอดภัยต่ำมาก เครื่องใดก็ตามที่ต่อเข้ากับ Hub สามารถดักจับแพ็กเก็ต (Packet Sniffing) ของเครื่องอื่นได้ทั้งหมด

</section>

<section class="reading-concept-unit">
<h4>Switch (Layer 2):</h4>

- อุปกรณ์สลับสัญญาณที่ชาญฉลาด ทำงานโดยการเรียนรู้และจดจำหมายเลขกายภาพลงใน **MAC Address Table (CAM Table)**
- แยกแต่ละพอร์ตออกเป็น 1 Collision Domain อิสระ ช่วยเพิ่มประสิทธิภาพและป้องกันการดักรับข้อมูลระหว่างเครื่องได้ดีกว่า Hub
- **ความเสี่ยง:** อาจถูกโจมตีด้วยเทคนิค **MAC Flooding** (ส่ง MAC ปลอมจำนวนมากจนตารางเต็ม ทำให้สวิตช์ลดระดับตัวเองลงไปทำงานคล้าย Hub) หรือ **ARP Spoofing**

</section>

<section class="reading-concept-unit">
<h4>Router (Layer 3):</h4>

- อุปกรณ์กำหนดเส้นทางการส่งแพ็กเก็ตระหว่างเครือข่ายย่อยที่ต่างกัน โดยพิจารณาจาก IP Address และ Routing Table
- ทำหน้าที่แบ่งแยก **Broadcast Domain** ออกจากกันโดยเด็ดขาด ทำให้การแพร่สัญญาณไม่ล้นข้ามเครือข่าย
- มักรองรับการสร้างกฎกรองข้อมูลเบื้องต้นผ่าน **Access Control Lists (ACLs)**

</section>

<section class="reading-concept-unit">
<h4>Firewall (ไฟร์วอลล์):</h4>

- อุปกรณ์หรือซอฟต์แวร์ที่ทำหน้าที่เป็นปราการควบคุมการเข้าออกของทราฟฟิกระหว่างเครือข่ายที่มีระดับความเชื่อถือต่างกัน
- **Packet Filtering Firewall (Stateless):** ตรวจสอบเฉพาะ Source/Dest IP และ Port แต่ละแพ็กเก็ตอย่างอิสระ ไม่จดจำสถานะการเชื่อมต่อ
- **Stateful Inspection Firewall:** ตรวจสอบและบันทึกสถานะการเชื่อมต่อ (State Table) เช่น หากเป็นการตอบกลับของเซสชันที่เครื่องภายในเริ่มเปิดก่อน จะอนุญาตให้ผ่านได้โดยอัตโนมัติ
- **Next-Generation Firewall (NGFW):** ไฟร์วอลล์ยุคใหม่ที่ทำงานลึกถึง Layer 7 มีการตรวจสอบแพ็กเก็ตเชิงลึก (Deep Packet Inspection: DPI), ตรวจสอบตัวตนแอปพลิเคชัน (Application Awareness), มีระบบ IPS ฝังในตัว และสามารถถอดรหัส SSL/TLS เพื่อตรวจหามัลแวร์ได้

</section>

<section class="reading-concept-unit">
<h4>IDS vs. IPS:</h4>

- **IDS (Intrusion Detection System):** ทำงานแบบตรวจจับและแจ้งเตือน เชื่อมต่อแบบขนาน (Out-of-band หรือ Tap/SPAN Port) ตรวจพบพฤติกรรมผิดปกติแล้วส่ง Alert หรือ Log ไปยังผู้ดูแล แต่ไม่สามารถสกัดกั้นหรือหยุดยั้งการโจมตีได้ด้วยตัวเอง
- **IPS (Intrusion Prevention System):** ทำงานแบบสกัดกั้นเชิงรุก เชื่อมต่อแบบขวางทางเดินข้อมูลโดยตรง (In-line) เมื่อตรวจพบภัยคุกคาม จะทำการตัดการเชื่อมต่อ (Reset TCP) หรือทิ้งแพ็กเก็ต (Drop Packet) ทันทีเพื่อปกป้องระบบ

<div class="reading-semantic-diagram" data-diagram="idsVsIpsInspectionFlow"></div>

<div class="reading-example-box">
  <div class="reading-example-title">สถานการณ์ตัวอย่างในโลกจริง (Realistic Operational Scenario): การรับมือการโจมตี SQL Injection — ความแตกต่างระหว่าง IDS (Out-of-band) และ IPS (Inline)</div>
  <div class="reading-example-step"><strong>1. สถานการณ์เริ่มต้น (Initial Situation):</strong> ผู้ไม่ประสงค์ดีบนอินเทอร์เน็ตพยายามส่งเพย์โหลด SQL Injection ผ่านทาง HTTP POST เพื่อดึงข้อมูลรหัสผ่านออกจากฐานข้อมูลขององค์กร</div>
  <div class="reading-example-step"><strong>2. การทำงานของ IDS (Intrusion Detection System — โหมดตรวจจับ):</strong>
    <ul>
      <li>IDS ติดตั้งแบบ <strong>Out-of-band</strong> โดยรับสำเนาทราฟฟิกผ่านทาง SPAN Port / Network TAP</li>
      <li>เมื่อแพ็กเก็ตที่เป็น SQL Injection วิ่งผ่าน IDS จะวิเคราะห์ Signature และตรวจพบการโจมตีได้สำเร็จ</li>
      <li><strong>ผลลัพธ์:</strong> IDS ส่ง Alert แจ้งเตือนไปยังหน้าจอ SIEM ของทีม SOC แต่เนื่องจาก IDS ไม่ได้ขวางอยู่บนเส้นทางหลัก แพ็กเก็ตอันตรายจึงยังคงวิ่งทะลุเข้าไปถึงเซิร์ฟเวอร์เป้าหมายได้ (Detection only, cannot block packets directly)</li>
    </ul>
  </div>
  <div class="reading-example-step"><strong>3. การทำงานของ IPS (Intrusion Prevention System — โหมดป้องกัน):</strong>
    <ul>
      <li>IPS ติดตั้งแบบ <strong>Inline</strong> ขวางอยู่ตรงกลางเส้นทางจราจรของเครือข่ายก่อนถึงเซิร์ฟเวอร์</li>
      <li>เมื่อแพ็กเก็ตอันตรายชุดเดียวกันเดินทางมาถึง ตัวประมวลผลของ IPS ตรวจจับ Signature ได้แบบเรียลไทม์</li>
      <li><strong>ผลลัพธ์:</strong> IPS สั่ง <strong>Drop Packet</strong> อันตรายนั้นทิ้งทันที และสร้างคำสั่งชั่วคราวบนไฟร์วอลล์เพื่อบล็อก IP แอดเดรสของผู้โจมตี ทำให้เพย์โหลดไม่สามารถเข้าถึงเว็บเซิร์ฟเวอร์ได้เลย</li>
    </ul>
  </div>
  <div class="reading-example-takeaway">บทเรียนสำคัญ (Key Takeaway): IDS ทำงานแบบ Out-of-band หรือ Passive ผ่านการคัดลอกสัญญาณ จึงทำได้เพียงตรวจจับและส่งสัญญาณเตือน (Alert) แต่ไม่สามารถสกัดกั้นข้อมูลได้ ขณะที่ IPS ติดตั้งแบบ Inline อยู่ในทิศทางไหลของข้อมูล จึงสามารถสกัดกั้น (Block / Drop Packet / Reset Connection) และป้องกันความเสียหายได้ทันทีก่อนที่แพ็กเก็ตจะถึงเป้าหมาย</div>
</div>

</section>

<section class="reading-concept-unit">
<h4>Proxy Server (พร็อกซีเซิร์ฟเวอร์):</h4>

- **Forward Proxy:** ทำหน้าที่เป็นตัวแทนของเครื่องลูกข่ายภายในในการออกสู่อินเทอร์เน็ตภายนอก ช่วยซ่อนไอพีภายใน กรองเนื้อหาเว็บไซต์ (Content Filtering) และแคชข้อมูล
- **Reverse Proxy:** ทำหน้าที่เป็นตัวแทนของเซิร์ฟเวอร์ภายในในการรับคำขอจากผู้ใช้บนอินเทอร์เน็ต ช่วยกระจายโหลด (Load Balancing), บีบอัดข้อมูล, และทำหน้าที่ถอดรหัส SSL (SSL Offloading)

</section>
<h3 id="topic-4-1-wireless-security">4.1.9 Wireless Security: Wi-Fi, Bluetooth &amp; VPN: ความมั่นคงปลอดภัยไร้สาย</h3>

ระบบเครือข่ายไร้สายส่งผ่านข้อมูลผ่านคลื่นวิทยุในที่โล่ง ทำให้ผู้โจมตีสามารถดักรับสัญญาณได้จากระยะไกลโดยไม่ต้องเข้าถึงสายสัญญาณทางกายภาพ

<h4 class="reading-concept-group-title">มาตรฐานเครือข่ายไร้สาย IEEE 802.11:</h4>
- ย่านความถี่ **2.4 GHz:** ส่งสัญญาณได้ไกล ทะลุสิ่งกีดขวางได้ดี แต่มีช่องสัญญาณน้อย (Channels 1, 6, 11 เท่านั้นที่ไม่ทับซ้อนกัน) และมีสัญญาณรบกวนสูง
- ย่านความถี่ **5 GHz:** อัตราการรับส่งข้อมูลเร็วกว่า มีช่องสัญญาณมากกว่า แต่ระยะทางส่งสั้นกว่าและทะลุสิ่งกีดขวางได้น้อยกว่า
- ยุคสมัยของมาตรฐาน: 802.11b (11 Mbps) → 802.11g (54 Mbps) → 802.11n (Wi-Fi 4) → 802.11ac (Wi-Fi 5) → 802.11ax (Wi-Fi 6)

<h4 class="reading-concept-group-title">วิวัฒนาการของการเข้ารหัสความปลอดภัย Wi-Fi:</h4>
<section class="reading-concept-unit">
<h5>WEP (Wired Equivalent Privacy):</h5>

- ใช้งานรหัสลับ RC4 ร่วมกับค่า Initialization Vector (IV) ขนาดสั้นเพียง 24 บิต ซึ่งส่งแบบไม่เข้ารหัส
- มีข้อบกพร่องทางคณิตศาสตร์ร้ายแรง สามารถถูกถอดรหัสได้ภายในเวลาไม่กี่นาที **ห้ามใช้งานโดยเด็ดขาด**

</section>

<section class="reading-concept-unit">
<h5>WPA (Wi-Fi Protected Access):</h5>

- พัฒนาขึ้นเป็นมาตรการชั่วคราวเพื่ออุดช่องโหว่ของ WEP โดยนำโปรโตคอล TKIP (Temporal Key Integrity Protocol) มาใช้
- ถูกยกเลิกและจัดว่าล้าสมัยแล้ว

</section>

<section class="reading-concept-unit">
<h5>WPA2 (IEEE 802.11i):</h5>

- นำมาตรฐานการเข้ารหัสขั้นสูง **AES (Advanced Encryption Standard)** ร่วมกับ **CCMP** (Counter Mode Cipher Block Chaining Message Authentication Code Protocol)
- เป็นมาตรฐานหลักที่ใช้งานแพร่หลาย มี 2 โหมด: Personal (WPA2-PSK ใช้รหัสผ่านร่วม) และ Enterprise (WPA2-Enterprise ยืนยันตัวตนรายบุคคลผ่าน RADIUS / 802.1X)

</section>

<section class="reading-concept-unit">
<h5>WPA3:</h5>

- มาตรฐานความปลอดภัยสูงสุดในปัจจุบัน
- ในโหมด Personal ใช้กระบวนการ **SAE (Simultaneous Authentication of Equals)** ป้องกันการโจมตีแบบสุ่มรหัสผ่านออฟไลน์ (Offline Dictionary Attacks) และมีคุณสมบัติ Forward Secrecy
- ในโหมด Enterprise รองรับการเข้ารหัสความปลอดภัยสูงระดับ 192 บิต

</section>

<div class="reading-callout warning">
  <div class="reading-callout-header">
    <svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
    <span>กับดักข้อสอบ: ความเชื่อผิด ๆ ด้านความปลอดภัย Wi-Fi</span>
  </div>
  <p>สองสิ่งต่อไปนี้ <strong>ไม่ใช่มาตรการรักษาความปลอดภัยที่แท้จริง</strong>:</p>
  <ul>
    <li><strong>MAC Address Filtering:</strong> ผู้โจมตีสามารถดักจับสัญญาณเพื่อดูหมายเลข MAC ของเครื่องที่ได้รับอนุญาต และทำการปลอมแปลง (Spoofing) ได้อย่างง่ายดาย</li>
    <li><strong>Disable SSID Broadcast (ซ่อนชื่อ Wi-Fi):</strong> การซ่อน SSID เพียงละชื่อจากการประกาศเครือข่าย ไม่ได้หยุด Beacon ทั้งหมด และไม่ใช่การเข้ารหัสหรือการพิสูจน์ตัวตน ผู้สังเกตยังอาจทราบชื่อจากการสื่อสารระหว่างการค้นหาและเชื่อมต่อของลูกข่าย จึงควรใช้ WPA2/WPA3 และการตั้งค่าที่เหมาะสม</li>
  </ul>
</div>

<h4 class="reading-concept-group-title">ความปลอดภัยของระบบ Bluetooth:</h4>
- เครือข่ายไร้สายระยะสั้น (PAN) มาตรฐาน IEEE 802.15.1
<section class="reading-concept-unit">
<h5>Bluejacking:</h5>

การส่งข้อความหรือนามบัตรที่ไม่พึงประสงค์ไปยังอุปกรณ์ที่เปิดบลูทูธไว้โดยไม่ได้รับอนุญาต (ก่อความรำคาญ ไม่ทำให้ข้อมูลรั่วไหล)

</section>

<section class="reading-concept-unit">
<h5>Bluesnarfing:</h5>

การเข้าถึงและขโมยข้อมูลลับจากอุปกรณ์ เช่น รายชื่อผู้ติดต่อ รูปภาพ หรือข้อความ

</section>

<section class="reading-concept-unit">
<h5>Bluebugging:</h5>

การเข้ายึดครองสิทธิ์ควบคุมอุปกรณ์เพื่อสั่งโทรออก ส่งข้อความ หรือดักฟังการสนทนา

</section>

<h4 class="reading-concept-group-title">เทคโนโลยี VPN (Virtual Private Network):</h4>
<section class="reading-concept-unit">
<h5>Remote Access VPN:</h5>

พนักงานเชื่อมต่อจากภายนอก (Work from Home) ผ่านโปรแกรม Client เข้าสู่เครือข่ายสำนักงาน

</section>

<section class="reading-concept-unit">
<h5>Site-to-Site VPN:</h5>

เชื่อมต่อเครือข่ายของสาขาสองแห่งเข้าด้วยกันอย่างถาวรผ่านเราเตอร์หรือไฟร์วอลล์

</section>

<section class="reading-concept-unit">
<h5>IPsec (Internet Protocol Security):</h5>

โปรโตคอลเข้ารหัสระดับ Layer 3 ประกอบด้วย 2 โปรโตคอลย่อย:

- **AH (Authentication Header):** ตรวจสอบความถูกต้องและบูรณภาพของข้อมูล (Integrity &amp; Authentication) แต่ *ไม่เข้ารหัสข้อมูล* (No Confidentiality)
- **ESP (Encapsulating Security Payload):** ให้ทั้งการเข้ารหัสข้อมูล (Confidentiality) และการตรวจสอบบูรณภาพ (Integrity) จึงเป็นที่นิยมใช้งานมากที่สุด

</section>

<div class="reading-example-box">
  <div class="reading-example-title">สถานการณ์ตัวอย่างในโลกจริง (Realistic Operational Scenario): การป้องกันพนักงานทำงานระยะไกลบน Wi-Fi สาธารณะด้วย VPN และ TLS</div>
  <div class="reading-example-step"><strong>1. สถานการณ์เริ่มต้น (Initial Situation):</strong> "ชานนท์" วิศวกรซอฟต์แวร์นั่งทำงานในร้านกาแฟและเชื่อมต่ออินเทอร์เน็ตผ่าน Wi-Fi สาธารณะที่ไม่มีการตั้งรหัสผ่าน (Open Wi-Fi Network) เพื่อส่งรายงานสรุปผลกำไรเข้าสู่ระบบอินทราเน็ตของบริษัท</div>
  <div class="reading-example-step"><strong>2. ภัยคุกคามบนเครือข่ายสาธารณะ (Threat Analysis):</strong>
    <ul>
      <li>ผู้โจมตีที่นั่งอยู่ในร้านกาแฟเดียวกันเปิดใช้งานโหมดดักฟังข้อมูล (Packet Sniffing) และสร้าง Evil Twin Access Point เพื่อดักจับข้อมูลทั้งหมดที่วิ่งผ่านอากาศ</li>
      <li>หากชานนท์ส่งข้อมูลโดยไม่ป้องกัน ผู้โจมตีจะสามารถดักขโมย Session Cookies และเนื้อหารายงานที่เป็นความลับได้</li>
    </ul>
  </div>
  <div class="reading-example-step"><strong>3. การเปิดใช้งาน Remote Access VPN (Technical Defense):</strong>
    <ul>
      <li>ชานนท์เปิดใช้งานโปรแกรม <strong>Remote Access VPN</strong> บนแล็ปท็อปของบริษัท และยืนยันตัวตนด้วย MFA</li>
      <li>ไคลเอนต์สร้างทันเนลที่เข้ารหัสด้วย <strong>IPsec / TLS Tunnel</strong> เชื่อมตรงไปยัง VPN Gateway ของสำนักงานใหญ่</li>
      <li>แพ็กเก็ตทั้งหมดถูกห่อหุ้ม (Encapsulation) และเข้ารหัสแบบ End-to-End ด้วยอัลกอริทึม AES-256</li>
    </ul>
  </div>
  <div class="reading-example-step"><strong>4. ผลลัพธ์ความปลอดภัย (Security Outcome):</strong> ผู้โจมตีที่ดักฟังทราฟฟิกในร้านกาแฟจะมองเห็นเพียงแพ็กเก็ตขยะที่ถูกเข้ารหัสวิ่งไปยัง IP แอดเดรสของ VPN Gateway เท่านั้น โดยไม่สามารถอ่านเนื้อหาหรือถอดรหัสข้อมูลภายในได้เลย</div>
  <div class="reading-example-takeaway">บทเรียนสำคัญ (Key Takeaway): Wi-Fi สาธารณะเป็นเครือข่ายที่ไม่น่าเชื่อถือ (Untrusted Network) การใช้งาน Remote Access VPN ที่มีการเข้ารหัสแบบสตรอง (IPsec หรือ TLS) จะช่วยสร้างช่องทางสื่อสารที่ปลอดภัยเสมือนนั่งทำงานอยู่ในออฟฟิศ ปกป้องข้อมูลจากภัยคุกคามการดักฟังและ Man-in-the-Middle</div>
</div>
<h3 id="topic-4-1-network-threats-iot">4.1.10 Network Threats, Embedded Systems &amp; IoT Security: ภัยคุกคามและอุปกรณ์อัจฉริยะ</h3>

<h4 class="reading-concept-group-title">การจำแนกประเภทภัยคุกคามบนระบบเครือข่าย:</h4>
<section class="reading-concept-unit">
<h5>DoS / DDoS (Denial of Service):</h5>

การโจมตีเพื่อทำให้บริการหรือระบบไม่สามารถใช้งานได้ DoS มาจากแหล่งเดียว แต่ **DDoS (Distributed DoS)** เป็นการระดมโจมตีพร้อมกันจากเครือข่ายเครื่องที่ติดมัลแวร์นับหมื่นนับล้านเครื่องทั่วโลก (**Botnet**) ภายใต้การสั่งการของ **Botmaster / C2 Server**

</section>

<section class="reading-concept-unit">
<h5>Man-in-the-Middle (MITM):</h5>

ผู้โจมตีแทรกตัวอยู่ระหว่างกลางของการสื่อสาร เพื่อดักรับหรือเปลี่ยนแปลงข้อมูล เช่น ผ่านการทำ ARP Poisoning หรือ Rogue DHCP Server

</section>

<section class="reading-concept-unit">
<h5>Spoofing (การปลอมแปลง):</h5>

การปลอมแปลงตัวตน เช่น IP Spoofing (ปลอมไอพีต้นทาง), MAC Spoofing, หรือ Email Spoofing

</section>

<section class="reading-concept-unit">
<h5>Sniffing (การดักฟังข้อมูล):</h5>

การใช้เครื่องมืออย่าง Wireshark เพื่อดักจับแพ็กเก็ตที่วิ่งผ่านเครือข่าย หากไม่มีการเข้ารหัส ข้อมูลความลับจะถูกอ่านได้ทันที

</section>

<section class="reading-concept-unit">
<h5>Lateral Movement (การเคลื่อนที่ในแนวราบ):</h5>

เมื่อผู้โจมตีเจาะระบบเครื่องแรกสำเร็จ (เช่น เครื่องคอมพิวเตอร์พนักงานต้อนรับ) จะใช้เครื่องดังกล่าวเป็นฐานในการสแกนหาช่องโหว่และขยายขอบเขตการควบคุมไปยังเซิร์ฟเวอร์เครื่องอื่นในเครือข่าย

</section>

<h4 class="reading-concept-group-title">ความมั่นคงปลอดภัยของระบบฝังตัว (Embedded Systems) และระบบควบคุมทางอุตสาหกรรม (OT / ICS / SCADA):</h4>
- **ความแตกต่างสำคัญ:** OT/ICS ต้องประเมิน Safety, ความเชื่อถือได้ ความพร้อมใช้งาน และผลต่อกระบวนการก่อนเปลี่ยนระบบ ลำดับความสำคัญขึ้นกับความเสี่ยงของงาน; IT ก็ไม่ได้ให้ Confidentiality สูงสุดทุกกรณี / Assess OT safety, reliability, availability and process impact before changes. Priorities depend on the process and risk; IT does not universally prioritize confidentiality.
- **ข้อจำกัด:** มักเป็นระบบเก่า (Legacy Systems) ที่ทำงานแบบ Real-time ไม่สามารถหยุดการทำงานเพื่อรีบูตหรือติดตั้งแพตช์ได้ง่าย และโพรโทคอลสื่อสารมักไม่มีระบบยืนยันตัวตนในตัว (เช่น Modbus, BACnet)
- **Purdue Model — บริบทเสริมทางเลือก (Optional architecture context):** ตัวอย่างการจัดกลุ่มระบบตามหน้าที่ ไม่ใช่สถาปัตยกรรมบังคับสำหรับ OT ทุกระบบ / An example functional grouping, not a universal OT architecture:
  - **Level 0 (Physical Process):** เซ็นเซอร์ วาล์ว มอเตอร์ และอุปกรณ์วัดค่าทางกายภาพ
  - **Level 1 (Basic Control):** อุปกรณ์ควบคุมพื้นฐาน เช่น Programmable Logic Controllers (PLCs) และ Remote Terminal Units (RTUs)
  - **Level 2 (Area Supervisory Control):** หน้าจอควบคุมของผู้ปฏิบัติงาน (Human-Machine Interface: HMI) และระบบควบคุม SCADA ประจำพื้นที่
  - **Level 3 (Site Operations):** ระบบบริหารการผลิตระดับโรงงาน, บันทึกประวัติกระบวนการ (Historians), และระบบอัปเดตระบบอุตสาหกรรม
  - **Level 3.5 (Industrial DMZ — IDMZ):** ตัวอย่างเขตกันชนสำหรับควบคุมการสื่อสาร IT/OT ตามสถาปัตยกรรมและนโยบายที่เลือก (Example IT/OT communication boundary under the selected architecture/policy)
  - **Level 4 / 5 (Enterprise IT & Corporate Network):** เครือข่ายสำนักงานทั่วไป อีเมล ระบบ ERP และการเชื่อมต่ออินเทอร์เน็ตภายนอก
- **การสื่อสารที่จำเป็นของ ICS/SCADA:** แยก IT/OT และอนุญาตเฉพาะเส้นทางที่จำเป็นซึ่งควบคุมและตรวจสอบได้ตามความเสี่ยง/ผลต่อกระบวนการ ใช้สถาปัตยกรรมที่เหมาะสม เช่น Firewall/DMZ; Data Diode เป็นทางเลือกสำหรับความต้องการสื่อสารทางเดียว ไม่ใช่กฎเส้นทางเดียวสำหรับทุกระบบ / Separate IT/OT and permit only necessary, controlled and monitored paths suited to process risk. Firewalls/DMZs and, where one-way communication fits, data diodes are architectural options rather than a universal sole path.

<h4 class="reading-concept-group-title">ความเปราะบางของอุปกรณ์ IoT (Internet of Things):</h4>
- อุปกรณ์ขนาดเล็กที่มีเซ็นเซอร์และเชื่อมต่ออินเทอร์เน็ตได้ เช่น กล้องวงจรปิดอัจฉริยะ หลอดไฟอัจฉริยะ หรือเราเตอร์ตามบ้าน
- จุดอ่อนสำคัญ: มักตั้งรหัสผ่านเริ่มต้นมาจากโรงงาน (Default Credentials เช่น admin/admin), ไม่มีหน้าต่างอัปเดตเฟิร์มแวร์, และมักถูกผู้โจมตีแฮกเพื่อนำไปเป็นส่วนหนึ่งของเครือข่าย Botnet (เช่น Mirai Botnet)
- **แนวทางป้องกันที่ดีที่สุด:** ต้องทำการ **แยกอุปกรณ์ IoT และ OT ออกไปไว้ใน VLAN หรือ Network Segment เฉพาะ** และควบคุมการสื่อสารผ่านไฟร์วอลล์อย่างเข้มงวด

</section>

