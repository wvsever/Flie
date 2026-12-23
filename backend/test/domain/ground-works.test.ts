import { describe, expect, it } from 'vitest';
import {
  readFinding,
  readGroundWorks,
  readReport,
  sameFinding,
  sameGroundWorks,
} from '../../src/domain/ground-works';

const TODAY = '2026-12-07';
const NOW = Date.parse('2026-12-07T10:00:00Z');

/** Nothing recorded about a transport pipeline or a gas pipe (ADR 0090). */
const PLAIN = {
  nearPipeline: false,
  operatorsNotifiedOn: null,
  operatorsAnsweredOn: null,
  startConfirmedOn: null,
  findingsSignedOn: null,
  nearGas: false,
};

describe('the office ground-works record (BC27, ADR 0066)', () => {
  it('reads the mark, a trimmed reference and past days', () => {
    expect(
      readGroundWorks(
        {
          flagged: true,
          klipReference: '  2026-000123  ',
          requestedOn: '2026-11-20',
          plansReceivedOn: '2026-11-27',
        },
        TODAY,
      ),
    ).toEqual({
      ok: true,
      value: {
        flagged: true,
        klipReference: '2026-000123',
        requestedOn: '2026-11-20',
        plansReceivedOn: '2026-11-27',
        ...PLAIN,
      },
    });
  });

  it('reads empty fields as not recorded', () => {
    const read = readGroundWorks(
      { flagged: false, klipReference: '', requestedOn: '', plansReceivedOn: null },
      TODAY,
    );
    expect(read).toEqual({
      ok: true,
      value: {
        flagged: false,
        klipReference: null,
        requestedOn: null,
        plansReceivedOn: null,
        ...PLAIN,
      },
    });
  });

  it.each([
    [{ flagged: 'yes' }, 'flagged', 'boolean'],
    [{ flagged: true, klipReference: 'x'.repeat(41) }, 'klipReference', 'length'],
    [{ flagged: true, klipReference: 'two\nlines' }, 'klipReference', 'length'],
    [{ flagged: true, requestedOn: '2026-02-30' }, 'requestedOn', 'date'],
    [{ flagged: true, requestedOn: '2026-12-08' }, 'requestedOn', 'future'],
    [{ flagged: true, plansReceivedOn: '2026-12-08' }, 'plansReceivedOn', 'future'],
    [
      { flagged: true, requestedOn: '2026-12-01', plansReceivedOn: '2026-11-30' },
      'plansReceivedOn',
      'before-request',
    ],
    [{ flagged: true, nearPipeline: 1 }, 'nearPipeline', 'boolean'],
    [{ flagged: true, nearGas: 'yes' }, 'nearGas', 'boolean'],
    [{ flagged: true, startConfirmedOn: '2026-12-08' }, 'startConfirmedOn', 'future'],
    [{ flagged: true, findingsSignedOn: 'soon' }, 'findingsSignedOn', 'date'],
    [
      { flagged: true, operatorsNotifiedOn: '2026-12-02', operatorsAnsweredOn: '2026-12-01' },
      'operatorsAnsweredOn',
      'before-notice',
    ],
  ])('refuses %o', (body, field, reason) => {
    expect(readGroundWorks(body, TODAY)).toEqual({ ok: false, refusal: { field, reason } });
  });

  it('compares stored values', () => {
    const fields = {
      flagged: true,
      klipReference: null,
      requestedOn: '2026-11-20',
      plansReceivedOn: null,
      ...PLAIN,
    };
    expect(sameGroundWorks(fields, { ...fields })).toBe(true);
    expect(sameGroundWorks(fields, { ...fields, plansReceivedOn: '2026-11-30' })).toBe(false);
    expect(sameGroundWorks(fields, { ...fields, findingsSignedOn: '2026-11-30' })).toBe(false);
    expect(sameGroundWorks(fields, { ...fields, nearGas: true })).toBe(false);
  });

  it('keeps the pipeline and gas fields a request leaves out, and clears those sent empty', () => {
    const stored = {
      flagged: true,
      klipReference: null,
      requestedOn: null,
      plansReceivedOn: null,
      ...PLAIN,
      nearPipeline: true,
      operatorsNotifiedOn: '2026-11-10',
      operatorsAnsweredOn: '2026-11-24',
      nearGas: true,
    };
    // A page opened before these fields existed sends only the first four.
    expect(readGroundWorks({ flagged: true }, TODAY, stored)).toEqual({ ok: true, value: stored });
    expect(
      readGroundWorks({ flagged: true, nearGas: false, operatorsAnsweredOn: null }, TODAY, stored),
    ).toEqual({ ok: true, value: { ...stored, nearGas: false, operatorsAnsweredOn: null } });
  });
});

describe('a finding on site', () => {
  it('reads a pipe found elsewhere than the plan showed it, with its distance', () => {
    expect(
      readFinding({
        installation: 'water',
        situation: 'elsewhere',
        offsetCm: 40,
        damaged: false,
        note: ' West of the plan (demo) ',
      }),
    ).toEqual({
      ok: true,
      value: {
        installation: 'water',
        situation: 'elsewhere',
        offsetCm: 40,
        damaged: false,
        note: 'West of the plan (demo)',
      },
    });
  });

  it('defaults to not damaged and no note', () => {
    const read = readFinding({ installation: 'unknown', situation: 'not-on-plan' });
    expect(read).toEqual({
      ok: true,
      value: {
        installation: 'unknown',
        situation: 'not-on-plan',
        offsetCm: null,
        damaged: false,
        note: null,
      },
    });
  });

  it.each([
    [{ installation: 'oil', situation: 'elsewhere' }, 'installation', 'unknown'],
    [{ installation: 'gas', situation: 'somewhere' }, 'situation', 'unknown'],
    [{ installation: 'gas', situation: 'elsewhere', offsetCm: 1.5 }, 'offsetCm', 'range'],
    [{ installation: 'gas', situation: 'elsewhere', offsetCm: 10_001 }, 'offsetCm', 'range'],
    [{ installation: 'gas', situation: 'not-on-plan', offsetCm: 20 }, 'offsetCm', 'not-elsewhere'],
    [{ installation: 'gas', situation: 'elsewhere', damaged: 'no' }, 'damaged', 'boolean'],
    [{ installation: 'gas', situation: 'elsewhere', note: 'x'.repeat(1001) }, 'note', 'length'],
    [{ installation: 'gas', situation: 'elsewhere', note: 'bell\u0007' }, 'note', 'length'],
  ])('refuses %o', (body, field, reason) => {
    expect(readFinding(body)).toEqual({ ok: false, refusal: { field, reason } });
  });

  it('recognises a resend of the same record', () => {
    const fields = {
      installation: 'gas' as const,
      situation: 'not-on-plan' as const,
      offsetCm: null,
      damaged: true,
      note: null,
    };
    expect(sameFinding(fields, { ...fields })).toBe(true);
    expect(sameFinding(fields, { ...fields, damaged: false })).toBe(false);
  });
});

describe('whom the office told', () => {
  it('reads an organisation and a past instant', () => {
    expect(
      readReport(
        { toldWhom: ' Example Water Network (demo) ', toldAt: '2026-12-07T09:30:00.000Z' },
        NOW,
      ),
    ).toEqual({
      ok: true,
      value: { toldWhom: 'Example Water Network (demo)', toldAt: '2026-12-07T09:30:00.000Z' },
    });
  });

  it('allows a few minutes of clock drift, not a planned call', () => {
    expect(readReport({ toldWhom: 'A', toldAt: '2026-12-07T10:04:00Z' }, NOW).ok).toBe(true);
    expect(readReport({ toldWhom: 'A', toldAt: '2026-12-07T10:30:00Z' }, NOW)).toEqual({
      ok: false,
      refusal: { field: 'toldAt', reason: 'future' },
    });
  });

  it.each([
    [{ toldWhom: '', toldAt: '2026-12-07T09:00:00Z' }, 'toldWhom', 'length'],
    [{ toldWhom: 'x'.repeat(201), toldAt: '2026-12-07T09:00:00Z' }, 'toldWhom', 'length'],
    [{ toldWhom: 'A', toldAt: '2026-12-07 09:00' }, 'toldAt', 'instant'],
    [{ toldWhom: 'A' }, 'toldAt', 'instant'],
  ])('refuses %o', (body, field, reason) => {
    expect(readReport(body, NOW)).toEqual({ ok: false, refusal: { field, reason } });
  });
});
