import { describe, expect, it } from 'vitest';
import {
  changeAction,
  crewPermits,
  readReminderDays,
  readSitePermit,
  type SitePermit,
  type SitePermitFields,
} from '../../src/domain/site-permits';

// BC16, ADR 0036: permits per site, recorded by hand.
const container = {
  kind: 'container',
  authority: 'Exampletown road authority',
  reference: 'SYNTH-PERMIT-0001',
  validFrom: '2026-11-30',
  validUntil: '2026-12-04',
  conditions: 'Weekdays only.\n\nKeep the footpath free.',
};

describe('reading a site permit', () => {
  it('reads a complete permit and keeps line breaks in the conditions', () => {
    const read = readSitePermit(container);
    expect(read).toEqual({
      ok: true,
      fields: {
        kind: 'container',
        label: null,
        authority: 'Exampletown road authority',
        reference: 'SYNTH-PERMIT-0001',
        validFrom: '2026-11-30',
        validUntil: '2026-12-04',
        conditions: 'Weekdays only.\n\nKeep the footpath free.',
        noticePostedOn: null,
        startLetterSentOn: null,
        mustStartBy: null,
        gipodReference: null,
        gipodRequestedOn: null,
        gipodEnteredOn: null,
      },
    });
  });

  it('asks a name for another kind of permit, and refuses one for a listed kind', () => {
    expect(readSitePermit({ ...container, kind: 'other' })).toMatchObject({
      ok: false,
      field: 'label',
      reason: 'required',
    });
    expect(readSitePermit({ ...container, kind: 'other', label: 'Hoist' })).toMatchObject({
      ok: true,
    });
    expect(readSitePermit({ ...container, label: 'Hoist' })).toMatchObject({
      field: 'label',
      reason: 'not-allowed',
    });
  });

  it('reads a signalling authorisation as a listed kind, with no name (ADR 0036, 6 December 2026)', () => {
    expect(readSitePermit({ ...container, kind: 'signalling' })).toMatchObject({ ok: true });
    expect(readSitePermit({ ...container, kind: 'signalling', label: 'Signs' })).toMatchObject({
      field: 'label',
      reason: 'not-allowed',
    });
  });

  it('refuses an unknown kind and text that is too long; who issued it is optional', () => {
    expect(readSitePermit({ ...container, kind: 'bridge' })).toMatchObject({ field: 'kind' });
    expect(readSitePermit({ ...container, authority: '  ' })).toMatchObject({
      ok: true,
      fields: { authority: null },
    });
    expect(readSitePermit({ ...container, authority: 'x'.repeat(81) })).toMatchObject({
      field: 'authority',
      reason: 'length',
    });
    expect(readSitePermit({ ...container, reference: 'x'.repeat(41) })).toMatchObject({
      field: 'reference',
      reason: 'length',
    });
    expect(readSitePermit({ ...container, conditions: 'x'.repeat(501) })).toMatchObject({
      field: 'conditions',
      reason: 'length',
    });
  });

  it('needs both days, the last one not before the first', () => {
    expect(readSitePermit({ ...container, validUntil: null })).toMatchObject({
      field: 'validUntil',
      reason: 'date',
    });
    expect(readSitePermit({ ...container, validFrom: '2026-02-30' })).toMatchObject({
      field: 'validFrom',
    });
    expect(readSitePermit({ ...container, validUntil: '2026-11-29' })).toMatchObject({
      field: 'validUntil',
      reason: 'before-start',
    });
  });

  it('keeps stored fields that a change leaves out, and clears an optional one with null', () => {
    const stored = readSitePermit(container);
    if (!stored.ok) throw new Error('fixture');
    const read = readSitePermit({ validUntil: '2026-12-11', reference: null }, stored.fields);
    expect(read).toMatchObject({
      ok: true,
      fields: { authority: container.authority, reference: null, validUntil: '2026-12-11' },
    });
  });
});

describe("the office's own dates (ADR 0036 amendment of 5 December 2026)", () => {
  it('reads three optional dates in any order, and checks none against a term', () => {
    const read = readSitePermit({
      ...container,
      noticePostedOn: '2026-12-20',
      startLetterSentOn: '2026-11-01',
      mustStartBy: '2028-11-15',
    });
    expect(read).toMatchObject({
      ok: true,
      fields: {
        noticePostedOn: '2026-12-20',
        startLetterSentOn: '2026-11-01',
        mustStartBy: '2028-11-15',
      },
    });
    expect(readSitePermit({ ...container, noticePostedOn: '' })).toMatchObject({
      ok: true,
      fields: { noticePostedOn: null },
    });
  });

  it('refuses a date that is not a calendar day, and keeps stored dates a change leaves out', () => {
    expect(readSitePermit({ ...container, noticePostedOn: '2026-02-30' })).toMatchObject({
      field: 'noticePostedOn',
      reason: 'date',
    });
    expect(readSitePermit({ ...container, startLetterSentOn: 5 })).toMatchObject({
      field: 'startLetterSentOn',
    });
    expect(readSitePermit({ ...container, mustStartBy: 'soon' })).toMatchObject({
      field: 'mustStartBy',
    });
    const stored = readSitePermit({ ...container, mustStartBy: '2028-11-15' });
    if (!stored.ok) throw new Error('fixture');
    expect(readSitePermit({ validUntil: '2026-12-11' }, stored.fields)).toMatchObject({
      fields: { mustStartBy: '2028-11-15' },
    });
    expect(readSitePermit({ mustStartBy: null }, stored.fields)).toMatchObject({
      fields: { mustStartBy: null },
    });
  });
});

describe('the GIPOD reference and days (ADR 0036 amendment of 23 December 2026)', () => {
  it('reads them, keeps the ones a change leaves out and refuses a bad day or a long reference', () => {
    const read = readSitePermit({
      ...container,
      gipodReference: '  SYNTH-GIPOD  0001 ',
      gipodRequestedOn: '2026-09-01',
      gipodEnteredOn: '2026-11-01',
    });
    if (!read.ok) throw new Error('fixture');
    expect(read.fields).toMatchObject({
      gipodReference: 'SYNTH-GIPOD 0001',
      gipodRequestedOn: '2026-09-01',
      gipodEnteredOn: '2026-11-01',
    });
    expect(readSitePermit({ gipodRequestedOn: null }, read.fields)).toMatchObject({
      fields: { gipodReference: 'SYNTH-GIPOD 0001', gipodRequestedOn: null },
    });
    expect(readSitePermit({ ...container, gipodReference: 'x'.repeat(41) })).toMatchObject({
      field: 'gipodReference',
      reason: 'length',
    });
    for (const field of ['gipodRequestedOn', 'gipodEnteredOn'])
      expect(readSitePermit({ ...container, [field]: '2026-02-30' })).toMatchObject({
        field,
        reason: 'date',
      });
  });
});

describe("the crew's view", () => {
  const stored = (over: Partial<SitePermit>): SitePermit => ({
    id: 'p',
    worksiteId: 's',
    kind: 'container',
    label: null,
    authority: 'Exampletown road authority',
    reference: 'SYNTH-1',
    validFrom: '2026-11-30',
    validUntil: '2026-12-04',
    conditions: 'Weekdays only.',
    noticePostedOn: '2026-11-20',
    startLetterSentOn: '2026-11-21',
    mustStartBy: '2028-11-15',
    gipodReference: 'SYNTH-GIPOD-1',
    gipodRequestedOn: '2026-10-01',
    gipodEnteredOn: '2026-10-30',
    hasFile: true,
    version: 3,
    ...over,
  });

  it('keeps permits not ended yet, today included, and leaves out ended ones', () => {
    const permits = [
      stored({ id: 'ended', validUntil: '2026-12-03' }),
      stored({ id: 'last-day', validUntil: '2026-12-04' }),
      stored({ id: 'later', validFrom: '2026-12-10', validUntil: '2026-12-20' }),
    ];
    expect(crewPermits(permits, '2026-12-04').map((permit) => permit.id)).toEqual([
      'last-day',
      'later',
    ]);
  });

  it('shows the kind, reference, days and conditions, never who issued it or the office dates', () => {
    expect(crewPermits([stored({})], '2026-12-01')).toEqual([
      {
        id: 'p',
        worksiteId: 's',
        kind: 'container',
        label: null,
        reference: 'SYNTH-1',
        validFrom: '2026-11-30',
        validUntil: '2026-12-04',
        conditions: 'Weekdays only.',
      },
    ]);
  });
});

describe('the reminder setting and audit actions', () => {
  it('takes a whole number of days from 1 to 90', () => {
    expect(readReminderDays(14)).toBe(14);
    expect(readReminderDays(1)).toBe(1);
    expect(readReminderDays(90)).toBe(90);
    expect(readReminderDays(0)).toBeNull();
    expect(readReminderDays(91)).toBeNull();
    expect(readReminderDays(7.5)).toBeNull();
    expect(readReminderDays('14')).toBeNull();
  });

  it('calls a later last day an extension and anything else a change', () => {
    const before = readSitePermit(container);
    if (!before.ok) throw new Error('fixture');
    const fields: SitePermitFields = before.fields;
    expect(changeAction(fields, { ...fields, validUntil: '2026-12-11' })).toBe(
      'site-permit.extended',
    );
    expect(changeAction(fields, { ...fields, validUntil: '2026-12-03' })).toBe(
      'site-permit.changed',
    );
    expect(changeAction(fields, { ...fields, reference: 'SYNTH-2' })).toBe('site-permit.changed');
  });
});
