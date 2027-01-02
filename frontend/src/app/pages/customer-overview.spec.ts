import { TestBed } from '@angular/core/testing';
import { Api, ApiError } from '../api/api';
import { must } from '../testing/must';
import { CustomerOverview } from './customer-overview';
import { lateCustomers, sharedTerm } from './customer-overview-rules';
import type { CollectedInvoice } from './customer-payment-rules';

const TODAY = '2026-11-03';
const invoice = (number: string, changes: Partial<CollectedInvoice> = {}): CollectedInvoice => ({
  id: number,
  number,
  projectLabel: 'House (synthetic)',
  billToName: 'Customer Example',
  billToAddress: 'Street 1',
  billToVatNumber: null,
  customerReference: null,
  issuedOn: '2026-09-01',
  dueOn: '2026-10-01',
  grossCents: 100_000,
  creditedCents: 0,
  heldCents: 0,
  sellerName: 'Company Example',
  sellerAddress: '',
  sellerVatNumber: 'BE0000000000',
  sellerBankAccount: 'BE00 SYNTH',
  customerKind: 'consumer',
  disputedSince: null,
  version: 0,
  entries: [],
  ...changes,
});
const reminder = (happenedOn: string): CollectedInvoice['entries'][number] => ({
  id: `r-${happenedOn}`,
  kind: 'reminder',
  happenedOn,
  amountCents: null,
  channel: 'post',
});

// BC66, Economic Law Code, art. XIX.2.
describe('one letter for all late invoices of a customer', () => {
  it('takes only invoices that can be asked for now, of customers with at least two', () => {
    const found = lateCustomers(
      [
        invoice('1', { dueOn: '2026-10-20' }),
        invoice('2', { billToName: ' customer  example ' }),
        invoice('due-today', { dueOn: TODAY }),
        invoice('disputed', { disputedSince: '2026-10-05' }),
        invoice('held', { heldCents: 100_000 }),
        invoice('no-day', { dueOn: null }),
        invoice('other-address', { billToAddress: 'Street 2' }),
        invoice('3', { billToName: 'A (synthetic)', billToVatNumber: 'BE 0000.000.001' }),
        invoice('4', { billToName: 'A renamed (synthetic)', billToVatNumber: 'BE0000000001' }),
      ],
      TODAY,
    );
    expect(found.map(({ invoices }) => invoices.map(({ number }) => number))).toEqual([
      ['3', '4'],
      ['2', '1'],
    ]);
    expect(found[1]?.openCents).toBe(200_000);
  });

  it('gives every invoice at least the time its own reminder would give', () => {
    const first = invoice('1');
    const over = invoice('2', { entries: [reminder('2026-10-05')] });
    const own = sharedTerm([first], TODAY, 'electronic');
    expect(own).toBe('2026-11-17');
    expect(sharedTerm([over], TODAY, 'electronic')).toBeNull();
    expect(sharedTerm([over, first], TODAY, 'electronic')).toBe(own);
    expect(sharedTerm([invoice('3', { customerKind: 'business' })], TODAY, 'post')).toBeNull();
  });

  function render(invoices: readonly CollectedInvoice[], send: (path: string) => Promise<unknown>) {
    const sent: { path: string; body: Record<string, unknown> }[] = [];
    TestBed.configureTestingModule({
      providers: [
        {
          provide: Api,
          useValue: {
            get: () =>
              Promise.resolve({
                enabled: true,
                from: 'office@example.invalid',
                suggested: 'ann@example.invalid',
                mails: [],
                parties: [],
                rates: [{ kind: 'commercial', startsOn: '2027-01-01', rateBp: 1000 }],
              }),
            send: (_method: string, path: string, body: Record<string, unknown>) => {
              sent.push({ path, body });
              return send(path);
            },
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(CustomerOverview);
    fixture.componentRef.setInput('invoices', invoices);
    fixture.componentRef.setInput('today', TODAY);
    const reread = vi.fn(() => Promise.resolve());
    fixture.componentRef.setInput('reread', reread);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const press = async (selector: string): Promise<void> => {
      must(root.querySelector<HTMLButtonElement>(selector)).click();
      await new Promise((resolve) => setTimeout(resolve));
      fixture.detectChanges();
    };
    return { fixture, root, sent, press, reread };
  }

  it('lists each invoice and the total, and records the reminder on those without one today', async () => {
    const { fixture, root, sent, press, reread } = render(
      [
        invoice('1', { entries: [reminder('2026-10-10')] }),
        invoice('2', {
          entries: [
            {
              id: 'p',
              kind: 'payment',
              happenedOn: '2026-10-02',
              amountCents: 25_000,
              channel: null,
            },
          ],
        }),
        invoice('3', { entries: [reminder(TODAY)] }),
      ],
      () => Promise.resolve({}),
    );
    await press('button');
    const text = must(root.querySelector('article')).textContent;
    expect(text).toContain('Reminder of 3 invoices');
    expect(text).toContain('Still to pay: €750.00');
    expect(text).toContain('Total still to pay: €2,750.00');
    expect(text).toContain('naming 1, 2, 3.');
    expect(text.match(/Earlier reminder/g)).toHaveLength(1);
    await press('.btn-primary');
    expect(sent.map(({ path }) => path)).toEqual([
      '/invoices/1/payment-entries',
      '/invoices/2/payment-entries',
    ]);
    expect(sent[0]?.body).toMatchObject({
      kind: 'reminder',
      happenedOn: TODAY,
      amountCents: null,
      channel: 'post',
    });
    expect(reread).toHaveBeenCalledTimes(1);
    fixture.componentRef.setInput(
      'invoices',
      ['1', '2'].map((number) => invoice(number, { entries: [reminder(TODAY)] })),
    );
    fixture.detectChanges();
    expect(root.querySelector('.btn-primary')).toBeNull();
    expect(root.querySelector('#overview-recorded')).not.toBeNull();
  });

  it('e-mails the letter with the term that starts the day after, naming every invoice', async () => {
    const { root, sent, press, reread } = render([invoice('1'), invoice('2')], () =>
      Promise.resolve({ mail: { state: 'sent', failure: null }, replayed: false }),
    );
    await press('button');
    expect(must(root.querySelector('article')).textContent).toContain('19 Nov 2026');
    await press('[data-letter-mail] button');
    expect(
      must(root.querySelector<HTMLTextAreaElement>('#payment-reminder-all-text')).value,
    ).toContain('17 Nov 2026');
    await press('[data-letter-mail] [type="submit"]');
    await press('[data-letter-mail] .btn-primary');
    expect(sent[0]).toMatchObject({
      path: '/letter-mails',
      body: {
        kind: 'payment-reminder',
        subjectId: '1',
        alsoInvoiceIds: ['2'],
        subject: 'Reminder of 2 invoices',
      },
    });
    expect(reread).toHaveBeenCalledTimes(1);
  });

  it('adds up interest and costs for a business, and sends a private person to each invoice', async () => {
    const business = { customerKind: 'business' } as const;
    const { fixture, root, press } = render(
      [invoice('1', business), invoice('2', { ...business, customerKind: 'authority' })],
      () => Promise.resolve({}),
    );
    await press('button');
    await press('[data-claim-all]');
    // 33 days at 10.5% on €1,000 is €9.49, and €40 for each invoice.
    const rows = [...root.querySelectorAll('[data-claim]')].map((row) => row.textContent);
    expect(rows).toHaveLength(2);
    expect(rows[0]).toContain('Invoice 1: €9.49 interest, €40.00 costs');
    expect(root.textContent).toContain('€98.98 on top, €2,098.98 in all today');
    const letter = must(root.querySelectorAll('article')[1]).textContent;
    expect(letter).toContain('Late payment of 2 invoices');
    expect(letter).toContain('€2,098.98');
    // An agreed rate counts for the business only.
    const rate = must(root.querySelector<HTMLInputElement>('#field-all-claim-rate'));
    rate.value = '5';
    rate.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(root.textContent).toContain('Invoice 1: €4.52 interest');
    expect(root.textContent).toContain('Invoice 2: €9.49 interest');

    fixture.componentRef.setInput('invoices', [invoice('1', business), invoice('2')]);
    fixture.detectChanges();
    expect(root.querySelector('flie-customer-claim')).toBeNull();
    expect(root.textContent).toContain('work it out at each invoice below');
  });

  it('sends the same id again after a failure, so no reminder counts twice', async () => {
    let failing = true;
    const { root, sent, press } = render([invoice('1'), invoice('2')], () =>
      failing ? Promise.reject(new ApiError(503, null, null)) : Promise.resolve({}),
    );
    await press('button');
    await press('.btn-primary');
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    failing = false;
    await press('.btn-primary');
    expect(sent).toHaveLength(3);
    expect(sent[1]?.body['id']).toBe(sent[0]?.body['id']);
  });
});
