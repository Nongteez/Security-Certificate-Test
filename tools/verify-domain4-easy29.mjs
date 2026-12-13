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
const bank=await loadQuestionsForDomains({vendorId:'isc2',certId:'cc',version:'next-bank',domainIds:[1,2,3,4,5]});
const config=await loadExamConfig('isc2','cc','next-bank');
const added=bank[4].filter(q=>q.id>=1316&&q.id<=1344).sort((a,b)=>a.id-b.id);
const isEasy=q=>q.id>=1316&&q.id<=1344;
const sourcePath='ISC2 Update 2026/Domain 4/ISC2_CC_Domain4_Easy_29.md';
const source=read(sourcePath);
const blocks=[...source.matchAll(/^## (D4-EASY-\d{3})\r?\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)];
const metadata=JSON.parse(read(base+'question-metadata.json'));

test('all 171 original Domain 4 records retain content, raw formatting and relative order',()=>{
  const path=base+'questions/domain-4.js';
  const before=head(path),after=read(path);
  assert.deepEqual(bank[4].filter(q=>!isEasy(q)),parse(before));
  const rawBlocks=s=>[...s.matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)].map(m=>m[0]);
  const current=new Set(rawBlocks(after));for(const raw of rawBlocks(before))assert.ok(current.has(raw));
  assert.equal(added.length,29);
});

test('opening uses Easy 3 / existing 1 / Easy 2 / existing 1 with the last short group; no repeats or losses',()=>{
  for(let round=0;round<5;round++)assert.deepEqual(bank[4].slice(round*7,round*7+7).map(isEasy),[true,true,true,false,true,true,false]);
  assert.deepEqual(bank[4].slice(35,41).map(isEasy),[true,true,true,false,true,false]);
  assert.equal(bank[4].slice(41).length,159);assert.ok(bank[4].slice(41).every(q=>!isEasy(q)));
  assert.deepEqual(bank[4].filter(isEasy).map(q=>q.id),Array.from({length:29},(_,i)=>1316+i));
  assert.equal(new Set(bank[4].map(q=>q.id)).size,200);
});

test('all 29 new bilingual stems/options/keys/reasons/tips match the supplied source',()=>{
  assert.equal(blocks.length,29);
  for(const [i,q]of added.entries()){
    const body=blocks[i][2];
    const field=n=>body.split(/\r?\n/).find(l=>l.startsWith(`**${n}:** `)).slice(`**${n}:** `.length).trim();
    assert.equal(q.id,1316+i);assert.equal(q.dom,4);assert.equal(q.difficulty,'easy');
    assert.equal(q.question,field('Question'));assert.equal(q.question_th,field('Question TH'));
    const opts=[...body.split('**Options:**')[1].split('**Correct Answer:**')[0].matchAll(/^- ([A-D])\. (.+?) — (.+)\r?$/gm)];
    assert.deepEqual(q.options,opts.map(o=>o[2]));assert.deepEqual(q.options_th,opts.map(o=>`${o[2]} — ${o[3]}`));
    assert.equal('ABCD'[q.correct_idx],field('Correct Answer'));
    const reasons=[...body.split('**Explanation:**')[1].split('**Keywords:**')[0].matchAll(/^- ([A-D])\. (ถูก|ผิด) — (.+)\r?$/gm)];
    assert.equal(reasons.length,4);
    for(let j=0;j<4;j++){
      const actual=j===q.correct_idx?q.explanation_detail.correct.th:q.explanation_detail.incorrect.find(r=>r.letter==='ABCD'[j]).text_th;
      assert.equal(actual,reasons[j][3]);assert.equal(reasons[j][2],j===q.correct_idx?'ถูก':'ผิด');
    }
    assert.equal(q.explanation_detail.exam_tip.th,field('Memory Tip'));assert.equal(q.keywords,field('Keywords'));
    const m=metadata.find(m=>m.id===q.id);assert.equal(m.source.path,sourcePath);assert.equal(m.source.question,blocks[i][1]);
    assert.equal(source.split('\n')[m.source_start-1].trim(),`## ${blocks[i][1]}`);
    assert.equal(m.source_sha256,createHash('sha256').update(source).digest('hex'));
    assert.match(m.objective,/^4\.[123]$/);
  }
});

test('each correct answer and three incorrect choices have complete EN/TH reasoning in both renderers',()=>{
  for(const q of added){
    assert.doesNotMatch(q.question+q.explanation+q.options.join(' '),/[ก-๙�]/);assert.doesNotMatch(JSON.stringify(q),/�/);
    assert.equal(new Set(q.options).size,4);assert.equal(new Set(q.options_th).size,4);
    const d=q.explanation_detail;
    assert.equal(q.short_explanation_en,d.correct.en);
    assert.deepEqual(d.incorrect.map(r=>r.letter),[...'ABCD'].filter((_,j)=>j!==q.correct_idx));
    for(const lang of ['en','th','both'])for(const render of [renderExplanation2026Content,renderStudyExplanation2026Content]){
      const html=render(q,lang);
      for(const code of lang==='both'?['en','th']:[lang])for(const reason of [d.correct[code],...d.incorrect.map(r=>r[`text_${code}`]),d.exam_tip[code]]){
        assert.ok(reason.length>10);assert.ok(html.includes(escapeHtml(reason)),`${q.id} ${lang}`);
      }
    }
  }
});

test('Domain 1 prior content/order, other banks, runtime code, and previous metadata records are preserved',()=>{
  const canonical=JSON.stringify([...bank[1]].sort((a,b)=>a.id-b.id));
  assert.equal(createHash('sha256').update(canonical).digest('hex'),'a520cc8c4cefd1f3f3727ea889c7b0e8dd74bd16b1d0c75aa7f51c266b9496ba');
  for(const version of ['2026','next-bank'])for(let d=1;d<=5;d++){
    if(version==='next-bank'&&[1,4].includes(d))continue;
    if(version==='next-bank'&&d===3){assert.deepEqual(bank[3].filter(q=>q.id<1345),parse(head(base+'questions/domain-3.js')));continue;}
    const p=`data/certs/isc2/cc/versions/${version}/questions/domain-${d}.js`;assert.equal(read(p).replaceAll('\r\n','\n'),head(p).replaceAll('\r\n','\n'));
  }
  for(const p of ['js/core/quiz-engine.js','js/core/question-loader.js','js/core/study-answers.js','js/core/storage.js'])assert.equal(read(p).replaceAll('\r\n','\n'),head(p).replaceAll('\r\n','\n'));
  const oldMeta=JSON.parse(head(base+'question-metadata.json'));assert.deepEqual(metadata.slice(0,oldMeta.length),oldMeta);
  assert.equal(metadata.filter(m=>m.id>=1286&&m.id<=1315).length,30);
});

test('Current shows 580; sequential Practice and Study use the new order; Random/Exam still select normally',async()=>{
  assert.deepEqual(config.domains.map(d=>d.questionCount),[150,40,150,200,40]);assert.equal(config.totalQuestions,580);assert.equal(config.domains[3].questionThCount,200);
  assert.equal(versions.find(v=>v.id==='next-bank').questionCount,580);
  const all=Object.values(bank).flat();assert.equal(all.length,580);assert.equal(new Set(all.map(q=>q.id)).size,580);
  assert.equal(metadata.length,580);assert.equal(new Set(metadata.map(m=>m.id)).size,580);
  for(const f of ['question','question_th'])assert.equal(new Set(all.map(q=>q[f].toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim())).size,580);
  assert.deepEqual(createPracticeSession({questionsByDomain:bank,selectedDomainIds:[4],order:'all',questionCount:999}),bank[4]);
  const cert=certifications.find(c=>c.id==='isc2-cc');
  assert.deepEqual(await createStudySelection(cert,'next-bank',{selectedDomains:new Set([4]),order:'all',questionCount:999}),bank[4]);
  const oldRandom=Math.random;let random;
  try{Math.random=()=>0;random=createPracticeSession({questionsByDomain:bank,selectedDomainIds:[4],order:'random',questionCount:999});}finally{Math.random=oldRandom;}
  assert.deepEqual(random,[...bank[4].slice(1),bank[4][0]]);
  const exam=createExamSession({questionsByDomain:bank,examConfig:config});assert.equal(exam.length,125);assert.equal(new Set(exam.map(q=>q.id)).size,125);
});
