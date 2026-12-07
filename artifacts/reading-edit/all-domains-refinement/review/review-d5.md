# Domain 5 Independent Read-Only Review (Reading Note Edit)

Reviewer: independent, read-only. I did not author this content and did not modify any repo file.
Scope: content/isc2-cc-2026/reading-edit/domain-5.md (all of Objectives 5.1–5.5, embedded Knowledge Checks, Domain 5 Summary & Review), js/ui/components/reading-domain5-review-data.js, reading-domain5-review.js, reading-soc-priority.js, plus spot checks of reading-ir-widgets.js and reading-asset-widgets.js.
Sources compared: content/isc2-cc-2026/reading/domain-5.md and "ISC2 Update 2026/Domain 5/Domain 5.md".
Out of scope: layout, responsive behavior and browser rendering. Those are checked separately by browser tooling.

## Severity counts
- P0: 0
- P1: 3
- P2: 5
- P3: 9

Disposition: NEEDS REVISION. No blocker was found. The P1 items cover one academic distinction and Knowledge Check quality.

## Facts I checked and found correct (no action needed)
- The avalanche example at line 693 says 123 of 256 bits change (48.05%). I recomputed it with Node crypto: 123 bits, 48.046875%. Correct.
- SNMP ports and versions match RFC 3417 and RFC 3414: polling goes to UDP 161, traps go to UDP 162 on the manager, and the v3 security levels are correct.
- The RFC 3227 order of volatility table and its caveat (lines 1838–1845) match RFC 3227 §2.1.
- NIST SP 800-61 Rev. 3 (April 2025) as a CSF 2.0 Community Profile is stated correctly.
- NIST SP 800-63B Rev. 4 password minimums are stated correctly: 15 characters for single-factor and 8 with MFA (line 2103).
- NIST SP 800-88 categories are correct: Clear, Purge and Destroy, with CE under Purge, degaussing not valid for SSD, and the split between verification and validation.
- The PCI DSS split of CHD and SAD and the rule against storing SAD after authorization are correct (lines 145–146).
- MITRE ATT&CK checked live on attack.mitre.org, content v20.1. The current Enterprise tactics include "Stealth" (TA0005) and "Defense Impairment" (TA0112), and "Defense Evasion" is no longer listed. Line 1387 is therefore accurate. Pass the Hash T1550.002 is current under Lateral Movement.
- The SOC matrix in reading-soc-priority.js gives P2 for High urgency with Medium impact, so the answer key for KC d52-priority (line 1444) is correct.
- Count of `<section` and `</section>` tags: 29 opening and 30 closing (see P3-1).

---

## P1 — Important

### P1-1 The difference between a vulnerability assessment and a penetration test loses its core point: exploitation
- Location: topic-5-5-vulnerability-assessment-pentest, lines 2445–2455 (the table and the paragraph after it).
- Evidence: the Pentest row says only "ผู้ทดสอบใช้เครื่องมือและวิจารณญาณเพื่อยืนยันสมมติฐานที่เจาะจงภายใต้การอนุญาต". The paragraph says "กิจกรรมทั้งสองมีผลต่อระบบได้". The words exploit, exploitation, chaining and Proof of Concept do not appear anywhere in 5.5.2.
- Why it is a defect: the two sources make exploitation the deciding difference. reading/domain-5.md lines 1221, 1230–1232 and 1239 say "ไม่มีการเจาะจริง (Identify only)" for a VA and "Active Exploitation", Chaining and Proof of Concept for a pentest. "ISC2 Update 2026/Domain 5/Domain 5.md" lines 757 and 961 say: "Authorized controlled attack to validate exploitability → Penetration Testing" and "Identify vs Validate Exploitability". Without this, a learner cannot answer the standard CC question that hinges on it. The lesson also blurs the lower operational risk of a VA compared with a pentest.
- Minimal fix: in the Pentest "วิธีและขอบเขต" cell, state that within the authorized scope the tester actively exploits vulnerabilities, and may chain several, to prove exploitability and impact. In the VA cell, state that a VA identifies, validates and prioritizes weaknesses without exploiting them. Keep the existing caveat that a scan can also affect systems.

### P1-2 Correct answers fall in predictable positions in the embedded Knowledge Checks
- Objective 5.1: 8 of the 9 questions use option B as the answer. These are d5-san-ssd-donate (line 408), d5-san-ce-role (414), d5-san-assurance (420), d5-sig-bare-hash (863), d5-sig-pw-hash (875), d5-hw-hsm-ca (975), d5-hw-boot (981) and d5-hw-nuance (987). The only exception is d5-sig-scope at line 869, which uses C.
- Objective 5.2: the 12 answers in d52-security-operations-review (lines 1402–1468) follow a strict repeating cycle: choice-2, choice-3, choice-4, choice-1, three times over. That is B, C, D, A ×3.
- Why it is a defect: a learner who spots the pattern can answer without knowing the content, which defeats the self-check.
- Minimal fix: reorder the options so that each check spreads its keys roughly evenly across A–D with no run or cycle. Update the `data-review-correct` values and option order together.

### P1-3 Distractors are wrong only because of absolute words, and the correct option is the longest and most hedged
- The same pattern appears in at least 15 questions. In each one the correct option is the longest and most qualified. The distractors are ruled out only by "automatically", "always", "never", "guarantee", "completely", "zero", "every", "only" or "permanently", or they are absurd:
  - d5-san-ce-role (line 417): A "automatically effective"; D "guarantees unconditionally".
  - d5-sig-scope (872): B "guarantees … completely free"; D "without needing evidence".
  - d5-hw-nuance (990): all three distractors are absolute claims ("All claims are accurate universal", "automatically replaces … in every case", "permanently traps").
  - d5-sig-pw-hash (878): option D, "Storing only the password length" (whose option id is "aes-plain"), is not a plausible choice.
  - d53-q4 (1721): A "guarantee"; B "Reconnect the compromised host to production" is absurd.
  - d53-q5 (1727): A "must finish … completely"; C "rigid … cannot overlap"; D "only".
  - d53-q6 (1931): D "Always power off every target device".
  - d53-q7 (1937): A "independently guarantees"; D "every jurisdiction will automatically reject".
  - d54-q1 (2126): A "automatically"; B "only"; D "requires every organization".
  - d54-q2 (2132): A "guarantee"; C "alone … all"; D "zero".
  - d54-q3 (2138): A "completely interchangeable"; B "identically"; C "eliminates the need".
  - d54-q4 (2144): D "always revert every difference"; C is absurd.
  - d54-q5 (2381): A "Always"; C "proves they cannot be exploited".
  - d54-q6 (2387): D "never affect compatibility".
  - d54-q7 (2393), d54-q9 (2405): the correct option is the longest; the distractors say "without documentation" or "always … exclusive".
- Why it is a defect: these questions test test-taking skill, not Domain 5 knowledge. Candidates learn to pick the longest hedged option. The skill's review criteria treat a defeated self-check as P1.
- Minimal fix: for each question, write two or three distractors that state a real misconception in neutral wording, with no absolute words and about the same length as the key. For example, d54-q2 could use "Place the host on a separate VLAN and rely on endpoint antivirus". Shorten the keys so they are not the only qualified option. The 5.2 and 5.5 checks (d52-*, d55-*) already show the right style: short, parallel options.

---

## P2 — Moderate

### P2-1 The classification figure's text alternative contradicts the figure and the table
- Location: topic-5-1-data-handling-classification, line 136 (`d5-diagram-text`), compared with the SVG tiers at lines 113–134 and the table at lines 148–153.
- Evidence: the text says "Public, Internal, Confidential และ Regulated / Highly Sensitive เป็นตัวอย่างสี่ระดับ". The figure and table show four different tiers: "Public", "Internal / Confidential", "Sensitive" and "Regulated / Highly Sensitive".
- Why it is a defect: the text names a tier that does not exist (Confidential on its own) and leaves out Sensitive. A comparison that does not correspond to the figure confuses screen-reader users and anyone reading the figure.
- Fix: change the text to "Public, Internal / Confidential, Sensitive และ Regulated / Highly Sensitive".

### P2-2 The ten pre-exam takeaways leave out Objective 5.1 entirely
- Location: domain-5-review, `<ol data-d5-takeaways>` at lines 2584–2595.
- Evidence: the ten items cover SIEM, IOC, ATT&CK, IR, Tabletop, EOL, Baseline, Config vs Change, SAST vs DAST and Social Engineering. None covers data security, sanitization, hashing or encryption.
- Why it is a defect: the summary is unbalanced. Objective 5.1 is the largest objective, and its distinctions (Clear, Purge and Destroy; hashing compared with encryption and digital signatures; data states) are high-yield exam material.
- Fix: replace or add one or two items from 5.1. Example: "Clear/Purge/Destroy เลือกตามสื่อและระดับการกู้คืน และต้อง Verify + Validate" and "Hash = Integrity, Encryption = Confidentiality, Digital Signature = Integrity + Origin (ไม่ให้ความลับ)".

### P2-3 The Asset Lifecycle process in the review shows Maintain and Monitor in sequence
- Location: reading-domain5-review-data.js line 304, `processes`: "Plan → Acquire → Deploy → Maintain → Monitor → Dispose".
- Evidence: the lesson at line 1991 says Maintain and Monitor "ดำเนินควบคู่และต่อเนื่อง … ไม่ใช่ต้องรอให้ Maintain จบก่อน". The cue at review-data line 157 writes "Maintain / Monitor (ทำคู่ขนาน…)".
- Why it is a defect: it contradicts the lesson's explicit caveat and the cue in the same file.
- Fix: change it to "Plan → Acquire → Deploy → Maintain ∥ Monitor (ต่อเนื่องคู่กัน) → Dispose".

### P2-4 Mantrap, a term in the source, is missing
- Location: topic-5-5-social-engineering-testing, Tailgating row at line 2514 ("ใช้ Security Portal หรือ Turnstile").
- Evidence: the ISC2 source "Domain 5.md" lines 841–843 lists "Access Cards, Mantraps, Security Guards, Visitor Badges, Awareness Training" and defines Mantrap. reading/domain-5.md line 1339 includes "Mantraps / Security Portals". The ISC2 source also lists Security Guards and Awareness Training as tailgating controls, and the lesson row omits them.
- Why it is a defect: the lesson leaves out a unique term from the source. Mantrap is a standard CC exam term.
- Fix: change the response cell to "ตรวจสิทธิ์ ใช้ Mantrap / Security Portal หรือ Turnstile เจ้าหน้าที่รักษาความปลอดภัย อบรมให้ปฏิเสธการเดินตาม และทำตามขั้นตอนผู้มาเยือน".

### P2-5 An example in the SOC priority matrix contradicts the lesson's own prioritization guidance
- Location: reading-soc-priority.js line 6, `examples[2][0]`, which is the Low urgency / High impact cell (P3): "เหตุในระบบทดสอบที่ยังรอได้".
- Evidence: the lesson at line 1288 places lab or test systems at P4–P5 because they hold no real data and have low impact. The widget puts a "test system" example in the High Business Impact column.
- Why it is a defect: the example does not fit its axis, so it teaches the impact dimension wrongly.
- Fix: use a high-impact but not urgent example, such as "ช่องโหว่บนระบบหลักที่มีมาตรการชดเชยแล้ว รอ Maintenance Window".

---

## P3 — Minor

1. A stray `</section>` at line 2598. There are 30 closing tags and 29 opening tags. Remove one.
2. The change workflow SVG (lines 2229–2231) labels its arrow "Revision Required (แก้คำขอ)" but the arrow returns to step 2 "Assess Risk", not to step 1 "Request (RFC)". Point the arrow to step 1, or relabel it as re-assessment.
3. The hybrid encryption text alternative at line 673 says Alice and Bob "ยืนยันคู่สื่อสาร" using asymmetric cryptography and that Bob "ตรวจ" the data. Neither step appears in the six-step figure. Align the wording with the figure.
4. Line 195 says "MIP (ต่อยอดจาก AIP)". The current product name is Microsoft Purview Information Protection. Add the current name.
5. The review comparison "Patch Management vs. Change Management" (review-data line 45) defines Patch Management only as "กระบวนการอัปเดตระบบ 5 ขั้นตอน", which is a step count, not a purpose. Use the lesson's wording: identify, assess, test, deploy and verify updates that fix vulnerabilities.
6. The explanation for review case 7 (review-data line 259) uses "DLL Side-Loading" as a sub-technique example. The lesson never teaches it, and its current ATT&CK ID could not be confirmed (the attack.mitre.org page for T1574.002 returned no content). Remove it or verify it.
7. 5.5.4 STRIDE: the source says STRIDE was developed by Microsoft (reading source line 1296), and the lesson drops that attribution. Add it if you want to keep the source fact.
8. 5.5.6 Social Engineering: the ISC2 source mentions measuring employee responses in a security awareness phishing exercise (Domain 5.md line 831). The lesson says this only indirectly at line 2517. Optional: one sentence on simulated phishing metrics.
9. KC d5-sig-pw-hash (line 878): option id "aes-plain" does not match the option text, which is about password length. Rename it for maintainability. This sits alongside the distractor rewrite in P1-3.
