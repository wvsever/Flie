import { describe, expect, it } from 'vitest';
import {
  approvedMinutes,
  engagedDuring,
  readDecision,
  readMinutes,
  readReference,
  sameDecision,
  type AgencyInvoiceLine,
} from '../../src/domain/agency-invoices';

// BC15, ADR 0038: the rules the server keeps for agency invoice lines.
describe('agency invoice lines', () => {
  it('reads a reference and the invoiced minutes', () => {
    expect(readReference('  SYNTH-INV  0042 ')).toEqual({ ok: true, value: 'SYNTH-INV 0042' });
    expect(readReference('')).toMatchObject({ ok: false, reason: 'required' });
    expect(readReference('x'.repeat(41))).toMatchObject({ ok: false, reason: 'length' });
    expect(readMinutes(2400)).toEqual({ ok: true, value: 2400 });
    for (const bad of [-1, 10_081, 1.5, '2400', null])
      expect(readMinutes(bad)).toMatchObject({ ok: false, field: 'invoicedMinutes' });
  });

  it('needs a note to dispute, not to accept', () => {
    expect(readDecision({ decision: 'accepted', approvedMinutes: 2280 })).toEqual({
      ok: true,
      decision: 'accepted',
      note: null,
      approvedMinutes: 2280,
    });
    expect(readDecision({ decision: 'disputed', approvedMinutes: 2280 })).toMatchObject({
      ok: false,
      field: 'note',
      reason: 'required',
    });
    expect(
      readDecision({ decision: 'disputed', note: ' Two hours too many ', approvedMinutes: null }),
    ).toMatchObject({ ok: true, note: 'Two hours too many', approvedMinutes: null });
    expect(readDecision({ decision: 'open', approvedMinutes: null })).toMatchObject({
      ok: false,
      field: 'decision',
    });
    expect(readDecision({ decision: 'accepted' })).toMatchObject({
      ok: false,
      field: 'approvedMinutes',
    });
  });

  it('rounds approved time once, as the payroll file does', () => {
    expect(approvedMinutes(38 * 3_600_000)).toBe(2280);
    expect(approvedMinutes(38 * 3_600_000 + 29_999)).toBe(2280);
    expect(approvedMinutes(38 * 3_600_000 + 30_000)).toBe(2281);
  });

  it('counts an engagement that covers any day of the week, ended or not', () => {
    const week = ['2026-06-08', '2026-06-14'] as const;
    expect(engagedDuring({ startsOn: '2026-06-14', endsOn: null }, ...week)).toBe(true);
    expect(engagedDuring({ startsOn: '2026-01-01', endsOn: '2026-06-08' }, ...week)).toBe(true);
    expect(engagedDuring({ startsOn: '2026-01-01', endsOn: '2026-06-07' }, ...week)).toBe(false);
    expect(engagedDuring({ startsOn: '2026-06-15', endsOn: null }, ...week)).toBe(false);
  });

  it('recognises a repeated decision only on the next version', () => {
    const stored: AgencyInvoiceLine = {
      id: 'l',
      employerId: 'e',
      weekStart: '2026-06-08',
      workerId: 'w',
      invoiceReference: 'SYNTH',
      invoicedMinutes: 2400,
      decision: 'disputed',
      decisionNote: 'Two hours too many',
      decidedApprovedMinutes: 2280,
      decidedBy: 'u',
      decidedAt: '2026-06-16T08:00:00Z',
      withdrawnAt: null,
      version: 2,
    };
    const asked = {
      decision: 'disputed',
      note: 'Two hours too many',
      approvedMinutes: 2280,
    } as const;
    expect(sameDecision(stored, 1, asked)).toBe(true);
    expect(sameDecision(stored, 2, asked)).toBe(false);
    expect(sameDecision(stored, 1, { ...asked, decision: 'accepted' })).toBe(false);
  });
});
