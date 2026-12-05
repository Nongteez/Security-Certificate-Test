# Objective 3.2 — Educational Content Transformation Report (Agent 03)

**Status: Objective 3.2 — Ready for Human Acceptance.** Human acceptance is pending. The Domain 3 Review was not started.

- **Scope:** `obj-3-2` in `content/isc2-cc-2026/reading-edit/domain-3.md`, eight topics (`topic-3-2-logical-controls`, `-sod`, `-polp-vs-sod`, `-dac`, `-mac`, `-rbac`, `-abac`, `-models-matrix`). All h3 anchors are unchanged.
- **Related records:** source coverage in `domain-3-coverage.md` (Objective 3.2 ledger and clarifications C-3.2-1..13); independent review in `objective-3-2-independent-review.md`.

## 1. Method

1. **Phase A — audit and baseline.**
   - Read the original section, the slide source, the knowledge map (KNOW-D3-016..022, R09–R13, R21) and the three generated diagrams.
   - Captured the before state: `artifacts/.../obj-3-2/before/` holds screenshots, `qa-metrics.json` and `source-hashes.txt`.
   - The baseline matrix showed 128 states with 112 failures. Every failure was an H3 gap of 24 px, below the 40 px target.
2. **Phase B — implementation.**
   - The section is produced by an authoring generator, `artifacts/.../obj-3-2/authoring/build-obj-3-2.mjs`.
   - The generator splices only between the `obj-3-2` and `domain-3-review` section tags. The prefix (all of Objective 3.1) and the review suffix are checked to stay byte-identical on every splice.
   - The ABAC policy, its requests and the biometric data have a single source in the generator, so the prose, the chart and the demos cannot drift apart.
3. **Phase C — Chrome verification** (section 5).
4. **Phase D — independent review in two rounds** (`objective-3-2-independent-review.md`).
5. **Phase E — regression** (section 6).

## 2. Per-topic design

| Topic | Core representation | Interaction / exercise | Key accuracy safeguards |
|---|---|---|---|
| 3.2.1 Logical vs Physical | Compare cards split by *what is protected*. Biometric dual-use rows. `d3-biometric-tradeoff`: strictness on the x-axis, FAR (solid red) falls, FRR (dashed amber) rises, CER/EER marked at B; synthetic. Vault vs airport compare. Approved vs observed table with re-test. | `details name="d3-bio-threshold"` with A/B/C; synthetic bars match the chart (8/1, 3/3, 0.5/9 %). | Not "software-only". Type I/II qualified by the null hypothesis. CER is a comparison metric, not an optimal operating point. Guards restored. |
| 3.2.2 SoD | `d3-sod-workflow`: A request → B approve/pay → C or system records/reconciles. Duty boundaries. ✗ self-approval arc ends at B's Approval step. | — | "Reduces", not "guarantees". Collusion is a stated limit. "Three people" is illustrative only (≥2 by risk). |
| 3.2.3 LP / SoD / NtK | `d3-control-dimensions`: vertical (privilege on one account), horizontal (chained steps), Need-to-Know (data scope). Full table: Focus, Core Rule, Primary Risk Mitigated, Exam Keyword Triggers. | — | LP keeps sufficient access. NtK is distinct from permission level. The principles combine. Added NtK triggers are labelled. |
| 3.2.4 DAC | ACL table (Owner, User A/B/C). NTFS caveat. Synthetic Linux `ls -l` / `chmod g+w` artifact with a field table. | `details name="d3-dac-share"`, four owner actions (none, Read, Read+Write, external share refused). | Owner authority bounded by system and organizational policy. ACLs not exclusive to DAC. No-entry ≠ explicit Deny. |
| 3.2.5 MAC | `d3-mac-levels`. `d3-mac-decision`: Clearance + Label + Need-to-Know → central policy → permit/deny, with a neutral note that the owner cannot change it. | Four MAC cases under a stated simplified read policy. | Clearance alone is insufficient (R12/R13). SELinux is mainly type enforcement. A higher clearance is not automatic access. |
| 3.2.6 RBAC | Users → Roles → Permissions strip. `d3-rbac-relation` (many-to-many, synthetic). Hospital and ERP rows. HR Manager / IT Staff / Finance Employee. The 20 new Finance employees. | — | Roles ≠ approvers. Role Explosion vs Overprivileged Role are kept separate. No "most widely used" claim. |
| 3.2.7 ABAC | `d3-abac-evaluation`: grouped inputs (Subject, Resource, Environment, Device, Requested Action) → Policy Evaluation; separate Policy box (authored by administrators); permit/deny → enforcement. Exact pseudocode, labelled illustrative (not XACML). Enrichment callout. | `details name="d3-abac-request"`, six preset requests with per-condition pass/fail and outcome. | Action always evaluated. Attribute categories are not universal. ABAC ≠ Zero Trust. Evaluation ≠ administration. |
| 3.2.8 Models | Four basis cards. Full five-column matrix ("Decision Basis / Authority"). Hospital scenario: Dr. Somchai `Research_2026.docx` (DAC), Dr. Somkiat Top Secret without Need-to-Know (MAC), Emergency Nurse vs Cardiologist (RBAC), nurse tablet 08:00–16:00 vs personal phone 22:00 (ABAC). | Five model-identification items, including a hybrid RBAC+ABAC case. | The models coexist. Every model has system enforcement. |

## 3. Semantic spacing, hierarchy and iconography

| Relation | Target | Implementation | Measured |
|---|---|---|---|
| Between topics (H3) | 40–48 px | `--space-2xl` (44) + `--space-lg` padding + rule (first topic: `--space-xl`) | 44 px (before: 24) |
| Major sub-section (H4) | 32–40 px | `--space-xl` / `--space-2xl` | 32–44 px |
| Figure block | 24–32 px | `margin-block: --space-xl --space-lg` | — |
| Group items | 16 / 24 px | `re-compare` gap `--space-lg --space-xl`; rows `--space-md` | — |
| Label → body | 8–12 px | `--space-xs` | — |

- **Icons:**
  - 76 inline Lucide/Feather-geometry outline icons (24-unit grid, stroke 1.75, `aria-hidden`, `focusable=false`) on headings, concept cards, key lines and the rows whose icon carries meaning.
    - Per topic: 3.2.1 15, 3.2.2 8, 3.2.3 6, 3.2.4 5, 3.2.5 7, 3.2.6 13, 3.2.7 9, 3.2.8 13.
  - **How the count changed.**
    - Round 1 of the review cut icons from 80 to 58 to remove duplicated meanings.
    - The final visual pass restored the meaning-bearing ones:
      - the logical/physical biometric rows (`monitor` / `building`);
      - the ABAC attribute rows, which mirror the diagram's boxes (`user`, `file-text`, `globe`, `laptop`, `mouse-pointer`);
      - the three-principle rows (`key` = permissions, `users` = several people, `file-search` = needed data);
      - the SoD benefit cards (`banknote`, `circle-alert`, `ban`, `shield-alert`);
      - the RBAC benefit cards (`refresh-cw`, `copy`, `trending-up`, `user-plus`).
    - Only the hospital-role rows stay without icons, because the role names already carry the meaning and no glyph fits a pharmacist without being decorative.
  - Each glyph has one meaning, e.g. `merge` = coexist, `list-checks` = try-it, `sliders` = ABAC, `layers` = Role Explosion, `key` = permissions, `target` = what SoD achieves, `shield-check` = well-defined role, `graduation-cap` = exam note.
- **Diagram typography and composition (final visual pass).**
  - Every SVG text size was raised by one viewBox unit (secondary text 16, labels 17–18). Secondary SVG text now renders at about 13 px on a 390 px phone, up from 12.38 px.
  - Layouts were adjusted so nothing collides at the larger size:
    - SoD: the ✗ arc moved clear of the role line.
    - MAC levels: narrower bars, plus an explicit low → high sensitivity arrow; the "สูง" label had overlapped the Top Secret bar.
    - RBAC: the footnote moved below the boxes.
    - ABAC: the Policy box was widened.
    - 3.2.3: the "เกินงาน / พอดีกับงาน / จำเป็น" labels moved clear of the blocks and cutoff line.
  - The biometric curves now use monotone cubic interpolation, so FAR falls and FRR rises strictly; this was verified numerically on the production path.
  - Tone follows the `--re-viz-*` tokens. Meaning is never colour-only: status chips carry text, and FRR uses a dash pattern.
- **Narrow tables:** the four- and five-column tables are preceded by a scroll hint and sit in focusable scroll regions.

## 4. Interaction decisions (static alternatives)

The shared parser and CSP permit no `input`, `button` or `script`. Adding a shared JavaScript capability is outside Agent 03's authority. Each requested demo was therefore built from native exclusive `<details name>` groups with preset states:
- Each group is keyboard-operable.
- Only one option is open at a time.
- Closing the open option resets the group.

The groups are:
- **Biometric threshold:** A/B/C presets in place of a free slider.
- **DAC permission demo:** four owner actions.
- **ABAC evaluator:** six requests. QA re-parses the rendered pseudocode, re-evaluates each `data-abac-request`, and checks that every pass/fail mark and outcome agree (6/6).

A free slider or an attribute-toggle evaluator would need a shared, shell-owned JavaScript component. That is recorded as a limitation, not implemented.

## 5. Verification (Chrome DevTools Protocol, `tools/qa-domain-3-obj-3-2.mjs`)

- **Full matrix: PASS, 128 states.** Eight topics × light/dark × 1440 / 1440 with collapsed sidebar / 1024 / 768 / 640 / 390 / 1920 / 1280. Each state checks:
  - no page overflow and no escaped elements;
  - minimum SVG text ≥ 12 px (now about 13 px at 390; see section 3);
  - icon a11y attributes, size ≥ 16 and first-line alignment;
  - H3 ≥ 40 / H4 ≥ 24 gaps;
  - focusable scrolling tables;
  - 0 console errors and 0 failed requests.
- **Keyboard:** 22 disclosures operable with Enter.
- **Exclusive groups:** the 3-, 4- and 6-option groups each keep a single option open.
- **ABAC:** 6/6 consistent with the pseudocode.
- **Forced colors (1440) and 200 % zoom** (640 CSS px at DPR 2): 16 captures, no overflow.
- **Reload:** the deep link to `topic-3-2-models-matrix` restores to top 36 px, with anchors and the next-objective link intact.
- **Built site (`dist/`):**
  - `verify-reading-edit-browser --dist --domain=3` PASS
  - `--objective-navigation` PASS (19 objectives / 124 topics / 36 transitions). In the final regression one run timed out waiting at Domain 5 `obj-5-3`, outside this scope. An immediate re-run on the same build passed, and an earlier run had also passed. This is recorded as a timing flake in the shared verifier.
  - `qa-domain-3-obj-3-2 --dist --quick` PASS
- **Final run against the final content** (2026-12-05, `set -o pipefail`, overall exit 0):
  - full matrix PASS: 128 states, 22 keyboard disclosures, reload 36 px;
  - `build-production` built 250 files;
  - dist Domain 3 PASS; dist objective navigation PASS; dist Objective 3.2 quick PASS (32 states);
  - contracts PASS for domains 1–5;
  - loader 3/3;
  - Objective 3.1 QA quick PASS (32 states), as a neighbour regression.
- **Last change** (the R3-1 icon swap on the SoD heading):
  - SoD topic re-run across all 16 widths and themes PASS;
  - rebuild PASS;
  - dist Domain 3, objective navigation and Objective 3.2 quick PASS;
  - Domain 3 contract PASS.
- **Generator parity:** `build-obj-3-2.mjs` reproduces the production file byte-for-byte, and the archived copy in `authoring/` is current.
- **FRR/FAR monotonicity:** a 400-step numeric sampling of the production SVG path gives FAR 0 rising steps and FRR 0 falling steps. Values at A, B and C are 8/1, 3/3 and 0.5/9 %, matching the demo.
- **Served-site evidence:** the built site was served locally from `dist/` on `http://127.0.0.1:5310` (`.claude/launch.json`, Python `http.server`) and inspected in the in-app Chrome browser.
  - The served `obj-3-2` slice SHA-256 prefix `9d6b7813f22f05aa` equals both the source and `dist`.
  - After a full reload the page renders 76 icons, the `target` icon in the "SoD ช่วยอะไร" heading, the moved SoD arc and the RBAC benefit icons.
  - A hash navigation inside the single-page app keeps the previously loaded content, so a **full reload** is needed to see new content.
- **Visual inspection by the author:**
  - every topic's full capture at light-1440;
  - RBAC at dark-390;
  - every figure detail at 390 after the final pass;
  - the live served page.

  The independent reviewer's coverage is listed in the review record.

## 6. Regression and protected scope

- `verify-reading-edit-contract` passes for domains 1–5, with original source hashes verified. `reading-edit-loader.test.mjs` passes 3/3. `build-production` succeeds.
- The Objective 3.1 slice and the Domain 3 Review slice are byte-identical before and after every Objective 3.2 splice. Objective 3.1 is being edited concurrently by its own session; its edits were preserved and never touched.
- No changes to:
  - original Reading Notes or academic sources;
  - shared CSS, JS, parser, renderer, navigation, typography or icon infrastructure;
  - other domains, Learning Slides, Quiz, Vocabulary, Question Banks or progress schemas.
- No dependencies and no raster images were added. No real credentials or personal data were used: names, files and logs are synthetic and labelled.
- `js/core/diagram-generator.js` is untouched. Its three 3.2 diagrams are simply no longer referenced from this objective.

## 7. Manifest

| Path | Change |
|---|---|
| `content/isc2-cc-2026/reading-edit/domain-3.md` | `obj-3-2` section replaced (production) |
| `tools/qa-domain-3-obj-3-2.mjs` | New, Agent 03-owned focused QA |
| `artifacts/reading-edit/domain-3/obj-3-2/before/` | Baseline section, hashes, captures, metrics |
| `artifacts/reading-edit/domain-3/obj-3-2/after/` | Final captures (topics, figure details, forced, zoom200), `qa-metrics.json` |
| `artifacts/reading-edit/domain-3/obj-3-2/authoring/` | `build-obj-3-2.mjs` generator and `icons32.mjs` icon geometry (provenance) |
| `docs/plans/isc2-cc-2026/reading-edit/domain-3-coverage.md` | Objective 3.2 ledger, clarifications, limitations added |
| `docs/plans/isc2-cc-2026/reading-edit/objective-3-2-transformation.md` | This report |
| `docs/plans/isc2-cc-2026/reading-edit/objective-3-2-independent-review.md` | Review record |
| `docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md` | Rows `topic-3-2-*` and the Domain 3 summary row only |
| `.claude/launch.json` | New. Local preview of `dist/` on port 5310 for in-app browser verification; not part of the site |
| `dist/` | Regenerated by `tools/build-production.mjs` (build output) |

## 8. Limitations and decisions for the human reviewer

1. **Static demos** (section 4). A real slider or attribute-toggle evaluator needs a shared JavaScript capability owned by the shell maintainers.
2. **Raw-artifact wrapping.** At 390 px, the shared `.re-raw-log` wraps `q3-budget.xlsx` at its hyphen and wraps the pseudocode without a hanging indent. All content is readable. Changing it would be a shared-CSS change.
3. **Reviewer coverage.** Across rounds 1–3 the reviewer opened every topic's capture at least at one width. The captures not opened in round 3 are listed in the review record.
4. **Linux permission table at 390 px** (R3-2). It is cramped and needs horizontal scrolling inside its focusable region. This comes from shared table styling.
5. **Not deployed.** Nothing is committed or pushed. The Vercel site builds `dist` from GitHub (`vercel.json`), so the deployed site shows none of this work until it is committed, pushed and deployed after human acceptance.
6. **Clarifications needing confirmation:** C-3.2-1, the guards wording (restored to the source meaning, with badges added), and C-3.2-3, the Type I/II convention.
7. **Generated diagrams.** `biometricSensitivityCurve`, `leastPrivilegeVsSod` and `accessControlModels` are no longer used by Objective 3.2. Whether to retire them is a shared-owner decision.
