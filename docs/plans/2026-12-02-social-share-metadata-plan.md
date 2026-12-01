# Cross-Platform Link Preview Metadata & OG Cover Implementation Plan

> **For Antigravity:** REQUIRED WORKFLOW: Use `.agent/workflows/execute-plan.md` to execute this plan in single-flow mode.

**Goal:** Add complete cross-platform Open Graph, Twitter Card, SEO, browser, and mobile share metadata plus a custom `1200×630` dark-theme OG cover image and `180×180` Apple touch icon, wired into the Vercel production build.

**Architecture:** Use a reproducible Node + headless Chrome CDP script (`tools/generate-social-assets.mjs`) to render pixel-exact PNG assets from the brand logo and CSS tokens, then wire complete metadata in `index.html`, `robots.txt`, `site.webmanifest`, and `tools/production-runtime.mjs`. Verify with a standalone Node test (`tools/verify-social-metadata.mjs`) and full production build.

**Tech Stack:** Static HTML, JSON-LD, Web App Manifest, Node.js ESM (`>= 20`), Chrome DevTools Protocol (headless Chrome for deterministic PNG rendering).

---

### Task 1: Create Social Metadata Verification Script (Red Phase)
**Files:**
- Create: `tools/verify-social-metadata.mjs`
- Run: `node tools/verify-social-metadata.mjs` (expected: FAIL before implementation)

### Task 2: Generate Branded OG Cover (`1200×630`) and Apple Touch Icon (`180×180`)
**Files:**
- Create: `tools/generate-social-assets.mjs`
- Create (generated): `assets/og-cover.png`, `assets/logos/apple-touch-icon.png`
- Visually inspect both PNGs with `read_file` and verify `assets/og-cover.png` is `1200×630` and `< 300 KB`.

### Task 3: Add Cross-Platform Metadata & Root Discovery Files
**Files:**
- Modify: `index.html`
- Create: `robots.txt`
- Create: `site.webmanifest`

### Task 4: Wire New Static Assets into Production Build Allowlist
**Files:**
- Modify: `tools/production-runtime.mjs`
- Run: `node tools/build-production.mjs`

### Task 5: Full Verification & Tracker Update
**Files:**
- Run: `node tools/verify-social-metadata.mjs` (expected: 100% PASS)
- Run: `node tools/build-production.mjs` (expected: exit 0)
- Update: `docs/plans/task.md`
