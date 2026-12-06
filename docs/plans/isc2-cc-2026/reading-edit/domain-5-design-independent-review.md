# Domain 5 acceptance remediation — independent design review

Date: 2026-12-06. Reviewer: independent read-only design agent; no lesson, component, or stylesheet implementation authored. This evidence report is the only file authored by this reviewer.

## Scope and disposition

**READY FOR HUMAN ACCEPTANCE — design review scope.** All material design findings raised by this reviewer are closed in the final inspected source and Chrome evidence. This is a design and educational-presentation review, not a claim that all unique academic facts have independently been traced. Academic completeness has its own independent reviewer. Human acceptance is still mandatory.

The review used the owner rejection brief `6541ae14-5f59-45a4-97f3-2106313d14a2/Pasted text.txt`, the Master Authoring Guide, the Domain 5 plan, the educational-content-reviewer skill, rendered baseline topic segments, revised lesson source, component source, and actual Chrome image artifacts supplied by the implementation agent. The reviewer did not run Chrome interactions personally; interaction assertions are explicitly attributed to the implementation fixture.

## Findings and closure evidence

| Finding | Evidence and outcome |
|---|---|
| Team role hierarchy was insufficient | Closed. `interactive/team-blue.png`, `team-red.png`, `team-purple.png` show semantic icon containers, exact Defensive/Offensive/Collaborative Security subtitles, Thai explanation, responsibility groups and examples. Narrow body content now uses the available reading width. |
| Purple relationship label lacked a dark-theme token | Closed. Light/dark `team-relationship-*` captures and scoped `--d5-purple` definitions show theme-aware readable text. |
| Team relationship return paths cross the Purple node | Closed. Final `team-relationship-1440-light.png` and `team-relationship-320-dark.png`, regenerated at 22:20 local time, route feedback through x=5/x=275 side corridors outside the Purple node. Labels, boxes and connectors remain distinct. |
| Scenario B conflated firewall and host | Closed. `case-1-390-light.png` shows a distinct restricted zone, Firewall/ACL, LEGACY-01, authorized app connection, terminated denied external path, monitoring and residual-risk explanation. |
| All process references used the same pill list | Closed. Process captures now distinguish IR/Purple feedback loops, patch/change decision returns, and parallel lifecycle maintenance/monitoring; source details remain expandable. |
| New process SVGs stretched into giant diagrams | Closed. `processes-1440-light.png` shows centered 360px maximum diagrams with readable labels and surrounding prose. |
| Asset lifecycle implied Maintain precedes Monitor | Closed. Latest `processes-1440-light-part-2.png` removes the cross-arrow, shows fork/join concurrency, and widens the initial label box. |
| Dynamic case controls lost keyboard focus | Fixture-reported closure. `interactive/verification.json` explicitly records C/E all-action focus retention across six layouts; source restores equivalent controls after rendering. This reviewer inspected the implementation and assertion result, not a live keyboard session. |
| Summary did not deliver the complete experience | Closed at structure/function evidence level. Fixture records 12 comparisons, eight traps, 12 shared-engine questions, five integrated scenarios, five process references and 42 cues in all six width/theme combinations. Actual screenshots show these interfaces. |
| Final ten takeaways omitted by Markdown parsing | Closed. Final `takeaways-1440-light-part-1.png` visibly includes all ten and fixture asserts ten rendered items. Takeaway 2 uses semantic emphasis without literal asterisks. Final `takeaways-320-dark.png` now captures the actual readable list, including its beginning through item 7; desktop full-list evidence establishes the remaining item presence. |

## Topic-level presentation review

Baseline and revised topic evidence was used to identify specific transformations instead of requiring cosmetic edits everywhere. Crypto opening now separates cryptography scope from encryption mechanism. Password hashing separates fast digest use, work factor/salt, and algorithm families. Forensic readiness uses people/process, tools/storage and records/time groups. Earlier review also requested CE condition grouping, trusted-time distinctions, labeled Pyramid of Pain categories and custody field grouping; implementation evidence is tracked by the parent acceptance report.

Useful existing topic-specific structures should remain: classification/labeling/enforcement comparison; TPM/HSM architecture and qualifications; DLP parallel enforcement locations and policy examples; SNMP request/response and unsolicited trap direction; CSIRT role explorer; baseline-vs-actual audit; contextual patch-priority and deployment scenarios; VA/Pentest question/method/evidence comparison; SAST/DAST artifact-vs-runtime comparison; bounded DFD with STRIDE question/control matrix; physical control/evidence and social-engineering observed-behavior/response tables. Retaining inspected, effective blocks is appropriate and should be recorded as such rather than claimed as rewritten.

## Acceptance dimensions and limits

| Dimensions | Review conclusion |
|---|---|
| Academic accuracy, source completeness, semantic preservation | Presentation changes retain surrounding source-derived explanations and technical qualifiers in inspected blocks. Exhaustive unique-fact traceability belongs to the separate academic review; no completeness score is inferred from counts. |
| Explanation quality, teaching sequence, information hierarchy, editorial quality | Clear improvements in crypto/password/readiness grouping, role sections and six-section review. Some supporting caveat paragraphs remain dense but labeled; this is not equivalent to omitted content. |
| Example quality, visual usefulness, visual composition | A–E use purpose-specific evidence/exploration rather than static-only prose. The reported team connector defect is closed in the final light desktop/dark narrow captures. |
| Adaptive typography | Revised mobile role layout, 360px process maximum and narrow summary captures avoid the identified oversized/cramped treatments. No claim of a live OS/browser 200% zoom check by this reviewer. |
| Technical realism, Thai-English consistency | Synthetic normalized technical evidence remains recognizable; shared quiz includes English default and Thai scenario/question/options. Exhaustive protocol and academic syntax validation is outside this design disposition. |
| Accessibility, browser rendering | Actual supplied light/dark desktop and 390/320px captures were inspected. Focus-retention, filtering, empty search, reset, quiz locking/scoring and translations are fixture-reported. Screen-reader speech and live reviewer keyboard operation were not tested. |
| Integration safety | Review is scoped to Reading Note (Edit); no approval to publish, roll out other domains or modify original notes is implied. Parent owns regression checks and exact changed-file reporting. |

No numeric rubric score is fabricated. Final status must remain **design implemented — pending human reacceptance** after open defects are resolved.
