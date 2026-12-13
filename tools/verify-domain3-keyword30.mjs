import assert from 'node:assert/strict';
import {test} from 'node:test';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {loadQuestionsForDomains,loadExamConfig} from '../js/core/question-loader.js';
import {createPracticeSession,createExamSession} from '../js/core/quiz-engine.js';
import {createStudySelection} from '../js/core/study-answers.js';
import certifications from '../data/certifications.js';
import versions from '../data/exam-versions.js';
import {renderExplanation2026Content,renderStudyExplanation2026Content,escapeHtml} from '../js/ui/components/explanation-2026.js';

const base='data/certs/isc2/cc/versions/next-bank/';
const read=p=>fs.readFileSync(p,'utf8');
const sha=s=>createHash('sha256').update(s).digest('hex');
const bank=await loadQuestionsForDomains({vendorId:'isc2',certId:'cc',version:'next-bank',domainIds:[1,2,3,4,5]});
const config=await loadExamConfig('isc2','cc','next-bank');
const isNew=q=>q.id>=1405&&q.id<=1434;
const added=bank[3].filter(isNew).sort((a,b)=>a.id-b.id);
const sourcePath='ISC2 Update 2026/Domain 3/ISC2_CC_Domain3_2026_30_Keyword_Questions.md';
const source=read(sourcePath);
const blocks=[...source.matchAll(/^## Question (D3-\d{3})\r?\n([\s\S]*?)(?=^## Question |$(?![\s\S]))/gm)];
const metadata=JSON.parse(read(base+'question-metadata.json'));

test('all previous 91 Domain 3 raw records and their relative order reconstruct the exact starting bank',()=>{
  const text=read(base+'questions/domain-3.js'),start=text.indexOf('['),end=text.lastIndexOf(']');
  const records=[...text.slice(start+1,end).matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)].filter(m=>JSON.parse(m[0]).id<1405);
  assert.equal(records.length,91);
  const restored=(text.slice(0,start+1)+'\n'+records.map(m=>m[0]).join(',\n')+'\n'+text.slice(end))
    .replace('150 practice items: 31 original plus 60 mixed-level, 30 keyword and 29 Easy items.','91 practice items: 31 existing plus 60 user-supplied mixed-difficulty items.');
  assert.equal(sha(restored),'36957866aa98f38b0f2d82b1e6bc090b5066135cb075f3c8ab3b4cc82492cfc5');
  assert.equal(sha(JSON.stringify(metadata.slice(0,521))),'2d7c7723edb7f6f68daaa44e5acabc3000b8b51c80f2f64379add35dcb7b84b7');
});

test('the first 25-item Easy opening is retained and keyword items are interleaved after two subsequent prior items',()=>{
  const previous=bank[3].filter(q=>q.id<1435);
  assert.ok(previous.slice(0,25).every(q=>!isNew(q)));
  for(let i=0;i<30;i++)assert.deepEqual(previous.slice(25+i*3,28+i*3).map(isNew),[false,false,true]);
  assert.equal(previous.slice(115).length,6);assert.ok(previous.slice(115).every(q=>!isNew(q)));
  assert.deepEqual(previous.filter(isNew).map(q=>q.id),Array.from({length:30},(_,i)=>1405+i));
  assert.deepEqual(added.reduce((r,q)=>(r[q.difficulty]=(r[q.difficulty]||0)+1,r),{}),{'easy-medium':21,medium:9});
});

test('all 30 source bilingual stems, option order, keys, Thai reasons, keyword guides and vocabulary are retained',()=>{
  assert.equal(added.length,30);assert.equal(blocks.length,30);
  for(const [i,q]of added.entries()){
    const body=blocks[i][2];
    const section=name=>{const m=[...body.matchAll(/^### (.+)\r?\n([\s\S]*?)(?=^### |$(?![\s\S]))/gm)].find(m=>m[1]===name);assert.ok(m);return m[2].trim().replace(/\n\s*---\s*$/,'').trim();};
    assert.equal(q.id,1405+i);assert.equal(q.dom,3);assert.equal(q.question,section('Question (EN)'));assert.equal(q.question_th,section('Question (TH)'));
    assert.deepEqual(q.options,[...section('Options (EN)').matchAll(/^([A-D])\. (.+)$/gm)].map(m=>m[2]));
    assert.deepEqual(q.options_th,[...section('Options (TH)').matchAll(/^([A-D])\. (.+)$/gm)].map(m=>m[2]));
    const answer=section('Correct Answer').split(/\r?\n/);assert.equal('ABCD'[q.correct_idx],answer[0]);assert.equal(`EN: ${q.options[q.correct_idx]}`,answer[1]);assert.equal(`TH: ${q.options_th[q.correct_idx]}`,answer[2]);
    const reasons=[...section('Explanation').matchAll(/^- ([A-D])\. (.+?) — (ถูก|ไม่ถูก): (.+)$/gm)];assert.equal(reasons.length,4);
    for(let j=0;j<4;j++){const r=j===q.correct_idx?q.explanation_detail.correct.th:q.explanation_detail.incorrect.find(r=>r.letter==='ABCD'[j]).text_th;assert.equal(r,reasons[j][4]);assert.equal(reasons[j][3],j===q.correct_idx?'ถูก':'ไม่ถูก');}
    assert.equal(q.thinking_guide_th,section('Thinking Guide'));assert.equal(q.explanation_detail.exam_tip.th,section('Memory Tip'));
    assert.deepEqual(q.vocabulary,[...section('Vocabulary').matchAll(/^- (.+?) \| (.+?) \| (.+)$/gm)].map(m=>({en:m[1],pronunciation_th:m[2],th:m[3]})));
    const meta=metadata.find(m=>m.id===q.id);assert.equal(meta.source.question,`D3-${String(61+i).padStart(3,'0')}`);assert.equal(meta.source.path,sourcePath);
    assert.equal(source.split('\n')[meta.source_start-1].trim(),`## Question ${meta.source.question}`);assert.equal(meta.source_sha256,sha(source));
    assert.equal(meta.source_difficulty,body.match(/^Difficulty: (.+)$/m)[1]);assert.equal(meta.objective,body.match(/^Exam Objective: (.+)$/m)[1]);
  }
  assert.equal(sha(source),'e6d602b7bc60cd24834f8f73f1615713d78897805a74cfce64e6c9d400658a6c');
});

test('English reasons respect negative question polarity; all choices render completely in EN / TH / both',()=>{
  for(const i of [0,13,18,20,29])assert.match(added[i].explanation_detail.correct.en,/NOT|EXCEPT|exception/i);
  for(const q of added){
    const d=q.explanation_detail;assert.equal(d.incorrect.length,3);assert.equal(q.short_explanation_en,d.correct.en);
    assert.deepEqual(d.incorrect.map(r=>r.letter),[...'ABCD'].filter((_,i)=>i!==q.correct_idx));
    assert.equal(new Set([d.correct.en,...d.incorrect.map(r=>r.text_en)]).size,4);assert.doesNotMatch(q.explanation,/[ก-๙�]/);assert.doesNotMatch(JSON.stringify(q),/�/);
    for(const lang of ['en','th','both'])for(const render of [renderExplanation2026Content,renderStudyExplanation2026Content]){
      const html=render(q,lang);
      for(const code of lang==='both'?['en','th']:[lang])for(const reason of [d.correct[code],...d.incorrect.map(r=>r[`text_${code}`]),d.exam_tip[code]]){assert.ok(reason.length>5);assert.ok(html.includes(escapeHtml(reason)),`${q.id} ${lang}`);}
    }
  }
});

test('Current count is 580; sequential Practice/Study load all 150 Domain 3 items; Random/Exam remain normal',async()=>{
  assert.deepEqual(config.domains.map(d=>d.questionCount),[150,40,150,200,40]);assert.equal(config.totalQuestions,580);assert.equal(config.domains[2].questionThCount,150);
  assert.equal(versions.find(v=>v.id==='next-bank').questionCount,580);
  const all=Object.values(bank).flat();assert.equal(all.length,580);assert.equal(metadata.length,580);assert.equal(new Set(all.map(q=>q.id)).size,580);assert.equal(new Set(metadata.map(m=>m.id)).size,580);
  for(const f of ['question','question_th'])assert.equal(new Set(all.map(q=>q[f].toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim())).size,580);
  assert.deepEqual(createPracticeSession({questionsByDomain:bank,selectedDomainIds:[3],order:'all',questionCount:999}),bank[3]);
  assert.deepEqual(await createStudySelection(certifications.find(c=>c.id==='isc2-cc'),'next-bank',{selectedDomains:new Set([3]),order:'all',questionCount:999}),bank[3]);
  const saved=Math.random;let random;try{Math.random=()=>0;random=createPracticeSession({questionsByDomain:bank,selectedDomainIds:[3],order:'random',questionCount:999});}finally{Math.random=saved;}
  assert.deepEqual(random,[...bank[3].slice(1),bank[3][0]]);
  const exam=createExamSession({questionsByDomain:bank,examConfig:config});assert.equal(exam.length,125);assert.equal(new Set(exam.map(q=>q.id)).size,125);
});
