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
const report=JSON.parse(read('docs/reviews/domain3-mixedv2-50-coverage.json'));
const source=read(report.source),metadata=JSON.parse(read(base+'question-metadata.json'));
const blocks=[...source.matchAll(/^## Question (D3-\d{3})\r?\n([\s\S]*?)(?=^## Question |$(?![\s\S]))/gm)];
const bank=await loadQuestionsForDomains({vendorId:'isc2',certId:'cc',version:'next-bank',domainIds:[1,2,3,4,5]});
const config=await loadExamConfig('isc2','cc','next-bank');
const isNew=q=>q.id>=1524&&q.id<=1573;
const added=bank[3].filter(isNew).sort((a,b)=>a.id-b.id);

test('all 150 prior Domain 3 raw records, content and relative order reconstruct the exact starting bank',()=>{
 const text=read(base+'questions/domain-3.js'),start=text.indexOf('['),end=text.lastIndexOf(']');
 const old=[...text.slice(start+1,end).matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)].filter(m=>!isNew(JSON.parse(m[0])));
 assert.equal(old.length,150);
 const restored=(text.slice(0,start+1)+'\n'+old.map(m=>m[0]).join(',\n')+'\n'+text.slice(end))
   .replace('200 practice items: 150 prior items plus 50 Mixed Practice V2 items.','150 practice items: 31 original plus 60 mixed-level, 30 keyword and 29 Easy items.');
 assert.equal(sha(restored),report.baseline_domain3_sha256);
 assert.equal(sha(JSON.stringify(metadata.slice(0,640))),report.baseline_metadata_records_sha256);
});

test('the first 66 encouraging items stay in place and the new cohort is evenly mixed with one or two prior questions',()=>{
 const old=bank[3].filter(q=>!isNew(q));assert.deepEqual(bank[3].slice(0,66),old.slice(0,66));
 let priorCount=0,newCount=0;
 for(const q of bank[3].slice(66)){
   if(!isNew(q)){priorCount++;continue;}
   newCount++;assert.ok(priorCount===1||priorCount===2,`Prior run ${priorCount} before ${q.id}`);priorCount=0;
   const prefix=bank[3].slice(66,bank[3].indexOf(q)+1),actual=prefix.filter(q=>!isNew(q)).length;
   assert.ok(Math.abs(actual-newCount*84/50)<1,'Prior cohort should stay evenly distributed');
 }
 assert.equal(newCount,50);assert.equal(priorCount,0);
 assert.deepEqual(bank[3].filter(isNew).map(q=>q.id),Array.from({length:50},(_,i)=>1524+i));assert.equal(new Set(bank[3].map(q=>q.id)).size,200);
});

test('source bilingual questions, option order, keys, Thai reasons, vocabulary and learning aids are preserved',()=>{
 assert.equal(blocks.length,50);assert.equal(added.length,50);assert.equal(report.records.length,50);
 for(const [i,q]of added.entries()){
   const body=blocks[i][2];
   const section=name=>{const m=[...body.matchAll(/^### (.+)\r?\n([\s\S]*?)(?=^### |$(?![\s\S]))/gm)].find(m=>m[1]===name);assert.ok(m,name);return m[2].trim().replace(/\n\s*---\s*$/,'').trim();};
   assert.equal(q.id,1524+i);assert.equal(q.dom,3);
   if(i===0){const change=report.records[i].editorial_changes[0];assert.equal(change.before,section('Question (EN)'));assert.equal(q.question,change.after);assert.match(q.question,/^An enabled account/);}
   else assert.equal(q.question,section('Question (EN)'));
   assert.equal(q.question_th,section('Question (TH)'));
   assert.deepEqual(q.options,[...section('Options (EN)').matchAll(/^([A-D])\. (.+)$/gm)].map(m=>m[2]));
   assert.deepEqual(q.options_th,[...section('Options (TH)').matchAll(/^([A-D])\. (.+)$/gm)].map(m=>m[2]));
   const answer=section('Correct Answer').split(/\r?\n/);assert.equal('ABCD'[q.correct_idx],answer[0]);assert.equal(`EN: ${q.options[q.correct_idx]}`,answer[1]);assert.equal(`TH: ${q.options_th[q.correct_idx]}`,answer[2]);
   const reasons=[...section('Explanation').matchAll(/^- ([A-D])\. (.+?) — (ถูก|ไม่ถูก): (.+)$/gm)];assert.equal(reasons.length,4);
   for(let j=0;j<4;j++){const r=j===q.correct_idx?q.explanation_detail.correct.th:q.explanation_detail.incorrect.find(r=>r.letter==='ABCD'[j]).text_th;assert.equal(r,reasons[j][4]);assert.equal(reasons[j][3],j===q.correct_idx?'ถูก':'ไม่ถูก');}
   assert.equal(q.thinking_guide_th,section('Thinking Guide'));assert.equal(q.explanation_detail.exam_tip.th,section('Memory Tip'));
   assert.deepEqual(q.vocabulary,[...section('Vocabulary').matchAll(/^- (.+?) \| (.+?) \| (.+)$/gm)].map(m=>({en:m[1],pronunciation_th:m[2],th:m[3]})));
   const m=metadata.find(m=>m.id===q.id),r=report.records[i];
   assert.equal(m.source.path,report.source);assert.equal(m.source.question,`D3-${120+i}`);assert.equal(m.source_sha256,sha(source));
   assert.equal(source.split('\n')[m.source_start-1].trim(),`## Question ${m.source.question}`);
   assert.equal(m.objective,body.match(/^Exam Objective: (.+)$/m)[1]);assert.equal(m.source_difficulty,body.match(/^Difficulty: (.+)$/m)[1]);
   assert.equal(r.answer_verdict,'confirmed');assert.equal(r.source_key,'ABCD'[q.correct_idx]);assert.equal(r.final_key,r.source_key);
   assert.deepEqual(m.review,{date:'2026-12-20',record:'docs/reviews/domain3-mixedv2-50-coverage.json',...r});
 }
 assert.equal(report.records.flatMap(r=>r.editorial_changes).length,1);
 assert.deepEqual(added.reduce((r,q)=>(r[q.difficulty]=(r[q.difficulty]||0)+1,r),{}),{'easy-medium':20,easy:15,medium:15});
});

test('all 200 new option reasons remain attached to the correct letters and render completely in EN / TH / both',()=>{
 for(const q of added){const d=q.explanation_detail;
   assert.equal(d.incorrect.length,3);assert.equal(q.short_explanation_en,d.correct.en);assert.deepEqual(d.incorrect.map(r=>r.letter),[...'ABCD'].filter((_,j)=>j!==q.correct_idx));
   assert.equal(new Set([d.correct.en,...d.incorrect.map(r=>r.text_en)]).size,4);assert.equal(new Set(q.options).size,4);assert.equal(new Set(q.options_th).size,4);
   assert.doesNotMatch(q.question+q.explanation+q.options.join(' '),/[ก-๙�]/);assert.doesNotMatch(JSON.stringify(q),/�/);
   for(const lang of ['en','th','both'])for(const render of [renderExplanation2026Content,renderStudyExplanation2026Content]){
     const html=render(q,lang);for(const code of lang==='both'?['en','th']:[lang])for(const text of [d.correct[code],...d.incorrect.map(r=>r[`text_${code}`]),d.exam_tip[code]])assert.ok(html.includes(escapeHtml(text)),`${q.id} ${lang}`);
   }
 }
});

test('reviewed protocol, duty-separation and policy-evaluation distinctions are explicit and source keys remain correct',()=>{
 const q=n=>added[n-120];
 assert.equal(q(126).options[q(126).correct_idx],'SCIM');assert.equal(q(129).options[q(129).correct_idx],'OpenID Connect');
 assert.equal(q(153).options[q(153).correct_idx],'SAML');assert.equal(q(162).options[q(162).correct_idx],'OAuth 2.0');
 assert.equal(q(122).options[q(122).correct_idx],'Static separation of duties');assert.equal(q(168).options[q(168).correct_idx],'Dynamic separation of duties');
 assert.equal(q(144).options[q(144).correct_idx],'Access is allowed');assert.equal(q(160).options[q(160).correct_idx],'Write is denied');
 assert.match(q(144).explanation_detail.correct.en,/not universally override/);assert.match(q(160).explanation_detail.correct.en,/explicitly/);
 assert.match(q(132).explanation_detail.correct.en,/not equivalent to preventing/);assert.match(q(150).explanation_detail.correct.en,/authorized process/);
 assert.match(q(133).explanation_detail.correct.en,/Existing session behavior depends/);
});

test('other Current and Legacy banks, Vocabulary, raw source and runtime code stay byte-for-byte unchanged',()=>{
 for(const [path,hash]of Object.entries(report.protected_hashes))assert.equal(sha(fs.readFileSync(path)),hash,path);
});

test('Current count 690 and Domain 3 200 load normally in sequential Practice/Study, Random and 125-question Exam',async()=>{
 assert.deepEqual(config.domains.map(d=>d.questionCount),[200,50,200,200,40]);assert.equal(config.totalQuestions,690);assert.equal(config.domains[2].questionThCount,200);
 assert.equal(versions.find(v=>v.id==='next-bank').questionCount,690);
 const all=Object.values(bank).flat();assert.equal(all.length,690);assert.equal(metadata.length,690);assert.equal(new Set(all.map(q=>q.id)).size,690);assert.equal(new Set(metadata.map(m=>m.id)).size,690);
 for(const f of ['question','question_th'])assert.equal(new Set(all.map(q=>q[f].toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim())).size,690);
 assert.deepEqual(createPracticeSession({questionsByDomain:bank,selectedDomainIds:[3],order:'all',questionCount:999}),bank[3]);
 assert.deepEqual(await createStudySelection(certifications.find(c=>c.id==='isc2-cc'),'next-bank',{selectedDomains:new Set([3]),order:'all',questionCount:999}),bank[3]);
 const saved=Math.random;let random;try{Math.random=()=>0;random=createPracticeSession({questionsByDomain:bank,selectedDomainIds:[3],order:'random',questionCount:999});}finally{Math.random=saved;}
 assert.deepEqual(random,[...bank[3].slice(1),bank[3][0]]);
 const exam=createExamSession({questionsByDomain:bank,examConfig:config});assert.equal(exam.length,125);assert.equal(new Set(exam.map(q=>q.id)).size,125);
});
