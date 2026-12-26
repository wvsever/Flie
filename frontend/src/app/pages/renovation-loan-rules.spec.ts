import {
  asksDeposit,
  loanNotes,
  monthsLater,
  type LoanFacts,
  type LoanLender,
} from './renovation-loan-rules';

const nothing: LoanFacts = {
  sentOn: [],
  acceptedOn: null,
  signedOn: null,
  invoicedOn: null,
  plannedOn: null,
};
const loan = (lender: LoanLender, appliedOn: string | null) => ({
  lender,
  appliedOn,
  approvedOn: null,
  signedOn: null,
  depositOn: null,
});
const ids = (...args: Parameters<typeof loanNotes>) => loanNotes(...args).map(({ id }) => id);

describe('renovation loan rules (BC83)', () => {
  it('warns in Wallonia about what came before the application', () => {
    const swcs = loan('swcs', '2027-01-12');
    expect(ids(loan('swcs', null), nothing)).toEqual(['apply-first']);
    expect(ids(loan('swcs', null), { ...nothing, acceptedOn: '2027-01-13' })).toEqual([
      'before-application',
    ]);
    expect(ids(swcs, { ...nothing, acceptedOn: '2027-01-13' })).toEqual([]);
    expect(loanNotes(swcs, { ...nothing, acceptedOn: '2027-01-11' })).toEqual([
      { id: 'before-application', events: [{ event: 'accepted', day: '2027-01-11' }] },
    ]);
  });

  it('keeps warning about a deposit or work until the SWCS loan is signed', () => {
    const applied = loan('swcs', '2027-01-12');
    const facts = { ...nothing, invoicedOn: '2027-01-20', plannedOn: '2027-03-01' };
    expect(loanNotes(applied, facts)).toEqual([
      {
        id: 'before-signature',
        events: [
          { event: 'invoiced', day: '2027-01-20' },
          { event: 'planned', day: '2027-03-01' },
        ],
      },
    ]);
    expect(loanNotes({ ...applied, signedOn: '2027-03-01' }, facts)[0]).toEqual({
      id: 'before-signature',
      events: [{ event: 'invoiced', day: '2027-01-20' }],
    });
    expect(ids({ ...applied, signedOn: '2027-01-20' }, facts)).toEqual(['done-by']);
    // What came before the application is named once.
    expect(ids(applied, { ...nothing, invoicedOn: '2027-01-11' })).toEqual(['before-application']);
    expect(ids(loan('flanders', '2027-01-12'), facts)).toEqual([]);
  });

  it('names a deposit received without an invoice, for the SWCS and an unknown lender', () => {
    const applied = { ...loan('swcs', '2027-01-12'), depositOn: '2027-01-20' };
    expect(loanNotes(applied, nothing)).toEqual([
      { id: 'before-signature', events: [{ event: 'paid', day: '2027-01-20' }] },
    ]);
    expect(ids({ ...applied, signedOn: '2027-01-20' }, nothing)).toEqual(['done-by']);
    expect(ids({ ...applied, depositOn: '2027-01-11' }, nothing)).toEqual(['before-application']);
    expect(ids({ ...loan('other', null), depositOn: '2027-01-11' }, nothing)).toEqual([
      'before-application',
    ]);
    expect(
      ['', 'swcs', 'flw', 'flanders', 'other'].map((each) => asksDeposit(each as LoanLender)),
    ).toEqual([false, true, false, false, true]);
  });

  it('asks the Housing Fund’s approval before planned work', () => {
    const facts = { ...nothing, plannedOn: '2027-02-01' };
    const flw = loan('flw', '2027-01-12');
    expect(ids(flw, facts)).toEqual(['before-approval']);
    expect(ids({ ...flw, approvedOn: '2027-01-30' }, facts)).toEqual([]);
    expect(ids(flw, { ...facts, plannedOn: '2027-01-11' })).toEqual(['before-application']);
  });

  it('looks at the invoice and the age of the quotation in Flanders, not at the signature', () => {
    const facts = { ...nothing, acceptedOn: '2027-01-11', signedOn: '2027-01-11' };
    expect(ids(loan('flanders', '2027-01-12'), facts)).toEqual([]);
    expect(ids(loan('flanders', '2027-01-12'), { ...facts, invoicedOn: '2027-01-11' })).toEqual([
      'before-application',
    ]);
    expect(ids(loan('flanders', '2027-01-12'), { ...facts, invoicedOn: '2027-01-12' })).toEqual([]);
    const sent = { ...nothing, sentOn: ['2027-01-10'] };
    expect(ids(loan('flanders', '2027-07-10'), sent)).toEqual([]);
    expect(loanNotes(loan('flanders', '2027-07-11'), sent)).toEqual([
      { id: 'quotation-old', sentOn: '2027-01-10', months: 6 },
    ]);
    expect(loanNotes(loan('flanders', '2028-01-11'), sent)).toMatchObject([{ months: 12 }]);
    // A newer version sent before the application counts, a later one does not.
    expect(
      ids(loan('flanders', '2027-07-11'), { ...sent, sentOn: ['2027-01-10', '2027-06-01'] }),
    ).toEqual([]);
    expect(
      ids(loan('flanders', '2027-07-11'), { ...sent, sentOn: ['2027-01-10', '2027-07-20'] }),
    ).toEqual(['quotation-old']);
  });

  it('counts the two years of both Walloon lenders from the loan’s signature', () => {
    expect(loanNotes({ ...loan('swcs', '2027-01-12'), signedOn: '2027-03-01' }, nothing)).toEqual([
      { id: 'done-by', day: '2029-03-01' },
    ]);
    expect(ids({ ...loan('flw', '2027-01-12'), signedOn: '2027-03-01' }, nothing)).toEqual([
      'done-by',
    ]);
    expect(monthsLater('2027-08-31', 6)).toBe('2028-02-29');
  });
});
