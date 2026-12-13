import fs from 'node:fs';
import assert from 'node:assert/strict';
import {buildSourceQuestions} from './import-domain3-update60.mjs';
import {reasons} from './domain3-easy29-explanations.mjs';

const sourcePath='ISC2 Update 2026/Domain 3/ISC2_CC_Domain3_2026_29_Easy_Questions.md';
const bankPath='data/certs/isc2/cc/versions/next-bank/questions/domain-3.js';
const metadataPath='data/certs/isc2/cc/versions/next-bank/question-metadata.json';
const {questions:added,metadata:addedMetadata}=buildSourceQuestions({source:fs.readFileSync(sourcePath,'utf8'),sourcePath,reasons,
  expectedCount:29,firstSource:91,firstId:1435,
  provenance:'User-supplied newly authored Easy practice question. Source bilingual options, keys, Thai reasons, vocabulary and learning aids retained. English per-option reasons added; raw source unchanged. Any stem adaptation is explicitly recorded.'});
// The source D3-108 repeats the exact stem of existing ID 1371. Add a short
// scenario to the new published stem only; retain meaning, options and keyed D.
const revised=added.find(q=>q.id===1452),record=addedMetadata.find(m=>m.id===1452);
record.source_original_stems={en:revised.question,th:revised.question_th};
revised.question='A newly configured application has no access grants. Under a default-deny policy, which statement describes access to its resources?';
revised.question_th='แอปพลิเคชันที่เพิ่งตั้งค่ายังไม่มีการมอบสิทธิ์ ภายใต้นโยบายปฏิเสธโดยค่าเริ่มต้น (Default deny) ข้อความใดอธิบายการเข้าถึงทรัพยากรของแอปพลิเคชันนี้?';
record.target=revised.question;
record.editorial_changes=['Added the same no-access-grants context in EN and TH to distinguish the new D3-108 stem from existing ID 1371. Meaning, option order and keyed answer D retained. Raw source and existing question untouched.'];
const text=fs.readFileSync(bankPath,'utf8'),start=text.indexOf('['),end=text.lastIndexOf(']');
const existing=[...text.slice(start+1,end).matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)].map(m=>({raw:m[0],q:JSON.parse(m[0])}));
assert.equal(existing.length,121,'Unexpected baseline or already imported; refusing to overwrite.');
const current=[];
for(let d=1;d<=5;d++){const raw=fs.readFileSync(`data/certs/isc2/cc/versions/next-bank/questions/domain-${d}.js`,'utf8');current.push(...JSON.parse(raw.slice(raw.indexOf('['),raw.lastIndexOf(']')+1)));}
assert.ok(added.every(q=>!current.some(a=>a.id===q.id)),'ID collision');assert.ok(added.every(q=>q.difficulty==='easy'));
const normalize=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
for(const f of ['question','question_th']){const seen=new Set(current.map(q=>normalize(q[f])));for(const q of added){assert.ok(!seen.has(normalize(q[f])),`Duplicate ${f}: ${q.id}`);seen.add(normalize(q[f]));}}
const fresh=added.map(q=>({q,raw:JSON.stringify(q,null,2).split('\n').map(l=>'  '+l).join('\n')}));
// Keep the already-approved opening; extend the encouraging sequence with new Easy items.
const ordered=existing.slice(0,25);let ei=0,oi=25,group=0;
while(ei<fresh.length){const count=group++%2===0?3:2;ordered.push(...fresh.slice(ei,ei+count));ei=Math.min(ei+count,fresh.length);ordered.push(existing[oi++]);}
ordered.push(...existing.slice(oi));assert.equal(ordered.length,150);
const byId=qs=>[...qs].sort((a,b)=>a.id-b.id);
assert.deepEqual(byId(ordered.map(r=>r.q)),byId([...existing.map(r=>r.q),...added]));
assert.deepEqual(ordered.filter(r=>r.q.id<1435).map(r=>r.q),existing.map(r=>r.q));
const output=(text.slice(0,start+1)+'\n'+ordered.map(r=>r.raw).join(',\n')+'\n'+text.slice(end))
  .replace('121 practice items: 31 original plus 60 mixed-difficulty and 30 keyword items.','150 practice items: 31 original plus 60 mixed-level, 30 keyword and 29 Easy items.');
const mt=fs.readFileSync(metadataPath,'utf8'),meta=JSON.parse(mt),me=mt.lastIndexOf(']');assert.equal(meta.length,551);
assert.ok(meta.every(m=>!added.some(q=>q.id===m.id)));
const metadataOutput=mt.slice(0,me).trimEnd()+',\n'+JSON.stringify(addedMetadata,null,2).slice(2,-2)+'\n'+mt.slice(me);
assert.deepEqual(JSON.parse(metadataOutput).slice(0,meta.length),meta);
fs.writeFileSync(bankPath,output);fs.writeFileSync(metadataPath,metadataOutput);
console.log('Domain 3: 150; Current: 580. Kept opening 25; interleaved 29 new Easy with 12 prior questions, followed by 84 prior questions. Existing content/relative order and Random unchanged.');
