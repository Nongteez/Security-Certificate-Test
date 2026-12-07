// Agent 01 — Objective 4.3 (Understand Cloud Security) Reading Note (Edit) generator.
// Builds ONLY the Objective 4.3 slice of content/isc2-cc-2026/reading-edit/domain-4.md:
// from the `id="obj-4-3"` section line up to (not including) the `id="domain-4-review"` section line.
// Usage:
//   node tools/generate-domain-4-obj-4-3.mjs --check   exit 1 unless the live slice equals the generated slice (parity)
//   node tools/generate-domain-4-obj-4-3.mjs --write   splice; aborts unless the live slice is the original
//                                                      source slice or the previous generated output
// Everything before and after the slice is preserved byte-for-byte. Shared files are never touched.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { buildSlice } from './generate-domain-4-obj-4-3-content.mjs';

const target = fileURLToPath(new URL('../content/isc2-cc-2026/reading-edit/domain-4.md', import.meta.url));
const START = '<section class="reading-objective-section reading-structured-objective" id="obj-4-3">';
const END = '<section class="reading-objective-section reading-review-section reading-structured-objective" id="domain-4-review">';
// SHA-256 of the untouched original 4.3 slice (identical to content/isc2-cc-2026/reading/domain-4.md at baseline).
const ORIGINAL_SLICE_SHA = process.env.OBJ43_ORIGINAL_SHA || null;

const sha = s => createHash('sha256').update(s).digest('hex');
const live = readFileSync(target, 'utf8');
const a = live.indexOf(START);
const b = live.indexOf(END);
if (a < 0 || b < 0 || b < a || live.indexOf(START, a + 1) >= 0 || live.indexOf(END, b + 1) >= 0) {
  console.error('ABORT: Objective 4.3 slice markers missing, duplicated or out of order');
  process.exit(2);
}
const currentSlice = live.slice(a, b);
const generated = buildSlice();

if (process.argv.includes('--check')) {
  if (currentSlice === generated) { console.log(`PARITY OK: live 4.3 slice equals generator output (sha256 ${sha(generated).slice(0, 16)}…)`); process.exit(0); }
  console.error('PARITY FAIL: live 4.3 slice differs from generator output');
  process.exit(1);
}

if (process.argv.includes('--write')) {
  const original = readFileSync(fileURLToPath(new URL('../content/isc2-cc-2026/reading/domain-4.md', import.meta.url)), 'utf8');
  const oa = original.indexOf(START), ob = original.indexOf(END);
  const originalSlice = original.slice(oa, ob);
  const lastGeneratedPath = fileURLToPath(new URL('../artifacts/reading-edit/domain-4/obj-4-3/last-generated-slice.md', import.meta.url));
  let lastGenerated = null;
  try { lastGenerated = readFileSync(lastGeneratedPath, 'utf8'); } catch {}
  const known = currentSlice === originalSlice || (lastGenerated !== null && currentSlice === lastGenerated) || (ORIGINAL_SLICE_SHA && sha(currentSlice) === ORIGINAL_SLICE_SHA);
  if (!known) {
    console.error('ABORT: the live 4.3 slice changed since the last generated splice (someone else edited it). Re-read before writing.');
    process.exit(3);
  }
  // Re-read immediately before writing to narrow the race window with concurrent editors.
  const again = readFileSync(target, 'utf8');
  if (again !== live) { console.error('ABORT: domain-4.md changed while generating; retry.'); process.exit(4); }
  const next = live.slice(0, a) + generated + live.slice(b);
  writeFileSync(target, next);
  writeFileSync(lastGeneratedPath, generated);
  const prefixOk = next.slice(0, a) === live.slice(0, a);
  const suffixOk = next.slice(a + generated.length) === live.slice(b);
  console.log(`WROTE 4.3 slice (${generated.length} chars, sha256 ${sha(generated).slice(0, 16)}…); prefix preserved=${prefixOk}; suffix preserved=${suffixOk}`);
  process.exit(prefixOk && suffixOk ? 0 : 5);
}

process.stdout.write(generated);
