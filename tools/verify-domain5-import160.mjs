import fs from 'node:fs';
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {batches,parseBatch} from './domain5-import160-source.mjs';
import {bankPath,metadataPath,coveragePath,oldHeader,newHeader,sha,buildQuestions,arrange} from './import-domain5-import160.mjs';
import {loadQuestionsForDomains,loadExamConfig} from '../js/core/question-loader.js';
import {createPracticeSession,createExamSession} from '../js/core/quiz-engine.js';
import {createStudySelection} from '../js/core/study-answers.js';
import certifications from '../data/certifications.js';
import versions from '../data/exam-versions.js';
import {renderExplanation2026Content,renderStudyExplanation2026Content,escapeHtml} from '../js/ui/components/explanation-2026.js';

const read=p=>fs.readFileSync(p,'utf8'),report=JSON.parse(read(coveragePath)),metadata=JSON.parse(read(metadataPath));
const source=batches.flatMap(b=>parseBatch(b).records),isNew=q=>q.id>=1574&&q.id<=1733;
const bank=await loadQuestionsForDomains({vendorId:'isc2',certId:'cc',version:'next-bank',domainIds:[1,2,3,4,5]});
const added=bank[5].filter(isNew).sort((a,b)=>a.id-b.id),config=await loadExamConfig('isc2','cc','next-bank');
const text=read(bankPath),start=text.indexOf('['),end=text.lastIndexOf(']');
const raw=[...text.slice(start+1,end).matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)].map(m=>({raw:m[0],q:JSON.parse(m[0])}));

test('original 40 raw records and relative order reconstruct the exact original bank; prior metadata preserved',()=>{
 const old=raw.filter(r=>!isNew(r.q));assert.equal(old.length,40);
 const nl=text.includes('\r\n')?'\r\n':'\n';
 const restored=(text.slice(0,start+1)+nl+old.map(r=>r.raw).join(','+nl)+nl+text.slice(end)).replace(newHeader,oldHeader);
 assert.equal(sha(restored),report.baseline_domain5_sha256);
 assert.equal(sha(JSON.stringify(metadata.slice(0,690))),report.baseline_metadata_records_sha256);
});

test('all 160 source stems, choices, keys, Thai reasons, vocabulary and tips preserved except six documented wording fields',()=>{
 assert.equal(source.length,160);assert.equal(added.length,160);assert.equal(report.records.length,160);
 for(const [i,q]of added.entries()){
  const r=source[i],review=report.records[i];assert.equal(q.id,r.id);assert.equal(q.dom,5);
  for(const field of ['question','question_th']){const edit=review.editorial_changes.find(e=>e.field===field);assert.equal(edit?.before??q[field],r[field]);if(edit)assert.equal(q[field],edit.after);}
  assert.deepEqual(q.options,r.options);assert.deepEqual(q.options_th,r.options_th);assert.equal(q.correct_idx,r.correct_idx);
  for(let j=0;j<4;j++)assert.equal(j===q.correct_idx?q.explanation_detail.correct.th:q.explanation_detail.incorrect.find(r=>r.letter==='ABCD'[j]).text_th,r.reasons_th[j]);
  assert.deepEqual(q.vocabulary,r.vocabulary);assert.equal(q.explanation_detail.exam_tip.th,r.memory_tip);
  const m=metadata.find(m=>m.id===q.id),batch=report.sources.find(s=>s.batch===r.batch);
  assert.equal(m.source.path,r.source_path);assert.equal(m.source.line,r.source_line);assert.equal(m.source_start,r.source_line);assert.equal(m.source_end,r.source_end);
  assert.equal(m.source.heading,r.source_heading);assert.equal(read(r.source_path).split('\n')[m.source_start-1].trim(),`## ${r.source_heading}`);
  assert.equal(m.source_sha256,batch.sha256);assert.equal(m.source_difficulty,r.source_difficulty);assert.match(m.objective,/^5\.[1-5]$/);
  assert.equal(review.source_key,'ABCD'[q.correct_idx]);assert.equal(review.final_key,review.source_key);assert.equal(review.answer_verdict,'confirmed');
  assert.deepEqual(m.review,{date:report.date,record:coveragePath,...review});
 }
 assert.equal(report.records.flatMap(r=>r.editorial_changes).length,6);
 assert.deepEqual(buildQuestions().added,added);
 assert.deepEqual(added.reduce((a,q)=>(a[q.difficulty]=(a[q.difficulty]||0)+1,a),{}),report.difficulty_counts);
 for(const b of batches)assert.equal(report.records.filter(r=>r.batch===b.key).length,b.count);
});

test('warmup 3 Easy / 1 other / 2 Easy / 1 other and at most two other items between Easy throughout remaining bank',()=>{
 assert.deepEqual(bank[5].slice(0,7).map(q=>q.difficulty==='easy'),[true,true,true,false,true,true,false]);
 let run=0,easy=0;for(const q of bank[5]){if(q.difficulty==='easy'){easy++;run=0;}else{run++;assert.ok(run<=2,`Other run before ${q.id}: ${run}`);}}
 assert.equal(easy,77);assert.equal(bank[5].at(-1).difficulty,'easy');
 const old=raw.filter(r=>!isNew(r.q)),fresh=added.map(q=>({q,batch:report.records.find(r=>r.id===q.id).batch}));
 assert.deepEqual(arrange(old,fresh).map(r=>r.q.id),bank[5].map(q=>q.id));
 assert.equal(new Set(bank[5].map(q=>q.id)).size,200);
 const easyBatches=bank[5].filter(q=>q.difficulty==='easy').map(q=>report.records.find(r=>r.id===q.id).batch);
 assert.deepEqual(easyBatches.slice(0,62),Array.from({length:62},(_,i)=>i%2?'v3-50':'easy60'));
});

test('all 640 option reasons are letter-correct and render completely in both renderers and EN / TH / EN+TH',()=>{
 for(const q of added){const d=q.explanation_detail;
  assert.equal(d.incorrect.length,3);assert.equal(q.short_explanation_en,d.correct.en);
  assert.deepEqual(d.incorrect.map(r=>r.letter),[...'ABCD'].filter((_,j)=>j!==q.correct_idx));
  assert.equal(new Set([d.correct.en,...d.incorrect.map(r=>r.text_en)]).size,4);assert.equal(new Set(q.options).size,4);assert.equal(new Set(q.options_th).size,4);
  assert.doesNotMatch(q.question+q.explanation+q.options.join(' '),/[ก-๙�]/);assert.doesNotMatch(JSON.stringify(q),/�|undefined|\*\*/);
  for(const lang of ['en','th','both'])for(const render of [renderExplanation2026Content,renderStudyExplanation2026Content]){
   const html=render(q,lang);for(const code of lang==='both'?['en','th']:[lang])for(const t of [d.correct[code],...d.incorrect.map(r=>r[`text_${code}`]),d.exam_tip[code]])assert.ok(html.includes(escapeHtml(t)),`${q.id} ${lang}`);
  }
 }
});

test('reviewed distinctions avoid masking authorization confusion and absolute cryptographic or risk claims',()=>{
 const q=(batch,n)=>added.find(q=>q.id===source.find(r=>r.batch===batch&&r.number===n).id);
 assert.match(q('v3-50',39).question,/may query.*unmasked/);assert.match(q('v3-50',39).short_explanation_en,/query results.*stored underlying/);
 assert.match(q('v3-50',13).question,/Which device/);assert.match(q('v3-50',22).question,/without a complete application redesign/);
 assert.equal(q('v3-50',14).options[q('v3-50',14).correct_idx],'CVSS');assert.match(q('v3-50',14).short_explanation_en,/not.*overall risk/);
 assert.equal(q('v3-50',21).options[q('v3-50',21).correct_idx],'CVE');assert.match(q('v3-50',21).short_explanation_en,/not a severity score/);
 assert.match(q('v3-50',24).short_explanation_en,/bypass paths are blocked/);assert.match(q('v3-50',49).short_explanation_en,/not confidentiality/);
 assert.match(q('practice50',33).short_explanation_en,/potential weakness.*validated/);assert.match(q('practice50',38).short_explanation_en,/trusted reference.*not.*provenance/);
 assert.match(q('practice50',40).short_explanation_en,/active hold/);assert.match(q('easy60',7).short_explanation_en,/prerequisites and verification/);
});

test('other Current and Legacy banks, Vocabulary, raw sources and runtime code stay byte-for-byte unchanged',()=>{
 for(const [path,hash]of Object.entries(report.protected_hashes))assert.equal(sha(fs.readFileSync(path)),hash,path);
});

test('850 Current questions / Domain 5 200 load in sequential Practice, Study, unchanged Random and 125-item Exam',async()=>{
 assert.deepEqual(config.domains.map(d=>d.questionCount),[200,50,200,200,200]);assert.equal(config.totalQuestions,850);assert.equal(config.domains[4].questionThCount,200);
 assert.equal(versions.find(v=>v.id==='next-bank').questionCount,850);
 const all=Object.values(bank).flat();assert.equal(all.length,850);assert.equal(metadata.length,850);assert.equal(new Set(all.map(q=>q.id)).size,850);assert.equal(new Set(metadata.map(m=>m.id)).size,850);
 for(const f of ['question','question_th'])assert.equal(new Set(all.map(q=>q[f].toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim())).size,850);
 assert.deepEqual(createPracticeSession({questionsByDomain:bank,selectedDomainIds:[5],order:'all',questionCount:999}),bank[5]);
 assert.deepEqual(await createStudySelection(certifications.find(c=>c.id==='isc2-cc'),'next-bank',{selectedDomains:new Set([5]),order:'all',questionCount:999}),bank[5]);
 const saved=Math.random;let random;try{Math.random=()=>0;random=createPracticeSession({questionsByDomain:bank,selectedDomainIds:[5],order:'random',questionCount:999});}finally{Math.random=saved;}
 assert.deepEqual(random,[...bank[5].slice(1),bank[5][0]]);
 const exam=createExamSession({questionsByDomain:bank,examConfig:config});assert.equal(exam.length,125);assert.equal(new Set(exam.map(q=>q.id)).size,125);
});
