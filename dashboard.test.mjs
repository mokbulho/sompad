import assert from 'node:assert/strict';
import test from 'node:test';
import { sampleFlats, rentSummary, recordDemoPayment } from './dashboard.mjs';

test('the opening sample itemizes the rent still outstanding', () => {
  assert.deepEqual(rentSummary(sampleFlats), {
    billed: 69500, collected: 46000, outstanding: 23500, percent: 66,
  });
});

test('recording payments clears only the selected balance and can be reset', () => {
  const overduePaid = recordDemoPayment(sampleFlats, 'A-2');
  assert.deepEqual(rentSummary(overduePaid), {
    billed: 69500, collected: 61500, outstanding: 8000, percent: 88,
  });
  const allPaid = recordDemoPayment(overduePaid, 'B-1');
  assert.deepEqual(rentSummary(allPaid), {
    billed: 69500, collected: 69500, outstanding: 0, percent: 100,
  });
  assert.deepEqual(recordDemoPayment(allPaid, 'B-1'), allPaid);
  assert.equal(rentSummary(sampleFlats).outstanding, 23500);
});
