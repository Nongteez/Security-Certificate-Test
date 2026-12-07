# Independent Read-Only Review — Domain 1 (Security Principles), Reading Note (Edit)

Reviewer: independent (did not author the revision). Mode: read-only source inspection.
Implementation: `content/isc2-cc-2026/reading-edit/domain-1.md` (2,421 lines, read in full).
Compared against: `content/isc2-cc-2026/reading/domain-1.md`, `ISC2 Update 2026/Domain 1/*` (Script, 22-question update set; grep-level checks of Example/Surm/sum).
Widget checked: `js/ui/components/reading-review.js` (`readQuestions`): it uses `data-review-explanation` and option text; the `<details>` summary only shows when the widget does not run.

Limits: I did no browser or visual checks (those are handled separately). I did not fetch ISC2 or GDPR texts online. Claims about the official preamble wording come from memory and must be checked against isc2.org/Ethics. Prior audit reports were not used as proof.

## Overall

The academic core is accurate and covers the sources well. I checked all formulas and numbers: SLE/ALE, ARO table, net benefit −4,000, Cloud Snapshot 40,000 → 5,000 + 10,000 = +25,000, earthquake 5,000×5, THB 1,000,000×20%×0.5, and the ALE bar-chart scale (12 px per 1k). All are correct.

Several items that look unusual are actually in the sources and were handled correctly:
- Job rotation and penetration testing listed as Preventive (Script, line 263).
- The earthquake ARO=5 example and the 7-year tax-record retention (Script).
- Managerial/Operational shown under Administrative.
- The four Canons with no precedence (the source deliberately says the same).

Every source unique term, all 12 concept pairs, all 8 review scenarios and the whole cheat sheet are present. I found no P0 defects. The defects are concentrated in Knowledge Check quality and a few places where wording or quotations are not faithful.

Counts: **P0 0 · P1 1 · P2 6 · P3 9**

Disposition: **NEEDS REVISION** (because of the P1). Human acceptance remains mandatory.

---

## P1

### P1-1 · Standard-vs-Policy Knowledge Check has two defensible answers
- Location: 1.3.4 `document-review` quiz, question `standard`, line 1174.
- Evidence: the stem is "บัญชีสิทธิ์สูงต้องใช้ MFA ที่องค์กรอนุมัติ" and the keyed answer is **Standard**. Two other places treat this same statement as a policy:
  - 1.4.2 Directive example, line 1570: "นโยบายกำหนดให้เปิด MFA".
  - The Policy specimen, line 1115, is written at the same level of detail ("พนักงานต้องใช้รหัสผ่านที่รัดกุม").
- Why it is a defect: "privileged accounts must use MFA" is the textbook form of a *policy* statement. Nothing in the stem is measurable, so a learner can defend Policy. The explanation says "ข้อกำหนดเฉพาะที่ตรวจได้", but the stem has no such detail. This tests guessing, not the WHAT vs REQUIRED-SPECS distinction the lesson teaches (line 1190, and the source table at reading/domain-1.md 1.3.4).
- Minimal fix: add a measurable specification to the stem, for example "บัญชีสิทธิ์สูงต้องใช้ MFA แบบ FIDO2 หรือแอป Authenticator ที่อยู่ในรายการอนุมัติ และห้ามใช้ SMS OTP". Mirror the same specificity in the Authentication Security Standard specimen at line 1125.

---

## P2

### P2-1 · Preamble shown as a verbatim quote but the wording was altered
- Location: 1.5.3, line 1965, `<blockquote lang="en">`.
- Evidence: the lesson reads "...duty to our principals, and duty to each other, **require** that we adhere...". The source (reading/domain-1.md:1193) has "**requires**". To my recollection the official ISC2 text reads "...duty to our principals, and to each other, requires that we adhere, and be seen to adhere...".
- Why it is a defect: a blockquote presents the text as the verbatim Code. Changing it misquotes a primary document.
- Fix: copy the exact current text from isc2.org/Ethics. At minimum, restore "requires".

### P2-2 · GDPR Article 3 paragraph can be misread
- Location: 1.3.2, line 964.
- Evidence: "...สถานประกอบการ...ใน EU กฎหมายครอบคลุมแม้ประมวลผลนอก EU สำหรับผู้ควบคุมหรือผู้ประมวลผลที่ไม่มีสถานประกอบการใน EU ให้พิจารณาว่า..."
- Why it is a defect: without sentence punctuation, the Art. 3(1) clause ("covers even if processing occurs outside the EU") runs straight into the Art. 3(2) subject ("controllers without an EU establishment"). It can be parsed as "GDPR covers any non-EU controller", which is wrong. The Art. 3(3) consular/public-international-law detail adds density beyond the CC outline.
- Fix: split into two or three bullets: Art. 3(1) establishment; Art. 3(2)(a) offering goods/services; Art. 3(2)(b) monitoring behaviour. Move Art. 3(3) to the citation or drop it.

### P2-3 · Final review Q4 and Q5: two options share the keyed concept, and the explanation does not separate them
- Location: 1.5.4 `domain1-review`, `scan` (lines 2325–2328) and `patch` (lines 2331–2334).
- Evidence:
  - Q4 offers two "Due Diligence by …" options: "collecting evidence of exposure" (keyed) and "confirming a previous fix worked".
  - Q5 offers two "Due Care by …" options: "acting on the identified weakness" (keyed) and "putting an interim safeguard in place".
  - The Q4 explanation ("การค้นหาข้อเท็จจริงและประเมินเพื่อทำรายงานคือการตรวจสอบ") never says why the verification option is wrong.
  - The no-JS `<details>` answer shows only "Due Diligence" or "Due Care", which matches two options each.
- Why it is a defect: a learner who correctly identifies Due Diligence or Due Care can be marked wrong on a sub-flavour the lesson does not grade. The explanation does not match the grading.
- Fix: either replace the same-concept distractors with Due Care/Due Diligence counterparts, or add one clause to each explanation ruling out the sibling option (for Q4: "no prior fix exists in the stem"). Show the full keyed option text in the `<details>` answer.

### P2-4 · Correct-answer-longest bias and weak distractors in the ethics decision checks
- Location: 1.5.1 `ethics-authority` (line 1862) and 1.5.3 `ethics-water` (line 2194).
- Evidence:
  - The keyed answers are by far the longest and the only nuanced options: "Decline the request and use the approved authorization process if there is a legitimate need." and "Preserve the relevant evidence and urgently seek guidance through authorized security, legal, or ethics channels."
  - The distractors are absurd: "Access the record after hours, when fewer people are online", "Destroy the report and keep only an informal note", "Publish … immediately on social media".
- Why it is a defect: the answers can be found by length and absurdity cues without the Canon or authority reasoning being tested.
- Fix: write at least two plausible distractors of similar length. Examples:
  - Authority: "Open the file only after the manager confirms in writing."
  - Authority: "Ask HR to export the record to the manager."
  - Water: "Report the weakness to management only and wait for their decision."
  - Water: "Notify the regulator directly before informing internal security."

### P2-5 · MFA Knowledge Check is answered by the table directly above it
- Location: 1.1.4, lines 295–304.
- Evidence: table row 297 "Username + Password + PIN | หลักฐานประเภทเดียว | … Password และ PIN เป็น Know ทั้งคู่". The very next quiz asks "ถ้าเพิ่ม PIN อีกหนึ่งชุดจาก Password เดิม จะได้ปัจจัยเพิ่มไหม".
- Why it is a defect: this self-check is defeated (the skill lists defeated self-checks at P1; rated P2 here because the item is reinforcement only). There is no transfer.
- Fix: change the stem to a transfer case, for example "Password + SMS OTP" (Know + Have → MFA) or "Password + security question" (same factor). Alternatively, place the quiz before the verdict table.

### P2-6 · The "standard" stem conflicts with the Directive example
- This is the cross-location part of P1-1, kept separate so it is not lost if P1-1 is fixed only in the quiz.
- Location: line 1570 vs lines 1125 and 1174.
- Evidence: Directive says "นโยบายกำหนดให้เปิด MFA". The Standard specimen and the quiz use "MFA Required" as the Standard.
- Fix: in line 1570, phrase the directive example as policy-level ("นโยบายกำหนดให้ปกป้องบัญชีสิทธิ์สูง…") or as "มาตรฐานกำหนด…". Keep "MFA required with specified methods" as the Standard throughout.

---

## P3 (minor)

1. **Line 141:** authoring meta-reference leaks to learners: "ต้นฉบับยก MD5 และ SHA เป็นตัวอย่าง". Fix: say "ตัวอย่างที่พบบ่อยคือ MD5 และ SHA…".
2. **Lines 1421 and 1448:** job rotation is taught as Preventive through a weak mechanism ("ลดการผูกสิทธิ์กับคนเดิม") and also as Detective. This is source-backed, but tell learners that Detective (and Deterrent) is the usual exam reading.
3. **Line 495 vs line 479:** the Citizen ID mask format is inconsistent (`X-XXXX-XXXXX-89-0` vs `1-2345-•••••-12-3`; X glyph vs •). Use one convention.
4. **Line 334:** an English sentence is appended inside the Thai figure description ("/ Biometric matching can make errors…"). Remove the duplicate.
5. **Line 533, `d1-defense-layers`:** the single connector from the layer stack to "Protected Data" leaves at the Identity & Access row (y=190). This implies Data attaches to one layer, and "Application & Data" also sits inside the stack. Consider a bracket spanning all rows.
6. **Lines 1247 and 1251:** `<h3>` "Category · หมวดหมู่" and "Function · หน้าที่" inside `re-compare` sit at topic-heading level before 1.4.1, which may pollute the TOC or outline. Use `<h4>` or `<strong>`.
7. **Lines 1858–1859 and 2190–2191:** the same `data-teaching-focus` value (`ethics-authority-check`, `ethics-water-check`) is used on both the quiz container and the question. Duplicate audit hooks.
8. **Line 2338 (Q6 Thai stem):** "ผู้รับผิดชอบความเสี่ยงที่มีอำนาจ**จึง**ลงนาม" adds a causal "therefore" that is not in the English. It implies cost > ALE forces acceptance, which the explanation explicitly denies. Remove "จึง".
9. **Line 21:** MFA is used as an example before it is defined (1.1.4). Harmless, but a short gloss ("การยืนยันตัวตนหลายปัจจัย") would help novices.

---

## Verified as correct (no action needed)
- The CIA, AAA, MFA factor, Non-repudiation, Privacy roles (Subject/Controller/Processor), Masking/Encryption/Hashing/Tokenization, and Zero Trust vs DiD definitions match the source and authoritative usage.
- The 401 vs 403 distinction in the Authorization example is right.
- Risk matrix thresholds and cell values are internally consistent (5–11 M, 12–19 H, ≥20 C).
- All quantitative examples and units are correct. The safeguard ROI chart is drawn to true scale.
- Risk lifecycle: 4 stages plus Communicate across the cycle. This matches the source's 5-part model, and the NIST 800-39 caveat is inline.
- Inherent/Residual: the lesson correctly treats a password-only state as residual and avoids subtracting ordinal scores.
- Governance, Management and Operations arrows (direction down, reporting up), the CSF 2.0 Govern hub, the ISMS cycle, and the document pyramid with mandatory vs advisory legend are all correct.
- Control category/function separation; Passive IDS on a mirror port (not in-line); first-match firewall rule reading; compensating-control caveats; Corrective vs Recovery overlap. All are correct and source-faithful.
- Canon 1–4 English quotations are correct. Complaint procedure, peer-review and revocation statements match the ISC2 Code. The Canon/scenario mapping table is defensible.
- The Summary & Review covers all 12 source concept pairs, all 8 source scenarios (as 8 KCs) and the full keyword cheat sheet. Answer positions are well distributed (A/B/C/D all used).
