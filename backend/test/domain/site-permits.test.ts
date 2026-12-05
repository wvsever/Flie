import { describe, expect, it } from 'vitest';
import {
  changeAction,
  readReminderDays,
  readSitePermit,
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
