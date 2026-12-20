import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {reasons} from './domain1-set2-50-explanations.mjs';

export const sourcePath='ISC2 Update 2026/Domain 1/ISC2_CC_Domain1_Mixed_50_Bilingual_Set2.md';
const bankPath='data/certs/isc2/cc/versions/next-bank/questions/domain-1.js';
const metadataPath='data/certs/isc2/cc/versions/next-bank/question-metadata.json';
const sha=s=>createHash('sha256').update(s).digest('hex');
const references={
 ethics:'https://www.isc2.org/ethics',
 cis:'https://www.cisecurity.org/controls/cis-controls-list',
 benchmarks:'https://www.cisecurity.org/controls/cis-controls-assessment-specification',
 csf:'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf',
 iso27001:'https://www.iso.org/standard/27001',
 iso27002:'https://www.iso.org/standard/75652.html'
};

export function buildBatch(){
 const source=fs.readFileSync(sourcePath,'utf8'),hash=sha(source);
 const blocks=[...source.matchAll(/^## Question (\d+)\r?\n([\s\S]*?)(?=^## Question |$(?![\s\S]))/gm)];
 assert.equal(blocks.length,50);assert.equal(reasons.length,50);
 const metadata=[],reviews=[];
 const questions=blocks.map((b,i)=>{
   const body=b[2],number=i+1;
   assert.equal(Number(b[1]),number);
   const field=n=>{const l=body.split(/\r?\n/).find(l=>l.startsWith(`**${n}:** `));assert.ok(l,n);return l.slice(`**${n}:** `.length).trim();};
   const options=[...body.split('### Options')[1].split('**Correct Answer')[0].matchAll(/^- ([A-D])\. (.+?) — (.+)\r?$/gm)];
   assert.equal(options.length,4);assert.equal(reasons[i].length,4);
   const correct='ABCD'.indexOf(field('Correct Answer (EN)')[0]);assert.ok(correct>=0);
   assert.equal(field('Correct Answer (EN)'),`${'ABCD'[correct]}. ${options[correct][2]}`);
   assert.equal(field('Correct Answer (TH)'),`${'ABCD'[correct]}. ${options[correct][3]}`);
   const rawReasons=body.split('### Explanation (TH)')[1].split('### Vocabulary')[0].split(/\r?\n/).filter(l=>/^- [A-D]\. /.test(l));assert.equal(rawReasons.length,4);
   const perOption=options.map((o,j)=>{
     assert.equal(o[1],'ABCD'[j]);
     const prefix=`- ${o[1]}. ${o[2]} — ${o[3]} — ${j===correct?'ถูก':'ผิด'}: `;
     assert.ok(rawReasons[j].startsWith(prefix),`${number} ${o[1]}`);
     assert.ok(reasons[i][j].length>20);assert.doesNotMatch(reasons[i][j],/[ก-๙�]/);
     return {en:reasons[i][j],th:rawReasons[j].slice(prefix.length).trim()};
   });
   const editorial=[];
   if(number===9){
     editorial.push({field:'explanation_detail.correct.th',before:perOption[correct].th,
       after:'ให้หลักฐานว่ากู้คืนข้อมูลสำรองได้ตามเงื่อนไขที่ทดสอบ ไม่ได้ยืนยันว่าจะกู้คืนได้ทุกสถานการณ์ในอนาคต',
       reason:'Bound restoration evidence to the tested conditions, matching the English explanation.'});
     perOption[correct].th=editorial[0].after;
   }
   const level={'Easy':'easy','Medium':'medium','Medium+':'medium-plus'}[field('Difficulty')];assert.ok(level);
   const objective=field('Learning Objective');assert.match(objective,/^1\.[12345]$/);
   const q={id:1474+i,dom:1,difficulty:level,question:field('Question (EN)'),options:options.map(o=>o[2]),correct_idx:correct,
     explanation:perOption.map((r,j)=>`${'ABCD'[j]}. ${j===correct?'Correct':'Incorrect'}: ${r.en}`).join('\n'),short_explanation_en:perOption[correct].en,
     question_th:field('Question (TH)'),options_th:options.map(o=>o[3]),
     explanation_th:perOption.map((r,j)=>`${'ABCD'[j]}. ${j===correct?'ถูก':'ผิด'}: ${r.th}`).join('\n'),
     explanation_detail:{correct:perOption[correct],incorrect:perOption.flatMap((r,j)=>j===correct?[]:[{letter:'ABCD'[j],text_en:r.en,text_th:r.th}]),
       exam_tip:{en:perOption[correct].en,th:field('Memory Tip')}},
     vocabulary:[...body.split('### Vocabulary')[1].split('**Memory Tip')[0].matchAll(/^- (.+?) — (.+)\r?$/gm)].map(v=>({en:v[1],th:v[2]}))};
   assert.equal(q.vocabulary.length,4);
   const refIds=number===4?['cis']:number===46?['benchmarks']:number===33?['csf']:number===28?['iso27001']:number===50?['iso27002']:[7,17,23,44].includes(number)?['ethics']:[];
   const review={source_id:`D1-SET2-${String(number).padStart(3,'0')}`,id:q.id,topic:field('Topic'),objective,
     source_key:'ABCD'[correct],final_key:'ABCD'[correct],answer_verdict:'confirmed',
     bilingual_review:'EN/TH stems, options and keyed answers checked for equivalent meaning; English per-option reasoning added.',
     explanation_review:'Correct and three incorrect reasons checked against the requested concept and FIRST/BEST/MOST qualifier. Limits of controls and evidence stated where relevant.',
     editorial_changes:editorial,reference_ids:refIds};
   reviews.push(review);
   const line=source.slice(0,b.index).split('\n').length;
   metadata.push({id:q.id,domain:1,objective,target:q.question,source:{path:sourcePath,line,heading:`Question ${b[1]}`,question:review.source_id},
     source_start:line,source_end:line+b[0].trimEnd().split('\n').length-1,source_sha256:hash,topic:field('Topic'),difficulty_estimate:level,
     supporting_claim:q.short_explanation_en,
     provenance:'User-supplied bilingual practice question. Original stems, options, key and memory tip retained. English reasons added; any Thai clarification explicitly recorded. CIS Benchmarks, ISO/IEC 27002 and CSF 2.0 details are supplemental teaching context, not a prediction of exam items.',
     review_status:'Model-assisted academic and bilingual desk review; independent qualified human acceptance and calibrated difficulty not claimed.',
     review:{date:'2026-12-20',record:'docs/reviews/domain1-set2-50-coverage.json',...review}});
   return q;
 });return {questions,metadata,reviews,references,source_sha256:hash};
}

function publish(){
 const batch=buildBatch(),text=fs.readFileSync(bankPath,'utf8'),start=text.indexOf('['),end=text.lastIndexOf(']');
 const old=[...text.slice(start+1,end).matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)].map(m=>({raw:m[0],q:JSON.parse(m[0])}));
 assert.equal(old.length,150,'Unexpected or already imported baseline; refusing to overwrite.');
 const protectedPaths=[];
 for(const version of ['2026','next-bank'])for(let d=1;d<=5;d++){if(version==='next-bank'&&d===1)continue;protectedPaths.push(`data/certs/isc2/cc/versions/${version}/questions/domain-${d}.js`);}
 for(let d=1;d<=5;d++)protectedPaths.push(`content/isc2-cc-2026/vocabulary/domain-${d}.json`);
 protectedPaths.push('js/core/quiz-engine.js','js/core/question-loader.js','js/core/storage.js','js/core/study-answers.js',sourcePath);
 const protectedHashes=Object.fromEntries(protectedPaths.map(p=>[p,sha(fs.readFileSync(p))]));
 const all=[];for(let d=1;d<=5;d++){const raw=fs.readFileSync(`data/certs/isc2/cc/versions/next-bank/questions/domain-${d}.js`,'utf8');all.push(...JSON.parse(raw.slice(raw.indexOf('['),raw.lastIndexOf(']')+1)));}
 assert.ok(batch.questions.every(q=>!all.some(a=>a.id===q.id)),'ID collision');
 const normalize=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 for(const f of ['question','question_th']){const seen=new Set(all.map(q=>normalize(q[f])));for(const q of batch.questions){assert.ok(!seen.has(normalize(q[f])),`Duplicate ${f}: ${q.id}`);seen.add(normalize(q[f]));}}
 const fresh=batch.questions.map(q=>({q,raw:JSON.stringify(q,null,2).split('\n').map(l=>'  '+l).join('\n')}));
 const ordered=old.slice(0,42);let index=42;
 for(const r of fresh){ordered.push(...old.slice(index,index+2),r);index+=2;}
 ordered.push(...old.slice(index));assert.equal(ordered.length,200);
 assert.deepEqual(ordered.filter(r=>r.q.id<1474).map(r=>r.q),old.map(r=>r.q));
 const output=(text.slice(0,start+1)+'\n'+ordered.map(r=>r.raw).join(',\n')+'\n'+text.slice(end)).replace('Question Count: 150','Question Count: 200');
 const mt=fs.readFileSync(metadataPath,'utf8'),meta=JSON.parse(mt),me=mt.lastIndexOf(']');assert.equal(meta.length,590);
 const metadataOutput=mt.slice(0,me).trimEnd()+',\n'+JSON.stringify(batch.metadata,null,2).slice(2,-2)+'\n'+mt.slice(me);
 assert.deepEqual(JSON.parse(metadataOutput).slice(0,meta.length),meta);
 const report={date:'2026-12-20',source:sourcePath,source_sha256:batch.source_sha256,added:50,domain1_total:200,current_total:640,
   baseline_domain1_sha256:sha(text),baseline_metadata_sha256:sha(mt),baseline_metadata_records_sha256:sha(JSON.stringify(meta)),
   protected_hashes:protectedHashes,references:batch.references,records:batch.reviews};
 fs.writeFileSync(bankPath,output);fs.writeFileSync(metadataPath,metadataOutput);
 fs.writeFileSync('docs/reviews/domain1-set2-50-coverage.json',JSON.stringify(report,null,2)+'\n');
 for(const [p,hash]of Object.entries(protectedHashes))assert.equal(sha(fs.readFileSync(p)),hash,p);
 console.log('Added Set 2 IDs 1474–1523. Domain 1 200 / Current 640. Kept first 42; mixed prior 2 / new 1; original 150 records and Random preserved.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)publish();
