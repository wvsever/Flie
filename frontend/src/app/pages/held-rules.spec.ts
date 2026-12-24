import {
  askable,
  centsText,
  heldTasks,
  outstanding,
  readCents,
  releaseBy,
  releaseInterest,
  unasked,
  type HeldAmount,
  type Release,
} from './held-rules';

const release = (over: Partial<Release> = {}): Release => ({
  id: 'r1',
  heldId: 'h1',
  part: 'provisional',
  amountCents: 50_000,
  askedOn: '2026-12-01',
  releasedOn: null,
  ...over,
});
const held = (over: Partial<HeldAmount> = {}): HeldAmount => ({
  id: 'h1',
  version: 1,
  projectId: 'p1',
  projectLabel: 'Harbour',
  side: 'ours',
  party: 'Buyer (demo)',
  form: 'deposit',
  amountCents: 100_001,
  rule: 'breyne',
  condition: null,
  reference: null,
  heldOn: null,
  endsOn: null,
  invoiceId: null,
  supplierInvoiceId: null,
  invoiceNumber: null,
  provisionalOn: '2026-11-20',
  finalOn: null,
  releases: [],
  ...over,
});

describe('held amounts (BC68)', () => {
  it('keeps asked and released apart', () => {
    const one = held({
      releases: [release(), release({ id: 'r2', amountCents: 1, releasedOn: '2026-12-05' })],
    });
    expect(outstanding(one)).toBe(100_000);
    expect(unasked(one)).toBe(50_000);
  });

  it('offers a half per recorded acceptance, the odd cent last', () => {
    expect(askable(held())).toEqual([
      { part: 'provisional', amountCents: 50_000, since: '2026-11-20' },
    ]);
    expect(
      askable(held({ finalOn: '2027-11-20', releases: [release()] })).map((h) => h.amountCents),
    ).toEqual([50_001]);
    expect(askable(held({ rule: 'contract' }))).toEqual([]);
    // Never more than what nobody asked for yet.
    expect(
      askable(held({ releases: [release({ part: 'other', amountCents: 80_000 })] }))[0]
        ?.amountCents,
    ).toBe(20_001);
  });

  it('counts fifteen days from the request, for a Breyne deposit only', () => {
    expect(releaseBy(held(), release())).toBe('2026-12-16');
    expect(releaseBy(held({ rule: 'contract' }), release())).toBeNull();
    expect(releaseBy(held(), release({ releasedOn: '2026-12-02' }))).toBeNull();
    const asked = held({ releases: [release()] });
    expect(heldTasks(asked, '2026-12-16')).toEqual([]);
    expect(heldTasks(asked, '2026-12-17')).toEqual([{ kind: 'late', by: '2026-12-16' }]);
  });

  it('says nothing about an amount that came back whole', () => {
    const back = release({ amountCents: 100_001, releasedOn: '2026-12-02' });
    expect(heldTasks(held({ endsOn: '2026-12-24', releases: [back] }), '2026-12-24')).toEqual([]);
    expect(heldTasks(held({ rule: 'contract', endsOn: '2026-12-24' }), '2026-12-24')).toEqual([
      { kind: 'ends', on: '2026-12-24' },
    ]);
  });

  it('reads and writes euros', () => {
    expect(readCents('1 250,5')).toBe(125_050);
    expect(readCents('250000.05')).toBe(25_000_005);
    for (const wrong of ['', '0', '1.250,00', '-5', '1,234', 'much'])
      expect(readCents(wrong)).toBeNull();
    expect(centsText(125_005)).toBe('1250,05');
  });

  // Royal decree of 21 October 1971, art. 3: fifteen days, then the legal rate.
  it('works out interest on a half of a home that was not released in time', () => {
    const late = (over: Partial<Release>, today: string, rule: HeldAmount['rule'] = 'breyne') =>
      releaseInterest(held({ rule }), release(over), today, []);
    expect(late({}, '2026-12-16')).toBeNull();
    expect(late({}, '2026-12-17')?.lines).toMatchObject([
      { from: '2026-12-17', days: 1, cents: 50_000, rateBp: 450 },
    ]);
    expect(late({ releasedOn: '2026-12-26' }, '2027-03-01')).toMatchObject({
      totalCents: 62,
      missing: [],
    });
    expect(late({}, '2027-01-02')?.missing).toEqual(['2027-01-01']);
    expect(late({ part: 'other' }, '2027-01-02')).toBeNull();
    expect(late({}, '2027-01-02', 'contract')).toBeNull();
  });
});
