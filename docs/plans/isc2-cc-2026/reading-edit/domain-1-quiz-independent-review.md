# Domain 1 quiz independent educational review

**Disposition — READY FOR HUMAN ACCEPTANCE.** The independent review found no remaining blocker or significant finding in this refinement. The reviewers did not author the implementation. Human acceptance and the Final Domain 1 Audit remain separate.

## Academic and editorial review

| Question | Reviewed answer | What the explanation establishes |
|---|---|---|
| 1 · Payroll | C · Integrity | Unauthorized changes directly affect the correctness of the records. The missing alert is a distinct detection issue. |
| 2 · Finance folder | A · Authorization | The employee has already authenticated. Access to the folder depends on what that identity may do. |
| 3 · Cyber insurance | C · Risk Transfer (Sharing) | The THB 50 million coverage is bounded by the policy. Uncovered or excess loss remains with the organization. |
| 4 · Vulnerability scan | B · Due Diligence | Authorized scanning to prepare a risk report is evidence-gathering and assessment. |
| 5 · Patch | D · Due Care | Installing an authorized patch is the protective action. The discovery scan and verification are diligence activities. |
| 6 · DDoS risk | D · Risk Acceptance | The question keeps THB 1,000,000 per year and THB 50,000 ALE. The authorized decision determines the treatment. The cost comparison alone supplies insufficient grounds to generalize. |
| 7 · Internal LAN | B · Zero Trust principles | Internal network location does not confer trust. MFA and device-health checks are consistent with Zero Trust, and the scenario does not establish a complete architecture. |
| 8 · CCTV warning | A · Deterrent | The warning is intended to make intruders hesitate. CCTV monitoring or later footage review can provide a separate detective function. |

All eight scenarios and learning objectives carry forward from the saved lesson. The visible answer sequence is **C, A, C, B, D, D, B, A**, with two keys per letter and no repeating four-question cycle. Stable option IDs determine correctness, so the recorded result does not depend on an answer letter. The clarified prompts and Thai reasoning preserve the original teaching points. [Before snapshot](../../../../artifacts/reading-edit/domain-1/quiz-refinement/before-domain-1.md) · [Current quiz and reference](../../../../content/isc2-cc-2026/reading-edit/domain-1.md#topic-1-5-distinctions-scenarios)

The five keyword tables retain **8 / 6 / 4 / 3 / 2** mappings, respectively. The search text retains the English terms and adds Thai equivalents. The surrounding explanation still treats keywords as clues, conditions SLA-related transfer on an actual allocation of liability and ties formal risk acceptance to the risk owner's decision. A learner can therefore use the review to distinguish a signed decision to bear residual risk from a proposal that merely quotes a higher control cost.

## Educational design and integration

- The quiz presents the English scenario, emphasizes the decision and then offers four full-row controls. The Thai feedback follows submission. Correctness, selection and review status use words or symbols in addition to color. The quiz step controls are inside their own component, and completion shows counts, percentage and actions for reworking the exercise. The summary describes practice performance.
- The reusable component is applied to the MFA check, document-classification practice, security-control practice, two ethical decisions and final review. It omits the question navigator on single-question checks. Open-ended case disclosures and the risk and governance exercise patterns remain in place.
- Content, option IDs and explanations are in the Markdown. The component validates structured options, uses DOM text APIs and holds attempts in the Reading Note (Edit) screen instance. Local button events do not write objective routes or stored progress. The Domain 1 content diff from the pre-refinement snapshot is confined to the exercise groups and keyword reference. Its lesson and topic anchors remain in place. [Shared component](../../../../js/ui/components/reading-review.js) · [Styles](../../../../css/reading-review.css)

## Findings resolved after the first pass

- The focused prompt now describes its full English scenario, question position and answered count through `aria-describedby`. The implementation brings the stem into view without taking focus away when the learner submits an answer. The feedback region announces the result and the visible incorrect feedback explicitly labels the correct option. Both incorrect and correct feedback retain text and icons in addition to color. [Incorrect answer](../../../../artifacts/reading-edit/domain-1/quiz-refinement/final/incorrect-light.png) · [Correct answer](../../../../artifacts/reading-edit/domain-1/quiz-refinement/final/correct-dark.png)
- The revised risk-acceptance question requires interpreting the authorized owner's decision rather than matching a word in the stem. The CCTV prompt asks specifically about the warning's effect on potential intruders. A directive rule and a detective recording remain useful distractors in that context. [Long scenario](../../../../artifacts/reading-edit/domain-1/quiz-refinement/final/long-scenario-light.png)
- The optional Thai translation preserves all eight English stems, answer order and keys. The final phone captures show a compact two-line header where necessary, with the translation and Reset controls grouped and both labels legible. Independent review inspected the English mobile and Thai translation captures and compared the Thai questions, options and scenario facts against the current Markdown. [320px dark quiz](../../../../artifacts/reading-edit/domain-1/quiz-refinement/final/initial-320-dark.png) · [390px light quiz](../../../../artifacts/reading-edit/domain-1/quiz-refinement/final/long-option-390-light.png) · [Thai at 320px](../../../../artifacts/reading-edit/shared-quiz-translation/d1-quiz-th-mobile-320-light.png)

## Verification and limits

- The final run exercised 32 option selections, score boundaries of 0/8, 1/8, 4/8, 7/8 and 8/8, answer retention and review/reset. The completion and missed-answer captures show distinct internal navigation. The objective-level Next still targets Domain 2 Objective 2.1. [Chrome output](../../../../artifacts/reading-edit/domain-1/quiz-refinement/final/verification.json) · [Completion](../../../../artifacts/reading-edit/domain-1/quiz-refinement/final/completed-light.png) · [Review incorrect answers](../../../../artifacts/reading-edit/domain-1/quiz-refinement/final/review-incorrect-light.png)
- English, Thai and case-insensitive filtering, all 23 mappings, category filtering, the empty state and filter reset passed. I checked the actual final light empty state and dark mobile keyword layout. The run reports no page, quiz or table overflow at the five tested mobile widths in either theme and a 44 CSS px minimum target recorded for the tested review controls. [Keyword empty state](../../../../artifacts/reading-edit/domain-1/quiz-refinement/final/keyword-empty-light.png) · [Keyword reference at 390px](../../../../artifacts/reading-edit/domain-1/quiz-refinement/final/keyword-filters-390-dark.png)
- The verification covers Chrome emulation and keyboard interaction. Physical touch devices, spoken screen-reader output and native browser zoom were outside this review. The quiz attempt remains in the reader session and starts fresh when the screen is recreated.
