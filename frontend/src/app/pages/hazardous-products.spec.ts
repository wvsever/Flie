import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { HazardousProducts } from './hazardous-products';
import { MyProductSheets } from './my-product-sheets';
import { productNotes, type HazardousProduct } from './product-rules';
import { SiteProducts } from './site-products';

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
  });
});
