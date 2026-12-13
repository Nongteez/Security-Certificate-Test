import fs from 'node:fs';
import assert from 'node:assert/strict';
import {buildSourceQuestions} from './import-domain3-update60.mjs';
import {reasons} from './domain3-keyword30-explanations.mjs';

const sourcePath='ISC2 Update 2026/Domain 3/ISC2_CC_Domain3_2026_30_Keyword_Questions.md';
const bankPath='data/certs/isc2/cc/versions/next-bank/questions/domain-3.js';
const metadataPath='data/certs/isc2/cc/versions/next-bank/question-metadata.json';
const {questions:added,metadata:addedMetadata}=buildSourceQuestions({source:fs.readFileSync(sourcePath,'utf8'),sourcePath,reasons,
  expectedCount:30,firstSource:61,firstId:1405,
  provenance:'User-supplied newly authored bilingual keyword practice question. Source stems, options, keys, Thai option reasons, vocabulary, Thinking Guide and Memory Tip retained; English per-option explanations added. Correctness refers to the question keyword, including NOT and EXCEPT. Raw source unchanged.'});
const text=fs.readFileSync(bankPath,'utf8'),start=text.indexOf('['),end=text.lastIndexOf(']');
const existing=[...text.slice(start+1,end).matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)].map(m=>({raw:m[0],q:JSON.parse(m[0])}));
assert.equal(existing.length,91,'Unexpected baseline or already imported; refusing to overwrite.');
const current=[];
for(let d=1;d<=5;d++){const raw=fs.readFileSync(`data/certs/isc2/cc/versions/next-bank/questions/domain-${d}.js`,'utf8');current.push(...JSON.parse(raw.slice(raw.indexOf('['),raw.lastIndexOf(']')+1)));}
assert.ok(added.every(q=>!current.some(a=>a.id===q.id)),'ID collision');
const normalize=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
for(const f of ['question','question_th']){const seen=new Set(current.map(q=>normalize(q[f])));for(const q of added){assert.ok(!seen.has(normalize(q[f])),`Duplicate ${f}: ${q.id}`);seen.add(normalize(q[f]));}}
const fresh=added.map(q=>({q,raw:JSON.stringify(q,null,2).split('\n').map(l=>'  '+l).join('\n')}));
// Keep the full 25-item encouraging opening; mix keywords into the subsequent practice.
const ordered=existing.slice(0,25);let index=25;
for(const r of fresh){ordered.push(...existing.slice(index,index+2),r);index+=2;}
ordered.push(...existing.slice(index));
assert.equal(ordered.length,121);
const byId=qs=>[...qs].sort((a,b)=>a.id-b.id);
assert.deepEqual(byId(ordered.map(r=>r.q)),byId([...existing.map(r=>r.q),...added]));
assert.deepEqual(ordered.filter(r=>r.q.id<1405).map(r=>r.q),existing.map(r=>r.q));
const output=(text.slice(0,start+1)+'\n'+ordered.map(r=>r.raw).join(',\n')+'\n'+text.slice(end))
  .replace('91 practice items: 31 existing plus 60 user-supplied mixed-difficulty items.','121 practice items: 31 original plus 60 mixed-difficulty and 30 keyword items.');
const mt=fs.readFileSync(metadataPath,'utf8'),meta=JSON.parse(mt),me=mt.lastIndexOf(']');assert.equal(meta.length,521);
assert.ok(meta.every(m=>!added.some(q=>q.id===m.id)));
const metadataOutput=mt.slice(0,me).trimEnd()+',\n'+JSON.stringify(addedMetadata,null,2).slice(2,-2)+'\n'+mt.slice(me);
assert.deepEqual(JSON.parse(metadataOutput).slice(0,meta.length),meta);
fs.writeFileSync(bankPath,output);fs.writeFileSync(metadataPath,metadataOutput);
console.log('Domain 3: 121 questions; Current: 551. Preserved the first 25 items and all 91 existing records; inserted 30 keyword items after each two subsequent existing items.');
