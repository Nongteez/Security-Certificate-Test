import fs from 'node:fs';
import path from 'node:path';
import { domain1Objectives } from '../../content/isc2-cc-2026/reading/domain-1.js';

const widths = [1920,1440,1024,768,520,430,390,375,320];

export async function auditDomain1({port,send,evalJs,waitFor,check,screenshotDir}) {
  const base='http://localhost:'+port;
  const url=id=>base+'/?final=1#/reading-edit/domain-1#'+id;
  const run=(fn,arg)=>evalJs('('+fn+')('+JSON.stringify(arg)+')');
  const select=s=>'document.querySelector('+JSON.stringify(s)+')';
  const click=s=>evalJs(select(s)+'.click()');
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  async function viewport(width) {
    await send('Emulation.setDeviceMetricsOverride',{width,height:950,deviceScaleFactor:1,mobile:false});
    await evalJs('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');
  }
  async function save(name,clip) {
    const args=clip?{format:'png',captureBeyondViewport:true,clip}:{format:'png'};
    const {data}=await send('Page.captureScreenshot',args);
    fs.writeFileSync(path.join(screenshotDir,name+'.png'),Buffer.from(data,'base64'));
  }
  async function load(destination,anchor) {
    const result=await send('Page.navigate',{url:destination});
    check(!result.errorText,JSON.stringify(result));
    if(anchor) await waitFor(select(anchor));
    await evalJs('document.fonts.ready');
  }
  const mode=process.argv.find(arg=>arg.startsWith('--audit-mode='))?.split('=')[1]||'visual';
  const chosen=process.argv.find(arg=>arg.startsWith('--audit-objective='))?.split('=')[1];
  if (mode==='visual') {
    for(const obj of domain1Objectives.filter(item=>!chosen||chosen===item.id)){
      const ids=obj.topics.map(topic=>topic.id);
      const evidence=[];
      await viewport(1440);
      await load(url(ids[0]),'.reading-edit-content #'+ids[0]);
      await evalJs('(async()=>{await Promise.all([...document.querySelectorAll(".reading-edit-content img")].map(async el=>{el.loading="eager";await el.decode().catch(()=>{});}));})()');
      for(const theme of ['light','dark']){
        await run(desired=>{if(document.documentElement.dataset.theme!==desired)document.querySelector('#reading-theme-toggle').click();},theme);
        for(const [width,collapsed] of widths.map(w=>[w,false]).concat([[1440,true]])){
          await viewport(width);
          if(width>840)await run(val=>{if(document.querySelector('#reading-layout').classList.contains('sidebar-collapsed')!==val)document.querySelector('#btn-toggle-sidebar').click();},collapsed);
          const results=await run(topicIds=>{
            const article=document.querySelector('.reading-edit-content');
            const para=article.querySelector('p');
            const section=article.querySelector('.reading-objective-section');
            const nav=article.querySelector('.reading-objective-nav');
            const box=el=>{const b=el.getBoundingClientRect();return {x:b.x,y:b.y+scrollY,width:b.width,height:b.height};};
            const headings=[...section.querySelectorAll('h2,h3,h4,h5,h6')].filter(el=>el.getBoundingClientRect().width);
            return {article:box(article), overflow:document.documentElement.scrollWidth>innerWidth,
              font:getComputedStyle(para).fontFamily, fontSize:getComputedStyle(para).fontSize,
              alternatives:[...section.querySelectorAll('[data-audit-diagram],[data-ethics-mobile]')]
                .filter(el=>el.getBoundingClientRect().width>0)
                .map(el=>({id:el.dataset.auditDiagram||el.dataset.ethicsMobile,font:parseFloat(getComputedStyle(el.querySelector('li')).fontSize)})),
              gaps:headings.flatMap((h,i)=>i&&Number(h.tagName[1])-Number(headings[i-1].tagName[1])>1?[h.textContent.trim()]:[]),
              topics:topicIds.map((id,i)=>{
                const start=document.getElementById(id),end=document.getElementById(topicIds[i+1])||nav;
                const range=document.createRange();range.setStartBefore(start);range.setEndBefore(end);
                const figures=[...section.querySelectorAll('svg[id],.reading-semantic-diagram,.reading-figure img,.re-raw-log')]
                  .filter(el=>range.intersectsNode(el)&&el.getBoundingClientRect().width>0)
                  .map((el,j)=>{
                    const rect=box(el);
                    if(el.tagName.toLowerCase()!=='svg')return {id:el.id||id+'-evidence-'+j,rect};
                    const vb=el.viewBox.baseVal,labels=[...el.querySelectorAll('text')];
                    const min=labels.length?Math.min(...labels.map(label=>parseFloat(getComputedStyle(label).fontSize)*rect.width/vb.width)):null;
                    const clipped=labels.some(label=>{const b=label.getBBox();return b.x<vb.x-.5||b.y<vb.y-.5||b.x+b.width>vb.x+vb.width+.5||b.y+b.height>vb.y+vb.height+.5;});
                    return {id:el.id,rect,min,clipped,accessible:!!el.getAttribute('aria-label')};
                  });
                return {id,top:box(start).y,end:box(end).y,text:range.toString().trim().length,figures};
              })
            };
          },ids);
          evidence.push({theme,width,collapsed,...results});
          if(process.argv.includes('--audit-assert')) {
            check(!results.overflow && results.gaps.length===0 &&
              results.topics.every(topic=>topic.text>80 && topic.figures.every(f=>!f.clipped && (f.min==null||f.min>=12))) &&
              results.alternatives.every(alt=>alt.font>=14),JSON.stringify({objective:obj.id,theme,width,results}));
          }
          if(width===1440&&!collapsed) for(const topic of results.topics) {
            await save(topic.id+'-'+theme,{x:Math.round(results.article.x),y:Math.max(0,Math.round(topic.top)),width:Math.floor(results.article.width),height:Math.min(2050,Math.max(1,Math.floor(topic.end-topic.top))),scale:1});
            for(const {id,rect} of topic.figures) {
              if(rect.width&&rect.height)await save(id+'-'+theme,{...rect,x:Math.max(0,rect.x),y:Math.max(0,rect.y),scale:1});
            }
          }
          if(width===390&&theme==='dark')for(const id of ids) {
            await evalJs(select('#'+id)+'.nextElementSibling.scrollIntoView({block:"start",behavior:"instant"})');
            await wait(40);
            await save(id+'-390-dark');
          }
        }
      }
      fs.writeFileSync(path.join(screenshotDir,'layout-'+obj.id+'.json'),JSON.stringify(evidence,null,2));
      console.log('Captured '+obj.id+' / '+ids.length+' topics / '+evidence.length+' layouts');
    }
    return;
  }

  if(mode==='cls'){
    await send('Page.addScriptToEvaluateOnNewDocument',{source:'window.auditShifts=[];new PerformanceObserver(list=>{for(const e of list.getEntries())window.auditShifts.push({start:e.startTime,value:e.value,recent:e.hadRecentInput,sources:(e.sources||[]).map(s=>s.node?.id||String(s.node?.className||s.node?.nodeName||""))});}).observe({type:"layout-shift",buffered:true});'});
    const samples=[];
    async function measure(name,theme,width,repetition){
      await waitFor('document.querySelector(".reading-edit-content .reading-objective-section")');
      await evalJs('document.fonts.ready');
      await wait(2000);
      const payload=await evalJs('({hash:location.hash, time:performance.now(), theme:document.documentElement.dataset.theme, entries:window.auditShifts})');
      check(payload.theme===theme,'Theme mismatch: '+JSON.stringify(payload));
      const valid=payload.entries.filter(e=>!e.recent);
      let max=0,current=0,first=0,previous=0;
      for(const event of valid){
        if(!current||event.start-previous>=1000||event.start-first>=5000){first=event.start;current=0;}
        current+=event.value;previous=event.start;max=Math.max(max,current);
      }
      samples.push({name,theme,width,repetition,cls:max,...payload});
      console.log(name+' '+theme+' '+width+' #'+repetition+' '+max.toFixed(5));
    }
    for(const theme of ['light','dark'])for(const width of [1440,390]){
      await viewport(width);
      const seed=await send('Page.addScriptToEvaluateOnNewDocument',{source:'localStorage.setItem("sec_cert_test_theme",'+JSON.stringify(theme)+');'});
      for(let i=1;i<=3;i++){
        await send('Network.clearBrowserCache');
        await send('Network.setCacheDisabled',{cacheDisabled:true});
        await load(base+'/?audit=cold-'+theme+'-'+width+'-'+i+'#reading-notes-edit');
        await measure('cold',theme,width,i);
        await send('Network.setCacheDisabled',{cacheDisabled:false});
        await load(base+'/?audit=prime-'+theme+'-'+width+'-'+i+'#reading-notes-edit','.reading-edit-content .reading-objective-section');
        await load(base+'/?audit=warm-'+theme+'-'+width+'-'+i+'#reading-notes-edit');
        await measure('warm',theme,width,i);
        await send('Network.clearBrowserCache');
        await send('Network.setCacheDisabled',{cacheDisabled:true});
        await load(base+'/?audit=deep-'+theme+'-'+width+'-'+i+'#/reading-edit/domain-1#topic-1-5-distinctions-scenarios');
        await measure('deep',theme,width,i);
        await send('Network.setCacheDisabled',{cacheDisabled:false});
        await send('Page.reload');
        await measure('reload',theme,width,i);
      }
      await send('Page.removeScriptToEvaluateOnNewDocument',{identifier:seed.identifier});
    }
    fs.writeFileSync(path.join(screenshotDir,'cls-samples.json'),JSON.stringify(samples,null,2));
    return;
  }

  if(mode!=='interactive')throw Error('Unknown audit mode');
  await viewport(1440);
  const quizzes=[['topic-1-4-overlapping-controls','control-review',6],['topic-1-5-code-of-conduct','ethics-authority',1],['topic-1-5-isc2-ethics','ethics-water',1],['topic-1-5-distinctions-scenarios','domain1-review',8]];
  const bilingual=[];
  for(const [topic,id,count] of quizzes){
    const root='[data-reading-quiz="'+id+'"]';
    await load(url(topic),root+' .rr-option');
    for(let i=0;i<count;i++){
      if(i)await click(root+' .rr-step:nth-child('+(i+1)+')');
      const snapshot=()=>run(sel=>{
        const h=document.querySelector(sel);
        return {pressed:h.querySelector('.rr-translate').getAttribute('aria-pressed'),
          options:[...h.querySelectorAll('.rr-option')].map(el=>({id:el.dataset.option,en:el.querySelector('.rr-option-label').textContent,
            thai:el.querySelector('.rr-option-th')?.textContent,lang:el.querySelector('.rr-option-th')?.lang,visible:el.querySelector('.rr-option-th')?.checkVisibility()})),
          scenario:h.querySelector('.rr-stem-th')?.textContent,visible:h.querySelector('.rr-stem-th')?.checkVisibility(),feedback:!h.querySelector('.rr-feedback').hidden };
      },root);
      const initial=await snapshot();
      if(i===0)await click(root+' .rr-translate');
      const active=await snapshot();
      check(initial.pressed===(i===0?'false':'true')&&active.pressed==='true'&&active.visible&&!active.feedback&&active.options.length===4&&
        (i!==0||!initial.visible&&initial.options.every(option=>!option.visible))&&
        active.options.every((o,j)=>o.en===initial.options[j].en&&o.id===initial.options[j].id&&o.thai&&o.lang==='th'&&o.visible),JSON.stringify({id,i,active}));
      bilingual.push({id,index:i+1,...active});
      if(id==='domain1-review'&&i===0){
        await evalJs(select(root)+'.scrollIntoView({behavior:"instant",block:"start"})');
        await save('review-thai-1440');
      }
    }
    await click(root+' .rr-option:first-child');
    const score=()=>evalJs(select(root+' .rr-feedback')+'.dataset.state');
    const before=await score();
    await click(root+' .rr-translate');
    check(await score()===before,'Translation changed the verdict');
    await click(root+' .rr-reset');
    check(await evalJs(select(root+' .rr-translate')+'.getAttribute("aria-pressed")==="false" && '+select(root+' .rr-feedback')+'.hidden'),'Reset did not restore English and hidden answer');
  }
  await load(url('topic-1-2-quantitative-risk'),'[data-teaching-focus="risk-matrix"]');
  const matrix=await run(()=>[...document.querySelectorAll('[data-teaching-focus="risk-matrix"] tbody tr')].map(row=>[...row.cells].slice(1).map(cell=>cell.textContent.trim())));
  check(matrix.length===5&&matrix.every((row,i)=>row.length===5&&row.every((v,j)=>Number.parseInt(v)===(i+1)*(j+1))),'Risk matrix arithmetic differed');
  await click('#obj-1-2 details.re-self-check summary');
  await evalJs(select('#obj-1-2 details.re-self-check')+'.scrollIntoView({behavior:"instant",block:"center"})');
  await save('ale-solution');
  check(await evalJs(select('#obj-1-2 details.re-self-check')+'.open'),'ALE solution did not open');
  const ax=await send('Accessibility.getFullAXTree',{});
  for (const [topic,id] of [['topic-1-1-mfa','mfa-pin'],['topic-1-3-document-hierarchy','document-review']]) {
    const scope='[data-reading-quiz="'+id+'"]';
    await load(url(topic),scope+' .rr-option');
    check(!await evalJs(select(scope+' .rr-translate')),'Native Thai quiz unexpectedly offers translation');
  }
  const drawer=[];
  for(const width of [768,520,430,390,375,320]) {
    await viewport(width);
    await click('#btn-toggle-sidebar');
    await waitFor('document.querySelector("#reading-layout").classList.contains("mobile-sidebar-open") && document.activeElement.id==="btn-sidebar-close-mobile"');
    await send('Input.dispatchKeyEvent',{type:'rawKeyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
    await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
    await waitFor('!document.querySelector("#reading-layout").classList.contains("mobile-sidebar-open") && document.activeElement.id==="btn-toggle-sidebar"');
    drawer.push(width);
  }
  fs.writeFileSync(path.join(screenshotDir,'interaction.json'),JSON.stringify({bilingual,matrix,drawer,axNodeCount:ax.nodes.length},null,2));
  console.log('Verified 16 English questions / 64 Thai options, risk matrix of 25 cells and ALE reveal');
}
