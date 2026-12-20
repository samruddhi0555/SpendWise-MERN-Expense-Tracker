import test from 'node:test';
import assert from 'node:assert/strict';
import { dateOnly, formatDate, isValidMonth } from '../src/utils/date.js';
import { csvCell, toCsv } from '../src/utils/csv.js';

test('date-only values retain their calendar day across timezone offsets', () => {
  assert.equal(dateOnly('2024-01-01T00:00:00.000Z'), '2024-01-01');
  assert.equal(formatDate('2024-01-01T00:00:00.000Z'), 'Jan 1, 2024');
});

test('months require a real two-digit month', () => {
  for (const month of ['2024-00', '2024-13', '2024-1', '24-01', '', null]) assert.equal(isValidMonth(month), false);
  assert.equal(isValidMonth('2024-01'), true);
  assert.equal(isValidMonth('2024-12'), true);
});

test('CSV formula prefixes are neutralized while CSV quoting is preserved', () => {
  for (const value of ['=1+1', '+SUM(A1:A2)', '-1+2', '@cmd', '  =1+1']) assert.equal(csvCell(value).startsWith('"\''), true);
  assert.equal(csvCell('Alex "A"'), '"Alex ""A"""');
  assert.equal(toCsv([['Description'], ['=1+1']]), '"Description"\n"\'=1+1"');
});
