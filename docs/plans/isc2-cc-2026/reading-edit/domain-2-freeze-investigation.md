# P0 Investigation Report — Domain 2 Reading Note (Edit) Freeze

- **Severity:** P0 (Complete Browser Main-Thread Freeze)
- **Date:** 2026-12-05
- **Scope:** Investigation and diagnostic evidence collection only (**no production code or content files modified**)
- **Status:** Root cause **CONFIRMED** via real Chrome reproduction, Chrome DevTools Protocol (CDP) `Debugger.pause` + `Profiler` + `Tracing`, binary-search isolation, and controlled in-memory Chrome ablation testing. Awaiting explicit user approval before implementing remediation.

---

## 1. Executive Summary

Opening **any** part of Domain 2 in Reading Note (Edit) permanently freezes the Chrome renderer main thread at ~100% CPU, leaving the UI stuck on `"Loading Domain 2 reading notes..."` with zero console errors, zero network failures, and complete unresponsiveness to clicks, scrolling, reload, and browser Back/Forward navigation.

**Confirmed Root Cause (Two Coupled Factors):**

1. **Primary Root Cause — Shared Markdown Parser Infinite Loop (`js/core/markdown-parser.js`):**
   In `parseMarkdown(markdown)` (lines `278–613`), the heading dispatcher at line `439` only recognizes unindented `H1–H4` headings (`line.match(/^(#{1,4})\s+(.+)$/)`), whereas the fallback paragraph-collection loop at line `594` immediately breaks on **any** line whose trimmed form starts with `#` (`if (curTrimmed.startsWith('#')) break;`) **before advancing the loop index `i`**. Because the outer `while (i < lines.length)` loop has no progress guard, any unmatched `#`-prefixed line (including standard Markdown `H5`/`H6`, indented headings, or `#hashtag`) traps `parseMarkdown()` in a tight, non-terminating synchronous infinite loop on the browser main thread.
2. **Triggering Content (`content/isc2-cc-2026/reading-edit/domain-2.md`, Line 1015):**
   During concurrent Objective 2.2 editing, Topic `2.2.7` (`topic-2-2-drp-sites`) introduced a standard Markdown level-5 heading (`#####`):
   ```markdown
   ##### กรณีศึกษา: กู้คืนหลัง Ransomware เมื่อสื่อสำรองวันอังคารเสีย (CRC Read Error)
   ```
3. **Blast-Radius Multiplier — Whole-Domain Synchronous Parsing Before Objective Pagination (`js/core/reading-edit-loader.js`):**
   `loadDomainReadingEdit(2)` calls `parseMarkdown(rawMarkdown)` synchronously on the **entire** `domain-2.md` file (1,849 lines / 310.9 KB) before `renderObjectiveHtml()` slices out the requested objective. Consequently, a single `H5` line inside Objective 2.2 freezes **every** objective and view in Domain 2 (`2.1`, `2.2`, `2.3`, `2.4`, and `domain-2-review`).

**Ruled-Out Hypotheses:** Inline SVG count/complexity (20 SVGs in Domain 2 vs. 48 SVGs in Domain 1, which loads cleanly), interactive simulators (`mountInteractiveWidgets`), HTML sanitization/event-handler regexes, layout thrashing, DOM node explosion, MutationObserver loops, memory exhaustion, and network/loading failures are **all confirmed NOT responsible**. With only line 1015 changed in an isolated in-memory test copy (no production file modified), all of Domain 2 parses in **20.18 ms** and all 6 Domain 2 views render cleanly in Chrome in **500–1,106 ms** with 0 console errors.

**Additional Shared Parser Vulnerability Discovered:** The same block-handler vs. paragraph-guard mismatch affects **four distinct classes of Markdown input** in `js/core/markdown-parser.js` (used by **both** Reading Note (Edit) and Original Reading Notes across all 5 domains): `H5`/`H6` headings (`#####`, `######`), indented or spaceless `#` lines (`  ## ...`, `#hashtag`, `#`), leading-pipe lines without a trailing pipe (`| col1 | col2`), and unknown or stray `:::` directives (`:::note`, `:::`).

---

## 2. Exact Reproduction Steps

Served the unmodified working tree via local HTTP (`http://127.0.0.1:5391/`) and tested in real Google Chrome (`--headless=new`, `1440×900`, bounded CDP timeouts of `2500 ms` per probe).

### Reproduction Matrix (All Paths Tested)

| # | Navigation Path / Condition | Outcome in Real Chrome | `domain-2.md` HTTP Status | Console Errors | Notes |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 1 | Direct URL to Objective 2.1 (`#/reading-edit/domain-2#obj-2-1`) | **FROZEN** | `200 OK` | `0` | `Runtime.evaluate` & `Page.captureScreenshot` both time out at `2500 ms` |
| 2 | Direct URL to Objective 2.2 (`#/reading-edit/domain-2#obj-2-2`) | **FROZEN** | `200 OK` | `0` | Main thread deadlocked |
| 3 | Direct URL to DRP Sites (`#/reading-edit/domain-2#topic-2-2-drp-sites`) | **FROZEN** | `200 OK` | `0` | Main thread deadlocked |
| 4a | Direct URL to Objective 2.3 (`#/reading-edit/domain-2#obj-2-3`) | **FROZEN** | `200 OK` | `0` | Main thread deadlocked |
| 4b | Direct URL to Objective 2.4 (`#/reading-edit/domain-2#obj-2-4`) | **FROZEN** | `200 OK` | `0` | Main thread deadlocked |
| 4c | Direct URL to Domain 2 Review (`#/reading-edit/domain-2#domain-2-review`) | **FROZEN** | `200 OK` | `0` | Main thread deadlocked |
| 5 | Open Reading Note (Edit) Domain 1 → click **Domain 2** in sidebar (`[data-select-domain="2"]`) | **FROZEN** | `200 OK` | `0` | UI permanently stuck at `"Loading Domain 2 reading notes..."` |
| 6 | Open Domain 1 Objective 1.5 (`#obj-1-5`) → click **Next Domain 2** footer link (`[data-objective-nav="next"][data-cross-domain="true"]`) | **FROZEN** | `200 OK` | `0` | Main thread deadlocked on cross-domain transition |
| 7 | Reload Domain 2 (`Page.reload`) | **FROZEN** | `200 OK` | `0` | Re-freezes immediately after `domain-2.md` resolves |
| 8 | Domain 1 → Domain 2 → `history.back()` | **FROZEN** | `200 OK` | `0` | `history.back()` blocked (`CDP_TIMEOUT`); renderer cannot process navigation |
| 9 | Dark theme + Sidebar collapsed on Domain 1 → navigate to Domain 2 (`#obj-2-1`) | **FROZEN** | `200 OK` | `0` | Theme and sidebar state have no effect on freeze |
| 10 | Control checks: Domains 1, 3, 4, 5 (`#/reading-edit/domain-{1,3,4,5}`) | **PASS** | `200 OK` | `0` | Loaded cleanly in `1,018–1,145 ms` |

### Minimal Manual Steps in Chrome

1. Start a local static server from the repository root (e.g., `http://127.0.0.1:<PORT>/`).
2. Open `#/reading-edit/domain-2#obj-2-1` (or click **Domain 2** from Domain 1 in Reading Note (Edit)).
3. Observe that `domain-2.md` downloads (`200 OK`), the content pane displays `"Loading Domain 2 reading notes..."`, and the tab immediately becomes unresponsive at 100% CPU on one core.

---

## 3. Affected Objectives and Topics

- **Triggering Content Location:**
  - **Domain:** Domain 2 (`content/isc2-cc-2026/reading-edit/domain-2.md`)
  - **Objective:** Objective 2.2 (`obj-2-2` — *2.2 Understand redundancy*)
  - **Topic:** Topic 2.2.7 (`topic-2-2-drp-sites` — *2.2.7 DRP, Backup & Recovery Sites*)
  - **Line:** Line **1015** (0-indexed `i = 1014` in `lines` array of length `1,849`)
- **Runtime Blast Radius:** **100% of Domain 2 in Reading Note (Edit)** — Objective 2.1 (`6` topics), Objective 2.2 (`8` topics), Objective 2.3 (`6` topics), Objective 2.4 (`8` topics), and Domain 2 Summary & Review (`1` review view) — **all 28 core topics + 1 review view** are completely inaccessible whenever `domain-2.md` is uncached.
- **Affected Thread / Layer:** Browser renderer **main thread** (synchronous JS infinite loop inside the `.then`/async continuation of `loadDomainReadingEdit(2)`), which also blocks compositor frame commits (`Page.captureScreenshot` times out while spinning) and all UI / history events.

---

## 4. Browser Performance Evidence

Captured via Chrome DevTools Protocol (`Debugger.enable`, `Profiler.enable` at `100 µs` sampling interval, `Tracing.start`, `Performance.getMetrics`, `Runtime.getHeapUsage`) starting on Domain 1 (`#obj-1-1`), then clicking `[data-select-domain="2"]` and interrupting V8 with `Debugger.pause` after `1,500 ms` (and again after resuming for `250 ms`).

### 4.1 Live V8 Call Stack (`Debugger.paused`)

```text
Frame 0: parseMarkdown         @ http://127.0.0.1:5392/js/core/markdown-parser.js:363:31  (2nd pause: line 432)
Frame 1: loadDomainReadingEdit @ http://127.0.0.1:5392/js/core/reading-edit-loader.js:40:19
```

### 4.2 Two-Point Live Loop State Proof (Proving Zero Forward Progress)

| Metric | Pause #1 (`t ≈ +1,500 ms`) | Pause #2 (`t ≈ +1,750 ms`, after 250 ms resume) | Interpretation |
| :--- | :--- | :--- | :--- |
| Paused source line in `markdown-parser.js` | Line `363` | Line `432` | Actively spinning through `while (i < lines.length)` |
| Loop index `i` | **`1014`** | **`1014`** | **Zero progress** across 250 ms+ of 100% CPU |
| `lines.length` | `1849` | `1849` | Stuck at 54.8% through file |
| `result.length` | **`809`** | **`809`** | Zero output chunks emitted while spinning |
| `lines[i]` | `"##### กรณีศึกษา: กู้คืนหลัง Ransomware เมื่อสื่อสำรองวันอังคารเสีย (CRC Read Error)"` | *(identical)* | Exact triggering line confirmed live in V8 |

### 4.3 V8 CPU Profile Summary (`domain-2-freeze.cpuprofile`)

- **Total sampling window:** `1,945 ms` (`3,028` samples at `100 µs` interval)
- **Top Hotspots:**
  1. `parseMarkdown` (`js/core/markdown-parser.js:278`) — **`2,607` samples (`86.10%` of total window; ~96% of post-fetch active execution)**
  2. `(garbage collector)` — `96` samples (`3.17%`) *(minor GC churning temporary `trimmed` / regex match objects created on each loop iteration)*
  3. `(idle)` — `93` samples (`3.07%`) *(initial wait during `fetch('domain-2.md')` before parsing started)*
  4. `loadDomainReadingEdit` (`js/core/reading-edit-loader.js:26`) — `83` samples (`2.74%`)
  5. `(program)` — `73` samples (`2.41%`)
  6. All DOM/UI functions combined (`updateContentOnly`, `focus`, `getScrollHeight`, `getBoundingClientRect`, etc.) — `< 1.8%`

### 4.4 Memory, DOM, Layout, Network & Console Metrics

| Signal | Before Clicking Domain 2 (Domain 1 Loaded) | During Freeze (`+1.95 s`) | Verdict |
| :--- | :---: | :---: | :--- |
| `JSHeapUsedSize` | `8.86 MB` (`8,859,760 B`) | `9.57 MB` (`9,566,068 B`) | **No memory leak / exhaustion** |
| Live DOM elements (`document.getElementsByTagName('*').length`) | — | `618` | **No excessive DOM creation** |
| Visible `.reading-edit-content` text | Domain 1 Objective 1.1 | `"Loading Domain 2 reading notes..."` | Stuck before DOM injection |
| `LayoutCount` / `LayoutDuration` | `9` / `0.552 s` | `16` / `0.571 s` (`+19 ms`) | **No layout thrashing** |
| `TaskDuration` / `ThreadTime` | `0.874 s` / `0.833 s` | `2.779 s` / `2.530 s` (`+1.905 s` single long task) | **Single continuous blocking main-thread task** |
| `domain-2.md` HTTP response | — | `200 OK` | **No network or content loading failure** |
| Console errors / unhandled exceptions | `0` | `0` | **Silent deadlock (no error thrown)** |
| Chrome Trace events (`domain-2-freeze-trace.json`) | — | `11,689` events captured | Confirms continuous `v8.execute` task |

### 4.5 Controlled Parse-Time & Chrome Ablation Measurements

| Input Variant | Size / Lines / SVGs | `parseMarkdown()` Time (Bounded Worker) | Status |
| :--- | :---: | :---: | :---: |
| `domain-1.md` (working tree) | `308.3 KB` / `2,181` lines / `48` SVGs | `25.00 ms` | PASS |
| `domain-2.md` (`HEAD` `fe0d1322`) | `223.2 KB` / `1,287` lines / `7` SVGs | `18.64 ms` | PASS |
| `domain-2.md` (**working tree**) | `310.9 KB` / `1,849` lines / `20` SVGs | **Timed out (`> 600 ms`, infinite)** | **FAIL (HANG)** |
| `domain-2.md` (isolated copy: **only Line 1015 omitted**) | `310.8 KB` / `1,848` lines / `20` SVGs | **`21.05 ms`** | **PASS** |
| `domain-2.md` (isolated copy: **only Line 1015 `#####` → `####`**) | `310.9 KB` / `1,849` lines / `20` SVGs | **`20.18 ms`** | **PASS** |
| `domain-3.md` / `domain-4.md` / `domain-5.md` (working tree) | `136–268 KB` / `6–10` SVGs | `17.83 – 22.56 ms` | PASS |

**Objective-by-Objective Split of Current `domain-2.md`:**
- `obj-2-1` (`72.3 KB`, 5 SVGs): **`9.47 ms`** (PASS)
- `obj-2-2` (`145.1 KB`, 15 SVGs): **Timed out (`> 500 ms`)** (FAIL)
- `obj-2-3` (`31.3 KB`, 0 SVGs): **`8.10 ms`** (PASS)
- `obj-2-4` (`29.6 KB`, 0 SVGs): **`6.68 ms`** (PASS)
- `domain-2-review` (`31.6 KB`, 0 SVGs): **`7.46 ms`** (PASS)

**Real Chrome Isolated Ablation (In-Memory HTTP Override Changing Only Line 1015 `#####` → `####`, Zero Disk Edits):**
- `obj-2-1`: Loaded in `1,049 ms` (`7` SVGs, `1,190` DOM nodes, `0` console errors)
- `obj-2-2`: Loaded in `1,106 ms` (`18` SVGs, **`3` interactive simulators mounted**, `2,027` DOM nodes, `0` console errors)
- `topic-2-2-drp-sites`: Loaded in `1,008 ms` (`18` SVGs, `3` simulators mounted, `0` console errors)
- `obj-2-3` / `obj-2-4` / `domain-2-review`: Loaded in `500–611 ms` (`0` console errors)

---

## 5. Confirmed Root Cause

**Classification:** **Shared Parser Defect (`js/core/markdown-parser.js`)** triggered by **valid standard Markdown (`#####` H5 heading) in Domain 2 (`content/isc2-cc-2026/reading-edit/domain-2.md:1015`)**, amplified to domain-wide outage by **whole-domain synchronous parsing in `js/core/reading-edit-loader.js:40`**.

Specifically:
1. `parseMarkdown()` implements a manual `while (i < lines.length)` line cursor without a guaranteed forward-progress invariant.
2. Its **block-start matchers** (lines `292–586`) are **stricter** than the **paragraph-termination guards** (lines `592–602`).
3. Any line rejected by all block handlers above line `588` that matches a broader `break` guard in lines `592–602` produces `paraLines.length === 0` and leaves `i` unchanged forever.

---

## 6. Exact Affected Files and Functions

| File | Function / Symbol | Exact Lines | Role in Failure |
| :--- | :--- | :---: | :--- |
| [`js/core/markdown-parser.js`](../../../../js/core/markdown-parser.js) | `parseMarkdown(markdown)` | `287–610` (specifically `439` and `589–609`; also `308–360`, `467`, `594`, `598`, `599`) | **Root cause:** `line.match(/^(#{1,4})\s+(.+)$/)` at L439 rejects `H5`/`H6`/indented/spaceless `#`, while L594 (`if (curTrimmed.startsWith('#')) break;`) aborts the paragraph loop without incrementing `i`. Same invariant violation exists for `|` (L467 vs L598) and `:::` (L308–360 vs L599). |
| [`content/isc2-cc-2026/reading-edit/domain-2.md`](../../../../content/isc2-cc-2026/reading-edit/domain-2.md) | Topic `2.2.7` (`topic-2-2-drp-sites`) | `1015` | **Triggering input:** `##### กรณีศึกษา: กู้คืนหลัง Ransomware เมื่อสื่อสำรองวันอังคารเสีย (CRC Read Error)` |
| [`js/core/reading-edit-loader.js`](../../../../js/core/reading-edit-loader.js) | `loadDomainReadingEdit(domainId)` | `34–41` (line `40`) | **Blast-radius amplifier:** Calls `parseMarkdown(rawMarkdown)` on the entire domain file before objective slicing, causing Objective `2.2` line 1015 to freeze Objectives `2.1`, `2.3`, `2.4`, and `domain-2-review`. |
| [`js/ui/screen-reading-edit.js`](../../../../js/ui/screen-reading-edit.js) | `renderFullView()` / `updateContentOnly()` / `renderObjectiveHtml()` | `141–163`, `676–689`, `711–724` | Calls `loadDomainReading(activeDomain.id)` and only slices to the selected objective **after** `loadDomainReadingEdit()` resolves. |
| [`js/core/reading-loader.js`](../../../../js/core/reading-loader.js) | `loadDomainReading(domainId)` & Node pre-loader | `23, 37, 52, 67, 82, 120, 137, 155, 173, 191` | **Shared consumer:** Original Reading Notes uses the exact same `parseMarkdown()` function and carries the same latent crash risk. |

---

## 7. Minimal Reproducible Case

### Direct 1-Line Reproduction (Node or Browser Console)

```js
import { parseMarkdown } from './js/core/markdown-parser.js';

// Exact minimal reproduction matching Domain 2 line 1015 (H5 heading):
parseMarkdown('##### Title'); // -> Infinite loop (100% CPU, never returns)
```

### Complete Set of Confirmed Minimal Infinite-Loop Triggers in `parseMarkdown()`

All 8 cases below were independently verified in bounded `node:worker_threads` (`300–350 ms` timeout):

| Category | Minimal Trigger Input | Why Block Handler Rejects It | Why Paragraph Loop Stalls |
| :--- | :--- | :--- | :--- |
| **H5 heading (live Domain 2 trigger)** | `'##### Title'` | L439 only matches `#{1,4}` | L594: `curTrimmed.startsWith('#')` breaks before `i++` |
| **H6 heading** | `'###### Title'` | L439 only matches `#{1,4}` | L594: `curTrimmed.startsWith('#')` breaks before `i++` |
| **7+ hashes / bare `#` / `#hashtag`** | `'#'` or `'#hashtag'` | L439 requires `#{1,4}\s+.+` | L594: `curTrimmed.startsWith('#')` breaks before `i++` |
| **Indented heading (`H1–H4`)** | `'  ## Indented'` or `'\t### Tabbed'` | L439 matches un-trimmed `line` (`^#{1,4}`) | L594 checks `curTrimmed.startsWith('#')` and breaks before `i++` |
| **Leading pipe without trailing pipe** | `'| col1 | col2'` | L467 requires BOTH `startsWith('|') && endsWith('|')` | L598: `curTrimmed.startsWith('|')` breaks before `i++` |
| **Unknown `:::` directive** | `':::tip'` or `':::note\nhi\n:::'` | L308–360 only handle 4 hardcoded directive names | L599: `curTrimmed.startsWith(':::')` breaks before `i++` |
| **Stray closing `:::`** | `':::'` | L308–360 do not match bare `:::` | L599: `curTrimmed.startsWith(':::')` breaks before `i++` |

*(Note: Binary search over `domain-2.md` converged in 11 steps (`1..1849` → `1015..1015`) directly onto line 1015.)*

---

## 8. Relevant Recent Changes

1. **At `HEAD` (`fe0d1322 READING`):**
   - Topic `2.2.7` (`topic-2-2-drp-sites`) rendered the Ransomware case study heading as raw HTML inside `<section class="re-example">`:
     ```html
     <section class="re-example">
     <h4>กรณีศึกษา: กู้คืนหลัง Ransomware เมื่อชุดสำรองวันอังคารเสียหาย</h4>
     ```
   - `domain-2.md` at `HEAD` contained `0` lines starting with `#####` and parsed in `18.64 ms`.
2. **In Current Working Tree (Concurrent Objective 2.2 Editing):**
   - `content/isc2-cc-2026/reading-edit/domain-2.md` (`+986/-...` lines): Objective 2.2 topics `2.2.1–2.2.8` were expanded with new inline SVGs, tables, interactive simulator mount placeholders, and restructured subheadings. At line `1015`, the case study heading was changed from HTML `<h4>` to Markdown `#####`.
   - `js/ui/screen-reading-edit.js` (`+261` lines) & `css/reading-edit.css` (`+235` lines): Added `mountInteractiveWidgets()` for 3 Domain 2 simulators (`recovery-metrics-sim`, `backup-strategy-sim`, `failover-state-sim`). **Confirmed NOT involved in the freeze** (the freeze happens in `loadDomainReadingEdit` before `renderArticleContent` or `mountInteractiveWidgets` ever executes, and all 3 simulators mount and work cleanly once line 1015 does not stall the parser).
   - **Historical Precedent in `js/core/markdown-parser.js`:** Commit `fe0d1322` previously fixed an identical loop-stall bug for HTML tags with inline event handlers (`// Safe structural HTML & SVG tags (reject inline event handlers; never stall loop)` at line `375`, tested in `tools/reading-edit-loader.test.mjs:33`), but fixed only that one branch rather than adding a loop-progress invariant or aligning all block matchers with paragraph guards.

---

## 9. Explanation of Why the Freeze Occurs

Step-by-step execution trace when a user opens **any** Domain 2 URL or sidebar link:

1. `screen-reading-edit.js` renders the shell with placeholder text `"Loading Domain 2 reading notes..."` (`renderArticleContent`, lines `576–585`) and invokes `loadDomainReading(2)` (`loadDomainReadingEdit(2)`).
2. `reading-edit-loader.js:34` fetches `content/isc2-cc-2026/reading-edit/domain-2.md` (`200 OK`, `310,933` bytes) and imports `domain-2.js`.
3. `reading-edit-loader.js:40` synchronously invokes `parseMarkdown(rawMarkdown)` on the main thread.
4. `parseMarkdown()` parses lines `0..1013` normally (`~10 ms`), producing `809` HTML blocks in `result`.
5. At `i = 1014` (file line `1015`), `line` and `trimmed` equal:
   `"##### กรณีศึกษา: กู้คืนหลัง Ransomware เมื่อสื่อสำรองวันอังคารเสีย (CRC Read Error)"`.
6. Every block branch from line `292` through line `586` evaluates `false`:
   - Line `439`: `line.match(/^(#{1,4})\s+(.+)$/)` fails because there are **5** `#` characters.
7. Control falls through to the Regular Paragraph block (`lines 589–609`).
8. The inner `while (i < lines.length)` reads `curTrimmed = lines[1014].trim()`, immediately hits line `594`:
   ```js
   if (curTrimmed.startsWith('#')) break;
   ```
   and exits the inner loop **without running `i++`**.
9. Line `607`: `if (paraLines.length > 0)` is `false`.
10. Control returns to the outer `while (i < lines.length)` at line `287` with `i` still equal to `1014`.
11. Steps 5–10 repeat infinitely on the browser main thread. Because the call stack never yields to the event loop, the promise returned by `loadDomainReadingEdit(2)` never settles, the loading placeholder is never replaced, input/scroll/back-button events queue indefinitely, and Chrome eventually flags the tab as unresponsive.

---

## 10. Explanation of Why Previous Tests Missed It

1. **Timing of Objective 2.2 Chrome Captures:** Artifact timestamps in `artifacts/reading-edit/domain-2/obj-2-2/after/` show that `after-2-2-1-*` through `after-2-2-6-*` were captured between `13:37:20` and `13:44:45` on `2026-12-05`. No `after-2-2-7-*` or `after-2-2-8-*` captures exist — indicating the `#####` heading in Topic `2.2.7` was authored **after** the `2.2.1–2.2.6` browser pass and before any `2.2.7` browser verification ran.
2. **Historical Content Never Used `#####`:** A repository-wide scan of all 10 Markdown files (`content/isc2-cc-2026/reading/domain-{1..5}.md` and `content/isc2-cc-2026/reading-edit/domain-{1..5}.md`) confirms **Line 1015 of `reading-edit/domain-2.md` is the ONLY occurrence** of any of the loop-trapping patterns (`#{5,}`, indented/spaceless `#`, unterminated `|`, or unknown `:::`) in the entire codebase.
3. **Narrow Unit-Test Coverage:** `tools/reading-edit-loader.test.mjs` only tested `H1–H4`, clean `<details>`, and `on*=` handler escaping (the previous loop-stall fix). It had no fuzz/adversarial/edge-case parser tests covering `H5`/`H6`, `#hashtag`, malformed table rows, unknown `:::` directives, or indented headings, nor a bounded-timeout check on all 5 domains.
4. **Objective 1.3 Regression Workaround:** When Agent 01 ran `tools/verify-reading-edit-browser.mjs` during Objective 1.3 verification, the hang **was** encountered on Domain 2, but Agent 01 isolated Objective 1.3 verification using `HEAD`'s `domain-2.md` in a temporary copy (documented in `objective-1-3-transformation.md:44`), leaving the working-tree blocker unresolved until this P0 investigation.

---

## 11. Cross-Domain Impact Assessment

- **Immediate Risk to Domains 1, 3, 4, 5 (Reading Note Edit):** Currently **0 active triggers** in `domain-1.md`, `domain-3.md`, `domain-4.md`, or `domain-5.md` (all parse in `17.8–25.0 ms` and render in Chrome).
- **High Future Risk Across All 124 Topics:** As Domains 1–5 are transformed into richer educational lessons (124 topics + 4 reviews), **any** author writing a standard Markdown `#####` (`H5`) or `######` (`H6`) subheading (note that `css/reading-edit.css` and `VALID_HTML_TAG_REGEX` already support `h5`/`h6`!), an indented heading, a `#` tag/comment line (`#1`, `#define`), a Markdown table line missing a trailing `|`, or a typo in a `:::` directive (e.g., `:::scenaro` or a stray `:::`) will **silently deadlock the entire domain** in Chrome.
- **Original Reading Notes Impact:** `js/core/reading-loader.js` shares `js/core/markdown-parser.js`, so any future edit using those constructs in `content/isc2-cc-2026/reading/` would freeze Original Reading Notes too (and even hang Node test imports because `reading-loader.js` synchronously pre-parses all 5 domains at module load!).
- **Scalability Assessment (124 Topics with Rich Visuals):**
  - Parsing performance itself is **not** currently a bottleneck: Domain 1 (`308 KB`, `48` SVGs) parses in `25.0 ms`, and Domain 2 (`311 KB`, `20` SVGs, without line 1015) parses in `20.2 ms`. Even at 2× current size (`~600 KB`), synchronous parsing would be ~`40–50 ms` once per domain (cached in `reading-edit-loader.js`).
  - However, **architectural coupling** remains a secondary concern: because `loadDomainReadingEdit()` parses the full domain file before `renderObjectiveHtml()` slices out one objective, a single malformed block in any objective breaks the whole domain, and initial domain entry pays the parse cost of all objectives upfront. Fixing the parser invariant eliminates the freeze class completely without needing to sacrifice any educational richness or SVGs.

---

## 12. Proposed Minimal Fix

> **Ownership & Coordination Note:** The primary defect resides in shared infrastructure (`js/core/markdown-parser.js`), which is shared by Reading Note (Edit), Original Reading Notes, and test suites across all 5 domains. Coordinate with the shared renderer/style owner (per `authoring-workflow.md`) before landing.

### Recommended Minimal Safe Change (2 Parts — Primary Fix in Shared Parser)

1. **Fix `js/core/markdown-parser.js` (`parseMarkdown`) — Support Standard `H1–H6` AND Enforce Loop Progress Invariant:**
   - **A. Support `H1–H6` headings (and trimmed leading whitespace) at line `439`:**
     Change:
     ```js
     const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
     ```
     to:
     ```js
     const headingMatch = trimmed.match(/^(#{1,6})\s+(.+)$/);
     ```
     *(Aligns the Markdown heading matcher with `VALID_HTML_TAG_REGEX` (`h[1-6]`), `parseInline` safe tags (`h[1-6]`), `screen-reading-edit.js:734` (`h1..h6`), and `css/reading-edit.css:4205,5127` (`h5`, `h6`).)*
   - **B. Align paragraph-termination guards with exact block-start predicates AND add a mandatory forward-progress guarantee at lines `589–609`:**
     - Make the paragraph break conditions match the exact block predicates (`^(#{1,6})\s+` instead of `startsWith('#')`; `startsWith('|') && endsWith('|')` instead of `startsWith('|')`; known directive prefixes instead of generic `startsWith(':::')`), **AND**
     - Guarantee forward progress inside the paragraph loop (or outer `while` loop): if `paraLines.length === 0` at the end of an outer-loop iteration without `i` having advanced (`if (i === startIndex)`), treat `lines[i]` as a fallback paragraph (`result.push(\`<p>${parseInline(trimmed)}</p>\`); i++;`) so **`parseMarkdown()` is mathematically incapable of entering an infinite loop on ANY arbitrary string input**.
2. **Optional / Secondary Content Review in Domain 2 (Line 1015):**
   - Once `parseMarkdown()` supports `#####` (`<h5>`) cleanly, Domain 2 Line 1015 will immediately render as an `<h5>` without freezing.
   - As an editorial/visual consistency check during resumed Objective 2.2 QA, verify whether Line 1015 renders with the intended typography as `<h5>` (or if Agent 02 prefers `<h4>` / `<section class="re-example"><h4>` for heading hierarchy parity with other case studies). **Do NOT treat changing `#####` → `####` alone as the fix**, because leaving the shared parser bug unfixed leaves all 5 domains vulnerable to immediate recurrence.

---

## 13. Alternative Remediation Options

| Option | Description | Pros | Cons / Trade-offs |
| :--- | :--- | :--- | :--- |
| **Option A (Recommended): Minimal Shared Parser Hardening (`H1–H6` + Exact Guards + Progress Invariant)** | Update `js/core/markdown-parser.js` (~15–25 lines) + add comprehensive regression tests in `tools/reading-edit-loader.test.mjs`. | Eliminates **all** infinite-loop classes across all 5 domains and both readers; zero new dependencies; preserves all educational content and SVGs; `O(n)` guaranteed termination. | Requires shared-owner coordination and verification of both Reading Note (Edit) and Original Reading Notes. |
| **Option B (Content-Only Workaround — NOT Recommended Alone):** Change Line 1015 `#####` → `####` in `domain-2.md` | Avoids touching shared JS. | 1-line diff in Domain 2 only. | **Does NOT fix the underlying P0 defect.** Any future `H5`/`H6`, `#tag`, indented heading, incomplete `|` table line, or typoed `:::` directive in Domains 1–5 will freeze the browser again. |
| **Option C (Architectural Follow-Up — Defer Post-P0):** Objective-Level Parsing / Lazy Section Parsing in `reading-edit-loader.js` | Split raw Markdown by `<section ... id="obj-...">` before calling `parseMarkdown()` per objective. | Reduces per-objective parse work and isolates malformed content to one objective. | Larger refactor with edge cases (domain `.reading-lead`, cross-section anchors, review sections, caching); unnecessary to solve the P0 freeze once `parseMarkdown()` guarantees termination and parses 311 KB in ~20 ms. |
| **Option D (Not Recommended):** Replace `markdown-parser.js` with a third-party Markdown library | Introduce `marked` / `markdown-it`. | Standard CommonMark compliance. | Violates zero-new-dependency constraint; breaks custom `:::scenario`, `:::mfa-factors`, `:::risk-treatment`, `:::control-categories`, bilingual table formatting, math/currency protection, and curated HTML/SVG passthrough. |

---

## 14. Risks and Compatibility Implications

- **Zero Security Regression:** Preserving `VALID_HTML_TAG_REGEX`, `UNSAFE_EVENT_HANDLER_REGEX`, `<script|iframe|object|embed` escaping, and `parseInline()` HTML escaping keeps all XSS protections intact. Fallback consumption of unrecognized lines passes through `parseInline()`, which escapes raw HTML brackets.
- **Original Reading Notes Compatibility:** Because `js/core/reading-loader.js` uses `parseMarkdown()`, existing Original Reading Notes tests (`tools/verify-reading-notes-domain{1..5}.mjs`, `tools/verify-reading-notes-foundation.mjs`, `tools/reading-edit-loader.test.mjs`) must be re-run after the fix to guarantee zero HTML output regressions on existing `H1–H4`, tables, lists, blockquotes, math, and directives.
- **Heading Typography (`h5` / `h6`):** `css/reading-edit.css` already contains `h5`/`h6` rules (e.g. lines `4205`, `5127`), but standalone `<h5>` directly inside `.reading-edit-content` (not inside `.reading-structured-objective`) should be visually verified in light/dark themes in Chrome once fixed.
- **No Production Files Modified During Investigation:** Confirmed via `git status` — no source, CSS, or content file was changed by this investigation.

---

## 15. Required Regression Tests

Before closing this P0 after implementing the fix, add and pass:

1. **Unit / Parser Termination & Correctness Tests (`tools/reading-edit-loader.test.mjs`):**
   - `##### H5` and `###### H6` render valid `<h5>` and `<h6>` headings (with optional `{#id}` anchors) without hanging.
   - Indented headings (`  ## Heading`, `\t### Heading`) do not hang.
   - Non-heading `#` lines (`#`, `#hashtag`, `##note`, `####### 7 hashes`) render safely as paragraphs (no hang).
   - Leading-pipe non-table lines (`| col1 | col2`, `| orphan`) render safely without hanging.
   - Unknown or stray directives (`:::note`, `:::unknown\nx\n:::`, `:::`) do not hang.
   - All 5 Reading Note (Edit) domains (`domain-1.md`..`domain-5.md`) and all 5 Original Reading Notes domains parse within a strict time budget (e.g., `< 500 ms` per domain).
2. **Real Chrome End-to-End Verification (`tools/verify-reading-edit-browser.mjs`):**
   - Full 5-domain, 19-objective, 124-topic + 4-review navigation regression on the actual working tree (no `HEAD` substitution for Domain 2!).
   - Direct navigation, reload, Back/Forward, Light/Dark themes, and Expanded/Collapsed sidebar on Domain 2 (`obj-2-1`, `obj-2-2`, `topic-2-2-drp-sites`, `obj-2-3`, `obj-2-4`, `domain-2-review`).
   - Functional check of all 3 Domain 2 interactive simulators (`recovery-metrics-sim`, `backup-strategy-sim`, `failover-state-sim`) and zero console errors.

---

## 16. Diagnostic Artifacts

All evidence artifacts were saved following repository conventions under `artifacts/reading-edit/domain-2/freeze-investigation/`:

- [`repro-matrix.json`](../../../../artifacts/reading-edit/domain-2/freeze-investigation/repro-matrix.json) — Real-Chrome CDP reproduction results across all 11 Domain 2 navigation/theme/sidebar scenarios + 4 control domains (`1`, `3`, `4`, `5`).
- [`devtools-profile-summary.json`](../../../../artifacts/reading-edit/domain-2/freeze-investigation/devtools-profile-summary.json) — Structured DevTools summary containing CPU profile hotspots, `Debugger.paused` call stack, two-point loop variable proof (`i === 1014`, `resultLength === 809`), heap usage, `Performance.getMetrics`, and network log.
- [`domain-2-freeze.cpuprofile`](../../../../artifacts/reading-edit/domain-2/freeze-investigation/domain-2-freeze.cpuprofile) — Raw Chrome V8 CPU profile loadable directly in Chrome DevTools Performance / JavaScript Profiler (`2,607 / 3,028` samples in `parseMarkdown`).
- [`domain-2-freeze-trace.json`](../../../../artifacts/reading-edit/domain-2/freeze-investigation/domain-2-freeze-trace.json) — Raw Chrome DevTools Performance trace (`11,689` events).
- [`frozen-loading-state.png`](../../../../artifacts/reading-edit/domain-2/freeze-investigation/frozen-loading-state.png) — Screenshot of the live frozen Chrome renderer stuck on `"Loading Domain 2 reading notes..."`.
- [`isolation-and-traps.json`](../../../../artifacts/reading-edit/domain-2/freeze-investigation/isolation-and-traps.json) — 11-step binary-search isolation log, per-domain and per-objective parse benchmarks, parser trap probe results, and real-Chrome isolated ablation verification across all 6 Domain 2 views.

---

## 17. Remaining Uncertainties

- **None regarding the P0 freeze root cause.** The freeze is 100% reproduced, traced to exact V8 frames and loop variables in real Chrome, isolated to a single triggering line (`domain-2.md:1015`) and exact parser defect (`markdown-parser.js:439, 594`), and verified via isolated Chrome ablation to completely resolve the freeze with zero remaining hang triggers anywhere in `domain-2.md`.
- **Minor Post-Fix Editorial Verification (Non-Blocking for Root Cause):** Because Objective 2.2 authoring was paused mid-flight before Chrome visual QA of Topics `2.2.7` and `2.2.8`, visual typography, SVG label clearance, and interactive simulator accessibility/layout for Topics `2.2.7` (`topic-2-2-drp-sites`) and `2.2.8` (`topic-2-2-dr-testing`) have not yet been audited and will require standard Objective 2.2 Chrome QA once the P0 parser fix is approved and landed.
