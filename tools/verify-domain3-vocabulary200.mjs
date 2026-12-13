import fs from 'node:fs';
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {parseSource,norm} from './domain3-vocabulary200-plan.mjs';
import {corrections} from './domain3-vocabulary200-corrections.mjs';
import {loadVocabularyData} from '../js/core/vocabulary-loader.js';
import versions from '../data/exam-versions.js';

const read=p=>fs.readFileSync(p,'utf8');
const sha=s=>createHash('sha256').update(s).digest('hex');
const report=JSON.parse(read('docs/reviews/domain3-vocabulary200-coverage.json'));
const data=Object.fromEntries([1,2,3,4,5].map(d=>[d,JSON.parse(read(`content/isc2-cc-2026/vocabulary/domain-${d}.json`))]));
const before=Object.fromEntries([1,2,3,4,5].map(d=>[d,JSON.parse(execFileSync('git',['show',`HEAD:content/isc2-cc-2026/vocabulary/domain-${d}.json`],{encoding:'utf8'}))]));
const all=Object.values(data).flatMap(d=>d.entries),byId=new Map(all.map(e=>[e.id,e]));
const source=parseSource();
const added=report.coverage.filter(r=>r.action==='add').map(r=>byId.get(r.target));

test('all 200 source items are resolved: 103 new cards and 97 reused equivalents, with MAC correctly disambiguated',()=>{
 assert.equal(source.records.length,200);assert.equal(report.coverage.length,200);assert.equal(report.added_count,103);assert.equal(report.reused_count,97);
 assert.equal(new Set(report.coverage.map(r=>r.source_id)).size,200);assert.equal(sha(source.text),report.source_sha256);
 for(const r of report.coverage)assert.ok(byId.has(r.target),r.source_id);
 assert.equal(report.coverage.find(r=>r.source_id==='V055').target,'VOC-CC26-D3-041');
 assert.equal(report.coverage.find(r=>r.source_id==='V037').target,'VOC-CC26-D3-022');
 assert.equal(report.coverage.find(r=>r.source_id==='V119').target,report.coverage.find(r=>r.source_id==='V025').target);
 assert.equal(report.coverage.find(r=>r.source_id==='V199').target,'VOC-CC26-D3-035');
 const keys=new Set(Object.values(before).flatMap(d=>d.entries).flatMap(e=>[e.term,e.acronym,e.full_form,e.term.replace(/\s*\([^)]*\)/g,'')]).filter(Boolean).map(norm));
 for(const e of added){assert.ok(e);assert.ok(!keys.has(norm(e.term)),e.term);keys.add(norm(e.term));}
 assert.equal(new Set(all.map(e=>e.id)).size,757);
 assert.deepEqual(added.map(e=>e.id),Array.from({length:103},(_,i)=>`VOC-CC26-D3-${String(103+i).padStart(3,'0')}`));
});

test('existing IDs, order and unrelated content are preserved; only reviewed corrections and documented search aliases change',()=>{
 for(let d=1;d<=5;d++){
   assert.deepEqual(data[d].entries.slice(0,before[d].entries.length).map(e=>e.id),before[d].entries.map(e=>e.id));
   for(const old of before[d].entries){
     const current=byId.get(old.id),patch=corrections[old.id]||{};
     for(const [key,value]of Object.entries(old)){
       if(key in patch){assert.deepEqual(current[key],patch[key]);continue;}
       if(key==='keywords'){
         assert.deepEqual(current.keywords.slice(0,value.length),value);
         const permitted=report.search_aliases.filter(r=>r.id===old.id).map(r=>r.alias);
         assert.deepEqual(current.keywords.slice(value.length),permitted);continue;
       }
       if(key==='sources'&&corrections[old.id]){assert.deepEqual(current.sources.slice(0,value.length),value);assert.equal(current.sources.length,value.length+1);continue;}
       if(key==='review_status'&&corrections[old.id]){assert.equal(current.review_status,'needs_human_review');continue;}
       assert.deepEqual(current[key],value,`${old.id} ${key}`);
     }
   }
 }
 assert.equal(report.corrected_existing_count,21);assert.equal(report.corrections.length,21);
 assert.deepEqual(byId.get('VOC-CC26-D4-041'),before[4].entries.find(e=>e.id==='VOC-CC26-D4-041'));
 assert.deepEqual(data[5],before[5]);
});

test('new definitions, Thai explanations and examples are complete; sources and learning status are honest',()=>{
 for(const e of added){
   for(const k of ['term','definition_en','exam_relevance','example_en']){assert.ok(e[k]?.trim());assert.doesNotMatch(e[k],/[ก-๙�]/,`${e.id} ${k}`);}
   for(const k of ['thai_meaning','explanation_th','exam_relevance_th','example_th','pronunciation_th'])assert.match(e[k],/[ก-๙]/,`${e.id} ${k}`);
   assert.doesNotMatch(JSON.stringify(e),/�/);assert.equal(e.domain,3);assert.ok(['3.1','3.2','exam_strategy'].includes(e.objective));
   assert.equal(e.source_status,'supplemental');assert.equal(e.review_status,'needs_human_review');
   assert.equal(e.sources[0].path,report.source);assert.equal(e.sources[0].source_sha256,report.source_sha256);
   const row=report.coverage.find(r=>r.target===e.id&&r.action==='add'),r=source.records.find(r=>r.source_id===row.source_id);
   assert.equal(e.example_en,r.example_en);assert.equal(e.example_th,r.example_th);assert.equal(e.thai_meaning,r.thai_meaning);
   assert.equal(e.pronunciation_th,r.pronunciation_th);assert.equal(e.sources[0].locator,r.source_id);
   assert.equal(source.text.split('\n')[e.sources[0].line-1].trim(),`### ${r.source_id} — ${r.term}`);
   if(e.category==='acronym'){assert.ok(e.acronym);assert.ok(e.full_form);}
   assert.ok(read('content/isc2-cc-2026/vocabulary/supplemental-candidates.md').includes(e.id));
 }
 for(const r of report.coverage){const e=byId.get(r.target);const fields=[e.term,e.acronym,e.full_form,e.thai_meaning,e.definition_en,e.explanation_th,...e.keywords].filter(Boolean);assert.ok(fields.some(s=>s.toLowerCase().includes(r.term.toLowerCase())),`Source alias must be searchable: ${r.term}`);}
});

test('corrected explanations preserve important boundaries instead of replacing them with generic claims',()=>{
 assert.match(byId.get('VOC-CC26-D3-083').definition_en,/both, or neither/);
 assert.match(byId.get('VOC-CC26-D3-061').definition_en,/not identical/);
 assert.doesNotMatch(byId.get('VOC-CC26-D3-058').example_en,/immune/);
 assert.match(byId.get('VOC-CC26-D3-087').exam_relevance,/avoid claiming.*only possible/i);
 assert.match(byId.get('VOC-CC26-D3-098').exam_relevance,/already complete/);
 assert.match(byId.get('VOC-CC26-D2-101').definition_en,/may still describe a valid option/);
 assert.match(byId.get('VOC-CC26-D1-121').exam_relevance,/does not add a new MFA factor/);
});

test('question banks, their source metadata, quiz and vocabulary UI code remain byte-for-byte unchanged',()=>{
 for(const [path,hash]of Object.entries(report.protected_hashes))assert.equal(sha(fs.readFileSync(path)),hash,path);
});

test('real loader, categories and selector counts match the published 205 Domain 3 / 757 combined cards',async()=>{
 assert.deepEqual(Object.values(data).map(d=>d.entries.length),[150,101,205,266,35]);
 for(const d of Object.values(data)){
   const counts=d.entries.reduce((r,e)=>(r[e.category]=(r[e.category]||0)+1,r),{});assert.equal(d.total_entries,d.entries.length);
   for(const key of new Set([...Object.keys(counts),...Object.keys(d.categories_summary)]))assert.equal(d.categories_summary[key]||0,counts[key]||0);
 }
 assert.equal((await loadVocabularyData(3)).total_entries,205);assert.equal((await loadVocabularyData('all')).total_entries,757);
 assert.equal(versions.find(v=>v.id==='isc2-cc-vocabulary').vocabularyCount,757);
});
