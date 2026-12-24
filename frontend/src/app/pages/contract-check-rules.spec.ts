import { NOTHING_RECORDED } from '../testing/contract-checks';
import {
  BREYNE_ITEMS,
  contractNotes,
  depositLimit,
  yearLater,
  type ContractChecks,
  type ContractNote,
  type ItemState,
  type NoteId,
} from './contract-check-rules';

// BC24, ADR 0087: advice on a private customer's contract. Synthetic facts only.
const TODAY = '2027-03-15';
const PRICE = 10_000_000; // €100,000 including tax
const notes = (
  patch: Partial<ContractChecks>,
  { insured = true, price = PRICE, today = TODAY } = {},
): ContractNote[] => contractNotes({ ...NOTHING_RECORDED, ...patch }, insured, price, today);
const ids = (...args: Parameters<typeof notes>): NoteId[] => notes(...args).map((each) => each.id);
const note = (id: NoteId, ...args: Parameters<typeof notes>): ContractNote | undefined =>
  notes(...args).find((each) => each.id === id);
const all = (state: ItemState) =>
  Object.fromEntries(BREYNE_ITEMS.map((item) => [item, state])) as ContractChecks['breyneItems'];

describe('contractNotes', () => {
  it('says what is not known while nothing is recorded, or the adviser is asked', () => {
    const unknown = ['architect-ask', 'breyne-ask', 'premises-ask'];
    expect(ids({})).toEqual(unknown);
    expect(
      ids({ architectRequired: 'adviser', breyne: 'adviser', offPremises: 'adviser' }),
    ).toEqual(unknown);
  });

  it("covers the ticket's example", () => {
    const facts: Partial<ContractChecks> = {
      breyne: 'yes',
      architectRequired: 'yes',
      offPremises: 'yes',
      newOrConverted: 'no',
      breyneItems: { ...all('present'), subsidies: 'missing' },
      depositCents: 1_000_000,
    };
    expect(ids(facts)).toEqual(
      expect.arrayContaining(['insurance-mention', 'withdrawal-applies', 'deposit-high']),
    );
    expect(note('items-missing', facts)?.items).toEqual(['subsidies']);
    expect(note('deposit-high', facts)?.amounts).toEqual({ deposit: 1_000_000, limit: 500_000 });

    const converted = ids({ ...facts, newOrConverted: 'yes' });
    expect(converted).toContain('withdrawal-none');
    expect(converted).not.toContain('withdrawal-applies');
  });

  it('asks for the insurance and the certificate only where an architect is required', () => {
    expect(ids({ architectRequired: 'yes' }, { insured: false })).toEqual(
      expect.arrayContaining(['insurance-missing', 'certificate-due']),
    );
    expect(ids({ architectRequired: 'yes', certificateGivenOn: '2027-03-01' })).toContain(
      'certificate-given',
    );
    expect(ids({ architectRequired: 'no' }, { insured: false })[0]).toBe('architect-no');
  });

  it('tells missing items from items nobody checked', () => {
    const facts: Partial<ContractChecks> = { breyne: 'yes', breyneItems: { owner: 'missing' } };
    expect(note('items-missing', facts)?.items).toEqual(['owner']);
    expect(note('items-unknown', facts)?.items).toHaveLength(BREYNE_ITEMS.length - 1);
    expect(ids({ breyne: 'yes', breyneItems: all('present') })).toContain('items-complete');
  });

  it('compares the deposit with 5% to the cent', () => {
    expect(depositLimit(100_01)).toBe(500);
    const deposit = (depositCents: number, price = PRICE) =>
      ids({ breyne: 'yes', depositCents }, { price });
    expect(deposit(500_000)).toContain('deposit-ok');
    expect(deposit(500_001)).toContain('deposit-high');
    expect(deposit(500_000, 0)).toContain('deposit-unknown');
    expect(ids({ breyne: 'no', depositCents: 5_000_000 })).not.toContain('deposit-high');
  });

  it('compares what was asked with the works done, once it goes past the deposit', () => {
    const claim = (askedCents: number, worksDoneCents: number | null) =>
      ids({ breyne: 'yes', depositCents: 500_000, askedCents, worksDoneCents }).filter((id) =>
        id.startsWith('claim'),
      );
    expect(claim(500_000, 0)).toEqual([]);
    expect(claim(2_000_000, 1_999_999)).toEqual(['claim-high']);
    expect(claim(2_000_000, 2_000_000)).toEqual(['claim-ok']);
    expect(claim(2_000_000, null)).toEqual(['claim-unknown']);
  });

  it('counts thirty days for the proof of the guarantee', () => {
    const signed: Partial<ContractChecks> = {
      breyne: 'yes',
      guarantee: 'deposit',
      signedOn: '2027-03-01',
    };
    expect(note('proof-due', signed)?.dates).toEqual({ due: '2027-03-31' });
    expect(ids(signed, { today: '2027-03-31' })).toContain('proof-due');
    expect(ids(signed, { today: '2027-04-01' })).toContain('proof-overdue');
    expect(ids({ ...signed, guaranteeProofOn: '2027-03-31' })).toContain('proof-given');
    expect(ids({ ...signed, guaranteeProofOn: '2027-04-01' })).toContain('proof-late');
    // Under a suspensive condition, from the day the company learned that it was met.
    expect(note('proof-due', { ...signed, conditionMetOn: '2027-03-10' })?.dates).toEqual({
      due: '2027-04-09',
    });
    expect(ids({ breyne: 'yes' })).toEqual(
      expect.arrayContaining(['guarantee-ask', 'proof-unknown']),
    );
  });

  it('dates the final acceptance and the release of each half', () => {
    const accepted: Partial<ContractChecks> = {
      breyne: 'yes',
      guarantee: 'deposit',
      provisionalOn: '2027-09-01',
      firstReleaseOn: '2027-09-02',
    };
    expect(note('final-from', accepted)?.dates).toEqual({ from: '2028-09-01' });
    expect(note('release-first', accepted)?.dates).toEqual({ due: '2027-09-17' });
    expect(ids(accepted)).not.toContain('release-second');
    const early = { ...accepted, finalOn: '2028-08-31', secondReleaseOn: '2028-09-01' };
    expect(ids(early)).toContain('final-early');
    expect(note('release-second', early)?.dates).toEqual({ due: '2028-09-16' });

    const completion = ids({ ...accepted, guarantee: 'completion' });
    expect(completion).toContain('completion-ends');
    expect(completion).not.toContain('release-first');
  });

  it('counts a full year from 29 February', () => {
    expect(yearLater('2028-02-29')).toBe('2029-03-01');
    expect(yearLater('2027-02-28')).toBe('2028-02-28');
  });

  it('dates the end of the withdrawal period only when the right applies', () => {
    const facts: Partial<ContractChecks> = { offPremises: 'yes', signedOn: '2027-03-01' };
    expect(note('withdrawal-until', { ...facts, newOrConverted: 'no' })?.dates).toEqual({
      date: '2027-03-15',
      counted: '2027-03-15',
    });
    for (const newOrConverted of ['adviser', null] as const)
      expect(ids({ ...facts, newOrConverted })).toEqual([
        'architect-ask',
        'breyne-ask',
        'withdrawal-ask',
      ]);
    expect(ids({ ...facts, offPremises: 'no', newOrConverted: 'no' })).toContain('premises-no');
  });

  it('moves a withdrawal period that ends on a weekend or public holiday to the next working day', () => {
    const moved = (signedOn: string) =>
      note('withdrawal-moved', { offPremises: 'yes', newOrConverted: 'no', signedOn })?.dates;
    // Saturday 20 March, Sunday 21 March, Easter Monday 29 March, and Friday 1 January.
    expect(moved('2027-03-06')).toEqual({ date: '2027-03-22', counted: '2027-03-20' });
    expect(moved('2027-03-07')).toEqual({ date: '2027-03-22', counted: '2027-03-21' });
    expect(moved('2027-03-15')).toEqual({ date: '2027-03-30', counted: '2027-03-29' });
    expect(moved('2026-12-18')).toEqual({ date: '2027-01-04', counted: '2027-01-01' });
    expect(moved('2027-03-08')).toBeUndefined();
  });
});
