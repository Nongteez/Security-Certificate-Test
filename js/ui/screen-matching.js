import { t } from '../core/i18n.js';
import { state, updateSetup } from '../core/state.js';
import certifications from '../../data/certifications.js';
import versions from '../../data/exam-versions.js';
import { renderThemeToggle, attachThemeToggle } from './components/theme-toggle.js';

export function matchingDescription() {
  const feature = versions.find(entry => entry.type === 'matching');
  const language = state.setup.language;
  return [language !== 'th' ? `<span lang="en">${feature.description}</span>` : '',
    language !== 'en' ? `<span lang="th">${feature.descriptionTh}</span>` : ''].filter(Boolean).join('<br>');
}

import bank from '../../data/matching/isc2-cc-2026-samples.js';
import { createMatchingSession, placeTerm, resetMatching, pairScore, submitMatching, matchingSummary, matchingStats, matchingWrongQuestions } from '../core/matching.js';
import {
  buildMatchingSnapshot,
  saveMatchingSession,
  loadMatchingSession,
  clearMatchingSession,
  restoreMatchingSession,
  summarizeMatchingSession
} from '../core/matching-storage.js';

const model = { view: 'config', shuffle: false, count: 'all', customCount: '1', session: null, selected: null, reviewIndex: 0 };

function persistMatchingState() {
  if (!model.session) return false;
  if (model.view !== 'practice' && !(model.view === 'question' && model.session.mode === 'study')) {
    return false;
  }
  const snapshot = buildMatchingSnapshot({
    session: model.session,
    view: model.view,
    shuffle: model.shuffle,
    language: state.setup.language
  });
  return snapshot ? saveMatchingSession(snapshot) : false;
}

/**
 * Restores a persisted Matching session from localStorage into screen-matching state.
 * Used by both Home Resume and Matching Configuration Resume buttons.
 * @param {Object|null} [storedSession]
 * @returns {boolean}
 */
export function openSavedMatchingSession(storedSession = null) {
  const stored = storedSession || loadMatchingSession();
  const hydrated = restoreMatchingSession(stored, bank);
  if (!hydrated) return false;
  model.session = hydrated.session;
  model.view = hydrated.view;
  model.shuffle = hydrated.shuffle;
  model.selected = null;
  updateSetup({ language: hydrated.language });
  return true;
}
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function text(en, th) {
  if (model.view === 'config') return `<span lang="en">${escape(en)}</span>`;
  return [state.setup.language !== 'th' ? `<span lang="en">${escape(en)}</span>` : '',
    state.setup.language !== 'en' ? `<span lang="th">${escape(th)}</span>` : ''].filter(Boolean).join(' ');
}
const bi = value => text(value.en, value.th);
const selectedQuestionCount = () => {
  const value = model.count === 'all' ? String(bank.length) : model.count === 'custom' ? model.customCount : String(model.count);
  const count = Number(value);
  return /^\d+$/.test(value) && Number.isSafeInteger(count) && count >= 1 && count <= bank.length ? count : null;
};
const countError = () => `Enter a whole number from 1 to ${bank.length}.`;

function renderMatchingFeedback(q, response, { study = false } = {}) {
  const terms = new Map(q.pairs.map(p => [p.termId, p.term]));
  const tip = q.examTip;
  const tipText = tip?.en && tip?.th ? bi(tip) : escape(tip?.en || tip?.th || '');
  return `<section class="explanation-box" id="matching-feedback" aria-labelledby="matching-explanation-title" tabindex="-1">
    <div class="explanation-header" id="matching-explanation-title">
      <span>💡 ${text('Explanation','คำอธิบาย')}</span>
      ${study ? '' : `<span>${pairScore(q, response)} / ${q.pairs.length} ${text('Correct','ถูกต้อง')}</span>`}
    </div>
    <ol class="matching-feedback-list">
      ${q.pairs.map((pair, index) => {
        const chosen = study ? pair.termId : response.placements[pair.targetId];
        const ok = study || chosen === pair.termId;
        return `<li class="matching-explanation">
          <span class="exp-letter-tag ${ok ? 'exp-status-correct' : 'exp-status-incorrect'}" role="img" aria-label="${index + 1}. ${ok ? 'Correct' : 'Incorrect'}">${index + 1}</span>
          <strong class="pair-answer">${bi(pair.term)}</strong>
          ${ok ? '' : `<p class="pair-mistake">${text('Your answer:', 'คำตอบของคุณ:')} ${bi(terms.get(chosen))}</p>`}
          <p class="exp-p exp-section-body">${bi(pair.explanation)}</p>
        </li>`;
      }).join('')}
    </ol>
    ${tipText ? `<p class="exp-p matching-exam-tip"><strong class="exp-title-text">${text('Exam Tip','เคล็ดลับการสอบ')}</strong> ${tipText}</p>` : ''}
  </section>`;
}

function practiceView(session, q, response, controls) {
  const stats = matchingStats(session);
  const completed = stats.completedQuestions;
  const correct = stats.correctPairs;
  const wrong = stats.incorrectPairs;
  const total = stats.totalQuestions;
  const last = session.index === total - 1;
  const locked = response.submitted;
  const placed = Object.values(response.placements);
  const terms = new Map(q.pairs.map(p => [p.termId, p.term]));
  const available = response.order.filter(id => !placed.includes(id));
  const chip = (id, row) => `<button type="button" class="btn btn-secondary matching-term ${model.selected === id ? 'selected' : ''}"
    id="${id}" data-term="${id}" ${row === undefined ? '' : `aria-describedby="description-${row}"`} draggable="true" aria-pressed="${model.selected === id}">${bi(terms.get(id))}</button>`;
  const mark = ok => `<span class="quiz-feedback-mark" role="img" aria-label="${ok ? 'Correct' : 'Incorrect'}">${ok ? '✓' : '✕'}</span>`;
  const rows = q.pairs.map((p, i) => {
    const id = response.placements[p.targetId];
    const description = `<div class="pair-description" id="description-${i}"><span>${i+1}.</span><div>${bi(p.description)}</div></div>`;
    const ok = id === p.termId;
    const zone = locked
      ? `<div class="matching-zone option-item ${ok ? 'correct' : 'wrong'}" aria-disabled="true">${mark(ok)}<span>${bi(terms.get(id))}</span></div>`
      : `<div class="matching-zone" data-zone="${p.targetId}">
          ${id ? chip(id, i) + `<button type="button" class="pair-remove" data-remove="${id}" aria-label="${state.setup.language === 'th' ? 'นำออก' : 'Remove'} ${escape(terms.get(id)[state.setup.language === 'th' ? 'th' : 'en'])}" >×</button>` :
            `<button type="button" class="matching-target" id="${p.targetId}" data-target="${p.targetId}" aria-label="${state.setup.language === 'th' ? 'ช่องคำตอบ' : 'Answer'} ${i+1}" aria-describedby="description-${i}"></button>`}
        </div>`;
    return `<li class="matching-row">${description}${zone}</li>`;
  }).join('');
  const explanation = locked ? renderMatchingFeedback(q, response) : '';
  const disabled = locked ? 'disabled' : '';
  const resetTooltip = state.setup.language === 'th'
    ? 'รีเซ็ตคำตอบ'
    : state.setup.language === 'both'
      ? 'Reset Answers · รีเซ็ตคำตอบ'
      : 'Reset Answers';
  const ready = locked || available.length === 0;
  const canAdvance = locked && !last;
  const actionLabel = locked ? t(last ? 'finishPractice' : 'nextQuestion') : 'Submit Answer';
  const finishModal = `
    <div class="setup-modal-backdrop" id="matching-finish-modal" role="dialog" aria-modal="true" aria-labelledby="matching-finish-modal-title" style="display: none;">
      <div class="setup-modal-content">
        <div class="modal-header-icon">${stats.unansweredQuestions === 0 ? '🎉' : '⚠️'}</div>
        <h3 class="modal-title" id="matching-finish-modal-title">${text('Finish Practice?', 'ยืนยันการจบการฝึกฝน?')}</h3>
        <p class="modal-desc">${stats.unansweredQuestions === 0
          ? text('All matching questions have been submitted. Are you ready to finish and view your results?', 'คุณส่งคำตอบครบทุกข้อแล้ว พร้อมจบการฝึกฝนและดูสรุปผลหรือไม่?')
          : text('You still have unanswered matching questions. Only submitted questions are scored; unsubmitted placements do not receive credit.', 'คุณยังมีข้อที่ยังไม่ได้ส่งคำตอบ ระบบจะคิดคะแนนเฉพาะข้อที่ส่งแล้วเท่านั้น คำที่วางไว้แต่ยังไม่ส่งจะไม่ได้รับคะแนน')}</p>
        <div class="modal-summary-box">
          <div class="summary-item">
            <strong>${text('Answered', 'ตอบแล้ว')}:</strong>
            <span style="color: var(--green);">${stats.completedQuestions} / ${stats.totalQuestions}</span>
          </div>
          ${stats.unansweredQuestions > 0 ? `
            <div class="summary-item">
              <strong>${text('Unanswered', 'ยังไม่ได้ตอบ')}:</strong>
              <span style="color: var(--red); font-weight: 700;">${stats.unansweredQuestions}</span>
            </div>
          ` : ''}
        </div>
        <div class="modal-btn-row">
          <button type="button" class="btn btn-secondary" id="matching-finish-cancel">${text('Continue Practice', 'ฝึกทำต่อ')}</button>
          <button type="button" class="btn btn-primary" id="matching-finish-confirm">${text('Finish / Submit', 'ส่งและสรุปผล')}</button>
        </div>
      </div>
    </div>`;
  return `<main class="quiz-container quiz-minimal-2026 quiz-explanation-separated matching-screen matching-practice">
    <header class="quiz-header">
      <div class="quiz-header-left">
        <button type="button" class="btn btn-secondary btn-quiz-exit" id="matching-back">← ${t('exitQuiz')}</button>
        <div class="quiz-cert-badge"><span>ISC2 CC</span><span class="quiz-mode-pill practice">MATCHING</span></div>
      </div>
      <div class="quiz-header-right"><div class="quiz-timer-badge"><span>⏱ ${t('noTimeLimit')}</span></div>${controls}</div>
    </header>
    <div class="quiz-meta-bar">
      <div class="quiz-meta-left">
        <span class="domain-pill">Mixed Domains</span>
        <div class="quiz-question-counter quiz-progress-text" role="status">${text(`Question ${session.index+1} / ${total}`,`ข้อ ${session.index+1} / ${total}`)}</div>
      </div>
      <div class="quiz-meta-actions">
        <div class="quiz-score-segment" role="status">
          <div class="score-segment-item score-segment-correct"><span class="score-icon">✓</span><span class="score-val">${correct}</span><span class="score-label">${t('correctLabel')}</span></div>
          <div class="score-segment-divider" aria-hidden="true"></div>
          <div class="score-segment-item score-segment-wrong"><span class="score-icon">✕</span><span class="score-val">${wrong}</span><span class="score-label">${t('wrongLabel')}</span></div>
        </div>
        <div class="quiz-finish-actions">
          <button type="button" class="btn btn-finish-quiz practice" id="matching-finish">${t('finishPractice')}</button>
          <button type="button" class="btn btn-secondary btn-quiz-next-header" id="matching-next-header"
            aria-label="${t('nextQuestion').replace(/ →$/, '')}" ${canAdvance ? '' : 'disabled'}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </div>
    <div class="quiz-progress-track" role="progressbar" aria-label="Submitted questions" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${completed}">
      <div class="quiz-progress-fill" style="width: ${completed / total * 100}%"></div>
    </div>
    <article class="question-card" aria-labelledby="matching-question">
      <div class="pair-instruction">
        <div class="question-text-block" id="matching-question" tabindex="-1">
          ${state.setup.language !== 'th' ? '<div class="question-en" lang="en">Match each term to its corresponding description.</div>' : ''}
          ${state.setup.language !== 'en' ? '<div class="question-th" lang="th">จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน</div>' : ''}
        </div>
        <button type="button" class="btn btn-secondary matching-reset-btn" id="matching-reset" aria-label="Reset Answers" title="${resetTooltip}" ${disabled}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
            <path d="M3 3v5h5"/>
          </svg>
        </button>
      </div>
      <ol class="matching-rows">${rows}</ol>
      ${locked || !available.length ? '' : `<div class="matching-terms" data-bank role="group" aria-label="${state.setup.language === 'th' ? 'คำที่เลือกได้' : 'Available terms'}">${available.map(id => chip(id)).join('')}</div>`}
    </article>
    ${explanation}
    <nav class="quiz-actions-bar" aria-label="Question navigation">
      <div class="quiz-actions-left"><button type="button" class="btn btn-secondary" id="matching-prev" ${session.index === 0 ? 'disabled' : ''}>← Previous</button></div>
      <div class="quiz-actions-right"><button type="button" class="btn btn-primary" id="matching-next" ${ready ? '' : 'disabled'}>${actionLabel}</button></div>
    </nav>
  </main>${finishModal}`;
}

function resultsView(session, controls) {
  const stats = matchingStats(session);
  const wrongCount = stats.wrongQuestions.length;
  const circ = 490.09;
  const dashOffset = Math.round(circ * (1 - stats.percentage / 100));
  const ringColor = stats.percentage === 100 ? 'var(--green)' : stats.percentage > 0 ? 'var(--blue)' : 'var(--text-dim)';
  const noWrongTooltip = state.setup.language === 'th'
    ? 'ไม่มีข้อที่ส่งคำตอบผิดให้ทบทวน'
    : 'No submitted incorrect answers in this session.';

  const subtitleEn = `You matched ${stats.correctPairs} out of ${stats.totalPairs} pairs correctly (${stats.percentage}%).`;
  const subtitleTh = `คุณจับคู่ถูกต้อง ${stats.correctPairs} จาก ${stats.totalPairs} คู่ (${stats.percentage}%)`;
  const completedEn = `${stats.completedQuestions} / ${stats.totalQuestions} questions completed${stats.unansweredQuestions > 0 ? ` · ${stats.unansweredQuestions} unanswered (${stats.unansweredPairs} pairs)` : ''}`;
  const completedTh = `ทำเสร็จ ${stats.completedQuestions} / ${stats.totalQuestions} ข้อ${stats.unansweredQuestions > 0 ? ` · ยังไม่ได้ทำ ${stats.unansweredQuestions} ข้อ (${stats.unansweredPairs} คู่)` : ''}`;

  return `<main class="results-container matching-screen matching-results">
    <header class="quiz-header">
      <div class="quiz-header-left">
        <button type="button" class="btn btn-secondary btn-quiz-exit" id="matching-back">← ${text('Exit Quiz', 'ออกจากแบบฝึก')}</button>
        <div class="quiz-cert-badge">
          <span>ISC2 CC</span>
          <span class="meta-badge meta-badge-outline">2026 Exam Outline</span>
          <span class="quiz-mode-pill practice">MATCHING</span>
        </div>
      </div>
      <div class="quiz-header-right">${controls}</div>
    </header>
    <section class="results-content-card" aria-labelledby="matching-results-title">
      <div class="results-circle-wrap">
        <div class="results-circle">
          <svg width="180" height="180" viewBox="0 0 180 180" aria-label="Score: ${stats.percentage}%">
            <circle cx="90" cy="90" r="78" stroke="var(--line)" stroke-width="8" fill="none"/>
            <circle cx="90" cy="90" r="78" stroke="${ringColor}" stroke-width="8" fill="none"
              stroke-dasharray="${circ}" stroke-dashoffset="${dashOffset}" stroke-linecap="round" class="results-svg-fill"/>
          </svg>
          <div class="pct-text">
            <span class="pct-number" style="color: ${ringColor};">${stats.percentage}%</span>
            <span class="pct-label" style="color: ${ringColor};">${text('SCORE', 'คะแนน')}</span>
          </div>
        </div>
      </div>
      <h2 class="results-title" id="matching-results-title">${text('Practice Completed', 'จบการฝึกฝนแล้ว')}</h2>
      <p class="results-subtitle">${text(subtitleEn, subtitleTh)}</p>
      <p class="matching-results-meta">${text(completedEn, completedTh)}</p>
      <div class="stat-grid">
        <div class="stat-card green">
          <div class="val">${stats.correctPairs}</div>
          <div class="lbl">${text('Correct Pairs', 'คู่ที่ถูกต้อง')}</div>
        </div>
        <div class="stat-card red">
          <div class="val">${stats.incorrectPairs}</div>
          <div class="lbl">${text('Incorrect Pairs', 'คู่ที่ไม่ถูกต้อง')}</div>
        </div>
        <div class="stat-card gold">
          <div class="val">${stats.percentage}%</div>
          <div class="lbl">${text('Score', 'คะแนน')}</div>
        </div>
      </div>
      <div class="results-actions">
        <button type="button" class="btn btn-secondary results-btn" id="matching-config">
          <svg class="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="12" y1="18" x2="12" y2="12"></line>
            <line x1="9" y1="15" x2="15" y2="15"></line>
          </svg>
          <span>${text('New Practice', 'เริ่มชุดใหม่')}</span>
        </button>
        <button type="button" class="btn btn-primary results-btn" id="matching-retry">
          <svg class="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="23 4 23 10 17 10"></polyline>
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
          </svg>
          <span>${text('Retry', 'ทำซ้ำชุดเดิม')}</span>
        </button>
        <button type="button" class="btn btn-secondary results-btn ${wrongCount === 0 ? 'disabled' : ''}" id="matching-review"
          ${wrongCount === 0 ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''} title="${wrongCount === 0 ? noWrongTooltip : ''}">
          <svg class="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
          <span>${text('Review Wrong Answers', 'ทบทวนข้อที่ผิด')}${wrongCount > 0 ? ` (${wrongCount})` : ''}</span>
        </button>
        <button type="button" class="btn btn-secondary results-btn btn-retry-wrong ${wrongCount === 0 ? 'disabled' : ''}" id="matching-retry-wrong"
          ${wrongCount === 0 ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''} title="${wrongCount === 0 ? noWrongTooltip : ''}">
          <svg class="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="1 4 1 10 7 10"></polyline>
            <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
          </svg>
          <span>${text('Retry Wrong Answers', 'ฝึกทำเฉพาะข้อที่ผิด')}${wrongCount > 0 ? ` (${wrongCount})` : ''}</span>
        </button>
      </div>
      <p class="matching-results-note">${text('Practice score only. Not an official ISC2 exam score.', 'คะแนนสำหรับการฝึกฝนเท่านั้น ไม่ใช่คะแนนสอบอย่างเป็นทางการของ ISC2')}</p>
    </section>
  </main>`;
}

function studyView(session, q, controls) {
  const total = session.questions.length;
  const isFirst = session.index === 0;
  const isLast = session.index === total - 1;
  const progressPercent = total > 0 ? ((session.index + 1) / total) * 100 : 0;
  const rows = q.pairs.map((p, i) => `
    <li class="matching-row">
      <div class="pair-description" id="description-${i}"><span>${i + 1}.</span><div>${bi(p.description)}</div></div>
      <div class="matching-zone option-item correct" aria-disabled="true">
        <span class="quiz-feedback-mark" role="img" aria-label="Correct">✓</span>
        <span>${bi(p.term)}</span>
      </div>
    </li>`).join('');

  return `<main class="quiz-container quiz-minimal-2026 quiz-explanation-separated matching-screen matching-practice matching-study">
    <header class="quiz-header">
      <div class="quiz-header-left">
        <button type="button" class="btn btn-secondary btn-quiz-exit" id="matching-back">← ${text('Exit Study', 'ออกจากการศึกษา')}</button>
        <div class="quiz-cert-badge">
          <span>ISC2 CC</span>
          <span class="quiz-mode-pill practice">MATCHING</span>
          <span class="quiz-mode-pill matching-study-pill">STUDY</span>
        </div>
      </div>
      <div class="quiz-header-right">${controls}</div>
    </header>
    <div class="quiz-meta-bar">
      <div class="quiz-meta-left">
        <span class="domain-pill">Mixed Domains</span>
        <div class="quiz-question-counter quiz-progress-text" role="status">${text(`Question ${session.index + 1} / ${total}`, `ข้อ ${session.index + 1} / ${total}`)}</div>
      </div>
      <div class="quiz-meta-actions">
        <div class="quiz-finish-actions">
          <button type="button" class="btn btn-secondary btn-quiz-next-header" id="matching-prev-header"
            aria-label="${t('prevQuestion').replace(/^← /, '')}" ${isFirst ? 'disabled' : ''}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <button type="button" class="btn btn-secondary btn-quiz-next-header" id="matching-next-header"
            aria-label="${t('nextQuestion').replace(/ →$/, '')}" ${isLast ? 'disabled' : ''}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </div>
    <div class="quiz-progress-track" role="progressbar" aria-label="Study progress" aria-valuemin="1" aria-valuemax="${total}" aria-valuenow="${session.index + 1}">
      <div class="quiz-progress-fill" style="width: ${progressPercent}%"></div>
    </div>
    <article class="question-card" aria-labelledby="matching-question">
      <div class="question-text-block" id="matching-question" tabindex="-1">
        ${state.setup.language !== 'th' ? '<div class="question-en" lang="en">Review each correct matching pair.</div>' : ''}
        ${state.setup.language !== 'en' ? '<div class="question-th" lang="th">ศึกษาแต่ละคู่คำตอบที่ถูกต้อง</div>' : ''}
      </div>
      <ol class="matching-rows">${rows}</ol>
    </article>
    ${renderMatchingFeedback(q, null, { study: true })}
    <nav class="quiz-actions-bar" aria-label="Study navigation">
      <div class="quiz-actions-left">
        <button type="button" class="btn btn-secondary" id="matching-prev" ${isFirst ? 'disabled' : ''}>← ${text('Previous', 'ก่อนหน้า')}</button>
      </div>
      <div class="quiz-actions-right">
        <button type="button" class="btn btn-primary" id="matching-next" ${isLast ? 'disabled' : ''}>${text('Next Question →', 'ข้อถัดไป →')}</button>
      </div>
    </nav>
  </main>`;
}

function reviewWrongView(session, controls) {
  const wrongQuestions = matchingWrongQuestions(session);
  const totalWrong = wrongQuestions.length;
  const idx = Math.min(Math.max(0, model.reviewIndex), Math.max(0, totalWrong - 1));
  const q = wrongQuestions[idx];
  const response = session.responses[q.id];
  const terms = new Map(q.pairs.map(p => [p.termId, p.term]));
  const mark = ok => `<span class="quiz-feedback-mark" role="img" aria-label="${ok ? 'Correct' : 'Incorrect'}">${ok ? '✓' : '✕'}</span>`;
  const rows = q.pairs.map((p, i) => {
    const id = response.placements[p.targetId];
    const ok = id === p.termId;
    return `<li class="matching-row">
      <div class="pair-description" id="description-${i}"><span>${i + 1}.</span><div>${bi(p.description)}</div></div>
      <div class="matching-zone option-item ${ok ? 'correct' : 'wrong'}" aria-disabled="true">${mark(ok)}<span>${bi(terms.get(id))}</span></div>
    </li>`;
  }).join('');
  const progressPercent = Math.round(((idx + 1) / totalWrong) * 100);
  const isLast = idx === totalWrong - 1;

  return `<main class="quiz-container quiz-minimal-2026 quiz-explanation-separated matching-screen matching-practice review-screen-container">
    <header class="quiz-header">
      <div class="quiz-header-left">
        <button type="button" class="btn btn-secondary btn-quiz-exit" id="matching-review-back">← ${text('Back to Results', 'กลับไปหน้าสรุปผล')}</button>
        <div class="quiz-cert-badge">
          <span>ISC2 CC</span>
          <span class="meta-badge meta-badge-outline">2026 Exam Outline</span>
          <span class="quiz-mode-pill review-pill"><span class="review-title-full">${text('Review Wrong Answers', 'ทบทวนข้อที่ผิด')}</span><span class="review-title-short">${text('Review', 'ทบทวน')}</span></span>
        </div>
      </div>
      <div class="quiz-header-right">${controls}</div>
    </header>
    <div class="quiz-meta-bar">
      <div class="quiz-meta-left">
        <span class="domain-pill">Mixed Domains</span>
        <div class="quiz-question-counter quiz-progress-text" role="status">${text(`Wrong Question ${idx + 1} / ${totalWrong}`, `ข้อที่ผิด ${idx + 1} / ${totalWrong}`)}</div>
      </div>
      <div class="quiz-meta-actions">
        <div class="review-status-tag">
          <span style="color: var(--red); font-weight: 700;">${pairScore(q, response)} / ${q.pairs.length} ${text('Correct', 'ถูกต้อง')}</span>
        </div>
      </div>
    </div>
    <div class="quiz-progress-track">
      <div class="quiz-progress-fill" style="width: ${progressPercent}%; background: var(--red);"></div>
    </div>
    <article class="question-card" aria-labelledby="matching-question">
      <div class="question-text-block" id="matching-question" tabindex="-1">
        ${state.setup.language !== 'th' ? '<div class="question-en" lang="en">Match each term to its corresponding description.</div>' : ''}
        ${state.setup.language !== 'en' ? '<div class="question-th" lang="th">จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน</div>' : ''}
      </div>
      <ol class="matching-rows">${rows}</ol>
    </article>
    ${renderMatchingFeedback(q, response)}
    <nav class="quiz-actions-bar" aria-label="Review navigation">
      <div class="quiz-actions-left">
        <button type="button" class="btn btn-secondary" id="matching-review-prev" ${idx === 0 ? 'disabled' : ''}>← ${text('Previous', 'ก่อนหน้า')}</button>
      </div>
      <div class="quiz-actions-right">
        <button type="button" class="btn ${isLast ? 'btn-secondary' : 'btn-primary'}" id="matching-review-next">${isLast ? `← ${text('Back to Results', 'กลับไปหน้าสรุปผล')}` : text('Next Question →', 'ข้อถัดไป →')}</button>
      </div>
    </nav>
  </main>`;
}


function bindPractice(container, session, q, response, rerender, on) {
  const modal = container.querySelector('#matching-finish-modal');
  const setBodyScroll = lock => {
    if (typeof document !== 'undefined' && document.body?.style) {
      document.body.style.overflow = lock ? 'hidden' : '';
    }
  };
  const openFinishModal = () => {
    if (modal?.style) {
      modal.style.display = 'flex';
      setBodyScroll(true);
    } else {
      finalize();
    }
  };
  const closeFinishModal = () => {
    if (modal?.style) modal.style.display = 'none';
    setBodyScroll(false);
  };
  const finalize = () => {
    // Prevent duplicate finalization on repeated confirm clicks.
    if (session.finalized) return;
    session.finalized = true;
    closeFinishModal();
    model.selected = null;
    model.reviewIndex = 0;
    model.view = 'summary';
    clearMatchingSession();
    rerender();
  };
  const navigate = delta => {
    if (delta > 0 && !response.submitted) return;
    const index = session.index + delta;
    if (index < 0) return;
    if (index === session.questions.length) return finalize();
    session.index = index;
    model.selected = null;
    persistMatchingState();
    rerender('matching-question');
  };
  on('matching-finish', openFinishModal);
  on('matching-finish-cancel', closeFinishModal);
  on('matching-finish-confirm', finalize);
  modal?.addEventListener('click', e => {
    if (e.target === modal) closeFinishModal();
  });
  on('matching-prev', () => navigate(-1));
  if (response.submitted) {
    const advance = () => navigate(1);
    if (session.index + 1 < session.questions.length) on('matching-next-header', advance);
    on('matching-next', advance);
    return;
  }
  on('matching-next', () => {
    // A stale evaluation event must never also advance or score a second time.
    if (response.submitted || !submitMatching(q, response)) return;
    model.selected = null;
    persistMatchingState();
    rerender('matching-feedback');
  });

  const move = (id, target) => {
    if (!placeTerm(q, response, id, target)) return;
    model.selected = null;
    persistMatchingState();
    rerender(id);
  };
  on('matching-reset', () => {
    if (response.submitted) return;
    resetMatching(response);
    model.selected = null;
    persistMatchingState();
    rerender('matching-reset');
  });
  container.querySelectorAll('[data-remove]').forEach(el =>
    el.addEventListener('click', () => move(el.dataset.remove, null)));
  container.querySelectorAll('[data-target]').forEach(el =>
    el.addEventListener('click', () => move(model.selected, el.dataset.target)));

  const destinations = container.querySelectorAll('[data-zone], [data-bank]');
  let dragging = null;
  let active = null;
  const highlight = destination => {
    active?.classList.remove('drag-over');
    active = destination;
    active?.classList.add('drag-over');
  };
  const endDrag = () => {
    dragging = null;
    highlight(null);
  };
  const drop = destination => {
    const id = dragging;
    endDrag();
    if (id && destination) move(id, destination.dataset.zone || null);
  };
  destinations.forEach(el => {
    el.addEventListener('dragover', e => {
      if (!dragging) return;
      e.preventDefault();
      highlight(el);
    });
    el.addEventListener('dragleave', e => {
      if (active === el && !el.contains(e.relatedTarget)) highlight(null);
    });
    el.addEventListener('drop', e => { e.preventDefault(); drop(el); });
  });
  container.querySelectorAll('[data-term]').forEach(el => {
    const id = el.dataset.term;
    let origin;
    let dragged = false;
    el.addEventListener('pointerdown', () => { dragged = false; });
    el.addEventListener('click', e => {
      if (dragged && e.detail) return;
      const target = el.closest('[data-zone]')?.dataset.zone;
      if (target && model.selected && model.selected !== id) return move(model.selected, target);
      model.selected = model.selected === id ? null : id;
      rerender(id);
    });
    el.addEventListener('dragstart', e => {
      if (origin || e.dataTransfer == null) return e.preventDefault();
      dragging = id;
      e.dataTransfer.setData('text/plain', id);
      e.dataTransfer.effectAllowed = 'move';
      el.classList.add('selected');
    });
    el.addEventListener('dragend', () => {
      endDrag();
      if (model.selected !== id) el.classList.remove('selected');
    });
    // A quick swipe scrolls. Only a deliberate hold followed by movement takes over the gesture.
    el.addEventListener('touchstart', e => {
      dragged = false;
      origin = e.touches.length === 1
        ? { x: e.touches[0].clientX, y: e.touches[0].clientY, time: e.timeStamp }
        : null;
    }, { passive: true });
    const cancelTouch = () => {
      origin = null;
      if (model.selected !== id) el.classList.remove('selected');
      endDrag();
    };
    const destinationAt = point => {
      const target = document.elementFromPoint(point.clientX, point.clientY)?.closest('[data-zone], [data-bank]');
      return target && container.contains(target) ? target : null;
    };
    el.addEventListener('touchmove', e => {
      if (!origin) return;
      if (e.touches.length !== 1 || !e.cancelable) return cancelTouch();
      const point = e.touches[0];
      if (!dragging) {
        if (Math.hypot(point.clientX - origin.x, point.clientY - origin.y) < 8) return;
        if (e.timeStamp - origin.time < 220) return cancelTouch();
        dragging = id;
        el.classList.add('selected');
      }
      e.preventDefault();
      highlight(destinationAt(point));
    }, { passive: false });
    el.addEventListener('touchcancel', cancelTouch);
    el.addEventListener('touchend', e => {
      if (!origin) return;
      origin = null;
      if (!dragging) return;
      dragged = true;
      if (e.cancelable) e.preventDefault();
      if (model.selected !== id) el.classList.remove('selected');
      drop(destinationAt(e.changedTouches[0]));
    }, { passive: false });
  });
}

export function renderMatchingScreen(container, onBack, focusId) {
  const session = model.session;
  const study = session?.mode === 'study';
  const q = session?.questions[session.index];
  const response = q && session.responses[q.id];
  const locked = study || response?.submitted;
  const rerender = id => renderMatchingScreen(container, onBack, id);
  const button = (id, en, th, disabled = false, primary = false) => `<button type="button" id="${id}" class="btn ${primary ? 'btn-primary' : 'btn-secondary'}" ${disabled ? 'disabled' : ''}>${text(en, th)}</button>`;
  const title = model.view === 'summary' ? ['Practice Complete','ทำแบบฝึกเสร็จแล้ว']
    : study ? ['Study Answers','ศึกษาเฉลย'] : ['Matching Practice','แบบฝึกจับคู่'];
  let body;
  if (model.view === 'config') {
    const cert = certifications.find(entry => entry.id === 'isc2-cc');
    const selectedCount = selectedQuestionCount();
    const availablePairs = bank.reduce((sum, question) => sum + question.pairs.length, 0);
    const icon = (kind, size = 24) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${{
      matching: '<rect x="3" y="4" width="6" height="6" rx="1"/><rect x="15" y="14" width="6" height="6" rx="1"/><path d="M15 7h6m-3-3 3 3-3 3M9 17H3m3-3-3 3 3 3"/>',
      book: '<path d="M12 5v16M3 3c4 0 7 0 9 2 2-2 5-2 9-2v16c-4 0-7 0-9 2-2-2-5-2-9-2z"/>',
      layers: '<path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>'
    }[kind]}</svg>`;
    const countOption = value => {
      const all = value === 'all';
      const unavailable = typeof value === 'number' && value > bank.length;
      return `<label class="mode-card matching-count-card ${model.count === value ? 'selected' : ''} ${unavailable ? 'is-unavailable' : ''}"><input class="matching-radio" type="radio" name="matching-count" id="matching-count-${value}" data-count="${value}" value="${value}" aria-label="${all ? 'All Questions' : value === 'custom' ? 'Custom question count' : `${value} Questions`}" ${model.count === value ? 'checked' : ''} ${unavailable ? 'disabled' : ''}><span>${all ? 'All' : value === 'custom' ? 'Custom' : value}</span></label>`;
    };
    const savedMatching = loadMatchingSession();
    const matchingResume = summarizeMatchingSession(savedMatching, bank);
    const matchingResumeHtml = matchingResume ? `
      <div class="resume-session-card matching-resume-card" id="resume-matching-banner" data-resume-type="matching">
        <div class="resume-session-header">
          <span class="resume-badge"><span class="pulse-dot"></span> ${matchingResume.mode === 'study' ? 'MATCHING STUDY IN PROGRESS' : 'MATCHING IN PROGRESS'}</span>
          <span class="resume-mode-tag">${matchingResume.mode === 'study' ? 'STUDY ANSWERS' : 'PRACTICE MODE'}</span>
        </div>
        <div class="resume-session-body">
          <h3 class="resume-title">${escape(matchingResume.title)}</h3>
          <div class="resume-progress-bar-wrap">
            <div class="resume-progress-bar-fill" style="width: ${matchingResume.progressPercent}%"></div>
          </div>
          <div class="resume-progress-meta">
            <span>Question ${matchingResume.currentQuestion} of ${matchingResume.totalQuestions}</span>
            <span>${matchingResume.mode === 'study' ? 'Study Answers' : `${matchingResume.completedCount} submitted · ${matchingResume.placedCount}/${matchingResume.totalPairs} placed`}</span>
          </div>
        </div>
        <div class="resume-actions">
          <button type="button" class="btn btn-primary" id="btn-resume-matching">
            Resume Matching →
          </button>
          <button type="button" class="btn btn-text-danger" id="btn-discard-matching">
            Discard Matching
          </button>
        </div>
      </div>` : '';
    body = `<div class="question-card matching-config-panel">
      <div class="start-header-hero">
        <div class="start-header-brand">
          <img src="${cert.logo}" alt="${cert.vendor} ${cert.shortName} Logo" class="start-logo">
          <div class="start-title-meta">
            <h1 class="start-title">${cert.name} (${cert.shortName}) - Matching Question</h1>
            <div class="start-meta-badges">
              <span class="meta-badge meta-badge-vendor">${cert.vendor}</span>
              <span class="meta-badge meta-badge-outline">2026 Exam Outline</span>
              <span class="meta-badge meta-badge-count">${bank.length} ${bank.length === 1 ? 'Question' : 'Questions'}</span>
            </div>
          </div>
        </div>
      </div>
      ${matchingResumeHtml}
      <div class="start-form-divider"></div>
      <section class="matching-config-section" aria-labelledby="matching-coverage-title">
        <h2 class="section-label" id="matching-coverage-title">Question Coverage</h2>
        <div class="matching-coverage-card"><span class="matching-config-icon">${icon('layers')}</span><div><h3>Mixed Domains</h3><p>Questions combine concepts from different ISC2 CC 2026 Domains. Each question covers a selection of domains.</p><div class="matching-domain-labels">${[1,2,3,4,5].map(domain => `<span class="meta-badge">Domain ${domain}</span>`).join('')}</div></div></div>
      </section>
      <section class="matching-config-section" aria-labelledby="matching-count-title">
        <h2 class="section-label" id="matching-count-title">Number of Questions</h2>
        <div class="matching-count-grid" role="group" aria-label="Number of questions">${[10,20,50,'all','custom'].map(countOption).join('')}</div>
        ${model.count === 'custom' ? `<div class="matching-custom-count"><label class="form-label" for="matching-custom-count">Questions</label><input type="number" id="matching-custom-count" class="form-input count-input" min="1" max="${bank.length}" step="1" inputmode="numeric" value="${escape(model.customCount)}" aria-describedby="matching-count-error" aria-invalid="${selectedCount === null}"><p id="matching-count-error" class="matching-count-error" aria-live="polite" ${selectedCount === null ? '' : 'hidden'}>${selectedCount === null ? countError() : ''}</p></div>` : ''}
        <p class="matching-config-help">${bank.length} sample questions available · ${availablePairs} matching pairs.</p>
      </section>
      <section class="matching-config-section" aria-labelledby="matching-options-title">
        <h2 class="section-label" id="matching-options-title">Options</h2>
        <label class="matching-shuffle-row" for="matching-shuffle"><span><strong>Shuffle Questions</strong><span class="matching-config-help">Randomize the question order for each session.</span></span><input type="checkbox" role="switch" id="matching-shuffle" ${model.shuffle ? 'checked' : ''}></label>
      </section>
      <div class="start-btn-row">
        <button type="button" class="btn btn-primary btn-start-quiz" id="matching-practice" ${selectedCount === null ? 'disabled' : ''}>
          ${icon('matching', 20)} Practice Mode
        </button>
      </div>
      <div class="study-start-row">
        <button type="button" class="btn btn-secondary btn-study-answers" id="matching-study" ${selectedCount === null ? 'disabled' : ''}>
          ${icon('book', 20)} Study Answers
        </button>
      </div>
    </div>`;
  }
  const controls = `${model.view !== 'config' ? `<div class="lang-toggle" role="group" aria-label="Language selection">${['en','th','both'].map(lang => `<button type="button" class="lang-btn ${state.setup.language === lang ? 'active' : ''}" data-lang="${lang}" aria-pressed="${state.setup.language === lang}">${lang === 'both' ? 'EN+TH' : lang.toUpperCase()}</button>`).join('')}</div>` : ''}${renderThemeToggle('matching-theme-toggle')}`;
  if (model.view === 'review-wrong' && matchingWrongQuestions(session).length === 0) {
    model.view = 'summary';
  }
  container.innerHTML = model.view === 'practice'
    ? practiceView(session, q, response, controls)
    : model.view === 'question' && study
      ? studyView(session, q, controls)
      : model.view === 'summary'
        ? resultsView(session, controls)
        : model.view === 'review-wrong'
          ? reviewWrongView(session, controls)
          : `<main class="quiz-container matching-screen"><header class="quiz-header">${button('matching-back',model.view === 'config' ? '← Back to ISC2 CC' : '← Back to Matching Configuration',model.view === 'config' ? '← กลับไป ISC2 CC' : '← กลับไปตั้งค่าแบบฝึกจับคู่')}<div class="quiz-header-right">${controls}</div></header>${model.view === 'config' ? '' : `<div><h1>${text(...title)}</h1><p class="study-outline">ISC2 CC 2026 — Matching Questions</p></div>`}${body}</main>`;
  const on = (id,fn) => container.querySelector(`#${id}`)?.addEventListener('click',fn);
  const config = () => {model.view='config';model.selected=null;model.reviewIndex=0;rerender();};
  const startPracticeWith = questions => {
    if (!Array.isArray(questions) || questions.length === 0) return;
    model.session = createMatchingSession(questions, 'practice', model.shuffle);
    model.session.finalized = false;
    model.view = 'practice';
    model.selected = null;
    model.reviewIndex = 0;
    persistMatchingState();
    rerender('matching-question');
  };
  on('matching-back',() => {if(model.view === 'config'){model.session=null;onBack();}else config();});
  on('matching-config',config);
  container.querySelectorAll('[data-lang]').forEach(el => el.addEventListener('click',() => {updateSetup({language:el.dataset.lang});persistMatchingState();rerender();}));
  attachThemeToggle(container,'matching-theme-toggle');
  if (model.view === 'practice') {
    bindPractice(container, session, q, response, rerender, on);
    if (focusId) {
      const preventScroll = focusId !== 'matching-question' && focusId !== 'matching-feedback';
      container.querySelector(`#${focusId}`)?.focus({ preventScroll });
    }
    return;
  }
  if (model.view === 'question' && study) {
    const navigateStudy = delta => {
      const next = session.index + delta;
      if (next < 0 || next >= session.questions.length) return;
      session.index = next;
      model.selected = null;
      persistMatchingState();
      rerender('matching-question');
    };
    on('matching-prev', () => navigateStudy(-1));
    on('matching-prev-header', () => navigateStudy(-1));
    on('matching-next', () => navigateStudy(1));
    on('matching-next-header', () => navigateStudy(1));
    if (focusId) container.querySelector(`#${focusId}`)?.focus();
    return;
  }
  if (model.view === 'summary') {
    const wrongQuestions = matchingWrongQuestions(session);
    on('matching-retry', () => startPracticeWith(session.questions));
    on('matching-review', () => {
      if (wrongQuestions.length === 0) return;
      model.reviewIndex = 0;
      model.view = 'review-wrong';
      rerender('matching-question');
    });
    on('matching-retry-wrong', () => {
      if (wrongQuestions.length === 0) return;
      startPracticeWith(wrongQuestions);
    });
    if (focusId) container.querySelector(`#${focusId}`)?.focus();
    return;
  }
  if (model.view === 'review-wrong') {
    const wrongQuestions = matchingWrongQuestions(session);
    const backToResults = () => { model.view = 'summary'; rerender(); };
    on('matching-review-back', backToResults);
    on('matching-review-prev', () => {
      if (model.reviewIndex <= 0) return;
      model.reviewIndex--;
      rerender('matching-question');
    });
    on('matching-review-next', () => {
      if (model.reviewIndex >= wrongQuestions.length - 1) return backToResults();
      model.reviewIndex++;
      rerender('matching-question');
    });
    if (focusId) container.querySelector(`#${focusId}`)?.focus();
    return;
  }
  on('btn-resume-matching', () => {
    if (openSavedMatchingSession()) rerender('matching-question');
  });
  on('btn-discard-matching', () => {
    clearMatchingSession();
    rerender();
  });
  container.querySelectorAll('[data-count]').forEach(el => el.addEventListener('change',() => {
    if (el.disabled) return;
    model.count=['all','custom'].includes(el.dataset.count) ? el.dataset.count : Number(el.dataset.count);rerender(model.count === 'custom' ? 'matching-custom-count' : `matching-count-${model.count}`);
  }));
  container.querySelector('#matching-custom-count')?.addEventListener('input',e => {
    model.customCount=e.target.value;
    const count=selectedQuestionCount();
    e.target.setAttribute('aria-invalid',String(count === null));
    const error=container.querySelector('#matching-count-error');
    error.hidden=count !== null;error.textContent=count === null ? countError() : '';
    container.querySelector('#matching-practice').disabled = count === null;
    container.querySelector('#matching-study').disabled = count === null;
  });
  container.querySelector('#matching-shuffle')?.addEventListener('change',e => {model.shuffle=e.target.checked;});
  const startSession = mode => {
    const count = selectedQuestionCount();
    if (count === null) return;
    model.session = createMatchingSession(bank, mode, model.shuffle);
    model.session.questions = model.session.questions.slice(0, count);
    model.view = mode === 'practice' ? 'practice' : 'question';
    model.selected = null;
    persistMatchingState();
    rerender('matching-question');
  };
  on('matching-practice', () => startSession('practice'));
  on('matching-study', () => startSession('study'));
  const move = target => {if(model.selected && !locked){placeTerm(q,response,model.selected,target);model.selected=null;rerender(target ? `matching-question` : undefined);}};
  container.querySelectorAll('[data-term]').forEach(el => {
    el.addEventListener('click',() => {model.selected=model.selected === el.dataset.term ? null : el.dataset.term;rerender(el.dataset.term);});
    let touchStart;
    el.addEventListener('pointerdown',e => {
      if(locked || e.pointerType !== 'touch')return;
      touchStart={x:e.clientX,y:e.clientY};el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointercancel',() => {touchStart=null;});
    el.addEventListener('pointerup',e => {
      if(!touchStart)return;
      const distance=Math.hypot(e.clientX-touchStart.x,e.clientY-touchStart.y);touchStart=null;
      if(distance<8)return;
      const destination=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-zone], [data-bank]');
      if(destination){model.selected=el.dataset.term;move(destination.dataset.zone || null);}
    });
    el.addEventListener('dragstart',e => {if(locked)return;model.selected=el.dataset.term;e.dataTransfer.setData('text/plain',el.dataset.term);e.dataTransfer.effectAllowed='move';});
  });
  container.querySelectorAll('[data-target]').forEach(el => el.addEventListener('click',() => move(el.dataset.target)));
  container.querySelectorAll('[data-zone], [data-bank]').forEach(el => {
    el.addEventListener('dragover',e => {if(!locked)e.preventDefault();});
    el.addEventListener('drop',e => {e.preventDefault();if(locked)return;model.selected=e.dataTransfer.getData('text/plain');move(el.dataset.zone || null);});
  });
  on('matching-return',() => move(null));
  on('matching-reset',() => {resetMatching(response);model.selected=null;rerender('matching-question');});
  on('matching-check',() => {submitMatching(q,response);model.selected=null;rerender('matching-question');});
  const navigate = delta => {session.index=Math.max(0,Math.min(session.questions.length-1,session.index+delta));model.selected=null;persistMatchingState();rerender('matching-question');};
  on('matching-prev',() => navigate(-1));on('matching-next',() => navigate(1));
  on('matching-finish',() => {model.view='summary';clearMatchingSession();rerender();});
  on('matching-review',() => {model.view='question';session.index=0;rerender('matching-question');});
  if(focusId)container.querySelector(`#${focusId}`)?.focus();
}
