/**
 * Lightweight Reading Notes progress summary helper for Home resume cards.
 * Uses only the lightweight domain outline metadata modules (no markdown/widget runtime).
 */

import { domain1Metadata, domain1Objectives } from '../../content/isc2-cc-2026/reading/domain-1.js';
import { domain2Metadata, domain2Objectives, domain2Review } from '../../content/isc2-cc-2026/reading/domain-2.js';
import { domain3Metadata, domain3Objectives, domain3Review } from '../../content/isc2-cc-2026/reading/domain-3.js';
import { domain4Metadata, domain4Objectives, domain4Review } from '../../content/isc2-cc-2026/reading/domain-4.js';
import { domain5Metadata, domain5Objectives, domain5Review } from '../../content/isc2-cc-2026/reading/domain-5.js';

const READING_OUTLINE = [
  { id: 1, meta: domain1Metadata, objectives: domain1Objectives, review: null },
  { id: 2, meta: domain2Metadata, objectives: domain2Objectives, review: domain2Review },
  { id: 3, meta: domain3Metadata, objectives: domain3Objectives, review: domain3Review },
  { id: 4, meta: domain4Metadata, objectives: domain4Objectives, review: domain4Review },
  { id: 5, meta: domain5Metadata, objectives: domain5Objectives, review: domain5Review }
];

// Build flat ordered anchors across Domains 1..5 for truthful reading progress calculation
const ORDERED_UNITS = READING_OUTLINE.flatMap(domain => {
  const units = [];
  for (const obj of (domain.objectives || [])) {
    for (const topic of (obj.topics || [])) {
      units.push({
        domainId: domain.id,
        objectiveId: obj.id,
        anchorId: topic.id,
        objectiveAnchorId: obj.anchorId || `obj-${obj.id.replace('.', '-')}`,
        label: topic.title
      });
    }
  }
  if (domain.review) {
    units.push({
      domainId: domain.id,
      objectiveId: null,
      anchorId: domain.review.anchorId || domain.review.id || `domain-${domain.id}-review`,
      objectiveAnchorId: null,
      label: domain.review.title || `Domain ${domain.id} Review`
    });
  }
  return units;
});

/**
 * Formats a persisted Reading Notes progress record into display metadata for a Resume card.
 * @param {Object|null} progress - Validated record from loadStoredReadingProgress()
 * @returns {Object|null}
 */
export function buildReadingResumeSummary(progress) {
  if (!progress || typeof progress !== 'object') return null;

  const domainId = Number(progress.lastDomainId) || 1;
  const domainEntry = READING_OUTLINE.find(d => d.id === domainId) || READING_OUTLINE[0];
  const domainSaved = progress.domains?.[domainId] || progress.domains?.[String(domainId)] || null;

  const anchorId = progress.lastTopicId || domainSaved?.lastTopicId || null;
  const objectiveId = domainSaved?.lastObjectiveId || null;

  let locationLabel = null;
  let unitIndex = -1;

  if (anchorId) {
    unitIndex = ORDERED_UNITS.findIndex(u => u.domainId === domainEntry.id && u.anchorId === anchorId);
    if (unitIndex >= 0) {
      locationLabel = ORDERED_UNITS[unitIndex].label;
    } else if (domainEntry.review) {
      const reviewTopic = (domainEntry.review.topics || []).find(t => t.id === anchorId);
      if (reviewTopic) {
        locationLabel = reviewTopic.title;
        unitIndex = ORDERED_UNITS.findIndex(u => u.domainId === domainEntry.id && u.objectiveId === null);
      }
    }

    if (!locationLabel) {
      const matchedObj = (domainEntry.objectives || []).find(
        obj => (obj.anchorId || `obj-${obj.id.replace('.', '-')}`) === anchorId
      );
      if (matchedObj) {
        locationLabel = matchedObj.title;
        unitIndex = ORDERED_UNITS.findIndex(u => u.domainId === domainEntry.id && u.objectiveId === matchedObj.id);
      }
    }
  }

  if (!locationLabel && objectiveId) {
    const matchedObj = (domainEntry.objectives || []).find(obj => obj.id === objectiveId);
    locationLabel = matchedObj ? matchedObj.title : `Objective ${objectiveId}`;
    unitIndex = ORDERED_UNITS.findIndex(u => u.domainId === domainEntry.id && u.objectiveId === objectiveId);
  }

  if (unitIndex < 0) {
    unitIndex = ORDERED_UNITS.findIndex(u => u.domainId === domainEntry.id);
  }

  if (!locationLabel) {
    const firstObj = domainEntry.objectives?.[0];
    locationLabel = firstObj ? firstObj.title : `Domain ${domainEntry.id}`;
  }

  const totalUnits = ORDERED_UNITS.length || 1;
  const progressPercent = Math.min(100, Math.max(2, Math.round(((Math.max(0, unitIndex) + 1) / totalUnits) * 100)));
  const updatedAtMs = typeof progress.updatedAt === 'string'
    ? (Date.parse(progress.updatedAt) || 0)
    : (typeof progress.updatedAt === 'number' ? progress.updatedAt : 0);

  return {
    domainId: domainEntry.id,
    domainTitle: domainEntry.meta?.title || `Domain ${domainEntry.id}`,
    domainShortTitle: domainEntry.meta?.shortTitle || `Domain ${domainEntry.id}`,
    anchorId,
    locationLabel,
    progressPercent,
    updatedAtMs
  };
}
