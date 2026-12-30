import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Api } from '../api/api';
import { CustomerPaymentsPage } from './customer-payments';

const INVOICE = {
  id: 'i1',
  number: '2026-0001',
  projectLabel: 'House (synthetic)',
  billToName: 'Customer Example',
  billToAddress: '',
  billToVatNumber: null,
  customerReference: null,
  issuedOn: '2026-10-01',
  dueOn: null,
  grossCents: 100_000,
  creditedCents: 0,
  heldCents: 0,
  sellerName: 'Company Example',
  sellerAddress: '',
  sellerVatNumber: 'BE0000000000',
  sellerBankAccount: null,
  customerKind: 'consumer',
  disputedSince: null,
  version: 0,
  entries: [],
};

// BC66, Economic Law Code, art. XIX.2, § 3, and the Act of 2 August 2002, art. 4.
describe('CustomerPaymentsPage', () => {
  async function render(invoices: readonly object[] = [INVOICE]) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: Api,
          useValue: {
            get: (path: string) =>
              Promise.resolve(
                path === '/customer-payments'
                  ? { enabled: true, years: 7, truncated: false, invoices }
                  : { enabled: false, from: null, suggested: null, mails: [], parties: [] },
              ),
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(CustomerPaymentsPage);
    fixture.detectChanges();
    await fixture.whenStable();
    await new Promise((resolve) => setTimeout(resolve));
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('[data-invoice] button')?.click();
    fixture.detectChanges();
    return { fixture, root };
  }

  it('states the amount of the penalty clause in a first reminder once it is typed', async () => {
    const { fixture, root } = await render();
    expect(root.textContent).toContain('art. XIX.2, § 3');
    expect(root.querySelector('article')?.textContent).not.toContain('under our terms');
    const input = root.querySelector<HTMLInputElement>('#letter-clause');
    if (input === null) throw new Error('no field for the penalty clause');
    input.value = '€90';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(root.querySelector('article')?.textContent).toContain('under our terms: €90.');
  });

  it('finds the invoice a payment is for, and hides the total of a group it cuts', async () => {
    const { fixture, root } = await render([
      INVOICE,
      {
        ...INVOICE,
        id: 'i2',
        number: '2026-0002',
        billToName: 'Société Exemple',
        grossCents: 98_765,
      },
    ]);
    const search = (query: string): (string | null)[] => {
      const field = root.querySelector<HTMLInputElement>('#customer-payments-search');
      if (field === null) throw new Error('no search field');
      field.value = query;
      field.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      return [...root.querySelectorAll('[data-invoice]')].map((row) =>
        row.getAttribute('data-invoice'),
      );
    };
    expect(root.querySelector('[data-group] > .amount')?.textContent).toContain('1,987.65');
    expect(search('987.65')).toEqual(['2026-0002']);
    expect(root.querySelector('[data-group] > .amount')).toBeNull();
    expect(root.textContent).toContain('1 of 2 match.');
    expect(search('societe')).toEqual(['2026-0002']);
    expect(search('house 0001')).toEqual(['2026-0001']);
    expect(search('nobody')).toEqual([]);
    expect(search('')).toHaveLength(2);
  });

  it('gives the term between businesses where an invoice has no due day', async () => {
    const { root } = await render();
    expect(root.querySelector('[data-group="no-day"]')?.textContent).toContain('within 30 days');
  });
});
