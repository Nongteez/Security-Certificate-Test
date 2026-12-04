# Isolated Reference Demonstrations — Design Rationale & Chrome Verification

- **Author:** Agent 02 (Independent Educational Research, Content Design & QA)
- **Isolated Lab HTML:** `artifacts/reading-edit/independent-review/reference-demos.html` (100% isolated, zero production files modified, zero external runtime dependencies, uses existing local project WOFF2 fonts `Inter`, `Noto Sans Thai`, `JetBrains Mono`).
- **Scope:** Covers all **10 Representative Educational Demonstrations (Section 10)** and all **6 Focused Technical Artifact Demonstrations (Section 11)**. All synthetic examples are explicitly badged and use RFC 5737 / RFC 2606 safe documentation addresses.

---

## 1. Chrome Verification Summary (Actual Headless Chrome CDP Run)

Executed via local HTTP server + Chrome CDP (`verify-independent-review.mjs`), testing **4 viewports/states** (`1440×900` Light, `1440×900` Dark, `1024×768` Dark, and simulated 200% zoom `720×450` DPR 2 Dark):

| Metric | 1440×900 Light | 1440×900 Dark | 1024×768 Dark | Simulated 200% Zoom (720×450) | Result |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Console / Network Errors | `0 / 0` | `0 / 0` | `0 / 0` | `0 / 0` | **PASS** |
| Page Horizontal Overflow | `0px` | `0px` | `0px` | `0px` | **PASS** |
| Max Clipped Code/Log Overflow (`.artifact-pre`) | `0px` | `0px` | `0px` | `0px` | **PASS** |
| Clipped SVG `<text>` Nodes (all 3 SVGs) | `0` | `0` | `0` | `0` | **PASS** |
| Min Rendered SVG Text Height | `14–15px` | `14–15px` | `14–15px` | `12–14px` | **PASS** |
| Native `<details>` Self-Check Toggle | `open: true` | — | — | — | **PASS** |

*Note on visual polish caught during Chrome screenshot inspection:* Initial screenshots caught horizontal scrolling on `Demo 04` RFC 5424 Syslog and side-by-side `Demo 05B` HTTP Request clipping, plus sticky-header overlap on scrolled `<h2>` headings and protocol labels touching dashed zone borders in `Demo 06`. All four were fixed directly in `reference-demos.html` and re-verified visually in Chrome (`maxPreHiddenPx: 0` across all viewports).

---

## 2. Detailed Documentation of All 10 Reference Demonstrations (Section 10 & Section 11)

### Demo 01 — Dense Definition Primarily in Prose (`Due Care` vs. `Due Diligence`)
- **Screenshot:** `artifacts/reading-edit/independent-review/demo-01-02-prose-compare-light.png`
- **Learning Objective:** Distinguish **Due Care** (acting responsibly to reduce risk) from **Due Diligence** (investigating and verifying that controls are appropriate and effective) — ISC2 CC Domain 1 (`1.5.2`).
- **Semantic Roles:** Definitions + Important Distinction + Concrete Micro-Examples.
- **Most Important Information:** Acting without verifying lacks Due Diligence; verifying without acting lacks Due Care.
- **Teaching Sequence:** Define Term A with concrete actions → Contrast Term B with concrete verification activities → Close with a bidirectional symmetry sentence tying both together.
- **Selected Format:** Two crisp prose paragraphs with selective bolding on the two defined terms only (zero boxes, zero icons).
- **Why Appropriate:** Both terms are short conceptual definitions best understood in direct narrative contrast (Sweller's Expertise Reversal & Mayer's Coherence).
- **Ineffective Alternative:** Placing each 2-sentence definition inside a tall bordered card with generic shield icons and `<h4>` headings — inflating vertical scroll without adding conceptual clarity.
- **How It Improves Understanding:** Readers internalize the exact action-vs-verification contrast in ~10 seconds without visual distraction.

### Demo 02 — Comparison Between Commonly Confused Concepts (`Hashing` vs. `Encryption` vs. `Display Masking`)
- **Screenshot:** `artifacts/reading-edit/independent-review/demo-01-02-prose-compare-light.png`
- **Learning Objective:** Distinguish one-way integrity hashing, two-way confidentiality encryption, and UI display masking — Domain 1 & 2.
- **Semantic Roles:** Important Distinction + Comparison + Technical Mechanisms + Examples.
- **Most Important Information:** All three transform data visually, yet serve distinct CIA goals and cannot substitute for one another.
- **Teaching Sequence:** One-sentence framing premise → Matched 4-column semantic table (`Technique`, `Reversible?`, `Primary Goal`, `Example`).
- **Selected Format:** Keyboard-focusable (`role="region" tabindex="0"`) semantic HTML `<table>`.
- **Why Appropriate:** Three subjects evaluated across identical dimensions is the textbook use case for a matched-axis comparison table.
- **Ineffective Alternative:** Three separate narrative paragraphs or three stacked cards where each card mentions different attributes, forcing readers to mentally cross-reference reversibility and CIA goals.
- **How It Improves Understanding:** Eye scanning down column 2 (`One-way` vs `Two-way` vs `DB unchanged`) and column 3 (`Integrity` vs `Confidentiality` vs `PII exposure`) eliminates common exam confusion immediately.

### Demo 03 — Concrete Example Explaining an Abstract Principle (`Least Privilege`)
- **Screenshot:** `artifacts/reading-edit/independent-review/demo-03-example-light.png`
- **Learning Objective:** Apply the Principle of Least Privilege in an enterprise support role and recognize its security boundary — Domain 1 & 3.
- **Semantic Roles:** Synthetic Scenario + Example + Technical Mechanism (scoped permissions) + Security Consequence + Scope Limit.
- **Most Important Information:** Least Privilege limits **blast radius** upon account compromise, but *does not prevent phishing on its own*.
- **Teaching Sequence:** `Situation (Call Center duty) → Permitted Scope (orders:read_single) → Denied Scope (orders:write, customers:bulk_export) → Explicit Scope Limit`.
- **Selected Format:** Single unified `.re-example` container with explicit `Synthetic` label, scannable divider rows, and a bottom `.takeaway` scope boundary.
- **Why Appropriate:** Grounding an abstract principle in one coherent, bounded scenario shows both *how to apply it* and *where it stops working*.
- **Ineffective Alternative:** An unlabeled generic bullet ("give users minimum access") or an over-generalized story claiming Least Privilege "stops attackers from stealing credentials."
- **How It Improves Understanding:** Prevents over-generalization traps on ISC2 CC exam questions that pair Least Privilege with MFA / Defense in Depth.

### Demo 04 — Realistic Security Log (Focused Technical Artifact Demo — 4 Stages)
- **Screenshot:** `artifacts/reading-edit/independent-review/demo-04-log-4stage-light.png`
- **Learning Objective:** Read a real **RFC 5424 Syslog + Linux `sshd`** authentication failure, decode PRI/UTC/invalid-user/source-IP fields, and avoid over-claiming attribution — Domain 1 & 5.
- **Semantic Roles:** Counter-Example (Generic Card) + Raw Artifact + Technical Evidence + Bounded Interpretation + Common Misconception.
- **Most Important Information:** Authentic field order (`<38>1`, UTC ISO-8601, `sshd`, `invalid user admin`, `192.0.2.44`) AND the boundary that source IP ≠ attacker identity.
- **Teaching Sequence:** Show bad `Generic Card` anti-pattern → Show authentic soft-wrapped RFC 5424 raw log (badged `SYNTHETIC FIXTURE`) → Provide field-by-field annotated breakdown table with *"What It Proves (and Does Not Prove)"*.
- **Selected Format:** Dark monospace `.artifact-shell` with soft-wrap (`0px` desktop clipping) paired immediately above a semantic breakdown `<table>`.
- **Why Appropriate:** Directly resolves both defects audited in Pilot `1.1.5` (toy abstraction and `454px` horizontal log clipping).
- **Ineffective Alternative:** A generic rounded UI card (`Login Failed Card: User admin · IP 192.0.2.44`) or a horizontally truncated raw string hiding the `Failed password` and IP tokens.
- **How It Improves Understanding:** Students recognize real RFC 5424 structure and learn disciplined forensic inference (NTP sync checks, proxy/compromised-host caveats).

### Demo 05 — Terminal Transcript & HTTP/1.1 Authorization Artifact (Focused Technical Artifact Demos 5A & 5B)
- **Screenshot:** `artifacts/reading-edit/independent-review/demo-05-terminal-http-light.png`
- **Learning Objective:** (5A) Separate shell prompt, command, stdout, stderr, and non-zero exit code (`$?`); (5B) Distinguish authentic HTTP/1.1 `403 Forbidden` (Authorization failure) from `401 Unauthorized` (Authentication failure) — resolving Pilot `1.1.5`'s HTTP/audit gap.
- **Semantic Roles:** Raw Artifact + Technical Mechanism + Common Misconception + Interpretation.
- **Most Important Information:** (5A) `stdout` vs `stderr` + exit code `1`; (5B) Valid `Authorization: Bearer [REDACTED-VALID-TOKEN]` + `HTTP/1.1 403 Forbidden` + blank line before JSON body.
- **Teaching Sequence:** Authentic Bash transcript (`sha256sum -c` OK → `cat` Permission denied → `echo $?` = `1`) + concise interpretation → Vertical HTTP/1.1 Request followed by HTTP/1.1 403 Response + explicit `403 vs. 401` misconception note.
- **Selected Format:** Stacked dark monospace `.artifact-shell` frames with semantic token classes (`.tok-prompt`, `.tok-cmd`, `.tok-out`, `.tok-err`, `.tok-hdr`, `.tok-deny`) and zero horizontal overflow (`0px`).
- **Why Appropriate:** Vertical stacking preserves natural Request → Response reading flow and keeps long headers 100% readable inside 768px width.
- **Ineffective Alternative:** Claiming `HTTP 403 Forbidden` in a UI card without showing HTTP framing (Pilot `1.1.5`), or squeezing Request & Response into two cramped columns that truncate `HTTP/1.1` and `Bearer` tokens.
- **How It Improves Understanding:** Permanently anchors why a logged-in user gets `403` (not `401`) and how OS permission denial manifests in `stderr` and `$?`.

### Demo 06 — Network Topology with Semantic Device Symbols & Ordered Firewall Policy (Focused Technical Artifact Demos)
- **Screenshots:** `artifacts/reading-edit/independent-review/demo-06-topology-firewall-light.png` and `demo-06-topology-firewall-dark.png`
- **Learning Objective:** Understand Screened Subnet (DMZ) defense-in-depth architecture, trust zone separation, and Top-Down First-Match firewall rule evaluation — Domain 4.
- **Semantic Roles:** Technical Mechanism + Spatial Architecture + Ordered Policy Table + Security Consequence.
- **Most Important Information:** Direct Internet → Internal DB traffic is blocked by Trust Boundaries & Rule `#3` (`Default Deny`), forcing traffic through two firewalls and a DMZ Web Server (`TCP/443`, `TCP/5432`).
- **Teaching Sequence:** Zoned SVG topology with distinct device glyphs → Directly followed by the matching 3-rule ordered firewall policy table referencing the exact RFC 5737 IPs (`192.0.2.10`, `198.51.100.20`).
- **Selected Format:** Hand-authored theme-aware inline SVG (`viewBox="0 0 720 285"`, `role="img"`) using Cloud, Firewall Brick Wall, Server Rack, and DB Cylinder glyphs + dashed Trust Zones + gutter-aligned protocol labels, paired with a numbered policy table.
- **Why Appropriate:** Communicates trust boundaries, device roles, allowed flows, and blocked bypass paths simultaneously — impossible to scan as fast in prose.
- **Ineffective Alternative:** Five identical gray rectangles connected by generic arrows (`Internet -> FW1 -> Web -> FW2 -> DB`) and an unnumbered bullet list of firewall rules (hiding Top-Down First-Match ordering).
- **How It Improves Understanding:** Cross-linking exact IPs (`192.0.2.10`, `198.51.100.20`) and ports (`443`, `5432`) between diagram and rule table builds concrete network-security intuition.

### Demo 07 — Conceptual Relationship Without Implied Chronological Order (`Overlapping Controls`)
- **Screenshot:** `artifacts/reading-edit/independent-review/demo-07-orthogonal-controls-light.png`
- **Learning Objective:** Understand that a single security control holds one Category (`Physical` / `Technical`) while simultaneously performing multiple Functions (`Deterrent` + `Detective`, or `Preventive` + `Detective`) — resolving Pilot `1.4.3`'s visual gap.
- **Semantic Roles:** Relationship (2D Orthogonal) + Core Concept + Examples.
- **Most Important Information:** Category and Function are **independent orthogonal axes** with zero chronological sequence.
- **Teaching Sequence:** Axis header strip → 2×3 SVG grid highlighting `CCTV` in both `Deterrent` and `Detective` under `Physical`, and `Firewall` in both `Preventive` and `Detective` under `Technical` → Caption reinforcing zero sequence arrows.
- **Selected Format:** Inline 2D Orthogonal Matrix SVG (`viewBox="0 0 720 220"`, **zero arrows**).
- **Why Appropriate:** Spatial grid alignment conveys simultaneous multi-role membership visually without falsely implying "Step 1 Deterrent → Step 2 Preventive → Step 3 Detective."
- **Ineffective Alternative:** A numbered 3-step callout box or left-to-right arrow chain (`Deterrent -> Preventive -> Detective`), which tricks students into thinking controls fire in strict order or belong to only one box.
- **How It Improves Understanding:** One glance resolves the most frequently missed ISC2 CC Domain 1 exam question ("Is CCTV Physical, Deterrent, or Detective?").

### Demo 08 — Worked Mathematical Calculation (`SLE / ARO / ALE / Net Benefit` — Focused Math Demo)
- **Screenshot:** `artifacts/reading-edit/independent-review/demo-08-09-math-infographic-light.png`
- **Learning Objective:** Compute `SLE`, `ALE`, post-control `Residual ALE`, and `Net Annual Benefit` end-to-end, and recognize statistical/non-financial limits — resolving Pilot `1.2.2`'s fragmented boxes and terminal `>_` icon defect.
- **Semantic Roles:** Mathematical Formulas + Worked Calculation + Units + Common Misconception + Decision Qualification.
- **Most Important Information:** Consistent units (`$`, `ratio`, `/year`), continuous scenario (`AV = $200,000`, `EF: 0.40 → 0.05`, `ARO = 0.5/yr`, `Cost = $10,000/yr` → `+$25,000/yr` net benefit), and the caveat that `ARO = 0.5` is a long-run average, not a fixed 2-year timer.
- **Teaching Sequence:** Formula Strip → `1. Given Inputs & Units` → `2. SLE_before` → `3. ALE_before` → `4. Post-Control ALE_after` → `5. Net Benefit + Decision Cue` → `Assumption & Non-Financial Caveat`.
- **Selected Format:** Single unified `.re-worked` container with clean 2-column aligned grid (`140px` step label + calculation) and **zero decorative/terminal icons**.
- **Why Appropriate:** Eliminates split attention (Sweller's Worked-Example Effect) and separates formula, substitution, intermediate result, final result, and managerial interpretation cleanly.
- **Ineffective Alternative:** Pilot `1.2.2`'s split cards bearing `>_` CLI terminal icons, ECG pulse icons, Unicode `→` inside KaTeX, and a 100-word mixed-currency tip paragraph.
- **How It Improves Understanding:** Students trace every dollar from `AV` to final safeguard ROI without jumping between disconnected boxes.

### Demo 09 — Proportional Quantitative Infographic (`Before vs. After Safeguard`)
- **Screenshots:** `artifacts/reading-edit/independent-review/demo-09-infographic-light.png` and `demo-09-infographic-dark.png`
- **Learning Objective:** Visually grasp the financial magnitude of safeguard ROI (`$40k` original ALE vs. `$5k` residual ALE + `$10k` control cost = `+$25k/yr` net benefit) — Domain 1 (`1.2.2`).
- **Semantic Roles:** Quantitative Comparison + Visual Summary + Interpretation.
- **Most Important Information:** Control cost (`$10k`) + residual risk (`$5k`) occupies less than half of the original `$40k` risk exposure.
- **Teaching Sequence:** Paired directly after `Demo 08`'s worked math; 4 horizontal bars on a shared `$0`–`$40k` scale (`10px = $1,000`) with direct end value labels and concise caption.
- **Selected Format:** Theme-aware inline SVG horizontal bar chart (`viewBox="0 0 720 225"`, zero JS libraries, tested in Light & Dark themes).
- **Why Appropriate:** Proportional bar length communicates quantitative ratios instantaneously across both Light and Dark modes.
- **Ineffective Alternative:** Four equal-width KPI boxes (`$40k`, `$5k`, `$10k`, `$25k`) — equal visual size obscures the 8:1 reduction in loss expectancy.
- **How It Improves Understanding:** Reinforces `Demo 08` through dual-coding (verbal/symbolic math + accurate proportional visual magnitude).

### Demo 10 — Topic Where Additional Visual Elements Are Unnecessary (+ Native `<details>` Self-Check)
- **Screenshot:** `artifacts/reading-edit/independent-review/demo-10-prose-selfcheck-light.png`
- **Learning Objective:** Recall and apply the strict **Priority Order** of the 4 ISC2 Code of Ethics Canons when obligations conflict — Domain 1 (`1.5.3`).
- **Semantic Roles:** Core Concept + Priority List + Visual Restraint Rationale + Active-Recall Exam Self-Check.
- **Most Important Information:** The 4 Canons are ranked by **ethical precedence**, NOT sequential workflow steps; Canon 1 (Protect society) always overrides Canon 3 (Service to principals).
- **Teaching Sequence:** Short framing prose explicitly distinguishing Priority Order from Process → Numbered list of 4 Canons (English canonical wording + crisp Thai meaning) → Brief editorial rationale → Native HTML `<details class="self-check">` scenario prompt hiding the answer until clicked.
- **Selected Format:** Ordinary prose + native `<ol>` + native `<details>`/`<summary>` (zero boxes around canons, zero SVG diagrams, zero JS needed).
- **Why Appropriate:** Demonstrates disciplined **visual restraint** (Mayer's Coherence) AND demonstrates the zero-JS native HTML `<details>` pattern that fixes Pilot `1.4.3`'s defeated open-answer self-check once `js/core/markdown-parser.js` whitelists `<details>`/`<summary>`.
- **Ineffective Alternative:** Drawing 4 boxes connected by arrows `Canon 1 -> Canon 2 -> Canon 3 -> Canon 4` (misleads learners into treating ethics as a 4-step procedure) and printing the self-check answer visibly beneath the question.
- **How It Improves Understanding:** Preserves crisp legal/ethical wording with zero visual clutter and enables genuine retrieval practice via click-to-reveal.
