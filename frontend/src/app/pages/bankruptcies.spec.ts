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

const INVOICE = {
  id: 'i1',
  kind: 'invoice',
  state: 'issued',
  number: 'SYNTH-1',
  billToName: 'Shop example (synthetic)',
  projectLabel: 'Shop (demo)',
  grossCents: 1,
};
const REMARK = {
  id: 'r1',
  state: 'waiting',
  reportedOn: '2025-09-01',
  description: 'Leak under\nthe roof',
  employerName: 'Roofer Example (synthetic)',
  projectLabel: 'Shop (demo)',
};

async function render(seller: string | null, remarks: object | null = null) {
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
                : path === '/after-sales' && remarks !== null
                  ? remarks
                  : path === '/customer-payments'
                    ? { enabled: false, invoices: [] }
                    : { invoices: [INVOICE], settings: { sellerVatNumber: seller } },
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
  return { root, fixture };
}

// BC77, Economic Law Code, arts. XX.156, XX.165 and XX.194.
describe('Bankruptcies', () => {
  it('warns that own goods on site are reclaimed in court and not with the claim', async () => {
    const { root } = await render('BE0000000000');
    expect(root.querySelector('[data-own-goods]')?.textContent).toContain('art. XX.194');
  });

  it('gives each company number to the party it belongs to', async () => {
    const paper = (await render('BE0000000000')).root.querySelector('[data-file] article');
    expect(paper?.textContent).toContain('Company number of the creditor: BE0000000000');
    expect(paper?.textContent).toContain('Company number of the bankrupt party: 0102.030.439');
  });

  it('leaves room for the own number when it is not recorded', async () => {
    const paper = (await render(null)).root.querySelector('[data-file] article');
    expect(paper?.textContent).toContain('Company number of the creditor: [to complete]');
  });

  it('names open complaints, and adds a subcontractor’s to the claim (BC64, ADR 0172)', async () => {
    const files = [REMARK, { ...REMARK, id: 'r2', state: 'done' }];
    const { root, fixture } = await render(null, { enabled: true, files });
    // The file is about the customer of the project: a remark there is no claim.
    expect(root.querySelector('[data-remarks]')?.textContent).toContain('projects: 1');
    const name = root.querySelector<HTMLInputElement>('#file-name');
    const kind = root.querySelector<HTMLSelectElement>('#file-kind');
    if (name === null || kind === null) throw new Error('no form');
    const add = (): HTMLButtonElement | undefined =>
      [...root.querySelectorAll('button')].find((one) =>
        one.textContent.includes('Add open complaints'),
      );
    name.value = 'roofer example  (synthetic)';
    name.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(add()).toBeUndefined();
    kind.value = 'subcontractor';
    kind.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    add()?.click();
    fixture.detectChanges();
    expect(root.querySelector<HTMLInputElement>('#line-text-0')?.value).toBe(
      'Shop (demo): complaint of 1 Sept 2025: Leak under the roof',
    );
    expect(root.querySelector<HTMLInputElement>('#line-amount-0')?.value).toBe('');
    expect(add()).toBeUndefined();
  });
});
