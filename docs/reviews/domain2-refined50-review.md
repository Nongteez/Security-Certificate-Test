# Domain 2 — Refined 50-question bank

15 December 2026. User-authorized refinement of the existing 40 Domain 2 questions, plus ten original coverage additions. Published locally to `next-bank`; no deployment or commit performed.

## Result

| Objective | Easy | Medium | Hard | Total |
| --- | ---: | ---: | ---: | ---: |
| 2.1 GRC | 4 | 8 | 1 | 13 |
| 2.2 Redundancy / BC / DR | 4 | 7 | 2 | 13 |
| 2.3 Security awareness | 5 | 6 | 1 | 12 |
| 2.4 Cybersecurity effectiveness | 2 | 7 | 3 | 12 |
| Total | 15 | 28 | 7 | 50 |

The existing IDs 608–646 and 1065 retain their relative order and answer positions. IDs 1464–1473 fill coverage gaps. Preserving an ID preserves its topic identity, not its old wording: stems, distractors, and explanations were deliberately revised. Q629 now tests agreement on measurement boundaries rather than implying a universal MTTR endpoint. Q644 now uses the existing KRI topic in an AI recovery scenario.

English stems average 26.58 whitespace-delimited words, down from 70.65. Including choices, the average is 53.90 words, down from 120.65. No new stem exceeds 45 words. Shortness is an editorial aid, not evidence of exam equivalence.

The current bank now contains 590 questions: Domain 1=150, Domain 2=50, Domain 3=150, Domain 4=200, Domain 5=40. Counts derive from the bank files; configuration and UI code need no changes.

## Coverage and source traceability

The primary scope is the [ISC2 CC outline effective 1 September 2026, including its AI guidance](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), checked 15 December 2026. The local academic source is `ISC2 Update 2026/Domain 2/Domain 2.md`; section numbers below refer to that file. Complete bilingual questions, keys, per-choice reasoning, and tips are available in [the review copy](domain2-refined50-questions.md). Machine-readable records and reference mappings are in `content/isc2-cc-2026/questions/domain2-refined50.json`.

| Official scope | Local source / supporting topic | Primary question IDs |
| --- | --- | --- |
| 2.1 GRC purpose and importance | §§2, 2.2, 2.3; business alignment and scoped compliance | 608, 610 |
| 2.1 Frameworks | §3; ISO/IEC 27001, NIST CSF, COBIT | 611, 634, 1466 |
| 2.1 Tools | §4; oversight, linked policy/control/evidence/audit workflows | 609, 1464 |
| GRC application: risk ownership and register | §§5.1–5.3; owner, score, treatment, residual risk, status and follow-up | 612, 613, 614, 635, 636, 1465 |
| 2.2 Business continuity | §§6–7, 10; business services, BCP roles, contacts, alternate staff and locations | 615, 1468 |
| Business recovery priorities | §§7, 10; BIA, tolerable disruption, prerequisites | 616, 639 |
| Redundancy and common dependencies | §§6–7; shared supplier paths and physical fault domains | 618, 1467 |
| 2.2 Disaster recovery | §§8–9; restoration role, RTO/RPO, recovery readiness | 615, 617, 619, 637 |
| Backup, restore and exercises | §§9.4–9.6; separated copies, actual restoration, tabletop review | 618, 620, 638 |
| 2.3 Organizational culture and leadership | §§11–13; consistent leadership example and behavior | 621; participation-versus-behavior distinction also in 631, 646 |
| Social engineering concepts | §§14–15; authority, urgency and fabricated pretexts | 622, 642 |
| Phishing distinctions | §15; bulk/targeted, senior targets, voice and SMS | 623, 624, 640, 641 |
| Recognize, verify and report | §§11–15; explicit response playbook and independent verification | 626, 1472 |
| Password protection | §16; second factor, unique passwords, storage and phishing resistance | 625, 643, 1471 |
| 2.4 Key metrics | §§17–18; activity, outcome, state, timeliness and measurement boundaries | 627, 628, 629, 630, 631, 646, 1065 |
| Key risk indicators and performance targets | §§19–20; intended decision role and exposure | 632, 644 |
| Dashboards and scorecards | §§21–22; live monitoring and comparison with targets | 645; supporting distinctions in 633 |
| Reports | §23; audience, evidence, impact, recommendations and limits | 633, 1473 |
| AI: tools supporting governance | Official AI guidance, applied to §4 | 609 |
| AI: early identification and reporting | Official AI guidance, applied to §§11–15 | 626 |
| AI: backup configurations and datasets | Official AI guidance, applied to §9.4 | 1469 |
| AI: model drift and business continuity | Official AI guidance, applied to §§6–8 | 1470 |
| AI: synthetic impersonation and verification | Official AI guidance, applied to §§14–15 | 1472 |
| AI: risk indicators and reporting | Official AI guidance, applied to §19 | 644 |

Every published Domain 2 outline bullet has question-level representation. That does **not** mean every possible exam scenario or every example in the study notes has a separate question. Warm-site characteristics, for example, appear in an explanation and a recovery-design distractor rather than a dedicated classification question. Detailed laws, product-specific configuration, and advanced AI engineering are outside this practice set. The additional risk and recovery examples are applications of the broad outline, not claims that ISC2 mandates these exact subtopics or item counts.

Supporting technical references are recorded per item: [NIST CSF](https://www.nist.gov/cyberframework), [ISO/IEC 27001](https://www.iso.org/standard/27001), [ISACA COBIT](https://www.isaca.org/resources/cobit), [NIST SP 800-30 Rev. 1](https://csrc.nist.gov/pubs/sp/800/30/r1/final), [NIST SP 800-34 Rev. 1, November update](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final), [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html), and [NIST SP 800-55 Volume 1](https://csrc.nist.gov/pubs/sp/800/55/v1/final). Salted password storage in Q1471 is supplemental technical grounding for password protection; it is not presented as verbatim content from the local slide notes.

## Editorial decisions and self-review

- Easy items require one distinction; medium items apply the concept to stated conditions; hard items examine evidence, dependencies, tradeoffs, or trusted verification. Labels are estimates pending learner-response data, not calibrated ISC2 difficulty.
- BEST and MOST require a defensible preference. FIRST/NEXT questions state the relevant procedure or completed action. MUST/REQUIRED are bounded by the stated policy, comparison requirement, or recovery dependency.
- Qualifier inventory: BEST 15, PRIMARY 6, Which 9, MOST 8, FIRST 4, CORRECT 2, MUST 1, REQUIRED 2, NEXT 2, SHOULD 1. No quota forces ONLY, EXCEPT, NOT, LEAST, MINIMUM, INCORRECT, or INITIAL into a question where it would create a language trap. Some stems contain more than one qualifier; the inventory records the principal editorial tag.
- Q623 explicitly asks for the most specific category because whaling is also targeted phishing. Definitions are in the explanation, not attached to answer choices.
- Q626 follows an explicit employee playbook; it does not claim a universal report-versus-isolate sequence. Its AI alert is a reason to assess, not proof of a confirmed incident.
- Q629 does not assume that “MTTR” has one universal expansion or endpoint. Q628 distinguishes one incident's detection duration from the mean across incidents.
- Q637 replaces the assertion that a hot-site label is mandatory with an architecture comparison; synchronous replication and tested failover are relevant to the stated acknowledged-transaction requirement.
- Q1470 treats drift as a possible cause of degradation and keeps continuity actions separate from unproven diagnosis. Q1473 avoids treating more phishing reports as proof of either more attacks or greater awareness.
- Q631 tests a conclusion from completion/behavior evidence; Q646 tests which measure directly observes reporting. They share a theme but require different decisions.
- All four choices have item-specific English and Thai explanations. Flat and structured explanations are synchronized. Thai retains numerical conditions, order, and qualifiers.

This is a model-assisted author self-review. No independent reviewer, qualified human acceptance, official endorsement, or guarantee of actual exam similarity is claimed.

## Verification

Run from the repository root:

```powershell
node tools/publish-domain2-refined50.mjs
node --test tools/verify-domain2-refined50.mjs tools/verify-domain3-easy29.mjs
node tools/verify-domain2-refined50-browser.mjs
node tools/verify-production-output.mjs
```

- Content/integration: 10/10 checks passed. Includes stable original IDs/order/answer positions, exact bilingual per-option rendering, source hash, metadata, global ID and normalized stem uniqueness, current counts, Practice, Study and 125-item Exam selection, and unchanged other domains/legacy banks.
- Production: 270 required files built and verified against source bytes. No UI or engine behavior changed.
- The shared Chrome harness now supports Domain 2, derives the version-card count, initializes a viewport, and captures with explicit nonzero dimensions. These adjustments address headless capture startup races, not product UI behavior.
- Chrome evidence is generated in ignored `artifacts/qa/domain2-refined50/`, including `browser-results.json` and desktop/mobile screenshots. See the final verification entry below for the last completed run.
- A separately attempted historical suite, `tools/verify-phase4-quiz-engine.mjs`, fails its existing legacy Domain 1 count assumption (expected 65, actual 85). This suite loads the unchanged legacy bank; the new integration suite verifies current Exam/Practice/Study behavior. That unrelated historical expectation was not changed.

The publisher is reproducible from the reviewed JSON and retains unrelated metadata blocks verbatim. Previous Domain 2 metadata is nested under `previous_mapping`. The most recent Domain 3 cohort regression reconstructs those prior mappings for its historical checksum and expects the new total of 590. Academic source files and other domain banks are untouched.

Final Chrome verification: **82/82 checks passed**, 54 viewport/theme/view/language states, all 50 full question cards in each of three languages (150 full cards), 150 explanation cases, zero application exceptions, zero console errors, and zero page overflow in the tested matrix. Viewports: 1440×900, 1920×1080, 390×844; light/dark; Study, Practice, and completed-Exam review. Active Exam answer disclosure was also checked. The final publisher run was byte-idempotent across bank, metadata, and review export.
