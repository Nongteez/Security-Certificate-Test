/**
 * Isolated localStorage persistence module for Matching Questions.
 * Persists unfinished Matching Practice and Matching Study Answers sessions
 * without touching Quiz, Study Answers, Reading Notes, or Learning Slides storage.
 */

import { pairScore } from './matching.js';

export const MATCHING_STORAGE_KEY = 'sec_cert_matching_session_v1';
export const MATCHING_SCHEMA_VERSION = 1;

const VALID_MODES = ['practice', 'study'];
const VALID_VIEWS = ['practice', 'question'];
const VALID_LANGUAGES = ['en', 'th', 'both'];

// In-memory fallback map for environments where localStorage is unavailable
const memoryStorage = new Map();

function getMatchingStorage(provided = null) {
  if (provided && typeof provided.getItem === 'function') {
    return provided;
  }
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const testKey = '__matching_storage_test__';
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
    getItem: (key) => (memoryStorage.has(key) ? memoryStorage.get(key) : null),
    setItem: (key, value) => { memoryStorage.set(key, String(value)); },
    removeItem: (key) => { memoryStorage.delete(key); }
  };
}

/**
 * Defensively validates a stored Matching session payload.
 * @param {any} data
 * @returns {boolean}
 */
export function validateMatchingSession(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  if (data.schemaVersion !== MATCHING_SCHEMA_VERSION) return false;
  if (!VALID_MODES.includes(data.mode)) return false;
  if (!VALID_VIEWS.includes(data.view)) return false;
  if (data.mode === 'study' && data.view !== 'question') return false;
  if (data.mode === 'practice' && data.view !== 'practice') return false;

  if (!Array.isArray(data.questionIds) || data.questionIds.length === 0) return false;
  if (!data.questionIds.every(id => typeof id === 'string' && id.length > 0)) return false;
  if (new Set(data.questionIds).size !== data.questionIds.length) return false;

  if (
    typeof data.index !== 'number' ||
    !Number.isInteger(data.index) ||
    data.index < 0 ||
    data.index >= data.questionIds.length
  ) {
    return false;
  }

  if (data.shuffle !== undefined && typeof data.shuffle !== 'boolean') return false;
  if (data.language !== undefined && !VALID_LANGUAGES.includes(data.language)) return false;
  if (!data.responses || typeof data.responses !== 'object' || Array.isArray(data.responses)) return false;

  for (const qId of data.questionIds) {
    const resp = data.responses[qId];
    if (!resp || typeof resp !== 'object' || Array.isArray(resp)) return false;
    if (!resp.placements || typeof resp.placements !== 'object' || Array.isArray(resp.placements)) return false;
    if (typeof resp.submitted !== 'boolean') return false;
    if (!Array.isArray(resp.order) || !resp.order.every(id => typeof id === 'string' && id.length > 0)) return false;
    for (const [k, v] of Object.entries(resp.placements)) {
      if (typeof k !== 'string' || !k || typeof v !== 'string' || !v) return false;
    }
  }

  return true;
}

/**
 * Builds a clean, serializable snapshot from active Matching UI state.
 * Only active Practice ('practice') and Study ('question') sessions are persisted.
 * @param {{ session: Object, view: string, shuffle?: boolean, language?: string }} params
 * @returns {Object|null}
 */
export function buildMatchingSnapshot({ session, view, shuffle = false, language = 'en' }) {
  if (!session || !Array.isArray(session.questions) || session.questions.length === 0) return null;
  if (!VALID_MODES.includes(session.mode)) return null;
  const normalizedView = session.mode === 'practice' ? 'practice' : 'question';
  if (view !== normalizedView) return null;

  const questionIds = session.questions.map(q => q.id);
  const responses = {};
  for (const q of session.questions) {
    const r = session.responses?.[q.id];
    if (!r) return null;
    responses[q.id] = {
      placements: { ...(r.placements || {}) },
      submitted: Boolean(r.submitted),
      order: Array.isArray(r.order) ? [...r.order] : q.pairs.map(p => p.termId)
    };
  }

  const index = Math.min(Math.max(0, Number.isInteger(session.index) ? session.index : 0), questionIds.length - 1);
  const safeLang = VALID_LANGUAGES.includes(language) ? language : 'en';

  return {
    schemaVersion: MATCHING_SCHEMA_VERSION,
    certificationId: 'isc2-cc',
    title: 'ISC2 CC 2026 — Matching Questions',
    mode: session.mode,
    view: normalizedView,
    questionIds,
    index,
    shuffle: Boolean(shuffle),
    language: safeLang,
    responses,
    updatedAt: Date.now()
  };
}

/**
 * Saves a validated Matching session payload to localStorage.
 * @param {Object} payload
 * @param {Storage|null} [providedStorage]
 * @returns {boolean}
 */
export function saveMatchingSession(payload, providedStorage = null) {
  if (!payload || !validateMatchingSession(payload)) return false;
  try {
    const storage = getMatchingStorage(providedStorage);
    storage.setItem(MATCHING_STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch (err) {
    console.warn('Failed to save matching session to localStorage:', err);
    return false;
  }
}

/**
 * Loads and validates the stored Matching session from localStorage.
 * Leaves invalid or corrupted payloads untouched so recoverable data is never silently wiped.
 * @param {Storage|null} [providedStorage]
 * @returns {Object|null}
 */
export function loadMatchingSession(providedStorage = null) {
  try {
    const storage = getMatchingStorage(providedStorage);
    const raw = storage.getItem(MATCHING_STORAGE_KEY);
    if (!raw || raw.length > 500000) return null;
    const parsed = JSON.parse(raw);
    if (!validateMatchingSession(parsed)) {
      console.warn('Stored matching session is invalid or incompatible with schema.');
      return null;
    }
    return parsed;
  } catch (err) {
    console.warn('Failed to load matching session from storage:', err);
    return null;
  }
}

/**
 * Removes the stored Matching session from localStorage.
 * @param {Storage|null} [providedStorage]
 */
export function clearMatchingSession(providedStorage = null) {
  try {
    const storage = getMatchingStorage(providedStorage);
    storage.removeItem(MATCHING_STORAGE_KEY);
  } catch (err) {
    console.warn('Failed to clear matching session:', err);
  }
}

/**
 * Returns true if a valid Matching session is stored.
 * @param {Storage|null} [providedStorage]
 * @returns {boolean}
 */
export function hasMatchingSession(providedStorage = null) {
  return loadMatchingSession(providedStorage) !== null;
}

/**
 * Hydrates a stored Matching session against the live question bank, verifying every
 * question ID, targetId, termId, bijective placement uniqueness, and term order.
 * @param {Object} stored
 * @param {Array} bank
 * @returns {{ session: Object, view: string, shuffle: boolean, language: string }|null}
 */
export function restoreMatchingSession(stored, bank) {
  if (!validateMatchingSession(stored) || !Array.isArray(bank) || bank.length === 0) return null;
  const byId = new Map(bank.map(q => [q.id, q]));
  const questions = [];
  const responses = {};

  for (const qId of stored.questionIds) {
    const q = byId.get(qId);
    if (!q || !Array.isArray(q.pairs) || q.pairs.length === 0) return null;
    const rawResp = stored.responses[qId];
    const validTerms = new Set(q.pairs.map(p => p.termId));
    const validTargets = new Set(q.pairs.map(p => p.targetId));

    const placements = {};
    const usedTerms = new Set();
    for (const [targetId, termId] of Object.entries(rawResp.placements)) {
      if (!validTargets.has(targetId) || !validTerms.has(termId) || usedTerms.has(termId)) {
        return null;
      }
      placements[targetId] = termId;
      usedTerms.add(termId);
    }

    const submitted = Boolean(rawResp.submitted);
    if (submitted && Object.keys(placements).length !== q.pairs.length) {
      return null;
    }

    const orderValid =
      rawResp.order.length === q.pairs.length &&
      new Set(rawResp.order).size === q.pairs.length &&
      rawResp.order.every(id => validTerms.has(id));
    const order = orderValid ? [...rawResp.order] : q.pairs.map(p => p.termId);

    questions.push(q);
    responses[qId] = { placements, submitted, order };
  }

  return {
    session: {
      mode: stored.mode,
      index: stored.index,
      questions,
      responses
    },
    view: stored.view,
    shuffle: Boolean(stored.shuffle),
    language: VALID_LANGUAGES.includes(stored.language) ? stored.language : 'en'
  };
}

/**
 * Computes concise display metadata for a Matching resume card (Home & Matching Config).
 * @param {Object|null} stored
 * @param {Array} bank
 * @returns {Object|null}
 */
export function summarizeMatchingSession(stored, bank) {
  const hydrated = restoreMatchingSession(stored, bank);
  if (!hydrated) return null;

  const { session } = hydrated;
  const totalQuestions = session.questions.length;
  const currentQuestion = session.index + 1;
  const submittedQuestions = session.questions.filter(q => session.responses[q.id].submitted);
  const completedCount = session.mode === 'practice' ? submittedQuestions.length : 0;
  const placedCount = session.questions.reduce(
    (sum, q) => sum + Object.keys(session.responses[q.id].placements).length,
    0
  );
  const totalPairs = session.questions.reduce((sum, q) => sum + q.pairs.length, 0);
  const correctPairs = submittedQuestions.reduce(
    (sum, q) => sum + pairScore(q, session.responses[q.id]),
    0
  );

  const progressPercent = session.mode === 'practice'
    ? Math.max(
        Math.round((completedCount / totalQuestions) * 100),
        Math.round((currentQuestion / totalQuestions) * 100)
      )
    : Math.round((currentQuestion / totalQuestions) * 100);

  return {
    title: stored.title || 'ISC2 CC 2026 — Matching Questions',
    mode: session.mode,
    currentQuestion,
    totalQuestions,
    completedCount,
    placedCount,
    correctPairs,
    totalPairs,
    progressPercent: Math.min(100, Math.max(0, progressPercent)),
    updatedAt: Number(stored.updatedAt) || 0
  };
}
