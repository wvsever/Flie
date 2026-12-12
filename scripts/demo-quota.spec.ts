import assert from 'node:assert/strict';
import { test } from 'node:test';
import { evaluateDemoBudget, type Analytics } from './demo-quota-policy.ts';

function analytics(requests = 0, rowsRead = 0, rowsWritten = 0, reads = 0, writes = 0): Analytics {
  return {
    data: {
      viewer: {
        accounts: [
          {
            workersInvocationsAdaptive: [{ sum: { requests } }],
            d1AnalyticsAdaptiveGroups: [{ sum: { rowsRead, rowsWritten } }],
            kvOperationsAdaptiveGroups: [
              { sum: { requests: reads }, dimensions: { actionType: 'read' } },
              { sum: { requests: writes }, dimensions: { actionType: 'write' } },
            ],
          },
        ],
      },
    },
  };
}

await test('small usage is allowed', () => {
  assert.equal(evaluateDemoBudget(analytics(500, 3000, 100, 20, 1)).allowed, true);
});

await test('each threshold blocks optional work, including exact equality', () => {
  for (const sample of [
    analytics(10000),
    analytics(0, 500000),
    analytics(0, 0, 20000),
    analytics(0, 0, 0, 10000),
    analytics(0, 0, 0, 0, 200),
  ]) {
    assert.equal(evaluateDemoBudget(sample).allowed, false);
  }
});

await test('missing, erroneous and invalid analytics cannot authorize a refresh', () => {
  assert.throws(() => evaluateDemoBudget({}));
  assert.throws(() => evaluateDemoBudget({ ...analytics(), errors: ['unavailable'] }));
  assert.throws(() => evaluateDemoBudget(analytics(-1)));
  assert.throws(() => evaluateDemoBudget(analytics(Number.NaN)));
});
