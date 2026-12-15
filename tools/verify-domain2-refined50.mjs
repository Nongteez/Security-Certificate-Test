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
const sourcePath='content/isc2-cc-2026/questions/domain2-refined50.json';
const source=fs.readFileSync(sourcePath,'utf8'),batch=JSON.parse(source);
const bank=await loadQuestionsForDomains({vendorId:'isc2',certId:'cc',version:'next-bank',domainIds:[1,2,3,4,5]});
const q=bank[2],metadata=JSON.parse(fs.readFileSync(base+'question-metadata.json','utf8'));
const fromGit=p=>execFileSync('git',['show',`${batch.baseline_commit}:${p}`],{encoding:'utf8',maxBuffer:32*1024*1024});
const parseBank=s=>JSON.parse(s.slice(s.indexOf('['),s.lastIndexOf(']')+1));
const old=parseBank(fromGit(base+'questions/domain-2.js'));
const sha=s=>createHash('sha256').update(s).digest('hex');
const normalized=s=>s.replace(/\r\n/g,'\n');
const words=s=>s.trim().split(/\s+/).length;

test('40 original identities/order and answer positions remain; 10 new IDs fill coverage',()=>{
 assert.equal(old.length,40);assert.equal(q.length,50);assert.equal(batch.records.length,50);
 assert.deepEqual(q.slice(0,40).map(x=>x.id),old.map(x=>x.id));
 assert.deepEqual(q.slice(0,40).map(x=>x.correct_idx),old.map(x=>x.correct_idx));
 assert.deepEqual(q.slice(40).map(x=>x.id),Array.from({length:10},(_,i)=>1464+i));
 assert.deepEqual(q,batch.records.map(r=>r.question));
 const tally=k=>batch.records.reduce((m,r)=>(m[r[k]]=(m[r[k]]||0)+1,m),{});
 assert.deepEqual(tally('difficulty'),{medium:28,easy:15,hard:7});
 assert.deepEqual(tally('objective'),{'2.1':13,'2.2':13,'2.3':12,'2.4':12});
 assert.deepEqual(batch.records.filter(r=>r.ai_context).map(r=>r.question.id),[609,626,644,1469,1470,1472]);
 assert.ok(batch.records.every(r=>r.source_sections&&r.source_refs.includes('outline')&&r.source_refs.includes('local')&&r.difficulty_reason));
});

test('all stems are shorter; choices, bilingual reasons, tips, and metadata stay synchronized',()=>{
 assert.ok(q.every(x=>words(x.question)<=45));
 assert.ok(q.slice(0,40).every((x,i)=>words(x.question)<words(old[i].question)));
 assert.equal(sha(fromGit(base+'questions/domain-2.js')),batch.baseline_domain2_git_sha256);
 assert.equal(sha(fs.readFileSync(batch.sources.local.path)),batch.sources.local.sha256);
 for(const [i,x]of q.entries()){
  const d=x.explanation_detail,m=metadata.find(m=>m.id===x.id),r=batch.records[i];
  assert.equal(x.dom,2);assert.equal(x.options.length,4);assert.equal(x.options_th.length,4);
  assert.equal(new Set(x.options).size,4);assert.equal(new Set(x.options_th).size,4);
  assert.ok(Number.isInteger(x.correct_idx)&&x.correct_idx>=0&&x.correct_idx<4);
  assert.equal(x.short_explanation_en,d.correct.en);assert.equal(x.difficulty,r.difficulty);
  assert.deepEqual(d.incorrect.map(z=>z.letter),[...'ABCD'].filter((_,j)=>j!==x.correct_idx));
  assert.doesNotMatch(x.question+x.options.join(' ')+x.explanation,/[ก-๙�]/);
  assert.match(x.question_th,/[ก-๙]/);assert.doesNotMatch(JSON.stringify(x),/�|TODO|placeholder/i);
  for(const lang of ['en','th']){
   const flat=lang==='en'?x.explanation:x.explanation_th;
   const reasons=[d.correct[lang],...d.incorrect.map(z=>z[`text_${lang}`])];
   assert.equal(new Set(reasons).size,4);
   for(const text of [...reasons,d.exam_tip[lang]]){assert.ok(text.length>15);if(lang==='th')assert.match(text,/[ก-๙]/);}
   for(const text of reasons)assert.ok(flat.includes(text));
   assert.ok(flat.includes(`Objective ${r.objective}`));
  }
  assert.equal(m.target,x.question);assert.equal(m.objective,r.objective);assert.equal(m.difficulty,r.difficulty);
  assert.equal(m.source.path,sourcePath);assert.equal(m.source.record,x.id);assert.equal(m.source_sha256,sha(source));
  assert.equal(m.ai_context,r.ai_context);assert.deepEqual(m.source_refs,r.source_refs);
  for(const ref of r.source_refs)assert.ok(batch.sources[ref]);
 }
});

test('every explanation renders fully in Practice/Study for EN, TH, and both',()=>{
 for(const x of q)for(const lang of ['en','th','both'])for(const render of [renderExplanation2026Content,renderStudyExplanation2026Content]){
  const html=render(x,lang),d=x.explanation_detail;
  for(const code of lang==='both'?['en','th']:[lang])for(const text of [d.correct[code],...d.incorrect.map(z=>z[`text_${code}`]),d.exam_tip[code]])assert.ok(html.includes(escapeHtml(text)),`${x.id} ${lang}`);
 }
});

test('other domains, legacy, academic source, and unrelated metadata are preserved',()=>{
 for(const dom of [1,3,4,5]){const p=base+`questions/domain-${dom}.js`;assert.equal(sha(normalized(fs.readFileSync(p,'utf8'))),sha(normalized(fromGit(p))),p);}
 for(let dom=1;dom<=5;dom++){const p=`data/certs/isc2/cc/versions/2026/questions/domain-${dom}.js`;assert.equal(sha(normalized(fs.readFileSync(p,'utf8'))),sha(normalized(fromGit(p))),p);}
 const p=batch.sources.local.path;assert.equal(sha(normalized(fs.readFileSync(p,'utf8'))),sha(normalized(fromGit(p))),p);
 const oldMeta=JSON.parse(fromGit(base+'question-metadata.json'));
 assert.deepEqual(metadata.filter(m=>m.domain!==2),oldMeta.filter(m=>m.domain!==2));
 for(const m of metadata.filter(m=>m.domain===2&&m.id<1464))assert.deepEqual(m.previous_mapping,oldMeta.find(o=>o.id===m.id));
});

test('590-question current bank, metadata, version counts and all loaders agree without duplicates',async()=>{
 const config=await loadExamConfig('isc2','cc','next-bank');
 assert.deepEqual(config.domains.map(d=>d.questionCount),[150,50,150,200,40]);
 assert.equal(config.domains[1].questionThCount,50);assert.equal(config.totalQuestions,590);
 assert.equal(versions.find(v=>v.id==='next-bank').questionCount,590);
 const all=Object.values(bank).flat();assert.equal(all.length,590);assert.equal(metadata.length,590);
 assert.equal(new Set(all.map(x=>x.id)).size,590);assert.equal(new Set(metadata.map(m=>m.id)).size,590);
 for(const f of ['question','question_th'])assert.equal(new Set(all.map(x=>x[f].toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim())).size,590);
 assert.deepEqual(createPracticeSession({questionsByDomain:bank,selectedDomainIds:[2],order:'all',questionCount:999}),q);
 assert.deepEqual(await createStudySelection(certifications.find(c=>c.id==='isc2-cc'),'next-bank',{selectedDomains:new Set([2]),order:'all',questionCount:999}),q);
 const random=createPracticeSession({questionsByDomain:bank,selectedDomainIds:[2],order:'random',questionCount:50});
 assert.equal(random.length,50);assert.deepEqual(random.map(x=>x.id).sort((a,b)=>a-b),q.map(x=>x.id).sort((a,b)=>a-b));
 const exam=createExamSession({questionsByDomain:bank,examConfig:config});assert.equal(exam.length,125);assert.equal(new Set(exam.map(x=>x.id)).size,125);
});
