import { shiftDays } from '../shared/today';
import {
  authorityLines,
  lateDays,
  latePayments,
  longestStop,
  noStart,
  partPayment,
  reportBy,
  stoppedWorks,
  type LateClaimDays,
  type WaitingContract,
} from './public-rights-rules';
import type { Stoppage, TermDays, TermFacts } from './public-term-rules';

// The acceptance evidence of BC117: a synthetic contract.
const DAYS = { processingDays: 30, verificationDays: null };
/** Its processing period ends on Thursday 1 April 2027. */
const CLAIM: LateClaimDays = {
  label: '1',
  receivedOn: '2027-03-02',
  recordOn: null,
  invoiceOn: null,
  suspendedDays: 0,
  paidOn: null,
  slowNoticeOn: null,
};
const late = (over: Partial<LateClaimDays>, today = '2027-05-03') =>
  latePayments([{ ...CLAIM, ...over }], DAYS, today)[0];

describe('an authority that pays late (BC117)', () => {
  it('shows nothing in the processing period, then the end of the thirty days', () => {
    expect(late({}, '2027-04-01')).toBeUndefined();
    expect(late({}, '2027-04-02')).toMatchObject({
      payBy: '2027-04-01',
      thirtyEnds: '2027-05-01',
      noticeFrom: '2027-05-03',
      slowFrom: '2027-05-18',
      noticeSent: false,
    });
  });

  it('lets the works slow down fifteen days after the notice, never sooner', () => {
    expect(late({ slowNoticeOn: '2027-05-03' })).toMatchObject({
      slowFrom: '2027-05-18',
      noticeSent: true,
    });
    expect(late({ slowNoticeOn: '2027-05-10' }, '2027-05-11')?.slowFrom).toBe('2027-05-25');
    // Sent before the thirty days were over: counted from the day after them.
    expect(late({ slowNoticeOn: '2027-04-20' })?.slowFrom).toBe('2027-05-17');
    // Not sent yet: a notice today.
    expect(late({}, '2027-05-20')?.slowFrom).toBe('2027-06-04');
  });

  it('gives no such right once paid, and none while the own invoice is missing', () => {
    expect(late({ paidOn: '2027-05-11' }, '2027-06-01')).toMatchObject({ slowFrom: null });
    expect(late({ paidOn: '2027-05-01' }, '2027-06-01')).toBeUndefined();
    expect(late({ recordOn: '2027-03-10' }, '2027-06-01')).toBeUndefined();
  });

  it('counts the days of extra time once for two late claims', () => {
    const claims = [
      { ...CLAIM, paidOn: '2027-05-11' },
      // Thirty days end on 8 May: three days overlap, and it is still unpaid.
      { ...CLAIM, label: '2', receivedOn: '2027-03-09' },
    ];
    const found = latePayments(claims, DAYS, '2027-05-14');
    expect(found.map(({ thirtyEnds }) => thirtyEnds)).toEqual(['2027-05-01', '2027-05-08']);
    expect(lateDays(found, '2027-05-14')).toBe(13);
    expect(lateDays(found.slice(0, 1), '2027-05-14')).toBe(10);
    expect(lateDays([], '2027-05-14')).toBe(0);
  });
});

describe('works the authority stopped (BC117)', () => {
  const facts = (stoppages: Stoppage[], over: Partial<TermDays> = {}): TermFacts<TermDays> => ({
    term: {
      termCount: 200,
      termUnit: 'working',
      saturdays: false,
      startOn: '2027-03-01',
      extraDays: 0,
      acceptedDays: [],
      stoppages,
      ...over,
    },
    weather: [],
    daysOff: [],
  });
  const until = (restartedOn: string | null): Stoppage[] => [{ from: '2027-04-06', restartedOn }];

  it('needs more than one twentieth of the term and ten working days', () => {
    expect(stoppedWorks(facts(until('2027-04-20')), null, '2027-06-01')).toEqual({
      days: 10,
      total: 200,
      damages: false,
    });
    expect(stoppedWorks(facts(until('2027-04-21')), null, '2027-06-01')).toMatchObject({
      days: 11,
      damages: true,
    });
    // One twentieth of a short term is not enough by itself.
    const short = facts(until('2027-04-14'), { termCount: 60 });
    expect(stoppedWorks(short, null, '2027-06-01')).toMatchObject({ days: 6, damages: false });
  });

  it('leaves out weather days and what falls outside the term, and counts a stop that lasts', () => {
    const wet = facts(until('2027-04-21'), { acceptedDays: ['2027-04-08'] });
    expect(stoppedWorks(wet, null, '2027-06-01')).toMatchObject({ days: 10, damages: false });
    expect(stoppedWorks(facts(until(null)), null, '2027-04-07')?.days).toBe(2);
    expect(stoppedWorks(facts(until(null)), '2027-04-09', '2027-06-01')?.days).toBe(4);
    expect(stoppedWorks(facts([]), null, '2027-06-01')).toBeNull();
    expect(stoppedWorks(facts(until(null), { startOn: null }), null, '2027-06-01')).toBeNull();
  });

  it('counts calendar days in a calendar term, at least fifteen', () => {
    const calendar = (day: string) =>
      stoppedWorks(facts(until(day), { termUnit: 'calendar', termCount: 100 }), null, '2027-06-01');
    expect(calendar('2027-04-20')).toMatchObject({ days: 14, damages: false });
    expect(calendar('2027-04-21')).toMatchObject({ days: 15, damages: true });
  });

  it('opens a part payment after thirty days of one stop', () => {
    const term = (day: string | null) => ({ stoppages: until(day) });
    expect(longestStop(term('2027-05-05'), '2027-06-01')).toBe(29);
    expect(partPayment(term('2027-05-05'), '2027-06-01')).toBe(false);
    expect(partPayment(term('2027-05-06'), '2027-06-01')).toBe(true);
    expect(partPayment(term(null), '2027-05-05')).toBe(true);
    expect(partPayment({ stoppages: [] }, '2027-06-01')).toBe(false);
    expect(reportBy('2027-04-06')).toBe('2027-05-06');
  });
});

describe('an authority that sets no start day (BC117)', () => {
  const term = (over: object = {}) => ({
    startLetterOn: null,
    startOn: null,
    largeWorks: null,
    ...over,
  });
  it('lets the contractor ask for the end after day 120', () => {
    expect(noStart('2027-02-01', null, 30_000_000, '2027-06-01')).toMatchObject({
      limitOn: '2027-06-01',
      limitDays: 120,
      because: null,
      open: false,
    });
    expect(noStart('2027-02-01', term(), null, '2027-06-02')?.open).toBe(true);
    expect(noStart(null, null, null, '2027-06-02')).toBeNull();
  });

  it('always waits until day 150 from class 6, whatever the documents say', () => {
    const guess = noStart('2027-02-01', term(), 300_000_000, '2027-06-02');
    expect(guess).toMatchObject({ limitOn: '2027-07-01', because: 'class', open: false });
    const told = noStart('2027-02-01', term({ largeWorks: false }), 300_000_000, '2027-06-02');
    expect(told).toMatchObject({ limitDays: 150, because: 'class', open: false });
    // Class 5 or lower: only with special techniques in the documents.
    const special = noStart('2027-02-01', term({ largeWorks: true }), 30_000_000, '2027-06-02');
    expect(special).toMatchObject({ limitDays: 150, because: null, open: false });
    const unknown = noStart('2027-02-01', term({ largeWorks: false }), null, '2027-06-02');
    expect(unknown).toMatchObject({ limitDays: 120, because: 'no-value', open: true });
  });

  it('gives the authority the next working day when the last day is no working day', () => {
    // Day 120 is Saturday 5 June 2027, so the right opens on Tuesday.
    expect(noStart('2027-02-05', null, 30_000_000, '2027-06-07')).toMatchObject({
      limitOn: '2027-06-05',
      from: '2027-06-08',
      open: false,
    });
    expect(noStart('2027-02-05', null, 30_000_000, '2027-06-08')?.open).toBe(true);
    // The thirty days after a late order end on Saturday 17 July 2027.
    const order = term({ startLetterOn: '2027-06-17' });
    expect(noStart('2027-02-01', order, null, '2027-07-19')).toMatchObject({
      until: '2027-07-17',
      open: true,
    });
  });

  it('ends with an order in time, and thirty days after a late one', () => {
    expect(
      noStart('2027-02-01', term({ startLetterOn: '2027-06-01' }), null, '2027-06-20'),
    ).toBeNull();
    expect(noStart('2027-02-01', term({ startOn: '2027-07-01' }), null, '2027-06-20')).toBeNull();
    const order = term({ startLetterOn: '2027-06-10', startOn: '2027-07-01' });
    expect(noStart('2027-02-01', order, null, '2027-07-10')).toMatchObject({
      until: '2027-07-10',
      open: true,
    });
    expect(noStart('2027-02-01', order, null, '2027-07-13')?.open).toBe(false);
  });
});

describe('what the Overview says (BC117)', () => {
  const contract = (over: Partial<WaitingContract> = {}): WaitingContract => ({
    ...DAYS,
    projectId: 'p1',
    projectLabel: 'Quay (demo)',
    valueCents: 30_000_000,
    concludedOn: null,
    term: null,
    claims: [],
    ...over,
  });
  const said = (over: Partial<WaitingContract>, today: string) =>
    authorityLines([contract(over)], today).map(({ kind, on }) => [kind, on]);
  const term = { startLetterOn: null, startOn: '2027-01-04', largeWorks: null, stoppages: [] };

  it('names the first claim that was not paid in time, once per contract', () => {
    const claims = [{ ...CLAIM, receivedOn: '2027-04-02' }, CLAIM];
    expect(said({ claims }, '2027-04-01')).toEqual([]);
    expect(said({ claims }, '2027-06-01')).toEqual([['unpaid', '2027-04-01']]);
    // The company's own invoice is missing, so nothing is late.
    expect(said({ claims: [{ ...CLAIM, recordOn: '2027-03-10' }] }, '2027-06-01')).toEqual([]);
  });

  it('asks to report a stop in the last two weeks of its thirty days', () => {
    const stopped = { term: { ...term, stoppages: [{ from: '2027-03-01', restartedOn: null }] } };
    expect(said(stopped, '2027-03-16')).toEqual([]);
    expect(said(stopped, '2027-03-17')).toEqual([['stop', '2027-03-31']]);
    expect(said(stopped, '2027-03-31')).toEqual([['stop', '2027-03-31']]);
    expect(said(stopped, '2027-04-01')).toEqual([]);
  });

  it('says from when the end can be asked while no start was ordered', () => {
    const from = noStart('2027-01-04', null, 30_000_000, '2027-04-01')?.from ?? '';
    expect(said({ concludedOn: '2027-01-04' }, shiftDays(from, -1))).toEqual([]);
    expect(said({ concludedOn: '2027-01-04' }, from)).toEqual([['no-start', from]]);
    expect(said({ concludedOn: '2027-01-04', term }, from)).toEqual([]);
    const ordered = { ...term, startOn: null, startLetterOn: from };
    expect(said({ concludedOn: '2027-01-04', term: ordered }, from)).toEqual([]);
  });
});
