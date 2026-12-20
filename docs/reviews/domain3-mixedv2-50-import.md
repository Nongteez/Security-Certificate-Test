# Domain 3 Mixed Practice V2 — 50 questions

Date: 2026-12-20 (Asia/Bangkok)

Added all **50** questions from `ISC2 Update 2026/Domain 3/ISC2_CC_Domain3_2026_50_Mixed_Questions_V2.md` (D3-120–169) as **IDs 1524–1573**. Domain 3 now contains **200** questions; Current (`next-bank`) contains **690**, with domain counts **200 / 50 / 200 / 200 / 40**. Counts derive automatically from the banks.

Source difficulty labels are retained: **15 Easy, 20 Easy–Medium and 15 Medium**. These remain instructional estimates rather than calibrated item difficulty. Expanded protocol and IAM topics are teaching context, not a claim about exact official exam coverage.

## Academic and bilingual review

Reviewed every question, option and key, including FIRST/BEST/LEAST wording and the specific policy assumptions. **All 50 source keys were confirmed and retained.** Added **200 English per-option reasons** explaining the correct and all three incorrect choices. Original Thai per-option reasons, option order, vocabulary, Thinking Guides and Memory Tips remain intact. EN, TH and EN+TH use the existing structured explanation components.

One new English stem was clarified in **D3-120 / ID 1524**: “active account” became “enabled account.” This distinguishes enabled status from recent account activity and matches the original Thai phrase describing an account that is still enabled. The question still asks whether a legitimate need remains; options and keyed answer **C** are unchanged. The original wording and change are recorded in metadata. The source Markdown was not edited.

Reviewed technical distinctions include:

- **SCIM / SAML / OIDC / OAuth:** provisioning identity resources, exchanging security assertions, adding an authentication layer, and delegated authorization have different purposes. Checked against [RFC 7644](https://www.rfc-editor.org/rfc/rfc7644), [OASIS SAML](https://www.oasis-open.org/standard/saml/), [OpenID Connect](https://openid.net/specs/openid-connect-core-1_0.html) and [RFC 6749](https://www.rfc-editor.org/rfc/rfc6749).
- **Static versus dynamic SoD:** incompatible assignment restrictions differ from conflicting-role activation restrictions within a session. Role hierarchies also differ from these restrictions. Checked against [NIST RBAC](https://csrc.nist.gov/Projects/Role-Based-Access-Control/faqs).
- **ABAC:** resource, subject and requested-action attributes differ; role-based access can be combined with additional conditions. Checked against [NIST SP 800-162](https://csrc.nist.gov/pubs/sp/800/162/upd2/final).
- **Rule precedence:** D3-144 allows access because the stated engine stops at the first matching allow; D3-160 denies write because that scenario explicitly gives deny precedence. Neither answer is generalized to every platform.
- **Governance and operational limits:** protected-log review is a detective compensating control rather than equivalent preventive separation; exception approval requires authorized authority; an IdP outage may block new sign-ins while existing-session behavior depends on the design; role mining still requires review of suggested roles.

No exact normalized EN or TH stem duplicates were found among the **690** published questions. Some concepts deliberately recur in different introductory and applied scenarios. Independent qualified human academic acceptance is not claimed.

## Sequential mixing and preservation

Preserved all **66** previously arranged opening questions in place. The remaining **84** prior questions are distributed through the 50 new ones, using **one or two prior questions → one new question**. Distribution is even, ends with the final new item and retains the new source-relative order.

All **150** pre-task Domain 3 records retain their full content, raw formatting and relative order. All prior **640** metadata records remain intact. Other Current domains, all Legacy banks, Vocabulary, scoring, shuffle/Random, Exam allocation, storage/resume and Study-flow code are unchanged and protected by file fingerprints. Saved sessions retain their saved question-ID order.

## Verification

`node --test tools/verify-domain3-mixedv2-50.mjs`: **7/7 tests passed**. Checks reconstruct the exact starting bank from retained raw records, confirm the previous metadata fingerprint, preserve the first 66 and verify even mixing without repetition/loss, validate all source EN/TH text/options/keys/Thai reasons/learning aids and the one recorded wording change, render every explanation in both renderers and all language modes, verify reviewed policy/protocol distinctions, protect other banks and Vocabulary by hash, and exercise actual loaders, sequential Practice/Study, controlled Random and 125-question Exam creation.

`node tools/verify-domain3-mixedv2-50-browser.mjs`: **82 checks passed**, covering **54** view/width/theme/language states. All 50 complete question cards and explanations rendered in EN, TH and EN+TH (**150 cases** each). Verified Current count **690**, Domain 3 count **200**, preserved opening, hidden answers during active Exam, post-exam Review and existing Legacy explanation behavior. Zero application exceptions, console errors or horizontal overflow in tested states.

Widths: 390/1440/1920; themes: light/dark; views: Study/Practice/Review. The mobile bilingual Study screenshot was visually inspected, including the clarified enabled-account wording. Evidence is local and Git-ignored under `artifacts/qa/domain3-mixedv2-50/`, including `browser-results.json`, `current-card.png` and screenshots. Chrome ran outside the sandbox due to its crash-handler startup restriction.

`node tools/verify-production-output.mjs`: rebuilt local `dist/` and verified **270 required files** against their exact source bytes. This was not deployment. `git diff --check` passed.

## Files changed for this task

| File | Change |
| --- | --- |
| `data/certs/isc2/cc/versions/next-bank/questions/domain-3.js` | Added 50 records, even mixing and count comment. |
| `data/certs/isc2/cc/versions/next-bank/question-metadata.json` | Appended 50 provenance/review records. |
| `tools/domain3-mixedv2-50-explanations.mjs` | 200 English per-option reasons. |
| `tools/import-domain3-mixedv2-50.mjs` | Guarded import, review/provenance and stored-order mixing. |
| `tools/verify-domain3-mixedv2-50.mjs`, `tools/verify-domain3-mixedv2-50-browser.mjs` | Source, preservation, academic-boundary, integration and Chrome verification. |
| `tools/verify-domain1-easy30-browser.mjs` | Added V2 cohort parameters and updated Domain 3 count. |
| `docs/reviews/domain3-mixedv2-50-coverage.json` | Per-question source keys/verdicts, references, the wording clarification and protected-file fingerprints. |
| `docs/plans/task.md`, `docs/reviews/domain3-mixedv2-50-import.md` | Tracking and this report. |

The user-supplied Markdown was already untracked at task start and remains unedited. Previous Domain 1 Set 2 work remains intact. No commit, push or deployment was performed.
