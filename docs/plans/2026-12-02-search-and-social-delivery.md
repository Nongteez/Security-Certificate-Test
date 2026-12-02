# Search indexing and social previews

## Implemented

The user requested replacing the visible ISC2 overview with a short multi-certification footer. The same footer is present in the initial home HTML and at the very bottom of the rendered home screen, below all certification cards. It is removed when navigating to other app screens. No question/vocabulary counts, domain lists or expandable overview are shown in the footer. No fake lesson URLs, alternate-language URLs, reviews, app IDs, or unavailable certifications are added.

OG and Twitter Card metadata use a real 1200×630 PNG under 300 KB (a project payload budget, not a universal platform limit). A content-hashed image filename avoids reusing an old image URL when artwork changes. Existing `assets/og-cover.png` remains available for older links. `tools/sync-site-seo.mjs` prepares the source snapshot, structured data and versioned image; builds continue to package exact source bytes. FAQ structured data was removed because those questions were not visibly present. No Google FAQ rich-result benefit is claimed.

`robots.txt` permits public pages and required resources, including search and social bots, and declares the sitemap. The sitemap lists only the one real canonical URL. `/index.html` redirects to `/`; fixed-name JS, CSS and data resources must revalidate after releases. Manifest icon dimensions match the actual files. Training-bot permissions are separate from search inclusion; `llms.txt` is supporting documentation, not a ranking mechanism.

## Verification

```powershell
node tools/sync-site-seo.mjs
node --test tools/verify-site-discovery.test.mjs tools/verify-delivery-headers.test.mjs tools/production-packaging.test.mjs
node tools/verify-production-output.mjs
node tools/verify-social-metadata.mjs
node tools/verify-site-discovery-browser.mjs
node --use-system-ca tools/audit-public-discovery.mjs
```

HTTP User-Agent tests check reachability and initial metadata. They cannot certify how each service crops, caches or chooses to render a card. Google, Bing, Meta, X, LinkedIn, Slack, Discord, LINE, Telegram, WhatsApp and OAI-SearchBot user agents were checked. Actual indexing/ranking requires search-engine processing. A passing build is not evidence of measured FCP improvements.

## ขั้นตอนที่เจ้าของเว็บต้องทำในบัญชี

ผู้ใช้ยืนยันว่ายังไม่ได้ยืนยันเจ้าของเว็บ ข้อมูลสำหรับลงทะเบียน:

- URL-prefix property: **https://seccerttest.vercel.app/** (ใช้ URL-prefix กับโดเมน Vercel นี้ ไม่ต้องพยายามแก้ DNS ของ `vercel.app`)
- Sitemap: **https://seccerttest.vercel.app/sitemap.xml**

### Google Search Console

1. เปิด [Search Console](https://search.google.com/search-console) ด้วยบัญชี Google ของคุณ เพิ่ม property แบบ **URL prefix** และใช้ URL ด้านบน
2. เลือกวิธี **HTML tag** แล้วคัดลอกค่า `google-site-verification` ที่ Google สร้างให้ หรือเลือก HTML file verification ตามที่บริการเสนอ ต้องใช้ค่าจริงจากบัญชีของคุณ
3. ส่งเฉพาะแท็กยืนยันสาธารณะมาให้เพิ่มในเว็บได้ ไม่ต้องส่งรหัสผ่านหรือ OTP หลัง deploy แท็กแล้วจึงกด Verify
4. เปิด Sitemaps แล้วส่ง `sitemap.xml` จากนั้นใช้ URL Inspection ตรวจหน้าแรกและกด Request indexing หากบริการอนุญาต

### Bing Webmaster Tools

1. เปิด [Bing Webmaster Tools](https://www.bing.com/webmasters/) ลงชื่อเข้าใช้ แล้วเพิ่ม URL เดียวกัน
2. ถ้า Search Console ยืนยันแล้ว สามารถเลือก import จาก Search Console ตามตัวเลือกในบริการ หรือใช้ HTML meta tag verification ที่ Bing สร้างให้
3. เพิ่มรหัส `msvalidate.01` จริงเมื่อมี แล้วกด Verify/ส่ง sitemap ในบัญชีของคุณ

### ตรวจพรีวิวหลังเผยแพร่

- [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/): อ่านข้อมูล URL ใหม่
- [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/): ตรวจการอ่าน URL ฝั่ง LinkedIn
- ทดลองส่งเป็นข้อความใหม่ในแอปที่ต้องการ การ์ดในข้อความเดิมอาจคงข้อมูลเก่าไว้

## ขอบเขตการค้นหาและงานต่อไป

การปรับครั้งนี้ช่วยให้หน้าแรกถูกอ่านและเข้าเงื่อนไขการทำดัชนีได้ดีขึ้น ไม่รับประกันว่าจะติดอันดับหรือถูกทำดัชนีทันที บทเรียนปัจจุบันใช้ fragment navigation (`#...`) จึงไม่ได้เพิ่มเป็น URL แยกใน sitemap หากต้องการให้แต่ละ Domain ปรากฏเป็นผลค้นหาแยกกัน ควรออกแบบหน้า URL จริงพร้อมเนื้อหาที่ render ได้และลิงก์ภายในในงานถัดไป ไม่สร้างหน้า SEO ว่างหรือ URL ที่ไม่มีเนื้อหาจริง

## Primary references

- [Google JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Google robots guidance](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Verify site ownership](https://support.google.com/webmasters/answer/9008080)
- [Bing ownership verification](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b)
- [Meta sharing metadata and image caching](https://developers.facebook.com/documentation/sharing/webmasters)
- [Slack link unfurling](https://docs.slack.dev/messaging/unfurling-links-in-messages/)
- [LINE FAQ](https://developers.line.biz/en/faq/)
