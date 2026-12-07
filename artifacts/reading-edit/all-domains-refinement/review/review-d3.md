# Independent Read-Only Review — Domain 3 Reading Note (Edit)

- File under review: `content/isc2-cc-2026/reading-edit/domain-3.md` (2,200 lines; working-tree state at review time)
- Sources compared: `content/isc2-cc-2026/reading/domain-3.md`; `ISC2 Update 2026/Domain 3/` (DOMAIN 3.txt transcript, D3 surm.md, D3 Example.md, domain-3-knowledge-map.md, source-review-and-coverage-analysis.md)
- Method: `.agents/skills/educational-content-reviewer/SKILL.md` (source traceability, novice read, semantic/technical artifact check, markup-level visual semantics). Prior reports read for context only.
- Independence: I did not author any of this content. No repo file was modified.
- Not tested: live Chrome rendering, themes, widths, reflow, screen-reader speech (these are handled by separate browser tooling). Visual points below come from markup/SVG coordinates only.

## Counts

| Severity | Count |
|---|---|
| P0 | 0 |
| P1 | 1 |
| P2 | 3 |
| P3 | 9 |

No incorrect core definitions were found for IAM/JML, provisioning/deprovisioning, access review findings, PoLP, SoD, Need-to-Know, DAC, MAC, RBAC, ABAC, logical vs physical, FAR/FRR/CER, NIST SP 800-63 A/B/C, CSF 2.0 PR.AA, SAML/OAuth/OIDC or AuthN/AuthZ. Every source section, all 6 provisioning activities, 6 review findings, 4 triggers, 4 deprovisioning activities, 4 PoLP benefits, 4 SoD objectives, the 10 distinctions, 14 traps, 10 matrix rows and 12 scenarios are present. The numeric checks also pass: FAR/FRR chart coordinates match the stated values (A 8%/1%, B 3%/3%, C 0.5%/9% at 21 px per 1%), and the curves are monotone. Synthetic fixtures use `.example` domains. The heading outline has no skipped levels. Informative SVGs have `role="img"` and `aria-label`, and decorative icons have `aria-hidden`.

---

## P1

### P1-1 — Missing official 2026 Domain 3 AI/non-human-identity and authentication-monitoring content
- **Location:** Whole of Objective 3.1/3.2. The only related text is the passing "บัญชีบริการ (Service Account)" in the PoLP definition (line 672) and MFA named as a platform feature (lines 197, 529).
- **Evidence (sources):** `ISC2 Update 2026/Domain 3/source-review-and-coverage-analysis.md` lines 59–66: "The official webpage additionally has a Domain 3 AI integration explanation". It lists "Lifecycle, least privilege and SoD applied to bots and service accounts" and "AI-assisted authentication monitoring, MFA foundations, anomalous login/impossible-travel recognition" as **Missing**. Line 103 says these are "Required supplementation". `domain-3-knowledge-map.md` KNOW-D3-014, -024 and -025 contain the verified content. `D3 surm.md` line 96 says the lifecycle covers service accounts, bots and machine identities.
- **Why it is a defect:** The project's own ISC2 Update source analysis treats these points as in scope for the 2026 outline (official webpage AI section), and the edit has 0 occurrences of AI, bot, non-human identity or anomalous sign-in. The gap comes from the base Reading Note, so the transformation did not introduce it. It still leaves an in-scope area untaught.
- **Minimal fix:** Add two short inline blocks taken from KNOW-D3-014/024/025. (a) In 3.1 (after JML or Provisioning): non-human identities need an owner, purpose, scoped permissions, review and retirement, and a bot must not approve its own requests. (b) In 3.1.7 or after AuthN/AuthZ: MFA needs independent factor categories, an anomalous or impossible-travel sign-in is a signal to assess and not proof of compromise, and risk analytics is not itself an MFA factor. If the owner decides this belongs to another unit, record that decision explicitly in `domain-3-coverage.md`.

## P2

### P2-1 — ABAC vs RBAC contrast implies RBAC cannot distinguish actions
- **Location:** 3.2.7 `topic-3-2-abac`, line 1461.
- **Evidence:** "คำขอ 1 ได้รับอนุญาต แต่คำขอ 2–5 ถูกปฏิเสธ … เพราะเปลี่ยนการกระทำ เวลา หรืออุปกรณ์ นี่คือจุดที่ ABAC ต่างจาก RBAC ซึ่งดูแค่ว่าผู้ใช้อยู่ในบทบาทใด"
- **Why:** Request 2 (read vs delete) is not a differentiator. RBAC permissions are operation-on-object pairs (NIST RBAC / INCITS 359), so a role holding only Read also denies Delete. Only requests 3–5 (time and device context) show what ABAC adds. The current wording teaches a false limit of RBAC and conflicts with the lesson's own Permission = action definition (line 132).
- **Fix:** "…คำขอ 3–5 ถูกปฏิเสธเพราะเวลาหรืออุปกรณ์เปลี่ยน ซึ่ง RBAC ที่ดูเพียงบทบาทและสิทธิ์ของบทบาทแยกไม่ได้ ส่วนคำขอ 2 (delete) RBAC ก็ปฏิเสธได้ถ้าบทบาทมีแค่สิทธิ์ Read"

### P2-2 — DAC Trojan-horse limitation does not state the DAC-specific weakness
- **Location:** 3.2.4 `topic-3-2-dac`, line 1113.
- **Evidence:** "Trojan Horse ที่ทำงานด้วยบัญชีผู้ใช้ จะได้สิทธิ์ทั้งหมดของผู้ใช้นั้นด้วย DAC อย่างเดียวจึงต้องใช้ร่วมกับมาตรการอื่น เช่น Anti-malware"
- **Why:** A program running as the user inherits the user's rights under every model, so this sentence does not explain why the weakness belongs to DAC. The DAC-specific point is that malware can also use the owner's discretion: change ACLs or copy and share data to others. MAC prevents this because users cannot change labels or policy. The source (reading/domain-3.md 3.2.4 ข้อเสีย) makes this point ("แอบอ้างสิทธิ์ของผู้ใช้ไปแก้ไขไฟล์").
- **Fix:** Append "รวมถึงใช้ดุลยพินิจของเจ้าของเปลี่ยน ACL หรือแชร์ข้อมูลต่อให้ผู้อื่นได้ ซึ่ง MAC ป้องกันได้เพราะผู้ใช้เปลี่ยน Label หรือนโยบายเองไม่ได้"

### P2-3 — Review scenario question stems restate the definition of the answer (answer leakage)
- **Location:** Domain 3 Review `topic-3-review-practice`, question lines 2006 (S03), 2046 (S05), 2066 (S06), 2085 (S07), 2105 (S08), 2124 (S09), 2145 (S10).
- **Evidence:** S06 asks "รูปแบบ…ที่ให้อำนาจแก่ 'เจ้าของทรัพยากร' … ตามดุลยพินิจของตน เรียกว่าอะไร". S08 asks "…ที่กำหนดสิทธิ์ไว้กับ 'บทบาทหน้าที่การทำงาน' (Job Roles)…". S10 asks "…และเหตุใดจึงควรใช้วิธี Disable มากกว่า Delete ทันที".
- **Why:** The stem gives a translated definition of the answer, so the learner only matches words and never has to analyze the scenario. The scenario body and the "หลักฐานสำคัญในโจทย์" list are never needed. The skill treats defeated self-checks as significant. I rate it P2 because the wording comes from the source and the traps section already serves definition recall.
- **Fix:** Use a neutral stem that forces use of the scenario evidence, for example "หลักการหรือโมเดลใดอธิบายการควบคุมในสถานการณ์นี้ได้ดีที่สุด" (S03–S09). For S10 use "ควรเรียกกระบวนการนี้ว่าอะไร และควรเลือก Disable หรือ Delete เพราะเหตุใด". Keep the answers and reasoning unchanged.

## P3

1. Lines 1737, 1865: "ก่อนการออกรหัสดิจิทัล". Line 2185: "ก่อนการออกบัตรประจำตัวดิจิทัล". "รหัส" (code/password) and "บัตร" (card) are both imprecise for *credential*, and the wording differs from 3.1.6 ("ข้อมูลประจำตัวดิจิทัล", line 478). Fix: use "ข้อมูลประจำตัวดิจิทัล (Credential)" everywhere.
2. Line 1947 (matrix, RBAC example): "พยาบาลทุกคนในแผนก…" mixes up department with role and conflicts with line 672 ("ไม่ได้แปลว่าทุกคนในแผนกต้องได้สิทธิ์เท่ากัน"). Fix: "พยาบาลทุกคนที่ได้รับบทบาทพยาบาล…".
3. Line 2025 (Scenario 04): "ผู้มีอำนาจกดอนุมัติการสั่งซื้อ (Payment Approval)". The Thai says purchase approval but the English label says payment approval. Fix: "ผู้อนุมัติการจ่ายเงิน (Payment Approval)" or change the label to "Purchase Approval".
4. Lines 767–768: physical controls are defined as "กั้นหรือคัดกรองการเข้าถึงทางกายภาพโดยตรง", but CCTV is listed, and CCTV monitors and deters rather than blocks. Fix: add "หรือเฝ้าระวัง" to the definition.
5. Line 1751 (Distinction 9): Logical = "เทคโนโลยี ซอฟต์แวร์ และนโยบาย" leaves out hardware, while 3.2.1 (line 763) says "ซอฟต์แวร์ ฮาร์ดแวร์ และนโยบาย" and line 772 uses a hardware firewall as the example. Fix: add "ฮาร์ดแวร์".
6. Line 692: "เปิดดูคำตอบทีละชุด ปิดเพื่อเริ่มใหม่", but the four PoLP `<details>` (lines 694–709) have no shared `name`, unlike the bio, DAC and ABAC groups, so the "one at a time" instruction is not enforced. Fix: add `name="d3-polp-set"`, or reword to "เปิดดูคำตอบแต่ละชุด".
7. `d3-iam-stack` SVG (lines 537–553): the label "ผลยืนยันตัวตน" sits at (210,110), about 50 px above the IdP→Access Management arrow (y=159) and between the two diagonal user arrows, so it may read as a label on the user's requests. Fix: move it to about y=150 next to the horizontal arrow. Confirm in the browser pass.
8. `d3-kant-privilege-timeline` (lines 322–331): "3 · SoD conflict ตามนโยบายนี้" is drawn as a separate event dot after the move, but it is a state that exists from step 2 onward and not a later event. Fix (optional): give it a status style (amber, no dot) or label it "ผลของขั้น 2".
9. Lines 247–249: the PIV image is 1017×1013 (square) inside a `aspect-ratio:16/9; max-height:320px` wrapper. It may be cropped or letterboxed depending on `.reading-figure-img` object-fit, which the browser pass should check. The same markup exists in the original Reading Note.

## Notes (not findings)
- The SoD example's "B approves and pays" (line 912) matches the source and transcript ("approving those purchase orders and issuing payments"). The key SoD rule (creator ≠ approver) is stated correctly.
- FAR = Type II and FRR = Type I follow the common CISSP/CC convention, and the convention caveat appears inline (line 800).
- The ENR-D3-04 ID is kept in the learner-facing heading (line 413) as in the source, which preserves required IDs.
- Objective 3.2 is already human-accepted per `domain-3-closeout-audit.md`. P2-1 and P2-2 fall in that objective and would need re-acceptance if fixed.

Disposition (diagnostic only): **NEEDS REVISION** — no P0 issues. P1-1 needs either content or a recorded owner scope decision. P2-1 to P2-3 are small edits.
