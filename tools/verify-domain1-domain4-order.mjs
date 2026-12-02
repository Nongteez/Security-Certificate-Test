import assert from 'node:assert/strict';
import {test} from 'node:test';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {loadDomainQuestions} from '../js/core/question-loader.js';
import {createPracticeSession} from '../js/core/quiz-engine.js';
import {createStudySelection} from '../js/core/study-answers.js';
import certifications from '../data/certifications.js';

const byId=items=>[...items].sort((a,b)=>a.id-b.id);
for(const [domain,boundary,oldCount,newCount,maxNewRun]of [[1,1084,48,72,2],[4,1134,41,130,4]]){
 const file=`data/certs/isc2/cc/versions/next-bank/questions/domain-${domain}.js`;
 const text=execFileSync('git',['show',`HEAD:${file}`],{encoding:'utf8'});
 const original=JSON.parse(text.slice(text.indexOf('['),text.lastIndexOf(']')+1));
 const questions=await loadDomainQuestions({vendorId:'isc2',certId:'cc',version:'next-bank',domainId:domain});
 test(`Domain ${domain}: every question, translation, option and answer stays attached to its original ID`,()=>{
  assert.equal(questions.length,oldCount+newCount);
  assert.deepEqual(byId(questions),byId(original));
  assert.equal(new Set(questions.map(q=>q.id)).size,questions.length);
 });
 test(`Domain ${domain}: original and new items are spread throughout the sequential bank`,()=>{
  assert.equal(questions.filter(q=>q.id<boundary).length,oldCount);
  assert.equal(questions.filter(q=>q.id>=boundary).length,newCount);
  let run=0,max=0;
  for(const [index,q]of questions.entries()){
   run=q.id>=boundary?run+1:0;max=Math.max(max,run);
   const actual=questions.slice(0,index+1).filter(q=>q.id<boundary).length;
   assert.ok(Math.abs(actual-(index+1)*oldCount/questions.length)<1,`old items cluster at position ${index+1}`);
  }
  assert.ok(max<=maxNewRun,`new-only run ${max} exceeds ${maxNewRun}`);
 });
 test(`Domain ${domain}: sequential Practice and Study use the stored mixed order`,async()=>{
  assert.deepEqual(createPracticeSession({questionsByDomain:{[domain]:questions},selectedDomainIds:[domain],order:'all',questionCount:999}),questions);
  assert.deepEqual(await createStudySelection(certifications.find(c=>c.id==='isc2-cc'),'next-bank',{selectedDomains:new Set([domain]),order:'all',questionCount:999}),questions);
 });
}
test('other domains and the previous-outline bank are untouched',()=>{
 for(const version of ['2026','next-bank'])for(let domain=1;domain<=5;domain++){
  if(version==='next-bank'&&[1,4].includes(domain))continue;
  const file=`data/certs/isc2/cc/versions/${version}/questions/domain-${domain}.js`;
  assert.ok(fs.readFileSync(file,'utf8').replaceAll('\r\n','\n')===execFileSync('git',['show',`HEAD:${file}`],{encoding:'utf8'}).replaceAll('\r\n','\n'),file);
 }
});
