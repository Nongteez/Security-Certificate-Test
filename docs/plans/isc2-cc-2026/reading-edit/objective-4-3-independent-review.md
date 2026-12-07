# Objective 4.3 — Independent Review

- **Reviewer:** an independent read-only agent context running `$educational-content-reviewer` (`.agents/skills/educational-content-reviewer/SKILL.md`). It did not author the revision and modified no files.
- **Date:** 2026-12-06.
- **Inputs:**
  - The live 4.3 slice.
  - The original Reading Note slice.
  - `ISC2 Update 2026/Domain 4/`.
  - NIST SP 800-145, and AWS and Azure behaviour.
  - `after/qa-metrics.json` and screenshots.

## Verdict

**Ready with fixes** (no blockers).
- Coverage of the original source is complete, and the corrections are justified.
- The quiz is balanced (6/6/6/6), each question has a single defensible answer, and the explanations cover all four options.
- The SVG geometry is correct: VPC paths ①②③, the DB with no egress, NACL/SG markers, and an integration link drawn only in the hybrid diagram.

## Findings and resolution

| # | Severity | Finding | Resolution |
|---|---|---|---|
| 1 | Major | The 4.3.5 classifier showed every answer, which defeated the "ลองจำแนกด้วยตัวเอง" task | **Fixed.** Each of the 9 cases is now a `<details class="re-self-check">`: the summary is the combination, and the body is the result and reason. The note says to think first, then open. |
| 2 | Minor | Route-table row "คุยกับ load balancer และฐานข้อมูลได้" implied permission | **Fixed.** Now reads "มีเส้นทางถึง … ภายใน VPC (การอนุญาตขึ้นกับ SG และ NACL)"; the DB local row reads "มีเส้นทางเฉพาะภายใน VPC". |
| 3 | Minor | The SG/NACL figcaption implied that same-subnet traffic passes the NACL | **Fixed.** Caption adds that traffic between resources in the same subnet does not cross the subnet edge, so only the SG inspects it. |
| 4 | Minor | The Azure NSG "unmatched traffic" cell was vague | **Fixed.** Now lists the default rules: VNet and Azure LB inbound allowed, Internet outbound allowed, then DenyAll. |
| 5 | Minor | The elasticity lead-in "ลองไล่ Demand" promised interaction that the static fallback cannot give | **Fixed.** Now reads "อ่านตารางจาก Demand น้อยไปมาก…". |
| 6 | Minor | NAT GW AZ/placement statements may predate a newer AWS availability mode | **Mitigated.** Text is scoped to the zonal mode, with a note to check current AWS docs. Not verified against live AWS docs in this session; flagged for the human reviewer. |
| 7 | Nit | SG "ขาเข้าปิดเป็นค่าเริ่มต้น" was imprecise | **Fixed.** Now reads "SG ที่สร้างใหม่ไม่มีกฎขาเข้า และเปิดขาออกทั้งหมดเป็นค่าเริ่มต้น". |
| 8 | Nit | The public-subnet egress cell omitted the public-IP requirement | **Fixed.** Now reads "เมื่อ resource มี public IP และ SG กับ NACL อนุญาต". |
| 9 | Nit | Product names in the slide examples are dated (Anthos, Azure Stack) | **Fixed.** Current names added in parentheses; the attribution to the slides is kept. |
| 10 | Nit | The Azure "AI" box used a lightning icon | **Fixed.** Now uses the Lucide `sparkles` glyph. |

## Post-fix verification

- `node tools/qa-domain-4-obj-4-3.mjs`: PASS, 96 states, 16 disclosures (classifier cases included), 7 quizzes.
- `--dist`: PASS.
- Contract verifier: PASS.
- Loader test: 3/3.
- `verify-reading-edit-browser --dist --domain=4` and `--objective-navigation`: PASS.

Not covered: screen-reader speech output, and live confirmation of the AWS NAT gateway docs (finding 6).

---

# Final refinement review (2026-12-06)

The reviewer ran read-only in a separate context and did not author the refinement. They received:
- the generator
- the live 4.3 slice
- the original Reading Note and the `ISC2 Update 2026/Domain 4` source
- final Chrome captures (390 and 1440 light, the 12 topic-boundary captures, dark)
- the AWS NAT gateway, regional NAT and NAT64 documentation

They did not test screen-reader speech, and they spot-checked the 200% zoom captures rather than testing live zoom.

**Verdict before fixes:** Ready with fixes. There was one material finding and twelve minor findings.

## Material

| # | Finding | Resolution |
| --- | --- | --- |
| M1 | 4.3.3 referred to a "Cloud Governance" diagram (Data Policy / IAM Policy) that the edit no longer shows. | **Fixed.** Removed the dangling heading and paragraph. Their clarification moved into the customer-responsibility callout and now names the rows on the page (*Data settings* / *IAM settings* in the Matrix). It keeps the point that the provider still secures the services it operates. This also removes one of the repetitions noted in minor finding 8. |

## Minor

| # | Finding | Resolution |
| --- | --- | --- |
| 1 | The elasticity table showed "utilisation" above 100%. | **Fixed.** The column is now "Fixed: Demand ÷ ความจุ 300". The values are unchanged; the label is now accurate. |
| 2 | The NAT64 claim read as applying to both modes, and the regional-mode limits were missing. | **Fixed.** NAT64 is now attributed to the zonal NAT gateway. Added the regional limits: no private NAT, and AZ expansion can take about 60 minutes. |
| 3 | Path ③ said no one on the internet can reach the app server, which contradicts path ①. | **Fixed.** It now says "…เข้า app server **ผ่าน NAT gateway** ไม่ได้". |
| 4 | Service-model stack rows misalign across columns. | **Deferred (cosmetic).** Aligning them needs shared row tracks across the stacked columns, which means restructuring the figure. This is documented as a cosmetic follow-up. The comparison remains correct: each column lists its layers in the same order. |
| 5 | "Left/right" captions are wrong when the figures stack on mobile. | **Fixed.** Captions now name the figures (Scale up / Scale out; ภาพ Hybrid / ภาพ Multi-Cloud). |
| 6 | Simulator wording implied interactivity, and one prediction case was answered just above it. | **Fixed.** The FaaS summary is now "เปิดดู trace ของการอัปโหลด photo.jpg". Removed the leftover "ตัวเลือกคือ…" note from the classifier. Removed the filler "ไม่มีเลย" case, so there are 19 disclosures instead of 20. The SG/NACL set is no longer called "ตารางจำลอง"; it is presented as a mix of recap and new cases, and it gained margin-top. |
| 7 | Icons carried more than one meaning. | **Partly fixed.** Route/NACL evidence headings now use a new `table` icon instead of `terminal`. The ephemeral-port explanation now uses `info` instead of `alert-triangle`. The remaining overlaps (`building`, `users`, `filter`, `shield` across topics) are kept, because each icon's meaning holds within its own topic. This is listed as cosmetic. |
| 8 | 4.3.3 repeats the point that data and IAM decisions are the customer's. | **Partly fixed** through M1, which cuts one repetition. The explorer's coordination lines are kept as the per-model view. |
| 9 | "ตามสไลด์" is meaningless to readers. | **Fixed.** The heading drops the phrase; the 4.3.4 example rows now say "ตัวอย่างในเอกสารหลักสูตร". |
| 10 | Matrix labels broke mid-word at 390. | **Fixed.** Added `<wbr>` after "decisions/". Verified at 390. |
| 11 | FaaS names were inconsistent between the figure and the trace. | **Fixed.** The figure now uses make-thumbnail and thumbs/photo.jpg on two lines. The boxes are 104 units tall and the labels 14px, which still renders above 12px at 390. The aria-label matches. |
| 12 | Quiz: weak FaaS distractors; the stateless stem gave away the answer; the order explanation lacked a refutation. | **Fixed.** `d4-43s-faas` distractors are now "provider secures code because it runs it" and "only review the contract/SLA", with the explanation covering both. The `d4-436-stateless` stem now says "outbound allows only TCP 443". `d4-43s-order` now refutes "deny always wins". The answer key and A–D distribution are unchanged at 6/6/6/6. |

## Optional cosmetic (not applied)

- Pooling and VPC figcaptions render at about 12px at 1440.
- `d4-deploy-hybrid` and `d4-hvm-hybrid` are near-duplicates; 4.3.5 could point back to 4.3.4 instead.
- Align the stack rows (minor 4) and fully remove icon overlaps (minor 7).

## Post-fix verification

- The generator was re-spliced; the `--check` parity check and the contract verifier pass.
- QA matrix: `PASS: 96 … states, 19 disclosures, 7 quizzes, 6 simulators, reload 6 topics`.
- Re-captured at 390 (real Chrome, CDP): the FaaS figure and the matrix label wrap.
- The production build, dist parity and dist suites are recorded in the transformation report.
