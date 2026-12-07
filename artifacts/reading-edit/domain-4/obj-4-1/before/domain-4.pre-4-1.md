<p class="reading-lead">สรุปและเรียบเรียงเนื้อหาฉบับสมบูรณ์สำหรับเตรียมสอบ ISC2 Certified in Cybersecurity (CC) ฉบับปรับปรุงปี 2026 ใน Domain 4: Networking and Cloud Security Concepts — แนวคิดความมั่นคงปลอดภัยเครือข่ายและคลาวด์ (น้ำหนักข้อสอบ 21.3%) ครอบคลุมพื้นฐานเครือข่ายและแบบจำลองอ้างอิง (OSI 7-Layer, TCP/IP 4-Layer, IPv4/IPv6, CIDR, NAT, TCP vs. UDP, พอร์ตบริการหลักและอุปกรณ์เครือข่าย), ความมั่นคงปลอดภัยไร้สาย (Wi-Fi 802.11, WPA2/WPA3, VPN), สถาปัตยกรรมความปลอดภัยเครือข่าย (Network Segmentation, DMZ, VLANs, Micro-Segmentation, Defense in Depth, Zero Trust Architecture), และความมั่นคงปลอดภัยบนระบบคลาวด์ (NIST SP 800-145 5 Characteristics, Service Models IaaS/PaaS/SaaS/FaaS, Shared Responsibility Model, Deployment Models Hybrid vs. Multi-Cloud, Cloud Network Controls)</p>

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

<section class="reading-objective-section reading-structured-objective" id="obj-4-2">

## Objective 4.2: Understand Network Security Architecture

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>สถาปัตยกรรมความมั่นคงปลอดภัยเครือข่ายคือการวางโครงสร้างและกำหนดเขตแดนเพื่อควบคุมการไหลเวียนของข้อมูล ป้องกันไม่ให้ภัยคุกคามลุกลามเมื่อเกิดการบุกรุก:</p>
<h3 id="topic-4-2-segmentation-blast-radius">4.2.1 Network Segmentation &amp; Blast Radius Reduction: การแบ่งส่วนเครือข่าย</h3>

<h4 class="reading-concept-group-title">Flat Network (เครือข่ายแบบราบเรียบ):</h4>
เครือข่ายที่ไม่มีการแบ่งเขตควบคุมภายในอาจเปิดเส้นทางให้ผู้โจมตีเข้าถึงระบบอื่นได้กว้างขึ้น แต่ไม่ได้แปลว่าทุกเครื่องถูกเจาะแล้ว; ผลขึ้นกับการเข้าถึงและมาตรการที่มี / A flat network can expose more reachable systems, but does not prove every host is compromised; reachability and other controls matter.

<h4 class="reading-concept-group-title">Network Segmentation (การแบ่งส่วนเครือข่าย):</h4>
คือแนวปฏิบัติในการแบ่งเครือข่ายขนาดใหญ่ออกเป็นเครือข่ายย่อย ๆ (Subnetworks หรือ Segments) ที่แยกจากกันในเชิงตรรกะหรือทางกายภาพ และบังคับใช้การควบคุมทราฟฟิกข้ามเขตด้วยไฟร์วอลล์หรือ Access Control Lists (ACLs)

<h4 class="reading-concept-group-title">ประโยชน์หลักของการแบ่งส่วนเครือข่าย:</h4>
- **Reduce Blast Radius (จำกัดรัศมีความเสียหาย):** ช่วยลดขอบเขตผลกระทบเมื่อขอบเขตถูกบังคับใช้และทดสอบ แต่ไม่รับประกันว่าจะอยู่ในเซกเมนต์เดียว / Enforced, tested boundaries can reduce impact; they do not guarantee single-segment containment.
- **Limit Lateral Movement (จำกัดการเคลื่อนที่ในแนวราบ):** จำกัดเส้นทางตามนโยบายที่บังคับใช้จริง; เส้นทางที่ยังอนุญาตหรือจุดควบคุมที่ถูกเจาะอาจเปิดทางได้ ชื่อ VLAN อย่างเดียวไม่ใช่นโยบายบังคับใช้ / Enforcement limits reachable paths; allowed paths or compromised controls can still permit movement. A VLAN label alone is not enforcement.
- **Traffic Isolation &amp; Performance:** การแยก Broadcast Domain เช่น VLAN อาจลด Broadcast ในแต่ละส่วน แต่ผลด้านประสิทธิภาพขึ้นกับการออกแบบและปริมาณงาน / Separating broadcast domains can reduce local broadcast traffic; performance depends on design and workload.
- **Compliance &amp; Audit Scope:** การลดขอบเขต เช่น PCI DSS ต้องเป็นไปตามเงื่อนไขของมาตรฐานที่ใช้และตรวจยืนยันประสิทธิผลของการแยก ไม่ได้ลดขอบเขตโดยอัตโนมัติ / Scope reduction depends on applicable requirements and validated segmentation effectiveness; it is not automatic.
<h3 id="topic-4-2-firewall-zones">4.2.2 Firewall Security Zones &amp; Trust Boundaries: เขตความปลอดภัยและขอบเขตความเชื่อถือ</h3>

ในการออกแบบความมั่นคงปลอดภัยเครือข่าย ไฟร์วอลล์จะแบ่งเครือข่ายออกเป็นโซนความปลอดภัย (Security Zones) โดยกำหนดระดับความเชื่อถือ (Trust Levels) ที่แตกต่างกัน:

<section class="reading-concept-unit">
<h4>Untrusted Zone (Outside):</h4>

โซนภายนอกที่ไม่มีความน่าเชื่อถือ เช่น เครือข่ายอินเทอร์เน็ตสาธารณะ

</section>

<section class="reading-concept-unit">
<h4>DMZ (Demilitarized Zone):</h4>

โซนกันชนที่มีระดับความน่าเชื่อถือจำกัด (Limited Trust) สำหรับวางระบบที่เปิดให้บริการแก่สาธารณะ

</section>

<section class="reading-concept-unit">
<h4>Trusted Zone (Inside):</h4>

โซนเครือข่ายภายในองค์กรที่มีความน่าเชื่อถือสูง เช่น เครื่องคอมพิวเตอร์พนักงานและเซิร์ฟเวอร์สำนักงาน

</section>

<section class="reading-concept-unit">
<h4>Restricted / Management Zone:</h4>

โซนความมั่นคงปลอดภัยสูงสุดที่มีการควบคุมเข้มงวดที่สุด เช่น เครือข่ายควบคุมระบบ (Out-of-Band Management), Active Directory Domain Controllers และฐานข้อมูลการเงิน

</section>

<h4 class="reading-concept-group-title">กฎพื้นฐานของการควบคุมทราฟฟิกระหว่างโซน:</h4>
- ทราฟฟิกจากโซนที่มีความน่าเชื่อถือสูงไปยังโซนที่มีความน่าเชื่อถือต่ำกว่า จะได้รับอนุญาตตามนโยบาย (และไฟร์วอลล์แบบ Stateful จะอนุญาตให้ข้อมูลตอบกลับวิ่งกลับเข้ามาได้)
- ทราฟฟิกจากโซนที่มีความน่าเชื่อถือต่ำไปยังโซนที่มีความน่าเชื่อถือสูงกว่า **จะถูกปฏิเสธโดยค่าเริ่มต้น (Default Deny)** เว้นแต่จะมีกฎอนุญาตเฉพาะเจาะจงที่จำเป็นอย่างยิ่งยวด
<h3 id="topic-4-2-dmz-architecture">4.2.3 Demilitarized Zone (DMZ) Architecture: เขตปลอดทหารและเครือข่ายกันชน</h3>

**DMZ (Demilitarized Zone)** คือเครือข่ายย่อยที่ถูกออกแบบมาเพื่อเป็น "เขตกันชน" ระหว่างเครือข่ายสาธารณะภายนอก (Internet) และเครือข่ายภายในองค์กร (Internal Private Network)

ตัวอย่างกฎ External Firewall: อนุญาต HTTPS443 ไปยังเว็บเซิร์ฟเวอร์ และเปิดบริการสาธารณะอื่น เช่น Mail/DNS เฉพาะพอร์ตและปลายทางที่นโยบายอนุมัติ ป้าย Policy Ports ในภาพไม่ใช่การกำหนดให้ทุก DMZ เปิดพอร์ตเหมือนกัน

<div class="reading-semantic-diagram" data-diagram="dmzFirewallArchitecture"></div>

<h4 class="reading-concept-group-title">เป้าหมายทางสถาปัตยกรรมของ DMZ:</h4>
- วางเฉพาะเซิร์ฟเวอร์ที่จำเป็นต้องเปิดให้สาธารณะภายนอกเข้าถึงได้ไว้ใน DMZ เช่น **Web Server (HTTPS:443), Mail Gateway (SMTP:25), Public DNS Server (Port 53), และ Reverse Proxy / WAF**
- **ป้องกันเครือข่ายภายใน:** หากเว็บเซิร์ฟเวอร์ใน DMZ ถูกเจาะระบบ ผู้โจมตีจะติดอยู่เพียงใน DMZ และไม่สามารถเข้าถึงเครือข่ายภายในหรือฐานข้อมูลหลักได้โดยตรง เนื่องจากมีไฟร์วอลล์ภายใน (Internal Firewall) คอยสกัดกั้นทราฟฟิกขาเข้าจาก DMZ ไว้

<h4 class="reading-concept-group-title">รูปแบบการติดตั้ง DMZ:</h4>
<section class="reading-concept-unit">
<h5>Single-Firewall DMZ (Three-Homed Firewall):</h5>

ใช้ไฟร์วอลล์ 1 ตัวที่มีการ์ดเครือข่ายอย่างน้อย 3 พอร์ต เชื่อมต่อไปยัง Outside, DMZ และ Inside ช่วยประหยัดค่าใช้จ่าย

</section>

<section class="reading-concept-unit">
<h5>Dual-Firewall DMZ (Layered / Back-to-Back):</h5>

ใช้ไฟร์วอลล์ 2 ตัวกั้นระหว่าง Outside → DMZ (External Firewall) และ DMZ → Inside (Internal Firewall) โดยแนวปฏิบัติที่ดีที่สุดมักใช้ไฟร์วอลล์ต่างยี่ห้อกัน (Different Vendors) เพื่อป้องกันกรณีที่ยี่ห้อใดเกิดช่องโหว่ Zero-Day จะได้ไม่ส่งผลกระทบต่อไฟร์วอลล์ทั้งสองชั้นพร้อมกัน

</section>

<div class="reading-example-box">
  <div class="reading-example-title">สถานการณ์ตัวอย่างในโลกจริง (Realistic Operational Scenario): การจำกัดวงความเสียหายเมื่อเว็บเซิร์ฟเวอร์ใน DMZ ถูกบุกรุก</div>
  <div class="reading-example-step"><strong>1. สถานการณ์เริ่มต้น (Initial Situation):</strong> องค์กรธุรกิจติดตั้งระบบตามสถาปัตยกรรม Dual-Firewall DMZ โดยมี Public Web Server ให้บริการลูกค้าตั้งอยู่ใน DMZ ส่วนฐานข้อมูลลูกค้า (Internal Database) และระบบ Active Directory ตั้งอยู่ใน Trusted Internal Network หลังไฟร์วอลล์ชั้นใน</div>
  <div class="reading-example-step"><strong>2. เหตุการณ์การบุกรุกจากภายนอก (External Compromise):</strong>
    <ul>
      <li>ผู้โจมตีจากอินเทอร์เน็ตใช้ช่องโหว่ Zero-Day บนเว็บแอปพลิเคชัน (พอร์ต 443 ผ่าน External Firewall) และสามารถยึดสิทธิ์ Web Shell บนเว็บเซิร์ฟเวอร์ใน DMZ ได้สำเร็จ</li>
      <li>ผู้โจมตีพยายามสแกนหาเครื่องอื่นเพื่อเคลื่อนที่ในแนวราบ (Lateral Movement) หวังจะขโมยฐานข้อมูลลูกค้าโดยตรง</li>
    </ul>
  </div>
  <div class="reading-example-step"><strong>3. การสกัดกั้นด้วยสถาปัตยกรรม DMZ และ Internal Firewall (Containment):</strong>
    <ul>
      <li>ผู้โจมตีพยายามเชื่อมต่อไปยังฐานข้อมูลภายในผ่านพอร์ต 3306 (MySQL) และพอร์ต 445 (SMB) ของเครือข่ายภายใน</li>
      <li><strong>กฎของ Internal Firewall:</strong> ไฟร์วอลล์ชั้นในบังคับใช้นโยบาย <strong>Default Deny</strong> โดยไม่อนุญาตให้เซิร์ฟเวอร์ใน DMZ เริ่มต้นเปิดการเชื่อมต่อ (Initiate Connection) เข้าสู่เครือข่ายภายในได้เลย เว้นแต่เป็นการตอบกลับทราฟฟิก หรือการเรียกใช้เฉพาะ API Port ที่ได้รับอนุญาตอย่างเข้มงวด</li>
      <li>แพ็กเก็ตที่พยายามเชื่อมต่อโดยตรงถูก Internal Firewall ดรอปทิ้งทั้งหมด และส่งสัญญาณแจ้งเตือนไปยังระบบ SIEM</li>
    </ul>
  </div>
  <div class="reading-example-step"><strong>4. ผลลัพธ์และบทเรียน (Security Impact):</strong> การบุกรุกถูกกักบริเวณ (Contained) ไว้เฉพาะใน DMZ เท่านั้น เครือข่ายภายในและฐานข้อมูลหลักไม่ได้รับความเสียหาย ทีม CSIRT สามารถตัดการเชื่อมต่อเว็บเซิร์ฟเวอร์ที่ถูกเจาะเพื่อล้างระบบและติดตั้งใหม่ได้อย่างปลอดภัย</div>
  <div class="reading-example-takeaway">บทเรียนสำคัญ (Key Takeaway): วัตถุประสงค์หลักของ DMZ คือการสร้างเขตกันชนเพื่อวางเซิร์ฟเวอร์ที่ต้องเปิดสู่สาธารณะ หากเซิร์ฟเวอร์ใน DMZ ถูกยึด กฎไฟร์วอลล์ชั้นในที่บังคับใช้และทดสอบช่วยจำกัดการเข้าถึงเครือข่ายภายใน แต่เส้นทางที่อนุญาตหรือมาตรการที่ถูกเจาะยังเป็นความเสี่ยง (Enforced inner-boundary policy limits reachability; it does not guarantee containment)</div>
</div>
<h3 id="topic-4-2-vlans-routing">4.2.4 Virtual Local Area Networks (VLANs) &amp; Routing: เครือข่ายเสมือนระดับสวิตช์</h3>

**VLAN (Virtual Local Area Network)** คือเทคโนโลยีในระดับ **Data Link Layer (Layer 2)** ที่ใช้สวิตช์ทางกายภาพเพียงตัวเดียวในการแบ่งแยกพอร์ตออกเป็นเครือข่ายเชิงตรรกะหลายเครือข่ายเสมือนมีสวิตช์แยกต่างหากจากกัน

<h4 class="reading-concept-group-title">คุณลักษณะสำคัญของ VLAN:</h4>
<section class="reading-concept-unit">
<h5>มาตรฐาน IEEE 802.1Q:</h5>

สวิตช์จะทำการแท็กหมายเลข VLAN ID (ขนาด 12 บิต รองรับ VLAN ได้ตั้งแต่ 1 ถึง 4,094) ลงใน Ethernet Frame ระหว่างพอร์ตที่เป็น **Trunk Link**

</section>

<section class="reading-concept-unit">
<h5>แยก Broadcast Domain:</h5>

คอมพิวเตอร์ที่อยู่ใน VLAN ต่างกันจะไม่สามารถสื่อสารหากันได้ในระดับ Layer 2 และการส่งสัญญาณ Broadcast จะถูกกักไว้เฉพาะภายใน VLAN ของตนเองเท่านั้น

</section>

<section class="reading-concept-unit">
<h5>Inter-VLAN Routing:</h5>

หากอุปกรณ์ต่าง VLAN ต้องการสื่อสารหากัน จำเป็นต้องส่งข้อมูลขึ้นไปยังอุปกรณ์ระดับ **Layer 3 (Router หรือ Layer 3 Switch)** เพื่อทำการจัดเส้นทาง ซึ่งเป็นจุดที่องค์กรสามารถติดตั้งไฟร์วอลล์หรือ Access Control Lists (ACLs) เพื่อควบคุมความปลอดภัยได้

</section>

<div class="reading-example-box">
  <div class="reading-example-title">สถานการณ์ตัวอย่างในโลกจริง (Realistic Operational Scenario): การแบ่งแยก Workstation VLAN ออกจาก Server VLAN ด้วย Layer 3 Firewall</div>
  <div class="reading-example-step"><strong>1. สถานการณ์เริ่มต้น (Initial Situation):</strong> สำนักงานแห่งหนึ่งมีพนักงาน 200 คนใช้อุปกรณ์คอมพิวเตอร์และโน้ตบุ๊ก โดยในเครือข่ายเดียวกันมีเซิร์ฟเวอร์เก็บข้อมูลการเงินและระบบเงินเดือนของบริษัท</div>
  <div class="reading-example-step"><strong>2. การจัดทำ VLAN Segmentation (Logical Separation):</strong>
    <ul>
      <li>ผู้ดูแลระบบเครือข่ายทำการแยกเครือข่ายออกเป็น 2 VLANs บนสวิตช์หลัก: <strong>VLAN 10 (Workstations พนักงาน)</strong> และ <strong>VLAN 20 (Financial Servers)</strong></li>
      <li>การทำ VLAN ช่วยแยก Broadcast Domain ทำให้การแพร่สัญญาณขยะหรือมัลแวร์แบบ ARP Spoofing ใน VLAN 10 ไม่สามารถล้นข้ามไปยัง VLAN 20 ได้ในระดับ Layer 2</li>
    </ul>
  </div>
  <div class="reading-example-step"><strong>3. การควบคุมความปลอดภัยที่จุด Inter-VLAN Routing (Layer 3 Enforcement):</strong>
    <ul>
      <li>พนักงานบางคนเข้าใจผิดว่าเพียงแค่ตั้ง VLAN แยกกันก็ปลอดภัยแล้ว แต่ในความเป็นจริง หากมี Router เชื่อมต่อระหว่าง VLAN ทราฟฟิกจะวิ่งข้ามหากันได้หากไม่มีการควบคุม</li>
      <li>ผู้ดูแลระบบจึงกำหนดให้เส้นทาง Inter-VLAN Routing ต้องวิ่งผ่าน <strong>Next-Generation Firewall</strong> และกำหนด Access Control List (ACL): ห้ามเครื่องใน VLAN 10 เชื่อมต่อเข้าพอร์ตบริหารจัดการ (SSH/RDP) ของ VLAN 20 โดยเด็ดขาด และอนุญาตให้เข้าถึงเฉพาะพอร์ตแอปพลิเคชันการเงินที่ผ่านการยืนยันตัวตนแล้วเท่านั้น</li>
    </ul>
  </div>
  <div class="reading-example-takeaway">บทเรียนสำคัญ (Key Takeaway): VLAN ช่วยแบ่งแยกทราฟฟิกในระดับ Layer 2 (Data Link) และแยก Broadcast Domain แต่ไม่ได้ทำหน้าที่เป็นตัวกรองความปลอดภัยโดยอัตโนมัติ การควบคุมความปลอดภัยระหว่าง VLAN ที่แท้จริงต้องอาศัยอุปกรณ์ระดับ Layer 3 (Router หรือ Firewall) ที่มี ACLs หรือนโยบายความปลอดภัยคอยตรวจสอบและคัดกรองทราฟฟิกข้าม VLAN</div>
</div>
<h3 id="topic-4-2-microsegmentation">4.2.5 Micro-Segmentation &amp; East-West Traffic Control: การแบ่งส่วนเครือข่ายระดับย่อย</h3>

ในศูนย์ข้อมูลคลาวด์และสถาปัตยกรรมแอปพลิเคชันยุคใหม่ ทราฟฟิกส่วนใหญ่ไม่ได้วิ่งเข้าออกจากภายนอก (North-South Traffic) แต่เป็นการสื่อสารระหว่างเซิร์ฟเวอร์ด้วยกันเองภายในศูนย์ข้อมูล (**East-West Traffic**)

<h4 class="reading-concept-group-title">Micro-Segmentation:</h4>
คือแนวปฏิบัติในการแบ่งส่วนความปลอดภัยลงลึกไปถึงระดับเวิร์กโหลดเดี่ยว (Workload-level), เครื่องเสมือนเดี่ยว (VM-level), หรือคอนเทนเนอร์เดี่ยว (Container-level) โดยอาศัยเทคโนโลยี Software-Defined Networking (SDN) และ Host-Based Firewalls

<h4 class="reading-concept-group-title">ประโยชน์ในระบบ Multi-Tier Architecture:</h4>
ในระบบเว็บแอปพลิเคชันแบบ 3 ชั้น (Web Tier → Application Tier → Database Tier):
- Web Tier ได้รับอนุญาตให้สื่อสารกับ Application Tier เฉพาะพอร์ต API ที่กำหนดเท่านั้น
- Web Tier **ไม่ได้รับอนุญาตให้เชื่อมต่อไปยัง Database Tier โดยตรง**
- เซิร์ฟเวอร์ใน Web Tier ด้วยกันเองไม่สามารถสื่อสารข้ามหากันได้ (Peer-to-Peer Isolation) ทำให้เมื่อเว็บเซิร์ฟเวอร์เครื่องหนึ่งถูกเจาะระบบ ผู้โจมตีไม่สามารถเคลื่อนที่ในแนวราบไปยังเซิร์ฟเวอร์เครื่องอื่นในระดับเดียวกันได้
<h3 id="topic-4-2-defense-in-depth">4.2.6 Defense in Depth Layered Strategy: การป้องกันแบบเชิงลึกหลายชั้น</h3>

**Defense in Depth (หรือ Layered Defense)** คือปรัชญาและกลยุทธ์การออกแบบความมั่นคงปลอดภัยที่วางมาตรการควบคุมและป้องกันซ้อนกันหลายระดับชั้น เพื่อให้มั่นใจว่า **มาตรการที่เสริมกันอาจช่วยลดโอกาสและผลกระทบเมื่อบางส่วนล้มเหลว แต่ยังอาจมีจุดพึ่งพาร่วมหรือเส้นทางที่ผู้โจมตีใช้ได้ จึงไม่รับประกันว่าชั้นถัดไปจะป้องกันได้เสมอ / Complementary controls can reduce risk, but shared dependencies and remaining paths can still fail.**

<div class="reading-semantic-diagram" data-diagram="defenseInDepthLayers"></div>

ลำดับชั้นการป้องกัน 5 ระดับ (ตัวอย่างกลุ่มมาตรการที่ทำงานร่วมกัน (Complementary Control Groups) ไม่ใช่จำนวนชั้นหรือเส้นทางตายตัว):
<section class="reading-concept-unit">
<h4>Perimeter Security (ชั้นขอบเขตภายนอก):</h4>

ปราการด่านแรกคัดกรองภัยคุกคามจากอินเทอร์เน็ต เช่น Edge Firewalls, DDoS Mitigation (Cloudflare/Akamai), Border Routers, และ External IDS/IPS

</section>

<section class="reading-concept-unit">
<h4>Network Security (ชั้นเครือข่าย):</h4>

ควบคุมและกักบริเวณทราฟฟิกภายใน เช่น การแบ่ง VLAN, สถาปัตยกรรม DMZ, Micro-Segmentation, Inter-VLAN ACLs, และ VPN Enclaves

</section>

<section class="reading-concept-unit">
<h4>Endpoint Security (ชั้นเครื่องลูกข่ายและเซิร์ฟเวอร์):</h4>

ปกป้องอุปกรณ์ปลายทาง เช่น โปรแกรม Endpoint Detection and Response (EDR), Host-based Firewalls, การอัปเดตระบบปฏิบัติการ (Patch Management), และการปิดฟังก์ชันที่ไม่จำเป็น (System Hardening)

</section>

<section class="reading-concept-unit">
<h4>Application Security (ชั้นซอฟต์แวร์ประยุกต์):</h4>

ปกป้องโปรแกรมและข้อมูลขณะประมวลผล เช่น Web Application Firewall (WAF), การตรวจสอบข้อมูลนำเข้า (Input Validation), วงจรการพัฒนาซอฟต์แวร์ที่ปลอดภัย (Secure SDLC), และการยืนยันตัวตนแบบหลายปัจจัย (MFA)

</section>

<section class="reading-concept-unit">
<h4>Data Security (ชั้นข้อมูล — หัวใจสำคัญที่สุด):</h4>

ปกป้องทรัพย์สินสารสนเทศอันมีค่า เช่น การเข้ารหัสข้อมูลขณะพัก (Encryption at Rest) และขณะส่ง (Encryption in Transit), การบริหารจัดการสิทธิ์ขั้นต่ำ (PoLP), และการสำรองข้อมูลที่ไม่สามารถแก้ไขได้ (Immutable Backups)

</section>
<h3 id="topic-4-2-zero-trust">4.2.7 Zero Trust Architecture (ZTA) in Networking: สถาปัตยกรรมแบบไม่ไว้วางใจสิ่งใด</h3>

สถาปัตยกรรมแบบเดิมยึดแนวคิด **Perimeter Security ("Castle-and-Moat")** ซึ่งถือว่าผู้ใช้หรืออุปกรณ์ใดก็ตามที่อยู่ "ภายใน" เครือข่ายองค์กร เป็นสิ่งที่ไว้วางใจได้โดยปริยาย (Implicit Trust) แต่เมื่อเครือข่ายขยายตัวสู่คลาวด์และการทำงานจากระยะไกล ขอบเขตแบบเดิมจึงไม่สามารถปกป้องระบบได้อีกต่อไป

<h4 class="reading-concept-group-title">Zero Trust Architecture (ZTA) ตามมาตรฐาน NIST SP 800-207:</h4>
ยึดถือคติพจน์ประจำใจคือ **"Never Trust, Always Verify" (ไม่ไว้วางใจสิ่งใด ต้องตรวจสอบและยืนยันตัวตนทุกครั้งเสมอ)**

<h4 class="reading-concept-group-title">หลักการเสาหลักของ Zero Trust:</h4>
<section class="reading-concept-unit">
<h5>ไม่มีความไว้วางใจโดยปริยายจากตำแหน่งที่ตั้ง:</h5>

การเชื่อมต่อสาย LAN ในสำนักงาน หรือการต่อผ่าน VPN ภายใน ไม่ได้หมายความว่าจะได้รับความไว้วางใจ

</section>

<section class="reading-concept-unit">
<h5>ยืนยันตัวตนอย่างชัดเจนตามบริบท (Verify Explicitly):</h5>

การอนุญาตให้เข้าถึงทรัพยากรต้องประเมินปัจจัยหลากหลายด้านอย่างไดนามิก เช่น ตัวตนของผู้ใช้ (User Identity), ความสมบูรณ์ของอุปกรณ์ (Device Health), ตำแหน่งที่ตั้ง (Geolocation), และพฤติกรรมการใช้งาน

</section>

<section class="reading-concept-unit">
<h5>การเข้าถึงด้วยสิทธิ์ขั้นต่ำเสมอ (Use Least Privileged Access):</h5>

กำหนดสิทธิ์แบบ Just-in-Time (JIT) และ Just-Enough-Access (JEA)

</section>

<section class="reading-concept-unit">
<h5>สันนิษฐานไว้ก่อนเสมอว่าระบบถูกเจาะแล้ว (Assume Breach):</h5>

ออกแบบระบบโดยคิดเสมอว่าผู้โจมตีแฝงตัวอยู่ในเครือข่ายแล้ว เพื่อผลักดันให้เกิดการแบ่งส่วนเครือข่ายย่อย การเข้ารหัสข้อมูลแบบต้นทางถึงปลายทาง และการตรวจสอบบันทึกเหตุการณ์อย่างต่อเนื่อง

</section>

</section>

<section class="reading-objective-section reading-structured-objective" id="obj-4-3">

## Objective 4.3: Understand Cloud Security

<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>การประมวลผลแบบคลาวด์นำมาซึ่งความยืดหยุ่นและการประหยัดต่อขนาด แต่ก็เปลี่ยนโฉมหน้าของความรับผิดชอบด้านความมั่นคงปลอดภัยไปอย่างสิ้นเชิง:</p>

<h3 id="topic-4-3-cloud-characteristics" style="margin-top:var(--space-xl)">4.3.1 Cloud Computing Foundations &amp; 5 Characteristics: คุณลักษณะสำคัญ 5 ประการ</h3>

**Cloud computing** คือการส่งมอบทรัพยากรและบริการประมวลผล เช่น compute, storage, network และแอปพลิเคชัน ผ่านเครือข่าย (มักเป็นอินเทอร์เน็ต) ในเวลาและสถานที่ที่ต้องการ ผู้ใช้ไม่ต้องเป็นเจ้าของหรือดูแลฮาร์ดแวร์ทั้งหมดเอง

มาตรฐาน **NIST SP 800-145** อธิบาย cloud ว่าเป็นโมเดลที่ให้เข้าถึงพูลทรัพยากรที่ตั้งค่าได้ผ่านเครือข่ายตามต้องการ และจัดสรรหรือคืนทรัพยากรได้รวดเร็วโดยแทบไม่ต้องให้ผู้ให้บริการเข้ามาดำเนินการ ระบบที่จะนับเป็น cloud ตามนิยามนี้ต้องมี **คุณลักษณะจำเป็นครบทั้ง 5 ประการ** ข้อใดข้อหนึ่งเพียงลำพังยังไม่พอ

ทำไมต้องรู้ครบทั้งห้าข้อ: เพราะใช้แยก cloud ออกจากระบบที่ดูคล้ายกัน เช่น ศูนย์ข้อมูลที่ใช้ virtualization แต่ผู้ใช้ต้องเปิด ticket แล้วรอเจ้าหน้าที่สร้าง VM ให้หลายวัน ระบบนั้นมีการรวมทรัพยากร (Resource Pooling) แต่ขาด On-Demand Self-Service และ Rapid Elasticity จึงยังไม่ใช่ cloud ตามนิยามนี้ อ่านแต่ละข้อด้านล่างโดยดูว่ามัน **ตอบคำถามอะไร** แล้วจะแยกข้อที่คล้ายกันได้ง่ายขึ้น

<h4 style="margin-top:var(--space-xl)">ห้าคุณลักษณะจำเป็น (Five Essential Characteristics)</h4>

<div style="display:flex;gap:var(--space-sm);align-items:flex-start;margin-top:var(--space-lg)"><svg class="re-icon" data-icon="mouse-pointer-click" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><path d="M14 4.1 12 6"/><path d="m5.1 8-2.9-.8"/><path d="m6 12-1.9 2"/><path d="M7.2 2.2 8 5.1"/><path d="M9.04 9.69a.5.5 0 0 1 .65-.65l11 4.5a.5.5 0 0 1-.07.95l-4.35 1.04a1 1 0 0 0-.74.74l-1.04 4.35a.5.5 0 0 1-.95.07z"/></svg><div style="min-width:0"><p style="margin:0"><strong>On-Demand Self-Service</strong> · การบริการตนเองตามความต้องการ</p><p style="margin:var(--space-xs) 0 0">ผู้ใช้ร้องขอ จัดสรร และปรับทรัพยากร เช่น เวลาเซิร์ฟเวอร์หรือพื้นที่จัดเก็บ ได้ด้วยตนเองผ่าน portal หรือ API โดยไม่ต้องรอให้เจ้าหน้าที่ของผู้ให้บริการดำเนินการให้</p><p style="margin:var(--space-xs) 0 0"><span style="color:var(--text-dim)">ตัวอย่าง</span> — นักพัฒนาสร้าง VM ผ่าน portal ตอนตีสองได้ทันทีด้วยบัญชีที่มีสิทธิ์และวิธีชำระเงิน</p><p style="margin:var(--space-xs) 0 0"><span style="color:var(--text-dim)">แยกให้ออก</span> — คำถามว่า <em>ใครเป็นคนกด</em> และ <em>ต้องรอคนอื่นหรือไม่</em> ชี้ไปที่ข้อนี้ ส่วนการวัดว่าใช้ไปเท่าไรคือ Measured Service</p></div></div>
<div style="display:flex;gap:var(--space-sm);align-items:flex-start;margin-top:var(--space-lg)"><svg class="re-icon" data-icon="globe" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg><div style="min-width:0"><p style="margin:0"><strong>Broad Network Access</strong> · การเข้าถึงผ่านเครือข่ายอย่างกว้างขวาง</p><p style="margin:var(--space-xs) 0 0">บริการเข้าถึงได้ผ่านเครือข่ายด้วยกลไกและมาตรฐานทั่วไป รองรับอุปกรณ์หลากหลาย เช่น แล็ปท็อป สมาร์ตโฟน แท็บเล็ต และเวิร์กสเตชัน</p><p style="margin:var(--space-xs) 0 0"><span style="color:var(--text-dim)">ตัวอย่าง</span> — พนักงานเปิดแอป SaaS เดียวกันจากโน้ตบุ๊กในออฟฟิศและจากมือถือระหว่างเดินทาง</p><p style="margin:var(--space-xs) 0 0"><span style="color:var(--text-dim)">แยกให้ออก</span> — ข้อนี้พูดถึง <em>ช่องทางเข้าถึง</em> ไม่ได้รับประกันความปลอดภัยของช่องทาง การเข้ารหัสและการยืนยันตัวตนยังต้องตั้งค่าแยก</p></div></div>
<div style="display:flex;gap:var(--space-sm);align-items:flex-start;margin-top:var(--space-lg)"><svg class="re-icon" data-icon="server" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg><div style="min-width:0"><p style="margin:0"><strong>Resource Pooling</strong> · การรวมทรัพยากรเป็นพูลกลาง</p><p style="margin:var(--space-xs) 0 0">ผู้ให้บริการรวมฮาร์ดแวร์ พื้นที่จัดเก็บ และเครือข่ายเป็นพูลเพื่อให้บริการลูกค้าหลายรายพร้อมกันแบบ <strong>Multi-Tenancy</strong> โดยมีการแยกเชิงตรรกะ (logical isolation) ทรัพยากรถูกจัดสรรและเรียกคืนแบบไดนามิก ลูกค้ามักไม่รู้หรือควบคุมตำแหน่งกายภาพที่แน่นอนของเซิร์ฟเวอร์ แต่เลือกตำแหน่งได้ในระดับนามธรรม เช่น ประเทศหรือ Region</p><p style="margin:var(--space-xs) 0 0"><span style="color:var(--text-dim)">ตัวอย่าง</span> — VM ของลูกค้าหลายองค์กรรันบน physical host ชุดเดียวกัน แต่ hypervisor แยก virtual disk และ network policy ของแต่ละรายออกจากกัน</p><p style="margin:var(--space-xs) 0 0"><span style="color:var(--text-dim)">แยกให้ออก</span> — Resource Pooling ตอบว่า <em>ใช้ทรัพยากรร่วมกันอย่างไร</em> ส่วน Rapid Elasticity ตอบว่า <em>ขยายหรือหดได้เร็วแค่ไหน</em> และฮาร์ดแวร์ที่ใช้ร่วมกันไม่ได้แปลว่าเข้าถึงข้อมูลของกันได้</p></div></div>
<div style="display:flex;gap:var(--space-sm);align-items:flex-start;margin-top:var(--space-lg)"><svg class="re-icon" data-icon="scaling" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M14 15H9v-5"/><path d="M16 3h5v5"/><path d="M21 3 9 15"/></svg><div style="min-width:0"><p style="margin:0"><strong>Rapid Elasticity</strong> · ความยืดหยุ่นที่รวดเร็ว</p><p style="margin:var(--space-xs) 0 0">จัดสรรและคืนทรัพยากรได้อย่างรวดเร็วให้สอดคล้องกับความต้องการจริง ทั้งขยาย (Scale Up / Scale Out) และลดขนาด (Scale Down / Scale In) NIST ระบุว่าการปรับนี้ <strong>เป็นอัตโนมัติในบางกรณี</strong> ไม่ใช่ทุกกรณี ในมุมผู้ใช้ ทรัพยากรที่ขอได้จึงดูเหมือนไม่จำกัด</p><p style="margin:var(--space-xs) 0 0"><span style="color:var(--text-dim)">ตัวอย่าง</span> — ร้านค้าออนไลน์เพิ่ม VM จาก 2 เป็น 10 เครื่องช่วง Flash Sale แล้วลดกลับเหลือ 2 เครื่องหลังจบโปรโมชัน</p><p style="margin:var(--space-xs) 0 0"><span style="color:var(--text-dim)">แยกให้ออก</span> — การปรับด้วยมือผ่าน portal ก็แสดง Elasticity ได้ หากจัดสรรและคืนได้เร็วตามความต้องการ Auto-scaling เป็นวิธีที่พบบ่อย แต่ไม่ใช่เงื่อนไขบังคับ</p></div></div>
<div style="display:flex;gap:var(--space-sm);align-items:flex-start;margin-top:var(--space-lg)"><svg class="re-icon" data-icon="gauge" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg><div style="min-width:0"><p style="margin:0"><strong>Measured Service</strong> · บริการที่วัดปริมาณได้</p><p style="margin:var(--space-xs) 0 0">ระบบมีมิเตอร์วัดการใช้ทรัพยากรในระดับที่เหมาะกับบริการ เช่น ปริมาณการประมวลผล พื้นที่จัดเก็บ ปริมาณข้อมูลรับส่ง หรือจำนวนบัญชีผู้ใช้ การใช้งานจึง <strong>ตรวจวัด ควบคุม และรายงานได้</strong> อย่างโปร่งใสทั้งฝั่งผู้ให้บริการและลูกค้า</p><p style="margin:var(--space-xs) 0 0"><span style="color:var(--text-dim)">ตัวอย่าง</span> — Dashboard แสดงชั่วโมงประมวลผลและพื้นที่จัดเก็บของแต่ละแผนก เพื่อคิดค่าบริการตามการใช้งานจริง (<strong>Pay-as-you-go</strong>) หรือ chargeback ภายในองค์กร</p><p style="margin:var(--space-xs) 0 0"><span style="color:var(--text-dim)">แยกให้ออก</span> — การคิดเงินตามการใช้งานเป็นผลที่พบบ่อยของการวัด แต่ไม่ใช่รูปแบบราคาเดียว บางบริการคิดแบบ subscription, reserved หรือ committed use โดยยังวัดการใช้งานอยู่</p></div></div>

<h4 style="margin-top:var(--space-xl)">Resource Pooling: ใช้ฮาร์ดแวร์ร่วมกัน แต่ไม่ใช้ข้อมูลร่วมกัน</h4>

ภาพนี้แยกสองชั้นที่มักถูกรวมกันในความเข้าใจผิด ชั้นล่างคือ **ทรัพยากรกายภาพที่ใช้ร่วมกัน** ชั้นบนคือ **tenant ที่ถูกแยกเชิงตรรกะ** ตัวกลางที่ทำให้ทั้งสองอยู่ร่วมกันได้คือ hypervisor การจัดสรรทรัพยากร และการควบคุมการเข้าถึง

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
<svg id="d4-resource-pooling" viewBox="0 0 420 392" role="img" aria-label="Resource pooling: องค์กร A B และ C เป็น tenant แยกกัน แต่ละรายเข้าถึงเฉพาะ slot ของตนที่แยกเชิงตรรกะ ไม่มีเส้นทางข้าม tenant ทั้งหมดถูกจัดสรรผ่าน hypervisor การจัดสรร และการควบคุมการเข้าถึง บนพูล Compute Storage และ Network ร่วมกันของผู้ให้บริการใน Region ที่ลูกค้าเลือก" style="display:block;width:100%;max-width:520px;height:auto;margin:0 auto">
<g fill="var(--panel)" stroke-width="1.75"><rect x="10" y="8" width="120" height="56" rx="10" stroke="var(--re-viz-blue)"/><rect x="150" y="8" width="120" height="56" rx="10" stroke="var(--re-viz-green)"/><rect x="290" y="8" width="120" height="56" rx="10" stroke="var(--re-viz-amber)"/></g>
<g text-anchor="middle" font-size="16" style="font-weight:700"><text x="70" y="32" fill="var(--re-viz-blue)">Org A</text><text x="210" y="32" fill="var(--re-viz-green)">Org B</text><text x="350" y="32" fill="var(--re-viz-amber)">Org C</text></g>
<g text-anchor="middle" font-size="16" fill="var(--text-dim)" style="font-weight:400"><text x="70" y="54">บัญชี · IAM</text><text x="210" y="54">บัญชี · IAM</text><text x="350" y="54">บัญชี · IAM</text></g>
<rect x="4" y="88" width="412" height="298" rx="12" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"/>
<g stroke-width="2"><line x1="70" y1="64" x2="70" y2="104" stroke="var(--re-viz-blue)"/><line x1="210" y1="64" x2="210" y2="104" stroke="var(--re-viz-green)"/><line x1="350" y1="64" x2="350" y2="104" stroke="var(--re-viz-amber)"/></g>
<g><polygon points="70,112 64,102 76,102" fill="var(--re-viz-blue)"/><polygon points="210,112 204,102 216,102" fill="var(--re-viz-green)"/><polygon points="350,112 344,102 356,102" fill="var(--re-viz-amber)"/></g>
<g fill="var(--panel)" stroke-width="1.5" stroke-dasharray="5 4"><rect x="14" y="112" width="112" height="64" rx="8" stroke="var(--re-viz-blue)"/><rect x="154" y="112" width="112" height="64" rx="8" stroke="var(--re-viz-green)"/><rect x="294" y="112" width="112" height="64" rx="8" stroke="var(--re-viz-amber)"/></g>
<g text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:600"><text x="70" y="140">VM · data A</text><text x="210" y="140">VM · data B</text><text x="350" y="140">VM · data C</text></g>
<g text-anchor="middle" font-size="16" fill="var(--text-dim)" style="font-weight:400"><text x="70" y="164">แยกเชิงตรรกะ</text><text x="210" y="164">แยกเชิงตรรกะ</text><text x="350" y="164">แยกเชิงตรรกะ</text></g>
<g text-anchor="middle" font-size="17" fill="var(--re-viz-red)" style="font-weight:700"><text x="140" y="150">✕</text><text x="280" y="150">✕</text></g>
<g stroke="var(--text-dim)" stroke-width="1.5"><line x1="70" y1="176" x2="70" y2="196"/><line x1="210" y1="176" x2="210" y2="196"/><line x1="350" y1="176" x2="350" y2="196"/></g>
<rect x="14" y="196" width="392" height="40" rx="8" fill="var(--panel)" stroke="var(--text-dim)" stroke-width="1.5"/>
<text x="210" y="221" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:600">Hypervisor · การจัดสรร · การควบคุมการเข้าถึง</text>
<g stroke="var(--text-dim)" stroke-width="1.5"><line x1="70" y1="236" x2="70" y2="252"/><line x1="210" y1="236" x2="210" y2="252"/><line x1="350" y1="236" x2="350" y2="252"/></g>
<g fill="var(--panel)" stroke="var(--line)" stroke-width="1.5"><rect x="14" y="252" width="112" height="76" rx="8"/><rect x="154" y="252" width="112" height="76" rx="8"/><rect x="294" y="252" width="112" height="76" rx="8"/></g>
<g transform="translate(58 262) scale(1)" fill="none" stroke="var(--text-dim)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></g>
<g transform="translate(198 262) scale(1)" fill="none" stroke="var(--text-dim)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></g>
<g transform="translate(338 262) scale(1)" fill="none" stroke="var(--text-dim)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></g>
<g text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:600"><text x="70" y="314">Compute</text><text x="210" y="314">Storage</text><text x="350" y="314">Network</text></g>
<text x="210" y="356" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:600">พูลทรัพยากรกายภาพที่ใช้ร่วมกันของผู้ให้บริการ</text>
<text x="210" y="376" text-anchor="middle" font-size="16" fill="var(--text-dim)" style="font-weight:400">ลูกค้าเลือกได้ระดับ Region ไม่ใช่เครื่องจริง</text>
</svg>
<figcaption>เส้นจากแต่ละองค์กรลงไปถึงเฉพาะ slot ของตนเอง เครื่องหมาย ✕ คือไม่มีเส้นทางข้าม tenant ฮาร์ดแวร์ใช้ร่วมกันได้ แต่ข้อมูลและสิทธิ์ไม่ได้ใช้ร่วมกัน</figcaption>
</figure>

Multi-tenancy จึงต้องมี control ที่กันไม่ให้ tenant หนึ่งเข้าถึงข้อมูลของอีก tenant ความรับผิดชอบนี้ไม่ได้อยู่ฝ่ายเดียว ผู้ให้บริการแยก tenant ในชั้นที่ตนบริหาร ส่วนลูกค้าต้องตั้งสิทธิ์ IAM และการแชร์ข้อมูลของตนไม่ให้เปิดกว้างเกินจำเป็น

<h4 style="margin-top:var(--space-xl)">Rapid Elasticity: เมื่อความจุคงที่ไม่ทัน Demand</h4>

อ่านตารางจาก Demand น้อยไปมาก แล้วดูว่าความจุคงที่เริ่มรับไม่ไหวที่จุดใด ขณะที่ Auto-scaling ปรับจำนวน instance ตาม Demand ทั้งขาขึ้นและขาลง

<div class="re-interactive" data-re-interactive="d4-elasticity-sim">
<p class="re-sim-eyebrow" lang="en">SYNTHETIC TEACHING SIMULATION · RAPID ELASTICITY</p>
<p class="re-sim-title">ความจุคงที่ 3 เครื่อง เทียบกับ Auto-scaling เมื่อ Demand เปลี่ยน</p>
<p class="re-sim-note">สมมติฐานเพื่อการสอน ไม่ใช่สูตร sizing จริง: 1 instance รับได้ 100 units · Demand อยู่ระหว่าง 100–1,000 units · ความจุคงที่ = 3 instances (300 units) · Auto-scaling ปรับจำนวน instance ให้ครอบคลุม Demand (ปัดขึ้นเป็นร้อย)</p>

<div class="d4-compare" style="margin-block:var(--space-lg)">
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">Demand (units) 100</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Fixed: Demand ÷ ความจุ 300</span><span style="display:block;line-height:1.6">33%</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Fixed: สถานะ</span><span style="display:block;line-height:1.6">รองรับได้ แต่จ่ายค่าเครื่องว่าง 2 เครื่อง</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Auto-scaling: instances · capacity · utilisation</span><span style="display:block;line-height:1.6">1 · 100 · 100%</span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">Demand (units) 250</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Fixed: Demand ÷ ความจุ 300</span><span style="display:block;line-height:1.6">83%</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Fixed: สถานะ</span><span style="display:block;line-height:1.6">รองรับได้</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Auto-scaling: instances · capacity · utilisation</span><span style="display:block;line-height:1.6">3 · 300 · 83%</span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">Demand (units) 300</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Fixed: Demand ÷ ความจุ 300</span><span style="display:block;line-height:1.6">100%</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Fixed: สถานะ</span><span style="display:block;line-height:1.6">เต็มพอดี ไม่มีช่องว่างเหลือ</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Auto-scaling: instances · capacity · utilisation</span><span style="display:block;line-height:1.6">3 · 300 · 100%</span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">Demand (units) 450</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Fixed: Demand ÷ ความจุ 300</span><span style="display:block;line-height:1.6">150%</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Fixed: สถานะ</span><span style="display:block;line-height:1.6"><strong>Demand เกินความจุ</strong> 150 units ไม่ได้รับบริการ</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Auto-scaling: instances · capacity · utilisation</span><span style="display:block;line-height:1.6">5 · 500 · 90%</span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">Demand (units) 700</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Fixed: Demand ÷ ความจุ 300</span><span style="display:block;line-height:1.6">233%</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Fixed: สถานะ</span><span style="display:block;line-height:1.6"><strong>Demand เกินความจุ</strong> 400 units ไม่ได้รับบริการ</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Auto-scaling: instances · capacity · utilisation</span><span style="display:block;line-height:1.6">7 · 700 · 100%</span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">Demand (units) 1,000</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Fixed: Demand ÷ ความจุ 300</span><span style="display:block;line-height:1.6">333%</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Fixed: สถานะ</span><span style="display:block;line-height:1.6"><strong>Demand เกินความจุ</strong> 700 units ไม่ได้รับบริการ</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Auto-scaling: instances · capacity · utilisation</span><span style="display:block;line-height:1.6">10 · 1,000 · 100%</span></div></div></div>
</div>

<p class="re-sim-note">อ่านตารางแบบนี้: เมื่อ Demand เกิน 300 ฝั่งความจุคงที่เริ่มทิ้งงาน ส่วนฝั่ง Auto-scaling เพิ่ม instance ตามจริง และเมื่อ Demand ลดลงก็คืนเครื่องเพื่อไม่จ่ายค่าความจุที่ไม่ได้ใช้ ระบบจริงมักตั้ง headroom และ cooldown จึงไม่วิ่งที่ 100% ตลอด</p>
</div>

<h4 style="margin-top:var(--space-xl)">Vertical vs. Horizontal Scaling</h4>

การขยายระบบทำได้สองแนวทาง ภาพ Scale up เพิ่มพลังให้เครื่องเดิม ภาพ Scale out เพิ่มจำนวนเครื่องที่ทำงานร่วมกัน

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
<div style="display:flex;flex-wrap:wrap;gap:var(--space-lg);align-items:stretch;margin-block:var(--space-lg)">
<div style="flex:1 1 280px;min-width:0"><svg id="d4-scale-vertical" viewBox="0 0 340 268" role="img" aria-label="Vertical scaling หรือ scale up และ scale down: เครื่องเดิมหนึ่งเครื่องถูกปรับขนาดจาก 2 vCPU 4 GB เป็น 8 vCPU 32 GB จำนวนเครื่องยังเป็นหนึ่ง" style="display:block;width:100%;max-width:400px;height:auto;margin:0 auto">
<text x="170" y="24" text-anchor="middle" font-size="17" fill="var(--text)" style="font-weight:700">Scale up / down</text>
<text x="170" y="48" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">ปรับทรัพยากรภายในเครื่องเดิม</text>
<rect x="34" y="146" width="92" height="52" rx="8" fill="var(--panel)" stroke="var(--text-dim)" stroke-width="2"/>
<g stroke="var(--text-dim)" stroke-width="1.5"><line x1="46" y1="164" x2="114" y2="164"/><line x1="46" y1="180" x2="114" y2="180"/></g>
<text x="80" y="222" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:600">2 vCPU · 4 GB</text>
<line x1="138" y1="172" x2="182" y2="172" stroke="var(--re-viz-blue)" stroke-width="2.5"/>
<polygon points="194,172 182,166 182,178" fill="var(--re-viz-blue)"/>
<text x="164" y="160" text-anchor="middle" font-size="15" fill="var(--re-viz-blue)" style="font-weight:600">resize</text>
<rect x="204" y="74" width="110" height="124" rx="10" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2.5"/>
<g stroke="var(--re-viz-blue)" stroke-width="1.5"><line x1="218" y1="96" x2="300" y2="96"/><line x1="218" y1="116" x2="300" y2="116"/><line x1="218" y1="136" x2="300" y2="136"/><line x1="218" y1="156" x2="300" y2="156"/><line x1="218" y1="176" x2="300" y2="176"/></g>
<text x="259" y="222" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:600">8 vCPU · 32 GB</text>
<text x="170" y="254" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">จำนวนเครื่องยังเป็น 1 เครื่อง</text>
</svg></div>
<div style="flex:1 1 280px;min-width:0"><svg id="d4-scale-horizontal" viewBox="0 0 340 268" role="img" aria-label="Horizontal scaling หรือ scale out และ scale in: load balancer กระจายงานไปยัง VM ขนาดเท่ากัน จาก 1 เครื่องเพิ่มเป็น 3 เครื่อง โดย VM 2 และ VM 3 เป็นเครื่องที่เพิ่มเข้ามา" style="display:block;width:100%;max-width:400px;height:auto;margin:0 auto">
<text x="170" y="24" text-anchor="middle" font-size="17" fill="var(--text)" style="font-weight:700">Scale out / in</text>
<text x="170" y="48" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">ปรับจำนวนเครื่องที่ทำงานร่วมกัน</text>
<rect x="18" y="142" width="96" height="52" rx="8" fill="var(--panel)" stroke="var(--text-dim)" stroke-width="2"/>
<text x="66" y="166" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:700">Load</text>
<text x="66" y="185" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:700">balancer</text>
<g stroke="var(--re-viz-blue)" stroke-width="2"><line x1="114" y1="168" x2="200" y2="92"/><line x1="114" y1="168" x2="200" y2="148"/><line x1="114" y1="168" x2="200" y2="204"/></g>
<rect x="204" y="70" width="110" height="44" rx="8" fill="var(--panel)" stroke="var(--text-dim)" stroke-width="2"/>
<rect x="204" y="126" width="110" height="44" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2" stroke-dasharray="6 4"/>
<rect x="204" y="182" width="110" height="44" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2" stroke-dasharray="6 4"/>
<g text-anchor="middle" font-size="15" style="font-weight:600"><text x="259" y="97" fill="var(--text)">VM 1</text><text x="259" y="153" fill="var(--re-viz-blue)">VM 2 · เพิ่ม</text><text x="259" y="209" fill="var(--re-viz-blue)">VM 3 · เพิ่ม</text></g>
<text x="170" y="254" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">ขนาดเครื่องเท่าเดิม จำนวนเปลี่ยน</text>
</svg></div>
</div>
<figcaption>Vertical scaling (scale up) เปลี่ยนขนาด instance · Horizontal scaling (scale out) เปลี่ยนจำนวน instance หลัง load balancer เส้นประคือเครื่องที่เพิ่มเข้ามาเมื่อ scale out และถูกคืนเมื่อ scale in</figcaption>
</figure>

<div class="d4-table" style="overflow-x:auto;margin-block:var(--space-lg);border:1px solid var(--line);border-radius:8px;background:var(--panel)"><table style="width:100%;border-collapse:collapse;font-size:0.9375rem;line-height:1.55"><thead><tr><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word;white-space:nowrap">ประเด็น</th><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Vertical (Scale Up / Down)</th><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Horizontal (Scale Out / In)</th></tr></thead><tbody><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">สิ่งที่เปลี่ยน</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">CPU, RAM หรือขนาดของ instance เดิม</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">จำนวน instance ที่รับงานร่วมกัน</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ขีดจำกัด</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ชนเพดานขนาดเครื่องใหญ่สุดที่บริการมี และการเปลี่ยนขนาดอาจต้องหยุดเครื่องชั่วคราวในบางบริการ</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">แอปต้องออกแบบให้รันหลายสำเนาได้ และต้องมีตัวกระจายงาน เช่น load balancer</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">คำในโจทย์</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">"bigger server", "more memory"</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">"add servers", "auto scaling group", "more instances"</td></tr></tbody></table></div>

<div style="display:flex;gap:var(--space-sm);align-items:flex-start;margin-block:var(--space-lg)"><svg class="re-icon" data-icon="alert-triangle" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg><p style="margin:0"><strong>Scalability ไม่ใช่คำเดียวกับ Elasticity</strong> — Scalability คือความสามารถรองรับงานที่ใหญ่ขึ้น ส่วน Elasticity คือการปรับทรัพยากรขึ้นและลงตาม Demand อย่างรวดเร็ว ระบบที่ขยายได้แต่ไม่คืนทรัพยากรเมื่อ Demand ลดลง ยังขาดครึ่งหนึ่งของ Elasticity</p></div>

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="graduation-cap" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:1px"><path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg><span>แยกคู่ที่ข้อสอบชอบสลับ</span></h4>

<div class="d4-table" style="overflow-x:auto;margin-block:var(--space-lg);border:1px solid var(--line);border-radius:8px;background:var(--panel)"><table style="width:100%;border-collapse:collapse;font-size:0.9375rem;line-height:1.55"><thead><tr><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">ถ้าโจทย์เน้นว่า...</th><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word;white-space:nowrap">ตอบ</th><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word;white-space:nowrap">ไม่ใช่</th></tr></thead><tbody><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ผู้ใช้ขอทรัพยากรเองโดยไม่ต้องรอเจ้าหน้าที่</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">On-Demand Self-Service</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Measured Service ซึ่งพูดถึงการวัดการใช้</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">มีมิเตอร์ รายงานการใช้ หรือคิดเงินตามการใช้</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Measured Service</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">On-Demand Self-Service ซึ่งพูดถึงการขอเอง</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">หลายลูกค้าใช้ฮาร์ดแวร์ชุดเดียวกันแบบแยกเชิงตรรกะ</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Resource Pooling</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Rapid Elasticity ซึ่งพูดถึงการขยายหรือหด</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ทรัพยากรเพิ่มหรือลดเร็วตาม traffic</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Rapid Elasticity</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Resource Pooling ซึ่งพูดถึงการใช้ร่วมกัน</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">เข้าถึงบริการจากหลายอุปกรณ์ผ่านเครือข่าย</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Broad Network Access</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">On-Demand Self-Service</td></tr></tbody></table></div>

<p style="margin-top:var(--space-xl);color:var(--text-dim);font-size:0.875rem">คำถามฝึกหัดที่เขียนขึ้นใหม่ (original practice questions) ไม่ใช่ข้อสอบจริงของ ISC2 · ตอบได้ครั้งแรกนับคะแนน กดปุ่มแปลภาษาไทยได้ทุกข้อ</p>

<div data-reading-quiz="d4-431-check" data-review-title="4.3.1 — Cloud Characteristics Check">
<div data-review-question="d4-431-pooling" data-review-correct="pooling">
<p lang="en" data-review-stem>A provider runs virtual machines for many customer organizations on the same physical hosts, while hypervisor and access controls keep each customer&#39;s workloads and data logically separate. <strong>Which essential characteristic does this BEST describe?</strong></p>
<p lang="th" data-review-stem-th hidden>ผู้ให้บริการรัน VM ของลูกค้าหลายองค์กรบน physical host ชุดเดียวกัน โดยมี hypervisor และ access control แยก workload และข้อมูลของลูกค้าแต่ละรายออกจากกันเชิงตรรกะ <strong>คุณลักษณะจำเป็นข้อใดอธิบายสถานการณ์นี้ได้ดีที่สุด?</strong></p>
<ol type="A"><li data-review-option="elasticity" data-review-option-th="Rapid Elasticity (ความยืดหยุ่นที่รวดเร็ว)">Rapid elasticity</li><li data-review-option="pooling" data-review-option-th="Resource Pooling (การรวมทรัพยากรเป็นพูลกลาง)">Resource pooling</li><li data-review-option="network" data-review-option-th="Broad Network Access (การเข้าถึงผ่านเครือข่ายอย่างกว้างขวาง)">Broad network access</li><li data-review-option="measured" data-review-option-th="Measured Service (บริการที่วัดปริมาณได้)">Measured service</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Resource pooling</strong></p><p lang="th" data-review-explanation>Resource Pooling คือการรวมทรัพยากรกายภาพเพื่อให้บริการลูกค้าหลายรายแบบ Multi-Tenancy โดยแยกกันเชิงตรรกะ ซึ่งตรงกับโจทย์ Rapid Elasticity พูดถึงการขยายหรือลดทรัพยากรตาม Demand ซึ่งโจทย์ไม่ได้กล่าวถึง Broad Network Access พูดถึงการเข้าถึงจากหลายอุปกรณ์ และ Measured Service พูดถึงการวัดและรายงานการใช้งาน</p></details>
</div>
<div data-review-question="d4-431-ondemand" data-review-correct="ondemand">
<p lang="en" data-review-stem>At 2 a.m., a developer creates two virtual machines through the provider&#39;s web portal using an approved account, without opening a ticket or contacting provider staff. <strong>Which characteristic is MOST directly demonstrated?</strong></p>
<p lang="th" data-review-stem-th hidden>เวลาตีสอง นักพัฒนาสร้าง VM สองเครื่องผ่านเว็บ portal ของผู้ให้บริการด้วยบัญชีที่ได้รับอนุมัติ โดยไม่ต้องเปิด ticket หรือติดต่อเจ้าหน้าที่ของผู้ให้บริการ <strong>คุณลักษณะใดแสดงออกมาโดยตรงมากที่สุด?</strong></p>
<ol type="A"><li data-review-option="measured" data-review-option-th="Measured Service (บริการที่วัดปริมาณได้)">Measured service</li><li data-review-option="elasticity" data-review-option-th="Rapid Elasticity (ความยืดหยุ่นที่รวดเร็ว)">Rapid elasticity</li><li data-review-option="pooling" data-review-option-th="Resource Pooling (การรวมทรัพยากรเป็นพูลกลาง)">Resource pooling</li><li data-review-option="ondemand" data-review-option-th="On-Demand Self-Service (การบริการตนเองตามความต้องการ)">On-demand self-service</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>On-demand self-service</strong></p><p lang="th" data-review-explanation>จุดตัดสินคือผู้ใช้จัดสรรทรัพยากรได้เองทันทีโดยไม่ต้องให้เจ้าหน้าที่ของผู้ให้บริการเข้ามาดำเนินการ ซึ่งคือ On-Demand Self-Service แม้ VM ที่สร้างจะถูกวัดการใช้งาน (Measured Service) และมาจากพูลร่วม (Resource Pooling) แต่โจทย์เน้นการขอเอง ส่วน Rapid Elasticity ต้องมีการปรับขยายหรือลดตาม Demand ซึ่งไม่ได้เป็นประเด็นหลักที่นี่</p></details>
</div>
</div>

<h3 id="topic-4-3-service-models" style="margin-top:clamp(var(--space-xl), 4vw, var(--space-2xl));padding-top:clamp(var(--space-md), 2.5vw, var(--space-lg));border-top:1px solid var(--line)">4.3.2 Cloud Service Models (IaaS, PaaS, SaaS, FaaS): รูปแบบการให้บริการคลาวด์</h3>

Service model ตอบคำถามว่า **ลูกค้าเช่าอะไร** และ **ลูกค้ายังต้องบริหารชั้นใดเอง** NIST SP 800-145 กำหนดโมเดลบริการไว้สามแบบ คือ IaaS, PaaS และ SaaS ส่วน **FaaS (Serverless)** เป็นแนวทางสมัยใหม่ที่ผู้ให้บริการและเนื้อหาสอบ ISC2 CC 2026 กล่าวถึงเพิ่มเติม ไม่ใช่โมเดลที่สี่ใน NIST

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="server" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:1px"><rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg><span>IaaS (Infrastructure as a Service) — เช่าโครงสร้างพื้นฐาน</span></h4>

จุดประสงค์คือได้ **virtual server, storage และ networking** ที่ควบคุมได้ลึก โดยไม่ต้องดูแลศูนย์ข้อมูลเอง เหมาะเมื่อองค์กรต้องควบคุม OS หรือการตั้งค่าเครือข่ายในระดับสูง

<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="users" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><span><strong>ลูกค้าดูแล</strong> — ระบบปฏิบัติการ (Guest OS) การติดตั้ง Security Patch มิดเดิลแวร์ แอปพลิเคชัน ข้อมูล การเข้าถึงของผู้ใช้ และการตั้งค่าต่าง ๆ</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="building" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg><span><strong>ผู้ให้บริการ (CSP) ดูแล</strong> — ศูนย์ข้อมูล ฮาร์ดแวร์ เครือข่ายกายภาพ และระบบเวอร์ชวลไลเซชัน (Hypervisor)</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="target" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg><span><strong>เลือกเมื่อ</strong> — ต้องควบคุม OS ติดตั้งซอฟต์แวร์เฉพาะ หรือย้ายระบบเดิมขึ้นคลาวด์แบบ lift-and-shift โดยยอมรับภาระ patch และ hardening เอง</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="tag" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.25"/></svg><span><strong>ตัวอย่าง</strong> — Amazon EC2, Microsoft Azure Virtual Machines, Google Compute Engine (GCE)</span></li>
</ul>

จำง่าย ๆ: เช่า infrastructure แล้วบริหาร OS และแอปเอง IaaS จึงเป็นโมเดลที่ลูกค้ามีหน้าที่ด้านความปลอดภัยมากที่สุดในสามโมเดลของ NIST

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="layers" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:1px"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg><span>PaaS (Platform as a Service) — Deploy บนแพลตฟอร์มสำเร็จรูป</span></h4>

จุดประสงค์คือให้ทีม **พัฒนา ทดสอบ และ Deploy แอปพลิเคชัน** ได้โดยไม่ต้องจัดการโครงสร้างพื้นฐานด้านล่าง แพลตฟอร์มมีเครื่องมือ framework และ runtime environment ที่จำเป็นมาให้

<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="users" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><span><strong>ลูกค้าดูแล</strong> — โค้ดแอปพลิเคชัน (Application Code) การ Deploy ความปลอดภัยของแอปและข้อมูล ตัวตนผู้ใช้ และการตั้งค่าที่ตนควบคุม</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="building" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg><span><strong>ผู้ให้บริการดูแล</strong> — ฮาร์ดแวร์ เครือข่าย ระบบปฏิบัติการ runtime มิดเดิลแวร์ และการอัปเดตแพลตฟอร์ม</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="target" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg><span><strong>เลือกเมื่อ</strong> — ทีมต้องการโฟกัสที่โค้ดและ deploy ได้เร็ว ไม่อยากดูแล OS และ runtime โดยยอมรับว่าควบคุมแพลตฟอร์มได้น้อยลงและต้องทำตามข้อจำกัดของแพลตฟอร์ม</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="tag" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.25"/></svg><span><strong>ตัวอย่าง</strong> — AWS Elastic Beanstalk, Google App Engine, Microsoft Azure App Service</span></li>
</ul>

<div style="display:flex;gap:var(--space-sm);align-items:flex-start;margin-block:var(--space-lg)"><svg class="re-icon" data-icon="alert-triangle" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg><p style="margin:0"><strong>รายละเอียดขึ้นกับบริการ</strong> — ใน AWS Elastic Beanstalk ลูกค้ายังต้องเลือกเวอร์ชันแพลตฟอร์มที่รองรับ ตั้งค่าว่าจะรับการอัปเดตแพลตฟอร์มแบบใด และย้ายไป platform branch ใหม่เมื่อ branch เดิมถูกเลิกสนับสนุน PaaS จึงไม่ได้แปลว่าลูกค้าไม่ต้องตัดสินใจเรื่อง runtime เลย</p></div>

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="app-window" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:1px"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 4v4"/><path d="M2 8h20"/><path d="M6 4v4"/></svg><span>SaaS (Software as a Service) — ใช้ซอฟต์แวร์สำเร็จรูป</span></h4>

จุดประสงค์คือ **ใช้แอปพลิเคชันที่พร้อมใช้งานทันที** ผ่านเว็บเบราว์เซอร์หรือแอป ผู้ให้บริการบริหารทุกชั้นตั้งแต่ฮาร์ดแวร์ ระบบปฏิบัติการ จนถึงตัวแอปพลิเคชัน รวมถึงการบำรุงรักษา อัปเดต และ patch

<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="users" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><span><strong>ลูกค้าดูแล</strong> — ข้อมูลของตนเอง การจัดการสิทธิ์การเข้าถึงของผู้ใช้ (User Access Management) นโยบายและการตั้งค่าที่แอปเปิดให้ปรับ และการปฏิบัติตามข้อกำหนดในส่วนของตน</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="building" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg><span><strong>ผู้ให้บริการดูแล</strong> — แอปพลิเคชัน แพลตฟอร์ม โครงสร้างพื้นฐาน รวมถึงการบำรุงรักษาและอัปเดต</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="target" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg><span><strong>เลือกเมื่อ</strong> — ต้องการฟังก์ชันธุรกิจมาตรฐาน เช่น อีเมล เอกสาร หรือ CRM ที่ใช้ได้ทันที โดยยอมรับว่าปรับแต่งได้เท่าที่แอปเปิดให้</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="tag" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.25"/></svg><span><strong>ตัวอย่าง</strong> — Microsoft 365, Google Workspace (Gmail), Salesforce, Dropbox</span></li>
</ul>

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="zap" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:1px"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg><span>FaaS / Serverless (Function as a Service) — รันโค้ดเมื่อมีเหตุการณ์</span></h4>

จุดประสงค์คือรัน **ฟังก์ชันสั้น ๆ ตามเหตุการณ์ (Event-Driven)** เช่น ไฟล์ถูกอัปโหลด มีข้อความเข้าคิว หรือมีคำขอ API โดยลูกค้าไม่ต้องบริหารเซิร์ฟเวอร์โดยตรง เหมาะกับงาน automation และการประมวลผลระยะสั้น

<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="users" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><span><strong>ลูกค้าดูแล</strong> — โค้ดฟังก์ชันและ dependencies การกำหนด trigger สิทธิ์ของฟังก์ชัน (execution role) secrets และการเข้าถึงข้อมูล รวมถึงการตั้งค่าเฉพาะบริการ เช่น runtime ที่เลือก memory และ timeout</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="building" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg><span><strong>ผู้ให้บริการดูแล</strong> — โครงสร้างพื้นฐานแบบ serverless สภาพแวดล้อมรัน (runtime environment) และการ scale</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="target" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg><span><strong>เลือกเมื่อ</strong> — งานสั้น ๆ ที่เกิดเป็นช่วง ๆ ตามเหตุการณ์ เช่น ประมวลผลไฟล์ที่อัปโหลดหรือข้อความในคิว โดยยอมรับข้อจำกัดเรื่องเวลารันต่อครั้งและการออกแบบแบบ event-driven</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="tag" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.25"/></svg><span><strong>ตัวอย่าง</strong> — AWS Lambda, Google Cloud Functions, Azure Functions</span></li>
</ul>

<div style="display:flex;gap:var(--space-sm);align-items:flex-start;margin-block:var(--space-lg)"><svg class="re-icon" data-icon="alert-triangle" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg><p style="margin:0"><strong>"Serverless" ยังมีเซิร์ฟเวอร์</strong> — หมายถึงลูกค้าไม่ต้องบริหารเซิร์ฟเวอร์เอง หลายแผนรองรับการ scale-to-zero เมื่อว่าง แต่พฤติกรรมนี้ขึ้นกับบริการ แผน และการตั้งค่า เช่น การเปิด always-ready instance, provisioned concurrency หรือ minimum instances ค่าบริการมักผูกกับการใช้งานจริงตามรูปแบบราคาของบริการ ไม่ได้จำกัดเพียงเวลาประมวลผลเสมอไป</p></div>

<h4 style="margin-top:var(--space-xl)">เทียบทั้งสี่โมเดลในแปดชั้นเดียวกัน</h4>

อ่านภาพจากบนลงล่าง แต่ละแถวคือชั้นเดียวกันในทุกคอลัมน์ ดูว่าเส้นขอบเขตการบริหารอยู่ที่ชั้นใดของแต่ละโมเดล

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
<p style="margin:0 0 var(--space-sm);font-size:0.875rem;color:var(--text-dim)"><span style="display:inline-block;width:14px;height:14px;vertical-align:-2px;background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);margin-right:6px"></span>Customer ดูแลและตัดสินใจ <span style="display:inline-block;width:14px;height:14px;vertical-align:-2px;background:var(--panel-2);border-left:4px solid var(--line);margin:0 6px 0 14px"></span>Provider ดูแล <span style="display:inline-block;width:14px;height:14px;vertical-align:-2px;background:var(--gold-bg);border-left:4px solid var(--re-viz-amber);margin:0 6px 0 14px"></span>Provider ดูแล แต่ลูกค้ามีตัวเลือกที่ต้องจัดการ · เส้นทึบหนา = ขอบเขตการบริหาร</p>
<div style="display:flex;flex-wrap:wrap;gap:var(--space-sm)">
<div style="flex:1 1 150px;min-width:0;"><p style="margin:0;font-weight:700;font-size:1.0625rem">IaaS</p><p style="margin:0 0 var(--space-xs);min-height:46px;font-size:0.8125rem;line-height:1.45;color:var(--text-dim)">เช่าโครงสร้างพื้นฐานเสมือน แล้วบริหาร OS ขึ้นไปเอง</p><div style="background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Data settings</span><span style="display:block;font-size:0.8125rem;color:var(--re-viz-blue)">Customer</span></div><div style="background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">IAM settings</span><span style="display:block;font-size:0.8125rem;color:var(--re-viz-blue)">Customer</span></div><div style="background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">App / function code</span><span style="display:block;font-size:0.8125rem;color:var(--re-viz-blue)">Customer</span></div><div style="background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Runtime · middleware</span><span style="display:block;font-size:0.8125rem;color:var(--re-viz-blue)">Customer</span></div><div style="background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Guest OS</span><span style="display:block;font-size:0.8125rem;color:var(--re-viz-blue)">Customer</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);border-top:3px solid var(--text);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Virtualization</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Hardware · network</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Datacenter</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div></div>
<div style="flex:1 1 150px;min-width:0;"><p style="margin:0;font-weight:700;font-size:1.0625rem">PaaS</p><p style="margin:0 0 var(--space-xs);min-height:46px;font-size:0.8125rem;line-height:1.45;color:var(--text-dim)">Deploy โค้ดบนแพลตฟอร์มที่ผู้ให้บริการดูแล</p><div style="background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Data settings</span><span style="display:block;font-size:0.8125rem;color:var(--re-viz-blue)">Customer</span></div><div style="background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">IAM settings</span><span style="display:block;font-size:0.8125rem;color:var(--re-viz-blue)">Customer</span></div><div style="background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">App / function code</span><span style="display:block;font-size:0.8125rem;color:var(--re-viz-blue)">Customer</span></div><div style="background:var(--gold-bg);border-left:4px solid var(--re-viz-amber);border-top:3px solid var(--text);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Runtime · middleware</span><span style="display:block;font-size:0.8125rem;color:var(--re-viz-amber)">Provider · มีตัวเลือกของลูกค้า</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Guest OS</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Virtualization</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Hardware · network</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Datacenter</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><p style="margin:var(--space-xs) 0 0;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Runtime: บางบริการให้ลูกค้าเลือกเวอร์ชันแพลตฟอร์มและการอัปเดต</p></div>
<div style="flex:1 1 150px;min-width:0;"><p style="margin:0;font-weight:700;font-size:1.0625rem">SaaS</p><p style="margin:0 0 var(--space-xs);min-height:46px;font-size:0.8125rem;line-height:1.45;color:var(--text-dim)">ใช้ซอฟต์แวร์สำเร็จรูปที่ผู้ให้บริการบริหารทั้งชุด</p><div style="background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Data settings</span><span style="display:block;font-size:0.8125rem;color:var(--re-viz-blue)">Customer</span></div><div style="background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">IAM settings</span><span style="display:block;font-size:0.8125rem;color:var(--re-viz-blue)">Customer</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);border-top:3px solid var(--text);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">App / function code</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Runtime · middleware</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Guest OS</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Virtualization</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Hardware · network</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Datacenter</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><p style="margin:var(--space-xs) 0 0;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">App: ลูกค้ายังตั้งค่าที่แอปเปิดให้ปรับ เช่น นโยบายแชร์</p></div>
<div style="flex:1 1 150px;min-width:0;padding-left:var(--space-sm);border-left:2px dashed var(--line);"><p style="margin:0;font-weight:700;font-size:1.0625rem">FaaS</p><p style="margin:0 0 var(--space-xs);min-height:46px;font-size:0.8125rem;line-height:1.45;color:var(--text-dim)">รันฟังก์ชันเมื่อมีเหตุการณ์ · แนวทางเพิ่มเติม ไม่ใช่โมเดลใน NIST</p><div style="background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Data settings</span><span style="display:block;font-size:0.8125rem;color:var(--re-viz-blue)">Customer</span></div><div style="background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">IAM settings</span><span style="display:block;font-size:0.8125rem;color:var(--re-viz-blue)">Customer</span></div><div style="background:var(--blue-bg);border-left:4px solid var(--re-viz-blue);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">App / function code</span><span style="display:block;font-size:0.8125rem;color:var(--re-viz-blue)">Customer</span></div><div style="background:var(--gold-bg);border-left:4px solid var(--re-viz-amber);border-top:3px solid var(--text);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Runtime · middleware</span><span style="display:block;font-size:0.8125rem;color:var(--re-viz-amber)">Provider · มีตัวเลือกของลูกค้า</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Guest OS</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Virtualization</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Hardware · network</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><div style="background:var(--panel-2);border-left:4px solid var(--line);min-height:58px;margin-top:4px;padding:6px 10px;border-radius:4px;line-height:1.4"><span style="display:block;font-size:0.875rem;color:var(--text);font-weight:600">Datacenter</span><span style="display:block;font-size:0.8125rem;color:var(--text-dim)">Provider</span></div><p style="margin:var(--space-xs) 0 0;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Runtime: ลูกค้าเลือก runtime ที่รองรับ และตั้ง memory, timeout, trigger</p></div>
</div>
<figcaption>ทั้งสี่คอลัมน์ใช้แปดชั้นเดียวกันในลำดับเดียวกัน เส้นขอบเขตเลื่อนขึ้นจาก IaaS ไป PaaS และ SaaS ส่วน FaaS แยกด้วยเส้นประ เพราะลูกค้ายังเขียนและดูแลโค้ดฟังก์ชันเอง FaaS จึงไม่ใช่ SaaS ที่ถูกบริหารมากขึ้น แผนภาพเป็นภาพรวมเพื่อการสอน ขอบเขตจริงขึ้นกับบริการและข้อตกลง</figcaption>
</figure>

สองแถวบนสุด (Data settings และ IAM settings) เป็นของลูกค้าในทุกโมเดล เพราะหมายถึง **การตัดสินใจและการตั้งค่าที่ลูกค้าควบคุม** เช่น ใครเข้าถึงข้อมูลชุดใดได้ ไม่ได้หมายความว่าลูกค้าบริหารระบบ storage หรือ identity service เอง หัวข้อ 4.3.3 จะขยายประเด็นนี้

<h4 style="margin-top:var(--space-xl)">FaaS ทำงานอย่างไร: Event → Function → Result</h4>

<div class="re-interactive" data-re-interactive="d4-faas-event-sim">
<p class="re-sim-eyebrow" lang="en">SYNTHETIC EVENT DEMO · FUNCTION AS A SERVICE</p>
<p class="re-sim-title">ทริกเกอร์เหตุการณ์ แล้วดูว่าฟังก์ชันทำงานอย่างไร</p>
<svg id="d4-faas-flow" viewBox="0 0 340 200" role="img" aria-label="ลำดับ FaaS: Event คือการอัปโหลด photo.jpg ไปยัง storage ทริกเกอร์ Function ชื่อ make-thumbnail ซึ่งผู้ให้บริการรันและ scale ให้ จากนั้นได้ Result คือ thumbs/photo.jpg ถูกบันทึกลง storage" style="display:block;width:100%;max-width:520px;height:auto;margin:0 auto">
<text x="170" y="20" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">Provider จัดสภาพแวดล้อมรันและการ scale</text>
<g fill="var(--panel)" stroke-width="2"><rect x="4" y="36" width="96" height="104" rx="10" stroke="var(--re-viz-amber)"/><rect x="122" y="36" width="96" height="104" rx="10" stroke="var(--re-viz-blue)"/><rect x="240" y="36" width="96" height="104" rx="10" stroke="var(--re-viz-green)"/></g>
<g transform="translate(40 46) scale(1)" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></g>
<g transform="translate(158 46) scale(1)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></g>
<g transform="translate(276 46) scale(1)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></g>
<g text-anchor="middle" font-size="16" style="font-weight:700"><text x="52" y="94" fill="var(--text)">Event</text><text x="170" y="94" fill="var(--text)">Function</text><text x="288" y="94" fill="var(--text)">Result</text></g>
<g text-anchor="middle" font-size="14" fill="var(--text-dim)" style="font-weight:400"><text x="52" y="116">upload</text><text x="52" y="132">photo.jpg</text><text x="170" y="116">make-</text><text x="170" y="132">thumbnail</text><text x="288" y="116">thumbs/</text><text x="288" y="132">photo.jpg</text></g>
<g stroke="var(--text-dim)" stroke-width="2.5"><line x1="100" y1="84" x2="110" y2="84"/><line x1="218" y1="84" x2="228" y2="84"/></g>
<g fill="var(--text-dim)"><polygon points="121,84 110,78 110,90"/><polygon points="239,84 228,78 228,90"/></g>
<text x="170" y="164" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:600">Customer: โค้ด · trigger · สิทธิ์ · ข้อมูล</text>
<text x="170" y="189" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">ไม่มีเหตุการณ์ ก็ไม่มีการรันฟังก์ชัน</text>
</svg>
<details class="re-self-check"><summary>เปิดดู trace ของการอัปโหลด photo.jpg</summary><div class="re-raw-log" role="region" tabindex="0" aria-label="Synthetic FaaS execution trace"><pre><code>SYNTHETIC TRACE — teaching example, not a real provider log&#10;[event]    object created: uploads/photo.jpg (2.4 MB)&#10;[trigger]  storage notification → function make-thumbnail&#10;[platform] provider allocates an execution environment&#10;[function] read uploads/photo.jpg → resize to 320 px&#10;[function] write thumbs/photo.jpg (38 KB)&#10;[result]   success · environment may be kept warm or reclaimed</code></pre></div><p>อ่าน trace นี้อย่างไร: ลูกค้าเขียนโค้ด resize กำหนด trigger และให้สิทธิ์ฟังก์ชันอ่านโฟลเดอร์ uploads และเขียนโฟลเดอร์ thumbs เท่าที่จำเป็น ส่วนผู้ให้บริการจัดหาเครื่องที่รัน ระบบปฏิบัติการ runtime และการ scale เมื่อมีอัปโหลดพร้อมกันหลายไฟล์</p></details>
<p class="re-sim-note">ข้อจำกัดของภาพจำลอง: เป็นลำดับเหตุการณ์แบบย่อ ไม่ได้แสดง retry, timeout หรือ cold start และไม่ได้หมายความว่าฟังก์ชันทุกบริการจะลดเหลือศูนย์เมื่อว่าง</p>
</div>

<div class="d4-table" style="overflow-x:auto;margin-block:var(--space-lg);border:1px solid var(--line);border-radius:8px;background:var(--panel)"><table style="width:100%;border-collapse:collapse;font-size:0.9375rem;line-height:1.55"><thead><tr><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">ถ้าโจทย์เน้นว่า...</th><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">โมเดลที่เหมาะ</th></tr></thead><tbody><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">เช่า VM และ patch Guest OS เอง</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">IaaS</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Deploy แอปโดยไม่ดูแล OS หรือ runtime</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">PaaS</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ใช้แอปอีเมลหรือ CRM ผ่านเบราว์เซอร์</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">SaaS</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">โค้ดสั้น ๆ รันเมื่อมีเหตุการณ์ ไม่มีเซิร์ฟเวอร์ให้ดูแล</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">FaaS</td></tr></tbody></table></div>

<p style="margin-top:var(--space-xl);color:var(--text-dim);font-size:0.875rem">คำถามฝึกหัดที่เขียนขึ้นใหม่ (original practice questions) ไม่ใช่ข้อสอบจริงของ ISC2 · ตอบได้ครั้งแรกนับคะแนน กดปุ่มแปลภาษาไทยได้ทุกข้อ</p>

<div data-reading-quiz="d4-432-check" data-review-title="4.3.2 — Service Model Check">
<div data-review-question="d4-432-paas" data-review-correct="paas">
<p lang="en" data-review-stem>A development team must run a continuously available web application built with a common framework. The team will write and maintain the application code but does not want to install, patch, or harden the operating system or runtime. <strong>Which service model is the BEST fit?</strong></p>
<p lang="th" data-review-stem-th hidden>ทีมพัฒนาต้องรันเว็บแอปพลิเคชันที่ให้บริการต่อเนื่องและสร้างด้วย framework ทั่วไป ทีมจะเขียนและดูแลโค้ดแอปเอง แต่ไม่ต้องการติดตั้ง patch หรือ harden ระบบปฏิบัติการและ runtime <strong>Service model ใดเหมาะสมที่สุด?</strong></p>
<ol type="A"><li data-review-option="iaas" data-review-option-th="Infrastructure as a Service (IaaS) · บริการโครงสร้างพื้นฐาน">Infrastructure as a Service (IaaS)</li><li data-review-option="saas" data-review-option-th="Software as a Service (SaaS) · บริการซอฟต์แวร์สำเร็จรูป">Software as a Service (SaaS)</li><li data-review-option="paas" data-review-option-th="Platform as a Service (PaaS) · บริการแพลตฟอร์ม">Platform as a Service (PaaS)</li><li data-review-option="faas" data-review-option-th="Function as a Service (FaaS) · บริการรันฟังก์ชันตามเหตุการณ์">Function as a Service (FaaS)</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Platform as a Service (PaaS)</strong></p><p lang="th" data-review-explanation>PaaS ให้ทีมเขียนและ Deploy โค้ดของตนบนแพลตฟอร์มที่ผู้ให้บริการดูแล OS และ runtime ให้ จึงตรงกับเว็บแอปที่รันต่อเนื่อง IaaS ทำให้ทีมต้อง patch OS เอง ซึ่งขัดกับเงื่อนไข SaaS เป็นซอฟต์แวร์สำเร็จรูปที่ทีมไม่ได้เขียนโค้ดเอง ส่วน FaaS เหมาะกับฟังก์ชันสั้น ๆ ที่รันตามเหตุการณ์ มากกว่าแอปที่ให้บริการต่อเนื่องบน framework</p></details>
</div>
<div data-review-question="d4-432-faas" data-review-correct="faas">
<p lang="en" data-review-stem>Each time an image is uploaded to object storage, a short piece of code must create a thumbnail. Uploads are irregular, and the team does not want an application server running between uploads. <strong>Which model is the MOST appropriate?</strong></p>
<p lang="th" data-review-stem-th hidden>ทุกครั้งที่มีภาพถูกอัปโหลดไปยัง object storage ต้องมีโค้ดสั้น ๆ สร้างภาพย่อ การอัปโหลดเกิดขึ้นไม่สม่ำเสมอ และทีมไม่ต้องการให้มี application server รันค้างไว้ระหว่างการอัปโหลด <strong>โมเดลใดเหมาะสมมากที่สุด?</strong></p>
<ol type="A"><li data-review-option="faas" data-review-option-th="Function as a Service (FaaS) · บริการรันฟังก์ชันตามเหตุการณ์">Function as a Service (FaaS)</li><li data-review-option="paas" data-review-option-th="Platform as a Service (PaaS) · บริการแพลตฟอร์ม">Platform as a Service (PaaS)</li><li data-review-option="iaas" data-review-option-th="Infrastructure as a Service (IaaS) · บริการโครงสร้างพื้นฐาน">Infrastructure as a Service (IaaS)</li><li data-review-option="saas" data-review-option-th="Software as a Service (SaaS) · บริการซอฟต์แวร์สำเร็จรูป">Software as a Service (SaaS)</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Function as a Service (FaaS)</strong></p><p lang="th" data-review-explanation>งานนี้เป็นโค้ดสั้นที่รันเมื่อมีเหตุการณ์ (การอัปโหลด) และไม่ต้องการเซิร์ฟเวอร์ค้างไว้ จึงตรงกับ FaaS PaaS ช่วยไม่ต้องดูแล OS ก็จริง แต่โดยทั่วไปยังรันแอปค้างไว้รอคำขอ IaaS ต้องดูแล VM และ OS เอง และ SaaS เป็นแอปสำเร็จรูปที่ไม่ได้รันโค้ดของทีม ทั้งนี้ลูกค้ายังรับผิดชอบโค้ด trigger และสิทธิ์ของฟังก์ชันเสมอ</p></details>
</div>
</div>

<h3 id="topic-4-3-shared-responsibility" style="margin-top:clamp(var(--space-xl), 4vw, var(--space-2xl));padding-top:clamp(var(--space-md), 2.5vw, var(--space-lg));border-top:1px solid var(--line)">4.3.3 The Shared Responsibility Model: โมเดลความรับผิดชอบร่วม</h3>

หัวข้อ 4.3.2 แสดงว่าแต่ละ service model ให้ใครบริหารชั้นใด หัวข้อนี้ใช้คำตอบเดียวกันในมุมความมั่นคงปลอดภัย หลักจำคือ **ชั้นที่ฝ่ายใดบริหาร ฝ่ายนั้นต้องป้องกัน** และสิ่งที่ลูกค้าตัดสินใจเองยังเป็นของลูกค้าเสมอ

<div style="display:flex;gap:var(--space-sm);align-items:flex-start;margin-block:var(--space-lg)"><svg class="re-icon" data-icon="alert-triangle" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-red);margin-top:4px"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg><p style="margin:0">ความเข้าใจผิดที่อันตรายที่สุดในระบบคลาวด์คือการคิดว่า <em>"เมื่อย้ายไปคลาวด์แล้ว ผู้ให้บริการจะดูแลความปลอดภัยทั้งหมดให้เรา"</em></p></div>

ในความเป็นจริง ความมั่นคงปลอดภัยบนคลาวด์เป็นความรับผิดชอบร่วมกันระหว่าง **Cloud Service Provider (CSP)** และ **Customer** ตามหลัก **Shared Responsibility Model** และเส้นแบ่งความรับผิดชอบ **เปลี่ยนไปตาม service model** ที่เลือกใช้

ทำไมความรับผิดชอบโอนไปไม่หมด? ผู้ให้บริการไม่รู้ว่าข้อมูลชุดใดเป็นความลับ พนักงานคนใดควรเข้าถึงอะไร หรือใครเพิ่งลาออก การตัดสินใจเหล่านี้เป็นของเจ้าของข้อมูลเสมอ ผู้ให้บริการจึงรับผิดชอบได้เฉพาะสิ่งที่ตนควบคุมได้จริง เหตุรั่วไหลบนคลาวด์จำนวนมากจึงเกิดขณะที่บริการทำงานถูกต้องทุกอย่าง แต่ลูกค้าตั้งค่าเปิดกว้างเกินไป เช่น storage ที่เปิดให้ใครก็อ่านได้ หรือบัญชีผู้ดูแลที่ไม่ได้เปิด MFA

<h4 style="margin-top:var(--space-xl)">Security OF the Cloud กับ Security IN the Cloud</h4>

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
<div style="display:flex;flex-wrap:wrap;gap:var(--space-lg)">
<div style="flex:1 1 280px;min-width:0;border-top:4px solid var(--line);padding-top:var(--space-sm)"><p style="margin:0;display:flex;gap:var(--space-xs);align-items:flex-start"><svg class="re-icon" data-icon="building" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:3px"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg><span><strong>Security OF the Cloud</strong> · ผู้ให้บริการ (CSP)</span></p><ul class="re-rows">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="building" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg><span><strong>Facilities</strong> — ศูนย์ข้อมูล ความปลอดภัยทางกายภาพ ระบบไฟฟ้าและความเย็น</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="server" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg><span><strong>Hardware &amp; core network</strong> — เซิร์ฟเวอร์ อุปกรณ์จัดเก็บ และเครือข่ายแกนหลัก</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="layers" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg><span><strong>Virtualization</strong> — Hypervisor และการแยก tenant ในชั้นที่ผู้ให้บริการบริหาร</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="shield" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg><span><strong>Managed services</strong> — ความปลอดภัยของบริการที่ผู้ให้บริการดำเนินการเอง เช่น ระบบ storage และ IAM service</span></li>
</ul></div>
<div style="flex:1 1 280px;min-width:0;border-top:4px solid var(--re-viz-blue);padding-top:var(--space-sm)"><p style="margin:0;display:flex;gap:var(--space-xs);align-items:flex-start"><svg class="re-icon" data-icon="users" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:3px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><span><strong>Security IN the Cloud</strong> · ลูกค้า (Customer)</span></p><ul class="re-rows">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="database" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg><span><strong>Data</strong> — จัดชั้นข้อมูล กำหนดผู้มีสิทธิ์ และเลือกใช้การเข้ารหัสที่บริการเปิดให้</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="key" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/></svg><span><strong>IAM decisions</strong> — บัญชี บทบาท MFA และสิทธิ์ที่ลูกค้ากำหนด</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="code" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg><span><strong>Workloads</strong> — Guest OS (ใน IaaS) แอปพลิเคชัน และโค้ดฟังก์ชันของลูกค้า</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="filter" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg><span><strong>Security configuration</strong> — การตั้งค่าไฟร์วอลล์ security group และการเปิดเผย storage สู่สาธารณะ</span></li>
</ul></div>
</div>
<figcaption>สองคอลัมน์จับคู่กันทีละชั้น ซ้ายคือสิ่งที่ผู้ให้บริการสร้างและดูแล ขวาคือสิ่งที่ลูกค้าวางไว้และตั้งค่าบนนั้น เส้นแบ่งที่แน่นอนขึ้นกับบริการและข้อตกลง ไม่ได้ตายตัวเหมือนกันทุกบริการ</figcaption>
</figure>

<h4 style="margin-top:var(--space-xl)">Shared Responsibility Matrix: แปดชั้นสถาปัตยกรรม</h4>

ตารางนี้คงแปดชั้นและสี่คอลัมน์หลักตามต้นฉบับ (On-Premises, IaaS, PaaS, SaaS) และเพิ่มคอลัมน์ FaaS เป็น **ส่วนขยายเพื่อการสอน** อ่านสัญลักษณ์ดังนี้: **C** = Customer ดูแล · **P** = Provider ดูแล · **P†** = Provider ดูแล แต่ลูกค้ามีตัวเลือกเฉพาะบริการที่ต้องจัดการ

<div class="d4-table" style="overflow-x:auto;margin-block:var(--space-lg);border:1px solid var(--line);border-radius:8px;background:var(--panel)"><table style="width:100%;border-collapse:collapse;table-layout:fixed;font-size:0.875rem;line-height:1.55"><thead><tr><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">ชั้นสถาปัตยกรรม</th><th scope="col" style="text-align:center;padding:8px 4px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word;width:12.5%;font-size:0.8125rem;padding-inline:2px">On-Prem</th><th scope="col" style="text-align:center;padding:8px 4px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word;width:12.5%;font-size:0.8125rem;padding-inline:2px">IaaS</th><th scope="col" style="text-align:center;padding:8px 4px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word;width:12.5%;font-size:0.8125rem;padding-inline:2px">PaaS</th><th scope="col" style="text-align:center;padding:8px 4px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word;width:12.5%;font-size:0.8125rem;padding-inline:2px">SaaS</th><th scope="col" style="text-align:center;padding:8px 4px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word;width:12.5%;font-size:0.8125rem;padding-inline:2px">FaaS (ส่วนขยาย)</th></tr></thead><tbody><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>Customer-controlled data decisions/<wbr>settings</strong> (การตัดสินใจและตั้งค่าข้อมูลที่ลูกค้าควบคุม)</th><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>Customer-controlled IAM decisions/<wbr>settings</strong> (การตัดสินใจและตั้งค่า IAM ที่ลูกค้าควบคุม)</th><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>Application</strong> (โค้ดและการตั้งค่าแอป หรือโค้ดฟังก์ชัน)</th><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>Runtime &amp; Middleware</strong> (สภาพแวดล้อมรันไทม์)</th><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P†</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P†</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>Operating System</strong> (ระบบปฏิบัติการ)</th><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>Virtualization / Hypervisor</strong></th><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>Physical Hardware &amp; Network</strong></th><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>Physical Facilities / Datacenter</strong></th><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">C</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td><td style="text-align:center;font-weight:700;padding:8px 4px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">P</td></tr></tbody></table></div>

ต้นฉบับระบุ Runtime ของ PaaS เป็น Cloud Provider (CSP) ซึ่งยังถูกต้อง เครื่องหมาย † เพิ่มเพื่อบอกว่าบางบริการ เช่น AWS Elastic Beanstalk ให้ลูกค้าเลือกเวอร์ชันแพลตฟอร์มและนโยบายอัปเดต และใน FaaS ลูกค้าเลือก runtime ที่รองรับ ส่วนช่อง Application ของ SaaS เป็นของผู้ให้บริการ แต่ลูกค้ายังตั้งค่าที่แอปเปิดให้ปรับ

<h4 style="margin-top:var(--space-xl)">ประเด็นที่ต้องประสานร่วมกัน</h4>

<div class="d4-compare" style="margin-block:var(--space-lg)">
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">IaaS</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">CSP ดูแล</span><span style="display:block;line-height:1.6">Hardware, Networking, Virtualization, Data Center Security</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Customer ดูแล</span><span style="display:block;line-height:1.6">OS, Apps, Middleware, Data, User Access, Configurations</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">ประเด็นที่ทั้งสองฝ่ายมีบทบาท</span><span style="display:block;line-height:1.6">Network Security, Storage Encryption</span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">PaaS</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">CSP ดูแล</span><span style="display:block;line-height:1.6">Infrastructure, OS, Runtime, Middleware, Platform Updates</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Customer ดูแล</span><span style="display:block;line-height:1.6">Application Development, Deployment, App/Data Security</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">ประเด็นที่ทั้งสองฝ่ายมีบทบาท</span><span style="display:block;line-height:1.6">IAM, Data Protection</span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">SaaS</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">CSP ดูแล</span><span style="display:block;line-height:1.6">Application, Platform, Infrastructure</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Customer ดูแล</span><span style="display:block;line-height:1.6">Data Management, User Access, Regulatory Compliance</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">ประเด็นที่ทั้งสองฝ่ายมีบทบาท</span><span style="display:block;line-height:1.6">Data Security, Authentication, Access Control</span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">FaaS</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">CSP ดูแล</span><span style="display:block;line-height:1.6">Serverless Infrastructure, Runtime, Scaling</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Customer ดูแล</span><span style="display:block;line-height:1.6">Function Code, Triggers, Data Access</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">ประเด็นที่ทั้งสองฝ่ายมีบทบาท</span><span style="display:block;line-height:1.6">Application Logic Security, API Integration</span></div></div></div>
</div>

ช่อง "ทั้งสองฝ่ายมีบทบาท" หมายถึงประเด็นที่ทั้งสองฝ่ายต้องทำส่วนของตน เช่น ผู้ให้บริการมีความสามารถเข้ารหัส storage ให้ แต่ลูกค้าต้องเปิดใช้และจัดการ ไม่ได้หมายความว่าแบ่งหน้าที่เท่ากันทุกบริการ ต้องตรวจเอกสารและข้อตกลงของผู้ให้บริการเสมอ

<h4 style="margin-top:var(--space-xl)">สำรวจทีละโมเดล</h4>

<div class="re-interactive" data-re-interactive="d4-responsibility-explorer">
<p class="re-sim-eyebrow" lang="en">MODEL EXPLORER · SHARED RESPONSIBILITY</p>
<p class="re-sim-title">เลือกโมเดลเพื่อดูว่าใครดูแลอะไร</p>
<p class="re-sim-note">เปิดได้ทีละรายการหรือพร้อมกันเพื่อเทียบ ปิดเพื่อย่อกลับ ใช้แป้น Tab และ Enter ได้</p>
<details class="re-self-check"><summary>On-Premises — องค์กรดูแลเองทุกชั้น</summary><p><strong>ภาพสถาปัตยกรรม</strong> — ศูนย์ข้อมูลขององค์กรเอง ตั้งแต่อาคารถึงข้อมูล</p><p><strong>Customer</strong> — ทุกชั้น: อาคาร ฮาร์ดแวร์ เครือข่าย virtualization OS runtime แอป ข้อมูล และ IAM</p><p><strong>Provider</strong> — ไม่มีผู้ให้บริการคลาวด์ (อาจมีผู้ขายฮาร์ดแวร์หรือ colocation ตามสัญญา)</p><p><strong>ข้อควรระวัง</strong> — ควบคุมได้มากที่สุด แต่ภาระและค่าใช้จ่ายดูแลก็มากที่สุด</p></details>
<details class="re-self-check"><summary>IaaS — ลูกค้าดูแลตั้งแต่ Guest OS ขึ้นไป</summary><p><strong>ภาพสถาปัตยกรรม</strong> — VM, virtual network และ storage บนฮาร์ดแวร์ของผู้ให้บริการ</p><p><strong>Customer</strong> — Guest OS และ patch มิดเดิลแวร์ แอป ข้อมูล การเข้าถึงของผู้ใช้ และการตั้งค่า</p><p><strong>Provider</strong> — ฮาร์ดแวร์ เครือข่ายกายภาพ virtualization และความปลอดภัยของศูนย์ข้อมูล</p><p><strong>ต้องประสานกัน</strong> — Network security ของ virtual network และ storage encryption — ผู้ให้บริการมีความสามารถให้ ลูกค้าต้องเปิดใช้และตั้งค่าให้ถูก</p><p><strong>ข้อควรระวัง</strong> — ลูกค้ามีหน้าที่มากที่สุดในสามโมเดลของ NIST</p></details>
<details class="re-self-check"><summary>PaaS — ลูกค้าดูแลโค้ดแอปและข้อมูล</summary><p><strong>ภาพสถาปัตยกรรม</strong> — แพลตฟอร์มพร้อม runtime ที่ลูกค้า Deploy โค้ดขึ้นไป</p><p><strong>Customer</strong> — การพัฒนาและ Deploy แอป ความปลอดภัยของแอปและข้อมูล และการตั้งค่าที่ตนควบคุม</p><p><strong>Provider</strong> — โครงสร้างพื้นฐาน OS runtime มิดเดิลแวร์ และการอัปเดตแพลตฟอร์ม</p><p><strong>ต้องประสานกัน</strong> — IAM และ data protection</p><p><strong>ข้อควรระวัง</strong> — บางบริการให้ลูกค้าเลือกเวอร์ชันแพลตฟอร์ม ตั้งค่าการอัปเดต และย้าย platform branch เมื่อจำเป็น</p></details>
<details class="re-self-check"><summary>SaaS — ลูกค้าดูแลข้อมูลและผู้ใช้</summary><p><strong>ภาพสถาปัตยกรรม</strong> — แอปสำเร็จรูปที่ใช้ผ่านเบราว์เซอร์</p><p><strong>Customer</strong> — การจัดการข้อมูล การเข้าถึงของผู้ใช้ นโยบายและการตั้งค่าที่แอปเปิดให้ และการปฏิบัติตามกฎระเบียบในส่วนของตน</p><p><strong>Provider</strong> — แอปพลิเคชัน แพลตฟอร์ม และโครงสร้างพื้นฐาน</p><p><strong>ต้องประสานกัน</strong> — Data security การยืนยันตัวตน และ access control</p><p><strong>ข้อควรระวัง</strong> — ผู้ให้บริการไม่รู้ว่าพนักงานคนใดลาออก ลูกค้าต้องเพิกถอนสิทธิ์เอง</p></details>
<details class="re-self-check"><summary>FaaS — ส่วนขยายเพื่อการสอน (ไม่ใช่โมเดลใน NIST)</summary><p><strong>ภาพสถาปัตยกรรม</strong> — ฟังก์ชันที่รันเมื่อมีเหตุการณ์บนแพลตฟอร์ม serverless</p><p><strong>Customer</strong> — โค้ดฟังก์ชันและ dependencies trigger สิทธิ์ของ execution role secrets และการเข้าถึงข้อมูล</p><p><strong>Provider</strong> — โครงสร้างพื้นฐานแบบ serverless runtime environment และการ scale</p><p><strong>ต้องประสานกัน</strong> — ความปลอดภัยของ application logic และการเชื่อม API</p><p><strong>ข้อควรระวัง</strong> — ฟังก์ชันที่ได้สิทธิ์กว้างเกินไปเป็นความเสี่ยงของลูกค้า แม้ผู้ให้บริการดูแลเครื่องที่รันให้</p></details>
</div>

<div class="reading-callout tip">
<div class="reading-callout-header">
<svg class="reading-callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
<span>ความรับผิดชอบที่ลูกค้ายังคงมี: การตัดสินใจและการตั้งค่าที่ตนควบคุม</span>
</div>
<p>ในทุกโมเดล (IaaS, PaaS, SaaS หรือ FaaS) ลูกค้ายังคงรับผิดชอบการตัดสินใจและการตั้งค่าที่ตนควบคุม แต่ผู้ให้บริการยังต้องรักษาความปลอดภัยของบริการจัดเก็บข้อมูลและระบบ IAM ที่ตนบริหาร แถว <em>Data settings</em> และ <em>IAM settings</em> ใน Matrix ด้านบนจึงหมายถึงการตัดสินใจของลูกค้า ไม่ได้หมายความว่าลูกค้าดำเนินบริการ Storage หรือ IAM ทั้งหมดเอง ขอบเขตจริงขึ้นอยู่กับบริการและข้อตกลง:</p>
<ul>
<li><strong>Data &amp; Information</strong> — การจัดชั้นข้อมูลและการกำหนดผู้มีสิทธิ์เข้าถึง</li>
<li><strong>Identity &amp; Access Management</strong> — บัญชี นโยบาย และสิทธิ์ที่ลูกค้าควบคุม</li>
</ul>
</div>

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="graduation-cap" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:1px"><path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg><span>อ่านโจทย์แบบผู้สอบ: ใครเป็นผู้รับผิดชอบหลัก</span></h4>

<div class="d4-table" style="overflow-x:auto;margin-block:var(--space-lg);border:1px solid var(--line);border-radius:8px;background:var(--panel)"><table style="width:100%;border-collapse:collapse;font-size:0.9375rem;line-height:1.55"><thead><tr><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">เหตุการณ์</th><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">ผู้รับผิดชอบหลัก</th><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word;white-space:nowrap">เหตุผล</th></tr></thead><tbody><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">IaaS VM ไม่ได้ patch Guest OS</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Customer (โดยทั่วไป)</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Guest OS อยู่ในขอบเขตที่ลูกค้าบริหาร</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">PaaS App มีโค้ดไม่ปลอดภัย เช่น SQL Injection</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Customer</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">โค้ดแอปเป็นของลูกค้า</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">SaaS ผู้ใช้แชร์ข้อมูลอ่อนไหวผิดสิทธิ์</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Customer</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ต้องจัดการ access settings และนโยบายการแชร์</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">FaaS โค้ดฟังก์ชันมีช่องโหว่ หรือ execution role มีสิทธิ์กว้างเกิน</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Customer</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">โค้ดและสิทธิ์ของฟังก์ชันเป็นของลูกค้า</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">เปิด Cloud Storage เป็น public โดยผิดพลาด</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Customer</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">เป็นความรับผิดชอบด้านการตั้งค่า (configuration)</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Physical server ในศูนย์ข้อมูลเสีย</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">CSP</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ฮาร์ดแวร์อยู่ใน Security OF the Cloud</td></tr></tbody></table></div>

<p style="margin-top:var(--space-xl);color:var(--text-dim);font-size:0.875rem">คำถามฝึกหัดที่เขียนขึ้นใหม่ (original practice questions) ไม่ใช่ข้อสอบจริงของ ISC2 · ตอบได้ครั้งแรกนับคะแนน กดปุ่มแปลภาษาไทยได้ทุกข้อ</p>

<div data-reading-quiz="d4-433-check" data-review-title="4.3.3 — Shared Responsibility Check">
<div data-review-question="d4-433-iaas-patch" data-review-correct="customer-os">
<p lang="en" data-review-stem>A company hosts its customer portal on IaaS virtual machines. A critical vulnerability is announced in the guest operating system running on those machines. <strong>Who is PRIMARILY responsible for applying the patch?</strong></p>
<p lang="th" data-review-stem-th hidden>บริษัทโฮสต์พอร์ทัลลูกค้าไว้บน VM แบบ IaaS ต่อมามีการประกาศช่องโหว่ร้ายแรงใน Guest OS ที่รันอยู่บนเครื่องเหล่านั้น <strong>ฝ่ายใดเป็นผู้รับผิดชอบหลักในการติดตั้ง patch?</strong></p>
<ol type="A"><li data-review-option="provider-hv" data-review-option-th="ผู้ให้บริการคลาวด์ เพราะเป็นผู้ดูแล hypervisor ที่อยู่ใต้ VM">The cloud provider, because it operates the hypervisor beneath the virtual machines</li><li data-review-option="customer-os" data-review-option-th="ลูกค้า เพราะ Guest OS อยู่ในขอบเขตที่ลูกค้าเป็นผู้บริหาร">The customer, because the guest operating system is inside its management boundary</li><li data-review-option="equal" data-review-option-th="ทั้งสองฝ่ายเท่ากัน เพราะทุกชั้นของ IaaS เป็นความรับผิดชอบร่วม">Both parties equally, because every IaaS layer is a shared responsibility</li><li data-review-option="vendor" data-review-option-th="ผู้ผลิตระบบปฏิบัติการ เพราะต้องเป็นผู้ติดตั้ง patch บนเครื่องของลูกค้า">The operating system vendor, because it must install patches on customer machines</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>The customer, because the guest operating system is inside its management boundary</strong></p><p lang="th" data-review-explanation>ใน IaaS ผู้ให้บริการดูแลฮาร์ดแวร์และ hypervisor ส่วน Guest OS รวมถึงการ patch อยู่ในขอบเขตของลูกค้า ตัวเลือกผู้ให้บริการผิดเพราะ hypervisor อยู่คนละชั้นกับ Guest OS ตัวเลือก "เท่ากันทุกชั้น" ผิดเพราะ shared responsibility แบ่งตามชั้น ไม่ได้แบ่งเท่ากัน และผู้ผลิต OS ออก patch ให้ แต่ไม่ได้เป็นผู้ติดตั้งบนเครื่องของลูกค้า</p></details>
</div>
<div data-review-question="d4-433-paas-code" data-review-correct="customer-code">
<p lang="en" data-review-stem>A penetration test finds that an application hosted on a PaaS platform is vulnerable to SQL injection because of how the development team built its database queries. <strong>Which party is responsible for fixing the flaw?</strong></p>
<p lang="th" data-review-stem-th hidden>การทดสอบเจาะระบบพบว่าแอปพลิเคชันที่โฮสต์บนแพลตฟอร์ม PaaS มีช่องโหว่ SQL Injection เพราะวิธีที่ทีมพัฒนาเขียนคำสั่งสืบค้นฐานข้อมูล <strong>ฝ่ายใดต้องรับผิดชอบแก้ไขช่องโหว่นี้?</strong></p>
<ol type="A"><li data-review-option="provider-runtime" data-review-option-th="ผู้ให้บริการ เพราะเป็นผู้ดูแล runtime ที่ใช้รันโค้ด">The provider, because it manages the runtime that executes the code</li><li data-review-option="provider-all" data-review-option-th="ผู้ให้บริการ เพราะ PaaS รวมความปลอดภัยของแอปพลิเคชันไว้โดยปริยาย">The provider, because PaaS includes application security by default</li><li data-review-option="auditor" data-review-option-th="ผู้ทดสอบเจาะระบบ เพราะเป็นผู้ค้นพบช่องโหว่ระหว่างการทดสอบ">The penetration tester, because the flaw was found during its test</li><li data-review-option="customer-code" data-review-option-th="ลูกค้า เพราะโค้ดแอปพลิเคชันเป็นของลูกค้า">The customer, because the application code belongs to the customer</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>The customer, because the application code belongs to the customer</strong></p><p lang="th" data-review-explanation>ใน PaaS ลูกค้าดูแลโค้ดแอปพลิเคชันและความปลอดภัยของแอป ช่องโหว่ที่เกิดจากการเขียนคำสั่งสืบค้นจึงเป็นหน้าที่ลูกค้า แม้ผู้ให้บริการดูแล runtime แต่ runtime ไม่ได้แก้ตรรกะในโค้ดของลูกค้า PaaS ไม่ได้รวม application security ให้โดยอัตโนมัติ และผู้ทดสอบมีหน้าที่รายงาน ไม่ใช่เป็นเจ้าของการแก้ไข</p></details>
</div>
<div data-review-question="d4-433-saas-leaver" data-review-correct="revoke">
<p lang="en" data-review-stem>An employee with access to the organization&#39;s SaaS customer-relationship platform resigns today. The platform is administered through the organization&#39;s own tenant settings. <strong>What should the organization do FIRST?</strong></p>
<p lang="th" data-review-stem-th hidden>พนักงานที่มีสิทธิ์เข้าถึงแพลตฟอร์ม CRM แบบ SaaS ขององค์กรลาออกวันนี้ แพลตฟอร์มนี้บริหารผ่านการตั้งค่า tenant ขององค์กรเอง <strong>องค์กรควรทำสิ่งใดเป็นอันดับแรก?</strong></p>
<ol type="A"><li data-review-option="revoke" data-review-option-th="ปิดหรือถอนสิทธิ์ของพนักงานคนนั้นใน SaaS tenant ขององค์กร">Disable or remove the employee&#39;s access in the organization&#39;s SaaS tenant</li><li data-review-option="wait-provider" data-review-option-th="รอให้ผู้ให้บริการทบทวนบัญชีที่ไม่ได้ใช้งานในรอบถัดไป">Wait for the provider&#39;s next scheduled review of inactive accounts</li><li data-review-option="rotate-provider" data-review-option-th="ขอให้ผู้ให้บริการเปลี่ยนข้อมูลรับรองของโครงสร้างพื้นฐานของตน">Ask the provider to rotate the credentials of its infrastructure</li><li data-review-option="patch-app" data-review-option-th="ขอให้ผู้ให้บริการ patch แอปพลิเคชันก่อนดำเนินการอื่น">Ask the provider to patch the application before anything else</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Disable or remove the employee&#39;s access in the organization&#39;s SaaS tenant</strong></p><p lang="th" data-review-explanation>ใน SaaS การจัดการสิทธิ์ผู้ใช้เป็นหน้าที่ของลูกค้า ผู้ให้บริการไม่รู้ว่าพนักงานคนใดลาออก องค์กรจึงต้องเพิกถอนสิทธิ์ใน tenant ของตนทันที การรอรอบทบทวนของผู้ให้บริการปล่อยให้บัญชียังใช้ได้ การเปลี่ยนข้อมูลรับรองของโครงสร้างพื้นฐานผู้ให้บริการไม่เกี่ยวกับบัญชีของพนักงาน และการ patch แอปไม่ได้ถอนสิทธิ์ของผู้ที่ลาออก</p></details>
</div>
<div data-review-question="d4-433-faas-iam" data-review-correct="code-role">
<p lang="en" data-review-stem>A review of a FaaS function finds that it concatenates user input directly into database queries and that its execution role can delete any table in the account. <strong>Which responsibilities belong to the customer in this case?</strong></p>
<p lang="th" data-review-stem-th hidden>การทบทวนฟังก์ชัน FaaS พบว่าฟังก์ชันนำข้อมูลที่ผู้ใช้ป้อนไปต่อเป็นคำสั่งสืบค้นฐานข้อมูลโดยตรง และ execution role ของฟังก์ชันมีสิทธิ์ลบตารางใดก็ได้ในบัญชี <strong>ความรับผิดชอบใดเป็นของลูกค้าในกรณีนี้?</strong></p>
<ol type="A"><li data-review-option="db-patch" data-review-option-th="เฉพาะการ patch database engine แบบ managed ที่เก็บตาราง">Only patching the managed database engine that stores the tables</li><li data-review-option="hosts" data-review-option-th="การรักษาความปลอดภัยทางกายภาพของเครื่องที่ใช้รันฟังก์ชัน">Physically securing the hosts on which the function is executed</li><li data-review-option="code-role" data-review-option-th="โค้ดของฟังก์ชันและสิทธิ์ที่มอบให้ execution role ของฟังก์ชัน">The function code and the permissions granted to its execution role</li><li data-review-option="runtime-os" data-review-option-th="การ patch ระบบปฏิบัติการของสภาพแวดล้อมรันแบบ serverless">Patching the operating system of the serverless runtime environment</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>The function code and the permissions granted to its execution role</strong></p><p lang="th" data-review-explanation>ใน FaaS ลูกค้ารับผิดชอบโค้ดฟังก์ชัน การจัดการ input และสิทธิ์ที่มอบให้ฟังก์ชัน ปัญหาทั้งสองข้อในโจทย์จึงเป็นของลูกค้า ควรแก้โค้ดให้ใช้ parameterized query และลดสิทธิ์ role ตามหลัก least privilege การ patch database engine แบบ managed เป็นหน้าที่ผู้ให้บริการ ความปลอดภัยทางกายภาพของเครื่องและ OS ของ runtime ก็อยู่ฝั่งผู้ให้บริการเช่นกัน</p></details>
</div>
<div data-review-question="d4-433-of-in" data-review-correct="physical">
<p lang="en" data-review-stem>A compliance analyst is mapping controls for a new IaaS contract and must list only the activities that the cloud provider, not the customer, will perform. <strong>Which activity BEST belongs on the provider&#39;s list (security OF the cloud)?</strong></p>
<p lang="th" data-review-stem-th hidden>นักวิเคราะห์ด้าน compliance กำลังจับคู่ control สำหรับสัญญา IaaS ฉบับใหม่ และต้องระบุเฉพาะกิจกรรมที่ผู้ให้บริการคลาวด์เป็นผู้ทำ ไม่ใช่ลูกค้า <strong>กิจกรรมใดควรอยู่ในรายการของผู้ให้บริการ (security OF the cloud) มากที่สุด?</strong></p>
<ol type="A"><li data-review-option="classify" data-review-option-th="การจัดชั้นความลับของข้อมูลองค์กรก่อนอัปโหลดไปยัง storage">Classifying the organization&#39;s data before uploading it to storage</li><li data-review-option="mfa" data-review-option-th="การเปิดใช้ MFA ให้บัญชีผู้ดูแลระบบขององค์กร">Enabling multifactor authentication for the organization&#39;s admin accounts</li><li data-review-option="bucket" data-review-option-th="การตั้งค่าว่าใครอ่าน object ใน storage bucket ขององค์กรได้">Configuring who may read objects in the organization&#39;s storage bucket</li><li data-review-option="physical" data-review-option-th="การรักษาความปลอดภัยทางกายภาพของศูนย์ข้อมูลและฮาร์ดแวร์ของผู้ให้บริการ">Physically securing the provider&#39;s data centers and host hardware</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Physically securing the provider&#39;s data centers and host hardware</strong></p><p lang="th" data-review-explanation>Security OF the cloud คือสิ่งที่ผู้ให้บริการสร้างและดูแล เช่น ศูนย์ข้อมูล ฮาร์ดแวร์ และเครือข่ายแกนหลัก ส่วนการจัดชั้นข้อมูล การเปิด MFA และการตั้งสิทธิ์อ่าน bucket เป็นการตัดสินใจและการตั้งค่าที่ลูกค้าควบคุม จึงเป็น security IN the cloud แม้จะทำผ่านบริการที่ผู้ให้บริการบริหารก็ตาม</p></details>
</div>
</div>

<h3 id="topic-4-3-deployment-models" style="margin-top:clamp(var(--space-xl), 4vw, var(--space-2xl));padding-top:clamp(var(--space-md), 2.5vw, var(--space-lg));border-top:1px solid var(--line)">4.3.4 Cloud Deployment Models: รูปแบบการติดตั้งระบบคลาวด์</h3>

Deployment model ตอบคำถามว่า **โครงสร้างพื้นฐานคลาวด์นี้สร้างไว้ให้ใครใช้** และ **ใช้ร่วมกับใคร** ตาม NIST SP 800-145 มีสี่รูปแบบ คือ Public, Private, Hybrid และ Community (คำว่า Multi-Cloud เป็นกลยุทธ์การใช้งานที่จะเทียบในหัวข้อ 4.3.5)

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
<div style="display:flex;flex-wrap:wrap;gap:var(--space-lg) var(--space-lg)">
<div style="flex:1 1 300px;min-width:0"><svg id="d4-deploy-public" viewBox="0 0 340 260" role="img" aria-label="Public cloud: องค์กร A B และ C ใช้โครงสร้างพื้นฐานเดียวกันของผู้ให้บริการ โดยแต่ละรายมีพื้นที่แยกเชิงตรรกะ เป็น multi-tenant" style="display:block;width:100%;max-width:400px;height:auto;margin:0 auto">
<text x="170" y="20" text-anchor="middle" font-size="17" fill="var(--text)" style="font-weight:700">Public cloud</text>
<rect x="8" y="32" width="100" height="40" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.75"/><text x="58" y="58" text-anchor="middle" font-size="15" fill="var(--re-viz-blue)" style="font-weight:700">Org A</text>
<rect x="120" y="32" width="100" height="40" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.75"/><text x="170" y="58" text-anchor="middle" font-size="15" fill="var(--re-viz-green)" style="font-weight:700">Org B</text>
<rect x="232" y="32" width="100" height="40" rx="8" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="1.75"/><text x="282" y="58" text-anchor="middle" font-size="15" fill="var(--re-viz-amber)" style="font-weight:700">Org C</text>
<g stroke-width="2"><line x1="58" y1="72" x2="58" y2="122" stroke="var(--re-viz-blue)"/><line x1="170" y1="72" x2="170" y2="122" stroke="var(--re-viz-green)"/><line x1="282" y1="72" x2="282" y2="122" stroke="var(--re-viz-amber)"/></g>
<rect x="4" y="96" width="332" height="148" rx="12" fill="var(--panel-2)" stroke="var(--text-dim)" stroke-width="1.75"/>
<text x="170" y="116" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:600">โครงสร้างพื้นฐานของผู้ให้บริการ</text>
<g fill="var(--panel)" stroke-width="1.5" stroke-dasharray="5 4"><rect x="14" y="128" width="88" height="56" rx="8" stroke="var(--re-viz-blue)"/><rect x="126" y="128" width="88" height="56" rx="8" stroke="var(--re-viz-green)"/><rect x="238" y="128" width="88" height="56" rx="8" stroke="var(--re-viz-amber)"/></g>
<g text-anchor="middle" font-size="15" style="font-weight:600"><text x="58" y="161" fill="var(--re-viz-blue)">tenant A</text><text x="170" y="161" fill="var(--re-viz-green)">tenant B</text><text x="282" y="161" fill="var(--re-viz-amber)">tenant C</text></g>
<text x="170" y="212" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:400">Multi-tenant · แยกเชิงตรรกะ</text>
<text x="170" y="234" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">ทรัพยากรไม่ได้เปิดสาธารณะทุกชิ้น</text>
</svg></div>
<div style="flex:1 1 300px;min-width:0"><svg id="d4-deploy-private" viewBox="0 0 340 260" role="img" aria-label="Private cloud: โครงสร้างพื้นฐานทั้งหมดสงวนไว้ให้องค์กร A เพียงองค์กรเดียว อาจตั้งในองค์กรหรือให้บุคคลที่สามโฮสต์" style="display:block;width:100%;max-width:400px;height:auto;margin:0 auto">
<text x="170" y="20" text-anchor="middle" font-size="17" fill="var(--text)" style="font-weight:700">Private cloud</text>
<rect x="120" y="32" width="100" height="40" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.75"/><text x="170" y="58" text-anchor="middle" font-size="15" fill="var(--re-viz-blue)" style="font-weight:700">Org A</text>
<line x1="170" y1="72" x2="170" y2="96" stroke="var(--re-viz-blue)" stroke-width="2"/>
<rect x="4" y="96" width="332" height="148" rx="12" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="2"/>
<text x="170" y="116" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:600">สงวนไว้ให้ Org A เท่านั้น</text>
<g fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.5" stroke-dasharray="5 4"><rect x="14" y="128" width="88" height="56" rx="8"/><rect x="126" y="128" width="88" height="56" rx="8"/><rect x="238" y="128" width="88" height="56" rx="8"/></g>
<g text-anchor="middle" font-size="15" fill="var(--re-viz-blue)" style="font-weight:600"><text x="58" y="161">ฝ่ายขาย</text><text x="170" y="161">ฝ่ายบัญชี</text><text x="282" y="161">ฝ่าย IT</text></g>
<text x="170" y="212" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:400">Single-tenant · หลายหน่วยงานในองค์กรเดียว</text>
<text x="170" y="234" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">ตั้งในองค์กร หรือบุคคลที่สามโฮสต์</text>
</svg></div>
<div style="flex:1 1 300px;min-width:0"><svg id="d4-deploy-hybrid" viewBox="0 0 340 260" role="img" aria-label="Hybrid cloud: องค์กร A ใช้ Private cloud และ Public cloud ซึ่งยังเป็นสภาพแวดล้อมแยกกัน แต่เชื่อมด้วยกลไก integration ที่ทำให้ย้ายข้อมูลและแอปได้" style="display:block;width:100%;max-width:400px;height:auto;margin:0 auto">
<text x="170" y="20" text-anchor="middle" font-size="17" fill="var(--text)" style="font-weight:700">Hybrid cloud</text>
<rect x="120" y="32" width="100" height="40" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.75"/><text x="170" y="58" text-anchor="middle" font-size="15" fill="var(--re-viz-blue)" style="font-weight:700">Org A</text>
<g stroke="var(--re-viz-blue)" stroke-width="2"><line x1="150" y1="72" x2="74" y2="96"/><line x1="190" y1="72" x2="266" y2="96"/></g>
<rect x="4" y="96" width="140" height="116" rx="12" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="2"/>
<rect x="196" y="96" width="140" height="116" rx="12" fill="var(--panel-2)" stroke="var(--text-dim)" stroke-width="2" stroke-dasharray="7 4"/>
<g text-anchor="middle" font-size="15" style="font-weight:700"><text x="74" y="120" fill="var(--re-viz-blue)">Private</text><text x="266" y="120" fill="var(--text)">Public</text></g>
<g transform="translate(62 132) scale(1)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></g>
<g transform="translate(254 132) scale(1)" fill="none" stroke="var(--text-dim)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></g>
<g text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400"><text x="74" y="192">ข้อมูลอ่อนไหว</text><text x="266" y="192">ส่วนที่ขยายได้</text></g>
<line x1="144" y1="154" x2="196" y2="154" stroke="var(--re-viz-green)" stroke-width="3"/>
<polygon points="196,154 186,148 186,160" fill="var(--re-viz-green)"/><polygon points="144,154 154,148 154,160" fill="var(--re-viz-green)"/>
<text x="170" y="234" text-anchor="middle" font-size="15" fill="var(--re-viz-green)" style="font-weight:600">integration · ย้ายข้อมูลและแอปได้</text>
<text x="170" y="254" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">สองคลาวด์ยังแยกเป็นเอกเทศ</text>
</svg></div>
<div style="flex:1 1 300px;min-width:0"><svg id="d4-deploy-community" viewBox="0 0 340 260" role="img" aria-label="Community cloud: โรงพยาบาล A B และ C ซึ่งมีพันธกิจ นโยบาย และข้อกำหนดร่วมกัน ใช้โครงสร้างพื้นฐานที่สงวนไว้ให้กลุ่มนี้เท่านั้น" style="display:block;width:100%;max-width:400px;height:auto;margin:0 auto">
<text x="170" y="20" text-anchor="middle" font-size="17" fill="var(--text)" style="font-weight:700">Community cloud</text>
<rect x="8" y="32" width="100" height="40" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.75"/><text x="58" y="58" text-anchor="middle" font-size="15" fill="var(--re-viz-green)" style="font-weight:700">รพ. A</text>
<rect x="120" y="32" width="100" height="40" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.75"/><text x="170" y="58" text-anchor="middle" font-size="15" fill="var(--re-viz-green)" style="font-weight:700">รพ. B</text>
<rect x="232" y="32" width="100" height="40" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.75"/><text x="282" y="58" text-anchor="middle" font-size="15" fill="var(--re-viz-green)" style="font-weight:700">รพ. C</text>
<g stroke="var(--re-viz-green)" stroke-width="2"><line x1="58" y1="72" x2="58" y2="96"/><line x1="170" y1="72" x2="170" y2="96"/><line x1="282" y1="72" x2="282" y2="96"/></g>
<rect x="4" y="96" width="332" height="148" rx="12" fill="var(--panel-2)" stroke="var(--re-viz-green)" stroke-width="2"/>
<text x="170" y="118" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:600">สงวนไว้ให้กลุ่มนี้เท่านั้น</text>
<rect x="24" y="132" width="292" height="44" rx="8" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="1.5"/>
<text x="170" y="160" text-anchor="middle" font-size="15" fill="var(--re-viz-green)" style="font-weight:600">พันธกิจ · นโยบาย · ข้อกำหนดร่วม</text>
<text x="170" y="212" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:400">หลายองค์กร ความต้องการเดียวกัน</text>
<text x="170" y="234" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400">องค์กรนอกกลุ่มใช้ไม่ได้</text>
</svg></div>
</div>
<figcaption>สี่ภาพใช้กรอบเดียวกัน: กล่องด้านบนคือองค์กรผู้ใช้ กรอบใหญ่คือโครงสร้างพื้นฐาน เส้นประคือพื้นที่ที่แยกเชิงตรรกะ ให้ดูว่าใครใช้โครงสร้างพื้นฐานได้ (สาธารณชน · องค์กรเดียว · สมาชิกกลุ่ม) และใน Hybrid ให้ดูลิงก์ integration สีเขียวที่เชื่อมสองสภาพแวดล้อม</figcaption>
</figure>

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="cloud" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:1px"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg><span>Public Cloud (คลาวด์สาธารณะ)</span></h4>

โครงสร้างพื้นฐานที่เปิดให้บริการแก่สาธารณชนทั่วไป ตาม NIST อาจเป็นขององค์กรธุรกิจ สถาบันการศึกษา หรือหน่วยงานรัฐ หรือหลายฝ่ายร่วมกัน และตั้งอยู่ในสถานที่ของผู้ให้บริการ ทรัพยากรเป็นของและบริหารโดยผู้ให้บริการภายนอก ใช้ร่วมกันหลายองค์กรแบบ **Multi-tenant** ผ่านอินเทอร์เน็ต

<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="circle-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:4px"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg><span><strong>จุดเด่น</strong> — ขยายได้สูง ประหยัด ไม่ต้องดูแลฮาร์ดแวร์กายภาพเอง</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="tag" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.25"/></svg><span><strong>ใช้กับ</strong> — เว็บไซต์ การพัฒนาแอป และระบบสำรองข้อมูล · <strong>ตัวอย่าง</strong> AWS, Microsoft Azure, Google Cloud Platform (GCP)</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="alert-triangle" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg><span><strong>ข้อพิจารณา</strong> — ควบคุมโครงสร้างพื้นฐานกายภาพได้จำกัด ต้องบริหารข้อมูลอ่อนไหวอย่างเหมาะสม และ <em>public</em> หมายถึงใครก็สมัครใช้บริการได้ ไม่ได้แปลว่าทรัพยากรทุกชิ้นของลูกค้าเปิดสู่สาธารณะหรือใช้ร่วมกับผู้อื่น</span></li>
</ul>

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="building" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:1px"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg><span>Private Cloud (คลาวด์ส่วนตัว)</span></h4>

โครงสร้างพื้นฐานคลาวด์ที่สงวนไว้ใช้เฉพาะ **องค์กรเดียว (Single-tenant)** ซึ่งอาจมีผู้ใช้หลายหน่วยงานภายใน อาจตั้งอยู่ในศูนย์ข้อมูลขององค์กรเอง (On-Premises) หรือจ้างผู้ให้บริการภายนอกโฮสต์และดูแลให้

<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="circle-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:4px"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg><span><strong>จุดเด่น</strong> — ควบคุมได้มากขึ้น ปรับแต่งได้ และเป็นสภาพแวดล้อมเฉพาะองค์กร เหมาะกับงานที่มีข้อกำหนดด้านความปลอดภัยหรือกฎระเบียบเข้มงวด เช่น การเงินและสาธารณสุข</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="tag" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.25"/></svg><span><strong>ตัวอย่างในเอกสารหลักสูตร</strong> — VMware Private Cloud, Microsoft Azure Stack (ปัจจุบันรวมถึง Azure Local และ Azure Stack Hub)</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="alert-triangle" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg><span><strong>ข้อพิจารณา</strong> — ค่าใช้จ่ายและภาระการดูแลสูงกว่า Private <em>ไม่เท่ากับ</em> On-Premises เสมอไป และ <strong>ไม่ได้ปลอดภัยกว่าทุกทางเลือกโดยอัตโนมัติ</strong> ความปลอดภัยยังขึ้นกับ control การตั้งค่า และการดูแลจริง</span></li>
</ul>

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="link" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:1px"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg><span>Hybrid Cloud (คลาวด์แบบผสมผสาน)</span></h4>

ตาม NIST คือการประกอบโครงสร้างพื้นฐานคลาวด์ที่ต่างกัน **ตั้งแต่สองแห่งขึ้นไป** (Private, Community หรือ Public) ซึ่ง **ยังคงเป็นเอกเทศ** แต่ถูกเชื่อมด้วยเทคโนโลยีมาตรฐานหรือเฉพาะผู้ผลิตที่ทำให้ย้ายข้อมูลและแอปได้ (portability) เช่น Private Cloud กับ Public Cloud

<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="circle-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:4px"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg><span><strong>จุดเด่น</strong> — ยืดหยุ่น สมดุลระหว่างการขยายของ Public กับการควบคุมของ Private เช่น เก็บข้อมูลความลับไว้ในศูนย์ข้อมูลส่วนตัว แต่ยืมพลังประมวลผลจาก Public Cloud เมื่อความต้องการสูงขึ้น (<strong>Cloud Bursting</strong>)</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="tag" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.25"/></svg><span><strong>ตัวอย่างในเอกสารหลักสูตร</strong> — Microsoft Azure Hybrid, AWS Outposts, Google Anthos (ชื่อปัจจุบันคือ GKE Enterprise / Google Distributed Cloud)</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="alert-triangle" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg><span><strong>ข้อพิจารณา</strong> — ต้องมี integration และบริหารหลายสภาพแวดล้อม จึงซับซ้อนกว่า ในการใช้คำทั่วไปของผู้ให้บริการ "hybrid" อาจรวมระบบ on-premises แบบดั้งเดิมด้วย แต่ระบบ on-premises <strong>ไม่ได้เป็น Private Cloud โดยอัตโนมัติ</strong> ต้องมีคุณลักษณะของคลาวด์ครบก่อน</span></li>
</ul>

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="users" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:1px"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><span>Community Cloud (คลาวด์สำหรับกลุ่มองค์กรเฉพาะ)</span></h4>

โครงสร้างพื้นฐานที่สงวนไว้ให้ **กลุ่มองค์กรที่มีพันธกิจ นโยบาย ข้อกำหนดด้านความมั่นคงปลอดภัย หรือข้อกำกับร่วมกัน** ใช้เท่านั้น อาจเป็นของและบริหารโดยองค์กรในกลุ่ม บุคคลที่สาม หรือหลายฝ่ายร่วมกัน และอาจตั้งในหรือนอกสถานที่ขององค์กร

<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="tag" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.25"/></svg><span><strong>ตัวอย่าง</strong> — เครือข่ายโรงพยาบาลในภูมิภาคที่แชร์ระบบเวชระเบียนผู้ป่วยร่วมกัน · กลุ่มธนาคารที่ใช้ระบบชำระเงินมาตรฐานเดียวกัน · บริการคลาวด์ภาครัฐ และแพลตฟอร์มแบ่งปันข้อมูลด้านสุขภาพ</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="circle-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:4px"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg><span><strong>จุดเด่น</strong> — ทำงานร่วมกัน แบ่งค่าใช้จ่าย และปรับให้ตรงกับข้อกำหนดของกลุ่ม ใช้กับงานภาครัฐ สาธารณสุข การวิจัย หรือกลุ่มที่มีข้อกำหนดด้าน compliance ร่วมกัน</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="alert-triangle" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg><span><strong>ข้อพิจารณา</strong> — ต้องประสาน governance และความมั่นคงปลอดภัยระหว่างสมาชิก ทุกสมาชิกต้องมีเป้าหมายและข้อกำหนดด้านความปลอดภัยที่สอดคล้องกัน</span></li>
</ul>

<h4 style="margin-top:var(--space-xl)">เทียบสี่รูปแบบ</h4>

<div class="d4-compare" style="margin-block:var(--space-lg)">
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">ผู้ใช้เป้าหมาย</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Public</span><span style="display:block;line-height:1.6">สาธารณชนทั่วไป</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Private</span><span style="display:block;line-height:1.6">องค์กรเดียว</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Hybrid</span><span style="display:block;line-height:1.6">ผู้ใช้ของคลาวด์ที่เชื่อมกัน</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Community</span><span style="display:block;line-height:1.6">กลุ่มองค์กรที่มีข้อกำหนดร่วม</span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">ความเป็นเอกสิทธิ์</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Public</span><span style="display:block;line-height:1.6">Multi-tenant แยกเชิงตรรกะ</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Private</span><span style="display:block;line-height:1.6">สงวนให้องค์กรเดียว</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Hybrid</span><span style="display:block;line-height:1.6">แต่ละคลาวด์คงลักษณะเดิม</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Community</span><span style="display:block;line-height:1.6">สงวนให้สมาชิกกลุ่ม</span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">ความต้องการ integration</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Public</span><span style="display:block;line-height:1.6">ต่ำ</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Private</span><span style="display:block;line-height:1.6">ต่ำถึงปานกลาง</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Hybrid</span><span style="display:block;line-height:1.6">สูง ต้องย้ายข้อมูลและแอปได้</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Community</span><span style="display:block;line-height:1.6">ต้องประสาน governance ระหว่างสมาชิก</span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">การใช้งานทั่วไป</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Public</span><span style="display:block;line-height:1.6">เว็บไซต์ พัฒนาแอป สำรองข้อมูล</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Private</span><span style="display:block;line-height:1.6">งานที่มีกฎระเบียบเข้ม</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Hybrid</span><span style="display:block;line-height:1.6">ข้อมูลอ่อนไหวเก็บใน Private และขยายบน Public</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Community</span><span style="display:block;line-height:1.6">รัฐ สาธารณสุข วิจัย ธนาคาร</span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">ข้อจำกัด</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Public</span><span style="display:block;line-height:1.6">ควบคุมกายภาพได้จำกัด</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Private</span><span style="display:block;line-height:1.6">ต้นทุนและภาระดูแลสูง</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Hybrid</span><span style="display:block;line-height:1.6">ซับซ้อนในการเชื่อมและบริหาร</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Community</span><span style="display:block;line-height:1.6">ต้องตกลงร่วมกันหลายฝ่าย</span></div></div></div>
</div>

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="scaling" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:1px"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M14 15H9v-5"/><path d="M16 3h5v5"/><path d="M21 3 9 15"/></svg><span>Cloud Bursting: ยืมความจุจาก Public เมื่อ Private เต็ม</span></h4>

Cloud bursting คือรูปแบบการใช้ Hybrid Cloud แบบหนึ่ง ทำงานเป็นวงจร: ระบบเฝ้าดูการใช้ความจุของ Private Cloud เมื่อถึงเกณฑ์ที่ตั้งไว้ ระบบจะเปิดใช้ความจุที่เตรียมไว้บน Public Cloud และตัวกระจายโหลดส่งเฉพาะส่วนเกินไปที่นั่น เมื่อ Demand ลดลง งานจะกลับมาที่ Private และคืนทรัพยากรฝั่ง Public เพื่อไม่จ่ายค่าความจุที่ไม่ได้ใช้ ตารางด้านล่างตั้งเกณฑ์ไว้ที่ 100% ของ Private เพื่อให้อ่านง่าย ระบบจริงมักเริ่ม burst ก่อนเต็ม เช่น ที่ 80%

<div class="re-interactive" data-re-interactive="d4-bursting-sim">
<p class="re-sim-eyebrow" lang="en">SYNTHETIC TEACHING SIMULATION · CLOUD BURSTING</p>
<p class="re-sim-title">Demand ล้นจาก Private cloud ไป Public cloud อย่างไร</p>
<p class="re-sim-note">สมมติฐานเพื่อการสอน: Private cloud รับได้ 500 requests/s · ส่วนที่เตรียมไว้บน Public cloud รับได้อีก 500 requests/s · Demand อยู่ระหว่าง 100–1,000 requests/s · งานส่วนเกินถูกส่งไป Public cloud เฉพาะ workload ที่ได้รับอนุมัติให้ย้าย</p>

<div class="d4-table" style="overflow-x:auto;margin-block:var(--space-lg);border:1px solid var(--line);border-radius:8px;background:var(--panel)"><table style="width:100%;border-collapse:collapse;font-size:0.875rem;line-height:1.55"><thead><tr><th scope="col" style="text-align:right;padding:8px 6px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Demand (rps)</th><th scope="col" style="text-align:right;padding:8px 6px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Private</th><th scope="col" style="text-align:right;padding:8px 6px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Public</th><th scope="col" style="text-align:left;padding:8px 6px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Bursting</th></tr></thead><tbody><tr><th scope="row" style="text-align:right;font-weight:600;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">100</th><td style="text-align:right;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">100 (20%)</td><td style="text-align:right;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">0</td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ไม่ทำงาน</td></tr><tr><th scope="row" style="text-align:right;font-weight:600;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">400</th><td style="text-align:right;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">400 (80%)</td><td style="text-align:right;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">0</td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ไม่ทำงาน</td></tr><tr><th scope="row" style="text-align:right;font-weight:600;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">500</th><td style="text-align:right;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">500 (100%)</td><td style="text-align:right;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">0</td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ไม่ทำงาน · Private เต็มพอดี</td></tr><tr><th scope="row" style="text-align:right;font-weight:600;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">650</th><td style="text-align:right;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">500 (100%)</td><td style="text-align:right;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">150</td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>ทำงาน</strong></td></tr><tr><th scope="row" style="text-align:right;font-weight:600;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">800</th><td style="text-align:right;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">500 (100%)</td><td style="text-align:right;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">300</td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>ทำงาน</strong></td></tr><tr><th scope="row" style="text-align:right;font-weight:600;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">1,000</th><td style="text-align:right;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">500 (100%)</td><td style="text-align:right;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">500</td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>ทำงาน</strong> · ทั้งสองฝั่งเต็ม</td></tr></tbody></table></div>

<p class="re-sim-note">ตรวจผลได้ทุกแถว: ค่าในคอลัมน์ Private บวก Public เท่ากับ Demand ไม่มี request หายหรือถูกนับซ้ำ ภายในช่วงสมมติฐานนี้</p>
</div>

Cloud bursting ไม่ได้เกิดขึ้นเองเพียงเพราะมีบัญชีทั้งสองฝั่ง ต้องเตรียมสี่เรื่องไว้ล่วงหน้า:

<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="link" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:4px"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg><span><strong>Integration ที่เตรียมไว้</strong> — การเชื่อมเครือข่าย การกระจายโหลด และการซิงก์ที่ทดสอบแล้ว</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="layers" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:4px"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg><span><strong>Workload ที่เข้ากันได้</strong> — แอปต้องรันได้ทั้งสองฝั่งและขยายแบบหลายสำเนาได้</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="shield" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:4px"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg><span><strong>Security controls</strong> — IAM การเข้ารหัส และการตั้งค่าเครือข่ายฝั่ง Public ต้องอยู่ในระดับที่ยอมรับได้</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="lock" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-red);margin-top:4px"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg><span><strong>นโยบายการจัดการข้อมูล</strong> — workload ที่มีข้อมูลอ่อนไหวจะไม่ถูกย้ายไป Public โดยอัตโนมัติหากไม่ได้รับอนุมัติตามนโยบายและข้อกำกับ</span></li>
</ul>

<p style="margin-top:var(--space-xl);color:var(--text-dim);font-size:0.875rem">คำถามฝึกหัดที่เขียนขึ้นใหม่ (original practice questions) ไม่ใช่ข้อสอบจริงของ ISC2 · ตอบได้ครั้งแรกนับคะแนน กดปุ่มแปลภาษาไทยได้ทุกข้อ</p>

<div data-reading-quiz="d4-434-check" data-review-title="4.3.4 — Deployment Model Check">
<div data-review-question="d4-434-community" data-review-correct="community">
<p lang="en" data-review-stem>Several regional hospitals must follow the same health-records regulations. They want cloud infrastructure that is reserved for their group only and governed by policies they agree on together. <strong>Which deployment model BEST fits?</strong></p>
<p lang="th" data-review-stem-th hidden>โรงพยาบาลหลายแห่งในภูมิภาคต้องปฏิบัติตามกฎระเบียบด้านเวชระเบียนชุดเดียวกัน และต้องการโครงสร้างพื้นฐานคลาวด์ที่สงวนไว้ให้กลุ่มของตนเท่านั้น โดยกำกับด้วยนโยบายที่ตกลงร่วมกัน <strong>Deployment model ใดเหมาะสมที่สุด?</strong></p>
<ol type="A"><li data-review-option="public" data-review-option-th="Public Cloud (คลาวด์สาธารณะ)">Public cloud</li><li data-review-option="community" data-review-option-th="Community Cloud (คลาวด์สำหรับกลุ่มองค์กรเฉพาะ)">Community cloud</li><li data-review-option="private" data-review-option-th="Private Cloud (คลาวด์ส่วนตัว)">Private cloud</li><li data-review-option="multi" data-review-option-th="Multi-Cloud (คลาวด์หลายผู้ให้บริการ)">Multi-cloud</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Community cloud</strong></p><p lang="th" data-review-explanation>Community Cloud สงวนไว้ให้หลายองค์กรที่มีพันธกิจ นโยบาย หรือข้อกำหนดร่วมกัน ซึ่งตรงกับกลุ่มโรงพยาบาล Private Cloud สงวนไว้ให้องค์กรเดียว ไม่ใช่หลายองค์กร Public Cloud เปิดให้สาธารณชนทั่วไป และ Multi-Cloud พูดถึงการใช้ผู้ให้บริการหลายราย ไม่ได้บอกว่าใครเป็นผู้ใช้ที่ได้รับสงวนโครงสร้างพื้นฐาน</p></details>
</div>
<div data-review-question="d4-434-burst" data-review-correct="prepared">
<p lang="en" data-review-stem>An organization keeps its regulated customer database in a private cloud and wants extra web-tier capacity from a public cloud only during seasonal peaks. <strong>Which condition MUST be in place for this cloud bursting to work safely?</strong></p>
<p lang="th" data-review-stem-th hidden>องค์กรเก็บฐานข้อมูลลูกค้าที่อยู่ภายใต้กฎระเบียบไว้ใน Private Cloud และต้องการความจุเพิ่มของชั้นเว็บจาก Public Cloud เฉพาะช่วงพีกตามฤดูกาล <strong>เงื่อนไขใดต้องมีเพื่อให้ cloud bursting นี้ทำงานได้อย่างปลอดภัย?</strong></p>
<ol type="A"><li data-review-option="replicate" data-review-option-th="ข้อมูลที่อยู่ภายใต้กฎระเบียบทั้งหมดต้องถูกทำสำเนาไป Public Cloud โดยอัตโนมัติก่อน">All regulated data must replicate automatically to the public cloud first</li><li data-review-option="onprem" data-review-option-th="Private Cloud ต้องตั้งอยู่ภายในอาคารขององค์กรเท่านั้น">The private cloud must be located inside the organization&#39;s own building</li><li data-review-option="prepared" data-review-option-th="Integration ที่เตรียมไว้ workload ที่เข้ากันได้ และ control การจัดการข้อมูลที่ได้รับอนุมัติ">Prepared integration, compatible workloads, and approved data-handling controls</li><li data-review-option="no-tenancy" data-review-option-th="การรับประกันจากผู้ให้บริการว่า Public Cloud ไม่ใช้ฮาร์ดแวร์ร่วมกับใครเลย">A provider guarantee that the public cloud uses no shared hardware</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Prepared integration, compatible workloads, and approved data-handling controls</strong></p><p lang="th" data-review-explanation>Cloud bursting ต้องเตรียม integration ไว้ก่อน แอปต้องรันได้ทั้งสองฝั่ง และต้องมีนโยบายกำหนดว่า workload ใดย้ายได้ การส่งข้อมูลกำกับทั้งหมดไป Public โดยอัตโนมัติขัดกับเป้าหมายของโจทย์ Private Cloud ไม่จำเป็นต้องอยู่ในอาคารองค์กร และ Public Cloud เป็น multi-tenant โดยธรรมชาติ การไม่ใช้ฮาร์ดแวร์ร่วมจึงไม่ใช่เงื่อนไขของ bursting</p></details>
</div>
</div>

<h3 id="topic-4-3-hybrid-vs-multicloud" style="margin-top:clamp(var(--space-xl), 4vw, var(--space-2xl));padding-top:clamp(var(--space-md), 2.5vw, var(--space-lg));border-top:1px solid var(--line)">4.3.5 Critical Deployment Distinction: ความแตกต่างระหว่าง Hybrid vs. Multi-Cloud</h3>

ข้อสอบ ISC2 CC มักทดสอบความเข้าใจระหว่างสองคำนี้อย่างสม่ำเสมอ วิธีแยกให้เร็วที่สุดคือถามสองคำถามคนละแกน: **ผสมคลาวด์ต่างชนิดและเชื่อมกันหรือไม่** (Hybrid) และ **ใช้ผู้ให้บริการกี่ราย** (Multi-Cloud)

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
<div style="display:flex;flex-wrap:wrap;gap:var(--space-lg);align-items:stretch;margin-block:var(--space-lg)">
<div style="flex:1 1 280px;min-width:0"><svg id="d4-hvm-hybrid" viewBox="0 0 340 290" role="img" aria-label="Hybrid cloud: องค์กรเดียวใช้ Private cloud เก็บฐานข้อมูลลูกค้า และ Public cloud รันเว็บหน้าร้าน โดยมีลิงก์ integration เชื่อมสองสภาพแวดล้อมให้ทำงานร่วมกัน" style="display:block;width:100%;max-width:400px;height:auto;margin:0 auto">
<text x="170" y="22" text-anchor="middle" font-size="18" fill="var(--text)" style="font-weight:700">Hybrid cloud</text>
<rect x="95" y="36" width="150" height="40" rx="8" fill="var(--panel)" stroke="var(--text)" stroke-width="1.75"/><text x="170" y="62" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:700">องค์กรเดียว</text>
<g stroke="var(--text-dim)" stroke-width="1.75"><line x1="130" y1="76" x2="74" y2="104"/><line x1="210" y1="76" x2="266" y2="104"/></g>
<rect x="4" y="104" width="140" height="150" rx="12" fill="var(--panel-2)" stroke="var(--re-viz-blue)" stroke-width="2"/>
<rect x="196" y="104" width="140" height="150" rx="12" fill="var(--panel-2)" stroke="var(--text-dim)" stroke-width="2" stroke-dasharray="7 4"/>
<g text-anchor="middle" font-size="15" style="font-weight:700"><text x="74" y="128" fill="var(--re-viz-blue)">Private cloud</text><text x="266" y="128" fill="var(--text)">Public cloud</text></g>
<g transform="translate(62 144) scale(1)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></g>
<g transform="translate(254 144) scale(1)" fill="none" stroke="var(--text-dim)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 4v4"/><path d="M2 8h20"/><path d="M6 4v4"/></g>
<g text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400"><text x="74" y="196">ฐานข้อมูลลูกค้า</text><text x="266" y="196">เว็บหน้าร้าน</text></g>
<line x1="144" y1="170" x2="196" y2="170" stroke="var(--re-viz-green)" stroke-width="3.5"/>
<polygon points="196,170 185,163 185,177" fill="var(--re-viz-green)"/><polygon points="144,170 155,163 155,177" fill="var(--re-viz-green)"/>
<text x="170" y="278" text-anchor="middle" font-size="15" fill="var(--re-viz-green)" style="font-weight:600">ต่างชนิดกัน · มี integration</text>
</svg></div>
<div style="flex:1 1 280px;min-width:0"><svg id="d4-hvm-multi" viewBox="0 0 340 290" role="img" aria-label="Multi-cloud: องค์กรเดียวใช้ผู้ให้บริการ public cloud สามราย AWS สำหรับ compute Azure สำหรับ AI และ Google Cloud สำหรับ analytics แต่ละรายมีขอบเขตของตนเองและไม่จำเป็นต้องเชื่อมถึงกัน" style="display:block;width:100%;max-width:400px;height:auto;margin:0 auto">
<text x="170" y="22" text-anchor="middle" font-size="18" fill="var(--text)" style="font-weight:700">Multi-cloud</text>
<rect x="95" y="36" width="150" height="40" rx="8" fill="var(--panel)" stroke="var(--text)" stroke-width="1.75"/><text x="170" y="62" text-anchor="middle" font-size="15" fill="var(--text)" style="font-weight:700">องค์กรเดียว</text>
<g stroke="var(--text-dim)" stroke-width="1.75"><line x1="120" y1="76" x2="56" y2="104"/><line x1="170" y1="76" x2="170" y2="104"/><line x1="220" y1="76" x2="284" y2="104"/></g>
<g fill="var(--panel-2)" stroke-width="2"><rect x="4" y="104" width="104" height="150" rx="12" stroke="var(--re-viz-amber)"/><rect x="118" y="104" width="104" height="150" rx="12" stroke="var(--re-viz-blue)"/><rect x="232" y="104" width="104" height="150" rx="12" stroke="var(--re-viz-green)"/></g>
<g text-anchor="middle" font-size="15" style="font-weight:700"><text x="56" y="128" fill="var(--re-viz-amber)">AWS</text><text x="170" y="128" fill="var(--re-viz-blue)">Azure</text><text x="284" y="128" fill="var(--re-viz-green)">Google</text></g>
<text x="284" y="148" text-anchor="middle" font-size="15" fill="var(--re-viz-green)" style="font-weight:700">Cloud</text>
<g transform="translate(44 160) scale(1)" fill="none" stroke="var(--re-viz-amber)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></g>
<g transform="translate(158 160) scale(1)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></g>
<g transform="translate(272 160) scale(1)" fill="none" stroke="var(--re-viz-green)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></g>
<g text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:400"><text x="56" y="212">Compute</text><text x="170" y="212">AI</text><text x="284" y="212">Analytics</text></g>
<text x="170" y="278" text-anchor="middle" font-size="15" fill="var(--text-dim)" style="font-weight:600">หลายผู้ให้บริการ · ไม่ต้องเชื่อมกัน</text>
</svg></div>
</div>
<figcaption>ภาพ Hybrid มีสภาพแวดล้อมต่างชนิดสองแห่งและลิงก์ integration สีเขียว · ภาพ Multi-Cloud มีผู้ให้บริการสามรายที่แต่ละรายมีขอบเขตของตนเอง และไม่มีเส้นเชื่อมระหว่างผู้ให้บริการ เพราะไม่จำเป็นต้องเชื่อมกัน</figcaption>
</figure>

<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="link" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:4px"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg><span><strong>Hybrid Cloud</strong> — มุ่งที่การผสมผสาน <strong>สภาพแวดล้อมต่างชนิดกัน (Private + Public)</strong> โดยมีเทคโนโลยีเชื่อม workload เข้าด้วยกัน เช่น บริษัทเก็บฐานข้อมูลลูกค้าไว้ใน Private Cloud ในดาต้าเซ็นเตอร์ของตนเอง แต่รันเว็บหน้าร้านบน AWS (Public)</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="git-branch" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg><span><strong>Multi-Cloud</strong> — มุ่งที่การใช้ <strong>ผู้ให้บริการคลาวด์หลายรายพร้อมกัน (Multiple CSPs)</strong> เช่น ใช้เซิร์ฟเวอร์ประมวลผลบน AWS ใช้บริการ AI บน Azure และใช้ analytics บน Google Cloud เพื่อลดการพึ่งพาผู้ให้บริการรายเดียว (<strong>Vendor Lock-in</strong>) เลือกจุดเด่นของแต่ละราย และเพิ่มความทนทาน</span></li>
</ul>

<h4 style="margin-top:var(--space-xl)">ตารางเปรียบเทียบ Hybrid Cloud vs. Multi-Cloud</h4>

<div class="d4-table" style="overflow-x:auto;margin-block:var(--space-lg);border:1px solid var(--line);border-radius:8px;background:var(--panel)"><table style="width:100%;border-collapse:collapse;font-size:0.9375rem;line-height:1.55"><thead><tr><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">มิติการพิจารณา (Dimension)</th><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Hybrid Cloud</th><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Multi-Cloud</th></tr></thead><tbody><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>Core Architecture</strong></th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ผสม <strong>Private Cloud (อาจอยู่ On-Premises)</strong> กับ <strong>Public Cloud</strong></td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ใช้ <strong>Public Cloud หลายราย</strong> พร้อมกัน เช่น AWS + GCP + Azure</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>Primary Goal</strong></th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">เก็บข้อมูลความลับไว้ในองค์กร แต่ยืมความยืดหยุ่นจากคลาวด์</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ลดการผูกขาด (Vendor Lock-in) และเลือกจุดเด่นของแต่ละเจ้า</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>Integration Level</strong></th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">เชื่อมข้อมูลและกระบวนการทำงานร่วมกันอย่างแนบแน่น</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">อาจแยกทำงานเป็นอิสระ หรือเชื่อมกันผ่าน API</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>Exam Trigger</strong></th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">"Private cloud integrated with public cloud" · "On-premises integrated with public cloud" เป็นคำใช้แบบกว้างของผู้ให้บริการ ต้องดูบริบท ไม่ใช่ทุกระบบในองค์กรเป็น Private Cloud</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">"Avoiding vendor lock-in" · "Using two or more cloud service providers"</td></tr></tbody></table></div>

<div style="display:flex;gap:var(--space-sm);align-items:flex-start;margin-block:var(--space-lg)"><svg class="re-icon" data-icon="alert-triangle" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg><p style="margin:0"><strong>Multi-Cloud ไม่ได้แก้ทุกอย่างอัตโนมัติ</strong> — ลดการพึ่งพาผู้ให้บริการรายเดียวได้ แต่ไม่ได้ขจัด lock-in ทั้งหมด (แต่ละ workload ยังผูกกับบริการเฉพาะของรายนั้นได้) และไม่ได้รับประกัน disaster recovery หากไม่ได้ออกแบบให้ workload ย้ายหรือสำรองข้ามผู้ให้บริการได้จริง ราคาที่ต้องจ่ายคือความซับซ้อนในการบริหารและ integration หลายแพลตฟอร์ม</p></div>

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="shuffle" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:1px"><path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.97a4 4 0 0 0 3.3-1.7l5.45-7.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.97a4 4 0 0 1 3.3 1.7l.64.9"/><path d="M22 18h-6.04a4 4 0 0 1-3.3-1.7l-.64-.9"/></svg><span>ลองจำแนกด้วยตัวเอง</span></h4>

<div class="re-interactive" data-re-interactive="d4-cloud-classifier">
<p class="re-sim-eyebrow" lang="en">SIMPLIFIED TEACHING MODEL · DEPLOYMENT CLASSIFIER</p>
<p class="re-sim-title">ชุดสภาพแวดล้อมแบบนี้ควรเรียกว่าอะไร</p>
<p class="re-sim-note">ตัวจำแนกอย่างง่ายเพื่อฝึกคิด ไม่ใช่นิยามทางกฎหมายหรือสัญญา แต่ละกรณีเป็นชุดสภาพแวดล้อมสมมติที่ประกอบจาก Private Cloud, AWS, Azure, GCP และ integration ระหว่าง Private กับ Public</p>

<p class="re-sim-note">คิดคำตอบก่อน แล้วเปิดแต่ละกรณีเพื่อตรวจผลและเหตุผล ใช้แป้น Tab และ Enter ได้</p>
<details class="re-self-check"><summary>Private Cloud</summary><p><strong>ผลการจำแนก</strong> — Private Cloud</p><p><strong>เหตุผล</strong> — องค์กรเดียว ไม่มี Public</p></details>
<details class="re-self-check"><summary>AWS</summary><p><strong>ผลการจำแนก</strong> — Public Cloud</p><p><strong>เหตุผล</strong> — ผู้ให้บริการสาธารณะรายเดียว</p></details>
<details class="re-self-check"><summary>Private Cloud + AWS · ไม่เชื่อม integration</summary><p><strong>ผลการจำแนก</strong> — Separate Private and Public</p><p><strong>เหตุผล</strong> — สองคลาวด์ที่ไม่มี portability ยังไม่ใช่ Hybrid (กรณีขอบเขต)</p></details>
<details class="re-self-check"><summary>Private Cloud + AWS · เชื่อม integration กับ Private</summary><p><strong>ผลการจำแนก</strong> — <strong>Hybrid</strong></p><p><strong>เหตุผล</strong> — คลาวด์ต่างชนิดเชื่อมให้ย้ายข้อมูลหรือแอปได้</p></details>
<details class="re-self-check"><summary>AWS + Azure</summary><p><strong>ผลการจำแนก</strong> — <strong>Multi-Cloud</strong></p><p><strong>เหตุผล</strong> — ผู้ให้บริการหลายราย แม้ไม่เชื่อมกันก็ยังเป็น Multi-Cloud</p></details>
<details class="re-self-check"><summary>AWS + Azure + GCP</summary><p><strong>ผลการจำแนก</strong> — <strong>Multi-Cloud</strong></p><p><strong>เหตุผล</strong> — workload แยกกันได้อิสระ</p></details>
<details class="re-self-check"><summary>Private Cloud + AWS + Azure · เชื่อม integration กับ Private</summary><p><strong>ผลการจำแนก</strong> — <strong>Hybrid + Multi-Cloud</strong></p><p><strong>เหตุผล</strong> — มีทั้งการผสม Private–Public และหลายผู้ให้บริการ</p></details>
<details class="re-self-check"><summary>Private Cloud + AWS + Azure · ไม่เชื่อม integration</summary><p><strong>ผลการจำแนก</strong> — <strong>Multi-Cloud</strong> + Private แยกต่างหาก</p><p><strong>เหตุผล</strong> — ส่วน Public เป็น Multi-Cloud แต่ยังไม่มี integration กับ Private</p></details>

<p class="re-sim-note">สองแนวคิดนี้ไม่ใช่คู่ตรงข้าม: Hybrid ถามว่า <em>ผสมคลาวด์ต่างชนิดและเชื่อมกันหรือไม่</em> ส่วน Multi-Cloud ถามว่า <em>ใช้ผู้ให้บริการกี่ราย</em> องค์กรหนึ่งจึงเป็นทั้งสองแบบพร้อมกันได้</p>
</div>

<p style="margin-top:var(--space-xl);color:var(--text-dim);font-size:0.875rem">คำถามฝึกหัดที่เขียนขึ้นใหม่ (original practice questions) ไม่ใช่ข้อสอบจริงของ ISC2 · ตอบได้ครั้งแรกนับคะแนน กดปุ่มแปลภาษาไทยได้ทุกข้อ</p>

<div data-reading-quiz="d4-435-check" data-review-title="4.3.5 — Hybrid vs. Multi-Cloud Check">
<div data-review-question="d4-435-multi" data-review-correct="multi">
<p lang="en" data-review-stem>A retailer runs its storefront on AWS and its sales analytics on Google Cloud. The two environments are not connected, and the retailer operates no private cloud. <strong>Which term BEST describes this arrangement?</strong></p>
<p lang="th" data-review-stem-th hidden>ผู้ค้าปลีกรายหนึ่งรันเว็บหน้าร้านบน AWS และรันระบบวิเคราะห์ยอดขายบน Google Cloud สองสภาพแวดล้อมนี้ไม่ได้เชื่อมกัน และผู้ค้าปลีกไม่มี Private Cloud <strong>คำใดอธิบายรูปแบบนี้ได้ดีที่สุด?</strong></p>
<ol type="A"><li data-review-option="multi" data-review-option-th="Multi-Cloud (คลาวด์หลายผู้ให้บริการ)">Multi-cloud</li><li data-review-option="hybrid" data-review-option-th="Hybrid Cloud (คลาวด์แบบผสมผสาน)">Hybrid cloud</li><li data-review-option="community" data-review-option-th="Community Cloud (คลาวด์สำหรับกลุ่มองค์กรเฉพาะ)">Community cloud</li><li data-review-option="private" data-review-option-th="Private Cloud (คลาวด์ส่วนตัว)">Private cloud</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Multi-cloud</strong></p><p lang="th" data-review-explanation>การใช้ผู้ให้บริการ public cloud ตั้งแต่สองรายคือ Multi-Cloud และผู้ให้บริการไม่จำเป็นต้องเชื่อมกัน Hybrid ต้องผสมคลาวด์ต่างชนิด เช่น Private กับ Public และมี integration ซึ่งโจทย์ไม่มี Community Cloud สงวนไว้ให้กลุ่มองค์กรที่มีข้อกำหนดร่วม และ Private Cloud สงวนไว้ให้องค์กรเดียว ไม่ใช่การใช้บริการสาธารณะสองราย</p></details>
</div>
<div data-review-question="d4-435-both" data-review-correct="both">
<p lang="en" data-review-stem>A bank connects its private cloud to workloads that it runs on both Microsoft Azure and AWS, so that data and applications can move between them. <strong>Which statement is MOST accurate?</strong></p>
<p lang="th" data-review-stem-th hidden>ธนาคารแห่งหนึ่งเชื่อม Private Cloud ของตนเข้ากับ workload ที่รันอยู่ทั้งบน Microsoft Azure และ AWS เพื่อให้ข้อมูลและแอปย้ายระหว่างกันได้ <strong>ข้อความใดถูกต้องมากที่สุด?</strong></p>
<ol type="A"><li data-review-option="hybrid-only" data-review-option-th="เป็น Hybrid อย่างเดียว เพราะ Multi-Cloud รวม Private Cloud ไม่ได้">It is only hybrid, because multi-cloud cannot include a private cloud</li><li data-review-option="multi-only" data-review-option-th="เป็น Multi-Cloud อย่างเดียว เพราะมีผู้ให้บริการมากกว่าหนึ่งราย">It is only multi-cloud, because more than one provider is involved</li><li data-review-option="neither" data-review-option-th="ไม่เป็นทั้งสองแบบ เพราะผู้ให้บริการที่เชื่อมกันรวมเป็นคลาวด์เดียว">It is neither, because connected providers form a single cloud</li><li data-review-option="both" data-review-option-th="เป็นทั้ง Hybrid และ Multi-Cloud เพราะสองแนวคิดซ้อนกันได้">It is both hybrid and multi-cloud, because the two ideas can overlap</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>It is both hybrid and multi-cloud, because the two ideas can overlap</strong></p><p lang="th" data-review-explanation>การเชื่อม Private Cloud กับ Public Cloud ให้ย้ายข้อมูลและแอปได้คือ Hybrid และการใช้ทั้ง Azure และ AWS คือ Multi-Cloud สองแนวคิดอยู่คนละแกนจึงเกิดพร้อมกันได้ ตัวเลือก "Hybrid อย่างเดียว" และ "Multi-Cloud อย่างเดียว" มองเพียงแกนเดียว ส่วนการเชื่อมผู้ให้บริการเข้าหากันไม่ได้ทำให้กลายเป็นคลาวด์เดียว</p></details>
</div>
</div>

<h3 id="topic-4-3-cloud-network-controls" style="margin-top:clamp(var(--space-xl), 4vw, var(--space-2xl));padding-top:clamp(var(--space-md), 2.5vw, var(--space-lg));border-top:1px solid var(--line)">4.3.6 Cloud Network Architecture &amp; Security Controls: สถาปัตยกรรมเครือข่ายคลาวด์</h3>

การรักษาความปลอดภัยเครือข่ายบนคลาวด์อาศัย **การกำหนดค่าเชิงซอฟต์แวร์ (Software-Defined)** ลูกค้าไม่ได้เดินสายหรือติดตั้งไฟร์วอลล์กายภาพเอง แต่สร้างเครือข่ายเสมือน แบ่ง subnet เขียน route และตั้งกฎกรองทราฟฟิกผ่าน console หรือ API หัวข้อนี้ใช้ศัพท์ของ AWS เป็นตัวอย่าง และบอกชื่อที่ต่างกันของผู้ให้บริการอื่นเมื่อจำเป็น

<h4 style="margin-top:var(--space-xl)">ชิ้นส่วนที่ต้องรู้จักก่อนอ่านแผนผัง</h4>

<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="cloud" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg><span><strong>VPC / VNet</strong> — เครือข่ายเสมือนส่วนตัวที่แยกเป็นเอกเทศบนคลาวด์ของผู้ให้บริการ ลูกค้าควบคุมช่วง IP, subnet และ route table ได้เหมือนศูนย์ข้อมูลส่วนตัว AWS และ Google Cloud เรียกว่า VPC ส่วน Azure เรียกว่า Virtual Network (VNet)</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="hash" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/></svg><span><strong>CIDR block</strong> — ช่วง IP ที่จัดให้ VPC หรือ subnet เช่น 10.0.0.0/16 คือทั้ง VPC และ 10.0.1.0/24 คือ subnet ย่อยภายใน</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="network" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg><span><strong>Subnet</strong> — ช่วง IP ย่อยภายใน VPC ที่ใช้วาง resource ตามระดับการเปิดเผย จะเป็น public หรือ private ขึ้นกับ route table ที่ผูกอยู่</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="route" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg><span><strong>Route table</strong> — ตารางกำหนดว่าแพ็กเก็ตที่ไปปลายทางใดจะถูกส่งไปที่ target ใด เลือกเส้นทางที่ตรงที่สุด (longest prefix match) และทุก route table มีเส้นทาง local ภายใน VPC</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="globe" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg><span><strong>Internet Gateway (IGW)</strong> — ประตูที่ผูกกับ VPC ให้ทราฟฟิกระหว่าง VPC กับอินเทอร์เน็ตผ่านได้ resource ต้องมี public IP และมี route ไปยัง IGW จึงสื่อสารกับอินเทอร์เน็ตโดยตรง</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="arrow-up-right" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg><span><strong>NAT Gateway</strong> — บริการแปลงที่อยู่ที่ให้ resource ใน private subnet เริ่มการเชื่อมต่อ IPv4 ออกไปภายนอกได้ แต่ภายนอกเริ่มการเชื่อมต่อเข้ามาหา resource เหล่านั้นผ่าน NAT ไม่ได้ ในแผนผังนี้เป็นแบบ zonal ซึ่งสร้างใน public subnet และผูก Elastic IP</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="shield" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg><span><strong>Security Group (SG)</strong> — ตัวกรองแบบ stateful ที่ผูกกับ resource หรือ network interface (ENI) ไม่ใช่ไฟร์วอลล์ภายใน Guest OS</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="filter" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg><span><strong>Network ACL (NACL)</strong> — ตัวกรองแบบ stateless ที่ระดับ subnet ตรวจขาเข้าและขาออกแยกกัน มีทั้ง Allow และ Deny เรียงตาม rule number</span></li>
</ul>

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="network" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:1px"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg><span>แผนผัง VPC แบบย่อ: สามชั้น สามเส้นทาง</span></h4>

อ่านจากบนลงล่าง ทราฟฟิกจากผู้ใช้เข้าทาง IGW ถึง load balancer ใน public subnet แล้วส่งต่อให้ app server ใน private subnet ซึ่งคุยกับฐานข้อมูลในชั้นในสุด ส่วนการออกอินเทอร์เน็ตของ app server ใช้อีกเส้นทางหนึ่งผ่าน NAT gateway

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
<svg id="d4-vpc-architecture" viewBox="0 0 420 792" role="img" aria-label="สถาปัตยกรรม AWS VPC แบบย่อเพื่อการสอน VPC 10.0.0.0/16 มีสาม subnet ที่แต่ละ subnet มี NACL เป็นขอบเขต Public subnet 10.0.1.0/24 มี route ค่าเริ่มต้นไปยัง Internet gateway และมี NAT gateway กับ load balancer ซึ่งมี security group Private app subnet 10.0.2.0/24 มี route ค่าเริ่มต้นไปยัง NAT gateway และมี app server ที่มี security group Private DB subnet 10.0.3.0/24 ไม่มี default route และมีฐานข้อมูลที่มี security group เส้นทาง 1 จาก Internet ผ่าน IGW ไป load balancer และ app server เส้นทาง 2 จาก app server ไปฐานข้อมูล เส้นทาง 3 app server ออกอินเทอร์เน็ตแบบ IPv4 ผ่าน NAT gateway และ IGW ฐานข้อมูลไม่มีเส้นทางออกอินเทอร์เน็ต" style="display:block;width:100%;max-width:500px;height:auto;margin:0 auto">
<rect x="60" y="8" width="300" height="44" rx="10" fill="var(--panel)" stroke="var(--text-dim)" stroke-width="2"/>
<g transform="translate(150 18) scale(1)" fill="none" stroke="var(--text-dim)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></g>
<text x="226" y="37" text-anchor="middle" font-size="17" fill="var(--text)" style="font-weight:700">Internet</text>
<rect x="60" y="88" width="300" height="38" rx="8" fill="var(--panel)" stroke="var(--text)" stroke-width="2"/>
<text x="210" y="113" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">Internet gateway (IGW)</text>
<rect x="6" y="144" width="408" height="640" rx="14" fill="none" stroke="var(--text)" stroke-width="2"/>
<text x="210" y="170" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">VPC 10.0.0.0/16</text>
<g fill="var(--panel-2)" stroke="var(--text-dim)" stroke-width="1.75" stroke-dasharray="8 5"><rect x="20" y="184" width="380" height="182" rx="10"/><rect x="20" y="386" width="380" height="182" rx="10"/><rect x="20" y="588" width="380" height="182" rx="10"/></g>
<g font-size="16" fill="var(--text-dim)" style="font-weight:700"><text x="32" y="206">NACL</text><text x="32" y="408">NACL</text><text x="32" y="610">NACL</text></g>
<g text-anchor="middle"><text x="210" y="208" font-size="16" fill="var(--text)" style="font-weight:700">Public subnet</text><text x="210" y="228" font-size="16" fill="var(--text-dim)" style="font-weight:400">10.0.1.0/24</text><text x="210" y="248" font-size="16" fill="var(--re-viz-blue)" style="font-weight:600">default → IGW</text></g>
<g text-anchor="middle"><text x="210" y="410" font-size="16" fill="var(--text)" style="font-weight:700">Private app subnet</text><text x="210" y="430" font-size="16" fill="var(--text-dim)" style="font-weight:400">10.0.2.0/24</text><text x="210" y="450" font-size="16" fill="var(--re-viz-amber)" style="font-weight:600">default → NAT GW</text></g>
<g text-anchor="middle"><text x="210" y="612" font-size="16" fill="var(--text)" style="font-weight:700">Private DB subnet</text><text x="210" y="632" font-size="16" fill="var(--text-dim)" style="font-weight:400">10.0.3.0/24</text><text x="210" y="652" font-size="16" fill="var(--re-viz-red)" style="font-weight:600">no default route</text></g>
<rect x="36" y="272" width="128" height="48" rx="8" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="2"/>
<text x="100" y="302" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">NAT GW</text>
<g fill="none" stroke="var(--text-dim)" stroke-width="1.5" stroke-dasharray="2 4"><rect x="244" y="264" width="150" height="90" rx="10"/><rect x="244" y="466" width="150" height="90" rx="10"/><rect x="244" y="668" width="150" height="90" rx="10"/></g>
<g font-size="16" fill="var(--text-dim)" style="font-weight:700"><text x="254" y="346">SG</text><text x="254" y="548">SG</text><text x="254" y="750">SG</text></g>
<rect x="252" y="272" width="136" height="48" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2"/>
<text x="320" y="302" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">Load balancer</text>
<rect x="252" y="474" width="136" height="48" rx="8" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2"/>
<text x="320" y="504" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">App server</text>
<path d="M260 684a60 9 0 1 0 120 0a60 9 0 1 0-120 0M260 684v36a60 9 0 0 0 120 0v-36" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="2"/>
<text x="320" y="716" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">Database</text>
<line x1="320" y1="52" x2="320" y2="76" stroke="var(--re-viz-blue)" stroke-width="2.5"/><polygon points="320,88 314,77 326,77" fill="var(--re-viz-blue)"/>
<line x1="320" y1="126" x2="320" y2="260" stroke="var(--re-viz-blue)" stroke-width="2.5"/><polygon points="320,272 314,261 326,261" fill="var(--re-viz-blue)"/>
<line x1="320" y1="320" x2="320" y2="462" stroke="var(--re-viz-blue)" stroke-width="2.5"/><polygon points="320,474 314,463 326,463" fill="var(--re-viz-blue)"/>
<line x1="320" y1="522" x2="320" y2="668" stroke="var(--re-viz-green)" stroke-width="2.5"/><polygon points="320,680 314,669 326,669" fill="var(--re-viz-green)"/>
<g fill="none" stroke="var(--re-viz-amber)" stroke-width="2.5" stroke-dasharray="7 5"><path d="M252 498H100V332"/><path d="M100 272V138"/><path d="M100 88V64"/></g>
<polygon points="100,320 94,331 106,331" fill="var(--re-viz-amber)"/><polygon points="100,126 94,137 106,137" fill="var(--re-viz-amber)"/><polygon points="100,52 94,63 106,63" fill="var(--re-viz-amber)"/>
<circle cx="344" cy="68" r="12" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="344" y="73" text-anchor="middle" font-size="16" fill="var(--re-viz-blue)" style="font-weight:700">1</text><circle cx="344" cy="596" r="12" fill="var(--panel)" stroke="var(--re-viz-green)" stroke-width="2"/><text x="344" y="601" text-anchor="middle" font-size="16" fill="var(--re-viz-green)" style="font-weight:700">2</text><circle cx="76" cy="68" r="12" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="2"/><text x="76" y="73" text-anchor="middle" font-size="16" fill="var(--re-viz-amber)" style="font-weight:700">3</text><circle cx="176" cy="482" r="12" fill="var(--panel)" stroke="var(--re-viz-amber)" stroke-width="2"/><text x="176" y="487" text-anchor="middle" font-size="16" fill="var(--re-viz-amber)" style="font-weight:700">3</text>
</svg>
<figcaption>สถาปัตยกรรมแบบย่อเพื่อการสอน ไม่ใช่แบบ High Availability สำหรับใช้งานจริง (ระบบจริงกระจายหลาย Availability Zone) · เส้นทึบสีน้ำเงิน ① Internet → IGW → Load balancer → App server · เส้นทึบสีเขียว ② App server → Database · เส้นประสีส้ม ③ App server ออกอินเทอร์เน็ตแบบ IPv4 ผ่าน NAT GW (แบบ zonal ใน public subnet) และ IGW · กรอบเส้นประคือขอบเขต subnet ที่ NACL ตรวจ กรอบจุดคือ Security Group ที่ผูกกับ resource</figcaption>
</figure>

<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="route" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg><span><strong>เส้นทาง ① ขาเข้าและคำตอบ</strong> — ผู้ใช้เชื่อมต่อ HTTPS ผ่าน IGW ถึง load balancer ซึ่งส่งต่อไปยัง app server คำตอบย้อนทางเดิมกลับไปหาผู้ใช้ load balancer อยู่ใน public subnet เพราะต้องรับการเชื่อมต่อจากอินเทอร์เน็ต</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="database" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-green);margin-top:4px"><path d="M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg><span><strong>เส้นทาง ② ภายใน VPC</strong> — app server ส่งคำสั่งไปยังฐานข้อมูลผ่าน route local ของ VPC และ SG ของฐานข้อมูลอนุญาตเฉพาะทราฟฟิกจาก SG ของ app server</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="arrow-up-right" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg><span><strong>เส้นทาง ③ ขาออกที่ได้รับอนุญาต</strong> — app server ดาวน์โหลด patch ผ่าน NAT gateway ซึ่งส่งต่อออก IGW คำตอบกลับมาตามการเชื่อมต่อที่ NAT ติดตามไว้ แต่ไม่มีใครบนอินเทอร์เน็ตเริ่มเชื่อมต่อเข้า app server <strong>ผ่าน NAT gateway</strong> ได้</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="lock" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-red);margin-top:4px"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg><span><strong>ฐานข้อมูลไม่มีเส้นทางออกอินเทอร์เน็ต</strong> — route table ของ DB subnet มีเพียงเส้นทาง local จึงไม่มีทั้งทางเข้าและทางออกกับอินเทอร์เน็ต ไม่มีเส้นทาง NAT ที่ทำให้ฐานข้อมูลเริ่มการเชื่อมต่อออกไปได้</span></li>
</ul>

<h4 style="margin-top:var(--space-xl)">Public Subnet vs. Private Subnet</h4>

แผนผังแบ่ง subnet เป็นสามชั้น แต่สิ่งที่ทำให้ subnet หนึ่งเป็น public หรือ private ไม่ใช่ชื่อที่ตั้งไว้ หากเป็น **route table ที่ผูกอยู่**: subnet ที่มี route ไปยัง IGW คือ public subnet ตารางนี้เทียบผลที่ตามมาทีละประเด็น

<div class="d4-table" style="overflow-x:auto;margin-block:var(--space-lg);border:1px solid var(--line);border-radius:8px;background:var(--panel)"><table style="width:100%;border-collapse:collapse;font-size:0.9375rem;line-height:1.55"><thead><tr><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word;white-space:nowrap">ประเด็น</th><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Public subnet</th><th scope="col" style="text-align:left;padding:8px 10px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Private subnet</th></tr></thead><tbody><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Route ไปอินเทอร์เน็ต</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">มี route ไปยัง <strong>Internet Gateway (IGW)</strong> โดยตรง</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><strong>ไม่มี</strong> route ตรงไปยัง IGW</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Resource ที่เหมาะ</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Load Balancer, Bastion Host, NAT gateway แบบ zonal</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">App server, ฐานข้อมูล และงานภายใน</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Addressing</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">Resource ต้องมี public IPv4 หรือ Elastic IP จึงสื่อสารกับอินเทอร์เน็ตโดยตรง</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ใช้ private IP ภายใน VPC</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">การออกอินเทอร์เน็ต</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ออกผ่าน IGW ได้ เมื่อ resource มี public IP และ SG กับ NACL อนุญาต</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ไม่จำเป็นเสมอไป ถ้าต้องการ ใช้ทางควบคุม เช่น <strong>NAT Gateway</strong> สำหรับ IPv4</td></tr><tr><th scope="row" style="text-align:left;font-weight:600;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ความต้องการด้านความปลอดภัย</th><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">SG และ NACL ต้องเปิดเฉพาะพอร์ตที่ให้บริการ</td><td style="text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ป้องกันจากการเข้าถึงภายนอกโดยโครงสร้าง แต่ยังต้องคุมทราฟฟิกภายใน</td></tr></tbody></table></div>

ทางเลือกสำหรับการออกอินเทอร์เน็ตจาก private subnet ขึ้นกับสถาปัตยกรรมและนโยบาย:

<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="arrow-up-right" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg><span><strong>NAT Gateway</strong> — บริการ managed ที่ AWS ดูแลความพร้อมใช้งานและการขยายให้ มีสองโหมด: <strong>zonal</strong> สร้างใน public subnet ของ Availability Zone หนึ่ง (AWS แนะนำหนึ่งตัวต่อ AZ เพื่อความทนทาน) และ <strong>regional</strong> ซึ่งไม่ต้องระบุ subnet และขยายข้าม AZ ตามที่ workload อยู่ให้อัตโนมัติ ใช้หลักกับการออกอินเทอร์เน็ตแบบ IPv4 (NAT gateway แบบ zonal ยังรองรับ NAT64 ให้ระบบ IPv6-only คุยกับปลายทาง IPv4 ได้) ข้อจำกัดของโหมด regional คือไม่รองรับ private NAT และการขยายเข้า AZ ใหม่อาจใช้เวลาถึงราว 60 นาที</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="server" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg><span><strong>NAT instance</strong> — EC2 instance ที่ลูกค้าตั้งค่าเป็น NAT เอง ลูกค้าต้องดูแล patch การขยาย และความพร้อมใช้งานเอง</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="globe" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg><span><strong>Egress-only Internet Gateway</strong> — สำหรับ <strong>IPv6</strong> ซึ่งไม่ใช้ NAT ให้ instance เริ่มการเชื่อมต่อ IPv6 ออกไปได้ แต่กันการเชื่อมต่อที่เริ่มจากอินเทอร์เน็ตเข้ามา</span></li>
</ul>

<div style="display:flex;gap:var(--space-sm);align-items:flex-start;margin-block:var(--space-lg)"><svg class="re-icon" data-icon="alert-triangle" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg><p style="margin:0"><strong>สามความเข้าใจผิดที่พบบ่อย</strong> — private subnet ไม่ได้ต้องมี NAT ทุกครั้ง (ฐานข้อมูลที่ไม่ต้องออกภายนอกไม่ควรมี) · resource ใน public subnet ไม่ได้เข้าถึงจากอินเทอร์เน็ตได้ทุกตัว ต้องมี public IP และ SG/NACL ต้องอนุญาตด้วย · NAT ไม่ใช่ไฟร์วอลล์ มันกันการเชื่อมต่อที่เริ่มจากภายนอกได้ แต่ไม่ได้กรองตามนโยบายว่าขาออกไปที่ใดได้บ้าง</p></div>

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="table" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:1px"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M12 3v18"/></svg><span>หลักฐานจาก Route Table</span></h4>

ถึงตรงนี้เป็นคำอธิบาย ส่วนนี้คือสิ่งที่ผู้ดูแลเปิดดูจริงใน console เพื่อยืนยันว่าแต่ละ subnet ออกอินเทอร์เน็ตทางไหน หรือไม่มีทางออกเลย แต่ละกลุ่มตรงกับ subnet หนึ่งชั้นในแผนผัง

<p style="margin:0;font-size:0.875rem;color:var(--text-dim)"><strong>SYNTHETIC FIXTURE</strong> · AWS route table ตามแผนผังด้านบน (ตัวอย่างเพื่อการสอน ไม่ใช่ config ที่นำไป deploy ได้ทันที)</p>

<div class="d4-table" style="overflow-x:auto;margin-block:var(--space-lg);border:1px solid var(--line);border-radius:8px;background:var(--panel)"><table style="width:100%;border-collapse:collapse;font-size:0.875rem;line-height:1.55"><thead><tr><th scope="col" style="text-align:left;padding:8px 8px;border-bottom:2px solid var(--line);background:var(--panel-2);font-weight:700;word-break:normal">Destination</th><th scope="col" style="text-align:left;padding:8px 8px;border-bottom:2px solid var(--line);background:var(--panel-2);font-weight:700;word-break:normal">Target</th><th scope="col" style="text-align:left;padding:8px 8px;border-bottom:2px solid var(--line);background:var(--panel-2);font-weight:700;word-break:normal">ความหมาย</th></tr></thead><tbody><tr><th scope="colgroup" colspan="3" style="text-align:left;padding:8px 8px;border-top:2px solid var(--line);border-left:4px solid var(--re-viz-blue);font-weight:700">Route table · Public subnet · 10.0.1.0/24</th></tr><tr><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>10.0.0.0/16</code></td><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>local</code></td><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ทราฟฟิกภายใน VPC อยู่ภายใน VPC</td></tr><tr><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>0.0.0.0/0</code></td><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>igw-…</code></td><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ปลายทางอื่นทั้งหมดออกทาง IGW</td></tr><tr><th scope="colgroup" colspan="3" style="text-align:left;padding:8px 8px;border-top:2px solid var(--line);border-left:4px solid var(--re-viz-amber);font-weight:700">Route table · Private app subnet · 10.0.2.0/24</th></tr><tr><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>10.0.0.0/16</code></td><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>local</code></td><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">มีเส้นทางถึง load balancer และฐานข้อมูลภายใน VPC (การอนุญาตขึ้นกับ SG และ NACL)</td></tr><tr><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>0.0.0.0/0</code></td><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>nat-…</code></td><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ขาออกอินเทอร์เน็ต IPv4 ผ่าน NAT GW</td></tr><tr><th scope="colgroup" colspan="3" style="text-align:left;padding:8px 8px;border-top:2px solid var(--line);border-left:4px solid var(--re-viz-red);font-weight:700">Route table · Private DB subnet · 10.0.3.0/24</th></tr><tr><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>10.0.0.0/16</code></td><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>local</code></td><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">มีเส้นทางเฉพาะภายใน VPC</td></tr><tr><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ไม่มี</td><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">—</td><td style="padding:8px 8px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ไม่มี default route จึงไม่มีทางไปอินเทอร์เน็ต</td></tr></tbody></table></div>

วิธีอ่าน: route table เลือกแถวที่ **destination ตรงกับปลายทางได้เจาะจงที่สุด** แพ็กเก็ตไปยัง 10.0.3.25 ตรงทั้ง 10.0.0.0/16 และ 0.0.0.0/0 แต่ /16 เจาะจงกว่า จึงส่งแบบ local ภายใน VPC ส่วนแพ็กเก็ตไปยัง 198.51.100.7 ตรงเฉพาะ 0.0.0.0/0 จึงไปที่ target ของ default route ตารางนี้พิสูจน์ได้ว่าแพ็กเก็ต **ไปทางไหน** แต่ไม่ได้พิสูจน์ว่า **ได้รับอนุญาต** ซึ่งเป็นหน้าที่ของ SG และ NACL

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="shield" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:1px"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg><span>Security Group vs. Network ACL</span></h4>

Route table ตอบว่าแพ็กเก็ต **ไปทางไหน** ส่วนคำถามว่า **อนุญาตหรือไม่** ตอบด้วยตัวกรองสองชั้นที่ทำงานคนละระดับ: **Network ACL** ที่ขอบ subnet และ **Security Group** ที่ network interface ของแต่ละ resource แพ็กเก็ตจากอินเทอร์เน็ตต้องผ่านทั้งสองชั้นตามลำดับในภาพ

<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">
<svg id="d4-sg-nacl-nested" viewBox="0 0 420 300" role="img" aria-label="ทราฟฟิกจาก client ภายนอกต้องผ่าน NACL ที่ขอบ subnet ก่อนเป็นจุดที่ 1 แล้วจึงผ่าน Security Group ที่ผูกกับ network interface ของ web server เป็นจุดที่ 2 ส่วน app server ใน subnet เดียวกันมี Security Group ของตนเอง" style="display:block;width:100%;max-width:500px;height:auto;margin:0 auto">
<rect x="4" y="118" width="96" height="56" rx="8" fill="var(--panel)" stroke="var(--text-dim)" stroke-width="2"/>
<text x="52" y="152" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">Client</text>
<rect x="136" y="10" width="280" height="282" rx="12" fill="var(--panel-2)" stroke="var(--text-dim)" stroke-width="2" stroke-dasharray="8 5"/>
<text x="150" y="36" font-size="16" fill="var(--text)" style="font-weight:700">Subnet · NACL</text>
<g fill="none" stroke="var(--re-viz-blue)" stroke-width="1.75" stroke-dasharray="2 4"><rect x="236" y="64" width="168" height="100" rx="10"/><rect x="236" y="184" width="168" height="96" rx="10"/></g>
<rect x="250" y="80" width="140" height="50" rx="8" fill="var(--panel)" stroke="var(--text)" stroke-width="2"/>
<text x="320" y="111" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">Web server</text>
<text x="246" y="156" font-size="16" fill="var(--re-viz-blue)" style="font-weight:700">SG · ENI</text>
<rect x="250" y="196" width="140" height="50" rx="8" fill="var(--panel)" stroke="var(--text)" stroke-width="2"/>
<text x="320" y="227" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">App server</text>
<text x="246" y="272" font-size="16" fill="var(--re-viz-blue)" style="font-weight:700">SG · ENI</text>
<line x1="100" y1="146" x2="186" y2="146" stroke="var(--re-viz-blue)" stroke-width="2.5"/>
<path d="M186 146V105H238" fill="none" stroke="var(--re-viz-blue)" stroke-width="2.5"/>
<polygon points="250,105 238,99 238,111" fill="var(--re-viz-blue)"/>
<circle cx="136" cy="146" r="12" fill="var(--panel)" stroke="var(--text)" stroke-width="2"/><text x="136" y="151" text-anchor="middle" font-size="16" fill="var(--text)" style="font-weight:700">1</text>
<circle cx="236" cy="105" r="12" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="2"/><text x="236" y="110" text-anchor="middle" font-size="16" fill="var(--re-viz-blue)" style="font-weight:700">2</text>
</svg>
<figcaption>① NACL ตรวจทุกแพ็กเก็ตที่ข้ามขอบ subnet ทั้งขาเข้าและขาออกแยกกัน ② Security Group ตรวจที่ network interface (ENI) ของ resource แต่ละตัว ทราฟฟิกจากภายนอกต้องผ่านทั้งสองชั้นจึงถึงเซิร์ฟเวอร์ ส่วนทราฟฟิกระหว่าง resource ใน subnet เดียวกันไม่ข้ามขอบ subnet จึงไม่ผ่าน NACL มีเพียง SG ตรวจ</figcaption>
</figure>

<div class="d4-compare" style="margin-block:var(--space-lg)">
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">ขอบเขต</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Security Group (AWS)</span><span style="display:block;line-height:1.6">resource / network interface (ENI)</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Network ACL (AWS)</span><span style="display:block;line-height:1.6">subnet</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Azure NSG (เพื่อเทียบ)</span><span style="display:block;line-height:1.6">subnet หรือ NIC</span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">State</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Security Group (AWS)</span><span style="display:block;line-height:1.6"><strong>Stateful</strong> — คำตอบของการเชื่อมต่อที่อนุญาตผ่านอัตโนมัติ</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Network ACL (AWS)</span><span style="display:block;line-height:1.6"><strong>Stateless</strong> — ประเมินขาเข้าและขาออกแยกกัน</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Azure NSG (เพื่อเทียบ)</span><span style="display:block;line-height:1.6"><strong>Stateful</strong></span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">ชนิดกฎ</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Security Group (AWS)</span><span style="display:block;line-height:1.6">Allow เท่านั้น</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Network ACL (AWS)</span><span style="display:block;line-height:1.6">Allow และ Deny</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Azure NSG (เพื่อเทียบ)</span><span style="display:block;line-height:1.6">Allow และ Deny</span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">ลำดับการประเมิน</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Security Group (AWS)</span><span style="display:block;line-height:1.6">พิจารณากฎทั้งหมดรวมกัน</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Network ACL (AWS)</span><span style="display:block;line-height:1.6">เรียงตาม rule number เลขน้อยก่อน ตรงกฎแรกแล้วหยุด</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Azure NSG (เพื่อเทียบ)</span><span style="display:block;line-height:1.6">เรียงตาม priority</span></div></div></div>
<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">ทราฟฟิกที่ไม่ตรงกฎใด</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)"><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Security Group (AWS)</span><span style="display:block;line-height:1.6">ถูกปฏิเสธ (SG ที่สร้างใหม่ไม่มีกฎขาเข้า และเปิดขาออกทั้งหมดเป็นค่าเริ่มต้น)</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Network ACL (AWS)</span><span style="display:block;line-height:1.6">ตกกฎ <code>*</code> ที่ deny ท้ายตาราง</span></div><div style="flex:1 1 120px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">Azure NSG (เพื่อเทียบ)</span><span style="display:block;line-height:1.6">ตกกฎค่าเริ่มต้นของ NSG: อนุญาตทราฟฟิกภายใน VNet และ Azure Load Balancer ขาเข้า อนุญาต Internet ขาออก แล้วจึง DenyAll</span></div></div></div>
</div>

<div style="display:flex;gap:var(--space-sm);align-items:flex-start;margin-block:var(--space-lg)"><svg class="re-icon" data-icon="alert-triangle" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:4px"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg><p style="margin:0"><strong>อย่าเหมารวมทุกผู้ให้บริการ</strong> — ความต่าง stateful/stateless ข้างต้นเป็นพฤติกรรมของ AWS ผู้ให้บริการอื่นมีรายละเอียดต่างกัน เช่น Azure NSG เป็น stateful และมีทั้ง Allow/Deny โดยผูกกับ subnet หรือ NIC ได้ ข้อสอบที่ระบุผู้ให้บริการต้องตอบตามผู้ให้บริการนั้น</p></div>

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="refresh-cw" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:1px"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg><span>Stateful vs. Stateless: ดูทั้งขาไปและขากลับ</span></h4>

คำว่า stateful และ stateless ต่างกันที่คำถามเดียว: <em>ตัวกรองจำได้ไหมว่าแพ็กเก็ตขากลับเป็นคำตอบของคำขอที่อนุญาตไปแล้ว</em> ตามการเชื่อมต่อ HTTPS หนึ่งครั้งผ่านตัวกรองทั้งสองแบบ:

<div style="display:flex;flex-wrap:wrap;gap:var(--space-lg);align-items:stretch;margin-block:var(--space-lg)">
<div style="flex:1 1 280px;min-width:0"><div style="border-top:4px solid var(--re-viz-blue);padding-top:var(--space-sm)"><p style="margin:0;display:flex;gap:var(--space-xs);align-items:flex-start"><svg class="re-icon" data-icon="shield" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:3px"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg><strong>Security Group · stateful (จำการเชื่อมต่อ)</strong></p><ol style="margin:var(--space-xs) 0 0;padding-left:1.5em"><li style="margin-top:var(--space-xs)">คำขอจาก client <code>198.51.100.7:49152</code> ไปยัง server <code>:443</code> ตรงกฎ inbound allow TCP 443 จึงผ่าน</li><li style="margin-top:var(--space-xs)">SG บันทึกการเชื่อมต่อนี้ไว้ (connection tracking): IP และพอร์ตต้นทาง IP และพอร์ตปลายทาง และโปรโตคอล</li><li style="margin-top:var(--space-xs)">คำตอบจาก <code>:443</code> กลับไปยัง <code>:49152</code> ตรงกับการเชื่อมต่อที่บันทึกไว้ จึงผ่านทันที <strong>โดยไม่ต้องดูกฎ outbound</strong></li><li style="margin-top:var(--space-xs)">เมื่อการเชื่อมต่อจบหรือหมดเวลา รายการติดตามถูกลบ แพ็กเก็ตใหม่ต้องผ่านกฎอีกครั้ง</li></ol></div></div>
<div style="flex:1 1 280px;min-width:0"><div style="border-top:4px solid var(--re-viz-amber);padding-top:var(--space-sm)"><p style="margin:0;display:flex;gap:var(--space-xs);align-items:flex-start"><svg class="re-icon" data-icon="filter" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-amber);margin-top:3px"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg><strong>Network ACL · stateless (ไม่จำการเชื่อมต่อ)</strong></p><ol style="margin:var(--space-xs) 0 0;padding-left:1.5em"><li style="margin-top:var(--space-xs)">คำขอเดียวกันถูกเทียบกับกฎ inbound ตามลำดับ rule number ตรงกฎ allow TCP 443 จึงผ่าน</li><li style="margin-top:var(--space-xs)">NACL <strong>ไม่บันทึกอะไรไว้</strong> จึงไม่รู้ว่าแพ็กเก็ตถัดไปเป็นคำตอบของคำขอนี้</li><li style="margin-top:var(--space-xs)">คำตอบขาออกไปยังพอร์ต 49152 ถูกเทียบกับกฎ outbound เหมือนแพ็กเก็ตใหม่ ต้องมีกฎ allow ช่วง ephemeral เช่น 1024–65535 มิฉะนั้นตกกฎ <code>*</code> deny</li><li style="margin-top:var(--space-xs)">ผลคือ NACL ต้องเขียนกฎให้ครบทั้งสองทิศ ส่วน SG เขียนเฉพาะทิศที่เริ่มการเชื่อมต่อ</li></ol></div></div>
</div>

<p style="margin-top:var(--space-lg)">ชุดกรณีด้านล่างใช้การเชื่อมต่อเดียวกันนี้ แล้วเปลี่ยนกฎทีละกรณี บางกรณีเป็นการทวนสิ่งที่เพิ่งอ่าน บางกรณีต้องคิดต่อ ลองตอบก่อนเปิดดูผล</p>

<div class="re-interactive" data-re-interactive="d4-sg-nacl-sim">
<p class="re-sim-eyebrow" lang="en">SYNTHETIC TRAFFIC SIMULATION · STATEFUL VS. STATELESS</p>
<p class="re-sim-title">คำขอผ่านเข้าไปได้ แต่คำตอบกลับออกมาได้หรือไม่</p>
<p class="re-sim-note">การเชื่อมต่อที่ใช้: client ใช้ source port 49152 ส่งคำขอไปยัง server port 443 คำตอบกลับวิ่งจาก server port 443 ไปยัง client port 49152 · สมมติว่า route และ control อื่นถูกต้อง และไม่ได้จำลอง TCP handshake ครบทุกแพ็กเก็ต</p>

<p class="re-sim-note">อ่านกฎของแต่ละกรณี คาดว่าคำขอและคำตอบจะผ่านหรือไม่ แล้วเปิดกรณีนั้นเพื่อตรวจ</p>
<details class="re-self-check"><summary>กรณี 1: <strong>Security Group</strong> · inbound allow TCP 443 · ไม่ได้เพิ่มกฎ outbound สำหรับคำตอบ</summary><p><strong>คำขอ client:49152 → server:443</strong> — ผ่าน</p><p><strong>คำตอบ server:443 → client:49152</strong> — ผ่านอัตโนมัติ เพราะ SG ติดตามการเชื่อมต่อ (stateful)</p><p><strong>ผล</strong> — <strong>สำเร็จ</strong></p></details>
<details class="re-self-check"><summary>กรณี 2: <strong>NACL</strong> · inbound allow TCP 443 · outbound มีแค่กฎ deny ค่าเริ่มต้น</summary><p><strong>คำขอ client:49152 → server:443</strong> — ผ่าน server สร้างคำตอบแล้ว</p><p><strong>คำตอบ server:443 → client:49152</strong> — <strong>ถูกบล็อกที่ NACL ขาออก</strong> ไม่มีกฎอนุญาตพอร์ต 49152</p><p><strong>ผล</strong> — <strong>Timeout</strong> ฝั่ง client</p></details>
<details class="re-self-check"><summary>กรณี 3: <strong>NACL</strong> · inbound allow TCP 443 · outbound allow TCP 1024–65535</summary><p><strong>คำขอ client:49152 → server:443</strong> — ผ่าน</p><p><strong>คำตอบ server:443 → client:49152</strong> — ผ่าน เพราะกฎขาออกครอบคลุม ephemeral port</p><p><strong>ผล</strong> — <strong>สำเร็จ</strong></p></details>
<details class="re-self-check"><summary>กรณี 4: <strong>SG หรือ NACL</strong> · ไม่มีกฎอนุญาต TCP 443 ขาเข้า (หรือ NACL deny)</summary><p><strong>คำขอ client:49152 → server:443</strong> — <strong>ถูกบล็อกขาเข้า</strong></p><p><strong>คำตอบ server:443 → client:49152</strong> — ไม่มีคำตอบ เพราะคำขอไปไม่ถึง server</p><p><strong>ผล</strong> — <strong>ล้มเหลว</strong></p></details>

<details class="re-self-check"><summary>ทำไมกรณี 2 จึงหลอกตา</summary><p>ผู้ดูแลมักเห็นว่าเปิด 443 ขาเข้าแล้วจึงคิดว่าเสร็จ แต่ NACL เป็น stateless จึงไม่จำว่าแพ็กเก็ตขาออกเป็นคำตอบของคำขอที่อนุญาตไว้ ทุกแพ็กเก็ตขาออกถูกประเมินกับกฎ outbound ใหม่ คำตอบที่มุ่งไปพอร์ต 49152 จึงตกกฎ deny ค่าเริ่มต้น server ทำงานปกติ แต่ client ไม่ได้รับอะไรกลับจนหมดเวลา</p></details>
</div>

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:var(--space-xl)"><svg class="re-icon" data-icon="table" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:1px"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M12 3v18"/></svg><span>หลักฐานจาก NACL Rule Table</span></h4>

<p style="margin:0;font-size:0.875rem;color:var(--text-dim)"><strong>SYNTHETIC FIXTURE</strong> · NACL ของ public subnet ที่มี load balancer รับ HTTPS (IPv4 เท่านั้น ตัวอย่างเพื่อการสอน)</p>

**Inbound rules**

<div class="d4-table" style="overflow-x:auto;margin-block:var(--space-lg);border:1px solid var(--line);border-radius:8px;background:var(--panel)"><table style="width:100%;border-collapse:collapse;font-size:0.875rem;line-height:1.55"><thead><tr><th scope="col" style="text-align:right;padding:8px 6px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Rule #</th><th scope="col" style="text-align:left;padding:8px 6px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Traffic</th><th scope="col" style="text-align:left;padding:8px 6px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Source</th><th scope="col" style="text-align:left;padding:8px 6px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Action</th></tr></thead><tbody><tr><th scope="row" style="text-align:right;font-weight:600;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">100</th><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">TCP 443</td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>0.0.0.0/0</code></td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ALLOW</td></tr><tr><th scope="row" style="text-align:right;font-weight:600;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">110</th><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">TCP 1024–65535</td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>0.0.0.0/0</code></td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ALLOW</td></tr><tr><th scope="row" style="text-align:right;font-weight:600;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>*</code></th><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">All traffic</td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>0.0.0.0/0</code></td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">DENY</td></tr></tbody></table></div>

**Outbound rules**

<div class="d4-table" style="overflow-x:auto;margin-block:var(--space-lg);border:1px solid var(--line);border-radius:8px;background:var(--panel)"><table style="width:100%;border-collapse:collapse;font-size:0.875rem;line-height:1.55"><thead><tr><th scope="col" style="text-align:right;padding:8px 6px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Rule #</th><th scope="col" style="text-align:left;padding:8px 6px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Traffic</th><th scope="col" style="text-align:left;padding:8px 6px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Destination</th><th scope="col" style="text-align:left;padding:8px 6px;border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;overflow-wrap:break-word">Action</th></tr></thead><tbody><tr><th scope="row" style="text-align:right;font-weight:600;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">100</th><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">TCP 1024–65535</td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>0.0.0.0/0</code></td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ALLOW</td></tr><tr><th scope="row" style="text-align:right;font-weight:600;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">110</th><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">TCP 443</td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>0.0.0.0/0</code></td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">ALLOW</td></tr><tr><th scope="row" style="text-align:right;font-weight:600;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>*</code></th><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">All traffic</td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word"><code>0.0.0.0/0</code></td><td style="text-align:left;padding:8px 6px;border-top:1px solid var(--line);vertical-align:top;word-break:normal;overflow-wrap:break-word">DENY</td></tr></tbody></table></div>

<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="hash" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/></svg><span><strong>Inbound 100</strong> รับคำขอ HTTPS จากผู้ใช้ · <strong>Outbound 100</strong> ปล่อยคำตอบกลับไปยัง ephemeral port ของ client ถ้าไม่มีแถวนี้ จะเกิดกรณีที่ 2 ในตารางจำลองด้านบน</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="hash" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/></svg><span><strong>Outbound 110</strong> ให้ resource ใน subnet เริ่ม HTTPS ออกไป และ <strong>Inbound 110</strong> รับคำตอบที่กลับมายัง ephemeral port เพราะ NACL ไม่จำการเชื่อมต่อ</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="filter" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--text-dim);margin-top:4px"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg><span><strong>กฎ * ท้ายตาราง</strong> ปฏิเสธทุกอย่างที่ไม่ตรงกฎก่อนหน้า กฎนี้ลบไม่ได้ NACL ค่าเริ่มต้นของ VPC อนุญาตทั้งหมด แต่ NACL ที่สร้างใหม่ปฏิเสธทั้งหมดจนกว่าจะเพิ่มกฎ</span></li>
<li style="display:flex;gap:var(--space-sm);align-items:flex-start"><svg class="re-icon" data-icon="info" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:4px"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg><span><strong>ทำไมใช้ 1024–65535</strong> — client แต่ละระบบเลือก ephemeral port ต่างกัน (เช่น Linux หลายรุ่นใช้ 32768–60999 และ Windows ใช้ 49152–65535) AWS จึงแนะนำช่วงกว้างนี้สำหรับคำตอบ ช่วงกว้างนี้ก็เป็นการแลกกับความเข้มงวด จึงยังต้องมี SG ช่วยคุมระดับ resource</span></li>
</ul>

<p style="margin-top:var(--space-xl);color:var(--text-dim);font-size:0.875rem">คำถามฝึกหัดที่เขียนขึ้นใหม่ (original practice questions) ไม่ใช่ข้อสอบจริงของ ISC2 · ตอบได้ครั้งแรกนับคะแนน กดปุ่มแปลภาษาไทยได้ทุกข้อ</p>

<div data-reading-quiz="d4-436-check" data-review-title="4.3.6 — Cloud Network Controls Check">
<div data-review-question="d4-436-subnet" data-review-correct="private-nat">
<p lang="en" data-review-stem>An application server must download operating-system updates from the internet over IPv4, but it must never accept connections that are initiated from the internet. <strong>Where should the server BEST be placed?</strong></p>
<p lang="th" data-review-stem-th hidden>Application server ต้องดาวน์โหลดอัปเดตระบบปฏิบัติการจากอินเทอร์เน็ตผ่าน IPv4 แต่ต้องไม่รับการเชื่อมต่อใด ๆ ที่เริ่มจากอินเทอร์เน็ตเลย <strong>ควรวางเซิร์ฟเวอร์นี้ไว้ที่ใดจึงเหมาะสมที่สุด?</strong></p>
<ol type="A"><li data-review-option="public-ip" data-review-option-th="ใน public subnet พร้อม public IP และ default route ไปยัง IGW">In a public subnet with a public IP address and a default route to the IGW</li><li data-review-option="private-nat" data-review-option-th="ใน private subnet ที่ default route ชี้ไปยัง NAT gateway">In a private subnet whose default route points to a NAT gateway</li><li data-review-option="private-igw" data-review-option-th="ใน private subnet ที่ default route ชี้ตรงไปยัง IGW">In a private subnet whose default route points directly to the IGW</li><li data-review-option="no-route" data-review-option-th="ใน private subnet ที่มีเพียง route local และไม่มี default route">In a private subnet with only the local route and no default route</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>In a private subnet whose default route points to a NAT gateway</strong></p><p lang="th" data-review-explanation>Private subnet ที่ default route ไปยัง NAT gateway ให้เซิร์ฟเวอร์เริ่มการเชื่อมต่อ IPv4 ออกไปได้ แต่ภายนอกเริ่มเชื่อมต่อเข้ามาไม่ได้ Public subnet ที่มี public IP เปิดโอกาสให้ถูกเชื่อมต่อจากภายนอกหาก SG อนุญาต Subnet ที่มี route ตรงไป IGW ก็คือ public subnet แล้ว ไม่ใช่ private ส่วน subnet ที่มีแค่ route local ดาวน์โหลดอัปเดตจากอินเทอร์เน็ตไม่ได้</p></details>
</div>
<div data-review-question="d4-436-stateless" data-review-correct="nacl-return">
<p lang="en" data-review-stem>An inbound NACL rule allows TCP 443 to a web server, and the server&#39;s security group allows inbound TCP 443. Users report that their requests time out. The NACL&#39;s outbound rules allow only TCP 443. <strong>What is the MOST likely cause?</strong></p>
<p lang="th" data-review-stem-th hidden>NACL มีกฎขาเข้าอนุญาต TCP 443 ไปยัง web server และ security group ของเซิร์ฟเวอร์ก็อนุญาต TCP 443 ขาเข้า แต่ผู้ใช้แจ้งว่าคำขอหมดเวลา (timeout) โดยกฎขาออกของ NACL อนุญาตเพียง TCP 443 <strong>สาเหตุที่เป็นไปได้มากที่สุดคืออะไร?</strong></p>
<ol type="A"><li data-review-option="nacl-return" data-review-option-th="NACL ซึ่งเป็น stateless ไม่มีกฎขาออกสำหรับคำตอบที่ไปยัง ephemeral port">The stateless NACL has no outbound rule for responses to ephemeral ports</li><li data-review-option="sg-stateless" data-review-option-th="Security group เป็น stateless และต้องมีกฎขาออกที่ตรงกัน">The security group is stateless and needs a matching outbound rule</li><li data-review-option="no-local" data-review-option-th="Route table ขาดเส้นทาง local ของช่วง CIDR ของ VPC">The route table is missing the local route for the VPC CIDR block</li><li data-review-option="nat-blocks" data-review-option-th="NAT gateway กำลังบล็อกคำขอ HTTPS ขาเข้าไปยังเซิร์ฟเวอร์">The NAT gateway is blocking inbound HTTPS requests to the server</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>The stateless NACL has no outbound rule for responses to ephemeral ports</strong></p><p lang="th" data-review-explanation>NACL เป็น stateless จึงประเมินแพ็กเก็ตคำตอบขาออกกับกฎ outbound ใหม่ กฎขาออกอนุญาตเฉพาะพอร์ตปลายทาง 443 แต่คำตอบมุ่งไปยัง ephemeral port ของ client จึงตกกฎ * deny และถูกทิ้ง ทำให้ timeout Security group เป็น stateful คำตอบจึงผ่านอัตโนมัติ route local มีอยู่ในทุก route table เสมอ และ NAT gateway ไม่ได้อยู่บนเส้นทางคำขอขาเข้าจากอินเทอร์เน็ต</p></details>
</div>
<div data-review-question="d4-436-deny" data-review-correct="nacl-deny">
<p lang="en" data-review-stem>In AWS, a security team must explicitly deny traffic from one known malicious IP range to every instance in a subnet, while other internet traffic remains allowed. <strong>Which control is the MOST suitable?</strong></p>
<p lang="th" data-review-stem-th hidden>ใน AWS ทีมความปลอดภัยต้องปฏิเสธทราฟฟิกจากช่วง IP อันตรายที่ทราบแล้วช่วงหนึ่งอย่างชัดเจน ไปยังทุก instance ใน subnet หนึ่ง ขณะที่ทราฟฟิกอินเทอร์เน็ตอื่นยังได้รับอนุญาต <strong>Control ใดเหมาะสมที่สุด?</strong></p>
<ol type="A"><li data-review-option="sg-deny" data-review-option-th="Security group เพราะประเมินกฎ deny แบบชัดเจนบนแต่ละ ENI">A security group, because it evaluates explicit deny rules on each ENI</li><li data-review-option="route-local" data-review-option-th="รายการใน route table ที่ส่งช่วง IP นั้นไปยัง target local">A route table entry that sends the range to the local target</li><li data-review-option="nacl-deny" data-review-option-th="Network ACL เพราะรองรับกฎ deny แบบชัดเจนในระดับ subnet">A network ACL, because it supports explicit deny rules at the subnet level</li><li data-review-option="nat-filter" data-review-option-th="NAT gateway เพราะกรองทราฟฟิกขาเข้าตามที่อยู่ต้นทาง">A NAT gateway, because it filters inbound traffic by source address</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>A network ACL, because it supports explicit deny rules at the subnet level</strong></p><p lang="th" data-review-explanation>NACL ของ AWS รองรับกฎ Deny และมีผลกับทุก resource ใน subnet จึงเหมาะกับการบล็อกช่วง IP ที่รู้ว่าอันตราย (โดยวางกฎ deny ให้ rule number ต่ำกว่ากฎ allow) Security group มีแต่กฎ Allow จึงสร้างกฎ deny ไม่ได้ route table ไม่ใช่กลไกกรองตามต้นทาง และ NAT gateway ไม่ใช่ไฟร์วอลล์ที่กรองตามนโยบาย</p></details>
</div>
</div>

<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;font-size:1.125rem;margin-top:clamp(var(--space-xl), 4vw, var(--space-2xl));padding-top:clamp(var(--space-md), 2.5vw, var(--space-lg));border-top:1px solid var(--line)"><svg class="re-icon" data-icon="graduation-cap" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:var(--re-viz-blue);margin-top:2px"><path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg><span>Objective 4.3 Knowledge Check: ทบทวนทั้งหกหัวข้อ</span></h4>

ชุดนี้ผสมหัวข้อ 4.3.1–4.3.6 และมีโจทย์ข้ามหัวข้อ อ่านคำสำคัญในคำถาม เช่น BEST, MOST และ PRIMARILY แล้วตัดตัวเลือกที่ถูกบางส่วนแต่ไม่ตอบสิ่งที่ถาม

<p style="margin-top:var(--space-xl);color:var(--text-dim);font-size:0.875rem">คำถามฝึกหัดที่เขียนขึ้นใหม่ (original practice questions) ไม่ใช่ข้อสอบจริงของ ISC2 · ตอบได้ครั้งแรกนับคะแนน กดปุ่มแปลภาษาไทยได้ทุกข้อ</p>

<div data-reading-quiz="d4-43-synthesis" data-review-title="Objective 4.3 — Cloud Security Synthesis">
<div data-review-question="d4-43s-measured" data-review-correct="measured">
<p lang="en" data-review-stem>A monthly report shows each department&#39;s compute hours, storage, and data transfer so that cloud costs can be charged back internally. Departments did not request any new resources this month. <strong>Which characteristic does this MOST directly reflect?</strong></p>
<p lang="th" data-review-stem-th hidden>รายงานประจำเดือนแสดงชั่วโมงประมวลผล พื้นที่จัดเก็บ และปริมาณข้อมูลรับส่งของแต่ละแผนก เพื่อนำค่าใช้คลาวด์ไปเรียกเก็บภายในองค์กร โดยเดือนนี้ไม่มีแผนกใดขอทรัพยากรใหม่ <strong>คุณลักษณะใดสะท้อนในสถานการณ์นี้โดยตรงมากที่สุด?</strong></p>
<ol type="A"><li data-review-option="pooling" data-review-option-th="Resource Pooling (การรวมทรัพยากรเป็นพูลกลาง)">Resource pooling</li><li data-review-option="ondemand" data-review-option-th="On-Demand Self-Service (การบริการตนเองตามความต้องการ)">On-demand self-service</li><li data-review-option="elasticity" data-review-option-th="Rapid Elasticity (ความยืดหยุ่นที่รวดเร็ว)">Rapid elasticity</li><li data-review-option="measured" data-review-option-th="Measured Service (บริการที่วัดปริมาณได้)">Measured service</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Measured service</strong></p><p lang="th" data-review-explanation>การวัด รายงาน และเรียกเก็บตามการใช้งานคือ Measured Service โจทย์ระบุว่าไม่มีการขอทรัพยากรใหม่ On-Demand Self-Service จึงไม่ใช่ประเด็น Resource Pooling พูดถึงการใช้ทรัพยากรร่วมแบบ multi-tenant และ Rapid Elasticity พูดถึงการขยายหรือหดตาม Demand ซึ่งโจทย์ไม่ได้กล่าวถึง</p></details>
</div>
<div data-review-question="d4-43s-scaleout" data-review-correct="horizontal">
<p lang="en" data-review-stem>Before a sales event, an administrator manually adds four identical web servers behind a load balancer through the portal and removes them when the event ends. <strong>Which statement is MOST accurate?</strong></p>
<p lang="th" data-review-stem-th hidden>ก่อนช่วงจัดโปรโมชัน ผู้ดูแลระบบเพิ่ม web server ที่เหมือนกันสี่เครื่องไว้หลัง load balancer ด้วยตนเองผ่าน portal และนำออกเมื่อจบงาน <strong>ข้อความใดถูกต้องมากที่สุด?</strong></p>
<ol type="A"><li data-review-option="vertical" data-review-option-th="เป็น vertical scaling เพราะความจุรวมของบริการเพิ่มขึ้น">It is vertical scaling, because the total capacity of the service increased</li><li data-review-option="not-elastic" data-review-option-th="ไม่ใช่ elasticity เพราะ elasticity ต้องเป็นอัตโนมัติเสมอ">It cannot be elasticity, because elasticity must always be automatic</li><li data-review-option="horizontal" data-review-option-th="เป็น horizontal scaling และยังแสดง rapid elasticity ได้">It is horizontal scaling and can still demonstrate rapid elasticity</li><li data-review-option="pooling" data-review-option-th="เป็น resource pooling เพราะเซิร์ฟเวอร์ใช้ load balancer ร่วมกัน">It is resource pooling, because the servers share one load balancer</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>It is horizontal scaling and can still demonstrate rapid elasticity</strong></p><p lang="th" data-review-explanation>การเพิ่มและลดจำนวนเครื่องคือ horizontal scaling (scale out / in) และ NIST ระบุว่า elasticity เป็นอัตโนมัติในบางกรณีเท่านั้น การปรับด้วยมือที่จัดสรรและคืนได้รวดเร็วจึงยังแสดง elasticity ได้ Vertical scaling คือการขยายเครื่องเดิม ไม่ใช่เพิ่มจำนวนเครื่อง และการใช้ load balancer ร่วมกันไม่ใช่ความหมายของ resource pooling</p></details>
</div>
<div data-review-question="d4-43s-bucket" data-review-correct="customer-config">
<p lang="en" data-review-stem>A storage bucket in an organization&#39;s cloud account is configured to allow public reads, and confidential files are exposed. The provider&#39;s storage service itself operated as documented. <strong>Under the shared responsibility model, whose failure is this PRIMARILY?</strong></p>
<p lang="th" data-review-stem-th hidden>Storage bucket ในบัญชีคลาวด์ขององค์กรถูกตั้งค่าให้ใครก็อ่านได้ ทำให้ไฟล์ลับรั่วไหล ขณะที่บริการ storage ของผู้ให้บริการทำงานตามเอกสารทุกประการ <strong>ตามโมเดลความรับผิดชอบร่วม ความผิดพลาดนี้เป็นของฝ่ายใดเป็นหลัก?</strong></p>
<ol type="A"><li data-review-option="customer-config" data-review-option-th="ลูกค้า ในฐานะความรับผิดชอบด้านการตั้งค่า">The customer, through its configuration responsibility</li><li data-review-option="provider-physical" data-review-option-th="ผู้ให้บริการ ในฐานะหน้าที่ด้านความปลอดภัยทางกายภาพ">The provider, through its physical security duties</li><li data-review-option="provider-hv" data-review-option-th="ผู้ให้บริการ ในฐานะหน้าที่แยก tenant ด้วย hypervisor">The provider, through its hypervisor isolation duties</li><li data-review-option="equal" data-review-option-th="ทั้งสองฝ่ายเท่ากัน เหมือนปัญหา storage ทุกกรณี">Both parties equally, as with every storage issue</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>The customer, through its configuration responsibility</strong></p><p lang="th" data-review-explanation>การกำหนดว่าใครอ่าน bucket ได้เป็นการตัดสินใจและการตั้งค่าที่ลูกค้าควบคุม (security IN the cloud) เมื่อบริการทำงานตามเอกสาร ความผิดพลาดจึงอยู่ที่การตั้งค่าของลูกค้า ความปลอดภัยทางกายภาพและการแยก tenant ด้วย hypervisor เป็นหน้าที่ผู้ให้บริการแต่ไม่ใช่สาเหตุในโจทย์ และความรับผิดชอบร่วมไม่ได้แปลว่าแบ่งเท่ากันทุกกรณี</p></details>
</div>
<div data-review-question="d4-43s-faas" data-review-correct="faas-modern">
<p lang="en" data-review-stem>A developer proposes moving a file-processing job to a function as a service (FaaS) platform and claims that, because FaaS is fully managed, the security team will have nothing left to secure. <strong>Which statement BEST corrects the developer?</strong></p>
<p lang="th" data-review-stem-th hidden>นักพัฒนาเสนอย้ายงานประมวลผลไฟล์ไปไว้บนแพลตฟอร์ม Function as a Service (FaaS) และอ้างว่า FaaS ถูกบริหารให้ทั้งหมด ทีมความปลอดภัยจึงไม่เหลืออะไรต้องดูแล <strong>ข้อความใดแก้ความเข้าใจของนักพัฒนาได้ดีที่สุด?</strong></p>
<ol type="A"><li data-review-option="provider-code" data-review-option-th="ผู้ให้บริการรักษาความปลอดภัยของโค้ดฟังก์ชัน เพราะผู้ให้บริการเป็นผู้รันโค้ดนั้น">The provider secures the function code because the provider runs it</li><li data-review-option="faas-modern" data-review-option-th="เป็นแนวทางแบบ event-driven ที่ลูกค้ายังเป็นเจ้าของโค้ดฟังก์ชันและสิทธิ์">It is an event-driven approach where the customer still owns function code and permissions</li><li data-review-option="no-servers" data-review-option-th="รันโค้ดโดยไม่มีเซิร์ฟเวอร์เลย จึงไม่มีโครงสร้างพื้นฐานให้ต้องรักษาความปลอดภัย">It runs code without any servers, so no infrastructure exists to secure</li><li data-review-option="contract" data-review-option-th="ทีมความปลอดภัยต้องตรวจเพียงสัญญาและ SLA ของผู้ให้บริการเท่านั้น">The security team only needs to review the provider contract and SLA</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>It is an event-driven approach where the customer still owns function code and permissions</strong></p><p lang="th" data-review-explanation>FaaS เป็นแนวทางสมัยใหม่แบบ event-driven ที่ผู้ให้บริการดูแลโครงสร้างพื้นฐาน runtime และการ scale แต่ลูกค้ายังรับผิดชอบโค้ด trigger และสิทธิ์ของฟังก์ชัน ผู้ให้บริการรันโค้ดแต่ไม่ได้รับผิดชอบความถูกต้องและความปลอดภัยของโค้ดที่ลูกค้าเขียน คำว่า serverless ยังมีเซิร์ฟเวอร์ที่ผู้ให้บริการดูแล และการตรวจสัญญาหรือ SLA ไม่ได้แทนการกำหนดสิทธิ์ trigger และการตรวจโค้ดของลูกค้า</p></details>
</div>
<div data-review-question="d4-43s-private" data-review-correct="depends">
<p lang="en" data-review-stem>A manager states, &quot;Moving our workloads to a private cloud will automatically make our data more secure than it would be in any public cloud.&quot; <strong>What is the BEST response?</strong></p>
<p lang="th" data-review-stem-th hidden>ผู้จัดการคนหนึ่งกล่าวว่า "การย้าย workload ไป Private Cloud จะทำให้ข้อมูลของเราปลอดภัยกว่าอยู่บน Public Cloud ใด ๆ โดยอัตโนมัติ" <strong>คำตอบใดดีที่สุด?</strong></p>
<ol type="A"><li data-review-option="onprem" data-review-option-th="ถูกต้อง เพราะ Private Cloud ตั้งอยู่ในองค์กรเสมอ">Correct, because private clouds are always located on premises</li><li data-review-option="tenancy" data-review-option-th="ถูกต้อง เพราะการเป็น single-tenant ป้องกันการตั้งค่าผิดพลาดได้">Correct, because single tenancy prevents configuration mistakes</li><li data-review-option="depends" data-review-option-th="ไม่จำเป็นเสมอไป เพราะความปลอดภัยขึ้นกับ control และการดูแลจริง">Not necessarily, because security depends on controls and operations</li><li data-review-option="third-party" data-review-option-th="ไม่ถูกต้อง เพราะ Private Cloud ให้บุคคลที่สามโฮสต์ไม่ได้">Incorrect, because private clouds cannot be hosted by third parties</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Not necessarily, because security depends on controls and operations</strong></p><p lang="th" data-review-explanation>Private Cloud ให้การควบคุมเฉพาะองค์กรมากขึ้น แต่ไม่ได้ปลอดภัยกว่าทุกทางเลือกโดยอัตโนมัติ ผลจริงขึ้นกับ control การตั้งค่า และการดูแล Private Cloud ไม่จำเป็นต้องอยู่ในองค์กรและให้บุคคลที่สามโฮสต์ได้ ส่วน single-tenancy ไม่ได้ป้องกันความผิดพลาดในการตั้งค่า</p></details>
</div>
<div data-review-question="d4-43s-order" data-review-correct="rule100">
<p lang="en" data-review-stem>An AWS network ACL contains inbound rule 100 ALLOW TCP 443 from 0.0.0.0/0 and inbound rule 200 DENY TCP 443 from 203.0.113.0/24. A request arrives from 203.0.113.10 to port 443. <strong>What happens to the request at the NACL?</strong></p>
<p lang="th" data-review-stem-th hidden>Network ACL ของ AWS มีกฎขาเข้าลำดับ 100 ALLOW TCP 443 จาก 0.0.0.0/0 และกฎขาเข้าลำดับ 200 DENY TCP 443 จาก 203.0.113.0/24 จากนั้นมีคำขอจาก 203.0.113.10 มายังพอร์ต 443 <strong>คำขอนี้จะเป็นอย่างไรที่ NACL?</strong></p>
<ol type="A"><li data-review-option="deny-wins" data-review-option-th="ถูกปฏิเสธ เพราะกฎ deny ชนะกฎ allow เสมอ">Denied, because a deny rule always overrides an allow rule</li><li data-review-option="rule100" data-review-option-th="ได้รับอนุญาต เพราะกฎ 100 ถูกประเมินก่อนและตรงเงื่อนไข">Allowed, because rule 100 is evaluated first and matches</li><li data-review-option="specific" data-review-option-th="ถูกปฏิเสธ เพราะกฎ 200 ตรงกับช่วง IP ที่เจาะจงกว่า">Denied, because rule 200 matches a more specific range</li><li data-review-option="sg-needed" data-review-option-th="ได้รับอนุญาตก็ต่อเมื่อ security group มีกฎ deny ด้วย">Allowed only if the security group also contains a deny</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Allowed, because rule 100 is evaluated first and matches</strong></p><p lang="th" data-review-explanation>NACL ของ AWS ประเมินกฎตาม rule number จากน้อยไปมาก และหยุดที่กฎแรกที่ตรง กฎ 100 ตรงก่อนจึงอนุญาต กฎ deny ลำดับ 200 จึงไม่ถูกใช้ (deny ไม่ได้ชนะ allow โดยอัตโนมัติ ลำดับต่างหากที่ตัดสิน) ถ้าต้องการบล็อกช่วงนี้ต้องให้กฎ deny มีเลขน้อยกว่า ความเจาะจงของ CIDR ใช้กับการเลือก route ไม่ใช่ลำดับกฎ NACL และ security group มีเฉพาะกฎ Allow</p></details>
</div>
<div data-review-question="d4-43s-dbroute" data-review-correct="no-route">
<p lang="en" data-review-stem>A database sits in a private subnet whose route table contains only the local route for the VPC. An auditor asks whether the database can initiate connections to hosts on the internet. <strong>What is the BEST answer?</strong></p>
<p lang="th" data-review-stem-th hidden>ฐานข้อมูลอยู่ใน private subnet ที่ route table มีเพียงเส้นทาง local ของ VPC ผู้ตรวจสอบถามว่าฐานข้อมูลสามารถเริ่มการเชื่อมต่อไปยังเครื่องบนอินเทอร์เน็ตได้หรือไม่ <strong>คำตอบใดดีที่สุด?</strong></p>
<ol type="A"><li data-review-option="igw" data-review-option-th="ได้ ผ่าน internet gateway ที่ผูกอยู่กับ VPC">Yes, through the internet gateway that is attached to the VPC</li><li data-review-option="nat-auto" data-review-option-th="ได้ เพราะ NAT gateway ให้บริการทุก subnet โดยอัตโนมัติ">Yes, because a NAT gateway automatically serves every subnet</li><li data-review-option="sg-out" data-review-option-th="ได้ ตราบใดที่ security group อนุญาตทราฟฟิกขาออก">Yes, as long as its security group allows outbound traffic</li><li data-review-option="no-route" data-review-option-th="ไม่ได้ เพราะไม่มี route ที่ส่งทราฟฟิกออกไปทางอินเทอร์เน็ต">No, because no route sends its traffic toward the internet</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>No, because no route sends its traffic toward the internet</strong></p><p lang="th" data-review-explanation>แพ็กเก็ตต้องมี route ไปยัง target ที่ออกอินเทอร์เน็ตได้ เช่น IGW หรือ NAT gateway เมื่อ route table มีเพียง local ฐานข้อมูลจึงเริ่มการเชื่อมต่อออกอินเทอร์เน็ตไม่ได้ การมี IGW ผูกกับ VPC ไม่พอถ้า subnet ไม่มี route ไปหา NAT gateway ใช้ได้เฉพาะ subnet ที่มี route ชี้ไปหาเท่านั้น และกฎขาออกของ security group อนุญาตทราฟฟิก แต่ไม่ได้สร้างเส้นทาง</p></details>
</div>
<div data-review-question="d4-43s-nsg" data-review-correct="nsg-stateful">
<p lang="en" data-review-stem>An organization moving a workload from AWS to Azure assumes that Azure network security groups (NSGs) behave exactly like AWS network ACLs. <strong>Which difference is MOST important to correct this assumption?</strong></p>
<p lang="th" data-review-stem-th hidden>องค์กรที่กำลังย้าย workload จาก AWS ไป Azure เข้าใจว่า network security group (NSG) ของ Azure ทำงานเหมือน network ACL ของ AWS ทุกประการ <strong>ความแตกต่างใดสำคัญที่สุดในการแก้ความเข้าใจนี้?</strong></p>
<ol type="A"><li data-review-option="nsg-stateful" data-review-option-th="Azure NSG เป็น stateful และผูกกับ subnet หรือ NIC ได้">Azure NSGs are stateful and can be associated with a subnet or a NIC</li><li data-review-option="nsg-allow" data-review-option-th="Azure NSG รองรับเฉพาะกฎ allow ต่างจาก network ACL ของ AWS">Azure NSGs support only allow rules, unlike AWS network ACLs</li><li data-review-option="nsg-stateless" data-review-option-th="Azure NSG เป็น stateless และต้องมีกฎชัดเจนสำหรับทราฟฟิกตอบกลับ">Azure NSGs are stateless and need explicit rules for return traffic</li><li data-review-option="nsg-guest" data-review-option-th="Azure NSG บังคับใช้โดยไฟร์วอลล์ภายใน Guest OS เท่านั้น">Azure NSGs are enforced only by the firewall inside the guest OS</li></ol>
<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Azure NSGs are stateful and can be associated with a subnet or a NIC</strong></p><p lang="th" data-review-explanation>Azure NSG เป็น stateful มีทั้งกฎ Allow และ Deny และผูกกับ subnet หรือ NIC ได้ จึงไม่ได้เหมือน NACL ของ AWS ที่เป็น stateless ตัวเลือก "เฉพาะ allow" ผิดเพราะ NSG มี Deny ตัวเลือก stateless ผิดเพราะ NSG ติดตามการเชื่อมต่อ และ NSG เป็น control ของแพลตฟอร์ม ไม่ใช่ไฟร์วอลล์ภายใน Guest OS</p></details>
</div>
</div>

</section>

<section class="reading-objective-section reading-review-section reading-structured-objective" id="domain-4-review">

## Domain 4 Summary, Key Distinctions &amp; Review Scenarios

ส่วนนี้เป็นชุดเครื่องมือทบทวนและแบบฝึกปฏิบัติสถานการณ์จำลองระดับ Domain-wide เพื่อเสริมสร้างความเข้าใจเชิงลึกสำหรับทั้ง 3 วัตถุประสงค์ใน Domain 4:
<h3 id="topic-4-review-scenarios">Domain 4 Review &amp; Practical Analysis</h3>
<span id="topic-4-review-distinctions" class="reading-topic-anchor" aria-hidden="true"></span>
<span id="topic-4-review-traps" class="reading-topic-anchor" aria-hidden="true"></span>
<span id="topic-4-review-quickref" class="reading-topic-anchor" aria-hidden="true"></span>

#### 1. ตารางเปรียบเทียบคำที่มักสับสนในข้อสอบ (Concept Distinctions)

<div class="reading-distinction-grid">
  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>1. Hub vs. Switch vs. Router vs. Layer 3 Switch</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Hub (L1) &amp; Switch (L2)</strong>
        <div class="reading-distinction-desc">Hub ส่งข้อมูลกระจายทุกพอร์ต (1 Collision Domain) ในขณะที่ Switch แยกพอร์ตตาม MAC Address (แยก Collision Domain) แต่ทั้งคู่กั้น Broadcast ไม่ได้</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Router (L3) &amp; L3 Switch</strong>
        <div class="reading-distinction-desc">Router จัดเส้นทางข้ามเครือข่ายตาม IP Address และทำหน้าที่กั้น Broadcast Domain ออกจากกัน ส่วน L3 Switch ทำงานสวิตชิ่งความเร็วสูงระดับฮาร์ดแวร์ควบคู่การเราต์</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>2. TCP vs. UDP</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">TCP (Transmission Control Protocol)</strong>
        <div class="reading-distinction-desc">Connection-oriented, 3-way handshake, reliable ordered byte stream; การเชื่อมต่ออาจล้มเหลว และไม่ยืนยันว่าธุรกรรมในแอปสำเร็จ (Connection failure possible; no application-completion guarantee)</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">UDP (User Datagram Protocol)</strong>
        <div class="reading-distinction-desc">Connectionless, ไม่มีการจับมือ, Best-effort โดยไม่มีการเรียงลำดับหรือส่งซ้ำใน UDP เอง; ความเร็วขึ้นกับเครือข่ายและแอป (Speed depends on network/application)</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>3. IPv4 vs. IPv6</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">IPv4 (32-bit Dotted-Decimal)</strong>
        <div class="reading-distinction-desc">มี 4.3 พันล้านหมายเลข ต้องพึ่งพา Private IP และ NAT เพื่อประหยัดไอพี รองรับการส่งแบบ Broadcast</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">IPv6 (128-bit Hexadecimal)</strong>
        <div class="reading-distinction-desc">มีหมายเลขมหาศาล (3.4 &times; 10<sup>38</sup>), ใช้ IPsec ได้เมื่อรองรับและกำหนดค่า; IPv6 ไม่ได้ป้องกันทราฟฟิกโดยอัตโนมัติ (IPsec requires actual use/configuration), กำหนดไอพีอัตโนมัติด้วย SLAAC และยกเลิก Broadcast โดยแทนที่ด้วย Multicast/Anycast</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>4. Packet Filtering vs. Stateful Inspection vs. NGFW</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Packet Filtering &amp; Stateful</strong>
        <div class="reading-distinction-desc">Packet Filtering ตรวจแค่ IP/Port แบบ Stateless ส่วน Stateful บันทึกสถานะการเชื่อมต่อใน State Table เพื่ออนุญาตทราฟฟิกตอบกลับ</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Next-Generation Firewall (NGFW)</strong>
        <div class="reading-distinction-desc">ตรวจลึกถึงระดับ Layer 7 (DPI), รู้จักตัวตนของแอปพลิเคชัน, มี IPS ฝังในตัว และสามารถถอดรหัสตรวจสอบทราฟฟิก SSL/TLS ได้</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>5. IDS (Detection) vs. IPS (Prevention)</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">IDS (Intrusion Detection System)</strong>
        <div class="reading-distinction-desc">เชื่อมต่อแบบคู่ขนาน (Out-of-band / TAP port) ทำหน้าที่ตรวจจับและแจ้งเตือน (Alert/Log) เท่านั้น ไม่สามารถหยุดยั้งทราฟฟิกได้</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">IPS (Intrusion Prevention System)</strong>
        <div class="reading-distinction-desc">เชื่อมต่อแบบขวางทางเดินข้อมูลโดยตรง (In-line) สามารถสั่งตัดการเชื่อมต่อหรือทิ้งแพ็กเก็ตอันตรายได้ทันทีในเวลาจริง</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>6. Network Segmentation vs. VLAN vs. DMZ vs. Micro-Segmentation</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Segmentation &amp; VLAN</strong>
        <div class="reading-distinction-desc">Segmentation คือหลักการแบ่งเครือข่ายเพื่อลดขอบเขตความเสียหาย ส่วน VLAN คือการแบ่งส่วนในระดับ Layer 2 บนสวิตช์</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">DMZ &amp; Micro-Segmentation</strong>
        <div class="reading-distinction-desc">DMZ คือเขตกันชนสำหรับบริการสาธารณะ ส่วน Micro-Segmentation คือการควบคุมทราฟฟิกแนวราบ (East-West) ลึกถึงระดับเวิร์กโหลด/โฮสต์</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>7. Blast Radius vs. Lateral Movement</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Blast Radius (รัศมีความเสียหาย)</strong>
        <div class="reading-distinction-desc">ขอบเขตหรือความรุนแรงของผลกระทบที่อาจเกิดขึ้นต่อระบบ หากเซกเมนต์หรือส่วนประกอบนั้นถูกเจาะระบบสำเร็จ</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Lateral Movement (การเคลื่อนที่แนวราบ)</strong>
        <div class="reading-distinction-desc">พฤติกรรมของผู้โจมตีในการขยายการควบคุมจากเครื่องเริ่มต้นที่ถูกแฮก ไปยังเครื่องหรือเซิร์ฟเวอร์อื่น ๆ ในเครือข่าย</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>8. Perimeter Security vs. Zero Trust Architecture (ZTA)</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Perimeter Security ("Castle-and-Moat")</strong>
        <div class="reading-distinction-desc">ป้องกันขอบเขตภายนอกอย่างแน่นหนา แต่เชื่อถือผู้ใช้และอุปกรณ์ที่อยู่ภายในเครือข่ายโดยปริยาย (Implicit Trust)</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Zero Trust Architecture (ZTA)</strong>
        <div class="reading-distinction-desc">ยึดหลัก "Never Trust, Always Verify" ยกเลิกความเชื่อถือจากตำแหน่งที่ตั้ง และตรวจสอบตัวตนตามบริบทอย่างเข้มงวดตลอดเวลา</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>9. IaaS vs. PaaS vs. SaaS vs. FaaS</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">IaaS &amp; PaaS</strong>
        <div class="reading-distinction-desc">IaaS ลูกค้าดูแลตั้งแต่ OS, Patching และแอปพลิเคชัน ส่วน PaaS โดยทั่วไปผู้ให้บริการดูแล OS/แพลตฟอร์ม ลูกค้าดูแลโค้ด ข้อมูล และการตั้งค่าที่ตนควบคุม โดยมีรายละเอียดตามบริการ</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">SaaS &amp; FaaS</strong>
        <div class="reading-distinction-desc">SaaS ผู้ให้บริการบริหารแอปพลิเคชัน/แพลตฟอร์ม ลูกค้ายังคงดูแลการจัดชั้นข้อมูลและนโยบาย/การตั้งค่า User Access ที่ตนควบคุม ส่วน FaaS ลูกค้าเขียนเฉพาะฟังก์ชันรันตามเหตุการณ์ (Serverless)</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>10. Security OF the Cloud vs. Security IN the Cloud</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Security OF the Cloud (หน้าที่ของ CSP)</strong>
        <div class="reading-distinction-desc">การรักษาความมั่นคงปลอดภัยของโครงสร้างพื้นฐาน ศูนย์ข้อมูล ฮาร์ดแวร์ สายสัญญาณ และ Hypervisor</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Security IN the Cloud (หน้าที่ของลูกค้า)</strong>
        <div class="reading-distinction-desc">การดูแลข้อมูล การกำหนดสิทธิ์การเข้าถึง (IAM) การตั้งค่าไฟร์วอลล์ และการป้องกันระบบปฏิบัติการที่ตนเองเช่าใช้งาน</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>11. Hybrid Cloud vs. Multi-Cloud</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Hybrid Cloud (สถาปัตยกรรมผสม)</strong>
        <div class="reading-distinction-desc">การผสมผสานและทำงานร่วมกันอย่างแนบแน่นระหว่าง Private Cloud และ Public Cloud ตามตัวอย่างนี้; การใช้คำแบบผู้ให้บริการอาจรวม on-premises แบบเดิม แต่ต้องระบุบริบท</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Multi-Cloud (หลายผู้ให้บริการ)</strong>
        <div class="reading-distinction-desc">การเลือกใช้บริการจากผู้ให้บริการคลาวด์สาธารณะ (CSPs) ตั้งแต่ 2 เจ้าขึ้นไปพร้อมกัน เพื่อหลีกเลี่ยงการถูกผูกขาด</div>
      </div>
    </div>
  </div>

  <div class="reading-distinction-card">
    <div class="reading-distinction-header"><span>12. AWS Security Group (Stateful) vs. Network ACL (Stateless)</span></div>
    <div class="reading-distinction-body">
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Security Group (Stateful &middot; VM Level)</strong>
        <div class="reading-distinction-desc">ใน AWS ผูกกับทรัพยากร/อินเทอร์เฟซ เป็น Stateful อนุญาตทราฟฟิกตอบกลับของ flow ที่อนุญาตอัตโนมัติ ใช้กฎ Allow; ไม่ใช่ข้อกำหนดเดียวกันของทุกผู้ให้บริการ</div>
      </div>
      <div class="reading-distinction-point">
        <strong class="reading-distinction-term">Network ACL (Stateless &middot; Subnet Level)</strong>
        <div class="reading-distinction-desc">ทำงานระดับเครือข่ายย่อย มีคุณสมบัติ Stateless ต้องกำหนดกฎขาเข้าและขาออกแยกกัน และมีทั้งกฎ Allow และ Deny</div>
      </div>
    </div>
  </div>
</div>

#### 2. ข้อสังเกตและจุดจำสำคัญสำหรับข้อสอบ (Exam Traps)

- ถ้าข้อสอบถามถึง **"ความรับผิดชอบที่ลูกค้ายังคงมีในทุกโมเดล: การจัดชั้นข้อมูลและการกำหนดสิทธิ์ที่ตนควบคุม"** → ให้เลือก **Data &amp; Information** หรือ **Identity &amp; Access Management (IAM)**
- ถ้าข้อสอบถามถึง **"ใครรับผิดชอบการติดตั้ง Security Patch ให้กับระบบปฏิบัติการของ Virtual Machine ใน IaaS"** → ให้เลือก **Customer (ลูกค้าผู้ใช้บริการ)**
- ถ้าข้อสอบถามถึง **"ใครรับผิดชอบการติดตั้ง Security Patch ให้กับระบบปฏิบัติการใน PaaS หรือ SaaS"** → ให้เลือก **Cloud Service Provider (CSP)**
- ถ้าข้อสอบถามถึง **"การจัดวางเซิร์ฟเวอร์ที่เปิดให้สาธารณะภายนอกเข้าถึงได้ เพื่อป้องกันเครือข่ายภายใน"** → ให้เลือก **DMZ (Demilitarized Zone)**
- ถ้าข้อสอบถามถึง **"ห้ามนำสิ่งใดไปวางไว้ใน DMZ โดยเด็ดขาด"** → ให้เลือก **Internal Database** หรือ **Active Directory / Domain Controller**
- ถ้าข้อสอบถามถึง **"การแบ่งส่วนเครือข่ายเพื่อลดขอบเขตความเสียหายและหยุดยั้งการเคลื่อนที่ในแนวราบ"** → ให้เลือก **Network Segmentation** หรือ **Micro-Segmentation**
- ถ้าข้อสอบถามถึง **"การควบคุมทราฟฟิกในแนวราบ (East-West Traffic) ระหว่างเซิร์ฟเวอร์ในระดับเวิร์กโหลดเดี่ยว"** → ให้เลือก **Micro-Segmentation**
- ถ้าข้อสอบถามถึง **"อุปกรณ์ที่ทำหน้าที่แยก Collision Domain แต่ไม่สามารถแยก Broadcast Domain ได้"** → ให้เลือก **Switch (Layer 2)**
- ถ้าข้อสอบถามถึง **"อุปกรณ์ที่ทำหน้าที่แยก Broadcast Domain ออกจากกันโดยเด็ดขาด"** → ให้เลือก **Router (Layer 3)**
- ถ้าข้อสอบถามถึง **"โพรโทคอลที่ทำงานแบบ Connection-oriented และมีการทำ 3-Way Handshake"** → ให้เลือก **TCP**
- ถ้าข้อสอบถามถึง **"โพรโทคอลที่ทำงานแบบ Connectionless น้ำหนักเบา และเหมาะกับการสตรีมวิดีโอหรือ DNS"** → ให้เลือก **UDP**
- ถ้าข้อสอบถามถึง **"การเข้ารหัส Wi-Fi มาตรฐานสูงสุดที่ใช้กลไก SAE ป้องกันการสุ่มรหัสผ่านออฟไลน์"** → ให้เลือก **WPA3**
- ถ้าข้อสอบถามถึง **"มาตรการใดต่อไปนี้ไม่ใช่การรักษาความปลอดภัย Wi-Fi ที่แท้จริง"** → ให้เลือก **MAC Filtering** หรือ **Disable SSID Broadcast (ซ่อนชื่อ Wi-Fi)**
- ถ้าข้อสอบถามถึง **"ความแตกต่างระหว่าง IDS และ IPS"** → ตอบว่า **IDS ทำได้เพียงตรวจจับและแจ้งเตือน (Alert) ส่วน IPS สามารถสกัดกั้นและทิ้งแพ็กเก็ตได้ทันที (Inline Drop/Block)**
- ถ้าข้อสอบถามถึง **"สถาปัตยกรรมที่เชื่อม Private Cloud เข้ากับ Public Cloud"** → ตอบ **Hybrid Cloud**
- ถ้าข้อสอบถามถึง **"กลยุทธ์การใช้งานผู้ให้บริการคลาวด์หลายเจ้าพร้อมกันเพื่อป้องกัน Vendor Lock-in"** → ตอบ **Multi-Cloud**

#### 3. ตารางสรุปคำสำคัญบ่งชี้แนวคิด (Keyword-to-Concept Matrix)

| <div class="reading-bilingual-term"><span class="reading-term-en">**Concept**</span><span class="reading-term-th">(แนวคิดสำคัญ)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Exam Trigger Keywords**</span><span class="reading-term-th">(คำค้นพบในโจทย์ข้อสอบ)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Core Purpose**</span><span class="reading-term-th">(วัตถุประสงค์หลัก)</span></div> | <div class="reading-bilingual-term"><span class="reading-term-en">**Practical Scenario Example**</span><span class="reading-term-th">(ตัวอย่างสถานการณ์จริง)</span></div> |
| :--- | :--- | :--- | :--- |
| **Segmentation** | "Blast radius", "Lateral movement", "Divide network" | ช่วยลดผลกระทบและจำกัดเส้นทางเมื่อบังคับใช้/ทดสอบนโยบาย (Risk reduction with enforced/tested policy) | แยกแผนกการเงินออกจากแผนกต้อนรับและตรวจเส้นทางที่อนุญาต/ปฏิเสธ |
| **DMZ** | "Public-facing servers", "Buffer zone", "Isolate internal DB" | เป็นกันชนแยกบริการสาธารณะออกจากฐานข้อมูลภายใน | วาง Web Server และ Mail Gateway |
| **Micro-Segmentation** | "East-West traffic", "Workload level", "Host-level firewall" | ควบคุมการสื่อสารระหว่างเซิร์ฟเวอร์ในศูนย์ข้อมูลอย่างละเอียด | กั้นไม่ให้ Web Tier คุยกับ Database ตรง |
| **Defense in Depth** | "Multiple layers", "Complementary controls", "Example layers" | ใช้หลายมาตรการเสริมกันเพื่อลดผลกระทบเมื่อมาตรการหนึ่งล้มเหลว ไม่รับประกันความเป็นอิสระของทุกชั้น | มีทั้ง Perimeter FW, EDR, WAF และการเข้ารหัส |
| **Zero Trust** | "Never trust always verify", "Implicit trust eliminated", "Context" | ไม่เชื่อถือใครจากตำแหน่งที่ตั้ง ตรวจสอบตัวตนทุกครั้ง | เครื่องในออฟฟิศยังคงต้องผ่าน MFA และตรวจความปลอดภัย |
| **IaaS Responsibility** | "Customer patches OS", "Virtual machines", "Infrastructure" | ลูกค้าดูแลตั้งแต่ OS และแอปพลิเคชันขึ้นไป CSP ดูแลฮาร์ดแวร์ | เช่า AWS EC2 แล้วแอดมินต้องอัปเดตแพตช์วินโดวส์เอง |
| **Customer Data Duty** | "Always customer responsibility", "Data classification", "IAM" | ลูกค้ายังคงรับผิดชอบการจัดชั้นข้อมูล การตัดสินใจให้สิทธิ์ และการตั้งค่าที่ตนควบคุม; CSP ดูแลบริการที่ตนบริหาร | ย้ายไฟล์ขึ้น SaaS แล้วตั้งค่าสิทธิ์หลวมจนข้อมูลรั่ว |
| **Hybrid Cloud** | "On-premises + public", "Cloud bursting", "Local sensitive data" | เชื่อมคลาวด์ต่างชนิดกัน เช่น Private Cloud ในดาต้าเซ็นเตอร์ส่วนตัวกับ Public Cloud; Hybrid และ Multi-Cloud เกิดร่วมกันได้ | เก็บข้อมูลบัญชีไว้ที่ตึกตนเอง แต่รันประมวลผลบนคลาวด์ |
| **Community Cloud** | "Shared regulatory requirements", "Specific mission", "Hospitals" | คลาวด์สำหรับกลุ่มองค์กรที่มีข้อกำหนดหรือภารกิจเฉพาะร่วมกัน | กลุ่มโรงพยาบาล 5 แห่งแชร์ระบบประวัติผู้ป่วย |
| **Multi-Cloud** | "Avoid vendor lock-in", "Multiple CSPs", "AWS + Azure" | ใช้คลาวด์สาธารณะมากกว่า 1 เจ้าเพื่อกระจายความเสี่ยง | ใช้เซิร์ฟเวอร์ AWS ร่วมกับระบบ AI ของ Google Cloud |
| **WPA3 SAE** | "Simultaneous Authentication of Equals", "Prevent offline dictionary" | ป้องกันการโจมตีแบบสุ่มรหัสผ่านออฟไลน์ในเครือข่าย Wi-Fi | มาตรฐาน Wi-Fi ยุคใหม่ที่ทนทานต่อการดักจับ Handshake |
| **AWS Security Group** | "Stateful", "Instance level", "Virtual firewall", "Allow only" | ควบคุมทราฟฟิกเข้าออกระดับเครื่องเสมือนบนคลาวด์แบบ Stateful | อนุญาต flow เข้าพอร์ต 443 แล้วทราฟฟิกตอบกลับของ flow นั้นผ่านได้อัตโนมัติ ไม่ใช่อนุญาตขาออกใหม่ทั้งหมด |

#### 4. สถานการณ์จำลองและแนวคิดการวิเคราะห์ (Review Scenarios)

:::scenario
id: 1
badge: Scenario 01
topic: Network Segmentation & Blast Radius
situation: ผู้ดูแลระบบความมั่นคงปลอดภัยพบว่า หากคอมพิวเตอร์ในแผนกต้อนรับ (Reception) ถูกมัลแวร์เรียกค่าไถ่ (Ransomware) โจมตี มัลแวร์จะสามารถแพร่กระจายผ่านระบบเครือข่ายไปยังเซิร์ฟเวอร์ฐานข้อมูลการเงิน (Financial Database) ได้โดยตรงเนื่องจากเครือข่ายทั้งหมดเชื่อมต่อกันเป็นผืนเดียว (Flat Network)
question: สถาปัตยกรรมความมั่นคงปลอดภัยใดที่องค์กรควรนำมาใช้เพื่อจำกัดการแพร่กระจายของภัยคุกคาม และลดขอบเขตความเสียหาย (Blast Radius)?
answer: Network Segmentation — การแบ่งส่วนเครือข่าย
reasoning: Network Segmentation แบ่งเครือข่ายเป็นส่วนที่ควบคุมการสื่อสาร การบังคับใช้กฎ เช่น ACLs หรือไฟร์วอลล์ ช่วยจำกัดเส้นทางที่ไม่ได้รับอนุญาต ลดโอกาส Lateral Movement และขอบเขตความเสียหาย (Blast Radius) ผลขึ้นกับโครงสร้างเครือข่าย การบังคับใช้กฎ ทราฟฟิกที่อนุญาต และมาตรการอื่น ผู้โจมตีจึงอาจยังใช้เส้นทางที่อนุญาตหรือจุดควบคุมที่ถูกเจาะได้ การแยก VLAN อย่างเดียวไม่รับประกันการป้องกัน / Network segmentation divides networks into controlled parts. Enforced ACLs or firewalls can restrict unauthorized paths and reduce lateral movement and blast radius. Effectiveness depends on topology, rule enforcement, permitted traffic and other controls. Attackers may still use permitted paths or compromised controls; VLAN separation alone does not guarantee protection.
:::

:::scenario
id: 2
badge: Scenario 02
topic: DMZ (Demilitarized Zone) Architecture
situation: บริษัทต้องการเปิดให้บริการเว็บเซิร์ฟเวอร์สาธารณะ (Public Web Server) แก่ลูกค้าภายนอกบนอินเทอร์เน็ต แต่กังวลว่าหากเว็บเซิร์ฟเวอร์ถูกเจาะระบบ ผู้โจมตีจะสามารถเข้าถึงฐานข้อมูลลูกค้าและระบบงานภายในของบริษัทได้ทันที
question: องค์กรควรจัดวางเว็บเซิร์ฟเวอร์ที่เปิดสู่สาธารณะไว้ในส่วนใดของสถาปัตยกรรมเครือข่ายเพื่อความปลอดภัยสูงสุด?
answer: DMZ (Demilitarized Zone) — เขตปลอดทหารหรือเครือข่ายกันชน
reasoning: DMZ คือเครือข่ายกันชนที่แยกตัวออกจากทั้งอินเทอร์เน็ตภายนอก (Untrusted Zone) และเครือข่ายภายใน (Trusted Internal Network) โดยบริการที่เปิดให้สาธารณะเข้าถึงได้ (เช่น Web Server, DNS, Mail Gateway) จะต้องวางอยู่ใน DMZ เพื่อป้องกันไม่ให้ผู้ใช้งานภายนอกเชื่อมต่อเข้าสู่เครือข่ายภายในโดยตรง
:::

:::scenario
id: 3
badge: Scenario 03
topic: Micro-Segmentation & East-West Traffic
situation: ในศูนย์ข้อมูลคลาวด์ของธนาคาร มีระบบเว็บแอปพลิเคชัน 3-Tier (Web, App, Database) แม้ระบบทั้งหมดจะอยู่ในเครือข่ายภายในเดียวกัน แต่ทีมวิศวกรต้องการบังคับใช้นโยบายความปลอดภัยให้แต่ละเวิร์กโหลดสื่อสารกันได้เฉพาะพอร์ตและโพรโทคอลที่จำเป็นอย่างยิ่งยวดเท่านั้น โดยไม่ให้เซิร์ฟเวอร์ Web สื่อสารกับเซิร์ฟเวอร์ Database โดยตรง
question: การควบคุมความปลอดภัยระดับเวิร์กโหลดเพื่อจำกัดการจราจรในแนวราบ (East-West Traffic) เช่นนี้ เรียกว่าอะไร?
answer: Micro-Segmentation — การแบ่งส่วนเครือข่ายระดับย่อย
reasoning: Micro-Segmentation คือการควบคุมความปลอดภัยในระดับเวิร์กโหลดหรือโฮสต์ (Host-level / Workload-level) โดยอาศัยเทคโนโลยี Software-Defined Networking (SDN) หรือ Host-based Firewalls เพื่อควบคุมทราฟฟิกในแนวราบ (East-West Traffic) ระหว่างเซิร์ฟเวอร์ แม้จะอยู่ในเครือข่ายย่อยเดียวกันก็ตาม
:::

:::scenario
id: 4
badge: Scenario 04
topic: Defense in Depth (Layered Defense)
situation: องค์กรได้ติดตั้งไฟร์วอลล์ที่มีประสิทธิภาพสูงที่ขอบเขตเครือข่ายภายนอกแล้ว แต่ผู้บริหารฝ่ายความมั่นคงปลอดภัยยังสั่งการให้ติดตั้งโปรแกรม EDR บนเครื่องปลายทาง เข้ารหัสข้อมูลในฐานข้อมูล บังคับใช้การยืนยันตัวตนแบบหลายปัจจัย (MFA) และจัดอบรมสร้างความตระหนักรู้แก่พนักงานอย่างต่อเนื่อง
question: กลยุทธ์การป้องกันความมั่นคงปลอดภัยที่ใช้การควบคุมหลายชั้นซ้อนกัน เพื่อไม่ให้ความล้มเหลวของจุดใดจุดหนึ่งทำให้ระบบพังทลาย เรียกว่าอะไร?
answer: Defense in Depth — กลยุทธ์การป้องกันแบบเชิงลึกหลายชั้น
reasoning: Defense in Depth (Layered Defense) คือหลักการวางมาตรการควบคุมความมั่นคงปลอดภัยหลายระดับชั้น (Perimeter, Network, Endpoint, Application, Data) เพื่อให้หากมาตรการชั้นใดชั้นหนึ่งล้มเหลว มาตรการในชั้นถัดไปยังคงสามารถตรวจจับ ป้องกัน และบรรเทาภัยคุกคามได้ ป้องกัน Single Point of Failure
:::

:::scenario
id: 5
badge: Scenario 05
topic: Zero Trust Architecture (ZTA)
situation: พนักงานคนหนึ่งนำแล็ปท็อปของบริษัทมาเชื่อมต่อสาย LAN ในสำนักงานใหญ่ แต่เมื่อพยายามเข้าถึงฐานข้อมูลลูกค้า ระบบยังคงร้องขอให้ยืนยันตัวตนผ่าน MFA ตรวจสอบความสมบูรณ์ของระบบปฏิบัติการ และประเมินพิกัดสถานที่ก่อนจะอนุญาตให้เข้าถึงข้อมูลได้เฉพาะส่วนที่จำเป็น
question: สถาปัตยกรรมความมั่นคงปลอดภัยที่ยกเลิกแนวคิดความเชื่อถือโดยปริยายจากตำแหน่งที่ตั้งเครือข่าย และยึดหลัก "ไม่เชื่อถือใคร ต้องตรวจสอบทุกครั้งเสมอ" คืออะไร?
answer: Zero Trust Architecture (ZTA) — สถาปัตยกรรมแบบไม่ไว้วางใจสิ่งใด
reasoning: Zero Trust Architecture (NIST SP 800-207) มีหลักการพื้นฐานคือ "Never Trust, Always Verify" โดยไม่เชื่อถือผู้ใช้หรืออุปกรณ์ใด ๆ แม้ว่าจะอยู่ภายในเครือข่ายภายในองค์กรก็ตาม ทุกคำขอเข้าถึงทรัพยากรจะต้องได้รับการยืนยันตัวตนและตรวจสอบสิทธิ์ตามบริบท (Context) อย่างเข้มงวดตลอดเวลา
:::

:::scenario
id: 6
badge: Scenario 06
topic: IaaS Shared Responsibility (OS Patching)
situation: บริษัทได้เช่าเครื่อง Virtual Machine (VM) บนระบบคลาวด์แบบ IaaS จากผู้ให้บริการ ต่อมาพบว่าระบบปฏิบัติการ (OS) ของ VM นั้นมีช่องโหว่ร้ายแรงที่ต้องติดตั้ง Security Patch ทันที
question: ภายใต้โมเดลความรับผิดชอบร่วมบนระบบคลาวด์ (Shared Responsibility Model) หน้าที่ในการติดตั้งและอัปเดตแพตช์ระบบปฏิบัติการของ VM ใน IaaS เป็นของฝ่ายใด?
answer: Customer (ผู้ใช้บริการคลาวด์)
reasoning: ในโมเดล Infrastructure as a Service (IaaS) ผู้ให้บริการคลาวด์ (CSP) รับผิดชอบโครงสร้างพื้นฐานทางกายภาพและ Hypervisor เท่านั้น ส่วนระบบปฏิบัติการ (Guest OS), ซอฟต์แวร์แอปพลิเคชัน, ข้อมูล และการตั้งค่าความปลอดภัย เป็นความรับผิดชอบของลูกค้า (Customer) ทั้งหมด
:::

:::scenario
id: 7
badge: Scenario 07
topic: PaaS Shared Responsibility (Application Code)
situation: ทีมนักพัฒนาซอฟต์แวร์เลือกใช้บริการ Platform as a Service (PaaS) ในการรันเว็บแอปพลิเคชัน โดยผู้ให้บริการคลาวด์เป็นผู้ดูแลระบบปฏิบัติการและรันไทม์ (Runtime Environment) ให้ทั้งหมด ต่อมาพบว่าแอปพลิเคชันถูกโจมตีด้วยช่องโหว่ SQL Injection ในซอร์สโค้ด
question: ฝ่ายใดเป็นผู้รับผิดชอบต่อความมั่นคงปลอดภัยของโค้ดโปรแกรม (Application Code) ภายใต้โมเดล PaaS?
answer: Customer (ผู้ใช้บริการคลาวด์)
reasoning: ในโมเดล Platform as a Service (PaaS) ผู้ให้บริการคลาวด์ดูแลฮาร์ดแวร์, เครือข่าย, OS และ Middleware ให้ แต่โค้ดของแอปพลิเคชัน (Source Code), การจัดการข้อมูล (Data) และการกำหนดสิทธิ์ผู้ใช้งาน (User Access) ยังคงเป็นความรับผิดชอบของลูกค้าอย่างเต็มที่
:::

:::scenario
id: 8
badge: Scenario 08
topic: Customer Responsibility Across Cloud Models
situation: องค์กรจัดเก็บข้อมูลความลับของลูกค้าไว้ในบริการคลาวด์แบบ Software as a Service (SaaS) ต่อมาผู้ดูแลระบบขององค์กรได้ตั้งค่าสิทธิ์ให้โฟลเดอร์ดังกล่าวเป็นแบบ "Public Accessible" ส่งผลให้บุคคลภายนอกสามารถดาวน์โหลดข้อมูลความลับออกไปได้
question: ในสถานการณ์นี้ ใครต้องแก้ไขสิทธิ์แชร์ที่องค์กรตั้งค่าผิด (Customer-Controlled Sharing Permission)?
answer: Customer (ผู้ใช้บริการที่ต้องแก้ไขสิทธิ์แชร์ซึ่งองค์กรตั้งค่าผิด)
reasoning: ในสถานการณ์นี้ลูกค้าตั้งค่าสิทธิ์แชร์เป็น Public Accessible จึงต้องแก้ไขสิทธิ์ที่ตนควบคุม ลูกค้ายังคงรับผิดชอบการจัดชั้นข้อมูลและนโยบายการเข้าถึง ขณะที่ CSP ยังต้องรักษาความปลอดภัยของบริการ Storage และ IAM ที่ตนบริหาร ขอบเขตจริงขึ้นอยู่กับบริการและข้อตกลง
:::

:::scenario
id: 9
badge: Scenario 09
topic: Hybrid Cloud Deployment Model
situation: สถาบันการเงินแห่งหนึ่งจัดเก็บฐานข้อมูลบัญชีเงินฝากของลูกค้าไว้บน Private Cloud ในศูนย์ข้อมูลของตนเองเพื่อปฏิบัติตามกฎหมาย แต่ใช้คลาวด์สาธารณะ (Public Cloud) ในการรันระบบวิเคราะห์ข้อมูลขนาดใหญ่ที่ต้องการพลังประมวลผลสูง โดยมีการเชื่อมต่อเครือข่ายอย่างปลอดภัยระหว่างสองระบบ
question: รูปแบบการติดตั้งระบบคลาวด์ (Cloud Deployment Model) ที่ผสมผสานระหว่างศูนย์ข้อมูลส่วนตัว (Private) และคลาวด์สาธารณะ (Public) เข้าด้วยกันอย่างแนบแน่น เรียกว่าอะไร?
answer: Hybrid Cloud — คลาวด์แบบผสมผสาน
reasoning: Hybrid Cloud คือการผสมผสานและทำงานร่วมกันระหว่าง Public Cloud และ Private Cloud ตามตัวอย่างนี้ (คำแบบผู้ให้บริการอาจรวม on-premises แบบเดิมด้วย แต่ไม่ใช่ทุกระบบ on-premises เป็น Private Cloud) โดยข้อมูลและแอปพลิเคชันสามารถถ่ายโอนและแบ่งปันการทำงานร่วมกันได้อย่างราบรื่นและปลอดภัย ช่วยให้องค์กรได้ทั้งความยืดหยุ่นและการปฏิบัติตามกฎระเบียบ
:::

:::scenario
id: 10
badge: Scenario 10
topic: Community Cloud Deployment Model
situation: โรงพยาบาลและคลินิกเฉพาะทาง 5 แห่งในภูมิภาค ร่วมกันลงทุนเช่าโครงสร้างพื้นฐานระบบคลาวด์เพื่อแลกเปลี่ยนข้อมูลประวัติการรักษาของผู้ป่วย โดยระบบคลาวด์นี้จำกัดการเข้าถึงเฉพาะสมาชิกทั้ง 5 แห่งที่มีพันธสัญญาทางกฎหมายและมาตรฐานความปลอดภัยด้านสาธารณสุขเดียวกันเท่านั้น
question: โมเดลการติดตั้งคลาวด์ที่สร้างขึ้นเพื่อใช้งานร่วมกันเฉพาะกลุ่มองค์กรที่มีภารกิจ กฎหมาย หรือข้อกำหนดความปลอดภัยร่วมกัน เรียกว่าอะไร?
answer: Community Cloud — คลาวด์สำหรับกลุ่มองค์กรเฉพาะ
reasoning: Community Cloud คือโครงสร้างพื้นฐานระบบคลาวด์ที่สร้างขึ้นและแชร์กันเฉพาะกลุ่มองค์กร (Community) ที่มีข้อกำหนด วัตถุประสงค์ นโยบาย หรือภาระผูกพันด้านกฎหมายความปลอดภัยร่วมกัน โดยไม่เปิดให้บุคคลภายนอกหรือสาธารณชนทั่วไปเข้าใช้งาน
:::

:::scenario
id: 11
badge: Scenario 11
topic: Multi-Cloud Strategy & Risk Mitigation
situation: บริษัทสตาร์ทอัพด้านเทคโนโลยีเลือกใช้บริการเซิร์ฟเวอร์ประมวลผลจาก Amazon Web Services (AWS) ขณะเดียวกันก็เลือกใช้บริการปัญญาประดิษฐ์จาก Google Cloud Platform (GCP) และใช้บริการจัดการตัวตนจาก Microsoft Azure เพื่อลดความเสี่ยงจากการพึ่งพาผู้ให้บริการรายเดียว
question: กลยุทธ์การใช้งานผู้ให้บริการคลาวด์มากกว่าหนึ่งรายเพื่อป้องกันการผูกขาด (Vendor Lock-in) และเพิ่มความยืดหยุ่น เรียกว่าอะไร?
answer: Multi-Cloud — กลยุทธ์การใช้คลาวด์หลายผู้ให้บริการ
reasoning: Multi-Cloud คือการที่องค์กรเลือกใช้บริการจากผู้ให้บริการคลาวด์ (CSP) ตั้งแต่ 2 รายขึ้นไปพร้อมกัน เพื่อกระจายความเสี่ยง หลีกเลี่ยงการถูกผูกขาดจากผู้ให้บริการรายเดียว (Vendor Lock-in) และสามารถเลือกใช้ฟีเจอร์ที่ดีที่สุดจากแต่ละคลาวด์ได้
:::

:::scenario
id: 12
badge: Scenario 12
topic: IoT Security & OT/ICS Segmentation
situation: ในโรงงานอุตสาหกรรม มีการติดตั้งกล้องวงจรปิดอัจฉริยะ (Smart IP Cameras) และเซ็นเซอร์วัดอุณหภูมิเครื่องจักร (IoT Sensors) จำนวนมาก อุปกรณ์เหล่านี้มีระบบปฏิบัติการขนาดเล็กที่อัปเดตแพตช์ได้ยาก และมักมีรหัสผ่านเริ่มต้นติดมากับโรงงาน
question: มาตรการความมั่นคงปลอดภัยเครือข่ายที่สำคัญที่สุดในการป้องกันไม่ให้อุปกรณ์ IoT ตกเป็นช่องทางในการโจมตีระบบคอมพิวเตอร์หลักของโรงงานคืออะไร?
answer: Isolate IoT on a Dedicated VLAN / Segment — การแยกอุปกรณ์ IoT ไว้ในเครือข่ายเฉพาะ
reasoning: อุปกรณ์ IoT และ Embedded Systems มักมีข้อจำกัดด้านฮาร์ดแวร์ อัปเดตแพตช์ยาก และมีความมั่นคงปลอดภัยต่ำ แนวปฏิบัติที่ดีที่สุด (Best Practice) ตามมาตรฐาน ISC2 คือการแยกอุปกรณ์เหล่านี้ไว้ในเครือข่ายย่อยเฉพาะ (Dedicated IoT VLAN / Isolated Segment) พร้อมทั้งจำกัดการสื่อสารเข้าออกด้วยไฟร์วอลล์อย่างเข้มงวด
:::

</section>