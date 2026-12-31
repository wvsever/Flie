import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { InvoiceFile, InvoicePage } from '../api/models';
import { settle } from '../testing/settle';
import { EXPORT_MAX_BYTES, InvoiceExportPage } from './invoice-export';

const ABC_SHA256 = 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';
const A = '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b01';
const B = '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b02';
const C = '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b03';

const invoice = (overrides: Partial<InvoiceFile>): InvoiceFile => ({
  id: A,
  spentOn: '2026-03-02',
  submitterName: 'Robin Peeters (demo)',
  workerId: null,
  category: 'parking',
  amountCents: 1250,
  worksiteLabel: 'Harbour Lane 12 (demo)',
  projectLabel: null,
  supplierName: null,
  invoiceNumber: null,
  hasFile: true,
  contentType: 'image/jpeg',
  sizeBytes: 3,
  sha256: ABC_SHA256,
  archiveUntil: null,
  decidedAt: '2026-03-03T09:00:00Z',
  ...overrides,
});

const page = (invoices: InvoiceFile[], over: Partial<InvoicePage> = {}): InvoicePage => ({
  from: '2026-03-01',
  to: '2026-03-31',
  count: invoices.length,
  bytes: 9,
  invoices,
  next: null,
  ...over,
});

describe('InvoiceExportPage', () => {
  let fixture: ComponentFixture<InvoiceExportPage>;
  let http: HttpTestingController;
  let root: HTMLElement;
  let saved: Blob[];
  let names: string[];

  const text = (): string => root.textContent.replace(/\s+/g, ' ');

  async function render(archive = false): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(InvoiceExportPage);
    fixture.detectChanges();
    http.expectOne('/api/v1/company-choices').flush({ invoiceArchive: archive });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function choose(from: string, to: string): void {
    for (const [id, value] of [
      ['invoice-from', from],
      ['invoice-to', to],
    ] as const) {
      const input = root.querySelector<HTMLInputElement>(`#${id}`);
      if (input === null) throw new Error(`no ${id}`);
      input.value = value;
      input.dispatchEvent(new Event('input'));
      // The second day's earliest date follows the first one, as in a browser.
      fixture.detectChanges();
    }
  }

  async function start(): Promise<void> {
    root.querySelector<HTMLButtonElement>('#invoice-export')?.click();
    await settle(fixture);
  }

  /** Answers pending file requests until none is left, letting the page hash between them. */
  async function serveFiles(files: Record<string, string | 404>): Promise<void> {
    for (let round = 0; round < 10; round += 1) {
      const pending = http.match((request) => request.url.endsWith('/image'));
      for (const request of pending) {
        const id = request.request.url.split('/').at(-2) ?? '';
        const body = files[id];
        expect(request.request.responseType).toBe('arraybuffer');
        if (body === 404 || body === undefined)
          request.flush(null, { status: 404, statusText: 'Not Found' });
        else {
          // An ArrayBuffer of this realm, as HttpTestingController checks with instanceof.
          const bytes = new TextEncoder().encode(body);
          const buffer = new ArrayBuffer(bytes.byteLength);
          new Uint8Array(buffer).set(bytes);
          request.flush(buffer);
        }
      }
      await settle(fixture);
      if (pending.length === 0 && saved.length > 0) return;
    }
  }

  beforeEach(() => {
    saved = [];
    names = [];
    vi.spyOn(URL, 'createObjectURL').mockImplementation((blob) => {
      saved.push(blob as Blob);
      return 'blob:invoices';
    });
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined);
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      names.push(this.download);
    });
  });

  afterEach(() => {
    http.verify();
    fixture.destroy();
    vi.restoreAllMocks();
  });

  it('says whether Flie is the invoice archive, and exports either way', async () => {
    await render(true);
    expect(root.querySelector('[data-archive]')?.textContent).toContain(
      'Flie is your company’s invoice archive',
    );
    // D-470ba215-7ab8-42d4-859a-212bd28412c4: the later of the two years, with the reason.
    const archive = root.querySelector('[data-archive]')?.textContent ?? '';
    expect(archive).toContain(
      'the later of the year they were paid and the year they were sent in, because the VAT Code counts from the invoice’s date',
    );
    expect(archive).not.toContain('needs its own check');
    expect(text()).toContain('The export holds what Flie has, either way.');
  });

  it('builds a zip of the files as stored with an index, and names every mismatch', async () => {
    await render();
    choose('2026-03-01', '2026-03-31');
    await start();
    const list = http.expectOne('/api/v1/expense-receipts/invoices?from=2026-03-01&to=2026-03-31');
    list.flush(
      page([
        invoice({ id: A, supplierName: 'Quayside Parking (demo)', invoiceNumber: 'QP-0042' }),
        invoice({ id: B, spentOn: '2026-03-05', submitterName: 'Lee Janssens (demo)' }),
        invoice({ id: C, spentOn: '2026-03-07', hasFile: false, contentType: null }),
      ]),
    );
    await settle(fixture);
    await serveFiles({ [A]: 'abc', [B]: 'tampered' });

    expect(names).toEqual(['flie-invoices-2026-03-01-2026-03-31.zip']);
    expect(saved).toHaveLength(1);
    const zip = new TextDecoder().decode(await saved[0]?.arrayBuffer());
    // Stored without compression: the index and the files appear as they are.
    expect(zip.startsWith('PK\u0003\u0004')).toBe(true);
    expect(zip).toContain('index.csv');
    expect(zip).toContain(`invoices/2026-03-02_${A}.jpg`);
    expect(zip).toContain(`invoices/2026-03-05_${B}.jpg`);
    expect(zip).toContain('tampered');
    expect(zip).toContain(`"${ABC_SHA256}","${ABC_SHA256}","yes"`);
    expect(zip).toContain('"no","hash-mismatch"');
    expect(zip).toContain('"no","no-file-kept"');
    // The supplier and invoice number close each line of the index (ADR 0037 amendment).
    expect(zip).toContain('"Quayside Parking (demo)","QP-0042"');

    expect(text()).toContain('Invoices listed: 3; files in the zip: 2.');
    const problems = root.querySelector('[data-problems]');
    expect(problems?.getAttribute('role')).toBe('alert');
    expect(problems?.textContent).toContain('Invoices that could not be confirmed: 2');
    expect(problems?.textContent).toContain('Lee Janssens (demo)');
    expect(problems?.textContent).toContain('its SHA-256 does not match');
    expect(problems?.textContent).toContain('no file is kept for this receipt');
    expect(root.querySelector('[data-all-match]')).toBeNull();
    // Every invoice listed on screen too, with its supplier and invoice number.
    const rows = [...root.querySelectorAll('[data-invoice-list] tbody tr')].map((row) =>
      row.textContent.replace(/\s+/g, ' ').trim(),
    );
    expect(rows).toHaveLength(3);
    expect(rows[0]).toContain('Quayside Parking (demo)QP-0042');
  });

  it('follows the pages and flags a file storage no longer has', async () => {
    await render();
    choose('2026-03-01', '2026-03-31');
    await start();
    http
      .expectOne('/api/v1/expense-receipts/invoices?from=2026-03-01&to=2026-03-31')
      .flush(
        page([invoice({ id: A })], { count: 2, next: { afterDay: '2026-03-02', afterId: A } }),
      );
    await settle(fixture);
    http
      .expectOne(
        `/api/v1/expense-receipts/invoices?from=2026-03-01&to=2026-03-31&afterDay=2026-03-02&afterId=${A}`,
      )
      .flush(page([invoice({ id: B, spentOn: '2026-03-04' })], { count: 2 }));
    await settle(fixture);
    await serveFiles({ [A]: 'abc', [B]: 404 });
    const zip = new TextDecoder().decode(await saved[0]?.arrayBuffer());
    expect(zip).toContain('"no","file-missing"');
    expect(zip).not.toContain(`invoices/2026-03-04_${B}`);
    expect(text()).toContain('the file is missing from storage');
  });

  it('confirms when every file matches', async () => {
    await render();
    await start();
    http
      .expectOne((request) => request.url.startsWith('/api/v1/expense-receipts/invoices?from='))
      .flush(page([invoice({ id: A })]));
    await settle(fixture);
    await serveFiles({ [A]: 'abc' });
    expect(root.querySelector('[data-all-match]')?.textContent).toContain(
      'Every file matches the SHA-256 recorded when it was sent.',
    );
    expect(root.querySelector('[data-problems]')).toBeNull();
  });

  it('builds nothing for an empty or too large period', async () => {
    await render();
    await start();
    http
      .expectOne((request) => request.url.startsWith('/api/v1/expense-receipts/invoices?from='))
      .flush(page([]));
    await settle(fixture);
    expect(text()).toContain('No approved receipts were paid in this period.');
    await start();
    http
      .expectOne((request) => request.url.startsWith('/api/v1/expense-receipts/invoices?from='))
      .flush(page([invoice({ id: A })], { bytes: EXPORT_MAX_BYTES + 1 }));
    await settle(fixture);
    expect(text()).toContain('Choose a shorter period.');
    expect(saved).toEqual([]);
  });

  it('shows the server’s refusal', async () => {
    await render();
    await start();
    http
      .expectOne((request) => request.url.startsWith('/api/v1/expense-receipts/invoices?from='))
      .flush({ status: 403 }, { status: 403, statusText: 'Forbidden' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    expect(saved).toEqual([]);
  });
});
