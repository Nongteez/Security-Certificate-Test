import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {buildSourceQuestions} from './import-domain3-update60.mjs';
import {reasons} from './domain3-mixedv2-50-explanations.mjs';

const sourcePath='ISC2 Update 2026/Domain 3/ISC2_CC_Domain3_2026_50_Mixed_Questions_V2.md';
const bankPath='data/certs/isc2/cc/versions/next-bank/questions/domain-3.js';
const metadataPath='data/certs/isc2/cc/versions/next-bank/question-metadata.json';
const sha=s=>createHash('sha256').update(s).digest('hex');
const source=fs.readFileSync(sourcePath,'utf8');
const {questions:added,metadata:addedMetadata}=buildSourceQuestions({source,sourcePath,reasons,expectedCount:50,firstSource:120,firstId:1524,
 provenance:'User-supplied newly authored mixed IAM practice question. Source options, keys, Thai reasons, vocabulary, thinking guide and memory tip retained; English option reasons added. Any stem clarification is explicitly recorded. Raw source unchanged; expanded topics are teaching context, not an official exam prediction.'});

const references={scim:'https://www.rfc-editor.org/rfc/rfc7644',oidc:'https://openid.net/specs/openid-connect-core-1_0.html',
 oauth:'https://www.rfc-editor.org/rfc/rfc6749',saml:'https://www.oasis-open.org/standard/saml/',
 rbac:'https://csrc.nist.gov/Projects/Role-Based-Access-Control/faqs',abac:'https://csrc.nist.gov/pubs/sp/800/162/upd2/final'};
const reviews=added.map((q,i)=>{
 const sourceNumber=120+i;
 const refs=sourceNumber===126?['scim']:sourceNumber===129?['oidc']:sourceNumber===153?['saml']:sourceNumber===162?['oauth']:
   [122,135,168].includes(sourceNumber)?['rbac']:[124,138,163].includes(sourceNumber)?['abac']:[];
 return {id:q.id,source_id:`D3-${sourceNumber}`,source_key:'ABCD'[q.correct_idx],final_key:'ABCD'[q.correct_idx],answer_verdict:'confirmed',
   bilingual_review:'Checked EN/TH question meaning, four options and keyed answer; original Thai per-option reasons retained.',
   explanation_review:'Added specific English reasons for the correct and three incorrect choices; checked FIRST/BEST/LEAST and explicit policy assumptions.',
   reference_ids:refs,editorial_changes:[]};
});
// "Active" can mean activity rather than account status. The original Thai
// already describes an enabled account, so clarify the new English stem only.
const original=added[0].question;
added[0].question='An enabled account has not been used for a year. What should a reviewer do FIRST?';
reviews[0].editorial_changes.push({field:'question',before:original,after:added[0].question,
 reason:'Distinguish enabled account status from recent activity; matches the existing Thai wording. Options, key C and meaning retained.'});
for(const [i,m]of addedMetadata.entries()){
 m.target=added[i].question;
 m.review={date:'2026-12-20',record:'docs/reviews/domain3-mixedv2-50-coverage.json',...reviews[i]};
}
const text=fs.readFileSync(bankPath,'utf8'),start=text.indexOf('['),end=text.lastIndexOf(']');
const old=[...text.slice(start+1,end).matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)].map(m=>({raw:m[0],q:JSON.parse(m[0])}));
assert.equal(old.length,150,'Unexpected or already imported baseline; refusing to overwrite.');
const protectedPaths=[];
for(const version of ['2026','next-bank'])for(let d=1;d<=5;d++){if(version==='next-bank'&&d===3)continue;protectedPaths.push(`data/certs/isc2/cc/versions/${version}/questions/domain-${d}.js`);}
for(let d=1;d<=5;d++)protectedPaths.push(`content/isc2-cc-2026/vocabulary/domain-${d}.json`);
protectedPaths.push('js/core/quiz-engine.js','js/core/question-loader.js','js/core/storage.js','js/core/study-answers.js',sourcePath);
const protectedHashes=Object.fromEntries(protectedPaths.map(p=>[p,sha(fs.readFileSync(p))]));
const all=[];for(let d=1;d<=5;d++){const raw=fs.readFileSync(`data/certs/isc2/cc/versions/next-bank/questions/domain-${d}.js`,'utf8');all.push(...JSON.parse(raw.slice(raw.indexOf('['),raw.lastIndexOf(']')+1)));}
assert.ok(added.every(q=>!all.some(a=>a.id===q.id)),'ID collision');
const normalize=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
for(const f of ['question','question_th']){const seen=new Set(all.map(q=>normalize(q[f])));for(const q of added){assert.ok(!seen.has(normalize(q[f])),`Duplicate ${f}: ${q.id}`);seen.add(normalize(q[f]));}}
const fresh=added.map(q=>({q,raw:JSON.stringify(q,null,2).split('\n').map(l=>'  '+l).join('\n')}));
// Preserve all 66 previously arranged opening items. Spread the remaining 84
// prior questions through the 50 new items, using one or two prior items per gap.
const ordered=old.slice(0,66);let index=66;
for(let i=0;i<50;i++){
 const count=Math.floor((i+1)*84/50)-Math.floor(i*84/50);assert.ok(count===1||count===2);
 ordered.push(...old.slice(index,index+count),fresh[i]);index+=count;
}
assert.equal(index,150);assert.equal(ordered.length,200);
assert.deepEqual(ordered.filter(r=>r.q.id<1524).map(r=>r.q),old.map(r=>r.q));
const output=(text.slice(0,start+1)+'\n'+ordered.map(r=>r.raw).join(',\n')+'\n'+text.slice(end))
 .replace('150 practice items: 31 original plus 60 mixed-level, 30 keyword and 29 Easy items.','200 practice items: 150 prior items plus 50 Mixed Practice V2 items.');
const mt=fs.readFileSync(metadataPath,'utf8'),meta=JSON.parse(mt),me=mt.lastIndexOf(']');assert.equal(meta.length,640);
const metadataOutput=mt.slice(0,me).trimEnd()+',\n'+JSON.stringify(addedMetadata,null,2).slice(2,-2)+'\n'+mt.slice(me);
assert.deepEqual(JSON.parse(metadataOutput).slice(0,meta.length),meta);
const report={date:'2026-12-20',source:sourcePath,source_sha256:sha(source),added:50,domain3_total:200,current_total:690,
 baseline_domain3_sha256:sha(text),baseline_metadata_records_sha256:sha(JSON.stringify(meta)),protected_hashes:protectedHashes,references,records:reviews};
fs.writeFileSync(bankPath,output);fs.writeFileSync(metadataPath,metadataOutput);
fs.writeFileSync('docs/reviews/domain3-mixedv2-50-coverage.json',JSON.stringify(report,null,2)+'\n');
for(const [p,hash]of Object.entries(protectedHashes))assert.equal(sha(fs.readFileSync(p)),hash,p);
console.log('Added D3-120–169 / IDs 1524–1573. Domain 3 200 / Current 690. Kept first 66; mixed 1–2 prior / 1 new. All 150 prior records and Random unchanged.');
