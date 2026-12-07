# Independent re-check: five-domain targeted refinements (Reading Note Edit)

Reviewer: independent and read-only. I did not author these changes. The only file I wrote is this report.
Method: `.agents/skills/educational-content-reviewer/SKILL.md`, applying passes 1, 2, 3 and 5, plus a source-level look at the CSS.
Inputs:
- The diffs in `scratchpad/review/changes/*.diff`.
- The current files `content/isc2-cc-2026/reading-edit/domain-1..5.md`, `css/reading-edit.css` and the D5 JS files.
- The earlier reports `review-d1/2/3/5.md`.
- The sources `content/isc2-cc-2026/reading/domain-N.md` and `ISC2 Update 2026/Domain 3/domain-3-knowledge-map.md` (KNOW-D3-014/024/025), plus `ISC2 Update 2026/Domain 4/` (`Domain 4.md`, `D4 sum.md`).

Quiz check: I ran a script over every D5 `data-review-question` block. For each one it reports the key position, the option lengths, absolute-word distractors, and whether the no-JS `<details>` answer matches the keyed option. I checked D1–D3 by hand.

What I did not test: I did not take live Chrome captures, so the CSS changes were reviewed only at source level, and I did not check screen-reader speech.

## Verdict: **PASS WITH NOTES**

| | Count |
|---|---|
| P0 | 0 |
| P1 | 0 |
| P2 | 2 |
| P3 | 10 |

None of the changes introduced an academic error. Every earlier P1 that this pass targeted is resolved. The two P2s are:
- a source-coverage regression in the D4 Exam Trigger cell;
- a keyboard-access gap in the new D2 mobile diagram scroller.

Human acceptance is still required.

---

## P2

### P2-1 · D4 4.3.5 Exam Trigger cell dropped the source's exam keyword "vendor lock-in"
- **Location:** `domain-4.md` line 2881 (Hybrid vs Multi-Cloud table, Exam Trigger row). The generator line is in `tools/generate-domain-4-obj-4-3-content.mjs` around line 865.
- **Evidence:**
  - The Multi-Cloud trigger now reads: "Using two or more cloud service providers" · "Reducing dependence on a single vendor" (ลดได้บางส่วน ไม่ใช่ขจัด Lock-in).
  - The sources treat the lock-in phrase as *the* Multi-Cloud trigger:
    - `reading/domain-4.md` line 1362: "Avoid vendor lock-in"
    - line 1347: "…เพื่อป้องกัน Vendor Lock-in → ตอบ Multi-Cloud"
    - line 1473
    - `ISC2 Update 2026/Domain 4/Domain 4.md` line 311: "ใช้ AWS และ Azure ลด Vendor Lock-in → Multi-Cloud"
    - `D4 sum.md` lines 609, 621 and 789
- **Why it matters:** Qualifying the claim was correct, because multi-cloud does not remove lock-in automatically. But the exam keyword itself was removed from the trigger row. A learner who meets "to avoid vendor lock-in" in a stem no longer has the mapping in the place built for it. The phrase does still appear in the qualifying prose (lines 2876 and 2883, and review lines 3380 and 3453), so the concept is still there. Only the trigger mapping is lost. This is a source-coverage problem, not an accuracy error.
- **Fix:** Restore the phrase as a trigger and keep the qualifier. Change the generator, not the live file:
  `"Using two or more cloud service providers" · "Avoid / reduce vendor lock-in" (คำในโจทย์ชี้ Multi-Cloud; ในทางปฏิบัติลดได้บางส่วน ไม่ได้ขจัดโดยอัตโนมัติ)`

### P2-2 · The D2 phone diagram scroller is not keyboard-focusable
- **Location:** `css/reading-edit.css`, the new `@media (max-width: 680px)` block (around lines 5982–5992). It applies to the 38 `figure.re-figure > svg` diagrams in `domain-2.md`.
- **Evidence:** The rule makes the `<figure>` `overflow-x:auto` and sets the SVG to `min-width:640px`. The figures have no `tabindex`, no `role="region"` and no `aria-label`. `domain-2.md` has only 9 `tabindex` attributes, none of them on these figures.
- **Why it matters:** The 200% reflow test on a 1280px desktop gives a 640px viewport, so this rule fires for desktop keyboard users as well as phones. In browsers that do not make scrollers focusable automatically (Safari, and Chrome before 130), keyboard users cannot reach the clipped right side of the diagram. The skill's pass 4 requires keyboard focusability on scrollable regions. The same change is done correctly in D5: the new `.reading-table-wrapper` divs at `domain-5.md` lines 1118 and 1128 use `role="region" tabindex="0" aria-label`.
- **Fix (either option):**
  - Add `tabindex="0"` to the scrolling container, through markup or through the D2 mount script, only when it overflows. The SVG's `role="img"` already gives it a name.
  - Or wrap each SVG in a `div` with `role="region" tabindex="0" aria-label="…"`.

  Then confirm in Chrome at 390px and at 1280px/200% that the diagram scrolls horizontally and does not also scroll the page.

---

## P3

1. **`domain-1.md` line 2203, water-disclosure explanation.** It still says "การปกปิด **ทำลาย** หรือเผยแพร่…", but no option destroys anything any more. Option ids `destroy`/`after-hours` now label the "journalist" and "email first" options. Fix: replace "ทำลาย" with "รอไว้ก่อน/แจ้งสื่อเอง", and optionally rename the ids.
2. **`domain-1.md` lines 300–305, MFA check.** The quiz/question ids (`mfa-pin`, `pin-and-password`) and the option id `possession` no longer describe the content. The explanation does not name the Security Question. Fix: add "คำถามลับก็เป็นสิ่งที่รู้ (Knowledge) เช่นเดียวกับ Password" to the explanation.
3. **`domain-1.md` line 2344, Q6 Thai stem.** It still contains "ที่มีอำนาจ**จึง**ลงนาม". This was earlier P3-8 and was not targeted. Remove "จึง".
4. **`domain-1.md` line 1974, Preamble.** "requires" now matches the course source (`reading/domain-1.md` line 1193). Before rollout, the owner should still compare it with isc2.org/Ethics, because the earlier reviewer recalled "…and to each other, requires".
5. **`domain-2.md` line 3226, syn-4.** The new distractor "KPI and ISO/IEC 27002" uses ISO/IEC 27002, which appears nowhere else in the D2 lesson. It is taught only in the explanation. This is acceptable, but a novice cannot rule it out from what the lesson teaches. Alternative: "KPI and NIST CSF 2.0".
6. **`domain-2.md` syn-2/3/4 option ids.** `punitive-failover`, `sms-otp-kpi`, `password-masking-kri`, `single-factor-mttd` and `report-vishing` no longer match their option text. They are not shown to learners and are only maintenance noise. The syn-3 stem still defines the answer ("cryptographically bind login responses to the legitimate website domain"). That wording is older and was not touched in this pass.
7. **`domain-2.md` line 604, BIA heading.** The heading "(5 ด้าน โดยจัด Legal และ Regulatory ไว้ในกลุ่มเดียวกัน)" resolves the count mismatch, but it is long for an `h4`. Consider moving the parenthetical into a lead sentence.
8. **`domain-4.md` line 2881, Primary Goal cell, and line 2883.** "อาจลดการพึ่งพา…ได้บางส่วน (ไม่ได้**ลด**หรือขจัด Vendor Lock-in โดยอัตโนมัติ)" says "may reduce dependence" and "does not reduce lock-in" side by side. Simplify to "ไม่ได้ขจัด Vendor Lock-in โดยอัตโนมัติ". Also, the 4.3 `d4-table` wrappers emitted by `generate-domain-4-obj-4-3-content.mjs` lack the `role="region" tabindex="0"` that `kit.mjs rawTable` emits. This was there before this pass.
9. **D5 keyed option is still the longest by more than 10 characters** in d5-san-ce-role (`domain-5.md` line 414: 111 vs ≤97) and d54-q9 (line 2406: 115 vs ≤97). In both, the other options are now plausible and the keys are spread across A–D, so this is mild. Trim "and every key copy is sanitized and verified" to "and all key copies are sanitized". Trim d54-q9's key to "…a temporary exception need not change the baseline".
10. **Heading scale and density.**
    - `#obj-4-2 > h4.reading-concept-group-title` and `#domain-4-review > h4` are now 16px/600, the same size as body text (`--re-body-size`). The hierarchy rests on weight alone. Check in Chrome that they still read as headings, or use 17px.
    - The merged D5 takeaway "Baseline · Drift · Configuration vs. Change" (`domain-5.md`, `<ol data-d5-takeaways>`) is now a dense two-concept item. This is acceptable to keep the count at 10.

---

## Change-by-change verification (no defect found)

- **D1 Standard specimen and quiz.**
  - Line 1131: "FIDO2 Security Key หรือแอป Authenticator ที่องค์กรอนุมัติ · ห้ามใช้ SMS OTP".
  - Stem at line 1180.
  - The Directive example (line 1576) now separates policy, standard and procedure.

  Standard is now the only defensible key. The explanation contrasts it with Policy, and the `<details>` answer matches the key.
- **D1 GDPR Art. 3.** The bullets for 3(1), 3(2)(a) and 3(2)(b) are accurate. Art. 3(3) was dropped. That is acceptable, because `reading/domain-1.md` line 853 covers only establishment, offering and monitoring.
- **D1 hr-authority and water-disclosure.**
  - The distractors are now realistic misconceptions: "read-only is in scope", "manager request = business need", "email request creates a record", "public full-detail disclosure", "comply and raise at audit" and "anonymous journalist".
  - Key lengths are comparable to the distractors.
  - The keys are still uniquely defensible under Canon 2/3 and authorization reasoning.
  - The explanations rule out the new distractors.
  - Thai and English option pairs match.
- **D1 final review Q4/Q5.** The `<details>` now shows the full keyed option. Each explanation rules out the same-concept sibling: "no prior fix exists" for Q4 and "the patch fixes the weakness directly, not an interim safeguard" for Q5.
- **D1 MFA check.** "Password + Security Question" is a real transfer case. The lesson places Security Questions under Knowledge at line 287, and the table above the quiz no longer gives the answer away.
- **D2 summary.**
  - The triggers now match the six taught at lines 1621–1677 (Trust, Fear, Urgency, Authority, Greed, Helpfulness).
  - The four metric characteristics match lines 2242–2273.
  - MTTR = Mean Time to Respond, with a caveat about the end point and other expansions. This matches lines 2200, 2304 and 2306.
- **D2 report.** "Patch Compliance 91% จาก 100 เครื่อง" matches the 100-server scope at line 2208 and the grid at line 2238. MFA Adoption is now stated as all accounts at 97%, with the 3 privileged accounts reported separately, which matches the definition at line 2574. The Maintenance Window gap is attributed to Patch Compliance only.
- **D2 other fixes.** The Tailgating role order is fixed. The authoring note "ทั้ง 6 ข้อ" is removed.
- **D2 stems s07, s08, s10 and s11.** The stems are now neutral ("Which type…does this scenario describe?", "How should the team classify…", "Which tool BEST meets this need?"). The keys are still uniquely correct from the scenario evidence, and the Thai stems match.
- **D2 syn-2, syn-3 and syn-4.**
  - Absolute-word distractors are gone. The key is no longer the longest; in syn-2 it is the shortest.
  - Distractors such as "Security Awareness Training and DR Failover" and "TOTP / Push / Passphrase" are plausible.
  - The explanations rule out each distractor.
  - Positions are D, A and C. I found no length cue and no position cue.
- **D3 supplementary callouts.**
  - The callout after the 3.1.5 warning block faithfully covers KNOW-D3-014: owner, purpose, least privilege, review, revoking credentials, tokens and keys, workload-appropriate authentication rather than an unattended human MFA prompt, and a bot not approving its own request.
  - The callout after AuthN vs AuthZ, before 3.1.8, faithfully covers KNOW-D3-024/025: different factor types, Password+PIN counts as one type, MFA ≠ AuthZ, impossible travel is a signal to investigate and not proof (VPN caveat), the policy responses, and risk analytics is not an MFA factor.
  - Both callouts are labelled "ส่วนเสริม" and use `role="note"`.
- **D3 ABAC paragraph (line 1473).** It now correctly says RBAC can also deny request 2 (delete), and that only requests 3–5 (time, device, encryption) show what ABAC adds.
- **D3 DAC paragraph (line 1125).** It adds the DAC-specific weakness: a Trojan can use the owner's discretion to change ACLs or re-share files, and MAC prevents this because users cannot change labels.
- **D3 Review scenarios S03–S10.** The neutral stems can be answered from each scenario's evidence list, and the answers are unchanged. S05 (PoLP) is still the best answer over Need-to-Know, because the scenario restricts system privileges (firewall, Domain Admin) as well as data.
- **D4 multi-cloud bullet and table.** The bullet (line 2876), the Primary Goal cell, the note at line 2883 and the review explanation at line 3380 are now consistently qualified. The live slice matches the generator diff.
- **D4 table wrapping.** `kit.mjs` now always emits `overflow-wrap:break-word`, and `domain-4.md` contains 0 instances of `overflow-wrap:anywhere`.
- **D5 positions and quality.**
  - 5.1 keys are C A D C B D A C B. The earlier run of 8 out of 9 on B is gone.
  - The 5.2 B-C-D-A cycle is broken: C A B D C A B A D B D C.
  - 5.3 keys are B C A C D A B A B C A, and 5.4 keys are A D B C A D B D A.
  - All 47 `<details>` answers match their keyed option text.
  - The only letter references inside explanations ((A)/(D)/(C) in d53-q1) still point to the right options.
  - The distractors are now real misconceptions, for example per-user SHA-256 salt, a site-wide bcrypt salt, a VLAN-only approach, "close the vuln after rollback" and "accept until vendor patch".
  - The remaining absolute words appear only where the misconception itself is absolute, such as the vendor claim in d5-hw-nuance.
- **D5 5.5.2.** The new paragraph and table cells state "Identify vs. Validate Exploitability". VA works without exploiting. A pentest exploits and may chain weaknesses under RoE, and carries higher operational risk. This matches `reading/domain-5.md` and the line 757/961 triggers in `Domain 5.md`.
- **D5 smaller fixes.**
  - The classification text alternative now matches the SVG and table tiers.
  - The Tailgating row adds Mantrap (Access Control Vestibule), Guard and awareness training.
  - The takeaways now include 5.1, with Hash, Encryption and Signature roles stated correctly.
  - The lifecycle data now reads "Maintain & Monitor (ทำคู่ขนาน…)".
  - The SOC P3 example (Low urgency / High impact) is now a severe vulnerability on a core system with no observed exploitation, which fits both axes.
- **CSS.**
  - The intro-label icon now uses `align-items:flex-start` plus a `1lh`-based margin. `1lh` is ignored without harm in older engines.
  - The table-cell rule `word-break:normal; overflow-wrap:break-word` is consistent with `kit.mjs`.
  - The heading reductions are 4.2 h3 18 / h4 16, D4 review h3 18 / h4 16, and 5.5 team h4 18. No specificity conflicts are visible at source level. They still need a Chrome check (see P3-10).

---

## Earlier finding → status

| Earlier finding | Status |
|---|---|
| D1 P1-1 Standard vs Policy check has two defensible answers | **Resolved** |
| D1 P2-1 Preamble "require" | **Resolved** (matches source; official-site check optional, P3-4) |
| D1 P2-2 GDPR Art. 3 run-on | **Resolved** |
| D1 P2-3 Final review Q4/Q5 sibling options and details answer | **Resolved** |
| D1 P2-4 Ethics checks: longest-key bias and absurd distractors | **Resolved** (one stale word in the explanation, P3-1) |
| D1 P2-5 MFA check defeated by the table | **Resolved** |
| D1 P2-6 Directive example vs Standard | **Resolved** |
| D1 P3-1 "ต้นฉบับยก MD5…" meta-reference | **Resolved** |
| D1 P3-8 "จึง" in the Q6 Thai stem | Not resolved (not targeted, P3-3) |
| D2 P1-1 Summary triggers | **Resolved** |
| D2 P1-2 Summary metric characteristics | **Resolved** |
| D2 P1-3 Summary MTTR meaning | **Resolved** |
| D2 P2-1 Authoring note "ทั้ง 6 ข้อ" | **Resolved** |
| D2 P2-2 BIA "5 areas" shown as 4 rows | **Resolved** (heading-length polish, P3-7) |
| D2 P2-3 Tailgating role reversed | **Resolved** |
| D2 P2-4 "3 accounts = 97%" | **Resolved** |
| D2 P2-5 Patch metrics merged | **Resolved** |
| D2 P2-6 s07/s08/s10/s11 stems give away the answer | **Resolved** |
| D2 P2-7 syn-2/3/4 weak distractors and longest-key bias | **Resolved** (ISO 27002 scope note, P3-5) |
| D2 visual: diagram labels about 5px on phones | **Partially**: legible via the scroller, but the scroller is not keyboard-focusable (P2-2) |
| D3 P1-1 Missing AI / non-human identity and login-monitoring content | **Resolved** |
| D3 P2-1 ABAC vs RBAC request 2 | **Resolved** |
| D3 P2-2 DAC Trojan weakness not DAC-specific | **Resolved** |
| D3 P2-3 Review stems restate the definition (S03–S10) | **Resolved** |
| D4 re-check: multi-cloud claimed to remove lock-in | **Resolved** in accuracy; regressed in trigger coverage (P2-1) |
| D4 re-check: 4.1 table mid-word wrapping | **Resolved** at source level (Chrome not re-run) |
| D4 re-check: heading sizes | **Resolved** at source level (P3-10 check) |
| D5 P1-1 VA vs Pentest exploitation | **Resolved** |
| D5 P1-2 Predictable key positions (5.1 B-run, 5.2 cycle) | **Resolved** |
| D5 P1-3 Absolute-word distractors and longest hedged key | **Resolved** (two mild residual length cues, P3-9) |
| D5 P2-1 Classification text alternative | **Resolved** |
| D5 P2-2 Takeaways omit 5.1 | **Resolved** |
| D5 P2-3 Lifecycle Maintain → Monitor in sequence | **Resolved** |
| D5 P2-4 Mantrap missing | **Resolved** |
| D5 P2-5 SOC matrix test-system example | **Resolved** |
| D5 P3-9 `aes-plain` option id | Resolved in effect: the id now labels the AES option |

---

## Re-check 2 (follow-up fixes)

**Verdict: PASS WITH NOTES.** No P0, P1 or P2 issues remain open. I re-checked the source only. The browser evidence is the coordinator's own CDP check; I did not repeat it.

| Item | Status | Evidence |
|---|---|---|
| P2-1: D4 Exam Trigger keyword | **Resolved** | `domain-4.md` line 2881 now reads "Avoid / reduce vendor lock-in" · "Using two or more cloud service providers" (คำในโจทย์ชี้ Multi-Cloud; ในทางปฏิบัติลดได้บางส่วน ไม่ได้ขจัดโดยอัตโนมัติ). The same text is in the generator (`generate-domain-4-obj-4-3-content.mjs` line 865). The source trigger mapping is restored and the claim is still qualified. |
| P2-2: D2 scroller keyboard access | **Resolved** | In `domain-2.md`, all 39 `figure.re-figure` elements with a direct SVG child have `tabindex="0"`. In `screen-reading-edit.js`, `tabindex="0"` is on the `data-fo-output` results (line 1023), the `data-mttd-output` results (line 1550) and three `.re-dash-chart-box` containers (lines 1733, 1740, 1755). The D2-scoped `:focus-visible` outline in CSS (around line 5994) is 2px `var(--blue)` with a 2px offset. Each figure is named by its figcaption, and its SVG keeps `role="img"` and `aria-label`. |
| D1 P3-1: water-disclosure explanation | **Resolved** | The explanation now reads "การนิ่งเฉยตามคำสั่ง หรือเผยแพร่ต่อสาธารณะหรือสื่อโดยพลการ". It no longer says "ทำลาย" and now matches the comply, public-disclosure and journalist distractors. |
| D4 Review q11 (`d4r-q11-multicloud`) | **OK** | Distractor D is now "Hybrid Cloud connecting on-premises systems with an external public cloud provider", a plausible same-category option. The four options are 73–82 characters long, so length gives nothing away. The key, A, is still the only defensible answer: the stem names three public CSPs and no on-premises system. The explanation rules out B, C and D one by one and keeps the lock-in qualifier. The Thai options match the English. |

**New P3 notes:**
- `tabindex="0"` is not conditional. Above 680px, nothing in these 44 containers scrolls, yet each is still a Tab stop. Optional fix: add `tabindex` from the D2 mount script only when `scrollWidth > clientWidth`.
- The Thai text of q11 option B says "สตาร์ทอัพคู่แข่ง" (competitors), but the English says "peer startups". Consider "สตาร์ทอัพในกลุ่มเดียวกัน".
