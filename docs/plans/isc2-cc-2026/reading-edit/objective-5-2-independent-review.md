# Objective 5.2 — Independent educational review

**Reviewer disposition: Ready for human acceptance.** This report records the findings of the independent, read-only educational reviewer. The reviewer did not author the lesson or its code. The owner’s acceptance is pending.

## Evidence reviewed

- All nine topic anchors and their academic obligations were checked against `D5 sum.md` (Part 2), `Domain 5.md` (sections 3–5), the Original Reading Note and the assignment. The reviewer checked definitions, prerequisite ordering, exam scope, Thai and English wording, local synthetic evidence and official ATT&CK identifiers. [Source coverage and references](objective-5-2-transformation.md)
- The reviewer examined actual before/after desktop and narrow screenshots, interaction states, quiz translations, performance data and route evidence. The final inspection included fully visible SNMP Trap and isolated-host figures at 320 and 390 px, and the readable priority matrix. [SNMP at 320 px](../../../../artifacts/reading-edit/domain-5/obj-5-2/interaction/snmp-320-dark.png) · [Isolation at 320 px](../../../../artifacts/reading-edit/domain-5/obj-5-2/interaction/isolation-320-dark.png) · [Chrome interaction data](../../../../artifacts/reading-edit/domain-5/obj-5-2/interaction/objective-5-2-interactions.json)

## Findings resolved

| Severity | Finding | Resolution verified |
|---|---|---|
| P0 | Details from the source were omitted in the first pass, including the reporting modes, endpoint scanning and quarantine, DLP data states, additional trap and triage examples, actor context and ATT&CK examples. | Restored the details inline. Preserved the source’s historical ATT&CK label with the current MITRE terminology. |
| P1 | Mixed markup displayed literal Markdown in log prose. Default external link color made dark theme references difficult to read. | Converted hybrid paragraphs to Markdown and applied theme-aware link color. |
| P1 | Figure containers clipped SVG content on narrow screens, even though labels measured within the SVG viewBox. | Constrained SVG to the parent and adjusted type for nested diagrams. The focused browser check opens both states of SNMP and Isolation and checks rendered font, parent clipping and label extents at 320 px. |
| P2 | The SIEM figure needed source timing and the investigation decision visible in the architecture. CTI taxonomy needed directly relevant references. Several translated actor and detection labels repeated English only. | Added the figure guidance and gated escalation, used primary MITRE/ENISA vocabulary references, and added Thai glosses while retaining English and stable choice IDs. |
| P2 | The narrow SNMP security table split canonical values and the mobile interaction capture could cut figures. | Used a two-column comparison with intact canonical values and viewport captures on narrow screens. |

The reviewer found no unresolved P0, P1 or P2 in the latest lesson and focused Chrome evidence. The remaining P3 is tight spacing beside `noAuthNoPriv` at 320 px; the value is visible and reads intact. Native 200% zoom, a physical touch device and spoken screen-reader output were outside this review.
