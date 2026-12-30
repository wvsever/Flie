import {
  decodeBankFile,
  matchesFor,
  namesNumber,
  partIds,
  proposalOf,
  readBankFile,
  recordedParts,
  type BankInvoice,
  type BankPayment,
  type Direction,
} from './bank-file-rules';
import { customerBankInvoice, type CollectedInvoice } from './customer-payment-rules';
import { camtFile, codaFile, codaMovement } from '../testing/synthetic-bank-file';

const payments = (content: string, direction: Direction = 'in'): readonly BankPayment[] => {
  const file = readBankFile(content, direction);
  if ('problem' in file) throw new Error(file.problem);
  return file.payments;
};

// BC66, ADR 0178. Layout after Febelfin's CODA standard, version 2.7; every fact is made up.
describe('reading a CODA file', () => {
  it('takes the money that came in, with payer and message', () => {
    const read = payments(
      codaFile([
        codaMovement({ cents: 100_005, payer: 'Customer Example', text: 'Invoice 2026-0001' }),
        codaMovement({ sequence: 2, cents: 5_000, credit: false, payer: 'Shop Example' }),
        codaMovement({ sequence: 3, cents: 7_000, structured: '101010806817183' }),
      ]),
    );
    expect(read.map(({ day, cents, payer, text }) => [day, cents, payer, text])).toEqual([
      ['2026-12-01', 100_005, 'Customer Example', 'Invoice 2026-0001'],
      ['2026-12-01', 7_000, '', '+++010/8068/17183+++'],
    ]);
  });

  it('takes the separate payments of a total when they add up, else the total', () => {
    const file = (second: number): string =>
      codaFile([
        codaMovement({ cents: 3_000, type: '1' }),
        codaMovement({ detail: 1, cents: 1_000, type: '5', payer: 'First Example' }),
        codaMovement({ detail: 2, cents: second, type: '5', payer: 'Second Example' }),
      ]);
    expect(payments(file(2_000)).map(({ cents, payer }) => [cents, payer])).toEqual([
      [1_000, 'First Example'],
      [2_000, 'Second Example'],
    ]);
    expect(payments(file(1_999)).map(({ cents }) => cents)).toEqual([3_000]);
  });

  it('refuses a file that was changed, cut off or in another currency', () => {
    const good = codaFile([codaMovement({ cents: 100 })]);
    const problem = (content: string): unknown => {
      const file = readBankFile(content);
      return 'problem' in file ? file.problem : null;
    };
    expect(problem(good)).toBeNull();
    expect(problem(good.replace('000000000001000', '000000000002000'))).toBe('damaged');
    expect(problem(good.split('\n').slice(0, 3).join('\n'))).toBe('damaged');
    expect(problem(`${good}\nrest`)).toBe('damaged');
    expect(problem(good.replace('EUR', 'USD'))).toBe('not-euro');
    expect(problem('day;amount\n1;2')).toBe('not-a-statement');
    expect(problem('')).toBe('not-a-statement');
  });
});

describe('reading the money that went out', () => {
  const read = (content: string): unknown =>
    payments(content, 'out').map(({ day, cents, payer, text }) => [day, cents, payer, text]);

  it('takes the debits of a CODA file, and the parts of a payment file', () => {
    const file = codaFile([
      codaMovement({ cents: 9_000, payer: 'Customer Example' }),
      codaMovement({
        sequence: 2,
        cents: 5_000,
        credit: false,
        payer: 'Shop Example',
        text: 'A-1',
      }),
      codaMovement({ sequence: 3, cents: 3_000, credit: false, type: '1' }),
      codaMovement({
        sequence: 3,
        detail: 1,
        cents: 1_000,
        credit: false,
        type: '5',
        payer: 'First Example',
      }),
      codaMovement({ sequence: 3, detail: 2, cents: 2_000, credit: false, type: '5' }),
    ]);
    expect(read(file)).toEqual([
      ['2026-12-01', 5_000, 'Shop Example', 'A-1'],
      ['2026-12-01', 1_000, 'First Example', ''],
      ['2026-12-01', 2_000, '', ''],
    ]);
    expect(payments(file).map(({ cents }) => cents)).toEqual([9_000]);
  });

  it.each(['02', '08'])('takes the debits of camt.053 version %s, with who got it', (version) => {
    const file = camtFile(version, [
      { cents: 9_000, payer: 'Customer Example' },
      { cents: 5_000, indicator: 'DBIT', payer: 'Shop Example', text: 'A-1' },
      { cents: 700, indicator: 'DBIT', status: 'PDNG' },
    ]);
    expect(read(file)).toEqual([['2026-12-01', 5_000, 'Shop Example', 'A-1']]);
    expect(readBankFile(file, 'out')).toMatchObject({ skipped: 1 });
  });
});

describe('finding the supplier invoice', () => {
  const invoice = (over: Partial<BankInvoice> = {}): BankInvoice => ({
    id: 's1',
    number: 'A-1001',
    name: 'Roofing Example',
    issuedOn: '2026-11-01',
    openCents: 100_000,
    askedCents: 95_000,
    amounts: [100_000, 95_000],
    files: [],
    entries: [],
    ...over,
  });
  const debit = (over: Partial<BankPayment> = {}): BankPayment => ({
    key: 'k',
    day: '2026-12-01',
    cents: 95_000,
    payer: 'Roofing Example',
    text: '',
    ...over,
  });
  const reasons = (payment: BankPayment, ...invoices: BankInvoice[]): unknown =>
    matchesFor(payment, invoices, 'out').map(({ invoice: { id }, reason, cents }) => [
      id,
      reason,
      cents,
    ]);
  const proposed = (payment: BankPayment, ...invoices: BankInvoice[]): string =>
    proposalOf(matchesFor(payment, invoices, 'out'));

  it('fills in a number only with the name or the amount beside it', () => {
    const other = invoice({ id: 's2', name: 'Paint Example', askedCents: 1, amounts: [100_000] });
    const named = debit({ text: 'a 1001', cents: 50_000 });
    expect(reasons(named, other, invoice())).toEqual([
      ['s1', 'number', 50_000],
      ['s2', 'number-only', 1],
    ]);
    expect(proposed(named, other)).toBe('');
    // A customer's number is the company's own, so there it is enough.
    expect(proposalOf(matchesFor(named, [other]))).toBe('s2');
    expect(proposed(debit({ payer: '' }), invoice())).toBe('');
    expect(proposed(debit(), invoice())).toBe('s1');
    expect(proposed(debit(), invoice(), invoice({ id: 's3' }))).toBe('');
  });

  it('gives one debit for a payment file to each of its invoices once', () => {
    const files = [{ totalCents: 30_000, cents: 10_000, payOn: '2026-11-30' }];
    const first = invoice({ files, name: 'Paint Example' });
    const second = invoice({
      id: 's2',
      issuedOn: '2026-11-02',
      files: [{ totalCents: 30_000, cents: 20_000, payOn: '2026-11-30' }],
    });
    const total = debit({ cents: 30_000, payer: '' });
    expect(reasons(total, second, first)).toEqual([
      ['s1', 'file', 10_000],
      ['s2', 'file', 20_000],
    ]);
    const known = {
      leftCents: 20_000,
      parts: [{ invoiceId: 's1', number: 'A-1001', cents: 10_000 }],
    };
    expect(proposalOf(matchesFor(total, [first, second], 'out', known))).toBe('s2');
    expect(reasons({ ...total, day: '2026-12-11' }, first)).toEqual([]);
  });

  it('has room for a payment file of forty invoices, with the same first ids', async () => {
    const [few, many] = await Promise.all([partIds(debit()), partIds(debit(), 'out')]);
    expect([few.length, many.length]).toEqual([10, 40]);
    expect(many.slice(0, 10)).toEqual(few);
  });
});

describe('reading a camt.053 file', () => {
  it.each(['02', '08'])('takes booked money that came in from version %s', (version) => {
    const content = camtFile(version, [
      { cents: 100_005, payer: 'Customer Example', text: 'Invoice 2026-0001' },
      { cents: 500, indicator: 'DBIT' },
      { cents: 600, status: 'PDNG' },
      { cents: 700, reversal: true },
      { cents: 800, reference: '010806817183' },
    ]);
    const file = readBankFile(content);
    expect(file).toMatchObject({
      skipped: 2,
      payments: [
        {
          day: '2026-12-01',
          cents: 100_005,
          payer: 'Customer Example',
          text: 'Invoice 2026-0001',
        },
        { cents: 800, text: '+++010/8068/17183+++' },
      ],
    });
  });

  it('splits an entry whose parts add up', () => {
    const parts = [
      { cents: 1_000, payer: 'First Example' },
      { cents: 2_000, payer: 'Second Example' },
    ];
    expect(
      payments(camtFile('08', [{ cents: 3_000, parts }])).map(({ cents, payer }) => [cents, payer]),
    ).toEqual([
      [1_000, 'First Example'],
      [2_000, 'Second Example'],
    ]);
    expect(payments(camtFile('08', [{ cents: 3_001, parts }]))).toMatchObject([
      { cents: 3_001, payer: 'First Example · Second Example' },
    ]);
  });

  it('refuses another file, a broken one, a document type and another currency', () => {
    const good = camtFile('08', [{ cents: 100 }]);
    expect(readBankFile(good.replaceAll('camt.053', 'camt.054'))).toEqual({
      problem: 'not-a-statement',
    });
    expect(readBankFile(good.slice(0, -20))).toEqual({ problem: 'damaged' });
    expect(readBankFile(`<!DOCTYPE a [<!ENTITY b "c">]>${good}`)).toEqual({
      problem: 'not-a-statement',
    });
    expect(readBankFile(good.replaceAll('"EUR"', '"USD"'))).toEqual({ problem: 'not-euro' });
  });
});

describe('finding the invoice', () => {
  const invoice = (over: Partial<CollectedInvoice> = {}): CollectedInvoice => ({
    id: 'i1',
    number: '2026-0001',
    projectLabel: '',
    billToName: 'Customer Example',
    billToAddress: '',
    billToVatNumber: null,
    customerReference: null,
    issuedOn: '2026-10-01',
    dueOn: null,
    grossCents: 100_000,
    creditedCents: 0,
    heldCents: 0,
    sellerName: '',
    sellerAddress: '',
    sellerVatNumber: null,
    sellerBankAccount: null,
    customerKind: 'business',
    disputedSince: null,
    version: 0,
    entries: [],
    ...over,
  });
  const payment = (over: Partial<BankPayment> = {}): BankPayment => ({
    key: 'k',
    day: '2026-12-01',
    cents: 100_000,
    payer: '',
    text: '',
    ...over,
  });

  it('sees an invoice number in a message, however it was typed', () => {
    expect(namesNumber('fact. 2026 0001 merci', '2026-0001')).toBe(true);
    expect(namesNumber('F20260001', '2026-0001')).toBe(true);
    expect(namesNumber('2026-00012', '2026-0001')).toBe(false);
    expect(namesNumber('12026-0001', '2026-0001')).toBe(false);
    expect(namesNumber('floor 12', '12')).toBe(false);
  });

  it('puts the number first, then amount and name, and leaves out paid invoices', () => {
    const invoices = [
      invoice({ id: 'amount', number: 'A-1001', billToName: 'Other Example' }),
      invoice({ id: 'both', number: 'A-1002', billToName: 'CUSTOMER-EXAMPLE' }),
      invoice({ id: 'name', number: 'A-1003', grossCents: 5 }),
      invoice({ id: 'number', number: 'A-1004', grossCents: 7, billToName: 'Other Example' }),
      invoice({
        id: 'held',
        number: 'A-1006',
        grossCents: 105_000,
        heldCents: 5_000,
        billToName: 'X',
      }),
      invoice({ id: 'paid', number: 'A-1005', grossCents: 0 }),
    ];
    expect(
      matchesFor(
        payment({ payer: 'Customer Example', text: 'a1004' }),
        invoices.map(customerBankInvoice),
      ).map((match) => [match.invoice.id, match.reason]),
    ).toEqual([
      ['number', 'number'],
      ['both', 'amount-and-name'],
      ['amount', 'amount'],
      ['held', 'amount'],
      ['name', 'name'],
    ]);
  });

  it('gives a payment the same ids in every reading, and twins their own', async () => {
    const twin = { cents: 100, payer: 'Customer Example' };
    const read = () => payments(codaFile([codaMovement(twin), codaMovement(twin)]));
    const [first, second] = read();
    const [again] = read();
    if (first === undefined || second === undefined || again === undefined) throw new Error('none');
    expect(await partIds(first)).toEqual(await partIds(again));
    expect((await partIds(first))[0]).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-8[0-9a-f]{3}-a[0-9a-f]{3}-[0-9a-f]{12}$/,
    );
    expect(await partIds(first)).not.toEqual(await partIds(second));
  });

  it('knows what is recorded already and warns of a payment typed by hand', () => {
    const entry = (id: string, happenedOn: string, amountCents = 100_000) =>
      ({ id, kind: 'payment', happenedOn, amountCents, channel: null }) as const;
    const ids = ['a', 'b'];
    expect(
      recordedParts(payment(), ids, [invoice({ entries: [entry('a', '2026-12-01', 40_000)] })]),
    ).toEqual({
      parts: [{ invoiceId: 'i1', number: '2026-0001', cents: 40_000 }],
      leftCents: 60_000,
      nextId: 'b',
      typedOn: null,
    });
    const typed = (day: string): string | null =>
      recordedParts(payment(), ids, [invoice({ entries: [entry('z', day)] })]).typedOn;
    expect([typed('2026-11-24'), typed('2026-11-23')]).toEqual(['2026-0001', null]);
  });

  it('reads both alphabets banks write', () => {
    expect(decodeBankFile(new TextEncoder().encode('Hervé').buffer)).toBe('Hervé');
    expect(decodeBankFile(new Uint8Array([72, 233]).buffer)).toBe('Hé');
  });
});
