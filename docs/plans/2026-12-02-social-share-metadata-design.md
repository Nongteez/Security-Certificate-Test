# Cross-Platform Link Preview Metadata & OG Cover — Design

**Date:** 2026-12-02
**Target Site:** `https://seccerttest.vercel.app/`

## Goal
Ensure sharing `https://seccerttest.vercel.app/` displays a clean, branded rich link preview card across all major platforms (Facebook, Messenger, LINE, Discord, X/Twitter, Telegram, WhatsApp, iMessage, Slack, LinkedIn, Google Search, and mobile/desktop browsers).

## Approved Design Decisions
1. **Language Strategy:** Bilingual — English title (`SEC CERT TEST — Cybersecurity Certification Practice`) paired with natural Thai description (`เว็บฝึกสอบใบรับรอง Cybersecurity พร้อมข้อสอบจำลอง บทเรียน Reading & Slides และคำศัพท์ ISC2 CC 2026`).
2. **Visual Direction:** Dark theme (`#0a0a0d` background + `#3a86ff` accent) matching `css/base.css`, incorporating the real `assets/logos/LOGO.png` shield emblem inside a clean elevated badge, rendered deterministically at `1200×630` PNG (`assets/og-cover.png`, target `< 250 KB` to satisfy WhatsApp's `<= 300 KB` limit) plus a `180×180` PNG `assets/logos/apple-touch-icon.png`.
3. **Cross-Platform Metadata Coverage:**
   - Open Graph (`og:type`, `og:url`, `og:site_name`, `og:locale`, `og:locale:alternate`, `og:title`, `og:description`, `og:image`, `og:image:secure_url`, `og:image:type`, `og:image:width`, `og:image:height`, `og:image:alt`) with absolute HTTPS URLs.
   - Twitter Card (`twitter:card=summary_large_image`, `twitter:url`, `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`).
   - Browser / SEO / App metadata: `<title>`, `<meta name="description">`, `<link rel="canonical">`, `<meta name="theme-color" content="#3a86ff">`, `<link rel="apple-touch-icon" sizes="180x180">`, `<link rel="manifest" href="./site.webmanifest">`, JSON-LD `WebSite` structured data, `robots.txt` (`Allow: /`), and `site.webmanifest`.
4. **Build Wiring:** Register `assets/og-cover.png`, `assets/logos/apple-touch-icon.png`, `robots.txt`, and `site.webmanifest` in `staticPaths` inside `tools/production-runtime.mjs` so `node tools/build-production.mjs` packages them cleanly into `dist/`.
5. **Verification:** Visual inspection of generated PNGs + automated check (`tools/verify-social-metadata.mjs`) validating dimensions, byte size `< 300 KB`, all required tags in both `index.html` and `dist/index.html`, and a fresh `node tools/build-production.mjs` exit 0.
