import assert from 'node:assert/strict';
import {test} from 'node:test';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {loadQuestionsForDomains, loadExamConfig} from '../js/core/question-loader.js';
import {createPracticeSession, createExamSession} from '../js/core/quiz-engine.js';
import {createStudySelection} from '../js/core/study-answers.js';
import certifications from '../data/certifications.js';
import versions from '../data/exam-versions.js';
import {renderExplanation2026Content, renderStudyExplanation2026Content, escapeHtml} from '../js/ui/components/explanation-2026.js';

const base = 'data/certs/isc2/cc/versions/next-bank/';
const path = `${base}questions/domain-1.js`;
const read = p => fs.readFileSync(p, 'utf8');
const atHead = p => execFileSync('git', ['show', `HEAD:${p}`], {encoding: 'utf8'});
const parseBank = text => JSON.parse(text.slice(text.indexOf('['), text.lastIndexOf(']') + 1));
const bank = await loadQuestionsForDomains({vendorId: 'isc2', certId: 'cc', version: 'next-bank', domainIds: [1,2,3,4,5]});
const config = await loadExamConfig('isc2', 'cc', 'next-bank');
const added = bank[1].filter(q=>q.id>=1286&&q.id<=1315).sort((a,b)=>a.id-b.id);
const sourcePath = 'ISC2 Update 2026/Domain 1/ISC2_CC_Domain1_Easy_30_Bilingual.md';
const source = read(sourcePath);
const blocks = [...source.matchAll(/^## Question (\d+)\r?\n([\s\S]*?)(?=^## Question |$(?![\s\S]))/gm)];
const metadata = JSON.parse(read(`${base}question-metadata.json`));

test('all 120 existing Domain 1 records remain verbatim, in the same relative order', () => {
  const before = atHead(path), after = read(path);
  assert.deepEqual(bank[1].filter(q=>q.id<1286||q.id>1315), parseBank(before));
  const rawBlocks=text=>[...text.matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)].map(m=>m[0]);
  const currentBlocks=new Set(rawBlocks(after));
  for(const record of rawBlocks(before)) assert.ok(currentBlocks.has(record));
  assert.equal(added.length,30);
});

test('all 150 complete question records match the content fingerprint captured before reordering', () => {
  const canonical=JSON.stringify([...bank[1]].sort((a,b)=>a.id-b.id));
  assert.equal(createHash('sha256').update(canonical).digest('hex'),'a520cc8c4cefd1f3f3727ea889c7b0e8dd74bd16b1d0c75aa7f51c266b9496ba');
});

test('the opening 42 items follow Easy 3 / existing 1 / Easy 2 / existing 1; all remaining 108 are retained', () => {
  const isEasy=q=>q.id>=1286&&q.id<=1315;
  for(let round=0;round<6;round++) {
    assert.deepEqual(bank[1].slice(round*7,round*7+7).map(isEasy),[true,true,true,false,true,true,false]);
  }
  assert.equal(bank[1].slice(42).length,108);
  assert.ok(bank[1].slice(42).every(q=>!isEasy(q)));
});

test('Random still shuffles the entire selected pool instead of applying the sequential opening', () => {
  const originalRandom=Math.random;
  let random;
  try {
    Math.random=()=>0;
    random=createPracticeSession({questionsByDomain:bank,selectedDomainIds:[1],order:'random',questionCount:999});
  } finally { Math.random=originalRandom; }
  // Fisher-Yates with zero draws moves the first item to the end.
  assert.deepEqual(random,[...bank[1].slice(1),bank[1][0]]);
  assert.notDeepEqual(random.slice(0,7),bank[1].slice(0,7));
});

test('other domains, legacy bank, quiz engine, loader, study flow and raw source stay unchanged', () => {
  for (const version of ['2026','next-bank']) for (let d=1; d<=5; d++) {
    if (version==='next-bank' && d===1) continue;
    const p=`data/certs/isc2/cc/versions/${version}/questions/domain-${d}.js`;
    if (version==='next-bank' && d===3) {
      assert.deepEqual(parseBank(read(p)).filter(q=>q.id<1345),parseBank(atHead(p)));
      continue;
    }
    if (version==='next-bank' && d===4) {
      assert.deepEqual(parseBank(read(p)).filter(q=>q.id<1316||q.id>1344),parseBank(atHead(p)));
      continue;
    }
    assert.equal(read(p).replaceAll('\r\n','\n'),atHead(p).replaceAll('\r\n','\n'));
  }
  for (const p of ['js/core/quiz-engine.js','js/core/question-loader.js','js/core/study-answers.js']) {
    assert.equal(read(p).replaceAll('\r\n','\n'),atHead(p).replaceAll('\r\n','\n'));
  }
  assert.equal(createHash('sha256').update(read(sourcePath)).digest('hex'),metadata.find(m=>m.id===1286).source_sha256);
  const oldMetadata=JSON.parse(atHead(`${base}question-metadata.json`));
  assert.deepEqual(metadata.slice(0,oldMetadata.length),oldMetadata);
});

test('all new stems, options, keys and Thai reasons match the supplied source', () => {
  assert.equal(blocks.length,30);
  for (const [i,q] of added.entries()) {
    const body=blocks[i][2];
    const field = name => body.split(/\r?\n/).find(l=>l.startsWith(`**${name}:** `)).slice(`**${name}:** `.length).trim();
    assert.equal(q.id,1286+i); assert.equal(q.dom,1); assert.equal(q.difficulty,'easy');
    assert.equal(q.question,field('Question (EN)')); assert.equal(q.question_th,field('Question (TH)'));
    const opts=[...body.split('### Options')[1].split('**Correct Answer')[0].matchAll(/^- ([A-D])\. (.+?) — (.+)\r?$/gm)];
    assert.deepEqual(q.options,opts.map(o=>o[2])); assert.deepEqual(q.options_th,opts.map(o=>o[3]));
    assert.equal('ABCD'[q.correct_idx],field('Correct Answer (EN)')[0]);
    assert.equal('ABCD'[q.correct_idx],field('Correct Answer (TH)')[0]);
    const reasons=[...body.split('### Explanation (TH)')[1].split('### Vocabulary')[0].matchAll(/^- ([A-D])\. (.+?) — (ถูก|ผิด): (.+)\r?$/gm)];
    for (let idx=0;idx<4;idx++) {
      const actual=idx===q.correct_idx?q.explanation_detail.correct.th:q.explanation_detail.incorrect.find(r=>r.letter==='ABCD'[idx]).text_th;
      assert.equal(actual,reasons[idx][4]);
    }
    assert.equal(q.explanation_detail.exam_tip.th,field('Memory Tip'));
    assert.equal(q.vocabulary.length,3);
    const m=metadata.find(m=>m.id===q.id); assert.equal(m.source.path,sourcePath);
    assert.equal(source.split('\n')[m.source_start-1].trim(),`## Question ${blocks[i][1]}`);
  }
});

test('new explanations cover the correct and all three incorrect choices in EN / TH / both', () => {
  for (const q of added) {
    assert.equal(new Set(q.options).size,4); assert.equal(new Set(q.options_th).size,4);
    assert.doesNotMatch(q.question+q.explanation+q.options.join(' '),/[ก-๙�]/);
    assert.doesNotMatch(JSON.stringify(q),/�/);
    const detail=q.explanation_detail;
    assert.deepEqual(detail.incorrect.map(r=>r.letter),[...'ABCD'].filter((_,i)=>i!==q.correct_idx));
    assert.equal(q.short_explanation_en,detail.correct.en);
    for (const lang of ['en','th','both']) for (const render of [renderExplanation2026Content,renderStudyExplanation2026Content]) {
      const html=render(q,lang);
      for (const code of lang==='both'?['en','th']:[lang]) {
        const reasons=[detail.correct[code],...detail.incorrect.map(r=>r[`text_${code}`]),detail.exam_tip[code]];
        for (const reason of reasons) { assert.ok(reason.length>10); assert.ok(html.includes(escapeHtml(reason)),`${q.id} ${lang}`); }
      }
    }
  }
});

test('Current counts stay correct; sequential Practice and Study follow the stored order; Exam still loads', async () => {
  assert.deepEqual(config.domains.map(d=>d.questionCount),[150,40,150,200,40]);
  assert.equal(config.domains[0].questionThCount,150); assert.equal(config.totalQuestions,580);
  assert.equal(versions.find(v=>v.id==='next-bank').questionCount,580);
  const all=Object.values(bank).flat(); assert.equal(all.length,580); assert.equal(metadata.length,580);
  assert.equal(new Set(all.map(q=>q.id)).size,580); assert.equal(new Set(metadata.map(m=>m.id)).size,580);
  for (const key of ['question','question_th']) assert.equal(new Set(all.map(q=>q[key].toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim())).size,580);
  assert.deepEqual(createPracticeSession({questionsByDomain:bank,selectedDomainIds:[1],order:'all',questionCount:999}),bank[1]);
  const cert=certifications.find(c=>c.id==='isc2-cc');
  assert.deepEqual(await createStudySelection(cert,'next-bank',{selectedDomains:new Set([1]),order:'all',questionCount:999}),bank[1]);
  const random=createPracticeSession({questionsByDomain:bank,selectedDomainIds:[1],order:'random',questionCount:999});
  assert.deepEqual([...random].sort((a,b)=>a.id-b.id),[...bank[1]].sort((a,b)=>a.id-b.id));
  const exam=createExamSession({questionsByDomain:bank,examConfig:config});
  assert.equal(exam.length,125); assert.equal(new Set(exam.map(q=>q.id)).size,125);
});
