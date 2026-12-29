import { NOTHING_RECORDED } from '../testing/contract-checks';
import {
  BREYNE_ITEMS,
  contractNotes,
  depositLimit,
  longestWithdrawal,
  settlement,
  withdrawalApplies,
  withdrawalEnd,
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

  // BC79, ADR 0145: signed at the customer's home on Monday 1 March 2027.
  const atHome: Partial<ContractChecks> = {
    offPremises: 'yes',
    newOrConverted: 'no',
    signedOn: '2027-03-01',
    withdrawalInfoOn: '2027-03-01',
  };

  it('offers the request to start, and shows it once the customer asked', () => {
    expect(note('early-ask', atHome)?.dates?.['date']).toBe('2027-03-15');
    const asked = ids({ ...atHome, earlyStartAskedOn: '2027-03-01' });
    expect(asked).toContain('early-asked');
    expect(asked).not.toContain('early-ask');
    // Art. VI.71, § 4, 1°, a: the request alone is not enough.
    const uninformed = { ...atHome, earlyStartAskedOn: '2027-03-01', withdrawalInfoOn: null };
    expect(note('early-asked-uninformed', uninformed)?.tone).toBe('warn');
    expect(ids(uninformed)).not.toContain('early-asked');
  });

  it('gives an urgent repair no right to withdraw, and asks while in doubt', () => {
    expect(ids({ ...atHome, urgentRepair: 'yes' })).toContain('withdrawal-urgent');
    expect(ids({ ...atHome, urgentRepair: 'yes' })).not.toContain('withdrawal-applies');
    expect(ids({ ...atHome, urgentRepair: 'adviser' })).toEqual(
      expect.arrayContaining(['withdrawal-applies', 'withdrawal-urgent-ask']),
    );
  });

  it('counts fourteen days from information given late, and a year more without any', () => {
    const end = (withdrawalInfoOn: string | null) =>
      withdrawalEnd({ signedOn: '2027-03-01', withdrawalInfoOn }).date;
    expect(end('2027-02-20')).toBe('2027-03-15');
    expect(end('2027-03-10')).toBe('2027-03-24');
    // Given after the year: the period has ended by itself.
    expect(end('2028-04-20')).toBe('2028-03-15');
    expect(longestWithdrawal('2027-03-01')).toBe('2028-03-15');
    expect(note('info-missing', { ...atHome, withdrawalInfoOn: null })?.dates).toEqual({
      until: '2028-03-15',
    });
    expect(ids(atHome)).not.toContain('info-missing');
  });

  it('moves the end of the year more off a weekend or public holiday', () => {
    // A year after Friday 20 March 2026 is a Saturday; a year after 6 May 2026 is Ascension Day.
    expect(longestWithdrawal('2026-03-06')).toBe('2027-03-22');
    expect(longestWithdrawal('2026-04-22')).toBe('2027-05-07');
    const uninformed = { ...atHome, signedOn: '2026-03-06', withdrawalInfoOn: null };
    expect(note('info-missing', uninformed)?.dates).toEqual({ until: '2027-03-22' });
    expect(ids({ ...uninformed, withdrawnOn: '2027-03-22' })).toContain('withdrawn');
    expect(ids({ ...uninformed, withdrawnOn: '2027-03-23' })).toContain('withdrawn-late');
  });

  it('says when a withdrawal came after the last day', () => {
    expect(ids({ ...atHome, withdrawnOn: '2027-03-15' })).toContain('withdrawn');
    expect(ids({ ...atHome, withdrawnOn: '2027-03-16' })).toContain('withdrawn-late');
    const uninformed = { ...atHome, withdrawalInfoOn: null };
    expect(ids({ ...uninformed, withdrawnOn: '2028-03-15' })).toContain('withdrawn');
    expect(ids({ ...uninformed, withdrawnOn: '2028-03-16' })).toContain('withdrawn-late');
    const done = { ...atHome, earlyStartAskedOn: '2027-03-01', donePercent: 100 };
    expect(ids({ ...done, withdrawnOn: '2027-03-10' })).toContain('withdrawn-done');
  });
});

describe('settlement', () => {
  const withdrawn: ContractChecks = {
    ...NOTHING_RECORDED,
    offPremises: 'yes',
    newOrConverted: 'no',
    signedOn: '2027-03-01',
    withdrawalInfoOn: '2027-03-01',
    earlyStartAskedOn: '2027-03-01',
    withdrawnOn: '2027-03-10',
    donePercent: 25,
  };

  it("covers the ticket's example: a quarter of €8,000", () => {
    expect(settlement(withdrawn, 800_000)).toEqual({
      refundBy: '2027-03-24',
      amountCents: 200_000,
      without: null,
      doubt: null,
    });
    expect(settlement({ ...withdrawn, withdrawnOn: null }, 800_000)).toBeNull();
  });

  it('names no amount without a request, the information or the share', () => {
    const without = (patch: Partial<ContractChecks>) =>
      settlement({ ...withdrawn, ...patch }, 800_000);
    expect(without({ earlyStartAskedOn: null })).toEqual({
      refundBy: '2027-03-24',
      amountCents: null,
      without: 'request',
      doubt: null,
    });
    expect(without({ earlyStartAskedOn: '2027-03-11' })?.without).toBe('request');
    expect(without({ withdrawalInfoOn: null })?.without).toBe('information');
    expect(without({ donePercent: null })?.without).toBe('share');
    expect(without({ donePercent: 0 })?.amountCents).toBe(0);
  });

  it('asks the adviser first when the withdrawal is late or everything was done', () => {
    const doubt = (patch: Partial<ContractChecks>) =>
      settlement({ ...withdrawn, ...patch }, 800_000)?.doubt;
    expect(doubt({ withdrawnOn: '2027-03-15' })).toBeNull();
    expect(doubt({ withdrawnOn: '2027-03-16' })).toBe('late');
    expect(doubt({ donePercent: 100 })).toBe('done');
    // Without the customer's request the right does not end with the work.
    expect(doubt({ donePercent: 100, earlyStartAskedOn: null })).toBeNull();
  });

  it('belongs to work at a home only', () => {
    expect(withdrawalApplies(withdrawn)).toBe(true);
    expect(withdrawalApplies({ ...withdrawn, urgentRepair: 'yes' })).toBe(false);
    expect(withdrawalApplies({ ...withdrawn, newOrConverted: 'yes' })).toBe(false);
    expect(withdrawalApplies({ ...withdrawn, offPremises: 'no' })).toBe(false);
  });
});
