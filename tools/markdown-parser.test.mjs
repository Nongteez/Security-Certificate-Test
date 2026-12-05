import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const parserUrl = new URL('../js/core/markdown-parser.js', import.meta.url).href;

/**
 * Executes parseMarkdown inside an isolated Worker thread with an independently
 * enforceable timeout so synchronous infinite loops cannot hang the test runner.
 */
function parseBounded(markdown, timeoutMs = 600) {
  return new Promise((resolve, reject) => {
    const workerCode = `
      import { parentPort, workerData } from 'node:worker_threads';
      import { performance } from 'node:perf_hooks';
      import { parseMarkdown } from ${JSON.stringify(parserUrl)};
      const t0 = performance.now();
      const html = parseMarkdown(workerData.markdown);
      const elapsedMs = +(performance.now() - t0).toFixed(3);
      parentPort.postMessage({ html, elapsedMs });
    `;
    const worker = new Worker(workerCode, { eval: true, workerData: { markdown } });
    let settled = false;
    const timer = setTimeout(async () => {
      if (settled) return;
      settled = true;
      await worker.terminate();
      reject(new Error(`parseMarkdown timed out after ${timeoutMs}ms on input: ${JSON.stringify(String(markdown).slice(0, 80))}`));
    }, timeoutMs);

    worker.on('message', (msg) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(msg);
    });
    worker.on('error', (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(err);
    });
  });
}

test('confirmed parser-stall inputs terminate safely and preserve expected semantics', async () => {
  const cases = [
    { input: '##### Title', expected: '<h5>Title</h5>' },
    { input: '###### Title', expected: '<h6>Title</h6>' },
    { input: '#hashtag', expected: '<p>#hashtag</p>' },
    { input: '#', expected: '<p>#</p>' },
    { input: '  ## Heading', expected: '<h2>Heading</h2>' },
    { input: '| a | b', expected: '<p>| a | b</p>' },
    { input: ':::tip', expected: '<p>:::tip</p>' },
    { input: ':::', expected: '<p>:::</p>' }
  ];

  for (const { input, expected } of cases) {
    const { html } = await parseBounded(input, 500);
    assert.equal(html, expected, `Unexpected output for ${JSON.stringify(input)}`);
  }
});

test('exact production DRP Sites trigger renders as h5 without stalling', async () => {
  const trigger = '##### กรณีศึกษา: กู้คืนหลัง Ransomware เมื่อสื่อสำรองวันอังคารเสีย (CRC Read Error)';
  const { html } = await parseBounded(trigger, 500);
  assert.equal(
    html,
    '<h5>กรณีศึกษา: กู้คืนหลัง Ransomware เมื่อสื่อสำรองวันอังคารเสีย (CRC Read Error)</h5>'
  );
});

test('heading levels H1–H6, anchors, indentation, and non-heading hash lines behave accurately', async () => {
  const consecutive = [
    '# Heading 1 {#h1-id}',
    '## Heading 2',
    '### Heading 3',
    '#### Heading 4',
    '##### Heading 5 {#h5-id}',
    '###### Heading 6 **Bold**'
  ].join('\n');
  const { html } = await parseBounded(consecutive, 500);
  assert.equal(
    html,
    [
      '<h1 id="h1-id">Heading 1</h1>',
      '<h2>Heading 2</h2>',
      '<h3>Heading 3</h3>',
      '<h4>Heading 4</h4>',
      '<h5 id="h5-id">Heading 5</h5>',
      '<h6>Heading 6 <strong>Bold</strong></h6>'
    ].join('\n')
  );

  // Up to 3 leading spaces is supported ATX heading indentation; 4+ spaces or tabs stay literal paragraphs.
  const { html: indented3 } = await parseBounded('   ##### Three Spaces', 500);
  assert.equal(indented3, '<h5>Three Spaces</h5>');

  const { html: indented4 } = await parseBounded('    ## Four Spaces', 500);
  assert.equal(indented4, '<p>## Four Spaces</p>');

  const { html: tabbed } = await parseBounded('\t### Tabbed Heading', 500);
  assert.equal(tabbed, '<p>### Tabbed Heading</p>');

  // Non-heading hash-prefixed lines must not be misclassified as headings or lost.
  for (const [input, expected] of [
    ['####### Seven Hashes', '<p>####### Seven Hashes</p>'],
    ['##no-space', '<p>##no-space</p>'],
    ['#####   ', '<p>#####</p>'],
    ['#1 Priority Item', '<p>#1 Priority Item</p>']
  ]) {
    const { html: out } = await parseBounded(input, 500);
    assert.equal(out, expected, `Failed hash-text case: ${JSON.stringify(input)}`);
  }
});

test('empty and whitespace-only inputs terminate cleanly with empty output', async () => {
  for (const input of ['', '   ', '\n\n  \t  \n']) {
    const { html } = await parseBounded(input, 500);
    assert.equal(html, '');
  }
});

test('valid tables render properly and incomplete tables never hang or silently drop content', async () => {
  const validTable = [
    '| Metric | Target |',
    '|---|---|',
    '| **RTO** | 4 hours |'
  ].join('\n');
  const { html: tableHtml } = await parseBounded(validTable, 500);
  assert.match(tableHtml, /<table class="reading-table">/);
  assert.match(tableHtml, /<th scope="col">Metric<\/th>/);
  assert.match(tableHtml, /<td><strong>RTO<\/strong><\/td>/);

  for (const [input, expected] of [
    ['|', '<p>|</p>'],
    ['| incomplete | row', '<p>| incomplete | row</p>'],
    ['| single | bounded |', '<p>| single | bounded |</p>']
  ]) {
    const { html } = await parseBounded(input, 500);
    assert.equal(html, expected, `Incomplete table content lost or misparsed: ${JSON.stringify(input)}`);
  }
});

test('known directives render components while unknown/stray directives and unclosed blocks terminate safely', async () => {
  const scenario = [
    ':::scenario',
    'topic: Test Case',
    'situation: System outage occurred.',
    'question: Which plan guides IT system recovery?',
    'answer: Disaster Recovery Plan (DRP).',
    ':::'
  ].join('\n');
  const { html: scenarioHtml } = await parseBounded(scenario, 500);
  assert.match(scenarioHtml, /Test Case/);
  assert.match(scenarioHtml, /System outage occurred\./);
  assert.match(scenarioHtml, /Disaster Recovery Plan/);
  assert.match(scenarioHtml, /\(DRP\)\./);

  const { html: mfaHtml } = await parseBounded(':::mfa-factors\n:::', 500);
  assert.ok(mfaHtml.length > 50, 'Expected rendered MFA component');

  const { html: riskHtml } = await parseBounded(':::risk-treatment\n:::', 500);
  assert.ok(riskHtml.length > 50, 'Expected rendered Risk Treatment component');

  const { html: ctrlHtml } = await parseBounded(':::control-categories\n:::', 500);
  assert.ok(ctrlHtml.length > 50, 'Expected rendered Control Categories component');

  const unknownBlock = ':::note\nImportant detail\n:::';
  const { html: unknownHtml } = await parseBounded(unknownBlock, 500);
  assert.match(unknownHtml, /:::note/);
  assert.match(unknownHtml, /Important detail/);

  // Unclosed supported blocks must still terminate cleanly
  for (const unclosed of [
    '<!-- unclosed comment\nstill comment',
    '```js\nconst x = 1;',
    '$$\nMTD \\ge RTO + WRT',
    ':::scenario\ntitle: Unclosed\nsituation: Body'
  ]) {
    const { html } = await parseBounded(unclosed, 500);
    assert.equal(typeof html, 'string');
  }
});

test('fenced code blocks preserve heading-like and directive-like text verbatim and escaped', async () => {
  const fenced = [
    '```markdown',
    '##### Not a heading',
    '| a | b',
    ':::tip',
    '<script>alert(1)</script>',
    '```'
  ].join('\n');
  const { html } = await parseBounded(fenced, 500);
  assert.match(html, /^<pre class="reading-code-block"><code class="language-markdown">/);
  assert.ok(!html.includes('<h5>'), 'Fenced code must not produce h5');
  assert.ok(html.includes('##### Not a heading'));
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
});

test('adjacent mixed blocks, Thai-English prose, HTML/SVG passthrough, and security escaping remain intact', async () => {
  const mixed = [
    'ย่อหน้าแรก with **English** and $10,000 budget.',
    '##### หัวข้อย่อยระดับ 5 (DRP Case)',
    'ย่อหน้าหลังหัวข้อ',
    '| a | b',
    ':::unknown-block',
    '> ข้อความอ้างอิงสำคัญ',
    '- รายการที่ 1',
    '<figure class="re-figure">',
    '<svg id="test-svg" viewBox="0 0 100 40"><rect x="0" y="0" width="100" height="40"></rect></svg>',
    '</figure>'
  ].join('\n');
  const { html } = await parseBounded(mixed, 500);
  assert.match(html, /<p>ย่อหน้าแรก with <strong>English<\/strong> and \$10,000 budget\.<\/p>/);
  assert.match(html, /<h5>หัวข้อย่อยระดับ 5 \(DRP Case\)<\/h5>/);
  assert.match(html, /<p>ย่อหน้าหลังหัวข้อ \| a \| b :::unknown-block<\/p>/);
  assert.match(html, /<blockquote class="reading-blockquote">/);
  assert.match(html, /<ul><li>รายการที่ 1<\/li><\/ul>/);
  assert.match(html, /<svg id="test-svg" viewBox="0 0 100 40">/);

  // Security / sanitization checks including fallback-routed inputs
  const unsafePayloads = [
    '<script>alert(1)</script>',
    '<iframe src="javascript:alert(1)"></iframe>',
    '<svg onload="alert(1)"></svg>',
    '<details open ontoggle="alert(1)"><summary>x</summary></details>',
    '#<script>alert(1)</script>',
    '| <img src=x onerror="alert(1)">',
    ':::tip <script>alert(1)</script>'
  ];
  for (const payload of unsafePayloads) {
    const { html: safeOut } = await parseBounded(payload, 500);
    assert.ok(!/<(?:script|iframe|object|embed)\b/i.test(safeOut), `Raw unsafe tag leaked for ${payload}: ${safeOut}`);
    assert.ok(!/<[^>]*\bon[a-z]+\s*=/i.test(safeOut), `Inline event handler leaked for ${payload}: ${safeOut}`);
  }
});

test('all five domains in both Reading Note (Edit) and Original Reading Notes parse within bounded timeouts', async () => {
  for (const variant of ['reading', 'reading-edit']) {
    for (const domainId of [1, 2, 3, 4, 5]) {
      const mdPath = path.join(rootDir, 'content', 'isc2-cc-2026', variant, `domain-${domainId}.md`);
      const raw = fs.readFileSync(mdPath, 'utf8');
      const { html, elapsedMs } = await parseBounded(raw, 1000);
      assert.ok(html.length > 1000, `${variant}/domain-${domainId}.md rendered unexpectedly short output`);
      assert.ok(elapsedMs < 1000, `${variant}/domain-${domainId}.md exceeded parse budget (${elapsedMs}ms)`);
      if (variant === 'reading-edit' && domainId === 2) {
        assert.ok(
          html.includes('<h5>กรณีศึกษา: กู้คืนหลัง Ransomware เมื่อสื่อสำรองวันอังคารเสีย (CRC Read Error)</h5>'),
          'Domain 2 Edit must render the DRP Sites H5 heading cleanly'
        );
      }
    }
  }
});
