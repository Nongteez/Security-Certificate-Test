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

const base='data/certs/isc2/cc/versions/next-bank/';
const read=p=>fs.readFileSync(p,'utf8');
const head=p=>execFileSync('git',['show',`HEAD:${p}`],{encoding:'utf8'});
const parse=s=>JSON.parse(s.slice(s.indexOf('['),s.lastIndexOf(']')+1));
const sha=s=>createHash('sha256').update(s).digest('hex');
const bank=await loadQuestionsForDomains({vendorId:'isc2',certId:'cc',version:'next-bank',domainIds:[1,2,3,4,5]});
const config=await loadExamConfig('isc2','cc','next-bank');
const isNew=q=>q.id>=1345&&q.id<=1404;
const added=bank[3].filter(isNew).sort((a,b)=>a.id-b.id);
const sourcePath='ISC2 Update 2026/Domain 3/ISC2_CC_Domain3_2026_60_Questions.md';
const source=read(sourcePath);
const blocks=[...source.matchAll(/^## Question (D3-\d{3})\r?\n([\s\S]*?)(?=^## Question |$(?![\s\S]))/gm)];
const metadata=JSON.parse(read(base+'question-metadata.json'));

test('all 31 existing Domain 3 records retain full content, raw formatting and relative order',()=>{
  const path=base+'questions/domain-3.js',before=head(path),after=read(path);
  assert.deepEqual(bank[3].filter(q=>q.id<1345),parse(before));
  const rawBlocks=s=>[...s.replaceAll('\r\n','\n').matchAll(/^  \{\n[\s\S]*?^  \}(?=,?$)/gm)].map(m=>m[0]);
  const current=new Set(rawBlocks(after));for(const raw of rawBlocks(before))assert.ok(current.has(raw));
  assert.equal(added.length,60);
});

test('the 18 actual Easy items form the approved opening; mixed levels and remaining records are retained',()=>{
  const previous=bank[3].filter(q=>q.id<1405);
  const counts=added.reduce((r,q)=>(r[q.difficulty]=(r[q.difficulty]||0)+1,r),{});
  assert.deepEqual(counts,{easy:18,medium:15,'easy-medium':24,'medium-plus':3});
  for(let round=0;round<3;round++)assert.deepEqual(previous.slice(round*7,round*7+7).map(q=>q.difficulty==='easy'),[true,true,true,false,true,true,false]);
  assert.deepEqual(previous.slice(21,25).map(q=>q.difficulty==='easy'),[true,true,true,false]);
  assert.ok(previous.slice(25,49).every(q=>!isNew(q)));assert.equal(previous.slice(49).length,42);
  assert.deepEqual(previous.slice(49).map(q=>q.id),added.filter(q=>q.difficulty!=='easy').map(q=>q.id));
  assert.equal(new Set(previous.map(q=>q.id)).size,91);
});

test('all 60 questions preserve source bilingual stems/options/keys/Thai reasons and source learning aids',()=>{
  assert.equal(blocks.length,60);
  for(const [i,q]of added.entries()){
    const body=blocks[i][2];
    const section=name=>{const m=[...body.matchAll(/^### (.+)\r?\n([\s\S]*?)(?=^### |$(?![\s\S]))/gm)].find(m=>m[1]===name);assert.ok(m);return m[2].trim().replace(/\n\s*---\s*$/,'').trim();};
    assert.equal(q.id,1345+i);assert.equal(q.dom,3);
    assert.equal(q.question,section('Question (EN)'));assert.equal(q.question_th,section('Question (TH)'));
    const opts=[...section('Options (EN)').matchAll(/^([A-D])\. (.+)$/gm)];
    const optsTh=[...section('Options (TH)').matchAll(/^([A-D])\. (.+)$/gm)];
    assert.deepEqual(q.options,opts.map(o=>o[2]));assert.deepEqual(q.options_th,optsTh.map(o=>o[2]));
    const answer=section('Correct Answer').split(/\r?\n/);
    assert.equal('ABCD'[q.correct_idx],answer[0]);assert.equal(`EN: ${q.options[q.correct_idx]}`,answer[1]);assert.equal(`TH: ${q.options_th[q.correct_idx]}`,answer[2]);
    const reasons=[...section('Explanation').matchAll(/^- ([A-D])\. (.+?) — (ถูก|ไม่ถูก): (.+)$/gm)];
    assert.equal(reasons.length,4);
    for(let j=0;j<4;j++){
      const actual=j===q.correct_idx?q.explanation_detail.correct.th:q.explanation_detail.incorrect.find(r=>r.letter==='ABCD'[j]).text_th;
      assert.equal(actual,reasons[j][4]);assert.equal(reasons[j][3],j===q.correct_idx?'ถูก':'ไม่ถูก');
    }
    assert.equal(q.explanation_detail.exam_tip.th,section('Memory Tip'));assert.equal(q.thinking_guide_th,section('Thinking Guide'));
    const vocab=[...section('Vocabulary').matchAll(/^- (.+?) \| (.+?) \| (.+)$/gm)].map(v=>({en:v[1],pronunciation_th:v[2],th:v[3]}));assert.deepEqual(q.vocabulary,vocab);
    const m=metadata.find(m=>m.id===q.id);assert.equal(m.source.path,sourcePath);assert.equal(m.source.question,blocks[i][1]);
    assert.equal(source.split('\n')[m.source_start-1].trim(),`## Question ${blocks[i][1]}`);
    assert.equal(m.source_sha256,sha(source));assert.equal(m.objective,body.match(/^Exam Objective: (.+)$/m)[1]);
    assert.equal(m.source_difficulty,body.match(/^Difficulty: (.+)$/m)[1]);assert.equal(m.difficulty_estimate,q.difficulty);
  }
  assert.equal(sha(source),'f07498d490d24a936d3cf25d2d2afffe998c792773e8f90c555fb683439cf734');
});

test('correct and all three incorrect options have specific EN reasons and complete EN/TH/both rendering',()=>{
  for(const q of added){
    assert.doesNotMatch(q.question+q.explanation+q.options.join(' '),/[ก-๙�]/);assert.doesNotMatch(JSON.stringify(q),/�/);
    assert.equal(new Set(q.options).size,4);assert.equal(new Set(q.options_th).size,4);
    const d=q.explanation_detail;
    assert.equal(q.short_explanation_en,d.correct.en);assert.deepEqual(d.incorrect.map(r=>r.letter),[...'ABCD'].filter((_,j)=>j!==q.correct_idx));
    assert.equal(new Set([d.correct.en,...d.incorrect.map(r=>r.text_en)]).size,4);
    for(const lang of ['en','th','both'])for(const render of [renderExplanation2026Content,renderStudyExplanation2026Content]){
      const html=render(q,lang);
      for(const code of lang==='both'?['en','th']:[lang])for(const reason of [d.correct[code],...d.incorrect.map(r=>r[`text_${code}`]),d.exam_tip[code]]){
        assert.ok(reason.length>10);assert.ok(html.includes(escapeHtml(reason)),`${q.id} ${lang}`);
      }
    }
  }
});

test('prior Domain 1/4 files and metadata are unchanged by this import; other banks and runtime remain untouched',()=>{
  for(const [domain,hash]of [[1,'2996dd8d1c043efc09c0b6c3d375900ca8da65b9898dde5419c7b80b047f22dc'],[4,'cc628b287f738e0d6956fbc2c28a2021825061f7a42291c76dd79c9f30df189a']])assert.equal(sha(read(base+`questions/domain-${domain}.js`)),hash);
  assert.equal(sha(JSON.stringify(metadata.slice(0,461))),'9bdc3f143601d367ab2d9026cb5afe7666d5fbef5410569926b52365001dc298');
  for(const version of ['2026','next-bank'])for(let d=1;d<=5;d++){
    if(version==='next-bank'&&[1,3,4].includes(d))continue;
    const p=`data/certs/isc2/cc/versions/${version}/questions/domain-${d}.js`;assert.equal(read(p).replaceAll('\r\n','\n'),head(p).replaceAll('\r\n','\n'));
  }
  for(const p of ['js/core/quiz-engine.js','js/core/question-loader.js','js/core/study-answers.js','js/core/storage.js'])assert.equal(read(p).replaceAll('\r\n','\n'),head(p).replaceAll('\r\n','\n'));
});

test('580 Current questions load; sequential Practice/Study follow stored order; Random and Exam still work',async()=>{
  assert.deepEqual(config.domains.map(d=>d.questionCount),[150,40,150,200,40]);assert.equal(config.totalQuestions,580);assert.equal(config.domains[2].questionThCount,150);
  assert.equal(versions.find(v=>v.id==='next-bank').questionCount,580);
  const all=Object.values(bank).flat();assert.equal(all.length,580);assert.equal(new Set(all.map(q=>q.id)).size,580);assert.equal(metadata.length,580);
  assert.equal(new Set(metadata.map(m=>m.id)).size,580);
  for(const f of ['question','question_th'])assert.equal(new Set(all.map(q=>q[f].toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim())).size,580);
  assert.deepEqual(createPracticeSession({questionsByDomain:bank,selectedDomainIds:[3],order:'all',questionCount:999}),bank[3]);
  const cert=certifications.find(c=>c.id==='isc2-cc');assert.deepEqual(await createStudySelection(cert,'next-bank',{selectedDomains:new Set([3]),order:'all',questionCount:999}),bank[3]);
  const oldRandom=Math.random;let random;try{Math.random=()=>0;random=createPracticeSession({questionsByDomain:bank,selectedDomainIds:[3],order:'random',questionCount:999});}finally{Math.random=oldRandom;}
  assert.deepEqual(random,[...bank[3].slice(1),bank[3][0]]);
  const exam=createExamSession({questionsByDomain:bank,examConfig:config});assert.equal(exam.length,125);assert.equal(new Set(exam.map(q=>q.id)).size,125);
});
