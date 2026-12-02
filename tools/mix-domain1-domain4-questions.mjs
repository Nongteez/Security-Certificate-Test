// Change only stored question order. No runtime Random/UI/scoring changes.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

for(const [domain,boundary,total]of [[1,1084,120],[4,1134,171]]){
 const file=`data/certs/isc2/cc/versions/next-bank/questions/domain-${domain}.js`;
 const text=fs.readFileSync(file,'utf8');
 const start=text.indexOf('['),end=text.lastIndexOf(']');
 const questions=JSON.parse(text.slice(start,end+1));
 assert.equal(questions.length,total);
 const rank=q=>createHash('sha256').update(`next-bank-domain-${domain}-mix-v1:${q.id}`).digest('hex');
 const reorder=list=>list.map(q=>({q,rank:rank(q)})).sort((a,b)=>a.rank.localeCompare(b.rank)||a.q.id-b.q.id).map(item=>item.q);
 const old=reorder(questions.filter(q=>q.id<boundary));
 const added=reorder(questions.filter(q=>q.id>=boundary));
 const mixed=[];let oldIndex=0,newIndex=0;
 for(let i=0;i<total;i++){
  // Spread the smaller original cohort evenly; do not pretend age is calibrated difficulty.
  const useOld=Math.ceil((i+1)*old.length/total)>Math.ceil(i*old.length/total);
  mixed.push(useOld?old[oldIndex++]:added[newIndex++]);
 }
 assert.equal(oldIndex,old.length);assert.equal(newIndex,added.length);
 assert.deepEqual([...mixed].sort((a,b)=>a.id-b.id),[...questions].sort((a,b)=>a.id-b.id));
 fs.writeFileSync(file,text.slice(0,start)+JSON.stringify(mixed,null,2)+text.slice(end+1));
 console.log(`Domain ${domain}: interleaved ${old.length} original + ${added.length} added questions; ${mixed.length} records preserved.`);
}
