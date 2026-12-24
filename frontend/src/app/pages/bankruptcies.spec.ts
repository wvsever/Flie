import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Api } from '../api/api';
import { Bankruptcies } from './bankruptcies';

const FILE = {
  id: 'f1',
  partyKind: 'customer',
  partyName: 'Shop Example (synthetic)',
  companyNumber: '0102030439',
  judgmentOn: '2025-10-01',
  claimBy: '2025-10-31',
  court: null,
  trustee: null,
  enteredOn: null,
  reference: null,
  closedOn: null,
  lines: [{ kind: 'material', invoiceId: null, description: 'Scaffold', amountCents: 50_000 }],
  version: 1,
};

async function render(seller: string | null): Promise<HTMLElement> {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([]),
      {
        provide: Api,
        useValue: {
          get: (path: string) =>
            Promise.resolve(
              path === '/bankruptcy-files'
                ? { enabled: true, years: 7, files: [FILE] }
                : path === '/customer-payments'
                  ? { enabled: false, invoices: [] }
                  : { invoices: [], settings: { sellerVatNumber: seller } },
            ),
        },
      },
    ],
  });
  const fixture = TestBed.createComponent(Bankruptcies);
  fixture.detectChanges();
  await fixture.whenStable();
  await new Promise((resolve) => setTimeout(resolve));
  fixture.detectChanges();
  const root = fixture.nativeElement as HTMLElement;
  root.querySelector<HTMLButtonElement>('[data-file] button')?.click();
  fixture.detectChanges();
  return root;
}

// BC77, Economic Law Code, arts. XX.156, XX.165 and XX.194.
describe('Bankruptcies', () => {
  it('warns that own goods on site are reclaimed in court and not with the claim', async () => {
    const root = await render('BE0000000000');
    expect(root.querySelector('[data-own-goods]')?.textContent).toContain('art. XX.194');
  });

  it('gives each company number to the party it belongs to', async () => {
    const paper = (await render('BE0000000000')).querySelector('[data-file] article');
    expect(paper?.textContent).toContain('Company number of the creditor: BE0000000000');
    expect(paper?.textContent).toContain('Company number of the bankrupt party: 0102.030.439');
  });

  it('leaves room for the own number when it is not recorded', async () => {
    const paper = (await render(null)).querySelector('[data-file] article');
    expect(paper?.textContent).toContain('Company number of the creditor: [to complete]');
  });
});
