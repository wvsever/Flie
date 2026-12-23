import { describe, expect, it } from 'vitest';
import { readDocument, readPosting } from '../../src/domain/dossier';

// BC4, ADR 0031: what a dossier document and a posting status may hold.
describe('a dossier document', () => {
  const a1 = { kind: 'a1', issuingCountry: 'RO', validFrom: '2026-10-01', validUntil: null };

  it('keeps what is left out and clears what is sent as null', () => {
    const first = readDocument({ ...a1, reference: '  SYNTH   A1 ' }, 'worker');
    expect(first).toMatchObject({ ok: true, fields: { reference: 'SYNTH A1', validUntil: null } });
    if (!first.ok) return;
    const next = readDocument(
      { reference: null, validUntil: '2027-03-31' },
      'worker',
      first.fields,
    );
    expect(next).toMatchObject({
      ok: true,
      fields: { kind: 'a1', issuingCountry: 'RO', reference: null, validUntil: '2027-03-31' },
    });
  });

  it("gives a worker's kinds only to workers and an employer's only to employers", () => {
    expect(readDocument(a1, 'employer')).toMatchObject({ ok: false, field: 'kind' });
    expect(
      readDocument({ kind: 'accident-insurance', validFrom: '2026-01-01' }, 'employer'),
    ).toMatchObject({ ok: true });
  });

  it('asks a qualification and another document for a name, and no other kind', () => {
    const course = { kind: 'qualification', validFrom: '2026-01-01' };
    expect(readDocument(course, 'worker')).toMatchObject({ ok: false, field: 'label' });
    expect(readDocument({ ...course, label: 'Safety basics' }, 'worker')).toMatchObject({
      ok: true,
    });
    expect(readDocument({ ...a1, label: 'x' }, 'worker')).toMatchObject({
      ok: false,
      reason: 'not-allowed',
    });
  });

  it('takes the insurer of a ten-year insurance and the class of a recognition, or neither', () => {
    for (const kind of ['ten-year-insurance', 'recognition']) {
      const paper = { kind, validFrom: '2026-01-01' };
      expect(readDocument(paper, 'employer')).toMatchObject({ ok: true, fields: { label: null } });
      expect(readDocument({ ...paper, label: 'D, class 3' }, 'employer')).toMatchObject({
        ok: true,
        fields: { label: 'D, class 3' },
      });
      expect(readDocument(paper, 'worker')).toMatchObject({ ok: false, field: 'kind' });
    }
  });

  it('refuses a last day before the first', () => {
    expect(readDocument({ ...a1, validUntil: '2026-09-30' }, 'worker')).toMatchObject({
      ok: false,
      reason: 'before-start',
    });
  });
});

describe('a posting status', () => {
  it('takes an optional reason for an exemption, and keeps none otherwise', () => {
    expect(readPosting({ postingStatus: 'exempt' })).toEqual({
      ok: true,
      status: 'exempt',
      note: null,
    });
    expect(readPosting({ postingStatus: 'exempt', postingNote: ' Adviser ' })).toEqual({
      ok: true,
      status: 'exempt',
      note: 'Adviser',
    });
    expect(readPosting({ postingStatus: 'posted', postingNote: 'x' })).toEqual({
      ok: true,
      status: 'posted',
      note: null,
    });
    expect(readPosting({ postingStatus: 'abroad' })).toMatchObject({ ok: false });
  });
});
