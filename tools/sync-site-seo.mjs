// Explicit source preparation. Production build still copies exact reviewed source bytes.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { homeFooterHtml } from '../js/ui/components/home-footer.js';
import updatedExam from '../data/certs/isc2/cc/versions/next-bank/exam.config.js';
import { vocabularyCount } from '../data/vocabulary-count.js';

const sourceImage = fs.readFileSync('assets/og-cover.png');
const imageName = `assets/og-cover.${createHash('sha256').update(sourceImage).digest('hex').slice(0,12)}.png`;
fs.writeFileSync(imageName, sourceImage);
const imageUrl = `https://seccerttest.vercel.app/${imageName}`;
let html = fs.readFileSync('index.html', 'utf8');
const overview = `<!-- home-footer:start -->${homeFooterHtml}\n<!-- home-footer:end -->`;
if (html.includes('<!-- home-overview:start -->')) {
  html = html.replace(/<!-- home-overview:start -->[\s\S]*?<!-- home-overview:end -->/, overview);
} else if (html.includes('<!-- home-footer:start -->')) {
  html = html.replace(/<!-- home-footer:start -->[\s\S]*?<!-- home-footer:end -->/, overview);
} else {
  html = html.replace('<div id="app" class="app"></div>', `<div id="app" class="app">\n<header class="home-header"><div class="home-title-group"><h1 class="home-title">SEC CERT TEST</h1><p class="home-tagline">Cybersecurity Certification Practice</p></div></header>\n${overview}\n</div>`);
}
html = html.replace(/https:\/\/seccerttest\.vercel\.app\/assets\/og-cover(?:\.[a-f0-9]{12})?\.png/g, imageUrl);
const structured = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
structured['@graph'] = structured['@graph'].filter(node => node['@type'] !== 'FAQPage');
for (const node of structured['@graph']) {
  if (node['@type'] === 'Course') node.description = `Independent free ISC2 CC 2026 exam preparation with ${updatedExam.totalQuestions} original bilingual practice questions, reading notes and ${vocabularyCount} vocabulary flashcards across all five domains.`;
  if (node['@type'] === 'WebApplication') node.image = imageUrl;
}
html = html.replace(/(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/, `$1\n${JSON.stringify(structured,null,2)}\n  $2`);
// Keywords describe current material; roadmap certifications are not advertised as available.
html = html.replace(/<meta name="keywords"[^>]*>/, '<meta name="keywords" content="SEC CERT TEST, ISC2 CC, ISC2 CC 2026, Certified in Cybersecurity, ข้อสอบ ISC2 CC, ฝึกสอบ Cybersecurity, English Thai practice questions">');
fs.writeFileSync('index.html', html);
// Keep an explicit allowlist for every generated image; prior versions remain addressable.
let runtime = fs.readFileSync('tools/production-runtime.mjs','utf8');
if (!runtime.includes(`'${imageName}'`)) runtime = runtime.replace("  'assets/og-cover.png',", `  'assets/og-cover.png',\n  '${imageName}',`);
fs.writeFileSync('tools/production-runtime.mjs', runtime);
console.log(`Synchronized home footer, structured data, and share image: ${imageName}`);
