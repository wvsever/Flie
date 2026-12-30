import { describe, expect, it } from 'vitest';
import {
  billingPeriods,
  type MaintenanceContract,
} from '../../../frontend/src/app/pages/contract-rules';
import {
  fifteenthAfter,
  openPeriods,
  projectsToInvoice,
  workLines,
  type OpenWork,
} from '../../src/domain/uninvoiced-work';

// BC96, ADR 0227: finished work without an invoice, in days and lines.
const hours = (projectId: string, day: string, over: Partial<OpenWork> = {}): OpenWork => ({
  projectId,
  kind: 'hours',
  day,
  count: 1,
  minutes: 1920,
  cents: 0,
  onDraft: 0,
  shared: 0,
  ...over,
});

describe('finished work without an invoice', () => {
  it('names the 15th of the month after the day of the work', () => {
    expect(fifteenthAfter('2026-11-09')).toBe('2026-12-15');
    expect(fifteenthAfter('2026-11-30')).toBe('2026-12-15');
    expect(fifteenthAfter('2026-12-01')).toBe('2027-01-15');
  });

  it('adds up a kind and keeps what will not be invoiced apart, with the reason', () => {
    const lines = workLines(
      [
        hours('a', '2026-11-09'),
        hours('a', '2026-11-16', { onDraft: 1 }),
        hours('b', '2026-12-07'),
      ],
      [{ projectId: 'a', kind: 'hours', through: '2026-11-15', reason: 'Own mistake' }],
    );
    expect(lines.get('a')).toEqual([
      expect.objectContaining({ minutes: 1920, oldest: '2026-11-16', onDraft: 1, dismissed: null }),
      expect.objectContaining({
        oldest: '2026-11-09',
        dismissed: { through: '2026-11-15', reason: 'Own mistake' },
      }),
    ]);
    expect(lines.get('b')?.[0]).toMatchObject({ oldest: '2026-12-07', invoiceBy: '2027-01-15' });
  });

  it('counts projects with work of an earlier month, never the running one', () => {
    const work = [hours('a', '2026-11-09'), hours('b', '2026-12-07'), hours('c', '2026-11-30')];
    const dismissed = {
      projectId: 'c',
      kind: 'hours',
      through: null,
      reason: 'Fixed price',
    } as const;
    expect(projectsToInvoice(work, [dismissed], '2026-12-30')).toBe(1);
    expect(projectsToInvoice(work, [], '2027-01-04')).toBe(3);
  });

  it.each([
    ['2026-01-31', 1, null, null],
    ['2025-06-15', 3, '2026-08-01', null],
    ['2025-06-15', 3, '2026-08-01', 12],
    ['2024-02-29', 12, null, 12],
  ])(
    'ends the periods of a contract from %s as its own page does',
    (startsOn, months, endsOn, renewal) => {
      const contract = {
        projectId: 'a',
        startsOn,
        endsOn,
        endedOn: null,
        renewalMonths: renewal,
        billingMonths: months,
        priceCents: 10_000,
        invoices: [],
      };
      const today = '2026-12-30';
      const shown = billingPeriods(contract as unknown as MaintenanceContract, today)
        .filter(({ to }) => to < today)
        .map(({ to }) => to);
      const open = openPeriods(contract, shown[0] ?? today, today).map(({ day }) => day);
      expect(shown.length).toBeGreaterThan(0);
      expect(open).toEqual(shown);
    },
  );
});
