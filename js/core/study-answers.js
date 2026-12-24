import { loadExamConfig, loadQuestionsForDomains, questionsMatchVersion } from './question-loader.js';
import { createPracticeSession } from './quiz-engine.js';
import { resolveExamVersion } from '../../data/exam-versions.js';
import certifications from '../../data/certifications.js';

export const STUDY_ANSWERS_STORAGE_KEY = 'sec_cert_study_answers_v1';
export const STUDY_ANSWERS_SCHEMA_VERSION = 1;

const SUPPORTED_STUDY_VERSIONS = ['2026', 'next-bank'];
const VALID_LANGUAGES = ['en', 'th', 'both'];

// In-memory fallback map for environments where localStorage is unavailable
const memoryStorage = new Map();

function getStudyStorage(provided = null) {
  if (provided && typeof provided.getItem === 'function') {
    return provided;
  }
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const testKey = '__study_storage_test__';
      window.localStorage.setItem(testKey, testKey);
      window.localStorage.removeItem(testKey);
      return window.localStorage;
    }
    if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch (e) {
    // Storage access blocked or quota exceeded
  }
  return {
    getItem: (key) => memoryStorage.get(key) || null,
    setItem: (key, value) => memoryStorage.set(key, String(value)),
    removeItem: (key) => memoryStorage.delete(key)
  };
}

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

/** Validates a stored Study Answers session payload defensively. */
export function validateStudyAnswersSession(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  if (data.schemaVersion !== STUDY_ANSWERS_SCHEMA_VERSION) return false;
  if (typeof data.version !== 'string' || !SUPPORTED_STUDY_VERSIONS.includes(data.version)) return false;

  const certId = data.certificationId || 'isc2-cc';
  const cert = certifications.find(c => c.id === certId);
  if (!cert || !canStudyAnswers(cert, data.version)) return false;

  if (!Array.isArray(data.questionIds) || data.questionIds.length === 0) return false;
  if (
    typeof data.currentIndex !== 'number' ||
    !Number.isInteger(data.currentIndex) ||
    data.currentIndex < 0 ||
    data.currentIndex >= data.questionIds.length
  ) {
    return false;
  }

  if (data.language !== undefined && !VALID_LANGUAGES.includes(data.language)) return false;
  if (data.selectedDomains !== undefined) {
    if (!Array.isArray(data.selectedDomains) || !data.selectedDomains.every(d => Number.isInteger(d) && d > 0)) {
      return false;
    }
  }

  return true;
}

// Active Study Answers UI state, strictly isolated from quiz attempts.
export const studyAnswers = {
  questions: [],
  index: 0,
  domains: [],
  selectedDomains: [],
  version: null,
  token: 0,
  hasConfigHistory: false
};

/** Builds a clean, serializable Study Answers session snapshot. */
export function buildStudyAnswersSnapshot(state) {
  if (!studyAnswers.questions.length || !studyAnswers.version) return null;
  const cert = state?.selectedCertification || certifications.find(c => c.id === 'isc2-cc');
  if (!canStudyAnswers(cert, studyAnswers.version)) return null;

  const versionEntry = resolveExamVersion(cert.id, studyAnswers.version);
  const derivedDomains = Array.from(new Set(
    studyAnswers.questions.map(q => Number(q.dom)).filter(d => Number.isInteger(d) && d > 0)
  )).sort((a, b) => a - b);
  const selectedDomains = studyAnswers.selectedDomains.length
    ? Array.from(new Set(studyAnswers.selectedDomains.map(Number).filter(d => Number.isInteger(d) && d > 0))).sort((a, b) => a - b)
    : derivedDomains;

  const language = VALID_LANGUAGES.includes(state?.setup?.language) ? state.setup.language : 'en';

  return {
    schemaVersion: STUDY_ANSWERS_SCHEMA_VERSION,
    vendorId: cert.vendorId || 'isc2',
    certId: cert.certId || 'cc',
    certificationId: cert.id || 'isc2-cc',
    certName: cert.name || 'Certified in Cybersecurity',
    version: studyAnswers.version,
    outlineTitle: versionEntry?.title || 'ISC2 CC — Practice Exam',
    selectedDomains,
    questionCount: studyAnswers.questions.length,
    questionIds: studyAnswers.questions.map(q => q.id),
    currentIndex: Math.min(Math.max(0, studyAnswers.index || 0), studyAnswers.questions.length - 1),
    language,
    updatedAt: Date.now()
  };
}

/** Saves a validated Study Answers session to localStorage. */
export function saveStudyAnswersSession(sessionData, providedStorage = null) {
  if (!sessionData || !validateStudyAnswersSession(sessionData)) return false;
  try {
    const storage = getStudyStorage(providedStorage);
    storage.setItem(STUDY_ANSWERS_STORAGE_KEY, JSON.stringify(sessionData));
    return true;
  } catch (err) {
    console.warn('Failed to save study answers session to localStorage:', err);
    return false;
  }
}

/** Loads and validates the stored Study Answers session, leaving invalid payloads untouched. */
export function loadStudyAnswersSession(providedStorage = null) {
  try {
    const storage = getStudyStorage(providedStorage);
    const raw = storage.getItem(STUDY_ANSWERS_STORAGE_KEY);
    if (!raw || raw.length > 500000) return null;
    const parsed = JSON.parse(raw);
    if (!validateStudyAnswersSession(parsed)) {
      console.warn('Stored study answers session is invalid or incompatible with schema.');
      return null;
    }
    return parsed;
  } catch (err) {
    console.warn('Failed to load study answers session from storage:', err);
    return null;
  }
}

/** Removes the stored Study Answers session from localStorage. */
export function clearStudyAnswersSession(providedStorage = null) {
  try {
    const storage = getStudyStorage(providedStorage);
    storage.removeItem(STUDY_ANSWERS_STORAGE_KEY);
  } catch (err) {
    console.warn('Failed to clear study answers session:', err);
  }
}

/** Returns true if a valid stored Study Answers session exists. */
export function hasStudyAnswersSession(providedStorage = null) {
  return loadStudyAnswersSession(providedStorage) !== null;
}

/** Persists the current in-memory Study Answers session. */
export function persistCurrentStudyAnswers(state, providedStorage = null) {
  const snapshot = buildStudyAnswersSnapshot(state);
  if (!snapshot) return false;
  return saveStudyAnswersSession(snapshot, providedStorage);
}

export function openStudyAnswers(questions, domains, state, options = {}) {
  const version = options.version || state.selectedExamVersion;
  if (!canStudyAnswers(state.selectedCertification, version) ||
    !questionsMatchVersion(questions, 'isc2-cc', version)) return false;

  const selectedDomains = Array.isArray(options.selectedDomains) && options.selectedDomains.length
    ? options.selectedDomains
    : Array.from(state?.setup?.practice?.selectedDomains || []);

  studyAnswers.questions = questions;
  studyAnswers.domains = domains;
  studyAnswers.selectedDomains = selectedDomains;
  studyAnswers.version = version;
  studyAnswers.index = Math.min(Math.max(0, options.index ?? 0), questions.length - 1);
  studyAnswers.token++;
  studyAnswers.hasConfigHistory = !options.replaceHistory;

  if (options.persist !== false) {
    persistCurrentStudyAnswers(state, options.storage || null);
  }

  if (typeof window !== 'undefined' && window.history) {
    if (options.replaceHistory) {
      window.history.replaceState({ studyAnswers: 'view', version, token: studyAnswers.token }, '', `#isc2-cc-${version}-study`);
    } else {
      window.history.replaceState({ studyAnswers: 'config', version }, '', `#isc2-cc-${version}-config`);
      window.history.pushState({ studyAnswers: 'view', version, token: studyAnswers.token }, '', `#isc2-cc-${version}-study`);
    }
  }
  state.screen = 'study-answers';
  return true;
}

/**
 * Restores a persisted Study Answers session asynchronously from its saved question bank.
 * Never touches active Quiz state or Quiz localStorage.
 */
export async function resumeStudyAnswersSession({ storedSession, cert = null, state, replaceHistory = false, storage = null }) {
  if (!validateStudyAnswersSession(storedSession)) {
    return { success: false, reason: 'invalid_session' };
  }
  const targetCert = cert || certifications.find(c => c.id === (storedSession.certificationId || 'isc2-cc'));
  if (!canStudyAnswers(targetCert, storedSession.version)) {
    return { success: false, reason: 'unsupported_version' };
  }

  const examConfig = await loadExamConfig(targetCert.vendorId, targetCert.certId, storedSession.version);
  if (!examConfig || !Array.isArray(examConfig.domains)) {
    return { success: false, reason: 'missing_exam_config' };
  }

  const allDomainIds = examConfig.domains
    .filter(d => (d.questionCount || 0) > 0 && d.available !== false)
    .map(d => d.id);
  const domainIdsToLoad = allDomainIds.length ? allDomainIds : (storedSession.selectedDomains || [1, 2, 3, 4, 5]);

  const questionsByDomain = await loadQuestionsForDomains({
    vendorId: targetCert.vendorId,
    certId: targetCert.certId,
    version: storedSession.version,
    domainIds: domainIdsToLoad
  });

  const questionMap = new Map();
  Object.values(questionsByDomain).flat().forEach(q => questionMap.set(q.id, q));
  const questions = storedSession.questionIds.map(id => questionMap.get(id));

  if (questions.some(q => !q)) {
    console.warn('One or more saved study question IDs could not be resolved. Keeping saved data.');
    return { success: false, reason: 'unresolved_questions' };
  }
  if (!questionsMatchVersion(questions, targetCert.id, storedSession.version)) {
    return { success: false, reason: 'question_bank_mismatch' };
  }

  const restoredDomains = storedSession.selectedDomains?.length
    ? storedSession.selectedDomains
    : Array.from(new Set(questions.map(q => q.dom))).sort((a, b) => a - b);

  state.selectedCertification = targetCert;
  state.selectedExamVersion = storedSession.version;
  if (VALID_LANGUAGES.includes(storedSession.language)) {
    state.setup.language = storedSession.language;
  }
  if (state.setup?.practice) {
    state.setup.practice.selectedDomains = new Set(restoredDomains);
  }

  const opened = openStudyAnswers(questions, examConfig.domains, state, {
    version: storedSession.version,
    index: storedSession.currentIndex,
    selectedDomains: restoredDomains,
    replaceHistory,
    storage
  });

  return opened ? { success: true } : { success: false, reason: 'open_failed' };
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
    const saved = initial.view === 'study' ? loadStudyAnswersSession() : null;
    if (saved && saved.version === initial.version) {
      const expectedHash = window.location.hash;
      resumeStudyAnswersSession({ storedSession: saved, cert, state, replaceHistory: true })
        .then(res => {
          if (window.location.hash !== expectedHash && state.screen !== 'study-answers') return;
          if (res.success) {
            rerender();
          } else {
            state.screen = 'cert-start';
            window.history.replaceState({ studyAnswers: 'config', version: initial.version }, '', `#isc2-cc-${initial.version}-config`);
            rerender();
          }
        })
        .catch(() => {
          if (state.screen === 'cert-start' || state.screen === 'study-answers') {
            state.screen = 'cert-start';
            window.history.replaceState({ studyAnswers: 'config', version: initial.version }, '', `#isc2-cc-${initial.version}-config`);
            rerender();
          }
        });
    } else {
      window.history.replaceState({ studyAnswers: 'config', version: initial.version }, '', `#isc2-cc-${initial.version}-config`);
    }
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
