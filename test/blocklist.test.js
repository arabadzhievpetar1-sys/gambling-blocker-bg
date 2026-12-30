import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validate, render } from '../scripts/lib.mjs';

const read = (p) => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), 'utf8'));
const entry = (domain, extra = {}) => ({ domain, category: 'casino', source: 'https://example.org', checked: '2026-12-30', ...extra });

test('the published blocklist is valid', () => assert.deepEqual(validate(read('data/domains.json')), []));

test('bad entries are rejected', () => {
  for (const bad of ['https://a.bg', 'A.bg', 'www.a.bg', 'a.bg/x', 'bg', 'a.bg\n0.0.0.0 x.bg'])
    assert.notEqual(validate([entry(bad)]).length, 0, bad);
  assert.notEqual(validate([entry('a.bg'), entry('a.bg')]).length, 0);
  assert.notEqual(validate([entry('a.bg'), entry('m.a.bg')]).length, 0);
  assert.notEqual(validate([entry('a.bg', { source: '' })]).length, 0);
});

test('rules block page loads', () => {
  const [rule] = JSON.parse(render([entry('a.bg')])['extension/rules.json']);
  assert.equal(rule.action.type, 'block');
  assert.ok(rule.condition.resourceTypes.includes('main_frame'));
});

test('both languages have the same messages', () => {
  const keys = (l) => Object.keys(read(`extension/_locales/${l}/messages.json`));
  assert.deepEqual(keys('en'), keys('bg'));
});
