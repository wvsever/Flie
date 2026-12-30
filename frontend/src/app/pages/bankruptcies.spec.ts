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
const HELD = {
  id: 'h1',
  side: 'ours',
  form: 'money',
  party: 'Shop example (synthetic)',
  projectLabel: 'Shop (demo)',
  amountCents: 100_000,
  reference: null,
  heldOn: null,
  invoiceId: null,
  invoiceNumber: null,
  releases: [{ amountCents: 40_000, releasedOn: '2025-08-01' }],
};
const REMARK = {
  id: 'r1',
  state: 'waiting',
  reportedOn: '2025-09-01',
  description: 'Leak under\nthe roof',
  employerName: 'Roofer Example (synthetic)',
  projectLabel: 'Shop (demo)',
};

async function render(
  seller: string | null,
  remarks: object | null = null,
  amounts: object[] = [],
) {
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
                : path === '/held-amounts'
                  ? { amounts }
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

  it('adds the money a customer holds back, once and not twice with its invoice (BC68)', async () => {
    const { root, fixture } = await render(null, null, [
      HELD,
      { ...HELD, id: 'h2', invoiceId: 'i1', invoiceNumber: 'SYNTH-1' },
      { ...HELD, id: 'h3', form: 'bank-guarantee' },
      { ...HELD, id: 'h4', side: 'theirs' },
      { ...HELD, id: 'h5', party: 'Another (synthetic)' },
      { ...HELD, id: 'h6', releases: [{ amountCents: 100_000, releasedOn: '2025-08-01' }] },
      { ...HELD, id: 'h7', invoiceId: 'i0', invoiceNumber: 'SYNTH-0', heldOn: '2025-07-01' },
    ]);
    expect(root.querySelector('[data-held]')?.textContent).toContain('€1,200.00');
    const press = (text: string): boolean => {
      const found = [...root.querySelectorAll('button')].find((one) =>
        one.textContent.includes(text),
      );
      found?.click();
      fixture.detectChanges();
      return found !== undefined;
    };
    press('Change');
    expect(press('Add money this party holds back from you (2)')).toBe(true);
    const values = (id: string): string[] =>
      [...root.querySelectorAll<HTMLInputElement>(`[id^="${id}"]`)].map(({ value }) => value);
    expect(values('line-text-')).toEqual([
      'Scaffold',
      'Shop (demo): money held back',
      'Shop (demo): money held back, Invoice SYNTH-0, 1 Jul 2025',
    ]);
    expect(values('line-amount-').slice(1)).toEqual(['600.00', '600.00']);
    expect(press('Add money this party holds back')).toBe(false);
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
