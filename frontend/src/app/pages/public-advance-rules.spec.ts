import {
  ADVANCE_CAP_CENTS,
  advanceOf,
  claimSetOffs,
  setOffSteps,
  type CompanySize,
  type PaidClaim,
  type PublicAdvance,
} from './public-advance-rules';

// The acceptance evidence of BC81: a synthetic town, €400,000 plus 21% VAT, 18 months.
const ADVANCE: PublicAdvance = {
  projectId: 'p1',
  authorityKind: 'public',
  procedure: 'published',
  excludedKind: false,
  durationTenths: 180,
  documentsBasisPoints: null,
  vat: '21',
  ownSetOff: false,
  higherAdvance: false,
  higherBasisPoints: null,
  askedOn: null,
  receivedOn: null,
  receivedCents: null,
  version: 1,
};
const outcome = (
  over: Partial<PublicAdvance> = {},
  size: CompanySize | null = 'small',
  valueCents: number | null = 40_000_000,
  estimatedValueCents: number | null = 40_000_000,
) => advanceOf({ advance: { ...ADVANCE, ...over }, size, valueCents, estimatedValueCents });

describe('the advance on a public contract (BC81)', () => {
  it('takes twelve months’ share of a longer contract, VAT included', () => {
    expect(outcome()).toMatchObject({
      kind: 'due',
      basisPoints: 1000,
      amounts: [{ referenceCents: 32_266_667, amountCents: 3_226_667, capped: false }],
      checkEstimate: false,
    });
    expect(outcome({}, 'micro').amounts[0]?.amountCents).toBe(6_453_333);
    expect(outcome({}, 'medium').amounts[0]?.amountCents).toBe(1_613_333);
    // Up to twelve months, the whole amount.
    expect(outcome({ durationTenths: 120 }).amounts[0]?.referenceCents).toBe(48_400_000);
  });

  it('is not due under two months, but is at exactly two', () => {
    expect(outcome({ durationTenths: 19 })).toMatchObject({ kind: 'documents', notDue: 'short' });
    expect(outcome({ durationTenths: 20 }).kind).toBe('due');
  });

  it('stops at €225,000', () => {
    expect(outcome({}, 'micro', 1_000_000_000, 1_000_000_000).amounts).toMatchObject([
      { amountCents: ADVANCE_CAP_CENTS, capped: true },
    ]);
  });

  it('gives a higher advance up to half of the contract, without VAT and without the cap', () => {
    const higher = { higherAdvance: true, higherBasisPoints: 4000 };
    // Neither a large company, a short contract nor another authority plays a part.
    const facts = { ...higher, durationTenths: 10, authorityKind: 'other' } as const;
    expect(outcome(facts, 'large', 100_000_000, 100_000_000)).toMatchObject({
      kind: 'higher',
      notDue: null,
      amounts: [],
      higher: { limitCents: 50_000_000, grantedCents: 40_000_000 },
    });
    expect(outcome({ higherAdvance: true }).higher).toEqual({
      limitCents: 20_000_000,
      grantedCents: null,
    });
    expect(outcome(higher, null, null).higher).toBeNull();
    expect(outcome(higher, 'small', 2_900_000, 2_999_999)).toMatchObject({
      kind: 'documents',
      notDue: 'small-value',
      higher: null,
    });
    expect(
      setOffSteps({
        advance: { ...ADVANCE, ...higher },
        valueCents: 100_000_000,
        claimedCents: 60_000_000,
      }),
    ).toBeNull();
  });

  it('names what is missing and shows no amount then', () => {
    expect(outcome({}, null)).toMatchObject({ kind: 'missing', missing: ['size'], amounts: [] });
    expect(
      outcome({ authorityKind: null, procedure: null, durationTenths: null }, null, null, null)
        .missing,
    ).toEqual(['authority', 'procedure', 'duration', 'size', 'value']);
    expect(outcome({}, 'small', 2_900_000, null).missing).toEqual(['estimate']);
  });

  it('takes a missing estimate as high enough when the value is, and says so', () => {
    expect(outcome({}, 'small', 3_000_000, null)).toMatchObject({
      kind: 'due',
      checkEstimate: true,
    });
  });

  it.each([
    [{ authorityKind: 'other' }, 'small', 40_000_000, 'authority'],
    [{ excludedKind: true }, 'small', 40_000_000, 'kind'],
    [{ procedure: 'unpublished-other' }, 'small', 40_000_000, 'procedure'],
    [{}, 'large', 40_000_000, 'size'],
    [{}, 'small', 2_999_999, 'small-value'],
  ] as const)('leaves it to the documents for %j', (over, size, estimate, reason) => {
    expect(outcome(over, size, 40_000_000, estimate)).toMatchObject({
      kind: 'documents',
      notDue: reason,
      basisPoints: null,
      amounts: [],
    });
    expect(
      outcome({ ...over, documentsBasisPoints: 800 }, size, 40_000_000, estimate).amounts,
    ).toMatchObject([{ amountCents: 2_581_333 }]);
  });

  it('is 15% without prior publication, whatever the size', () => {
    for (const size of ['micro', 'large', null] as const)
      expect(outcome({ procedure: 'unpublished' }, size)).toMatchObject({
        kind: 'due',
        basisPoints: 1500,
      });
  });

  it('follows a higher percentage in the documents, never a lower one', () => {
    expect(outcome({ documentsBasisPoints: 1200 }).basisPoints).toBe(1200);
    expect(outcome({ documentsBasisPoints: 700 }).basisPoints).toBe(1000);
    expect(outcome({ documentsBasisPoints: 700 }, 'medium').basisPoints).toBe(700);
  });

  it('shows both amounts when the authority charges the VAT itself', () => {
    expect(outcome({ vat: 'reverse', durationTenths: 100 }).amounts).toMatchObject([
      { withVat: false, amountCents: 4_000_000 },
      { withVat: true, amountCents: 4_840_000 },
    ]);
  });

  it('takes half back at 30% and at 60% of the work done', () => {
    const facts = (claimedCents: number, over: Partial<PublicAdvance> = {}) => ({
      advance: { ...ADVANCE, receivedCents: 3_226_667, ...over },
      valueCents: 40_000_000,
      claimedCents,
    });
    expect(setOffSteps(facts(11_999_999))).toEqual([
      { percent: 30, atCents: 14_520_000, reached: false, halfCents: 1_613_334 },
      { percent: 60, atCents: 29_040_000, reached: false, halfCents: 1_613_333 },
    ]);
    expect(setOffSteps(facts(12_000_000))?.map(({ reached }) => reached)).toEqual([true, false]);
    expect(setOffSteps(facts(24_000_000))?.map(({ reached }) => reached)).toEqual([true, true]);
    expect(setOffSteps(facts(0, { ownSetOff: true }))).toBeNull();
    expect(setOffSteps({ ...facts(0), valueCents: null })).toBeNull();
  });
});

describe('the claims an advance is set off against (BC81)', () => {
  const received = { receivedOn: '2026-02-01', receivedCents: 3_000_001 };
  const claim = (label: string, amountCents: number, over: Partial<PaidClaim> = {}): PaidClaim => ({
    id: `c${label}`,
    label,
    amountCents,
    receivedOn: `2026-0${label}-15`,
    paidOn: null,
    ...over,
  });
  const taken = (over: Partial<PublicAdvance>, claims: readonly PaidClaim[]) =>
    claimSetOffs({ advance: { ...ADVANCE, ...over }, valueCents: 40_000_000 }, claims).map(
      (one) => [one.claim.label, one.amountCents, one.takenCents, one.leftCents],
    );

  it('takes half from the claim that reaches 30% and the rest from the one that reaches 60%', () => {
    const claims = [
      claim('5', 4_000_000),
      claim('3', 10_000_000),
      claim('4', 2_000_000),
      claim('6', 8_000_000),
    ];
    expect(taken(received, claims)).toEqual([
      ['4', 2_420_000, 1_500_001, 919_999],
      ['6', 9_680_000, 1_500_000, 8_180_000],
    ]);
  });

  it('carries over what a small claim cannot bear, without VAT when the authority charges it', () => {
    expect(
      taken({ ...received, vat: 'reverse' }, [
        claim('3', 11_500_000),
        claim('4', 500_000),
        claim('5', 2_000_000),
      ]),
    ).toEqual([
      ['4', 500_000, 500_000, 0],
      ['5', 2_000_000, 1_000_001, 999_999],
    ]);
  });

  it('passes over a claim paid before the advance arrived', () => {
    expect(
      taken(received, [claim('1', 13_000_000, { paidOn: '2026-01-31' }), claim('3', 3_000_000)]),
    ).toEqual([['3', 3_630_000, 1_500_001, 2_129_999]]);
  });

  it('says nothing without the amount received, or when the documents set another rhythm', () => {
    const claims = [claim('3', 20_000_000)];
    expect(taken({}, claims)).toEqual([]);
    expect(taken({ receivedOn: '2026-02-01' }, claims)).toEqual([]);
    expect(taken({ ...received, ownSetOff: true }, claims)).toEqual([]);
  });
});
