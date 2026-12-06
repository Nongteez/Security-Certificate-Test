import fs from 'node:fs';
import path from 'node:path';
export async function verifyRemediation({port,send,evalJs,waitFor,check,screenshotDir}) {
  const run=(fn,...args)=>evalJs(`(${fn})(${args.map(x=>JSON.stringify(x)).join(',')})`);
  const click=sel=>run(x=>document.querySelector(x).click(),sel);
  const records=[];
  const root='[data-reading-quiz="domain5-review"]';
  const answers=[0,0,1,1,2,0,2,3,1,2,1,2];
  async function capture(selector,name){
    await new Promise(r=>setTimeout(r,100));
    await run(async s=>{document.querySelector(s).scrollIntoView({block:'start',behavior:'instant'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));},selector);
    const {data}=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(path.join(screenshotDir,name+'.png'),Buffer.from(data,'base64'));
    const bounds=await run(sel=>{const b=document.querySelector(sel).getBoundingClientRect();return {x:b.x,y:b.y+scrollY,width:b.width,height:b.height};},selector);
    if(bounds.width>500)for(let offset=0,part=1;offset<bounds.height;offset+=1200,part++){
      const {data:section}=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:Math.max(0,bounds.x),y:Math.max(0,bounds.y+offset),width:bounds.width,height:Math.min(1200,bounds.height-offset),scale:1}});
      fs.writeFileSync(path.join(screenshotDir,name+'-part-'+part+'.png'),Buffer.from(section,'base64'));
    }
  }
  for(const theme of ['light','dark'])for(const width of [1440,390,320]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:false});
    await send('Page.navigate',{url:`http://localhost:${port}/?remediation=${theme}-${width}#/reading-edit/domain-5#domain-5-review`});
    try { await waitFor(`document.querySelector('${root} .rr-option')`); }
    catch (error) {
      console.log(await evalJs('({text:document.body.innerText.slice(-2500),root:document.querySelector("#domain-5-review")?.outerHTML.slice(0,1500)})'));
      throw error;
    }
    await run(t=>{if(document.documentElement.dataset.theme!==t)document.querySelector('#reading-theme-toggle').click();},theme);
    const counts=await evalJs(`Object.fromEntries([...document.querySelectorAll('[data-d5-review]')].map(e=>[e.dataset.d5Review,e.querySelector('[data-count]')?.textContent||e.querySelectorAll('[data-case],.rr-step,.d5-process-reference').length]))`);
    check(String(counts.comparisons).startsWith('12 /')&&String(counts.traps).startsWith('8 /')&&String(counts.cues).startsWith('42 /')&&counts.integrated===5&&counts.processes===5,JSON.stringify(counts));
    check(await evalJs('document.querySelectorAll("[data-d5-takeaways] > li").length===10'),'Ten takeaways missing');
    await capture('[data-d5-takeaways]',`takeaways-${width}-${theme}`);
    for(const section of ['comparisons','traps','quiz','integrated','processes','cues'])await capture(`[data-d5-review="${section}"]`,`${section}-${width}-${theme}`);
    for(const section of ['comparisons','integrated']) {
      const sel=`[data-d5-review="${section}"]`;
      await run(s=>document.querySelector(s+' details').open=true,sel);
      await capture(sel,`expanded-${section}-${width}-${theme}`);
      check(await run(s=>document.querySelectorAll(s+' details > summary').length===document.querySelectorAll(s+' details').length,sel),'Nested duplicate summaries');
      await run(s=>document.querySelector(s+' details').open=false,sel);
    }
    for(const section of ['traps','cues']){
      const sel=`[data-d5-review="${section}"]`;
      await run(s=>{const i=document.querySelector(s+' [data-search]');i.value='no-such-term-874';i.dispatchEvent(new Event('input'));},sel);
      check(await run(s=>document.querySelector(s+' [data-items]').textContent.includes('ไม่พบ'),sel),'No empty search state');
      await click(sel+' [data-choice="clear"]');
    }
    for(const section of ['comparisons','cues']){
      const sel=`[data-d5-review="${section}"]`;
      await run(s=>{const el=document.querySelector(s+' [data-objective]');el.value='5.1';el.dispatchEvent(new Event('change'));},sel);
      check(await run(s=>document.querySelector(s+' [data-count]').textContent.startsWith(s.includes('cues')?'4 /':'5 /'),sel),'Objective filter failed');
      await capture(sel,`filtered-${section}-${width}-${theme}`);await click(sel+' [data-choice="clear"]');
    }
    await run(()=>{const el=document.querySelector('[data-d5-review="traps"] [data-search]');el.value='ลายมือ';el.dispatchEvent(new Event('input'));});
    check(await evalJs('!document.querySelector("[data-d5-review=traps] [data-count]").textContent.startsWith("0 /")'),'Thai search failed');
    await click('[data-d5-review="traps"] details summary');await capture('[data-d5-review="traps"]',`trap-search-${width}-${theme}`);
    await click('[data-d5-review="traps"] details summary');await click('[data-d5-review="traps"] [data-choice="clear"]');
    await run(()=>{const el=document.querySelector('[data-d5-review="cues"] [data-mode]');el.value='recall';el.dispatchEvent(new Event('change'));});
    check(await evalJs('document.querySelectorAll("[data-d5-review=cues] details").length===42 && !document.querySelector("[data-d5-review=cues] details").open'),'Recall state missing');
    await click('[data-d5-review="cues"] details summary');await capture('[data-d5-review="cues"]',`recall-${width}-${theme}`);
    for(let c=0;c<5;c++){
      const sel=`[data-case="${c}"]`;
      const values=await run(s=>[...document.querySelectorAll(s+' [data-case-body] [data-choice]')].map(e=>e.dataset.choice),sel);
      for(const v of values){
        await click(`${sel} [data-choice="${v}"]`);
        if(c===2||c===4)check(await run((s,k)=>document.activeElement===document.querySelector(s+` [data-choice="${k}"]`),sel,v),'Widget lost focus after rebuild');
      }
      await capture(sel,`case-${c}-${width}-${theme}`);
    }
    const purple='[data-case="4"]';
    await click(purple+' [data-choice=reset]');await click(purple+' [data-choice=logging]');await click(purple+' [data-choice=logic]');
    check(!await run(s=>document.querySelector(s+' [data-purple-result]').textContent.includes('expected alert'),purple),'Purple result revealed before retest');
    await click(purple+' [data-choice=retest]');check(await run(s=>document.querySelector(s+' [data-purple-result]').textContent.includes('expected alert'),purple),'Purple retest failed');
    await click('[data-case="2"] [data-choice=audit]');await click('[data-case="2"] [data-choice=remediate]');await click('[data-case="2"] [data-choice=audit]');
    check(await run(()=>document.querySelector('[data-case="2"] tbody').textContent.includes('DENY ✓ Verified')),'Reaudit changed actual configuration');
    await capture('[data-case="2"]',`drift-verified-${width}-${theme}`);
    await capture(purple,`purple-validated-${width}-${theme}`);
    check(await evalJs('document.documentElement.scrollWidth<=innerWidth'),'Overflow');
    records.push({theme,width,counts});
  }
  await click(root+' .rr-translate');
  for(let i=0;i<12;i++){
    await click(root+` .rr-step:nth-child(${i+1})`);
    check(await run(s=>document.querySelector(s+' .rr-stem-th').checkVisibility()&&document.querySelectorAll(s+' .rr-option-th').length===4,root),'Translation incomplete');
    await click(root+` .rr-option:nth-child(${i === 0 ? 2 : answers[i]+1})`);
    await click(root+` .rr-option:nth-child(${i === 0 ? 1 : 4})`);
    if(!i)await capture(root,'knowledge-answered');
  }
  check(await run(s=>document.querySelector(s+' .rr-results').textContent.includes('11 / 12'),root),'First-attempt score failed');
  await capture(root,'knowledge-complete');
  await click(root+' .rr-result-actions button');
  check(await run(s=>document.querySelectorAll(s+' .rr-step').length===1,root),'Missed-question review failed');
  await click(root+' .rr-reset');
  await send('Page.navigate',{url:`http://localhost:${port}/#/reading-edit/domain-5#topic-5-5-security-teaming`});
  await waitFor('document.querySelectorAll(".d5-team-section").length===3');
  for(const theme of ['light','dark'])for(const width of [1440,390,320]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:false});
    await run(t=>{if(document.documentElement.dataset.theme!==t)document.querySelector('#reading-theme-toggle').click();},theme);
    for(const color of ['blue','red','purple'])await capture('.d5-team-section.d5-team-'+color,`team-${color}-${width}-${theme}`);
    await capture('#d5-team-relationship',`team-relationship-${width}-${theme}`);
  }
  fs.writeFileSync(path.join(screenshotDir,'verification.json'),JSON.stringify({records,focusRetention:'C/E all actions in six layouts passed',takeaways:10,quiz:'12 translations; locked first attempt 11/12; missed review; reset',filters:'Objective, Thai search, empty, clear, recall passed'},null,2));
  console.log('Verified six review sections, explorers, cases, bilingual quiz and team roles');
}
