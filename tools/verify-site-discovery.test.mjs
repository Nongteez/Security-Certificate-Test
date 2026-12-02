import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import config from '../data/certs/isc2/cc/versions/next-bank/exam.config.js';
import {vocabularyCount} from '../data/vocabulary-count.js';
import {homeFooterHtml} from '../js/ui/components/home-footer.js';

const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const html=read('index.html'),robots=read('robots.txt');
const body=html.split('<body>')[1].replace(/<noscript>[\s\S]*?<\/noscript>/g,'');
const site='https://seccerttest.vercel.app/';

test('home has a compact multi-certification footer instead of the ISC2 overview',()=>{
 assert.ok(body.includes(homeFooterHtml));
 assert.match(body,/<h1[^>]*>SEC CERT TEST<\/h1>/);
 assert.match(homeFooterHtml,/<footer\b/);
 assert.ok(!/ISC2|402|654|<h2|<details/.test(homeFooterHtml));
 assert.ok(!body.includes('ฝึกสอบ ISC2 CC 2026 ฟรี'));
 assert.ok(!body.includes('home-overview'));
 assert.match(homeFooterHtml,/Cybersecurity.*Networking/);
 const lines=[...homeFooterHtml.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(m=>m[1].replaceAll('&amp;','&').trim());
 assert.deepEqual(lines,['Cybersecurity & Networking Certification Practice','ฝึกฝน ทบทวน และเตรียมพร้อมสำหรับใบรับรองที่คุณเลือก']);
 assert.ok(!/<strong|<small|home-footer-meta/.test(homeFooterHtml));
 assert.equal([...homeFooterHtml.matchAll(/<img\b/g)].length,1);
 assert.match(homeFooterHtml,/src="\.\/assets\/logos\/LOGO\.png"/);
 assert.match(body,/lang="th"/);assert.match(body,/lang="en"/);
 const home=read('js/ui/screen-home.js');
 assert.match(home,/\$\{homeFooterHtml\}/,'same visible footer survives client rendering');
 assert.ok(home.indexOf('${homeFooterHtml}')>home.indexOf('${comingSoonCardsHtml}'));
});

test('all share metadata references the same cache-versioned accessible PNG resource',()=>{
 const buf=fs.readFileSync(new URL('../assets/og-cover.png',import.meta.url));
 const hash=createHash('sha256').update(buf).digest('hex').slice(0,12);
 const asset=`assets/og-cover.${hash}.png`,url=site+asset;
 assert.equal(buf.readUInt32BE(16),1200);assert.equal(buf.readUInt32BE(20),630);
 assert.ok(buf.length<300*1024);
 assert.deepEqual(fs.readFileSync(new URL('../'+asset,import.meta.url)),buf);
 const tags=[...html.matchAll(/<meta\s+(?:name|property)="([^"]+)"\s+content="([^"]+)"/g)];
 const meta=Object.fromEntries(tags.map(m=>[m[1],m[2]]));
 for(const field of ['og:image','og:image:secure_url','twitter:image'])assert.equal(meta[field],url);
 assert.equal(meta['og:url'],site);assert.equal(meta['twitter:card'],'summary_large_image');
 for(const field of ['og:title','og:description','og:site_name','og:image:alt','twitter:title','twitter:description','twitter:image:alt'])assert.ok(meta[field]?.trim());
 assert.match(read('tools/production-runtime.mjs'),new RegExp(asset.replaceAll('.','\\.')));
});

test('structured data describes real available material and does not advertise absent FAQ content',()=>{
 const schema=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
 assert.deepEqual(schema['@graph'].map(n=>n['@type']),['WebSite','WebApplication','Course']);
 const course=schema['@graph'].find(n=>n['@type']==='Course');
 assert.ok(course.description.includes(`${config.totalQuestions}`)&&course.description.includes(`${vocabularyCount}`));
 assert.ok(!html.includes('fb:app_id'),'no invented application ID');
});

test('sitemap has only real canonical page URLs and public crawler groups remain allowed',()=>{
 const urls=[...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
 assert.deepEqual(urls,[site]);
 assert.ok(!urls.some(url=>url.includes('#')));
 assert.match(robots,new RegExp('Sitemap: '+site.replaceAll('.','\\.')+'sitemap\\.xml'));
 assert.ok(!/^Disallow:\s*\/\s*$/mi.test(robots));
 for(const bot of ['Googlebot','Bingbot','facebookexternalhit','Twitterbot','LinkedInBot','Discordbot','Slackbot','TelegramBot','WhatsApp','Linespider','OAI-SearchBot'])assert.match(robots,new RegExp(`User-agent: ${bot}\\s+Allow: /`,'i'));
 assert.ok(!/<meta[^>]+(?:name="(?:robots|googlebot)"[^>]+content="[^"]*noindex)/i.test(html));
});
