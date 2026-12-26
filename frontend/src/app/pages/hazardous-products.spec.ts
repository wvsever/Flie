import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { SheetFiles } from '../offline/sheet-files';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { HazardousProducts } from './hazardous-products';
import { MyProductSheets } from './my-product-sheets';
import { productNotes, type HazardousProduct } from './product-rules';
import { SiteProducts } from './site-products';

/** The test's own clone of a Blob is not a Blob; IndexedDB keeps it as it is. */
class BlobStore extends MemoryDeviceStore {
  private readonly kept = new Map<string, unknown>();
  override get<T>(key: string): Promise<T | undefined> {
    return Promise.resolve(this.kept.get(key) as T | undefined);
  }
  override set(key: string, value: unknown): Promise<void> {
    this.kept.set(key, value);
    return Promise.resolve();
  }
  override delete(key: string): Promise<void> {
    this.kept.delete(key);
    return Promise.resolve();
  }
  override keys(prefix: string): Promise<string[]> {
    return Promise.resolve([...this.kept.keys()].filter((key) => key.startsWith(prefix)));
  }
}

const URL = '/api/v1/hazardous-products';
const foam: HazardousProduct = {
  id: 'p1',
  name: 'Example PU foam',
  supplier: null,
  sheetUrl: null,
  sheetOn: null,
  sheetLanguage: null,
  hasFile: false,
  diisocyanates: 'yes',
  transportLine: null,
  version: 2,
};
const providers = () =>
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });

describe('productNotes (BC49, ADR 0114)', () => {
  it('names a missing sheet, an unanswered question and the training', () => {
    expect(productNotes(foam)).toEqual(['products.note.noSheet', 'products.note.training']);
    expect(productNotes({ ...foam, hasFile: true, diisocyanates: 'unknown' })).toEqual([
      'products.note.unknown',
    ]);
    expect(
      productNotes({ ...foam, sheetUrl: 'https://example.invalid/s', diisocyanates: 'no' }),
    ).toEqual([]);
  });
});

describe('HazardousProducts', () => {
  async function render(products: readonly HazardousProduct[]) {
    providers();
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(HazardousProducts);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne(URL).flush({ products });
    await settle(fixture);
    return { http, fixture, root: fixture.nativeElement as HTMLElement };
  }

  it('adds a product with the diisocyanates answer left open, once', async () => {
    const { http, fixture, root } = await render([]);
    const name = root.querySelector<HTMLInputElement>('#product-name');
    if (name === null) throw new Error('no name');
    name.value = ' Example glue ';
    name.dispatchEvent(new Event('input'));
    const send = () => {
      root.querySelector('form')?.dispatchEvent(new Event('submit'));
      return http.expectOne({ method: 'POST', url: URL });
    };
    const first = send();
    expect(first.request.body).toMatchObject({
      name: 'Example glue',
      sheetUrl: null,
      diisocyanates: 'unknown',
    });
    first.flush({ reason: 'https' }, { status: 422, statusText: 'x' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('https://');
    const second = send();
    expect(second.request.body).toEqual(first.request.body);
  });

  it('refuses a file over 5 MB before sending it', async () => {
    const { http, fixture, root } = await render([foam]);
    const input = root.querySelector<HTMLInputElement>('input[type="file"]');
    if (input === null) throw new Error('no file');
    const big = new File([new Uint8Array(5 * 1024 * 1024 + 1)], 'sheet.pdf');
    Object.defineProperty(input, 'files', { value: [big] });
    input.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('larger than 5 MB');
    http.verify();
  });
});

describe('SiteProducts', () => {
  it('shows a supervisor the sheets and notes, without the office’s form', async () => {
    providers();
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(SiteProducts);
    fixture.componentRef.setInput('siteId', 's1');
    fixture.detectChanges();
    const here = { ...foam, workOrderId: 'o1', workOrderTitle: 'Roof', deliveredOn: null };
    http.expectOne('/api/v1/worksites/s1/products').flush({
      products: [
        { ...here, hasFile: true, inUse: true },
        { ...here, id: 'p2', name: 'Example glue', inUse: false },
      ],
    });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const [used, done] = [...root.querySelectorAll('li')];
    expect(used?.querySelector('a')?.getAttribute('href')).toBe(`${URL}/p1/sheet`);
    expect(used?.textContent).toContain('needs a diisocyanate training');
    // An accepted work order needs no more notes.
    expect(done?.textContent).toContain('which is accepted');
    expect(done?.textContent).not.toContain('needs a diisocyanate training');
    expect(root.querySelector('details')).toBeNull();
  });
});

describe('MyProductSheets', () => {
  it('stays hidden with nothing to show, and lists the sheets per site', async () => {
    providers();
    const http = TestBed.inject(HttpTestingController);
    const show = async (products: object[]) => {
      const fixture = TestBed.createComponent(MyProductSheets);
      fixture.detectChanges();
      http.expectOne('/api/v1/me/product-sheets').flush({ enabled: true, products });
      await settle(fixture);
      return fixture.nativeElement as HTMLElement;
    };
    expect((await show([])).querySelector('section')).toBeNull();
    const root = await show([{ ...foam, worksiteLabel: 'Harbour' }]);
    expect(root.textContent).toContain('Harbour');
    expect(root.textContent).toContain('ask your supervisor');
    expect(root.textContent).not.toContain('Not a transport document');
  });

  it('shows what is on board of the van the reader drives (BC78)', async () => {
    providers();
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(MyProductSheets);
    fixture.detectChanges();
    const onBoard = {
      id: 'l1',
      vehicleLabel: 'Van 1 (demo)',
      packages: 6,
      amountThousandths: 750,
      unit: 'l',
      countedOn: '2026-12-23',
      transportLine: null,
    };
    http.expectOne('/api/v1/me/product-sheets').flush({
      enabled: true,
      products: [
        { ...foam, worksiteLabel: null, onBoard },
        {
          ...foam,
          worksiteLabel: null,
          onBoard: { ...onBoard, id: 'l2', transportLine: 'UN 1950' },
        },
      ],
    });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const rows = [...root.querySelectorAll('li')].map((row) =>
      row.textContent.replace(/\s+/g, ' ').trim(),
    );
    expect(rows[0]).toContain('Van 1 (demo) · 6 × 0.75 l · counted on 23 Dec 2026');
    expect(rows[0]).toContain('Transport line not copied from the sheet');
    expect(rows[1]).toContain('UN 1950');
    expect(root.textContent).toContain('Not a transport document');
  });

  it('keeps the PDFs on the phone, opens them without a signal and fetches a newer one (ADR 0175)', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new BlobStore(true)) },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'robin', displayName: 'Robin', role: 'employee' });
    const http = TestBed.inject(HttpTestingController);
    const fetched: string[] = [];
    const address = vi.spyOn(window.URL, 'createObjectURL').mockReturnValue('blob:kept');
    vi.stubGlobal('fetch', (url: string) => {
      fetched.push(url);
      return Promise.resolve(new Response(`%PDF-${String(fetched.length)}`));
    });
    const open = async (products: object[] | null) => {
      const fixture = TestBed.createComponent(MyProductSheets);
      fixture.detectChanges();
      const request = http.expectOne('/api/v1/me/product-sheets');
      if (products === null) request.error(new ProgressEvent('error'), { status: 0 });
      else request.flush({ enabled: true, products });
      await settle(fixture);
      await settle(fixture);
      return { root: fixture.nativeElement as HTMLElement, fixture };
    };
    try {
      const sheet = { ...foam, hasFile: true, worksiteLabel: 'Harbour', fileStoredAt: 'day-1' };
      await open([sheet]);
      const { root, fixture } = await open(null);
      const link = root.querySelector('a');
      expect(link?.getAttribute('href')).toMatch(/^blob:/);
      expect(link?.getAttribute('download')).toBe('Example PU foam.pdf');
      expect(root.querySelector('[data-kept]')).not.toBeNull();
      expect(root.textContent).toContain('No signal');
      fixture.destroy();
      expect(fetched).toEqual([`${URL}/p1/sheet`]);

      const newer = { ...sheet, fileStoredAt: 'day-2' };
      await open([newer]);
      expect(fetched).toHaveLength(2);
      const files = TestBed.inject(SheetFiles);
      expect(await files.read(newer)).not.toBeNull();
      expect(await files.read(sheet)).toBeNull();
      // The site or the choice is gone: nothing stays.
      await open([]);
      expect(await files.read(newer)).toBeNull();
    } finally {
      vi.unstubAllGlobals();
      address.mockRestore();
    }
  });
});
