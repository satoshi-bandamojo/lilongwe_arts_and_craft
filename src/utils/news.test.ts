import test from 'node:test';
import assert from 'node:assert/strict';
import { formatNewsDate } from './news';

test('formatNewsDate formats database timestamps for display', () => {
  assert.equal(formatNewsDate('2026-12-11T10:30:00Z'), '11 December 2026');
  assert.equal(formatNewsDate('not-a-date'), 'not-a-date');
});
