import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import crypto from 'node:crypto';
import bank from '../data/matching/isc2-cc-2026-samples.js';
import { createMatchingSession, placeTerm, resetMatching, pairScore, submitMatching, matchingSummary } from '../js/core/matching.js';
import {renderMatchingScreen} from '../js/ui/screen-matching.js';
import {state} from '../js/core/state.js';

test('sample schema: two questions, five bijective stable pairs, bilingual fields and real source paths',()=>{
 assert.equal(bank.length,2);
 const ids=new Set();
 for(const q of bank){assert.ok(!ids.has(q.id));ids.add(q.id);assert.equal(q.pairs.length,5);
  for(const field of ['termId','targetId'])assert.equal(new Set(q.pairs.map(p=>p[field])).size,5);
  for(const language of ['en','th']){
   assert.ok(q.instruction[language]);
   for(const p of q.pairs){for(const field of ['term','description','explanation'])assert.ok(p[field][language]);assert.ok(p.domain&&p.objective&&p.topic);p.sources.forEach(path=>assert.ok(fs.existsSync(path)));}
  }
 }
});
function invariant(q,r){const placed=Object.values(r.placements);assert.equal(new Set(placed).size,placed.length);assert.ok(placed.every(id=>r.order.includes(id)));assert.equal(new Set([...placed,...r.order.filter(id=>!placed.includes(id))]).size,5);}
test('placement, swap, bank replacement, return, validation, submission lock and reset',()=>{
 const q=bank[0], r=createMatchingSession(bank).responses[q.id], [a,b,c]=q.pairs;
 assert.equal(submitMatching(q,r),false);
 placeTerm(q,r,a.termId,a.targetId);placeTerm(q,r,b.termId,b.targetId);
 placeTerm(q,r,a.termId,b.targetId);assert.equal(r.placements[a.targetId],b.termId);assert.equal(r.placements[b.targetId],a.termId);invariant(q,r);
 placeTerm(q,r,c.termId,b.targetId);assert.equal(Object.values(r.placements).includes(a.termId),false);invariant(q,r);
 placeTerm(q,r,c.termId,null);assert.equal(Object.values(r.placements).includes(c.termId),false);
 assert.equal(placeTerm(q,r,'invalid',a.targetId),false);assert.equal(placeTerm(q,r,a.termId,'invalid'),false);
 for(const p of q.pairs)placeTerm(q,r,p.termId,p.targetId);
 assert.equal(submitMatching(q,r),true);assert.equal(pairScore(q,r),5);assert.equal(placeTerm(q,r,a.termId,null),false);
 resetMatching(r);assert.deepEqual(r.placements,{});assert.equal(r.submitted,false);assert.equal(r.order.length,5);
});
test('many moves never lose or duplicate terms',()=>{
 const q=bank[0],r=createMatchingSession(bank).responses[q.id];
 for(let i=0;i<500;i++){placeTerm(q,r,q.pairs[i%5].termId,i%7===0?null:q.pairs[(i*3)%5].targetId);invariant(q,r);}
});
test('session order, navigation preservation, exact scoring and unassessed study',()=>{
 const s=createMatchingSession(bank,'practice',true,()=>0);
 assert.notDeepEqual(s.questions.map(q=>q.id),bank.map(q=>q.id));
 const first=s.questions[0],r=s.responses[first.id],order=[...r.order];
 first.pairs.forEach(p=>placeTerm(first,r,p.termId,p.targetId));submitMatching(first,r);
 s.index=1;s.index=0;assert.equal(pairScore(first,s.responses[first.id]),5);assert.deepEqual(r.order,order);
 const second=s.questions[1],r2=s.responses[second.id];second.pairs.forEach((p,i)=>placeTerm(second,r2,second.pairs[(i+1)%5].termId,p.targetId));submitMatching(second,r2);
 assert.deepEqual(matchingSummary(s),{completed:2,correct:5,total:10,percentage:50});
 const study=createMatchingSession(bank,'study');assert.equal(matchingSummary(study).completed,0);
});
function fixture(){
 const map=new Map();
 const el=()=>({handlers:{},dataset:{},addEventListener(type,fn){this.handlers[type]=fn;},focus(){}});
 const get=key=>{if(!map.has(key))map.set(key,el());return map.get(key);};
 return {innerHTML:'',querySelector:get,querySelectorAll(){return [];},click(id){get('#'+id).handlers.click();}};
}
test('configuration, practice, reset, navigation, and study rendering in all languages',()=>{
 for(const language of ['en','th','both']){
  state.setup.language=language;const f=fixture();renderMatchingScreen(f,()=>{});
  assert.match(f.innerHTML,/matching-practice/);assert.ok(f.innerHTML.includes('2'));
  f.click('matching-practice');assert.equal((f.innerHTML.match(/class="matching-row"/g)||[]).length,5);
  assert.doesNotMatch(f.innerHTML,/matching-check|Answer Bank|Drop here|matched<|All answers placed/);assert.doesNotMatch(f.innerHTML,/class="study-metadata"/);
  assert.match(f.innerHTML,/id="matching-next-header"[^>]*disabled/);
  assert.match(f.innerHTML,/id="matching-next"[^>]*disabled[^>]*>Submit Answer/);
  f.click('matching-next');
  assert.ok(f.innerHTML.includes(language==='th'?`ข้อ 1 / ${bank.length}`:`Question 1 / ${bank.length}`));
  assert.match(f.innerHTML,/id="matching-next"[^>]*disabled/);
  assert.doesNotMatch(f.innerHTML,/Matching Practice|ISC2 CC 2026 — Matching Questions|Return to Answer Bank|You can also select/);
  assert.equal((f.innerHTML.match(/data-term=/g)||[]).length,5);
  assert.ok(f.innerHTML.lastIndexOf('class="matching-row"') < f.innerHTML.indexOf('data-bank'));
  assert.ok(f.innerHTML.indexOf('id="matching-reset"') < f.innerHTML.indexOf('class="matching-row"'));
  assert.ok(f.innerHTML.indexOf('data-bank') < f.innerHTML.indexOf('id="matching-next"'));
  assert.equal((f.innerHTML.match(/data-target=/g)||[]).length,5);
  if(language!=='th')assert.match(f.innerHTML,/Match each term to its corresponding description\./);
  if(language!=='en')assert.match(f.innerHTML,/class="question-th"/);
  f.click('matching-reset');f.click('matching-back');
 }
 const f=fixture();
 renderMatchingScreen(f,()=>{});
 assert.doesNotMatch(f.innerHTML,/Select Mode|data-mode=|matching-count-summary|Start Practice|matching-config-footer/);
 assert.match(f.innerHTML,/btn-primary btn-start-quiz" id="matching-practice"[^>]*>[^]*?Practice Mode[^]*?btn-secondary btn-study-answers" id="matching-study"[^>]*>[^]*?Study Answers/);
 f.click('matching-study');
 assert.doesNotMatch(f.innerHTML,/id="matching-reset"|id="matching-check"/);
 assert.equal((f.innerHTML.match(/matching-explanation"/g)||[]).length,5);
 assert.equal((f.innerHTML.match(/option-item correct/g)||[]).length,5);assert.match(f.innerHTML,/Objective /);
 f.click('matching-back');
});
test('protected sources, selector layout, banks, progress and scoring unchanged from task baseline', { skip: !fs.existsSync('scratch/matching-protected-baseline.json') }, ()=>{
 const baseline=JSON.parse(fs.readFileSync('scratch/matching-protected-baseline.json','utf8'));
 for(const [path,hash] of Object.entries(baseline))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path)).digest('hex'),hash,path);
});

// Bind the actual screen handlers to the controls present in each rendered string.
test('practice interactions, submitted feedback, pair totals and completion', () => {
 const controls = new Map();
 const node = (dataset = {}) => ({
  dataset, handlers: {}, classList: { add(){}, remove(){} },
  addEventListener(type, fn) { this.handlers[type] = fn; },
  closest() { return null; }, focus() {}, setAttribute() {}
 });
 const f = {
  contains(el) { return [...controls.values()].includes(el); },
  set innerHTML(html) {
   this.html = html;
   controls.clear();
   let zone;
   for (const [tag] of html.matchAll(/<[a-z][^>]*>/g)) {
    const dataset = Object.fromEntries([...tag.matchAll(/data-(\w+)="([^"]*)"/g)].map(([,key,val]) => [key,val]));
    const el = node(dataset);
    if (dataset.zone) zone = el;
    if (tag.includes(' data-bank ')) zone = null;
    if (dataset.term) { const parent = zone; el.closest = () => parent; }
    const id = tag.match(/ id="([^"]+)"/)?.[1];
    if (id) controls.set('#'+id, el);
    for (const key of Object.keys(dataset)) controls.set(key+':'+dataset[key],el);
    if (tag.includes(' data-bank ')) controls.set('bank',el);
   }
  },
  querySelector(key) { return controls.get(key); },
  querySelectorAll(selector) {
   if (selector.includes('[data-zone]')) return [...controls.entries()].filter(([k]) => k.startsWith('zone:') || k==='bank').map(([,el])=>el);
   const key = selector.match(/^\[data-(\w+)\]$/)?.[1];
   return [...controls.entries()].filter(([k])=>k.startsWith(key+':')).map(([,el])=>el);
  }
 };
 const click = key => controls.get(key).handlers.click();
 const [first,second] = bank;
 const [a,b] = first.pairs;
 const place = (term, target) => {click('#'+term.termId);click('#'+target.targetId);};
 const status = (done,correct,wrong) => {
  assert.ok(f.html.includes(`aria-valuenow="${done}"`));
  assert.deepEqual([...f.html.matchAll(/class="score-val">(\d+)/g)].map(m=>Number(m[1])),[correct,wrong]);
 };
 state.setup.language='both';
 renderMatchingScreen(f,()=>{});
 // Exercise exactly the two prototype questions via the configuration controls.
 controls.get('count:custom').handlers.change();
 controls.get('#matching-custom-count').handlers.input({target:{value:'2',setAttribute(){}}});
 click('#matching-practice');
 status(0,0,0);
 const order = () => !f.html.includes('data-bank') ? [] : [...f.html.split('data-bank').at(-1).matchAll(/data-term="([^"]+)"/g)].map(m=>m[1]);
 const header = enabled => {
  const tag = f.html.match(/<button[^>]+id="matching-next-header"[^>]*>/g);
  assert.equal(tag.length,1);
  assert.equal(tag[0].includes('disabled'),!enabled);
  assert.ok(f.html.indexOf('id="matching-finish"') < f.html.indexOf('id="matching-next-header"'));
  assert.match(tag[0],/btn-secondary btn-quiz-next-header/);
  assert.equal((f.html.match(/id="matching-next"/g)||[]).length,1);
 };
 const original=order();
 header(false);
 assert.equal(original.length,5);
 assert.equal((f.html.match(/data-target="[^"]+" aria-label="[^"]+" aria-describedby="description-\d"><\/button>/g)||[]).length,5);
 assert.doesNotMatch(f.html,/matching-check|Drop here|Answer Bank|⠿/);
 assert.match(f.html,/id="matching-prev"[^>]*disabled/);
 click('#matching-next');
 assert.doesNotMatch(f.html,/id="matching-feedback"/);
 place(a,a);
 assert.equal(order().length,4);
 click('remove:'+a.termId);
 assert.deepEqual(order(),original);
 place(a,a);place(b,b);
 click('#'+a.termId);click('#'+b.termId);
 assert.ok(f.html.split('data-zone="'+a.targetId+'"')[1].split('</li>')[0].includes(b.termId));
 click('#matching-reset');
 assert.deepEqual(order(),original);
 const drag = (term,zone) => {
  controls.get('#'+term.termId).handlers.dragstart({dataTransfer:{setData(){}}});
  controls.get(zone).handlers.drop({preventDefault(){}});
 };
 drag(a,'zone:'+a.targetId);
 drag(a,'zone:'+b.targetId);
 assert.ok(controls.has('#'+a.targetId));
 assert.equal(order().length,4);
 drag(b,'zone:'+b.targetId);
 assert.ok(order().includes(a.termId));
 drag(b,'bank');
 assert.deepEqual(order(),original);
 const previousDocument = globalThis.document;
 try {
  const target=controls.get('zone:'+a.targetId);
  globalThis.document={elementFromPoint:()=>({closest:()=>target})};
  const touch=controls.get('#'+a.termId);
  const event = (time,x) => ({
   touches:[{clientX:x,clientY:20}],changedTouches:[{clientX:x,clientY:20}],
   timeStamp:time,cancelable:true,preventDefault(){this.prevented=true;}
  });
  touch.handlers.touchstart(event(0,0));
  const scroll=event(30,40);
  touch.handlers.touchmove(scroll);
  touch.handlers.touchend(event(90,50));
  assert.equal(scroll.prevented,undefined);
  assert.equal(order().length,5);
  touch.handlers.touchstart(event(100,0));
  touch.handlers.touchmove(event(400,32));
  touch.handlers.touchcancel();
  touch.handlers.touchend(event(440,32));
  assert.equal(order().length,5);
  touch.handlers.touchstart(event(500,0));
  const held=event(800,32);
  touch.handlers.touchmove(held);
  assert.equal(held.prevented,true);
  touch.handlers.touchend(event(840,32));
  assert.equal(order().length,4);
  assert.ok(controls.has('remove:'+a.termId));
 } finally {
  if(previousDocument===undefined)delete globalThis.document;
  else globalThis.document=previousDocument;
 }
 click('#matching-reset');
 click('#'+a.termId);
 click('#matching-reset');
 click('#'+a.targetId);
 assert.equal(order().length,5);
 first.pairs.forEach((term,i)=>place(term,first.pairs[i<2 ? 1-i : i]));
 assert.equal(order().length,0);
 assert.equal(new Set([...f.html.matchAll(/data-term="([^"]+)"/g)].map(m=>m[1])).size,5);
 assert.match(f.html,/id="matching-next"[^>]*>Submit Answer/);
 assert.doesNotMatch(f.html,/data-bank|All answers placed/);
 assert.doesNotMatch(f.html,/id="matching-next"[^>]*disabled|matching-feedback"|option-item wrong/);
 header(false);
 status(0,0,0);
 const submit=controls.get('#matching-next').handlers.click;
 assert.doesNotMatch(f.html,/id="matching-next"[^>]*disabled/);
 assert.match(f.html,/id="matching-next-header"[^>]*disabled/);
 const reset=controls.get('#matching-reset').handlers.click;
 submit();submit();reset();
 status(1,3,2);
 header(true);
 assert.match(f.html,/id="matching-next"[^>]*>Next Question/);
 assert.match(f.html,/3 \/ 5 <span lang="en">Correct/);
 assert.equal((f.html.match(/exp-letter-tag exp-status-correct/g)||[]).length,3);
 assert.equal((f.html.match(/exp-letter-tag exp-status-incorrect/g)||[]).length,2);
 assert.doesNotMatch(f.html,/Why Other Options|Exam Tip|Correct Answer:/);
 const entries=f.html.split('class="matching-explanation"').slice(1);
 assert.equal(entries.length,first.pairs.length);
 first.pairs.forEach((pair,index)=>{
  const entry=entries[index].split('</li>')[0];
  assert.ok(entry.includes(pair.term.en) && entry.includes(pair.term.th));
  assert.ok(entry.includes(pair.explanation.en) && entry.includes(pair.explanation.th));
  if(index<2){
   const mistake=entry.split('class="pair-mistake"')[1].split('</p>')[0];
   assert.ok(mistake.includes(first.pairs[1-index].term.en));
   assert.ok(mistake.includes('Your answer:') && mistake.includes('คำตอบของคุณ:'));
  }else assert.doesNotMatch(entry,/pair-mistake/);
 });
 assert.equal((f.html.match(/class="pair-mistake"/g)||[]).length,2);
 assert.equal((f.html.match(/class="pair-answer"/g)||[]).length,5);
 assert.ok(f.html.indexOf('</article>')<f.html.indexOf('id="matching-feedback"'));
 assert.ok(f.html.indexOf('id="matching-feedback"')<f.html.indexOf('id="matching-next"'));
 assert.doesNotMatch(f.html,/data-remove=|draggable="true"|data-target=/);
 assert.match(f.html,/id="matching-reset"[^>]*disabled/);
 for(const p of first.pairs)for(const lang of ['en','th'])assert.ok(f.html.includes(p.explanation[lang]));
 for (const [i,p] of first.pairs.entries()) {
  const chosen=first.pairs[i<2 ? 1-i : i];
  const row=f.html.split('class="matching-row"')[i+1].split('</li>')[0];
  assert.ok(row.includes(chosen.term.en));
  assert.ok(row.includes(i<2?'option-item wrong':'option-item correct'));
 }
 assert.match(f.html,/class="explanation-header"[^>]*>[\s]*<span>💡/);
 assert.equal((f.html.match(/class="btn btn-primary" id="matching-next"/g)||[]).length,1);
 assert.equal((f.html.match(/class="quiz-feedback-mark"/g)||[]).length,first.pairs.length);
 const submitted=f.html;
 for(const lang of ['en','th','both']){
  state.setup.language=lang;
  renderMatchingScreen(f,()=>{});
  status(1,3,2);
  header(true);
  for(const p of first.pairs){
   assert.equal(f.html.includes(p.explanation.en),lang!=='th');
   assert.equal(f.html.includes(p.explanation.th),lang!=='en');
  }
 }
 assert.equal(f.html,submitted);
 click('#matching-next-header');status(1,3,2);
 header(false);
 assert.match(f.html,/id="matching-next"[^>]*disabled[^>]*>Submit Answer/);
 place(second.pairs[0],second.pairs[0]);
 click('#matching-reset');status(1,3,2);
 assert.equal(order().length,5);
 click('#matching-prev');assert.equal(f.html,submitted);
 click('#matching-next');
 second.pairs.forEach(p=>place(p,p));
 header(false);
 assert.match(f.html,/id="matching-next"[^>]*>Submit Answer/);
 click('#matching-next');status(2,8,2);
 header(false);
 assert.match(f.html,/id="matching-next"[^>]*>Finish Practice/);
 assert.match(f.html,/id="matching-feedback"/);
 click('#matching-next');assert.match(f.html,/80%/);
 click('#matching-review');assert.match(f.html,/study-outline/);
 click('#matching-back');
 // One-question custom practice must still reveal feedback before finishing.
 controls.get('count:custom').handlers.change();
 controls.get('#matching-custom-count').handlers.input({target:{value:'1',setAttribute(){}}});
 click('#matching-practice');
 first.pairs.forEach(p=>place(p,p));
 assert.match(f.html,/id="matching-next"[^>]*>Submit Answer/);
 click('#matching-next');
 status(1,5,0);
 header(false);
 assert.match(f.html,/id="matching-feedback"/);
 assert.match(f.html,/id="matching-next"[^>]*>Finish Practice/);
 click('#matching-next');
 assert.match(f.html,/100%/);
 click('#matching-config');
 controls.get('count:all').handlers.change();
 // Follow the loaded order so the same test works with prototype and expanded banks.
 click('#matching-practice');
 for(const [index,question] of bank.entries()){
  assert.ok(f.html.includes(`Question ${index+1} / ${bank.length}`));
  header(false);
  assert.doesNotMatch(f.html,/id="matching-feedback"|class="pair-answer"|class="pair-mistake"/);
  question.pairs.forEach(p=>place(p,p));
  click('#matching-next');
  header(index<bank.length-1);
  assert.ok(f.html.includes('id="matching-feedback"'));
  if(question.examTip){
   for(const lang of ['en','th']){
    const tip=question.examTip[lang];
    if(tip)assert.ok(f.html.replaceAll('&#39;',"'").includes(tip));
   }
  }else assert.doesNotMatch(f.html,/Exam Tip/);
  if(index<bank.length-1)click('#matching-next-header');
 }
 click('#matching-next');assert.match(f.html,/100%/);
 click('#matching-config');
});
