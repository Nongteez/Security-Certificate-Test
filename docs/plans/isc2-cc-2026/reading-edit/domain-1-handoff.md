# Domain 1 Reading Note (Edit) pilot handoff

Status: The shared foundation and four Domain 1 examples are available for owner review. The rollout gate is in Task 2 of the master plan. The coverage document tracks all 24 topics, including the 20 copied sections awaiting editorial redesign.

## Implementation and validation

- Core Concepts separates seven definitions and their examples into readable rows. The relationship example shows what controls reduce and keeps the distinction between a possible event and a required sequence.
- CIA Triad starts with three questions. The existing hospital case retains the 100,000 records, AES-256, SHA-256 and signatures, 24/7 access and backup measures. The architecture example retains the active and standby servers, health checks and traffic distribution.
- Authorization & Accounting compares the two users and the shared access policy. The two original Log entries retain their time, user, role, action, target and result. The code fence is required for multiline raw logs because the shared Markdown parser processes HTML line by line.
- Quantitative Risk keeps the original variables, cases and units. The two-step sequence separates loss per event from average loss per year. The e-commerce example retains $40,000 before safeguards, $5,000 residual loss, $10,000 cost and $25,000 estimated net benefit.

Headless Chrome served `dist/`. The article was 768 px wide and centered, with 17 px body text and zero page overflow in all 12 viewport/theme/sidebar combinations (1280×800, 1440×900 and 1920×1080). The run also checked reflow at 1024 and 512 CSS pixels, formulas, raw Log, Domain switching, reload, Back and entry into the original reader. This emulates narrower CSS viewports and does not certify browser zoom behavior. A local horizontal scroll area is expected for complete raw Log lines. The local HTTP run does not apply deployed Vercel response headers. Delivery header tests passed separately.

The contract check verified 151 distinct expected navigation IDs across the five articles, their source hashes and Domain 1 coverage entries. Loader isolation and retry tests passed 2/2. Existing reading persistence passed 20/20. Packaging and delivery header tests passed 9/9. The build verified all 244 files byte for byte. The historical Foundation failures for unpublished material and the legacy question count remain known baseline issues.

Follow-ups from academic review include the source hospital case's combined wording about AES-256 in transit and at rest. It describes a fictional scenario and should not be read as specifying a transport protocol or mode. Source academic discrepancies outside the pilot should be logged during the detailed review of the remaining topics. The updated layout is shared by Edit domains, while Domain 2–5 Markdown is copied byte for byte.

## Working on the next Domain

Edit the matching `content/isc2-cc-2026/reading-edit/domain-N.md` and the Domain coverage document. Keep the original `reading/` files, anchors, figures with essential information, examples and source values intact. The shared owner maintains `reading-edit-loader.js`, `screen-reading-edit.js`, `reading-edit.css`, the parser and production paths.

The article provides the centered reading column automatically. Use ordinary Markdown for explanation and `.re-example`, `.re-figure`, `.re-rows`, `.re-compare` with `.re-compare-item`, `.re-steps`, `.re-worked-example`, `.re-log-summary`, `.re-raw-log` and `.re-takeaway` where useful. Keep `.re-raw-log` focusable and label it, then author its code as a fenced block between the opening and closing tags. Use compact SVG only when relationships need to be drawn. Place prose in HTML where it can wrap. Keep status labels in words alongside color. Avoid shrinking dense legacy SVGs and framing every explanation.

## Files from this stage

- Added `content/isc2-cc-2026/reading-edit/domain-1.md` through `domain-5.md`.
- Added `js/core/reading-edit-loader.js`, `tools/reading-edit-loader.test.mjs` and `tools/verify-reading-edit-contract.mjs`.
- Updated `js/ui/screen-reading-edit.js`, `css/reading-edit.css`, `tools/production-runtime.mjs`, `tools/verify-reading-edit-browser.mjs` and `docs/plans/task.md`.
- Added `docs/plans/isc2-cc-2026/reading-edit/domain-1-coverage.md`, this handoff and the 16 screenshots in `artifacts/reading-edit/domain-1/`.
- Rebuilt the local `dist/` output.
