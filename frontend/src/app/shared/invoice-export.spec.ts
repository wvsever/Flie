import type { InvoiceFile } from '../api/models';
import {
  checkInvoice,
  INVOICE_CSV_COLUMNS,
  invoiceFileName,
  invoicesCsv,
  sha256Hex,
} from './invoice-export';

const ABC_SHA256 = 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';

const invoice = (overrides: Partial<InvoiceFile> = {}): InvoiceFile => ({
  id: '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b01',
  spentOn: '2026-03-02',
  submitterName: 'Robin Peeters (demo)',
  workerId: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02',
  category: 'parking',
  amountCents: 1250,
  worksiteLabel: 'Harbour Lane 12 (demo)',
  projectLabel: 'Harbour renovation (demo)',
  supplierName: 'Quayside Parking (demo)',
  invoiceNumber: 'QP-0042',
  hasFile: true,
  contentType: 'image/jpeg',
  sizeBytes: 3,
  sha256: ABC_SHA256,
  archiveUntil: '2033-12-31',
  decidedAt: '2026-03-03T09:00:00Z',
  ...overrides,
});

const abc = new TextEncoder().encode('abc');

describe('invoices for a period', () => {
  it('hashes as the server records it', async () => {
    expect(await sha256Hex(abc)).toBe(ABC_SHA256);
  });

  it('names each file by its day and receipt id', () => {
    expect(invoiceFileName(invoice())).toBe(
      'invoices/2026-03-02_6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b01.jpg',
    );
    expect(invoiceFileName(invoice({ contentType: 'image/webp' }))).toMatch(/\.webp$/);
    expect(invoiceFileName(invoice({ contentType: 'image/png' }))).toMatch(/\.png$/);
  });

  it('confirms a file whose hash matches and flags every other case', async () => {
    expect(await checkInvoice(invoice(), abc)).toMatchObject({
      sha256Now: ABC_SHA256,
      problem: null,
      fileName: 'invoices/2026-03-02_6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b01.jpg',
    });
    const changed = await checkInvoice(invoice(), new TextEncoder().encode('abd'));
    expect(changed.problem).toBe('hash-mismatch');
    // A changed file still goes into the zip, so the inspector sees it as well.
    expect(changed.fileName).not.toBeNull();
    expect((await checkInvoice(invoice(), null)).problem).toBe('file-missing');
    expect((await checkInvoice(invoice({ hasFile: false }), null)).problem).toBe('no-file-kept');
    expect((await checkInvoice(invoice({ sha256: null }), abc)).problem).toBe('no-hash-recorded');
  });

  it('writes one line per invoice, by day, with both hashes and the match', async () => {
    const later = await checkInvoice(
      invoice({ id: '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b02', spentOn: '2026-03-05' }),
      new TextEncoder().encode('changed'),
    );
    const earlier = await checkInvoice(invoice(), abc);
    const gone = await checkInvoice(
      invoice({
        id: '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b03',
        spentOn: '2026-03-01',
        hasFile: false,
        contentType: null,
        submitterName: '=HYPERLINK("x")',
        archiveUntil: null,
        projectLabel: null,
        supplierName: null,
        invoiceNumber: null,
      }),
      null,
    );
    const lines = invoicesCsv([later, earlier, gone]).split('\r\n');
    expect(lines[0]).toBe(INVOICE_CSV_COLUMNS.map((column) => `"${column}"`).join(','));
    expect(lines).toHaveLength(5);
    expect(lines[4]).toBe('');
    expect(lines[1]).toBe(
      [
        '2026-03-01',
        `'=HYPERLINK(""x"")`,
        '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02',
        'parking',
        '12.50',
        'EUR',
        '',
        'Harbour Lane 12 (demo)',
        '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b03',
        '',
        ABC_SHA256,
        '',
        'no',
        'no-file-kept',
        '',
        '',
        '',
      ]
        .map((field) => `"${field}"`)
        .join(','),
    );
    expect(lines[2]).toContain(
      `"${ABC_SHA256}","${ABC_SHA256}","yes","","2033-12-31","Quayside Parking (demo)","QP-0042"`,
    );
    expect(lines[3]).toContain('"no","hash-mismatch"');
  });
});
