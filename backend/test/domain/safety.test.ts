import { describe, expect, it } from 'vitest';
import { readQualification, readRequiredKinds } from '../../src/domain/safety';

describe('reading a safety qualification (BC8, ADR 0039)', () => {
  const base = { kind: 'forklift', obtainedOn: '2026-01-10' };

  it('reads a qualification and tidies its text', () => {
    const read = readQualification({
      ...base,
      label: '  Forklift   operator ',
      issuer: 'Synthetic Centre',
      reference: 'SYNTH-1',
      validUntil: '2031-01-09',
    });
    expect(read).toEqual({
      ok: true,
      fields: {
        kind: 'forklift',
        label: 'Forklift operator',
        issuer: 'Synthetic Centre',
        reference: 'SYNTH-1',
        obtainedOn: '2026-01-10',
        validUntil: '2031-01-09',
        exemptionReason: null,
        exemptionGround: null,
        trainingLevel: null,
        withdrawnOn: null,
      },
    });
  });

  it('reads an exemption, which carries a reason and no issuer or reference', () => {
    const read = readQualification({ ...base, exemptionReason: 'Adviser: equivalent abroad' });
    expect(read.ok && read.fields.exemptionReason).toBe('Adviser: equivalent abroad');
    expect(readQualification({ ...base, exemptionReason: 'x', reference: 'R' })).toMatchObject({
      ok: false,
      field: 'reference',
      reason: 'not-allowed',
    });
  });

  it('reads the level of a diisocyanate training, which has no exemption (BC49, ADR 0114)', () => {
    const training = { kind: 'diisocyanate-training', obtainedOn: '2026-01-10' };
    const read = readQualification({ ...training, trainingLevel: 'general' });
    expect(read.ok && read.fields.trainingLevel).toBe('general');
    // The server sets no last day itself: the form suggests one.
    expect(read.ok && read.fields.validUntil).toBeNull();
    expect(readQualification({ ...training, trainingLevel: 'expert' }).ok).toBe(false);
    expect(readQualification({ ...base, trainingLevel: 'general' }).ok).toBe(false);
    expect(readQualification({ ...training, exemptionReason: 'x' }).ok).toBe(false);
    expect(readRequiredKinds(['diisocyanate-training']).ok).toBe(false);
  });

  it('reads the ground of a basic safety training exemption, and refuses it elsewhere', () => {
    const exempt = { kind: 'basic-safety', obtainedOn: '2026-01-10', exemptionReason: 'VCA' };
    const read = readQualification({ ...exempt, exemptionGround: 'vca-certificate' });
    expect(read.ok && read.fields.exemptionGround).toBe('vca-certificate');
    const agency = readQualification({ ...exempt, exemptionGround: 'agency-safety-pass' });
    expect(agency.ok && agency.fields.exemptionGround).toBe('agency-safety-pass');
    expect(readQualification({ ...exempt, exemptionGround: 'adviser' })).toMatchObject({
      field: 'exemptionGround',
      reason: 'unknown-ground',
    });
    expect(
      readQualification({ ...exempt, exemptionReason: null, exemptionGround: 'experience' }),
    ).toMatchObject({ field: 'exemptionGround', reason: 'not-allowed' });
    expect(
      readQualification({ ...base, exemptionReason: 'x', exemptionGround: 'experience' }),
    ).toMatchObject({ field: 'exemptionGround', reason: 'not-allowed' });
    // An empty ground clears it.
    const cleared = readQualification({ ...exempt, exemptionGround: '' });
    expect(cleared.ok && cleared.fields.exemptionGround).toBeNull();
  });

  it('refuses unknown kinds, a nameless other, bad dates and long text', () => {
    expect(readQualification({ ...base, kind: 'welding' })).toMatchObject({ field: 'kind' });
    expect(readQualification({ ...base, kind: 'other' })).toMatchObject({
      field: 'label',
      reason: 'required',
    });
    expect(readQualification({ kind: 'crane' })).toMatchObject({ field: 'obtainedOn' });
    expect(readQualification({ ...base, validUntil: '2025-12-31' })).toMatchObject({
      field: 'validUntil',
      reason: 'before-start',
    });
    expect(readQualification({ ...base, reference: 'x'.repeat(41) })).toMatchObject({
      field: 'reference',
      reason: 'length',
    });
  });

  it('keeps stored values for fields left out, and clears one sent as null', () => {
    const current = readQualification({ ...base, reference: 'R1', validUntil: '2027-01-01' });
    if (!current.ok) throw new Error('fixture');
    const read = readQualification({ validUntil: null }, current.fields);
    expect(read.ok && read.fields).toMatchObject({ reference: 'R1', validUntil: null });
  });
});

describe('reading the kinds a site requires', () => {
  it('keeps the fixed order and refuses other, repeats and non-lists', () => {
    expect(readRequiredKinds(['crane', 'basic-safety'])).toEqual({
      ok: true,
      kinds: ['basic-safety', 'crane'],
    });
    expect(readRequiredKinds([])).toEqual({ ok: true, kinds: [] });
    expect(readRequiredKinds(['other'])).toMatchObject({ ok: false, reason: 'unknown-kind' });
    expect(readRequiredKinds(['crane', 'crane'])).toMatchObject({ ok: false, reason: 'repeated' });
    expect(readRequiredKinds('crane')).toMatchObject({ ok: false, reason: 'list' });
  });
});
