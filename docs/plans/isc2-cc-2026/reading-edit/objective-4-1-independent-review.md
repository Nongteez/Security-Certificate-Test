# Objective 4.1 — Independent Review Record

Date: 2026-12-06.

**Reviewer:** a separate read-only subagent context, run under `.agents/skills/educational-content-reviewer/SKILL.md`. It had no write access to the repository and was not the authoring context. The author applied the fixes below and re-verified them. This record is not a self-review: the findings are the reviewer's, and the resolutions are the author's.

**What the reviewer covered:**
- The live `obj-4-1` slice of `content/isc2-cc-2026/reading-edit/domain-4.md`, read as raw HTML and as tag-stripped text.
- A comparison against `artifacts/reading-edit/domain-4/obj-4-1/before/original-slice.md`.
- The quiz markup, checked against `js/ui/components/reading-review.js` and the hooks in `js/ui/screen-reading-edit.js`.
- 12 diagram crops.

**What the reviewer could not cover (its own words, summarised):**
- No live Chrome session and no screen-reader testing.
- No viewing of the full-height topic screenshots (no image-crop tool).
- No comparison against the separate `ISC2 Update 2026/Domain 4/` files. Coverage was checked against the original Reading Note slice.

**Verdict:** "Ready after fixes" (NEEDS REVISION).
- No Critical academic errors.
- Nothing was dropped from the source.
- All 8 static blocks were confirmed static: no renderer hook, honest labels, and a "ไม่ใช่ตัวจำลองสด" note.

## Findings and resolutions

| # | Severity | Finding | Resolution | Status |
|---|---|---|---|---|
| 1 | Important | Browser evidence incomplete for 4.1.8–4.1.10; the coverage doc and tracker had no 4.1 entries | The full matrix was still running when the reviewer looked. It was re-run after the fixes: 10 topics × light/dark × 8 states = 160 screenshots in `after/`. `domain-4-coverage.md` and the tracker 4.1 rows are now updated. 200% zoom at 1280 is the 640 CSS-px state, which is in the matrix | Resolved |
| 2 | Important | `d41-vpn` labels crowded at 390 (tunnel caption vs heading; site-to-site caption vs FW boxes) | Remote-access row moved down 6–8 units under the heading. The site-to-site caption sits below the FW boxes with clearance. The viewBox grew to 226. Re-checked by crop at 390 | Resolved |
| 3 | Important | Key is the longest option in 14 of 26 items | Keys shortened and distractors lengthened in `d4-413-osi4`, `d4-414-nat`, `d4-415-slaac`, `d4-417-port`, `d4-4110-lateral`, `d4-41s-decap`, `d4-41s-ngfw`, `d4-419-ah`. Re-audit: the key ties or is longest in 7 of 26 (≈ chance) and is clearly longest (>3 chars) in only 1. Positions are still A6 B6 C7 D7 | Resolved |
| 4 | Important | `d4-414-subnet` repeated the worked /26 example | Now 172.16.5.200/27 with options .255 (/24 trap), .191 (previous block), .223 (key), .207 (/28 trap). The explanation was rewritten | Resolved |
| 5 | Minor | REFERENCE NOTE titled "SEARCHABLE PORT TABLE / ค้นหาพอร์ต…" | Renamed "REFERENCE NOTE · PORT LOOKUP TIP / วิธีหาพอร์ตในตารางด้านบน" | Resolved |
| 6 | Minor | Static blocks use action headings | "เปรียบเทียบชั้น TCP/IP กับชั้น OSI ที่ตรงกัน", "เปิดดูแต่ละกรณีหน่วยข้อมูลหาย หลังคาดผลเอง", "เปรียบเทียบเครือข่ายแบนกับเครือข่ายแบ่งส่วน" | Resolved |
| 7 | Minor | Ambiguous NAT sentence | "การที่เครื่องภายนอกเริ่มเชื่อมต่อเข้ามาเองไม่ได้ เป็นเพียงผลข้างเคียงของตารางแปลง" | Resolved |
| 8 | Minor | `d4-413-map` said no lower layer "sees" HTTP content | "ชั้นล่างเหล่านี้จึงพาเนื้อหาคำขอ HTTP ไปเป็น payload โดยไม่ได้ตีความเนื้อหานั้น" | Resolved |
| 9 | Minor | `d4-41s-decap` Thai key left in English (a cue) | All four options use parallel wording in both languages | Resolved |
| 10 | Minor | Weak distractors ("Mirroring every port like a hub", "Replace switches with hubs") | Replaced with "Static NAT that maps each web server to a public IP" and "Enable MAC filtering on every access switch port" | Resolved |
| 11 | Minor | Hub label sat on the dashed boundary at 390 | Boundary enlarged (panel viewBox 200×222); the label now has clearance. Re-checked by crop | Resolved |
| 12 | Minor | Fiber "ไม่ได้รับผลจาก EMI" vs key "resists" | Body and explanation now say "ทนต่อ EMI/RFI สูงมาก" | Resolved |
| 13 | Minor | POP3 upgrades with STLS, not "STARTTLS" | "ถ้าไม่ได้ยกระดับด้วย STARTTLS (คำสั่ง STLS ของ POP3)" | Resolved |
| 14 | Minor | "โปรโตคอล" vs "โพรโทคอล" | Standardised to "โพรโทคอล" | Resolved |
| 15 | Minor | Table scroll wrappers are not keyboard-reachable | `div.d4-table` now has `role="region" tabindex="0" aria-label="ตาราง: …"`. Tables also fit at 390 without scrolling (`overflow-wrap:anywhere`) | Resolved |

The reviewer's academic confirmations, recorded so they are not lost:
- OSI/TCP-IP mapping and encapsulation.
- The CIDR table, including RFC 3021 /31 and /32.
- RFC 1918, RFC 3927, RFC 5737 and RFC 3849 ranges, and the Class E/limited-broadcast note.
- PAT; IPv6 compression, SLAAC/DAD and RFC 7217/8981.
- RFC 7526 and RFC 4380 wording; NAT64/DNS64.
- TCP/UDP header sizes; RFC 6335 port ranges; FTPS implicit/explicit; 587/465; SNMPv3; DNS over TCP.
- RFC 2644; MAC-flooding wording; WPA3 192-bit/GCMP-256 (optional); AH/ESP; the DDoS reflection caveat; OT/Data Diode caveats.

Post-fix verification is recorded in `objective-4-1-transformation.md` → "Verification results".
