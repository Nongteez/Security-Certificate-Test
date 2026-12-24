# Study Answers & Reading Notes Resume Persistence Implementation Plan

> **For Antigravity:** REQUIRED WORKFLOW: Use `.agent/workflows/execute-plan.md` to execute this plan in single-flow mode.

**Goal:** Add `localStorage` persistence and `.resume-session-card` resume/discard UI for Study Answers and Reading Notes (plus Home discard for Quiz), stacked vertically by recency on the Home screen and supported on the Start screen for Study Answers.

**Architecture:** Isolate Study Answers persistence under `sec_cert_study_answers_v1` in `js/core/study-answers.js`, add stored-only reading progress readers in `js/core/reading-edit-progress.js` paired with a lightweight domain/topic summary helper (`js/core/reading-edit-summary.js`), and render stacked `.resume-session-card` entries in `js/ui/screen-home.js` and `js/ui/screen-start.js` with clean discard actions and reload restoration.

**Tech Stack:** Vanilla ES Modules, Browser `localStorage` with defensive in-memory fallback, Node `node:test`, Headless Chrome CDP verification.

---

### Task 1: Study Answers Persistence & Resume Core

**Files:**
- Modify: `js/core/study-answers.js`
- Modify: `js/ui/screen-study-answers.js`
- Test: `tools/verify-resume-study-reading.mjs`

**Steps:**
1. Add `STUDY_ANSWERS_STORAGE_KEY = 'sec_cert_study_answers_v1'`, `STUDY_ANSWERS_SCHEMA_VERSION = 1`, safe storage resolver, `validateStudyAnswersSession`, `buildStudyAnswersSnapshot`, `saveStudyAnswersSession`, `loadStudyAnswersSession`, `clearStudyAnswersSession`, `hasStudyAnswersSession`, `persistCurrentStudyAnswers`, and async `resumeStudyAnswersSession`.
2. Save snapshot in `openStudyAnswers` and in `screen-study-answers.js` on Next/Previous navigation and language toggles. Keep `createStudySelection` completely pure (no storage writes).
3. Update `setupStudyHistory` so reloading `#isc2-cc-<version>-study` with a matching stored session restores it automatically, while missing/invalid sessions still fall back safely to `cert-start`.

---

### Task 2: Reading Notes Stored-State Helper & Summary Module

**Files:**
- Modify: `js/core/reading-edit-progress.js`
- Create: `js/core/reading-edit-summary.js`
- Test: `tools/verify-resume-study-reading.mjs`

**Steps:**
1. Export `loadStoredReadingProgress(providedStorage)` and `hasStoredReadingProgress(providedStorage)` from `js/core/reading-edit-progress.js` (returning `null`/`false` when `sec_cert_reading_edit_progress_v1` is absent or invalid).
2. Create `js/core/reading-edit-summary.js` importing lightweight `domain-1.js`..`domain-5.js` metadata to resolve Domain short title, current Topic/Objective/Review label, and overall progress percentage for any stored Reading Notes snapshot.

---

### Task 3: Home & Start Screen Stacked Resume Cards + Discard Actions

**Files:**
- Modify: `js/ui/screen-home.js`
- Modify: `js/ui/screen-start.js`
- Modify: `js/ui/renderer.js`
- Modify: `css/components.css`

**Steps:**
1. Render stacked `.resume-session-card` items on `screen-home.js` for Quiz, Study Answers, and Reading Notes sorted by `updatedAt` descending, each with `Resume ... →` and `Discard ...` (`.btn-text-danger`) plus inline error reporting.
2. Wire `onResumeReading` (or unified resume navigation callback) from `js/ui/renderer.js` into `renderHomeScreen` so clicking `Resume Reading →` sets `state.selectedCertification`, sets `state.screen = 'reading-notes-edit'`, pushes `#reading-notes-edit`, and renders the reader at the exact saved Domain/Topic/Scroll.
3. Render matching Study Answers `.resume-session-card` in `js/ui/screen-start.js` with `Resume Study →` and `Discard Study`.
4. Add minimal CSS rules in `css/components.css` for clean stacking margins (`.resume-section .resume-session-card:last-child`, `.start-panel-card .resume-session-card + .resume-session-card`).

---

### Task 4: Automated Unit & Browser Verification

**Files:**
- Create: `tools/verify-resume-study-reading.mjs`
- Create: `tools/verify-resume-study-reading-browser.mjs`
- Modify: `tools/verify-study-answers.mjs` (align with persisted Study Answers key isolation while keeping Quiz storage strictly untouched)
- Modify: `docs/plans/task.md`

**Steps:**
1. Run unit tests (`verify-resume-study-reading.mjs`, `verify-study-answers.mjs`, `verify-reading-persistence.mjs`, and existing session tests).
2. Run headless Chrome browser verification (`verify-resume-study-reading-browser.mjs`) testing Study Answers autosave + reload + Home resume + Start resume, Reading Notes Domain/Topic resume from Home, multi-card stacking order, Discard buttons, cross-feature storage isolation, Light/Dark themes, and Desktop/Mobile zero overflow.
3. Record evidence and mark task completed in `docs/plans/task.md`.
