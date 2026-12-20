import fs from 'node:fs';
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createHash} from 'node:crypto';
import {loadQuestionsForDomains,loadExamConfig} from '../js/core/question-loader.js';
import {createPracticeSession,createExamSession} from '../js/core/quiz-engine.js';
import {createStudySelection} from '../js/core/study-answers.js';
import certifications from '../data/certifications.js';
import versions from '../data/exam-versions.js';
import {renderExplanation2026Content,renderStudyExplanation2026Content,escapeHtml} from '../js/ui/components/explanation-2026.js';

const base='data/certs/isc2/cc/versions/next-bank/';
const read=p=>fs.readFileSync(p,'utf8'),sha=s=>createHash('sha256').update(s).digest('hex');
const report=JSON.parse(read('docs/reviews/domain1-set2-50-coverage.json'));
const source=read(report.source),metadata=JSON.parse(read(base+'question-metadata.json'));
const blocks=[...source.matchAll(/^## Question (\d+)\r?\n([\s\S]*?)(?=^## Question |$(?![\s\S]))/gm)];
const bank=await loadQuestionsForDomains({vendorId:'isc2',certId:'cc',version:'next-bank',domainIds:[1,2,3,4,5]});
const config=await loadExamConfig('isc2','cc','next-bank');
const isNew=q=>q.id>=1474&&q.id<=1523;
const added=bank[1].filter(isNew).sort((a,b)=>a.id-b.id);

test('the original 150 Domain 1 raw records and order reconstruct the exact starting bank',()=>{
 const text=read(base+'questions/domain-1.js'),start=text.indexOf('['),end=text.lastIndexOf(']');
 const old=[...text.slice(start+1,end).matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)].filter(m=>!isNew(JSON.parse(m[0])));
 assert.equal(old.length,150);
 const restored=(text.slice(0,start+1)+'\n'+old.map(m=>m[0]).join(',\n')+'\n'+text.slice(end)).replace('Question Count: 200','Question Count: 150');
 assert.equal(sha(restored),report.baseline_domain1_sha256);
 assert.equal(sha(JSON.stringify(metadata.slice(0,590))),report.baseline_metadata_records_sha256);
});

test('the previous 42-item encouraging opening stays intact; prior 2 / new 1 follows without lost or repeated questions',()=>{
 assert.ok(bank[1].slice(0,42).every(q=>!isNew(q)));
 const isOriginalEasy=q=>q.id>=1286&&q.id<=1315;
 for(let r=0;r<6;r++)assert.deepEqual(bank[1].slice(r*7,r*7+7).map(isOriginalEasy),[true,true,true,false,true,true,false]);
 for(let i=0;i<50;i++)assert.deepEqual(bank[1].slice(42+i*3,45+i*3).map(isNew),[false,false,true]);
 assert.equal(bank[1].slice(192).length,8);assert.ok(bank[1].slice(192).every(q=>!isNew(q)));
 assert.deepEqual(bank[1].filter(isNew).map(q=>q.id),Array.from({length:50},(_,i)=>1474+i));
 assert.equal(new Set(bank[1].map(q=>q.id)).size,200);
});

test('all 50 source EN/TH stems, four options, answer keys, vocabulary and memory tips remain synchronized',()=>{
 assert.equal(blocks.length,50);assert.equal(added.length,50);assert.equal(report.records.length,50);
 for(const [i,q]of added.entries()){
   const body=blocks[i][2],field=n=>body.split(/\r?\n/).find(l=>l.startsWith(`**${n}:** `)).slice(`**${n}:** `.length).trim();
   const opts=[...body.split('### Options')[1].split('**Correct Answer')[0].matchAll(/^- ([A-D])\. (.+?) — (.+)\r?$/gm)];
   assert.equal(q.id,1474+i);assert.equal(q.dom,1);assert.equal(q.question,field('Question (EN)'));assert.equal(q.question_th,field('Question (TH)'));
   assert.deepEqual(q.options,opts.map(o=>o[2]));assert.deepEqual(q.options_th,opts.map(o=>o[3]));
   assert.equal(field('Correct Answer (EN)'),`${'ABCD'[q.correct_idx]}. ${q.options[q.correct_idx]}`);
   assert.equal(field('Correct Answer (TH)'),`${'ABCD'[q.correct_idx]}. ${q.options_th[q.correct_idx]}`);
   assert.equal(q.explanation_detail.exam_tip.th,field('Memory Tip'));
   assert.deepEqual(q.vocabulary,[...body.split('### Vocabulary')[1].split('**Memory Tip')[0].matchAll(/^- (.+?) — (.+)\r?$/gm)].map(m=>({en:m[1],th:m[2]})));
   const r=report.records[i],m=metadata.find(m=>m.id===q.id);
   assert.equal(r.answer_verdict,'confirmed');assert.equal(r.source_key,'ABCD'[q.correct_idx]);assert.equal(r.final_key,r.source_key);
   assert.equal(m.source.path,report.source);assert.equal(m.source.question,`D1-SET2-${String(i+1).padStart(3,'0')}`);assert.equal(m.source_sha256,sha(source));
   assert.equal(source.split('\n')[m.source_start-1].trim(),`## Question ${blocks[i][1]}`);assert.equal(m.objective,field('Learning Objective'));
   assert.deepEqual(m.review,{date:'2026-12-20',record:'docs/reviews/domain1-set2-50-coverage.json',...r});
 }
 assert.deepEqual(added.reduce((r,q)=>(r[q.difficulty]=(r[q.difficulty]||0)+1,r),{}),{easy:14,medium:25,'medium-plus':11});
});

test('Thai reasons retain source wording except the one documented restoration-evidence clarification',()=>{
 for(const [i,q]of added.entries()){
   const lines=blocks[i][2].split('### Explanation (TH)')[1].split('### Vocabulary')[0].split(/\r?\n/).filter(l=>/^- [A-D]\. /.test(l));
   for(let j=0;j<4;j++){
     const prefix=`- ${'ABCD'[j]}. ${q.options[j]} — ${q.options_th[j]} — ${j===q.correct_idx?'ถูก':'ผิด'}: `;
     assert.ok(lines[j].startsWith(prefix));
     const actual=j===q.correct_idx?q.explanation_detail.correct.th:q.explanation_detail.incorrect.find(r=>r.letter==='ABCD'[j]).text_th;
     if(i===8&&j===q.correct_idx){assert.equal(report.records[i].editorial_changes[0].before,lines[j].slice(prefix.length).trim());assert.equal(actual,report.records[i].editorial_changes[0].after);}
     else assert.equal(actual,lines[j].slice(prefix.length).trim());
   }
 }
 assert.equal(report.records.flatMap(r=>r.editorial_changes).length,1);
});

test('all 200 new option reasons render completely in EN / TH / EN+TH and retain their correct letters',()=>{
 for(const q of added){
   const d=q.explanation_detail;assert.equal(q.short_explanation_en,d.correct.en);assert.equal(d.incorrect.length,3);
   assert.deepEqual(d.incorrect.map(r=>r.letter),[...'ABCD'].filter((_,j)=>j!==q.correct_idx));
   assert.doesNotMatch(q.question+q.explanation+q.options.join(' '),/[ก-๙�]/);assert.doesNotMatch(JSON.stringify(q),/�/);
   assert.equal(new Set([d.correct.en,...d.incorrect.map(r=>r.text_en)]).size,4);
   assert.equal(new Set(q.options).size,4);assert.equal(new Set(q.options_th).size,4);
   for(const lang of ['en','th','both'])for(const render of [renderExplanation2026Content,renderStudyExplanation2026Content]){
     const html=render(q,lang);
     for(const code of lang==='both'?['en','th']:[lang])for(const text of [d.correct[code],...d.incorrect.map(r=>r[`text_${code}`]),d.exam_tip[code]])assert.ok(html.includes(escapeHtml(text)),`${q.id} ${lang}`);
   }
 }
});

test('academic boundaries and reference mapping match the reviewed technical distinctions',()=>{
 assert.deepEqual(report.records[32].reference_ids,['csf']);assert.equal(added[32].options[added[32].correct_idx],'Govern');
 assert.deepEqual(report.records[27].reference_ids,['iso27001']);assert.deepEqual(report.records[49].reference_ids,['iso27002']);
 assert.deepEqual(report.records[3].reference_ids,['cis']);assert.deepEqual(report.records[45].reference_ids,['benchmarks']);
 assert.match(added[8].explanation_detail.correct.en,/tested conditions/);assert.match(added[33].explanation_detail.correct.en,/does not alone prove/);
 assert.match(added[34].explanation_detail.correct.en,/properly bound and controlled/);assert.match(added[42].explanation_detail.correct.en,/partial/);
 assert.match(added[17].explanation_detail.correct.en,/without guaranteeing/);
});

test('all other current and legacy banks, vocabulary files, original source and runtime code remain untouched',()=>{
 for(const [path,hash]of Object.entries(report.protected_hashes))assert.equal(sha(fs.readFileSync(path)),hash,path);
});

test('Current count 640, Domain 1 200, sequential Practice/Study, Random and 125-question Exam work through real loaders',async()=>{
 assert.deepEqual(config.domains.map(d=>d.questionCount),[200,50,150,200,40]);assert.equal(config.totalQuestions,640);assert.equal(config.domains[0].questionThCount,200);
 assert.equal(versions.find(v=>v.id==='next-bank').questionCount,640);
 const all=Object.values(bank).flat();assert.equal(all.length,640);assert.equal(metadata.length,640);assert.equal(new Set(all.map(q=>q.id)).size,640);assert.equal(new Set(metadata.map(m=>m.id)).size,640);
 for(const field of ['question','question_th'])assert.equal(new Set(all.map(q=>q[field].toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim())).size,640);
 assert.deepEqual(createPracticeSession({questionsByDomain:bank,selectedDomainIds:[1],order:'all',questionCount:999}),bank[1]);
 assert.deepEqual(await createStudySelection(certifications.find(c=>c.id==='isc2-cc'),'next-bank',{selectedDomains:new Set([1]),order:'all',questionCount:999}),bank[1]);
 const saved=Math.random;let random;try{Math.random=()=>0;random=createPracticeSession({questionsByDomain:bank,selectedDomainIds:[1],order:'random',questionCount:999});}finally{Math.random=saved;}
 assert.deepEqual(random,[...bank[1].slice(1),bank[1][0]]);
 const exam=createExamSession({questionsByDomain:bank,examConfig:config});assert.equal(exam.length,125);assert.equal(new Set(exam.map(q=>q.id)).size,125);
});
