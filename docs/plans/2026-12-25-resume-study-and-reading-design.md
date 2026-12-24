# Study Answers & Reading Notes Resume Persistence Design

**Date:** 2026-12-25  
**Status:** Approved by user  
**Scope:** Local persistence and resume cards for Study Answers and Reading Notes (plus Home discard support for Quiz) using the existing `.resume-session-card` design system.

## 1. Goals

1. Persist active **Study Answers** sessions in `localStorage` so users can close or refresh the browser and resume from the exact question, domain selection, exam version, and language.
2. Surface existing **Reading Notes** (`sec_cert_reading_edit_progress_v1`) progress as a Resume card on the Home screen showing the last read Domain and Topic/Objective, restoring directly to that exact location.
3. Display all unfinished resume cards (**Quiz**, **Study Answers**, **Reading Notes**) stacked vertically on the Home screen using the existing `.resume-session-card` design, ordered by most recently updated, remaining visible until the user explicitly clicks Discard.
4. Also show the Study Answers Resume card on the Certification Start / Setup screen (`screen-start.js`) when it matches the selected exam version.

## 2. Non-Goals

- Do not alter Quiz persistence (`sec_cert_active_session_v1`) or Learning Slides persistence (`sec_cert_learning_progress_v1`) schemas.
- Do not modify Reading Notes editorial content, question bank data, or reader layout.
- Keep all application UI chrome strictly English-only (educational content remains EN / TH / EN+TH).

## 3. Storage Architecture & Isolation

| Feature | Storage Key | Schema | Lifecycle |
| :--- | :--- | :--- | :--- |
| Quiz (existing) | `sec_cert_active_session_v1` | `schemaVersion: 1` | Autosaved on start/answer/nav; cleared on finish or Discard (Home & Start) |
| Study Answers (new) | `sec_cert_study_answers_v1` | `schemaVersion: 1` | Autosaved on open/nav/language switch; persists across close/reload until Discard or new Study Answers selection |
| Reading Notes (existing) | `sec_cert_reading_edit_progress_v1` | `schemaVersion: 1` | Autosaved on domain load/scroll/nav/pagehide; displayed on Home only when persisted data exists; cleared on Discard |

### Study Answers Payload (`sec_cert_study_answers_v1`)

```json
{
  "schemaVersion": 1,
  "vendorId": "isc2",
  "certId": "cc",
  "certificationId": "isc2-cc",
  "certName": "Certified in Cybersecurity",
  "version": "next-bank",
  "outlineTitle": "ISC2 CC 2026 — Practice Exam",
  "selectedDomains": [1, 2],
  "questionCount": 25,
  "questionIds": [584, 585],
  "currentIndex": 4,
  "language": "both",
  "updatedAt": 1766615000000
}
```

### Reading Notes Stored Helper (`js/core/reading-edit-progress.js`)

- Add `loadStoredReadingProgress(providedStorage)` and `hasStoredReadingProgress(providedStorage)` returning `null` / `false` when `sec_cert_reading_edit_progress_v1` is absent or invalid (preventing phantom Resume cards for first-time visitors while keeping `loadReadingProgress()` backward-compatible).
- Add lightweight summary helper (`js/core/reading-edit-summary.js`) mapping `(lastDomainId, lastTopicId, lastObjectiveId)` against `content/isc2-cc-2026/reading/domain-1..5.js` to compute exact Domain short title, current Topic/Objective/Review label, and progress percentage.

## 4. UI Design (Reusing `.resume-session-card`)

### Home Screen (`js/ui/screen-home.js`)
- Single `.resume-section` containing stacked `.resume-session-card` items sorted by `updatedAt` descending.
- **Quiz card**: `UNFINISHED QUIZ IN PROGRESS` | `PRACTICE MODE` / `EXAM MODE`, `Resume Quiz →`, `Discard Quiz` (`.btn-text-danger`).
- **Study Answers card**: `STUDY ANSWERS IN PROGRESS` | `STUDY ANSWERS`, title (`outlineTitle`), progress bar, `Question X of Y` + domain summary, `Resume Study →`, `Discard Study` (`.btn-text-danger`).
- **Reading Notes card**: `READING IN PROGRESS` | `READING NOTES`, title `ISC2 CC 2026 — Reading Notes`, progress bar, `Domain X: <Short Title>` + `<Topic / Objective / Review>`, `Resume Reading →`, `Discard Reading` (`.btn-text-danger`).

### Certification Start Screen (`js/ui/screen-start.js`)
- Displays matching Study Answers `.resume-session-card` (when `storedStudy.version === examVersion`) with `Resume Study →` and `Discard Study`.
- Starting a new Quiz continues to ignore/preserve Study Answers storage and vice versa.

### Reload & History Handling (`js/core/study-answers.js`)
- Refreshing `#isc2-cc-<version>-study` restores the matching saved Study Answers session asynchronously and renders the exact saved question.
- Direct navigation to `#isc2-cc-<version>-study` with no matching saved session continues to redirect safely to `cert-start`.

## 5. Verification Strategy

1. Unit tests covering Study Answers persistence validation, corrupted JSON safety, storage isolation from Quiz, Reading Notes `loadStoredReadingProgress` & summary calculation, and Home/Start card rendering & discard actions.
2. Update `tools/verify-study-answers.mjs` to validate Study Answers storage isolation (writes only `sec_cert_study_answers_v1`, never mutates Quiz storage or `state.quiz`).
3. End-to-end headless Chrome verification checking: open Study Answers → navigate → reload/close → Home stacked cards → Resume Study / Resume Reading / Discard each card, plus Light/Dark themes and Desktop/Mobile layout with zero horizontal overflow and zero console errors.
