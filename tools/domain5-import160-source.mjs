import fs from 'node:fs';
import assert from 'node:assert/strict';
export const batches=[
 {key:'practice50',name:'ISC2_CC_Domain5_Practice_50.md',count:50,firstId:1574},
 {key:'easy60',name:'ISC2_CC_Domain5_Easy_60.md',count:60,firstId:1624},
 {key:'v3-50',name:'ISC2_CC_Domain5_Practice_V3_50.md',count:50,firstId:1684}
];
export function parseBatch(batch){
 const path=`ISC2 Update 2026/Domain 5/${batch.name}`,source=fs.readFileSync(path,'utf8');
 const blocks=[...source.matchAll(/^## Question (\d+)\r?\n([\s\S]*?)(?=^## Question |$(?![\s\S]))/gm)];assert.equal(blocks.length,batch.count);
 const records=blocks.map((b,i)=>{
  const body=b[2];assert.equal(Number(b[1]),i+1);
  const field=n=>{const l=body.split(/\r?\n/).find(l=>l.startsWith(`**${n}:** `));assert.ok(l,n);return l.slice(`**${n}:** `.length).trim();};
  const options=[...body.split('### Choices')[1].split('**Correct Answer')[0].matchAll(/^- \*\*([A-D])\.\*\* (.+)\r?\n[ \t]*- TH: (.+)\r?$/gm)];assert.equal(options.length,4);
  const reasons=[...body.split('### Explanation')[1].split('### Vocabulary')[0].matchAll(/^- \*\*([A-D]) — (ถูก|ผิด):(?:\*\*)? (.+)\r?$/gm)];assert.equal(reasons.length,4);
  const correct='ABCD'.indexOf(field('Correct Answer')[0]);assert.ok(correct>=0);
  assert.equal(field('Correct Answer'),`${'ABCD'[correct]}. ${options[correct][2]}`);
  for(let j=0;j<4;j++){assert.equal(options[j][1],'ABCD'[j]);assert.equal(reasons[j][1],'ABCD'[j]);assert.equal(reasons[j][2],j===correct?'ถูก':'ผิด');}
  const vocabulary=[...body.split('### Vocabulary')[1].split('**Memory Tip')[0].matchAll(/^\| ([^|]+?) \| ([^|]+?) \|\r?$/gm)].map(v=>({en:v[1].trim(),th:v[2].trim()})).filter(v=>v.en!=='English');
  assert.ok(vocabulary.length>=2);assert.ok(vocabulary.every(v=>v.en!=='English'));
  return {batch:batch.key,number:i+1,source_heading:`Question ${b[1]}`,id:batch.firstId+i,topic:field('Topic'),source_difficulty:field('Difficulty'),question:field('Question (EN)'),question_th:field('Question (TH)'),
   options:options.map(o=>o[2].trim()),options_th:options.map(o=>o[3].trim()),correct_idx:correct,reasons_th:reasons.map(r=>r[3].replace(/\*\*$/,'').trim()),
   vocabulary,memory_tip:field('Memory Tip'),source_path:path,source_line:source.slice(0,b.index).split('\n').length,source_end:source.slice(0,b.index).split('\n').length+b[0].trimEnd().split('\n').length-1};
 });return {batch,source,path,records};
}
