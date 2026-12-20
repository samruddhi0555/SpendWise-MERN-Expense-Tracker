import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidExpenseAmount, isValidMonth } from '../src/utils/validation.js';

test('budget months accept only YYYY-MM values from 01 through 12', () => {
  for (const month of ['2024-00', '2024-13', '2024-1', '24-01', '', null]) assert.equal(isValidMonth(month), false);
  assert.equal(isValidMonth('2024-01'), true);
  assert.equal(isValidMonth('2024-12'), true);
});

test('expense amounts reject empty, null, invalid, and non-positive values', () => {
  for (const amount of ['', '  ', null, undefined, 'nope', NaN, Infinity, 0, -1, false]) assert.equal(isValidExpenseAmount(amount), false);
  assert.equal(isValidExpenseAmount('0.01'), true);
  assert.equal(isValidExpenseAmount(1), true);
});
