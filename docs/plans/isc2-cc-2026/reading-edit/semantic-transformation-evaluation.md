# Editorial transformation reference and audit

**Status: isolated evaluation. Human approval pending.** The archived sources and existing Domain 2 lesson stay intact. The [lab version](semantic-transformation-bc-dr.md) is rendered only by the local browser verifier. It is not an approved replacement lesson.

## What actually constrains authors

| Area inspected | Actual rule | Editorial behavior to change |
|---|---|---|
| Source and contract verifier | Original hashes, unique IDs and specific artifact structure are verified in `tools/verify-reading-edit-contract.mjs`. Complete-lesson academic coverage is reviewed against the source ledger. | The verifier has no requirement for sentence overlap, punctuation, repeated examples or equal numbers of visual nodes. Trace concepts to their new homes. |
| Parser and render path | Markdown headings, lists, tables, code fences and the supported markup subset render with the current Edit loader. Authored SVG has fixed viewBox coordinates and the browser scales them. | Shorter copy and flexible HTML solve crowding. Parser limitations do not require reproducing an original illustration, importing another library or stuffing one paragraph into a node. |
| Typography and components | Main article 768 px, 16 px body and existing families are the application baseline. Raw monospace is separate. Test actual visual size and reflow. | Existing card classes, SVG label sizes and aspect ratios are useful examples. Authors can pick composition, size, spacing and contrast appropriate to each figure. |
| Existing guide, worksheet and skill | The newly consolidated master already permits paraphrasing and moving detail. The Domain 2 coverage row describes an existing figure, repeated table and paired scenario cards. | Distinguish a historical implementation record from a required template. The updated skill and reviewer explicitly score semantic coverage across prose, art, table and case. |

The guidance uses [Google's self-editing principles](https://developers.google.com/tech-writing/two/editing) for familiar, direct sentences, [ONS chart-text guidance](https://service-manual.ons.gov.uk/data-visualisation/guidance/chart-text) for putting only useful labels on the visual, and [W3C complex-image guidance](https://www.w3.org/WAI/tutorials/images/complex/) for its text equivalent. These are design references. The example and visual were authored locally.

## BC versus DR source-to-destination map

Sources: `ISC2 Update 2026/Domain 2/DOMAIN 2.txt` lines 69–71, `Domain 2.md` sections 6–10, archived `content/isc2-cc-2026/reading/domain-2.md` topic `topic-2-2-bc-vs-dr`, its `bcVsDrScope` figure, and the current Edit topic at the same anchor. The figure and prose borrow no new academic conclusions. The shorthand `DR ⊂ BC` in the existing Edit is interpreted as technical support, consistent with the published figure's caveat about a universal set equation. The claim that this is among the most frequent exam questions is not repeated as a fact without frequency evidence.

| Distinction or unique detail | Location in proposed lesson |
|---|---|
| Full Business Continuity and Disaster Recovery terms; continuing priority operations versus restoring IT/data | Opening question and scope table. The graphic uses **DR**, **กู้คืน IT**, **สนับสนุน**, **BC**, and **ธุรกิจเดินต่อ**. |
| DR supports BC, plans coordinate, neither substitutes for the other, and work can proceed in parallel | Labeled arrow, caption and BIA paragraph. The arrow expresses support rather than chronology. |
| People, processes, facilities, suppliers, technology and legal considerations versus servers, virtual machines, databases, applications/software, networks and data | Scope row and local options. |
| BCP and DRP, BIA's business priority versus IT restoration input, MTD business ceiling and RTO/RPO, testing against recovery objectives | Documents and time rows, plus adjacent BIA paragraph. |
| BC options: alternate worksite, backup personnel, backup call center, alternate suppliers, manual workarounds. DR options: restore technical capabilities with backups, Cloud Backup, Cloud Recovery Site and Hot/Warm/Cold sites | Prose below the scope table. Cloud backup and changing the operating site are separate choices. |
| Bank by a river, monsoon flood of 1.5 m, basement and both power sources, simultaneous BCP/DRP work | Opening case paragraph. |
| BC lead's activation, 300 staff on company laptops and secure connection, alternate branch call center, manual deposits/withdrawals | Continuity paragraph in case. |
| DR manager's activation, primary data center isolation, automated cross-region transaction database failover, latest snapshot and integrity check, both services restored within 3 hours | Recovery paragraph in case. |
| Mobile service restored and contact maintained, HQ inaccessible for two weeks | Closing case paragraph. |

## Paired evaluation

The before capture is the actual existing Edit topic, which uses full headings and supporting paragraphs inside two cards, then repeats several scope details in a table. The after figure changes “Disaster Recovery (DR) — เจาะจงฝั่ง IT” to **DR / กู้คืน IT**. Parentheses, dash, and the full expansion leave the visual; the full term is introduced in the adjacent teaching prose. The scope and metrics remain in a table, and the bank scenario is read as one story rather than two large cards. The figure has equal-sized subject shapes for a qualitative relationship, with larger acronym labels and smaller action labels. No size or length encodes quantity.

| Check | Before → after evidence |
|---|---|
| Educational wording, structure and proportions | [BC/DR before](../../../../artifacts/reading-edit/semantic-transformation/bc-dr-editorial-before.png) · [BC/DR after](../../../../artifacts/reading-edit/semantic-transformation/bc-dr-editorial-after.png) · [Dark narrow figure](../../../../artifacts/reading-edit/semantic-transformation/bc-dr-editorial-dark-512.png) |
| One case in paired sections | [Flood case before](../../../../artifacts/reading-edit/semantic-transformation/bc-dr-editorial-before-section.png) · [Flood case after](../../../../artifacts/reading-edit/semantic-transformation/bc-dr-editorial-after-section.png) |
| Exact source records while surrounding explanation is adapted | [Authorization before](../../../../artifacts/reading-edit/semantic-transformation/authorization-accounting-before.png) · [Authorization after detail](../../../../artifacts/reading-edit/semantic-transformation/authorization-accounting-detail.png) |
| Technical punctuation and whitespace | [Synthetic JSON, command and HTTP before](../../../../artifacts/reading-edit/semantic-transformation/artifact-formats-before.png) · [The same artifacts with revised explanations](../../../../artifacts/reading-edit/semantic-transformation/artifact-formats-after.png). All four fenced payloads are compared exactly. Chrome checks the HTTP header terminators, body, JSON parse, raw region naming and keyboard traversal. |
| HTTP framing detail | [Before](../../../../artifacts/reading-edit/semantic-transformation/artifact-formats-before-section.png) · [After](../../../../artifacts/reading-edit/semantic-transformation/artifact-formats-after-section.png) |

The rubric retains the original weighting. Academic preservation now asks **where the meaning went**, editorial clarity checks whether prose and labels are written for their role, and visual composition uses actual glyph size and hierarchy. Raw syntax remains a separate blocking gate. The earlier reported scores were for different sets and are not recalculated here.

**Transfer question:** If the remote call center keeps taking calls while mobile banking is being restored, which action is BC and which action is DR? The first keeps the business activity operating. The second restores supporting IT. Both can happen at the same time.

Reproduce with `node tools/verify-reading-edit-browser.mjs --dist --authoring-lab --semantic-transformation --screenshots=artifacts/reading-edit/semantic-transformation`. The fixture uses the actual reader and parser. The 512 CSS px viewport is simulated reflow. Native browser zoom and speech output are outside this evidence.

Chrome passed six variants at the matched 1440 CSS px view and checked the BC/DR figure again at dark 512 CSS px. At that narrow width the shortest label rendered at 12.82 px with zero page overflow and all labels inside the SVG viewBox. The separately captured technical appendix passed at dark 1024 CSS px. The independent reviewer checked the topic against the ISC2 comparison slide and transcript, identified omitted substitute staffing and blurred recovery options, and confirmed those details were restored. The reviewer also verified the entire current before topic and all four unchanged raw/code payloads. Servers and virtual machines are shown as separate items in the final capture. The production contract verified 151 expected IDs and original source hashes. The production verifier matched 250 runtime files.
