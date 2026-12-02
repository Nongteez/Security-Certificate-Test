// Reproduce the requested 22-item bilingual Domain 1 update without editing its raw source.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

const reviewPath='content/isc2-cc-2026/questions/domain1-update22-reviewed.json';
const records=JSON.parse(fs.readFileSync(reviewPath,'utf8'));
const sourcePath='ISC2 Update 2026/Domain 1/ISC2_CC_Domain1_New_Update_22_Bilingual.md';
const source=fs.readFileSync(sourcePath,'utf8');
const hash=createHash('sha256').update(source).digest('hex');
const blocks=[...source.matchAll(/^## Question (\d+)\r?\n([\s\S]*?)(?=^## Question |$(?![\s\S]))/gm)];
assert.equal(records.length,22);assert.equal(blocks.length,22);
const bankPath='data/certs/isc2/cc/versions/next-bank/questions/domain-1.js';
const text=fs.readFileSync(bankPath,'utf8');
const previous=JSON.parse(text.slice(text.indexOf('['),text.lastIndexOf(']')+1));
const existing=previous.filter(q=>q.id<1264||q.id>1285);
assert.equal(existing.length,98,'Unexpected Domain 1 changes: avoid overwriting concurrent work');
const objectives={'AAA':'1.1','Risk Management':'1.2','Due Diligence':'1.5','Due Care':'1.5','Due Care / Due Diligence':'1.5','Guidelines':'1.3','Frameworks':'1.3'};
const metadataPath='data/certs/isc2/cc/versions/next-bank/question-metadata.json';
const metadataText=fs.readFileSync(metadataPath,'utf8');
const metadata=JSON.parse(metadataText);
assert.ok(!metadata.some(m=>m.id>=1264&&m.id<=1285&&m.domain!==1),'ID collision');
const reviewedMetadata=records.map((r,i)=>{
 const q=r.question,a=r.audit,b=blocks[i],body=b[2];
 assert.deepEqual(Object.keys(q).sort(),['id','dom','question','options','correct_idx','explanation','short_explanation_en','question_th','options_th','explanation_th','explanation_detail'].sort());
 const field=name=>body.match(new RegExp(`\\*\\*${name}:\\*\\* (.+)`))[1].trim();
 assert.equal(r.source_id,`D1-UPDATE-${String(i+1).padStart(3,'0')}`);
 assert.equal(q.id,1264+i);assert.equal(q.dom,1);
 assert.equal(a.source_key,field('Correct Answer'));assert.equal(a.final_key,'ABCD'[q.correct_idx]);
 assert.equal(a.answer_verdict,a.source_key===a.final_key?'confirmed':'corrected');
 assert.equal(q.options.length,4);assert.equal(q.options_th.length,4);
 assert.equal(q.explanation_detail.incorrect.length,3);
 assert.deepEqual(q.explanation_detail.incorrect.map(r=>r.letter),[...'ABCD'].filter((_,idx)=>idx!==q.correct_idx));
 assert.equal(q.short_explanation_en,q.explanation_detail.correct.en);
 for(const lang of ['en','th']){
  const reasons=[q.explanation_detail.correct[lang],...q.explanation_detail.incorrect.map(r=>r[`text_${lang}`])];
  assert.ok(reasons.every(t=>typeof t==='string'&&t.trim().length>20));
  assert.ok(reasons.every(t=>(lang==='en'?q.explanation:q.explanation_th).includes(t)));
  assert.ok(q.explanation_detail.exam_tip?.[lang]);
 }
 assert.ok(a.sources.length&&a.changes.length);
 for(const ref of a.sources)assert.ok(/^https:\/\//.test(ref.url)&&ref.title&&ref.claim);
 const topic=field('Topic'),objective=objectives[topic];assert.ok(objective,topic);
 const line=source.slice(0,b.index).split('\n').length;
 return{id:q.id,domain:1,objective,target:q.question,
  source:{path:sourcePath,line,heading:`Question ${i+1}`,question:r.source_id},
  source_start:line,source_end:line+b[0].trimEnd().split('\n').length-1,source_sha256:hash,topic,
  supporting_claim:q.explanation_detail.correct.en,
  provenance:'User-supplied original bilingual practice item. Reviewed for English/Thai semantic parity, keyed answer and instructional per-option reasoning. Raw source retained.',
  review_status:'Model-assisted technical and bilingual desk review with primary-source references; independent qualified human acceptance not claimed.',
  review:{date:'2026-12-02',record:reviewPath,...a}};
});
const publishedPositions=new Map(previous.map((q,index)=>[q.id,index]));
const finalBank=[...existing,...records.map(r=>r.question)]
 .sort((a,b)=>(publishedPositions.get(a.id)??Infinity)-(publishedPositions.get(b.id)??Infinity));
assert.equal(new Set(finalBank.map(q=>q.id)).size,120);
// Insert before the D4 review block so its publisher can retain the unrelated prefix verbatim.
const unrelated=metadata.filter(m=>m.id<1264||m.id>1285);
const firstD4=unrelated.findIndex(m=>m.id===1134);assert.ok(firstD4>=0);
const finalMetadata=[...unrelated.slice(0,firstD4),...reviewedMetadata,...unrelated.slice(firstD4)];
assert.equal(new Set(finalMetadata.map(m=>m.id)).size,finalMetadata.length);
const header=text.slice(0,text.indexOf('const questions =')).replace('Question Count: 98','Question Count: 120');
const output=`${header}const questions = ${JSON.stringify(finalBank,null,2)};\nexport default questions;\n`;
// Preserve formatting of all old metadata by splicing out/adding only this batch's records.
const rawRecords=[...metadataText.matchAll(/^([ \t]*)\{\r?\n[ \t]*"id": (\d+),[\s\S]*?^\1\}(?=,?\r?$)/gm)];
assert.equal(rawRecords.length,metadata.length,'Unrecognized metadata formatting');
const kept=rawRecords.filter(m=>Number(m[2])<1264||Number(m[2])>1285).map(m=>({id:Number(m[2]),text:m[0]}));
const insertion=kept.findIndex(m=>m.id===1134);
const newBlocks=JSON.stringify(reviewedMetadata,null,2).slice(2,-2);
const metadataOutput='[\n'+[...kept.slice(0,insertion).map(m=>m.text),newBlocks,...kept.slice(insertion).map(m=>m.text)].join(',\n')+'\n]\n';
assert.deepEqual(JSON.parse(metadataOutput),finalMetadata);
fs.writeFileSync(bankPath,output);fs.writeFileSync(metadataPath,metadataOutput);
console.log('Published Domain 1 update: 22 new items; Domain 1 120; updated outline 402.');
