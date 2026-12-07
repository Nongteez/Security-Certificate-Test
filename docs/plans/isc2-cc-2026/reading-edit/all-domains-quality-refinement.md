# ISC2 CC 2026 Reading Notes (Edit): All Five Domains Quality Audit and Targeted Refinement

- **Date:** 2026-12-07
- **Scope:** every objective, Knowledge Check and Summary & Review in Domains 1–5 of `#/reading-edit/domain-N`. That is 23 views: D1 1.1–1.5; D2 2.1–2.4 plus Review; D3 3.1–3.2 plus Review; D4 4.1–4.3 plus Review; D5 5.1–5.5 plus Review.
- **Method:**
  1. An automated cross-domain sweep of all 23 views at 390/768/1440 light and 390 dark (headless Chrome via CDP).
  2. A quiz audit of all 155 MCQ items parsed from source.
  3. An independent read-only educational review per domain, using `educational-content-reviewer`.
  4. Targeted fixes.
  5. A post-change sweep, before/after captures, quiz interaction runs, and regression against a pre-change baseline.
  6. A focused independent re-check (§8).
- **Constraints kept:**
  - No commit, push or deploy.
  - No change to original ISC2 sources, Learning Slides, Vocabulary, Flashcards, Standalone Quiz, question banks, progress schemas or authoring skills.
  - No renderer, quiz-engine or simulator refactor.
  - `domain-3-closeout-audit.md` (Agent 03) was not touched.

## 1. Inventory and coverage matrix

Legend:
- **KEEP**: inspected, no defect.
- **REFINE**: improved for clarity or quality.
- **FIX**: confirmed defect corrected.
- **DEFER**: logged, not changed (see §10).

| View | Topics | Quiz items / self-checks | Academic | Explanation | Quiz | Visual / responsive | Result |
|---|---:|---|---|---|---|---|---|
| D1 1.1 | 7 | 1 MCQ, self-checks | FIX (MFA check now a transfer case) | KEEP | FIX | FIX (intro icon, tables) | FIX |
| D1 1.2 | 5 | self-checks | KEEP | KEEP | — | FIX (tables) | KEEP / FIX (shared CSS) |
| D1 1.3 | 5 | 4 MCQ | FIX (Standard specimen: FIDO2/approved Authenticator, no SMS OTP; directive example ordering) | REFINE | FIX (standard stem) | KEEP | FIX |
| D1 1.4 | 3 | 6 MCQ | KEEP | REFINE (authoring-note wording) | FIX (hr-authority, water-disclosure distractors) | KEEP | FIX |
| D1 1.5 | 4 | 10 MCQ | FIX (GDPR Art. 3 split 3(1)/3(2)(a)/3(2)(b); "requires") | REFINE | FIX (final Q4/Q5 no-JS answers, sibling-option rationale) | KEEP | FIX |
| D2 2.1 | 6 | self-checks | FIX (tailgating keyword roles) | KEEP | — | FIX (diagram scroller) | FIX |
| D2 2.2 | 8 | self-checks, sims | FIX (BIA heading: Legal+Regulatory grouping) | KEEP | — | FIX (diagram + sim result SVG legibility) | FIX |
| D2 2.3 | 6 | self-checks | FIX (6 triggers: Trust, Fear, Urgency, Authority, Greed, Helpfulness) | REFINE (removed authoring note) | — | FIX (tables) | FIX |
| D2 2.4 | 8 | self-checks, dashboard | FIX (Patch Compliance denominator, MFA Adoption wording, 15-day metric ref, metric characteristics, MTTR = Mean Time to Respond with defined endpoints) | KEEP | — | FIX (dashboard/chart SVG legibility) | FIX |
| D2 Review | — | 16 MCQ + scenarios | KEEP | REFINE | FIX (neutral stems s07/s08/s10/s11; syn-2/3/4 distractors; no-JS answers synced) | FIX (system map, Meridian figure, tables) | FIX |
| D3 3.1 | 8 | self-checks | FIX (official 2026 AI-guidance gap: non-human identity lifecycle and AI-assisted login monitoring + MFA recap added as "ส่วนเสริม") | KEEP | — | FIX (intro icon) | FIX |
| D3 3.2 | 8 | self-checks, ABAC requests | FIX (DAC: malware can use owner discretion to change ACLs or re-share, MAC blocks; ABAC: request 2 also denied by RBAC, 3–5 show what ABAC adds) | REFINE | — | KEEP | FIX (re-acceptance needed, §11) |
| D3 Review | — | 12 scenarios | KEEP | KEEP | FIX (answer-leaking stems S03–S10 made neutral) | KEEP | FIX |
| D4 4.1 | 10 | 26 MCQ | KEEP | KEEP | KEEP | FIX (table word-splitting via generator kit; NAT/PAT IPs intact) | FIX |
| D4 4.2 | 7 | 10 MCQ | KEEP | KEEP | KEEP (keys BDACABDCAB, length ratio ≤ 1.11) | FIX (F-12 heading scale 20→18 / 18→16) | FIX |
| D4 4.3 | 6 | 24 MCQ | FIX (multi-cloud no longer implies it removes vendor lock-in; exam trigger keeps "Avoid / reduce vendor lock-in" with a Thai qualifier) | KEEP | KEEP | KEEP | FIX |
| D4 Review | — | 12 MCQ | KEEP | KEEP | FIX (q11 off-domain distractor "Stateless Network ACL" replaced with Hybrid Cloud, explanation names B/C/D) | FIX (heading scale, matrix tables) | FIX |
| D5 5.1 | 8 | 9 MCQ | KEEP | KEEP | FIX (rewritten; keys C A D C B D A C B, max length ratio 1.14) | KEEP | FIX |
| D5 5.2 | 9 | 12 MCQ | KEEP | KEEP | FIX (key positions rebalanced; Correlation and DLP options balanced; DLP no-JS answer synced) | FIX (two bare tables wrapped in labelled scroll regions) | FIX |
| D5 5.3 | 5 | 11 MCQ | KEEP | KEEP | FIX (q4–q7 rewritten; q6 letter-reference removed) | KEEP | FIX |
| D5 5.4 | 5 | 9 MCQ | FIX (classification labels; tailgating row adds Mantrap/Access Control Vestibule, guard, awareness) | KEEP | FIX (q1–q7, q9 rewritten; keys A D B C A D B D A) | KEEP | FIX |
| D5 5.5 | 6 | 5 MCQ | FIX (5.5.2: penetration testing exploits within authorized scope, a vulnerability assessment does not) | KEEP | KEEP | FIX (team H4 20→18 px, no longer above H3) | FIX |
| D5 Review | — | review data (JS) | FIX (asset lifecycle text; SOC priority example) | REFINE (takeaways: Sanitization + Hash/Encryption/Signature added; Baseline/Drift merged with Configuration-vs-Change, still 10) | — | KEEP | FIX |

All 155 MCQ items were audited for key position, length ratio, Thai and references (`quizall.json`). After the fixes, the items whose correct option is more than 1.25× the longest distractor are:
- `legacy-mfa`, `camera-overlap`, `insurance` (D1);
- `d4-431-ondemand` (D4);
- `d52-edr`, `d52-ioc`, `d52-pyramid`, `d55-trust` (D5).

In each of these the options are fixed term names ("Tactics, Techniques and Procedures", "Risk Transfer (Sharing)", "Both Deterrent and Detective"). The gap is intrinsic to the terminology, not a writing tell. They are classified KEEP.

## 2. Academic correction ledger

| # | Location | Before | After | Basis |
|---|---|---|---|---|
| A1 | D1 1.3 Standard specimen + quiz stem | Generic "strong MFA" | FIDO2 Security Key or approved Authenticator app, SMS OTP prohibited | A Standard must be specific and measurable (D1 source, governance documents) |
| A2 | D1 1.5 GDPR | Art. 3 as one sentence incl. 3(3) | Bullets 3(1), 3(2)(a), 3(2)(b); 3(3) dropped | GDPR Art. 3 text; 3(3) (public-international-law) is out of CC scope |
| A3 | D1 1.1 MFA check | PIN + Password (trivially same factor) | Password + Security Question transfer case | Transfer rather than recall; factor-type rule unchanged |
| A4 | D2 summary | Incomplete social-engineering triggers | Trust, Fear, Urgency, Authority, Greed, Helpfulness | D2 source 2.3 |
| A5 | D2 summary / 2.4 | Metric characteristics; MTTR expansion | Relevant / Measurable / Consistent / Meaningful to the Intended Audience; MTTR = Mean Time to Respond, define start and end points | D2 source 2.4 |
| A6 | D2 2.4 sample report | "9 servers unpatched (91%)" with no denominator; "3 privileged accounts without MFA (97%)" conflated a subset with the all-account rate | "Patch Compliance 91% of 100 servers"; MFA Adoption stated as the all-account rate, with privileged accounts as a subset | Internal consistency of the worked metrics |
| A7 | D3 3.1 | AI-guidance topics missing (flagged Missing / Required supplementation in `source-review-and-coverage-analysis.md`) | Two "ส่วนเสริม" callouts: non-human identity lifecycle (owner, purpose, least privilege, credential revocation, SoD for bots); AI-assisted login monitoring as a signal to investigate, not proof, with an MFA factor-type recap | KNOW-D3-014/-024/-025; NIST SP 800-63B-4 |
| A8 | D3 3.2.4 DAC | Trojan inherits user rights only | Adds the trojan's use of owner discretion to change ACLs or re-share; MAC prevents it | Classic DAC weakness (D3 source and standard texts) |
| A9 | D3 3.2.7 ABAC | "Requests 2–5 denied → ABAC differs from RBAC" | Request 2 (delete) RBAC can also deny; requests 3–5 (time, device, encryption) show what ABAC adds | Logical correctness of the contrast |
| A10 | D4 4.3.5 | "Multi-cloud reduces dependence (Vendor Lock-in)" unqualified; trigger "Avoiding vendor lock-in" | "May reduce single-provider dependence in part, does not remove lock-in automatically"; trigger reworded | D4 re-check P2; consistent with the 4.3 matrix and Review q11 |
| A11 | D5 5.5.2 | Pentest and VA both "may affect systems" without the exploit distinction | Pentest exploits and chains within authorized scope; VA identifies but does not exploit | D5 source 5.5 |
| A12 | D5 5.4 | Classification label set; tailgating controls | Public, Internal / Confidential, Sensitive and Regulated / Highly Sensitive; Mantrap (Access Control Vestibule), guard, awareness | D5 source 5.4 |
| A13 | D5 Review data | Asset lifecycle order | Plan → Acquire → Deploy → Maintain & Monitor (continuous) → Dispose | D5 source 5.1/5.4 |

## 3. Improvements by category

- **Explanation quality:**
  - D3 ABAC/DAC sentences (A8, A9);
  - D2 BIA heading grouping note;
  - removal of authoring notes in D1 and D2;
  - D1 directive example policy → standard → procedure.
- **Quiz quality:**
  - D1: 4 items;
  - D2 Review: 4 stems and 3 distractor sets;
  - D3 Review: 8 stems;
  - D4 Review: q11;
  - D5: 5.1 ×9, 5.2 re-keyed, 5.3 ×4, 5.4 ×8.
  - No set was regenerated wholesale and no count target was imposed.
  - Every changed no-JS `<details>` answer matches the key.
- **Semantic presentation:** D5 bare tables wrapped in `reading-table-wrapper` with `role="region"`, `tabindex="0"` and an `aria-label`.
- **Diagrams (D2):**
  - teaching diagrams, the 2.2 simulator result SVG, the 2.4 dashboard charts and the two D2 Review figures keep a 640px minimum width inside a contained horizontal scroller below 680px;
  - labels at 390px went from about 5px to their authored size.
- **Cross-domain consistency:**
  - F-12: H3 is 18px in every domain (4.2 and the D4 Review were 20px);
  - D5 5.5 team H4 no longer exceeds H3;
  - F-14: the intro-label icon is aligned to the first text line in all domains.
- **Typography / tables (shared root cause):**
  - `.reading-edit-content { overflow-wrap: anywhere }` let auto-layout table columns shrink below one word, splitting terms and IP addresses mid-token;
  - one scoped rule now sets `word-break: normal; overflow-wrap: break-word` on `td`/`th`;
  - the 4.1 generator kit uses `break-word` for raw tables.
- **Mobile:** 0 document-level horizontal overflow in all 23 views at 390/768/1440; wide tables and diagrams scroll inside their own region.
- **Interactions:** quizzes re-exercised in the browser (§6); no simulator logic changed; no static demo is described as live.

## 4. Changed-file manifest (this pass)

| File | Change |
|---|---|
| `css/reading-edit.css` | F-14 intro icon; table-cell word breaking; D2 mobile diagram scroller plus its `:focus-visible` outline; F-12 heading sizes (4.2, D4 Review); 5.5 team H4 |
| `content/isc2-cc-2026/reading-edit/domain-1.md` | A1–A3, quiz items, wording |
| `content/isc2-cc-2026/reading-edit/domain-2.md` | A4–A6, Review stems and distractors, `tabindex="0"` on 39 diagram figures |
| `content/isc2-cc-2026/reading-edit/domain-3.md` | A7–A9, Review stems (mixed line endings preserved) |
| `content/isc2-cc-2026/reading-edit/domain-4.md` | 4.1 slice regenerated (table wrapping), 4.3 slice regenerated (A10), Review q11 |
| `content/isc2-cc-2026/reading-edit/domain-5.md` | A11, A12, quizzes 5.1–5.4, table wrappers, takeaways |
| `js/ui/components/reading-domain5-review-data.js` | A13 |
| `js/ui/components/reading-soc-priority.js` | Priority example wording |
| `js/ui/screen-reading-edit.js` | `tabindex="0"` on five D2 chart containers that now scroll on phones (2.2 failover result, 2.4 MTTD result, three dashboard chart boxes). Attribute-only; no logic change |
| `tools/obj-4-1/kit.mjs` | Raw tables always `overflow-wrap:break-word` |
| `tools/generate-domain-4-obj-4-3-content.mjs` | A10 source text |
| `artifacts/reading-edit/all-domains-refinement/` | New evidence (before/, after/, data/) |
| `docs/plans/isc2-cc-2026/reading-edit/all-domains-quality-refinement.md` | This report |
| `docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md`, `domain-4-final-refinement.md`, `domain-3-coverage.md` | Surgical status notes |

`dist/` was rebuilt by `tools/build-production.mjs`; it is git-ignored. The generator parity checks are:
- 4.1: `PARITY OK` (sha256 `b7056c61…`);
- 4.3: `PARITY OK` (sha256 `f3d7efb2…`).

## 5. Protected-scope verification

`git status` shows no change under:
- `ISC2 Update 2026/`;
- `content/isc2-cc-2026/reading/`;
- `.agents/`;
- `MASTER-AUTHORING-GUIDE.md`;
- `data/`;
- `assets/questions`.

`domain-3-closeout-audit.md` carries only Agent 03's pre-existing uncommitted edit, which was present at session start. The `reading-domain4-review.js` diff predates this pass (D4 closeout). Learning Slides, Vocabulary, Flashcards, the Standalone Quiz, persistence schemas and auth were not touched.

## 6. Evidence

All evidence is under `artifacts/reading-edit/all-domains-refinement/`.
- **Captures:** `before/` was rendered from a pre-change snapshot of the working tree; `after/` from the current tree. Each folder has 13 captures plus a `manifest.json`. Captures were taken with headless Chrome (CDP device-metrics emulation, DPR 1) at 390/768/1440 widths, in light and dark.
  - Pairs: D2 2.2 normal-operations diagram; 2.4 patch-compliance chart; D2 Review Meridian figure; D2 Review distinctions table (dark); D3 intro icon; D3 NHI and AI-monitoring supplements; D4 4.1 NAT/PAT table; 4.2 heading scale; 4.3 multi-cloud lock-in; D4 Review matrix (dark); D5 5.2 correlation table; D5 5.5 team heading.
- **Sweep** (`data/base-*.json` vs `data/final-*.json`, 69 light + 23 dark view×width states):

| Metric | Baseline light | Final light | Baseline dark 390 | Final dark 390 |
|---|---:|---:|---:|---:|
| Mid-word splits | 308 | 10 | 218 | 8 |
| SVGs with labels < 9px | 45 | 3 | 43 | 1 |
| Document overflow / overflowing elements | 0 | 0 | 0 | 0 |
| Console errors | 0 | 0 | 0 | 0 |

  The remaining splits are tokens that cannot fit and must break: SHA-256 hashes, an IPv6 address, synthetic tokens, and `required` inside a code sample. The remaining small labels are 8.6–8.9px: the D4 Review network explorer, and two D5 5.1 figures at 768.
- **Quiz interaction** (`data/qrun-*.json`): D1 1.1–1.5, D2 Review, D5 5.1–5.4. The runs were 390 light, 1440 dark (alternate wrong/key picks inverted, so every question was answered both ways across the two runs), 768 light (D2 Review and 5.2), and 5.3 at both parities.
  - Results: 75 + 75 + 28 + 22 interactions, **0 FAIL**, 0 page exceptions.
  - The Thai toggle shows TH option text on every bilingual item. D1 `mfa-pin` and `document-review` are Thai-first by design (Thai stems; options are Thai or English term names with no separate TH layer).
- **Real-browser note:** all browser checks ran in Google Chrome (headless, CDP). Mobile widths are emulated device metrics, not a physical device. No screen-reader, forced-colors or zoom testing was performed in this pass.

## 7. Regression

Logs are in the session scratchpad (`alld-reg/`) and the baseline in `alld-base/`. The baseline is the pre-change snapshot with identical tool versions.

| Check | Result |
|---|---|
| `build-production.mjs` | PASS |
| `verify-reading-edit-contract.mjs` (anchors, source hashes) | PASS |
| `verify-reading-edit-browser.mjs --dist --domain=1…5` | PASS ×5 |
| `verify-reading-navigation.mjs`, `verify-reading-persistence.mjs` | PASS |
| `verify-reading-notes-domain2/3/5.mjs` | PASS |
| QA 4.1 (160 states) / QA 4.3 (96 states) | PASS / PASS |
| Generator parity 4.1 / 4.3 | PASS / PASS |
| Source = `dist/` for all 8 changed served files | equal |
| Unit (`node --test tools/*.test.mjs`) | 24/25 on both runs. The one failure is the footer test, verified pre-existing in the D4 closeout |
| Second run after the re-check fixes (build, contract, browser D1–D5, nav, persistence, D2 notes, parity, dist-equal for all 9 served files) | PASS |
| `verify-reading-notes-domain1.mjs` | FAIL, identical on baseline (count 620 vs expected 583) |
| `verify-reading-notes-domain4.mjs` | FAIL, identical on baseline (619 vs 403) |
| `verify-domain3-browser.mjs` | FAIL, identical on baseline (title-string expectation) |
| `verify-domain5-integration.mjs` | FAIL, identical on baseline (983 vs 1020) |
| `verify-reading-cross-domain-structure.mjs` | 346 pass / 45 fail, identical on baseline |

None of the failing verifiers was weakened or edited. They encode older content snapshots and fail identically before and after this pass.

## 8. Independent review

Copies of the reports are in `artifacts/reading-edit/all-domains-refinement/review/`.

- **Per-domain reviews (before the fixes).** A separate read-only context ran `educational-content-reviewer` once per domain. D1, D2, D3 and D5 were each NEEDS REVISION, with no P0. The D4 re-check from the D4 closeout PASSED with P2 notes. These findings drove sections 2 and 3.
- **Focused re-check of the implementation (`recheck-all.md`).** The verdict was **PASS WITH NOTES**: 0 P0, 0 P1, 2 P2 and 10 P3. No change introduced an academic error, and every earlier P1 these changes targeted is resolved. A script check found that all 47 D5 no-JS answers match their keys.
  - P2-1: the 4.3 exam trigger had lost the source keyword "vendor lock-in". It is restored, with the qualifier kept.
  - P2-2: the D2 phone scrollers could not be reached by keyboard. Fixed with `tabindex="0"` on the 39 figures and 5 rendered chart containers, plus a scoped `:focus-visible` outline. A CDP check at 390px confirmed that Tab lands on the figure, `:focus-visible` is true, the outline is 2px solid, and ArrowRight scrolls it from 0 to 71px.
  - Two P3s were fixed: the stale "ทำลาย" in the D1 water-disclosure explanation, and the q11 Thai "คู่แข่ง" → "อื่น… หน่วยงานกำกับเดียวกัน".
- **Re-check 2 (same reviewer, read-only, source only).** The verdict was **PASS WITH NOTES**, with no P0, P1 or P2 open. It confirmed that P2-1, P2-2, the D1 explanation and the new q11 distractor are resolved.
  - New P3: the 44 focusable containers are also Tab stops above 680px, where nothing scrolls (§9).
  - The q11 Thai P3 was fixed after Re-check 2 and was not re-reviewed.
- **Remaining P3s are logged in §10.** They are: stale option ids in D1 and D2 (internal only); the D2 syn-4 distractor citing ISO 27002; the key still being the longest option in d5-san-ce-role and d54-q9; and D4 H4 at 16px, which matches the cross-domain H4 standard.

## 9. Limitations

- The D2 diagram fix trades shrink-to-fit for a contained horizontal scroll on phones. The scrollers are keyboard-focusable and show a focus ring, but there is no visible scroll cue. The 44 `tabindex` containers are also Tab stops on wide screens where they do not scroll (reviewer P3). Making the tab stop conditional on overflow would need a script change in the shared renderer, so it was not done.
- Evidence is emulated-viewport Chrome only. There was no physical-device, assistive-technology or forced-colors pass.
- Thai editorial polish was limited to changed text.

## 10. Deferred (logged, not changed)

- **D1 P3:**
  - job-rotation phrasing;
  - mask-format example;
  - a duplicate sentence;
  - the defense-layers connector;
  - an h3 inside a compare block;
  - a duplicate `data-teaching-focus`;
  - the Q6 Thai "จึง";
  - MFA used before it is defined.
- **D2 P3:**
  - "91 (91 percent)";
  - hospital RTO sublabel;
  - s02 MTD explanation depth;
  - syn-1 MTD vs backup frequency;
  - hex fills in SVGs;
  - a heading colon;
  - no-JS fallbacks for exercises.
- **Re-check P3:**
  - stale internal option ids (D1 `destroy`, D2);
  - the D2 syn-4 distractor cites ISO 27002, which is not taught;
  - the key is still the longest option in d5-san-ce-role and d54-q9;
  - conditional tab stops (§9).
- **D3 P3:** `d3-iam-stack` SVG label position; PIV image aspect ratio (shared with the original Reading Note).
- **D4:**
  - 4.2 q2/q8 keep one absolute-wording distractor each (the other two distractors are plausible);
  - Review q08 option A "customers hold no security duties" is kept as a common misconception;
  - 4.1.1 "Topologies" heading scope;
  - the shared simulator engine.
- **D5 P3:**
  - a stray `</section>`;
  - the change-workflow arrow;
  - hybrid-encryption alt text;
  - Purview naming;
  - patch definition;
  - the DLL side-loading example;
  - STRIDE credit;
  - the phishing metric.

## 11. Human decisions

1. **Objective 3.2 was `Human accepted` (2026-12-05).** This pass changed two explanatory sentences in 3.2.4 and 3.2.7 (A8, A9). They need re-acceptance.
2. **The D3 3.1 "ส่วนเสริม" callouts (A7) add depth beyond the slides.** Confirm the depth is right.
3. **The D2 mobile diagram policy:** a contained scroller versus redrawn mobile variants.
4. **Commit authorization:** nothing has been committed, pushed or deployed.

## 12. Status

The evidence supports these statuses:

- **ISC2 CC 2026 — All Five Domains Quality Review Complete:** all 23 views, 155 MCQ items and every self-check or Summary & Review were inspected and classified (§1).
- **Targeted Refinement — Complete:** the confirmed defects are fixed and verified (§2, §3, §6, §7); the remaining P3s are logged (§10).
- **Cross-Domain Consistency — Verified:**
  - H3 is 18px in every domain;
  - the intro icon is aligned in every domain;
  - 0 document overflow across 23 views × 3 widths;
  - mid-word table splits reduced to unavoidable tokens only.
- **Independent Educational Review — Complete:** PASS WITH NOTES, 0 P0/P1/P2 open after Re-check 2.
- **Human Acceptance — Pending.** This includes re-acceptance of Objective 3.2 (§11).

Nothing has been committed, pushed or deployed.
