# Objective 3.1 educational transformation (Agent 03)

Status: see "Final status" at the end. Human acceptance has not been given.

Scope: `content/isc2-cc-2026/reading-edit/domain-3.md`, Objective 3.1 section only (`obj-3-1`, eight topics). Lead paragraph, Objective 3.2 and the Domain 3 review are byte-identical to the baseline. Source-to-production coverage: [domain-3-coverage.md](domain-3-coverage.md). Independent review: [objective-3-1-independent-review.md](objective-3-1-independent-review.md).

## Educational design per topic

| Topic | Learning decision | Representations |
|---|---|---|
| 3.1.1 IAM & JML | IAM answers who / what / under what conditions over a lifecycle where Mover is optional and repeatable and review is continuous | `d3-iam-dimensions` three-dimension figure; five-activity definition rows labelled as a mnemonic; `d3-jml-lifecycle` (Mover side loop, direct Active→Leaver path, dashed review rail); JML stage/action/risk table; Somkid before/after permission panels with text status |
| 3.1.2 Roles | Access follows defined job function, defined once per role | Role/Permission/Access table; `d3-role-alignment` chain; full five-role table plus "should not receive automatically" line from D3 Example |
| 3.1.3 Provisioning | Provisioning = create identity + grant required access, after verified need and policy approval | Two-group activity map (no numbering); synthetic JSON identity record with field notes and bounded interpretation; original GAO PIV photograph |
| 3.1.4 Access Review | Justified access decays; reviews find six overlapping findings; remediation is Review → Decision → Apply → Verify | Findings table with distinct examples; Finance-to-IT `re-steps`; `d3-kant-privilege-timeline`; synthetic JSON Lines governance log with field table and proves / does-not-prove paragraph |
| 3.1.5 Deprovisioning | Withdraw unjustified access; partial for role change, full for leavers; revocation and evidence retention are separate obligations | Trigger table with scope column; activity rows (order not fixed); Disable/Delete/Lockout table; ENR-D3-04 parallel comparison; surviving-session state table and self-check |
| 3.1.6 Frameworks | SP 800-63 is digital-identity guidance; CSF 2.0 is enterprise risk management with IAM in PR.AA | Scope table; `d3-sp80063-areas` (spokes, no arrows); `d3-csf-functions` (Govern at centre, no sequence arrows, Protect/PR.AA highlighted) |
| 3.1.7 Technology stack | Directory stores, IdP authenticates, access platform enforces; SAML / OAuth / OIDC solve different problems | Capability sentence; technology table; LDAP-as-protocol paragraph; `d3-iam-stack`; `d3-saml-concept`, `d3-oauth-roles`, `d3-oidc-concept`; comparison table; AuthN vs AuthZ with self-check |
| 3.1.8 Least Privilege | Minimum necessary means sufficient, not zero | Illustrative Security Analyst before/after table; four-option disclosure exercise (none, insufficient, excessive, sufficient); practices rows; bounded benefits table |

## Decisions made without explicit user guidance

- Interactive demonstrations (session revocation, permission selection) were not built as scripted widgets: the shared parser rejects `input`, `button`, `script` and inline handlers, and the brief forbids new shared JavaScript. Native `<details>` disclosures (keyboard operable, reset by closing) and a static four-state table were used instead.
- Layout tweaks use inline `style` attributes on Objective 3.1 figures (no shared CSS edits). The amber "still risky" marker in the session table uses an inline border colour because the shared `.re-status` has no warning variant.
- SVGs use a 420-unit portrait viewBox with ≥16-unit text so labels stay ≥12.5px at the 330px mobile column.
- The Kant case was moved out of a padded card so its timeline gets full mobile width.
- ENR-D3-04 "immediately" was kept and anchored to the authorized effective time; "must absolutely not be destroyed" became "must not be deleted as part of revocation; retain per policy and law" (clarification C-3).
- Generated diagrams `iamLifecycle` and `nistSp80063Framework` are no longer referenced from Objective 3.1; the generator file is untouched.
- An agent-owned QA script `tools/qa-domain-3-obj-3-1.mjs` was added because the shared teaching matrix in `verify-reading-edit-browser.mjs` is hard-coded to Domain 1 and is shared-owner territory.

## Academic clarifications

C-1 SAML scope, C-2 OAuth token format, C-3 ENR-D3-04 retention wording, C-4 PIV key protection. Details and authorities are in the coverage ledger.

## Browser verification

Tool: `node tools/qa-domain-3-obj-3-1.mjs [--dist] --screenshots=artifacts/reading-edit/domain-3/obj-3-1/after` (headless Chrome via CDP).

- Matrix: 8 topics × Light/Dark × 1440 (sidebar open), 1440 (collapsed), 1024, 768, 640 (viewport simulation of 200% reflow at 1280), 390 = 96 states. Checks: no page overflow, no escaped markup, every SVG has `role="img"` and `aria-label`, minimum rendered SVG text ≥12px, no clipped or substantially overlapping SVG text.
- Keyboard: all six disclosures open and close with Enter and show a visible focus outline.
- Reload: a topic route returns to the same position after reload.
- Visual inspection: full-topic captures and focused figure captures were opened and inspected at 1440 and 390. Three tight labels were found by eye and corrected; one semantic colour error was corrected (see below).
- Not tested: native browser zoom (Ctrl +) and live screen-reader speech.

Corrections found by visual inspection: SAML browser sub-label overflowed its box; OIDC user sub-label touched its border; "Access Management" title crowded its box; the session table showed the surviving-session state with a green "allowed" marker, now amber "ยังเสี่ยง"; the Least Privilege and session tables were shortened to reduce mobile horizontal scrolling. Earlier, all SVGs failed the 12px threshold at 390px (11.8px) and were enlarged.

## Test results

| Suite | Result |
|---|---|
| `verify-reading-edit-contract.mjs --domain=1..5` | PASS — source hashes and 151 anchors |
| `reading-edit-loader.test.mjs` | PASS 3/3 |
| `build-production.mjs` | Built dist, 250 files (first post-remediation attempt failed with EPERM renaming the temporary build folder to `dist`, consistent with a transient OneDrive lock; the immediate retry succeeded unchanged) |
| `verify-reading-edit-browser.mjs --dist --domain=3` | PASS — cold entry, domain switch, reload, back, stylesheet isolation, 768px / 16px in 12 layout states, no browser errors |
| `verify-reading-edit-browser.mjs --dist --objective-navigation` | PASS — 19 objectives, 124 topics, 36 transitions, reloads, reviews, keyboard (run before review remediation; remediation changed only Objective 3.1 content, re-covered by the domain-3 verifier and QA rows) |
| `qa-domain-3-obj-3-1.mjs` (repo, full matrix) | PASS — 96 states |
| `qa-domain-3-obj-3-1.mjs --dist --quick` | PASS — 32 states |

Baseline for comparison: `qa-domain-3-obj-3-1.mjs` on the untouched lesson passed 96 states (generated diagrams have no `svg[id]`, so the SVG checks did not apply).

## Protected-scope verification

`git status` shows only: `content/isc2-cc-2026/reading-edit/domain-3.md` (modified), and new `docs/plans/isc2-cc-2026/reading-edit/domain-3-coverage.md`, this report, the review report, `tools/qa-domain-3-obj-3-1.mjs`, and `artifacts/reading-edit/domain-3/obj-3-1/`. Original sources keep their hashes. No CSS, JS, parser, metadata, Sidebar, Top Bar, other-domain or Objective 3.2 bytes changed. No concurrent agent changes were present in the working tree during this task.

## File manifest

Modified: `content/isc2-cc-2026/reading-edit/domain-3.md` (Objective 3.1 section only); `docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md` (Domain 3 rows only).

Created: `docs/plans/isc2-cc-2026/reading-edit/domain-3-coverage.md`, `objective-3-1-transformation.md`, `objective-3-1-independent-review.md`; `tools/qa-domain-3-obj-3-1.mjs`; `artifacts/reading-edit/domain-3/obj-3-1/` (`before-domain-3.md`, `baseline-hashes.txt`, `before/`, `after/`).

## Known limitations

- No true interactive widgets (parser constraint); static and disclosure alternatives are used.
- At 390px the findings, roles and protocol tables scroll horizontally inside the shared `reading-table-wrapper`, and the three-column JML table starts its third column off-screen with no visible scroll cue. Keyboard focus on the wrapper and a scroll cue are shared CSS/parser concerns, so they are left to that owner.
- The smallest SVG text is 16 viewBox units, about 12.6px at 390px. That meets the 12px floor, but the reviewer suggests larger labels.
- The amber and red status hues are close (F9, P3). Every status also has a text label.
- Not tested: 1280/1920 widths and forced-colors mode.
- Native zoom and screen-reader speech are untested.

## Independent review remediation

Round 1 returned NEEDS REVISION, with two P1 findings (SVG text contrast; the SAML assertion path skipped the browser) and several P2/P3 findings.
- P1 F1–F2: fixed.
- P2 F3–F6: fixed.
- P2 F7–F8: partly fixed.
- P3 F10–F11: fixed.
- P3 F9: deferred.

After that, the full QA (96 states), the contract check, the build, the domain-3 verifier and the dist quick QA were all re-run and passed. Round 2 returned READY FOR HUMAN ACCEPTANCE with no new issues. Details: [objective-3-1-independent-review.md](objective-3-1-independent-review.md).

## Final status

**Objective 3.1 — Ready for Human Acceptance.** Human acceptance has not been given. Objective 3.2 was not started.
