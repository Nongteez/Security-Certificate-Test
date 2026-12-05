# Objective 3.2 — Independent Review Record

- **Scope:** `obj-3-2` in `content/isc2-cc-2026/reading-edit/domain-3.md` (topics 3.2.1–3.2.8).
- **Reviewer:** a separate read-only reviewer agent loaded with `.agents/skills/educational-content-reviewer/SKILL.md`. It did not author the production content and changed no files. The author (Agent 03) only applied the fixes.
- **Human acceptance:** **not given.** This record is not a human acceptance.

## Inputs given to the reviewer

- The production slice and the original baseline `artifacts/reading-edit/domain-3/obj-3-2/before/obj-3-2-before.md`.
- Sources:
  - `ISC2 Update 2026/Domain 3/Domain 3.md`
  - `content/isc2-cc-2026/reading/domain-3.md`
  - the generated-diagram text in `js/core/diagram-generator.js` (`biometricSensitivityCurve`, `leastPrivilegeVsSod`, `accessControlModels`)
  - `domain-3-knowledge-map.md`, entries KNOW-D3-016..022
- Captures and metrics in `artifacts/reading-edit/domain-3/obj-3-2/after/`.

## Round 1 — disposition: NEEDS REVISION (minor)

| # | Sev | Topic | Finding | Remediation applied |
|---|---|---|---|---|
| 1 | P1 | 3.2.1 | "การ์ดรักษาความปลอดภัย" means security guards (D3 Example: "Locks, doors, guards"). The draft replaced it with cards and lost the source example. | Restored "ยามรักษาความปลอดภัย (Security Guards)". Kept "บัตรผ่านเข้าออก (Access Badges)" as a separate example. |
| 2 | P2 | 3.2.4 | DAC option 4 was labelled "รายการ ACL ของ User C" but showed `external.partner`. | The option-specific label now reads "รายการที่สุดาพยายามเพิ่ม". |
| 3 | P2 | 3.2.5 | The text said Need-to-Know "is" Least Privilege, which blurs the 3.2.3 separation. | Reworded: Need-to-Know complements Least Privilege but is not the same. LP limits the amount of privilege; NtK limits the data set. |
| 4 | P2 | 3.2.4 / 3.2.7 | Inline `white-space:pre` hid the `ls -l` fields and the pseudocode at 390 px. | Removed the inline override. The shared `.re-raw-log` pre-wrap now applies. |
| 5 | P2 | 3.2.2 | The ✗ arc ran A → B and could read as "A must not hand off". | The arc now ends at B's "Approval" label, and the aria-label was updated. |
| 6 | P2 | all | Icons were dense, and one glyph carried several meanings (`layers`, `sliders`, `file-text`). | Icons went from 80 to 58. Icons were removed from list rows and benefit cards. Each glyph now has one meaning: `merge` = coexist, `list-checks` = try-it, `sliders` = ABAC, `layers` = Role Explosion. |
| 7 | P3 | 3.2.7 | Code ligatures rendered `>=` and `==` as single glyphs. | Added `font-variant-ligatures:none` to both code blocks. |
| 8 | P3 | 3.2.1 | The curves overshot the 10 % tick. | Bezier control points are clamped to 0–10 %. A tail dip this caused was found in round 2 and fixed. |
| 9 | P3 | 3.2.5 | The "owner cannot change" box looked like a third Deny outcome. | The box now uses a neutral solid style. |
| 10 | P3 | 3.2.7 | Only Requested Action had an arrow into evaluation. | All five inputs now sit in one dashed group with a single arrow into Policy Evaluation. |
| 11 | P3 | 3.2.2 | The visible C label omitted "บันทึก Transactions". | Added as a second task line. |
| 12 | P3 | 3.2.3 | The Need-to-Know keyword triggers are not from the source. | A note under the table labels them as added examples. |

Round 1 marked all 26 acceptance criteria PASS. These include FAR/FRR not reversed, the trade-off direction, CER not presented as optimal, qualified Type I/II, SoD neither guaranteed nor fixed at three people, ACLs not exclusive to DAC, clearance alone insufficient, SELinux type enforcement, RBAC users–roles–permissions, roles ≠ approvers, Role Explosion ≠ overprivileged, ABAC action evaluated, ABAC ≠ Zero Trust, evaluation ≠ administration, coexistence, all original scenarios preserved, synthetic content labelled, and no frequency claims. The reviewer also confirmed:
- All six ABAC requests agree with the pseudocode: request 1 permits; requests 2–6 each fail exactly one condition.
- The MAC cases are correct under the stated simplified policy.
- The Linux transcript is realistic.

## Round 2 — disposition: READY FOR HUMAN ACCEPTANCE

The reviewer confirmed every round 1 fix in the file and in fresh captures. All 26 criteria still PASS, and three are stronger: NtK vs permission level, scenario preservation and synthetic labelling. Remaining items:

| # | Sev | Finding | Author response |
|---|---|---|---|
| R2-1 | P2 | SVG subtitles look about 8–10 px at 390 px. | At first recorded as not reproduced, because the measured minimum was 12.38 px. On the author's own inspection of the 390 px captures, the concern was **valid**: the diagram text, especially the dim subtitles, was legible but noticeably smaller than body text. **Fixed** in the final visual pass: every SVG text size went up one viewBox unit (about 13 px at 390), and layouts were adjusted so nothing collides. |
| R2-2 | P3 | Pre-wrap breaks `q3-budget.xlsx` at the hyphen, and `"FinanceContract"` wraps without an indent. | **Accepted limitation.** This is the shared `.re-raw-log` wrapping behaviour. All fields are readable. |
| R2-3 | P3 | The FRR tail dips after its peak. | **Fixed.** Both curves now use monotone cubic (Fritsch–Carlson) interpolation. A 400-step sampling of the production SVG path shows FAR falling and FRR rising at every step, through A 8/1, B 3/3 and C 0.5/9 exactly. |
| R2-4 | P3 | The MAC levels "สูง/ต่ำ" labels look tiny at 390. | **Fixed.** Larger type, plus a low → high arrow; the "สูง" label no longer overlaps Top Secret. |

## Final author visual pass (between rounds 2 and 3)

After inspecting the full-topic captures, the author also found and fixed:
- the MAC levels label collision (above);
- the RBAC footnote crowding the boxes;
- the 3.2.3 "เกินงาน / พอดีกับงาน" labels touching the blocks;
- icons that round 1's reduction had removed even though they carried meaning.

Those icons were restored, bringing the total from 58 back to 76: the biometric logical/physical rows, the ABAC attribute rows, the three-principle rows, the SoD benefit cards and the RBAC benefit cards. Each glyph keeps a single meaning.

## Round 3 — disposition: READY FOR HUMAN ACCEPTANCE

The reviewer confirmed the monotone curves in both themes, the larger 390 px type with no overlaps, and the restored icons as meaning-bearing. It also opened the five full-topic captures missing in round 2 (logical-controls dark-390, 3.2.3 light-1440, DAC dark-390, MAC light-1440, ABAC light-1440); all render cleanly. All acceptance criteria from rounds 1 and 2 still pass.

| # | Sev | Finding | Status |
|---|---|---|---|
| R3-1 | P3 | `shield-check` had two meanings: the "SoD ช่วยอะไร" heading and "Well-defined Role". | **Fixed.** The SoD heading now uses `target`, so `shield-check` appears once. The SoD topic was re-run across all 16 states and the build was re-verified. |
| R3-2 | P3 | The 3.2.4 permission-breakdown table is cramped at 390 px and needs horizontal scrolling. | **Accepted limitation.** It is functional, in a focusable scroll region, and uses shared table styling. |

**Captures the reviewer did not open in round 3:** the other 11 full-topic captures (seen in round 2 before this pass; this round's changes were checked through the detail views) and the dark-390 versions of four figure details (the light-390 versions were checked). The restored RBAC benefit icons were checked in source by the reviewer and on screen by the author on the built site.

## Closure summary

- **Resolved:** R1-1 to R1-12, R2-1, R2-3, R2-4 and R3-1.
- **Not reproduced:** none. R2-1 was first marked not reproduced, then re-assessed as valid and fixed.
- **Accepted minor limitations:** R2-2 (raw-log wrapping) and R3-2 (narrow permission table); both come from shared styling.
- **Unresolved findings needing further work:** none.

**Final status:** Objective 3.2 is **Ready for Human Acceptance**. Human acceptance is pending.
