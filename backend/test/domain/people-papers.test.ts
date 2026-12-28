import { describe, expect, it } from 'vitest';
import { readCompanyContact, readWorkingPartner } from '../../src/domain/employer-people';
import { readDimonaReference, readPermitRenewal } from '../../src/domain/engagement-papers';
import { asksForALook, readFitnessDecision } from '../../src/domain/fitness-decisions';

const TODAY = '2026-12-26';
const ID = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const problem = (read: { ok: boolean; field?: string; reason?: string }) => [
  read.field,
  read.reason,
];

describe('papers beside an engagement (ADR 0202)', () => {
  const about = { workerId: ID, engagementId: ID };

  it('asks for a Dimona reference and refuses a day to come', () => {
    const read = (over: object) =>
      readDimonaReference({ ...about, reference: 'DEMO-1', ...over }, TODAY);
    expect(read({ reference: '  DEMO   1 ', declaredOn: '' })).toEqual({
      ok: true,
      fields: { ...about, reference: 'DEMO 1', declaredOn: null },
    });
    expect(problem(read({ reference: ' ' }))).toEqual(['reference', 'required']);
    expect(problem(read({ reference: 'x'.repeat(41) }))).toEqual(['reference', 'length']);
    expect(problem(read({ declaredOn: '2026-12-27' }))).toEqual(['declaredOn', 'not-after-today']);
    expect(problem(read({ engagementId: 'x' }))).toEqual(['engagementId', 'uuid']);
  });

  it('asks when a renewal was asked for; a temporary paper ends no earlier', () => {
    const read = (over: object) =>
      readPermitRenewal({ ...about, askedOn: '2026-12-01', ...over }, TODAY);
    expect(read({}).ok).toBe(true);
    expect(read({ temporaryUntil: '2027-03-01' }).ok).toBe(true);
    expect(problem(read({ askedOn: null }))).toEqual(['askedOn', 'required']);
    expect(problem(read({ askedOn: '2027-01-01' }))).toEqual(['askedOn', 'not-after-today']);
    expect(problem(read({ temporaryUntil: '2026-11-30' }))).toEqual([
      'temporaryUntil',
      'before-start',
    ]);
  });
});

describe('the outcome of a health assessment (ADR 0210)', () => {
  const about = { workerId: ID, engagementId: ID };
  const read = (over: object) =>
    readFitnessDecision({ ...about, outcome: 'fit', decidedOn: '2026-12-01', ...over }, TODAY);

  it('asks for an outcome and its day, and keeps nothing else', () => {
    expect(read({ reason: 'x', diagnosis: 'x' })).toEqual({
      ok: true,
      fields: { ...about, outcome: 'fit', decidedOn: '2026-12-01', nextOn: null },
    });
    for (const outcome of [undefined, '', 'ill'])
      expect(problem(read({ outcome }))).toEqual(['outcome', 'required']);
    expect(problem(read({ decidedOn: null }))).toEqual(['decidedOn', 'required']);
    expect(problem(read({ decidedOn: '2026-12-27' }))).toEqual(['decidedOn', 'not-after-today']);
    expect(problem(read({ nextOn: '2026-11-30' }))).toEqual(['nextOn', 'before-start']);
    expect(problem(read({ nextOn: 'soon' }))).toEqual(['nextOn', 'date']);
  });

  it('asks for a look unless somebody is fit and the next date is not past', () => {
    expect(asksForALook({ outcome: 'fit', nextOn: null }, TODAY)).toBe(false);
    expect(asksForALook({ outcome: 'fit', nextOn: TODAY }, TODAY)).toBe(false);
    expect(asksForALook({ outcome: 'fit', nextOn: '2026-12-25' }, TODAY)).toBe(true);
    expect(asksForALook({ outcome: 'adapted', nextOn: null }, TODAY)).toBe(true);
    expect(asksForALook({ outcome: 'not-fit', nextOn: '2027-12-01' }, TODAY)).toBe(true);
  });
});

describe('people at a company (ADR 0203)', () => {
  const person = { employerId: ID, name: 'Ilse Voorbeeld' };

  it('reads a working partner or helper', () => {
    const read = (over: object) =>
      readWorkingPartner({ ...person, role: 'partner', ...over }, TODAY);
    expect(read({})).toEqual({
      ok: true,
      fields: { ...person, role: 'partner', startsOn: null, endsOn: null, registeredOn: null },
    });
    expect(problem(read({ role: 'spouse' }))).toEqual(['role', 'unknown']);
    expect(problem(read({ name: '' }))).toEqual(['name', 'required']);
    expect(problem(read({ startsOn: '2026-05-02', endsOn: '2026-05-01' }))).toEqual([
      'endsOn',
      'before-start',
    ]);
    expect(problem(read({ registeredOn: '2027-01-01' }))).toEqual([
      'registeredOn',
      'not-after-today',
    ]);
  });

  it('reads a contact person and refuses what is no phone number or address', () => {
    const read = (over: object) => readCompanyContact({ ...person, ...over });
    expect(read({})).toEqual({
      ok: true,
      fields: { ...person, task: null, phone: null, email: null, forPosting: false },
    });
    expect(read({ phone: '+32 (0)2 000.00/00', email: 'a@b.example.invalid' }).ok).toBe(true);
    for (const phone of ['call me', '+', '12;ext=3'])
      expect(problem(read({ phone }))).toEqual(['phone', 'phone']);
    for (const email of ['a@b', 'a b@c.invalid', 'a@b.invalid?subject=x'])
      expect(problem(read({ email }))).toEqual(['email', 'email']);
    expect(problem(read({ forPosting: 'yes' }))).toEqual(['forPosting', 'boolean']);
  });
});
