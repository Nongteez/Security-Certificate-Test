import assert from 'node:assert/strict';
import {test} from 'node:test';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {loadQuestionsForDomains,loadExamConfig} from '../js/core/question-loader.js';
import {createPracticeSession,createExamSession} from '../js/core/quiz-engine.js';
import {createStudySelection} from '../js/core/study-answers.js';
import certifications from '../data/certifications.js';
import versions from '../data/exam-versions.js';
import {renderExplanation2026Content,renderStudyExplanation2026Content,escapeHtml} from '../js/ui/components/explanation-2026.js';

const sourcePath='ISC2 Update 2026/Domain 1/ISC2_CC_Domain1_New_Update_22_Bilingual.md';
const source=fs.readFileSync(sourcePath,'utf8');
const blocks=[...source.matchAll(/^## Question (\d+)\r?\n([\s\S]*?)(?=^## Question |$(?![\s\S]))/gm)];
const reviews=JSON.parse(fs.readFileSync('content/isc2-cc-2026/questions/domain1-update22-reviewed.json','utf8'));
const bank=await loadQuestionsForDomains({vendorId:'isc2',certId:'cc',version:'next-bank',domainIds:[1,2,3,4,5]});
const config=await loadExamConfig('isc2','cc','next-bank');
const added=bank[1].filter(q=>q.id>=1264&&q.id<=1285).sort((a,b)=>a.id-b.id);
const metadata=JSON.parse(fs.readFileSync('data/certs/isc2/cc/versions/next-bank/question-metadata.json','utf8'));

test('all 22 reviewed items retain source keys, identity, provenance and correct explanation letters',()=>{
 assert.equal(blocks.length,22);assert.equal(reviews.length,22);assert.equal(added.length,22);
 for(const [i,q]of added.entries()){
  const r=reviews[i],m=metadata.find(m=>m.id===q.id);
  assert.equal(q.id,1264+i);assert.equal(q.dom,1);assert.deepEqual(q,r.question);
  assert.equal(r.source_id,`D1-UPDATE-${String(i+1).padStart(3,'0')}`);
  const sourceKey=blocks[i][2].match(/\*\*Correct Answer:\*\* ([A-D])/)[1];
  assert.equal(r.audit.source_key,sourceKey);assert.equal(r.audit.final_key,'ABCD'[q.correct_idx]);
  assert.equal(r.audit.answer_verdict,r.audit.source_key===r.audit.final_key?'confirmed':'corrected');
  assert.equal(m.source.path,sourcePath);assert.equal(m.source.question,r.source_id);
  assert.equal(m.source_sha256,createHash('sha256').update(source).digest('hex'));
  assert.ok(m.source_start>0&&m.source_end>=m.source_start);assert.match(m.objective,/^1\.[12345]$/);
  assert.deepEqual(m.review,r.audit?{date:'2026-12-02',record:'content/isc2-cc-2026/questions/domain1-update22-reviewed.json',...r.audit}:null);
  assert.ok(r.audit.sources.length&&r.audit.changes.length);
  for(const ref of r.audit.sources)assert.ok(/^https:\/\//.test(ref.url)&&ref.title&&ref.claim);
  assert.equal(q.options.length,4);assert.equal(q.options_th.length,4);
  assert.equal(new Set(q.options).size,4);assert.equal(new Set(q.options_th).size,4);
  assert.deepEqual(q.explanation_detail.incorrect.map(r=>r.letter),[...'ABCD'].filter((_,j)=>j!==q.correct_idx));
 }
});

test('all 22 English/Thai stems, individual reasons and teaching tips are complete in all language modes',()=>{
 assert.equal(added.length,22);
 for(const q of added){
  const d=q.explanation_detail;assert.match(q.question_th,/[ก-๙]/);
  assert.doesNotMatch(q.question+q.explanation+q.options.join(' '),/[ก-๙�]/);
  assert.doesNotMatch(JSON.stringify(q),/\ufffd/);assert.equal(q.short_explanation_en,d.correct.en);
  for(const lang of ['en','th']){
   const reasons=[d.correct[lang],...d.incorrect.map(r=>r[`text_${lang}`])];
   assert.equal(new Set(reasons).size,4);
   for(const t of reasons){assert.ok(t.trim().length>20);assert.ok((lang==='en'?q.explanation:q.explanation_th).includes(t));if(lang==='th')assert.match(t,/[ก-๙]/);}
   assert.ok(d.exam_tip[lang].length>20);
  }
  for(const lang of ['en','th','both'])for(const render of [renderExplanation2026Content,renderStudyExplanation2026Content]){
   const html=render(q,lang);
   for(const l of lang==='both'?['en','th']:[lang])for(const text of [d.correct[l],...d.incorrect.map(r=>r[`text_${l}`]),d.exam_tip[l]])assert.ok(html.includes(escapeHtml(text)),`${q.id} ${lang}`);
  }
 }
});

test('old Domain 1 records and legacy bank stay intact; all 402 questions have unique IDs/stems',()=>{
 const file='data/certs/isc2/cc/versions/next-bank/questions/domain-1.js';
 const old=execFileSync('git',['show',`HEAD:${file}`],{encoding:'utf8'});
 const before=JSON.parse(old.slice(old.indexOf('['),old.lastIndexOf(']')+1));
 assert.deepEqual(bank[1].filter(q=>q.id<1264).sort((a,b)=>a.id-b.id),before.filter(q=>q.id<1264).sort((a,b)=>a.id-b.id));
 for(let dom=1;dom<=5;dom++){
  const p=`data/certs/isc2/cc/versions/2026/questions/domain-${dom}.js`;
  assert.equal(fs.readFileSync(p,'utf8'),execFileSync('git',['show',`HEAD:${p}`],{encoding:'utf8'}));
 }
 const all=Object.values(bank).flat();assert.equal(all.length,402);assert.equal(metadata.length,402);
 assert.equal(new Set(all.map(q=>q.id)).size,402);assert.equal(new Set(metadata.map(m=>m.id)).size,402);
 for(const field of ['question','question_th'])assert.equal(new Set(all.map(q=>q[field].toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim())).size,402);
});

test('version card, Practice, Study and Exam load the 120-question Domain 1 bank',async()=>{
 assert.deepEqual(config.domains.map(d=>d.questionCount),[120,40,31,171,40]);
 assert.equal(config.domains[0].questionThCount,120);assert.equal(config.totalQuestions,402);
 assert.equal(versions.find(v=>v.id==='next-bank').questionCount,402);
 assert.deepEqual(createPracticeSession({questionsByDomain:bank,selectedDomainIds:[1],order:'all',questionCount:999}),bank[1]);
 const cert=certifications.find(c=>c.id==='isc2-cc');
 assert.deepEqual(await createStudySelection(cert,'next-bank',{selectedDomains:new Set([1]),order:'all',questionCount:999}),bank[1]);
 const exam=createExamSession({questionsByDomain:bank,examConfig:config});assert.equal(exam.length,125);assert.equal(new Set(exam.map(q=>q.id)).size,125);
});
