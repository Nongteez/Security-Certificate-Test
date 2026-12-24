import { homeFooterHtml } from './components/home-footer.js';
/**
 * Home screen UI.
 * Renders SEC CERT TEST Home page displaying available and roadmap certifications
 * loaded dynamically from data/certifications.js, stacked active resume banners
 * (Quiz, Study Answers, Reading Notes) if unfinished sessions exist,
 * along with the Theme Toggle.
 */

import { renderThemeToggle, attachThemeToggle } from './components/theme-toggle.js';
import { loadActiveQuizSession, clearActiveQuizSession } from '../core/storage.js';
import { loadQuestionsForSession } from '../core/question-loader.js';
import { resumeQuizSession } from '../core/quiz-engine.js';
import {
  loadStudyAnswersSession,
  clearStudyAnswersSession,
  resumeStudyAnswersSession
} from '../core/study-answers.js';
import { loadStoredReadingProgress, clearReadingProgress } from '../core/reading-edit-progress.js';
import { buildReadingResumeSummary } from '../core/reading-edit-summary.js';
import matchingBank from '../../data/matching/isc2-cc-2026-samples.js';
import {
  loadMatchingSession,
  clearMatchingSession,
  summarizeMatchingSession
} from '../core/matching-storage.js';
import { openSavedMatchingSession } from './screen-matching.js';
import { state } from '../core/state.js';

function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatStudyDomainsLabel(selectedDomains) {
  if (!Array.isArray(selectedDomains) || selectedDomains.length === 0) return '';
  const sorted = [...new Set(selectedDomains)].sort((a, b) => a - b);
  if (sorted.length >= 5) return 'All Domains';
  if (sorted.length === 1) return `Domain ${sorted[0]}`;
  return `Domains ${sorted.join(', ')}`;
}

/**
 * Renders the Home screen into the given container.
 * @param {HTMLElement} container - The DOM container (#app)
 * @param {Array} certifications - List of certifications from data/certifications.js
 * @param {Function} onSelectCert - Callback invoked when an enabled certification is selected
 * @param {Function} [onResumeQuiz] - Callback invoked when an active quiz or study session is resumed
 * @param {Function} [onResumeReading] - Callback invoked when Reading Notes is resumed
 */
export function renderHomeScreen(container, certifications, onSelectCert, onResumeQuiz, onResumeReading, onResumeMatching) {
  const availableCerts = certifications.filter(c => c.enabled);
  const comingSoonCerts = certifications.filter(c => !c.enabled);
  const activeSession = loadActiveQuizSession();
  const activeStudySession = loadStudyAnswersSession();
  const readingSummary = buildReadingResumeSummary(loadStoredReadingProgress());
  const activeMatchingSession = loadMatchingSession();
  const matchingSummary = summarizeMatchingSession(activeMatchingSession, matchingBank);

  const availableCardsHtml = availableCerts.map(cert => `
    <div class="cert-card cert-card-available" data-cert-id="${cert.id}">
      <div class="cert-card-header">
        <div class="cert-card-brand">
          ${cert.logo ? `<img src="${cert.logo}" alt="${cert.name} Logo" class="cert-card-logo">` : ''}
          <span class="cert-vendor-badge">${cert.vendor}</span>
        </div>
        <span class="cert-code-chip">${cert.shortName}</span>
      </div>
      <div class="cert-card-body">
        <h3 class="cert-card-title">${cert.name}</h3>
        <p class="cert-card-desc">${cert.description || ''}</p>
      </div>
      <div class="cert-card-footer">
        <span class="status-badge status-available">AVAILABLE</span>
        <button class="btn btn-primary btn-open-cert" data-cert-id="${cert.id}">
          Open Certification →
        </button>
      </div>
    </div>
  `).join('');

  const comingSoonCardsHtml = comingSoonCerts.map(cert => `
    <div class="cert-card cert-card-disabled" data-cert-id="${cert.id}">
      <div class="cert-card-header">
        <div class="cert-card-brand">
          ${cert.logo ? `<img src="${cert.logo}" alt="${cert.name} Logo" class="cert-card-logo">` : ''}
          <span class="cert-vendor-badge">${cert.vendor}</span>
        </div>
        <span class="cert-code-chip">${cert.shortName}</span>
      </div>
      <div class="cert-card-body">
        <h3 class="cert-card-title">${cert.name}</h3>
        <p class="cert-card-desc">${cert.description || ''}</p>
      </div>
      <div class="cert-card-footer">
        <span class="status-badge status-planned">ROADMAP</span>
        <button class="btn btn-secondary btn-disabled" disabled>
          In Development
        </button>
      </div>
    </div>
  `).join('');

  const resumeItems = [];

  if (activeSession) {
    const answeredCount = activeSession.answers ? activeSession.answers.filter(a => a !== null).length : 0;
    const progressPercent = Math.round(((activeSession.currentIndex + 1) / (activeSession.questionCount || 1)) * 100);
    const modeLabel = activeSession.mode === 'exam' ? 'EXAM MODE' : 'PRACTICE MODE';

    resumeItems.push({
      type: 'quiz',
      sortTime: Number(activeSession.updatedAt) || Number(activeSession.startedAt) || 0,
      html: `
        <div class="resume-session-card" data-resume-type="quiz">
          <div class="resume-session-header">
            <span class="resume-badge"><span class="pulse-dot"></span> UNFINISHED QUIZ IN PROGRESS</span>
            <span class="resume-mode-tag">${modeLabel}</span>
          </div>
          <div class="resume-session-body">
            <h3 class="resume-title">${escapeHtml(activeSession.certName || 'ISC2 Certified in Cybersecurity')}</h3>
            <div class="resume-progress-bar-wrap">
              <div class="resume-progress-bar-fill" style="width: ${progressPercent}%"></div>
            </div>
            <div class="resume-progress-meta">
              <span>Question ${activeSession.currentIndex + 1} of ${activeSession.questionCount}</span>
              <span>${answeredCount} answered</span>
            </div>
          </div>
          <div class="resume-actions">
            <p role="alert" id="home-resume-error" hidden></p>
            <button type="button" class="btn btn-primary" id="btn-home-resume">
              Resume Quiz →
            </button>
            <button type="button" class="btn btn-text-danger" id="btn-home-discard-quiz">
              Discard Quiz
            </button>
          </div>
        </div>
      `
    });
  }

  if (activeStudySession) {
    const progressPercent = Math.round(((activeStudySession.currentIndex + 1) / (activeStudySession.questionCount || 1)) * 100);
    const domainMeta = formatStudyDomainsLabel(activeStudySession.selectedDomains);

    resumeItems.push({
      type: 'study-answers',
      sortTime: Number(activeStudySession.updatedAt) || 0,
      html: `
        <div class="resume-session-card" data-resume-type="study-answers">
          <div class="resume-session-header">
            <span class="resume-badge"><span class="pulse-dot"></span> STUDY ANSWERS IN PROGRESS</span>
            <span class="resume-mode-tag">STUDY ANSWERS</span>
          </div>
          <div class="resume-session-body">
            <h3 class="resume-title">${escapeHtml(activeStudySession.outlineTitle || activeStudySession.certName || 'ISC2 CC — Practice Exam')}</h3>
            <div class="resume-progress-bar-wrap">
              <div class="resume-progress-bar-fill" style="width: ${progressPercent}%"></div>
            </div>
            <div class="resume-progress-meta">
              <span>Question ${activeStudySession.currentIndex + 1} of ${activeStudySession.questionCount}</span>
              <span>${escapeHtml(domainMeta)}</span>
            </div>
          </div>
          <div class="resume-actions">
            <p role="alert" id="home-resume-study-error" hidden></p>
            <button type="button" class="btn btn-primary" id="btn-home-resume-study">
              Resume Study →
            </button>
            <button type="button" class="btn btn-text-danger" id="btn-home-discard-study">
              Discard Study
            </button>
          </div>
        </div>
      `
    });
  }

  if (readingSummary) {
    resumeItems.push({
      type: 'reading-notes',
      sortTime: Number(readingSummary.updatedAtMs) || 0,
      html: `
        <div class="resume-session-card" data-resume-type="reading-notes">
          <div class="resume-session-header">
            <span class="resume-badge"><span class="pulse-dot"></span> READING IN PROGRESS</span>
            <span class="resume-mode-tag">READING NOTES</span>
          </div>
          <div class="resume-session-body">
            <h3 class="resume-title">ISC2 CC 2026 — Reading Notes</h3>
            <div class="resume-progress-bar-wrap">
              <div class="resume-progress-bar-fill" style="width: ${readingSummary.progressPercent}%"></div>
            </div>
            <div class="resume-progress-meta">
              <span>Domain ${readingSummary.domainId}: ${escapeHtml(readingSummary.domainShortTitle)}</span>
              <span>${escapeHtml(readingSummary.locationLabel)}</span>
            </div>
          </div>
          <div class="resume-actions">
            <button type="button" class="btn btn-primary" id="btn-home-resume-reading">
              Resume Reading →
            </button>
            <button type="button" class="btn btn-text-danger" id="btn-home-discard-reading">
              Discard Reading
            </button>
          </div>
        </div>
      `
    });
  }

  if (matchingSummary) {
    const isStudy = matchingSummary.mode === 'study';
    const matchingMetaRight = isStudy
      ? 'Study Answers'
      : `${matchingSummary.completedCount} submitted · ${matchingSummary.placedCount}/${matchingSummary.totalPairs} placed`;

    resumeItems.push({
      type: 'matching',
      sortTime: Number(matchingSummary.updatedAt) || 0,
      html: `
        <div class="resume-session-card" data-resume-type="matching">
          <div class="resume-session-header">
            <span class="resume-badge"><span class="pulse-dot"></span> ${isStudy ? 'MATCHING STUDY IN PROGRESS' : 'MATCHING IN PROGRESS'}</span>
            <span class="resume-mode-tag">${isStudy ? 'STUDY ANSWERS' : 'PRACTICE MODE'}</span>
          </div>
          <div class="resume-session-body">
            <h3 class="resume-title">${escapeHtml(matchingSummary.title)}</h3>
            <div class="resume-progress-bar-wrap">
              <div class="resume-progress-bar-fill" style="width: ${matchingSummary.progressPercent}%"></div>
            </div>
            <div class="resume-progress-meta">
              <span>Question ${matchingSummary.currentQuestion} of ${matchingSummary.totalQuestions}</span>
              <span>${escapeHtml(matchingMetaRight)}</span>
            </div>
          </div>
          <div class="resume-actions">
            <button type="button" class="btn btn-primary" id="btn-home-resume-matching">
              Resume Matching →
            </button>
            <button type="button" class="btn btn-text-danger" id="btn-home-discard-matching">
              Discard Matching
            </button>
          </div>
        </div>
      `
    });
  }

  resumeItems.sort((a, b) => b.sortTime - a.sortTime);

  const resumeBannerHtml = resumeItems.length
    ? `
      <section class="cert-section resume-section">
        ${resumeItems.map(item => item.html).join('')}
      </section>
    `
    : '';

  container.innerHTML = `
    <header class="home-header">
      <div class="home-header-main">
        <div class="home-header-top">
          <img src="./assets/logos/LOGO.png" alt="SEC CERT TEST Logo" class="home-logo">
          <div class="home-header-actions">
            ${renderThemeToggle('theme-toggle-btn')}
          </div>
        </div>
        <div class="home-title-group">
          <div class="subheading">CERTIFICATION PRACTICE PLATFORM</div>
          <h1 class="home-title">SEC CERT TEST</h1>
          <p class="home-tagline">
            Interactive practice questions and mock exams for cybersecurity and networking certifications.
          </p>
        </div>
      </div>
    </header>

    ${resumeBannerHtml}

    <section class="cert-section">
      <div class="section-label">Available Certifications</div>
      <div class="cert-grid cert-grid-available">
        ${availableCardsHtml}
      </div>
    </section>

    <section class="cert-section" style="margin-top: 44px;">
      <div class="section-label">Coming Soon</div>
      <div class="cert-grid cert-grid-coming-soon">
        ${comingSoonCardsHtml}
      </div>
    </section>

    ${homeFooterHtml}
  `;

  // Attach event listeners to available certification cards & buttons
  const availableElements = container.querySelectorAll('.cert-card-available, .btn-open-cert');
  availableElements.forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const certId = el.getAttribute('data-cert-id');
      const selected = certifications.find(c => c.id === certId);
      if (selected && onSelectCert) {
        onSelectCert(selected);
      }
    });
  });

  // Attach event listeners for Home Quiz Resume & Discard buttons
  const homeResumeBtn = container.querySelector('#btn-home-resume');
  if (homeResumeBtn && activeSession) {
    homeResumeBtn.addEventListener('click', async () => {
      homeResumeBtn.disabled = true;
      const origText = homeResumeBtn.textContent;
      homeResumeBtn.textContent = 'Loading Session...';

      try {
        const questionsByDomain = await loadQuestionsForSession(activeSession);
        if (state.screen !== 'home' || JSON.stringify(loadActiveQuizSession()) !== JSON.stringify(activeSession)) return;

        const res = resumeQuizSession({
          storedSession: activeSession,
          questionsByDomain,
          certifications
        });

        if (res.success && onResumeQuiz) {
          onResumeQuiz();
        } else if (!res.success) {
          throw new Error('The saved quiz could not be restored. Saved progress has been kept.');
        }
      } catch (err) {
        console.error('Failed to resume active session from home:', err);
        homeResumeBtn.disabled = false;
        homeResumeBtn.textContent = origText;
        const error = container.querySelector('#home-resume-error');
        if (error) {
          error.textContent = err.message;
          error.hidden = false;
        }
      }
    });
  }

  const homeDiscardQuizBtn = container.querySelector('#btn-home-discard-quiz');
  if (homeDiscardQuizBtn) {
    homeDiscardQuizBtn.addEventListener('click', () => {
      clearActiveQuizSession();
      renderHomeScreen(container, certifications, onSelectCert, onResumeQuiz, onResumeReading, onResumeMatching);
    });
  }

  // Attach event listeners for Home Study Answers Resume & Discard buttons
  const homeResumeStudyBtn = container.querySelector('#btn-home-resume-study');
  if (homeResumeStudyBtn && activeStudySession) {
    homeResumeStudyBtn.addEventListener('click', async () => {
      homeResumeStudyBtn.disabled = true;
      const origText = homeResumeStudyBtn.textContent;
      homeResumeStudyBtn.textContent = 'Loading Session...';

      try {
        const matchedCert = certifications.find(c => c.id === (activeStudySession.certificationId || 'isc2-cc')) || certifications[0];
        if (state.screen !== 'home' || JSON.stringify(loadStudyAnswersSession()) !== JSON.stringify(activeStudySession)) return;

        const res = await resumeStudyAnswersSession({
          storedSession: activeStudySession,
          cert: matchedCert,
          state
        });

        if (res.success && onResumeQuiz) {
          onResumeQuiz();
        } else if (!res.success) {
          throw new Error('The saved study session could not be restored. Saved progress has been kept.');
        }
      } catch (err) {
        console.error('Failed to resume study answers session from home:', err);
        homeResumeStudyBtn.disabled = false;
        homeResumeStudyBtn.textContent = origText;
        const error = container.querySelector('#home-resume-study-error');
        if (error) {
          error.textContent = err.message;
          error.hidden = false;
        }
      }
    });
  }

  const homeDiscardStudyBtn = container.querySelector('#btn-home-discard-study');
  if (homeDiscardStudyBtn) {
    homeDiscardStudyBtn.addEventListener('click', () => {
      clearStudyAnswersSession();
      renderHomeScreen(container, certifications, onSelectCert, onResumeQuiz, onResumeReading, onResumeMatching);
    });
  }

  // Attach event listeners for Home Reading Notes Resume & Discard buttons
  const homeResumeReadingBtn = container.querySelector('#btn-home-resume-reading');
  if (homeResumeReadingBtn && readingSummary) {
    homeResumeReadingBtn.addEventListener('click', () => {
      if (onResumeReading) {
        onResumeReading();
      } else {
        state.selectedCertification = certifications.find(c => c.id === 'isc2-cc') || certifications[0];
        state.screen = 'reading-notes-edit';
        if (typeof window !== 'undefined' && window.history) {
          window.history.pushState(null, '', '#reading-notes-edit');
        }
        onResumeQuiz?.();
      }
    });
  }

  const homeDiscardReadingBtn = container.querySelector('#btn-home-discard-reading');
  if (homeDiscardReadingBtn) {
    homeDiscardReadingBtn.addEventListener('click', () => {
      clearReadingProgress();
      renderHomeScreen(container, certifications, onSelectCert, onResumeQuiz, onResumeReading, onResumeMatching);
    });
  }

  // Attach event listeners for Home Matching Resume & Discard buttons
  const homeResumeMatchingBtn = container.querySelector('#btn-home-resume-matching');
  if (homeResumeMatchingBtn && activeMatchingSession) {
    homeResumeMatchingBtn.addEventListener('click', () => {
      if (!openSavedMatchingSession(activeMatchingSession)) return;
      if (onResumeMatching) {
        onResumeMatching();
      } else {
        state.selectedCertification = certifications.find(c => c.id === 'isc2-cc') || certifications[0];
        state.screen = 'matching';
        if (typeof window !== 'undefined' && window.history) {
          window.history.pushState(null, '', '#isc2-cc-matching');
        }
        onResumeQuiz?.();
      }
    });
  }

  const homeDiscardMatchingBtn = container.querySelector('#btn-home-discard-matching');
  if (homeDiscardMatchingBtn) {
    homeDiscardMatchingBtn.addEventListener('click', () => {
      clearMatchingSession();
      renderHomeScreen(container, certifications, onSelectCert, onResumeQuiz, onResumeReading, onResumeMatching);
    });
  }

  // Attach event listener to Theme Toggle button
  attachThemeToggle(container, 'theme-toggle-btn');
}
