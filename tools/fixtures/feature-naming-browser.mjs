import fs from 'node:fs';
import path from 'node:path';
export async function verifyFeatureNaming({port,send,evalJs,waitFor,check,screenshotDir}) {
  const baseline=process.argv.includes('--naming-baseline');
  const run=(fn,...args)=>evalJs(`(${fn})(${args.map(x=>JSON.stringify(x)).join(',')})`);
  const present=s=>waitFor(`document.querySelector(${JSON.stringify(s)})`);
  const click=s=>run(sel=>document.querySelector(sel).click(),s);
  const capture=async name=>{
    await evalJs('document.fonts.ready');await new Promise(r=>setTimeout(r,100));
    const {data}=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(path.join(screenshotDir,name+'.png'),Buffer.from(data,'base64'));
  };
  await send('Page.navigate',{url:`http://localhost:${port}/?feature-naming=1`});await present('#app > *');
  const selection=async()=>{
    await evalJs(`(async()=>{const{selectCertification}=await import('/js/core/state.js');selectCertification((await import('/data/certifications.js')).default[0]);await(await import('/js/ui/renderer.js')).renderApp();})()`);
    await present('.version-card');await waitFor('document.querySelector(".btn-learning-entry")?.disabled===false');
  };
  const matrix=[];
  for(const width of [320,390,768,1024,1440,1920])for(const theme of ['light','dark']){
    await send('Emulation.setDeviceMetricsOverride',{width,height:1100,deviceScaleFactor:1,mobile:false});
    await run(async t=>(await import('/js/core/theme.js')).applyTheme(t),theme);await selection();
    for(const language of ['en','th','both']){
      await click(`.lang-btn[data-lang="${language}"]`);await evalJs('document.fonts.ready');
      const facts=await evalJs(`(()=>{const rect=e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,h:r.height,w:r.width}};return{overflow:document.documentElement.scrollWidth>innerWidth,cards:[...document.querySelectorAll('.version-card')].map(e=>({id:e.querySelector('[data-version-id]').dataset.versionId,title:e.querySelector('h3').textContent,badge:e.querySelector('.version-label')?.textContent,date:e.querySelector('.version-effective')?.textContent,count:e.querySelector('.meta-badge-count')?.textContent,status:e.querySelector('.status-badge')?.textContent,button:e.querySelector('[data-version-id]').className,rect:rect(e),rows:[...e.querySelectorAll('.version-label,.cert-card-title,.cert-card-desc,.version-effective,.meta-badge-count,.cert-card-footer')].map(rect)}))}})()`);
      check(!facts.overflow,'Horizontal overflow');check(facts.cards.length===(baseline?6:5),'Card count');
      if(!baseline){
        check(facts.cards[0].badge?.trim()==='Legacy','Legacy badge must stay English');
        check(facts.cards[1].badge?.trim()==='Current','Current badge must stay English');
        check(facts.cards[0].date?.trim()==='Before September 1, 2026','Legacy date must stay English');
        check(facts.cards[1].date?.trim()==='Effective September 1, 2026','Current date must stay English');
        check(facts.cards[0].status?.trim()==='Previous version','Legacy status must stay English');
        check(facts.cards[1].status?.trim()==='Recommended','Current status must stay English');
        check(facts.cards[0].count.trim()==='620 Questions'&&facts.cards[1].count.trim()==='402 Questions','Counts changed');
        check(facts.cards[0].button.includes('btn-secondary')&&facts.cards[1].button.includes('btn-primary'),'Button styles');
        check(await evalJs(`!/[\\u0E00-\\u0E7F]/.test(document.querySelector('.exam-versions-screen').textContent)`),'Selection screen must remain English-only in '+language);
        check(await evalJs(`(async()=>(await import('/js/core/state.js')).state.setup.language===${JSON.stringify(language)})()`),'Global language preference did not update to '+language);
        if(width>640){
          const[a,b]=facts.cards;
          for(const c of facts.cards){
            check(Math.abs(c.rect.h-a.rect.h)<1,'Card height mismatch for '+c.id+' at '+width+': '+c.rect.h+' vs '+a.rect.h);
            check(Math.abs(c.rect.w-a.rect.w)<1,'Card width mismatch for '+c.id+' at '+width+': '+c.rect.w+' vs '+a.rect.w);
          }
          for(let i=0;i<a.rows.length;i++)check(Math.abs(a.rows[i].y-b.rows[i].y)<2,'Row '+i+' alignment at '+width+'/'+language);
        }
      }
      await capture(`selection-${width}-${theme}-${language}`);
      if(width===390||width===320){await run(()=>document.querySelectorAll('.version-card')[1].scrollIntoView({block:'start'}));await capture(`current-${width}-${theme}-${language}`);await run(()=>scrollTo(0,0));}
      matrix.push({width,theme,language,...facts});
      if(!baseline)for(const id of ['2026','next-bank']){
        await click(`[data-info-version-id="${id}"]`);await present('#version-info-modal:not([hidden])');
        check(await evalJs('document.querySelector("#version-info-content").textContent.length>500'),'Information dialog lost');
        check(await evalJs(`!/[\\u0E00-\\u0E7F]/.test(document.querySelector('#version-info-modal').textContent)`),'Information dialog must remain English-only in '+language);
        await click('#btn-version-info-close');
      }
    }
  }
  const actions=[];
  if(!baseline){
    await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1100,deviceScaleFactor:1,mobile:false});
    for(const id of ['2026','next-bank']){
      await selection();await click(`[data-version-id="${id}"]`);await present('#btn-start-quiz');
      const saved=await run(async version=>{
        const loader=await import('/js/core/question-loader.js');const engine=await import('/js/core/quiz-engine.js');
        const {state}=await import('/js/core/state.js');const storage=await import('/js/core/storage.js');
        const bank=await loader.loadQuestionsForDomains({vendorId:'isc2',certId:'cc',version,domainIds:[1,2,3,4,5]});
        const config=await loader.loadExamConfig('isc2','cc',version);
        const exam=engine.createExamSession({questionsByDomain:bank,examConfig:config,totalQuestions:125});
        engine.startQuizSession({mode:'practice',questions:engine.createPracticeSession({questionsByDomain:bank,selectedDomainIds:[1],questionCount:3})});
        engine.recordAnswer({questionIndex:0,selectedIndex:0});engine.nextQuestion();engine.persistCurrentQuizSession();
        return{snapshot:storage.loadActiveQuizSession(),bankCount:Object.values(bank).flat().length,examCount:exam.length};
      },id);
      check(saved.bankCount===(id==='2026'?620:402)&&saved.examCount===125,'Bank or exam rules changed');
      await selection();await click(`[data-version-id="${id}"]`);await present('#btn-resume-quiz-banner');
      await click('#btn-resume-quiz-banner');await present('.quiz-container');
      check(await run(async expected=>{const {state}=await import('/js/core/state.js');return state.quiz.currentIndex===1&&state.quiz.versionId===expected.versionId&&JSON.stringify(state.quiz.answers)===JSON.stringify(expected.answers)&&JSON.stringify(state.quiz.questions.map(q=>q.id))===JSON.stringify(expected.questionIds);},saved.snapshot),'Resume changed answers/index/version');
      await capture('resume-'+id);actions.push({id,bankCount:saved.bankCount,examCount:saved.examCount,resume:true});
      await evalJs(`(async()=>{(await import('/js/core/storage.js')).clearActiveQuizSession();(await import('/js/core/state.js')).resetQuizState();})()`);
    }
    await selection();await click('.lang-btn[data-lang="th"]');
    check(await evalJs(`!/[\\u0E00-\\u0E7F]/.test(document.querySelector('.exam-versions-screen').textContent)`),'Selection screen leaked Thai before entering learning feature');
    await click('[data-version-id="next-bank"]');await present('#btn-start-quiz');
    check(await evalJs(`document.querySelector('.lang-btn.active')?.dataset.lang==='th'`),'Global TH preference not active in Practice Exam setup');
    await click('#btn-start-quiz');await present('.quiz-container');
    check(await evalJs(`/[\\u0E00-\\u0E7F]/.test(document.querySelector('.quiz-container').textContent)`),'Bilingual Thai preference did not render inside active Quiz');
    await evalJs(`(async()=>{(await import('/js/core/storage.js')).clearActiveQuizSession();(await import('/js/core/state.js')).resetQuizState();})()`);
    actions.push({globalLanguagePreservedInFeatures:'th'});
    await selection();await click('.lang-btn[data-lang="en"]');
    for(const [id,screen] of [['isc2-cc-vocabulary','vocabulary'],['isc2-cc-learning-slides','learning-center']]){
      await selection();await click(`[data-version-id="${id}"]`);
      await waitFor(`(async()=>(await import('/js/core/state.js')).state.screen===${JSON.stringify(screen)})()`);actions.push({id,screen});
    }
    const legacy=await evalJs(`(async()=>{const old=await import('/js/core/reading-progress.js');old.saveReadingLocation({domainId:2,topicId:'obj-2-1',scrollY:17});(await import('/js/core/reading-edit-progress.js')).saveReadingLocation({domainId:5,objectiveId:'obj-5-5',topicId:'topic-5-5-security-teaming',scrollY:0});return localStorage.getItem(old.READING_PROGRESS_KEY);})()`);
    await selection();await click('[data-version-id="isc2-cc-reading-notes-edit"]');await present('.reading-edit-article[data-domain-id="5"] #obj-5-5');
    await send('Page.reload');await new Promise(r=>setTimeout(r,500));await present('.reading-edit-article[data-domain-id="5"] #obj-5-5');
    check(await run(x=>localStorage.getItem('sec_cert_reading_progress_v1')===x,legacy),'Legacy reading progress changed');
    actions.push({id:'isc2-cc-reading-notes-edit',resume:true,reload:true,legacyStoreUnchanged:true});
  }
  fs.writeFileSync(path.join(screenshotDir,'verification.json'),JSON.stringify({matrix,actions},null,2));
  console.log('PASS feature naming '+matrix.length+' width/theme/language states'+(baseline?' baseline':' and information dialogs'));
}
