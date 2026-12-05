# Objective 3.1 independent review

Reviewer: a separate read-only agent context loaded with `.agents/skills/educational-content-reviewer/SKILL.md`. It did not author the lesson and changed no files. Author self-checks are recorded in [objective-3-1-transformation.md](objective-3-1-transformation.md), not here.

Scope reviewed: Objective 3.1 in `content/isc2-cc-2026/reading-edit/domain-3.md` (topics 3.1.1–3.1.8), compared with `content/isc2-cc-2026/reading/domain-3.md`, the sources under `ISC2 Update 2026/Domain 3/`, the coverage ledger [domain-3-coverage.md](domain-3-coverage.md), and the captures in `artifacts/reading-edit/domain-3/obj-3-1/after/`.

## Round 1 — verdict: NEEDS REVISION

There were no P0 findings, and every semantic criterion in the brief passed:
- Mover is optional and repeatable.
- Review runs throughout the lifecycle.
- Provisioning activities are not presented as a sequence.
- There are six access-review findings.
- Revocation is kept separate from retention (ENR-D3-04).
- SP 800-63 A/B/C are not shown as a sequence.
- CSF 2.0 has Govern at the centre and PR.AA under Protect.
- LDAP is described as a protocol.
- OAuth is not described as authentication.
- Token formats are not assumed.
- ID tokens and access tokens are distinguished.
- Least Privilege keeps sufficient access.

| ID | Sev | Finding | Disposition |
|---|---|---|---|
| F1 | P1 | SVG secondary text used `--text-muted` (light theme contrast about 3:1) | Fixed: every Objective 3.1 SVG fill now uses `--text-dim` |
| F2 | P1 | The SAML figure drew the assertion going straight from the IdP to the SP, skipping the browser | Fixed: redrawn as IdP → browser → SP with a bracket and a caption |
| F3 | P2 | Identity Proofing was described as always required | Fixed: now says it depends on the IAL and that self-asserted identity is allowed where appropriate |
| F4 | P2 | The audit benefit overstated the cause and effect | Fixed: reworded to "narrow sets are easier to review and attribute" |
| F5 | P2 | Status colours in the PoLP table did not match their meaning | Fixed: excess grants are amber "ให้ · เกินงาน"; correct denials are green "ไม่ให้ · ถูกต้อง" |
| F6 | P2 | JSON Lines records wrapped in the middle of a token | Fixed: unwrapped `<pre>` (white-space: pre) inside a focusable scroll region; bytes are unchanged |
| F7 | P2 | Tables hide columns at 390px; keyboard focus on the table wrapper not verified | Partly fixed: JML and session tables cut to three columns. The findings, roles and protocol tables still scroll inside the shared `reading-table-wrapper`. Wrapper focus and scroll cues belong to the shared CSS/parser owner |
| F8 | P2 | Smallest SVG text was about 12.57px at 390px; the long rail label was tight | Partly fixed: the rail label was shortened. The minimum stays at 16 viewBox units (≥12px threshold met) |
| F9 | P3 | Amber and red are close in hue | Not changed: every status also carries a text label, so meaning does not depend on colour |
| F10 | P3 | `request_id` wording was imprecise | Fixed: now says every line shares the `rv-7731` prefix |
| F11 | P3 | Said "from the slides", and "ทันที" was missing from the Kant revocation | Fixed |

## Round 2 (re-verification) — verdict: READY FOR HUMAN ACCEPTANCE

The reviewer re-read the lesson and the regenerated captures. `qa-metrics.json` shows 96 states with 0 failures, 0 console errors, no overflow and no SVG clipping or overlap.
- F1–F6, F10 and F11 are confirmed resolved.
- F7 and F8 are confirmed partly resolved and remain P2.
- F9 was deferred by agreement.
- No new issues were introduced, and all semantic criteria still pass.

Remaining P2 recommendations (not blocking):
1. At 390px, the JML table's third column ("ถ้าทำไม่ดี") starts off-screen and has no visible scroll cue. A stacked or cue-bearing table pattern would need a change to the shared CSS/parser.
2. Consider larger SVG labels at narrow widths.

## Not verified by either round

- Screen-reader speech
- Native browser zoom at 200%
- 1280 and 1920 widths (1440, 1024, 768, 640 and 390 were tested)
- Keyboard focus on the shared table scroll wrappers
- Forced-colors / Windows High Contrast mode

Human acceptance has **not** been given. This review does not replace it.
