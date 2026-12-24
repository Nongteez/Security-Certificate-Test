import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { batches, parseBatch } from './domain2-import150-source.mjs';
import { v2Explanations } from './domain2-import150-explanations-v2.mjs';
import { v3Explanations } from './domain2-import150-explanations-v3.mjs';
import { v4Explanations } from './domain2-import150-explanations-v4.mjs';

export const bankPath = 'data/certs/isc2/cc/versions/next-bank/questions/domain-2.js';
export const metadataPath = 'data/certs/isc2/cc/versions/next-bank/question-metadata.json';
export const coveragePath = 'docs/reviews/domain2-import150-coverage.json';
export const sha = s => createHash('sha256').update(s).digest('hex');

export const oldHeader = [
  ' * 50 original practice items: 40 existing IDs refined and 10 coverage additions.',
  ' * Editorial difficulty: Easy 15 / Medium 28 / Hard 7. Not official exam items.'
];
export const newHeader = [
  ' * 200 practice items: 50 prior plus 150 user-supplied Domain 2 items (interleaved).',
  ' * Source/editorial difficulty — Prior 50: Easy 15 / Medium 28 / Hard 7; Added 150: Easy 65 / Easy–Medium 50 / Medium 35. Not official exam items.'
];

const letters = 'ABCD';
const levels = { 'Easy': 'easy', 'Easy–Medium': 'easy-medium', 'Medium': 'medium' };
const explanationByBatch = {
  'v2-50': v2Explanations,
  'v3-50': v3Explanations,
  'v4-50': v4Explanations,
};

// Map each Domain 2 source topic/question to the official ISC2 CC 2026 Domain 2 objective (2.1-2.4)
const aiContinuityKeys = new Set([
  'v2-50:24', 'v2-50:37',
  'v3-50:13', 'v3-50:17',
  'v4-50:7',
]);

export function mapObjective(r) {
  switch (r.topic) {
    case 'Framework':
    case 'NIST':
    case 'GRC':
    case 'Risk':
      return '2.1';
    case 'BCDR':
      return '2.2';
    case 'AI':
      return aiContinuityKeys.has(`${r.batch}:${r.number}`) ? '2.2' : '2.1';
    case 'Social':
    case 'Awareness':
    case 'Password':
      return '2.3';
    case 'Metrics':
    case 'Reporting':
    case 'Consistency':
    case 'Incident':
      return '2.4';
    default:
      throw new Error(`Unmapped Domain 2 topic: ${r.topic} (${r.batch} Q${r.number})`);
  }
}

export function buildQuestions() {
  const added = [];
  const metadata = [];
  const reviews = [];

  for (const b of batches) {
    const { records, source } = parseBatch(b);
    const exps = explanationByBatch[b.key];
    assert.equal(exps.length, b.count, `${b.key}: explanation count mismatch`);

    for (const r of records) {
      const exp = exps[r.number - 1];
      assert.ok(exp && Array.isArray(exp.reasons) && exp.reasons.length === 4, `${b.key} Q${r.number}: invalid reasons`);
      assert.ok(typeof exp.tip === 'string' && exp.tip.length > 10, `${b.key} Q${r.number}: invalid EN tip`);
      assert.ok(exp.reasons.every(t => typeof t === 'string' && t.length > 15 && !/undefined|[ก-๙]/.test(t)), `${b.key} Q${r.number}: invalid EN reason text`);

      const en = exp.reasons;
      const difficulty = levels[r.source_difficulty];
      assert.ok(difficulty, `${b.key} Q${r.number}: unmapped difficulty ${r.source_difficulty}`);

      const q = {
        id: r.id,
        dom: 2,
        difficulty,
        question: r.question,
        options: r.options,
        correct_idx: r.correct_idx,
        explanation: en.map((s, j) => `${letters[j]}. ${j === r.correct_idx ? 'Correct' : 'Incorrect'}: ${s}`).join('\n'),
        short_explanation_en: en[r.correct_idx],
        question_th: r.question_th,
        options_th: r.options_th,
        explanation_th: r.reasons_th.map((s, j) => `${letters[j]}. ${j === r.correct_idx ? 'ถูก' : 'ผิด'}: ${s}`).join('\n'),
        explanation_detail: {
          correct: {
            en: en[r.correct_idx],
            th: r.reasons_th[r.correct_idx],
          },
          incorrect: en.flatMap((s, j) => j === r.correct_idx ? [] : [{
            letter: letters[j],
            text_en: s,
            text_th: r.reasons_th[j],
          }]),
          exam_tip: {
            en: exp.tip,
            th: r.memory_tip,
          },
        },
        vocabulary: r.vocabulary,
      };

      const objective = mapObjective(r);
      assert.match(objective, /^2\.[1-4]$/);

      const review = {
        id: q.id,
        batch: r.batch,
        source_number: r.number,
        source_key: letters[r.correct_idx],
        final_key: letters[r.correct_idx],
        answer_verdict: 'confirmed',
        bilingual_review: 'Reviewed EN/TH stem, option meanings, arithmetic/standard accuracy, and keyed answer. Source Thai option reasons, vocabulary, and Thai exam tip retained; handcrafted English per-option distinctions and English exam tip added.',
        editorial_changes: [],
      };

      metadata.push({
        id: q.id,
        domain: 2,
        objective,
        target: q.question,
        source: {
          path: r.source_path,
          line: r.source_line,
          heading: r.source_heading,
          question: `${r.batch}-${String(r.number).padStart(3, '0')}`,
        },
        source_start: r.source_line,
        source_end: r.source_end,
        source_sha256: sha(source),
        topic: r.topic,
        difficulty_estimate: q.difficulty,
        source_difficulty: r.source_difficulty,
        supporting_claim: q.short_explanation_en,
        provenance: 'User-supplied supplemental bilingual practice item; source stems, options, keys, Thai reasons, vocabulary, and Thai tips retained verbatim (markdown escapes normalized). Handcrafted English per-option explanations and English exam tips added. Objective mapping is editorial, not an official exam prediction.',
        review_status: 'Model-assisted technical and bilingual desk review; independent qualified human acceptance and calibrated difficulty not claimed.',
        review: { date: '2026-12-25', record: coveragePath, ...review },
      });

      added.push(q);
      reviews.push(review);
    }
  }

  return { added, metadata, reviews };
}

export function roundRobin(groups) {
  const queues = groups.map(g => g.slice());
  const out = [];
  while (queues.some(g => g.length)) {
    for (const g of queues) {
      if (g.length) out.push(g.shift());
    }
  }
  return out;
}

export function arrange(old, fresh) {
  assert.equal(old.length, 50);
  assert.equal(fresh.length, 150);

  const easyNew = roundRobin(batches.map(b => fresh.filter(r => r.batch === b.key && r.q.difficulty === 'easy')));
  const otherNew = roundRobin(batches.map(b => fresh.filter(r => r.batch === b.key && r.q.difficulty !== 'easy')));
  assert.equal(easyNew.length, 65);
  assert.equal(otherNew.length, 85);

  // Build 150-item new stream: gentle 3-Easy opening followed by proportional spread of Easy & non-Easy across all 3 source batches
  const newStream = [
    easyNew[0], easyNew[1], easyNew[2],
    otherNew[0], easyNew[3],
  ];
  let oi = 1;
  for (let i = 0; i < 61; i++) {
    const n = Math.floor((i + 1) * 84 / 61) - Math.floor(i * 84 / 61);
    newStream.push(...otherNew.slice(oi, oi + n), easyNew[4 + i]);
    oi += n;
  }
  assert.equal(oi, 85);
  assert.equal(newStream.length, 150);

  // Interleave prior 50 evenly across the full 200-question bank: 3 new items then 1 prior item (50 cycles = 200 items)
  // Preserves exact relative order of all 50 prior items while opening with 3 Easy new items -> prior[0].
  const ordered = [];
  for (let k = 0; k < 50; k++) {
    ordered.push(newStream[3 * k], newStream[3 * k + 1], newStream[3 * k + 2], old[k]);
  }
  assert.equal(ordered.length, 200);
  return ordered;
}

function publish() {
  const { added, metadata: addedMeta, reviews } = buildQuestions();

  const text = fs.readFileSync(bankPath, 'utf8');
  const start = text.indexOf('[');
  const end = text.lastIndexOf(']');
  const old = [...text.slice(start + 1, end).matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)]
    .map(m => ({ raw: m[0], q: JSON.parse(m[0]) }));
  assert.equal(old.length, 50, 'Unexpected or already imported baseline; refusing to overwrite.');

  const protectedPaths = [];
  for (const version of ['2026', 'next-bank']) {
    for (let d = 1; d <= 5; d++) {
      if (version !== 'next-bank' || d !== 2) {
        protectedPaths.push(`data/certs/isc2/cc/versions/${version}/questions/domain-${d}.js`);
      }
    }
  }
  for (let d = 1; d <= 5; d++) {
    protectedPaths.push(`content/isc2-cc-2026/vocabulary/domain-${d}.json`);
  }
  protectedPaths.push(
    'js/core/quiz-engine.js',
    'js/core/question-loader.js',
    'js/core/storage.js',
    'js/core/study-answers.js',
    ...batches.map(b => parseBatch(b).path)
  );
  const protectedHashes = Object.fromEntries(protectedPaths.map(p => [p, sha(fs.readFileSync(p))]));

  const all = [];
  for (let d = 1; d <= 5; d++) {
    const raw = fs.readFileSync(`data/certs/isc2/cc/versions/next-bank/questions/domain-${d}.js`, 'utf8');
    all.push(...JSON.parse(raw.slice(raw.indexOf('['), raw.lastIndexOf(']') + 1)));
  }
  assert.equal(all.length, 850);
  assert.ok(added.every(q => !all.some(a => a.id === q.id)), 'ID collision');

  const normalize = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  for (const field of ['question', 'question_th']) {
    const seen = new Set(all.map(q => normalize(q[field])));
    for (const q of added) {
      assert.ok(!seen.has(normalize(q[field])), `Duplicate ${field}: ${q.id}`);
      seen.add(normalize(q[field]));
    }
  }

  const nl = text.includes('\r\n') ? '\r\n' : '\n';
  const fresh = added.map((q, i) => ({
    q,
    batch: reviews[i].batch,
    raw: JSON.stringify(q, null, 2).split('\n').map(l => '  ' + l).join(nl),
  }));
  const ordered = arrange(old, fresh);
  assert.deepEqual(ordered.filter(r => r.q.id < 1734).map(r => r.q), old.map(r => r.q));

  const oldHeaderBlock = oldHeader.join(nl);
  const newHeaderBlock = newHeader.join(nl);
  assert.ok(text.includes(oldHeaderBlock), 'Baseline Domain 2 header comment not found');

  const output = (text.slice(0, start + 1) + nl + ordered.map(r => r.raw).join(',' + nl) + nl + text.slice(end))
    .replace(oldHeaderBlock, newHeaderBlock);

  const mt = fs.readFileSync(metadataPath, 'utf8');
  const meta = JSON.parse(mt);
  const me = mt.lastIndexOf(']');
  assert.equal(meta.length, 850);
  const metaNl = mt.includes('\r\n') ? '\r\n' : '\n';
  const addedMetaBlock = JSON.stringify(addedMeta, null, 2).slice(2, -2).split('\n').join(metaNl);
  const metadataOutput = mt.slice(0, me).trimEnd() + ',' + metaNl + addedMetaBlock + metaNl + mt.slice(me);
  assert.deepEqual(JSON.parse(metadataOutput).slice(0, 850), meta);

  const report = {
    date: '2026-12-25',
    added: 150,
    domain2_total: 200,
    current_total: 1000,
    sources: batches.map(b => {
      const p = parseBatch(b);
      return { batch: b.key, path: p.path, count: b.count, sha256: sha(p.source), first_id: b.firstId };
    }),
    difficulty_counts: { easy: 65, 'easy-medium': 50, medium: 35 },
    objective_counts: addedMeta.reduce((acc, m) => ((acc[m.objective] = (acc[m.objective] || 0) + 1), acc), {}),
    baseline_domain2_sha256: sha(text),
    baseline_metadata_records_sha256: sha(JSON.stringify(meta)),
    protected_hashes: protectedHashes,
    arrangement: 'Even 3-new : 1-prior interleaving across all 200 questions (50 cycles), preserving the exact relative order of all 50 prior items. Within the 150 new items, V2/V3/V4 are round-robin mixed with a 3-Easy opening followed by proportional distribution of remaining 61 Easy and 84 non-Easy items.',
    records: reviews,
  };

  fs.writeFileSync(bankPath, output);
  fs.writeFileSync(metadataPath, metadataOutput);
  fs.writeFileSync(coveragePath, JSON.stringify(report, null, 2) + '\n');

  for (const [p, hash] of Object.entries(protectedHashes)) {
    assert.equal(sha(fs.readFileSync(p)), hash, `Protected file changed: ${p}`);
  }

  console.log('Added 150. Domain 2: 200 / Current total: 1000. Easy 65 / Easy-Medium 50 / Medium 35. Prior 50 interleaved 3:1 and preserved byte-for-byte.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) publish();
