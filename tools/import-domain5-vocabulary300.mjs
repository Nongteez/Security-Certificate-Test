import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createPlan, sourcePath } from './domain5-vocabulary300-plan.mjs';
import { definitions, acronyms, scenarioVocabularyIds } from './domain5-vocabulary300-definitions.mjs';
import { corrections } from './domain5-vocabulary300-corrections.mjs';

const dir = 'content/isc2-cc-2026/vocabulary';
const sha = s => createHash('sha256').update(s).digest('hex');

const { text, plan } = createPlan();
assert.equal(plan.length, 300, 'Expected exactly 300 source items');

const datasets = Object.fromEntries(
  [1, 2, 3, 4, 5].map(d => [d, JSON.parse(fs.readFileSync(`${dir}/domain-${d}.json`, 'utf8'))])
);
assert.equal(datasets[5].entries.length, 35, 'Unexpected or already imported Domain 5 baseline; refusing to overwrite.');

const all = new Map(Object.values(datasets).flatMap(d => d.entries).map(e => [e.id, e]));
const originals = new Map([...all].map(([id, e]) => [id, structuredClone(e)]));

const protectedPaths = [
  sourcePath,
  'data/certs/isc2/cc/versions/next-bank/question-metadata.json',
  'js/core/quiz-engine.js',
  'js/core/question-loader.js',
  'js/core/vocabulary-loader.js',
  'js/ui/screen-vocabulary.js',
];
for (const version of ['2026', 'next-bank']) {
  for (let d = 1; d <= 5; d++) {
    protectedPaths.push(`data/certs/isc2/cc/versions/${version}/questions/domain-${d}.js`);
  }
}
const protectedHashes = Object.fromEntries(protectedPaths.map(p => [p, sha(fs.readFileSync(p))]));
const sourceHash = sha(text);

const provenance = r => ({
  source_id: 'USER-ISC2-CC-2026-D5-VOCAB-300',
  locator: r.source_id,
  path: sourcePath,
  line: r.line,
  source_sha256: sourceHash,
});

const adds = plan.filter(r => r.action === 'add');
assert.equal(adds.length, 215, 'Expected 215 new additions');

for (const r of adds) {
  const def = definitions[r.source_id];
  assert.ok(def, `Missing definition for ${r.source_id} (${r.term})`);
  assert.ok(!all.has(r.target), `Duplicate target ID ${r.target}`);
  const [definition_en, explanation_th, example_en, example_th, exam_relevance, exam_relevance_th, confused_with = []] = def;
  const acr = acronyms[r.source_id] || null;
  const category = r.objective === 'exam_strategy'
    ? 'exam_language'
    : acr
      ? 'acronym'
      : scenarioVocabularyIds.has(r.source_id)
        ? 'scenario_vocabulary'
        : 'core_term';

  const keywords = [r.term, r.pronunciation_th];
  if (acr && !keywords.includes(acr[1])) keywords.push(acr[1]);

  const entry = {
    id: r.target,
    term: r.term,
    acronym: acr?.[0] || null,
    full_form: acr?.[1] || null,
    thai_meaning: r.thai_meaning,
    definition_en,
    explanation_th,
    category,
    domain: 5,
    objective: r.objective,
    exam_relevance,
    exam_relevance_th,
    example_en,
    example_th,
    confused_with,
    keywords,
    sources: [provenance(r)],
    source_status: 'supplemental',
    review_status: 'needs_human_review',
    pronunciation_th: r.pronunciation_th,
  };

  datasets[5].entries.push(entry);
  all.set(entry.id, entry);
}

const correctionLog = [];
for (const [id, patch] of Object.entries(corrections)) {
  const e = all.get(id);
  assert.ok(e, `Missing correction target ${id}`);
  const before = {};
  for (const k of Object.keys(patch)) before[k] = e[k];
  Object.assign(e, patch);
  e.review_status = 'needs_human_review';
  e.sources.push({
    source_id: 'D5-VOCAB-300-DESK-REVIEW',
    locator: 'docs/reviews/domain5-vocabulary300-import.md',
  });
  correctionLog.push({ id, term: e.term, before, after: patch });
}

const searchable = e =>
  [e.term, e.acronym, e.full_form, e.thai_meaning, e.definition_en, e.explanation_th, ...(e.keywords || [])]
    .filter(Boolean)
    .map(s => s.toLowerCase());

const aliasLog = [];
for (const r of plan.filter(r => r.action === 'reuse')) {
  const e = all.get(r.target);
  assert.ok(e, `Missing reuse target ${r.target}`);
  if (!searchable(e).some(s => s.includes(r.term.toLowerCase()))) {
    e.keywords.push(r.term);
    aliasLog.push({ source_id: r.source_id, id: e.id, alias: r.term });
  }
}

const changed = [];
for (let d = 1; d <= 5; d++) {
  const data = datasets[d];
  const actual = data.entries.reduce((acc, e) => ((acc[e.category] = (acc[e.category] || 0) + 1), acc), {});
  const hasChanges = data.entries.some(e => !originals.has(e.id) || JSON.stringify(e) !== JSON.stringify(originals.get(e.id)));
  if (!hasChanges) continue;
  data.total_entries = data.entries.length;
  data.categories_summary = {
    core_term: actual.core_term || 0,
    acronym: actual.acronym || 0,
    confusing_term: actual.confusing_term || 0,
    scenario_vocabulary: actual.scenario_vocabulary || 0,
    exam_language: actual.exam_language || 0,
  };
  data.last_updated = '2026-12-21';
  fs.writeFileSync(`${dir}/domain-${d}.json`, JSON.stringify(data, null, 2) + '\n');
  changed.push(d);
}

assert.equal(datasets[5].total_entries, 250);
const combinedTotal = Object.values(datasets).reduce((n, d) => n + d.entries.length, 0);
assert.equal(combinedTotal, 972);

const entryChanges = [...all.values()]
  .filter(e => originals.has(e.id) && JSON.stringify(e) !== JSON.stringify(originals.get(e.id)))
  .map(e => ({
    id: e.id,
    fields: Object.keys(e).filter(k => JSON.stringify(e[k]) !== JSON.stringify(originals.get(e.id)[k])),
  }));

const coverage = plan.map(r => ({
  source_id: r.source_id,
  term: r.term,
  objective: r.objective,
  target: r.target,
  action: r.action,
  match_rule: r.match_rule,
  source_line: r.line,
  corrected_existing: !!corrections[r.target],
}));

const report = {
  date: '2026-12-21',
  source: sourcePath,
  source_sha256: sourceHash,
  input_count: 300,
  added_count: adds.length,
  reused_count: 300 - adds.length,
  corrected_existing_count: correctionLog.length,
  domain5_total: datasets[5].entries.length,
  all_domains_total: combinedTotal,
  changed_domains: changed,
  corrections: correctionLog,
  search_aliases: aliasLog,
  existing_changes: entryChanges,
  coverage,
  protected_hashes: protectedHashes,
};
fs.writeFileSync('docs/reviews/domain5-vocabulary300-coverage.json', JSON.stringify(report, null, 2) + '\n');

const supplementPath = `${dir}/supplemental-candidates.md`;
fs.appendFileSync(
  supplementPath,
  '\n\n## Domain 5 user vocabulary expansion — 2026-12-21\n\n' +
    `The following ${adds.length} entries are published as supplemental, not as an official ISC2 term list or human-approved curriculum. ` +
    `Source: \`${sourcePath}\`. The full 300-row reuse/add mapping is in \`docs/reviews/domain5-vocabulary300-coverage.json\`.\n\n` +
    '| Entry | Term | Source item |\n| --- | --- | --- |\n' +
    adds.map(r => `| ${r.target} | ${r.term} | ${r.source_id} |`).join('\n') +
    '\n'
);

for (const [p, hash] of Object.entries(protectedHashes)) {
  assert.equal(sha(fs.readFileSync(p)), hash, `Protected file changed: ${p}`);
}

console.log(JSON.stringify({
  added: adds.length,
  reused: 300 - adds.length,
  corrected: correctionLog.length,
  aliasEnrichments: aliasLog.length,
  domain5: datasets[5].entries.length,
  total: combinedTotal,
  changedDomains: changed,
}));
