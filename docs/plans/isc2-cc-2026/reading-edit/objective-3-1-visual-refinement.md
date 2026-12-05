# Objective 3.1 visual hierarchy, semantic spacing and iconography refinement (Agent 03)

Status: see "Final status" at the end. Human acceptance has not been given. Objective 3.2 is being transformed by a separate Agent 03 session; this refinement touched only the Objective 3.1 slice.

Scope: the Objective 3.1 section of `content/isc2-cc-2026/reading-edit/domain-3.md` (topics 3.1.1–3.1.8). It changes layout, spacing and icons only. Academic content, the ten approved diagrams, the synthetic JSON record, the JSON Lines audit log, the source clarifications (C-1 to C-4) and the independent-review fixes (F1–F11) are preserved. See "Preservation evidence".

## 1. Design principles (reusable for Objective 3.2 and later)

Use these as the house rules for Agent 03 lessons. Each uses the shared spacing tokens in `css/reading-edit.css` (`--space-xs` 8, `--space-sm` 12, `--space-md` 16, `--space-lg` 24, `--space-xl` 32, `--space-2xl` 44). They are applied through inline `style` on lesson-local elements, because shared CSS is out of scope.

| Relationship | Rule | Value used |
|---|---|---|
| Topic boundary (major transition) | Topic `h3` gets a top hairline and more room above. The first topic after the objective title has no rule. | `margin-top: var(--space-2xl)` (44) + `padding-top: var(--space-lg)` (24) + `1px var(--line)` |
| New subsection | `h4` gets room above and stays tight to its own description. | `margin-top: calc(var(--space-xl) + var(--space-xs))` (40); 8px below (shared) |
| Separation between frameworks or protocol families | The second family in a pair starts with a larger gap. | `margin-top: var(--space-2xl)` (44) |
| Protocol inside a family | `h5` with an icon, closer than a subsection. | `margin-top: var(--space-xl)` (32), 8px below |
| Figures | Breathing room around diagrams; the caption stays attached. | `margin-block: var(--space-lg)` (24); caption gap 8 (shared) |
| Concept groups (icon-led) | Open columns without card borders. A top hairline separates items. | grid gap `24px 32px`; group margin `16px` above, `24px` below |
| Inside a concept item | Label, meaning and example stay close. | icon–label 10px; label → meaning 8px; meaning → example 8px |
| Exam guidance | Shared `reading-callout tip` with a graduation-cap icon, ending the topic it belongs to. | `margin-top: var(--space-xl)` (32) |
| Key takeaway / caution | Open line with a leading lightbulb or warning icon and the shared `re-takeaway` rule. | 24–32px above |

**Typography.** Kept unchanged: 16px body, 18px h3, 16px h4. Hierarchy comes from spacing, rules and icons, not from new type sizes.

**Iconography rules applied:**

1. **Literal semantic match only.** One icon vocabulary is used across the objective:
   - Identity and lifecycle: user, user-plus (Provisioning), user-minus (Deprovisioning / removing a person's access), key-minus (removing one entitlement while the person stays), user-x (Termination), refresh-cw (JML lifecycle), arrow-right-left (Mover / Role Change).
   - Access: key (Permission / Authorization / OAuth / Access Management), fingerprint (Authentication / IdP / OIDC), lock (Control).
   - Review and evidence: clipboard-check (Review), file-text (audit evidence / records), database (Directory), network (SAML federation).
   - Credentials and frameworks: id-card (identity record / SP 800-63), shield (CSF). The Smart Card subsection has no icon: the PIV photograph anchors it, and a card icon next to id-card looked alike (review F4).
   - Guidance and risk: warning (security risk), lightbulb (key point), graduation-cap (exam guidance).
2. **Colour carries a second meaning, never the only one.**
   - Blue: concept.
   - Amber: finding or risk.
   - Green: benefit or retained evidence.
   - Red: revocation.
   - Every icon sits beside a text label.
3. **Sizes follow the hierarchy.** 24px for concept-group anchors, 20px for headings, rows, takeaways and callouts. Everything is on a 24×24 grid with a 1.75 stroke, consistent with Lucide/Feather geometry.
4. **Decorative to assistive technology.** Every icon has `aria-hidden="true" focusable="false"`; the adjacent text carries the meaning.
5. **Not every heading gets an icon.** Headings for tables or plain prose (Disable/Delete/Lockout, ENR-D3-04, "How to apply", "Four benefits") are deliberately left plain.

**Composition rules applied.**
- Tables that list a small set of parallel concepts were turned into open icon-led groups. These are the Role/Permission/Access trio, the six findings, the four triggers, the Directory/IdP/Access Management trio and the four benefits. This also removes their horizontal scrolling on mobile.
- Tables whose last column truncated at 390px were also turned into stacked rows or open grids: JML stages, the five roles, account states, the session state table, the technology stack and the protocol comparison.
- Only three tables stay tables: the 3.1.6 scope table, the audit-log field table and the PoLP permission comparison. All three fit at 390px.
- No new cards were added. The only existing card is the Somkid scenario. Exam guidance uses the shared callout.

## 2. Topic-by-topic changes

| Topic | Spacing and hierarchy | Iconography and composition |
|---|---|---|
| 3.1.1 IAM & JML | 32px before the topic. New subsection "ห้ากิจกรรมหลักของ IAM" separates the definition from the activities. 40px before the JML and Somkid sections. Exam guidance moved to the end of the topic. | Five activity rows with Identity (user), Access (user-plus), Control (lock), Review (clipboard-check) and Remove (user-minus). JML heading uses refresh-cw. The JML stage table became three icon-led stage rows (Joiner user-plus, Mover arrow-right-left, Leaver user-minus), each showing "what IAM does" and "if done badly". Somkid card heading uses arrow-right-left (amber); its caution line uses a warning icon. Exam guidance is a graduation-cap callout. |
| 3.1.2 Roles | Topic rule. A new subsection names the Role/Permission/Access distinction. The figure gets 32px above. The five-role list has its own subsection. | The Role/Permission/Access table became three open icon-led columns: users, key, log-in. The five-role table became stacked role entries with text-labelled "สิทธิ์ที่จำเป็น" and "ไม่ควรได้" markers, which also removes the 390px truncation. The Finance Employee point became a lightbulb takeaway. |
| 3.1.3 Provisioning | Topic rule. Three icon-led subsections: activities, identity record and Smart Card credential. More room above the JSON label and the PIV figure. | Activity groups anchored by id-card (Create Identity) and key (Grant Required Access) as open columns. The record heading uses file-text. The credential heading is plain; the PIV photograph anchors it. The PIV image, caption and GAO attribution are unchanged. |
| 3.1.4 Access Review | Topic rule. Subsections for the findings, remediation, the Kant case and the audit evidence. A 32px gap before the closing takeaway. | The six-finding table became an open two-column grid with amber icons: key-plus, clock, ban, arrow-right-left, layers and unlink. Each finding is split into meaning, example and response, which also removes the mobile scroll. Kant's "why / detect / fix" paragraphs became icon rows (warning, clipboard-check, key-minus: Kant stays employed, only the excess entitlement is removed). Audit evidence uses file-text; the takeaway uses a lightbulb. |
| 3.1.5 Deprovisioning | Topic rule. Four plain or icon-led subsections in order: triggers, activities, account states, ENR-D3-04 and the surviving session. | The four-trigger table became an open 2×2 icon grid: Termination user-x, Resignation log-out, Role Change arrow-right-left, Contract Expiration calendar-x. The activities heading uses user-minus. The ENR-D3-04 pair is anchored by user-minus (red, revocation) and archive (green, retention). The session example is marked with a warning icon. |
| 3.1.6 Frameworks | Topic rule. A 44px gap between the SP 800-63 and CSF 2.0 subsections. Figures get 24px. | SP 800-63 uses id-card and CSF 2.0 uses shield. The non-sequential diagrams are unchanged. The "จำสอบ" line became a graduation-cap callout. |
| 3.1.7 Technology stack | Topic rule. 44px before "Federation และ SSO Protocols" and before AuthN vs AuthZ. Each protocol gets its own h5 with 32px above. The comparison table gets its own h5. | The technology table became three open columns: database, fingerprint, key. Protocol headings: SAML network, OAuth key, OIDC fingerprint. This reinforces OAuth = authorization and OIDC = authentication without changing any protocol relationship. "สูตรจำ" became a graduation-cap callout. AuthN vs AuthZ is now side by side (fingerprint vs key). |
| 3.1.8 Least Privilege | Topic rule. Plain or icon-led subsections for the example, exercise, practices and benefits. Exam guidance closes the topic. | The exercise heading uses list-checks. The four-benefit table became an open 2×2 grid with green icons: shield-alert, target, file-text and server. "จำสอบ" became a graduation-cap callout. |

## 3. Preservation evidence

Checked by script against the pre-refinement slice (`artifacts/reading-edit/domain-3/obj-3-1/refine-before/domain-3-before-refine.md`, sha256 `8fdcb2f5…`):

- The JSON Lines audit log `<pre>` line is byte-identical: five records, unchanged.
- The synthetic JSON identity record is byte-identical.
- All ten diagram SVGs (`d3-iam-dimensions` … `d3-oidc-concept`) are byte-identical.
- All eight `topic-3-1-*` anchors are unchanged.
- A word-level diff of the visible text shows that only table header labels were lost, plus the intro sentence "คำสามคำนี้ใช้คู่กันบ่อยแต่หมายถึงคนละสิ่ง", which became the heading "Role · Permission · Access ไม่ใช่คำเดียวกัน". Every added word is a new heading, a field label ("ตัวอย่าง", "ตอบสนอง", "ขอบเขตการถอน", "สิทธิ์ที่จำเป็น", "ไม่ควรได้", "บัญชีหลังจากนั้น"), or "เช่น".
- Two prose references to table layout were updated to match the new layout:
  - "ตารางแสดงสถานะทีละขั้น คอลัมน์ …" → "รายการด้านล่างแสดงสถานะทีละขั้น …"
  - "ตรงกับตารางขวา" → "ตรงกับรายการหลังย้าย". The right-hand panel stacks below on mobile, so "right" was wrong there.
- Everything outside the Objective 3.1 slice of `domain-3.md` was byte-identical before and after each splice. Objective 3.2 was being edited concurrently by another session; the splice tool re-reads the live file and replaces only the 3.1 slice.

## 4. Decisions made without explicit user guidance

- **Icon policy tension.** `visual-patterns.md` says "default to no icon". This brief explicitly asks for meaningful icons, so the user's instruction was followed within the skill's other rules:
  - literal semantic match
  - one stroke family
  - `aria-hidden`
  - colour never used alone

  Plain prose and table headings were left without icons. The Master Authoring Guide was not edited; this tension should be resolved by its owner.
- **Icon geometry.** No icon library exists in the repository. Icons are inline SVG paths on a 24×24 grid with a 1.75 stroke, following Lucide (ISC) / Feather (MIT) outline geometry, the same inline pattern Domain 1 already uses. `key-plus` and `key-minus` are compositions of Lucide primitives. No dependency, sprite, raster or shared JS was added.
- **Tables turned into stacked or grid layouts.** Six tables became open icon groups or stacked rows: Role/Permission/Access, the five roles, JML stages, the six findings, the four triggers and the four benefits. Two more followed: technology stack, and protocol comparison (three-column grid on desktop, stacked on mobile). So did the account states and the session state table.

  The motive was the 390px finding: these tables truncated their last column with no scroll cue (independent review F7). This fixes the problem locally rather than in the shared table wrapper.

  Tables kept as tables: the scope table in 3.1.6, the log field table, and the PoLP permission comparison. All three are short enough to fit at 390px.
- **Exam guidance moved.** In 3.1.1 the exam point was placed after the Somkid scenario, so the topic ends with its guidance instead of interrupting the JML → scenario sequence.
- **Status markers.** "ไม่ควรได้" in the role list uses the existing `re-status is-denied` style. It means "should not be granted", not a runtime denial, and the text label carries that meaning.

## 5. Shared infrastructure limitations and proposals

| Limitation | Effect | Minimal shared proposal (owner: shared Reading Note (Edit) CSS) |
|---|---|---|
| Reading-edit `h3` gets only 24px above (`--re-h3-before`) and `h4` 32px, with no semantic topic boundary | Every Objective 3.1 heading needs inline spacing styles | Add `.reading-edit-content h3[id^="topic-"] { margin-top: var(--space-2xl); padding-top: var(--space-lg); border-top: 1px solid var(--line) }`, plus an `h4` rule at 40px |
| No icon-label or open-group component | Inline `display:flex` and open-grid styles repeat on many lines | Add `.re-icon-label`, `.re-icon-row` and `.re-compare.is-open` classes reusing the same tokens |
| `.reading-table-wrapper` has no scroll cue and is not keyboard-focusable | Wide tables are hard to discover on mobile and with the keyboard (independent review F7) | Add `tabindex="0"`, a fade or shadow edge cue, and an accessible name in `markdown-parser.js` / CSS |
| `.re-status` has no warning variant | Amber states need an inline border colour plus a dashed start border so they are not told apart by colour alone (review F3) | Add `.re-status.is-warning` with a dashed or patterned marker |

## 6. Remaining limitations

- Screen-reader speech, native browser zoom and forced-colors mode were not tested.
- Icons rely on `currentColor` set inline; in forced-colors mode they will follow system colours.
- The PoLP permission table and the 3.1.6 scope table remain tables and were checked to fit at 390px.

## 7. Browser verification

All runs used Chrome (Playwright via `tools/qa-domain-3-obj-3-1.mjs`) against the source tree on port 5301 unless noted. Final run is after the round-3 review fixes.

| Check | Result |
|---|---|
| Full matrix `--wide` (8 topics × light/dark × 1440 sidebar open and collapsed, 1024, 768, 640, 390, plus 1920 and 1280: the 96-state matrix + 32 wide states) | PASS — 128 states, 6 keyboard disclosures, reload keeps the hash and top offset (36 → 36), 0 console errors, 0 network failures |
| Icon check (every state) | 960 icon instances, 33 distinct names, all `aria-hidden` and not focusable, minimum size 20px, maximum misalignment 2px between icon centre and first text line |
| Diagram text | Minimum rendered SVG text 12.57px (approved diagrams unchanged; see review F8) |
| Page overflow / clipped SVG / escaped markup | None in any state |
| Content contract `tools/verify-reading-edit-contract.mjs --domain=1..5` | PASS on final content — 29 + 34 + 20 + 28 + 40 = 151 anchors, original source hashes verified |
| Loader tests `tools/reading-edit-loader.test.mjs` | 3/3 PASS on final content |
| `dist` build (250 files) + shared verifiers, after round 3 | PASS — `verify-reading-edit-browser --dist --domain=3` (cold entry, domain switch, reload, back, stylesheet isolation, no browser errors); `--objective-navigation` (19 objectives / 124 topics / 36 transitions, keyboard, progress, four layout states); `qa-domain-3-obj-3-1 --dist --quick` (32 states) |

Measured gaps (1440 and 390, median): topic `h3` 24 → 44px (3.1.1 keeps 32px after the objective title), subsection `h4` 32 → 40–44px, protocol `h5` 32px.

Topic height in px (before → after):

| Topic | 1440 | 390 |
|---|---|---|
| 3.1.1 JML | 2754 → 3034 | 4017 → 4246 |
| 3.1.2 Roles | 1617 → 1744 | 2803 → 2640 |
| 3.1.3 Provisioning | 2192 → 2228 | 3431 → 3512 |
| 3.1.4 Access Review | 3095 → 3405 | 4799 → 5452 |
| 3.1.5 Deprovisioning | 2187 → 2435 | 3963 → 4030 |
| 3.1.6 Frameworks | 1953 → 2126 | 2660 → 2886 |
| 3.1.7 Technology | 3400 → 3639 | 4860 → 5694 |
| 3.1.8 Least Privilege | 2024 → 2089 | 3150 → 3226 |

Growth comes from topic and subsection spacing and from tables becoming stacked rows on mobile (no horizontal scrolling is now needed for them). 3.1.2 got shorter at 390px because the five-role table no longer forces wrapped cells.

## 8. Independent review

An independent read-only reviewer (separate agent context, `$educational-content-reviewer`) inspected the round-2 captures and the diff. Verdict: **Ready for human acceptance**, no P0/P1. This is not author self-review.

| # | Severity | Finding | Disposition |
|---|---|---|---|
| F1 | P2 | This report's composition rules said several converted tables "stay tables" | Fixed (§1) |
| F2 | P2 | Kant's "แก้ไขอย่างไร" row used user-minus, implying removal of the person | Fixed: key-minus |
| F3 | P3 | In light mode the amber "excessive" status bar reads close to red | Fixed: amber bars also use a dashed start border (non-colour cue) |
| F4 | P3 | id-card and smart-card icons look alike | Fixed: smart-card heading icon removed; the PIV photo anchors the section |
| F5 | P3 | 3.1.7 intro runs into the technology group with ~16px | Fixed: 24px |
| F6 | P3 | Finance→IT example crowds the four-step list | Fixed: 24px above the list |
| F7 | P3 | Somkid before/after panels stretch to equal height | Fixed: `align-items:start` |
| F8 | P3 | Approved diagrams render labels at ~10–12px at 390px (Kant tags, architecture, OAuth) | Out of scope: approved SVGs are protected. Tracked as an open finding for a diagram-owner pass |

Not verified by the reviewer: measured spacing (covered by §7), WCAG contrast, screen reader, zoom, forced colors.

## 9. Evidence and manifest

Evidence (`artifacts/reading-edit/domain-3/obj-3-1/`):
- `refine-before/` — pre-refinement baseline: 128 states + detail captures, `qa-metrics.json`, `domain-3-before-refine.md` (sha256 `8fdcb2f5…`).
- `refine-round1/`, `refine-round2/` — intermediate rounds (round 1 showed 12–15px icon misalignment on wrapped labels, fixed in round 2).
- `refine-after/` — final captures and `qa-metrics.json` (icons, gaps, overflow, SVG text).

Files changed by this refinement:
- `content/isc2-cc-2026/reading-edit/domain-3.md` — Objective 3.1 slice only.
- `tools/qa-domain-3-obj-3-1.mjs` — Agent 03-owned QA: `--wide`, icon and gap checks.
- `docs/plans/isc2-cc-2026/reading-edit/objective-3-1-visual-refinement.md` — this report (new).
- `docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md` — the eight `topic-3-1-*` rows only (Evidence / Open Findings).
- `artifacts/reading-edit/domain-3/obj-3-1/refine-*` — evidence (new).

Not changed: shared CSS/JS/parser/renderer/navigation, the Master Authoring Guide, original sources and Reading Notes, other domains, Objective 3.2, the Domain 3 review, the tracker's 3.2 and summary rows. Nothing was committed.

## 10. Protected-scope verification

- Every write to `domain-3.md` went through a splice script that re-read the live file, aborted unless the current 3.1 slice equalled the last applied slice, and replaced only the bytes between the `id="obj-3-1"` and `id="obj-3-2"` section lines. Bytes before the slice (668) were identical in every splice; bytes after it (Objective 3.2 onward) were carried over from the live file at write time, so concurrent 3.2 edits were preserved (the tail grew from 46,011 to 142,622 bytes during this work because of the other session).
- After the final splice the live 3.1 slice equals the expected applied slice exactly.
- Parser check of the final slice: 0 escaped tags, 0 raw `**`, 60 icons, 25 h4, 4 h5, 4 callouts.

## Final status

**Objective 3.1 — Ready for Human Acceptance.** Human acceptance has not been given and is pending. Objective 3.2 was not started or modified by this refinement.
