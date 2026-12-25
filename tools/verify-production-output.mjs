import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { lstatSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { join, posix, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { productionPaths, requiredSourceFile } from './production-runtime.mjs';

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const output = join(root, 'dist');
const config = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'));
assert.equal(config.outputDirectory, 'dist');
assert.equal(config.buildCommand, 'node tools/build-production.mjs');

const args = process.argv.slice(2);
assert.ok(args.length === 0 || (args.length === 1 && args[0] === '--verify-only'),
  'Usage: node tools/verify-production-output.mjs [--verify-only]');
if (args.length === 0) {
  execFileSync(process.execPath, ['tools/build-production.mjs'], { cwd: root, stdio: 'inherit' });
}

// Compare the actual output to the reviewed source contract, independently of
// the build's copy loop and without reading a file list from dist.
const expected = productionPaths(root);
const count = expected.size;
const packaged = new Set();
assert.ok(lstatSync(output, { throwIfNoEntry: false })?.isDirectory(), 'Missing or invalid dist directory');
for (const entry of readdirSync(output, { recursive: true, withFileTypes: true })) {
  if (entry.isDirectory()) continue;
  const file = join(entry.parentPath, entry.name);
  const path = relative(output, file).split(sep).join('/');
  assert.ok(entry.isFile() && expected.delete(path), `Unexpected packaged file ${path}`);
  packaged.add(path);
  const source = requiredSourceFile(root, path);
  assert.ok(readFileSync(file).equals(readFileSync(source)), `Packaged bytes differ from source for ${path}`);
}
assert.equal(expected.size, 0, [...expected].map(path => `Missing packaged file ${path}`).join('\n'));

// Verify that every static browser asset and ES module import reachable from
// dist/index.html is actually present in the packaged output (exact case).
const visited = new Set();
const missingImports = [];
const resolveLocal = (fromRel, spec) => {
  if (!spec || /^(?:https?:|data:|mailto:|node:|#|\/\/)/i.test(spec)) return null;
  const clean = spec.split(/[?#]/)[0];
  if (!clean) return null;
  return clean.startsWith('/')
    ? clean.slice(1)
    : posix.normalize(posix.join(posix.dirname(fromRel), clean));
};
const crawl = (relPath, referrer) => {
  if (!packaged.has(relPath)) {
    missingImports.push(`${relPath} (referenced by ${referrer})`);
    return;
  }
  if (visited.has(relPath)) return;
  visited.add(relPath);
  const src = readFileSync(join(output, relPath), 'utf8');
  if (relPath.endsWith('.html')) {
    for (const m of src.matchAll(/(?:src|href)=["']([^"']+)["']/g)) {
      const target = resolveLocal(relPath, m[1]);
      if (target) crawl(target, relPath);
    }
  } else if (relPath.endsWith('.js') || relPath.endsWith('.mjs')) {
    for (const m of src.matchAll(/(?:import|export)\s+(?:[\s\S]*?\s+from\s+)?["']([^"']+)["']/g)) {
      const target = resolveLocal(relPath, m[1]);
      if (target) crawl(target, relPath);
    }
    for (const m of src.matchAll(/import\(\s*["']([^"']+)["']\s*\)/g)) {
      const target = resolveLocal(relPath, m[1]);
      if (target) crawl(target, relPath);
    }
  }
};
crawl('index.html', '<entry>');
assert.equal(missingImports.length, 0, `Unpackaged runtime dependency:\n${missingImports.join('\n')}`);
console.log(`Verified ${count} required files, exact source bytes, and ${visited.size} reachable runtime dependencies.`);
