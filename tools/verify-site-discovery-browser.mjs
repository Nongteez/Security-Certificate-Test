import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';

const root = path.resolve(process.env.QA_ROOT || '.'), out = path.join(root, 'artifacts/qa/site-discovery');
const port = 5296, debug = 9396;
fs.mkdirSync(out, { recursive: true });
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const file = path.resolve(root, '.' + (url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname)));
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); res.end(); return; }
  const rules=JSON.parse(fs.readFileSync(path.join(root,'vercel.json'),'utf8')).headers;
  for(const rule of rules){const pattern=rule.source==='/(.*)'?'':rule.source.replace('/(.*)','/');if(rule.source==='/(.*)'||url.pathname===rule.source||rule.source.endsWith('/(.*)')&&url.pathname.startsWith(pattern))for(const h of rule.headers)res.setHeader(h.key,h.value);}
  res.writeHead(200, { 'Content-Type': (mime[path.extname(file)] || 'application/octet-stream') + '; charset=utf-8' });
  fs.createReadStream(file).pipe(res);
});
await new Promise(resolve => server.listen(port, '127.0.0.1', resolve));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'study-answers-chrome-'));
const launchLog = fs.openSync(path.join(out, 'chrome-launch.txt'), 'w');
const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-background-networking',
  `--remote-debugging-port=${debug}`, `--user-data-dir=${profile}`, 'about:blank'
], { windowsHide: true, stdio: ['ignore', launchLog, launchLog] });
chrome.on('error', error => fs.appendFileSync(path.join(out, 'chrome-launch.txt'), String(error)));
let ws, id = 0;
const pending = new Map(), exceptions = [], consoleErrors = [], checks = [], matrix = [];
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const check = (name, result) => { checks.push({ name, passed: !!result }); assert.ok(result, name); };
try {
  let target;
  for (let i = 0; i < 60; i++) {
    try { target = (await (await fetch(`http://127.0.0.1:${debug}/json`)).json()).find(t => t.type === 'page'); } catch {}
    if (target) break;
    await sleep(100);
  }
  assert.ok(target, 'Chrome debugging target');
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  ws.onmessage = event => {
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params);
    if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') consoleErrors.push(message.params.args.map(a => a.value || a.description).join(' '));
    if (message.id && pending.has(message.id)) {
      const p = pending.get(message.id); pending.delete(message.id); clearTimeout(p.timer);
      message.error ? p.reject(Error(message.error.message)) : p.resolve(message.result);
    }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const next = ++id, timer = setTimeout(() => reject(Error('CDP timeout: ' + method)), 20000);
    pending.set(next, { resolve, reject, timer }); ws.send(JSON.stringify({ id: next, method, params }));
  });
  const evaluate = async expression => {
    const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  };
  const waitFor = async expression => {
    for (let i = 0; i < 100; i++) { if (await evaluate(expression)) return; await sleep(50); }
    throw Error('Mount timeout: ' + expression);
  };
  const click = async selector => { await evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`); };
  const capture = async name => {
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
    fs.writeFileSync(path.join(out, name + '.png'), Buffer.from(shot.data, 'base64'));
  };
  await send('Page.enable');await send('Runtime.enable');
  await send('Emulation.setScriptExecutionDisabled',{value:true});
  await send('Page.navigate',{url:`http://127.0.0.1:${port}/`});

  await waitFor("!!document.querySelector('footer.home-footer')");
  const initial=await evaluate("document.querySelector('.home-footer').textContent.trim()");
  check('initial home footer describes the multi-certification platform',initial.includes('Cybersecurity')&&initial.includes('Networking')&&!initial.includes('ISC2'));
  await send('Emulation.setScriptExecutionDisabled',{value:false});
  await send('Page.addScriptToEvaluateOnNewDocument',{source:"window.__csp=[];document.addEventListener('securitypolicyviolation',e=>window.__csp.push({directive:e.effectiveDirective,url:e.blockedURI}));"});
  await send('Page.reload');
  await waitFor("!!document.querySelector('.cert-card')");
  check('rendered home retains identical footer',await evaluate("document.querySelector('.home-footer').textContent.trim()")===initial);
  check('footer is last on home and the old overview is absent',await evaluate("document.querySelector('#app').lastElementChild.matches('footer.home-footer')&&!document.querySelector('.home-overview,#study-overview-title')"));
  for(const [width,height]of [[390,844],[1440,1000]]){
    await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width===390});
    for(const theme of ['light','dark']){
      await evaluate(`document.documentElement.dataset.theme='${theme}'`);
      await sleep(350);
      check(`home ${width} ${theme} has no horizontal overflow`,await evaluate('document.documentElement.scrollWidth<=innerWidth'));
      await capture(`home-${width}-${theme}`);
      const footerBox=await evaluate("(()=>{const f=document.querySelector('.home-footer'),b=f.getBoundingClientRect(),brand=f.querySelector('.home-footer-brand').getBoundingClientRect();return {x:b.x,y:b.y+scrollY,width:b.width,height:b.height,scale:1,centered:getComputedStyle(f).textAlign==='center'&&Math.abs((brand.x+brand.width/2)-(b.x+b.width/2))<2}})()");
      check(`footer ${width} ${theme} is centered`,footerBox.centered);
      const {centered,...clip}=footerBox;
      const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip});
      fs.writeFileSync(path.join(out,`footer-${width}-${theme}.png`),Buffer.from(shot.data,'base64'));
    }
  }
  await waitFor("[...document.querySelectorAll('link[href*=\"learning\"],link[href*=\"katex\"]')].every(l=>l.media==='all'||!l.media)");
  check('all learning and math CSS activates with configured headers',true);
  check('no inline-script or event-handler CSP violations',await evaluate("!window.__csp.some(e=>e.directive.startsWith('script-src')&&e.url==='inline')"));
  await click('.btn-open-cert[data-cert-id="isc2-cc"]');
  await waitFor("!!document.querySelector('[data-version-id=\"next-bank\"]')");
  check('certification navigation still opens the version selector',true);
  check('footer does not appear on the certification page',await evaluate("!document.querySelector('.home-footer')"));
  check('no JavaScript exceptions',exceptions.length===0);
  fs.writeFileSync(path.join(out,'browser-results.json'),JSON.stringify({checks,exceptions,consoleErrors},null,2));
  console.log(`PASS: ${checks.length} browser checks, initial HTML + rendered content parity, mobile/desktop light/dark, configured delivery headers.`);
}catch(error){
  fs.writeFileSync(path.join(out,'browser-results.json'),JSON.stringify({checks,exceptions,consoleErrors,error:String(error.stack)},null,2));
  console.error(error);process.exitCode=1;
}finally{if(ws)ws.close();chrome.kill();server.close();}
