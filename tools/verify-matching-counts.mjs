import assert from 'node:assert/strict';
import {test} from 'node:test';
import fs from 'node:fs';
import bank from '../data/matching/isc2-cc-2026-samples.js';
import {renderMatchingScreen} from '../js/ui/screen-matching.js';
import {state} from '../js/core/state.js';
function fixture(){
 const nodes=new Map();
 const get=(key,dataset={})=>{if(!nodes.has(key))nodes.set(key,{dataset,handlers:{},value:'',disabled:false,addEventListener(t,fn){this.handlers[t]=fn;},setAttribute(k,v){this[k]=v;},focus(){}});return nodes.get(key);};
 const c={innerHTML:'',querySelector:get,querySelectorAll(selector){
  if(['[data-term]','[data-target]'].includes(selector)){
   const attr=selector.slice(1,-1);
   return [...this.innerHTML.matchAll(new RegExp(attr+'="([^"]+)"','g'))].map(([,id])=>{
    const node=get(attr+':'+id,{[attr.slice(5)]:id});
    node.closest=()=>null;
    return node;
   });
  }
  if(selector==='[data-count]')return ['10','20','50','all','custom'].map(count=>{const el=get(`count-${count}`,{count});el.disabled=/^\d+$/.test(count)&&Number(count)>bank.length;return el;});return [];}};
 return {c,get,render(){renderMatchingScreen(c,()=>{});},choose(count){get(`count-${count}`).handlers.change();},input(value){const el=get('#matching-custom-count');el.value=value;el.handlers.input({target:el});},click(id){get('#'+id).handlers.click();}};
}
test('five compact choices default to All with bank-derived preset availability and existing input classes',()=>{
 state.setup.language='en';const f=fixture();f.render();assert.match(f.c.innerHTML,/value="all"[^>]*checked/);assert.equal((f.c.innerHTML.match(/data-count=/g)||[]).length,5);
 const expectedDisabled=[10,20,50].filter(n=>n>bank.length).length;
 assert.equal((f.c.innerHTML.match(/value="(?:10|20|50)"[^>]*disabled/g)||[]).length,expectedDisabled);
 f.choose('custom');assert.match(f.c.innerHTML,new RegExp(`class="form-input count-input" min="1" max="${bank.length}" step="1"`));
});
test('custom validation updates inline feedback and both action states without losing input',()=>{
 const f=fixture();f.render();f.choose('custom');
 for(const value of ['', '0','-1','1.5','1e0',String(bank.length+1),'Infinity','9007199254740993']){
  f.input(value);
  assert.equal(f.get('#matching-count-error').hidden,false);
  assert.match(f.get('#matching-count-error').textContent,new RegExp(`1 to ${bank.length}`));
  for(const action of ['matching-practice','matching-study']){
   assert.equal(f.get('#'+action).disabled,true,value);
   f.click(action);
   assert.match(f.c.innerHTML,/id="matching-coverage-title"/);
  }
 }
 for(const value of ['1','10','50',String(bank.length)]){
  f.input(value);
  assert.equal(f.get('#matching-practice').disabled,false);
  assert.equal(f.get('#matching-study').disabled,false);
  assert.equal(f.get('#matching-count-error').hidden,true);
 }
});
function advance(f,mode){
 if(mode==='practice'){
  const terms=[...f.c.innerHTML.matchAll(/data-term="([^"]+)"/g)];
  const targets=[...f.c.innerHTML.matchAll(/data-target="([^"]+)"/g)];
  assert.equal(terms.length,5);
  terms.forEach(([,term],i)=>{
   f.get('data-term:'+term).handlers.click();
   f.get('data-target:'+targets[i][1]).handlers.click();
  });
  f.click('matching-next');
 }
 f.click('matching-next');
}
const counter = (_mode,i,total) => `Question ${i} / ${total}`;
test('custom selection applies to Practice and Study with exact navigation bounds',()=>{
 const f=fixture();f.render();
 for(const mode of ['practice','study'])for(const count of [1,2]){
  f.choose('custom');f.input(String(count));f.click(`matching-${mode}`);assert.match(f.c.innerHTML,new RegExp(counter(mode,1,count)));
  if(mode==='study')assert.doesNotMatch(f.c.innerHTML,/id="matching-check"/);
  for(let i=1;i<count;i++)advance(f,mode);assert.match(f.c.innerHTML,new RegExp(counter(mode,count,count)));f.click('matching-back');
 }
});
test('expanded bank: preset/custom counts, unique questions and sequential/random order in both modes',()=>{
 const original=[...bank],originalRandom=Math.random;const f=fixture();
 try{
  bank.splice(0,bank.length,...Array.from({length:60},(_,i)=>({...original[i%2],id:`synthetic-${i}`,instruction:{en:`Unique item ${i}`,th:`ข้อ ${i}`},pairs:original[i%2].pairs.map((p,j)=>({...p,termId:`${i}-${p.termId}`,targetId:`${i}-${p.targetId}`,description:j===0?{en:`Unique item ${i}`,th:`ข้อ ${i}`}:p.description}))})));
  f.render();assert.equal((f.c.innerHTML.match(/value="(?:10|20|50)"[^>]*disabled/g)||[]).length,0);
  for(const mode of ['practice','study'])for(const random of [false,true]){
   f.choose('custom');f.input('17');f.get('#matching-shuffle').handlers.change({target:{checked:random}});Math.random=()=>0;
   f.click(`matching-${mode}`);const seen=[];
   for(let i=0;i<17;i++){seen.push(Number(f.c.innerHTML.match(/Unique item (\d+)/)[1]));assert.ok(f.c.innerHTML.includes(counter(mode,i+1,17)));if(i<16)advance(f,mode);}
   assert.equal(new Set(seen).size,17);if(!random)assert.deepEqual(seen,Array.from({length:17},(_,i)=>i));else assert.notDeepEqual(seen,Array.from({length:17},(_,i)=>i));
   f.click('matching-back');
  }
  for(const count of [10,20,50]){f.choose(String(count));f.click('matching-practice');assert.ok(f.c.innerHTML.includes(counter('practice',1,count)));f.click('matching-back');}
 }finally{Math.random=originalRandom;bank.splice(0,bank.length,...original);}
});
test('desktop count grid has five equal tracks and uses shared theme/input styling',()=>{
 const css=fs.readFileSync('css/matching.css','utf8');assert.match(css,/matching-count-grid[^}]*repeat\(5,minmax\(0,1fr\)\)/);assert.match(css,/matching-count-error[^}]*var\(--red\)/);
});
