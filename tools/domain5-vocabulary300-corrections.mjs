// Targeted academic and bilingual quality refinements identified while auditing
// the 85 existing vocabulary entries reused by Domain 5 Vocabulary 300.
export const corrections = {
  'VOC-CC26-D1-020': {
    example_en: 'Verifying that the SHA-256 hash matches a trusted vendor-published digest confirms that the downloaded file was not altered in transit.',
    example_th: 'การตรวจสอบว่าค่าแฮช SHA-256 ตรงกับค่าอ้างอิงที่ผู้ผลิตเผยแพร่ผ่านช่องทางที่น่าเชื่อถือ ช่วยยืนยันว่าไฟล์ที่ดาวน์โหลดไม่ถูกดัดแปลงระหว่างการส่ง',
    exam_relevance: 'Used for integrity verification and password storage (typically with a unique salt). Key characteristic: one-way (irreversible), unlike two-way encryption; integrity checks rely on obtaining the reference hash from a trusted source.',
    exam_relevance_th: 'ใช้ตรวจสอบความถูกต้องสมบูรณ์ของข้อมูลและจัดเก็บรหัสผ่าน (นิยมใช้ร่วมกับ Salt) คุณสมบัติหลักคือเป็นทางเดียว (ย้อนกลับไม่ได้) ต่างจากการเข้ารหัสแบบสองทาง และการตรวจความสมบูรณ์ต้องเทียบกับค่าแฮชอ้างอิงจากแหล่งที่เชื่อถือได้'
  },
  'VOC-CC26-D1-022': {
    definition_en: 'A cryptographic value computed over a message or its hash digest using the signer\'s private key and verified with the signer\'s public key to support integrity, origin authentication, and non-repudiation.',
    explanation_th: 'กลไกทางวิทยาการรหัสลับที่ใช้กุญแจส่วนตัวของผู้ลงนามคำนวณลายมือชื่อจากข้อความหรือค่าแฮช และตรวจสอบด้วยกุญแจสาธารณะของผู้ลงนาม เพื่อสนับสนุนความถูกต้องครบถ้วน (Integrity) การยืนยันแหล่งที่มา (Origin Authentication) และ Non-repudiation โดยไม่ได้เข้ารหัสเนื้อหาเพื่อรักษาความลับโดยลำพัง',
    exam_relevance: 'Supports integrity, origin authentication, and non-repudiation—not confidentiality. Signing uses the signer\'s private key and verification uses the signer\'s public key; modern schemes (e.g., ECDSA, EdDSA, RSA-PSS) are signing algorithms rather than generic hash encryption.',
    exam_relevance_th: 'สนับสนุนความครบถ้วน การยืนยันแหล่งที่มา และ Non-repudiation แต่ไม่ได้ให้ความลับของเนื้อหาโดยอัตโนมัติ การลงนามใช้กุญแจส่วนตัวของผู้ส่งและตรวจด้วยกุญแจสาธารณะของผู้ส่ง ทั้งนี้มาตรฐานสมัยใหม่ (เช่น ECDSA, EdDSA, RSA-PSS) ใช้อัลกอริทึมลงนามโดยเฉพาะ ไม่ใช่การเข้ารหัสแฮชแบบทั่วไป'
  },
  'VOC-CC26-D1-034': {
    definition_en: 'The practice and organizational policy governing how long data must be stored for legal, operational, and regulatory reasons, and when it must be securely disposed of or sanitized unless subject to an active legal hold.',
    explanation_th: 'นโยบายและแนวปฏิบัติขององค์กรที่กำหนดระยะเวลาการเก็บรักษาข้อมูลให้สอดคล้องกับกฎหมายและงานปฏิบัติการ รวมถึงการกำจัดหรือทำลายอย่างปลอดภัยเมื่อครบกำหนด เว้นแต่มีคำสั่งระงับการลบ (Legal Hold) ที่มีผลอยู่'
  },
  'VOC-CC26-D1-082': {
    exam_relevance: 'Deployed when a primary control is infeasible due to technical or business constraints (e.g., isolating an unpatchable legacy device on a dedicated network segment with strict firewall rules). Reduces exposure without eliminating the underlying vulnerability.',
    exam_relevance_th: 'ใช้เมื่อติดตั้งมาตรการหลักไม่ได้จากข้อจำกัดทางเทคนิคหรือธุรกิจ (เช่น แยกอุปกรณ์รุ่นเก่าที่อัปเดตแพตช์ไม่ได้ไว้ในส่วนเครือข่ายเฉพาะพร้อมกฎไฟร์วอลล์เข้มงวด) ช่วยลดความเสี่ยงแต่ไม่ได้กำจัดช่องโหว่ต้นเหตุให้หมดไป'
  },
  'VOC-CC26-D1-108': {
    example_en: 'Following a structured patch management process—testing, deploying, and verifying updates—reduces exposure to known operating system vulnerabilities.',
    example_th: 'การดำเนินกระบวนการบริหารจัดการแพตช์อย่างเป็นระบบ ทั้งการทดสอบ ติดตั้ง และตรวจยืนยัน ช่วยลดความเสี่ยงจากช่องโหว่ที่ทราบแล้วของระบบปฏิบัติการ'
  },
  'VOC-CC26-D2-046': {
    definition_en: 'A structured, discussion-based incident response or disaster recovery exercise where stakeholders walk through a scenario to validate roles, communication, and decision-making without disrupting live systems.',
    explanation_th: 'การฝึกซ้อมแผนรับมือเหตุการณ์ (IRP) หรือแผนกู้คืนระบบ (DRP) แบบอภิปรายร่วมกันตามสถานการณ์สมมติ เพื่อตรวจบทบาท การประสานงาน และการตัดสินใจ โดยไม่รบกวนระบบใช้งานจริง แต่ไม่ได้ทดสอบการใช้เครื่องมือเชิงเทคนิคจริง',
    exam_relevance: 'Cost-effective and low-impact for validating roles, escalation, and decision chains in IR or DR plans; however, a tabletop exercise does not prove that technical tools or recovery procedures work in practice.',
    exam_relevance_th: 'ประหยัดและกระทบน้อย เหมาะสำหรับตรวจบทบาท การส่งต่อเหตุ และการตัดสินใจในแผน IR หรือ DR แต่การซ้อมบนโต๊ะไม่สามารถพิสูจน์ได้ว่าเครื่องมือหรือขั้นตอนกู้คืนเชิงเทคนิคทำงานได้จริง'
  },
  'VOC-CC26-D2-047': {
    definition_en: 'A hands-on incident response or disaster recovery exercise in which personnel execute response or recovery procedures in a realistic simulated environment without disrupting production operations.',
    explanation_th: 'การฝึกซ้อมแบบจำลองสถานการณ์จริงที่ให้บุคลากรลงมือปฏิบัติตามขั้นตอนตอบสนองเหตุการณ์หรือกู้คืนระบบในสภาพแวดล้อมจำลองที่แยกออกมา เพื่อตรวจทักษะและขั้นตอนโดยไม่กระทบระบบผลิตจริง'
  },
  'VOC-CC26-D2-056': {
    thai_meaning: 'ฟิชชิง (การหลอกลวงผ่านการสื่อสาร)',
    definition_en: 'A social engineering attack using deceptive electronic communications (such as email, messages, or spoofed websites) to trick recipients into disclosing credentials, sensitive data, or taking unsafe actions—often sent broadly, with targeted variants such as spear phishing and whaling.',
    explanation_th: 'การโจมตีแบบวิศวกรรมสังคมผ่านการสื่อสารอิเล็กทรอนิกส์ (เช่น อีเมล ข้อความ หรือเว็บปลอม) เพื่อหลอกให้เปิดเผยข้อมูลรับรอง ข้อมูลลับ หรือกระทำสิ่งที่ไม่ปลอดภัย มักส่งในวงกว้างและมีรูปแบบย่อยที่เจาะจงเป้าหมาย เช่น Spear Phishing และ Whaling'
  },
  'VOC-CC26-D3-205': {
    exam_relevance: 'Assess evidence reliability, integrity, and context before drawing conclusions; preserve relevant records under chain-of-custody or retention rules during investigations and incident response.',
    exam_relevance_th: 'ประเมินความน่าเชื่อถือ ความครบถ้วน และบริบทของหลักฐานก่อนสรุปผล และเก็บรักษาบันทึกที่เกี่ยวข้องตามขั้นตอนห่วงโซ่หลักฐานหรือนโยบายระหว่างการสืบสวนและตอบสนองเหตุการณ์'
  },
  'VOC-CC26-D4-205': {
    definition_en: 'An attack or threat (also a STRIDE category) aimed at exhausting bandwidth, system resources, or application state so legitimate users cannot access a service; when launched from many distributed sources, it is called Distributed Denial of Service (DDoS).',
    explanation_th: 'การโจมตีหรือประเภทภัยคุกคาม (รวมถึงในกรอบ STRIDE) ที่มุ่งทำให้ทรัพยากรเครือข่าย ระบบ หรือบริการไม่พร้อมใช้งานต่อผู้ใช้ที่ได้รับอนุญาต (กระทบ Availability) หากระดมยิงจากหลายแหล่งพร้อมกันเรียกว่า DDoS'
  },
  'VOC-CC26-D4-208': {
    explanation_th: 'การปลอมแปลงข้อมูลระบุตัวตนหรือแหล่งที่มา เช่น ปลอม IP Address, MAC Address, ข้อมูลตอบกลับ DNS, หมายเลขผู้โทร หรือผู้ส่งอีเมล เพื่อให้ระบบหรือผู้ใช้หลงเชื่อว่าเป็นแหล่งที่ได้รับอนุญาต (ตรงกับหมวด Spoofing ในกรอบ STRIDE)'
  }
};
