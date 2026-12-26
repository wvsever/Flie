import {
  declareBy,
  earlierClaims,
  holdState,
  owedTo,
  workingDayFrom,
  type PaymentHold,
} from './payment-hold-rules';
import type { PayableDocument } from './supplier-to-pay-rules';

const HOLD: PaymentHold = {
  id: 'h1',
  partyName: 'Roofing (demo)',
  companyNumber: '0876543270',
  claimantKind: 'tax',
  claimant: 'Tax office (demo)',
  reference: null,
  receivedOn: '2027-03-05',
  kind: 'hold',
  amountCents: null,
  declaredOn: null,
  closedOn: null,
  version: 1,
};
const INVOICE: PayableDocument = {
  id: 'i88',
  kind: 'invoice',
  companyNumber: '0876543270',
  supplierName: 'Roofing (demo)',
  number: '88',
  issuedOn: '2027-02-01',
  dueOn: null,
  projectId: null,
  netCents: 420_000,
  vatCents: 0,
  openCents: 420_000,
  approval: 'approved',
};

describe('creditors’ claims (BC82)', () => {
  it('counts fifteen days and moves a last day that is no working day', () => {
    expect(declareBy(HOLD)).toBe('2027-03-22');
    expect(declareBy({ ...HOLD, receivedOn: '2027-03-01' })).toBe('2027-03-16');
    // Day fifteen is Easter Monday; then 1 January, a Friday, and the weekend after it.
    expect(declareBy({ ...HOLD, receivedOn: '2027-03-14' })).toBe('2027-03-30');
    expect(workingDayFrom('2027-01-01')).toBe('2027-01-04');
    expect(declareBy({ ...HOLD, kind: 'other' })).toBeNull();
  });

  it('is passed the day after the last one', () => {
    expect(holdState(HOLD, '2027-03-22')).toBe('open');
    expect(holdState(HOLD, '2027-03-23')).toBe('passed');
    expect(holdState({ ...HOLD, kind: 'other' }, '2027-04-23')).toBe('no-day');
    expect(holdState({ ...HOLD, declaredOn: '2027-03-10' }, '2027-04-23')).toBe('declared');
    expect(holdState({ ...HOLD, closedOn: '2027-03-10' }, '2027-04-23')).toBe('closed');
  });

  it('names earlier open claims on the same company only', () => {
    const second = { ...HOLD, id: 'h2', receivedOn: '2027-03-10' };
    const other = { ...HOLD, id: 'h3', companyNumber: '0400000086' };
    const closed = { ...HOLD, id: 'h4', closedOn: '2027-03-08' };
    const holds = [second, HOLD, other, closed];
    expect(earlierClaims(second, holds)).toEqual([HOLD]);
    expect(earlierClaims(HOLD, holds)).toEqual([]);
  });

  it('adds up what is open and takes credit notes off, never below zero', () => {
    const credit = { ...INVOICE, id: 'c1', kind: 'credit-note' as const, openCents: 20_000 };
    const documents = [
      INVOICE,
      { ...INVOICE, id: 'i91', approval: 'open' as const, openCents: 100 },
      { ...INVOICE, id: 'paid', openCents: 0 },
      { ...INVOICE, id: 'other', companyNumber: '0400000086' },
      credit,
    ];
    const owed = owedTo('0876543270', { documents });
    expect(owed.documents.map(({ id }) => id)).toEqual(['i88', 'i91', 'c1']);
    expect(owed.cents).toBe(400_100);
    expect(owedTo('0876543270', { documents: [credit] }).cents).toBe(0);
  });
});
