import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createPlan,sourcePath} from './domain3-vocabulary200-plan.mjs';
import {definitions} from './domain3-vocabulary200-definitions.mjs';
import {corrections} from './domain3-vocabulary200-corrections.mjs';

const dir='content/isc2-cc-2026/vocabulary';
const sha=s=>createHash('sha256').update(s).digest('hex');
const {text,plan}=createPlan();
const datasets=Object.fromEntries([1,2,3,4,5].map(d=>[d,JSON.parse(fs.readFileSync(`${dir}/domain-${d}.json`,'utf8'))]));
assert.equal(datasets[3].entries.length,102,'Unexpected or already imported baseline; refusing to overwrite.');
const all=new Map(Object.values(datasets).flatMap(d=>d.entries).map(e=>[e.id,e]));
const originals=new Map([...all].map(([id,e])=>[id,structuredClone(e)]));
const protectedPaths=[sourcePath,'data/certs/isc2/cc/versions/next-bank/question-metadata.json','js/core/quiz-engine.js','js/core/question-loader.js','js/core/vocabulary-loader.js','js/ui/screen-vocabulary.js'];
for(const version of ['2026','next-bank'])for(let d=1;d<=5;d++)protectedPaths.push(`data/certs/isc2/cc/versions/${version}/questions/domain-${d}.js`);
const protectedHashes=Object.fromEntries(protectedPaths.map(p=>[p,sha(fs.readFileSync(p))]));
const sourceHash=sha(text);
const provenance=r=>({source_id:'USER-ISC2-CC-2026-D3-VOCAB-200',locator:r.source_id,path:sourcePath,line:r.line,source_sha256:sourceHash});
const guidance={
 identity:['Distinguish identity data and account names from proof that a person or service controls an account.','แยกข้อมูลตัวตนและชื่อบัญชีออกจากหลักฐานที่ยืนยันว่าบุคคลหรือบริการควบคุมบัญชีได้'],
 authentication:['Identify the factor type and what evidence is verified; multiple inputs do not automatically mean multiple factor types.','ดูประเภทปัจจัยและสิ่งที่ตรวจสอบ การกรอกข้อมูลหลายครั้งไม่ได้แปลว่าใช้ปัจจัยต่างประเภทเสมอ'],
 lifecycle:['Match approved access to current duties and lifecycle events; remove access that is no longer needed.','เทียบสิทธิ์ที่อนุมัติกับหน้าที่และเหตุการณ์ในวงจรชีวิต แล้วถอนสิทธิ์ที่หมดความจำเป็น'],
 tools:['Identify what the IAM component stores, verifies or communicates; do not assume identity information alone grants application permissions.','ดูว่าองค์ประกอบ IAM จัดเก็บ ตรวจสอบ หรือส่งข้อมูลอะไร การมีข้อมูลตัวตนไม่ได้ทำให้ได้รับสิทธิ์ในแอปโดยอัตโนมัติ'],
 access:['Use the requested operation, resource and approved scope to identify the necessary access; do not add permissions without a stated need.','ดูการกระทำ ทรัพยากร และขอบเขตที่อนุมัติ เพื่อเลือกสิทธิ์ที่จำเป็นโดยไม่เพิ่มสิทธิ์ที่โจทย์ไม่ได้ต้องการ'],
 models:['Apply the permission-combination and enforcement rules actually stated; the presence of an ACL or group does not identify the entire access model.','ใช้กฎการรวมและบังคับสิทธิ์ที่ระบุจริง การมี ACL หรือกลุ่มไม่ได้บอกแบบจำลองการควบคุมสิทธิ์ทั้งหมด'],
 conditional:['Check all stated policy conditions and time limits, including whether conditions use AND or OR.','ตรวจเงื่อนไขและระยะเวลาที่กำหนดให้ครบ รวมถึงคำเชื่อม AND หรือ OR'],
 ai:['Apply ownership, least privilege and lifecycle controls to automated identities; validate alerts using evidence and context.','ใช้เจ้าของที่รับผิดชอบ หลักสิทธิ์เท่าที่จำเป็น และการจัดการวงจรชีวิตกับตัวตนอัตโนมัติ ตรวจแจ้งเตือนจากหลักฐานและบริบท']
};
const specific={
 V021:['Passwordless does not automatically mean MFA; inspect the actual factors and authenticator configuration.','ไม่ใช้รหัสผ่านไม่ได้แปลว่าเป็น MFA เสมอ ต้องดูปัจจัยและการตั้งค่าสิ่งที่ใช้ยืนยันตัวตนจริง'],
 V022:['An OTP is not automatically phishing-resistant or a separate factor; its factor depends on how the code is produced and controlled.','OTP ไม่ได้ต้านทานฟิชชิ่งหรือเป็นปัจจัยเพิ่มเติมเสมอ ต้องดูวิธีสร้างรหัสและสิ่งที่ผู้ใช้ควบคุม'],
 V028:['Check the combined authorities, not only whether each role is individually approved.','ตรวจอำนาจเมื่อรวมบทบาท ไม่ใช่ดูเพียงว่าแต่ละบทบาทได้รับอนุมัติแยกกัน'],
 V050:['A different username controlled by the requester is not an independent approver.','ชื่อผู้ใช้อีกชื่อที่ผู้ร้องขอควบคุมอยู่ไม่ใช่ผู้อนุมัติอิสระ'],
 V058:['A time-based rule can also be implemented in ABAC; rule-based and attribute-based descriptions are not always exclusive.','กฎตามเวลาอาจนำไปใช้ใน ABAC ได้ การอธิบายว่าควบคุมตามกฎหรือตามคุณลักษณะจึงไม่จำเป็นต้องแยกขาดจากกันเสมอ'],
 V073:['Managed and compliant are different states: a managed device may still fail the applicable compliance checks.','อุปกรณ์ที่อยู่ในการจัดการอาจยังไม่ผ่านข้อกำหนด ต้องแยกสถานะ Managed ออกจาก Compliant'],
 V074:['Compliance is evaluated against defined policy and may change; being compliant is not a guarantee of zero risk.','การผ่านข้อกำหนดพิจารณาตามนโยบายและเปลี่ยนแปลงได้ ไม่ใช่หลักประกันว่าไม่มีความเสี่ยง'],
 V081:['Validate VPN use, location accuracy and sign-in evidence before treating the alert as an attack.','ตรวจการใช้ VPN ความแม่นยำของตำแหน่ง และหลักฐานเข้าสู่ระบบก่อนสรุปว่าเป็นการโจมตี'],
 V086:['Choose the control with the greatest effect on the specified outcome, not automatically the cheapest or first action.','เลือกมาตรการที่เกิดผลต่อเป้าหมายที่ระบุมากที่สุด ไม่ใช่เลือกสิ่งที่ถูกที่สุดหรือทำก่อนเสมอ'],
 V090:['Account for completed steps; do not repeat approval when the scenario says it is already complete.','ดูขั้นตอนที่ทำเสร็จแล้ว ไม่ย้อนขออนุมัติซ้ำเมื่อโจทย์ระบุว่าอนุมัติครบแล้ว'],
 V091:['Every mandatory condition must be met using the logical relationships stated in the policy.','ต้องผ่านเงื่อนไขบังคับตามตรรกะของนโยบาย เช่น AND ต้องครบทุกเงื่อนไข'],
 V092:['Separate what is required by the stated policy from something merely useful or optional.','แยกสิ่งที่นโยบายบังคับออกจากสิ่งที่เพียงช่วยเสริมหรือเลือกทำได้'],
 V093:['Choose an appropriate action within the scenario and policy rather than inventing an absolute requirement.','เลือกการกระทำที่เหมาะกับบริบทและนโยบาย โดยไม่เพิ่มข้อบังคับที่โจทย์ไม่ได้ระบุ'],
 V099:['Respect the stated limit; read-only does not include update, delete or administrative authority.','รักษาขอบเขตที่กำหนด สิทธิ์อ่านอย่างเดียวไม่รวมสิทธิ์แก้ไข ลบ หรือผู้ดูแล'],
 V100:['Minimum means sufficient for every required task, not denying everything or giving a broader convenient role.','ขั้นต่ำต้องเพียงพอต่องานที่จำเป็นทั้งหมด ไม่ใช่ปฏิเสธทุกอย่างหรือให้บทบาทกว้างเพียงเพราะสะดวก'],
 V101:['Check the whole statement and its qualifiers; one true phrase does not make an overbroad claim correct.','ตรวจข้อความทั้งประโยคและคำจำกัดเงื่อนไข ส่วนหนึ่งที่จริงไม่ได้ทำให้ข้อสรุปที่เหมารวมถูกต้อง'],
 V114:['Distinguish authentication assurance from identity-proofing assurance; account control and real-world identity evidence answer different questions.','แยกระดับความมั่นใจในการยืนยันบัญชีออกจากระดับการพิสูจน์ตัวตนจริง ทั้งสองตรวจคนละเรื่อง'],
 V115:['Protect recovery codes as secrets and follow the service\'s recovery rules; many are single-use and must be replaced after use.','เก็บรหัสกู้คืนเป็นความลับและทำตามกฎของบริการ หลายระบบให้ใช้รหัสแต่ละตัวได้ครั้งเดียวและต้องเปลี่ยนหลังใช้'],
 V161:['Do not assume an explicit deny has identical precedence in every platform; read the stated evaluation rules.','อย่าเหมารวมว่ากฎปฏิเสธมีลำดับความสำคัญเหมือนกันทุกระบบ ต้องดูกฎประเมินสิทธิ์ที่ระบุ'],
 V176:['Combine allow grants only when the scenario specifies additive permissions and account for any stated deny rules.','รวมสิทธิ์อนุญาตเมื่อโจทย์กำหนดว่ารวมเพิ่มได้ และพิจารณากฎปฏิเสธที่ระบุร่วมด้วย'],
 V188:['Every condition joined by AND must pass; one successful check is insufficient.','เงื่อนไขที่เชื่อมด้วย AND ต้องผ่านทุกข้อ ผ่านเพียงข้อเดียวไม่พอ'],
 V189:['At least one OR branch must pass, while any separate mandatory condition still applies.','OR ต้องผ่านอย่างน้อยหนึ่งทางเลือก แต่เงื่อนไขบังคับอื่นที่กำหนดร่วมกันยังต้องผ่าน'],
 V192:['An API key may identify an application or project rather than a human; restrict its permissions and protect secret key values.','API Key อาจระบุแอปหรือโครงการ ไม่ใช่บุคคล ต้องจำกัดสิทธิ์และเก็บค่ากุญแจที่เป็นความลับอย่างปลอดภัย']
};
const acronyms={V019:['SFA','Single-Factor Authentication'],V022:['OTP','One-Time Password'],V110:['PIN','Personal Identification Number'],V177:['ACE','Access Control Entry'],V192:['API','Application Programming Interface']};
function group(r){
 const n=Number(r.source_id.slice(1));
 if(n<=8||n>=103&&n<=108)return 'identity';if(n<=24||n>=109&&n<=118)return 'authentication';
 if(n>=25&&n<=40||n>=119&&n<=144)return 'lifecycle';if(n>=41&&n<=45||n>=145&&n<=151)return 'tools';
 if(n>=46&&n<=53||n>=152&&n<=165)return 'access';if(n>=54&&n<=65||n>=166&&n<=177)return 'models';
 if(n>=66&&n<=75||n>=178&&n<=190)return 'conditional';return 'ai';
}
for(const r of plan.filter(r=>r.action==='add')){
 assert.ok(definitions[r.source_id],r.source_id);assert.ok(!all.has(r.target));
 const n=Number(r.source_id.slice(1)),pair=specific[r.source_id]||guidance[group(r)];
 const acronym=acronyms[r.source_id];
 const category=r.keyword?'exam_language':acronym?'acronym':[140,141,142,143,163,182,197].includes(n)?'scenario_vocabulary':'core_term';
 const objective=r.keyword?'exam_strategy':n<=45||n>=76&&n<=83||n>=103&&n<=151||n>=191?'3.1':'3.2';
 const entry={id:r.target,term:r.term,acronym:acronym?.[0]||null,full_form:acronym?.[1]||null,thai_meaning:r.thai_meaning,
   definition_en:definitions[r.source_id],explanation_th:r.explanation_th,category,domain:3,objective,
   exam_relevance:pair[0],exam_relevance_th:pair[1],example_en:r.example_en,example_th:r.example_th,
   confused_with:[],keywords:[r.term,r.pronunciation_th],sources:[provenance(r)],source_status:'supplemental',review_status:'needs_human_review',pronunciation_th:r.pronunciation_th};
 if(r.source_id==='V114')entry.explanation_th='ระดับความมั่นใจว่าผู้ขอควบคุมสิ่งที่ใช้ยืนยันตัวตนของบัญชีได้ แยกจากระดับการตรวจหลักฐานตัวตนจริง';
 if(r.source_id==='V081')entry.confused_with=['Atypical Travel','False Positive'];
 if(r.source_id==='V073')entry.confused_with=['Compliant Device','Unmanaged Device'];
 if(r.source_id==='V074')entry.confused_with=['Managed Device','Non-compliant Device'];
 if(r.source_id==='V188')entry.confused_with=['OR Condition'];if(r.source_id==='V189')entry.confused_with=['AND Condition'];
 datasets[3].entries.push(entry);all.set(entry.id,entry);
}
const correctionLog=[];
for(const [id,patch]of Object.entries(corrections)){
 const e=all.get(id);assert.ok(e,id);const before={};for(const k of Object.keys(patch))before[k]=e[k];
 Object.assign(e,patch);e.review_status='needs_human_review';
 e.sources.push({source_id:'D3-VOCAB-200-DESK-REVIEW',locator:'docs/reviews/domain3-vocabulary200-import.md'});
 correctionLog.push({id,term:e.term,before,after:patch});
}
// Search aliases reuse a card; do not create another full-term or acronym card.
const searchable=e=>[e.term,e.acronym,e.full_form,e.thai_meaning,e.definition_en,e.explanation_th,...e.keywords].filter(Boolean).map(s=>s.toLowerCase());
const aliasLog=[];
for(const r of plan.filter(r=>r.action==='reuse')){
 const e=all.get(r.target);assert.ok(e,r.target);
 if(!searchable(e).some(s=>s.includes(r.term.toLowerCase()))){e.keywords.push(r.term);aliasLog.push({source_id:r.source_id,id:e.id,alias:r.term});}
}
const changed=[];
for(let d=1;d<=5;d++){
 const data=datasets[d];const actual=data.entries.reduce((a,e)=>(a[e.category]=(a[e.category]||0)+1,a),{});
 const hasChanges=data.entries.some(e=>!originals.has(e.id)||JSON.stringify(e)!==JSON.stringify(originals.get(e.id)));
 if(!hasChanges)continue;
 data.total_entries=data.entries.length;data.categories_summary=actual;data.last_updated='2026-12-14';
 fs.writeFileSync(`${dir}/domain-${d}.json`,JSON.stringify(data,null,2)+'\n');changed.push(d);
}
const added=plan.filter(r=>r.action==='add');assert.equal(added.length,103);assert.equal(datasets[3].total_entries,205);
const entryChanges=[...all.values()].filter(e=>originals.has(e.id)&&JSON.stringify(e)!==JSON.stringify(originals.get(e.id)))
 .map(e=>({id:e.id,fields:Object.keys(e).filter(k=>JSON.stringify(e[k])!==JSON.stringify(originals.get(e.id)[k]))}));
const coverage=plan.map(r=>({source_id:r.source_id,term:r.term,target:r.target,action:r.action,match_rule:r.match_rule,
  source_line:r.line,corrected_existing:!!corrections[r.target],editorial_note:r.source_id==='V114'?'Clarified authentication assurance versus real-world identity proofing in Thai.':undefined}));
const report={date:'2026-12-14',source:sourcePath,source_sha256:sourceHash,input_count:200,added_count:added.length,reused_count:200-added.length,
 corrected_existing_count:correctionLog.length,domain3_total:datasets[3].entries.length,all_domains_total:Object.values(datasets).reduce((n,d)=>n+d.entries.length,0),
 changed_domains:changed,corrections:correctionLog,search_aliases:aliasLog,existing_changes:entryChanges,coverage,protected_hashes:protectedHashes};
fs.writeFileSync('docs/reviews/domain3-vocabulary200-coverage.json',JSON.stringify(report,null,2)+'\n');
const supplementPath=`${dir}/supplemental-candidates.md`;
fs.appendFileSync(supplementPath,'\n\n## Domain 3 user vocabulary expansion — 2026-12-14\n\n'+
 'The following '+added.length+' entries are published as supplemental, not as an official ISC2 term list or human-approved curriculum. '+
 'Source: `'+sourcePath+'`. The full 200-row reuse/add mapping is in `docs/reviews/domain3-vocabulary200-coverage.json`.\n\n'+
 '| Entry | Term | Source item |\n| --- | --- | --- |\n'+added.map(r=>`| ${r.target} | ${r.term} | ${r.source_id} |`).join('\n')+'\n');
for(const [p,hash]of Object.entries(protectedHashes))assert.equal(sha(fs.readFileSync(p)),hash,`Protected file changed: ${p}`);
console.log(JSON.stringify({added:103,reused:97,corrected:correctionLog.length,aliasEnrichments:aliasLog.length,domain3:205,total:report.all_domains_total,changedDomains:changed}));
