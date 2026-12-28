import { describe, expect, it } from 'vitest';
import { readPrivacyLogFields } from '../../src/domain/privacy-log';
import { readPrivacyAnswers, sameSettings } from '../../src/domain/privacy-papers';

const TODAY = '2027-03-20';
const NOW = '2027-03-20T10:00:00.000Z';
const read = (body: Readonly<Record<string, unknown>>) => readPrivacyLogFields(body, TODAY, NOW);
const refused = (body: Readonly<Record<string, unknown>>): unknown => {
  const result = read(body);
  return result.ok ? null : [result.field, result.reason];
};

describe('privacy papers (ADR 0119)', () => {
  it('keeps the answers trimmed and leaves empty ones out', () => {
    expect(
      readPrivacyAnswers({ contact: ' Office ', bases: { time: ' Legal duty ', photos: '  ' } }),
    ).toEqual({
      ok: true,
      answers: {
        contact: 'Office',
        officer: '',
        transfers: '',
        duty: '',
        customerDuty: '',
        measures: '',
        recipients: [],
        bases: { time: 'Legal duty' },
      },
    });
    expect(readPrivacyAnswers({ bases: { nothing: 'x' } })).toEqual({ ok: false, field: 'bases' });
    expect(readPrivacyAnswers({ officer: 'x'.repeat(1001) })).toEqual({
      ok: false,
      field: 'officer',
    });
  });

  it('reads who else gets the data, and keeps the stored list when none is sent', () => {
    const one = { name: 'Payroll (demo)', purpose: 'Wages', about: 'workers' };
    const full = { ...one, role: 'processor', agreementOn: '2026-01-12' };
    const recipients = (input: unknown, stored?: Parameters<typeof readPrivacyAnswers>[1]) => {
      const read = readPrivacyAnswers(input, stored);
      return read.ok ? read.answers.recipients : read.field;
    };
    expect(recipients({ recipients: [{ ...one, name: ' Payroll (demo) ' }, full] })).toEqual([
      { ...one, role: null, agreementOn: null },
      full,
    ]);
    const stored = [{ ...one, about: 'both', role: null, agreementOn: null }] as const;
    expect(recipients({}, stored)).toEqual(stored);
    expect(recipients({ recipients: [] }, stored)).toEqual([]);
    for (const wrong of [
      { ...one, name: ' ' },
      { ...one, purpose: undefined },
      { ...one, name: 'x'.repeat(201) },
      { ...one, about: 'everyone' },
      { ...one, role: 'boss' },
      // Only a processor has an agreement, on a day that exists.
      { ...one, role: 'own', agreementOn: '2026-01-12' },
      { ...full, agreementOn: '2026-02-30' },
      'Payroll',
    ])
      expect(recipients({ recipients: [wrong] })).toBe('recipients');
    expect(recipients({ recipients: 'Payroll' })).toBe('recipients');
    expect(recipients({ recipients: Array.from({ length: 31 }, () => one) })).toBe('recipients');
  });

  it('compares settings by value, whatever their order', () => {
    expect(sameSettings({ a: 1, b: null }, { b: null, a: 1 })).toBe(true);
    for (const other of [{ a: 1 }, { a: 1, b: 0 }, { a: 1, b: null, c: 1 }, null])
      expect(sameSettings({ a: 1, b: null }, other)).toBe(false);
  });
});

describe('the privacy log (ADR 0119)', () => {
  const request = { kind: 'request', receivedOn: '2027-03-10', requestType: 'access' };
  const incident = { kind: 'incident', noticedAt: '2027-03-10T08:00:00.000Z', authority: 'open' };

  it('reads a request about someone in Flie or someone else, never both', () => {
    expect(read({ ...request, who: ' A former customer ' })).toEqual({
      ok: true,
      fields: {
        ...request,
        workerId: null,
        who: 'A former customer',
        extended: false,
        note: null,
        closedOn: null,
      },
    });
    expect(refused({ ...request, who: 'Someone', workerId: crypto.randomUUID() })).toEqual([
      'who',
      'length',
    ]);
    expect(refused({ ...request, receivedOn: '2027-03-21' })).toEqual(['receivedOn', 'date']);
    expect(refused({ ...request, closedOn: '2027-03-09' })).toEqual(['closedOn', 'before-start']);
    expect(refused({ ...request, requestType: 'joke' })).toEqual(['requestType', 'unknown']);
  });

  it('asks why the authority was not told, and closes nothing undecided', () => {
    expect(read(incident).ok).toBe(true);
    expect(refused({ ...incident, authority: 'not-needed' })).toEqual(['note', 'required']);
    expect(refused({ ...incident, authority: 'notified' })).toEqual(['authorityAt', 'date']);
    expect(
      refused({ ...incident, authority: 'notified', authorityAt: '2027-03-10T07:59:00.000Z' }),
    ).toEqual(['authorityAt', 'before-start']);
    expect(refused({ ...incident, closedOn: '2027-03-12' })).toEqual(['authority', 'required']);
    expect(refused({ ...incident, noticedAt: '2027-03-20T10:00:01.000Z' })).toEqual([
      'noticedAt',
      'date',
    ]);
    expect(refused({ ...incident, noticedAt: '2027-03-10' })).toEqual(['noticedAt', 'date']);
    expect(refused({ kind: 'other' })).toEqual(['kind', 'unknown']);
  });
});
