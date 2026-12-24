import fs from 'node:fs';
import assert from 'node:assert/strict';

export const batches = [
  { key: 'v2-50', file: 'ISC2_CC_Domain2_Practice_V2_50.md', count: 50, firstId: 1734 },
  { key: 'v3-50', file: 'ISC2_CC_Domain2_Scenario_V3_50.md', count: 50, firstId: 1784 },
  { key: 'v4-50', file: 'ISC2_CC_Domain2_Keyword_Scenario_V4_50.md', count: 50, firstId: 1834 },
];

const cleanMd = s => s
  .replace(/\\\$/g, '$')
  .replace(/\\\|/g, '|')
  .replace(/\\([*_`[\]])/g, '$1')
  .replace(/\s+/g, ' ')
  .trim();

export function parseBatch(batch) {
  const path = `ISC2 Update 2026/Domain 2/${batch.file}`;
  const source = fs.readFileSync(path, 'utf8');
  const lines = source.split(/\r?\n/);
  const starts = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^## Question (\d+)\s*$/);
    if (m) starts.push({ index: i, number: Number(m[1]), heading: lines[i].trim() });
  }
  assert.equal(starts.length, batch.count, `${batch.key}: expected ${batch.count} headings, got ${starts.length}`);

  const records = starts.map((st, idx) => {
    const endLine = idx + 1 < starts.length ? starts[idx + 1].index : lines.length;
    const block = lines.slice(st.index, endLine).join('\n');

    const metaM = block.match(/\*\*Topic:\*\*\s*(.+?)\s+\*\*Difficulty:\*\*\s*(.+)/);
    assert.ok(metaM, `${batch.key} Q${st.number}: missing Topic/Difficulty`);
    const topic = cleanMd(metaM[1]);
    const source_difficulty = cleanMd(metaM[2]).replace(/--/g, '–').replace(/-/g, '–');

    const qEnM = block.match(/\*\*Question \(EN\):\*\*\s*(.+)/);
    const qThM = block.match(/\*\*Question \(TH\):\*\*\s*(.+)/);
    assert.ok(qEnM && qThM, `${batch.key} Q${st.number}: missing Question EN/TH`);
    const question = cleanMd(qEnM[1]);
    const question_th = cleanMd(qThM[1]);

    const choicesPart = block.match(/### Choices([\s\S]*?)\*\*Answer:\*\*/);
    assert.ok(choicesPart, `${batch.key} Q${st.number}: missing Choices`);
    const choiceLines = [...choicesPart[1].matchAll(/^-\s+\*\*([A-D])\.\*\*\s*(.+)$/gm)];
    assert.equal(choiceLines.length, 4, `${batch.key} Q${st.number}: expected 4 choices, got ${choiceLines.length}`);
    const options = [];
    const options_th = [];
    for (let j = 0; j < 4; j++) {
      assert.equal(choiceLines[j][1], 'ABCD'[j], `${batch.key} Q${st.number}: choice order mismatch`);
      const parts = choiceLines[j][2].split(/\s+---\s+/);
      assert.equal(parts.length, 2, `${batch.key} Q${st.number} option ${'ABCD'[j]}: missing EN --- TH separator`);
      options.push(cleanMd(parts[0]));
      options_th.push(cleanMd(parts[1]));
    }

    const ansM = block.match(/\*\*Answer:\*\*\s*([A-D])\b/);
    assert.ok(ansM, `${batch.key} Q${st.number}: missing Answer`);
    const correct_idx = 'ABCD'.indexOf(ansM[1]);

    const expPart = block.match(/### Explanation([\s\S]*?)\*\*Vocabulary:\*\*/);
    assert.ok(expPart, `${batch.key} Q${st.number}: missing Explanation`);
    const expLines = [...expPart[1].matchAll(/^-\s+\*\*([A-D])\s+\((ถูก|ผิด)\):\*\*\s*(.+)$/gm)];
    assert.equal(expLines.length, 4, `${batch.key} Q${st.number}: expected 4 explanation rows, got ${expLines.length}`);
    const reasons_th = [];
    for (let j = 0; j < 4; j++) {
      assert.equal(expLines[j][1], 'ABCD'[j], `${batch.key} Q${st.number}: explanation order mismatch`);
      assert.equal(expLines[j][2] === 'ถูก', j === correct_idx, `${batch.key} Q${st.number}: Answer ${ansM[1]} disagrees with ถูก/ผิด`);
      reasons_th.push(cleanMd(expLines[j][3]));
    }

    const footerM = block.match(/\*\*Vocabulary:\*\*\s*(.+?)\s+\*\*Exam Tip:\*\*\s*(.+)/);
    assert.ok(footerM, `${batch.key} Q${st.number}: missing Vocabulary/Exam Tip`);
    const vocabRaw = cleanMd(footerM[1]);
    const vocabEq = vocabRaw.indexOf('=');
    assert.ok(vocabEq > 0 && vocabEq < vocabRaw.length - 1, `${batch.key} Q${st.number}: malformed Vocabulary "${vocabRaw}"`);
    const vocabulary = [{ en: vocabRaw.slice(0, vocabEq).trim(), th: vocabRaw.slice(vocabEq + 1).trim() }];
    const memory_tip = cleanMd(footerM[2]);

    return {
      batch: batch.key,
      id: batch.firstId + st.number - 1,
      number: st.number,
      source_path: path,
      source_line: st.index + 1,
      source_end: endLine,
      source_heading: st.heading,
      topic,
      source_difficulty,
      question,
      question_th,
      options,
      options_th,
      correct_idx,
      reasons_th,
      vocabulary,
      memory_tip,
    };
  });

  return { path, source, records };
}
