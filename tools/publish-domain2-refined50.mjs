import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

const sourcePath='content/isc2-cc-2026/questions/domain2-refined50.json';
const source=fs.readFileSync(sourcePath,'utf8'),batch=JSON.parse(source);
const base='data/certs/isc2/cc/versions/next-bank/';
const bankPath=base+'questions/domain-2.js',metaPath=base+'question-metadata.json';
const original=fs.readFileSync(bankPath,'utf8');
const previous=JSON.parse(original.slice(original.indexOf('['),original.lastIndexOf(']')+1));
const records=batch.records,bank=records.map(r=>r.question),ids=new Set(bank.map(q=>q.id));
assert.equal(bank.length,50);assert.equal(ids.size,50);
assert.deepEqual(previous.slice(0,40).map(q=>q.id),bank.slice(0,40).map(q=>q.id));
assert.ok(previous.every(q=>ids.has(q.id)));
const tally=key=>records.reduce((a,r)=>(a[r[key]]=(a[r[key]]||0)+1,a),{});
assert.deepEqual(tally('difficulty'),{medium:28,easy:15,hard:7});
assert.deepEqual(tally('objective'),{'2.1':13,'2.2':13,'2.3':12,'2.4':12});
for(const r of records){
 const q=r.question,d=q.explanation_detail;
 assert.equal(q.dom,2);assert.equal(q.options.length,4);assert.equal(q.options_th.length,4);
 assert.equal(new Set(q.options).size,4);assert.equal(new Set(q.options_th).size,4);
 assert.ok(Number.isInteger(q.correct_idx)&&q.correct_idx>=0&&q.correct_idx<4);
 assert.equal(d.incorrect.length,3);
 assert.deepEqual(d.incorrect.map(x=>x.letter),[...'ABCD'].filter((_,i)=>i!==q.correct_idx));
 assert.equal(q.short_explanation_en,d.correct.en);
 for(const lang of ['en','th'])for(const reason of [d.correct[lang],...d.incorrect.map(x=>x[`text_${lang}`])])assert.ok((lang==='en'?q.explanation:q.explanation_th).includes(reason));
 for(const ref of r.source_refs)assert.ok(batch.sources[ref]);
}
for(const dom of [1,3,4,5]){
 const txt=fs.readFileSync(base+`questions/domain-${dom}.js`,'utf8');
 const other=JSON.parse(txt.slice(txt.indexOf('['),txt.lastIndexOf(']')+1));
 assert.ok(other.every(q=>!ids.has(q.id)),'ID collision outside Domain 2');
}
const raw=fs.readFileSync(metaPath,'utf8'),metadata=JSON.parse(raw);
// Preserve every unrelated metadata record verbatim and in the same order.
const blocks=[...raw.matchAll(/^([ \t]*)\{\r?\n[ \t]*"id": (\d+),[\s\S]*?^\1\}(?=,?\r?$)/gm)];
assert.equal(blocks.length,metadata.length,'Unrecognized metadata formatting');
const current=new Map(metadata.map(m=>[m.id,m]));
const hash=createHash('sha256').update(source).digest('hex');
const updated=new Map(records.map(r=>{
 const q=r.question,old=current.get(q.id),prior=old?.previous_mapping??(old?{...old}:undefined);
 if(prior){delete prior.previous_mapping;delete prior.refinement;}
 return[q.id,{
  id:q.id,domain:2,objective:r.objective,topic:r.topic,difficulty:r.difficulty,
  target:q.question,source:{path:sourcePath,record:q.id},source_sha256:hash,
  mapping_provenance:sourcePath,source_sections:r.source_sections,source_refs:r.source_refs,
  keyword:r.keyword,ai_context:r.ai_context,
  provenance:r.origin==='refined-existing'?'Existing educational practice identity refined under user authorization.':'New original educational practice item authored to fill a coverage gap.',
  review_status:'Model-assisted technical and bilingual self-review; difficulty is an editorial estimate, not an official ISC2 calibration or independent human acceptance.',
  refinement:{date:batch.date,origin:r.origin,baseline_commit:batch.baseline_commit,baseline_domain2_sha256:batch.baseline_domain2_sha256},
  ...(prior?{previous_mapping:prior}:{})
 }];
}));
const output=blocks.map(b=>updated.has(Number(b[2]))?JSON.stringify(updated.get(Number(b[2])),null,2).split('\n').map(l=>'  '+l).join('\n'):b[0]);
for(const r of records)if(!current.has(r.question.id))output.push(JSON.stringify(updated.get(r.question.id),null,2).split('\n').map(l=>'  '+l).join('\n'));
const finalMetadata='[\n'+output.join(',\n')+'\n]\n';
const parsed=JSON.parse(finalMetadata);assert.equal(new Set(parsed.map(m=>m.id)).size,parsed.length);
assert.ok(parsed.filter(m=>m.domain===2).every(m=>ids.has(m.id)));
fs.writeFileSync(bankPath,'/**\n * ISC2 CC updated outline — Domain 2: Security Governance\n * 50 original practice items: 40 existing IDs refined and 10 coverage additions.\n * Editorial difficulty: Easy 15 / Medium 28 / Hard 7. Not official exam items.\n */\nconst questions = '+JSON.stringify(bank,null,2)+';\nexport default questions;\n');
fs.writeFileSync(metaPath,finalMetadata);
const lines=['# Domain 2 — Refined 50-question review copy','',
 '15 December 2026. Original practice aligned with the September 2026 outline; not official ISC2 exam questions. Difficulty is an editorial estimate. The first 40 IDs retain their previous relative order; IDs 1464–1473 are new.','',
 'Easy 15 / Medium 28 / Hard 7. GRC 13 / BC–DR 13 / Awareness 12 / Effectiveness 12.','',
 '| ID | Objective | Difficulty | Topic | Qualifier |','| --- | --- | --- | --- | --- |',
 ...records.map(r=>`| ${r.question.id} | ${r.objective} | ${r.difficulty} | ${r.topic} | ${r.keyword} |`),''];
for(const r of records){const q=r.question,d=q.explanation_detail;
 lines.push(`## Q${q.id} — ${r.topic}`,'',`Objective ${r.objective}; ${r.difficulty}; ${r.origin}; source sections ${r.source_sections}.`,'',q.question,'',q.question_th,'');
 for(let i=0;i<4;i++)lines.push(`${'ABCD'[i]}. ${q.options[i]} — ${q.options_th[i]}`);
 lines.push('',`**Answer: ${'ABCD'[q.correct_idx]}**`,'');
 for(let i=0;i<4;i++){const reason=i===q.correct_idx?{text_en:d.correct.en,text_th:d.correct.th}:d.incorrect.find(x=>x.letter==='ABCD'[i]);lines.push(`- ${'ABCD'[i]}: ${reason.text_en} / ${reason.text_th}`);}
 lines.push('',`**Tip:** ${d.exam_tip.en} / ${d.exam_tip.th}`,'');
}
fs.writeFileSync('docs/reviews/domain2-refined50-questions.md',lines.join('\n'));
console.log('Published Domain 2: 50 questions with bilingual reasoning and coverage metadata.');
