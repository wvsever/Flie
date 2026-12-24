import { priceRevision, type RevisionTyped } from './price-revision-rules';

const typed = (over: Partial<RevisionTyped> = {}): RevisionTyped => ({
  amount: '10000',
  wageWeight: '0,4',
  wageStart: '31',
  wageNow: '33',
  materialWeight: '0,4',
  materialStart: '100',
  materialNow: '110',
  ...over,
});

const revision = (over: Partial<RevisionTyped> = {}) => {
  const outcome = priceRevision(typed(over));
  if (outcome.kind !== 'revision') throw new Error(outcome.kind);
  return outcome.revision;
};

describe('priceRevision', () => {
  it('follows the formula: 0.4 × 33/31 + 0.4 × 110/100 + 0.2', () => {
    expect(revision()).toEqual({
      originalCents: 1_000_000,
      revisedCents: 1_065_806,
      differenceCents: 65_806,
      factor: 1.06581,
      wage: { weight: 0.4, start: 31, now: 33 },
      material: { weight: 0.4, start: 100, now: 110 },
      fixed: 0.2,
    });
  });

  it('lowers the price when the indices fell, and keeps it when they did not move', () => {
    expect(revision({ wageNow: '31', materialNow: '90' }).differenceCents).toBe(-40_000);
    expect(revision({ wageNow: '31', materialNow: '100' }).differenceCents).toBe(0);
  });

  it('rounds the price once, not the factor first', () => {
    // The factor shown, 1.06581, would give € 1,065,810.00.
    expect(revision({ amount: '1000000' }).revisedCents).toBe(106_580_645);
  });

  it('needs no values for an index without a weight', () => {
    const only = revision({ wageWeight: '0', wageStart: '', wageNow: '' });
    expect(only.wage).toBeNull();
    expect(only.fixed).toBe(0.6);
    expect(only.revisedCents).toBe(1_040_000);
  });

  it('waits for what is missing, and names what cannot be read', () => {
    expect(priceRevision(typed({ materialNow: ' ' }))).toEqual({ kind: 'incomplete' });
    expect(priceRevision(typed({ wageStart: '0', materialNow: 'abc' }))).toEqual({
      kind: 'invalid',
      fields: ['wageStart', 'materialNow'],
    });
    expect(priceRevision(typed({ amount: '0' }))).toEqual({ kind: 'invalid', fields: ['amount'] });
  });

  it('refuses weights that cover more than the whole price', () => {
    expect(priceRevision(typed({ wageWeight: '0.7' }))).toEqual({ kind: 'weights' });
    expect(revision({ wageWeight: '0.6' }).fixed).toBe(0);
  });
});
