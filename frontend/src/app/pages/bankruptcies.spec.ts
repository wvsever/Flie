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
  endsOn: null,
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
  file: object = {},
  payments: object = { enabled: false, invoices: [] },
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
                ? { enabled: true, years: 7, files: [{ ...FILE, ...file }] }
                : path === '/held-amounts'
                  ? { amounts }
                  : path === '/after-sales' && remarks !== null
                    ? remarks
                    : path === '/customer-payments'
                      ? payments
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

  it('shows what the company holds of this party, also on the paper (BC68)', async () => {
    const theirs = { ...HELD, side: 'theirs' };
    const { root } = await render(null, null, [
      theirs,
      { ...theirs, id: 'h2', form: 'bank-guarantee', reference: 'G-1', endsOn: '2026-03-31' },
      { ...theirs, id: 'h3', party: 'Another (synthetic)' },
      { ...theirs, id: 'h4', releases: [{ amountCents: 100_000, releasedOn: '2025-08-01' }] },
    ]);
    const note = root.querySelector('[data-security]')?.textContent ?? '';
    expect(note).toContain('Money held back €600.00, Shop (demo); Bank guarantee €600.00');
    expect(note).toContain('G-1, Ends on 31 Mar 2026');
    // Three months after the judgment of 1 October 2025.
    expect(note).toContain('by 1 Jan 2026 at the latest (art. XX.156)');
    const paper = root.querySelector('[data-file] article')?.textContent ?? '';
    expect(paper.split('Held of the bankrupt party: ')).toHaveLength(3);
  });

  it('names no last day when only money is held, and nothing in a closed file', async () => {
    const theirs = { ...HELD, side: 'theirs' };
    const { root } = await render(null, null, [theirs]);
    expect(root.querySelector('[data-security]')?.textContent).not.toContain('XX.156');
    TestBed.resetTestingModule();
    const closed = await render(null, null, [theirs], { closedOn: '2025-12-01' });
    expect(closed.root.querySelector('[data-security]')).toBeNull();
  });

  it('says which claimed amounts were paid or released since', async () => {
    const line = (description: string, amountCents: number | null, invoiceId: string | null) => ({
      kind: 'other',
      invoiceId,
      description,
      amountCents,
    });
    const lines = [
      line('Invoice SYNTH-1', 100_000, 'i1'),
      line('Invoice SYNTH-2', 50_000, 'i2'),
      line('Invoice of another year', 9_000, 'gone'),
      line('Shop (demo): money held back', 100_000, null),
      line('Work', null, null),
    ];
    const invoice = { ...INVOICE, creditedCents: 0, sellerVatNumber: null };
    const paid = {
      enabled: true,
      invoices: [
        { ...invoice, grossCents: 100_000, entries: [{ kind: 'payment', amountCents: 75_000 }] },
        { ...invoice, id: 'i2', number: 'SYNTH-2', grossCents: 50_000, entries: [] },
      ],
    };
    const shown = async (file: object, payments?: object): Promise<string[]> => {
      TestBed.resetTestingModule();
      const { root } = await render(null, null, [HELD], file, payments);
      return [...root.querySelectorAll('[data-paid-since]')].map((one) => one.textContent);
    };
    const notes = await shown({ lines }, paid);
    expect(notes).toHaveLength(2);
    expect(notes[0]).toContain('“Invoice SYNTH-1”: the claim says €1,000.00, and €250.00 is open');
    expect(notes[1]).toContain('the claim says €1,000.00, and €600.00 is open');
    expect(notes[1]).toContain('before you enter the claim');
    // Without recorded payments Flie knows nothing about an invoice.
    const entered = await shown({ lines, enteredOn: '2025-10-20' });
    expect(entered).toHaveLength(1);
    expect(entered[0]).toContain('Tell the trustee');
    expect(await shown({ lines, closedOn: '2025-12-01' }, paid)).toEqual([]);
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
