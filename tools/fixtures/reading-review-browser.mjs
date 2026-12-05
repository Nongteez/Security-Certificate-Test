import fs from 'node:fs';
import path from 'node:path';

export async function verifyReadingReview({ port, send, evalJs, waitFor, check, screenshotDir }) {
  const root = '[data-reading-quiz="domain1-review"]';
  const keywords = '[data-reading-keywords]';
  const route = suffix => 'http://localhost:' + port + '/?reading-review=qa#/reading-edit/domain-1#' + suffix;
  const query = selector => 'document.querySelector(' + JSON.stringify(selector) + ')';
  const js = (selector, expression) => evalJs(query(selector) + expression);
  const click = selector => js(selector, '.click()');
  const first = () => click(root + ' .rr-reset');
  const keys = ['integrity','authorization','transfer','diligence','care','acceptance','zero-trust','deterrent'];
  const displayKeys = 'CACBDDBA';
  const reasoning = ['ตัวเลข','ยืนยันตัวตน','กรมธรรม์','ค้นหาข้อเท็จจริง','อุดช่องโหว่','ลงนาม','ครบทั้งระบบ','ผู้บุกรุก'];
  const exercised = [];
  const scores = [];

  async function screenshot(selector, name) {
    if (!screenshotDir) return;
    await evalJs(query(selector) + ".scrollIntoView({block:'start',behavior:'instant'})");
    await evalJs('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))');
    if (await evalJs('innerWidth <= 520')) {
      const { data } = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(screenshotDir, name + '.png'), Buffer.from(data, 'base64'));
      return;
    }
    const clip = await evalJs('(() => {const b=' + query(selector) +
      '.getBoundingClientRect(); return {x:b.x,y:b.y+scrollY,width:b.width,height:b.height,scale:1};})()');
    const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip });
    fs.writeFileSync(path.join(screenshotDir, name + '.png'), Buffer.from(data, 'base64'));
  }

  async function key(key, keyCode, char) {
    const code = key === ' ' ? 'Space' : key;
    await send('Input.dispatchKeyEvent',{type:'rawKeyDown',key,code,windowsVirtualKeyCode:keyCode});
    if (char) await send('Input.dispatchKeyEvent',{type:'char',key,text:char});
    await send('Input.dispatchKeyEvent',{type:'keyUp',key,code,windowsVirtualKeyCode:keyCode});
  }

  async function choose(index) {
    await click(root + ' .rr-steps button:nth-child(' + (index + 1) + ')');
    check(await js(root + ' .rr-prompt', ' === document.activeElement'), 'Quiz navigation did not focus the new question');
    check(await js(root + ' .rr-prompt', '.getAttribute("aria-describedby").split(" ").every(id=>document.getElementById(id)?.textContent)'),
      'Focused prompt lacks scenario or progress description');
  }

  async function testAnswer(index, optionIndex) {
    const stem = root + ' .rr-option:nth-child(' + (optionIndex + 1) + ')';
    const optionId = await js(stem,'.dataset.option');
    await click(stem);
    const facts = await evalJs('(() => {const host=' + query(root) + '; return {selected:host.querySelector("[data-selected]").dataset.option,' +
      ' correct:host.querySelector(".rr-option[data-state=correct]").dataset.option,' +
      ' letter:host.querySelector(".rr-answer-key").lastChild.textContent[0], verdict:host.querySelector(".rr-feedback").dataset.state,' +
      ' explanation:host.querySelector(".rr-feedback p").textContent, explicitKey:!!host.querySelector(".rr-correct-label"),'+
      ' locked:[...host.querySelectorAll(".rr-option")].every(b=>b.getAttribute("aria-disabled")==="true")};})()');
    check(facts.selected === optionId && facts.correct === keys[index] && facts.letter === displayKeys[index] &&
      facts.verdict === (optionId === keys[index] ? 'correct' : 'incorrect') && facts.explanation.includes(reasoning[index]) && facts.locked &&
      facts.explicitKey === (facts.verdict === 'incorrect'),
      JSON.stringify({index, optionId, facts}));
    await click(root + ' .rr-option:nth-child(' + ((optionIndex + 1) % 4 + 1) + ')');
    check(await js(root + ' [data-selected]', '.dataset.option') === optionId, 'Answer changed after submission');
    return facts.verdict === 'correct';
  }

  async function selectScore(goal) {
    await first();
    for (let i=0; i<keys.length; i++) {
      await choose(i);
      const actual = displayKeys.charCodeAt(i) - 65;
      await testAnswer(i, i < goal ? actual : (actual + 1) % 4);
    }
    const result = await js(root + ' .rr-results','.textContent');
    check(result.includes(goal + ' / 8 correct') && result.includes(Math.round(goal*100/8)+'%') &&
      result.includes('Incorrect: '+(8-goal)), 'Unexpected score: '+result);
    scores.push(goal);
  }

  await send('Page.bringToFront');
  await send('Emulation.setDeviceMetricsOverride', { width:1440,height:1000,deviceScaleFactor:1,mobile:false });
  await send('Page.navigate',{url:route('topic-1-5-distinctions-scenarios')});
  await waitFor(query(root + ' .rr-option'));
  await evalJs('document.fonts.ready');
  const before = await evalJs('({hash:location.hash, length:history.length})');
  const destination = await js('[data-objective-footer="obj-1-5"] [data-objective-nav="next"]','.getAttribute("href")');
  check(destination.includes('domain-2'), 'Objective-level next destination was not Domain 2');
  await evalJs('if(document.documentElement.dataset.theme!=="light") document.querySelector("#reading-theme-toggle").click()');
  check(await js(root + ' .rr-navigation > .rr-button:first-of-type','.disabled'), 'Previous starts enabled');
  check(await js(root + ' .rr-feedback','.hidden') && await js(root + ' details',' === null'), 'Initial answer is exposed');
  await screenshot(root,'initial-light');
  await js(root + ' .rr-option:first-child', '.focus()');
  await key('Tab',9);
  check(await js(root + ' .rr-option:nth-child(2)',' === document.activeElement'), 'Tab did not advance through options');
  check(await evalJs('document.activeElement.matches(":focus-visible")'), 'Option lacks keyboard focus styling');
  await key('Enter',13,'\r');
  check(await js(root + ' .rr-option:nth-child(2)',' === document.activeElement'), 'Answer submission moved focus');
  await screenshot(root,'incorrect-light');
  await click(root + ' .rr-next');
  check(await js(root + ' .rr-meta','.textContent').then(s=>s.includes('Question 2 of 8')), 'Next did not advance');
  await click(root + ' .rr-navigation > .rr-button:first-of-type');
  check(await js(root + ' .rr-option[data-selected]','.dataset.option')==='confidentiality','Answer was not retained');
  await first();
  await js(root + ' .rr-option:nth-child(3)','.focus()');
  await key(' ',32,' ');
  check(await js(root + ' .rr-feedback','.dataset.state')==='correct','Space did not submit the correct answer');
  await screenshot(root,'correct-light');
  await choose(5);
  check(await js(root + ' .rr-scenario','.textContent').then(s=>s.includes('1,000,000')&&s.includes('50,000')), 'Long scenario or amounts missing');
  await screenshot(root,'long-scenario-light');
  await choose(7);
  check(await js(root + ' .rr-next','.disabled'),'Next enabled at final question');
  for (let option=0; option<4; option++) {
    await first();
    for (let i=0; i<8; i++) {
      await choose(i);
      exercised.push([i+1,option+1,await testAnswer(i,option)]);
    }
  }
  for (const goal of [0,1,4,7,8]) {
    await selectScore(goal);
    if (goal === 4) {
      await screenshot(root,'completed-light');
      await click(root + ' .rr-result-actions .rr-button:first-child');
      check(await js(root + ' .rr-meta','.textContent').then(s=>s.includes('Question 5 of 8')), 'Missed-answer review did not start from first miss');
      check(await evalJs('document.querySelectorAll('+JSON.stringify(root+' .rr-step')+').length')===4, 'Missed review includes correct questions');
      await click(root + ' .rr-next');
      check(await js(root + ' .rr-meta','.textContent').then(s=>s.includes('Question 6 of 8')), 'Next missed answer is wrong');
      await screenshot(root,'review-incorrect-light');
      await click(root + ' .rr-result-actions .rr-button:first-child');
      check(await evalJs('document.querySelectorAll('+JSON.stringify(root+' .rr-step')+').length')===8, 'Could not exit missed review');
    }
  }
  await click(root + ' .rr-result-actions .rr-button:last-child');
  check(await js(root + ' .rr-meta','.textContent').then(s=>s.includes('Question 1 of 8')&&s.includes('0/8')) &&
    await js(root + ' .rr-results','.hidden'), 'Try Again failed');
  check(JSON.stringify(await evalJs('({hash:location.hash,length:history.length})'))===JSON.stringify(before),'Quiz altered browser routing');

  async function expectFilter(search,category,count){
    await evalJs('(() => {const h='+query(keywords)+';const i=h.querySelector("input");const s=h.querySelector("select");'+
      'i.value='+JSON.stringify(search)+';s.value='+JSON.stringify(category)+';i.dispatchEvent(new Event("input",{bubbles:true}));s.dispatchEvent(new Event("change",{bubbles:true}));})()');
    check(await js(keywords+' .rr-filter-count','.textContent')===(count+' of 23 keywords'), 'Keyword filter mismatch for '+search+' / '+category);
    check(await js(keywords+' .rr-empty','.hidden')===(count!==0),'Empty state visibility mismatch');
  }
  for (const [category,count] of [['shield',8],['risk',6],['documents',4],['ethics',3],['layers',2]]) await expectFilter('',category,count);
  await expectFilter('uNaUtHoRiZeD','shield',2);
  await screenshot(keywords,'keyword-search-light');
  await expectFilter('โอนความเสี่ยง','risk',1);
  await expectFilter('ความเสี่ยง','risk',6);
  await screenshot(keywords,'keyword-category-light');
  await expectFilter('unauthorized','documents',0);
  await screenshot(keywords,'keyword-empty-light');
  await click(keywords+' .rr-filters button');
  check(await js(keywords+' .rr-filter-count','.textContent')==='23 of 23 keywords','Clear did not restore all 23 mappings');

  await evalJs('document.querySelector("#reading-theme-toggle").click()');
  await screenshot(root,'initial-dark');
  await testAnswer(0,2);
  await screenshot(root,'correct-dark');
  const mobile = [];
  for (const theme of ['light','dark']) {
    await evalJs('if(document.documentElement.dataset.theme!==' + JSON.stringify(theme) + ') document.querySelector("#reading-theme-toggle").click()');
    for (const width of [320,375,390,430,520]) {
      await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
      await choose(6);
      const layout = await evalJs('(() => {const h='+query(root)+';const tables='+query(keywords)+'.querySelectorAll(".reading-table-wrapper");return {'+
        'width:innerWidth, pageOverflow:document.documentElement.scrollWidth>innerWidth,'+
        'quizOverflow:h.scrollWidth>h.clientWidth,tableOverflow:[...tables].some(t=>t.scrollWidth>t.clientWidth+1),'+
        'minTap:Math.min(...[...h.querySelectorAll(".rr-option,.rr-step,.rr-button")].map(n=>n.getBoundingClientRect().height)), clipped:[...h.querySelectorAll(".rr-scenario,.rr-prompt,.rr-option-label")].some(n=>n.scrollWidth>n.clientWidth+1)};})()');
      check(!layout.pageOverflow&&!layout.quizOverflow&&!layout.tableOverflow&&!layout.clipped&&layout.minTap>=44,JSON.stringify(layout));
      mobile.push({theme,...layout});
      if (width===390) {
        await screenshot(root,'long-option-390-'+theme);
        await screenshot(keywords+' .rr-filters','keyword-filters-390-'+theme);
      }
      if(width===320) await screenshot(root,'initial-320-'+theme);
    }
  }
  await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
  await choose(7);
  const point = await evalJs('(() => {const b='+query(root+' .rr-option:first-child')+
    ';b.scrollIntoView({block:"center",behavior:"instant"});const r=b.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()');
  await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
  await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await waitFor(query(root+' .rr-feedback')+'.dataset.state==="correct"');
  await screenshot(root,'touch-correct-dark-520');
  await send('Emulation.setTouchEmulationEnabled',{enabled:false});
  await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
  await click('.reading-nav-objective-link[data-scroll-to="obj-1-4"]');
  await waitFor(query('[data-reading-quiz="control-review"] .rr-option'));
  check(await evalJs('document.querySelectorAll("[data-reading-quiz=control-review] .rr-step").length===6 && document.querySelectorAll("#obj-1-4 details.re-self-check").length===5'),'Technical reasoning checks disappeared');
  await click('.reading-nav-topic-link[data-scroll-to="topic-1-5-distinctions-scenarios"]');
  await waitFor(query(root+' .rr-option'));
  check(await js(root+' .rr-meta','.textContent').then(s=>s.includes('2/8 answered')),'In-session answer state lost when returning to Objective 1.5');

  const other = [
    ['topic-1-1-mfa','mfa-pin','same',[]],
    ['topic-1-3-document-hierarchy','document-review','policy',['[data-teaching-focus="applicability-explorer"] details']],
    ['topic-1-5-code-of-conduct','ethics-authority','authorize',[]],
    ['topic-1-5-isc2-ethics','ethics-water','escalate',[]]
  ];
  for (const [topic,id,answer,existing] of other) {
    await send('Page.navigate',{url:route(topic)});
    const selector='[data-reading-quiz="'+id+'"]';
    await waitFor(query(selector+' .rr-option'));
    for (const preserved of existing) check(await evalJs('!!'+query(preserved)),preserved+' disappeared');
    await click(selector+' [data-option="'+answer+'"]');
    check(await js(selector+' .rr-feedback','.dataset.state')==='correct',id+' correct key failed');
    if (id!=='document-review') check(await evalJs(query(selector+' .rr-navigation')+'===null'), 'Single question has unnecessary navigation');
  }
  await send('Page.navigate',{url:route('topic-1-2-quantitative-risk')});
  await waitFor(query('#obj-1-2 .re-self-check summary'));
  const worked='#obj-1-2 .re-self-check';
  await click(worked+' summary');
  check(await js(worked,'.open'),'Worked exercise no longer reveals its solution');
  if(screenshotDir) fs.writeFileSync(path.join(screenshotDir,'verification.json'),JSON.stringify({keys,displayKeys,exercised,scores,mobile,touchEmulated:true,mappings:23,destination},null,2));
  console.log('PASS Domain 1 interactive quiz: 32 options, scores 0/1/4/7/8, 23 mappings, 10 mobile states, keyboard, touch emulation, and preserved navigation');
}
