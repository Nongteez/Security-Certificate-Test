# Objective 1.1 educational transformation

Status ready for human acceptance following independent review. This production lesson uses the user-approved screenshots and the seven detailed topic requirements supplied in the implementation brief. The owner confirmed those references are sufficient and no separate ChatGPT transcript file is required.

## Source and semantic coverage

The baseline is `artifacts/reading-edit/objective-1-1/before-domain-1.md`. Read-only academic references are `ISC2 Update 2026/Domain 1/D1 sum.md`, `Domain 1.md`, `D1 Example.md`, `Script - DOMAIN 1.txt`, and `content/isc2-cc-2026/reading/domain-1.md`. Existing generated MFA and defense examples were inspected in `js/core/content-components.js` and `js/core/diagram-generator.js` to preserve information previously supplied by the renderer.

| Topic | Source obligations retained | Educational and visual decision | Destination |
|---|---|---|---|
| 1.1.1 | InfoSec definition and business balance, seven definitions, database/payment/IP/personnel assets, human and nonhuman threats, criminal/insider/nation-state actors, patch/configuration/password weaknesses, exploit examples, financial/reputational risk, MFA/firewall/policy controls, two exam distinctions | Customer database narrative, compact two-column terminology table, bounded relationship diagram, plain-language closing qualification | `topic-1-1-core-concepts`, `d1-concept-relationships` |
| 1.1.2 | All C/I/A definitions and controls, unauthorized disclosure/modification, hashing versus encryption, 01/02 Active and 03 Standby, Health Check, EHR cloud with 100,000 patients, surgical nurse/marketing distinction, TLS/AES-256, O-Positive to AB, SHA-256/signatures/application rejection, emergency 24/7, redundant DB/UPS/diesel/Dual ISP, consequences and Security in Balance, seven exam situations and keyword families | Three complementary questions with icons, before/after blood value, server topology, unified EHR synthesis case and contextual exam comparison | `topic-1-1-cia-triad`, `d1-cia-overview`, `d1-availability-topology` |
| 1.1.3 | Identification as claim, username/user ID/card, Authentication password/fingerprint/OTP, AAA names, user/system comparison, ACL/RBAC, ongoing accounting including failures | Short progressive opening, three-role process with a separate ongoing accounting lane, three-column action comparison | `topic-1-1-identification-authentication`, `d1-access-process` |
| 1.1.4 | Independent factor categories, Password/PIN/Passphrase/security question weaknesses, brute force/shoulder surfing/phishing, Smart Card/RSA SecurID/FIDO2/YubiKey/Authenticator/SMS, fingerprint/face/iris/voice, separate GPS/IP/corporate-subnet context, two original photographs/attributions/hardware explanations, multi-credential trap | Three semantic icons, compact examples table, location prose outside the factor visual, two matched credential examples and native self-check | `topic-1-1-mfa`, `d1-mfa-factors` |
| 1.1.5 | Authorization public-data exception, user A read/delete example, Accounting fields and log families, forensics/monitoring/accountability, four access questions, Charlie policy, Alice finance and Bob marketing, successful MFA for both, filename, individual outcomes, central audit values and full HTTP/JSON fixture, external audit and insider-risk purpose | Teach decision roles before case, maintain separate request/result lanes through engine, show raw audit and HTTP as separate evidence with bounded interpretation | `topic-1-1-authorization-accounting`, `d1-authorization-decision`, both raw evidence regions |
| 1.1.6 | Non-repudiation with PKI/signatures/timestamps and key/identity/intent caveat, accountability, PII lifecycle, three privacy roles/examples, authority/security/compliance, inventory/retention/tax example/erasure exceptions, privacy-v-confidentiality dimensions, all three fictional masking pairs and four technique definitions, all Call Center values and outcomes | Natural prose for definitions, role relationship visual, two comparison tables and stored/displayed values, coherent bounded Call Center narrative | `topic-1-1-privacy-data-protection`, `d1-privacy-relationships` |
| 1.1.7 | Never Trust Always Verify, internal LAN example, identity/device/permissions/risk/context, least privilege/microsegmentation/continuous evaluation, Assume Breach, seven generated example categories and all control examples, shared dependencies/SPOF, purchasing remote worker/phishing filename/domain warning/PowerShell/EDR/ZTNA/posture/MFA/AES/SIEM/SOC and bounded case outcome | Policy decision diagram, independent seven-category layered composition with full adjacent table, scenario branches in plain prose, access philosophy and architecture strategy distinction | `topic-1-1-zero-trust-defense-in-depth`, `d1-zero-trust-decision`, `d1-defense-layers` |

## Academic qualifications corrected in context

Original absolute statements about masking blocking malware, encryption making stolen data unreadable in every case, mandatory erasure/consent, automatic prevention and eliminating every SPOF were replaced with conditional explanations preserving the intended protection and example. The lesson explicitly states masking alone does not establish PCI DSS compliance, four card digits alone do not suffice for identity verification, and HTTP 403 alone does not universally prove successful authentication. The synthetic HTTP fixture and all meaningful punctuation remain verbatim.

## Browser evidence

Before captures cover all seven original topics in Light/Dark at 1440 and 512 CSS pixels under `artifacts/reading-edit/objective-1-1/before/`. Each topic then received its own four-state live Chrome inspection before moving to the next. Initial narrow SVG labels in topic 1.1.1 were below 12px and enlarged before its successful recheck. A final production matrix adds sidebar collapsed desktop and 1024px, with full-topic and focused SVG/artifact captures under `after/`. Native screen-reader speech and native browser zoom have not been tested. The 512px check verifies viewport reflow.

## Exact modified-file manifest

- `content/isc2-cc-2026/reading-edit/domain-1.md` within Objective 1.1 only
- `css/reading-edit.css` with figure/example rules scoped to Objective 1.1
- `tools/verify-reading-edit-browser.mjs` with the opt-in objective teaching matrix
- `docs/plans/isc2-cc-2026/reading-edit/domain-1-coverage.md`
- `docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md`
- `docs/plans/task.md`
- This report and the independent review report
- Baseline snapshot, hash record, metrics and PNG files in `artifacts/reading-edit/objective-1-1/`

Objective 1.2 onward was compared exactly against the task baseline. Original raw audit/HTTP fences and the licensed image paths were checked exactly. Golden Reference registration awaits explicit human acceptance.

## Before and after screenshot index

| Topic | Before | After |
|---|---|---|
| 1.1.1 | [Before](../../../../artifacts/reading-edit/objective-1-1/before/topic-1-1-core-concepts-light-1440.png) | [After](../../../../artifacts/reading-edit/objective-1-1/after/topic-1-1-core-concepts-light-1440.png) |
| 1.1.2 | [Before](../../../../artifacts/reading-edit/objective-1-1/before/topic-1-1-cia-triad-light-1440.png) | [After](../../../../artifacts/reading-edit/objective-1-1/after/topic-1-1-cia-triad-light-1440.png) |
| 1.1.3 | [Before](../../../../artifacts/reading-edit/objective-1-1/before/topic-1-1-identification-authentication-light-1440.png) | [After](../../../../artifacts/reading-edit/objective-1-1/after/topic-1-1-identification-authentication-light-1440.png) |
| 1.1.4 | [Before](../../../../artifacts/reading-edit/objective-1-1/before/topic-1-1-mfa-light-1440.png) | [After](../../../../artifacts/reading-edit/objective-1-1/after/topic-1-1-mfa-light-1440.png) |
| 1.1.5 | [Before](../../../../artifacts/reading-edit/objective-1-1/before/topic-1-1-authorization-accounting-light-1440.png) | [After](../../../../artifacts/reading-edit/objective-1-1/after/topic-1-1-authorization-accounting-light-1440.png) |
| 1.1.6 | [Before](../../../../artifacts/reading-edit/objective-1-1/before/topic-1-1-privacy-data-protection-light-1440.png) | [After](../../../../artifacts/reading-edit/objective-1-1/after/topic-1-1-privacy-data-protection-light-1440.png) |
| 1.1.7 | [Before](../../../../artifacts/reading-edit/objective-1-1/before/topic-1-1-zero-trust-defense-in-depth-light-1440.png) | [After](../../../../artifacts/reading-edit/objective-1-1/after/topic-1-1-zero-trust-defense-in-depth-light-1440.png) |

Light/Dark, narrow and collapsed-sidebar variants share the same topic prefix. Focused figures use `d1-*-detail.png` and the raw evidence uses `artifact-*-detail.png` in `after/`.

## Final results

- Production teaching matrix passed 56 topic/theme/sidebar/width states. Affected topics were recaptured after independent review and visual refinements.
- Existing educational layout suite passed its 12 desktop combinations, 1024/512 reflow, all-five-domain typography and locally served fonts/math checks. Body remained 16px and column 768px on desktop.
- Objective navigation suite passed 19 isolated views, all 124 topic anchors, 36 directional routes with history, eight cross-domain directions, all objective direct links/reloads, four review pages, sidebar topic navigation, progress and original reader isolation.
- Loader/parser and persistence checks passed 23 tests. Source contract verified 151 navigation anchors and original source hashes across five domains. Production output verified 250 required files with exact source bytes.
- Independent educational review has no outstanding blocking findings. See `objective-1-1-independent-review.md`.

Human visual acceptance of the implemented lesson is pending. This revision is a production Golden Reference candidate until the owner explicitly accepts it.

The native MFA disclosure was verified with complete Enter key events to open and close its answer. The Chrome verifier accepts an isolated loopback port to avoid concurrent test collisions. Currency examples use literal dollar entities so they remain prose under the existing math parser.
