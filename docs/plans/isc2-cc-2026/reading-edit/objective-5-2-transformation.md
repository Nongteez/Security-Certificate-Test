# Objective 5.2 — Understand Security Operations

**OBJECTIVE 5.2 — READY FOR HUMAN ACCEPTANCE**

## Source-to-lesson worksheet

Primary sources: `ISC2 Update 2026/Domain 5/D5 sum.md` (Part 2, sections 9–22), `Domain 5.md` (sections 3–5), and Original Reading Notes `content/isc2-cc-2026/reading/domain-5.md`. The published outline identifies logging and monitoring, event triage, threat actors, threat intelligence, and threat frameworks. Product behaviors, protocol details and framework identifiers are supporting operational examples. [ISC2 CC exam outline](https://www.isc2.org/certifications/cc/cc-certification-exam-outline)

| Topic | Source obligations | Destination |
|---|---|---|
| 5.2.1 | Recording vs monitoring; six sources and fields; audit/accountability; clock offsets, collection, alerting, reporting, retention, WORM, dwell time | Firewall evidence, log sources and fields, NTP timeline and archive architecture |
| 5.2.2 | Agent trade-offs, centralization/normalization, four-event case, five-server spray | Monitoring comparison, source-to-SOC diagram, correlation console, corrected spray case |
| 5.2.3 | Signatures, heuristics, behavior, telemetry, response and isolation | AV/NGAV/EDR comparison; process/activity explorer and isolation |
| 5.2.4 | Endpoint USB/clipboard/print, network traffic and sensitive patterns, cloud SaaS/sharing | Location diagram and three policy cases |
| 5.2.5 | Scheduled status and unsolicited link/temperature/auth signals; SNMP security | Polling/Trap diagram and five-mode security comparison |
| 5.2.6 | Event/alert/incident, four classifications, severity and priority, nine cells, six use cases | Pivot scenario, confusion matrix, impact/urgency selection and six case summaries |
| 5.2.7 | Five actor types with motivation, capabilities, resources, targets and representative activities | Actor profiles and comparison, APT qualification |
| 5.2.8 | Six questions, three levels, five indicators, historical hunt, six Pyramid of Pain levels | Enrichment diagram, decision table, IOC explorer and pyramid |
| 5.2.9 | Tactic goals, techniques, sub-techniques and observed procedures | Concept hierarchy, five goals, three verified example mappings and utility/limits |

## Scope

Replace the Objective 5.2 reading section only. Reuse native disclosures, existing figure and evidence styles, and the shared bilingual review. Apply a scoped enhancement for synchronized priority inputs. Verify using the existing Chrome harness and a focused objective fixture. Compare the pre-edit prefix and suffix to confirm adjacent objectives stay intact.

## Academic corrections and supporting references

| Topic | Correction reflected inline | Reference |
|---|---|---|
| 5.2.1 | Log fields and retention vary. Correlating several logs can support accountability without establishing non-repudiation on its own. WORM is optional, dwell time varies, and clock sync does not rewrite old records. | [NIST SP 800-92](https://csrc.nist.gov/pubs/sp/800/92/final), [RFC 8915](https://datatracker.ietf.org/doc/html/rfc8915) |
| 5.2.2 | The five-server example evaluates event type, source context, distinct accounts, destinations, time window and outcomes. It does not assume attempted plaintext passwords are available, call a pattern distributed from destinations alone, or equate correlation to confirmation. Containment depends on evidence, authorization and business impact. | [Microsoft Event 4625](https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-4625) |
| 5.2.3–5.2.4 | AV/NGAV/EDR capabilities overlap, monitoring depends on configuration, and an isolated endpoint can retain permitted management traffic. HTTPS inspection depends on a permitted point of visibility. | Lesson comparison and bounded synthetic examples |
| 5.2.5 | Polling and Trap conventionally address UDP 161 and 162 respectively. SNMPv3 provides authentication or privacy according to its configured security level. | [RFC 3417](https://datatracker.ietf.org/doc/html/rfc3417), [RFC 3414](https://datatracker.ietf.org/doc/html/rfc3414) |
| 5.2.6–5.2.7 | An alert is a signal to validate, the urgency/impact grid is a local policy example, and observed behavior alone does not establish attribution. An APT describes persistence and resourcing; a nation-state category describes actor affiliation. | Source cases, in-context qualifications and exercises |
| 5.2.8 | Preserve strategic, operational and tactical categories, with the alternative four-category model attributed. IOC hits are contextual. Pyramid levels compare adaptation cost for the adversary. | [MITRE SOC taxonomy](https://www.mitre.org/sites/default/files/2022-04/11-strategies-of-a-world-class-cybersecurity-operations-center.pdf#page=176), [ENISA taxonomy](https://www.enisa.europa.eu/sites/default/files/publications/WP2018%20O.1.2.1%20-%20ENISA%20Threat%20Landscape%202018.pdf#page=19), [NIST SP 800-150](https://csrc.nist.gov/pubs/sp/800/150/final), [David Bianco’s original Pyramid of Pain](https://detect-respond.blogspot.com/2013/03/the-pyramid-of-pain.html) |
| 5.2.9 | Use verified tactic and sub-technique relationships; teach procedures as observed behaviors. Preserve the historical Defense Evasion label with the Enterprise v19 split into Stealth and Defense Impairment. | [T1566.002](https://attack.mitre.org/techniques/T1566/002/), [T1059.001](https://attack.mitre.org/techniques/T1059/001/), [T1550.002](https://attack.mitre.org/techniques/T1550/002/), [ATT&CK v19 update](https://attack.mitre.org/resources/updates/updates-april-2026/) |

## Interaction and visual inventory

- The lesson contains 10 meaningful SVG states: log collection, SIEM telemetry, EDR process relationships, two host-isolation views, DLP placement, both SNMP directions, intelligence enrichment, and the Pyramid of Pain. The authored SVG has its own accessible name and accompanying context. Six small, decorative-to-assistive-technology glyphs identify the sources in the log explorer.
- Twelve native disclosure groups cover logs, NTP, correlation, EDR, isolation, DLP, SNMP, detection outcomes, six SOC use cases, IOC types, Pyramid levels and ATT&CK mapping. Every fixture is local and deterministic. Selecting Isolated Events replays the SIEM comparison; selecting Connected releases the simulated isolation. The priority matrix adds synchronized select inputs, keyboard-operable cells and a reset.
- The nine topics share one 12-question knowledge check, with 12 Thai scenarios and prompts plus all 48 option translations. Canonical identifiers and priority codes are kept where the token itself is the answer choice. The review uses the existing translation, answer locking, navigation, scoring, missed-answer review and reset.
- Threat actors use a comparison table. The second correlation scenario uses an evidence-to-validation table. These choices keep the existing console focused and reserve interactive state for choices that change the information the learner needs.

## Verification and evidence

- Chrome captured 18 baseline topic states and verified 144 final topic/theme/width states across 320, 390, 768, 1024, 1366, 1440 and 1920 px, including the collapsed desktop sidebar. The final geometry check found no document-level overflow or clipped visible SVG labels. The lowest effective SVG label size was 12.15 px in the layout matrix and 12.32 px inside the four targeted SNMP and isolation states at 320 px. Actual pictures were inspected across all nine topics, with targeted inspection of the interactive controls. [Baseline metrics](../../../../artifacts/reading-edit/domain-5/obj-5-2/before/teaching-metrics-all.json) · [Final layout metrics](../../../../artifacts/reading-edit/domain-5/obj-5-2/after/teaching-metrics-all.json) · [Desktop overview](../../../../artifacts/reading-edit/domain-5/obj-5-2/inspection-light-desktop.png) · [Narrow overview](../../../../artifacts/reading-edit/domain-5/obj-5-2/inspection-dark-mobile.png)
- The focused Chrome suite exercised 108 states, including all six log sources, both source clock states, correlation, process inspection, isolation, three DLP scenarios, SNMP directions, four detection outcomes, nine priority cells, five IOC types, six pyramid levels, three ATT&CK mappings and all quiz translations. The quiz retained first answers, scored an 11/12 attempt, reviewed the one missed question and reset. Objective 5.1–5.3 navigation, Back/Forward, reload, resume and sidebar selection passed. The existing all-domain browser regression passed 23 views, 128 indexed topics, 44 transitions and all eight cross-domain directions. [Focus suite and raw measurements](../../../../artifacts/reading-edit/domain-5/obj-5-2/interaction/objective-5-2-interactions.json) · [Correlation console](../../../../artifacts/reading-edit/domain-5/obj-5-2/interaction/correlation-light.png) · [Quiz with Thai translation](../../../../artifacts/reading-edit/domain-5/obj-5-2/interaction/quiz-translation-dark.png)
- All 24 parser, loader, production-packaging and Original Domain 5 checks passed in the serial test run. The Domain 5 contract confirmed 40 unique anchors and the original source hash. All 20 persistence checks passed. One preliminary parallel rerun timed out on a 500 ms worker assertion for the existing parser security fixture, between passing runs with the parser unchanged.
- The [independent review](objective-5-2-independent-review.md) found no open P0–P2 after targeted corrections. Native zoom at 200%, physical touch devices and spoken screen-reader output were outside this verification. Wide comparison tables can scroll within their table regions on narrow screens. The remaining P3 is tight spacing next to `noAuthNoPriv` at 320 px.
- Chrome computed the raw logs in the local JetBrains Mono stack. All three wide tables at 390 px were focusable regions. Keyboard tests covered disclosure activation, priority-cell selection and retention of the locked answer when the Thai translation was switched off and on.

The CLS fixture captured entries from page start for direct entries, and from the preceding action for the round trip. It calculated the maximum session window and excluded shifts only when Chrome marked recent input. The eight final trials were below 0.1. The maximum was **0.05319**. The linked JSON records entries and sources.

| Chrome measurement | 1440 px light | 390 px dark |
|---|---|---|
| Cold direct objective entry | 0.05319, 0.04935 | 0.00228, 0.00384 |
| Objective round trip 5.2 → 5.1 → 5.2 | 0.00000, 0.00000 | 0.00000, 0.00000 |

## Changed files and scope check

| Path | Change |
|---|---|
| `content/isc2-cc-2026/reading-edit/domain-5.md` | Only Objective 5.2 headings, explanations, artifacts, simulations and quiz authored by this task |
| `css/reading-edit.css` | Theme-aware link and narrow SVG, SNMP and priority layout rules scoped under `#obj-5-2` |
| `js/ui/components/reading-soc-priority.js` | New local interaction with two synchronized dimensions and nine selectable priority cells |
| `js/ui/screen-reading-edit.js` | Imports the component and mounts it through the existing listener lifecycle; it returns unless its host exists |
| `tools/production-runtime.mjs` | Packages the new module |
| `tools/verify-reading-edit-browser.mjs`, `tools/fixtures/objective-5-2-browser.mjs` | Inventory-driven visual mode and Objective 5.2 interaction regression |
| `docs/plans/isc2-cc-2026/reading-edit/` | This report, independent findings, Domain 5 source coverage, and implementation tracker |
| `docs/plans/task.md` | One Objective 5.2 handoff entry |
| `artifacts/reading-edit/domain-5/obj-5-2/` | Browser screenshots and metrics, plus before/after scope digests |

The completed 5.1 prefix and the Original Reading Note match the hashes taken before editing. The 5.3-and-later suffix changed while other agents were editing 5.3 and 5.4 in the shared file. This task’s writes were restricted to the 5.2 slice and the files listed above. The [scope digests](../../../../artifacts/reading-edit/domain-5/obj-5-2/scope-final.json) record the suffix mismatch rather than presenting a clean hash. The standalone Quiz, banks, Vocabulary, Learning Slides, parser, navigation framework and progress schema were left outside the authored changes.
