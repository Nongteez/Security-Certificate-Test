// Stored sequential order only: Easy 3, existing 1, Easy 2, existing 1, six times.
import fs from 'node:fs';
import assert from 'node:assert/strict';

const path = 'data/certs/isc2/cc/versions/next-bank/questions/domain-1.js';
const text = fs.readFileSync(path, 'utf8');
const start = text.indexOf('['), end = text.lastIndexOf(']');
const records = [...text.slice(start + 1, end).matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)]
  .map(match => ({raw: match[0], q: JSON.parse(match[0])}));
assert.equal(records.length, 150);
const easy = records.filter(r => r.q.id >= 1286 && r.q.id <= 1315).sort((a,b) => a.q.id-b.q.id);
const existing = records.filter(r => r.q.id < 1286 || r.q.id > 1315);
assert.equal(easy.length,30); assert.equal(existing.length,120);
assert.ok(easy.every(r => r.q.difficulty === 'easy'));
const ordered = [];
let easyIndex=0, existingIndex=0;
for (let round=0; round<6; round++) {
  ordered.push(...easy.slice(easyIndex,easyIndex+3)); easyIndex+=3;
  ordered.push(existing[existingIndex++]);
  ordered.push(...easy.slice(easyIndex,easyIndex+2)); easyIndex+=2;
  ordered.push(existing[existingIndex++]);
}
ordered.push(...existing.slice(existingIndex));
assert.equal(ordered.length,150);
const byId = items => [...items].sort((a,b)=>a.id-b.id);
assert.deepEqual(byId(ordered.map(r=>r.q)),byId(records.map(r=>r.q)));
// Move original raw record blocks, without rewriting their content or formatting.
const output = text.slice(0,start+1)+'\n'+ordered.map(r=>r.raw).join(',\n')+'\n'+text.slice(end);
fs.writeFileSync(path,output);
console.log('Domain 1 reordered: six rounds of Easy 3 / existing 1 / Easy 2 / existing 1, then 108 existing items. All 150 records preserved.');
