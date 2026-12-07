import { loadQuestionsForDomains, questionsMatchVersion } from './question-loader.js';
import { createPracticeSession } from './quiz-engine.js';
import { resolveExamVersion } from '../../data/exam-versions.js';

const SUPPORTED_STUDY_VERSIONS = ['2026', 'next-bank'];

/** Supported ISC2 CC practice exam versions (legacy '2026' and current 'next-bank'). */
export function canStudyAnswers(cert, version) {
  return cert?.id === 'isc2-cc' && cert.vendorId === 'isc2' && cert.certId === 'cc' &&
    SUPPORTED_STUDY_VERSIONS.includes(version) && !!resolveExamVersion(cert.id, version);
}

/** Selection only. Never starts, clears, persists or scores a quiz. */
export async function createStudySelection(cert, version, preferences) {
  if (!canStudyAnswers(cert, version)) throw new Error('Study Answers is available only for supported ISC2 CC exam versions.');
  const selectedDomainIds = Array.from(preferences.selectedDomains || []);
  if (!selectedDomainIds.length) throw new Error('Select at least one domain.');
  const questionsByDomain = await loadQuestionsForDomains({
    vendorId: cert.vendorId, certId: cert.certId, version, domainIds: selectedDomainIds
  });
  const questions = createPracticeSession({ questionsByDomain, selectedDomainIds,
    order: preferences.order, questionCount: preferences.questionCount });
  if (!questions.length) throw new Error('No questions are available for this selection.');
  return questions;
}

// Temporary UI state, deliberately separate from quiz attempts and browser storage.
export const studyAnswers = { questions: [], index: 0, domains: [], version: null, token: 0 };

export function openStudyAnswers(questions, domains, state) {
  const version = state.selectedExamVersion;
  if (!canStudyAnswers(state.selectedCertification, version) ||
    !questionsMatchVersion(questions, 'isc2-cc', version)) return false;
  studyAnswers.questions = questions;
  studyAnswers.domains = domains;
  studyAnswers.version = version;
  studyAnswers.index = 0;
  studyAnswers.token++;
  window.history.replaceState({ studyAnswers: 'config', version }, '', `#isc2-cc-${version}-config`);
  window.history.pushState({ studyAnswers: 'view', version, token: studyAnswers.token }, '', `#isc2-cc-${version}-study`);
  state.screen = 'study-answers';
  return true;
}

/** Narrow routing extension: ordinary app routes retain their existing behavior. */
export function setupStudyHistory(state, cert, rerender) {
  const parseStudyHash = () => {
    const match = window.location.hash.match(/^#isc2-cc-(2026|next-bank)-(study|config)$/);
    return match ? { version: match[1], view: match[2] } : null;
  };
  const initial = parseStudyHash();
  if (initial) {
    state.selectedCertification = cert;
    state.selectedExamVersion = initial.version;
    state.screen = 'cert-start';
    window.history.replaceState({ studyAnswers: 'config', version: initial.version }, '', `#isc2-cc-${initial.version}-config`);
  }
  window.addEventListener('popstate', event => {
    // Other screens have their own navigation lifecycle (notably active exams).
    if (!['cert-start', 'study-answers'].includes(state.screen)) return;
    const parsed = parseStudyHash();
    if (!event.state?.studyAnswers && state.screen !== 'study-answers' && !parsed) return;
    if (!parsed) {
      if (state.screen === 'study-answers') { state.screen = 'cert-start'; rerender(); }
      return;
    }
    const version = SUPPORTED_STUDY_VERSIONS.includes(event.state?.version) ? event.state.version : parsed.version;
    state.selectedCertification = cert;
    state.selectedExamVersion = version;
    state.screen = event.state?.studyAnswers === 'view' &&
      event.state.token === studyAnswers.token &&
      studyAnswers.version === version &&
      studyAnswers.questions.length ? 'study-answers' : 'cert-start';
    rerender();
  });
}
