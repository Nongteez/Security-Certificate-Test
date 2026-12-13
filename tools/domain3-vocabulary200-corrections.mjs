// Focused bilingual corrections to existing entries; IDs and terms remain stable.
export const corrections={
'VOC-CC26-D1-121':{
 explanation_th:'Token อาจหมายถึงอุปกรณ์ยืนยันตัวตนหรือข้อมูลดิจิทัล เช่น โทเค็นเซสชัน ต้องดูบริบท โทเค็นยืนยันตัวตนบางชนิดแสดงการครอบครอง แต่โทเค็นเซสชันที่ได้รับหลังเข้าสู่ระบบไม่ใช่ปัจจัย MFA เพิ่มเติมโดยอัตโนมัติ',
 exam_relevance:'Distinguish an authentication token that proves possession from a session token issued after login. Merely holding a session token does not add a new MFA factor.',
 exam_relevance_th:'แยกโทเค็นที่ใช้แสดงการครอบครองในขั้นยืนยันตัวตนออกจากโทเค็นเซสชันหลังเข้าสู่ระบบ การมีโทเค็นเซสชันไม่ได้เพิ่มปัจจัย MFA อีกประเภทโดยอัตโนมัติ'
},
'VOC-CC26-D2-101':{
 definition_en:'Exam qualifiers that change answer selection: NOT, EXCEPT and INCORRECT ask for an exclusion or false statement; LEAST asks for the smallest degree under the stated criterion and may still describe a valid option.',
 explanation_th:'NOT, EXCEPT และ INCORRECT ให้หาข้อยกเว้นหรือข้อความที่ไม่ถูกต้อง ส่วน LEAST ให้เลือกสิ่งที่มีระดับน้อยที่สุดตามเกณฑ์ เช่น มีประสิทธิผลน้อยที่สุด ซึ่งตัวเลือกนั้นอาจยังเป็นมาตรการที่ใช้ได้ ไม่ได้แปลว่าผิดเสมอ',
 exam_relevance:'Read the whole qualifier and criterion. LEAST effective is a relative comparison, whereas NOT appropriate or INCORRECT reverses which statement satisfies the question.',
 exam_relevance_th:'อ่านคำกำกับและเกณฑ์ให้ครบ LEAST effective เป็นการเทียบประสิทธิผล ส่วน NOT appropriate หรือ INCORRECT เปลี่ยนไปถามตัวเลือกที่ไม่เหมาะสมหรือไม่ถูกต้อง'
},
'VOC-CC26-D3-006':{
 exam_relevance:'In NIST terminology, a credential binds an identity to an authenticator. A password is an authenticator; a username alone is only an identifier. Product terminology can vary.',
 exam_relevance_th:'ตามศัพท์ของ NIST ข้อมูลรับรองผูกตัวตนเข้ากับสิ่งที่ใช้ยืนยันตัวตน รหัสผ่านเป็นสิ่งที่ใช้ยืนยันตัวตน ส่วนชื่อผู้ใช้อย่างเดียวเป็นเพียงตัวระบุ ทั้งนี้ชื่อเรียกในแต่ละผลิตภัณฑ์อาจต่างกัน'
},
'VOC-CC26-D3-008':{
 thai_meaning:'การพิสูจน์อัตลักษณ์จากหลักฐาน',
 exam_relevance:'Distinguish proofing a real-world identity from authenticating control of an account. Complete required evidence checks before issuing the credentials or access that depend on them; some services also support unproofed accounts.',
 exam_relevance_th:'แยกการตรวจหลักฐานตัวตนจริงออกจากการยืนยันว่าควบคุมบัญชีได้ ต้องตรวจหลักฐานให้ครบก่อนออกข้อมูลรับรองหรือสิทธิ์ที่กำหนดให้ต้องผ่านการตรวจนั้น แต่ไม่ใช่ทุกระบบหรือทุกบัญชีต้องผ่านการพิสูจน์ตัวตนจริงในระดับเดียวกัน'
},
'VOC-CC26-D3-031':{
 thai_meaning:'ข้อความรับรองผลการยืนยันตัวตน (Assertion)',
 explanation_th:'ข้อความที่ผู้ให้บริการตัวตนส่งให้ระบบปลายทางเพื่อรับรองผลการยืนยันตัวตน ต้องตรวจความถูกต้องและเงื่อนไขของข้อความตามโพรโทคอลก่อนใช้งาน ไม่ใช่โทเค็นทุกชนิดจะเป็นข้อความรับรองตัวตน',
 exam_relevance:'SAML assertions and OIDC ID tokens can convey authentication results. Validate issuer, intended audience, integrity protection, validity and applicable protocol conditions; an arbitrary JWT is not automatically a trusted identity assertion.',
 exam_relevance_th:'SAML Assertion และ OIDC ID Token ใช้ส่งผลการยืนยันตัวตนได้ ต้องตรวจผู้ออก ผู้รับที่ตั้งใจไว้ การป้องกันความถูกต้อง ช่วงเวลาที่มีผล และเงื่อนไขของโพรโทคอล ไม่ควรเชื่อถือ JWT ใด ๆ ว่าเป็นหลักฐานตัวตนโดยอัตโนมัติ'
},
'VOC-CC26-D3-038':{
 exam_relevance:'Dual control requires two authorized people to participate as policy specifies, either together or in an enforced sequence. Two accounts controlled by one person do not establish independent participation.',
 exam_relevance_th:'Dual Control ต้องมีบุคคลที่ได้รับอนุญาตสองคนร่วมดำเนินการตามนโยบาย อาจทำพร้อมกันหรือเป็นลำดับที่ระบบบังคับ ไม่ได้หมายความว่าต้องอยู่พร้อมกันเสมอ และสองบัญชีของคนเดียวไม่ทำให้เกิดการควบคุมอิสระสองฝ่าย'
},
'VOC-CC26-D3-040':{
 definition_en:'An access control model in which a resource owner or authorized delegate determines sharing permissions within constraints enforced by the system and organizational policy.',
 explanation_th:'แบบจำลองที่เจ้าของทรัพยากรหรือผู้ได้รับมอบอำนาจกำหนดสิทธิ์แบ่งปันได้ภายในข้อจำกัดของระบบและนโยบายองค์กร ไม่ได้มีอิสระข้ามข้อบังคับทุกอย่าง'
},
'VOC-CC26-D3-041':{
 definition_en:'An access control model that enforces centrally governed mandatory policy, commonly using resource classification labels and subject clearances that ordinary owners cannot override.',
 explanation_th:'แบบจำลองที่ระบบบังคับใช้นโยบายส่วนกลาง มักใช้ป้ายชั้นความลับของทรัพยากรและระดับอนุญาตของผู้เข้าถึง เจ้าของทั่วไปไม่สามารถข้ามกฎได้ การปรับชั้นความลับต้องเป็นไปตามอำนาจและกระบวนการที่กำหนด'
},
'VOC-CC26-D3-042':{
 exam_relevance:'RBAC simplifies consistent permission assignment by job function. Roles and assignments can change; poorly designed or combined roles can still create excessive access or separation-of-duties conflicts.',
 exam_relevance_th:'RBAC ช่วยกำหนดสิทธิ์ตามหน้าที่งานอย่างสม่ำเสมอ บทบาทและการมอบหมายเปลี่ยนแปลงได้ หากออกแบบหรือรวมบทบาทไม่เหมาะสมก็ยังเกิดสิทธิ์เกินจำเป็นหรือขัดหลักแบ่งแยกหน้าที่ได้'
},
'VOC-CC26-D3-051':{
 thai_meaning:'การให้สิทธิ์เมื่อจำเป็นแบบจำกัดเวลา (JIT Access)',
 exam_relevance:'JIT reduces standing privileges by limiting when approved elevation is available. The expiry must actually be enforced, and temporary access can still be misused while valid.',
 exam_relevance_th:'JIT ลดสิทธิ์ที่เปิดรอไว้ด้วยการจำกัดช่วงเวลาที่ใช้สิทธิ์ระดับสูง ต้องบังคับการหมดอายุจริง และสิทธิ์ชั่วคราวยังอาจถูกใช้ผิดระหว่างที่มีผลได้'
},
'VOC-CC26-D3-058':{
 example_en:'A properly implemented FIDO security key can provide phishing-resistant authentication by binding its response to the legitimate service.',
 example_th:'กุญแจความปลอดภัย FIDO ที่ใช้งานอย่างถูกต้องช่วยต้านทานฟิชชิ่งด้วยการผูกคำตอบยืนยันตัวตนกับบริการที่ถูกต้อง'
},
'VOC-CC26-D3-061':{
 thai_meaning:'การเดินทางหรือรูปแบบเข้าสู่ระบบที่ผิดจากปกติ (Atypical Travel)',
 definition_en:'A sign-in risk signal based on geographically distant sign-ins and behavior unusual for the user, considering timing and travel context. It is not identical to every product\'s impossible-travel detection.',
 explanation_th:'สัญญาณความเสี่ยงจากการเข้าสู่ระบบในพื้นที่ห่างกันและพฤติกรรมที่ต่างจากรูปแบบเดิม โดยพิจารณาเวลาและบริบทการเดินทาง ไม่ควรใช้แทนคำว่า Impossible Travel โดยถือว่าความหมายและกลไกตรวจเหมือนกันทุกผลิตภัณฑ์',
 example_en:'An analyst reviews unusual sign-ins from distant regions and checks VPN use before concluding the account is compromised.',
 example_th:'นักวิเคราะห์ตรวจการเข้าสู่ระบบที่ผิดจากปกติจากภูมิภาคห่างกัน และตรวจการใช้ VPN ก่อนสรุปว่าบัญชีถูกยึด',
 confused_with:['Impossible Travel','False Positive']
},
'VOC-CC26-D3-072':{
 definition_en:'A centrally governed access model that enforces mandatory rules using security labels and subject clearances; ordinary resource owners cannot override those rules.',
 explanation_th:'แบบจำลองที่บังคับใช้นโยบายส่วนกลางโดยพิจารณาป้ายชั้นความลับและระดับอนุญาต เจ้าของทรัพยากรทั่วไปไม่สามารถข้ามกฎได้ ไม่ได้จำกัดว่าต้องบังคับใช้โดยระบบปฏิบัติการเพียงชั้นเดียว'
},
'VOC-CC26-D3-082':{
 explanation_th:'สิ่งที่ใช้ยืนยันตัวตน (Authenticator) คือความลับหรือกลไกที่ผู้ใช้ควบคุม เช่น รหัสผ่านหรือกุญแจความปลอดภัย ส่วนข้อมูลรับรอง (Credential) ในความหมายของ NIST ผูกสิ่งนั้นกับตัวตน ชื่อเรียกในผลิตภัณฑ์ทั่วไปอาจใช้ต่างกัน'
},
'VOC-CC26-D3-083':{
 definition_en:'An inactive account has no recent relevant activity; an orphaned account lacks an accountable owner. These are independent dimensions, so an account can be inactive, orphaned, both, or neither.',
 explanation_th:'บัญชีที่ไม่ได้ใช้งานพิจารณาจากการไม่มีกิจกรรมตามช่วงเวลาที่กำหนด ส่วนบัญชีไร้ผู้รับผิดชอบพิจารณาจากเจ้าของที่รับผิดชอบ บัญชีหนึ่งอาจเข้าทั้งสองกรณีพร้อมกันได้ จึงไม่ควรสรุปว่าบัญชีที่ไม่ใช้งานต้องมีเจ้าของอยู่เสมอ'
},
'VOC-CC26-D3-087':{
 definition_en:'RBAC associates permissions with roles; ABAC evaluates attributes of subjects, resources, actions and context against policy. The approaches may be combined, and RBAC roles or assignments need not be immutable.',
 explanation_th:'RBAC ผูกสิทธิ์กับบทบาท ส่วน ABAC ประเมินคุณลักษณะของผู้เข้าถึง ทรัพยากร การกระทำ และบริบทตามนโยบาย ทั้งสองแบบใช้ร่วมกันได้ และไม่ได้แปลว่าบทบาทของ RBAC จะเปลี่ยนแปลงไม่ได้',
 exam_relevance:'Choose by the policy described: job-role permissions suggest RBAC; evaluation of multiple contextual attributes suggests ABAC. Time restrictions can also be implemented as rules or constraints, so avoid claiming ABAC is the only possible implementation.',
 exam_relevance_th:'ดูเกณฑ์ที่โจทย์ระบุ สิทธิ์ตามหน้าที่งานชี้ไปที่ RBAC ส่วนการประเมินคุณลักษณะหลายด้านชี้ไปที่ ABAC การจำกัดเวลายังทำผ่านกฎหรือข้อจำกัดอื่นได้ จึงไม่ควรสรุปว่าต้องใช้ ABAC ได้เพียงวิธีเดียว'
},
'VOC-CC26-D3-094':{
 definition_en:'Elevated permissions available on an ongoing basis without a task-specific activation, rather than granted only for a currently approved task.',
 explanation_th:'สิทธิ์ระดับสูงที่พร้อมใช้งานต่อเนื่องโดยไม่ต้องเปิดใช้เฉพาะงาน ไม่ได้หมายความว่าเพิกถอนไม่ได้หรือจะต้องคงอยู่ตลอดไป',
 example_en:'Replacing standing administrator access with scoped temporary elevation reduces exposure, but monitoring and authorization are still required.',
 example_th:'การแทนสิทธิ์ผู้ดูแลที่เปิดรอไว้ด้วยสิทธิ์ชั่วคราวเฉพาะงานช่วยลดความเสี่ยง แต่ยังต้องมีการอนุมัติและเฝ้าระวัง'
},
'VOC-CC26-D3-097':{
 definition_en:'An agreed and technically configured basis for an identity provider and relying party to exchange and validate identity assertions under defined rules.',
 explanation_th:'ข้อตกลงและการตั้งค่าทางเทคนิคที่กำหนดว่าระบบปลายทางจะยอมรับและตรวจข้อมูลตัวตนจากผู้ให้บริการใด ภายใต้เงื่อนไขใด ไม่จำเป็นต้องเป็นสัญญากฎหมายแยกต่างหากหรือแลกใบรับรองด้วยมือเสมอ',
 exam_relevance:'Trust involves authorized issuers, validation keys, identifiers and agreed protocol conditions. Discovery or trusted metadata may distribute configuration; receiving any token alone does not establish trust.',
 exam_relevance_th:'ต้องกำหนดผู้ออกที่เชื่อถือ กุญแจตรวจสอบ ตัวระบุ และเงื่อนไขของโพรโทคอล อาจรับการตั้งค่าผ่าน Discovery หรือ Metadata ที่เชื่อถือได้ การได้รับโทเค็นเพียงอย่างเดียวไม่ทำให้เชื่อถือได้'
},
'VOC-CC26-D3-098':{
 exam_relevance:'Read which steps are already complete and what policy requires next. If required approval is missing, obtain it before provisioning; if approval is already complete, do not repeat it without reason. Departure actions follow the stated offboarding policy.',
 exam_relevance_th:'ดูว่าขั้นตอนใดทำแล้วและนโยบายกำหนดอะไร หากยังขาดการอนุมัติที่จำเป็นต้องขอก่อนให้สิทธิ์ แต่ถ้าอนุมัติครบแล้วไม่ควรย้อนขอซ้ำโดยไม่มีเหตุผล ส่วนการออกจากองค์กรให้ทำตามลำดับที่นโยบายกำหนด'
},
'VOC-CC26-D3-099':{
 definition_en:'An exam qualifier asking for the option that best meets the stated goal, constraints and circumstances among the available answers.',
 explanation_th:'คำกำกับโจทย์ที่ให้เลือกตัวเลือกซึ่งตอบเป้าหมาย เงื่อนไข และบริบทที่ระบุได้เหมาะสมที่สุด ไม่ใช่เลือกคำตอบด้านนโยบายหรือด้านเทคนิคแบบตายตัวทุกครั้ง'
},
'VOC-CC26-D3-101':{thai_meaning:'หน้าที่ที่ไม่ควรรวมอำนาจไว้กับผู้ปฏิบัติคนเดียว'}
};
