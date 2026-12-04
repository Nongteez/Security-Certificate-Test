import { parseMarkdown } from './markdown-parser.js';

const cache = new Map();
const metadataModules = {
  1: () => import('../../content/isc2-cc-2026/reading/domain-1.js'),
  2: () => import('../../content/isc2-cc-2026/reading/domain-2.js'),
  3: () => import('../../content/isc2-cc-2026/reading/domain-3.js'),
  4: () => import('../../content/isc2-cc-2026/reading/domain-4.js'),
  5: () => import('../../content/isc2-cc-2026/reading/domain-5.js')
};

async function readMarkdown(url) {
  if (typeof window === 'undefined') {
    const { readFile } = await import('node:fs/promises');
    return readFile(url, 'utf8');
  }
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not load Edit notes (HTTP ${response.status})`);
  return response.text();
}

export function getDomainReadingEditCached(domainId) {
  return cache.get(Number(domainId)) ?? null;
}

export async function loadDomainReadingEdit(domainId) {
  const id = Number(domainId);
  if (!Object.hasOwn(metadataModules, id)) return { id, published: false };
  const cached = getDomainReadingEditCached(id);
  if (cached) return cached;

  const key = `domain${id}`;
  const url = new URL(`../../content/isc2-cc-2026/reading-edit/domain-${id}.md`, import.meta.url);
  const [metadata, rawMarkdown] = await Promise.all([metadataModules[id](), readMarkdown(url)]);
  const data = {
    ...metadata[`${key}Metadata`],
    objectives: metadata[`${key}Objectives`],
    review: metadata[`${key}Review`],
    rawMarkdown,
    renderedHtml: parseMarkdown(rawMarkdown)
  };
  cache.set(id, data);
  return data;
}

export function clearReadingEditCache() {
  cache.clear();
}
