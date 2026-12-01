# ISC2 CC — Domain 4: Networking and Cloud Security Concepts — Version 2 Supplement
30 original scenario-based questions | EN + TH | Exam Outline effective September 1, 2026
ข้อสอบจำลองเสริม ไม่ใช่ข้อสอบจริง ISC2; ระดับความยากเป็นการประมาณ; ซ่อนเฉลยก่อนส่งคำตอบ
Reference: https://www.isc2.org/certifications/cc/cc-certification-exam-outline

## D4-V2-101

- Topic: VPN
- Difficulty: Easy–Medium

**Question EN:** A remote employee connects through hotel Wi-Fi to an internal payroll application. Which control protects traffic across the untrusted network?

**Question TH:** พนักงานใช้ Wi-Fi โรงแรมเพื่อเข้าแอปเงินเดือนภายใน มาตรการใดป้องกันข้อมูลระหว่างเดินทางผ่านเครือข่ายที่ไม่น่าเชื่อถือ?

**Options:**

- A. Use an authenticated encrypted VPN
  - TH: ใช้ VPN ที่ยืนยันตัวตนและเข้ารหัส
- B. Use a DNS cache
  - TH: ใช้แคช DNS
- C. Use a private IP address only
  - TH: ใช้ IP ส่วนตัวเท่านั้น
- D. Use a hidden Wi-Fi SSID
  - TH: ซ่อน SSID

**Correct Answer:** A

**Explanation TH:** A. ถูก — สร้างช่องทางสื่อสารที่ได้รับการป้องกัน; B. ผิด — ช่วยค้นหาชื่อ ไม่ได้เข้ารหัสช่องทาง; C. ผิด — IP ส่วนตัวไม่เข้ารหัสข้อมูล; D. ผิด — ไม่ได้ป้องกันข้อมูลระหว่างทาง

**Keywords:** VPN; Use an authenticated encrypted VPN (ใช้ VPN ที่ยืนยันตัวตนและเข้ารหัส)

**Memory Tip:** VPN = protected tunnel — สร้างช่องทางสื่อสารที่ได้รับการป้องกัน

---

## D4-V2-102

- Topic: VPN
- Difficulty: Easy–Medium

**Question EN:** Two branch offices need continuous private communication over the internet. Employees should not have to start individual tunnels. Which design fits best?

**Question TH:** สำนักงานสองสาขาต้องสื่อสารผ่านอินเทอร์เน็ตอย่างต่อเนื่องโดยพนักงานไม่ต้องเปิด Tunnel เอง ควรออกแบบอย่างไร?

**Options:**

- A. Remote-access VPN per employee
  - TH: VPN รายพนักงาน
- B. Separate VLANs at each office
  - TH: แยก VLAN แต่ละสาขา
- C. Site-to-site VPN between gateways
  - TH: VPN ระหว่าง Gateway ของสองสาขา
- D. Public HTTPS portal only
  - TH: เว็บ HTTPS สาธารณะเท่านั้น

**Correct Answer:** C

**Explanation TH:** A. ผิด — ต้องจัดการการเชื่อมต่อรายบุคคล; B. ผิด — ไม่สร้างช่องทางระหว่างสาขา; C. ถูก — เชื่อมเครือข่ายทั้งสองผ่าน Gateway; D. ผิด — จำกัดอยู่ที่บริการเว็บ ไม่เชื่อมสองเครือข่าย

**Keywords:** VPN; Site-to-site VPN between gateways (VPN ระหว่าง Gateway ของสองสาขา)

**Memory Tip:** Site-to-site = network to network — เชื่อมเครือข่ายทั้งสองผ่าน Gateway

---

## D4-V2-103

- Topic: VPN
- Difficulty: Medium

**Question EN:** A VPN user can connect successfully but cannot reach an approved internal server. Other VPN users can reach it. What should be checked first?

**Question TH:** ผู้ใช้ VPN เชื่อมต่อสำเร็จแต่เข้าเซิร์ฟเวอร์ภายในที่ได้รับอนุญาตไม่ได้ ขณะที่คนอื่นเข้าได้ ควรตรวจอะไรเป็นอันดับแรก?

**Options:**

- A. Allow all VPN users unrestricted access
  - TH: ให้ผู้ใช้ VPN ทุกคนเข้าถึงได้ทั้งหมด
- B. The user's VPN access policy and routes
  - TH: นโยบายสิทธิ์ VPN และเส้นทางของผู้ใช้
- C. Restart the internal server
  - TH: รีสตาร์ตเซิร์ฟเวอร์ภายใน
- D. Replace the VPN encryption algorithm
  - TH: เปลี่ยนอัลกอริทึมเข้ารหัส VPN

**Correct Answer:** B

**Explanation TH:** A. ผิด — ขัดหลักสิทธิ์ขั้นต่ำ; B. ถูก — ตรวจข้อจำกัดเฉพาะผู้ใช้หลังเชื่อมต่อ; C. ผิด — คนอื่นยังเข้าได้; D. ผิด — ช่องทางเชื่อมต่อสำเร็จแล้ว

**Keywords:** VPN; The user's VPN access policy and routes (นโยบายสิทธิ์ VPN และเส้นทางของผู้ใช้)

**Memory Tip:** Tunnel up ≠ access granted — ตรวจข้อจำกัดเฉพาะผู้ใช้หลังเชื่อมต่อ

---

## D4-V2-104

- Topic: VPN
- Difficulty: Medium

**Question EN:** A company requires all remote internet traffic to pass through its corporate security gateway. Which VPN configuration meets this requirement?

**Question TH:** บริษัทกำหนดให้ทราฟฟิกอินเทอร์เน็ตของผู้ใช้ทางไกลทั้งหมดผ่าน Gateway รักษาความปลอดภัยองค์กร ควรตั้งค่า VPN แบบใด?

**Options:**

- A. Full tunnel
  - TH: ส่งทราฟฟิกทั้งหมดผ่าน Tunnel
- B. Site-to-site tunnel for branches only
  - TH: Tunnel ระหว่างสาขาเท่านั้น
- C. Split tunnel
  - TH: แยกเส้นทางทราฟฟิก
- D. Application proxy for payroll only
  - TH: Proxy เฉพาะแอปเงินเดือน

**Correct Answer:** A

**Explanation TH:** A. ถูก — ตรงข้อกำหนดการตรวจทราฟฟิกทั้งหมด; B. ผิด — ไม่ครอบคลุมเครื่องผู้ใช้ทางไกล; C. ผิด — บางทราฟฟิกออกอินเทอร์เน็ตโดยตรง; D. ผิด — ไม่ครอบคลุมทราฟฟิกทั้งหมด

**Keywords:** VPN; Full tunnel (ส่งทราฟฟิกทั้งหมดผ่าน Tunnel)

**Memory Tip:** Full tunnel = all traffic — ตรงข้อกำหนดการตรวจทราฟฟิกทั้งหมด

---

## D4-V2-105

- Topic: VPN
- Difficulty: Medium+

**Question EN:** An IPsec tunnel encrypts traffic between two office gateways. A device on the destination LAN captures readable application data. What is the best conclusion?

**Question TH:** IPsec เข้ารหัสระหว่าง Gateway สองสำนักงาน แต่อุปกรณ์ใน LAN ปลายทางอ่านข้อมูลแอปได้ ควรสรุปอย่างไร?

**Options:**

- A. Treat all LAN traffic as encrypted
  - TH: ถือว่าทราฟฟิก LAN ทั้งหมดเข้ารหัส
- B. Use application-level encryption if end-to-end confidentiality is required
  - TH: ใช้การเข้ารหัสระดับแอปหากต้องการความลับตลอดเส้นทาง
- C. Increase IPsec key length only
  - TH: เพิ่มความยาวกุญแจ IPsec เท่านั้น
- D. Switch to a different private IP range
  - TH: เปลี่ยนช่วง IP ส่วนตัว

**Correct Answer:** B

**Explanation TH:** A. ผิด — ขัดกับขอบเขต Tunnel; B. ถูก — การป้องกันของ Tunnel สิ้นสุดที่ Gateway; C. ผิด — ไม่ขยายขอบเขตการเข้ารหัส; D. ผิด — ไม่ป้องกันข้อมูลที่ถอดรหัสแล้ว

**Keywords:** VPN; Use application-level encryption if end-to-end confidentiality is required (ใช้การเข้ารหัสระดับแอปหากต้องการความลับตลอดเส้นทาง)

**Memory Tip:** Tunnel endpoints define protection — การป้องกันของ Tunnel สิ้นสุดที่ Gateway

---

## D4-V2-106

- Topic: IoT
- Difficulty: Easy–Medium

**Question EN:** A smart camera needs to send video to one recorder but has no business need to contact employee laptops. Which design best reduces risk?

**Question TH:** กล้องอัจฉริยะต้องส่งวิดีโอไปเครื่องบันทึกหนึ่งเครื่อง แต่ไม่ต้องติดต่อแล็ปท็อปพนักงาน ควรออกแบบอย่างไร?

**Options:**

- A. Place cameras and laptops in one unrestricted VLAN
  - TH: วางกล้องและแล็ปท็อปใน VLAN เดียวที่ไม่จำกัด
- B. Isolate cameras and allow only required flows
  - TH: แยกกล้องและอนุญาตเฉพาะการสื่อสารที่จำเป็น
- C. Give cameras public IP addresses
  - TH: ให้กล้องใช้ Public IP
- D. Encrypt video but allow all network paths
  - TH: เข้ารหัสวิดีโอแต่เปิดทุกเส้นทาง

**Correct Answer:** B

**Explanation TH:** A. ผิด — เพิ่มโอกาสเคลื่อนที่ภายใน; B. ถูก — ลดเส้นทางโจมตีโดยยังทำงานได้; C. ผิด — ไม่จำเป็นต่อการส่งวิดีโอภายใน; D. ผิด — ความลับไม่เท่ากับการจำกัดการเข้าถึง

**Keywords:** IoT; Isolate cameras and allow only required flows (แยกกล้องและอนุญาตเฉพาะการสื่อสารที่จำเป็น)

**Memory Tip:** IoT = isolate required flows — ลดเส้นทางโจมตีโดยยังทำงานได้

---

## D4-V2-107

- Topic: IoT
- Difficulty: Medium

**Question EN:** A building sensor still uses the vendor's default password. Its network is isolated. What should the team do next?

**Question TH:** เซนเซอร์อาคารยังใช้รหัสผ่านเริ่มต้นจากผู้ผลิต แม้แยกเครือข่ายแล้ว ควรทำอะไรต่อ?

**Options:**

- A. Remove isolation after changing the IP
  - TH: ยกเลิกการแยกหลังเปลี่ยน IP
- B. Keep the password because the VLAN is separate
  - TH: คงรหัสผ่านเพราะ VLAN แยกแล้ว
- C. Increase log retention only
  - TH: เพิ่มระยะเวลาเก็บ Log เท่านั้น
- D. Change default credentials and keep isolation
  - TH: เปลี่ยนข้อมูลยืนยันตัวตนเริ่มต้นและคงการแยกเครือข่าย

**Correct Answer:** D

**Explanation TH:** A. ผิด — IP ไม่ทดแทนการควบคุมสิทธิ์; B. ผิด — ยังมีความเสี่ยงจากอุปกรณ์ในโซน; C. ผิด — ช่วยตรวจสอบแต่ไม่แก้รหัสผ่าน; D. ถูก — ลดความเสี่ยงจากรหัสผ่านที่คาดเดาได้

**Keywords:** IoT; Change default credentials and keep isolation (เปลี่ยนข้อมูลยืนยันตัวตนเริ่มต้นและคงการแยกเครือข่าย)

**Memory Tip:** Default credentials = change — ลดความเสี่ยงจากรหัสผ่านที่คาดเดาได้

---

## D4-V2-108

- Topic: IoT
- Difficulty: Medium

**Question EN:** A sensor cannot support the organization's endpoint agent. What is the best way to reduce its network exposure?

**Question TH:** เซนเซอร์ไม่รองรับ Endpoint Agent ขององค์กร วิธีลดความเสี่ยงด้านเครือข่ายที่ดีที่สุดคืออะไร?

**Options:**

- A. Install the unsupported agent anyway
  - TH: ติดตั้ง Agent ที่ไม่รองรับ
- B. Allow any device with the same vendor name
  - TH: อนุญาตทุกอุปกรณ์ที่มีชื่อผู้ผลิตเดียวกัน
- C. Restrict its network connections and monitor them
  - TH: จำกัดและตรวจสอบการเชื่อมต่อของเซนเซอร์
- D. Exempt its entire segment from monitoring
  - TH: ยกเว้นการตรวจสอบทั้ง Segment

**Correct Answer:** C

**Explanation TH:** A. ผิด — อาจกระทบการทำงาน; B. ผิด — ชื่อผู้ผลิตไม่ยืนยันความน่าเชื่อถือ; C. ถูก — เป็นมาตรการชดเชยที่ทำได้; D. ผิด — ลดการมองเห็นภัย

**Keywords:** IoT; Restrict its network connections and monitor them (จำกัดและตรวจสอบการเชื่อมต่อของเซนเซอร์)

**Memory Tip:** Compensating control = alternative protection — เป็นมาตรการชดเชยที่ทำได้

---

## D4-V2-109

- Topic: IoT
- Difficulty: Medium

**Question EN:** An IoT vendor ends security updates for a device that remains necessary for now. Which plan best handles the risk?

**Question TH:** ผู้ผลิต IoT หยุดอัปเดตความปลอดภัยของอุปกรณ์ที่ยังจำเป็นต้องใช้ ควรวางแผนอย่างไร?

**Options:**

- A. Treat the last update as permanent protection
  - TH: ถือว่าอัปเดตครั้งสุดท้ายป้องกันได้ตลอด
- B. Limit connectivity and plan replacement
  - TH: จำกัดการเชื่อมต่อและวางแผนเปลี่ยน
- C. Move the device to a public network
  - TH: ย้ายไปเครือข่ายสาธารณะ
- D. Disable alerts for the device
  - TH: ปิดการแจ้งเตือนของอุปกรณ์

**Correct Answer:** B

**Explanation TH:** A. ผิด — ช่องโหว่ใหม่ยังเกิดได้; B. ถูก — ลดความเสี่ยงระหว่างรอแก้ถาวร; C. ผิด — เพิ่มการเปิดเผย; D. ผิด — สูญเสียการตรวจจับ

**Keywords:** IoT; Limit connectivity and plan replacement (จำกัดการเชื่อมต่อและวางแผนเปลี่ยน)

**Memory Tip:** End of support = replacement plan — ลดความเสี่ยงระหว่างรอแก้ถาวร

---

## D4-V2-110

- Topic: ICS
- Difficulty: Medium

**Question EN:** A vendor needs occasional remote access to a factory controller. Which approach best limits exposure while allowing maintenance?

**Question TH:** ผู้ผลิตต้องเข้าถึงอุปกรณ์ควบคุมโรงงานจากระยะไกลเป็นครั้งคราว วิธีใดจำกัดความเสี่ยงและยังซ่อมบำรุงได้?

**Options:**

- A. Shared employee account for the vendor
  - TH: ใช้บัญชีพนักงานร่วมกับผู้ผลิต
- B. Approved time-limited access through a monitored gateway
  - TH: สิทธิ์ที่อนุมัติและจำกัดเวลาผ่าน Gateway ที่ตรวจสอบได้
- C. Direct public access with a password
  - TH: เปิดเข้าจากสาธารณะโดยใช้รหัสผ่าน
- D. Permanent unrestricted vendor VPN access
  - TH: VPN ผู้ผลิตแบบถาวรไม่จำกัด

**Correct Answer:** B

**Explanation TH:** A. ผิด — ลดความรับผิดชอบรายบุคคล; B. ถูก — จำกัดเวลาและเส้นทางตามงาน; C. ผิด — เปิดเผยอุปกรณ์โดยตรง; D. ผิด — สิทธิ์กว้างเกินจำเป็น

**Keywords:** ICS; Approved time-limited access through a monitored gateway (สิทธิ์ที่อนุมัติและจำกัดเวลาผ่าน Gateway ที่ตรวจสอบได้)

**Memory Tip:** Vendor access = limited and monitored — จำกัดเวลาและเส้นทางตามงาน

---

## D4-V2-111

- Topic: Firewall
- Difficulty: Medium

**Question EN:** A firewall allows HTTPS to a web server. The team wants to block a specific unsafe HTTP request while allowing normal requests. Which control is best suited?

**Question TH:** Firewall อนุญาต HTTPS ไปเว็บเซิร์ฟเวอร์ ทีมต้องการบล็อก HTTP Request ที่ไม่ปลอดภัยเฉพาะแบบและให้คำขอปกติผ่าน ควรใช้อะไร?

**Options:**

- A. A rule blocking all TCP 443 traffic
  - TH: กฎบล็อก TCP 443 ทั้งหมด
- B. A web application firewall with appropriate inspection
  - TH: WAF ที่ตรวจสอบคำขอได้อย่างเหมาะสม
- C. A VLAN for DNS servers
  - TH: VLAN สำหรับ DNS
- D. A rule allowing only TCP 443
  - TH: กฎอนุญาต TCP 443 เท่านั้น

**Correct Answer:** B

**Explanation TH:** A. ผิด — ทำให้คำขอปกติใช้ไม่ได้; B. ถูก — ตรวจเนื้อหาระดับแอปเมื่อเข้าถึงข้อมูลที่ถอดรหัสได้; C. ผิด — ไม่ตรวจคำขอเว็บ; D. ผิด — ไม่แยกชนิดคำขอ

**Keywords:** Firewall; A web application firewall with appropriate inspection (WAF ที่ตรวจสอบคำขอได้อย่างเหมาะสม)

**Memory Tip:** WAF = web request inspection — ตรวจเนื้อหาระดับแอปเมื่อเข้าถึงข้อมูลที่ถอดรหัสได้

---

## D4-V2-112

- Topic: Firewall
- Difficulty: Medium+

**Question EN:** A broad allow rule is evaluated before a specific deny rule in a first-match firewall. Restricted traffic still passes. What should change?

**Question TH:** Firewall แบบใช้กฎแรกที่ตรงกันมีกฎ Allow กว้างอยู่ก่อน Deny เฉพาะ ทำให้ทราฟฟิกต้องห้ามผ่าน ควรแก้อะไร?

**Options:**

- A. Change the server IP without updating rules
  - TH: เปลี่ยน IP เซิร์ฟเวอร์โดยไม่แก้กฎ
- B. Enable logging on the broad allow only
  - TH: เปิด Log เฉพาะ Allow
- C. Place the specific deny before the broad allow and test
  - TH: ย้าย Deny เฉพาะไว้ก่อน Allow กว้างและทดสอบ
- D. Add another deny below the allow
  - TH: เพิ่ม Deny ใต้ Allow

**Correct Answer:** C

**Explanation TH:** A. ผิด — ไม่แก้ลำดับและอาจทำให้บริการเสีย; B. ผิด — เห็นเหตุการณ์แต่ไม่เปลี่ยนผล; C. ถูก — กฎแรกที่ตรงกันจะบล็อกทราฟฟิก; D. ผิด — ยังถูก Allow จับก่อน

**Keywords:** Firewall; Place the specific deny before the broad allow and test (ย้าย Deny เฉพาะไว้ก่อน Allow กว้างและทดสอบ)

**Memory Tip:** First match = rule order matters — กฎแรกที่ตรงกันจะบล็อกทราฟฟิก

---

## D4-V2-113

- Topic: Firewall
- Difficulty: Medium

**Question EN:** A port-based firewall permits TCP 443. An unauthorized application also uses that port. What is the best improvement?

**Question TH:** Firewall แบบอิง Port อนุญาต TCP 443 แต่แอปที่ไม่ได้รับอนุญาตใช้ Port เดียวกัน ควรปรับปรุงอย่างไร?

**Options:**

- A. Assume port 443 identifies the approved app
  - TH: ถือว่า Port 443 ระบุแอปที่อนุมัติ
- B. Use application-aware policy where supported
  - TH: ใช้นโยบายที่แยกแอปได้เมื่อรองรับ
- C. Change only the DNS resolver
  - TH: เปลี่ยน DNS Resolver เท่านั้น
- D. Allow all encrypted traffic
  - TH: อนุญาตทราฟฟิกเข้ารหัสทั้งหมด

**Correct Answer:** B

**Explanation TH:** A. ผิด — หลายแอปใช้ Port เดียวกันได้; B. ถูก — แยกแอปที่ใช้ Port เดียวกันได้ตามความสามารถ; C. ผิด — ไม่บังคับใช้นโยบายแอป; D. ผิด — การเข้ารหัสไม่ได้หมายถึงได้รับอนุญาต

**Keywords:** Firewall; Use application-aware policy where supported (ใช้นโยบายที่แยกแอปได้เมื่อรองรับ)

**Memory Tip:** Port ≠ application identity — แยกแอปที่ใช้ Port เดียวกันได้ตามความสามารถ

---

## D4-V2-114

- Topic: Wireless
- Difficulty: Medium

**Question EN:** Employees use a shared Wi-Fi password. A former contractor knows it. Which change best supports individual revocation?

**Question TH:** พนักงานใช้รหัส Wi-Fi ร่วมกัน ผู้รับเหมาเก่ายังรู้รหัส วิธีใดรองรับการยกเลิกสิทธิ์เป็นรายบุคคลดีที่สุด?

**Options:**

- A. Enterprise Wi-Fi with individual authentication
  - TH: Wi-Fi Enterprise ที่ยืนยันตัวตนรายบุคคล
- B. Change the radio channel
  - TH: เปลี่ยนช่องสัญญาณ
- C. Use a longer shared password permanently
  - TH: ใช้รหัสร่วมที่ยาวขึ้นถาวร
- D. Hide the network name
  - TH: ซ่อนชื่อเครือข่าย

**Correct Answer:** A

**Explanation TH:** A. ถูก — ยกเลิกบัญชีเฉพาะคนได้; B. ผิด — ไม่ควบคุมตัวตน; C. ผิด — ยังยกเลิกเฉพาะคนไม่ได้; D. ผิด — ไม่ยกเลิกรหัสเดิม

**Keywords:** Wireless; Enterprise Wi-Fi with individual authentication (Wi-Fi Enterprise ที่ยืนยันตัวตนรายบุคคล)

**Memory Tip:** Enterprise Wi-Fi = individual identity — ยกเลิกบัญชีเฉพาะคนได้

---

## D4-V2-115

- Topic: Wireless
- Difficulty: Medium

**Question EN:** A guest Wi-Fi network uses strong encryption but guests can reach internal printers and file servers. What should change?

**Question TH:** Wi-Fi แขกเข้ารหัสอย่างแข็งแรง แต่แขกเข้าถึงเครื่องพิมพ์และไฟล์เซิร์ฟเวอร์ภายในได้ ควรแก้อะไร?

**Options:**

- A. Hide the guest SSID
  - TH: ซ่อน SSID แขก
- B. Increase Wi-Fi encryption strength only
  - TH: เพิ่มความแข็งแรงการเข้ารหัสเท่านั้น
- C. Increase access point signal strength
  - TH: เพิ่มกำลังสัญญาณ AP
- D. Enforce guest network isolation with firewall rules
  - TH: แยกเครือข่ายแขกและบังคับใช้กฎ Firewall

**Correct Answer:** D

**Explanation TH:** A. ผิด — ไม่ปิดเส้นทางภายใน; B. ผิด — ไม่แก้สิทธิ์เข้าถึง; C. ผิด — ไม่จำกัดการเข้าถึง; D. ถูก — จำกัดเส้นทางไปทรัพยากรภายใน

**Keywords:** Wireless; Enforce guest network isolation with firewall rules (แยกเครือข่ายแขกและบังคับใช้กฎ Firewall)

**Memory Tip:** Encryption ≠ segmentation — จำกัดเส้นทางไปทรัพยากรภายใน

---

## D4-V2-116

- Topic: Wireless
- Difficulty: Medium

**Question EN:** A laptop sees a Wi-Fi network with the corporate SSID but an unexpected authentication certificate. What should the user do?

**Question TH:** แล็ปท็อปพบ Wi-Fi ชื่อเดียวกับองค์กรแต่ Certificate ยืนยันตัวตนไม่ตรงที่คาด ควรทำอย่างไร?

**Options:**

- A. Accept because the SSID matches
  - TH: ยอมรับเพราะ SSID ตรง
- B. Accept if signal is stronger
  - TH: ยอมรับถ้าสัญญาณแรงกว่า
- C. Disable certificate validation
  - TH: ปิดการตรวจสอบ Certificate
- D. Reject the connection and verify with IT
  - TH: ปฏิเสธการเชื่อมต่อและตรวจสอบกับ IT

**Correct Answer:** D

**Explanation TH:** A. ผิด — เครือข่ายปลอมอาจใช้ชื่อเดียวกัน; B. ผิด — ความแรงไม่ยืนยันตัวตน; C. ผิด — ลดการป้องกันการปลอมตัว; D. ถูก — ชื่อเครือข่ายอย่างเดียวไม่ยืนยันตัวตน

**Keywords:** Wireless; Reject the connection and verify with IT (ปฏิเสธการเชื่อมต่อและตรวจสอบกับ IT)

**Memory Tip:** Verify authentication certificate — ชื่อเครือข่ายอย่างเดียวไม่ยืนยันตัวตน

---

## D4-V2-117

- Topic: Wireless
- Difficulty: Easy–Medium

**Question EN:** A Bluetooth headset is no longer being paired but remains discoverable. What is the best simple precaution?

**Question TH:** หูฟัง Bluetooth ไม่ได้จับคู่ใหม่แต่ยังเปิดให้ค้นพบ ควรป้องกันอย่างไร?

**Options:**

- A. Disable discoverability when not needed
  - TH: ปิดการค้นพบเมื่อไม่จำเป็น
- B. Keep pairing mode enabled for convenience
  - TH: เปิดโหมดจับคู่ไว้เพื่อความสะดวก
- C. Increase Bluetooth transmit power
  - TH: เพิ่มกำลังส่ง Bluetooth
- D. Delete the Wi-Fi profile
  - TH: ลบโปรไฟล์ Wi-Fi

**Correct Answer:** A

**Explanation TH:** A. ถูก — ลดการเปิดเผยต่อการค้นหาและการจับคู่ที่ไม่ต้องการ; B. ผิด — เพิ่มโอกาสคำขอจับคู่ที่ไม่ต้องการ; C. ผิด — เพิ่มระยะเปิดเผย; D. ผิด — เป็นเทคโนโลยีคนละส่วน

**Keywords:** Wireless; Disable discoverability when not needed (ปิดการค้นพบเมื่อไม่จำเป็น)

**Memory Tip:** Discoverable only when needed — ลดการเปิดเผยต่อการค้นหาและการจับคู่ที่ไม่ต้องการ

---

## D4-V2-118

- Topic: Architecture
- Difficulty: Medium

**Question EN:** A development VLAN and production VLAN exist, but routing permits all traffic between them. What is the best next step?

**Question TH:** มี VLAN พัฒนาและ Production แต่ Routing อนุญาตทุกทราฟฟิกระหว่างกัน ควรทำอะไรต่อ?

**Options:**

- A. Encrypt backups only
  - TH: เข้ารหัส Backup เท่านั้น
- B. Use more VLAN IDs without filtering
  - TH: เพิ่ม VLAN ID โดยไม่กรอง
- C. Rename the VLANs
  - TH: เปลี่ยนชื่อ VLAN
- D. Enforce required inter-zone flows with access rules
  - TH: บังคับใช้กฎเฉพาะการสื่อสารที่จำเป็นระหว่างโซน

**Correct Answer:** D

**Explanation TH:** A. ผิด — ไม่จำกัดการสื่อสารระหว่างโซน; B. ผิด — ยังมีเส้นทางที่เปิดกว้าง; C. ผิด — ไม่เปลี่ยนสิทธิ์; D. ถูก — ทำให้การแยกมีผลด้านความปลอดภัย

**Keywords:** Architecture; Enforce required inter-zone flows with access rules (บังคับใช้กฎเฉพาะการสื่อสารที่จำเป็นระหว่างโซน)

**Memory Tip:** Segmentation needs enforcement — ทำให้การแยกมีผลด้านความปลอดภัย

---

## D4-V2-119

- Topic: Architecture
- Difficulty: Medium

**Question EN:** A firewall zone contains public web servers. One server needs HTTPS access to an internal API. Which rule is most appropriate?

**Question TH:** โซน Firewall มีเว็บสาธารณะ เครื่องหนึ่งต้องเข้า API ภายในผ่าน HTTPS กฎใดเหมาะสมที่สุด?

**Options:**

- A. Permit all ports from the web server to the API
  - TH: อนุญาตทุก Port จากเว็บไป API
- B. Permit the entire public zone to the internal network
  - TH: อนุญาตทั้งโซนสาธารณะเข้าเครือข่ายภายใน
- C. Permit the specific web server to the API on the required port
  - TH: อนุญาตเว็บเซิร์ฟเวอร์เฉพาะเครื่องไป API บน Port ที่จำเป็น
- D. Block the web server from every internal resource
  - TH: บล็อกทุกทรัพยากรภายใน

**Correct Answer:** C

**Explanation TH:** A. ผิด — เปิดบริการเกินจำเป็น; B. ผิด — เปิดเส้นทางเกินจำเป็น; C. ถูก — จำกัดต้นทางปลายทางและบริการ; D. ผิด — ทำให้งานที่อนุมัติใช้ไม่ได้

**Keywords:** Architecture; Permit the specific web server to the API on the required port (อนุญาตเว็บเซิร์ฟเวอร์เฉพาะเครื่องไป API บน Port ที่จำเป็น)

**Memory Tip:** Specific source destination service — จำกัดต้นทางปลายทางและบริการ

---

## D4-V2-120

- Topic: Architecture
- Difficulty: Medium+

**Question EN:** A workload changes IP addresses during scaling. Static rules no longer identify it correctly. Which segmentation approach is best if supported?

**Question TH:** Workload เปลี่ยน IP เมื่อขยายระบบ กฎคงที่ระบุตัวตนไม่ถูกแล้ว ควรใช้การแบ่งส่วนแบบใดถ้ารองรับ?

**Options:**

- A. Use only the host's old IP address
  - TH: ใช้ IP เดิมของ Host เท่านั้น
- B. Allow the entire cloud address range
  - TH: อนุญาตช่วง IP ทั้ง Cloud
- C. Disable scaling to avoid all rule changes
  - TH: ปิด Scaling เพื่อไม่ต้องแก้กฎ
- D. Policy based on verified workload identity or labels
  - TH: นโยบายตามตัวตน Workload หรือ Label ที่ตรวจสอบได้

**Correct Answer:** D

**Explanation TH:** A. ผิด — กฎไม่ตรง Workload ปัจจุบัน; B. ผิด — กว้างเกินจำเป็น; C. ผิด — ลดความยืดหยุ่นโดยไม่จำเป็น; D. ถูก — นโยบายติดตาม Workload แม้ IP เปลี่ยน

**Keywords:** Architecture; Policy based on verified workload identity or labels (นโยบายตามตัวตน Workload หรือ Label ที่ตรวจสอบได้)

**Memory Tip:** Microsegmentation can follow workload identity — นโยบายติดตาม Workload แม้ IP เปลี่ยน

---

## D4-V2-121

- Topic: Zero Trust
- Difficulty: Medium

**Question EN:** A managed laptop is compliant, but its user requests a database outside their job role. What should a zero trust policy do?

**Question TH:** แล็ปท็อปผ่านเกณฑ์แต่ผู้ใช้ขอเข้าฐานข้อมูลนอกหน้าที่ นโยบาย Zero Trust ควรทำอย่างไร?

**Options:**

- A. Deny access unless the user has appropriate authorization
  - TH: ปฏิเสธหากผู้ใช้ไม่มีสิทธิ์ที่เหมาะสม
- B. Allow because the request is internal
  - TH: อนุญาตเพราะคำขอมาจากภายใน
- C. Allow because the device is compliant
  - TH: อนุญาตเพราะอุปกรณ์ผ่านเกณฑ์
- D. Grant a permanent exception
  - TH: ให้ข้อยกเว้นถาวร

**Correct Answer:** A

**Explanation TH:** A. ถูก — สถานะอุปกรณ์ไม่แทนสิทธิ์ผู้ใช้; B. ผิด — ตำแหน่งไม่สร้างความไว้วางใจโดยอัตโนมัติ; C. ผิด — ไม่ตรวจสิทธิ์ทรัพยากร; D. ผิด — ขัดหลักสิทธิ์ขั้นต่ำ

**Keywords:** Zero Trust; Deny access unless the user has appropriate authorization (ปฏิเสธหากผู้ใช้ไม่มีสิทธิ์ที่เหมาะสม)

**Memory Tip:** Device trust ≠ user authorization — สถานะอุปกรณ์ไม่แทนสิทธิ์ผู้ใช้

---

## D4-V2-122

- Topic: Zero Trust
- Difficulty: Medium

**Question EN:** A user was approved to access a sensitive application this morning. Later the account shows a high-risk sign-in. What should happen?

**Question TH:** ผู้ใช้ได้รับอนุมัติเข้าแอปสำคัญตอนเช้า ต่อมาพบบัญชีมีการเข้าสู่ระบบที่เสี่ยงสูง ควรทำอย่างไร?

**Options:**

- A. Disable the firewall for that user
  - TH: ปิด Firewall สำหรับผู้ใช้
- B. Trust all sessions from the same account
  - TH: เชื่อถือทุก Session ของบัญชีเดียวกัน
- C. Reevaluate access and apply policy-based restrictions
  - TH: ประเมินสิทธิ์ใหม่และจำกัดตามนโยบาย
- D. Keep access until the next annual review
  - TH: คงสิทธิ์จนถึงการทบทวนประจำปี

**Correct Answer:** C

**Explanation TH:** A. ผิด — ลดการป้องกันโดยไม่แก้ความเสี่ยง; B. ผิด — บัญชีอาจถูกบุกรุก; C. ถูก — ตอบสนองต่อบริบทที่เปลี่ยนไป; D. ผิด — ไม่ตอบสนองต่อความเสี่ยงปัจจุบัน

**Keywords:** Zero Trust; Reevaluate access and apply policy-based restrictions (ประเมินสิทธิ์ใหม่และจำกัดตามนโยบาย)

**Memory Tip:** Continuous evaluation — ตอบสนองต่อบริบทที่เปลี่ยนไป

---

## D4-V2-123

- Topic: Defense in Depth
- Difficulty: Medium

**Question EN:** Endpoint protection misses a malicious connection. A network control blocks it. What does this demonstrate?

**Question TH:** Endpoint Protection ตรวจไม่พบการเชื่อมต่ออันตราย แต่การควบคุมเครือข่ายบล็อกได้ แสดงถึงอะไร?

**Options:**

- A. All controls should use identical detection logic
  - TH: ทุกการควบคุมควรใช้ตรรกะตรวจจับเหมือนกัน
- B. Network controls guarantee all threats are blocked
  - TH: การควบคุมเครือข่ายรับประกันว่าบล็อกทุกภัย
- C. Complementary layers can reduce the impact of one control failing
  - TH: การควบคุมหลายชั้นที่เสริมกันลดผลเมื่อชั้นหนึ่งล้มเหลว
- D. Endpoint protection is no longer necessary
  - TH: ไม่จำเป็นต้องมี Endpoint Protection

**Correct Answer:** C

**Explanation TH:** A. ผิด — อาจเกิดจุดบอดร่วม; B. ผิด — ไม่มีหลักฐานว่าครอบคลุมทุกภัย; C. ถูก — ตรงหลัก Defense in Depth; D. ผิด — ชั้นอื่นไม่ได้ครอบคลุมทุกภัย

**Keywords:** Defense in Depth; Complementary layers can reduce the impact of one control failing (การควบคุมหลายชั้นที่เสริมกันลดผลเมื่อชั้นหนึ่งล้มเหลว)

**Memory Tip:** Layers complement each other — ตรงหลัก Defense in Depth

---

## D4-V2-124

- Topic: AI monitoring
- Difficulty: Medium+

**Question EN:** An AI-based network detector flags a large transfer during an approved backup. What is the best response before declaring an incident?

**Question TH:** ระบบตรวจจับเครือข่ายด้วย AI แจ้งเตือนการส่งข้อมูลขนาดใหญ่ระหว่าง Backup ที่ได้รับอนุมัติ ควรทำอะไรก่อนประกาศ Incident?

**Options:**

- A. Check the alert against approved activity and other evidence
  - TH: ตรวจเทียบ Alert กับกิจกรรมที่อนุมัติและหลักฐานอื่น
- B. Disable all anomaly detection
  - TH: ปิดการตรวจจับความผิดปกติทั้งหมด
- C. Ignore every future backup alert
  - TH: ละเลย Alert Backup ทุกครั้งในอนาคต
- D. Declare a breach from the alert alone
  - TH: ประกาศข้อมูลรั่วจาก Alert เพียงอย่างเดียว

**Correct Answer:** A

**Explanation TH:** A. ถูก — ความผิดปกติไม่จำเป็นต้องเป็นการโจมตี; B. ผิด — สูญเสียความสามารถตรวจจับ; C. ผิด — อาจพลาดกิจกรรมอันตรายจริง; D. ผิด — ยังไม่ยืนยันเหตุ

**Keywords:** AI monitoring; Check the alert against approved activity and other evidence (ตรวจเทียบ Alert กับกิจกรรมที่อนุมัติและหลักฐานอื่น)

**Memory Tip:** Anomaly ≠ confirmed incident — ความผิดปกติไม่จำเป็นต้องเป็นการโจมตี

---

## D4-V2-125

- Topic: Cloud
- Difficulty: Easy–Medium

**Question EN:** A team can create cloud resources without provider staff, but capacity must be increased manually. Which characteristic is demonstrated by the creation process?

**Question TH:** ทีมสร้างทรัพยากร Cloud ได้เองโดยไม่ต้องให้เจ้าหน้าที่ผู้ให้บริการช่วย แต่ต้องเพิ่ม Capacity เอง กระบวนการสร้างแสดงคุณลักษณะใด?

**Options:**

- A. Measured service
  - TH: บริการที่วัดการใช้งาน
- B. Rapid elasticity
  - TH: ความยืดหยุ่นในการเพิ่มลดทรัพยากร
- C. Resource pooling
  - TH: การรวมทรัพยากร
- D. On-demand self-service
  - TH: บริการตนเองตามต้องการ

**Correct Answer:** D

**Explanation TH:** A. ผิด — ไม่ได้กล่าวถึงการวัด; B. ผิด — คำถามเน้นการสร้างด้วยตนเอง ไม่ใช่ความเร็วในการปรับขนาด; C. ผิด — ไม่ได้กล่าวถึงการจัดสรรร่วม; D. ถูก — ผู้ใช้จัดสรรทรัพยากรเองได้

**Keywords:** Cloud; On-demand self-service (บริการตนเองตามต้องการ)

**Memory Tip:** Self-service = no provider staff — ผู้ใช้จัดสรรทรัพยากรเองได้

---

## D4-V2-126

- Topic: Cloud
- Difficulty: Medium

**Question EN:** Several tenants use the same cloud hardware. Each tenant must be prevented from reading another tenant's data. Which combination best explains the design?

**Question TH:** หลาย Tenant ใช้ฮาร์ดแวร์ Cloud ร่วมกัน แต่ต้องไม่อ่านข้อมูลของกันและกัน แนวคิดใดอธิบายการออกแบบดีที่สุด?

**Options:**

- A. Measured service with billing alerts
  - TH: การวัดการใช้งานและแจ้งเตือนค่าใช้จ่าย
- B. Rapid elasticity without access checks
  - TH: ปรับขนาดอย่างรวดเร็วโดยไม่ตรวจสิทธิ์
- C. Resource pooling with tenant isolation
  - TH: การรวมทรัพยากรพร้อมแยก Tenant
- D. Broad network access with public accounts
  - TH: การเข้าถึงผ่านเครือข่ายและบัญชีสาธารณะ

**Correct Answer:** C

**Explanation TH:** A. ผิด — ไม่ป้องกันการอ่านข้าม Tenant; B. ผิด — ไม่ป้องกันการเข้าถึงข้าม Tenant; C. ถูก — ใช้ทรัพยากรร่วมแต่ต้องแบ่งขอบเขตสิทธิ์; D. ผิด — ไม่ให้การแยกข้อมูล

**Keywords:** Cloud; Resource pooling with tenant isolation (การรวมทรัพยากรพร้อมแยก Tenant)

**Memory Tip:** Pooling ≠ shared data access — ใช้ทรัพยากรร่วมแต่ต้องแบ่งขอบเขตสิทธิ์

---

## D4-V2-127

- Topic: Cloud
- Difficulty: Medium

**Question EN:** A SaaS customer discovers that former employees can still open shared documents. The provider operates the application normally. Who should first correct the tenant's sharing permissions?

**Question TH:** ลูกค้า SaaS พบอดีตพนักงานยังเปิดเอกสารที่แชร์ได้ ผู้ให้บริการดำเนินแอปตามปกติ ใครควรแก้สิทธิ์แชร์ของ Tenant ก่อน?

**Options:**

- A. The customer tenant administrator
  - TH: ผู้ดูแล Tenant ฝั่งลูกค้า
- B. The internet service provider
  - TH: ผู้ให้บริการอินเทอร์เน็ต
- C. The provider's hardware team
  - TH: ทีมฮาร์ดแวร์ผู้ให้บริการ
- D. The provider's hypervisor team
  - TH: ทีม Hypervisor ผู้ให้บริการ

**Correct Answer:** A

**Explanation TH:** A. ถูก — ลูกค้าจัดการบัญชีและสิทธิ์แชร์ที่ตนกำหนด; B. ผิด — ไม่ควบคุมสิทธิ์แอป; C. ผิด — ไม่ดูแลสิทธิ์แชร์ของลูกค้า; D. ผิด — อยู่คนละชั้นความรับผิดชอบ

**Keywords:** Cloud; The customer tenant administrator (ผู้ดูแล Tenant ฝั่งลูกค้า)

**Memory Tip:** SaaS customer still manages access — ลูกค้าจัดการบัญชีและสิทธิ์แชร์ที่ตนกำหนด

---

## D4-V2-128

- Topic: Cloud
- Difficulty: Medium

**Question EN:** An IaaS customer enables disk encryption but leaves a database port open to the internet. What should the team do?

**Question TH:** ลูกค้า IaaS เปิดการเข้ารหัสดิสก์แต่เปิด Port ฐานข้อมูลสู่อินเทอร์เน็ต ทีมควรทำอะไร?

**Options:**

- A. Ask the provider to replace physical disks
  - TH: ขอให้ผู้ให้บริการเปลี่ยนดิสก์จริง
- B. Restrict database network access to approved sources
  - TH: จำกัดการเข้าฐานข้อมูลผ่านเครือข่ายให้เฉพาะต้นทางที่อนุมัติ
- C. Rotate disk encryption keys only
  - TH: หมุนกุญแจดิสก์เท่านั้น
- D. Rely on encrypted storage to block connections
  - TH: พึ่งการเข้ารหัส Storage เพื่อบล็อกการเชื่อมต่อ

**Correct Answer:** B

**Explanation TH:** A. ผิด — ไม่แก้การตั้งค่าเครือข่ายลูกค้า; B. ถูก — แก้การเปิดเผยโดยตรง; C. ผิด — ไม่ปิด Port; D. ผิด — การเข้ารหัสขณะจัดเก็บไม่ใช่ Firewall

**Keywords:** Cloud; Restrict database network access to approved sources (จำกัดการเข้าฐานข้อมูลผ่านเครือข่ายให้เฉพาะต้นทางที่อนุมัติ)

**Memory Tip:** Encryption at rest ≠ network access — แก้การเปิดเผยโดยตรง

---

## D4-V2-129

- Topic: Cloud
- Difficulty: Medium

**Question EN:** A cloud provider manages a PaaS runtime. A customer configures the application to accept requests from any origin. What is the best response?

**Question TH:** ผู้ให้บริการดูแล PaaS Runtime แต่ลูกค้าตั้งค่าแอปให้รับ Request จากทุก Origin ควรทำอย่างไร?

**Options:**

- A. Review and restrict the customer-controlled application configuration
  - TH: ตรวจและจำกัดการตั้งค่าแอปที่ลูกค้าควบคุม
- B. Assume the managed runtime validates all application access
  - TH: ถือว่า Runtime ที่มีผู้ดูแลตรวจสิทธิ์แอปทั้งหมด
- C. Switch to IaaS without changing configuration
  - TH: ย้ายไป IaaS โดยไม่แก้ค่า
- D. Request a physical network upgrade
  - TH: ขออัปเกรดเครือข่ายกายภาพ

**Correct Answer:** A

**Explanation TH:** A. ถูก — แก้จุดที่ลูกค้ารับผิดชอบตามความต้องการจริง; B. ผิด — ผู้ให้บริการไม่ได้รับผิดชอบทุกการตั้งค่าแอป; C. ผิด — ปัญหาการตั้งค่ายังคงอยู่; D. ผิด — ไม่แก้ค่าของแอป

**Keywords:** Cloud; Review and restrict the customer-controlled application configuration (ตรวจและจำกัดการตั้งค่าแอปที่ลูกค้าควบคุม)

**Memory Tip:** Managed platform ≠ managed app policy — แก้จุดที่ลูกค้ารับผิดชอบตามความต้องการจริง

---

## D4-V2-130

- Topic: Cloud
- Difficulty: Medium+

**Question EN:** A cloud service agreement lists provider and customer security tasks. A new feature changes which settings the customer can control. What should the team do before launch?

**Question TH:** ข้อตกลง Cloud ระบุหน้าที่ผู้ให้บริการและลูกค้า ฟีเจอร์ใหม่เปลี่ยนการตั้งค่าที่ลูกค้าควบคุมได้ ควรทำอะไรก่อนเปิดใช้?

**Options:**

- A. Assign physical data center security to the customer
  - TH: ให้ลูกค้าดูแล Data Center กายภาพ
- B. Reuse the old responsibility list without review
  - TH: ใช้รายการหน้าที่เดิมโดยไม่ทบทวน
- C. Assign every security task to the provider
  - TH: ให้ผู้ให้บริการรับผิดชอบทุกอย่าง
- D. Review the responsibility boundary and assign control owners
  - TH: ทบทวนขอบเขตหน้าที่และกำหนดเจ้าของการควบคุม

**Correct Answer:** D

**Explanation TH:** A. ผิด — ไม่สอดคล้องบริการที่ผู้ให้บริการควบคุม; B. ผิด — อาจไม่ตรงบริการใหม่; C. ผิด — ไม่ตรงการแบ่งหน้าที่จริง; D. ถูก — ป้องกันช่องว่างความรับผิดชอบเมื่อบริการเปลี่ยน

**Keywords:** Cloud; Review the responsibility boundary and assign control owners (ทบทวนขอบเขตหน้าที่และกำหนดเจ้าของการควบคุม)

**Memory Tip:** Shared responsibility must be reviewed — ป้องกันช่องว่างความรับผิดชอบเมื่อบริการเปลี่ยน

---
