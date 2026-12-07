# Objective 4.3 — Understand Cloud Security: Transformation Record

Agent: Agent 01 · Date: 2026-12-06 · Status: **Ready for human acceptance** (not committed, not deployed)

## Scope and protection

- Edited only the `obj-4-3` slice of `content/isc2-cc-2026/reading-edit/domain-4.md`. The slice runs from `<section … id="obj-4-3">` up to, but not including, `id="domain-4-review"`.
- The splice was written by `tools/generate-domain-4-obj-4-3.mjs --write`:
  - It writes only when the live slice equals the original slice or the last generated slice.
  - It re-reads the file before writing.
  - It verifies that the prefix and suffix are byte-identical.
- Content source: `tools/generate-domain-4-obj-4-3-content.mjs` (pure `buildSlice()`).
- Last generated slice: `artifacts/reading-edit/domain-4/obj-4-3/last-generated-slice.md`.
- Untouched:
  - Objectives 4.1 and 4.2, the Domain 4 Review, and Domains 1, 2, 3 and 5.
  - The original Reading Notes and `ISC2 Update 2026/`.
  - Learning Slides, Vocabulary, Quiz and Question Banks, and progress schemas.
  - Shared JS/CSS, parsers and renderers, skills and guides.
- `node tools/verify-reading-edit-contract.mjs --domain=4` passes: source hashes and 28 unique anchors.

## What changed per topic

| Topic | Key learning additions |
|---|---|
| 4.3.1 Characteristics | Five characteristic blocks (definition, example, "how to tell it apart"), plus `d4-resource-pooling`, the elasticity simulation, the side-by-side vertical vs horizontal SVGs, the Scalability ≠ Elasticity note, an exam-distinction table and a quiz (2) |
| 4.3.2 Service models | IaaS/PaaS/SaaS/FaaS sections, a 4-column × 8-row responsibility stack with the boundary line (FaaS dashed as an extension), the FaaS Event → Function → Result demo with a synthetic trace (open = run, close = reset), a model-choice table and a quiz (2) |
| 4.3.3 Shared responsibility | Misconception alert, OF vs IN columns, the 8-layer matrix (C/P/P†) with a FaaS teaching extension, the slides' shared-items cards, a model explorer (5 disclosures), the Data/IAM-policy explanation and original tip callout, an incident-ownership table and a quiz (5) |
| 4.3.4 Deployment models | Four deployment SVGs, model sections with slide examples, comparison cards, the cloud-bursting simulation (500 + 500 rps), hybrid prerequisites and a quiz (2) |
| 4.3.5 Hybrid vs Multi-cloud | Side-by-side `d4-hvm-hybrid` / `d4-hvm-multi`, the original 4-dimension comparison table, a lock-in/DR note, a 9-case classifier with answers in disclosures (including boundary cases) and a quiz (2) |
| 4.3.6 Cloud network controls | Component rows, the `d4-vpc-architecture` diagram (paths ①②③, DB has no internet route), a public vs private table, NAT options, a misconceptions note, route-table evidence grouped by subnet, `d4-sg-nacl-nested`, SG/NACL/Azure NSG cards, the stateful/stateless 4-case simulation (client:49152 → server:443), NACL inbound/outbound rule tables and a quiz (3) |
| Synthesis | `d4-43-synthesis` (8) |

**Quizzes:** 24 original practice questions use the shared `reading-review.js` contract:
- English stems, with Thai stems, options and explanations behind the translate toggle.
- Options A–D; correct answers are spread 6/6/6/6.
- Each block is labelled as original practice questions, not real ISC2 items.

## Corrections to the original wording

| Topic | Original wording | Revised wording | Reason | Authoritative reference |
|---|---|---|---|---|
| 4.3.1 | Rapid Elasticity "…ได้อย่างรวดเร็วและเป็นอัตโนมัติ" | "เป็นอัตโนมัติในบางกรณี ไม่ใช่ทุกกรณี"; manual fast scaling also counts | NIST says elasticity happens "in some cases automatically" | NIST SP 800-145 §2 (Rapid elasticity) |
| 4.3.1 | Resource Pooling "ลูกค้าจะไม่ทราบตำแหน่งทางกายภาพที่แน่นอน" | Adds "แต่เลือกตำแหน่งได้ในระดับนามธรรม เช่น ประเทศหรือ Region" | NIST allows location at a higher level of abstraction | NIST SP 800-145 §2 (Resource pooling) |
| 4.3.1 | Measured Service "…เพื่อนำไปคิดค่าบริการตามการใช้งานจริง (Pay-as-you-go)" | Usage is "ตรวจวัด ควบคุม และรายงานได้"; pay-as-you-go is common, but subscription, reserved and committed pricing also exist | NIST defines measurement (monitored, controlled, reported), not a single billing model | NIST SP 800-145 §2 (Measured service); AWS/Azure/GCP pricing models |
| 4.3.2 | "บริการคลาวด์แบ่งออกเป็น 4 รูปแบบหลัก" | NIST defines three service models; FaaS is an additional model covered by the ISC2 CC 2026 content and by providers | Avoids presenting FaaS as a NIST model | NIST SP 800-145 §2 (Service Models); `ISC2 Update 2026/Domain 4/Domain 4.md` |
| 4.3.4 | Public cloud "แก่สาธารณชนทั่วไปหรือกลุ่มอุตสาหกรรมขนาดใหญ่" | "open use by the general public" (industry-group wording dropped) | The phrase comes from the draft definition; the final NIST text says general public | NIST SP 800-145 §2 (Public cloud) |
| 4.3.5 | Multi-cloud example "บริการ AI บน Google Cloud และใช้อีเมลบน Microsoft Azure" | Compute on AWS, AI on Azure, Analytics on Google Cloud | Aligns with the ISC2 2026 source example | `ISC2 Update 2026/Domain 4/Domain 4.md` (Multi-Cloud example) |
| 4.3.6 | NACL "เรียงลำดับตามหมายเลข Rule Number" | Adds: lowest number first, first match wins, final `*` deny, default NACL allows all, custom NACL denies all, ephemeral 1024–65535 | Completes the evaluation model needed for the stateless case | AWS VPC User Guide, "Network ACLs" / "Network ACL rules" |
| 4.3.6 | Private subnet egress via NAT Gateway | Public NAT GW sits in a public subnet; described for the zonal mode, with a note to check current AWS docs for other placement options | Accuracy of placement statement | AWS VPC User Guide, "NAT gateways" |

## Shared-JS gap (simulators)

Six `data-re-interactive` hosts follow the Domain 2/5 host pattern:
- `d4-elasticity-sim`
- `d4-faas-event-sim`
- `d4-responsibility-explorer`
- `d4-bursting-sim`
- `d4-cloud-classifier`
- `d4-sg-nacl-sim`

Live controls (sliders and buttons) would need mount code in shared `js/ui/screen-reading-edit.js`. The brief does not authorise that edit, so none was made. Each host instead ships an honest static fallback:
- Computed tables for elasticity and bursting.
- Native `<details>` for the explorer, the classifier and the FaaS run/reset.
- Case cards for the SG/NACL simulation.

The wording says "อ่านตาราง", not "ลากแถบ". The hosts stay in place, so mounts can be added later without changing content. **Pending decision:** whether to authorise appending Objective 4.3 mounts to `screen-reading-edit.js`.

## Layout decisions

- **Tables.** Shared CSS gives markdown tables with 3+ columns a `9rem` header floor, which forces horizontal scrolling at 390 px. The 4.3 slice therefore renders its own tables as raw HTML (no shared CSS change):
  - Compact tables shrink to fit.
  - The matrix uses a fixed layout.
  - Wide prose tables become dimension-first cards that wrap side by side.
  - Every table fits at 390 px without scrolling.
- **SVG legibility.** Rendered label size is at least 12 px at 390 px: 420-wide viewBoxes use 16 px labels, and the FaaS flow was redrawn on a 340 viewBox.
- **Icons.** Headings align icons to the first line (`flex-start`), so wrapped headings at 390 px keep the icon in place.

## Verification evidence

- **`node tools/qa-domain-4-obj-4-3.mjs` (source):** PASS, 96 states.
  - States: 6 topics × light/dark × 1920 / 1440 / 1440 sidebar-closed / 1280 / 1024 / 768 / 640 / 390.
  - Checks: no page or element overflow, no escaped markup, no text under 12 px, SVG min font ≥ 12 with no clipping or overlaps, icon size/alignment/aria-hidden.
  - Interaction: 16 disclosures toggle with Enter and show a visible focus ring; 7 quizzes pass mount → Thai toggle → wrong then right → score → review incorrect → reset.
  - Also: 6 simulator hosts present, reload position for 6 topics, objective footer nav, 0 console errors.
- **`--dist`:** PASS, same matrix, after `node tools/build-production.mjs` (252 files). `dist/…/domain-4.md` is byte-identical to the source.
- **200% zoom:** covered by the 640-px state, and spot-checked at DPR 2 / 640 px (deployment cards reflow).
- **Forced colours:** spot-checked with emulated `forced-colors: active`. The service stack keeps text owner labels and boundary lines, and the SG/NACL figure stays legible.
- **Other verifiers, all PASS:**
  - `verify-reading-edit-browser.mjs --dist --domain=4`
  - `--dist --objective-navigation` (23 objectives / 128 topics)
  - `node --test tools/reading-edit-loader.test.mjs` (3/3)
  - The contract verifier
- **Screenshots:**
  - `artifacts/reading-edit/domain-4/obj-4-3/before/`: 12 baseline images plus `qa-metrics-before.json`.
  - `artifacts/reading-edit/domain-4/obj-4-3/after/`: 96 images plus `qa-metrics.json`.

Screen-reader speech output was not tested.

---

## Final Educational Refinement — 2026-12-06 (Agent 01)

This was a refinement pass, not a rewrite. The topic count did not change: the same six topics are now refined. Git state at the start: this objective's own uncommitted files, plus a concurrent Agent 03 edit to `domain-3-closeout-audit.md`, which was left untouched. Generator backup taken before the pass: scratchpad `content.pre-refine.mjs`.

### Educational weaknesses found (rendered read-through as a first-time learner)

| Topic | Weakness | Change |
|---|---|---|
| 4.3.1 | The list of five characteristics started straight from the definition. It never said why all five matter. | Added a purpose paragraph. It gives a virtualised datacenter with ticket-based provisioning as a counter-example (pooling but no self-service or elasticity, so not cloud). It also tells learners to read each characteristic by the question it answers. |
| 4.3.2 | The text said what each model provides but not *why an organisation would choose it*. Customer rows used two icons with the same meaning (`users` / `code`). | Added a "เลือกเมื่อ" row with its trade-off for IaaS, PaaS, SaaS and FaaS. The customer row now uses `users` in every model. |
| 4.3.3 | The topic jumped straight from service models to a misconception. It never said *why* responsibility cannot be transferred. | Added a bridge sentence: "the layer you manage is the layer you protect". Added a *why* paragraph: the provider cannot know data sensitivity, who should have access, or who has left. It names the real-world consequence (a public bucket, admin accounts without MFA). |
| 4.3.4 | The hybrid diagram did not use the shared frame (no organisation box), although the caption said all four did. Bursting was shown only as a table, with no mechanism. | Redrew `d4-deploy-hybrid` with the organisation box on top and the infrastructure below. All four diagrams now use a 340×260 viewBox. Rewrote the caption around who can use the infrastructure. Added a paragraph on the bursting cycle: monitor, threshold, burst, route the overflow, return, release capacity. It notes that real thresholds are often about 80%, not 100%. |
| 4.3.5 | No material weakness. The classifier already hides each answer in a disclosure. | No change |
| 4.3.6 | "Stateful" was asserted but never shown. Concepts were introduced without transitions (subnet → route table → filters). The SG/NACL simulation's results were visible while the learner was asked to predict them. | Added a side-by-side ordered walkthrough of one HTTPS connection: SG with connection tracking, where the return passes without outbound rules, against NACL with no memory, where the return is checked against outbound rules (ephemeral range, `*` deny). Added transitions: "public or private depends on the route table", "route table = evidence of where packets go", "route says where, SG/NACL say whether". The four SG/NACL cases are now disclosures (predict, then open). |
| Knowledge check | The 4.3.6 → synthesis boundary was weak (an h4 with margin only). | Retitled it "Objective 4.3 Knowledge Check" and gave it the same divider rule as a topic heading. |

### Topic separation and semantic spacing

- **Topic headings (4.3.2–4.3.6) and the Knowledge Check:** each has a 1px `--line` top divider (Domain 3 precedent), `margin-top: clamp(32px, 4vw, 44px)` and `padding-top: clamp(16px, 2.5vw, 24px)`.
  - That gives about 48px on mobile and about 68px on desktop between the previous block and the heading text, with the divider in between.
  - 4.3.1 follows the objective intro without a divider.
- **Within topics:**
  - Icon rows: `margin-block 16/24`, with the shared 24px left padding removed so text keeps its full width on mobile.
  - Callout notes: 24px.
  - Tables and comparison cards: 24px.
  - Side-by-side blocks: 24px.
  - Practice-question label: 32px.
  - h4 subsections stay at the shared 32px.
- No spacer elements, blank paragraphs or repeated breaks were added.

### Iconography (one meaning per icon)

New Lucide icons, inline only (no new library):
- `target` = "เลือกเมื่อ" (fit/purpose)
- `circle-check` = strengths ("จุดเด่น")
- `tag` = examples ("ตัวอย่าง")

`app-window` is now used only for the SaaS application meaning. The 4.3.4 strengths rows were previously four different icons (`scaling`, `lock`, `shuffle`, `users`); they are now all `circle-check`.

### Quiz audit

- **Sequence:** the answer order is B D C A B D A C D B C A D B A C D C A B C B D A (6 per letter). It is not mechanically predictable.
- **Two meta stems rewritten as realistic scenarios:**
  - `d4-433-of-in`: a compliance analyst lists the provider's activities in an IaaS contract.
  - `d4-43s-faas`: a developer claims FaaS leaves nothing to secure.
- The correct answers and explanations still hold. The Thai stems were updated to match.
- The other 22 questions were judged sound: single best answer, plausible distractors, complete Thai translations, and explanations that cover every option.

### Academic clarification added in this pass

| Topic | Original wording | Revised wording | Reason | Authoritative reference |
|---|---|---|---|---|
| 4.3.6 | (previous revision) "NAT gateway … ภายใน Availability Zone (อธิบายตามรูปแบบ zonal … อาจต่างไปตามเอกสาร AWS ฉบับปัจจุบัน)" and "Public NAT gateway ต้องวางใน public subnet" | NAT gateway has two availability modes. **Zonal**: created in a public subnet of one AZ with an Elastic IP; AWS recommends one per AZ. **Regional**: no subnet is specified, and it expands across AZs automatically. The diagram uses zonal. Its main use is IPv4 egress; the zonal NAT gateway also supports NAT64 for IPv6-only to IPv4. Regional mode does not support private NAT, and expanding into a new AZ can take up to about 60 minutes. (NAT64 scope and regional limits were narrowed after the final review.) | The open verification item from the first review. Checked against current AWS documentation on 2026-12-06. | AWS VPC User Guide: "NAT gateways" (`vpc-nat-gateway.html`), "NAT gateway basics" (`nat-gateway-basics.html`), "Regional NAT gateways" (`nat-gateways-regional.html`) |

All earlier corrections (NIST elasticity "in some cases", pooling location abstraction, measured ≠ billing, three NIST service models, public-cloud wording, ISC2 multi-cloud example, NACL evaluation details) were re-checked in the generated slice and are intact.

### Simulator fallbacks: outstanding live-interaction requirements

These are for a future coordinated Shared Educational Simulator Enhancement. They need an edit to `js/ui/screen-reading-edit.js`, which is not authorised here, so none was made.

| Host | Current honest fallback | Live requirement |
|---|---|---|
| `d4-elasticity-sim` | Six-row comparison cards ("อ่านตาราง…") | Demand slider from 100 to 1,000 units in steps of 50. Live fixed-capacity (3 × 100) against auto-scaling instance count, utilisation and unserved load. Scale-in shown when demand falls. |
| `d4-faas-event-sim` | Diagram plus trace disclosure (open = run, close = reset) | A "trigger upload" button that animates Event → Function → Result. Concurrent-upload count showing provider scaling. A reset button. |
| `d4-responsibility-explorer` | Five disclosures | A model selector (On-Prem / IaaS / PaaS / SaaS / FaaS) that highlights customer and provider layers on the 8-layer stack, with text owner labels (not colour only). |
| `d4-bursting-sim` | Four-column compact table | Demand slider from 100 to 1,000 rps. Private 500 and public 500 bars, bursting state, configurable threshold, and scale-back. |
| `d4-cloud-classifier` | Nine prediction disclosures | Checkboxes (Private, AWS, Azure, GCP, integration) that output the classification and reason, including the boundary cases. |
| `d4-sg-nacl-sim` | Four prediction disclosures plus an explanation | A rule toggle (SG inbound; NACL inbound/outbound ephemeral) with an animated request and return packet for client:49152 → server:443, showing where the packet is dropped. |

### Verification (after refinement)

Results are listed in the final report and in `objective-4-3-independent-review.md` (second review section).
- **Real headless Chrome:** the full 96-state matrix.
- **Emulated:** forced colours (`forced-colors: active` via CDP media emulation) and 200% zoom (DPR 2 at 640 CSS px). This is emulation, not a Windows High Contrast session or browser zoom.
- **Screenshots:**
  - `artifacts/reading-edit/domain-4/obj-4-3/after/`: 96 full-topic images.
  - `after/boundaries/`: 12 topic-transition images.
  - `after/emulated/`: 4 images.
  - Before refinement: `artifacts/reading-edit/domain-4/obj-4-3/refine-before/` (5 viewport captures taken during the read-through, before any edit: topic openings at 390, the deployment diagrams at 1440, and the SG/NACL cases with results visible). The full 96-image after-set from the first pass was regenerated in place, so this pass has no full-matrix before-set. `before/` remains the original Reading Note baseline.

### Independent review fixes (final refinement)

The second independent review returned one material finding: a dangling reference to the "Cloud Governance" diagram in 4.3.3. It also returned twelve minor findings. Resolutions are in `objective-4-3-independent-review.md`, under "Final refinement review". Changes visible to learners:
- The Data/IAM clarification moved into the 4.3.3 callout.
- The elasticity column now reads "Demand ÷ ความจุ".
- NAT64 is scoped to zonal mode, and regional-mode limits are stated.
- Path ③ now says "ผ่าน NAT gateway".
- Captions no longer say left/right.
- Disclosure wording is honest. The filler classifier case was removed, so there are now **19 disclosures**.
- "ตามสไลด์" was removed.
- Matrix labels wrap at "/".
- FaaS names are consistent.
- `table` and `info` icons were added.
- Three quiz items were tightened. The answer key and the 6/6/6/6 distribution are unchanged.

Deferred as cosmetic: aligning the stack rows; removing the remaining cross-topic icon overlaps; tidying the ~12px figcaptions at 1440; the duplicate hybrid figure.
