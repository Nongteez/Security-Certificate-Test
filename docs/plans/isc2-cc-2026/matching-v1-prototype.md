# ISC2 CC 2026 Matching Questions V1

Status: **Matching Questions V1 Prototype Implemented — Pending Human Acceptance**

## Scope and architecture

The existing `#isc2-cc-matching` route now renders configuration, practice, study, and a minimal completion summary. It uses the shared quiz container, question cards, mode cards, buttons, navigation, explanation styling, language preferences, and theme toggle. Only a scoped layout stylesheet is added. No dependencies, new routes, exam integrations, or persistent statistics are introduced.

Configuration offers Practice Mode or Study Answers, fixed Mixed Domains coverage, all two available sample questions derived from the imported bank, and optional question shuffling. Each new session independently shuffles the five terms in each question. Unavailable future counts (10/20/50) are omitted.

`js/core/matching.js` owns isolated in-memory session records. Stable term/target IDs validate answers; array order has no scoring significance. Responses and term order survive question navigation and language changes. Returning to configuration and starting again creates a new session. Reloading discards prototype activity.

Mouse drag/drop, touch pointer dragging, keyboard-operable term and target buttons, and click/tap placement share the same placement function. Moving a placed term onto another placed term swaps them. Replacing from the bank releases the previous term into the bank. Returning to the bank removes its placement. Submission locks placements; Reset clears the current question including its submitted state while preserving its term order.

Practice reveals correctness text/icons, the correct answer for each mistake, explanations, and pair metadata after submission. Study immediately renders the five correct pairs and explanations without assessment controls. The summary counts submitted questions and correct pairs; two samples yield at most ten points. The UI explicitly identifies prototype scoring as separate from official ISC2 scoring.

## Dedicated sample bank schema

`data/matching/isc2-cc-2026-samples.js` exports exactly two original questions (`MATCH-CC26-001`, `MATCH-CC26-002`), each with five pairs and no distractors. Each question has `id`, bilingual `instruction`, and `pairs`. Each pair has stable `termId` and `targetId`, bilingual `term`, `description`, and `explanation`, plus `domain`, `objective`, `topic`, and repository-relative `sources`. Pair metadata is editorial classification for this prototype, not a new shared schema.

## Academic review

| Sample | Concepts | Project source alignment |
| --- | --- | --- |
| 001 | ACL; Stateful Firewall; Spear Phishing; Data Owner; RPO | Reading D3 logical access controls; Reading D4 network controls; D2 §2.3 social engineering; D5 §5.1 data handling with D1 Surm §10.1 and D3 sum supplemental ownership references; D2 §2.2 recovery metrics |
| 002 | RBAC; IPS; Whaling; Hashing; RTO | D3 §3.2 access models; D4 network controls; D2 §2.3 social engineering; D5 §5.1 hashing; D2 §2.2 recovery metrics |

Descriptions have one unambiguous answer within their five-term sets. Targeted phishing types appear in separate questions. RPO measures acceptable data loss in time; RTO is a restoration-time objective, not a guarantee or total business downtime. A stateful firewall tracks connection context; an IPS can actively block traffic. ACL is mapped to logical access controls with D4 networking examples. The owner makes classification/access decisions, distinct from the custodian implementing controls. Hash digest length is qualified by the chosen algorithm; integrity verification requires a trusted reference and does not itself establish sender identity. Thai translations preserve these qualifications. No certification examination questions were copied. These are author-reviewed samples pending human academic and bilingual acceptance; no independent reviewer approval is claimed.

## Validation

- `node --test tools/verify-matching-v1.mjs`: **6 passed, 0 failed**.
- Schema: two questions, five unique stable term IDs and target IDs each, complete EN/TH content, metadata, and existing source paths.
- Placement: replacement, swaps, return-to-bank, invalid IDs, complete-only submission, submission lock, Reset, and 500 sequential moves preserve term uniqueness.
- Session: question shuffle, stable answer order and placements after navigation, 5/10 = 50% scoring, and unassessed study.
- Lightweight rendering fixtures exercise configuration/practice navigation/reset across EN/TH/EN+TH and study correct-pair/explanation rendering without assessment buttons.
- Syntax checks passed for the UI, engine, and sample bank. Scoped whitespace check passed.
- SHA256 comparison passed for all 622 captured protected files: selector markup/styles/registry, existing state/quiz/storage modules, existing content and academic sources, and existing exam banks. Baseline was captured at task start, including pre-existing user changes. The preservation test uses the local `scratch/matching-protected-baseline.json` task artifact and skips on checkouts without that artifact; all other tests run independently.
- No browser or Computer Use launched. No claim of verified visual or physical input behavior.

## Exact files for this task

Created:
- `data/matching/isc2-cc-2026-samples.js`
- `js/core/matching.js`
- `css/matching.css`
- `tools/verify-matching-v1.mjs`
- `docs/plans/isc2-cc-2026/matching-v1-prototype.md`
- `scratch/matching-protected-baseline.json` (local verification artifact)

Modified:
- `js/ui/screen-matching.js` (existing scaffold from this work session)
- `index.html` (one stylesheet link)
- `docs/plans/task.md` (task status)

Existing certification selection layout, green New badge, neutral development status, routes, other feature internals, banks, learning content, progress, and scoring remain unchanged by this task. Other pre-existing modified/untracked files were left in place.

## Manual acceptance and next phase

Manually review desktop/mobile layouts, long Thai/bilingual wrapping, Light/Dark styling, physical mouse and touch dragging, click/tap fallback, keyboard-only operation/focus, navigation, route reload, and completion review. Native pointer and drag event behavior cannot be established with source-level tests. Session persistence and larger question-count options are intentionally outside this prototype. Human academic review should confirm pair wording and metadata mapping before bank expansion.

Stop at this two-question prototype. Await feedback before expanding the bank, integrating Mock Exam, or adding analytics/persistence.


## Matching Configuration UI remediation

Status: **Matching Configuration UI Remediation — Pending Human Acceptance**

Human acceptance rejected the earlier configuration presentation. Its raw headings, shallow horizontal buttons, plain coverage/count text, native checkbox, and full-width action lacked a consistent setup hierarchy. The corrected configuration reuses the Practice Exam mode-card component and selected border/background, standard section labels, shared quiz/question-card shell, metadata badges, primary button, and theme toggle. Scoped SVGs use the existing inline stroke/currentColor icon convention. Radio visuals follow the existing learning selector's 22px ring / 10px blue dot convention, using native radio inputs for accessible selection. The shuffle checkbox is styled as an accessible theme-aware switch.

Changes:
- Two equal-height, full-width stacked mode cards with left icons, readable titles/descriptions and right radio indicators.
- A structured Mixed Domains information card with layers icon and five informational domain labels; wording explicitly allows a selection of domains per question.
- Four equal desktop count cards (10/20/50/All), two columns on mobile. All is the initial selection; larger options are disabled against the loaded bank length. The available-question and pair totals, selected-count footer and availability are derived from the imported bank. Future enabled counts constrain the new session's question list without changing the engine; shuffling still occurs before that selection.
- Separate Options section with shuffle explanation and styled switch.
- Subtle section dividers and a footer with selected mode, question/pair totals and a natural-width primary action; footer stacks on mobile.
- English-only configuration and theme control retained without changing the global language preference.

Exact product/documentation files changed in this remediation:
- `js/ui/screen-matching.js`
- `css/matching.css`
- `docs/plans/isc2-cc-2026/matching-v1-prototype.md`
- `docs/plans/task.md`

Local verification artifacts: `scratch/matching-remediation-before.txt`, `scratch/matching-remediation-after.txt`, `scratch/matching-remediation-preserved.json`, and `scratch/matching-remediation-ui-before.txt`.

Validation:
- UI syntax and scoped whitespace checks passed.
- Static render checks passed for English-only configuration under all three saved language preferences, retained practice controls, mode switching, selected/disabled count cards, coverage labels, switch and footer.
- An in-memory bank expansion to 20 questions enabled available numeric options, displayed 100 pairs and started a selected 10-question session. No bank file changed.
- Exact source comparisons confirmed summary, practice, study/review markup and drag/drop/navigation handlers unchanged. Current-task hashes confirmed sample bank, matching engine, certification selector and its styles unchanged.
- Existing `node --test tools/verify-matching-v1.mjs`: 5 pass / 1 fail both before and after. The failure is the old protected snapshot for `js/ui/screen-versions.js`, predating the separately authorized Reading Notes Note badge. The old baseline was not overwritten or relaxed.

No browser or Computer Use launched. Manual acceptance remains required for desktop/mobile spacing, mode-card height and typography, radio/toggle states, keyboard behavior, both themes, contrast, and footer wrapping. No other matching screens were redesigned, and no questions, scoring, routes, learning content, or certification card layout changed.


## Compact count presets and custom input

Implemented five equal desktop selection controls: 10, 20, 50, All and Custom. All remains the initial selection. Numeric presets are disabled when they exceed the imported bank length. Custom reveals a compact number field using the Practice Exam's `form-input count-input` classes with bank-derived min/max and a step of one. Values must represent positive safe integers within the available range; blank, zero, negative, fractional, exponential, nonnumeric and out-of-range values fail validation. Inline feedback uses the existing red token and accessible invalid/description/live attributes. The start button and English summary update while typing without replacing the focused field. Invalid input is also rejected by the start handler.

Both Practice and Study use the selected count. The existing session shuffle runs before slicing the requested number of questions; sequential sessions retain bank order. The five-pair question schema makes the selected pair total equal to the sum of the selected number of bank entries. No bank or matching-engine changes were made. Other configuration sections, matching views, language/theme handling and routes are retained.

Files for this change:
- Modified `js/ui/screen-matching.js`, `css/matching.css`, this report, and `docs/plans/task.md`.
- Created `tools/verify-matching-counts.mjs`.
- Local existing-suite log: `scratch/matching-counts-v1-regression.txt`.

Validation: `node --test tools/verify-matching-counts.mjs` passed 5/5 tests. Coverage includes initial All selection, disabled presets, numeric input classes/limits, invalid-value blocking, dynamic summary and error state, exact counts for Practice/Study, and unique questions in sequential/random sessions. A synthetic 60-question bank was used only in process memory to validate enabled 10/20/50 presets and a custom 17-question session; original sample data was restored in the test process and no bank files changed. Syntax and scoped diff checks passed. Existing V1 suite remains 5 pass / 1 previously reported selector snapshot failure. No browser or Computer Use launched. Compact spacing, responsive wrapping and native input behavior require manual acceptance.

## Matching Practice UI Refinement — Pending Human Acceptance

The active practice view uses the Practice Exam quiz container, header, mode pill, timer, language and theme controls, domain pill, score segment, progress track, question typography, option feedback, explanation header and bottom actions. The practice-specific CSS applies under `.matching-practice`.

- The instruction leads directly into five numbered rows with wider descriptions and compact drop zones. The shuffled Answer Bank follows the rows and displays placement progress. Reset and Submit Answer close the card.
- Native buttons support selection and placement, swaps and individual removal. Mouse dragging and touch pointer movement share the engine's placement function. Drop highlights and visible keyboard focus use the existing blue tokens.
- Each submitted question advances progress once. Correct and Wrong count submitted pairs only. The existing engine scores and validates all five pairs. Practice bindings guard against reset and resubmission once locked.
- Locked rows retain the submitted terms and use the quiz feedback icons and colors. The separate explanation lists each correct term and the bank's bilingual explanation, with the submitted term repeated for mistakes. The samples have no exam tips.
- Previous and Next are below the exercise and feedback. Forward navigation requires submission. Finish Practice opens the existing summary. Exit Quiz returns to configuration.

Modified files in this refinement:
- `js/ui/screen-matching.js`
- `css/matching.css`
- `tools/verify-matching-v1.mjs`
- `tools/verify-matching-counts.mjs`
- `docs/plans/isc2-cc-2026/matching-v1-prototype.md`
- `docs/plans/task.md`

The focused Node suites passed 11 functional checks. The historical selector snapshot failed on `js/ui/screen-versions.js` before and after. The count fixture now submits practice questions before advancing. A renderer fixture checks placement, X removal, swaps, bank return, synthetic touch and drag callbacks, reset, incomplete submission, submission lock, progress, feedback, revisiting and completion. A 3/5 followed by 5/5 produced 8/10 and 80%. Static markup checks cover English, Thai and bilingual practice. Syntax checks passed.

Targeted SHA-256 checks matched the recorded engine, two-question sample bank, selector source and selector CSS. The workspace-wide digest was inconclusive after four unrelated untracked files appeared during the task. The Practice Exam source and shared stylesheet were inspected as references. Study, summary and review retain their original rendering path.

Manual acceptance covers 1366 × 768 density, narrow-screen wrapping and scrolling, both themes, bilingual typography, bank height, physical mouse and touch dragging, keyboard placement, visible focus, and feedback/navigation positioning. Validation used source and Node checks only.

## Matching Practice UI Refinement — Pending Human Acceptance

Practice uses whitespace between rows, aligned number columns, a wider gutter and a 3:2 description/target grid that stacks on narrow screens. Empty targets have dashed borders and accessible names linked to descriptions. Placed terms are centered with a small removal control. Reset is beside the instruction. Text-only choices wrap below the rows, and the choice strip disappears once all terms are placed. The bank heading, matching counter, surrounding panel, handles, placeholder text, bottom reset row and separate submit control were removed from active practice.

Click, tap and keyboard button activation use the same placement engine as desktop drop and touch callbacks. A touch requires a hold of at least 220 ms followed by movement of at least 8 CSS pixels to start dragging. Immediate swipes yield to scrolling. Cancellation clears the highlight. Occupied targets swap placed terms or release the displaced term when replaced from the available choices.

Next Question stays disabled until all rows are filled. Its first activation validates and locks the current response, updates submitted-pair counters and question progress, and focuses the existing explanation. The next activation advances. On the final question the action changes to Finish Practice after feedback. Previous restores the submitted rows. An old evaluation handler cannot advance a question or score it again. The original engine owns validation, placements and scoring.

### Source and Node validation

- JavaScript syntax and static checks passed for the practice screen and focused tests. The scoped CSS check passed. All six targeted functional tests passed against the live workspace, including custom counts, sequential and random sessions, all language settings, Study Answers rendering and navigation.
- The event fixture covers synthetic drag, click, hold-to-drag, swipe and cancellation, placement, removal, occupied swaps, moving to empty targets, replacement, reset, blocked incomplete submission, repeated evaluation, answer locks, progress, revisit, bilingual feedback, review and one-question completion. The two-question fixture scored 3/5 then 5/5, giving 80%.
- At the start, the full two-suite run had 11 passes and one existing historical selector hash failure at `js/ui/screen-versions.js`. During the task the sample module changed externally from two to seven entries. The final live run had seven passes and five failures. Four assertions assume the prior two-question bank (preset limit, custom range, sample cardinality and total scoring). An isolated Node process using only the first two prototype entries passed 11 checks with the same selector snapshot failure. The snapshot assertions remain in place.
- The prior targeted hashes matched the engine, selector and selector stylesheet. The bank hash changed externally. Edits were confined to the six files listed below. The source bank, staged work, Practice Exam, configuration, study, results and review were outside the editing scope.
- Manual acceptance still covers physical mouse dragging, press-and-drag versus ordinary touch scrolling, keyboard focus and activation, responsive wrapping of long bilingual terms, layout density, both themes and feedback scrolling. Validation used source inspection and synthetic Node events only.

Files modified in this refinement:
- `js/ui/screen-matching.js`
- `css/matching.css`
- `tools/verify-matching-v1.mjs`
- `tools/verify-matching-counts.mjs`
- `docs/plans/isc2-cc-2026/matching-v1-prototype.md`
- `docs/plans/task.md`
