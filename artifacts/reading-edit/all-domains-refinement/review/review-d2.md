# Independent Review — Reading Notes (Edit), Domain 2

**File reviewed:** `content/isc2-cc-2026/reading-edit/domain-2.md` (3231 lines), plus the Domain 2 sims in `js/ui/screen-reading-edit.js` (lines 830–2000).
**Source used for comparison:** `content/isc2-cc-2026/reading/domain-2.md`
**Method:** `.agents/skills/educational-content-reviewer/SKILL.md`
**Severity scale:** P0 critical / P1 important / P2 moderate / P3 minor
**Out of scope:** visual and responsive layout.

## Disposition: NEEDS REVISION

| Severity | Count |
|---|---|
| P0 | 0 |
| P1 | 3 |
| P2 | 7 |
| P3 | 7 |

All three P1 findings are in the Domain 2 Summary (around lines 2839–2848). Each one contradicts content the lesson itself teaches. The lesson body has no academic errors that block acceptance.

## Verified correct (no action)

**Standards and definitions**
- NIST SP 800-63B-4 password lengths: at least 15 characters for single-factor, at least 8 with MFA.
- Salted adaptive hashing.
- WebAuthn RP ID scoping vs origin validation.
- Archive-bit behaviour for Full, Differential and Incremental backups.
- 3-2-1 backups and immutable backups.
- RTO ≤ MTD, and the model MTD ≥ RTO + WRT.
- Failback resynchronises Standby back to Primary before services return.
- KPI vs KRI.
- Percentage points vs percent.

**Calculations**
- 3.5 + 0.5 = 4.0 h
- MTTD (10 + 20 + 30) / 3 = 20 min
- 36:12 = 3:1
- −4/95 ≈ −4.21%
- Weekly incidents 10 + 14 + 13 + 11 = 48

**SVG scales**
- RTO/RPO timeline: 180 px for 30 min, 360 px for 60 min.
- E-commerce timeline: 80 px per hour.
- MTD bar: 478/640 px for 3 h.
- Patch grid: 91 green, 9 red.
- KPI bar at 91%; KRI line at 6/8/10/12.
- Phishing bars 18/26/39/54.

**Counts and answer keys**
- The 17 traps and 12 concept pairs match their stated counts.
- Quiz s01–s12 has balanced A–D answer positions.

**Sims** — all of the following have correct answer keys and explanations:
- recovery-metrics, backup-strategy, failover
- ATE classifier
- BEC red flags, BEC decision
- MFA factor explorer, origin-bound demo
- MTTD calculator
- measurement-quiz (q1–q6)

**Source coverage**
- Matches the source for: 8 BCP components, 5 culture bullets, 5 leadership points, 4 metric characteristics, the KPI/KRI table, the scorecard and the keyword matrix.

---

## P1 — Important

### P1-1 Summary lists the wrong psychological triggers
- **Location:** Domain 2 Summary, line 2839
- **Quote:** "Urgency, Authority, Familiarity, Scarcity, Social Proof"
- **Why it is a defect:** The lesson (lines 1621–1677) and the source teach six triggers: Trust, Fear, Urgency, Authority, Greed, Helpfulness. The summary adds three terms that were never taught (Familiarity, Scarcity, Social Proof) and drops four that were (Trust, Fear, Greed, Helpfulness). This contradicts the lesson at the point where learners consolidate.
- **Reference:** reading/domain-2.md, the social-engineering triggers section.
- **Minimal fix:** Replace with "Trust, Fear, Urgency, Authority, Greed, Helpfulness".

### P1-2 Summary lists the wrong metric characteristics
- **Location:** Domain 2 Summary, line 2848
- **Quote:** "เกี่ยวข้อง วัดได้ นำไปตัดสินใจได้ ทันเวลา และสม่ำเสมอ" (relevant, measurable, actionable, timely, consistent)
- **Why it is a defect:** The lesson (lines 2242–2273) and the source define four characteristics: Relevant, Measurable, Consistent, Meaningful to the Intended Audience. The summary adds two that were not taught (actionable, timely) and omits Meaningful.
- **Minimal fix:** Replace with the four taught characteristics: Relevant / Measurable / Consistent / Meaningful to the Intended Audience.

### P1-3 Summary gives the wrong meaning of MTTR
- **Location:** Domain 2 Summary, line 2848
- **Quote:** "MTTR … เวลาเฉลี่ยในการรับมือและกู้คืนระบบ" (mean time to respond and restore)
- **Why it is a defect:** The lesson (lines 2305–2306) defines MTTR as Mean Time to Respond, ending at a defined response event. It also warns that "Restore" is a different expansion of the acronym. The summary merges the two meanings the lesson tells learners to keep apart.
- **Minimal fix:** "MTTR (Mean Time to Respond) — ต้องระบุจุดสิ้นสุดที่นิยามไว้" (the defined end point must be stated).

---

## P2 — Moderate

### P2-1 Authoring note shown to readers, and the count conflicts
- **Location:** Obj 2.3 security-culture leadership list, line 1378
- **Quote:** "(ครอบคลุมแนวปฏิบัติทั้ง 6 ข้อจากแหล่งเนื้อหา)" ("covers all 6 practices from the source")
- **Why it is a defect:** This is internal authoring metadata exposed to learners. It also says 6, while the heading above it says "5 ประการ" (5 behaviours).
- **Minimal fix:** Delete the parenthetical.

### P2-2 BIA "5 areas" shown as 4 rows
- **Location:** Obj 2.2 BIA section. The text and SVG are at lines 572, 575 and 589; the list is at lines 604–611.
- **Quote:** "5 ด้าน" (5 areas)
- **Why it is a defect:** The text and SVG say BIA assesses 5 impact areas, but the list shows only 4 rows because Legal and Regulatory are merged into one. A learner counting the rows cannot reconcile the two.
- **Minimal fix:** Split Legal and Regulatory into separate rows, or reword to "4 กลุ่ม (5 มิติ)" (4 groups covering 5 dimensions).

### P2-3 Tailgating keyword reverses the roles
- **Location:** Obj 2.3 social-engineering keyword table, line 1814. The source has the same wording at line 527.
- **Quote:** "Following unauthorized person without awareness/consent"
- **Why it is a defect:** As written, it means following someone who is unauthorized. In tailgating, the unauthorized person follows an authorized user.
- **Minimal fix:** "Unauthorized person follows an authorized user without awareness/consent".

### P2-4 Report treats "3 accounts" and "97%" as the same figure
- **Location:** Obj 2.4 report example, line 2623. Related lines: 2113, 2286–2288 and 2574.
- **Quote:** "บัญชีสิทธิ์สูงไม่มี MFA 3 บัญชี (97% vs เป้า 100%)" (3 privileged accounts without MFA, 97% vs 100% target)
- **Why it is a defect:** 3 missing accounts equals 97% only if there are exactly 100 privileged accounts. The scorecard (line 2574) defines MFA Adoption as a share of all accounts, so the report mixes the KRI count with the KPI percentage without stating a denominator. This undermines the lesson's own point that a metric must state its scope.
- **Minimal fix:** State the denominator ("3 of 100 privileged accounts"), or present the two figures separately.

### P2-5 Two patch metrics merged in the report
- **Location:** Obj 2.4 report example, line 2635. The lesson separates the two metrics in the figcaption at line 2443.
- **Quote:** "แพตช์ให้ทัน 15 วัน" (patch within the 15-day SLA)
- **Why it is a defect:** The server Patch Compliance gap is attributed to the "patched within 15 days" SLA metric. The figcaption treats these as two distinct metrics.
- **Minimal fix:** Name only the metric the gap belongs to: Patch Compliance, or Critical patched ≤ 15 days.

### P2-6 Quiz stems give away the answer
- **Locations and quotes:**
  - s07, line 3163: "Which specific type of phishing attack targets high-profile senior executives?" The stem is the definition of whaling.
  - s08, line 3169: "this early-warning measure". This is the KRI definition.
  - s10, line 3181: "designed primarily for this Actual-versus-Target comparison". This is the scorecard definition.
  - s11, line 3187: "specifically intended to visualize current status and trends". This is the dashboard definition.
- **Why it is a defect:** Each stem repeats the defining phrase taught in the lesson, so learners can match the answer on keywords without applying the concept. That defeats the self-check, which the review skill treats as a self-check defect.
- **Minimal fix:** Describe the scenario only, then ask "Which term/tool best fits?". Remove the defining phrase.

### P2-7 Synthesis items have weak distractors and a longest-answer bias
- **syn-2, line 3214:** The "Punitive Reporting" option contradicts the stem's "without fear of punishment". The correct option is the longest and the only one with a qualifier ("validated").
- **syn-3, line 3220:** Every distractor uses "always" or "automatically", and the correct option is the longest.
- **syn-4, line 3226:** "Cybersecurity Report and Vishing" is not a plausible option.
- **Why it is a defect:** Test-wise cues let learners answer without understanding the concept.
- **Minimal fix:** Write plausible distractors of similar length, and remove the absolute words.

---

## P3 — Minor

1. **Line 2210:** the formula renders "= 91 (91 percent)". Use `91\%` so the percent sign displays.
2. **Lines 1192–1193, hospital SVG:** the sublabel under "RTO 7 days" reads "เวลาจัดหาและติดตั้ง" (procurement and installation time). Check that it matches the intended meaning of RTO.
3. **Line 3136, s02 explanation:** it does not say why MTD, the strongest distractor, is wrong. Add one clause.
4. **Line 3206, syn-1:** the wording implies MTD sets backup frequency. Line 601 correctly says RPO drives backup frequency; align syn-1 with it.
5. **Hard-coded hex fills under white text:** lines 1929, 1933, 2313, 2316, 2421 and 2469–2472. These bypass the theme variables.
6. **Line 873:** the heading "แบบจำลองวางแผนอย่างง่าย:" (simplified planning model) ends with a colon.
7. **No static fallback with JavaScript off:** these `data-re-interactive` hosts render nothing — lines 1581, 1845, 1875, 2029, 2083, 2388, 2458, 2496, 2511, 2588 and 2742. Add a short `<noscript>` or a static summary.
