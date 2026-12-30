// render.mjs: a mistyped scene path or option is one readable line; a broken scene keeps Node's diagnostic.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const render = path.join(root, 'skills', 'claymation', 'scripts', 'render.mjs');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'clay-scene-'));
test.after(() => fs.rmSync(tmp, { recursive: true, force: true }));

const run = (...args) => spawnSync(process.execPath, [render, ...args], { encoding: 'utf8' });

test('a mistyped scene path prints one line with the missing path and exits 1', () => {
  const missing = path.join(tmp, 'nope.js');
  const result = run(missing, '--still', '0');
  assert.equal(result.status, 1);
  assert.equal(result.stdout, '');
  assert.equal(result.stderr.trim(), `Scene file not found: ${missing}`);
});

test('a syntax error in an existing scene keeps the full Node diagnostic', () => {
  const broken = path.join(tmp, 'broken-scene.js');
  fs.writeFileSync(broken, 'export const meta = {\n');
  const result = run(broken, '--still', '0');
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /SyntaxError/);
  assert.match(result.stderr, /broken-scene\.js/);
  assert.doesNotMatch(result.stderr, /Scene file not found/);
});

test('a misspelled option stops with one line and a suggestion', () => {
  const scene = path.join(root, 'skills', 'claymation', 'assets', 'scenes', 'bunny.js');
  for (const [typo, meant] of [['--szie', '--size'], ['--sill', '--still']]) {
    const result = run(scene, typo, '4k');
    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
    assert.equal(result.stderr.trim(), `Unknown option ${typo}. Did you mean ${meant}?`);
  }
  const far = run(scene, '--banana');
  assert.equal(far.status, 1);
  assert.equal(far.stderr.trim(), 'Unknown option --banana.');
});

test('known options, negative numbers and 1280x720 are not rejected', () => {
  // A missing scene proves option checking passed: it fails later, on the path.
  const missing = path.join(tmp, 'nope.js');
  const result = run(missing, '--still', '-1', '--size', '1280x720', '--grain', '-0.5', '--crop', '0,0,10,10');
  assert.equal(result.status, 1);
  assert.equal(result.stderr.trim(), `Scene file not found: ${missing}`);
  const eqForm = run(missing, '--size=4k', '--still=0');
  assert.equal(eqForm.stderr.trim(), `Scene file not found: ${missing}`);
});

test('outputs that cannot go in one run say so instead of leaving some out', () => {
  const bunny = path.join(root, 'skills', 'claymation', 'assets', 'scenes', 'bunny.js');
  for (const [flags, said] of [[['--mp4', '--glb'], '--glb and --mp4'], [['--still', '0', '--webp'], '--still and --webp'], [['--sheet=4', '--still=0'], '--still and --sheet']]) {
    const result = run(bunny, ...flags, '--out', path.join(tmp, 'both'));
    assert.equal(result.status, 1);
    assert.equal(result.stderr.trim(), `${said} cannot go in one run: render them one at a time`);
  }
  assert.deepEqual(fs.readdirSync(tmp).filter((f) => f.startsWith('both')), []);
});
