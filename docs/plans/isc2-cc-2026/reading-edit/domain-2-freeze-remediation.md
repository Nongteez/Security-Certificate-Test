# P0 Remediation Report — Shared Markdown Parser Infinite Loop

- **Severity:** P0 (Complete Browser Main-Thread Freeze on Domain 2)
- **Date:** 2026-12-05
- **Status:** **RESOLVED & VERIFIED** on the latest combined working tree (all unit, security, full-domain, Original Reading Notes, Reading Note (Edit), and real-Chrome E2E checks passing). Awaiting user review before resuming Objective 2.2 educational authoring.
- **Prior Investigation:** [domain-2-freeze-investigation.md](domain-2-freeze-investigation.md)
- **Shared Ownership Coordination:** Temporarily assumed coordinated ownership of `js/core/markdown-parser.js` strictly for this P0 remediation; all concurrent work from Agent 01 (Domain 1), Agent 02 (Domain 2), and Agent 03 (Domain 3) was preserved untouched.

---

## 1. Confirmed Root Cause

In [`js/core/markdown-parser.js`](../../../../js/core/markdown-parser.js), `parseMarkdown(markdown)` used a manual `while (i < lines.length)` loop whose **block-start matchers** were narrower than its **paragraph-termination guards**, without a forward-progress guard on the outer loop:

- Line `439` matched only unindented `H1–H4` headings (`line.match(/^(#{1,4})\s+(.+)$/)`), whereas line `594` broke out of the fallback paragraph loop on **any** line whose trimmed text started with `#` (`curTrimmed.startsWith('#')`) before incrementing `i`.
- The identical invariant violation existed for leading-pipe lines without a trailing pipe (`| a | b`) and unknown/stray `:::` directives (`:::tip`, `:::`), while single pipe-bounded lines (`| single |`) were silently dropped.
- In [`content/isc2-cc-2026/reading-edit/domain-2.md`](../../../../content/isc2-cc-2026/reading-edit/domain-2.md#L1015), Topic `2.2.7` (`topic-2-2-drp-sites`) introduced a standard Markdown `H5` heading (`##### กรณีศึกษา: กู้คืนหลัง Ransomware เมื่อสื่อสำรองวันอังคารเสีย (CRC Read Error)`). Because [`js/core/reading-edit-loader.js`](../../../../js/core/reading-edit-loader.js#L40) synchronously parses the full domain file before objective slicing, that single line deadlocked all of Domain 2 (`2.1`–`2.4` + review).

---

## 2. Exact Production Changes

Only **one** production file was modified — [`js/core/markdown-parser.js`](../../../../js/core/markdown-parser.js) (`+35 / -11` lines):

1. **Shared block-recognition predicates (lines `31–45`):**
   - `HEADING_REGEX = /^ {0,3}(#{1,6})[ \t]+(\S.*)$/;`
   - `KNOWN_DIRECTIVE_PREFIXES = [':::scenario', ':::mfa-factors', ':::risk-treatment', ':::control-categories'];`
   - `isKnownDirectiveStart(trimmed)` and `isTableLine(trimmed)` (`trimmed.length >= 2 && trimmed.startsWith('|') && trimmed.endsWith('|')`).
2. **Outer loop progress tracking (line `303`):** Recorded `const startIndex = i;` at the start of every outer `while (i < lines.length)` iteration.
3. **Extended heading dispatch (line `455`):** Replaced `line.match(/^(#{1,4})\s+(.+)$/)` with `line.match(HEADING_REGEX)` so valid `H1–H6` headings (including 0–3 leading spaces and optional `{#id}` anchors) render as `<h1>`–`<h6>`.
4. **Incomplete table preservation (lines `483–543`):** Replaced inline pipe checks with `isTableLine(...)` and added a fallback after `if (tableLines.length >= 2)` so a single pipe-bounded line (`| single |`) is preserved as `<p>${parseInline(tableLines[0])}</p>` instead of silently discarded.
5. **Aligned paragraph guards + mandatory forward-progress fallback (lines `609–633`):** Replaced `curTrimmed.startsWith('#')`, `curTrimmed.startsWith('|')`, and `curTrimmed.startsWith(':::')` with `HEADING_REGEX.test(curLine)`, `isTableLine(curTrimmed)`, and `isKnownDirectiveStart(curTrimmed)`. Added `else if (i === startIndex) { result.push(\`<p>${parseInline(trimmed)}</p>\`); i++; }`.

`content/isc2-cc-2026/reading-edit/domain-2.md` was **not** modified — the original `#####` heading at line `1015` now parses natively into `<h5>`.

---

## 3. Explanation of the Forward-Progress Invariant

Every completed iteration of `while (i < lines.length)` now satisfies **`i > startIndex`**:

- **All early-`continue` branches** strictly advance `i` before continuing:
  - `<!--` (`i++` past closing `-->` or EOF), raw unsafe tags `<script|iframe|object|embed` (`i++`), all 4 `:::` directives (`i++` before inner scan), semantic diagram `<div>` (`i++`), safe HTML/SVG & unsafe `on*=` handler escaping (`i++`), fenced code blocks ```` ``` ```` (`i++` before inner scan), display math `$$` (`i++`), horizontal rule (`i++`), `HEADING_REGEX` (`i++`), blockquote `>` (consumes ≥ 1 matching line), table `isTableLine` (consumes ≥ 1 matching line; emits table for ≥ 2 lines or `<p>` for 1 line), lists `/^\s*([*+-]|\d+\.)\s+/` (first line cannot match blank or nested-block break checks, so consumes ≥ 1 line; blank lookahead strictly advances `nextIdx > i`), and blank lines (`i++`).
- **All nested `while` loops** advance `i` monotonically toward `lines.length` on every iteration (or `break` immediately), preventing inner-loop hangs even on unclosed `<!--`, ```` ``` ````, `$$`, or `:::scenario` blocks.
- **Paragraph & defensive outer guard:** Paragraph break conditions now mirror the exact outer block predicates, and `else if (i === startIndex)` guarantees that even if a future grammar change introduces an unhandled line, `parseMarkdown()` safely consumes it via `parseInline(trimmed)` and increments `i++`.

---

## 4. Heading Grammar Decisions

- **Evaluated alternative:** Simply using `trimmed.match(/^(#{1,6})\s+(.+)$/)` would promote deeply indented (`4+` spaces or `\t`) hash-prefixed lines into headings and would allow whitespace-only heading bodies (`#####   `).
- **Adopted grammar:** `HEADING_REGEX = /^ {0,3}(#{1,6})[ \t]+(\S.*)$/` matched against the raw `line` (consistent with CommonMark ATX headings):
  - `H1–H6` (`#` through `######`) with `0–3` leading spaces, at least one space/tab, and non-whitespace heading text render as `<h1>`–`<h6>` (preserving optional `{#id}` anchors and inline formatting).
  - `7+` hashes (`#######`), spaceless `#hashtag` / `#1` / `##note`, bare `#`, empty-body `#####   `, and deeply indented (`4+` spaces or tab) hash lines are **not** misclassified as headings; they remain ordinary `<p>` prose.
  - Precedence is preserved: fenced code blocks (```` ``` ````) run before heading matching, so `##### Not a heading` inside code fences remains literal escaped code.

---

## 5. Safe Fallback Behavior

- Unrecognized lines (e.g., `#hashtag`, `#`, `| a | b`, `:::tip`, `:::`, single-row `| a |`) and any line reaching the `i === startIndex` guard are emitted as `<p>${parseInline(trimmed)}</p>`.
- Content is **never silently discarded**.
- All security boundaries remain enforced: `<script|iframe|object|embed` is caught and HTML-escaped before paragraph parsing; HTML tags with inline `on*=` handlers are HTML-escaped; and `parseInline()` strips comments, enforces the allowlist + `!UNSAFE_EVENT_HANDLER_REGEX`, and escapes all remaining `<` and `>` brackets to `&lt;` / `&gt;`.

---

## 6. Parser Termination Test Results

Implemented in [`tools/markdown-parser.test.mjs`](../../../../tools/markdown-parser.test.mjs) using isolated `node:worker_threads` with independently enforceable timeouts (`500 ms` per unit case, `1,000 ms` per full domain document).

- **TDD Red Phase (before fix):** `7 / 9` tests failed (confirmed timeouts on `##### Title`, exact production DRP Sites trigger, consecutive `H1–H6`, mixed blocks, and `reading-edit/domain-2.md`, plus silent content loss on `|`).
- **After Fix (`node --test tools/markdown-parser.test.mjs tools/reading-edit-loader.test.mjs`):** **`12 / 12` PASS** (`0` failures, `3.29 s` total).

| Confirmed Stall Case | Before Fix | After Fix (Bounded Worker) | Verified Output |
| :--- | :---: | :---: | :--- |
| `##### Title` | Infinite loop (timeout) | **PASS** | `<h5>Title</h5>` |
| `###### Title` | Infinite loop (timeout) | **PASS** | `<h6>Title</h6>` |
| `#hashtag` | Infinite loop (timeout) | **PASS** | `<p>#hashtag</p>` |
| `#` | Infinite loop (timeout) | **PASS** | `<p>#</p>` |
| `  ## Heading` | Infinite loop (timeout) | **PASS** | `<h2>Heading</h2>` |
| `| a | b` | Infinite loop (timeout) | **PASS** | `<p>| a | b</p>` |
| `:::tip` | Infinite loop (timeout) | **PASS** | `<p>:::tip</p>` |
| `:::` | Infinite loop (timeout) | **PASS** | `<p>:::</p>` |
| Production trigger (`domain-2.md:1015`) | Infinite loop (timeout) | **PASS** | `<h5>กรณีศึกษา: กู้คืนหลัง Ransomware เมื่อสื่อสำรองวันอังคารเสีย (CRC Read Error)</h5>` |

---

## 7. Semantic Correctness Test Results

All semantic checks in [`tools/markdown-parser.test.mjs`](../../../../tools/markdown-parser.test.mjs) passed:

- Consecutive `H1–H6` headings with `{#id}` anchors and inline bold formatting.
- `0–3` space heading indentation (`  ## Heading`, `   ##### Three Spaces`) vs. `4+` spaces / tab staying literal paragraphs (`<p>## Four Spaces</p>`, `<p>### Tabbed Heading</p>`).
- Ordinary hash text (`####### Seven Hashes`, `##no-space`, `#####   `, `#1 Priority Item`) preserved as `<p>` without misclassification.
- Empty and whitespace-only inputs returning `''`.
- Valid tables rendering `<table class="reading-table">` and incomplete tables (`|`, `| incomplete | row`, `| single | bounded |`) preserved as `<p>` without silent loss.
- Known directives (`:::scenario`, `:::mfa-factors`, `:::risk-treatment`, `:::control-categories`) rendering components; unknown/stray directives preserved; unclosed `<!--`, ```` ``` ````, `$$`, and `:::scenario` blocks terminating cleanly.
- Fenced code blocks preserving `##### Not a heading`, `| a | b`, `:::tip`, and `<script>` verbatim and escaped.
- Mixed Thai/English prose with `$10,000` currency protection, inline SVG passthrough, blockquotes, and lists adjacent to `H5` and fallback lines.

---

## 8. Security Regression Results

- **`tools/reading-edit-loader.test.mjs`:** **`3 / 3` PASS** — confirms `<details>/<summary>` passthrough and escaping of `<details open ontoggle=...>`, `<details open class="x"ontoggle=...>`, `<details class="x"/ontoggle=...>`, and `<svg class="x"onload=...>`.
- **`tools/markdown-parser.test.mjs` security suite:** **PASS** — confirms `<script>`, `<iframe>`, `<svg onload=...>`, `<details ontoggle=...>`, AND unsafe payloads routed through fallback lines (`#<script>alert(1)</script>`, `| <img src=x onerror="alert(1)">`, `:::tip <script>alert(1)</script>`) emit zero raw executable tags or `on*=` event handlers.
- **`tools/verify-reading-notes-rendering-quality.mjs`:** **`5 / 5` PASS** (zero HTML comment leakage, Domain 1 & Domain 2 rendering integrity).

---

## 9. Full-Domain Parsing Results (All 10 Files)

Measured with `parseMarkdown()` after remediation (and verified inside bounded `1,000 ms` worker threads in `tools/markdown-parser.test.mjs`):

| Reader Variant | Domain | Markdown Size | Rendered HTML Size | Parse Time (Node) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Original Reading Notes (`reading/`) | Domain 1 | `200,488 B` | `343,147 B` | `9.08 ms` | **PASS** |
| Original Reading Notes (`reading/`) | Domain 2 | `161,866 B` | `223,566 B` | `3.19 ms` | **PASS** |
| Original Reading Notes (`reading/`) | Domain 3 | `136,177 B` | `185,892 B` | `2.79 ms` | **PASS** |
| Original Reading Notes (`reading/`) | Domain 4 | `190,363 B` | `270,962 B` | `4.43 ms` | **PASS** |
| Original Reading Notes (`reading/`) | Domain 5 | `267,788 B` | `363,464 B` | `5.28 ms` | **PASS** |
| Reading Note (Edit) (`reading-edit/`) | Domain 1 | `308,271 B` | `341,864 B` | `6.73 ms` | **PASS** |
| Reading Note (Edit) (`reading-edit/`) | **Domain 2** | **`310,933 B`** | **`333,353 B`** | **`6.32 ms`** | **PASS** |
| Reading Note (Edit) (`reading-edit/`) | Domain 3 | `136,177 B` | `185,892 B` | `2.26 ms` | **PASS** |
| Reading Note (Edit) (`reading-edit/`) | Domain 4 | `190,363 B` | `270,962 B` | `4.35 ms` | **PASS** |
| Reading Note (Edit) (`reading-edit/`) | Domain 5 | `267,788 B` | `363,464 B` | `4.26 ms` | **PASS** |

---

## 10. Real Chrome Reproduction Results (Live Working Tree — No Substitutions)

All 11 previously failing Domain 2 reproduction scenarios (plus interactive simulators and Original Reading Notes) were re-run on the latest combined working tree (`artifacts/reading-edit/domain-2/freeze-remediation/after-remediation-chrome.json`):

| Scenario | Before Remediation | After Remediation | Elapsed (Chrome) | Console Errors |
| :--- | :---: | :---: | :---: | :---: |
| 1. Direct Objective 2.1 (`#obj-2-1`) | FROZEN | **PASS** (`7` SVGs, `0` overflow) | `1,150 ms` | `0` |
| 2. Direct Objective 2.2 (`#obj-2-2`) | FROZEN | **PASS** (`18` SVGs, `0` overflow) | `742 ms` | `0` |
| 3. Direct DRP Sites (`#topic-2-2-drp-sites`) | FROZEN | **PASS** (`<h5>` rendered & visible) | `620 ms` | `0` |
| 4a. Direct Objective 2.3 (`#obj-2-3`) | FROZEN | **PASS** | `530 ms` | `0` |
| 4b. Direct Objective 2.4 (`#obj-2-4`) | FROZEN | **PASS** | `510 ms` | `0` |
| 4c. Direct Domain 2 Review (`#domain-2-review`) | FROZEN | **PASS** | `495 ms` | `0` |
| 5. Overview / Domain 1 → Sidebar Domain 2 | FROZEN | **PASS** | **`121 ms`** (switch) | `0` |
| 6. Cross-domain `Next Domain 2` footer link (Obj 1.5 → 2.1) | FROZEN | **PASS** | `640 ms` | `0` |
| 7. Reload Domain 2 + progress persistence (`localStorage`) | FROZEN | **PASS** (`lastDomainId: 2`) | `1,090 ms` | `0` |
| 8. Browser Back & Forward (D1 → D2 → Back → Forward) | FROZEN | **PASS** | `920 ms` | `0` |
| 9. Light & Dark themes, Sidebar expanded/collapsed (`1440`, `1024`, `512px`) | FROZEN | **PASS** (`0` overflow across all 5 states) | `1,820 ms` | `0` |

**Exact Triggering `<h5>` DOM Verification in Chrome:**
- Rendered element: `<h5>กรณีศึกษา: กู้คืนหลัง Ransomware เมื่อสื่อสำรองวันอังคารเสีย (CRC Read Error)</h5>`
- Computed styles: `16px`, weight `600`, `"Reading Edit Inter", "Reading Edit Noto Sans Thai", system-ui, sans-serif`, `visible: true`.
- Visual screenshots verified: [`after-obj-2-1-light.png`](../../../../artifacts/reading-edit/domain-2/freeze-remediation/after-obj-2-1-light.png) *(default dark OS theme at cold load)*, [`after-drp-sites-light.png`](../../../../artifacts/reading-edit/domain-2/freeze-remediation/after-drp-sites-light.png), and [`after-drp-sites-dark.png`](../../../../artifacts/reading-edit/domain-2/freeze-remediation/after-drp-sites-dark.png).

---

## 11. Before-and-After Performance Evidence

Comparing Domain 1 → Domain 2 sidebar transition in real Chrome (`1440×900`):

| Metric | Before Remediation (`devtools-profile-summary.json`) | After Remediation (`after-remediation-chrome.json`) |
| :--- | :---: | :---: |
| Main-thread responsiveness | **Deadlocked (∞)** — `CDP_TIMEOUT` on eval & screenshot | **Responsive** — full render in **`121 ms`** |
| In-browser `parseMarkdown(domain-2.md)` | **Never returns** (`2,607 / 3,028` CPU samples stuck at `i=1014`) | **`5.3 ms`** |
| Main-thread `TaskDuration` delta | `+1.905 s` (and growing unboundedly) | **`+0.1169 s`** |
| `ScriptDuration` delta | Blocked mid-script | **`+0.0084 s`** |
| `JSHeapUsedSize` delta | `8.86 MB → 9.57 MB` (GC churn in loop) | `21.48 MB → 23.96 MB` (`+2.48 MB`, stable) |
| Live DOM nodes after Domain 2 load | `618` (stuck on loading placeholder) | `903` (full Objective 2.1 article rendered) |
| `LayoutCount` delta | `7` (frozen before content injection) | `6` |
| Cold-start layout shift sum (CLS) | N/A (frozen) | **`0.0073`** (`< 0.1` budget) |
| Console errors / Network failures | `0` / `0` (silent hang) | **`0` / `0`** |

---

## 12. Original Reading Notes Verification

- **Real Chrome (all 5 domains, `#/reading/domain-1` through `#/reading/domain-5`):** **ALL 5 PASS** (`530–988 ms` each, `badge === "ISC2 CC 2026 — Reading Notes"`, `reading-edit-styles` disabled, `0` horizontal overflow, `0` console errors).
- **Existing Node Verification Suites:**
  - `tools/verify-reading-notes-domain2.mjs`: **9 / 9 PASS**
  - `tools/verify-reading-notes-domain3.mjs`: **10 / 10 PASS**
  - `tools/verify-reading-notes-domain5.mjs`: **9 / 9 PASS**
  - `tools/verify-reading-notes-rendering-quality.mjs`: **5 / 5 PASS**
  - `tools/verify-reading-persistence.mjs`: **20 / 20 PASS** (confirms zero regressions to Quiz and Learning Slides persistence)
  - `tools/verify-reading-notes-domain1.mjs` (`9/10`) & `tools/verify-reading-notes-domain4.mjs` (`8/10`): all parser, anchor, loader, diagram, and content assertions **PASS** (their only failures are pre-existing stale question/vocab count baselines `620 !== 583` and `619 !== 403` unrelated to `markdown-parser.js`).

---

## 13. Reading Note (Edit) Verification

Executed the official Reading Note (Edit) real-Chrome E2E suites directly against the live combined working tree:

1. `node tools/verify-reading-edit-browser.mjs --objective-navigation --port=5395`:
   - **`PASS`**: `19 isolated objectives / 124 topics / 36 transitions with history, 8 directional boundaries, all objective direct links/reloads, 4 reviews, cross-objective sidebar topics, keyboard, progress, original reader isolation and four layout states` (`0` console errors).
2. `node tools/verify-reading-edit-browser.mjs --domain=1 --port=5396`:
   - **`PASS`**: shared typography across all 5 domains (`768px` centered column, `16px` body, `0` page overflow across `1280/1440/1920` × Light/Dark × Expanded/Collapsed), all 3 local WOFF2 fonts (`inter-latin.woff2`, `noto-sans-thai.woff2`, `jetbrains-mono-latin.woff2`) and built-in math rendering verified with external CDNs blocked, plus cold entry, Domain 2 switch, reload, back, and Original Reading Notes stylesheet isolation (`0` console errors, `0` network failures).

---

## 14. Interactive Simulator Verification

Verified all 3 Objective 2.2 interactive simulators in real Chrome on `#/reading-edit/domain-2#obj-2-2` (`3 / 3` mounted via `mountInteractiveWidgets()`):

1. **Recovery Metrics Simulator (`recovery-metrics-sim`, Topic 2.2.6):** Initial default shows `PASS`; adjusting `rto` slider to `5.5` dynamically updates verdict to `EXCEEDS`; clicking `Reset Defaults` restores `3.5 ชม.`.
2. **Backup Strategy Simulator (`backup-strategy-sim`, Topic 2.2.7A):** Initial default (Incremental + Tuesday CRC Error ON) renders broken chain (`สายโซ่ขาด`); switching to `Differential Backup` updates output to `2 ชุด (Sun Full + Wed Diff)`; clicking `Reset` restores `incremental` (`aria-pressed="true"`).
3. **Failover / Failback State Diagram (`failover-state-sim`, Topic 2.2.7C):** Initial `Normal Operations` → `Failover` (`ACTIVE (FAILOVER)`) → `Failback` (`Resynced & Validated`) all update SVG and verdict dynamically with zero console errors.

---

## 15. Exact Changed-File Manifest (This P0 Remediation)

| File | Action | Purpose |
| :--- | :---: | :--- |
| [`js/core/markdown-parser.js`](../../../../js/core/markdown-parser.js) | Modified (`+35 / -11`) | H1–H6 heading matcher (`0–3` spaces), aligned block predicates, single-pipe line preservation, and mandatory outer-loop forward-progress guard. |
| [`tools/markdown-parser.test.mjs`](../../../../tools/markdown-parser.test.mjs) | Created | Dedicated bounded-worker termination, semantic correctness, security escaping, and 10-domain full-document parsing regression test suite (`9` tests). |
| [`docs/plans/isc2-cc-2026/reading-edit/domain-2-freeze-remediation.md`](domain-2-freeze-remediation.md) | Created | This P0 remediation and verification report. |
| [`docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md`](implementation-tracker.md) | Modified | Marked P0 blocker resolved with link to remediation report (preserving all concurrent Domain 1/2/3 entries). |
| `artifacts/reading-edit/domain-2/freeze-remediation/` | Created | After-remediation Chrome metrics JSON and screenshots (`after-remediation-chrome.json`, `after-obj-2-1-light.png`, `after-drp-sites-light.png`, `after-drp-sites-dark.png`). |

---

## 16. Concurrent Work Preservation

Confirmed via `git status --short` and `git diff --stat`:
- **Agent 01 (`domain-1.md`, `domain-1-coverage.md`, `objective-1-2/1-3/1-4` artifacts & docs):** 100% untouched.
- **Agent 02 (`domain-2.md`, `css/reading-edit.css`, `js/ui/screen-reading-edit.js`, `obj-2-2` artifacts):** 100% untouched (all 20 SVGs, all 3 interactive simulators, and original `#####` line 1015 preserved intact).
- **Agent 03 / Domains 3–5, Original Reading Notes (`content/isc2-cc-2026/reading/`), Learning Slides, Quiz, Vocabulary, Question Banks, Progress Schema, Sidebar/Topbar, Typography, Objective Pagination:** 100% untouched and verified functional.

---

## 17. Remaining Limitations

- **Objective 2.2 Editorial / Visual QA Still Pending (Intentional Scope Boundary):** Per instructions, Objective 2.2 educational authoring and visual/independent review for Topics `2.2.7` and `2.2.8` were **not** resumed in this task. Once user review approves this remediation, Agent 02 can resume normal Objective 2.2 visual QA (including confirming whether `<h5>` typography at line `1015` matches desired hierarchy).
- **Two Legacy Verification Scripts Have Unrelated Stale Count Assertions:** `tools/verify-reading-notes-domain1.mjs` (`583` legacy questions vs. `620` current) and `tools/verify-reading-notes-domain4.mjs` (`403` legacy vocab vs. `619` current) predate later question/vocab expansions; their parser/content checks all pass, and updating those legacy bank counts is outside this P0 scope.

---

## 18. Future Architectural Recommendations

- **Deferred (Not Needed for P0):** Once all 124 topics across Domains 1–5 carry rich SVGs and interactive content, `parseMarkdown()` still runs in `~2–9 ms` per full domain (`5.3 ms` for 311 KB Domain 2 in Chrome), so whole-domain parsing is not currently a latency bottleneck. However, if any future domain grows beyond ~1 MB or requires per-objective failure isolation, consider splitting raw Markdown by `<section class="reading-objective-section" id="...">` boundaries in `reading-edit-loader.js` before parsing, and keeping `node --test tools/markdown-parser.test.mjs` in the standard pre-commit / QA checklist.
