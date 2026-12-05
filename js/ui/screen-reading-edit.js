/**
 * ISC2 CC 2026 — Reading Note (Edit) Screen Module
 *
 * Provides a clean technical documentation reader:
 * - Domain 1 complete real content integration (consolidated from D1 sum.md & Domain 1.md)
 * - 3-level navigation hierarchy in left sidebar: Domain -> Objective -> Topic
 * - Independent expand/collapse without scroll loss
 * - Smooth anchor scrolling to Objectives and Topics
 * - Scroll spy for active heading/section highlight
 * - Continuous long-form reading directly on page background
 * - Domains 2-5 preserved in unpublished state with quiet coming-soon note
 */

import { state } from '../core/state.js';
import { renderThemeToggle, attachThemeToggle } from './components/theme-toggle.js';
import { mountReadingReview } from './components/reading-review.js';
import { loadDomainReadingEdit as loadDomainReading, getDomainReadingEditCached as getDomainReadingCached } from '../core/reading-edit-loader.js';
import { getReadingProgressStore, loadReadingProgress, saveReadingLocation, parseReadingDeepLink, resolveReadingLocation } from '../core/reading-edit-progress.js';
import { domain1Objectives } from '../../content/isc2-cc-2026/reading/domain-1.js';
import { domain2Objectives, domain2Review } from '../../content/isc2-cc-2026/reading/domain-2.js';
import { domain3Objectives, domain3Review } from '../../content/isc2-cc-2026/reading/domain-3.js';
import { domain4Objectives, domain4Review } from '../../content/isc2-cc-2026/reading/domain-4.js';
import { domain5Objectives, domain5Review } from '../../content/isc2-cc-2026/reading/domain-5.js';

const CERTIFICATION_VERSION = 'ISC2 CC 2026';

export const READING_DOMAINS = [
  {
    id: 1,
    title: 'Domain 1: Security Principles',
    shortTitle: 'Security Principles',
    weight: '24%',
    published: true,
    objectives: domain1Objectives
  },
  {
    id: 2,
    title: 'Domain 2: Security Governance',
    shortTitle: 'Security Governance',
    weight: '17.3%',
    published: true,
    objectives: domain2Objectives,
    review: domain2Review
  },
  {
    id: 3,
    title: 'Domain 3: Identity and Access Management (IAM) Concepts',
    shortTitle: 'Access Controls',
    weight: '20%',
    published: true,
    objectives: domain3Objectives,
    review: domain3Review
  },
  {
    id: 4,
    title: 'Domain 4: Networking and Cloud Security Concepts',
    shortTitle: 'Network Security',
    weight: '21.3%',
    published: true,
    objectives: domain4Objectives,
    review: domain4Review
  },
  {
    id: 5,
    title: 'Domain 5: Security Operations',
    shortTitle: 'Security Operations',
    weight: '17.3%',
    published: true,
    objectives: domain5Objectives,
    review: domain5Review
  }
];

let disposeActiveReader = null;
const initialDocumentUrl = typeof window !== 'undefined' ? window.location?.href : null;
let readerMountedInDocument = false;

function objectiveAnchor(objective) {
  return objective.anchorId || `obj-${objective.id.replace('.', '-')}`;
}

function readingRoute(domainId, anchor) {
  return `#/reading-edit/domain-${domainId}${anchor ? `#${anchor}` : ''}`;
}

function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Renders the Reading Note (Edit) screen into the provided container.
 * @param {HTMLElement} container - Root application element
 * @param {Function} onBack - Callback when user navigates back to exam versions
 */
export function renderReadingEditScreen(container, onBack) {
  disposeActiveReader?.();
  const reviewAttempts = new Map();
  function reviewAnchor(review) {
    return review?.anchorId || review?.id || null;
  }

  function isReviewAnchor(domain, anchor) {
    if (!domain?.review || !anchor) return false;
    if (anchor === reviewAnchor(domain.review)) return true;
    if ((domain.review.topics || []).some(topic => topic.id === anchor)) return true;
    return new RegExp(`^topic-${domain.id}(?:-\\d+)?-review(?:-[a-z0-9-]+)?$`, 'i').test(anchor);
  }

  const allDomainObjectiveIds = READING_DOMAINS.flatMap(d => (d.objectives || []).map(o => o.id));
  const readingOrder = READING_DOMAINS.filter(domain => domain.published).flatMap(domain => [
    ...(domain.objectives || []).filter(objective => objective.topics?.length).map(objective => ({
      domainId: domain.id, id: objective.id, anchorId: objectiveAnchor(objective), title: objective.title, isReview: false
    })),
    ...(domain.review ? [{
      domainId: domain.id, id: domain.review.id, anchorId: reviewAnchor(domain.review), title: domain.review.title, isReview: true
    }] : [])
  ]);
  const progress = loadReadingProgress();
  const initialDocumentMount = !readerMountedInDocument && window.location.href === initialDocumentUrl;
  readerMountedInDocument = true;
  const initialLocation = resolveReadingLocation({
    hash: window.location.hash, progress,
    navigationType: initialDocumentMount ? performance.getEntriesByType('navigation')[0]?.type : 'navigate',
    historyPosition: history.state?.readingNotesEdit
  });
  state.readingEdit = state.readingEdit || {};
  state.readingEdit.selectedDomainId = initialLocation.domainId;
  state.readingEdit._hasRestoredProgress = true;
  state.readingEdit.targetAnchorId = null;
  state.readingEdit.targetScrollY = null;
  let selectedDomainId = initialLocation.domainId;
  const expandedDomainSet = new Set(state.readingEdit.expandedDomains || [selectedDomainId]);
  const expandedObjSet = new Set(state.readingEdit.expandedObjectives || allDomainObjectiveIds);
  expandedDomainSet.add(selectedDomainId);

  const initialAnchor = initialLocation.anchorId;
  let viewAnchor = initialAnchor;

  function selectedView(domain, anchor = viewAnchor) {
    if (isReviewAnchor(domain, anchor)) return domain.review;
    return domain.objectives.find(objective => objectiveAnchor(objective) === anchor || objective.topics?.some(topic => topic.id === anchor)) || domain.objectives[0];
  }

  function extractDomainLeadHtml(html) {
    if (!html) return '';
    const template = document.createElement('template');
    template.innerHTML = html;
    return template.content.querySelector('.reading-lead')?.innerHTML?.trim() || '';
  }

  function renderObjectiveHtml(domain, html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    const views = [...domain.objectives, ...(domain.review ? [domain.review] : [])];
    const current = selectedView(domain);
    const index = views.indexOf(current);
    const anchor = current.anchorId || current.id;
    const start = template.content.getElementById(anchor);
    const next = views[index + 1];
    const end = next && template.content.getElementById(next.anchorId || next.id);
    if (!start) throw new Error(`Missing reading view ${anchor}`);
    const range = document.createRange();
    range.setStartBefore(start);
    if (end) range.setEndBefore(end);
    else range.setEnd(template.content, template.content.childNodes.length);
    const output = document.createElement('div');
    output.append(range.cloneContents());
    // A range crossing nested source sections retains partial ancestor shells.
    for (const section of output.querySelectorAll('.reading-objective-section')) {
      if (section.id !== anchor) section.replaceWith(...section.childNodes);
    }
    return output.innerHTML;
  }

  // Auto-expand domain and objective if initialAnchor belongs to one
  if (initialAnchor) {
    for (const domain of READING_DOMAINS) {
      if (isReviewAnchor(domain, initialAnchor)) {
        expandedDomainSet.add(domain.id);
        break;
      }
      const objective = (domain.objectives || []).find(obj => objectiveAnchor(obj) === initialAnchor || (obj.topics || []).some(topic => topic.id === initialAnchor));
      if (objective) { expandedDomainSet.add(domain.id); expandedObjSet.add(objective.id); break; }
    }
  }

  let sidebarCollapsed = !!state.readingEdit.sidebarCollapsed;
  let mobileSidebarOpen = false;
  let scrollNavCleanup = null;
  let updateScrollNavState = null;
  let activeScrollSpyTopicId = initialAnchor;
  let scrollDebounceTimer = null;
  let restoreGeneration = 0;
  let pendingRestoration = null;
  let restoring = true;
  let disposed = false;
  let readerRoot = null;
  let headingTargets = [];
  let lastSnapshot = null;
  let removalObserver = null;
  const listeners = new AbortController();
  const previousScrollRestoration = history.state?.readingNotesEdit?.previousScrollRestoration || history.scrollRestoration;
  history.scrollRestoration = 'manual';
  const isMounted = () => !disposed && readerRoot && container.contains(readerRoot);
  const listen = (target, type, callback, options = {}) => target?.addEventListener(type, callback, { ...options, signal: listeners.signal });

  function getCurrentScrollY() {
    const pane = container.querySelector('#reading-content-pane');
    if (pane && pane.scrollTop > 0) return pane.scrollTop;
    if (typeof window !== 'undefined' && window.scrollY > 0) return window.scrollY;
    const docEl = typeof document !== 'undefined' ? document.documentElement : null;
    return docEl ? docEl.scrollTop : 0;
  }

  function setActiveAnchor(id, expand = false) {
    activeScrollSpyTopicId = id;
    const activeDomain = getActiveDomain();
    const isReview = isReviewAnchor(activeDomain, id);
    const activeReviewId = isReview ? reviewAnchor(activeDomain.review) : null;
    const objective = isReview
      ? null
      : (activeDomain.objectives || []).find(obj => objectiveAnchor(obj) === id || (obj.topics || []).some(topic => topic.id === id));
    if (expand && (objective || isReview)) {
      expandedDomainSet.add(selectedDomainId);
      state.readingEdit.expandedDomains = [...expandedDomainSet];
      const group = container.querySelector(`.reading-nav-group[data-domain-id="${selectedDomainId}"]`);
      const expandTargets = [[group, '[data-toggle-domain]', '.reading-nav-sub-tree']];
      if (objective) {
        expandedObjSet.add(objective.id);
        state.readingEdit.expandedObjectives = [...expandedObjSet];
        const item = group?.querySelector(`[data-objective-id="${objective.id}"]`);
        expandTargets.push([item, '[data-toggle-obj]', '.reading-nav-topics']);
      }
      for (const [owner, buttonSelector, listSelector] of expandTargets) {
        owner?.classList.add('expanded');
        const button = owner?.querySelector(buttonSelector);
        button?.classList.add('expanded');
        button?.setAttribute('aria-expanded', 'true');
        const list = owner?.querySelector(listSelector);
        if (list) { list.hidden = false; list.classList.add('expanded'); }
      }
    }
    container.querySelectorAll('.reading-nav-topic-link, .reading-nav-objective-link').forEach(link => {
      const target = link.getAttribute('data-scroll-to');
      const matchesDirect = target === id;
      const matchesObjective = Boolean(objective && target === objectiveAnchor(objective));
      const matchesReview = Boolean(activeReviewId && target === activeReviewId);
      link.classList.toggle('active', matchesDirect || matchesObjective || matchesReview);
      if (matchesDirect || matchesReview) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function updateActiveFromScroll() {
    const view = selectedView(getActiveDomain());
    let active = view.anchorId || view.id;
    for (const target of headingTargets) {
      if (target.getBoundingClientRect().top <= 80) active = target.id;
      else break;
    }
    setActiveAnchor(active);
  }

  function snapshotLocation() {
    const target = activeScrollSpyTopicId && document.getElementById(activeScrollSpyTopicId);
    const match = activeScrollSpyTopicId?.match(/^(?:topic|obj)-(\d+)-(\d+)/);
    return {
      domainId: selectedDomainId, topicId: activeScrollSpyTopicId,
      objectiveId: match ? `${match[1]}.${match[2]}` : null,
      scrollY: getCurrentScrollY(),
      ...(target ? { anchorOffset: -target.getBoundingClientRect().top } : {})
    };
  }

  function writeHistory(location, method = 'replaceState', hash = null) {
    const anchor = location.topicId ?? location.anchorId;
    const route = hash || readingRoute(location.domainId, anchor);
    history[method]({ ...(history.state || {}), readingNotesEdit: {
      domainId: location.domainId, anchorId: anchor || null,
      scrollY: location.scrollY || 0, anchorOffset: location.anchorOffset, hash: route,
      previousScrollRestoration
    } }, '', route);
  }

  function persistCurrent(updateHistory = true) {
    if (!isMounted() || restoring || !getActiveDomain().published) return;
    updateActiveFromScroll();
    lastSnapshot = snapshotLocation();
    saveReadingLocation(lastSnapshot);
    if (updateHistory) writeHistory(lastSnapshot);
  }

  function beginRestore(location) {
    restoring = true;
    clearTimeout(scrollDebounceTimer);
    const generation = ++restoreGeneration;
    pendingRestoration = { location, generation };
    return generation;
  }

  function restorePendingLocation() {
    const request = pendingRestoration;
    if (request?.location.domainId === selectedDomainId) restoreLocation(request.location, request.generation);
  }

  async function restoreLocation(location, generation) {
    if (!isMounted() || generation !== restoreGeneration) return;
    if (!getActiveDomain().published) { restoring = false; pendingRestoration = null; return; }
    // Same-domain navigation can arrive while the article is still loading.
    // Keep its intent until the current content request supplies real targets.
    if (!getDomainReadingCached(selectedDomainId) || !container.querySelector('.reading-article-markdown')) return;
    // Wait for the actual article and font/image layout once, rather than retrying
    // scroll commands after the user has started reading or a new route has won.
    const layoutTarget = location.anchorId && document.getElementById(location.anchorId);
    const images = [...container.querySelectorAll('.reading-article img')]
      .filter(img => img.complete || img.loading !== 'lazy' || (layoutTarget && (img.compareDocumentPosition(layoutTarget) & Node.DOCUMENT_POSITION_FOLLOWING)))
      .map(img => {
        // Only preceding images can shift this anchor. Offscreen lazy images
        // after it must not delay every reload until the fallback timer.
        if (!img.complete && img.loading === 'lazy') img.loading = 'eager';
        return img.decode?.().catch(() => {});
      });
    let timeout;
    await Promise.race([
      Promise.all([document.fonts?.ready, ...images]),
      new Promise(resolve => { timeout = setTimeout(resolve, 1500); })
    ]);
    clearTimeout(timeout);
    if (!isMounted() || generation !== restoreGeneration) return;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    if (!isMounted() || generation !== restoreGeneration) return;
    const target = location.anchorId && document.getElementById(location.anchorId);
    if (location.mode === 'anchor' && target) {
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
      if (location.focusHeading) {
        const heading = target.querySelector('h2');
        heading?.setAttribute('tabindex', '-1');
        heading?.focus({ preventScroll: true });
      }
    } else {
      const top = target && typeof location.anchorOffset === 'number'
        ? getCurrentScrollY() + target.getBoundingClientRect().top + location.anchorOffset
        : target ? getCurrentScrollY() + target.getBoundingClientRect().top : 0;
      const pane = container.querySelector('#reading-content-pane');
      if (pane && getComputedStyle(pane).overflowY === 'auto' && pane.scrollHeight > pane.clientHeight) pane.scrollTo({ top, behavior: 'instant' });
      else window.scrollTo({ top, behavior: 'instant' });
    }
    restoring = false;
    pendingRestoration = null;
    if (target) setActiveAnchor(target.id, true);
    persistCurrent();
    updateScrollNavState?.();
  }

  function cancelDelayedRestore() {
    if (!restoring) return;
    ++restoreGeneration;
    pendingRestoration = null;
    restoring = false;
  }

  function syncSidebarState(returnFocus = false) {
    const mobile = window.innerWidth <= 840;
    const sidebar = container.querySelector('#reading-sidebar');
    const trigger = container.querySelector('#btn-toggle-sidebar');
    const visible = mobile ? mobileSidebarOpen : !sidebarCollapsed;
    if (!visible && (returnFocus || sidebar?.contains(document.activeElement))) trigger?.focus({ preventScroll: true });
    if (sidebar) {
      sidebar.inert = !visible;
      if (visible) sidebar.removeAttribute('aria-hidden');
      else sidebar.setAttribute('aria-hidden', 'true');
    }
    trigger?.setAttribute('aria-expanded', String(visible));
    const drawerOpen = mobile && mobileSidebarOpen;
    container.querySelector('#reading-layout')?.classList.toggle('mobile-sidebar-open', drawerOpen);
    document.body?.classList.toggle('reading-mobile-sidebar-lock', drawerOpen);
  }

  function closeMobileSidebar(returnFocus = false) {
    mobileSidebarOpen = false;
    syncSidebarState(returnFocus);
  }

  function getDomainInfoElements() {
    const anchor = container.querySelector('.reading-domain-info-anchor');
    const button = anchor?.querySelector('#btn-domain-info');
    const popover = anchor?.querySelector('.reading-domain-info-popover');
    return { anchor, button, popover };
  }

  function isDomainInfoOpen() {
    const { popover } = getDomainInfoElements();
    return Boolean(popover && !popover.hidden);
  }

  function positionDomainInfoPopover() {
    const { popover } = getDomainInfoElements();
    if (!popover || popover.hidden) return;
    popover.style.setProperty('--popover-shift-x', '0px');
    popover.style.maxHeight = '';
    const rect = popover.getBoundingClientRect();
    const margin = 12;
    let shiftX = 0;
    if (rect.left < margin) {
      shiftX = margin - rect.left;
    } else if (rect.right > window.innerWidth - margin) {
      shiftX = (window.innerWidth - margin) - rect.right;
    }
    if (shiftX !== 0) {
      popover.style.setProperty('--popover-shift-x', `${Math.round(shiftX)}px`);
    }
    const availableHeight = Math.floor(window.innerHeight - rect.top - 16);
    if (availableHeight >= 140) {
      popover.style.maxHeight = `${Math.min(440, availableHeight)}px`;
    } else {
      popover.style.maxHeight = 'min(60vh, 420px)';
    }
  }

  function closeDomainInfoPopover(returnFocus = false) {
    const { button, popover } = getDomainInfoElements();
    if (!popover || popover.hidden) return;
    popover.hidden = true;
    popover.style.setProperty('--popover-shift-x', '0px');
    popover.style.maxHeight = '';
    button?.setAttribute('aria-expanded', 'false');
    if (returnFocus) button?.focus({ preventScroll: true });
  }

  function toggleDomainInfoPopover() {
    const { button, popover } = getDomainInfoElements();
    if (!button || !popover) return;
    if (!popover.hidden) {
      closeDomainInfoPopover(false);
      return;
    }
    popover.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    positionDomainInfoPopover();
  }

  function disposeReader() {
    if (disposed) return;
    if (isMounted()) persistCurrent(false);
    else if (!restoring && lastSnapshot) saveReadingLocation(lastSnapshot);
    disposed = true;
    document.body?.classList.remove('reading-mobile-sidebar-lock');
    ++restoreGeneration;
    clearTimeout(scrollDebounceTimer);
    scrollNavCleanup?.();
    listeners.abort();
    removalObserver?.disconnect();
    history.scrollRestoration = previousScrollRestoration;
    if (disposeActiveReader === disposeReader) disposeActiveReader = null;
  }
  disposeActiveReader = disposeReader;

  function getActiveDomain() {
    return READING_DOMAINS.find(d => d.id === selectedDomainId) || READING_DOMAINS[0];
  }

  function renderSidebarNavHtml() {
    return READING_DOMAINS.map(domain => {
      const isActive = domain.id === selectedDomainId;
      const isExpanded = expandedDomainSet.has(domain.id);
      const objectives = domain.objectives || [];

      return `
        <div class="reading-nav-group ${isActive ? 'active' : ''} ${isExpanded ? 'expanded' : ''}" data-domain-id="${domain.id}">
          <div class="reading-nav-domain-row ${isActive ? 'active' : ''}">
            <button type="button" class="reading-chevron-btn ${isExpanded ? 'expanded' : ''}" data-toggle-domain="${domain.id}" aria-label="${isExpanded ? 'Collapse' : 'Expand'} ${escapeHtml(domain.title)}" aria-expanded="${isExpanded}">
              <svg class="reading-chevron-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
            <button type="button" class="reading-domain-btn ${isActive ? 'active' : ''}" data-select-domain="${domain.id}" aria-label="Select ${escapeHtml(domain.title)}">
              <span class="reading-domain-label">Domain ${domain.id}</span>
              <span class="reading-domain-title">${escapeHtml(domain.shortTitle)}</span>
            </button>
          </div>
          <div class="reading-nav-sub-tree ${isExpanded ? 'expanded' : ''}" ${isExpanded ? '' : 'hidden'}>
            <ul class="reading-nav-objectives">
              ${objectives.map(obj => {
                const hasTopics = obj.topics && obj.topics.length > 0;
                const isObjExpanded = expandedObjSet.has(obj.id);
                return `
                  <li class="reading-nav-objective-item ${isObjExpanded ? 'expanded' : ''}" data-objective-id="${escapeHtml(obj.id)}">
                    <div class="reading-nav-objective-row">
                      ${hasTopics ? `
                        <button type="button" class="reading-obj-chevron-btn ${isObjExpanded ? 'expanded' : ''}" data-toggle-obj="${escapeHtml(obj.id)}" aria-label="${isObjExpanded ? 'Collapse' : 'Expand'} topics for ${escapeHtml(obj.id)}" aria-expanded="${isObjExpanded}">
                          <svg class="reading-chevron-svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <polyline points="9 18 15 12 9 6"></polyline>
                          </svg>
                        </button>
                      ` : `
                        <span class="reading-obj-bullet"></span>
                      `}
                      ${domain.published && hasTopics ? `
                        <a href="#${escapeHtml(objectiveAnchor(obj))}" class="reading-nav-objective-link" data-scroll-to="${escapeHtml(objectiveAnchor(obj))}">
                          <span class="reading-nav-objective-title">${escapeHtml(obj.title)}</span>
                        </a>
                      ` : `
                        <span class="reading-nav-objective-title reading-nav-objective-static">${escapeHtml(obj.title)}</span>
                      `}
                    </div>
                    ${hasTopics ? `
                      <ul class="reading-nav-topics ${isObjExpanded ? 'expanded' : ''}" ${isObjExpanded ? '' : 'hidden'}>
                        ${obj.topics.map(t => `
                          <li class="reading-nav-topic-item">
                            <a href="#${escapeHtml(t.id)}" class="reading-nav-topic-link" data-scroll-to="${escapeHtml(t.id)}">${escapeHtml(t.title)}</a>
                          </li>
                        `).join('')}
                      </ul>
                    ` : ''}
                  </li>
                `;
              }).join('')}
              ${domain.review ? `
                <li class="reading-nav-objective-item reading-nav-review-item">
                  <div class="reading-nav-objective-row">
                    <span class="reading-obj-bullet"></span>
                    ${domain.published ? `
                      <a href="#${escapeHtml(domain.review.anchorId || domain.review.id)}" class="reading-nav-objective-link reading-nav-review-link" data-scroll-to="${escapeHtml(domain.review.anchorId || domain.review.id)}">
                        <span class="reading-nav-objective-title">${escapeHtml(domain.review.title)}</span>
                      </a>
                    ` : `
                      <span class="reading-nav-objective-title reading-nav-objective-static">${escapeHtml(domain.review.title)}</span>
                    `}
                  </div>
                </li>
              ` : ''}
            </ul>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderDomainHeader(domain, leadHtml = '', { isLoading = false } = {}) {
    const popoverId = `reading-domain-info-popover-${domain.id}`;
    const introContent = leadHtml
      ? `<p class="reading-domain-info-desc" lang="th">${leadHtml}</p>`
      : isLoading
        ? `<p class="reading-domain-info-desc reading-domain-info-loading" lang="en">Loading domain overview...</p>`
        : '';
    return `
      <header class="reading-article-header reading-edit-header">
        <div class="reading-domain-header-row">
          <h1 class="reading-article-title">${escapeHtml(domain.title)}</h1>
          <div class="reading-domain-info-anchor">
            <button
              type="button"
              class="reading-domain-info-btn"
              id="btn-domain-info"
              aria-label="Domain Information"
              title="Domain Information"
              aria-haspopup="dialog"
              aria-expanded="false"
              aria-controls="${popoverId}"
            >
              <svg class="reading-domain-info-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
            </button>
            <div
              class="reading-domain-info-popover"
              id="${popoverId}"
              role="dialog"
              aria-label="Domain Information"
              hidden
            >
              <div class="reading-domain-info-meta" lang="en">
                <span>${escapeHtml(CERTIFICATION_VERSION)}</span>
                <span class="reading-domain-info-sep" aria-hidden="true">·</span>
                <span>Domain ${domain.id}</span>
                <span class="reading-domain-info-sep" aria-hidden="true">·</span>
                <span>Exam Weight ${escapeHtml(domain.weight)}</span>
              </div>
              <div class="reading-domain-info-title" lang="en">${escapeHtml(domain.title)}</div>
              ${introContent}
            </div>
          </div>
        </div>
      </header>
    `;
  }

  function renderArticleContent(domain) {
    if (domain.published) {
      const cached = getDomainReadingCached(domain.id);
      if (cached) {
        const leadHtml = extractDomainLeadHtml(cached.renderedHtml);
        return `
          <article class="reading-article reading-edit-article" data-domain-id="${domain.id}">
            ${renderDomainHeader(domain, leadHtml)}
            <div class="reading-body reading-article-markdown reading-edit-content">
              ${renderObjectiveHtml(domain, cached.renderedHtml)}
            </div>
          </article>
        `;
      }
      return `
        <article class="reading-article reading-edit-article" data-domain-id="${domain.id}">
          ${renderDomainHeader(domain, '', { isLoading: true })}
          <div class="reading-body reading-article-markdown reading-edit-content">
            <div class="reading-unpublished-note">
              <p class="reading-unpublished-text">Loading Domain ${domain.id} reading notes...</p>
            </div>
          </div>
        </article>
      `;
    }

    // Unpublished Domains
    return `
      <article class="reading-article reading-edit-article" data-domain-id="${domain.id}">
        ${renderDomainHeader(domain)}

        <div class="reading-body">
          <div class="reading-unpublished-note">
            <p class="reading-unpublished-text">Reading content coming soon.</p>
          </div>
        </div>
      </article>
    `;
  }

  function showArticleLoadError(domain, error) {
    if (!isMounted() || selectedDomainId !== domain.id) return;
    const body = container.querySelector('.reading-edit-content');
    if (body) {
      body.innerHTML = '<p role="alert">โหลดบทอ่านไม่ได้ กรุณาเลือก Domain ใหม่หรือรีเฟรชหน้าเพื่อลองอีกครั้ง</p>';
    }
    console.error(`Failed to load Edit Domain ${domain.id} notes:`, error);
  }

  function renderFullView() {
    beginRestore(initialLocation);
    const activeDomain = getActiveDomain();
    const articleHtml = renderArticleContent(activeDomain);

    container.innerHTML = `
      <div class="reading-screen">
        <header class="reading-top-bar">
          <div class="reading-top-left">
            <button type="button" class="btn btn-secondary btn-back-home" id="btn-reading-back">← Back to Exam Versions</button>
            <button type="button" class="btn btn-secondary btn-toggle-sidebar" id="btn-toggle-sidebar" aria-label="Toggle navigation sidebar" title="Toggle Sidebar" aria-controls="reading-sidebar" aria-expanded="false">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="9" y1="3" x2="9" y2="21"></line>
              </svg>
              <span class="btn-toggle-label">Sidebar</span>
            </button>
          </div>
          <div class="reading-top-center">
            <span class="reading-app-badge">ISC2 CC 2026 — Reading Note (Edit)</span>
          </div>
          <div class="reading-top-actions">
            ${renderThemeToggle('reading-theme-toggle')}
          </div>
        </header>

        <div class="reading-layout ${sidebarCollapsed ? 'sidebar-collapsed' : ''} ${mobileSidebarOpen ? 'mobile-sidebar-open' : ''}" id="reading-layout">
          <div class="reading-backdrop" id="reading-backdrop" aria-hidden="true"></div>

          <aside class="reading-sidebar" id="reading-sidebar" aria-label="Domain Navigation">
            <div class="reading-sidebar-header">
              <span class="reading-sidebar-title">Domains & Objectives</span>
              <button type="button" class="reading-sidebar-close-mobile" id="btn-sidebar-close-mobile" aria-label="Close navigation sidebar">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <nav class="reading-nav-domains" id="reading-nav-domains">
              ${renderSidebarNavHtml()}
            </nav>
          </aside>

          <main class="reading-content-pane" id="reading-content-pane" tabindex="-1">
            ${articleHtml}
          </main>
        </div>

        <button type="button" class="reading-scroll-nav is-hidden" id="btn-reading-scroll-nav" aria-label="Go to bottom" title="Go to bottom">
          <svg class="reading-scroll-nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <polyline points="19 12 12 19 5 12"></polyline>
          </svg>
        </button>
      </div>
    `;

    readerRoot = container.querySelector('.reading-screen');
    attachThemeToggle(container, 'reading-theme-toggle');
    bindEvents();
    syncSidebarState();
    setupScrollSpy();
    initScrollNavigation();

    if (activeDomain.published && !getDomainReadingCached(activeDomain.id)) {
      loadDomainReading(activeDomain.id).then(() => {
        if (isMounted() && selectedDomainId === activeDomain.id) {
          const pane = container.querySelector('#reading-content-pane');
          if (pane) {
            pane.innerHTML = renderArticleContent(activeDomain);
          }
          setupScrollSpy();
          if (updateScrollNavState) updateScrollNavState();
          restorePendingLocation();
        }
      }).catch(err => {
        showArticleLoadError(activeDomain, err);
      });
    } else {
      restorePendingLocation();
    }
  }

  function updateContentOnly(location) {
    beginRestore(location);
    const activeDomain = getActiveDomain();
    const pane = container.querySelector('#reading-content-pane');
    if (pane) {
      pane.innerHTML = renderArticleContent(activeDomain);
      pane.scrollTop = 0;
    }
    const nav = container.querySelector('#reading-nav-domains');
    if (nav) {
      nav.innerHTML = renderSidebarNavHtml();
      bindNavEvents();
    }
    setupScrollSpy();
    if (updateScrollNavState) updateScrollNavState();

    if (activeDomain.published && !getDomainReadingCached(activeDomain.id)) {
      loadDomainReading(activeDomain.id).then(() => {
        if (isMounted() && selectedDomainId === activeDomain.id) {
          const freshPane = container.querySelector('#reading-content-pane');
          if (freshPane) {
            freshPane.innerHTML = renderArticleContent(activeDomain);
          }
          setupScrollSpy();
          if (updateScrollNavState) updateScrollNavState();
          restorePendingLocation();
        }
      }).catch(err => {
        showArticleLoadError(activeDomain, err);
      });
    } else {
      restorePendingLocation();
    }
  }

  function applyReadingLanguageMetadata() {
    const article = container.querySelector('.reading-article');
    if (!article || !getActiveDomain().published) return;
    article.querySelector('.reading-article-markdown')?.setAttribute('lang', 'th');
    for (const element of article.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,dt,dd,figcaption,blockquote,em,.reading-diagram-tag')) {
      const text = element.textContent;
      if (/[A-Za-z]/.test(text) && !/[\u0e00-\u0e7f]/.test(text) && !element.closest('svg,.katex,code')) element.setAttribute('lang', 'en');
    }
  }

  function appendObjectiveNavigation() {
    const article = container.querySelector('.reading-edit-content');
    if (!article || article.querySelector('.reading-objective-nav')) return;
    const sections = [...article.querySelectorAll('.reading-objective-section[id]')];
    function renderLink(destination, direction) {
      if (!destination) return '';
      const previous = direction === 'previous';
      const label = previous ? 'Previous' : 'Next';
      const domainLabel = destination.domainId === selectedDomainId ? '' : ` Domain ${destination.domainId}`;
      return `
        <a href="${escapeHtml(readingRoute(destination.domainId, destination.anchorId))}" data-objective-nav="${direction}"${domainLabel ? ' data-cross-domain="true"' : ''}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="${previous ? '15 18 9 12 15 6' : '9 18 15 12 9 6'}"></polyline>
          </svg>
          <span class="reading-objective-nav-copy">
            <span class="reading-objective-nav-label">${label}${domainLabel}</span>
            <span class="reading-objective-nav-title">${escapeHtml(destination.title)}</span>
          </span>
        </a>`;
    }
    for (const [index, objective] of readingOrder.entries()) {
      if (objective.domainId !== selectedDomainId) continue;
      const sectionIndex = sections.findIndex(section => section.id === objective.anchorId);
      if (sectionIndex === -1) continue;
      const boundary = sections[sectionIndex + 1];
      const previous = readingOrder[index - 1];
      const next = readingOrder[index + 1];
      if (!previous && !next) continue;
      // Anchored sections mark the reading order even when rendered Markdown
      // places some of the objective's topics outside its section element.
      const navLabel = objective.isReview ? `${objective.title} navigation` : `Objective ${objective.id} navigation`;
      (boundary || article).insertAdjacentHTML(boundary ? 'beforebegin' : 'beforeend', `
        <nav class="reading-objective-nav" data-objective-footer="${escapeHtml(objective.anchorId)}" aria-label="${escapeHtml(navLabel)}" lang="en">
          ${renderLink(previous, 'previous')}${renderLink(next, 'next')}
        </nav>`);
    }
  }

  function mountInteractiveWidgets() {
    const content = container.querySelector('.reading-edit-content');
    if (!content) return;
    mountReadingReview(content, reviewAttempts);

    // 1. Recovery Metrics Simulator (Topic 2.2.6)
    const rtoHost = content.querySelector('[data-re-interactive="recovery-metrics-sim"]');
    if (rtoHost && !rtoHost.dataset.simMounted) {
      rtoHost.dataset.simMounted = 'true';
      rtoHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">INTERACTIVE SIMULATOR · E-COMMERCE SCENARIO</p>
            <h4 class="re-sim-title">ทดลองปรับเวลาจริงเทียบเกณฑ์ RPO, RTO และ MTD</h4>
          </div>
          <button type="button" class="re-sim-btn re-sim-reset" data-sim-reset>Reset Defaults</button>
        </div>
        <p class="re-sim-note">เกณฑ์เป้าหมายของตัวอย่าง: <strong>RPO ≤ 2.0 ชม.</strong> · <strong>RTO ≤ 4.0 ชม.</strong> · <strong>MTD ≤ 5.0 ชม.</strong> <em>(ใช้แบบจำลองอย่างง่ายที่สมมติว่าช่วงกู้ IT และ WRT ไม่ซ้อนทับกัน · ค่าจำลองเพื่อฝึกคิด ไม่กระทบความคืบหน้าหรือคะแนนสอบ)</em></p>
        <div class="re-sim-controls">
          <label class="re-sim-field">
            <span class="re-sim-label-row"><span>ช่วงข้อมูลสูญหายจริง (Actual Data Loss)</span><strong data-out="rpo-val">2.0 ชม.</strong></span>
            <input type="range" min="0.5" max="4" step="0.5" value="2.0" data-in="rpo" aria-label="Actual data-loss window in hours">
          </label>
          <label class="re-sim-field">
            <span class="re-sim-label-row"><span>เวลากู้คืนระบบ IT จริง (Actual IT Recovery)</span><strong data-out="rto-val">3.5 ชม.</strong></span>
            <input type="range" min="0.5" max="6" step="0.5" value="3.5" data-in="rto" aria-label="Actual IT recovery time in hours">
          </label>
          <label class="re-sim-field">
            <span class="re-sim-label-row"><span>เวลาฟื้นฟูงานธุรกิจจริง (Actual WRT)</span><strong data-out="wrt-val">0.5 ชม.</strong></span>
            <input type="range" min="0" max="2" step="0.5" value="0.5" data-in="wrt" aria-label="Actual work recovery time in hours">
          </label>
        </div>
        <div class="re-sim-results" aria-live="polite" data-sim-output></div>
      `;
      const inRpo = rtoHost.querySelector('[data-in="rpo"]');
      const inRto = rtoHost.querySelector('[data-in="rto"]');
      const inWrt = rtoHost.querySelector('[data-in="wrt"]');
      const outEl = rtoHost.querySelector('[data-sim-output]');
      const renderRto = () => {
        const rpo = parseFloat(inRpo.value);
        const rto = parseFloat(inRto.value);
        const wrt = parseFloat(inWrt.value);
        const total = +(rto + wrt).toFixed(1);
        const orders = Math.round(rpo * 1000).toLocaleString('en-US');
        rtoHost.querySelector('[data-out="rpo-val"]').textContent = `${rpo.toFixed(1)} ชม.`;
        rtoHost.querySelector('[data-out="rto-val"]').textContent = `${rto.toFixed(1)} ชม.`;
        rtoHost.querySelector('[data-out="wrt-val"]').textContent = `${wrt.toFixed(1)} ชม.`;
        const rpoOk = rpo <= 2.0;
        const rtoOk = rto <= 4.0;
        const mtdOk = total <= 5.0;
        const barMax = Math.max(6, total, 5);
        const rtoPctNum = Math.min(100, (rto / barMax) * 100);
        const wrtPctNum = Math.min(100 - rtoPctNum, (wrt / barMax) * 100);
        const rtoPct = rtoPctNum.toFixed(1);
        const wrtPct = wrtPctNum.toFixed(1);
        const mtdMark = ((5 / barMax) * 100).toFixed(1);
        outEl.innerHTML = `
          <div class="re-sim-bar-wrap" aria-hidden="true">
            <div class="re-sim-bar-track">
              <div class="re-sim-bar-seg is-rto" style="width:${rtoPct}%">${rtoPctNum >= 14 ? `IT ${rto.toFixed(1)}h` : ''}</div>
              <div class="re-sim-bar-seg is-wrt" style="width:${wrtPct}%">${wrtPctNum >= 14 ? `WRT ${wrt.toFixed(1)}h` : ''}</div>
              <div class="re-sim-bar-marker" style="left:${mtdMark}%" title="MTD 5.0h"></div>
            </div>
            <p class="re-sim-note" style="margin:6px 0 0">แถบน้ำเงิน: กู้ระบบ IT (${rto.toFixed(1)} ชม.) · แถบส้ม: WRT (${wrt.toFixed(1)} ชม.) · เส้นแดง: เพดาน MTD (5.0 ชม.)</p>
          </div>
          <div class="re-sim-verdict-grid">
            <div class="re-sim-verdict ${rpoOk ? 'is-pass' : 'is-fail'}">
              <span class="re-sim-verdict-tag">${rpoOk ? '✓ PASS · อยู่ในเกณฑ์ RPO' : '✕ EXCEEDS · เกินเกณฑ์ RPO'}</span>
              <span>ข้อมูลหาย ${rpo.toFixed(1)} ชม. (≈ ${orders} คำสั่งซื้อ) เทียบเป้า ≤ 2.0 ชม.</span>
            </div>
            <div class="re-sim-verdict ${rtoOk ? 'is-pass' : 'is-fail'}">
              <span class="re-sim-verdict-tag">${rtoOk ? '✓ PASS · อยู่ในเกณฑ์ RTO' : '✕ EXCEEDS · เกินเกณฑ์ RTO'}</span>
              <span>กู้ระบบ IT ${rto.toFixed(1)} ชม. เทียบเป้า ≤ 4.0 ชม.</span>
            </div>
            <div class="re-sim-verdict ${mtdOk ? 'is-pass' : 'is-fail'}">
              <span class="re-sim-verdict-tag">${mtdOk ? '✓ PASS · อยู่ภายใน MTD' : '✕ EXCEEDS · เกินเพดาน MTD'}</span>
              <span>หยุดชะงักรวม ${rto.toFixed(1)} + ${wrt.toFixed(1)} = <strong>${total.toFixed(1)} ชม.</strong> เทียบเพดาน ≤ 5.0 ชม.${rtoOk && !mtdOk ? ' (แม้ IT ผ่าน RTO แต่รวม WRT แล้วเกิน MTD!)' : ''}</span>
            </div>
          </div>
        `;
      };
      for (const el of [inRpo, inRto, inWrt]) listen(el, 'input', renderRto);
      listen(rtoHost.querySelector('[data-sim-reset]'), 'click', () => {
        inRpo.value = '2.0'; inRto.value = '3.5'; inWrt.value = '0.5';
        renderRto();
      });
      renderRto();
    }

    // 2. Backup Strategy Simulator (Topic 2.2.7A)
    const bkpHost = content.querySelector('[data-re-interactive="backup-strategy-sim"]');
    if (bkpHost && !bkpHost.dataset.simMounted) {
      bkpHost.dataset.simMounted = 'true';
      let strategy = 'incremental';
      let tueCorrupt = true;
      bkpHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">INTERACTIVE SIMULATOR · LOGISTICS RANSOMWARE CASE</p>
            <h4 class="re-sim-title">จำลองสายโซ่การกู้คืน (Restore Dependency Simulator)</h4>
          </div>
          <button type="button" class="re-sim-btn re-sim-reset" data-bkp-reset>Reset</button>
        </div>
        <p class="re-sim-note">เทียบความพึ่งพาตอนกู้คืนของทั้ง 3 กลยุทธ์ (Full · Differential · Incremental) เมื่อทุกคืนมีสถานะ <strong>Backup Completed</strong> แต่สื่อวันอังคารเกิด CRC Read Error ตอนลองกู้คืนจริง (<em>Backup ≠ Restore</em>)</p>
        <div class="re-sim-toolbar" role="group" aria-label="Backup strategy controls">
          <button type="button" class="re-sim-btn" data-bkp-mode="incremental" aria-pressed="true">Incremental Backup</button>
          <button type="button" class="re-sim-btn" data-bkp-mode="differential" aria-pressed="false">Differential Backup</button>
          <button type="button" class="re-sim-btn" data-bkp-mode="full" aria-pressed="false">Full Backup (Daily)</button>
          <button type="button" class="re-sim-btn re-sim-toggle" data-bkp-corrupt aria-pressed="true">Tuesday CRC Error: ON</button>
        </div>
        <div class="re-sim-results" aria-live="polite" data-bkp-output></div>
      `;
      const outEl = bkpHost.querySelector('[data-bkp-output]');
      const modeBtns = [...bkpHost.querySelectorAll('[data-bkp-mode]')];
      const corruptBtn = bkpHost.querySelector('[data-bkp-corrupt]');
      const renderBkp = () => {
        modeBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bkpMode === strategy)));
        corruptBtn.setAttribute('aria-pressed', String(tueCorrupt));
        corruptBtn.textContent = `Tuesday CRC Error: ${tueCorrupt ? 'ON' : 'OFF'}`;
        let nodes, setsText, latestDay, reason, statusCls;
        if (strategy === 'full') {
          nodes = [
            { day: 'Sun Full', role: 'NOT NEEDED', cls: 'is-skip' },
            { day: 'Mon Full', role: 'NOT NEEDED', cls: 'is-skip' },
            { day: 'Tue Full', role: tueCorrupt ? '✕ CORRUPTED · SKIPPED' : 'NOT NEEDED', cls: 'is-skip' },
            { day: 'Wed Full', role: '✓ REQUIRED (1/1)', cls: 'is-req' }
          ];
          setsText = '✓ ใช้เพียง 1 ชุดล่าสุด (Wed Full ชุดเดียว)';
          latestDay = 'วันพุธ (กู้คืนครบเมื่อชุด Wed Full สมบูรณ์ ไม่พึ่งชุดวันก่อนหน้า)';
          reason = 'Full Backup บันทึกข้อมูลทั้งหมดในทุกคืน จึงไม่ต้องพึ่งพาสายโซ่จากวันอังคาร (แลกด้วยเวลาและพื้นที่จัดเก็บต่อรอบสูงที่สุด — และยังต้องทดสอบ Restore ยืนยันความสมบูรณ์ของชุดวันพุธเสมอ)';
          statusCls = 'is-pass';
        } else if (strategy === 'incremental') {
          if (tueCorrupt) {
            nodes = [
              { day: 'Sun Full', role: '✓ REQUIRED', cls: 'is-req' },
              { day: 'Mon Incr', role: '✓ REQUIRED', cls: 'is-req' },
              { day: 'Tue Incr', role: '✕ CORRUPTED (BREAKS CHAIN)', cls: 'is-fail' },
              { day: 'Wed Incr', role: '⊘ UNRECOVERABLE', cls: 'is-blocked' }
            ];
            setsText = '✕ กู้ต่อได้เพียง 2 ชุด (Sun Full + Mon Incr) — สายโซ่ขาดที่วันอังคาร';
            latestDay = 'วันจันทร์ (ข้อมูลวันอังคารและพุธสูญหาย)';
            reason = 'แม้ Backup Job ทุกคืนจะขึ้นสถานะสำเร็จ แต่ Incremental ต้องกู้เรียงทุกชุดต่อเนื่องกัน เมื่อชุดวันอังคารเกิด CRC Read Error จึงไม่สามารถนำชุดวันพุธมาต่อได้ (Backup ≠ Restore)';
            statusCls = 'is-fail';
          } else {
            nodes = [
              { day: 'Sun Full', role: '✓ REQUIRED (1/4)', cls: 'is-req' },
              { day: 'Mon Incr', role: '✓ REQUIRED (2/4)', cls: 'is-req' },
              { day: 'Tue Incr', role: '✓ REQUIRED (3/4)', cls: 'is-req' },
              { day: 'Wed Incr', role: '✓ REQUIRED (4/4)', cls: 'is-req' }
            ];
            setsText = '✓ ต้องใช้ครบทั้ง 4 ชุดเรียงตามลำดับ (Sun → Mon → Tue → Wed)';
            latestDay = 'วันพุธ (กู้ครบตามรอบสำรองล่าสุดเมื่อทุกชุดอ่านได้สมบูรณ์)';
            reason = 'ทุกชุดย่อยเก็บเฉพาะส่วนต่างของวันนั้น จึงต้องใช้ทุกชุดตั้งแต่ Full วันอาทิตย์จนถึงวันพุธครบโดยห้ามขาดชุดใดเลย';
            statusCls = 'is-pass';
          }
        } else {
          nodes = [
            { day: 'Sun Full', role: '✓ REQUIRED (1/2)', cls: 'is-req' },
            { day: 'Mon Diff', role: 'NOT NEEDED', cls: 'is-skip' },
            { day: 'Tue Diff', role: tueCorrupt ? '✕ CORRUPTED · SKIPPED' : 'NOT NEEDED', cls: 'is-skip' },
            { day: 'Wed Diff', role: '✓ REQUIRED (2/2)', cls: 'is-req' }
          ];
          setsText = '✓ ใช้เพียง 2 ชุด (Sun Full + Wed Diff)';
          latestDay = 'วันพุธ (กู้ครบถึงวันพุธภายใต้สมมติฐานที่ Sun Full และ Wed Diff ยังสมบูรณ์)';
          reason = 'ชุด Differential วันพุธเก็บการเปลี่ยนแปลงสะสมทั้งหมดตั้งแต่วันอาทิตย์ไว้แล้ว จึงข้ามชุดวันจันทร์และอังคารได้ (แต่หาก Sun Full หรือ Wed Diff เสียเอง ก็จะกระทบการกู้คืนเช่นกัน)';
          statusCls = 'is-pass';
        }
        outEl.innerHTML = `
          <div class="re-sim-chain">${nodes.map(n => `<div class="re-sim-node ${n.cls}"><strong>${n.day}</strong><span>${n.role}</span></div>`).join('')}</div>
          <div class="re-sim-verdict ${statusCls}">
            <span class="re-sim-verdict-tag">${setsText}</span>
            <span><strong>จุดกู้คืนล่าสุด:</strong> ${latestDay}</span>
            <span>${reason}</span>
          </div>
        `;
      };
      modeBtns.forEach(b => listen(b, 'click', () => { strategy = b.dataset.bkpMode; renderBkp(); }));
      listen(corruptBtn, 'click', () => { tueCorrupt = !tueCorrupt; renderBkp(); });
      listen(bkpHost.querySelector('[data-bkp-reset]'), 'click', () => { strategy = 'incremental'; tueCorrupt = true; renderBkp(); });
      renderBkp();
    }

    // 3. Failover / Failback 3-State Visualization (Topic 2.2.7C)
    const foHost = content.querySelector('[data-re-interactive="failover-state-sim"]');
    if (foHost && !foHost.dataset.simMounted) {
      foHost.dataset.simMounted = 'true';
      let foState = 'normal';
      foHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">INTERACTIVE STATE DIAGRAM · ACTIVE–STANDBY</p>
            <h4 class="re-sim-title">จำลองสถานะการทำงาน: Normal → Failover → Failback</h4>
          </div>
        </div>
        <div class="re-sim-toolbar" role="group" aria-label="System state selector">
          <button type="button" class="re-sim-btn" data-fo-state="normal" aria-pressed="true">1. Normal Operations</button>
          <button type="button" class="re-sim-btn" data-fo-state="failover" aria-pressed="false">2. Failover (Primary Failed)</button>
          <button type="button" class="re-sim-btn" data-fo-state="failback" aria-pressed="false">3. Failback (Validated Return)</button>
        </div>
        <div class="re-sim-results" aria-live="polite" data-fo-output></div>
      `;
      const outEl = foHost.querySelector('[data-fo-output]');
      const btns = [...foHost.querySelectorAll('[data-fo-state]')];
      const STATES = {
        normal: {
          pStroke: 'var(--re-viz-green)', pStatus: 'ACTIVE · รับทราฟฟิกหลัก', pCls: 'is-pass',
          sStroke: 'var(--line)', sStatus: 'STANDBY · พร้อมรับช่วงต่อ',
          health: 'Health Monitor: Primary OK',
          pLine: 'var(--re-viz-green)', pDash: '', sLine: 'var(--line)', sDash: '4 4',
          pArrow: true, sArrow: false,
          syncLabel: 'Data Replication ↓', syncColor: 'var(--re-viz-blue)',
          title: '1. Normal Operations — ทำงานปกติที่ Primary',
          desc: 'ทราฟฟิกผู้ใช้ถูกส่งผ่าน Traffic Routing ไปยัง Primary System ส่วน Standby System อยู่ในสถานะพร้อมรับช่วงต่อและรับการซิงก์ข้อมูลตามสถาปัตยกรรมที่ออกแบบไว้'
        },
        failover: {
          pStroke: 'var(--re-viz-red)', pStatus: 'UNAVAILABLE · ระบบหลักขัดข้อง', pCls: 'is-warn',
          sStroke: 'var(--re-viz-blue)', sStatus: 'ACTIVE (FAILOVER) · รับทราฟฟิกแทน',
          health: 'Health Monitor: Primary Down',
          pLine: 'var(--re-viz-red)', pDash: '3 4', sLine: 'var(--re-viz-blue)', sDash: '',
          pArrow: false, sArrow: true,
          syncLabel: 'Primary Isolated / Repairing', syncColor: 'var(--re-viz-red)',
          title: '2. Failover — สลับทราฟฟิกไปยัง Standby System',
          desc: 'Health Monitoring ตรวจพบความล้มเหลวของ Primary จึงสลับเส้นทางทราฟฟิกไปยัง Standby System เพื่อให้บริการดำเนินต่อได้โดยลดช่วงหยุดชะงัก (ยังไม่ถือว่าปัญหาต้นเหตุถูกแก้เสร็จสิ้น)'
        },
        failback: {
          pStroke: 'var(--re-viz-green)', pStatus: 'REPAIRED, SYNCED & ACTIVE', pCls: 'is-pass',
          sStroke: 'var(--line)', sStatus: 'STANDBY · กลับสู่โหมดสำรอง',
          health: 'Health Monitor: Verified OK',
          pLine: 'var(--re-viz-green)', pDash: '', sLine: 'var(--line)', sDash: '4 4',
          pArrow: true, sArrow: false,
          syncLabel: 'Resynced & Validated ↑', syncColor: 'var(--re-viz-green)',
          title: '3. Failback — สลับกลับหลังซ่อม ตรวจสอบ และซิงก์ข้อมูลเรียบร้อย',
          desc: 'Failback จะเกิดขึ้นได้ก็ต่อเมื่อซ่อม Primary เสร็จสิ้น ทดสอบเสถียรภาพ และซิงก์ข้อมูลที่เกิดขึ้นระหว่างอยู่บน Standby กลับมาครบถ้วนแล้วเท่านั้น — ไม่ควรสลับกลับทันทีหลังเปลี่ยนฮาร์ดแวร์โดยไม่ตรวจสอบ'
        }
      };
      const renderFo = () => {
        btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.foState === foState)));
        const s = STATES[foState];
        outEl.innerHTML = `
          <svg id="d2-failover-arch" class="reading-diagram-svg" viewBox="0 0 720 250" role="img" aria-label="${escapeHtml(s.title)}">
            <rect x="14" y="76" width="110" height="88" rx="9" fill="var(--panel-2)" stroke="var(--line)" stroke-width="1.5"></rect>
            <g transform="translate(57, 86)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="3"></circle><path d="M3 18v-1a4.5 4.5 0 0 1 9 0v1"></path><circle cx="16.5" cy="8" r="2.2"></circle><path d="M16.5 13a3.5 3.5 0 0 1 3 3.5V18"></path></g>
            <text x="69" y="126" text-anchor="middle" font-size="14" style="font-weight:700" fill="var(--text)">Users</text>
            <text x="69" y="148" text-anchor="middle" font-size="12" style="font-weight:400" fill="var(--text-dim)">ผู้ใช้งาน</text>
            <line x1="124" y1="120" x2="162" y2="120" stroke="var(--re-viz-blue)" stroke-width="2.5"></line>
            <polygon points="174,120 162,114 162,126" fill="var(--re-viz-blue)"></polygon>
            <rect x="176" y="68" width="196" height="104" rx="10" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.8"></rect>
            <g transform="translate(190, 82)" fill="none" stroke="var(--re-viz-blue)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></g>
            <text x="284" y="99" text-anchor="middle" font-size="14.5" style="font-weight:700" fill="var(--re-viz-blue)">Traffic Routing</text>
            <text x="274" y="124" text-anchor="middle" font-size="12.5" style="font-weight:400" fill="var(--text)">DNS / Load Balancer</text>
            <text x="274" y="150" text-anchor="middle" font-size="12" style="font-weight:600" fill="var(--text-dim)">${escapeHtml(s.health)}</text>
            <line x1="372" y1="100" x2="438" y2="62" stroke="${s.pLine}" stroke-width="${s.pDash ? '1.8' : '2.8'}" ${s.pDash ? `stroke-dasharray="${s.pDash}"` : ''}></line>
            ${s.pArrow ? `<polygon points="448,56 434,58 441,68" fill="${s.pLine}"></polygon>` : `<text x="412" y="72" text-anchor="middle" font-size="13" style="font-weight:700" fill="var(--re-viz-red)">✕</text>`}
            <line x1="372" y1="140" x2="438" y2="178" stroke="${s.sLine}" stroke-width="${s.sDash ? '1.8' : '2.8'}" ${s.sDash ? `stroke-dasharray="${s.sDash}"` : ''}></line>
            ${s.sArrow ? `<polygon points="448,184 441,172 434,182" fill="${s.sLine}"></polygon>` : ''}
            <rect x="450" y="16" width="256" height="82" rx="10" fill="var(--panel-2)" stroke="${s.pStroke}" stroke-width="2"></rect>
            <g transform="translate(466, 28)" fill="none" stroke="${s.pStroke}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="16" height="6" rx="1.5"></rect><rect x="2" y="12" width="16" height="6" rx="1.5"></rect><circle cx="6" cy="6" r="0.8" fill="${s.pStroke}"></circle><circle cx="6" cy="15" r="0.8" fill="${s.pStroke}"></circle></g>
            <text x="588" y="45" text-anchor="middle" font-size="15" style="font-weight:700" fill="var(--text)">Primary System</text>
            <text x="578" y="74" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="${s.pStroke}">${escapeHtml(s.pStatus)}</text>
            <line x1="578" y1="98" x2="578" y2="146" stroke="${s.syncColor}" stroke-width="1.8" stroke-dasharray="4 3"></line>
            <rect x="482" y="110" width="192" height="24" rx="12" fill="var(--panel)" stroke="${s.syncColor}" stroke-width="1.2"></rect>
            <text x="578" y="126" text-anchor="middle" font-size="12" style="font-weight:600" fill="${s.syncColor}">${escapeHtml(s.syncLabel)}</text>
            <rect x="450" y="148" width="256" height="82" rx="10" fill="var(--panel-2)" stroke="${s.sStroke}" stroke-width="2"></rect>
            <g transform="translate(466, 160)" fill="none" stroke="${s.sStroke === 'var(--line)' ? 'var(--text-dim)' : s.sStroke}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="16" height="6" rx="1.5"></rect><rect x="2" y="12" width="16" height="6" rx="1.5"></rect><circle cx="6" cy="6" r="0.8" fill="${s.sStroke === 'var(--line)' ? 'var(--text-dim)' : s.sStroke}"></circle><circle cx="6" cy="15" r="0.8" fill="${s.sStroke === 'var(--line)' ? 'var(--text-dim)' : s.sStroke}"></circle></g>
            <text x="588" y="177" text-anchor="middle" font-size="15" style="font-weight:700" fill="var(--text)">Standby System</text>
            <text x="578" y="206" text-anchor="middle" font-size="12.5" style="font-weight:700" fill="${s.sStroke === 'var(--line)' ? 'var(--text-dim)' : s.sStroke}">${escapeHtml(s.sStatus)}</text>
          </svg>
          ${foState === 'failback' ? '<div class="re-sim-checklist" aria-label="Pre-failback readiness checks"><span>✓ 1. Primary Repaired</span><span>✓ 2. Data Resynced (Standby → Primary)</span><span>✓ 3. Stability &amp; Integrity Validated</span></div>' : ''}
          <div class="re-sim-verdict ${s.pCls}">
            <span class="re-sim-verdict-tag">${foState === 'failover' ? '⚠ ' : '✓ '}${escapeHtml(s.title)}</span>
            <span>${escapeHtml(s.desc)}</span>
          </div>
        `;
      };
      btns.forEach(b => listen(b, 'click', () => { foState = b.dataset.foState; renderFo(); }));
      renderFo();
    }

    // 4. Awareness / Training / Education Classification Exercise (Topic 2.3.3)
    const ateHost = content.querySelector('[data-re-interactive="ate-classifier-sim"]');
    if (ateHost && !ateHost.dataset.simMounted) {
      ateHost.dataset.simMounted = 'true';
      const ITEMS = [
        {
          id: 's1',
          prompt: '1. Employees learn how to recognize and report suspicious emails.',
          answer: 'awareness',
          explain: 'Security Awareness — มุ่งเน้นให้พนักงานทั่วไป "รับรู้และสังเกตเห็น" ภัยคุกคามในงานประจำวัน (เช่น อีเมลฟิชชิง) และรู้ช่องทางแจ้งเหตุ ไม่ใช่การฝึกทักษะเทคนิคเฉพาะตำแหน่ง'
        },
        {
          id: 's2',
          prompt: '2. Network administrators practice configuring firewall access rules.',
          answer: 'training',
          explain: 'Security Training — เป็นการฝึกปฏิบัติเพื่อสร้าง "ทักษะเชิงปฏิบัติเฉพาะทาง" (Hands-on, role-specific skills) ให้ผู้ดูแลเครือข่ายทำงานตามบทบาทหน้าที่ได้อย่างถูกต้อง'
        },
        {
          id: 's3',
          prompt: '3. A security professional studies security architecture and governance principles.',
          answer: 'education',
          explain: 'Security Education — มุ่งเน้นความเข้าใจเชิงทฤษฎี เหตุผลเบื้องหลัง (Why) สถาปัตยกรรมความปลอดภัย และหลักการกำกับดูแลเชิงกลยุทธ์ในระดับวิชาชีพ'
        }
      ];
      const LABELS = { awareness: 'Awareness', training: 'Training', education: 'Education' };
      const picks = { s1: null, s2: null, s3: null };
      ateHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">ILLUSTRATIVE CLASSIFICATION EXERCISE · NOT AN OFFICIAL ISC2 EXAM QUESTION</p>
            <h4 class="re-sim-title">ฝึกจำแนก: Awareness vs. Training vs. Education</h4>
          </div>
          <button type="button" class="re-sim-btn re-sim-reset" data-ate-reset>Reset</button>
        </div>
        <p class="re-sim-note">อ่านสถานการณ์ภาษาอังกฤษด้านล่างแล้วเลือกกลุ่มที่ตรงที่สุด (รองรับคีย์บอร์ด Tab + Enter/Space · แบบฝึกสมมติเพื่อทบทวนความเข้าใจ ไม่ใช่ข้อสอบจริงของ ISC2)</p>
        <div data-ate-list>
          ${ITEMS.map(item => `
            <div class="re-sim-scenario-card" data-ate-card="${item.id}">
              <p class="re-sim-scenario-prompt" lang="en">${escapeHtml(item.prompt)}</p>
              <div class="re-sim-toolbar" role="group" aria-label="Classify scenario ${escapeHtml(item.id)}" style="margin-bottom:8px">
                ${['awareness', 'training', 'education'].map(opt => `<button type="button" class="re-sim-btn" data-ate-item="${item.id}" data-ate-val="${opt}" aria-pressed="false">${LABELS[opt]}</button>`).join('')}
              </div>
              <div data-ate-feedback="${item.id}" aria-live="polite"></div>
            </div>
          `).join('')}
        </div>
        <div class="re-sim-results" aria-live="polite" data-ate-summary></div>
      `;
      const summaryEl = ateHost.querySelector('[data-ate-summary]');
      const renderAte = () => {
        for (const item of ITEMS) {
          const picked = picks[item.id];
          const isRight = picked === item.answer;
          ateHost.querySelectorAll(`[data-ate-item="${item.id}"]`).forEach(btn => {
            const opt = btn.dataset.ateVal;
            const pressed = picked === opt;
            btn.setAttribute('aria-pressed', String(pressed));
            btn.classList.toggle('is-correct-choice', pressed && opt === item.answer);
            btn.classList.toggle('is-wrong-choice', pressed && opt !== item.answer);
          });
          const fb = ateHost.querySelector(`[data-ate-feedback="${item.id}"]`);
          if (fb) {
            fb.innerHTML = picked ? `
              <div class="re-sim-verdict ${isRight ? 'is-pass' : 'is-fail'}">
                <span class="re-sim-verdict-tag">${isRight ? '✓ ถูกต้อง' : `✕ ยังไม่ตรง — คำตอบที่เหมาะสมคือ ${LABELS[item.answer]}`}</span>
                <span>${escapeHtml(item.explain)}</span>
              </div>
            ` : '';
          }
        }
        const answered = ITEMS.filter(i => picks[i.id] !== null).length;
        const correct = ITEMS.filter(i => picks[i.id] === i.answer).length;
        summaryEl.innerHTML = answered === 0
          ? `<p class="re-sim-note" style="margin:4px 0 0">เลือกคำตอบในแต่ละสถานการณ์เพื่อตรวจคำอธิบาย (ตอบแล้ว 0 / 3 ข้อ)</p>`
          : `<div class="re-sim-verdict ${correct === ITEMS.length ? 'is-pass' : 'is-warn'}">
              <span class="re-sim-verdict-tag">${correct === ITEMS.length ? '✓ ครบถ้วน 3 / 3 ข้อ' : `ตอบแล้ว ${answered} / 3 ข้อ (ตรง ${correct} ข้อ)`}</span>
              <span>จำแนกด้วยจุดเน้นหลัก: <strong>Awareness</strong> = Recognize · <strong>Training</strong> = Perform · <strong>Education</strong> = Understand Why (ทั้งสามระดับเสริมกัน ไม่ใช่ลำดับขั้นบังคับ)</span>
            </div>`;
      };
      listen(ateHost, 'click', e => {
        const btn = e.target.closest('[data-ate-item]');
        if (btn && ateHost.contains(btn)) {
          picks[btn.dataset.ateItem] = btn.dataset.ateVal;
          renderAte();
          return;
        }
        if (e.target.closest('[data-ate-reset]')) {
          picks.s1 = null; picks.s2 = null; picks.s3 = null;
          renderAte();
        }
      });
      renderAte();
    }

    // 5. BEC Red Flag Investigation Exercise (Topic 2.3.5)
    const rfHost = content.querySelector('[data-re-interactive="bec-redflags-sim"]');
    if (rfHost && !rfHost.dataset.simMounted) {
      rfHost.dataset.simMounted = 'true';
      const FLAGS = [
        {
          id: 'urgency',
          label: 'Unusual Urgency (เร่งด่วนผิดปกติท้ายวันศุกร์)',
          detail: 'ส่งคำสั่งเวลา 16:30 น. วันศุกร์สิ้นเดือน และขีดเส้นตายก่อน 17:00 น. เพื่อบีบให้ไม่มีเวลาตรวจสอบตามปกติ'
        },
        {
          id: 'authority',
          label: 'Unverified Authority (อ้างตำแหน่ง CFO โดยไม่ผ่านการยืนยัน)',
          detail: 'สวมรอยผู้บริหารระดับสูงที่กำลังเดินทาง (ได้ข้อมูลจาก OSINT) เพื่อใช้ความเกรงใจและอำนาจกดดันผู้ปฏิบัติงาน'
        },
        {
          id: 'domain',
          label: 'Lookalike Sender Domain (โดเมนปลอมแบบ Typosquatting)',
          detail: 'อีเมลส่งจาก acrne-import.example (ตัว r+n คล้ายตัว m) แทนโดเมนทางการ acme-import.example ซึ่งเป็นจุดตรวจสอบสำคัญของ BEC'
        },
        {
          id: 'account',
          label: 'Changed Payment Account (เปลี่ยนเลขบัญชีปลายทางใหม่)',
          detail: 'คำสั่งขอเปลี่ยนบัญชีรับชำระเงินกะทันหันเป็นสัญญาณเสี่ยงสูงที่ต้องตรวจสอบผ่านช่องทางทางการก่อนเสมอ'
        },
        {
          id: 'bypass',
          label: 'Requested Approval Bypass (เร่งให้ข้ามขั้นตอนอนุมัติปกติ)',
          detail: 'ความพยายามเร่งโอนทันทีเพื่อหลีกเลี่ยง Dual Authorization หรือการตรวจทานเอกสารเป็นรูปแบบคลาสสิกของ BEC'
        }
      ];
      const found = new Set();
      rfHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">DEFENSIVE RECOGNITION EXERCISE · FICTIONAL BEC CASE</p>
            <h4 class="re-sim-title">ตรวจจับสัญญาณเตือนภัย (Red Flags) จากกรณี "นิรันดร์"</h4>
          </div>
          <button type="button" class="re-sim-btn re-sim-reset" data-rf-reset>Reset</button>
        </div>
        <p class="re-sim-note">คลิกเลือกสัญญาณผิดปกติแต่ละข้อที่ปรากฏในอีเมลสมมติข้างต้นเพื่ออ่านเหตุผลเชิงป้องกัน <em>(หมายเหตุ: สัญญาณเตือนภัยหนึ่งข้อเป็นเหตุให้หยุดตรวจสอบ ยังไม่ใช่ข้อพิสูจน์เด็ดขาดว่าเป็นการทุจริตโดยลำพัง)</em></p>
        <div class="re-sim-chip-grid" role="group" aria-label="BEC red flag indicators" data-rf-chips>
          ${FLAGS.map(f => `<button type="button" class="re-sim-btn" data-rf-id="${f.id}" aria-pressed="false">${escapeHtml(f.label)}</button>`).join('')}
        </div>
        <div class="re-sim-results" aria-live="polite" data-rf-output></div>
      `;
      const outEl = rfHost.querySelector('[data-rf-output]');
      const rfBtns = [...rfHost.querySelectorAll('[data-rf-id]')];
      const renderRf = () => {
        for (const btn of rfBtns) {
          const flag = FLAGS.find(f => f.id === btn.dataset.rfId);
          const active = found.has(flag.id);
          btn.setAttribute('aria-pressed', String(active));
          btn.classList.toggle('is-correct-choice', active);
          btn.textContent = `${active ? '✓ ' : ''}${flag.label}`;
        }
        if (found.size === 0) {
          outEl.innerHTML = `<p class="re-sim-note" style="margin:0">เลือกสัญญาณเตือนภัยด้านบนเพื่อดูคำวิเคราะห์ (ตรวจพบแล้ว 0 / 5 รายการ)</p>`;
        } else {
          const itemsHtml = FLAGS.filter(f => found.has(f.id)).map(f => `
            <div class="re-sim-verdict is-warn">
              <span class="re-sim-verdict-tag">⚠ ${escapeHtml(f.label)}</span>
              <span>${escapeHtml(f.detail)}</span>
            </div>
          `).join('');
          const allDone = found.size === FLAGS.length;
          outEl.innerHTML = `
            <div class="re-sim-verdict-grid">${itemsHtml}</div>
            <div class="re-sim-verdict ${allDone ? 'is-pass' : 'is-warn'}" style="margin-top:10px">
              <span class="re-sim-verdict-tag">${allDone ? '✓ ตรวจพบครบทั้ง 5 สัญญาณเตือนภัย' : `ตรวจพบแล้ว ${found.size} / 5 สัญญาณ`}</span>
              <span>เมื่อสัญญาณเตือนหลายข้อเกิดร่วมกัน (เช่น เร่งด่วน + เปลี่ยนบัญชี + โดเมนสะกดคล้าย) ให้ระงับธุรกรรมชั่วคราวและตรวจสอบผ่านช่องทางอิสระที่เชื่อถือได้ทันที</span>
            </div>
          `;
        }
      };
      listen(rfHost, 'click', e => {
        const btn = e.target.closest('[data-rf-id]');
        if (btn && rfHost.contains(btn)) {
          const id = btn.dataset.rfId;
          if (found.has(id)) found.delete(id);
          else found.add(id);
          renderRf();
          return;
        }
        if (e.target.closest('[data-rf-reset]')) {
          found.clear();
          renderRf();
        }
      });
      renderRf();
    }

    // 6. BEC Defensive Decision Exercise (Topic 2.3.5)
    const decHost = content.querySelector('[data-re-interactive="bec-decision-sim"]');
    if (decHost && !decHost.dataset.simMounted) {
      decHost.dataset.simMounted = 'true';
      const CHOICES = [
        {
          id: 'a',
          label: 'A. โอนเงิน 1.5 ล้านบาททันที เพราะได้ยินเสียงเหมือน CFO โทรมาสั่งเองแล้ว',
          correct: false,
          explain: 'ไม่ปลอดภัย — เทคโนโลยี AI Voice Cloning สามารถเลียนแบบน้ำเสียงที่คุ้นเคยได้อย่างสมจริง น้ำเสียงที่คุ้นเคยจึงไม่ใช่หลักฐานพิสูจน์ตัวตนที่เชื่อถือได้'
        },
        {
          id: 'b',
          label: 'B. โทรกลับหมายเลขโทรศัพท์ที่แนบมาในท้ายอีเมลฉบับนั้นเพื่อสอบถามยืนยัน',
          correct: false,
          explain: 'ไม่ปลอดภัย — ช่องทางติดต่อที่ผู้ส่งที่น่าสงสัยระบุมาเองอาจเชื่อมกลับไปยังผู้โจมตี (ไม่ใช่ Out-of-Band Verification ที่เป็นอิสระ)'
        },
        {
          id: 'c',
          label: 'C. ชะลอการโอน ตรวจสอบแบบ Out-of-Band ผ่านเบอร์ทางการ/เลขานุการ CFO ปฏิบัติตาม Dual Authorization และแจ้งทีม SOC',
          correct: true,
          explain: 'เหมาะสมที่สุด — หยุดแรงกดดันด้านเวลา ยืนยันตัวตนผ่านช่องทางอิสระที่องค์กรบันทึกไว้ล่วงหน้า บังคับใช้การอนุมัติสองคน (Dual Authorization) และรายงานเหตุผิดปกติให้ SOC ทันที'
        },
        {
          id: 'd',
          label: 'D. กด Reply กลับอีเมลฉบับเดิมเพื่อถามย้ำว่าเลขบัญชีใหม่ถูกต้องหรือไม่',
          correct: false,
          explain: 'ไม่ปลอดภัย — การตอบกลับอีเมลที่ใช้โดเมนปลอม (Typosquatting) จะส่งข้อความตรงไปหาผู้โจมตี ซึ่งพร้อมยืนยันซ้ำเพื่อให้เหยื่อโอนเงิน'
        }
      ];
      let pickedDec = null;
      decHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">DEFENSIVE DECISION CHECK · ILLUSTRATIVE SCENARIO</p>
            <h4 class="re-sim-title">หากคุณเป็น "นิรันดร์" หลังรับสายเสียงคล้าย CFO ควรตัดสินใจอย่างไร?</h4>
          </div>
          <button type="button" class="re-sim-btn re-sim-reset" data-dec-reset>Reset</button>
        </div>
        <div class="re-sim-choice-stack" role="group" aria-label="Defensive response options" data-dec-choices>
          ${CHOICES.map(c => `<button type="button" class="re-sim-btn re-sim-choice-btn" data-dec-id="${c.id}" aria-pressed="false">${escapeHtml(c.label)}</button>`).join('')}
        </div>
        <div class="re-sim-results" aria-live="polite" data-dec-output></div>
      `;
      const outEl = decHost.querySelector('[data-dec-output]');
      const decBtns = [...decHost.querySelectorAll('[data-dec-id]')];
      const renderDec = () => {
        for (const btn of decBtns) {
          const c = CHOICES.find(x => x.id === btn.dataset.decId);
          const active = pickedDec === c.id;
          btn.setAttribute('aria-pressed', String(active));
          btn.classList.toggle('is-correct-choice', active && c.correct);
          btn.classList.toggle('is-wrong-choice', active && !c.correct);
        }
        if (!pickedDec) {
          outEl.innerHTML = `<p class="re-sim-note" style="margin:0">เลือกแนวทางรับมือ 1 ข้อเพื่อดูคำอธิบายเชิงป้องกัน</p>`;
        } else {
          const chosen = CHOICES.find(c => c.id === pickedDec);
          outEl.innerHTML = `
            <div class="re-sim-verdict ${chosen.correct ? 'is-pass' : 'is-fail'}">
              <span class="re-sim-verdict-tag">${chosen.correct ? '✓ การตัดสินใจเชิงป้องกันที่เหมาะสม' : '✕ แนวทางนี้ยังเปิดช่องให้ถูกหลอกลวง'}</span>
              <span>${escapeHtml(chosen.explain)}</span>
            </div>
          `;
        }
      };
      listen(decHost, 'click', e => {
        const btn = e.target.closest('[data-dec-id]');
        if (btn && decHost.contains(btn)) {
          pickedDec = btn.dataset.decId;
          renderDec();
          return;
        }
        if (e.target.closest('[data-dec-reset]')) {
          pickedDec = null;
          renderDec();
        }
      });
      renderDec();
    }

    // 7. Authentication Factor Explorer (Topic 2.3.6)
    const mfaHost = content.querySelector('[data-re-interactive="mfa-factor-sim"]');
    if (mfaHost && !mfaHost.dataset.simMounted) {
      mfaHost.dataset.simMounted = 'true';
      const METHODS = [
        { id: 'password', label: 'Password', cat: 'know', catShort: 'Know' },
        { id: 'pin', label: 'PIN', cat: 'know', catShort: 'Know' },
        { id: 'seckey', label: 'Security Key', cat: 'have', catShort: 'Have' },
        { id: 'otp', label: 'OTP Device', cat: 'have', catShort: 'Have' },
        { id: 'fingerprint', label: 'Fingerprint', cat: 'are', catShort: 'Are' }
      ];
      const CAT_TH = {
        know: 'Something You Know (สิ่งที่คุณรู้)',
        have: 'Something You Have (สิ่งที่คุณมี)',
        are: 'Something You Are (สิ่งที่คุณเป็น)'
      };
      const selected = new Set(['password', 'pin']);
      mfaHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">INTERACTIVE FACTOR EXPLORER · ILLUSTRATIVE MFA PRINCIPLE</p>
            <h4 class="re-sim-title">ทดลองจับคู่ปัจจัยยืนยันตัวตน: นับ "จำนวนประเภทปัจจัย" ไม่ใช่จำนวนวิธี</h4>
          </div>
          <button type="button" class="re-sim-btn re-sim-reset" data-mfa-reset>Reset (Password + PIN)</button>
        </div>
        <p class="re-sim-note">เลือกวิธีการยืนยันตัวตนด้านล่างเพื่อดูว่าชุดที่เลือกครอบคลุมกี่หมวดปัจจัยที่แตกต่างกัน (ค่าเริ่มต้นคือ <strong>Password + PIN</strong> ซึ่งอยู่หมวดเดียวกันจึงยังไม่ใช่ MFA)</p>
        <div class="re-sim-chip-grid" role="group" aria-label="Authentication methods" data-mfa-chips>
          ${METHODS.map(m => `<button type="button" class="re-sim-btn" data-mfa-id="${m.id}" aria-pressed="${selected.has(m.id)}">${selected.has(m.id) ? '✓ ' : ''}${escapeHtml(m.label)} (${m.catShort})</button>`).join('')}
        </div>
        <div class="re-sim-results" aria-live="polite" data-mfa-output></div>
      `;
      const outEl = mfaHost.querySelector('[data-mfa-output]');
      const mfaBtns = [...mfaHost.querySelectorAll('[data-mfa-id]')];
      const renderMfa = () => {
        for (const btn of mfaBtns) {
          const m = METHODS.find(x => x.id === btn.dataset.mfaId);
          const active = selected.has(m.id);
          btn.setAttribute('aria-pressed', String(active));
          btn.textContent = `${active ? '✓ ' : ''}${m.label} (${m.catShort})`;
        }
        const chosenMethods = METHODS.filter(m => selected.has(m.id));
        const distinctCats = [...new Set(chosenMethods.map(m => m.cat))];
        const catCount = distinctCats.length;
        const methodCount = chosenMethods.length;
        let statusCls = 'is-warn';
        let verdictTag = '⚠ ยังไม่ได้เลือกวิธียืนยันตัวตน';
        let explain = 'กรุณาเลือกอย่างน้อย 1 วิธีด้านบนเพื่อประเมินจำนวนหมวดปัจจัย';
        if (catCount === 1) {
          statusCls = 'is-fail';
          verdictTag = `✕ NOT MFA — 1 หมวดปัจจัยที่แตกต่าง (${CAT_TH[distinctCats[0]]})`;
          explain = methodCount >= 2
            ? `แม้จะเลือก ${methodCount} วิธี (${chosenMethods.map(m => m.label).join(' + ')}) แต่ทั้งหมดอยู่ในหมวดเดียวกัน จึงยังเป็น Single-Factor Authentication (Multi-Instance) ไม่ใช่ MFA`
            : `เลือกเพียง 1 หมวดปัจจัย จึงเป็น Single-Factor Authentication (หมายเหตุ: Security Key หรือ Passkey เพียงอย่างเดียวหากไม่มีการยืนยันตัวตนเจ้าของอุปกรณ์ เช่น PIN/Biometric เพิ่มเติม ไม่ถือเป็น MFA โดยอัตโนมัติ)`;
        } else if (catCount >= 2) {
          statusCls = 'is-pass';
          verdictTag = `✓ ILLUSTRATES MFA (${catCount} หมวดปัจจัยที่แตกต่าง)`;
          explain = `ครอบคลุม ${distinctCats.map(c => CAT_TH[c]).join(' + ')} — สอดคล้องหลักการ MFA ภายใต้เงื่อนไขว่าระบบยืนยันตัวตนต้องตรวจสอบทุกปัจจัยเหล่านั้นจริงอย่างถูกต้อง`;
        }
        outEl.innerHTML = `
          <div class="re-sim-chain">
            ${['know', 'have', 'are'].map(cat => {
              const hits = chosenMethods.filter(m => m.cat === cat).map(m => m.label);
              const hasHit = hits.length > 0;
              return `<div class="re-sim-node ${hasHit ? 'is-req' : 'is-skip'}">
                <strong>${CAT_TH[cat]}</strong>
                <span>${hasHit ? `✓ เลือก: ${escapeHtml(hits.join(', '))}` : 'ยังไม่ได้เลือก'}</span>
              </div>`;
            }).join('')}
          </div>
          <div class="re-sim-verdict ${statusCls}">
            <span class="re-sim-verdict-tag">${verdictTag}</span>
            <span>${escapeHtml(explain)}</span>
          </div>
        `;
      };
      listen(mfaHost, 'click', e => {
        const btn = e.target.closest('[data-mfa-id]');
        if (btn && mfaHost.contains(btn)) {
          const id = btn.dataset.mfaId;
          if (selected.has(id)) selected.delete(id);
          else selected.add(id);
          renderMfa();
          return;
        }
        if (e.target.closest('[data-mfa-reset]')) {
          selected.clear(); selected.add('password'); selected.add('pin');
          renderMfa();
        }
      });
      renderMfa();
    }

    // 8. Origin-Bound Authentication Demonstration (Topic 2.3.6)
    const origHost = content.querySelector('[data-re-interactive="origin-bound-sim"]');
    if (origHost && !origHost.dataset.simMounted) {
      origHost.dataset.simMounted = 'true';
      let ctx = 'legit';
      origHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">EDUCATIONAL SIMULATION · FIDO2 / WEBAUTHN ORIGIN BINDING</p>
            <h4 class="re-sim-title">จำลองการผูกข้อมูลยืนยันตัวตนกับ Origin และ RP ID</h4>
          </div>
          <button type="button" class="re-sim-btn re-sim-reset" data-orig-reset>Reset</button>
        </div>
        <p class="re-sim-note">สมมติว่าผู้ใช้ลงทะเบียน Credential ไว้กับ <strong>RP ID: <code>example.com</code></strong> (Origin ที่ลงทะเบียน: <code>https://login.example.com</code>) — ลองสลับบริบทเว็บไซต์ด้านล่าง <em>(การจำลองเพื่อการศึกษาเท่านั้น ไม่มีการลงทะเบียนหรือส่งข้อมูลจริง)</em></p>
        <div class="re-sim-toolbar" role="group" aria-label="Relying party context selector">
          <button type="button" class="re-sim-btn" data-orig-ctx="legit" aria-pressed="true">1. Legitimate: https://login.example.com</button>
          <button type="button" class="re-sim-btn" data-orig-ctx="lookalike" aria-pressed="false">2. Different Service: https://login.example.net</button>
        </div>
        <div class="re-sim-results" aria-live="polite" data-orig-output></div>
      `;
      const outEl = origHost.querySelector('[data-orig-output]');
      const ctxBtns = [...origHost.querySelectorAll('[data-orig-ctx]')];
      const renderOrig = () => {
        ctxBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.origCtx === ctx)));
        const isLegit = ctx === 'legit';
        outEl.innerHTML = `
          <div class="re-sim-domain-bar ${isLegit ? 'is-safe' : 'is-blocked'}">
            ${isLegit
              ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--re-viz-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>'
              : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--re-viz-red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>'
            }
            <span>${isLegit ? 'MATCHED' : 'BLOCKED'} · Active Browser Origin: <strong>${isLegit ? 'https://login.example.com' : 'https://login.example.net'}</strong></span>
          </div>
          <div class="re-sim-chain">
            <div class="re-sim-node ${isLegit ? 'is-req' : 'is-fail'}">
              <strong>1. RP ID Scoping Check</strong>
              <span>${isLegit ? '✓ ตรงขอบเขต RP ID: example.com' : '✕ ไม่อยู่ในขอบเขต RP ID: example.com (โดเมนเป็น example.net)'}</span>
            </div>
            <div class="re-sim-node ${isLegit ? 'is-req' : 'is-fail'}">
              <strong>2. Browser Origin Validation</strong>
              <span>${isLegit ? '✓ Origin (https://login.example.com) ถูกฝังในข้อมูลที่ลงนาม' : '✕ Origin ไม่ตรงกับบริการจริงที่ลงทะเบียนไว้'}</span>
            </div>
            <div class="re-sim-node ${isLegit ? 'is-req' : 'is-blocked'}">
              <strong>3. Authenticator Decision</strong>
              <span>${isLegit ? '✓ ลงนาม Challenge ด้วย Private Key ภายในอุปกรณ์' : '⊘ ปฏิเสธการลงนาม — ไม่ปล่อยข้อมูลยืนยันตัวตน'}</span>
            </div>
          </div>
          <div class="re-sim-verdict ${isLegit ? 'is-pass' : 'is-fail'}">
            <span class="re-sim-verdict-tag">${isLegit ? '✓ AUTHENTICATION ALLOWED (MATCHED RELYING PARTY)' : '✕ BLOCKED BY ORIGIN / RP ID BINDING'}</span>
            <span>${isLegit
              ? 'เบราว์เซอร์และ Authenticator ตรวจสอบแล้วว่าเว็บไซต์อยู่ในขอบเขต RP ID (example.com) และ Origin ถูกต้อง จึงลงนาม Challenge ส่งกลับให้เซิร์ฟเวอร์ตรวจสอบด้วย Public Key (Private Key ไม่เคยออกจากอุปกรณ์)'
              : 'แม้หน้าตาเว็บไซต์ปลอมที่ login.example.net จะเหมือนของจริงเพียงใด แต่ RP ID (example.net ≠ example.com) และ Origin ไม่ตรงกัน Authenticator จึงไม่พบ Credential ที่ผูกไว้และไม่สร้างลายเซ็นให้ (ช่วยต้านทาน Credential Phishing ได้ดีกว่าการพิมพ์รหัสผ่านหรือ OTP)'
            }</span>
          </div>
          <p class="re-sim-note" style="margin:10px 0 0"><strong>ข้อแตกต่างเชิงเทคนิค:</strong> <em>RP ID Scoping</em> กำหนดขอบเขตโดเมนที่ Credential ใช้งานได้ (เช่น <code>example.com</code>) ส่วน <em>Origin Validation</em> ตรวจสอบความถูกต้องครบทั้ง scheme + host + port ที่เบราว์เซอร์ส่งเข้าไปลงนาม</p>
        `;
      };
      ctxBtns.forEach(b => listen(b, 'click', () => { ctx = b.dataset.origCtx; renderOrig(); }));
      listen(origHost.querySelector('[data-orig-reset]'), 'click', () => { ctx = 'legit'; renderOrig(); });
      renderOrig();
    }

    // 9. MTTD Interactive Calculator (Topic 2.4.3)
    const mttdHost = content.querySelector('[data-re-interactive="mttd-calc-sim"]');
    if (mttdHost && !mttdHost.dataset.simMounted) {
      mttdHost.dataset.simMounted = 'true';
      mttdHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">INTERACTIVE CALCULATOR · STRICT TARGET MTTD &lt; 60 MIN</p>
            <h4 class="re-sim-title">ทดลองคำนวณ MTTD จากเวลาตรวจพบของ 3 เหตุการณ์</h4>
          </div>
          <button type="button" class="re-sim-btn re-sim-reset" data-mttd-reset>Reset (10, 20, 30)</button>
        </div>
        <p class="re-sim-note">ปรับเวลาตรวจพบของแต่ละเหตุการณ์ (Individual Time to Detect) แล้วสังเกตค่าเฉลี่ยเทียบเป้าหมาย <strong>MTTD &lt; 60 นาที</strong> (ค่า <strong>60.0 นาทีพอดีถือว่าไม่ผ่าน</strong> เพราะเงื่อนไขคือน้อยกว่า 60 นาทีอย่างเคร่งครัด)</p>
        <div class="re-sim-controls">
          <label class="re-sim-field">
            <span class="re-sim-label-row"><span>INC-1101 (TTD)</span><strong data-out="d1">10 นาที</strong></span>
            <input type="range" min="5" max="120" step="5" value="10" data-in="d1" aria-label="Incident 1 detection time in minutes">
          </label>
          <label class="re-sim-field">
            <span class="re-sim-label-row"><span>INC-1102 (TTD)</span><strong data-out="d2">20 นาที</strong></span>
            <input type="range" min="5" max="120" step="5" value="20" data-in="d2" aria-label="Incident 2 detection time in minutes">
          </label>
          <label class="re-sim-field">
            <span class="re-sim-label-row"><span>INC-1103 (TTD)</span><strong data-out="d3">30 นาที</strong></span>
            <input type="range" min="5" max="120" step="5" value="30" data-in="d3" aria-label="Incident 3 detection time in minutes">
          </label>
        </div>
        <div class="re-sim-results" aria-live="polite" data-mttd-output></div>
      `;
      const in1 = mttdHost.querySelector('[data-in="d1"]');
      const in2 = mttdHost.querySelector('[data-in="d2"]');
      const in3 = mttdHost.querySelector('[data-in="d3"]');
      const outEl = mttdHost.querySelector('[data-mttd-output]');
      const renderMttd = () => {
        const d1 = Number(in1.value);
        const d2 = Number(in2.value);
        const d3 = Number(in3.value);
        const sum = d1 + d2 + d3;
        const mean = +(sum / 3).toFixed(1);
        const pass = mean < 60;
        const exact60 = Math.abs(mean - 60) < 0.001;
        const maxSingle = Math.max(d1, d2, d3);
        const hiddenOutlier = pass && maxSingle >= 60;
        mttdHost.querySelector('[data-out="d1"]').textContent = `${d1} นาที`;
        mttdHost.querySelector('[data-out="d2"]').textContent = `${d2} นาที`;
        mttdHost.querySelector('[data-out="d3"]').textContent = `${d3} นาที`;
        const w1 = Math.round((d1 / 120) * 440);
        const w2 = Math.round((d2 / 120) * 440);
        const w3 = Math.round((d3 / 120) * 440);
        const wMean = Math.round((mean / 120) * 440);
        const targetX = 120 + Math.round((60 / 120) * 440);
        outEl.innerHTML = `
          <svg class="reading-diagram-svg" viewBox="0 0 640 168" role="img" aria-label="Incident detection times chart compared against 60 minute MTTD target">
            <line x1="120" y1="16" x2="120" y2="146" stroke="var(--line)" stroke-width="1.5"></line>
            <line x1="${targetX}" y1="14" x2="${targetX}" y2="148" stroke="var(--re-viz-red)" stroke-width="2" stroke-dasharray="5 3"></line>
            <text x="${targetX + 6}" y="22" font-size="12" font-weight="700" fill="var(--re-viz-red)">Target &lt; 60 min</text>
            <text x="110" y="45" text-anchor="end" font-size="12.5" font-weight="600" fill="var(--text)">INC-1101</text>
            <rect x="120" y="30" width="${Math.max(6, w1)}" height="20" rx="4" fill="${d1 >= 60 ? '#b91c1c' : '#1d4ed8'}"></rect>
            <text x="${128 + Math.max(6, w1)}" y="45" font-size="12.5" font-weight="700" fill="var(--text)">${d1} min</text>
            <text x="110" y="77" text-anchor="end" font-size="12.5" font-weight="600" fill="var(--text)">INC-1102</text>
            <rect x="120" y="62" width="${Math.max(6, w2)}" height="20" rx="4" fill="${d2 >= 60 ? '#b91c1c' : '#1d4ed8'}"></rect>
            <text x="${128 + Math.max(6, w2)}" y="77" font-size="12.5" font-weight="700" fill="var(--text)">${d2} min</text>
            <text x="110" y="109" text-anchor="end" font-size="12.5" font-weight="600" fill="var(--text)">INC-1103</text>
            <rect x="120" y="94" width="${Math.max(6, w3)}" height="20" rx="4" fill="${d3 >= 60 ? '#b91c1c' : '#1d4ed8'}"></rect>
            <text x="${128 + Math.max(6, w3)}" y="109" font-size="12.5" font-weight="700" fill="var(--text)">${d3} min</text>
            <text x="110" y="142" text-anchor="end" font-size="13" font-weight="700" fill="${pass ? 'var(--re-viz-green)' : 'var(--re-viz-red)'}">MTTD (Mean)</text>
            <rect x="120" y="126" width="${Math.max(6, wMean)}" height="22" rx="4" fill="${pass ? '#15803d' : '#b91c1c'}"></rect>
            <text x="${128 + Math.max(6, wMean)}" y="142" font-size="13" font-weight="700" fill="${pass ? 'var(--re-viz-green)' : 'var(--re-viz-red)'}">${mean} min</text>
          </svg>
          <div class="re-sim-verdict ${pass ? (hiddenOutlier ? 'is-warn' : 'is-pass') : 'is-fail'}">
            <span class="re-sim-verdict-tag">${pass ? `✓ PASS · MTTD = (${d1} + ${d2} + ${d3}) / 3 = ${mean} นาที (< 60 นาที)` : `✕ EXCEEDS / FAILS · MTTD = (${d1} + ${d2} + ${d3}) / 3 = ${mean} นาที${exact60 ? ' (เท่ากับ 60 พอดี ไม่น้อยกว่า 60)' : ' (≥ 60 นาที)'}`}</span>
            <span>${hiddenOutlier
              ? `ข้อควรระวัง: แม้ค่าเฉลี่ย ${mean} นาทีจะผ่านเป้า แต่มีเหตุการณ์เดี่ยวที่ใช้เวลาถึง ${maxSingle} นาที — ค่าเฉลี่ยที่ดีไม่ได้พิสูจน์ว่าทุกเหตุการณ์ผ่านเกณฑ์`
              : pass
                ? 'ค่าเฉลี่ยเวลาตรวจพบอยู่ต่ำกว่าเพดาน 60 นาที (ทั้งนี้ควรมองควบคู่กับค่าสูงสุดของเหตุการณ์เดี่ยวเสมอ)'
                : 'ค่าเฉลี่ยไม่ผ่านเกณฑ์เป้าหมาย < 60 นาที ควรตรวจสอบช่องว่างด้าน Telemetry, กฎแจ้งเตือน SIEM/IDS หรือรอบเฝ้าระวังของ SOC'
            }</span>
          </div>
        `;
      };
      for (const el of [in1, in2, in3]) listen(el, 'input', renderMttd);
      listen(mttdHost.querySelector('[data-mttd-reset]'), 'click', () => {
        in1.value = '10'; in2.value = '20'; in3.value = '30';
        renderMttd();
      });
      renderMttd();
    }

    // 10. Same Metric, Different Purpose Explorer (Topic 2.4.4)
    const lensHost = content.querySelector('[data-re-interactive="kpi-kri-lens-sim"]');
    if (lensHost && !lensHost.dataset.simMounted) {
      lensHost.dataset.simMounted = 'true';
      let lens = 'kpi';
      lensHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">INTERACTIVE PERSPECTIVE EXPLORER · SAME MEASUREMENT</p>
            <h4 class="re-sim-title">ข้อมูลชุดเดียวกัน ต่างมุมมอง: 3 บัญชีสิทธิ์สูงที่ยังไม่มี MFA (จาก 100 บัญชี)</h4>
          </div>
          <button type="button" class="re-sim-btn re-sim-reset" data-lens-reset>Reset</button>
        </div>
        <p class="re-sim-note">ตัวเลขฐานไม่เปลี่ยนแปลง (<strong>97 / 100 บัญชีมี MFA · ค้าง 3 บัญชีสิทธิ์สูง</strong>) ลองสลับกรอบตีความระหว่าง KPI กับ KRI เพื่อเห็นว่าวัตถุประสงค์และการตัดสินใจเปลี่ยนไปอย่างไร</p>
        <div class="re-sim-toolbar" role="group" aria-label="Interpretation lens selector">
          <button type="button" class="re-sim-btn" data-lens-mode="kpi" aria-pressed="true">KPI Lens — มุมมองผลงานเทียบเป้าหมาย</button>
          <button type="button" class="re-sim-btn" data-lens-mode="kri" aria-pressed="false">KRI Lens — มุมมองสัญญาณเตือนความเสี่ยง</button>
        </div>
        <div class="re-sim-results" aria-live="polite" data-lens-output></div>
      `;
      const outEl = lensHost.querySelector('[data-lens-output]');
      const lensBtns = [...lensHost.querySelectorAll('[data-lens-mode]')];
      const renderLens = () => {
        lensBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lensMode === lens)));
        const isKpi = lens === 'kpi';
        outEl.innerHTML = `
          <div class="re-sim-chain">
            <div class="re-sim-node is-req">
              <strong>Underlying Measurement (ไม่เปลี่ยน)</strong>
              <span>Privileged MFA: 97/100 (97%) · ค้าง 3 บัญชีสิทธิ์สูงที่ยังไม่มี MFA</span>
            </div>
            <div class="re-sim-node ${isKpi ? 'is-req' : 'is-fail'}">
              <strong>${isKpi ? 'KPI Question (Performance)' : 'KRI Question (Risk Exposure)'}</strong>
              <span>${isKpi ? '"โครงการติดตั้ง MFA คืบหน้าใกล้เป้าหมาย 100% แค่ไหน?"' : '"ช่องโหว่จากบัญชีสิทธิ์สูง 3 บัญชีสร้างความเสี่ยงถูกยึดสิทธิ์ระดับใด?"'}</span>
            </div>
          </div>
          <div class="re-sim-verdict ${isKpi ? 'is-warn' : 'is-fail'}">
            <span class="re-sim-verdict-tag">${isKpi ? '◎ KPI INTERPRETATION — ความคืบหน้างานติดตั้ง (97% vs. Target 100%)' : '⚠ KRI INTERPRETATION — สัญญาณเตือนความเสี่ยง (3 บัญชี > เกณฑ์ 0 บัญชี)'}</span>
            <span>${isKpi
              ? 'ชี้ว่าทีม IAM ดำเนินการไปแล้ว 97% ขาดอีก 3 จุดเปอร์เซ็นต์จึงจะบรรลุเป้าหมายโครงการ — การตัดสินใจเน้นติดตามแผน Rollout, หาอุปสรรคทางเทคนิค และปิดงานอีก 3 บัญชีตามกำหนดเวลา'
              : 'ชี้ว่ามีบัญชีผู้ดูแลระบบที่มีอำนาจสูง 3 บัญชีเปิดรับความเสี่ยง Credential Compromise เกินเกณฑ์ความเสี่ยงที่ยอมรับได้ (> 0) — การตัดสินใจเน้นจำกัดสิทธิ์ชั่วคราว เพิ่มการเฝ้าระวัง และยกระดับการแจ้งเตือนทันที'
            }</span>
          </div>
        `;
      };
      listen(lensHost, 'click', e => {
        const btn = e.target.closest('[data-lens-mode]');
        if (btn && lensHost.contains(btn)) { lens = btn.dataset.lensMode; renderLens(); return; }
        if (e.target.closest('[data-lens-reset]')) { lens = 'kpi'; renderLens(); }
      });
      renderLens();
    }

    // 11. Realistic Security Operations Dashboard Explorer (Topic 2.4.5)
    const dashHost = content.querySelector('[data-re-interactive="soc-dashboard-sim"]');
    if (dashHost && !dashHost.dataset.simMounted) {
      dashHost.dataset.simMounted = 'true';
      let period = 'monthly';
      dashHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">ILLUSTRATIVE SOC DASHBOARD · NORTHSTAR RETAIL GROUP (SYNTHETIC DATASET)</p>
            <h4 class="re-sim-title">Security Operations Dashboard — ภาพรวมปฏิบัติการความปลอดภัย</h4>
          </div>
          <div class="re-sim-toolbar" role="group" aria-label="Dashboard reporting period" style="margin-bottom:0">
            <button type="button" class="re-sim-btn" data-dash-period="monthly" aria-pressed="true">Monthly (Nov 2026)</button>
            <button type="button" class="re-sim-btn" data-dash-period="weekly" aria-pressed="false">Weekly (Week 4 Nov)</button>
          </div>
        </div>
        <div class="re-sim-results" aria-live="polite" data-dash-output></div>
      `;
      const outEl = dashHost.querySelector('[data-dash-output]');
      const pBtns = [...dashHost.querySelectorAll('[data-dash-period]')];
      const renderDash = () => {
        pBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.dashPeriod === period)));
        const isMon = period === 'monthly';
        const incTotal = isMon ? 48 : 11;
        const incResolved = isMon ? 36 : 8;
        const incOpen = isMon ? 12 : 3;
        const periodLabel = isMon ? '1–30 Nov 2026 (Monthly)' : '24–30 Nov 2026 (Week 4)';
        const bars = isMon
          ? [{ k: 'W1', v: 10 }, { k: 'W2', v: 14 }, { k: 'W3', v: 13 }, { k: 'W4', v: 11 }]
          : [{ k: 'Tue 24', v: 2 }, { k: 'Wed 25', v: 1 }, { k: 'Thu 26', v: 3 }, { k: 'Fri 27', v: 2 }, { k: '28–29', v: 1 }, { k: 'Mon 30', v: 2 }];
        const maxBar = isMon ? 16 : 4;
        const incBarsSvg = bars.map((b, i) => {
          const step = Math.floor(240 / bars.length);
          const x = 34 + i * step;
          const bw = Math.min(34, step - 10);
          const h = Math.round((b.v / maxBar) * 84);
          const y = 104 - h;
          return `<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="3" fill="#1d4ed8"></rect>
            <text x="${x + bw / 2}" y="${y - 5}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">${b.v}</text>
            <text x="${x + bw / 2}" y="122" text-anchor="middle" font-size="11" fill="var(--text-dim)">${b.k}</text>`;
        }).join('');
        outEl.innerHTML = `
          <div class="re-dash-meta-bar">
            <span><strong>Period:</strong> ${periodLabel} · <strong>Status:</strong> ⚠ Elevated Watch</span>
            <span><strong>Last Updated:</strong> 30 Nov 2026, 23:55 UTC+7 (Synthetic)</span>
          </div>
          <div class="re-dash-kpi-grid">
            <div class="re-dash-kpi">
              <span class="re-dash-kpi-label">Incidents (Period Metric)</span>
              <span class="re-dash-kpi-val is-blue">${incTotal}</span>
              <span class="re-dash-kpi-sub">${incResolved} Resolved · ${incOpen} Open</span>
            </div>
            <div class="re-dash-kpi">
              <span class="re-dash-kpi-label">Critical Vulns (Snapshot)</span>
              <span class="re-dash-kpi-val is-red">12</span>
              <span class="re-dash-kpi-sub">✕ เกินเพดาน &lt; 10 (High 28 · Med 45)</span>
            </div>
            <div class="re-dash-kpi">
              <span class="re-dash-kpi-label">Patch Compliance (Snapshot)</span>
              <span class="re-dash-kpi-val is-amber">91%</span>
              <span class="re-dash-kpi-sub">⚠ เป้า ≥ 95% (91/100 เซิร์ฟเวอร์)</span>
            </div>
            <div class="re-dash-kpi">
              <span class="re-dash-kpi-label">Privileged MFA (Snapshot)</span>
              <span class="re-dash-kpi-val is-amber">97%</span>
              <span class="re-dash-kpi-sub">⚠ เป้า 100% (ค้าง 3 บัญชีสิทธิ์สูง)</span>
            </div>
          </div>
          <div class="re-dash-charts-grid">
            <div class="re-dash-chart-box">
              <p class="re-dash-chart-title">Security Incidents (${isMon ? 'Weekly Breakdown · Total 48' : 'Daily Breakdown · Total 11'})</p>
              <svg class="reading-diagram-svg" viewBox="0 0 290 132" role="img" aria-label="Security incidents chart summing to ${incTotal}">
                <line x1="26" y1="104" x2="278" y2="104" stroke="var(--line)" stroke-width="1.2"></line>
                ${incBarsSvg}
              </svg>
            </div>
            <div class="re-dash-chart-box">
              <p class="re-dash-chart-title">Open Vulnerabilities by Severity (Current Snapshot: 85)</p>
              <svg class="reading-diagram-svg" viewBox="0 0 290 132" role="img" aria-label="Vulnerability severity distribution: Critical 12, High 28, Medium 45">
                <text x="68" y="34" text-anchor="end" font-size="12" font-weight="700" fill="var(--re-viz-red)">Critical</text>
                <rect x="76" y="20" width="48" height="18" rx="3" fill="#b91c1c"></rect>
                <text x="132" y="34" font-size="12" font-weight="700" fill="var(--re-viz-red)">12 (Limit &lt;10)</text>
                <text x="68" y="72" text-anchor="end" font-size="12" font-weight="600" fill="var(--re-viz-amber)">High</text>
                <rect x="76" y="58" width="112" height="18" rx="3" fill="#b45309"></rect>
                <text x="196" y="72" font-size="12" font-weight="700" fill="var(--text)">28</text>
                <text x="68" y="110" text-anchor="end" font-size="12" font-weight="600" fill="var(--re-viz-blue)">Medium</text>
                <rect x="76" y="96" width="180" height="18" rx="3" fill="#1d4ed8"></rect>
                <text x="262" y="110" font-size="12" font-weight="700" fill="var(--text)">45</text>
              </svg>
            </div>
          </div>
          <div class="re-dash-chart-box">
            <p class="re-dash-chart-title">Patch Compliance Trend (Aug–Nov 2026) vs. 95% Target (0–100% Scale)</p>
            <svg class="reading-diagram-svg" viewBox="0 0 640 154" role="img" aria-label="Patch compliance trend from 76 percent in August to 82 in September, 88 in October, and 91 percent in November against 95 percent target">
              <line x1="56" y1="126" x2="610" y2="126" stroke="var(--line)" stroke-width="1.2"></line>
              <line x1="56" y1="21" x2="610" y2="21" stroke="var(--re-viz-green)" stroke-width="1.6" stroke-dasharray="5 3"></line>
              <text x="52" y="25" text-anchor="end" font-size="12" font-weight="700" fill="var(--re-viz-green)">95%</text>
              <text x="52" y="75" text-anchor="end" font-size="12" fill="var(--text-dim)">50%</text>
              <text x="52" y="129" text-anchor="end" font-size="12" fill="var(--text-dim)">0%</text>
              <text x="606" y="15" text-anchor="end" font-size="12" font-weight="700" fill="var(--re-viz-green)">Target 95%</text>
              <polyline points="120,42 260,36 400,29 540,26" fill="none" stroke="var(--re-viz-blue)" stroke-width="2.5"></polyline>
              <circle cx="120" cy="42" r="5" fill="var(--re-viz-blue)"></circle>
              <text x="120" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">76%</text>
              <text x="120" y="144" text-anchor="middle" font-size="12" fill="var(--text-dim)">Aug</text>
              <circle cx="260" cy="36" r="5" fill="var(--re-viz-blue)"></circle>
              <text x="260" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">82%</text>
              <text x="260" y="144" text-anchor="middle" font-size="12" fill="var(--text-dim)">Sep</text>
              <circle cx="400" cy="29" r="5" fill="var(--re-viz-blue)"></circle>
              <text x="400" y="47" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">88%</text>
              <text x="400" y="144" text-anchor="middle" font-size="12" fill="var(--text-dim)">Oct</text>
              <circle cx="540" cy="26" r="5" fill="var(--re-viz-amber)"></circle>
              <text x="540" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--re-viz-amber)">91%</text>
              <text x="540" y="144" text-anchor="middle" font-size="12" fill="var(--text-dim)">Nov</text>
            </svg>
          </div>
          <p class="re-sim-note" style="margin:10px 0 0"><strong>หมายเหตุขอบเขตข้อมูล:</strong> ตัวเลข <em>Incidents</em> เปลี่ยนตามรอบเวลาที่เลือก (Period-Based: รายเดือน 48 เทียบรายสัปดาห์ 11) ส่วน <em>Critical Vulns, Patch Compliance และ MFA</em> เป็นสถานะ ณ วันตัดรอบล่าสุด (Current Snapshot) จึงคงที่เมื่อสลับมุมมองรอบเวลา</p>
        `;
      };
      listen(dashHost, 'click', e => {
        const btn = e.target.closest('[data-dash-period]');
        if (btn && dashHost.contains(btn)) { period = btn.dataset.dashPeriod; renderDash(); }
      });
      renderDash();
    }

    // 12. Refresh Cadence Demonstration (Topic 2.4.5)
    const cadHost = content.querySelector('[data-re-interactive="refresh-cadence-sim"]');
    if (cadHost && !cadHost.dataset.simMounted) {
      cadHost.dataset.simMounted = 'true';
      let mode = 'periodic';
      cadHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">ILLUSTRATIVE REFRESH CADENCE COMPARISON</p>
            <h4 class="re-sim-title">เปรียบเทียบรอบอัปเดตข้อมูล: Periodic vs. Near Real-Time</h4>
          </div>
        </div>
        <p class="re-sim-note">สมมติเหตุการณ์สำคัญเกิดขึ้นเวลา <strong>14:05 น.</strong> — ลองสลับรูปแบบรอบอัปเดตของ Dashboard ด้านล่าง <em>(ตัวเลขช่วงเวลาเป็นตัวอย่างสมมติเท่านั้น ไม่มีเกณฑ์ตัวเลขสากลตายตัวสำหรับคำว่า Near Real-Time)</em></p>
        <div class="re-sim-toolbar" role="group" aria-label="Dashboard refresh cadence mode">
          <button type="button" class="re-sim-btn" data-cad-mode="periodic" aria-pressed="true">Periodic Refresh (เช่น รายชั่วโมง / รายวัน)</button>
          <button type="button" class="re-sim-btn" data-cad-mode="near-rt" aria-pressed="false">Near Real-Time (เช่น สตรีมทุกไม่กี่นาที)</button>
        </div>
        <div class="re-sim-results" aria-live="polite" data-cad-output></div>
      `;
      const outEl = cadHost.querySelector('[data-cad-output]');
      const cadBtns = [...cadHost.querySelectorAll('[data-cad-mode]')];
      const renderCad = () => {
        cadBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cadMode === mode)));
        const isPer = mode === 'periodic';
        outEl.innerHTML = `
          <div class="re-sim-chain">
            <div class="re-sim-node is-req">
              <strong>Event Occurred</strong>
              <span>14:05 น. (เกิดช่องโหว่/เหตุแจ้งเตือนใหม่)</span>
            </div>
            <div class="re-sim-node ${isPer ? 'is-skip' : 'is-req'}">
              <strong>Last Updated Timestamp</strong>
              <span>${isPer ? '14:00 น. (รอบถัดไป 15:00 น.)' : '14:07 น. (หลังเก็บและประมวลผล log)'}</span>
            </div>
            <div class="re-sim-node ${isPer ? 'is-fail' : 'is-req'}">
              <strong>Visibility at 14:10 น.</strong>
              <span>${isPer ? '✕ ยังไม่ปรากฏบนหน้าจอ (หน่วงตามรอบ Batch)' : '✓ ปรากฏแล้ว (แต่ยังมี Collection Delay เล็กน้อย)'}</span>
            </div>
          </div>
          <div class="re-sim-verdict ${isPer ? 'is-warn' : 'is-pass'}">
            <span class="re-sim-verdict-tag">${isPer ? '◎ PERIODIC — เหมาะกับแนวโน้มรายวัน/รายเดือน เช่น Patch Compliance' : '✓ NEAR REAL-TIME — เหมาะกับการเฝ้าระวังเหตุการณ์ SOC'}</span>
            <span>${isPer
              ? 'หากดูหน้าจอเวลา 14:10 น. โดยไม่อ่าน Last Updated Timestamp (14:00 น.) อาจเข้าใจผิดว่าไม่มีเหตุการณ์ใหม่ ทั้งที่ข้อมูลยังไม่อัปเดตถึงปัจจุบัน'
              : 'แม้จะอัปเดตใกล้เวลาจริง แต่ยังมีระยะเวลาการรวบรวม จัดทำดัชนี และคัดกรองข้อมูล (Collection & Processing Delay) จึงยังต้องตรวจเวลาอัปเดตล่าสุดเสมอ'
            }</span>
          </div>
        `;
      };
      listen(cadHost, 'click', e => {
        const btn = e.target.closest('[data-cad-mode]');
        if (btn && cadHost.contains(btn)) { mode = btn.dataset.cadMode; renderCad(); }
      });
      renderCad();
    }

    // 13. Security Scorecard Simulator (Topic 2.4.6)
    const scHost = content.querySelector('[data-re-interactive="scorecard-sim"]');
    if (scHost && !scHost.dataset.simMounted) {
      scHost.dataset.simMounted = 'true';
      scHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">INTERACTIVE SCORECARD SIMULATOR · EXACT THRESHOLD BOUNDARIES</p>
            <h4 class="re-sim-title">ทดลองปรับค่า Actual เทียบเกณฑ์ Target ทั้ง 4 ด้าน</h4>
          </div>
          <button type="button" class="re-sim-btn re-sim-reset" data-sc-reset>Reset (91, 97, 98, 12)</button>
        </div>
        <p class="re-sim-note">สังเกตทิศทางของเกณฑ์: Patch (≥ 95%), MFA (= 100%), Training (≥ 95%) ยิ่งสูงยิ่งดี ส่วน Critical Vulnerabilities (<strong>&lt; 10</strong>) ยิ่งต่ำยิ่งดี — ลองทดสอบขอบเขต <strong>9 vs. 10</strong></p>
        <div class="re-sim-controls">
          <label class="re-sim-field">
            <span class="re-sim-label-row"><span>Patch (Target ≥ 95%)</span><strong data-out="patch">91%</strong></span>
            <input type="range" min="70" max="100" step="1" value="91" data-in="patch" aria-label="Patch compliance actual percentage">
          </label>
          <label class="re-sim-field">
            <span class="re-sim-label-row"><span>MFA (Target 100%)</span><strong data-out="mfa">97%</strong></span>
            <input type="range" min="80" max="100" step="1" value="97" data-in="mfa" aria-label="MFA adoption actual percentage">
          </label>
          <label class="re-sim-field">
            <span class="re-sim-label-row"><span>Training (Target ≥ 95%)</span><strong data-out="train">98%</strong></span>
            <input type="range" min="70" max="100" step="1" value="98" data-in="train" aria-label="Security training completion actual percentage">
          </label>
          <label class="re-sim-field">
            <span class="re-sim-label-row"><span>Critical Vulns (Target &lt; 10)</span><strong data-out="crit">12</strong></span>
            <input type="range" min="0" max="25" step="1" value="12" data-in="crit" aria-label="Critical vulnerabilities count">
          </label>
        </div>
        <div class="re-sim-results" aria-live="polite" data-sc-output></div>
      `;
      const inPatch = scHost.querySelector('[data-in="patch"]');
      const inMfa = scHost.querySelector('[data-in="mfa"]');
      const inTrain = scHost.querySelector('[data-in="train"]');
      const inCrit = scHost.querySelector('[data-in="crit"]');
      const outEl = scHost.querySelector('[data-sc-output]');
      const renderSc = () => {
        const patch = Number(inPatch.value);
        const mfa = Number(inMfa.value);
        const train = Number(inTrain.value);
        const crit = Number(inCrit.value);
        scHost.querySelector('[data-out="patch"]').textContent = `${patch}%`;
        scHost.querySelector('[data-out="mfa"]').textContent = `${mfa}%`;
        scHost.querySelector('[data-out="train"]').textContent = `${train}%`;
        scHost.querySelector('[data-out="crit"]').textContent = String(crit);
        const rows = [
          {
            name: 'Patch Compliance', target: '≥ 95%', actual: `${patch}%`, pass: patch >= 95,
            status: patch >= 95 ? '✓ On Target' : '⚠ Needs Improvement',
            gap: patch >= 95 ? `+${patch - 95} pp จากเกณฑ์ขั้นต่ำ` : `${patch - 95} percentage points (ต่ำกว่าเป้า)`
          },
          {
            name: 'MFA Adoption', target: '100%', actual: `${mfa}%`, pass: mfa === 100,
            status: mfa === 100 ? '✓ On Target' : '⚠ Needs Improvement',
            gap: mfa === 100 ? 'ครบ 100% ตามนโยบาย' : `${mfa - 100} percentage points (ยังมีบัญชีตกค้าง)`
          },
          {
            name: 'Security Training', target: '≥ 95%', actual: `${train}%`, pass: train >= 95,
            status: train >= 95 ? '✓ On Target' : '⚠ Needs Improvement',
            gap: train >= 95 ? `+${train - 95} pp เหนือเกณฑ์เป้าหมาย` : `${train - 95} percentage points (ต่ำกว่าเป้า)`
          },
          {
            name: 'Critical Vulnerabilities', target: '< 10', actual: String(crit), pass: crit < 10,
            status: crit < 10 ? '✓ On Target' : '✕ Needs Attention',
            gap: crit < 10 ? `ต่ำกว่าเพดาน (${10 - crit} ต่ำกว่า 10)` : crit === 10 ? 'เท่ากับ 10 พอดี — ไม่ผ่านเกณฑ์ < 10' : `เกินเพดานอยู่ +${crit - 9} รายการจากค่าผ่านสูงสุด (9)`
          }
        ];
        const passedCount = rows.filter(r => r.pass).length;
        outEl.innerHTML = `
          <div class="re-sim-verdict-grid">
            ${rows.map(r => `
              <div class="re-sim-verdict ${r.pass ? 'is-pass' : (r.name === 'Critical Vulnerabilities' ? 'is-fail' : 'is-warn')}">
                <span class="re-sim-verdict-tag">${r.status} · ${escapeHtml(r.name)}</span>
                <span>Target <strong>${r.target}</strong> · Actual <strong>${r.actual}</strong> (${escapeHtml(r.gap)})</span>
              </div>
            `).join('')}
          </div>
          <div class="re-sim-verdict ${passedCount === 4 ? 'is-pass' : 'is-warn'}" style="margin-top:10px">
            <span class="re-sim-verdict-tag">${passedCount === 4 ? '✓ ผ่านครบทั้ง 4 / 4 เป้าหมายในแบบฝึกหัด' : `ผ่าน ${passedCount} / 4 เป้าหมายในแบบฝึกหัด (${Math.round((passedCount / 4) * 100)}%)`}</span>
            <span><em>หมายเหตุ: ตัวเลขสัดส่วนเป้าหมายที่ผ่านนี้เป็นสถิติประกอบแบบฝึกหัดเท่านั้น ไม่ใช่คะแนนความปลอดภัยรวมขององค์กร (not an overall organizational security score)</em></span>
          </div>
        `;
      };
      for (const el of [inPatch, inMfa, inTrain, inCrit]) listen(el, 'input', renderSc);
      listen(scHost.querySelector('[data-sc-reset]'), 'click', () => {
        inPatch.value = '91'; inMfa.value = '97'; inTrain.value = '98'; inCrit.value = '12';
        renderSc();
      });
      renderSc();
    }

    // 14. 6-Part Measurement Knowledge Check (Topic 2.4.8)
    const mqHost = content.querySelector('[data-re-interactive="measurement-quiz-sim"]');
    if (mqHost && !mqHost.dataset.simMounted) {
      mqHost.dataset.simMounted = 'true';
      const OPTS = [
        { id: 'metric', label: 'Metric' },
        { id: 'kpi', label: 'KPI' },
        { id: 'kri', label: 'KRI' },
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'scorecard', label: 'Scorecard' },
        { id: 'report', label: 'Report' }
      ];
      const QS = [
        {
          id: 'q1',
          prompt: '1. An analyst records that 48 security incidents occurred during November without yet comparing against a goal or risk threshold.',
          answer: 'metric',
          explain: 'Metric (Measure) — เป็นค่าที่กำหนดและวัดได้ (จำนวน 48 เหตุการณ์) เพื่อประเมินกิจกรรมด้านความปลอดภัย โดยยังไม่ได้กำหนดเป้าหมายผลงานหรือเกณฑ์เตือนความเสี่ยง'
        },
        {
          id: 'q2',
          prompt: '2. Management tracks the percentage of critical vulnerabilities patched within 15 days against a performance objective of at least 95%.',
          answer: 'kpi',
          explain: 'KPI (Performance) — วัดความก้าวหน้าของผลการดำเนินงานเทียบกับเป้าหมายความสำเร็จที่กำหนดไว้ล่วงหน้า (≥ 95% ภายใน 15 วัน)'
        },
        {
          id: 'q3',
          prompt: '3. Security teams monitor the number of privileged accounts without MFA as an early warning of escalating compromise exposure.',
          answer: 'kri',
          explain: 'KRI (Risk) — ทำหน้าที่ส่งสัญญาณเตือนภัยล่วงหน้า (Early Warning) ว่าความเสี่ยงกำลังเพิ่มสูงขึ้นก่อนจะกลายเป็นเหตุละเมิดจริง'
        },
        {
          id: 'q4',
          prompt: '4. A SOC screen uses trend graphs and severity charts to give operators a visual overview of current incidents and patch trends.',
          answer: 'dashboard',
          explain: 'Dashboard (Visualize) — มุ่งนำเสนอสถานะและแนวโน้มผ่านแผนภูมิและกราฟเพื่อให้มองเห็นภาพรวมเชิงปฏิบัติการได้รวดเร็ว'
        },
        {
          id: 'q5',
          prompt: '5. A quarterly summary table compares Actual 91% Patch Compliance and Actual 12 Critical Vulnerabilities against predefined targets (95% and < 10).',
          answer: 'scorecard',
          explain: 'Scorecard (Compare against Targets) — เปรียบเทียบผลงานจริง (Actual) กับเกณฑ์เป้าหมาย (Target) เพื่อชี้ช่องว่างและสถานะการประเมิน'
        },
        {
          id: 'q6',
          prompt: '6. The CISO delivers a formal quarterly document to the Board containing compliance findings, control assessments, and recommended actions with owners.',
          answer: 'report',
          explain: 'Report (Communicate) — เอกสารทางการที่สื่อสารรายละเอียดเชิงลึก บริบท ผลการตรวจสอบ และข้อเสนอแนะ (Recommended Actions) เพื่อประกอบการตัดสินใจของผู้บริหาร'
        }
      ];
      const picks = { q1: null, q2: null, q3: null, q4: null, q5: null, q6: null };
      mqHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">ILLUSTRATIVE KNOWLEDGE CHECK · NOT AN OFFICIAL ISC2 EXAM QUESTION</p>
            <h4 class="re-sim-title">แบบฝึกจำแนก 6 แนวคิดการวัดผล (Metric · KPI · KRI · Dashboard · Scorecard · Report)</h4>
          </div>
          <button type="button" class="re-sim-btn re-sim-reset" data-mq-reset>Reset</button>
        </div>
        <p class="re-sim-note">อ่านสถานการณ์จำลองทั้ง 6 ข้อแล้วเลือกแนวคิดที่ตรงกับ<strong>วัตถุประสงค์หลัก</strong>มากที่สุด (แบบฝึกสมมติเพื่อทบทวน ไม่กระทบระบบ Quiz หรือคะแนนสอบ)</p>
        <div data-mq-list>
          ${QS.map(q => `
            <div class="re-sim-scenario-card" data-mq-card="${q.id}">
              <p class="re-sim-scenario-prompt" lang="en">${escapeHtml(q.prompt)}</p>
              <div class="re-sim-toolbar" role="group" aria-label="Select answer for ${escapeHtml(q.id)}" style="margin-bottom:8px">
                ${OPTS.map(o => `<button type="button" class="re-sim-btn" data-mq-q="${q.id}" data-mq-val="${o.id}" aria-pressed="false">${o.label}</button>`).join('')}
              </div>
              <div data-mq-fb="${q.id}" aria-live="polite"></div>
            </div>
          `).join('')}
        </div>
        <div class="re-sim-results" aria-live="polite" data-mq-summary></div>
      `;
      const summaryEl = mqHost.querySelector('[data-mq-summary]');
      const renderMq = () => {
        for (const q of QS) {
          const picked = picks[q.id];
          const isRight = picked === q.answer;
          mqHost.querySelectorAll(`[data-mq-q="${q.id}"]`).forEach(btn => {
            const val = btn.dataset.mqVal;
            const pressed = picked === val;
            btn.setAttribute('aria-pressed', String(pressed));
            btn.classList.toggle('is-correct-choice', pressed && val === q.answer);
            btn.classList.toggle('is-wrong-choice', pressed && val !== q.answer);
          });
          const fb = mqHost.querySelector(`[data-mq-fb="${q.id}"]`);
          if (fb) {
            const ansLabel = OPTS.find(o => o.id === q.answer).label;
            fb.innerHTML = picked ? `
              <div class="re-sim-verdict ${isRight ? 'is-pass' : 'is-fail'}">
                <span class="re-sim-verdict-tag">${isRight ? `✓ ถูกต้อง (${ansLabel})` : `✕ ยังไม่ตรง — คำตอบที่เหมาะสมคือ ${ansLabel}`}</span>
                <span>${escapeHtml(q.explain)}</span>
              </div>
            ` : '';
          }
        }
        const answered = QS.filter(q => picks[q.id] !== null).length;
        const correct = QS.filter(q => picks[q.id] === q.answer).length;
        summaryEl.innerHTML = answered === 0
          ? `<p class="re-sim-note" style="margin:4px 0 0">เลือกคำตอบในแต่ละข้อเพื่อดูคำอธิบายเชิงวัตถุประสงค์ (ตอบแล้ว 0 / 6 ข้อ)</p>`
          : `<div class="re-sim-verdict ${correct === QS.length ? 'is-pass' : 'is-warn'}">
              <span class="re-sim-verdict-tag">${correct === QS.length ? '✓ ครบถ้วน 6 / 6 ข้อ' : `ตอบแล้ว ${answered} / 6 ข้อ (ตรง ${correct} ข้อ)`}</span>
              <span>หลักวิเคราะห์ข้อสอบ: ดูที่<strong>วัตถุประสงค์การใช้งาน</strong>เสมอ — <em>Measure (Metric) · Performance (KPI) · Risk (KRI) · Visualize (Dashboard) · Compare (Scorecard) · Communicate (Report)</em></span>
            </div>`;
      };
      listen(mqHost, 'click', e => {
        const btn = e.target.closest('[data-mq-q]');
        if (btn && mqHost.contains(btn)) {
          picks[btn.dataset.mqQ] = btn.dataset.mqVal;
          renderMq();
          return;
        }
        if (e.target.closest('[data-mq-reset]')) {
          for (const k of Object.keys(picks)) picks[k] = null;
          renderMq();
        }
      });
      renderMq();
    }

    // 15. Data Masking & Obfuscation Synthetic Explorer (Topic 5.1.3)
    const maskHost = content.querySelector('[data-re-interactive="data-masking-sim"]');
    if (maskHost && !maskHost.dataset.simMounted) {
      maskHost.dataset.simMounted = 'true';
      const MODES = {
        masked: {
          label: 'Customer Support (Masked)',
          tag: 'Masking — แสดงเฉพาะส่วนจำเป็น',
          card: '•••• •••• •••• 1234',
          name: 'N**** C*****',
          email: 'n***@example.com',
          govId: 'X-XXXX-XXXXX-00-0',
          amount: 'THB 48,500',
          note: 'เจ้าหน้าที่ศูนย์บริการเห็นเพียงเลขท้าย 4 หลักเพื่อยืนยันตัวตนเท่านั้น ไม่มีสิทธิ์กดเปิดดูเลขบัตร 16 หลักเต็ม และ Masking เป็นเพียงการพรางการแสดงผล/สำเนา ไม่ได้ลบข้อมูลต้นฉบับที่เก็บอยู่ในฐานข้อมูลหลัก'
        },
        dev: {
          label: 'Dev / QA (Synthetic)',
          tag: 'Synthetic Replacement — รักษารูปแบบเพื่อทดสอบ',
          card: '4000-0000-0000-9910',
          name: 'Tawan Srisai (Synthetic)',
          email: 'tawan.qa@example.invalid',
          govId: '0-9999-99999-99-9',
          amount: 'THB 48,500',
          note: 'สภาพแวดล้อมพัฒนาและทดสอบใช้ข้อมูลจำลองที่คงโครงสร้าง ความยาว และชนิดข้อมูลเหมือนจริง (Format-Preserving) เพื่อทดสอบโปรแกรมโดยไม่นำข้อมูลลูกค้าจริงมาเสี่ยงรั่วไหล'
        },
        pseudo: {
          label: 'Analytics (Pseudonymized)',
          tag: 'Pseudonymization — แทนด้วยรหัสเทียมแยกตารางจับคู่',
          card: 'PAN-TOK-77F2',
          name: 'CUST-84A9',
          email: 'MAIL-84A9@token.invalid',
          govId: 'ID-TOK-84A9',
          amount: 'THB 48,500',
          note: 'แทนที่ตัวระบุบุคคลด้วยรหัสเทียม (Pseudonym) โดยแยกตารางจับคู่ไว้ในระบบที่มีการควบคุมสิทธิ์และป้องกันต่างหาก สามารถย้อนกลับระบุตัวตนได้เฉพาะผู้ที่ได้รับอนุญาตและมีข้อมูลจับคู่เพิ่มเติมเท่านั้น'
        },
        anon: {
          label: 'Public Stats (Anonymized)',
          tag: 'Anonymization — ลบตัวระบุและจัดกลุ่มเชิงสถิติ',
          card: '[Removed]',
          name: '[Removed]',
          email: '[Removed]',
          govId: '[Removed]',
          amount: 'Band: THB 40,000–50,000 (Cohort n ≥ 250)',
          note: 'ลบตัวระบุตัวบุคคลและรวบข้อมูลเป็นกลุ่มเชิงสถิติเพื่อป้องกันการระบุตัวบุคคลอย่างมีประสิทธิผลภายใต้บริบทที่เกี่ยวข้อง (ไม่ถือเป็นคำรับรองทางคณิตศาสตร์แบบไร้เงื่อนไขต่อเทคนิคเชื่อมโยงข้อมูลในอนาคตทุกชนิด)'
        }
      };
      let activeMode = 'masked';
      let showSourceRef = false;
      maskHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">Educational Simulation · 100% Synthetic Data</p>
            <h4 class="re-sim-title">จำลองมุมมองข้อมูลตามบทบาท: Masking · Synthetic · Pseudonymization · Anonymization</h4>
          </div>
          <button type="button" class="re-sim-btn re-sim-reset" data-mask-reset>Reset</button>
        </div>
        <p class="re-sim-note">เลือกมุมมองการใช้งานเพื่อเทียบความต่างของเทคนิคปกป้องข้อมูล (ข้อมูลทั้งหมดเป็นข้อมูลสมมุติเพื่อการสอนเท่านั้น — เจ้าหน้าที่ฝ่ายบริการลูกค้าทั่วไป<strong>ไม่ได้รับอนุญาต</strong>ให้กดเปิดดูข้อมูลต้นฉบับ)</p>
        <div class="re-sim-toolbar" role="group" aria-label="Select data protection technique">
          ${Object.entries(MODES).map(([k, m]) => `<button type="button" class="re-sim-btn" data-mask-mode="${k}" aria-pressed="${k === activeMode}">${escapeHtml(m.label)}</button>`).join('')}
          <button type="button" class="re-sim-btn" data-mask-compare aria-pressed="false">เทียบระเบียนสมมุติต้นฉบับ (เพื่อการสอน)</button>
        </div>
        <div data-mask-output aria-live="polite"></div>
      `;
      const outEl = maskHost.querySelector('[data-mask-output]');
      const renderMask = () => {
        const m = MODES[activeMode];
        maskHost.querySelectorAll('[data-mask-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.maskMode === activeMode)));
        const cmpBtn = maskHost.querySelector('[data-mask-compare]');
        if (cmpBtn) cmpBtn.setAttribute('aria-pressed', String(showSourceRef));
        const sourceCard = showSourceRef ? `
          <div class="re-d5-record-box is-source">
            <div class="re-d5-record-head">ข้อมูลสมมุติก่อนแปลง (Synthetic Source — เพื่อการสอนเท่านั้น)</div>
            <dl class="re-d5-kv">
              <dt>Full Name</dt><dd>Narin Chaiya (Fictional)</dd>
              <dt>Email</dt><dd>narin.c@example.com</dd>
              <dt>Card Number (PAN)</dt><dd><code>4532-0199-8841-1234</code></dd>
              <dt>National ID</dt><dd><code>0-1000-00001-00-0</code></dd>
              <dt>Transaction</dt><dd>THB 48,500</dd>
            </dl>
          </div>
        ` : '';
        outEl.innerHTML = `
          <div class="re-d5-mask-grid${showSourceRef ? ' is-split' : ''}">
            ${sourceCard}
            <div class="re-d5-record-box is-transformed">
              <div class="re-d5-record-head">${escapeHtml(m.tag)}</div>
              <dl class="re-d5-kv">
                <dt>Full Name</dt><dd>${escapeHtml(m.name)}</dd>
                <dt>Email</dt><dd><code>${escapeHtml(m.email)}</code></dd>
                <dt>Card Number (PAN)</dt><dd><code>${escapeHtml(m.card)}</code></dd>
                <dt>National ID</dt><dd><code>${escapeHtml(m.govId)}</code></dd>
                <dt>Transaction</dt><dd>${escapeHtml(m.amount)}</dd>
              </dl>
            </div>
          </div>
          <div class="re-sim-verdict is-info" style="margin-top:10px">
            <span class="re-sim-verdict-tag">สิ่งที่ตัวอย่างนี้ชี้ให้เห็น</span>
            <span>${escapeHtml(m.note)}</span>
          </div>
        `;
      };
      listen(maskHost, 'click', e => {
        const modeBtn = e.target.closest('[data-mask-mode]');
        if (modeBtn && maskHost.contains(modeBtn)) {
          activeMode = modeBtn.dataset.maskMode;
          renderMask();
          return;
        }
        if (e.target.closest('[data-mask-compare]')) {
          showSourceRef = !showSourceRef;
          renderMask();
          return;
        }
        if (e.target.closest('[data-mask-reset]')) {
          activeMode = 'masked';
          showSourceRef = false;
          renderMask();
        }
      });
      renderMask();
    }

    // 16. Symmetric Pairwise Key Distribution Calculator (Topic 5.1.6)
    const keyHost = content.querySelector('[data-re-interactive="symmetric-key-calc"]');
    if (keyHost && !keyHost.dataset.simMounted) {
      keyHost.dataset.simMounted = 'true';
      let nVal = 5;
      keyHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">Interactive Calculator · K = n(n − 1) / 2</p>
            <h4 class="re-sim-title">เครื่องคำนวณจำนวนกุญแจสมมาตรแบบคู่ต่อคู่ (Symmetric Key Distribution)</h4>
          </div>
          <button type="button" class="re-sim-btn re-sim-reset" data-kc-reset>Reset</button>
        </div>
        <p class="re-sim-note">สมมุติฐาน: ผู้สื่อสารทุกคู่ต้องใช้กุญแจสมมาตรเฉพาะคู่แยกกัน 1 ดอก (one distinct symmetric key per participant pair) — เลือกจำนวนผู้สื่อสาร (2–1,000 คน) เพื่อดูอัตราการเติบโตของจำนวนกุญแจ</p>
        <div class="re-sim-toolbar" role="group" aria-label="Preset participant counts">
          ${[5, 10, 100, 1000].map(v => `<button type="button" class="re-sim-btn" data-kc-preset="${v}" aria-pressed="${v === 5}">n = ${v.toLocaleString('en-US')}</button>`).join('')}
          <label class="re-d5-inline-input">
            <span>กำหนดเอง (n):</span>
            <input type="number" min="2" max="1000" step="1" value="5" data-kc-input aria-label="Number of participants n">
          </label>
        </div>
        <div data-kc-output aria-live="polite"></div>
      `;
      const inputEl = keyHost.querySelector('[data-kc-input]');
      const outEl = keyHost.querySelector('[data-kc-output]');
      const renderKeyCalc = () => {
        const n = Math.max(2, Math.min(1000, Math.round(Number(nVal) || 5)));
        const k = (n * (n - 1)) / 2;
        const asymKeys = n * 2;
        inputEl.value = String(n);
        keyHost.querySelectorAll('[data-kc-preset]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.kcPreset) === n)));
        let visualHtml = '';
        if (n <= 10) {
          const cx = 180; const cy = 112; const r = 82;
          const pts = Array.from({ length: n }, (_, i) => {
            const angle = (-Math.PI / 2) + (2 * Math.PI * i) / n;
            return { x: +(cx + r * Math.cos(angle)).toFixed(1), y: +(cy + r * Math.sin(angle)).toFixed(1), label: `U${i + 1}` };
          });
          const lines = [];
          for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
              lines.push(`<line x1="${pts[i].x}" y1="${pts[i].y}" x2="${pts[j].x}" y2="${pts[j].y}" stroke="var(--re-viz-blue)" stroke-opacity="${n <= 6 ? '0.55' : '0.32'}" stroke-width="1.5"/>`);
            }
          }
          const nodes = pts.map(p => `<circle cx="${p.x}" cy="${p.y}" r="14" fill="var(--panel)" stroke="var(--re-viz-blue)" stroke-width="1.8"/><text x="${p.x}" y="${p.y + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">${p.label}</text>`).join('');
          visualHtml = `
            <div class="re-d5-mesh-wrap">
              <svg viewBox="0 0 360 224" width="360" height="224" role="img" aria-label="Pairwise symmetric key mesh for ${n} participants showing ${k} distinct keys">
                ${lines.join('')}
                ${nodes}
              </svg>
              <p class="re-d5-mesh-cap">แผนภาพเส้นเชื่อมต่อคู่กุญแจจริงสำหรับ n = ${n} (เส้นสีน้ำเงินแต่ละเส้นแทนกุญแจลับร่วมกัน 1 ดอก = ${k} ดอก)</p>
            </div>
          `;
        } else {
          const pct = Math.min(100, Math.max(4, Math.round((Math.log10(k) / Math.log10(499500)) * 100)));
          visualHtml = `
            <div class="re-d5-scale-box">
              <p style="margin:0 0 8px"><strong>เหตุใดจึงแสดงเป็นตัวเลขแทนกราฟเส้นเมื่อ n &gt; 10:</strong> ที่ n = ${n.toLocaleString('en-US')} มีเส้นคู่กุญแจถึง <strong>${k.toLocaleString('en-US')} เส้น</strong> ซึ่งไม่สามารถวาดกราฟให้อ่านได้ สะท้อนปัญหาการขยายตัวแบบกำลังสอง (Quadratic Growth)</p>
              <div class="re-sim-bar-wrap" aria-hidden="true"><div class="re-sim-bar-fill is-red" style="width:${pct}%"></div></div>
              <div class="re-d5-scale-compare">
                <span><strong>Symmetric (คู่ต่อคู่):</strong> ${k.toLocaleString('en-US')} กุญแจลับ</span>
                <span><strong>Asymmetric (คู่กุญแจต่อคน):</strong> ${n.toLocaleString('en-US')} คู่ (${asymKeys.toLocaleString('en-US')} กุญแจ)</span>
              </div>
            </div>
          `;
        }
        outEl.innerHTML = `
          <div class="re-d5-calc-metrics">
            <div class="re-dash-kpi">
              <span class="re-dash-kpi-label">ผู้สื่อสาร (n)</span>
              <span class="re-dash-kpi-val is-blue">${n.toLocaleString('en-US')}</span>
              <span class="re-dash-kpi-sub">แต่ละคนต้องถือ ${n - 1} กุญแจ</span>
            </div>
            <div class="re-dash-kpi">
              <span class="re-dash-kpi-label">กุญแจสมมาตรทั้งหมด (K)</span>
              <span class="re-dash-kpi-val ${k >= 1000 ? 'is-red' : k >= 45 ? 'is-amber' : 'is-green'}">${k.toLocaleString('en-US')}</span>
              <span class="re-dash-kpi-sub">${n.toLocaleString('en-US')} × ${(n - 1).toLocaleString('en-US')} ÷ 2</span>
            </div>
            <div class="re-dash-kpi">
              <span class="re-dash-kpi-label">เทียบ Asymmetric (2n)</span>
              <span class="re-dash-kpi-val">${asymKeys.toLocaleString('en-US')}</span>
              <span class="re-dash-kpi-sub">${n.toLocaleString('en-US')} คู่กุญแจ (เติบโตเชิงเส้น)</span>
            </div>
          </div>
          ${visualHtml}
        `;
      };
      listen(keyHost, 'click', e => {
        const preset = e.target.closest('[data-kc-preset]');
        if (preset && keyHost.contains(preset)) {
          nVal = Number(preset.dataset.kcPreset);
          renderKeyCalc();
          return;
        }
        if (e.target.closest('[data-kc-reset]')) {
          nVal = 5;
          renderKeyCalc();
        }
      });
      listen(inputEl, 'input', () => {
        const parsed = parseInt(inputEl.value, 10);
        if (!Number.isNaN(parsed) && parsed >= 2 && parsed <= 1000) {
          nVal = parsed;
          renderKeyCalc();
        }
      });
      listen(inputEl, 'change', () => {
        const parsed = parseInt(inputEl.value, 10);
        nVal = Number.isNaN(parsed) ? 5 : Math.max(2, Math.min(1000, parsed));
        renderKeyCalc();
      });
      renderKeyCalc();
    }

    // 17. Offline-Capable Local SHA-256 Avalanche Demonstrator (Topic 5.1.7)
    const shaHost = content.querySelector('[data-re-interactive="sha256-avalanche-sim"]');
    if (shaHost && !shaHost.dataset.simMounted) {
      shaHost.dataset.simMounted = 'true';
      // Standard FIPS 180-4 SHA-256 (synchronous pure-JS, 100% offline, verified bit-exact vs Node crypto)
      const SHA256_K = [
        0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
        0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
        0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
        0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
        0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
        0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
        0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
        0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
      ];
      const sha256Bytes = (text) => {
        const bytes = new TextEncoder().encode(text);
        const bitLen = bytes.length * 8;
        const padLen = ((bytes.length + 9 + 63) & ~63);
        const buf = new Uint8Array(padLen);
        buf.set(bytes);
        buf[bytes.length] = 0x80;
        const view = new DataView(buf.buffer);
        view.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
        view.setUint32(padLen - 4, bitLen >>> 0, false);
        let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
        let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
        const w = new Uint32Array(64);
        const rotr = (x, n) => (x >>> n) | (x << (32 - n));
        for (let off = 0; off < padLen; off += 64) {
          for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4, false);
          for (let i = 16; i < 64; i++) {
            const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
            const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
            w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
          }
          let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
          for (let i = 0; i < 64; i++) {
            const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
            const ch = (e & f) ^ (~e & g);
            const t1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
            const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
            const maj = (a & b) ^ (a & c) ^ (b & c);
            const t2 = (S0 + maj) >>> 0;
            h = g; g = f; f = e; e = (d + t1) >>> 0;
            d = c; c = b; b = a; a = (t1 + t2) >>> 0;
          }
          h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
          h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
        }
        const out = new Uint8Array(32);
        const ov = new DataView(out.buffer);
        [h0, h1, h2, h3, h4, h5, h6, h7].forEach((val, idx) => ov.setUint32(idx * 4, val, false));
        return out;
      };
      const bytesToHex = arr => Array.from(arr, b => b.toString(16).padStart(2, '0')).join('');
      const countDiffBits = (a, b) => {
        let diff = 0;
        for (let i = 0; i < a.length; i++) {
          let x = a[i] ^ b[i];
          while (x) { diff += x & 1; x >>= 1; }
        }
        return diff;
      };
      const BASE_TEXT = 'ISC2 CC 2026';
      const baseBytes = sha256Bytes(BASE_TEXT);
      const baseHex = bytesToHex(baseBytes);
      let modText = 'ISC2 CC 2026.';

      shaHost.innerHTML = `
        <div class="re-sim-header">
          <div>
            <p class="re-sim-eyebrow" lang="en">Live Offline SHA-256 · FIPS 180-4</p>
            <h4 class="re-sim-title">ทดลองปรากฏการณ์หิมะถล่ม (SHA-256 Avalanche Effect)</h4>
          </div>
          <button type="button" class="re-sim-btn re-sim-reset" data-sha-reset>Reset</button>
        </div>
        <p class="re-sim-note">แก้ไขข้อความตัวอย่างที่ไม่เป็นความลับด้านล่างเพียง 1 ตัวอักษร เพื่อดูค่าแฮช SHA-256 จริง (256 บิต / 64 ตัวอักษรฐานสิบหก) ที่คำนวณสดในเบราว์เซอร์โดยไม่ต้องต่ออินเทอร์เน็ต</p>
        <div class="re-sim-toolbar" role="group" aria-label="Sample modified inputs">
          <button type="button" class="re-sim-btn" data-sha-sample="ISC2 CC 2026." aria-pressed="true">เติมจุด (ISC2 CC 2026.)</button>
          <button type="button" class="re-sim-btn" data-sha-sample="iSC2 CC 2026" aria-pressed="false">ตัวพิมพ์เล็ก (iSC2 CC 2026)</button>
          <button type="button" class="re-sim-btn" data-sha-sample="ISC2 CC 2027" aria-pressed="false">เปลี่ยนเลขปี (ISC2 CC 2027)</button>
          <button type="button" class="re-sim-btn" data-sha-sample="ISC2 CC 2026" aria-pressed="false">เหมือนเดิม (0% diff)</button>
        </div>
        <div class="re-d5-sha-input-row">
          <label class="re-d5-sha-field">
            <span>ข้อความอ้างอิง (Original Input)</span>
            <input type="text" value="${BASE_TEXT}" readonly aria-readonly="true">
          </label>
          <label class="re-d5-sha-field">
            <span>ข้อความที่ปรับแก้ (Modified Input — ลองพิมพ์แก้เองได้)</span>
            <input type="text" maxlength="120" value="${modText}" data-sha-input aria-label="Modified sample text for SHA-256">
          </label>
        </div>
        <div data-sha-output aria-live="polite"></div>
      `;
      const modInput = shaHost.querySelector('[data-sha-input]');
      const outEl = shaHost.querySelector('[data-sha-output]');
      const renderSha = () => {
        const curBytes = sha256Bytes(modText);
        const curHex = bytesToHex(curBytes);
        const diffBits = countDiffBits(baseBytes, curBytes);
        const pct = ((diffBits / 256) * 100).toFixed(2);
        shaHost.querySelectorAll('[data-sha-sample]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.shaSample === modText)));
        const highlightedMod = curHex.split('').map((ch, idx) =>
          ch !== baseHex[idx] ? `<span class="re-d5-hex-diff">${ch}</span>` : ch
        ).join('');
        outEl.innerHTML = `
          <div class="re-d5-digest-stack">
            <div class="re-d5-digest-row">
              <span class="re-d5-digest-label">Original SHA-256: <code>${escapeHtml(BASE_TEXT)}</code></span>
              <code class="re-d5-digest-val">${baseHex}</code>
            </div>
            <div class="re-d5-digest-row">
              <span class="re-d5-digest-label">Modified SHA-256: <code>${escapeHtml(modText)}</code></span>
              <code class="re-d5-digest-val">${highlightedMod}</code>
            </div>
          </div>
          <div class="re-d5-sha-stat">
            <div class="re-d5-sha-stat-head">
              <span><strong>ความต่างระดับบิต (Bit Difference):</strong> ${diffBits} / 256 bits (${pct}%)</span>
              <span class="re-d5-sha-tag ${diffBits === 0 ? 'is-same' : 'is-changed'}">${diffBits === 0 ? 'Deterministic: ตรงกัน 100%' : 'Avalanche: เปลี่ยนแปลงทั้งสตริง'}</span>
            </div>
            <div class="re-sim-bar-wrap" aria-hidden="true"><div class="re-sim-bar-fill ${diffBits === 0 ? 'is-green' : 'is-blue'}" style="width:${pct}%"></div></div>
            <p class="re-d5-sha-caveat"><strong>ข้อสังเกตเชิงวิชาการ:</strong> การที่บิตผลลัพธ์เปลี่ยนประมาณ ~50% เป็น<strong>ค่าคาดหวังเฉลี่ยในภาพรวม (Average Expectation)</strong> ไม่ใช่คำรับประกันว่าข้อมูลทุกคู่ต้องเปลี่ยนเท่ากับหรือเกิน 50% พอดี (เช่น คู่อ้างอิง <code>ISC2 CC 2026</code> กับ <code>ISC2 CC 2026.</code> เปลี่ยน 123 / 256 บิต หรือ 48.05%)</p>
          </div>
        `;
      };
      listen(modInput, 'input', () => {
        modText = modInput.value;
        renderSha();
      });
      listen(shaHost, 'click', e => {
        const sBtn = e.target.closest('[data-sha-sample]');
        if (sBtn && shaHost.contains(sBtn)) {
          modText = sBtn.dataset.shaSample;
          modInput.value = modText;
          renderSha();
          return;
        }
        if (e.target.closest('[data-sha-reset]')) {
          modText = 'ISC2 CC 2026.';
          modInput.value = modText;
          renderSha();
        }
      });
      renderSha();
    }
  }

  function setupScrollSpy() {
    appendObjectiveNavigation();
    applyReadingLanguageMetadata();
    mountInteractiveWidgets();
    // Observe real subsection headings, not the large containing objectives.
    const domain = getActiveDomain();
    const ids = (domain.objectives || []).flatMap(obj => [objectiveAnchor(obj), ...(obj.topics || []).map(topic => topic.id)]);
    if (domain.review) ids.push(domain.review.anchorId || domain.review.id);
    headingTargets = ids.map(id => document.getElementById(id)).filter(Boolean);
    if (!restoring) updateActiveFromScroll();
  }

  function navigateTo(location, push = true) {
    if (push) persistCurrent();
    clearTimeout(scrollDebounceTimer);
    const changedDomain = selectedDomainId !== location.domainId;
    const changedView = changedDomain || selectedView(getActiveDomain()) !== selectedView(getActiveDomain(), location.anchorId);
    viewAnchor = location.anchorId;
    selectedDomainId = location.domainId;
    state.readingEdit.selectedDomainId = selectedDomainId;
    expandedDomainSet.add(selectedDomainId);
    state.readingEdit.expandedDomains = [...expandedDomainSet];
    activeScrollSpyTopicId = location.anchorId;
    if (push) writeHistory(location, 'pushState');
    closeDomainInfoPopover(false);
    closeMobileSidebar();
    if (changedView) updateContentOnly(location);
    else restoreLocation(location, beginRestore(location));
    setActiveAnchor(location.anchorId, true);
    if (push && !location.focusHeading) container.querySelector('#reading-content-pane')?.focus({ preventScroll: true });
  }

  function bindNavEvents() {
    container.querySelectorAll('[data-select-domain]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const domainId = Number(btn.getAttribute('data-select-domain'));
        if (domainId === selectedDomainId) return;
        const location = resolveReadingLocation({ hash: readingRoute(domainId), progress: loadReadingProgress() });
        navigateTo(location);
      });
    });

    // Toggle domain chevron independently without scroll/screen reset
    container.querySelectorAll('[data-toggle-domain]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const dId = parseInt(btn.getAttribute('data-toggle-domain'), 10);
        const group = container.querySelector(`.reading-nav-group[data-domain-id="${dId}"]`);
        const subTree = group?.querySelector('.reading-nav-sub-tree');

        if (expandedDomainSet.has(dId)) {
          expandedDomainSet.delete(dId);
          btn.classList.remove('expanded');
          btn.setAttribute('aria-expanded', 'false');
          group?.classList.remove('expanded');
          if (subTree) {
            subTree.classList.remove('expanded');
            subTree.hidden = true;
          }
        } else {
          expandedDomainSet.add(dId);
          btn.classList.add('expanded');
          btn.setAttribute('aria-expanded', 'true');
          group?.classList.add('expanded');
          if (subTree) {
            subTree.classList.add('expanded');
            subTree.hidden = false;
          }
        }
        state.readingEdit.expandedDomains = Array.from(expandedDomainSet);
      });
    });

    // Toggle objective chevron independently without scroll/screen reset
    container.querySelectorAll('[data-toggle-obj]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const objId = btn.getAttribute('data-toggle-obj');
        const item = container.querySelector(`.reading-nav-objective-item[data-objective-id="${objId}"]`);
        const topicsList = item?.querySelector('.reading-nav-topics');

        if (expandedObjSet.has(objId)) {
          expandedObjSet.delete(objId);
          btn.classList.remove('expanded');
          btn.setAttribute('aria-expanded', 'false');
          item?.classList.remove('expanded');
          if (topicsList) {
            topicsList.classList.remove('expanded');
            topicsList.hidden = true;
          }
        } else {
          expandedObjSet.add(objId);
          btn.classList.add('expanded');
          btn.setAttribute('aria-expanded', 'true');
          item?.classList.add('expanded');
          if (topicsList) {
            topicsList.classList.add('expanded');
            topicsList.hidden = false;
          }
        }
        state.readingEdit.expandedObjectives = Array.from(expandedObjSet);
      });
    });

    // Explicit subsection navigation starts at the target, even if it was read before.
    container.querySelectorAll('[data-scroll-to]').forEach(link => {
      link.addEventListener('click', e => {
        const anchorId = link.getAttribute('data-scroll-to');
        const route = parseReadingDeepLink(`#${anchorId}`);
        if (!route.domainId) return;
        e.preventDefault();
        navigateTo({ domainId: route.domainId, mode: 'anchor', anchorId, scrollY: 0 });
      });
    });
  }

  function bindEvents() {
    listen(container.querySelector('#reading-content-pane'), 'click', event => {
      const infoButton = event.target.closest?.('#btn-domain-info');
      if (infoButton) {
        event.preventDefault();
        toggleDomainInfoPopover();
        return;
      }
      const link = event.target.closest('a[data-objective-nav]');
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const { domainId, anchorId } = parseReadingDeepLink(link.hash);
      event.preventDefault();
      navigateTo({ domainId, anchorId, mode: 'anchor', scrollY: 0, focusHeading: true });
    });
    container.querySelector('#btn-reading-back')?.addEventListener('click', () => {
      persistCurrent();
      disposeReader();
      history.pushState(null, '', window.location.pathname + window.location.search);
      onBack();
    });
    container.querySelector('#btn-toggle-sidebar')?.addEventListener('click', () => {
      closeDomainInfoPopover(false);
      if (window.innerWidth <= 840) {
        mobileSidebarOpen = !mobileSidebarOpen;
        syncSidebarState();
        if (mobileSidebarOpen) container.querySelector('#btn-sidebar-close-mobile')?.focus({ preventScroll: true });
      } else {
        sidebarCollapsed = !sidebarCollapsed;
        state.readingEdit.sidebarCollapsed = sidebarCollapsed;
        container.querySelector('#reading-layout')?.classList.toggle('sidebar-collapsed', sidebarCollapsed);
        syncSidebarState();
      }
    });
    container.querySelector('#btn-sidebar-close-mobile')?.addEventListener('click', () => closeMobileSidebar(true));
    container.querySelector('#reading-backdrop')?.addEventListener('click', () => closeMobileSidebar(true));
    listen(window, 'keydown', event => {
      if (event.key === 'Escape' && isDomainInfoOpen()) {
        event.preventDefault();
        closeDomainInfoPopover(true);
      } else if (event.key === 'Escape' && mobileSidebarOpen) {
        event.preventDefault();
        closeMobileSidebar(true);
      } else if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
        cancelDelayedRestore();
      }
    });
    listen(window, 'wheel', cancelDelayedRestore, { passive: true });
    listen(window, 'touchstart', event => {
      if (!container.querySelector('#reading-sidebar')?.contains(event.target)) cancelDelayedRestore();
    }, { passive: true });
    listen(window, 'pointerdown', event => {
      if (isDomainInfoOpen() && !event.target.closest?.('.reading-domain-info-anchor')) {
        closeDomainInfoPopover(false);
      }
      if (event.target === document.documentElement || container.querySelector('#reading-content-pane')?.contains(event.target)) cancelDelayedRestore();
    });
    listen(window, 'resize', () => {
      if (window.innerWidth > 840) mobileSidebarOpen = false;
      syncSidebarState();
      positionDomainInfoPopover();
    }, { passive: true });
    listen(container.querySelector('#reading-sidebar'), 'focusout', event => {
      if (mobileSidebarOpen && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
        closeMobileSidebar();
      }
    });
    listen(window, 'pagehide', () => {
      persistCurrent();
      history.scrollRestoration = previousScrollRestoration;
    });
    listen(window, 'pageshow', () => { history.scrollRestoration = 'manual'; });
    listen(document, 'visibilitychange', () => { if (document.hidden) persistCurrent(); });

    const restoreRoute = () => {
      if (!isMounted()) return;
      const route = parseReadingDeepLink(location.hash);
      if (!route.isReadingRoute) return;
      const destination = resolveReadingLocation({ hash: location.hash, progress: loadReadingProgress(), historyPosition: history.state?.readingNotesEdit });
      if (destination.domainId !== selectedDomainId) navigateTo(destination, false);
      else navigateTo(destination, false);
    };
    listen(window, 'hashchange', restoreRoute);
    listen(window, 'popstate', () => {
      clearTimeout(scrollDebounceTimer);
      if (!restoring && lastSnapshot) saveReadingLocation(lastSnapshot);
      cancelDelayedRestore();
      // hashchange follows popstate; this also handles same-hash history entries.
      queueMicrotask(restoreRoute);
    });
    bindNavEvents();
  }

  function initScrollNavigation() {
    if (scrollNavCleanup) {
      scrollNavCleanup();
      scrollNavCleanup = null;
    }

    const scrollNavBtn = container.querySelector('#btn-reading-scroll-nav');
    if (!scrollNavBtn) return;

    const SCROLL_THRESHOLD = 30; // 30px threshold to prevent jitter

    function getScrollTargetInfo() {
      const pane = container.querySelector('#reading-content-pane');
      const isPaneScroll = pane && typeof window !== 'undefined' && typeof window.getComputedStyle === 'function' && window.getComputedStyle(pane).overflowY === 'auto' && pane.scrollHeight > pane.clientHeight;
      if (isPaneScroll) {
        return {
          element: pane,
          isWindow: false,
          getScrollTop: () => pane.scrollTop,
          getScrollHeight: () => pane.scrollHeight,
          getClientHeight: () => pane.clientHeight,
          scrollTo: (top, behavior) => pane.scrollTo({ top, behavior })
        };
      }
      const docEl = typeof document !== 'undefined' ? document.documentElement : null;
      return {
        element: typeof window !== 'undefined' ? window : null,
        isWindow: true,
        getScrollTop: () => (typeof window !== 'undefined' ? window.scrollY : 0) || (docEl ? docEl.scrollTop : 0) || 0,
        getScrollHeight: () => Math.max(docEl ? docEl.scrollHeight : 0, (typeof document !== 'undefined' && document.body) ? document.body.scrollHeight : 0),
        getClientHeight: () => (typeof window !== 'undefined' ? window.innerHeight : 0) || (docEl ? docEl.clientHeight : 0) || 0,
        scrollTo: (top, behavior) => {
          if (typeof window !== 'undefined') window.scrollTo({ top, behavior });
        }
      };
    }

    let currentState = null; // 'bottom' | 'top' | 'hidden'

    function updateNav() {
      const targetInfo = getScrollTargetInfo();
      const scrollHeight = targetInfo.getScrollHeight();
      const clientHeight = targetInfo.getClientHeight();
      const scrollTop = targetInfo.getScrollTop();

      const article = container.querySelector('.reading-article');
      const articleHeight = article ? (article.scrollHeight || article.offsetHeight) : 0;
      const articleOverflows = article ? (articleHeight > (clientHeight - 60)) : ((scrollHeight - clientHeight) > SCROLL_THRESHOLD);
      const canScroll = articleOverflows && ((scrollHeight - clientHeight) > SCROLL_THRESHOLD);

      if (!canScroll) {
        if (currentState !== 'hidden') {
          currentState = 'hidden';
          scrollNavBtn.classList.add('is-hidden');
          scrollNavBtn.setAttribute('aria-hidden', 'true');
          scrollNavBtn.tabIndex = -1;
        }
        return;
      }

      scrollNavBtn.classList.remove('is-hidden');
      scrollNavBtn.removeAttribute('aria-hidden');
      scrollNavBtn.tabIndex = 0;

      const isAtTop = scrollTop <= SCROLL_THRESHOLD;
      const newState = isAtTop ? 'bottom' : 'top';

      if (currentState !== newState) {
        currentState = newState;
        if (newState === 'bottom') {
          // State 1: At top -> Downward arrow -> Go to bottom
          scrollNavBtn.innerHTML = `
            <svg class="reading-scroll-nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <polyline points="19 12 12 19 5 12"></polyline>
            </svg>
          `;
          scrollNavBtn.setAttribute('aria-label', 'Go to bottom');
          scrollNavBtn.setAttribute('title', 'Go to bottom');
        } else {
          // State 2: Scrolled away -> Upward arrow -> Back to top
          scrollNavBtn.innerHTML = `
            <svg class="reading-scroll-nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="12" y1="19" x2="12" y2="5"></line>
              <polyline points="5 12 12 5 19 12"></polyline>
            </svg>
          `;
          scrollNavBtn.setAttribute('aria-label', 'Back to top');
          scrollNavBtn.setAttribute('title', 'Back to top');
        }
      }
    }

    updateScrollNavState = updateNav;

    function handleClick(e) {
      e.preventDefault();
      const targetInfo = getScrollTargetInfo();
      const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior = prefersReducedMotion ? 'auto' : 'smooth';

      if (currentState === 'bottom') {
        targetInfo.scrollTo(targetInfo.getScrollHeight(), behavior);
      } else if (currentState === 'top') {
        targetInfo.scrollTo(0, behavior);
      }
    }

    scrollNavBtn.addEventListener('click', handleClick);

    let ticking = false;
    function onScroll() {
      if (!ticking) {
        if (typeof window !== 'undefined' && window.requestAnimationFrame) {
          window.requestAnimationFrame(() => {
            updateNav();
            ticking = false;
          });
        } else {
          updateNav();
          ticking = false;
        }
        ticking = true;
      }

      if (!isMounted() || restoring) return;
      updateActiveFromScroll();
      lastSnapshot = snapshotLocation();
      // History positions are per entry; passive scrolling must not add entries.
      writeHistory(lastSnapshot);
      clearTimeout(scrollDebounceTimer);
      scrollDebounceTimer = setTimeout(() => persistCurrent(), 300);
    }

    const currentTarget = getScrollTargetInfo();
    const eventTarget = currentTarget.isWindow ? (typeof window !== 'undefined' ? window : null) : currentTarget.element;
    if (eventTarget) {
      eventTarget.addEventListener('scroll', onScroll, { passive: true });
    }
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', onScroll, { passive: true });
    }

    let resizeObserver = null;
    const contentPane = container.querySelector('#reading-content-pane');
    if (typeof ResizeObserver !== 'undefined' && contentPane) {
      resizeObserver = new ResizeObserver(() => {
        updateNav();
      });
      resizeObserver.observe(contentPane);
    }

    // Initial evaluation
    updateNav();

    scrollNavCleanup = () => {
      if (scrollDebounceTimer) clearTimeout(scrollDebounceTimer);
      scrollNavBtn.removeEventListener('click', handleClick);
      if (eventTarget) {
        eventTarget.removeEventListener('scroll', onScroll);
      }
      if (typeof window !== 'undefined') {
        window.removeEventListener('resize', onScroll);
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      updateScrollNavState = null;
    };
  }

  renderFullView();
  if (!parseReadingDeepLink(window.location.hash).isReadingRoute) writeHistory(initialLocation, 'pushState');
  removalObserver = new MutationObserver(() => { if (!isMounted()) disposeReader(); });
  removalObserver.observe(container, { childList: true });
  return { dispose: disposeReader };
}
