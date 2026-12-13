import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadVocabularyData} from '../js/core/vocabulary-loader.js';
import {renderVocabularyScreen} from '../js/ui/screen-vocabulary.js';
import {createVocabularyDOM,change,input,check} from './fixtures/vocabulary-dom.mjs';
const report=JSON.parse(fs.readFileSync('docs/reviews/domain3-vocabulary200-coverage.json','utf8'));
const all=await loadVocabularyData('all'),data=await loadVocabularyData(3);
const dom=createVocabularyDOM(),root=dom.container;
const find=s=>{const n=root.querySelector(s);assert.ok(n,s);return n;};
const ids=()=>root.querySelectorAll('.vocab-dict-card').map(c=>c.getAttribute('data-card-id'));
const count=()=>Number(find('.vocab-count-indicator').querySelectorAll('strong')[0].textContent);
try{
 await renderVocabularyScreen(root,()=>{});assert.equal(count(),757);assert.equal(ids().length,757);
 for(const r of report.coverage){input(find('#vocab-search-input'),r.term);assert.ok(ids().includes(r.target),`${r.source_id}: ${r.term}`);find('#btn-clear-search').click();}
 change(find('#vocab-domain-select'),'3');assert.equal(count(),205);assert.deepEqual(ids(),data.entries.map(e=>e.id));
 for(const objective of ['3.1','3.2','exam_strategy'])assert.ok(find(`[data-obj-check="${objective}"]`));
 check(find('[data-obj-check="3.2"]'),true);assert.deepEqual(ids(),data.entries.filter(e=>e.objective==='3.2').map(e=>e.id));find('#btn-clear-objectives').click();
 check(find('[data-cat-check="exam_language"]'),true);assert.deepEqual(ids(),data.entries.filter(e=>e.category==='exam_language').map(e=>e.id));find('#btn-clear-categories').click();
 const targets=new Set([...report.coverage.filter(r=>r.action==='add').map(r=>r.target),...report.corrections.filter(r=>r.id.startsWith('VOC-CC26-D3-')).map(r=>r.id)]);
 for(const id of targets){const e=data.entries.find(e=>e.id===id);find(`[data-card-id="${id}"]`).click();const body=find('#vocab-modal-body').textContent;
   for(const field of ['thai_meaning','definition_en','explanation_th','example_en','example_th','exam_relevance','exam_relevance_th'])assert.ok(body.includes(e[field]),`${id} ${field}`);
   find('#btn-vocab-modal-close').click();}
 const sample=data.entries.find(e=>e.term==='Managed Device');
 input(find('#vocab-search-input'),sample.thai_meaning);assert.ok(ids().includes(sample.id));find('#btn-clear-search').click();
 input(find('#vocab-search-input'),'no-such-vocabulary-200-sentinel');assert.equal(count(),0);find('#btn-clear-search').click();
 find('#tab-flashcards').click();const seen=[];
 for(let i=0;i<data.entries.length;i++){const c=find('#flashcard-card');seen.push(c.querySelector('[data-open-detail]').getAttribute('data-open-detail'));assert.ok(c.textContent.includes(data.entries[i].term));find('#btn-card-flip').click();assert.ok(c.classList.contains('is-flipped'));if(i<data.entries.length-1)find('#btn-card-next').click();}
 assert.deepEqual(seen,data.entries.map(e=>e.id));find('#btn-card-shuffle').click();const shuffled=[];
 for(let i=0;i<data.entries.length;i++){shuffled.push(find('#flashcard-card').querySelector('[data-open-detail]').getAttribute('data-open-detail'));if(i<data.entries.length-1)find('#btn-card-next').click();}
 assert.deepEqual([...shuffled].sort(),data.entries.map(e=>e.id).sort());find('#btn-card-reset-order').click();assert.ok(find('#flashcard-card').textContent.includes(data.entries[0].term));
 console.log(`PASS: all 200 source terms searchable, 757/205 counts, filters, ${targets.size} full bilingual modals, 205 flashcards, flip/shuffle/reset.`);
}finally{dom.restore();}
