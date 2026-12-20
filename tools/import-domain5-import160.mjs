import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {batches,parseBatch} from './domain5-import160-source.mjs';
import {reasons} from './domain5-practice50-explanations.mjs';
import {definition} from './domain5-import160-glossary.mjs';

export const bankPath='data/certs/isc2/cc/versions/next-bank/questions/domain-5.js';
export const metadataPath='data/certs/isc2/cc/versions/next-bank/question-metadata.json';
export const coveragePath='docs/reviews/domain5-import160-coverage.json';
export const sha=s=>createHash('sha256').update(s).digest('hex');
export const oldHeader='Original practice questions; Sep2026 scope.';
export const newHeader='200 practice items: 40 prior plus 160 user-supplied Domain 5 items.';
const letters='ABCD',levels={'Easy':'easy','Easy–Medium':'easy-medium','Medium':'medium'};
const practiceObjectives=['5.4','5.5','5.3','5.4','5.5','5.2','5.4','5.4','5.5','5.5','5.1','5.1','5.2','5.3','5.2','5.1','5.2','5.5','5.5','5.2','5.4','5.3','5.2','5.1','5.5','5.2','5.2','5.1','5.1','5.2','5.1','5.2','5.5','5.3','5.4','5.4','5.4','5.1','5.5','5.3','5.5','5.4','5.3','5.5','5.3','5.4','5.3','5.1','5.1','5.3'];
export const references={
 sanitization:'https://csrc.nist.gov/pubs/sp/800/88/r2/final',
 response:'https://csrc.nist.gov/pubs/sp/800/61/r3/final',
 cvss:'https://www.first.org/cvss/v4.0/faq',
 cve:'https://www.cve.org/about/relatedefforts',
 masking:'https://learn.microsoft.com/en-us/azure/azure-sql/database/dynamic-data-masking-overview?view=azuresql'
};

export function buildQuestions(){
 const added=[],metadata=[],reviews=[];
 for(const b of batches){const {records,source}=parseBatch(b);
  for(const r of records){
   const en=r.batch==='practice50'?reasons[r.number-1]:r.options.map((o,j)=>definition(o)+(j===r.correct_idx?'':' This does not match the specific task or property in the question.'));
   assert.equal(en.length,4);assert.ok(en.every(t=>typeof t==='string'&&t.length>20&&!t.startsWith('undefined')));
   const q={id:r.id,dom:5,difficulty:levels[r.source_difficulty],question:r.question,options:r.options,correct_idx:r.correct_idx,
    explanation:en.map((s,j)=>`${letters[j]}. ${j===r.correct_idx?'Correct':'Incorrect'}: ${s}`).join('\n'),short_explanation_en:en[r.correct_idx],
    question_th:r.question_th,options_th:r.options_th,explanation_th:r.reasons_th.map((s,j)=>`${letters[j]}. ${j===r.correct_idx?'ถูก':'ผิด'}: ${s}`).join('\n'),
    explanation_detail:{correct:{en:en[r.correct_idx],th:r.reasons_th[r.correct_idx]},
     incorrect:en.flatMap((s,j)=>j===r.correct_idx?[]:[{letter:letters[j],text_en:s,text_th:r.reasons_th[j]}]),
     exam_tip:{en:en[r.correct_idx],th:r.memory_tip}},vocabulary:r.vocabulary};
   assert.ok(q.difficulty);
   const review={id:q.id,batch:r.batch,source_number:r.number,source_key:letters[r.correct_idx],final_key:letters[r.correct_idx],answer_verdict:'confirmed',
    bilingual_review:'Reviewed EN/TH stem, option meanings and keyed answer. Source Thai option reasons retained; English per-option distinctions added.',editorial_changes:[],reference_ids:[]};
   const change=(field,after,reason)=>{review.editorial_changes.push({field,before:q[field],after,reason});q[field]=after;};
   if(r.batch==='v3-50'&&r.number===13){
    change('question','Which device protects a private key by keeping it in dedicated tamper-resistant cryptographic hardware?','HSM is a device; avoid asking for a technique.');
    change('question_th','อุปกรณ์ใดปกป้องกุญแจส่วนตัวโดยเก็บไว้ในฮาร์ดแวร์เข้ารหัสเฉพาะทางที่ทนต่อการงัดแงะ?','Match the device question in English.');
   }
   if(r.batch==='v3-50'&&r.number===22){
    change('question','A company wants to replace cryptographic algorithms without a complete application redesign. Which capability helps most?','Agility reduces redesign; it does not promise zero application changes.');
    change('question_th','บริษัทต้องการเปลี่ยนอัลกอริทึมการเข้ารหัสโดยไม่ต้องออกแบบแอปพลิเคชันทั้งหมดใหม่ ความสามารถใดช่วยได้มากที่สุด?','Avoid an absolute promise of no application changes.');
   }
   if(r.batch==='v3-50'&&r.number===39){
    change('question','A user may query a record but is not permitted to see its unmasked sensitive fields. Which method masks those fields in query results?','Distinguish permission to query from permission to see unmasked fields; masking is not access authorization.');
    change('question_th','ผู้ใช้ได้รับอนุญาตให้เรียกดูระเบียน แต่ไม่มีสิทธิ์เห็นค่าจริงของช่องข้อมูลละเอียดอ่อน วิธีใดปกปิดช่องเหล่านั้นในผลการค้นหา?','Match field-level masking of permitted query results.');
    review.reference_ids.push('masking');
   }
   if(/saniti|erase/i.test(r.question+' '+q.short_explanation_en))review.reference_ids.push('sanitization');
   if(/phase|lessons learned/i.test(r.question+' '+r.options[r.correct_idx]))review.reference_ids.push('response');
   if(r.options[r.correct_idx]==='CVSS')review.reference_ids.push('cvss');
   if(r.options[r.correct_idx]==='CVE')review.reference_ids.push('cve');
   const objective=r.batch==='practice50'?practiceObjectives[r.number-1]:r.topic.match(/^5\.[1-5]/)?.[0];assert.match(objective,/^5\.[1-5]$/);
   metadata.push({id:q.id,domain:5,objective,target:q.question,
    source:{path:r.source_path,line:r.source_line,heading:r.source_heading,question:`${r.batch}-${String(r.number).padStart(3,'0')}`},
    source_start:r.source_line,source_end:r.source_end,source_sha256:sha(source),topic:r.topic,difficulty_estimate:q.difficulty,source_difficulty:r.source_difficulty,
    supporting_claim:q.short_explanation_en,
    provenance:'User-supplied supplemental bilingual practice item; source options, keys, Thai reasons and learning aids retained. New-item wording clarifications are recorded. Objective mapping is editorial, not an official exam prediction.',
    review_status:'Model-assisted technical and bilingual desk review; independent qualified human acceptance and calibrated difficulty not claimed.',
    review:{date:'2026-12-20',record:coveragePath,...review}});
   added.push(q);reviews.push(review);
  }
 }
 return {added,metadata,reviews};
}

export function roundRobin(groups){const queues=groups.map(g=>g.slice()),out=[];while(queues.some(g=>g.length))for(const g of queues)if(g.length)out.push(g.shift());return out;}
export function arrange(old,fresh){
 const easy=roundRobin(['easy60','v3-50'].map(b=>fresh.filter(r=>r.batch===b&&r.q.difficulty==='easy')));
 const other=roundRobin([old,...batches.map(b=>fresh.filter(r=>r.batch===b.key&&r.q.difficulty!=='easy'))]);
 assert.equal(easy.length,77);assert.equal(other.length,123);
 const ordered=[...easy.slice(0,3),other[0],...easy.slice(3,5),other[1]];let oi=2;
 for(let i=0;i<72;i++){const n=Math.floor((i+1)*121/72)-Math.floor(i*121/72);ordered.push(...other.slice(oi,oi+n),easy[5+i]);oi+=n;}
 assert.equal(oi,123);assert.equal(ordered.length,200);return ordered;
}

function publish(){
 const {added,metadata:addedMeta,reviews}=buildQuestions();
 const text=fs.readFileSync(bankPath,'utf8'),start=text.indexOf('['),end=text.lastIndexOf(']');
 const old=[...text.slice(start+1,end).matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)].map(m=>({raw:m[0],q:JSON.parse(m[0])}));
 assert.equal(old.length,40,'Unexpected or already imported baseline; refusing to overwrite.');
 const protectedPaths=[];
 for(const version of ['2026','next-bank'])for(let d=1;d<=5;d++)if(version!=='next-bank'||d!==5)protectedPaths.push(`data/certs/isc2/cc/versions/${version}/questions/domain-${d}.js`);
 for(let d=1;d<=5;d++)protectedPaths.push(`content/isc2-cc-2026/vocabulary/domain-${d}.json`);
 protectedPaths.push('js/core/quiz-engine.js','js/core/question-loader.js','js/core/storage.js','js/core/study-answers.js',...batches.map(b=>parseBatch(b).path));
 const protectedHashes=Object.fromEntries(protectedPaths.map(p=>[p,sha(fs.readFileSync(p))]));
 const all=[];for(let d=1;d<=5;d++){const raw=fs.readFileSync(`data/certs/isc2/cc/versions/next-bank/questions/domain-${d}.js`,'utf8');all.push(...JSON.parse(raw.slice(raw.indexOf('['),raw.lastIndexOf(']')+1)));}
 assert.equal(all.length,690);assert.ok(added.every(q=>!all.some(a=>a.id===q.id)),'ID collision');
 const normalize=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 for(const field of ['question','question_th']){const seen=new Set(all.map(q=>normalize(q[field])));for(const q of added){assert.ok(!seen.has(normalize(q[field])),`Duplicate ${field}: ${q.id}`);seen.add(normalize(q[field]));}}
 const nl=text.includes('\r\n')?'\r\n':'\n';
 const fresh=added.map((q,i)=>({q,batch:reviews[i].batch,raw:JSON.stringify(q,null,2).split('\n').map(l=>'  '+l).join(nl)}));
 const ordered=arrange(old,fresh);assert.deepEqual(ordered.filter(r=>r.q.id<1574).map(r=>r.q),old.map(r=>r.q));
 const output=(text.slice(0,start+1)+nl+ordered.map(r=>r.raw).join(','+nl)+nl+text.slice(end)).replace(oldHeader,newHeader);
 const mt=fs.readFileSync(metadataPath,'utf8'),meta=JSON.parse(mt),me=mt.lastIndexOf(']');assert.equal(meta.length,690);
 const metadataOutput=mt.slice(0,me).trimEnd()+',\n'+JSON.stringify(addedMeta,null,2).slice(2,-2)+'\n'+mt.slice(me);
 assert.deepEqual(JSON.parse(metadataOutput).slice(0,690),meta);
 const report={date:'2026-12-20',added:160,domain5_total:200,current_total:850,
  sources:batches.map(b=>{const p=parseBatch(b);return {batch:b.key,path:p.path,count:b.count,sha256:sha(p.source),first_id:b.firstId};}),
  difficulty_counts:{easy:77,'easy-medium':56,medium:27},baseline_domain5_sha256:sha(text),baseline_metadata_records_sha256:sha(JSON.stringify(meta)),protected_hashes:protectedHashes,
  arrangement:'Easy 3 / other 1 / Easy 2 / other 1 opening; remaining 72 Easy distributed among 121 other items with 1–2 others between Easy. Original 40 retain their relative order. Easy and other queues mix source batches round-robin. Source difficulty is retained.',
  references,records:reviews};
 fs.writeFileSync(bankPath,output);fs.writeFileSync(metadataPath,metadataOutput);fs.writeFileSync(coveragePath,JSON.stringify(report,null,2)+'\n');
 for(const [p,hash]of Object.entries(protectedHashes))assert.equal(sha(fs.readFileSync(p)),hash,p);
 console.log('Added 160. Domain 5 200 / Current 850. Easy 77 / Easy–Medium 56 / Medium 27. Original 40 and Random preserved.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)publish();
