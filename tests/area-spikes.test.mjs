/**
 * The area pages never show a movement that rests on an unusual month, on new
 * homes or on which neighbours are counted. Builds the site twice, guard on and off, and reads the pages.
 *
 *   node --test tests/area-spikes.test.mjs
 */
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdtempSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const load = (f) => JSON.parse(readFileSync(path.join(root, 'src/data', f), 'utf8'));
const old = load('area_activity.json');
const checked = load('area_activity_checked.json');
const out = mkdtempSync(path.join(tmpdir(), 'area-'));
const dirs = { on: path.join(out, 'on'), off: path.join(out, 'off') };
const text = (dir, d) =>
  readFileSync(path.join(dirs[dir], 'area', d.toLowerCase(), 'index.html'), 'utf8')
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#39;/g, "'").replace(/\s+/g, ' ');

before(() => {
  for (const [k, dir] of Object.entries(dirs)) {
    execFileSync('npx', ['astro', 'build', '--outDir', dir], {
      cwd: root, stdio: 'pipe', maxBuffer: 1 << 28, env: { ...process.env, AREA_SPIKE_GUARD: k },
    });
  }
});

test('the checked file covers the same month, districts and sectors', () => {
  assert.equal(checked.as_of, old.as_of);
  assert.deepEqual(Object.keys(checked.districts).sort(), Object.keys(old.districts).sort());
  const count = (x) => Object.values(x.districts).reduce((n, d) => n + d.sectors.length, 0);
  assert.equal(count(checked), count(old));
});

test('every sector without a clear reading, in every area, shows no movement on its page', () => {
  let seen = 0;
  for (const d of Object.values(checked.districts)) {
    const bad = d.sectors.filter((s) => !s.call);
    if (!bad.length) continue;
    const page = text('on', d.district);
    for (const s of bad) {
      // The whole row: name, badge, reason, "Not ranked". No percentage in it.
      assert.ok(page.includes(`${s.sector} No clear reading ${s.sentence} Not ranked`), `${s.sector} row`);
      assert.doesNotMatch(s.sentence, /%|busier|quieter|coming to market/i);
      seen += 1;
    }
  }
  assert.ok(seen > 1600, `${seen} sectors checked`);
});

test('CV6 no longer says quieter, and says why', () => {
  const page = text('on', 'CV6');
  assert.match(page, /No clear reading/);
  assert.match(page, /We cannot say this month\. Too few postcode sectors in CV6 have a clear reading\. The reasons are below\./);
  assert.doesNotMatch(page, /58% down/);
  assert.doesNotMatch(page, /CV6 is quieter/);
});

test('a district where every sector is clear keeps its page wording', () => {
  const d = Object.values(checked.districts).find((x) => x.call && x.sectors.length > 3 && x.sectors.every((s) => s.call));
  const page = text('on', d.district);
  assert.match(page, new RegExp(`of its ${d.sectors.length} postcode sectors (is|are) busier`));
  assert.doesNotMatch(page, /with a clear reading/);
});

test('sold prices are the same with the guard on or off', () => {
  const row = (t) => t.match(/Typical price (£[\d,]+)/)[1];
  for (const d of ['CV6', 'B29', 'S8']) assert.equal(row(text('on', d)), row(text('off', d)));
});

test('AREA_SPIKE_GUARD=off gives the old page back', () => {
  const page = text('off', 'CV6');
  assert.match(page, /58% down on a year ago/);
  assert.doesNotMatch(page, /clear reading/);
  assert.ok(existsSync(path.join(dirs.off, 'area', 'index.html')));
});

test('no page prints null, undefined or NaN', () => {
  for (const d of Object.keys(checked.districts)) {
    assert.doesNotMatch(text('on', d), /\b(null|undefined|NaN)\b/, d);
  }
});

test('the method note names new homes as well as landlords, and claims no more than we know', () => {
  assert.match(text('on', 'CV6'), /Some months hold far more certificates than usual, when a landlord, a council or a builder lodges many at once\./);
  assert.match(text('on', 'BD4'), /in June, July and August 2025/);
});
