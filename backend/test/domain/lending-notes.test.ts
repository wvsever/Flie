import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LENDING_NOTE_YEARS,
  lendingNoteCutoff,
  readLendingNote,
} from '../../src/domain/lending-notes';

// BC26, ADR 0047 amendment: one borrower, ordered days, a reference only with its kind.
const BASE = {
  borrowerEmployerId: 'employer-1',
  startsOn: '2026-12-07',
  endsOn: '2026-12-11',
};

describe('readLendingNote', () => {
  it('reads an employer borrower and trims the reference', () => {
    const read = readLendingNote({ ...BASE, referenceKind: 'notice', reference: '  N  42 ' });
    expect(read).toEqual({
      ok: true,
      fields: {
        borrowerEmployerId: 'employer-1',
        borrowerCompanyNumber: null,
        startsOn: '2026-12-07',
        endsOn: '2026-12-11',
        referenceKind: 'notice',
        reference: 'N 42',
      },
    });
  });

  it('switches the borrower to a company number when one is given over a stored note', () => {
    const first = readLendingNote(BASE);
    if (!first.ok) throw new Error('expected a note');
    const read = readLendingNote({ borrowerCompanyNumber: '0123.456.749' }, first.fields);
    expect(read).toMatchObject({
      ok: true,
      fields: { borrowerEmployerId: null, borrowerCompanyNumber: '0123456749' },
    });
  });

  it('refuses two borrowers, none, a bad number, reversed days and a reference without kind', () => {
    expect(readLendingNote({ ...BASE, borrowerCompanyNumber: '0123456749' })).toMatchObject({
      ok: false,
      reason: 'one-borrower',
    });
    expect(readLendingNote({ startsOn: BASE.startsOn, endsOn: BASE.endsOn })).toMatchObject({
      ok: false,
      field: 'borrowerEmployerId',
    });
    expect(
      readLendingNote({
        ...BASE,
        borrowerEmployerId: undefined,
        borrowerCompanyNumber: '0123456748',
      }),
    ).toMatchObject({ ok: false, field: 'borrowerCompanyNumber' });
    expect(readLendingNote({ ...BASE, endsOn: '2026-12-06' })).toMatchObject({
      ok: false,
      reason: 'before-start',
    });
    expect(readLendingNote({ ...BASE, reference: 'X' })).toMatchObject({
      ok: false,
      field: 'referenceKind',
    });
    expect(
      readLendingNote({ ...BASE, reference: 'x'.repeat(41), referenceKind: 'permission' }),
    ).toMatchObject({ ok: false, field: 'reference' });
  });
});

describe('lendingNoteCutoff', () => {
  it('uses the ended-record period, or five years without one', () => {
    expect(DEFAULT_LENDING_NOTE_YEARS).toBe(5);
    expect(lendingNoteCutoff('2026-12-06', null)).toBe('2021-12-06');
    expect(lendingNoteCutoff('2026-12-06', 2)).toBe('2024-12-06');
  });
});
