import test from 'node:test';
import assert from 'node:assert/strict';
import { DAY, isLocked, nextLock } from '../extension/lock.js';

test('a lock ends at its end date', () => {
  assert.equal(isLocked(100, 99), true);
  assert.equal(isLocked(100, 100), false);
  assert.equal(isLocked(undefined, 0), false);
});
test('a lock can be extended but never shortened', () => {
  assert.equal(nextLock(30 * DAY, 1, 0), 30 * DAY);
  assert.equal(nextLock(DAY, 7, 0), 7 * DAY);
});
test('an expired lock starts again from now', () => assert.equal(nextLock(5, 1, 10), 10 + DAY));
test('unknown durations are refused', () => assert.throws(() => nextLock(undefined, 0, 0), RangeError));
