import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { InvoicePrefills } from '../shared/payment-prefill';
import { settle } from '../testing/settle';
import { syntheticUbl } from '../testing/synthetic-ubl';
import { SupplierInvoicesPage } from './supplier-invoices';

const PATH = '/api/v1/supplier-invoices';
const FILES = '/api/v1/supplier-invoice-files';
const STORED = {
  id: 'f1',
  invoiceId: 'i1',
  contentType: 'application/pdf',
  sizeBytes: 2048,
  addedAt: '2026-12-05T10:00:00.000Z',
};
const INVOICE = {
  id: 'i1',
  kind: 'invoice',
  companyNumber: '0876543270',
  supplierName: 'Roofing Example (synthetic)',
  number: 'SYNTH-1',
  issuedOn: '2026-12-01',
  dueOn: null,
  netCents: 100_000,
  vatCents: 0,
  projectId: null,
};
const UNKNOWN = { ...INVOICE, id: 'i2', companyNumber: '0102030439', number: 'SYNTH-2' };
const CHECKS = {
  checks: [],
  counterparties: [{ companyNumber: '0876543270', name: 'Roofing', projectIds: ['p1'] }],
  projects: [
    { id: 'p1', label: 'Harbour Lane', active: true },
    { id: 'p2', label: 'Archived site', active: false },
  ],
  staleAfterDays: 1,
  settingsVersion: 0,
};

describe('SupplierInvoicesPage (BC38, ADR 0080)', () => {
  let fixture: ComponentFixture<SupplierInvoicesPage>;
  let http: HttpTestingController;
  let root: HTMLElement;

  const load = async (): Promise<void> => {
    http.expectOne({ method: 'GET', url: PATH }).flush({
      invoices: [INVOICE, UNKNOWN],
      truncated: false,
      years: 7,
    });
    http.expectOne('/api/v1/withholding-checks').flush(CHECKS);
    await settle(fixture);
  };
  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SupplierInvoicesPage);
    fixture.detectChanges();
    http.expectOne(FILES).flush({ files: [STORED], ready: true });
    await load();
    root = fixture.nativeElement as HTMLElement;
  });
  afterEach(() => {
    vi.restoreAllMocks();
    // Whether a creditor claims this money (BC82, claim-warning in payment-holds.spec.ts).
    http.match('/api/v1/payment-holds/companies');
    http.match('/api/v1/bankruptcy-files/parties');
    http.verify();
    fixture.destroy();
  });

  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  const value = (id: string): string | undefined =>
    root.querySelector<HTMLInputElement>(`#supplier-invoice-${id}`)?.value;
  const button = (name: string): HTMLButtonElement | undefined =>
    [...root.querySelectorAll('button')].find(
      (b) => (b.getAttribute('aria-label') ?? b.textContent.trim()) === name,
    );
  const press = async (name: string): Promise<void> => {
    button(name)?.click();
    await settle(fixture);
  };
  const open = async (content: string): Promise<void> => {
    const input = root.querySelector<HTMLInputElement>('#supplier-invoice-file');
    if (input === null) throw new Error('no file field');
    Object.defineProperty(input, 'files', {
      configurable: true,
      value: [new File([content], 'synthetic.xml')],
    });
    input.dispatchEvent(new Event('change'));
    await settle(fixture);
    await settle(fixture);
  };

  it('keeps the invoice itself with its own line, and offers to add one to each', () => {
    const links = [...root.querySelectorAll<HTMLAnchorElement>('[data-paper-file] a')];
    expect(links.map((one) => one.getAttribute('href'))).toEqual([
      '/api/v1/supplier-invoices/i1/files/f1',
    ]);
    expect(links[0]?.getAttribute('aria-label')).toContain('Roofing Example (synthetic) SYNTH-1');
    expect(text().match(/Add the invoice as a PDF or scan/g)).toHaveLength(2);
  });

  it('finds documents by number, company number or missing project', async () => {
    const found = async (query: string): Promise<(string | null)[]> => {
      const field = root.querySelector<HTMLInputElement>('#supplier-invoices-search');
      if (field === null) throw new Error('no search field');
      field.value = query;
      field.dispatchEvent(new Event('input'));
      await settle(fixture);
      return [...root.querySelectorAll('[data-invoice]')].map((row) =>
        row.getAttribute('data-invoice'),
      );
    };
    expect(await found('synth-2')).toEqual(['SYNTH-2']);
    expect(text()).toContain('1 of 2 match.');
    expect(await found('0876.543.270')).toEqual(['SYNTH-1']);
    expect(await found('1000.00 roofing')).toEqual(['SYNTH-1', 'SYNTH-2']);
    expect(await found('no project')).toEqual(['SYNTH-1', 'SYNTH-2']);
    expect(await found('nothing like it')).toEqual([]);
    expect(text()).not.toContain('Nothing recorded yet.');
  });

  it('fills the form from a file, says what is missing, and sends the facts only on save', async () => {
    expect(button('Save')?.disabled).toBe(true);
    await open(syntheticUbl({ replace: [['<cbc:Name>Synthetic roof work</cbc:Name>', '']] }));
    expect(root.querySelector('[data-missing]')?.textContent).toContain(
      'description of what was delivered',
    );
    expect(text()).toContain('Addressed to: Builders Example (synthetic), BE0123456749.');
    expect([value('number'), value('net'), value('vat')]).toEqual([
      'SYNTH-UBL-1',
      '1000.00',
      '210.00',
    ]);
    await press('Save');
    const request = http.expectOne({ method: 'POST', url: PATH });
    expect(request.request.body).toEqual({
      id: expect.any(String) as string,
      kind: 'invoice',
      companyNumber: '0876543270',
      supplierName: 'Roofing Example (synthetic)',
      number: 'SYNTH-UBL-1',
      issuedOn: '2026-12-01',
      dueOn: '2026-12-31',
      netCents: 100_000,
      vatCents: 21_000,
      projectId: null,
    });
    request.flush(
      { reason: 'already-recorded', status: 409 },
      { status: 409, statusText: 'Conflict' },
    );
    await settle(fixture);
    await load();
    expect(text()).toContain('This document is already recorded');
    expect(value('number')).toBe('SYNTH-UBL-1');
  });

  it('says when a file cannot be read', async () => {
    await open('%PDF-1.7');
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('A PDF cannot be read');
  });

  it('links a document to an active project', async () => {
    const select = root.querySelector<HTMLSelectElement>('[data-invoice="SYNTH-1"] select');
    if (select === null) throw new Error('no project field');
    expect([...select.options].map((option) => option.text.trim())).toEqual([
      'No project yet',
      'Harbour Lane',
    ]);
    select.value = 'p1';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    const request = http.expectOne(`${PATH}/i1/project`);
    expect(request.request.body).toEqual({ projectId: 'p1' });
    request.flush({ projectId: 'p1' });
    await settle(fixture);
    await load();
  });

  it('starts the payment step for a company it can advise on, and asks for a check otherwise', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    expect(button('Before you pay SYNTH-2')).toBeUndefined();
    expect(root.querySelector('[data-invoice="SYNTH-2"]')?.textContent).toContain('never checked');
    await press('Before you pay SYNTH-1');
    expect(navigate).not.toHaveBeenCalled();
    http
      .expectOne('/api/v1/supplier-invoices-to-pay')
      .flush({ documents: [{ id: 'i1', kind: 'invoice', openCents: 40_000, heldCents: 10_000 }] });
    await settle(fixture);
    expect(navigate).toHaveBeenCalledWith(['/withholding-checks/before-payment'], {
      queryParams: { number: '0876543270' },
    });
    const prefills = TestBed.inject(InvoicePrefills);
    expect(prefills.take('0876543270')).toMatchObject({
      number: 'SYNTH-1',
      netCents: 100_000,
      payCents: 30_000,
    });
    expect(prefills.take('0876543270')).toBeNull();
    // What is left could not be read: the step still starts, and says so there.
    await press('Before you pay SYNTH-1');
    http
      .expectOne('/api/v1/supplier-invoices-to-pay')
      .flush(null, { status: 500, statusText: 'Synthetic' });
    await settle(fixture);
    expect(prefills.take('0876543270')).toMatchObject({ payCents: null });
  });

  it('removes a document only after a confirmation', async () => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    await press('Remove SYNTH-1');
    http.expectNone(`${PATH}/i1`);
    confirm.mockReturnValue(true);
    await press('Remove SYNTH-1');
    http.expectOne({ method: 'DELETE', url: `${PATH}/i1` }).flush({ removed: true });
    await settle(fixture);
    await load();
    expect(text()).toContain('SYNTH-1 removed.');
  });
});
