import {
  buyerDecides,
  tenderDates,
  tenderFor,
  tenderReminders,
  type Tender,
  type TenderDate,
  type TenderDateId,
} from './tender-rules';
import { lastDayAfter } from '../shared/last-day';

// BC58, ADR 0126: the last days of a public tender. Synthetic data.
const TENDER: Tender = {
  quotationId: 'q1',
  authority: 'Example Town (synthetic)',
  reference: null,
  procedure: 'open',
  specialSectors: 'no',
  closesOn: '2027-03-10',
  estimateCents: 22_000_000,
  bindingDays: 90,
  priceCheck: 'unknown',
  priceQuestionOn: '2027-04-21',
  priceAnswerDays: 12,
  priceAnsweredOn: null,
  refusedOn: '2027-04-12',
  awardCents: 12_000_000,
  reasonsAskedOn: null,
  reasonsSentOn: null,
  version: 1,
};
const date = (id: TenderDateId, patch: Partial<Tender> = {}): TenderDate | undefined =>
  tenderDates({ ...TENDER, ...patch }).find((one) => one.id === id);

describe('tender rules (BC58)', () => {
  it('counts the ticket’s example', () => {
    // 28 February 2027 is a Sunday: a day counted backwards stays, with the Friday before it.
    expect(date('errors')).toMatchObject({ date: '2027-02-28', other: '2027-02-26' });
    expect(date('bound')?.date).toBe('2027-06-08');
    expect(date('price')?.date).toBe('2027-05-03');
    expect(date('reasons')?.date).toBe('2027-05-12');
    expect(date('suspension')?.missing).toBe('no-reasons');
  });

  it('moves a last day on a Saturday, Sunday or public holiday to the next working day', () => {
    expect(lastDayAfter('2027-04-05', 12)).toBe('2027-04-19'); // Saturday 17 April
    expect(lastDayAfter('2027-04-06', 12)).toBe('2027-04-19'); // Sunday 18 April
    expect(lastDayAfter('2027-03-17', 12)).toBe('2027-03-30'); // Easter Monday 29 March
    expect(lastDayAfter('2026-12-20', 12)).toBe('2027-01-04'); // 1 January, then a weekend
    expect(lastDayAfter('2027-04-08', 12)).toBe('2027-04-20'); // a Tuesday stays
  });

  it('shows the errors date for open and restricted procedures only', () => {
    expect(date('errors', { procedure: 'restricted' })?.date).toBe('2027-02-28');
    expect(date('errors', { procedure: 'simplified-negotiated' })?.missing).toBe('negotiated');
    expect(date('errors', { procedure: 'unknown' })?.missing).toBe('procedure-unknown');
    // A working day has no second date.
    expect(date('errors', { closesOn: '2027-03-12' })).toMatchObject({
      date: '2027-03-02',
      other: null,
    });
  });

  it('follows the documents’ own binding period, and none without prior notice', () => {
    expect(date('bound', { bindingDays: 120 })?.date).toBe('2027-07-08');
    expect(date('bound', { procedure: 'negotiated-without-notice' })?.missing).toBe('negotiated');
    expect(date('bound', { closesOn: null })).toBeUndefined();
  });

  it('applies the price question to negotiated works from €500,000 or by the documents', () => {
    const negotiated = { procedure: 'competitive-negotiated' } as const;
    expect(date('price', { ...negotiated, estimateCents: 49_999_999 })?.missing).toBe('documents');
    expect(date('price', { ...negotiated, estimateCents: 50_000_000 })?.date).toBe('2027-05-03');
    expect(date('price', { ...negotiated, estimateCents: null })?.missing).toBe('estimate-unknown');
    expect(date('price', { ...negotiated, priceCheck: 'yes' })?.date).toBe('2027-05-03');
    expect(date('price', { procedure: 'unknown' })?.missing).toBe('procedure-unknown');
    expect(date('price', { priceAnswerDays: 5 })?.date).toBe('2027-04-26');
  });

  it('asks for reasons up to €140,000 awarded and from €30,000 estimated', () => {
    expect(date('reasons', { awardCents: 14_000_000 })?.date).toBe('2027-05-12');
    expect(date('reasons', { awardCents: 14_000_001 })?.missing).toBe('comes-with-letter');
    expect(date('reasons', { estimateCents: 2_999_999 })?.missing).toBe('low-value');
    expect(date('reasons', { estimateCents: 3_000_000 })?.date).toBe('2027-05-12');
    expect(date('reasons', { estimateCents: null })?.missing).toBe('estimate-unknown');
    expect(date('reasons', { awardCents: null })?.missing).toBe('award-unknown');
  });

  it('uses the two other amounts in the special sectors, and says when the sector decides', () => {
    const price = (specialSectors: Tender['specialSectors'], estimateCents: number) =>
      date('price', { procedure: 'competitive-negotiated', specialSectors, estimateCents });
    expect(price('yes', 99_999_999)?.missing).toBe('documents');
    expect(price('yes', 100_000_000)?.date).toBe('2027-05-03');
    expect(price('unknown', 49_999_999)?.missing).toBe('documents');
    expect(price('unknown', 50_000_000)?.missing).toBe('sector-unknown');
    expect(price('unknown', 100_000_000)?.date).toBe('2027-05-03');
    const reasons = (specialSectors: Tender['specialSectors'], awardCents: number) =>
      date('reasons', { specialSectors, awardCents });
    expect(reasons('yes', 43_200_000)?.date).toBe('2027-05-12');
    expect(reasons('yes', 43_200_001)?.missing).toBe('comes-with-letter');
    expect(reasons('unknown', 14_000_000)?.date).toBe('2027-05-12');
    expect(reasons('unknown', 14_000_001)?.missing).toBe('sector-unknown');
    expect(reasons('unknown', 43_200_001)?.missing).toBe('comes-with-letter');
    // The days themselves are the same.
    for (const id of ['errors', 'bound'] as const)
      expect(date(id, { specialSectors: 'yes' })).toEqual(date(id));
  });

  it('warns below the European amount that some buyers there have no legal dates', () => {
    const decides = (patch: Partial<Tender>): boolean => buyerDecides({ ...TENDER, ...patch });
    expect(decides({ specialSectors: 'yes', estimateCents: 540_399_999 })).toBe(true);
    expect(decides({ specialSectors: 'yes', estimateCents: null })).toBe(true);
    expect(decides({ specialSectors: 'yes', estimateCents: 540_400_000 })).toBe(false);
    expect(decides({ specialSectors: 'unknown' })).toBe(false);
  });

  it('does not know the amounts outside 2026 and 2027', () => {
    expect(date('reasons', { refusedOn: '2027-12-31' })?.date).toBe('2028-01-31');
    expect(date('reasons', { refusedOn: '2028-01-01' })?.missing).toBe('amounts-unknown');
    expect(date('reasons', { refusedOn: '2025-12-31' })?.missing).toBe('amounts-unknown');
  });

  it('counts a suspension claim from the last sending, with the ten-day case beside it', () => {
    expect(date('suspension', { reasonsSentOn: '2027-04-20' })).toMatchObject({
      date: '2027-05-05',
      other: '2027-04-30',
    });
  });

  it('reminds of what is still to do, from two weeks before to a week after', () => {
    const ids = (today: string, patch: Partial<Tender> = {}): string[] =>
      tenderReminders({ ...TENDER, ...patch }, today).map((one) => `${one.id} ${one.date}`);
    expect(ids('2027-02-28')).toEqual(['errors 2027-02-28', 'closes 2027-03-10']);
    expect(ids('2027-03-01')).toEqual(['closes 2027-03-10']);
    expect(ids('2027-04-28')).toEqual(['price 2027-05-03', 'reasons 2027-05-12']);
    expect(ids('2027-05-10')).toEqual(['price 2027-05-03', 'reasons 2027-05-12']);
    expect(ids('2027-05-11')).toEqual(['reasons 2027-05-12']);
    expect(
      ids('2027-04-28', { priceAnsweredOn: '2027-04-27', reasonsAskedOn: '2027-04-27' }),
    ).toEqual([]);
  });

  it('finds the tender a project’s contract can begin with', () => {
    const listed = { ...TENDER, projectId: 'p1' };
    expect(tenderFor([listed], 'p1')).toBeNull();
    expect(tenderFor([listed, { ...listed, refusedOn: null }], 'p1')?.refusedOn).toBeNull();
    expect(tenderFor([{ ...listed, refusedOn: null }], 'p2')).toBeNull();
  });
});
