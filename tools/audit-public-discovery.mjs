// HTTP reachability and initial HTML checks. This does not simulate a platform's cache or UI.
// On Windows with an organization CA: node --use-system-ca tools/audit-public-discovery.mjs
import fs from 'node:fs';
const base=new URL(process.argv[2]||'https://seccerttest.vercel.app/');
const agents={Googlebot:'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',Bingbot:'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)',Meta:'facebookexternalhit/1.1',LinkedIn:'LinkedInBot/1.0',Slack:'Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)',Discord:'Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)',LINE:'facebookexternalhit/1.1; line-poker/1.0',Telegram:'TelegramBot (like TwitterBot)',WhatsApp:'WhatsApp/2.24',X:'Twitterbot/1.0','ChatGPT Search':'OAI-SearchBot/1.0'};
const checks=[];
for(const [name,ua]of Object.entries(agents)){
 try{
  const page=await fetch(base,{headers:{'user-agent':ua},signal:AbortSignal.timeout(20000)});
  const html=await page.text();
  const image=html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/)?.[1];
  const imageResponse=image?await fetch(image,{headers:{'user-agent':ua},signal:AbortSignal.timeout(20000)}):null;
  const bytes=imageResponse?Buffer.from(await imageResponse.arrayBuffer()):null;
  const png=bytes?.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  checks.push({name,pageStatus:page.status,imageStatus:imageResponse?.status,imageType:imageResponse?.headers.get('content-type'),image,width:png?bytes.readUInt32BE(16):null,height:png?bytes.readUInt32BE(20):null,initialOverview:html.includes('home-overview:start'),robotsHeader:page.headers.get('x-robots-tag'),passed:page.status===200&&imageResponse?.status===200&&png&&html.includes('property="og:title"')&&html.includes('property="og:description"')&&!/noindex/i.test(page.headers.get('x-robots-tag')||'')});
 }catch(error){checks.push({name,passed:false,error:String(error)});}
}
for(const [path,type]of [['robots.txt','text/plain'],['sitemap.xml','xml'],['site.webmanifest','manifest+json']]){
 try{const r=await fetch(new URL(path,base),{signal:AbortSignal.timeout(20000)});checks.push({name:path,status:r.status,type:r.headers.get('content-type'),passed:r.status===200&&(r.headers.get('content-type')||'').includes(type)});}catch(error){checks.push({name:path,passed:false,error:String(error)});}
}
const report={url:base.href,checkedAt:new Date().toISOString(),note:'User-Agent reachability checks only; actual preview rendering, platform caches, indexing and ranking are not guaranteed.',checks};
fs.mkdirSync('artifacts/qa/site-discovery',{recursive:true});
fs.writeFileSync('artifacts/qa/site-discovery/live-http.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
if(checks.some(c=>!c.passed))process.exitCode=1;
