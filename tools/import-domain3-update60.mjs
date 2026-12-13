import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {reasons} from './domain3-update60-explanations.mjs';

export const sourcePath='ISC2 Update 2026/Domain 3/ISC2_CC_Domain3_2026_60_Questions.md';
const bankPath='data/certs/isc2/cc/versions/next-bank/questions/domain-3.js';
const metadataPath='data/certs/isc2/cc/versions/next-bank/question-metadata.json';
const letters='ABCD';
const levels={'Easy':'easy','Easy–Medium':'easy-medium','Medium':'medium','Medium+':'medium-plus'};

export function buildQuestions(source=fs.readFileSync(sourcePath,'utf8')){
  return buildSourceQuestions({source,sourcePath,reasons,expectedCount:60,firstSource:1,firstId:1345});
}

export function buildSourceQuestions({source,sourcePath,reasons,expectedCount,firstSource,firstId,
  provenance='User-supplied original/reconstructed bilingual practice question; historical wording not verified by source author. Source stems, options, keys, Thai per-option reasons, vocabulary, thinking guide and memory tip retained. English per-option explanations added; raw source unchanged.'}){
  const hash=createHash('sha256').update(source).digest('hex');
  const blocks=[...source.matchAll(/^## Question (D3-\d{3})\r?\n([\s\S]*?)(?=^## Question |$(?![\s\S]))/gm)];
  assert.equal(blocks.length,expectedCount);assert.equal(reasons.length,expectedCount);
  const metadata=[];
  const questions=blocks.map((block,i)=>{
    const body=block[2];
    const field=name=>{const line=body.split(/\r?\n/).find(l=>l.startsWith(name+': '));assert.ok(line,name);return line.slice(name.length+2).trim();};
    const section=name=>{const match=[...body.matchAll(/^### (.+)\r?\n([\s\S]*?)(?=^### |$(?![\s\S]))/gm)].find(m=>m[1].trim()===name);assert.ok(match,name);return match[2].trim().replace(/\n\s*---\s*$/,'').trim();};
    assert.equal(block[1],`D3-${String(i+firstSource).padStart(3,'0')}`);assert.equal(field('Domain'),'3');
    const options=section('Options (EN)').split(/\r?\n/).map(l=>l.match(/^([A-D])\. (.+)$/));
    const optionsTh=section('Options (TH)').split(/\r?\n/).map(l=>l.match(/^([A-D])\. (.+)$/));
    assert.equal(options.length,4);assert.equal(optionsTh.length,4);
    const answer=section('Correct Answer').split(/\r?\n/);const correct=letters.indexOf(answer[0]);assert.ok(correct>=0);
    assert.equal(answer[1],`EN: ${options[correct][2]}`);assert.equal(answer[2],`TH: ${optionsTh[correct][2]}`);
    const thReasons=section('Explanation').split(/\r?\n/).map(l=>l.match(/^- ([A-D])\. (.+?) — (ถูก|ไม่ถูก): (.+)$/));
    assert.equal(thReasons.length,4);assert.equal(reasons[i].length,4);
    for(let j=0;j<4;j++){
      assert.ok(options[j]&&optionsTh[j]&&thReasons[j]);
      assert.equal(options[j][1],letters[j]);assert.equal(optionsTh[j][1],letters[j]);assert.equal(thReasons[j][1],letters[j]);
      assert.equal(thReasons[j][2],options[j][2]);assert.equal(thReasons[j][3],j===correct?'ถูก':'ไม่ถูก');
      assert.ok(reasons[i][j].length>20);assert.doesNotMatch(reasons[i][j],/[ก-๙�]/);
    }
    const level=field('Difficulty');assert.ok(levels[level]);assert.match(field('Exam Objective'),/^3\.[12]$/);
    const q={id:firstId+i,dom:3,difficulty:levels[level],question:section('Question (EN)'),options:options.map(o=>o[2]),correct_idx:correct,
      explanation:reasons[i].map((r,j)=>`${letters[j]}. ${j===correct?'Correct':'Incorrect'}: ${r}`).join('\n'),short_explanation_en:reasons[i][correct],
      question_th:section('Question (TH)'),options_th:optionsTh.map(o=>o[2]),
      explanation_th:thReasons.map((r,j)=>`${letters[j]}. ${j===correct?'ถูก':'ผิด'}: ${r[4]}`).join('\n'),
      explanation_detail:{correct:{en:reasons[i][correct],th:thReasons[correct][4]},
        incorrect:reasons[i].flatMap((r,j)=>j===correct?[]:[{letter:letters[j],text_en:r,text_th:thReasons[j][4]}]),
        exam_tip:{en:reasons[i][correct],th:section('Memory Tip')}},
      vocabulary:section('Vocabulary').split(/\r?\n/).map(l=>{const m=l.match(/^- (.+?) \| (.+?) \| (.+)$/);assert.ok(m);return {en:m[1],pronunciation_th:m[2],th:m[3]};}),
      thinking_guide_th:section('Thinking Guide')};
    const line=source.slice(0,block.index).split('\n').length;
    metadata.push({id:q.id,domain:3,objective:field('Exam Objective'),target:q.question,
      source:{path:sourcePath,line,heading:`Question ${block[1]}`,question:block[1]},source_start:line,
      source_end:line+block[0].trimEnd().split('\n').length-1,source_sha256:hash,topic:field('Topic'),difficulty_estimate:q.difficulty,source_difficulty:level,
      supporting_claim:q.short_explanation_en,
      provenance,
      review_status:'Model-assisted technical and bilingual desk review; independent qualified human acceptance and calibrated difficulty not claimed.'});
    return q;
  });
  return {questions,metadata};
}

function publish(){
  const {questions:added,metadata:addedMetadata}=buildQuestions();
  const text=fs.readFileSync(bankPath,'utf8'),start=text.indexOf('['),end=text.lastIndexOf(']');
  const existing=[...text.slice(start+1,end).matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)].map(m=>({raw:m[0],q:JSON.parse(m[0])}));
  assert.equal(existing.length,31,'Unexpected baseline or already imported; refusing to overwrite.');
  const all=[];
  for(let d=1;d<=5;d++){const raw=fs.readFileSync(`data/certs/isc2/cc/versions/next-bank/questions/domain-${d}.js`,'utf8');all.push(...JSON.parse(raw.slice(raw.indexOf('['),raw.lastIndexOf(']')+1)));}
  assert.ok(added.every(q=>!all.some(a=>a.id===q.id)),'ID collision');
  const normalize=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  for(const field of ['question','question_th']){const seen=new Set(all.map(q=>normalize(q[field])));for(const q of added){assert.ok(!seen.has(normalize(q[field])),`Duplicate ${field}: ${q.id}`);seen.add(normalize(q[field]));}}
  const newRecords=added.map(q=>({q,raw:JSON.stringify(q,null,2).split('\n').map(l=>'  '+l).join('\n')}));
  const easy=newRecords.filter(r=>r.q.difficulty==='easy'),other=newRecords.filter(r=>r.q.difficulty!=='easy');
  assert.equal(easy.length,18);assert.equal(other.length,42);
  const ordered=[];let ei=0,oi=0,group=0;
  while(ei<easy.length){const count=group++%2===0?3:2;ordered.push(...easy.slice(ei,ei+count));ei=Math.min(ei+count,easy.length);ordered.push(existing[oi++]);}
  // Retain the existing cohort's relative order and the other new levels' source order.
  ordered.push(...existing.slice(oi),...other);assert.equal(ordered.length,91);
  const byId=qs=>[...qs].sort((a,b)=>a.id-b.id);
  assert.deepEqual(byId(ordered.map(r=>r.q)),byId([...existing.map(r=>r.q),...added]));
  const output=(text.slice(0,start+1)+'\n'+ordered.map(r=>r.raw).join(',\n')+'\n'+text.slice(end))
    .replace('Original practice items; 23 accepted after assistant academic/bilingual QA.','91 practice items: 31 existing plus 60 user-supplied mixed-difficulty items.');
  const mt=fs.readFileSync(metadataPath,'utf8'),meta=JSON.parse(mt),me=mt.lastIndexOf(']');
  assert.ok(meta.every(m=>!added.some(q=>q.id===m.id)));
  const metadataOutput=mt.slice(0,me).trimEnd()+',\n'+JSON.stringify(addedMetadata,null,2).slice(2,-2)+'\n'+mt.slice(me);
  assert.deepEqual(JSON.parse(metadataOutput).slice(0,meta.length),meta);
  fs.writeFileSync(bankPath,output);fs.writeFileSync(metadataPath,metadataOutput);
  console.log('Domain 3: 31 existing + 60 new = 91; Current total 521. Easy 18 used in the encouraging opening; other source levels retained. Existing records and Random unchanged.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)publish();
