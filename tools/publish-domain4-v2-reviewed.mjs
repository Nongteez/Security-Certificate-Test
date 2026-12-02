// Publish the explicitly requested editorial review; raw supplied Markdown stays intact.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

const reviewedRoot = 'content/isc2-cc-2026/questions/domain4-v2-reviewed';
const parts = ['001-045.json', '046-090.json', '091-130.json'];
const records = parts.flatMap(part => JSON.parse(fs.readFileSync(`${reviewedRoot}/${part}`, 'utf8')))
  .sort((a, b) => a.question.id - b.question.id);
const sourcePaths = [
  'ISC2 Update 2026/Domain 4/ISC2_CC_Domain4_V2_100.md',
  'ISC2 Update 2026/Domain 4/ISC2_CC_Domain4_V2_Supplement_30.md'
];
const sources = sourcePaths.flatMap(path => {
  const text = fs.readFileSync(path, 'utf8');
  const sha256 = createHash('sha256').update(text).digest('hex');
  return [...text.matchAll(/^## (D4-V2-(\d{3}))\r?\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)].map(match => {
    const [, source_id, number, body] = match;
    const field = name => body.match(new RegExp(`\\*\\*${name}:\\*\\* (.+)`))[1].trim();
    const start = text.slice(0, match.index).split('\n').length;
    return { source_id, number: Number(number), body, path, sha256, field,
      start, end: start + match[0].trimEnd().split('\n').length - 1 };
  });
});
assert.equal(records.length, 130);
assert.equal(sources.length, 130);
const expectedKeys = ['id', 'dom', 'question', 'options', 'correct_idx', 'explanation',
  'short_explanation_en', 'question_th', 'options_th', 'explanation_th', 'explanation_detail'].sort();
for (const [index, record] of records.entries()) {
  const q = record.question, audit = record.audit, source = sources[index];
  assert.equal(record.source_id, source.source_id);
  assert.equal(q.id, 1134 + index);
  assert.equal(q.dom, 4);
  assert.deepEqual(Object.keys(q).sort(), expectedKeys);
  assert.ok(Number.isInteger(q.correct_idx) && q.correct_idx >= 0 && q.correct_idx < 4);
  for (const options of [q.options, q.options_th]) {
    assert.equal(options.length, 4);
    assert.equal(new Set(options).size, 4);
    assert.ok(options.every(text => typeof text === 'string' && text.trim()));
  }
  assert.equal(audit.source_key, source.field('Correct Answer'));
  assert.equal(audit.final_key, 'ABCD'[q.correct_idx]);
  assert.equal(audit.answer_verdict, audit.source_key === audit.final_key ? 'confirmed' : 'corrected');
  assert.ok(Array.isArray(audit.changes));
  assert.ok(audit.sources.length > 0);
  for (const ref of audit.sources) assert.ok(/^https:\/\//.test(ref.url) && ref.title && ref.claim);
  const detail = q.explanation_detail;
  assert.equal(detail.incorrect.length, 3);
  assert.deepEqual(detail.incorrect.map(item => item.letter), [...'ABCD'].filter((_, i) => i !== q.correct_idx));
  for (const language of ['en', 'th']) {
    const reasons = [detail.correct[language], ...detail.incorrect.map(r => r[`text_${language}`])];
    assert.ok(reasons.every(text => typeof text === 'string' && text.trim().length > 20), record.source_id);
    assert.ok(detail.exam_tip?.[language]?.trim(), `${record.source_id} takeaway ${language}`);
    const flat = language === 'en' ? q.explanation : q.explanation_th;
    assert.ok(reasons.every(reason => flat.includes(reason)), `${record.source_id} flat ${language}`);
  }
  assert.equal(q.short_explanation_en, detail.correct.en);
}

const bankPath = 'data/certs/isc2/cc/versions/next-bank/questions/domain-4.js';
const bankText = fs.readFileSync(bankPath, 'utf8');
const previousBank = JSON.parse(bankText.slice(bankText.indexOf('['), bankText.lastIndexOf(']') + 1));
const retained = previousBank.filter(q => q.id < 1134 || q.id > 1263);
assert.equal(retained.length, 41, 'Unexpected existing Domain 4 items: avoid dropping concurrent work');
const publishedPositions = new Map(previousBank.map((q, index) => [q.id, index]));
const finalBank = [...retained, ...records.map(r => r.question)]
  .sort((a, b) => (publishedPositions.get(a.id) ?? Infinity) - (publishedPositions.get(b.id) ?? Infinity));
const header = `/**
 * ISC2 CC September 2026 - Domain 4: Networking and Cloud Security Concepts
 * 171 original practice questions: 41 existing plus 130 user-supplied V2 items.
 * D4-V2-001..130 map to IDs 1134..1263; reviewed source records are under
 * content/isc2-cc-2026/questions/domain4-v2-reviewed/.
 * Bilingual/technical model desk review; qualified human acceptance is not claimed.
 * These are not actual ISC2 examination questions.
 */\n\n`;
const finalBankText = `${header}const questions = ${JSON.stringify(finalBank, null, 2)};\n\nexport default questions;\n`;

const metadataPath = 'data/certs/isc2/cc/versions/next-bank/question-metadata.json';
const metadataText = fs.readFileSync(metadataPath, 'utf8');
const originalMetadata = JSON.parse(metadataText);
const keepMetadata = originalMetadata.filter(m => m.id < 1134 || m.id > 1263);
assert.equal(new Set(keepMetadata.map(m => m.id)).size, keepMetadata.length, 'Duplicate unrelated metadata');
const topics = { VPN: '4.1', IoT: '4.1', ICS: '4.1', Firewall: '4.1', Wireless: '4.1', Segmentation: '4.2',
  Microsegmentation: '4.2', 'Zero Trust': '4.2', 'Defense in depth': '4.2', Detection: '4.1',
  'Cloud characteristics': '4.3', 'Cloud deployment': '4.3', 'Cloud service': '4.3',
  'Shared responsibility': '4.3', AI: '4.3', Availability: '4.2', 'IP NAT PAT': '4.1',
  OSI: '4.1', OT: '4.1', Protocols: '4.1', Routing: '4.1', 'TCP UDP TLS': '4.1', 'File transfer': '4.1',
  Architecture: '4.2', 'Defense in Depth': '4.2', 'AI monitoring': '4.1', Cloud: '4.3' };
const reviewedMetadata = records.map((record, index) => {
  const { question: q, audit } = record, source = sources[index];
  const topic = source.body.match(/^- Topic: (.+)/m)[1].trim();
  const old = originalMetadata.find(m => m.id === q.id);
  const objective = old?.objective || topics[topic];
  assert.ok(objective, `Missing objective for ${topic}`);
  const part = parts[index < 45 ? 0 : index < 90 ? 1 : 2];
  return { id: q.id, domain: 4, objective, target: q.question,
    source: { path: source.path, line: source.start, heading: source.source_id, question: source.source_id },
    source_start: source.start, source_end: source.end, source_sha256: source.sha256, topic,
    difficulty_estimate: source.body.match(/^- Difficulty: (.+)/m)[1].trim(),
    keywords: source.field('Keywords'), memory_tip_th: source.field('Memory Tip'),
    supporting_claim: q.explanation_detail.correct.en,
    provenance: 'User-supplied original practice item, editorially reviewed for English/Thai semantic parity, answer correctness and instructional reasoning. Raw Markdown source retained unchanged; final wording and reasons may be revised.',
    review_status: '130-item model-assisted technical/bilingual desk review with primary-source references completed; independent qualified human acceptance remains open.',
    review: { date: '2026-12-02', method: 'Model-assisted academic and bilingual desk review',
      record: `${reviewedRoot}/${part}`, ...audit }
  };
});
// Compute and validate both outputs before modifying either production file.
const finalMetadata = [...keepMetadata, ...reviewedMetadata];
assert.equal(finalBank.length, 171);
assert.equal(finalMetadata.length, keepMetadata.length + 130);
// Retain the existing unrelated metadata's formatting as well as its values.
const firstV2 = metadataText.search(/\r?\n[ \t]*\{\r?\n[ \t]*"id": 1134,/);
const prefix = firstV2 >= 0
  ? metadataText.slice(0, firstV2).trimEnd().replace(/,$/, '')
  : metadataText.trimEnd().replace(/\]\s*$/, '').trimEnd();
assert.deepEqual(JSON.parse(`${prefix}\n]`), keepMetadata);
const finalMetadataText = `${prefix},\n${JSON.stringify(reviewedMetadata, null, 2).slice(2, -2)}\n]\n`;
fs.writeFileSync(bankPath, finalBankText);
fs.writeFileSync(metadataPath, finalMetadataText);
console.log(`Published reviewed D4-V2-001..130. Domain 4: 171; updated outline: ${finalMetadata.length}.`);
