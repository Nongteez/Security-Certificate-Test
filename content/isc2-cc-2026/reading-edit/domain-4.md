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

<div class="re-na-intro">
  <p class="re-na-intro-kicker" lang="en"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5.5c0 4.6-3 8.2-7 9.5-4-1.3-7-4.9-7-9.5V6l7-3z"/></svg><span>Network Security Architecture &amp; Traffic Flow Lab</span></p>
  <p>สถาปัตยกรรมความมั่นคงปลอดภัยเครือข่ายคือการวางโครงสร้าง ขอบเขตความเชื่อถือ ทิศทางทราฟฟิก และการบังคับใช้นโยบาย เพื่อควบคุมการเข้าถึงและจำกัดผลกระทบเมื่อเกิดการบุกรุก ในบทนี้คุณจะได้ฝึกวิเคราะห์และทดสอบเส้นทางเครือข่ายครบทั้ง 7 หัวข้อ</p>
</div>

<!-- ===================================================================== -->
<!-- 4.2.1 Network Segmentation & Blast Radius Reduction                   -->
<!-- ===================================================================== -->
<h3 id="topic-4-2-segmentation-blast-radius">4.2.1 Network Segmentation &amp; Blast Radius Reduction: การแบ่งส่วนเครือข่าย</h3>

<h4 class="reading-concept-group-title">Flat Network (เครือข่ายแบบราบเรียบ)</h4>

<p><strong>Flat Network</strong> คือโครงสร้างเครือข่ายที่อุปกรณ์ทั้งหมดอยู่ในขอบเขตการเชื่อมต่อเดียวกันโดยไม่มีการแบ่งเขตควบคุมภายใน หากเครื่องใดเครื่องหนึ่งถูกบุกรุก ผู้โจมตีมักมีเส้นทางระดับเครือข่ายที่เข้าถึงเครื่องอื่นได้กว้างขึ้น อย่างไรก็ตาม <strong>ความสามารถในการเข้าถึงได้ (Reachability) ไม่เท่ากับว่าทุกเครื่องถูกบุกรุกแล้ว (Confirmed Compromise)</strong> เพราะผลลัพธ์จริงยังขึ้นกับบริการที่เปิดอยู่ การยืนยันตัวตน และมาตรการป้องกันบนเครื่องปลายทาง (Host Firewall หรือ EDR)</p>

<h4 class="reading-concept-group-title">Network Segmentation (การแบ่งส่วนเครือข่าย)</h4>

<p><strong>Network Segmentation</strong> คือการแบ่งเครือข่ายขนาดใหญ่ออกเป็นเครือข่ายย่อย (Subnetworks หรือ Segments) ทั้งในเชิงตรรกะ (เช่น Subnet หรือ VLAN) หรือทางกายภาพ แล้วบังคับใช้นโยบายควบคุมทราฟฟิกข้ามเขตด้วย Firewall หรือ Access Control Lists (ACLs) ตัวอย่างเช่น การแบ่งเครือข่ายออกเป็น Employee (VLAN 10), Guest (VLAN 20) และ Server (VLAN 30) โดยกำหนดกฎให้ Guest ออกอินเทอร์เน็ตได้แต่เข้าถึง Internal Server ไม่ได้ และจำกัด Management Access เฉพาะผู้ดูแลระบบ</p>

<div class="re-na-table-wrap" tabindex="0" role="region" aria-label="Comparison between Logical Separation and Enforced Security Policy">
  <table class="re-na-table">
    <thead>
      <tr>
        <th scope="col">มิติ</th>
        <th scope="col">Logical Separation (การแยกกลุ่มเชิงตรรกะ)</th>
        <th scope="col">Enforced Security Policy (การบังคับใช้นโยบาย)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>กลไกหลัก</strong></td>
        <td>Subnetting, การกำหนด VLAN ID (Layer 2)</td>
        <td>Firewall Rules, Layer 3 ACLs, Host/SDN Policy</td>
      </tr>
      <tr>
        <td><strong>สิ่งที่ทำได้จริง</strong></td>
        <td>จัดกลุ่มอุปกรณ์และแยก Broadcast Domain</td>
        <td>อนุญาตหรือปฏิเสธทราฟฟิกตามต้นทาง ปลายทาง และพอร์ต</td>
      </tr>
      <tr>
        <td><strong>ข้อจำกัด</strong></td>
        <td>ชื่อ VLAN อย่างเดียวไม่บล็อกทราฟฟิกข้ามเขตหากเปิด Routing ไว้</td>
        <td>ต้องตั้งค่าให้ถูกต้อง ทดสอบยืนยัน และเฝ้าระวังเส้นทางที่อนุญาตไว้</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="re-na-widget" data-re-interactive="na-segmentation-lab"></div>

<h4 class="reading-concept-group-title">ประโยชน์หลักของการแบ่งส่วนเครือข่าย</h4>

<div class="re-na-feature-list">
  <div class="re-na-feature-item re-na-tone-red">
    <div class="re-na-feature-head">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 3v3"/><path d="M12 18v3"/><path d="M3 12h3"/><path d="M18 12h3"/></svg>
      <h5>Reduce Blast Radius (จำกัดรัศมีความเสียหาย)</h5>
    </div>
    <p>ช่วยลดจำนวนระบบและข้อมูลที่ได้รับผลกระทบเมื่อเกิดการบุกรุก <em>ข้อจำกัด:</em> ขอบเขตต้องถูกบังคับใช้และทดสอบอย่างสม่ำเสมอ และไม่รับประกันว่าจะกักความเสียหายไว้ในเซกเมนต์เดียวได้เสมอ</p>
  </div>
  <div class="re-na-feature-item re-na-tone-teal">
    <div class="re-na-feature-head">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M3 15h18"/><path d="M9 4v6"/><path d="M15 10v5"/><path d="M9 15v5"/></svg>
      <h5>Limit Lateral Movement (จำกัดการเคลื่อนที่ในแนวราบ)</h5>
    </div>
    <p>ตัดเส้นทางที่ไม่ได้รับอนุญาตไม่ให้ผู้โจมตีขยายขอบเขตไปยังระบบสำคัญอื่น <em>ข้อจำกัด:</em> เส้นทางที่ยังอนุญาตไว้เพื่อธุรกิจหรือจุดควบคุมที่ถูกเจาะยังคงเปิดทางได้ และชื่อ VLAN อย่างเดียวไม่ใช่การบังคับใช้</p>
  </div>
  <div class="re-na-feature-item re-na-tone-blue">
    <div class="re-na-feature-head">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="7" width="19" height="10" rx="2"/><path d="M6 12h4"/><path d="M14 12h4"/><path d="M8.5 10l2 2-2 2"/><path d="M15.5 10l-2 2 2 2"/></svg>
      <h5>Traffic Isolation &amp; Performance (แยกทราฟฟิกและ Broadcast Domain)</h5>
    </div>
    <p>การแยก Broadcast Domain (เช่น ผ่าน VLAN) ช่วยลดทราฟฟิก Broadcast ในแต่ละส่วน <em>ข้อจำกัด:</em> ไม่รับประกันว่าประสิทธิภาพโดยรวมจะดีขึ้นเสมอ เพราะผลจริงขึ้นกับการออกแบบเส้นทางและปริมาณงาน</p>
  </div>
  <div class="re-na-feature-item re-na-tone-purple">
    <div class="re-na-feature-head">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5.5c0 4.6-3 8.2-7 9.5-4-1.3-7-4.9-7-9.5V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>
      <h5>Compliance &amp; Audit Scope (จำกัดขอบเขตการตรวจสอบมาตรฐาน)</h5>
    </div>
    <p>ช่วยแยกระบบจัดเก็บข้อมูลสำคัญ (เช่น Cardholder Data Environment) ออกจากระบบสำนักงานทั่วไป <em>ข้อจำกัด:</em> การลดขอบเขตภายใต้ PCI DSS (v4.0/v4.0.1 Req. 11.4.5–11.4.6) ไม่เกิดขึ้นโดยอัตโนมัติ ต้องเป็นไปตามข้อกำหนดและผ่านการทดสอบเจาะระบบยืนยันประสิทธิผลของการแยกเขต</p>
  </div>
</div>

<h4 class="reading-concept-group-title">ข้อจำกัดสำคัญและการประยุกต์กับอุปกรณ์ IoT / Embedded Systems</h4>

<ul>
  <li><strong>Segmentation ไม่ใช่การเข้ารหัส (Not Encryption):</strong> การแบ่งเขตเครือข่ายควบคุมเส้นทางเข้าถึง แต่ไม่ได้เข้ารหัสข้อมูลระหว่างส่ง</li>
  <li><strong>การแยกอุปกรณ์ IoT / Embedded Systems:</strong> อุปกรณ์อย่าง Smart Cameras หรือเซ็นเซอร์โรงงานมักอัปเดตแพตช์และยืนยันตัวตนได้จำกัด จึงควรแยกไว้ใน Segment หรือ VLAN เฉพาะ ห้ามสื่อสารกับระบบการเงินหลักโดยไม่จำเป็น พร้อมจำกัดพอร์ตและเฝ้าระวังทราฟฟิก</li>
</ul>

<div class="re-na-callout"><strong>แนวทางทำข้อสอบ (4.2.1):</strong> หากโจทย์ถามวิธีลด Blast Radius หรือจำกัด Lateral Movement ใน Flat Network ให้เลือก <strong>Network Segmentation ที่มี Firewall/ACL บังคับใช้จริง</strong> — ระวังตัวลวงที่กล่าวว่าการตั้ง VLAN อย่างเดียวรับประกันความปลอดภัย หรือช่วยลดขอบเขต PCI DSS ได้อัตโนมัติโดยไม่ต้องทดสอบยืนยัน</div>

<!-- ===================================================================== -->
<!-- 4.2.2 Firewall Security Zones & Trust Boundaries                      -->
<!-- ===================================================================== -->
<h3 id="topic-4-2-firewall-zones">4.2.2 Firewall Security Zones &amp; Trust Boundaries: เขตความปลอดภัยและขอบเขตความเชื่อถือ</h3>

<p><strong>Firewall Security Zone</strong> คือการจัดกลุ่มอินเทอร์เฟซเครือข่าย ระบบ หรือทราฟฟิกตามระดับความน่าเชื่อถือเชิงสถาปัตยกรรม (Trust Levels) และข้อกำหนดด้านความปลอดภัย เพื่อให้ไฟร์วอลล์บังคับใช้นโยบายที่แตกต่างกันตรง <strong>ขอบเขตความเชื่อถือ (Trust Boundaries)</strong> ทั้งนี้ชื่อหรือสีของโซนไม่ได้รับประกันว่าทุกอุปกรณ์ในโซนนั้นปลอดภัยหรือเชื่อถือได้โดยอัตโนมัติ</p>

<div class="re-na-zone-list">
  <div class="re-na-zone-item re-na-tone-slate">
    <div class="re-na-zone-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.8 2.6 4.2 5.7 4.2 9s-1.4 6.4-4.2 9c-2.8-2.6-4.2-5.7-4.2-9s1.4-6.4 4.2-9z"/></svg></div>
    <div class="re-na-zone-body">
      <h4>Untrusted Zone</h4>
      <p class="re-na-zone-sub">Outside / Public Network — เครือข่ายภายนอกที่ไม่มีความเชื่อถือ</p>
      <p>เครือข่ายนอกการควบคุมขององค์กร เช่น อินเทอร์เน็ตสาธารณะและผู้ใช้ภายนอก ทราฟฟิกขาเข้าทุกเส้นทางต้องผ่านการตรวจสอบที่ขอบเขตภายนอกและถูกปฏิเสธโดยค่าเริ่มต้น (Default Deny) ยกเว้นบริการสาธารณะที่อนุมัติไว้ใน DMZ</p>
    </div>
  </div>
  <div class="re-na-zone-item re-na-tone-amber">
    <div class="re-na-zone-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="7" rx="1.5"/><rect x="4" y="13" width="16" height="7" rx="1.5"/><circle cx="7.5" cy="6.5" r="0.9" fill="currentColor" stroke="none"/><circle cx="7.5" cy="16.5" r="0.9" fill="currentColor" stroke="none"/><path d="M11 6.5h5.5"/><path d="M11 16.5h5.5"/></svg></div>
    <div class="re-na-zone-body">
      <h4>Demilitarized Zone (DMZ)</h4>
      <p class="re-na-zone-sub">DMZ / Limited Trust — เขตกันชนสำหรับบริการสาธารณะ</p>
      <p>โซนที่มีระดับความเชื่อถือจำกัดสำหรับวางระบบที่ต้องรับการเชื่อมต่อจากภายนอก เช่น Web Server, Mail Gateway, Public DNS และ Reverse Proxy / WAF เพื่อแยกพื้นผิวโจมตีออกจากเครือข่ายภายใน</p>
    </div>
  </div>
  <div class="re-na-zone-item re-na-tone-blue">
    <div class="re-na-zone-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8"/><path d="M12 16v4"/></svg></div>
    <div class="re-na-zone-body">
      <h4>Trusted / Internal Zone</h4>
      <p class="re-na-zone-sub">Inside / Private Network — เครือข่ายภายในองค์กร</p>
      <p>โซนสำหรับเครื่องคอมพิวเตอร์พนักงานและบริการสำนักงานภายใน <strong>ข้อพิจารณาด้านความปลอดภัย:</strong> ชื่อเรียกดั้งเดิมว่า <em>Trusted Zone</em> ไม่ได้หมายถึงการอนุญาตเข้าถึงทุกทรัพยากรโดยปริยาย (No Implicit Authorization) การสื่อสารข้ามโซนยังคงต้องมีนโยบายรองรับชัดเจน</p>
    </div>
  </div>
  <div class="re-na-zone-item re-na-tone-purple">
    <div class="re-na-zone-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></div>
    <div class="re-na-zone-body">
      <h4>Restricted / Management Zone</h4>
      <p class="re-na-zone-sub">Sensitive Resources / Restricted Access — ทรัพยากรสำคัญสูงและการบริหารระบบ</p>
      <p>โซนที่จำกัดการเข้าถึงเข้มงวดที่สุด เช่น Out-of-Band Management Interfaces, Active Directory Domain Controllers และฐานข้อมูลการเงิน ในสถาปัตยกรรมองค์กรจริง <em>Restricted Data Zone</em> กับ <em>Management Zone</em> มักถูกแยกออกจากกันเป็นคนละโซน</p>
    </div>
  </div>
</div>

<div class="re-na-widget" data-re-interactive="na-firewall-policy"></div>

<h4 class="reading-concept-group-title">Stateful Firewall และการประเมินทิศทางทราฟฟิก</h4>

<ul>
  <li><strong>New Connection Initiation (การเปิดการเชื่อมต่อใหม่):</strong> ไฟร์วอลล์ตรวจจับคู่กฎแบบ Top-Down First-Match และปฏิเสธด้วย Default Deny หากไม่ตรงกฎอนุญาต ระดับความเชื่อถือของโซนเป็นเพียงบริบทเชิงสถาปัตยกรรม ไม่ได้ให้สิทธิ์ข้ามโซนโดยอัตโนมัติ</li>
  <li><strong>Established Connection State &amp; Return Traffic (ทราฟฟิกตอบกลับ):</strong> เมื่อการเชื่อมต่อใหม่ได้รับอนุญาต ไฟร์วอลล์แบบ Stateful จะบันทึกสถานะไว้ใน State Table เพื่อให้แพ็กเก็ตตอบกลับของเซสชันเดียวกันวิ่งกลับเข้ามาได้ตามสถานะการเชื่อมต่อและนโยบาย</li>
  <li><strong>Explicit Reverse-Direction Connection (การเปิดการเชื่อมต่อย้อนกลับใหม่):</strong> แตกต่างจาก Return Traffic โดยสิ้นเชิง หากเครื่องในโซนภายนอกหรือ DMZ เริ่มต้นเปิดการเชื่อมต่อใหม่เข้าสู่โซนภายใน จะถูกปฏิเสธทันทีเว้นแต่มีกฎอนุญาตเฉพาะที่จำเป็น</li>
  <li><strong>Intra-Zone / Same-Zone Traffic (ทราฟฟิกภายในโซนเดียวกัน):</strong> การสื่อสารที่ต้นทางและปลายทางอยู่ในโซนเดียวกันไม่ถูกประเมินด้วยกฎไฟร์วอลล์ข้ามโซน แต่ต้องอาศัย Host Firewall, Switch ACL หรือ Micro-Segmentation</li>
</ul>

<!-- ===================================================================== -->
<!-- 4.2.3 Demilitarized Zone (DMZ) Architecture                           -->
<!-- ===================================================================== -->
<h3 id="topic-4-2-dmz-architecture">4.2.3 Demilitarized Zone (DMZ) Architecture: เขตปลอดทหารและเครือข่ายกันชน</h3>

<p><strong>DMZ (Demilitarized Zone)</strong> หรือ Screened Subnet คือเครือข่ายย่อยที่เป็นเขตกันชน แยกบริการที่ต้องเปิดให้สาธารณะเข้าถึง (เช่น Web Server บน HTTPS 443, Reverse Proxy / WAF, Mail Gateway บน SMTP 25 และ Public DNS บน Port 53) ออกจากทรัพยากรสำคัญในเครือข่ายภายใน (เช่น Database, Active Directory, ระบบ ERP/HR และเครื่องพนักงาน)</p>

<figure class="reading-figure">
  <div class="re-na-fig-scroll" tabindex="0" role="region" aria-label="DMZ Architecture Overview diagram showing Internet, External Firewall, DMZ services, Internal Firewall, and Internal Network">
    <svg id="d42-dmz-overview-svg" viewBox="0 0 680 264" role="img" aria-label="DMZ Architecture Overview separating public HTTPS traffic terminating in DMZ from restricted internal policy paths">
      <rect x="12" y="34" width="110" height="170" rx="12" fill="var(--na-slate-bg)" stroke="var(--na-slate)" stroke-width="1.8"/>
      <g transform="translate(55,46)" stroke="var(--na-slate)" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.8 2.6 4.2 5.7 4.2 9s-1.4 6.4-4.2 9c-2.8-2.6-4.2-5.7-4.2-9s1.4-6.4 4.2-9z"/></g>
      <text x="67" y="92" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)">Internet</text>
      <text x="67" y="110" text-anchor="middle" font-size="12" fill="var(--text-dim)">Untrusted</text>
      <text x="67" y="132" text-anchor="middle" font-size="12" fill="var(--text-dim)">External Users</text>
      <text x="67" y="150" text-anchor="middle" font-size="12" fill="var(--text-dim)">&amp; Threats</text>

      <line x1="122" y1="112" x2="152" y2="112" stroke="var(--na-green)" stroke-width="2.4"/>
      <polygon points="154,112 146,107.5 146,116.5" fill="var(--na-green)"/>

      <rect x="154" y="54" width="96" height="120" rx="11" fill="var(--na-teal-bg)" stroke="var(--na-teal)" stroke-width="2.2"/>
      <g transform="translate(190,66)" stroke="var(--na-teal)" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.5h18"/><path d="M3 14.5h18"/><path d="M9 4v5.5"/><path d="M15 9.5v5"/><path d="M9 14.5V20"/></g>
      <text x="202" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="var(--na-teal)">External FW</text>
      <text x="202" y="126" text-anchor="middle" font-size="12" fill="var(--text)">FW-01</text>
      <text x="202" y="146" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Policy Ports</text>
      <text x="202" y="162" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">e.g. TCP 443</text>

      <line x1="250" y1="112" x2="272" y2="112" stroke="var(--na-green)" stroke-width="2.4"/>
      <polygon points="274,112 266,107.5 266,116.5" fill="var(--na-green)"/>

      <rect x="274" y="20" width="152" height="196" rx="12" fill="var(--na-amber-bg)" stroke="var(--na-amber)" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="350" y="42" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--na-amber)">DMZ (Buffer)</text>
      <rect x="284" y="54" width="132" height="32" rx="7" fill="var(--na-surface)" stroke="var(--na-amber)" stroke-width="1.4"/>
      <text x="350" y="74" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">Web Server (443)</text>
      <rect x="284" y="92" width="132" height="32" rx="7" fill="var(--na-surface)" stroke="var(--na-amber)" stroke-width="1.4"/>
      <text x="350" y="112" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">Reverse Proxy / WAF</text>
      <rect x="284" y="130" width="132" height="32" rx="7" fill="var(--na-surface)" stroke="var(--na-amber)" stroke-width="1.4"/>
      <text x="350" y="150" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">Mail Gateway (25)</text>
      <rect x="284" y="168" width="132" height="32" rx="7" fill="var(--na-surface)" stroke="var(--na-amber)" stroke-width="1.4"/>
      <text x="350" y="188" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">Public DNS (53)</text>

      <line x1="426" y1="112" x2="446" y2="112" stroke="var(--na-red)" stroke-width="2.2" stroke-dasharray="5 4"/>

      <rect x="446" y="54" width="96" height="120" rx="11" fill="var(--na-teal-bg)" stroke="var(--na-teal)" stroke-width="2.2"/>
      <g transform="translate(482,66)" stroke="var(--na-teal)" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.5h18"/><path d="M3 14.5h18"/><path d="M9 4v5.5"/><path d="M15 9.5v5"/><path d="M9 14.5V20"/></g>
      <text x="494" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="var(--na-teal)">Internal FW</text>
      <text x="494" y="126" text-anchor="middle" font-size="12" fill="var(--text)">FW-02</text>
      <text x="494" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--na-red)">Default Deny</text>
      <text x="494" y="162" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Explicit Only</text>

      <line x1="542" y1="112" x2="564" y2="112" stroke="var(--na-blue)" stroke-width="2"/>

      <rect x="564" y="20" width="106" height="196" rx="12" fill="var(--na-blue-bg)" stroke="var(--na-blue)" stroke-width="1.8"/>
      <text x="617" y="42" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--na-blue)">Internal</text>
      <text x="617" y="76" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">Database</text>
      <text x="617" y="108" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">Active Directory</text>
      <text x="617" y="140" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">ERP / HR</text>
      <text x="617" y="172" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">Staff PCs</text>

      <rect x="16" y="228" width="648" height="26" rx="6" fill="var(--na-surface)" stroke="var(--na-border)" stroke-width="1.2"/>
      <text x="340" y="245" text-anchor="middle" font-size="12" fill="var(--text-dim)">Public HTTPS terminates in DMZ · Internal links require explicit FW-02 policy</text>
    </svg>
  </div>
  <figcaption><strong>โครงสร้างสถาปัตยกรรม DMZ (Dual-Firewall Topology):</strong> คำขอสาธารณะ เช่น HTTPS (TCP 443) ยุติการเชื่อมต่อภายใน DMZ ไม่ได้ทะลุเข้าเครือข่ายภายในโดยตรง ส่วนการเชื่อมต่อระหว่าง DMZ กับ Internal ต้องมีนโยบายเฉพาะที่ FW-02 อนุญาตเท่านั้น (พอร์ตบริการสาธารณะในภาพเป็นตัวอย่างตามนโยบาย ไม่ใช่ค่าบังคับทุกองค์กร)</figcaption>
</figure>

<h4 class="reading-concept-group-title">รูปแบบการติดตั้ง: Single-Firewall vs. Dual-Firewall DMZ</h4>

<div class="re-na-widget" data-re-interactive="na-dmz-compare"></div>

<div class="re-na-table-wrap" tabindex="0" role="region" aria-label="Single-Firewall vs Dual-Firewall DMZ comparison table">
  <table class="re-na-table">
    <thead>
      <tr>
        <th scope="col">มิติเปรียบเทียบ</th>
        <th scope="col">Single-Firewall DMZ (Three-Homed)</th>
        <th scope="col">Dual-Firewall DMZ (Back-to-Back)</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>จำนวนอุปกรณ์ไฟร์วอลล์</strong></td><td>1 อุปกรณ์ (อาจทำ HA คู่กันเพื่อความพร้อมใช้งาน)</td><td>2 ชั้นแยกอิสระ (External FW-01 + Internal FW-02)</td></tr>
      <tr><td><strong>อินเทอร์เฟซและขอบเขต</strong></td><td>อย่างน้อย 3 อินเทอร์เฟซ (Outside, DMZ, Inside) — ใช้ได้ทั้งการ์ดจริงหรือ <em>Logical Sub-interfaces / VLANs</em></td><td>แยกขอบเขตชั้นนอกและชั้นในบนอุปกรณ์คนละตัวชัดเจน</td></tr>
      <tr><td><strong>การแยกนโยบาย (Policy Separation)</strong></td><td>รวมชุดกฎทุกโซนไว้บนอุปกรณ์เดียว</td><td>แยกชุดกฎภายนอกออกจากกฎปกป้องเครือข่ายภายใน</td></tr>
      <tr><td><strong>ต้นทุน (Cost)</strong></td><td>ต่ำกว่า (ฮาร์ดแวร์และไลเซนส์น้อยกว่า)</td><td>สูงกว่า (อุปกรณ์ ไลเซนส์ และการบำรุงรักษา 2 ชุด)</td></tr>
      <tr><td><strong>ความซับซ้อนในการดูแล</strong></td><td>ต่ำกว่า บริหารจุดเดียว</td><td>สูงกว่า โดยเฉพาะหากใช้ไฟร์วอลล์ต่างยี่ห้อ</td></tr>
      <tr><td><strong>จุดพึ่งพาร่วม (Shared Dependencies)</strong></td><td>สูง — ช่องโหว่ Zero-Day หรือการตั้งค่าผิดบนตัวเดียวกระทบทุกโซน</td><td>ลดลงเมื่อแยกอุปกรณ์ (ต่างยี่ห้ออาจลด Common-Mode Risk บางส่วนแต่เพิ่มภาระจัดการ จึงไม่ใช่ข้อบังคับสากล)</td></tr>
      <tr><td><strong>ข้อพิจารณาเมื่อเกิดความล้มเหลว</strong></td><td>Single Point of Failure / Misconfiguration หากไม่มี HA</td><td>หาก FW-01 ถูกข้ามผ่าน ยังมี FW-02 เป็นชั้นกั้นก่อนถึงเครือข่ายภายใน</td></tr>
    </tbody>
  </table>
</div>

<div class="re-na-widget" data-re-interactive="na-dmz-traffic-lab"></div>

<h4 class="reading-concept-group-title">กรณีศึกษา: การจำกัดขอบเขตเมื่อเว็บเซิร์ฟเวอร์ใน DMZ ถูกบุกรุก</h4>

<ol class="re-na-timeline">
  <li><strong>1. Initial Situation (สถานการณ์เริ่มต้น):</strong> องค์กรวางระบบแบบ Dual-Firewall DMZ โดยมี Public Web Server ให้บริการลูกค้าอยู่ใน DMZ ส่วนฐานข้อมูลลูกค้า (Internal Database) และ Active Directory อยู่ใน Internal Network หลังไฟร์วอลล์ชั้นใน</li>
  <li><strong>2. External Compromise (การบุกรุกจากภายนอก):</strong> ผู้โจมตีจากอินเทอร์เน็ตใช้ช่องโหว่ Zero-Day บนเว็บแอปพลิเคชันผ่านพอร์ต <code>TCP 443</code> (ซึ่งผ่าน External Firewall ตามนโยบาย) จนได้ Web Shell บนเว็บเซิร์ฟเวอร์ใน DMZ</li>
  <li><strong>3. Attempted Lateral Movement (ความพยายามเคลื่อนที่ในแนวราบ):</strong> ผู้โจมตีสแกนและพยายามเชื่อมต่อตรงจาก DMZ ไปยังฐานข้อมูลภายในผ่าน <code>TCP 3306 (MySQL)</code> และบริการแชร์ไฟล์ <code>TCP 445 (SMB)</code></li>
  <li><strong>4. Internal Firewall Enforcement (การสกัดกั้นที่ไฟร์วอลล์ชั้นใน):</strong> Internal Firewall บังคับใช้ <strong>Default Deny</strong> ไม่อนุญาตให้ DMZ เปิดการเชื่อมต่อใหม่เข้าสู่เครือข่ายภายใน (ยกเว้นพอร์ต API ที่อนุมัติเฉพาะหากมี) จึงดรอปแพ็กเก็ต 3306 และ 445 ทั้งหมดพร้อมส่งบันทึกเหตุการณ์ไปยัง SIEM</li>
  <li><strong>5. Observed Security Impact (ผลกระทบที่สังเกตได้):</strong> เส้นทางตรงสู่ฐานข้อมูลและ SMB ถูกสกัดกั้นตามกฎ <strong>ข้อควรระวังเชิงวิชาการ:</strong> <em>บันทึกการ Deny บนไฟร์วอลล์พิสูจน์เพียงการบังคับใช้กฎเฉพาะข้อ ไม่ใช่หลักฐานอัตโนมัติว่าเครือข่ายภายในไม่ถูกบุกรุกผ่านเส้นทางอื่นที่อนุญาตไว้</em> ทีมต้องตรวจสอบหลักฐานเพิ่มเติมใน SIEM เสมอ</li>
  <li><strong>6. CSIRT Response (การตอบสนองของทีม CSIRT):</strong> เมื่อได้รับสัญญาณแจ้งเตือนและตรวจยืนยันแล้ว ทีม CSIRT ตัดการเชื่อมต่อเว็บเซิร์ฟเวอร์ใน DMZ เพื่อเก็บหลักฐาน ล้างระบบ และติดตั้งใหม่พร้อมอุดช่องโหว่อย่างปลอดภัย</li>
  <li><strong>7. Key Takeaway (บทเรียนสำคัญ):</strong> DMZ ช่วยแยกบริการสาธารณะและจำกัดความสามารถในการเข้าถึงเครือข่ายภายในเมื่อกฎไฟร์วอลล์ชั้นในถูกบังคับใช้และทดสอบแล้ว แต่ <em>ไม่ได้รับประกันการกักกันอย่างสมบูรณ์</em> หากมีเส้นทางอนุญาตที่ถูกนำไปใช้ในทางมิชอบหรือมาตรการควบคุมอื่นบกพร่อง</li>
</ol>

<!-- ===================================================================== -->
<!-- 4.2.4 Virtual Local Area Networks (VLANs) & Routing                   -->
<!-- ===================================================================== -->
<h3 id="topic-4-2-vlans-routing">4.2.4 Virtual Local Area Networks (VLANs) &amp; Routing: เครือข่ายเสมือนระดับสวิตช์</h3>

<h4 class="reading-concept-group-title">VLAN Definition และมาตรฐาน IEEE 802.1Q</h4>

<p><strong>VLAN (Virtual Local Area Network)</strong> คือเทคโนโลยีระดับ Data Link Layer (Layer 2) ที่แบ่งพอร์ตบนสวิตช์ทางกายภาพออกเป็นหลายเครือข่ายเชิงตรรกะเสมือนแยกสวิตช์ออกจากกัน เมื่อส่งเฟรมข้าม Trunk Link สวิตช์จะแทรก <strong>IEEE 802.1Q Tag ขนาด 4 ไบต์ (32 บิต)</strong> ลงใน Ethernet Frame โดยการติดแท็กหรือไม่ติดแท็กขึ้นกับการตั้งค่าพอร์ต (Access Port vs. Trunk / Native VLAN)</p>

<figure class="reading-figure">
  <div class="re-na-fig-scroll" tabindex="0" role="region" aria-label="IEEE 802.1Q Tagged Ethernet Frame field-layout illustration">
    <svg id="d42-8021q-frame-svg" viewBox="0 0 680 248" role="img" aria-label="IEEE 802.1Q Ethernet frame layout expanding the 4-byte tag into 16-bit TPID 0x8100, 3-bit PCP, 1-bit DEI, and 12-bit VLAN ID">
      <text x="340" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">IEEE 802.1Q Tagged Ethernet Frame (Field-Layout Illustration — Not Drawn to Scale)</text>

      <rect x="18" y="34" width="96" height="54" rx="7" fill="var(--na-slate-bg)" stroke="var(--na-slate)" stroke-width="1.6"/>
      <text x="66" y="57" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">Dest MAC</text>
      <text x="66" y="76" text-anchor="middle" font-size="12" fill="var(--text-dim)">6 Bytes</text>

      <rect x="118" y="34" width="96" height="54" rx="7" fill="var(--na-slate-bg)" stroke="var(--na-slate)" stroke-width="1.6"/>
      <text x="166" y="57" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">Source MAC</text>
      <text x="166" y="76" text-anchor="middle" font-size="12" fill="var(--text-dim)">6 Bytes</text>

      <rect x="218" y="30" width="114" height="62" rx="8" fill="var(--na-teal-bg)" stroke="var(--na-teal)" stroke-width="2.4"/>
      <text x="275" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="var(--na-teal)">802.1Q Tag</text>
      <text x="275" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">4 Bytes (32 bits)</text>

      <rect x="336" y="34" width="110" height="54" rx="7" fill="var(--na-blue-bg)" stroke="var(--na-blue)" stroke-width="1.6"/>
      <text x="391" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">EtherType/Len</text>
      <text x="391" y="76" text-anchor="middle" font-size="12" fill="var(--text-dim)">2 Bytes</text>

      <rect x="450" y="34" width="136" height="54" rx="7" fill="var(--na-surface)" stroke="var(--na-border-strong)" stroke-width="1.6"/>
      <text x="518" y="57" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">Payload (Data)</text>
      <text x="518" y="76" text-anchor="middle" font-size="12" fill="var(--text-dim)">46–1500 Bytes</text>

      <rect x="590" y="34" width="72" height="54" rx="7" fill="var(--na-slate-bg)" stroke="var(--na-slate)" stroke-width="1.6"/>
      <text x="626" y="57" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">FCS</text>
      <text x="626" y="76" text-anchor="middle" font-size="12" fill="var(--text-dim)">4 Bytes</text>

      <line x1="226" y1="92" x2="64" y2="128" stroke="var(--na-teal)" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="324" y1="92" x2="616" y2="128" stroke="var(--na-teal)" stroke-width="1.8" stroke-dasharray="5 3"/>

      <rect x="44" y="128" width="176" height="68" rx="8" fill="var(--na-teal-bg)" stroke="var(--na-teal)" stroke-width="2"/>
      <text x="132" y="152" text-anchor="middle" font-size="13" font-weight="700" fill="var(--na-teal)">TPID (16 bits)</text>
      <text x="132" y="172" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text)">Value: 0x8100</text>
      <text x="132" y="188" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Tag Protocol ID</text>

      <rect x="226" y="128" width="108" height="68" rx="8" fill="var(--na-amber-bg)" stroke="var(--na-amber)" stroke-width="1.8"/>
      <text x="280" y="152" text-anchor="middle" font-size="13" font-weight="700" fill="var(--na-amber)">PCP (3 bits)</text>
      <text x="280" y="172" text-anchor="middle" font-size="12" fill="var(--text)">QoS Priority</text>
      <text x="280" y="188" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Levels 0–7</text>

      <rect x="340" y="128" width="96" height="68" rx="8" fill="var(--na-amber-bg)" stroke="var(--na-amber)" stroke-width="1.8"/>
      <text x="388" y="152" text-anchor="middle" font-size="13" font-weight="700" fill="var(--na-amber)">DEI (1 bit)</text>
      <text x="388" y="172" text-anchor="middle" font-size="12" fill="var(--text)">Drop Eligible</text>
      <text x="388" y="188" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">(ex-CFI)</text>

      <rect x="442" y="128" width="194" height="68" rx="8" fill="var(--na-purple-bg)" stroke="var(--na-purple)" stroke-width="2"/>
      <text x="539" y="152" text-anchor="middle" font-size="13" font-weight="700" fill="var(--na-purple)">VLAN ID / VID (12 bits)</text>
      <text x="539" y="172" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text)">Usable: 1 – 4094</text>
      <text x="539" y="188" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">0 = Priority · 4095 = Reserved</text>

      <rect x="44" y="208" width="592" height="28" rx="6" fill="var(--na-surface)" stroke="var(--na-border)" stroke-width="1.2"/>
      <text x="340" y="226" text-anchor="middle" font-size="12" fill="var(--text-dim)">16 + 3 + 1 + 12 = 32 bits (4 Bytes) · TCI = PCP + DEI + VID (16 bits)</text>
    </svg>
  </div>
  <figcaption><strong>โครงสร้างแท็ก IEEE 802.1Q (Field-Layout Illustration — ไม่ได้วาดตามสัดส่วนจริง):</strong> แท็กขนาด 4 ไบต์ประกอบด้วย TPID 16 บิต (<code>0x8100</code>) และ TCI 16 บิต (PCP 3 บิต, DEI 1 บิต, VID 12 บิต) โดยหมายเลข VLAN ที่ใช้งานทั่วไปคือ 1–4094 ส่วน 0 ใช้ระบุ Priority-Tagged Frame (ไม่มี VLAN ID) และ 4095 ถูกสงวนไว้</figcaption>
</figure>

<h4 class="reading-concept-group-title">Broadcast Domain Separation, Inter-VLAN Routing และ Security Enforcement</h4>

<ul>
  <li><strong>Broadcast Domain Separation (Layer 2):</strong> อุปกรณ์คนละ VLAN อยู่ในคนละ Broadcast Domain จึงสื่อสารกันในระดับ Layer 2 โดยตรงไม่ได้ และจำกัดขอบเขตทราฟฟิก Broadcast รวมถึงการโจมตีระดับ Layer 2 อย่าง ARP Spoofing ไว้เฉพาะภายใน Broadcast Domain ที่เกี่ยวข้อง</li>
  <li><strong>Inter-VLAN Routing (Layer 3):</strong> หากอุปกรณ์ต่าง VLAN ต้องการสื่อสารกัน ต้องส่งผ่านอุปกรณ์ระดับ Layer 3 (Router หรือ Layer 3 Switch) เพื่อจัดเส้นทาง</li>
  <li><strong>Security Enforcement:</strong> Inter-VLAN Routing แตกต่างจากการบังคับใช้นโยบายความปลอดภัย หากเปิดเส้นทางข้าม VLAN โดยไม่มี Firewall หรือ ACL กำกับ ทราฟฟิกจะไหลข้ามหากันได้ตามปกติ และ <strong>การไม่มีเส้นทางจัดส่งข้าม VLAN (Missing Inter-VLAN Route) แตกต่างจากการถูกปฏิเสธด้วยกฎ Firewall Policy</strong> นอกจากนี้แม้เครือข่ายจะเชื่อมต่อถึงกันได้ (Network Reachability) ผู้ใช้ยังคงต้องผ่าน Authentication/Authorization ของแอปพลิเคชันอีกชั้น</li>
</ul>

<div class="re-na-widget" data-re-interactive="na-vlan-lab"></div>

<h4 class="reading-concept-group-title">กรณีศึกษา: เครือข่ายสำนักงาน 200 คนกับการแยกเซิร์ฟเวอร์การเงิน</h4>

<div class="re-na-callout">
  <strong>สถานการณ์สำนักงาน 200 คน (VLAN 10 Workstations vs. VLAN 20 Financial Servers):</strong>
  <ul>
    <li><strong>การแยกเชิงตรรกะ (Layer 2):</strong> แบ่งพอร์ตสวิตช์เป็น VLAN 10 (Employee Workstations) และ VLAN 20 (Financial Servers) เพื่อแยก Broadcast Domain และจำกัดขอบเขต Broadcast รวมถึง ARP Spoofing ให้อยู่เฉพาะใน Layer 2 Domain ของตนเอง</li>
    <li><strong>การบังคับใช้นโยบาย (Layer 3):</strong> ส่งทราฟฟิก Inter-VLAN Routing ผ่าน Next-Generation Firewall (NGFW) และ ACL เพื่อบล็อกพอร์ตบริหารจัดการ (<code>SSH 22</code>, <code>RDP 3389</code>) จาก VLAN 10 ทั้งหมด และอนุญาตเฉพาะพอร์ตแอปพลิเคชันการเงินที่ต้องผ่านการยืนยันตัวตน</li>
    <li><strong>บทเรียนสำคัญ:</strong> การแยก VLAN เพียงอย่างเดียวไม่ใช่ขอบเขตความปลอดภัยที่สมบูรณ์หากขาดการบังคับใช้นโยบายที่ Layer 3</li>
  </ul>
</div>

<!-- ===================================================================== -->
<!-- 4.2.5 Micro-Segmentation & East-West Traffic Control                  -->
<!-- ===================================================================== -->
<h3 id="topic-4-2-microsegmentation">4.2.5 Micro-Segmentation &amp; East-West Traffic Control: การแบ่งส่วนเครือข่ายระดับย่อย</h3>

<h4 class="reading-concept-group-title">ทิศทางทราฟฟิก: North-South vs. East-West Traffic</h4>

<p>ในการวิเคราะห์การจราจรภายในศูนย์ข้อมูลและคลาวด์ เราแยกทิศทางทราฟฟิกออกเป็น 2 แกนหลัก คือ <strong>North-South Traffic</strong> (ทราฟฟิกขาเข้า/ขาออกที่ข้ามขอบเขตระหว่างเครือข่ายภายนอกกับศูนย์ข้อมูล) และ <strong>East-West Traffic</strong> (ทราฟฟิกที่สื่อสารระหว่างเซิร์ฟเวอร์หรือเวิร์กโหลดภายในด้วยกันเอง) ทั้งนี้ <em>สัดส่วนปริมาณระหว่าง East-West กับ North-South ขึ้นกับสถาปัตยกรรมและลักษณะเวิร์กโหลดของแต่ละองค์กร ไม่จำเป็นว่า East-West ต้องมากกว่าเสมอในทุกระบบ</em></p>

<figure class="reading-figure">
  <div class="re-na-fig-scroll" tabindex="0" role="region" aria-label="North-South vs East-West Traffic Direction comparison diagram">
    <svg id="d42-ns-ew-traffic-svg" viewBox="0 0 680 260" role="img" aria-label="Diagram comparing vertical North-South ingress/egress traffic across perimeter boundary against horizontal East-West workload-to-workload traffic inside the data center">
      <rect x="210" y="10" width="260" height="48" rx="10" fill="var(--na-slate-bg)" stroke="var(--na-slate)" stroke-width="1.8"/>
      <g transform="translate(226,22)" stroke="var(--na-slate)" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.8 2.6 4.2 5.7 4.2 9s-1.4 6.4-4.2 9c-2.8-2.6-4.2-5.7-4.2-9s1.4-6.4 4.2-9z"/></g>
      <text x="356" y="32" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)">External Network (Internet)</text>
      <text x="356" y="49" text-anchor="middle" font-size="12" fill="var(--text-dim)">Users · Partners · External APIs</text>

      <line x1="340" y1="58" x2="340" y2="110" stroke="var(--na-teal)" stroke-width="3"/>
      <polygon points="340,114 335.5,105 344.5,105" fill="var(--na-teal)"/>
      <polygon points="340,58 335.5,67 344.5,67" fill="var(--na-teal)"/>
      <rect x="356" y="68" width="224" height="32" rx="7" fill="var(--na-teal-bg)" stroke="var(--na-teal)" stroke-width="1.4"/>
      <text x="468" y="88" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--na-teal)">↕ North-South (Ingress / Egress)</text>

      <rect x="24" y="114" width="632" height="134" rx="14" fill="var(--na-blue-bg)" stroke="var(--na-blue)" stroke-width="2" stroke-dasharray="7 4"/>
      <text x="44" y="138" font-size="13" font-weight="700" fill="var(--na-blue)">Data Center / Cloud Application Boundary (Internal Workloads)</text>

      <rect x="52" y="156" width="136" height="66" rx="9" fill="var(--na-surface)" stroke="var(--na-amber)" stroke-width="2"/>
      <text x="120" y="184" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)">Web Tier</text>
      <text x="120" y="204" text-anchor="middle" font-size="12" fill="var(--text-dim)">WEB-01 · WEB-02</text>

      <line x1="188" y1="189" x2="268" y2="189" stroke="var(--na-purple)" stroke-width="3"/>
      <polygon points="272,189 264,184.5 264,193.5" fill="var(--na-purple)"/>
      <polygon points="188,189 196,184.5 196,193.5" fill="var(--na-purple)"/>

      <rect x="272" y="156" width="136" height="66" rx="9" fill="var(--na-surface)" stroke="var(--na-blue)" stroke-width="2"/>
      <text x="340" y="184" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)">App Tier</text>
      <text x="340" y="204" text-anchor="middle" font-size="12" fill="var(--text-dim)">APP-01 · APP-02</text>

      <line x1="408" y1="189" x2="488" y2="189" stroke="var(--na-purple)" stroke-width="3"/>
      <polygon points="492,189 484,184.5 484,193.5" fill="var(--na-purple)"/>
      <polygon points="408,189 416,184.5 416,193.5" fill="var(--na-purple)"/>

      <rect x="492" y="156" width="136" height="66" rx="9" fill="var(--na-surface)" stroke="var(--na-purple)" stroke-width="2"/>
      <text x="560" y="184" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)">DB Tier</text>
      <text x="560" y="204" text-anchor="middle" font-size="12" fill="var(--text-dim)">DB-01 · DB-02</text>

      <text x="340" y="240" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--na-purple)">↔ East-West Traffic (Internal Workload-to-Workload Communication)</text>
    </svg>
  </div>
  <figcaption><strong>เปรียบเทียบ North-South กับ East-West Traffic:</strong> ไฟร์วอลล์ขอบเขตภายนอกคัดกรองเฉพาะทราฟฟิกแนวตั้ง (North-South) แต่ไม่อาจควบคุมการสื่อสารแนวนอน (East-West) ระหว่างเวิร์กโหลดภายในได้หากขาด Micro-Segmentation</figcaption>
</figure>

<h4 class="reading-concept-group-title">Micro-Segmentation และการควบคุมระดับเวิร์กโหลด</h4>

<p><strong>Micro-Segmentation</strong> คือการบังคับใช้นโยบายความปลอดภัยลงลึกถึงระดับเวิร์กโหลดเดี่ยว (Workload-level), เครื่องเสมือน (VM-level) หรือคอนเทนเนอร์ (Container-level) โดยอาศัย Software-Defined Networking (SDN), Host-Based Firewalls และ Next-Generation Firewalls (NGFWs) ทำให้สร้างขอบเขตความปลอดภัยเชิงตรรกะได้โดยไม่ต้องแยกสวิตช์หรือเครือข่ายกายภาพสำหรับทุกเซิร์ฟเวอร์</p>

<h4 class="reading-concept-group-title">หลักการควบคุมในสถาปัตยกรรม 3-Tier (Web → Application → Database)</h4>

<ul>
  <li><strong>Web Tier → Application Tier:</strong> อนุญาตเฉพาะพอร์ต API ที่กำหนด (เช่น <code>TCP 8443</code>) ตามหลัก Least-Privilege Communication</li>
  <li><strong>Application Tier → Database Tier:</strong> อนุญาตให้เฉพาะ Application Tier เชื่อมต่อ Database Tier ผ่านพอร์ตฐานข้อมูลที่อนุมัติเท่านั้น</li>
  <li><strong>Web Tier ✕→ Database Tier:</strong> ไม่อนุญาตให้เว็บเซิร์ฟเวอร์เชื่อมต่อตรงไปยังฐานข้อมูลโดยข้ามชั้น Application</li>
  <li><strong>Peer-to-Peer Isolation:</strong> เซิร์ฟเวอร์ในชั้นเดียวกัน (เช่น <code>WEB-01</code> กับ <code>WEB-02</code>) ถูกจำกัดไม่ให้สื่อสารข้ามกันเองเพื่อลดโอกาส Lateral Movement ภายในซับเน็ตเดียวกัน</li>
  <li><strong>ข้อจำกัดสำคัญ:</strong> ประสิทธิผลของ Micro-Segmentation ขึ้นกับการบังคับใช้และบำรุงรักษานโยบายอย่างถูกต้อง ไม่ได้รับประกันการป้องกัน Lateral Movement ได้ทั้งหมด เพราะเส้นทางที่อนุญาตไว้ (Residual Permitted Paths เช่น API 8443) หรือบัญชีที่มีสิทธิ์ข้ามเวิร์กโหลดยังคงต้องมีการยืนยันตัวตนและการเฝ้าระวังควบคู่เสมอ</li>
</ul>

<div class="re-na-widget" data-re-interactive="na-microseg-lab"></div>

<!-- ===================================================================== -->
<!-- 4.2.6 Defense in Depth Layered Strategy                               -->
<!-- ===================================================================== -->
<h3 id="topic-4-2-defense-in-depth">4.2.6 Defense in Depth Layered Strategy: การป้องกันแบบเชิงลึกหลายชั้น</h3>

<p><strong>Defense in Depth (Layered Defense)</strong> คือกลยุทธ์การวางกลุ่มมาตรการควบคุมความมั่นคงปลอดภัยหลายด้านทำงานเสริมกัน (Complementary Control Groups) เพื่อลดการพึ่งพาจุดป้องกันเพียงชั้นเดียว (Single Point of Failure) ทั้ง 5 กลุ่มด้านล่าง <strong>ไม่ใช่ลำดับขั้นตายตัวที่ผู้โจมตีต้องผ่านทีละขั้นครบทุกชั้น</strong> (เช่น ภัยจากคนในหรือฟิชชิงอาจเข้าถึงชั้น Application หรือ Data โดยตรง) และมาตรการหลายชั้นอาจยังมีจุดพึ่งพาร่วม (Shared Dependencies) หรือความล้มเหลวร่วม (Common-Mode Failures) จึงช่วยลดความเสี่ยงแต่ไม่รับประกันการป้องกัน 100%</p>

<h4 class="reading-concept-group-title">5 กลุ่มมาตรการควบคุมที่ทำงานเสริมกัน (Complementary Control Groups)</h4>

<div class="re-na-feature-list">
  <div class="re-na-feature-item re-na-tone-slate">
    <div class="re-na-feature-head">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.8 2.6 4.2 5.7 4.2 9s-1.4 6.4-4.2 9c-2.8-2.6-4.2-5.7-4.2-9s1.4-6.4 4.2-9z"/></svg>
      <h5>Perimeter Security (ชั้นขอบเขตภายนอก)</h5>
    </div>
    <p>คัดกรองภัยคุกคามขาเข้าจากอินเทอร์เน็ต — ตัวอย่าง: Edge Firewalls, DDoS Mitigation (Cloudflare/Akamai), Border Routers และ External IDS/IPS</p>
  </div>
  <div class="re-na-feature-item re-na-tone-teal">
    <div class="re-na-feature-head">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M3 15h18"/><path d="M9 4v6"/><path d="M15 10v5"/><path d="M9 15v5"/></svg>
      <h5>Network Security (ชั้นเครือข่ายภายใน)</h5>
    </div>
    <p>แบ่งเขตและจำกัดการเคลื่อนที่ของทราฟฟิกภายใน — ตัวอย่าง: DMZ, VLAN, Micro-Segmentation, Inter-VLAN ACLs และ VPN Enclaves</p>
  </div>
  <div class="re-na-feature-item re-na-tone-blue">
    <div class="re-na-feature-head">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>
      <h5>Endpoint Security (ชั้นเครื่องลูกข่ายและเซิร์ฟเวอร์)</h5>
    </div>
    <p>ปกป้องและตรวจจับพฤติกรรมผิดปกติบนอุปกรณ์ปลายทาง — ตัวอย่าง: EDR, Host Firewalls, Patch Management และ OS Hardening</p>
  </div>
  <div class="re-na-feature-item re-na-tone-amber">
    <div class="re-na-feature-head">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="7" rx="1.5"/><rect x="4" y="13" width="16" height="7" rx="1.5"/><circle cx="7.5" cy="6.5" r="0.9" fill="currentColor" stroke="none"/><circle cx="7.5" cy="16.5" r="0.9" fill="currentColor" stroke="none"/><path d="M11 6.5h5.5"/><path d="M11 16.5h5.5"/></svg>
      <h5>Application Security (ชั้นซอฟต์แวร์ประยุกต์)</h5>
    </div>
    <p>ป้องกันช่องโหว่ระดับแอปพลิเคชันและการสวมรอยตัวตน — ตัวอย่าง: WAF, Input Validation, Secure SDLC และ MFA</p>
  </div>
  <div class="re-na-feature-item re-na-tone-purple">
    <div class="re-na-feature-head">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6.5C5 4.8 8.1 3.5 12 3.5s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3z"/><path d="M5 6.5v11c0 1.7 3.1 3 7 3s7-1.3 7-3v-11"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/></svg>
      <h5>Data Security (ชั้นข้อมูล · สินทรัพย์เป้าหมายหลัก)</h5>
    </div>
    <p>ปกป้องความลับ ความถูกต้อง และการกู้คืนข้อมูลโดยตรง — ตัวอย่าง: Encryption at Rest, Encryption in Transit, Least Privilege (PoLP) และ Immutable Backups</p>
  </div>
</div>

<div class="re-na-widget" data-re-interactive="na-defense-depth"></div>

<!-- ===================================================================== -->
<!-- 4.2.7 Zero Trust Architecture (ZTA) in Networking                     -->
<!-- ===================================================================== -->
<h3 id="topic-4-2-zero-trust">4.2.7 Zero Trust Architecture (ZTA) in Networking: สถาปัตยกรรมแบบไม่ไว้วางใจสิ่งใด</h3>

<h4 class="reading-concept-group-title">Traditional Perimeter ("Castle-and-Moat") vs. Zero Trust Architecture</h4>

<p>สถาปัตยกรรมขอบเขตแบบดั้งเดิม (<strong>Castle-and-Moat</strong>) มักเน้นการป้องกันหนักที่ขอบเขตภายนอกและอาจให้สิทธิ์เข้าถึงภายในกว้างกว่าเมื่อผ่านด่านหน้าเข้ามาแล้ว (ทั้งนี้ <em>เครือข่ายแบบดั้งเดิมก็สามารถใช้มาตรการควบคุมภายในที่เข้มงวดได้เช่นกัน</em> ความต่างสำคัญอยู่ที่จุดเน้นทางสถาปัตยกรรม) ขณะที่ <strong>Zero Trust Architecture (NIST SP 800-207)</strong> ยึดหลัก <strong>"Never Trust, Always Verify"</strong> โดยยกเลิกความเชื่อถือโดยปริยายจากตำแหน่งเครือข่าย และตรวจสอบสิทธิ์แบบเฉพาะทรัพยากรทุกเซสชัน</p>

<figure class="reading-figure">
  <div class="re-na-fig-scroll" tabindex="0" role="region" aria-label="Comparison diagram between Traditional Perimeter Model and Zero Trust Model">
    <svg id="d42-perimeter-vs-zt-svg" viewBox="0 0 680 250" role="img" aria-label="Side-by-side comparison of illustrative Traditional Perimeter model versus Zero Trust context-evaluated per-resource access">
      <rect x="12" y="14" width="318" height="222" rx="12" fill="var(--na-slate-bg)" stroke="var(--na-slate)" stroke-width="1.8"/>
      <text x="171" y="38" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--na-slate)">Traditional Perimeter (Illustrative)</text>
      <rect x="26" y="56" width="76" height="58" rx="8" fill="var(--na-surface)" stroke="var(--na-slate)" stroke-width="1.6"/>
      <text x="64" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">User /</text>
      <text x="64" y="100" text-anchor="middle" font-size="12" fill="var(--text-dim)">Device</text>

      <line x1="102" y1="85" x2="124" y2="85" stroke="var(--na-teal)" stroke-width="2.2"/>
      <rect x="124" y="50" width="52" height="70" rx="7" fill="var(--na-teal-bg)" stroke="var(--na-teal)" stroke-width="1.8"/>
      <text x="150" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-teal)">Edge</text>
      <text x="150" y="99" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">VPN/FW</text>

      <line x1="176" y1="85" x2="196" y2="85" stroke="var(--na-amber)" stroke-width="2.2"/>
      <rect x="196" y="50" width="120" height="120" rx="10" fill="var(--na-amber-bg)" stroke="var(--na-amber)" stroke-width="1.6" stroke-dasharray="5 3"/>
      <text x="256" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-amber)">Internal Network</text>
      <text x="256" y="96" text-anchor="middle" font-size="12" fill="var(--text)">App A · App B</text>
      <text x="256" y="116" text-anchor="middle" font-size="12" fill="var(--text)">File Server · DB</text>
      <text x="256" y="140" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Broader Implicit</text>
      <text x="256" y="156" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Location Trust*</text>
      <text x="171" y="198" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">*Real traditional nets can still add internal ACLs</text>
      <text x="171" y="216" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">(Difference is architectural emphasis)</text>

      <rect x="346" y="14" width="322" height="222" rx="12" fill="var(--na-teal-bg)" stroke="var(--na-teal)" stroke-width="2"/>
      <text x="507" y="38" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--na-teal)">Zero Trust Architecture (NIST SP 800-207)</text>
      <rect x="360" y="68" width="76" height="58" rx="8" fill="var(--na-surface)" stroke="var(--na-blue)" stroke-width="1.6"/>
      <text x="398" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">User /</text>
      <text x="398" y="111" text-anchor="middle" font-size="12" fill="var(--text-dim)">Device</text>

      <line x1="436" y1="97" x2="454" y2="97" stroke="var(--na-teal)" stroke-width="2.2"/>
      <rect x="454" y="54" width="84" height="86" rx="8" fill="var(--na-surface)" stroke="var(--na-teal)" stroke-width="2"/>
      <text x="496" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-teal)">PDP / PEP</text>
      <text x="496" y="96" text-anchor="middle" font-size="11.5" fill="var(--text)">Context +</text>
      <text x="496" y="112" text-anchor="middle" font-size="11.5" fill="var(--text)">Policy Check</text>
      <text x="496" y="128" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Per-Session</text>

      <line x1="538" y1="80" x2="564" y2="80" stroke="var(--na-green)" stroke-width="2.4"/>
      <polygon points="566,80 558,75.5 558,84.5" fill="var(--na-green)"/>
      <rect x="566" y="56" width="90" height="48" rx="8" fill="var(--na-green-bg)" stroke="var(--na-green)" stroke-width="1.8"/>
      <text x="611" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-green)">✓ Authorized</text>
      <text x="611" y="94" text-anchor="middle" font-size="11.5" fill="var(--text)">Fin App Only</text>

      <line x1="538" y1="126" x2="564" y2="126" stroke="var(--na-red)" stroke-width="2.2" stroke-dasharray="4 3"/>
      <rect x="566" y="112" width="90" height="48" rx="8" fill="var(--na-red-bg)" stroke="var(--na-red)" stroke-width="1.8"/>
      <text x="611" y="133" text-anchor="middle" font-size="12" font-weight="700" fill="var(--na-red)">✕ Denied</text>
      <text x="611" y="150" text-anchor="middle" font-size="11.5" fill="var(--text)">Other Apps</text>

      <text x="507" y="196" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">No Implicit Trust from Office LAN or VPN</text>
      <text x="507" y="216" text-anchor="middle" font-size="11.5" fill="var(--text-dim)">Per-resource access · reevaluated on context change</text>
    </svg>
  </div>
  <figcaption><strong>เปรียบเทียบ Traditional Perimeter กับ Zero Trust:</strong> Zero Trust ประเมินบริบทและให้สิทธิ์เฉพาะทรัพยากรที่จำเป็นเป็นรายเซสชัน แทนการเชื่อถือโดยอัตโนมัติเพียงเพราะอยู่หลัง VPN หรือสาย LAN ภายในสำนักงาน</figcaption>
</figure>

<h4 class="reading-concept-group-title">หลักการสำคัญ 4 ประการของ Zero Trust</h4>

<div class="re-na-principle-list">
  <div class="re-na-principle-item re-na-tone-red">
    <div class="re-na-principle-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg></div>
    <div class="re-na-principle-body">
      <h5>No Implicit Trust</h5>
      <p class="re-na-principle-sub">ไม่ไว้วางใจโดยปริยายจากตำแหน่งที่ตั้งเครือข่าย</p>
      <p>การเชื่อมต่อผ่านสาย Office LAN หรือ VPN ภายในองค์กรไม่ได้ให้สิทธิ์เข้าถึงทรัพยากรใดโดยอัตโนมัติ เครือข่ายภายในถูกปฏิบัติเหมือนเครือข่ายที่อาจมีผู้โจมตีแฝงตัวอยู่</p>
    </div>
  </div>
  <div class="re-na-principle-item re-na-tone-teal">
    <div class="re-na-principle-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5.5c0 4.6-3 8.2-7 9.5-4-1.3-7-4.9-7-9.5V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg></div>
    <div class="re-na-principle-body">
      <h5>Verify Explicitly</h5>
      <p class="re-na-principle-sub">ตรวจสอบและยืนยันอย่างชัดเจนตามบริบท</p>
      <p>ตัดสินใจอนุญาตโดยประเมินสัญญาณหลายมิติพร้อมกัน ได้แก่ User Identity (MFA), Device Health / Compliance, Application / Resource, Location และ Behavioral / Risk Signals</p>
    </div>
  </div>
  <div class="re-na-principle-item re-na-tone-blue">
    <div class="re-na-principle-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></div>
    <div class="re-na-principle-body">
      <h5>Least Privileged Access</h5>
      <p class="re-na-principle-sub">ให้สิทธิ์เฉพาะทรัพยากรเท่าที่จำเป็นจริง</p>
      <p>จำกัดสิทธิ์เป็นรายทรัพยากรตามความจำเป็นของงาน โดยอาจใช้แนวทางสนับสนุนอย่าง Just-in-Time (JIT) และ Just-Enough-Access (JEA) ซึ่งถือเป็นแนวทางสนับสนุนไม่ใช่ข้อบังคับตายตัวในทุกสถาปัตยกรรม Zero Trust</p>
    </div>
  </div>
  <div class="re-na-principle-item re-na-tone-purple">
    <div class="re-na-principle-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 16H3L12 3z"/><path d="M12 9v4"/><circle cx="12" cy="16.5" r="0.8" fill="currentColor" stroke="none"/></svg></div>
    <div class="re-na-principle-body">
      <h5>Assume Breach</h5>
      <p class="re-na-principle-sub">ออกแบบโดยสมมติว่าผู้โจมตีอาจอยู่ในเครือข่ายแล้ว</p>
      <p>ผลักดันการจำกัดความเสียหาย การแบ่งส่วนเครือข่ายย่อย (Micro-Segmentation) การเข้ารหัสการสื่อสารต้นทางถึงปลายทาง การเฝ้าระวังเหตุการณ์ต่อเนื่อง และการทบทวนความเสี่ยงตกค้างอยู่เสมอ</p>
    </div>
  </div>
</div>

<div class="re-na-widget" data-re-interactive="na-zero-trust-lab"></div>

<h4 class="reading-concept-group-title">สถาปัตยกรรมเชิงตรรกะตาม NIST SP 800-207: Policy Decision Point (PDP) vs. Policy Enforcement Point (PEP)</h4>

<figure class="reading-figure">
  <div class="re-na-fig-scroll" tabindex="0" role="region" aria-label="NIST SP 800-207 logical architecture separating Control Plane PDP from Data Plane PEP">
    <svg id="d42-zt-pdp-pep-svg" viewBox="0 0 680 250" role="img" aria-label="NIST SP 800-207 Zero Trust logical components showing Control Plane Policy Decision Point (Policy Engine and Policy Administrator) instructing Data Plane Policy Enforcement Point">
      <rect x="16" y="12" width="648" height="96" rx="12" fill="var(--na-purple-bg)" stroke="var(--na-purple)" stroke-width="1.6" stroke-dasharray="6 4"/>
      <text x="32" y="32" font-size="12.5" font-weight="700" fill="var(--na-purple)">Control Plane (Decision &amp; Policy Signals — Not Mandatory Inline Packet Path)</text>

      <rect x="34" y="44" width="184" height="52" rx="8" fill="var(--na-surface)" stroke="var(--na-blue)" stroke-width="1.6"/>
      <text x="126" y="67" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">Contextual Signals (PIPs)</text>
      <text x="126" y="85" text-anchor="middle" font-size="12" fill="var(--text-dim)">Identity · Device · Risk · Logs</text>

      <line x1="218" y1="70" x2="254" y2="70" stroke="var(--na-purple)" stroke-width="2.2"/>
      <polygon points="256,70 248,65.5 248,74.5" fill="var(--na-purple)"/>

      <rect x="256" y="40" width="388" height="60" rx="9" fill="var(--na-surface)" stroke="var(--na-purple)" stroke-width="2"/>
      <text x="450" y="59" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--na-purple)">Policy Decision Point (PDP)</text>
      <rect x="272" y="66" width="168" height="26" rx="5" fill="var(--na-purple-bg)" stroke="var(--na-purple)" stroke-width="1.2"/>
      <text x="356" y="83" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">Policy Engine (Judge)</text>
      <rect x="456" y="66" width="172" height="26" rx="5" fill="var(--na-purple-bg)" stroke="var(--na-purple)" stroke-width="1.2"/>
      <text x="542" y="83" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">Policy Admin (Dispatcher)</text>

      <path d="M 542 92 L 542 132 L 340 132 L 340 176" fill="none" stroke="var(--na-purple)" stroke-width="2.2" stroke-dasharray="4 3"/>
      <polygon points="340,180 335.5,172 344.5,172" fill="var(--na-purple)"/>
      <rect x="330" y="114" width="218" height="22" rx="5" fill="var(--na-surface)" stroke="none"/>
      <text x="439" y="129" text-anchor="middle" font-size="12" font-weight="600" fill="var(--na-purple)">PA → PEP: Allow / Step-Up / Close</text>

      <rect x="16" y="152" width="648" height="84" rx="12" fill="var(--na-teal-bg)" stroke="var(--na-teal)" stroke-width="1.8"/>
      <text x="32" y="172" font-size="12.5" font-weight="700" fill="var(--na-teal)">Data Plane (Actual Traffic Enforcement)</text>

      <rect x="34" y="182" width="152" height="44" rx="8" fill="var(--na-surface)" stroke="var(--na-blue)" stroke-width="1.8"/>
      <text x="110" y="202" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">User &amp; Device</text>
      <text x="110" y="218" text-anchor="middle" font-size="12" fill="var(--text-dim)">Employee-01</text>

      <line x1="186" y1="204" x2="226" y2="204" stroke="var(--na-teal)" stroke-width="2.4"/>
      <polygon points="228,204 220,199.5 220,208.5" fill="var(--na-teal)"/>

      <rect x="228" y="180" width="224" height="48" rx="8" fill="var(--na-surface)" stroke="var(--na-teal)" stroke-width="2.2"/>
      <text x="340" y="201" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--na-teal)">Policy Enforcement Point (PEP)</text>
      <text x="340" y="218" text-anchor="middle" font-size="12" fill="var(--text-dim)">Gateway / Proxy / Agent</text>

      <line x1="452" y1="204" x2="492" y2="204" stroke="var(--na-green)" stroke-width="2.4"/>
      <polygon points="494,204 486,199.5 486,208.5" fill="var(--na-green)"/>

      <rect x="494" y="182" width="152" height="44" rx="8" fill="var(--na-green-bg)" stroke="var(--na-green)" stroke-width="1.8"/>
      <text x="570" y="202" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">Requested Resource</text>
      <text x="570" y="218" text-anchor="middle" font-size="12" fill="var(--text-dim)">Financial Application</text>
    </svg>
  </div>
  <figcaption><strong>ความสัมพันธ์ระหว่าง PDP และ PEP (NIST SP 800-207):</strong> <strong>Policy Decision Point (PDP)</strong> ทำงานบน Control Plane (ประกอบด้วย Policy Engine ที่ตัดสินใจ และ Policy Administrator ที่สั่งเปิด/ปิดเซสชัน) จึงไม่ได้เป็นอุปกรณ์ประมวลผลแพ็กเก็ต Inline โดยบังคับ ขณะที่ <strong>Policy Enforcement Point (PEP)</strong> ทำหน้าที่เปิด เฝ้าระวัง และยุติการเชื่อมต่อจริงบน Data Plane และระบบจะประเมินสิทธิ์ซ้ำเมื่อเริ่มเซสชันใหม่หรือบริบทเปลี่ยน ไม่ใช่การบังคับยืนยันตัวตนใหม่ทุกแพ็กเก็ต</figcaption>
</figure>

<!-- ===================================================================== -->
<!-- Knowledge Review (Objective 4.2 — 10 Scenarios)                       -->
<!-- ===================================================================== -->
<h3>Knowledge Review: ทบทวนความเข้าใจ Objective 4.2</h3>

<p>ทดสอบการวิเคราะห์สถาปัตยกรรมความมั่นคงปลอดภัยเครือข่ายครบทั้ง 7 หัวข้อ (4.2.1–4.2.7) ผ่านโจทย์สถานการณ์ภาษาอังกฤษสไตล์ข้อสอบ ISC2 CC พร้อมปุ่มแปลภาษาไทยเสริมในทุกคำถามและตัวเลือก</p>

<div data-reading-quiz="d42-network-arch-check" data-review-title="Objective 4.2 Knowledge Check: Network Security Architecture" data-review-intro="ประเมินความเข้าใจครบทั้ง 7 หัวข้อ (4.2.1–4.2.7) ในรูปแบบโจทย์สถานการณ์ภาษาอังกฤษสไตล์ ISC2 CC พร้อมปุ่มแปลไทยเสริมสำหรับทุกโจทย์และตัวเลือก">

<article data-review-question="d42-q1" data-review-correct="b">
<p lang="en" data-review-stem>An attacker compromises one workstation inside a flat office network containing two workstations, two application servers, and two database servers. <strong>Which statement most accurately describes the immediate security implication?</strong></p>
<p lang="th" data-review-stem-th hidden>ผู้โจมตีสามารถยึดคอมพิวเตอร์พนักงานได้ 1 เครื่องภายในเครือข่ายสำนักงานแบบราบเรียบ (Flat Network) ซึ่งมีเครื่องพนักงาน 2 เครื่อง เซิร์ฟเวอร์แอปพลิเคชัน 2 เครื่อง และฐานข้อมูล 2 เครื่องอยู่ร่วมกัน <strong>ข้อใดอธิบายผลกระทบด้านความปลอดภัยที่เกิดขึ้นทันทีได้ถูกต้องที่สุด?</strong></p>
<ol type="A">
  <li data-review-option="a" data-review-option-th="อีก 5 เครื่องที่เหลือถือว่าถูกบุกรุกทันทีโดยอัตโนมัติเพราะอยู่บนสวิตช์เดียวกัน">All five remaining hosts are automatically compromised because they share the same switch.</li>
  <li data-review-option="b" data-review-option-th="อีก 5 เครื่องอยู่ในสถานะที่อาจถูกเข้าถึงได้มากขึ้น (Potentially Reachable) แต่ไม่ได้พิสูจน์ว่าทุกเครื่องถูกบุกรุกแล้ว">The other five hosts are more broadly reachable, which increases blast-radius exposure without proving every host is already compromised.</li>
  <li data-review-option="c" data-review-option-th="การตั้งชื่อ VLAN แยกให้แต่ละแผนกโดยไม่ตั้งกฎ Firewall/ACL จะป้องกันการเคลื่อนที่ในแนวราบได้ 100%">Assigning separate VLAN names without firewall or ACL enforcement guarantees complete prevention of lateral movement.</li>
  <li data-review-option="d" data-review-option-th="การทำ Network Segmentation จะเข้ารหัสทราฟฟิกทั้งหมดระหว่างเซิร์ฟเวอร์โดยอัตโนมัติ">Implementing network segmentation automatically encrypts all traffic between servers.</li>
</ol>
<details class="re-self-check">
<summary>ดูเฉลยและคำอธิบาย (Answer &amp; Explanation)</summary>
<p lang="th" data-review-explanation><strong>คำตอบที่ถูกต้องคือ B:</strong> ใน Flat Network เครื่องอื่นมีโอกาสถูกเข้าถึงต่อได้กว้างขึ้น (Potentially Reachable) ทำให้ Blast Radius สูง แต่ <strong>Reachability ≠ Confirmed Compromise</strong> (ข้อ A ผิด) ขณะที่ชื่อ VLAN อย่างเดียวไม่ใช่การบังคับใช้นโยบาย (ข้อ C ผิด) และ Segmentation ไม่ใช่การเข้ารหัสข้อมูล (ข้อ D ผิด)</p>
</details>
</article>

<article data-review-question="d42-q2" data-review-correct="c">
<p lang="en" data-review-stem>A retail company separates its payment processing systems from corporate workstations to reduce its PCI DSS audit scope. <strong>What is required before those corporate systems can reliably be treated as out of scope?</strong></p>
<p lang="th" data-review-stem-th hidden>บริษัทค้าปลีกแบ่งแยกระบบประมวลผลการชำระเงินออกจากเครื่องพนักงานสำนักงานเพื่อลดขอบเขตการตรวจประเมิน PCI DSS <strong>สิ่งใดจำเป็นก่อนที่จะถือได้อย่างน่าเชื่อถือว่าระบบสำนักงานอยู่นอกขอบเขต?</strong></p>
<ol type="A">
  <li data-review-option="a" data-review-option-th="การวางเครื่องพนักงานไว้คนละ VLAN ID ก็เพียงพอให้ลดขอบเขตโดยอัตโนมัติ">Placing workstations on a different VLAN ID automatically removes them from audit scope.</li>
  <li data-review-option="b" data-review-option-th="การบันทึกแผนผังเครือข่ายลงเอกสารโดยไม่ต้องทดสอบการเชื่อมต่อจริง">Documenting a network diagram without actively testing boundary isolation.</li>
  <li data-review-option="c" data-review-option-th="การบังคับใช้มาตรการแยกเขตตามข้อกำหนดที่เกี่ยวข้องและผ่านการทดสอบยืนยันประสิทธิผลของการแยกเขต">Enforcing segmentation controls per applicable requirements and validating their effectiveness through segmentation testing.</li>
  <li data-review-option="d" data-review-option-th="การย้ายระบบชำระเงินทั้งหมดไปไว้ใน DMZ สาธารณะ">Relocating all payment databases into a public-facing DMZ.</li>
</ol>
<details class="re-self-check">
<summary>ดูเฉลยและคำอธิบาย (Answer &amp; Explanation)</summary>
<p lang="th" data-review-explanation><strong>คำตอบที่ถูกต้องคือ C:</strong> การลดขอบเขตภายใต้ PCI DSS (v4.0/v4.0.1 Req. 11.4.5–11.4.6) <strong>ไม่ได้เกิดขึ้นโดยอัตโนมัติ</strong> แต่ต้องมีการบังคับใช้นโยบายแยกเขตจริงและผ่านการทดสอบยืนยัน (Segmentation Validation Penetration Testing)</p>
</details>
</article>

<article data-review-question="d42-q3" data-review-correct="a">
<p lang="en" data-review-stem>An employee workstation in the Internal zone initiates an allowed HTTPS session to a web server in the DMZ through a stateful firewall. <strong>How does the stateful firewall typically handle return packets for that same session versus a new connection initiated from the DMZ toward the Internal zone?</strong></p>
<p lang="th" data-review-stem-th hidden>เครื่องพนักงานใน Internal Zone เปิดการเชื่อมต่อ HTTPS ที่ได้รับอนุญาตไปยังเว็บเซิร์ฟเวอร์ใน DMZ ผ่าน Stateful Firewall <strong>โดยทั่วไป Stateful Firewall จะจัดการแพ็กเก็ตตอบกลับของเซสชันเดียวกันนี้ต่างจากการที่ DMZ เปิดการเชื่อมต่อใหม่เข้าสู่ Internal Zone อย่างไร?</strong></p>
<ol type="A">
  <li data-review-option="a" data-review-option-th="อนุญาตแพ็กเก็ตตอบกลับตาม State Table ของเซสชันที่เปิดไว้ แต่ปฏิเสธการเชื่อมต่อใหม่จาก DMZ โดยค่าเริ่มต้นเว้นแต่มีกฎอนุญาตเฉพาะ">It permits return packets matching the established session state, while denying new DMZ-initiated connections by default unless explicitly allowed by policy.</li>
  <li data-review-option="b" data-review-option-th="อนุญาตทั้งแพ็กเก็ตตอบกลับและการเชื่อมต่อใหม่ทุกพอร์ตจาก DMZ กลับเข้า Internal โดยอัตโนมัติ">It automatically permits both return packets and any newly initiated DMZ-to-Internal connections on all ports.</li>
  <li data-review-option="c" data-review-option-th="ปฏิเสธแพ็กเก็ตตอบกลับทั้งหมดจนกว่าจะเพิ่มกฎขาเข้าแบบถาวรจาก DMZ ไปยัง Internal">It drops all return packets unless a permanent inbound rule from DMZ to Internal is manually created.</li>
  <li data-review-option="d" data-review-option-th="อนุญาตให้ Internal Zone เข้าถึงทุกพอร์ตของทุกโซนได้เสมอโดยไม่ต้องมีกฎนโยบาย">It grants the Internal zone unrestricted access to every port in all other zones without configured rules.</li>
</ol>
<details class="re-self-check">
<summary>ดูเฉลยและคำอธิบาย (Answer &amp; Explanation)</summary>
<p lang="th" data-review-explanation><strong>คำตอบที่ถูกต้องคือ A:</strong> Stateful Firewall ติดตามสถานะการเชื่อมต่อเพื่ออนุญาต Return Traffic ของเซสชันเดียวกัน แต่การเปิดการเชื่อมต่อใหม่ในทิศทางย้อนกลับ (Reverse-Direction Initiation) ยังคงต้องตรวจตามนโยบายและตก Default Deny หากไม่มีกฎอนุญาตเฉพาะ และ Trust Level ไม่ได้อนุญาตทุกพอร์ตโดยอัตโนมัติ (ข้อ D ผิด)</p>
</details>
</article>

<article data-review-question="d42-q4" data-review-correct="d">
<p lang="en" data-review-stem>During an incident, a compromised DMZ web server attempts to connect to an internal MySQL database on TCP 3306, and the internal firewall logs action=DENY. <strong>What does this firewall log alone confirm?</strong></p>
<p lang="th" data-review-stem-th hidden>ระหว่างเกิดเหตุ เว็บเซิร์ฟเวอร์ใน DMZ ที่ถูกบุกรุกพยายามเชื่อมต่อไปยังฐานข้อมูล MySQL ภายในบน TCP 3306 และไฟร์วอลล์ชั้นในบันทึก action=DENY <strong>บันทึกไฟร์วอลล์รายการนี้เพียงอย่างเดียวยืนยันสิ่งใดได้?</strong></p>
<ol type="A">
  <li data-review-option="a" data-review-option-th="พิสูจน์ได้อย่างเด็ดขาดว่าไม่มีระบบใดในเครือข่ายภายในถูกบุกรุกเลย">It conclusively proves that no system anywhere in the internal network has been compromised.</li>
  <li data-review-option="b" data-review-option-th="ยืนยันว่าช่องโหว่บนเว็บเซิร์ฟเวอร์ใน DMZ ถูกแก้ไขเรียบร้อยแล้ว">It confirms that the vulnerability on the DMZ web server has been remediated.</li>
  <li data-review-option="c" data-review-option-th="แสดงว่าการเชื่อมต่อ HTTPS ขาเข้าจากอินเทอร์เน็ตต้องวิ่งผ่านฐานข้อมูลภายในเสมอ">It shows that inbound public HTTPS requests always traverse the internal database first.</li>
  <li data-review-option="d" data-review-option-th="ยืนยันว่ากฎไฟร์วอลล์ชั้นในได้ปฏิเสธความพยายามเชื่อมต่อ TCP 3306 ครั้งนั้น แต่ยังต้องสืบสวนเส้นทางอื่นที่อาจได้รับอนุญาตต่อไป">It confirms that the internal firewall enforced policy against that specific TCP 3306 attempt, while other permitted paths still require investigation.</li>
</ol>
<details class="re-self-check">
<summary>ดูเฉลยและคำอธิบาย (Answer &amp; Explanation)</summary>
<p lang="th" data-review-explanation><strong>คำตอบที่ถูกต้องคือ D:</strong> บันทึก <code>action=DENY</code> พิสูจน์การบังคับใช้กฎเฉพาะเส้นทาง TCP 3306 ครั้งนั้น แต่ไม่ถือเป็นหลักฐานเบ็ดเสร็จว่าเครือข่ายภายในปลอดภัยทั้งหมด เพราะอาจมีเส้นทางที่อนุญาตไว้ (เช่น API 8443) หรือช่องทางอื่นที่ต้องตรวจสอบต่อใน SIEM</p>
</details>
</article>

<article data-review-question="d42-q5" data-review-correct="b">
<p lang="en" data-review-stem>An architecture team compares a three-homed single-firewall DMZ against a dual-firewall DMZ using two different firewall vendors. <strong>Which statement is most accurate?</strong></p>
<p lang="th" data-review-stem-th hidden>ทีมสถาปนิกเครือข่ายกำลังเปรียบเทียบ Single-Firewall DMZ (Three-Homed) กับ Dual-Firewall DMZ ที่ใช้ไฟร์วอลล์ต่างยี่ห้อกัน <strong>ข้อใดกล่าวได้ถูกต้องที่สุด?</strong></p>
<ol type="A">
  <li data-review-option="a" data-review-option-th="Single-Firewall DMZ จำเป็นต้องใช้การ์ดเครือข่ายทางกายภาพ 3 ใบเสมอและใช้ Logical Interfaces ไม่ได้">A three-homed firewall always requires three separate physical NICs and cannot use logical interfaces.</li>
  <li data-review-option="b" data-review-option-th="การใช้ไฟร์วอลล์ต่างยี่ห้ออาจช่วยลดความเสี่ยง Common-Mode บางส่วนได้ แต่เพิ่มความซับซ้อนในการดูแลจึงไม่ได้เหมาะหรือบังคับในทุกองค์กร">Using different firewall vendors can reduce some common-mode risks, but adds operational complexity and is neither universally required nor always superior.</li>
  <li data-review-option="c" data-review-option-th="การใช้ไฟร์วอลล์ต่างยี่ห้อรับประกันว่าจะไม่มีช่องโหว่ Zero-Day กระทบระบบได้อีก">Deploying two different firewall vendors guarantees that zero-day vulnerabilities cannot affect the architecture.</li>
  <li data-review-option="d" data-review-option-th="Dual-Firewall DMZ ช่วยให้สามารถวางฐานข้อมูลลูกค้าไว้ใน DMZ ได้อย่างปลอดภัย">A dual-firewall DMZ makes it safe to host internal customer databases directly inside the DMZ.</li>
</ol>
<details class="re-self-check">
<summary>ดูเฉลยและคำอธิบาย (Answer &amp; Explanation)</summary>
<p lang="th" data-review-explanation><strong>คำตอบที่ถูกต้องคือ B:</strong> การใช้ไฟร์วอลล์ต่างยี่ห้อเป็น Trade-off ระหว่างการลด Common-Mode Risk กับภาระด้านทักษะและการบริหารจัดการ ไม่ใช่ข้อบังคับสากล ส่วน Three-Homed Firewall สามารถใช้ Logical Interfaces/VLANs ได้เมื่ออุปกรณ์รองรับ (ข้อ A ผิด)</p>
</details>
</article>

<article data-review-question="d42-q6" data-review-correct="c">
<p lang="en" data-review-stem>A company places 200 employee laptops in VLAN 10 and financial servers in VLAN 20, then enables Inter-VLAN Routing on a Layer 3 switch without configuring any ACLs or firewall rules. <strong>What is the most accurate assessment of this design?</strong></p>
<p lang="th" data-review-stem-th hidden>บริษัทจัดวางแล็ปท็อปพนักงาน 200 เครื่องใน VLAN 10 และเซิร์ฟเวอร์การเงินใน VLAN 20 จากนั้นเปิด Inter-VLAN Routing บน Layer 3 Switch โดยไม่ได้ตั้งค่า ACL หรือกฎไฟร์วอลล์ใด ๆ <strong>ข้อใดประเมินสถาปัตยกรรมนี้ได้ถูกต้องที่สุด?</strong></p>
<ol type="A">
  <li data-review-option="a" data-review-option-th="การแยก VLAN เพียงอย่างเดียวจะบล็อก SSH และ RDP ข้าม VLAN ให้อัตโนมัติแม้เปิด Routing ไว้">VLAN separation alone automatically blocks SSH and RDP across VLANs even when routing is enabled.</li>
  <li data-review-option="b" data-review-option-th="เครื่องใน VLAN 10 ยังคงติดต่อ VLAN 20 ไม่ได้เพราะ VLAN ต่างกันสื่อสารข้าม Layer 3 ไม่ได้">Hosts in VLAN 10 still cannot reach VLAN 20 because different VLANs can never communicate via Layer 3.</li>
  <li data-review-option="c" data-review-option-th="Broadcast Domain ระดับ Layer 2 แยกจากกันแล้ว แต่ทราฟฟิกสามารถวิ่งข้าม VLAN ผ่าน Layer 3 ได้หากไม่ตั้งค่า ACL/Firewall ควบคุม">Layer 2 broadcast domains are separated, but cross-VLAN traffic remains reachable via Layer 3 unless restrictive ACL or firewall policies are enforced.</li>
  <li data-review-option="d" data-review-option-th="แท็ก IEEE 802.1Q ขนาด 12 บิตจะเข้ารหัสแพ็กเก็ตการเงินระหว่างสวิตช์และเราเตอร์">The 12-bit IEEE 802.1Q VLAN ID encrypts financial packets between the switch and router.</li>
</ol>
<details class="re-self-check">
<summary>ดูเฉลยและคำอธิบาย (Answer &amp; Explanation)</summary>
<p lang="th" data-review-explanation><strong>คำตอบที่ถูกต้องคือ C:</strong> VLAN แยก Broadcast Domain ที่ Layer 2 แต่เมื่อเปิด Inter-VLAN Routing ที่ Layer 3 โดยไร้ ACL/Firewall ทราฟฟิกจะวิ่งข้ามหากันได้ตามปกติ จึงต้องบังคับใช้ Layer 3 Policy ควบคุมเสมอ และ 802.1Q ไม่ใช่การเข้ารหัส</p>
</details>
</article>

<article data-review-question="d42-q7" data-review-correct="a">
<p lang="en" data-review-stem>In a three-tier cloud web application, security architects want to prevent a compromised web server (WEB-01) from connecting directly to either the database tier (DB-01) or its sibling web server (WEB-02) in the same subnet. <strong>Which architectural control most directly addresses this requirement?</strong></p>
<p lang="th" data-review-stem-th hidden>ในเว็บแอปพลิเคชันแบบ 3 ชั้นบนคลาวด์ สถาปนิกความปลอดภัยต้องการป้องกันไม่ให้เว็บเซิร์ฟเวอร์ที่ถูกเจาะ (WEB-01) เชื่อมต่อตรงไปยังชั้นฐานข้อมูล (DB-01) หรือเว็บเซิร์ฟเวอร์เพื่อนบ้าน (WEB-02) ในซับเน็ตเดียวกัน <strong>มาตรการทางสถาปัตยกรรมใดตอบโจทย์นี้ได้ตรงจุดที่สุด?</strong></p>
<ol type="A">
  <li data-review-option="a" data-review-option-th="Micro-Segmentation ด้วยนโยบายระดับเวิร์กโหลด (SDN / Host-Based Firewalls) เพื่อควบคุม East-West Traffic และแยก Peer-to-Peer">Micro-segmentation enforcing workload-level East-West policies and peer-to-peer isolation via SDN or host-based firewalls.</li>
  <li data-review-option="b" data-review-option-th="Edge Border Router ที่ควบคุมเฉพาะทราฟฟิก North-South ขาเข้าจากอินเทอร์เน็ต">An edge border router filtering only North-South ingress traffic from the internet.</li>
  <li data-review-option="c" data-review-option-th="DDoS Mitigation ภายนอกเพื่อลดทราฟฟิกปริมาณมาก">External DDoS mitigation services designed for volumetric floods.</li>
  <li data-review-option="d" data-review-option-th="การเพิ่มขนาด Broadcast Domain ให้ทุกชั้นอยู่ในซับเน็ตเดียวกันโดยไม่มี Host Firewall">Expanding the broadcast domain so all tiers share one flat subnet without host firewalls.</li>
</ol>
<details class="re-self-check">
<summary>ดูเฉลยและคำอธิบาย (Answer &amp; Explanation)</summary>
<p lang="th" data-review-explanation><strong>คำตอบที่ถูกต้องคือ A:</strong> Micro-Segmentation บังคับใช้นโยบายในระดับเวิร์กโหลดเดี่ยว (VM/Container/Host) เพื่อควบคุม East-West Traffic ป้องกันทั้งการข้ามชั้นตรงไปยังฐานข้อมูลและ Peer-to-Peer Lateral Movement ภายในซับเน็ตเดียวกัน</p>
</details>
</article>

<article data-review-question="d42-q8" data-review-correct="d">
<p lang="en" data-review-stem>An organization implements edge firewalls, network segmentation, EDR, WAF/MFA, and encrypted immutable backups. <strong>Which statement best reflects the Defense in Depth principle?</strong></p>
<p lang="th" data-review-stem-th hidden>องค์กรติดตั้ง Edge Firewalls, Network Segmentation, EDR, WAF/MFA และการสำรองข้อมูลเข้ารหัสแบบแก้ไขไม่ได้ (Immutable Backups) ร่วมกัน <strong>ข้อใดสะท้อนหลักการ Defense in Depth ได้ดีที่สุด?</strong></p>
<ol type="A">
  <li data-review-option="a" data-review-option-th="การมีมาตรการครบ 5 กลุ่มรับประกันการป้องกันการโจมตีได้ 100% เพราะผู้โจมตีต้องผ่านทีละชั้นตามลำดับเสมอ">Having five control groups guarantees 100% prevention because attackers must always pass through all five layers in sequence.</li>
  <li data-review-option="b" data-review-option-th="สามารถคำนวณเปอร์เซ็นต์ความปลอดภัยได้โดยตรงจากจำนวนชั้นมาตรการที่เปิดใช้งาน">Security effectiveness can be calculated as an exact percentage based solely on the number of enabled layers.</li>
  <li data-review-option="c" data-review-option-th="เมื่อเปิดใช้ Edge Firewall แล้วไม่จำเป็นต้องมีมาตรการระดับ Endpoint หรือ Data อีก">Once an edge firewall is deployed, endpoint and data-layer controls become unnecessary.</li>
  <li data-review-option="d" data-review-option-th="กลุ่มมาตรการเสริมกันช่วยลดความเสี่ยงเมื่อบางส่วนล้มเหลว แต่ยังต้องคำนึงถึงจุดพึ่งพาร่วมและเส้นทางความเสี่ยงตกค้าง">Complementary control groups reduce risk when individual controls fail, while shared dependencies and residual attack paths must still be managed.</li>
</ol>
<details class="re-self-check">
<summary>ดูเฉลยและคำอธิบาย (Answer &amp; Explanation)</summary>
<p lang="th" data-review-explanation><strong>คำตอบที่ถูกต้องคือ D:</strong> Defense in Depth ใช้กลุ่มมาตรการที่เสริมกันเพื่อลด Single Point of Failure แต่ไม่ใช่ลำดับขั้นตายตัวที่ผู้โจมตีต้องผ่านครบทุกชั้นเสมอ ไม่มีสูตรเปอร์เซ็นต์จากจำนวนชั้น และยังต้องระวัง Shared Dependencies / Common-Mode Failures</p>
</details>
</article>

<article data-review-question="d42-q9" data-review-correct="b">
<p lang="en" data-review-stem>Employee-01 connects directly to the corporate Office LAN with a verified MFA identity and valid application permissions, but their laptop fails the device security compliance policy. <strong>Under an illustrative Zero Trust policy, what is the expected access decision for the Financial Application?</strong></p>
<p lang="th" data-review-stem-th hidden>Employee-01 เชื่อมต่อผ่านสาย Office LAN ภายในสำนักงานใหญ่ ยืนยันตัวตน MFA ผ่าน และมีสิทธิ์ใช้งานแอปพลิเคชันถูกต้อง แต่แล็ปท็อปไม่ผ่านนโยบายความปลอดภัยของอุปกรณ์ (Non-Compliant) <strong>ภายใต้นโยบาย Zero Trust ตัวอย่าง ควรตัดสินการเข้าถึง Financial Application อย่างไร?</strong></p>
<ol type="A">
  <li data-review-option="a" data-review-option-th="อนุญาตให้เข้าถึงได้เพราะอุปกรณ์เสียบสาย LAN อยู่ในสำนักงานใหญ่แล้ว">Allow access because the device is physically connected to the trusted Office LAN.</li>
  <li data-review-option="b" data-review-option-th="ปฏิเสธการเข้าถึงเพราะตำแหน่งเครือข่ายไม่สามารถข้ามเงื่อนไขความสมบูรณ์ของอุปกรณ์ที่จำเป็นได้">Deny access because network location does not override required device-compliance conditions.</li>
  <li data-review-option="c" data-review-option-th="อนุญาตสิทธิ์ผู้ดูแลระบบทั้งหมดชั่วคราวจนกว่าจะอัปเดตอุปกรณ์เสร็จ">Grant temporary full administrative privileges until the device finishes updating.</li>
  <li data-review-option="d" data-review-option-th="ข้ามการตรวจสอบทั้งหมดและพึ่งพา Perimeter Firewall เพียงอย่างเดียว">Bypass contextual checks and rely solely on the perimeter firewall.</li>
</ol>
<details class="re-self-check">
<summary>ดูเฉลยและคำอธิบาย (Answer &amp; Explanation)</summary>
<p lang="th" data-review-explanation><strong>คำตอบที่ถูกต้องคือ B:</strong> ใน Zero Trust (No Implicit Trust + Verify Explicitly) การอยู่บน Office LAN หรือ VPN ไม่สามารถยกเว้นเงื่อนไข Device Health / Compliance ได้ เมื่ออุปกรณ์ไม่ผ่านเกณฑ์ PDP จึงสั่ง PEP ปฏิเสธการเข้าถึง</p>
</details>
</article>

<article data-review-question="d42-q10" data-review-correct="c">
<p lang="en" data-review-stem>In NIST SP 800-207 Zero Trust Architecture, an organization separates contextual policy evaluation from the gateway that actually opens, monitors, and terminates user sessions. <strong>Which pairing accurately identifies those logical functions and session behavior?</strong></p>
<p lang="th" data-review-stem-th hidden>ในสถาปัตยกรรม Zero Trust ตาม NIST SP 800-207 องค์กรแยกส่วนประเมินนโยบายตามบริบทออกจากเกตเวย์ที่ทำหน้าที่เปิด เฝ้าระวัง และยุติการเชื่อมต่อของผู้ใช้จริง <strong>คู่ใดระบุบทบาทเชิงตรรกะและลักษณะการประเมินเซสชันได้ถูกต้อง?</strong></p>
<ol type="A">
  <li data-review-option="a" data-review-option-th="PEP ประเมินนโยบายบน Control Plane และบังคับให้ผู้ใช้ยืนยันรหัสผ่านใหม่ทุกแพ็กเก็ตที่ส่ง">The PEP evaluates policy on the control plane and forces full user reauthentication on every single packet.</li>
  <li data-review-option="b" data-review-option-th="PDP ต้องเป็นอุปกรณ์ประมวลผลแพ็กเก็ต Inline เสมอและบังคับใช้ JIT/JEA ในทุกสถาปัตยกรรมโดยไม่มีข้อยกเว้น">The PDP must always act as an inline packet-processing device and mandates JIT/JEA in every deployment.</li>
  <li data-review-option="c" data-review-option-th="PDP (Policy Engine + Policy Administrator) ตัดสินใจบน Control Plane แล้วสั่งการ PEP บน Data Plane โดยประเมินสิทธิ์ใหม่เมื่อเริ่มเซสชันหรือบริบทเปลี่ยน">The PDP (Policy Engine and Policy Administrator) decides on the control plane and instructs the PEP on the data plane, reevaluating access per session or when context changes.</li>
  <li data-review-option="d" data-review-option-th="การอนุญาตผ่าน PEP ครั้งเดียวจะให้สิทธิ์เข้าถึงทุกทรัพยากรภายในองค์กรตลอดทั้งวันโดยไม่ต้องตรวจบริบทอีก">A single PEP approval grants unrestricted access to all enterprise resources for the entire day regardless of risk changes.</li>
</ol>
<details class="re-self-check">
<summary>ดูเฉลยและคำอธิบาย (Answer &amp; Explanation)</summary>
<p lang="th" data-review-explanation><strong>คำตอบที่ถูกต้องคือ C:</strong> ตาม NIST SP 800-207 ส่วน <strong>PDP</strong> (Policy Engine + Policy Administrator) ตัดสินใจบน Control Plane และสั่งการ <strong>PEP</strong> ที่ทำหน้าที่เปิด/เฝ้าระวัง/ยุติเซสชันบน Data Plane โดยประเมินเป็นรายเซสชันหรือเมื่อบริบทเปลี่ยน (ไม่บังคับยืนยันตัวตนใหม่ทุกแพ็กเก็ต และ JIT/JEA เป็นแนวทางสนับสนุนไม่ใช่ข้อบังคับตายตัวทุกกรณี)</p>
</details>
</article>

</div>

</section>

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

<section class="reading-objective-section reading-review-section reading-structured-objective" id="domain-4-review">

## Domain 4 Summary, Key Distinctions &amp; Review Scenarios

<div class="d4r-intro">
  <p class="d4r-intro-kicker"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg><span lang="en">Network &amp; Cloud Security — Exam Review Lab</span></p>
  <p>หน้าสรุปและทบทวนระดับโดเมนสำหรับ <strong>Domain 4 (Networking and Cloud Security Concepts)</strong> รวบรวมการเปรียบเทียบแนวคิดที่มักสับสน 12 คู่, ข้อควรระวังในการวิเคราะห์โจทย์ 16 ประเด็น, ตารางเชื่อมโยงคำสำคัญ 12 แนวคิด, แบบฝึกสถานการณ์จำลองภาษาอังกฤษพร้อมคำแปลไทย 12 ข้อ, กรณีศึกษาเชิงปฏิบัติ 2 ชุด และสรุปทบทวนก่อนสอบครบทั้ง Objectives 4.1, 4.2 และ 4.3</p>
</div>

<span id="topic-4-review-scenarios" class="reading-topic-anchor" aria-hidden="true"></span>

<!-- ===================================================================== -->
<!-- Section 1 — Concept Distinctions (12 Comparison Groups + Cloud & AWS) -->
<!-- ===================================================================== -->
<h3 id="topic-4-review-distinctions">1. Concept Distinctions: เปรียบเทียบแนวคิดที่มักสับสนในข้อสอบ</h3>

<p>การแยกแยะความต่างเชิงเทคนิคและเงื่อนไขขอบเขตของแต่ละแนวคิดเป็นพื้นฐานสำคัญของ Domain 4 สำรวจครบทั้ง <strong>12 คู่แนวคิด</strong> โดยเลือกกรองตามหมวดหมู่ (Networking Fundamentals, Network Security Architecture และ Cloud Security) หรือสลับดูทั้งหมดพร้อมกัน</p>

<div class="d4r-widget" data-re-interactive="d4r-distinctions-explorer"></div>

<h4>ความรับผิดชอบร่วมบนคลาวด์: Security OF vs. IN the Cloud</h4>

<p>ความรับผิดชอบด้านความมั่นคงปลอดภัยบนคลาวด์แบ่งเป็น <strong>Security OF the Cloud</strong> (โครงสร้างพื้นฐานที่ผู้ให้บริการดูแล) และ <strong>Security IN the Cloud</strong> (ข้อมูล สิทธิ์ และการตั้งค่าที่ลูกค้าควบคุม) โดยขอบเขตจริงปรับเปลี่ยนตามโมเดลบริการ (IaaS, PaaS, SaaS, FaaS) การตั้งค่า และข้อตกลงบริการ</p>

<div class="d4r-widget" data-re-interactive="d4r-cloud-responsibility"></div>

<h4>การกรองทราฟฟิกบนคลาวด์: Stateful Security Group vs. Stateless Network ACL</h4>

<p>ทดลองปรับกฎขาเข้า (Inbound HTTPS TCP 443) และกฎตอบกลับขาออก (Outbound Ephemeral Response) ระหว่าง <strong>AWS Security Group (Stateful ระดับอินเทอร์เฟซ/ทรัพยากร)</strong> กับ <strong>AWS Network ACL (Stateless ระดับซับเน็ต)</strong> เพื่อสังเกตความแตกต่างของทราฟฟิกตอบกลับ</p>

<div class="d4r-widget" data-re-interactive="d4r-aws-traffic-lab"></div>

<!-- ===================================================================== -->
<!-- Section 2 — Exam Traps Explorer (16 Entries)                          -->
<!-- ===================================================================== -->
<h3 id="topic-4-review-traps">2. Exam Traps: ความเข้าใจผิดและจุดที่ควรระวังในการวิเคราะห์โจทย์</h3>

<p>รวบรวมความเข้าใจผิดและเงื่อนไขสำคัญครบทั้ง <strong>16 ประเด็น</strong> จากเนื้อหา Domain 4 สามารถค้นหาทั้งภาษาอังกฤษและภาษาไทยหรือกรองตามวัตถุประสงค์การเรียนรู้ได้ คลิกแต่ละรายการเพื่ออ่านคำอธิบายที่ถูกต้อง ข้อยกเว้น และแนวทางวิเคราะห์สถานการณ์</p>

<div class="d4r-widget" data-re-interactive="d4r-traps-explorer"></div>

<!-- ===================================================================== -->
<!-- Section 3 — Keyword-to-Concept Matrix (12 Concepts + Recall Mode)     -->
<!-- ===================================================================== -->
<h3 id="topic-4-review-quickref">3. Keyword-to-Concept Matrix: ตารางเชื่อมโยงคำสำคัญและโหมดฝึกทบทวน</h3>

<p>ตารางรวบรวมคำสำคัญภาษาอังกฤษที่ช่วยระบุบริบทของ <strong>12 แนวคิดหลัก</strong> ใน Domain 4 (รวมถึง Community Cloud, WPA3 SAE และ AWS Security Group) ใช้โหมด <strong>Quick Reference</strong> เพื่อทบทวนอย่างรวดเร็ว หรือสลับเป็น <strong>Recall Practice</strong> เพื่อฝึกนึกคำตอบจากคำสำคัญก่อนเปิดเฉลย</p>

<div class="d4r-widget" data-re-interactive="d4r-keyword-matrix"></div>

<!-- ===================================================================== -->
<!-- Section 4 — Domain 4 Knowledge Review (12 Bilingual Exam Questions)   -->
<!-- ===================================================================== -->
<h3>4. Domain 4 Knowledge Review: แบบฝึกสถานการณ์จำลอง (12 ข้อ)</h3>

<p>ฝึกวิเคราะห์โจทย์สถานการณ์ภาษาอังกฤษสไตล์ข้อสอบ ISC2 CC ครบทั้ง 12 สถานการณ์ครอบคลุม Objectives 4.1–4.3 พร้อมปุ่มแปลภาษาไทยเสริมทุกข้อและทุกตัวเลือก คำเฉลยจะแสดงเหตุผลของตัวเลือกที่เหมาะสมและเหตุผลที่ตัวเลือกอื่นไม่ตรงบริบทหลังส่งคำตอบ</p>

<div data-reading-quiz="d4-summary-review-check" data-review-title="Domain 4 Knowledge Review: Network &amp; Cloud Security" data-review-intro="ประเมินความเข้าใจครบทั้ง 12 สถานการณ์ของ Domain 4 ในรูปแบบโจทย์ภาษาอังกฤษพร้อมปุ่มแปลภาษาไทยเสริมทุกคำถามและตัวเลือก">

  <div data-review-question="d4r-q01-segmentation" data-review-correct="b">
    <p lang="en" data-review-stem>A security administrator discovers that if a reception desk workstation is infected with ransomware, the malware has direct network paths to the financial database server because all departments share a single flat network. <strong>Which architectural control most directly helps limit threat propagation and reduce the potential blast radius?</strong></p>
    <p lang="th" data-review-stem-th hidden>ผู้ดูแลระบบความมั่นคงปลอดภัยพบว่าหากเครื่องคอมพิวเตอร์ที่แผนกต้อนรับติดมัลแวร์เรียกค่าไถ่ (Ransomware) มัลแวร์จะมีเส้นทางเครือข่ายตรงไปยังเซิร์ฟเวอร์ฐานข้อมูลการเงินเนื่องจากทุกแผนกอยู่ในเครือข่ายแบบราบเรียบ (Flat Network) เดียวกัน <strong>การควบคุมเชิงสถาปัตยกรรมใดช่วยจำกัดการแพร่กระจายของภัยคุกคามและลดขอบเขตความเสียหาย (Blast Radius) ได้ตรงจุดที่สุด?</strong></p>
    <ol>
      <li data-review-option="a" data-review-option-th="เปิดใช้งานการเข้ารหัสบนลิงก์เครือข่ายโดยคงโครงสร้างเครือข่ายแบบราบเรียบเดิมไว้">Enabling link-layer encryption while retaining the shared flat network topology</li>
      <li data-review-option="b" data-review-option-th="บังคับใช้ Network Segmentation แยกส่วนเครือข่ายพร้อมกฎไฟร์วอลล์หรือ ACL ควบคุมทราฟฟิกข้ามเขต">Implementing network segmentation with enforced firewall or ACL rules between zones</li>
      <li data-review-option="c" data-review-option-th="ปิดการประกาศชื่อ Wi-Fi (Hidden SSID) และเปิด MAC Filtering บนสวิตช์แผนกต้อนรับ">Disabling wireless SSID broadcasts and enabling MAC address filtering at reception</li>
      <li data-review-option="d" data-review-option-th="เพิ่มแบนด์วิดท์ของสวิตช์หลักเพื่อรองรับปริมาณทราฟฟิก Broadcast จากทุกแผนก">Increasing core switch bandwidth to accommodate broadcast traffic from all departments</li>
    </ol>
    <details><summary>คำตอบและเหตุผล</summary><p lang="th" data-review-explanation><strong>Objective 4.2 — Network Segmentation:</strong> การแบ่งส่วนเครือข่ายพร้อมบังคับใช้กฎไฟร์วอลล์หรือ ACL ช่วยจำกัดเส้นทางที่ไม่ได้รับอนุญาตระหว่างแผนกต้อนรับกับฐานข้อมูลการเงิน ลดโอกาส Lateral Movement และลด Blast Radius ทั้งนี้การแยก VLAN อย่างเดียวโดยไม่บังคับใช้นโยบายไม่รับประกันการกั้นทราฟฟิก ส่วนการเข้ารหัส (A) ไม่ได้ตัดเส้นทางเข้าถึง Hidden SSID/MAC Filtering (C) ไม่ใช่มาตรการกั้นเครือข่าย และเพิ่มแบนด์วิดท์ (D) ไม่ช่วยจำกัดการแพร่กระจาย</p></details>
  </div>

  <div data-review-question="d4r-q02-dmz" data-review-correct="a">
    <p lang="en" data-review-stem>An organization plans to host a public web server for external internet customers but wants to isolate that exposed host from internal customer databases and corporate systems if the web server is compromised. <strong>Where in the network architecture should the public-facing web server be placed?</strong></p>
    <p lang="th" data-review-stem-th hidden>องค์กรวางแผนเปิดให้บริการเว็บเซิร์ฟเวอร์สาธารณะแก่ลูกค้าภายนอกบนอินเทอร์เน็ต แต่ต้องการแยกเครื่องที่เปิดรับความเสี่ยงนี้ออกจากฐานข้อมูลลูกค้าและระบบงานภายในหากเว็บเซิร์ฟเวอร์ถูกบุกรุก <strong>ควรจัดวางเว็บเซิร์ฟเวอร์สาธารณะไว้ในส่วนใดของสถาปัตยกรรมเครือข่าย?</strong></p>
    <ol>
      <li data-review-option="a" data-review-option-th="จัดวางในเขตกันชน Demilitarized Zone (DMZ) ที่คั่นระหว่างอินเทอร์เน็ตกับเครือข่ายภายใน">In a Demilitarized Zone (DMZ) separated from both the internet and internal networks</li>
      <li data-review-option="b" data-review-option-th="จัดวางใน Restricted Management Zone ร่วมกับฐานข้อมูลลูกค้าเพื่อลดความหน่วง">In the restricted management zone alongside internal databases to minimize latency</li>
      <li data-review-option="c" data-review-option-th="จัดวางใน Trusted Internal LAN เดียวกับเครื่องพนักงานเพื่อให้ง่ายต่อการบำรุงรักษา">In the trusted internal LAN alongside employee workstations for simpler maintenance</li>
      <li data-review-option="d" data-review-option-th="จัดวางนอกขอบเขตไฟร์วอลล์ทั้งหมดโดยไม่ผ่านการกรองทราฟฟิกขาเข้า">Outside all perimeter firewalls without inbound filtering so customers connect directly</li>
    </ol>
    <details><summary>คำตอบและเหตุผล</summary><p lang="th" data-review-explanation><strong>Objective 4.2 — DMZ Architecture:</strong> DMZ ทำหน้าที่เป็นเขตกันชนสำหรับบริการสาธารณะ (เช่น Web Server, Mail Gateway, Public DNS) แยกออกจากทั้งอินเทอร์เน็ตและเครือข่ายภายใน พร้อมมี Internal Firewall ควบคุมเส้นทางเข้าสู่ฐานข้อมูลอย่างเข้มงวด การวางใน Restricted Zone (B) หรือ Internal LAN (C) นำพื้นผิวโจมตีสาธารณะเข้าไปปะปนกับสินทรัพย์ลับ ส่วนการวางนอกไฟร์วอลล์ทั้งหมด (D) ขาดการกรองทราฟฟิกขาเข้า</p></details>
  </div>

  <div data-review-question="d4r-q03-microseg" data-review-correct="d">
    <p lang="en" data-review-stem>A bank operates a three-tier web application (Web, Application, and Database servers) inside the same internal cloud network. Engineers must enforce workload-level rules so each server communicates only over required ports and web servers cannot directly contact database servers. <strong>Which security approach directly provides this granular East-West traffic control?</strong></p>
    <p lang="th" data-review-stem-th hidden>ธนาคารรันระบบเว็บแอปพลิเคชันแบบ 3-Tier (Web, Application และ Database) อยู่ในเครือข่ายคลาวด์ภายในเดียวกัน ทีมวิศวกรต้องการบังคับใช้กฎระดับเวิร์กโหลดให้แต่ละเซิร์ฟเวอร์สื่อสารเฉพาะพอร์ตที่จำเป็นและไม่ให้ Web Server ติดต่อ Database Server โดยตรง <strong>แนวทางความมั่นคงปลอดภัยใดให้การควบคุม East-West Traffic อย่างละเอียดระดับนี้โดยตรง?</strong></p>
    <ol>
      <li data-review-option="a" data-review-option-th="Network Address Translation (NAT) ที่เราเตอร์ขอบเขตภายนอก">Network Address Translation (NAT) configured on the external border router</li>
      <li data-review-option="b" data-review-option-th="การติดตั้ง Passive Intrusion Detection System บนพอร์ต Mirror เพื่อแจ้งเตือนอย่างเดียว">Deploying a passive intrusion detection sensor on a mirrored switch port for alerts</li>
      <li data-review-option="c" data-review-option-th="การใช้ Perimeter Edge Firewall กั้นเฉพาะทราฟฟิก North-South ที่ขอบเครือข่าย">Relying solely on a perimeter edge firewall to filter North-South traffic</li>
      <li data-review-option="d" data-review-option-th="การทำ Micro-Segmentation เพื่อบังคับใช้นโยบายระดับเวิร์กโหลดควบคุม East-West Traffic">Applying micro-segmentation to enforce granular workload-level East-West policies</li>
    </ol>
    <details><summary>คำตอบและเหตุผล</summary><p lang="th" data-review-explanation><strong>Objective 4.2 — Micro-Segmentation:</strong> Micro-Segmentation บังคับใช้นโยบายความปลอดภัยในระดับเวิร์กโหลด/โฮสต์ผ่าน SDN, Host Firewall หรือ NGFW เพื่อควบคุมทราฟฟิกแนวราบ (East-West) ระหว่างเซิร์ฟเวอร์แม้ในซับเน็ตเดียวกัน เช่น ห้าม Web Tier ติดต่อ DB Tier โดยตรง ขณะที่ NAT (A) และ Perimeter Firewall (C) ทำงานที่ขอบเขตภายนอก ส่วน Passive IDS (B) ตรวจจับแจ้งเตือนแต่ไม่บังคับสกัดกั้น</p></details>
  </div>

  <div data-review-question="d4r-q04-did" data-review-correct="c">
    <p lang="en" data-review-stem>Even after deploying a perimeter firewall, an organization adds endpoint detection and response (EDR), database encryption, multi-factor authentication (MFA), and ongoing security awareness training so that a failure in one safeguard does not leave assets completely unprotected. <strong>Which security strategy is illustrated by combining these complementary controls?</strong></p>
    <p lang="th" data-review-stem-th hidden>แม้จะติดตั้งไฟร์วอลล์ที่ขอบเขตเครือข่ายแล้ว องค์กรยังเสริมมาตรการ EDR บนเครื่องปลายทาง การเข้ารหัสฐานข้อมูล การยืนยันตัวตนแบบหลายปัจจัย (MFA) และการอบรมสร้างความตระหนักรู้ต่อเนื่อง เพื่อไม่ให้จุดบกพร่องเพียงจุดเดียวทำให้สินทรัพย์ไร้การป้องกัน <strong>กลยุทธ์ความมั่นคงปลอดภัยใดที่สะท้อนจากการวางมาตรการเสริมกันหลายด้านเช่นนี้?</strong></p>
    <ol>
      <li data-review-option="a" data-review-option-th="Security through Obscurity โดยซ่อนรายละเอียดสถาปัตยกรรมระบบ">Security through obscurity by concealing internal system details from users</li>
      <li data-review-option="b" data-review-option-th="Single-point perimeter consolidation เพื่อรวมศูนย์การป้องกันไว้ที่จุดเดียว">Single-point perimeter consolidation to centralize all protection at one boundary</li>
      <li data-review-option="c" data-review-option-th="Defense in Depth โดยใช้มาตรการควบคุมหลายกลุ่มทำงานเสริมกัน">Defense in depth using multiple complementary control groups across layers</li>
      <li data-review-option="d" data-review-option-th="Stateless packet filtering เพื่อลดภาระการประมวลผลของอุปกรณ์เครือข่าย">Stateless packet filtering to minimize processing overhead on network devices</li>
    </ol>
    <details><summary>คำตอบและเหตุผล</summary><p lang="th" data-review-explanation><strong>Objective 4.2 — Defense in Depth:</strong> Defense in Depth (Layered Defense) วางมาตรการควบคุมหลายกลุ่มเสริมกัน (Perimeter, Network, Endpoint, Application, Data และคน) เพื่อลดการพึ่งพา Single Point of Failure แม้จะไม่รับประกันการป้องกัน 100% หรือความเป็นอิสระสมบูรณ์ของทุกชั้น ส่วน Obscurity (A) ไม่ใช่กลยุทธ์หลักที่เชื่อถือได้ การรวมศูนย์จุดเดียว (B) ขัดกับหลักการโดยตรง และ Stateless Filtering (D) เป็นเพียงกลไกกรองแพ็กเก็ตชนิดหนึ่ง</p></details>
  </div>

  <div data-review-question="d4r-q05-zerotrust" data-review-correct="b">
    <p lang="en" data-review-stem>An employee plugs a corporate laptop into a wired LAN port inside headquarters. When accessing the customer database, the system still requires MFA, verifies device health compliance, evaluates contextual risk, and grants access only to the requested resource. <strong>Which architecture enforces access decisions without granting implicit trust based on network location?</strong></p>
    <p lang="th" data-review-stem-th hidden>พนักงานเสียบสาย LAN ของแล็ปท็อปบริษัทภายในสำนักงานใหญ่ แต่เมื่อพยายามเข้าถึงฐานข้อมูลลูกค้า ระบบยังคงบังคับใช้ MFA ตรวจสอบความสมบูรณ์ของอุปกรณ์ ประเมินบริบทความเสี่ยง และให้สิทธิ์เฉพาะทรัพยากรที่ร้องขอ <strong>สถาปัตยกรรมใดบังคับใช้การตัดสินใจเข้าถึงโดยไม่ให้ความเชื่อถือโดยปริยายจากตำแหน่งเครือข่าย?</strong></p>
    <ol>
      <li data-review-option="a" data-review-option-th="Castle-and-Moat Perimeter Trust ที่อนุญาตสิทธิ์กว้างหลังผ่านด่านขอบนอก">Castle-and-moat perimeter trust granting broad internal access after edge login</li>
      <li data-review-option="b" data-review-option-th="Zero Trust Architecture (ZTA) ที่ตรวจสอบตัวตน อุปกรณ์ และบริบทก่อนให้สิทธิ์เฉพาะทรัพยากร">Zero Trust Architecture (ZTA) verifying identity, device posture, and context per resource</li>
      <li data-review-option="c" data-review-option-th="Broadcast domain extension เพื่อขยายการเชื่อมต่อระหว่างสำนักงานกับฐานข้อมูล">Broadcast domain extension bridging office workstations directly to databases</li>
      <li data-review-option="d" data-review-option-th="Anonymous guest networking ที่ข้ามการยืนยันตัวตนสำหรับอุปกรณ์ที่ต่อสายภายใน">Anonymous guest networking that bypasses authentication on wired office ports</li>
    </ol>
    <details><summary>คำตอบและเหตุผล</summary><p lang="th" data-review-explanation><strong>Objective 4.2 — Zero Trust Architecture (NIST SP 800-207):</strong> Zero Trust ยึดหลัก "Never Trust, Always Verify" โดยยกเลิกความเชื่อถือโดยปริยายจากตำแหน่งเครือข่าย (แม้เสียบสาย LAN ในสำนักงานใหญ่) และให้ Policy Decision Point / Policy Enforcement Point ตรวจสอบ Identity, Device Posture, Context และ Least Privilege เป็นรายเซสชัน/รายทรัพยากร ตัวเลือก A, C และ D ล้วนเปิดสิทธิ์กว้างเกินความจำเป็น</p></details>
  </div>

  <div data-review-question="d4r-q06-iaas-patch" data-review-correct="a">
    <p lang="en" data-review-stem>An organization rents virtual machines under an Infrastructure as a Service (IaaS) cloud model. A critical security vulnerability is disclosed in the guest operating system running on those virtual machines. <strong>Under the cloud Shared Responsibility Model, who is primarily responsible for applying the guest OS security patch?</strong></p>
    <p lang="th" data-review-stem-th hidden>องค์กรเช่าเครื่อง Virtual Machine ภายใต้โมเดลคลาวด์แบบ Infrastructure as a Service (IaaS) ต่อมาพบช่องโหว่ความปลอดภัยร้ายแรงในระบบปฏิบัติการ (Guest OS) ที่ทำงานบนเครื่องเสมือนเหล่านั้น <strong>ภายใต้โมเดลความรับผิดชอบร่วม (Shared Responsibility Model) ฝ่ายใดมีหน้าที่หลักในการติดตั้ง Security Patch ให้ Guest OS?</strong></p>
    <ol>
      <li data-review-option="a" data-review-option-th="ลูกค้าผู้ใช้บริการคลาวด์ (Customer) ซึ่งเป็นผู้ควบคุมและดูแล Guest OS บน IaaS">The cloud customer, who manages and maintains the guest operating system in IaaS</li>
      <li data-review-option="b" data-review-option-th="ผู้ให้บริการคลาวด์ (CSP) เพราะเป็นเจ้าของศูนย์ข้อมูลและไฮเปอร์ไวเซอร์">The cloud service provider (CSP), because it owns the datacenter and hypervisor</li>
      <li data-review-option="c" data-review-option-th="ผู้ให้บริการอินเทอร์เน็ต (ISP) ที่เชื่อมต่อเครือข่ายเข้าสู่ระบบคลาวด์">The internet service provider (ISP) routing network traffic to the cloud region</li>
      <li data-review-option="d" data-review-option-th="ผู้ตรวจสอบภายนอก (External Auditor) ที่ตรวจรับรองมาตรฐานคลาวด์">The external compliance auditor certifying the cloud platform infrastructure</li>
    </ol>
    <details><summary>คำตอบและเหตุผล</summary><p lang="th" data-review-explanation><strong>Objective 4.3 — IaaS Shared Responsibility:</strong> ในโมเดล IaaS ผู้ให้บริการคลาวด์ (CSP) ดูแลศูนย์ข้อมูล ฮาร์ดแวร์ เครือข่ายกายภาพ และ Hypervisor (Security OF the Cloud) ขณะที่ลูกค้าดูแลตั้งแต่ Guest OS, การแพตช์ระบบปฏิบัติการ, แอปพลิเคชัน, การตั้งค่าไฟร์วอลล์เสมือน และข้อมูล (Security IN the Cloud) ตัวเลือก B สับสนขอบเขต IaaS กับ PaaS/SaaS ส่วน ISP (C) และ Auditor (D) ไม่มีหน้าที่แพตช์ VM ของลูกค้า</p></details>
  </div>

  <div data-review-question="d4r-q07-paas-code" data-review-correct="c">
    <p lang="en" data-review-stem>A development team deploys a custom web application on a Platform as a Service (PaaS) offering where the cloud provider manages the underlying operating system and runtime environment. Attackers later exploit a SQL injection flaw in the custom source code. <strong>Which party is responsible for remediating the vulnerability in the application code?</strong></p>
    <p lang="th" data-review-stem-th hidden>ทีมพัฒนานำเว็บแอปพลิเคชันที่เขียนขึ้นเองไปรันบนบริการแบบ Platform as a Service (PaaS) โดยผู้ให้บริการคลาวด์ดูแลระบบปฏิบัติการและสภาพแวดล้อมรันไทม์เบื้องหลังให้ ต่อมาผู้โจมตีใช้ช่องโหว่ SQL Injection ในซอร์สโค้ดของแอปพลิเคชัน <strong>ฝ่ายใดรับผิดชอบในการแก้ไขช่องโหว่ในซอร์สโค้ดแอปพลิเคชันนี้?</strong></p>
    <ol>
      <li data-review-option="a" data-review-option-th="ผู้ให้บริการคลาวด์ (CSP) เนื่องจากควบคุมแพลตฟอร์มรันไทม์ของ PaaS ทั้งหมด">The cloud service provider (CSP), because it manages the PaaS runtime platform</li>
      <li data-review-option="b" data-review-option-th="ผู้ผลิตระบบปฏิบัติการของเครื่องโฮสต์ที่อยู่เบื้องหลังแพลตฟอร์มคลาวด์">The operating system vendor supplying the underlying cloud host platform</li>
      <li data-review-option="c" data-review-option-th="ลูกค้าผู้ใช้บริการ (Customer) ซึ่งเป็นเจ้าของและผู้ดูแลซอร์สโค้ดและข้อมูลของแอป">The cloud customer, who owns and secures the custom application code and data</li>
      <li data-review-option="d" data-review-option-th="ผู้ให้บริการโดเมน DNS ที่ชี้ชื่อเว็บแอปพลิเคชันมายังแพลตฟอร์มคลาวด์">The external DNS registrar directing customer domains to the cloud platform</li>
    </ol>
    <details><summary>คำตอบและเหตุผล</summary><p lang="th" data-review-explanation><strong>Objective 4.3 — PaaS Shared Responsibility:</strong> ในโมเดล PaaS แม้ CSP จะดูแลฮาร์ดแวร์ ระบบปฏิบัติการ และแพลตฟอร์มรันไทม์พื้นฐานให้ แต่ซอร์สโค้ดแอปพลิเคชัน (เช่น การป้องกัน SQL Injection ด้วย Parameterized Queries) ข้อมูล และนโยบายการเข้าถึงที่ลูกค้าควบคุมยังคงเป็นความรับผิดชอบของลูกค้า (C) เต็มที่ ตัวเลือก A, B และ D ไม่ได้เขียนหรือควบคุมตรรกะซอร์สโค้ดของแอปพลิเคชัน</p></details>
  </div>

  <div data-review-question="d4r-q08-saas-perm" data-review-correct="d">
    <p lang="en" data-review-stem>An enterprise stores confidential customer records inside a Software as a Service (SaaS) file-sharing platform. An internal administrator mistakenly sets a sensitive folder to publicly accessible, allowing unauthorized external downloads. <strong>Who is responsible for correcting this customer-controlled sharing misconfiguration?</strong></p>
    <p lang="th" data-review-stem-th hidden>องค์กรจัดเก็บข้อมูลความลับของลูกค้าไว้บนแพลตฟอร์มแชร์ไฟล์แบบ Software as a Service (SaaS) ต่อมาผู้ดูแลระบบภายในองค์กรตั้งค่าสิทธิ์โฟลเดอร์สำคัญเป็นแบบเปิดสาธารณะ (Publicly Accessible) ทำให้บุคคลภายนอกดาวน์โหลดข้อมูลได้ <strong>ใครมีหน้าที่รับผิดชอบในการแก้ไขการตั้งค่าสิทธิ์แชร์ที่ผิดพลาดนี้?</strong></p>
    <ol>
      <li data-review-option="a" data-review-option-th="ผู้ให้บริการ SaaS เท่านั้น เพราะลูกค้าไม่มีหน้าที่ด้านความมั่นคงปลอดภัยใน SaaS">Only the SaaS provider, because customers hold no security duties in SaaS</li>
      <li data-review-option="b" data-review-option-th="ผู้ใช้งานภายนอกที่ดาวน์โหลดเอกสารเนื่องจากขาดสิทธิ์อนุญาต">The external users who accessed the link without written authorization</li>
      <li data-review-option="c" data-review-option-th="ผู้ผลิตเว็บเบราว์เซอร์ที่ผู้ดูแลระบบใช้เปิดหน้าตั้งค่าคอนโซลคลาวด์">The web browser vendor used by the administrator to open the console</li>
      <li data-review-option="d" data-review-option-th="ลูกค้าผู้ใช้บริการ (Customer) ที่รับผิดชอบการจัดชั้นข้อมูลและสิทธิ์แชร์ที่ตนควบคุม">The cloud customer, who remains responsible for data governance and sharing settings</li>
    </ol>
    <details><summary>คำตอบและเหตุผล</summary><p lang="th" data-review-explanation><strong>Objective 4.3 — Customer Responsibility Across All Cloud Models:</strong> แม้ในโมเดล SaaS ที่ CSP ดูแลโครงสร้างและซอฟต์แวร์แอปพลิเคชันทั้งหมด ลูกค้ายังคงรับผิดชอบการจัดชั้นข้อมูล (Data Classification) และสิทธิ์แชร์/บัญชีผู้ใช้ที่ตนควบคุม (IAM) จึงต้องแก้ไขการตั้งค่า Public Sharing ที่ผิดพลาดนี้ ทั้งนี้ CSP ยังคงมีหน้าที่ดูแลความปลอดภัยของแพลตฟอร์ม Storage และ IAM พื้นฐานตามสัญญา ตัวเลือก A ผิดตรงที่ระบุว่าลูกค้าไม่มีหน้าที่เลยใน SaaS</p></details>
  </div>

  <div data-review-question="d4r-q09-hybrid" data-review-correct="b">
    <p lang="en" data-review-stem>A financial institution keeps regulated customer deposit databases in its own private cloud while integrating securely with a public cloud to run high-capacity analytics workloads when demand peaks. <strong>Which cloud deployment model best describes this integrated architecture?</strong></p>
    <p lang="th" data-review-stem-th hidden>สถาบันการเงินแห่งหนึ่งจัดเก็บฐานข้อมูลเงินฝากลูกค้าที่มีข้อกำหนดทางกฎหมายไว้บน Private Cloud ของตนเอง พร้อมเชื่อมต่ออย่างปลอดภัยกับ Public Cloud เพื่อรันงานวิเคราะห์ข้อมูลขนาดใหญ่เมื่อมีความต้องการประมวลผลสูง <strong>รูปแบบการติดตั้งระบบคลาวด์ (Cloud Deployment Model) ใดอธิบายสถาปัตยกรรมที่เชื่อมประสานกันนี้ได้ดีที่สุด?</strong></p>
    <ol>
      <li data-review-option="a" data-review-option-th="Community Cloud ที่ใช้งานร่วมกันเฉพาะกลุ่มสถาบันการเงินหลายแห่ง">Community Cloud shared exclusively among peer banking institutions</li>
      <li data-review-option="b" data-review-option-th="Hybrid Cloud ที่เชื่อมผสาน Private Cloud กับ Public Cloud ให้ทำงานร่วมกัน">Hybrid Cloud integrating distinct private and public cloud environments</li>
      <li data-review-option="c" data-review-option-th="Single-tenant Public Cloud ที่ย้ายฐานข้อมูลทั้งหมดออกจากศูนย์ข้อมูลส่วนตัว">Single-tenant Public Cloud migrating all core databases out of private infrastructure</li>
      <li data-review-option="d" data-review-option-th="Pure Multi-Cloud ที่ใช้ผู้ให้บริการคลาวด์สาธารณะหลายเจ้าโดยไม่มี Private Cloud">Pure Multi-Cloud combining multiple public cloud providers with no private cloud</li>
    </ol>
    <details><summary>คำตอบและเหตุผล</summary><p lang="th" data-review-explanation><strong>Objective 4.3 — Hybrid Cloud (NIST SP 800-145):</strong> Hybrid Cloud คือการเชื่อมผสานโครงสร้างพื้นฐานคลาวด์ต่างชนิดกันตั้งแต่ 2 แบบขึ้นไป (ในกรณีนี้คือ Private Cloud + Public Cloud) ที่ยังคงเอกเทศแต่สามารถถ่ายโอนข้อมูลและเวิร์กโหลดร่วมกันได้อย่างปลอดภัย (เช่น Cloud Bursting) ส่วน Community Cloud (A) เป็นการแชร์ระหว่างหลายองค์กรที่มีข้อกำหนดร่วมกัน และ Multi-Cloud (D) เน้นการใช้หลายผู้ให้บริการคลาวด์พร้อมกัน</p></details>
  </div>

  <div data-review-question="d4r-q10-community" data-review-correct="c">
    <p lang="en" data-review-stem>Five regional hospitals and specialty clinics jointly fund a shared cloud infrastructure dedicated to exchanging patient medical records under the same healthcare privacy regulations and security policies, excluding the general public. <strong>Which cloud deployment model matches this arrangement?</strong></p>
    <p lang="th" data-review-stem-th hidden>โรงพยาบาลและคลินิกเฉพาะทาง 5 แห่งในภูมิภาคร่วมกันลงทุนใช้โครงสร้างพื้นฐานคลาวด์ร่วมกันสำหรับแลกเปลี่ยนประวัติการรักษาผู้ป่วยภายใต้กฎหมายคุ้มครองข้อมูลสุขภาพและนโยบายความปลอดภัยเดียวกัน โดยไม่เปิดให้บุคคลทั่วไปเข้าใช้ <strong>รูปแบบการติดตั้งคลาวด์ใดตรงกับโครงสร้างนี้?</strong></p>
    <ol>
      <li data-review-option="a" data-review-option-th="Public Cloud ที่เปิดให้สาธารณชนทั่วไปเช่าใช้งานร่วมกัน">Public Cloud provisioned for open use by the general public</li>
      <li data-review-option="b" data-review-option-th="Private Cloud ที่จำกัดการใช้งานเฉพาะโรงพยาบาลเพียงแห่งเดียว">Private Cloud provisioned for exclusive use by a single hospital</li>
      <li data-review-option="c" data-review-option-th="Community Cloud ที่สร้างขึ้นเพื่อใช้งานร่วมกันเฉพาะกลุ่มองค์กรที่มีข้อกำหนดร่วมกัน">Community Cloud shared by organizations with common mission and regulatory needs</li>
      <li data-review-option="d" data-review-option-th="Multi-Cloud ที่โรงพยาบาลแห่งเดียวเช่าใช้หลายผู้ให้บริการสาธารณะ">Multi-Cloud where one organization consumes services from multiple public providers</li>
    </ol>
    <details><summary>คำตอบและเหตุผล</summary><p lang="th" data-review-explanation><strong>Objective 4.3 — Community Cloud (NIST SP 800-145):</strong> Community Cloud ถูกจัดเตรียมเพื่อใช้งานร่วมกันเฉพาะกลุ่มองค์กรที่มีพันธกิจ ข้อกำหนดทางกฎหมาย หรือมาตรฐานความมั่นคงปลอดภัยร่วมกัน (เช่น กลุ่มโรงพยาบาล 5 แห่งในโจทย์) โดยไม่เปิดให้สาธารณชนทั่วไป (A) ไม่ใช่ขององค์กรเดี่ยว (B) และไม่ได้กล่าวถึงกลยุทธ์หลายผู้ให้บริการคลาวด์ (D)</p></details>
  </div>

  <div data-review-question="d4r-q11-multicloud" data-review-correct="a">
    <p lang="en" data-review-stem>A technology startup runs compute servers on Amazon Web Services (AWS), artificial intelligence workloads on Google Cloud Platform (GCP), and identity services on Microsoft Azure to reduce reliance on any single provider. <strong>Which cloud strategy is the startup implementing?</strong></p>
    <p lang="th" data-review-stem-th hidden>บริษัทสตาร์ทอัพด้านเทคโนโลยีรันเซิร์ฟเวอร์ประมวลผลบน AWS ใช้บริการปัญญาประดิษฐ์บน Google Cloud Platform (GCP) และใช้ระบบจัดการตัวตนบน Microsoft Azure เพื่อลดการพึ่งพาผู้ให้บริการรายเดียว <strong>กลยุทธ์ระบบคลาวด์ใดที่บริษัทกำลังนำมาใช้?</strong></p>
    <ol>
      <li data-review-option="a" data-review-option-th="Multi-Cloud Strategy โดยใช้งานผู้ให้บริการคลาวด์หลายรายพร้อมกัน">Multi-Cloud strategy utilizing services from multiple cloud service providers</li>
      <li data-review-option="b" data-review-option-th="Community Cloud ที่แชร์โครงสร้างกับสตาร์ทอัพคู่แข่งภายใต้กฎเดียวกัน">Community Cloud sharing infrastructure with peer startups under one regulator</li>
      <li data-review-option="c" data-review-option-th="Single-provider Private Cloud ที่ตั้งอยู่ภายในสำนักงานของบริษัทเอง">Single-provider Private Cloud hosted exclusively inside the company office</li>
      <li data-review-option="d" data-review-option-th="Stateless Network ACL ที่รวมศูนย์กฎเครือข่ายข้ามทุกภูมิภาคโดยอัตโนมัติ">Stateless Network ACL strategy unifying security policies across all regions</li>
    </ol>
    <details><summary>คำตอบและเหตุผล</summary><p lang="th" data-review-explanation><strong>Objective 4.3 — Multi-Cloud:</strong> Multi-Cloud คือการใช้บริการจากผู้ให้บริการคลาวด์หลายเจ้าพร้อมกัน (เช่น AWS + GCP + Azure) เพื่อเลือกใช้จุดเด่นของแต่ละคลาวด์และช่วยลดการพึ่งพาผู้ให้บริการรายเดียว (ทั้งนี้ไม่รับประกันว่าจะขจัด Vendor Lock-in ได้ทั้งหมด และมักเพิ่มความซับซ้อนในการบริหารจัดการ) ตัวเลือก B, C และ D ไม่ตรงกับบริบทการใช้หลายผู้ให้บริการ</p></details>
  </div>

  <div data-review-question="d4r-q12-iot-seg" data-review-correct="d">
    <p lang="en" data-review-stem>An industrial facility operates numerous smart IP cameras and machine temperature sensors (IoT/OT devices) that have limited firmware patching capability and frequently ship with weak default credentials. <strong>Which network security control most directly limits these devices from becoming a pivot path into core corporate systems?</strong></p>
    <p lang="th" data-review-stem-th hidden>โรงงานอุตสาหกรรมติดตั้งกล้องวงจรปิดอัจฉริยะ (Smart IP Cameras) และเซ็นเซอร์วัดอุณหภูมิเครื่องจักร (IoT/OT) จำนวนมาก ซึ่งอัปเดตเฟิร์มแวร์ได้ยากและมักมีรหัสผ่านเริ่มต้นที่อ่อนแอ <strong>การควบคุมความมั่นคงปลอดภัยเครือข่ายใดช่วยจำกัดไม่ให้อุปกรณ์เหล่านี้กลายเป็นช่องทางเจาะเข้าสู่ระบบหลักขององค์กรได้ตรงที่สุด?</strong></p>
    <ol>
      <li data-review-option="a" data-review-option-th="เชื่อมต่ออุปกรณ์ IoT ทั้งหมดเข้ากับเครือข่ายการเงินหลักเพื่อให้ตรวจสอบ Log ง่ายขึ้น">Connecting all IoT devices directly to the core financial LAN for simpler logging</li>
      <li data-review-option="b" data-review-option-th="เปิดใช้งานพอร์ตบริหารจัดการของเซิร์ฟเวอร์หลักให้เซ็นเซอร์เรียกใช้ได้โดยตรง">Opening management ports on core servers so sensors can communicate directly</li>
      <li data-review-option="c" data-review-option-th="ซ่อนชื่อ SSID ของเครือข่ายไร้สายโดยไม่ต้องแยกระบบหรือเปลี่ยนรหัสผ่านเริ่มต้น">Hiding the wireless SSID without isolating segments or changing default credentials</li>
      <li data-review-option="d" data-review-option-th="แยกอุปกรณ์ IoT ไว้ใน Segment หรือ Dedicated VLAN เฉพาะพร้อมบังคับใช้กฎไฟร์วอลล์เข้มงวด">Isolating IoT devices on a dedicated VLAN or segment with strict firewall enforcement</li>
    </ol>
    <details><summary>คำตอบและเหตุผล</summary><p lang="th" data-review-explanation><strong>Objective 4.1 &amp; 4.2 — IoT/OT Segmentation with Enforcement:</strong> อุปกรณ์ IoT และ Embedded Systems มักมีข้อจำกัดด้านแพตช์และฮาร์ดแวร์ จึงควรแยกไว้ใน Dedicated IoT VLAN/Segment ที่บังคับใช้กฎ Firewall/ACL เข้มงวด (ห้ามเชื่อมต่อระบบหลักโดยไม่จำเป็น) ควบคู่การเปลี่ยนรหัสผ่านเริ่มต้นและเฝ้าระวังทราฟฟิกตามแนวทาง NIST/CISA ตัวเลือก A และ B ยิ่งขยายพื้นผิวโจมตี ส่วนการซ่อน SSID (C) เป็นเพียงความคลุมเครือไม่ใช่การแยกเขตความปลอดภัย</p></details>
  </div>

</div>

<!-- ===================================================================== -->
<!-- Section 5 — Integrated Practical Analysis (2 Supplemental Cases)      -->
<!-- ===================================================================== -->
<h3>5. Integrated Practical Analysis: กรณีศึกษาเชิงปฏิบัติแบบบูรณาการ</h3>

<p>แบบฝึกปฏิบัติเสริม 2 กรณีด้านล่างออกแบบมาเพื่อฝึกทดลองและเชื่อมโยงความรู้ข้าม Objectives 4.1–4.3 โดย <strong>ไม่นับรวมในคะแนน Knowledge Review</strong> และสามารถปรับเปลี่ยนคำตอบหรือรีเซ็ตเพื่อทดลองใหม่ได้อิสระ</p>

<div class="d4r-widget" data-re-interactive="d4r-case-arch"></div>

<div class="d4r-widget" data-re-interactive="d4r-case-cloud"></div>

<!-- ===================================================================== -->
<!-- Section 6 — Final Pre-Exam Summary (Immediately Visible Reference)    -->
<!-- ===================================================================== -->
<h3>6. Final Pre-Exam Summary: สรุปทบทวนก่อนสอบ Domain 4</h3>

<p>สรุปประเด็นสำคัญแบบกระชับสำหรับทบทวนรวดเร็วครบทั้ง 3 วัตถุประสงค์ของ Domain 4 โดยไม่ต้องเปิดอ่านบทเรียนเต็มซ้ำ</p>

<div class="d4r-summary-group">
  <div class="d4r-summary-head d4r-sum-blue">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="5" rx="1.5"/><rect x="3" y="15" width="18" height="5" rx="1.5"/><path d="M12 9v6M7 6.5h.01M7 17.5h.01"/></svg>
    <h4>Networking Fundamentals — Objective 4.1</h4>
  </div>
  <ul class="d4r-summary-list">
    <li><strong>Hub, Switch, Router, Layer 3 Switch:</strong> Hub (L1) แชร์ 1 Collision/Broadcast Domain · L2 Switch แยก Collision Domain ต่อพอร์ต (Full-Duplex สมัยใหม่ลดการชนกัน) และแยก Broadcast Domain ได้เมื่อแบ่ง VLAN · Router และ L3 Switch (L3) กั้น Broadcast Domain และจัดเส้นทางตาม IP</li>
    <li><strong>TCP vs. UDP:</strong> TCP (Connection-oriented, 3-Way Handshake, Ordered Byte Stream, Retransmission — แต่ไม่การันตีความสำเร็จระดับแอป) · UDP (Connectionless, Best-effort Datagrams — ความเร็วขึ้นกับเครือข่าย แอปอาจทำ Reliability เองได้เช่น QUIC และ DNS ใช้ทั้ง UDP/TCP)</li>
    <li><strong>IPv4 vs. IPv6:</strong> IPv4 (32-bit, มี Broadcast, ไม่จำเป็นต้องใช้ NAT เสมอไป) · IPv6 (128-bit, ตัด Broadcast แทนด้วย Multicast/Anycast, รองรับ SLAAC/DHCPv6 และต้องเปิดตั้งค่า IPsec เองไม่ได้เข้ารหัสอัตโนมัติ)</li>
    <li><strong>Firewall Inspection Approaches:</strong> Packet Filtering (Stateless L3–L4) → Stateful Inspection (ติดตาม State Table อนุญาต Return Traffic) → NGFW (App-ID/DPI/IPS ขึ้นกับรุ่นและสิทธิ์การใช้งาน; TLS Inspection ต้องตั้งค่าเพิ่ม)</li>
    <li><strong>IDS vs. IPS:</strong> IDS (Passive/Out-of-Band ตรวจจับและแจ้งเตือน) · IPS (Inline สกัดกั้นและทิ้งแพ็กเก็ตอันตรายทันที ทั้งนี้โหมดใช้งานจริงปรับได้ตามผลิตภัณฑ์)</li>
    <li><strong>Wireless Security:</strong> WPA3-Personal ใช้ SAE ป้องกัน Offline Dictionary Attack (ต่างจาก WPA3-Enterprise ที่ใช้ 802.1X/EAP) · Hidden SSID และ MAC Filtering ไม่ใช่การป้องกันเชิงการเข้ารหัสที่แท้จริง</li>
  </ul>
</div>

<div class="d4r-summary-group">
  <div class="d4r-summary-head d4r-sum-teal">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
    <h4>Network Security Architecture — Objective 4.2</h4>
  </div>
  <ul class="d4r-summary-list">
    <li><strong>Segmentation &amp; VLAN:</strong> Segmentation คือหลักการแบ่งเครือข่ายเพื่อลดผลกระทบ ส่วน VLAN (IEEE 802.1Q) คือการแยกเชิงตรรกะระดับ Layer 2 ซึ่งต้องมี Firewall/ACL บังคับใช้ข้ามเขตจึงจะกั้นทราฟฟิกได้จริง (รวมถึงการแยกอุปกรณ์ IoT/OT)</li>
    <li><strong>DMZ:</strong> เขตกันชนสำหรับบริการสาธารณะ (Web, Mail, DNS) แยกออกจากเครือข่ายภายใน ห้ามวางฐานข้อมูลลับหรือ Active Directory ไว้ใน DMZ</li>
    <li><strong>Micro-Segmentation:</strong> ควบคุมทราฟฟิกแนวราบ (East-West) ระดับเวิร์กโหลดด้วย SDN, Host Firewall หรือ NGFW แม้ในซับเน็ตเดียวกัน (เช่น ห้าม Web Tier ติดต่อ DB ตรง)</li>
    <li><strong>Blast Radius vs. Lateral Movement:</strong> Blast Radius คือขอบเขตผลกระทบที่อาจเกิด (แยกจาก Confirmed Compromise) ส่วน Lateral Movement คือการที่ผู้โจมตีเคลื่อนที่ขยายการควบคุมไปยังระบบอื่น</li>
    <li><strong>Defense in Depth:</strong> วางมาตรการหลายกลุ่มเสริมกันเพื่อลด Single Point of Failure โดยตระหนักถึงจุดพึ่งพาร่วมและความเสี่ยงตกค้าง (ไม่รับประกันความปลอดภัย 100%)</li>
    <li><strong>Zero Trust Architecture (NIST SP 800-207):</strong> ยกเลิก Implicit Trust จากตำแหน่งเครือข่าย ประเมินสิทธิ์รายทรัพยากรจาก Identity, Device Posture และบริบทผ่าน PDP/PEP และประเมินซ้ำเมื่อบริบทเปลี่ยน</li>
  </ul>
</div>

<div class="d4r-summary-group">
  <div class="d4r-summary-head d4r-sum-purple">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H7a4.5 4.5 0 0 1-.4-8.98A6 6 0 0 1 18.2 9.4 4 4 0 0 1 17.5 19Z"/></svg>
    <h4>Cloud Security — Objective 4.3</h4>
  </div>
  <ul class="d4r-summary-list">
    <li><strong>Service Models (IaaS, PaaS, SaaS, FaaS):</strong> IaaS (ลูกค้าแพตช์ Guest OS เอง) · PaaS (CSP ดูแล Managed OS/Runtime ลูกค้าดูแล App Code/Data) · SaaS (CSP ดูแลแอป ลูกค้ายังดูแลข้อมูลและสิทธิ์แชร์) · FaaS (ลูกค้าดูแล Function Code, Dependencies, IAM Role, Triggers และ Data)</li>
    <li><strong>Shared Responsibility:</strong> Security OF the Cloud = CSP (ศูนย์ข้อมูล ฮาร์ดแวร์ Hypervisor) · Security IN the Cloud = Customer (ข้อมูล สิทธิ์ การตั้งค่า เวิร์กโหลด) โดยรายละเอียดปรับตามบริการและสัญญา</li>
    <li><strong>Deployment Models:</strong> Hybrid Cloud (Private + Public เชื่อมประสานกัน; On-Premises เดิมไม่ใช่ Private Cloud อัตโนมัติ) · Community Cloud (แชร์เฉพาะกลุ่มองค์กรที่มีข้อกำหนดหรือภารกิจร่วมกัน เช่น โรงพยาบาล) · Multi-Cloud (ใช้หลาย CSP เช่น AWS + Azure + GCP ช่วยลดพึ่งพารายเดียวแต่ไม่การันตีหมด Lock-in และเพิ่มความซับซ้อน)</li>
    <li><strong>AWS Security Group vs. Network ACL:</strong> Security Group ระดับ ENI/Instance แบบ Stateful (Allow-only, Return Traffic ของ flow ที่อนุญาตผ่านอัตโนมัติ) · Network ACL ระดับ Subnet แบบ Stateless (Allow + Deny เรียงตาม Rule Number และต้องเปิดกฎ Outbound Ephemeral Ports แยก)</li>
  </ul>
</div>

</section>
