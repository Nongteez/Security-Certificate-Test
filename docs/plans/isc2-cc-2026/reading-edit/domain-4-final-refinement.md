# Domain 4: Final Quality Review and Targeted Refinement

- **Date:** 2026-12-07
- **Author:** Agent 01. The refinement itself was done by me; the independent review in section 6 was done by a separate read-only reviewer context that did not author any change.
- **Scope:** `content/isc2-cc-2026/reading-edit/domain-4.md`, covering `#obj-4-1` (10 topics), `#obj-4-2` (7), `#obj-4-3` (6) and `#domain-4-review`.
  - The live Review widgets are in `js/ui/components/reading-domain4-review.js`, which serves Domain 4 only.
  - 4.1 and 4.3 are generated: edits go into `tools/obj-4-1/*.mjs` and `tools/generate-domain-4-obj-4-3-content.mjs`, then spliced with `--write`. Both slices pass their `--check` parity test.
- **Evidence:** `artifacts/reading-edit/domain-4/final-refinement/`.
  - `before/` holds 22 PNGs. The source tree was re-rendered from a pre-change snapshot of `domain-4.md` and the Review JS.
  - `after/` holds 55 PNGs at 1280 light, 768 dark, 390 light and 390 dark.
  - No earlier evidence was overwritten.
- **Not committed, pushed or deployed.**

## 1. Classification summary

All 23 topics and the Review were reviewed against the takeover audit findings, the rendered pages, and the ISC2 `D4 Example.md` sources.

| Unit | KEEP | REFINE | FIX | DEFER |
|---|---|---|---|---|
| 4.1 (10 topics) | 4.1.1, 4.1.2, 4.1.3, 4.1.5, 4.1.6, 4.1.8, 4.1.10 | 4.1.7 (supplementary ports, DNS/DHCP), 4.1.9 (WPS / Rogue AP) | 4.1.4 IP table wrapping, 4.1.7 port tables, 4.1.9 WPA3 card and Bluetooth table | 4.1.1 heading scope (D6) |
| 4.2 (7 topics) | 4.2.1–4.2.7 content and live widgets | — | Knowledge check `d42-network-arch-check` (answer pattern, length bias, q1 C, q6 run-on) | Heading scale (F-12) |
| 4.3 (6 topics) | 4.3.2, 4.3.3, 4.3.4 (both hybrid figures kept) | 4.3.1 (hypervisor / container aside), 4.3.6 (threats, data protection, DR) | Static-block labels (F-18), 4.3.5 lock-in row (F-04), synthesis FaaS distractor | — |
| Review | Distinctions, traps, cases, keyword matrix | — | Device table wrapping (P1), WPA3/SAE trap wording, kw-10, quiz q09 C | Broader distractor quality in `d4-summary-review-check` (P2) |

## 2. Takeover findings: reproduced or not

| ID | Result | Action |
|---|---|---|
| F-18: 4.3 static blocks labelled "SIMULATION" | **Reproduced** | Relabelled as PRECOMPUTED TABLE (elasticity, bursting), STATIC EVENT WALKTHROUGH (FaaS, retitled so it no longer implies a trigger control) and STATIC CASE SET (SG/NACL). Each now carries "ไม่ใช่ตัวจำลองสด". The responsibility explorer and deployment classifier got the same disclosure. |
| F-04: lock-in claim unqualified | **Reproduced** in the 4.3.5 "Primary Goal" row (the note below the table was already qualified) | Row now reads "reduces reliance on one provider; reduces, does not eliminate, lock-in". Review keyword kw-10 changed from "Avoid" to "Reduce vendor lock-in". |
| F-05: on-premises treated as private cloud | **Not reproduced** | 4.3.4 already states that on-premises is not automatically a private cloud, and the 4.3.5 example locating a private cloud in the company's data center is accurate. No change. |
| F-06: WPA3 192-bit | **Reproduced** on the WPA3 card | Card now reads "AES-CCMP · GCMP-256 เฉพาะโหมด Enterprise 192-bit". The prose was already correct. |
| F-08: duplicate hybrid figure | **Not a defect** | The 4.3.4 hybrid panel belongs to a four-panel figure with one consistent frame per deployment model; the 4.3.5 figure is the hybrid-vs-multi-cloud distinction. Removing either weakens its section. Kept. |
| F-12: H3 18px vs 20px | **Reproduced, but 4.1/4.3 are the ones that match the project.** D1, D3 and D5 all render 18px; 4.2 and the Review use a 20px scoped override. | **DEFER.** Aligning means editing the `#obj-4-2` and `#domain-4-review` rules in shared `css/reading-edit.css`. |
| F-13: 68px topic spacing | Matches D3 (44 + 24px) and 4.2 | KEEP |
| F-15: 13px captions | Matches D1, D3 and D5 | KEEP |
| F-14: intro icon centred at 390px | **Reproduced.** It is the shared `.reading-intro-label` pattern used by D3, D4 and D5. | **DEFER.** It is a shared-CSS fix (`align-items:flex-start`) for all domains. |
| F-16: service-model row alignment | Not reproduced at 1280px. The 4.3 QA matrix (96 states, down to 390px) passes. | No change |
| F-03: supplementary ISC2 items missing | **Reproduced.** Grep counts were 0 across Domain 4 for DNSSEC, DORA, CNAME, WPS, Rogue AP, NTP, LDAP, Type 1, Shadow IT, RTO and RPO. | Added as labelled "ส่วนเสริม" content (section 3) |

## 3. Changes, with reasons

Each row gives the problem, the change, and how the change was verified.

### Academic and source completeness

1. **4.1.7 ports.**
   - Problem: the ISC2 §2.11 table rows were missing.
   - Change: added NTP UDP 123, LDAP TCP/UDP 389, LDAPS TCP 636 and Kerberos TCP/UDP 88, each marked "(เสริม)".
   - Verified by the independent reviewer against D4 Example §2.11.
2. **4.1.7 aside, "DNS และ DHCP ทำงานอย่างไร".**
   - Problem: §2.12 was missing.
   - Change: added DNS record types (as a list), DNS poisoning, DNSSEC (integrity and origin, not confidentiality), DHCP DORA (as an ordered list), rogue DHCP and DHCP snooping.
3. **4.1.9 aside, "WPS และ Rogue AP".**
   - Problem: §2.10 was missing.
   - Change: added the WPS PIN weakness with "disable when not needed", and Rogue AP contrasted with Evil Twin.
4. **4.3.1 aside, hypervisors and containers.**
   - Problem: §4.2 was missing.
   - Change: added Type 1 vs Type 2 hypervisors and the containers' shared kernel.
5. **4.3.6 additions.**
   - Problem: §4.6–4.8 were missing.
   - Change: added an eight-row card table pairing each cloud threat with the control that answers it (the eight threats match §4.7 one to one). Added a data-protection aside covering encryption, key management with KMS/HSM, classification, masking and tokenization (not encryption), private endpoints, and audit logs. Added a three-paragraph availability/DR aside covering Region, AZ, failover, RTO/RPO, restore testing, and "backup is not HA".
6. **WPA3 / SAE.**
   - Problem: Review exam trap 12 said SAE replaces the 4-way handshake. In fact SAE replaces PSK authentication, and the 4-way handshake still follows it.
   - Change: corrected the wording.

### Label honesty and interactives

The F-18 relabelling is described in section 2.

- No live widget was added or converted.
- The 4.2 and Review live widgets were exercised by the dist browser harness and, for the 4.2 quiz, by an automated click-through.

### Knowledge checks

7. **`d42-network-arch-check`.**
   - Problems:
     - The key cycled B C A D B C A D B C.
     - The correct option was the longest in 10 of 10 questions.
     - The correct option was usually the only hedged one.
   - Changes:
     - Reordered the options to give the key B D A C A B D C A B. Option ids still travel with their text, so stored answers keep their meaning.
     - Replaced eight weak distractors with near-miss options: q1 C, q2 B, q3 C, q4 B, q5 D, q6 B, q7 B, q10 D.
     - Remapped every letter reference in the explanations, and added one sentence per changed question saying why the new option is wrong.
   - Verification:
     - A live click-through of all 10 questions returned "Correct" with the matching explanation letter each time.
     - The independent reviewer confirmed there is one defensible answer per question.
8. **`d4-43s-faas`.** Lengthened the short distractor; it is still clearly wrong.
9. **Review `d4r-q09-hybrid`.**
   - Problem: option C, "Single-tenant Public Cloud", was self-contradictory.
   - Change: replaced it with the near-miss "Private Cloud". The explanation now says why that option is only half the picture.

### Visual and responsive

10. **4.1.7 port tables (7) and the 4.1.9 Bluetooth threat table.**
    - Problem: at 390px they split words letter by letter ("Tr/an/sp/or/t", "Blu/eja/cki/ng"). The cause was `overflow-wrap:anywhere` collapsing min-content.
    - Change: a new `@@keepwords` table mode in the 4.1 kit, used only on these tables. Every other table is byte-identical.
    - Result: 0px overflow at 390px.
11. **4.1.4 private-range table.**
    - Problem: CIDR addresses broke mid-number.
    - Change: applied `@@keepwords`. Addresses stay whole.
    - Remaining: the table scrolls 5px inside its focusable scroll region at 390px.
12. **Review device comparison table.**
    - Problem (P1 from the reviewer): letters split at 390–640px. The causes were the inherited shared `word-break: break-word` and the lack of a minimum width.
    - Change: an inline `min-width:600px; word-break:normal; overflow-wrap:break-word` on this one table in the Domain 4 widget module. No shared CSS changed.
    - Result: whole words, scrolling inside the existing region.
13. **New 4.3.6 threat table.**
    - Problem: as a raw table it scrolled sideways at 390px.
    - Change: switched it to the generator's grid (card) mode.
14. **Dense asides.** The DNS/DHCP and DR asides were split into paragraphs and lists, using a new `asideBlock` helper with the same visual style.

## 4. Verification results (final state)

| Check | Result |
|---|---|
| `build-production.mjs` | PASS, 259 files. One run hit an environmental OneDrive `EPERM` on rename; the rerun passed. |
| `verify-reading-edit-contract.mjs` | PASS. D4 has 28 anchors, original source hashes verified. |
| `verify-reading-edit-browser.mjs --dist --domain=4` and `--domain=5` | PASS (no browser errors, stylesheet isolation) |
| `verify-reading-navigation.mjs` | PASS, 15/15 |
| `verify-reading-persistence.mjs` | PASS, 20/20 |
| `qa-domain-4-obj-4-1.mjs` | PASS: 160 states, 20 disclosures, 11 quizzes, 8 static blocks |
| `qa-domain-4-obj-4-3.mjs` | PASS: 96 states, 19 disclosures, 7 quizzes, 6 static blocks. It caught a literal `**` in the masking example; that was fixed by showing `••••••••9999`. |
| Unit tests (`node --test tools/*.test.mjs`) | 24/25. The failure is the known pre-existing "compact multi-certification footer" test. |
| `verify-reading-notes-domain4.mjs` | Fails "Preservation Boundaries: vocabulary 619 ≠ 403". This is pre-existing: no vocabulary file was touched. |
| Generator parity (`--check`) | 4.1 and 4.3 OK |
| Quiz statistics across all 72 Domain 4 questions | No missing Thai and no missing explanation. Key positions are balanced in 4.1, 4.3 and the Review. |

Not performed:
- Screen-reader testing.
- Manual keyboard walkthroughs beyond the harness checks.
- 1440 and 1920px captures of the changed areas. The QA matrices do cover 1440 and 1920 for 4.1.

## 5. Changed files

- `content/isc2-cc-2026/reading-edit/domain-4.md`
  - The 4.1 and 4.3 slices were regenerated.
  - The 4.2 quiz and the Review quiz q09 were edited directly.
- `js/ui/components/reading-domain4-review.js` (a Domain 4–only module): device-table inline style, trap 12 wording, kw-10.
- `tools/obj-4-1/kit.mjs` (`@@keepwords`, `asideBlock`), `tools/obj-4-1/topics-4-5.mjs`, `tools/obj-4-1/topics-6-7.mjs`, `tools/obj-4-1/topics-8-10.mjs`, `tools/generate-domain-4-obj-4-3-content.mjs`. These were already untracked work from this agent.
- `artifacts/reading-edit/domain-4/obj-4-1/last-generated-slice.md` and `artifacts/reading-edit/domain-4/obj-4-3/last-generated-slice.md` (generator bookkeeping).
- New: this report, and `artifacts/reading-edit/domain-4/final-refinement/`.
- Updated: `implementation-tracker.md` (Domain 4 summary row) and `domain-4-coverage.md` (appended section).

**Protected scope.** None of the following were changed:
- `ISC2 Update 2026/` and `content/isc2-cc-2026/reading/`
- Domains 1, 2, 3 and 5
- CSS files, the parser or renderer, and the shared quiz engine
- Vocabulary and question banks
- Skills
- Agent 03's `domain-3-closeout-audit.md`

Verified with `git status`.

## 6. Independent review

The reviewer worked in a separate read-only context using `educational-content-reviewer`. Its verdict was **NEEDS REVISION**, with no P0 and one P1. It confirmed all 7 refinement items as correct.

| Reviewer finding | Resolution |
|---|---|
| P1: Review device table splits letters | Fixed (item 12) |
| P2: WPA3/SAE wording in the Review trap | Fixed (item 6) |
| P2: RPO sentence ambiguous | Fixed: "อย่างน้อยทุก 1 ชั่วโมง" |
| P2: IP addresses break in 4.1.4 | Fixed (item 11) |
| P2: missing supplementary items (Kerberos, masking/tokenization, restore testing, private endpoints, logs) | Fixed (items 1 and 5) |
| P2: easy-to-guess distractors in the 4.2 and Review quizzes | Partly fixed: 4.2 q1 C and Review q09 C. **Remaining:** 4.2 q2, q8 and q9 keep some absolute-wording distractors; Review q06, q07, q08, q11 and q12 keep off-domain distractors; the 4.2 key is still the longest option in about 6 of 10 questions, though by smaller margins. |
| P3: disclosure wording on the explorer and classifier | Fixed |
| P3: exfiltration controls missing DLP / egress filtering | Fixed |
| P3: kw-10 "Avoid" → "Reduce" | Fixed |
| P3: 4.2 q6 run-on sentence | Fixed |

The resolution pass was not re-reviewed by the independent reviewer.

## 7. Deferred, and decisions for the human owner

1. **F-12, heading scale.** Choose either 18px everywhere, which matches D1–D3 and D5 and means editing the 4.2/Review scoped rules in `css/reading-edit.css`, or 20px for all of Domain 4. Either way it needs shared-CSS authorization.
2. **F-14, intro icon alignment.** A one-line shared-CSS fix for all domains; it needs authorization.
3. **Remaining quiz distractor quality** in `d4-summary-review-check` and 4.2 (see section 6).
4. **4.1.1 "Topologies" heading scope (D6)**, the shared simulator engine (D3), and committing the 4.1/4.3 work (D2) are still open from the takeover audit.
5. **Supplementary depth.** The new [เสริม] content is deliberately brief. Confirm it is the right depth.

**Status:**
- Domain 4 Final Quality Review and Targeted Refinement: Complete
- Human Acceptance: Pending

## 8. Follow-up in the all-domains pass (2026-12-07)

The items deferred in sections 6 and 7 were taken up in [all-domains-quality-refinement.md](all-domains-quality-refinement.md); the statements above are kept as the historical record.

- F-12 heading scale: resolved — 4.2 and Domain 4 Review H3 now 18px (H4 16px), matching D1–D3 and D5.
- F-14 intro icon: resolved cross-domain (icon anchored to the first text line).
- Quiz distractors: 4.2 keys BDACABDCAB with length ratio ≤ 1.11; Review q11 off-domain distractor replaced with Hybrid Cloud. 4.2 q2/q8 keep one absolute-wording distractor each (other two plausible); Review q08 option A kept as a common misconception.
- Multi-cloud lock-in: 4.3.5 intro bullet and exam-trigger cell qualified (may reduce, does not remove lock-in), keeping the source trigger "Avoid / reduce vendor lock-in".
- Table readability: mid-word splits removed via one scoped shared rule and the 4.1 generator kit.
- Still open: 4.1.1 "Topologies" heading scope, shared simulator engine, commit authorization.
