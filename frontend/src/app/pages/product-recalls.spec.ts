import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import ProductRecalls from './product-recalls';

const record = (over: object = {}) => ({
  kind: 'order',
  id: 'o1/1',
  name: 'Cable clip K7',
  worksiteId: 'north',
  worksiteLabel: 'North',
  worksiteAddress: '1 Example Street',
  archived: false,
  projectLabel: 'Quay',
  day: '2026-03-12',
  arrived: true,
  supplier: 'Synthetic Fixings',
  customer: 'Casey Example',
  ...over,
});
const found = {
  purchasesFrom: '2019-01-01',
  deviceYears: 10,
  found: [
    record({ worksiteId: 'south', worksiteLabel: 'South', archived: true, id: 'o2/1' }),
    record(),
    record({
      kind: 'product',
      id: 'p/east',
      worksiteId: 'east',
      worksiteLabel: 'East',
      supplier: null,
      day: null,
      customer: null,
    }),
  ],
  similar: [record({ id: 'o3/1', name: 'Cable clip K70' })],
  truncated: false,
};
const notice = {
  id: 'n1',
  version: 1,
  worksiteId: 'north',
  product: 'Cable clip K7',
  supplier: 'Synthetic Fixings',
  customer: 'Casey Example',
  toldOn: null,
  note: 'The clip can break. Do not hang anything on the cable.',
  solvedOn: null,
};

describe('a faulty product', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<ProductRecalls>;
  const host = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const notices = async (enabled: boolean, lines: object[] = []): Promise<void> => {
    await settle(fixture);
    http.expectOne('/api/v1/recall-notices').flush({ enabled, years: 10, notices: lines });
    await settle(fixture);
  };
  const press = async (selector: string): Promise<void> => {
    const button = host().querySelector<HTMLButtonElement>(selector);
    if (button === null) throw new Error(`no ${selector}`);
    button.click();
    await settle(fixture);
  };
  const type = (id: string, value: string): void => {
    const field = host().querySelector<HTMLInputElement>(`[id$="${id}"]`);
    if (field === null) throw new Error(`no field ${id}`);
    field.value = value;
    field.dispatchEvent(new Event('input'));
  };
  const search = async (enabled: boolean): Promise<void> => {
    type('recall-query', 'clip K7');
    host()
      .querySelector('form')
      ?.dispatchEvent(new Event('submit', { cancelable: true }));
    await settle(fixture);
    http.expectOne('/api/v1/product-search?q=clip%20K7').flush(found);
    await notices(enabled);
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProductRecalls);
    fixture.detectChanges();
  });

  it('lists each site with its supplier, how far back it looked, and K70 apart', async () => {
    await notices(false);
    await search(false);
    const text = host().querySelector('[data-found]')?.textContent ?? '';
    expect(text).toContain('Sites where clip K7 may be: 3');
    expect(text).toContain('1 Jan 2019');
    expect(
      [...host().querySelectorAll('[data-site]')].map((row) => row.getAttribute('data-site')),
    ).toEqual(['East', 'North', 'South']);
    expect(host().querySelector('[data-site="East"]')?.textContent).toContain('supplier not known');
    expect(host().querySelector('[data-site="South"]')?.textContent).toContain('Closed site');
    expect(host().querySelector('[data-similar]')?.textContent).toContain('Cable clip K70');
    // While the company did not choose to keep whom it told, nothing can be noted.
    expect(host().querySelector('[data-site] button')).toBeNull();
    await press('[data-found] > p button');
    const paper = host().querySelector('.office-paper')?.textContent ?? '';
    expect(paper).toContain(
      'Order: Cable clip K7 · delivered 12 Mar 2026 · supplier Synthetic Fixings',
    );
    expect(paper).not.toContain('K70');
  });

  it('notes a site with what was found, and drafts the letter', async () => {
    await notices(true);
    await search(true);
    await press('[data-site="North"] button');
    type('recall-note', notice.note);
    host()
      .querySelector('#recall-form')
      ?.dispatchEvent(new Event('submit', { cancelable: true }));
    await settle(fixture);
    const sent = http.expectOne({ method: 'POST', url: '/api/v1/recall-notices' });
    const { id, version, ...fields } = notice;
    expect([id, version]).toEqual(['n1', 1]);
    expect(sent.request.body).toMatchObject(fields);
    sent.flush({ notice }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne('/api/v1/recall-notices').flush({ enabled: true, years: 10, notices: [notice] });
    await settle(fixture);
    http.expectOne('/api/v1/worksites').flush({ worksites: [{ id: 'north', label: 'North' }] });
    await settle(fixture);
    const row = host().querySelector('[data-notice="Casey Example"]');
    expect(row?.textContent).toContain('Not told yet');
    await press('[data-notice] button');
    const letter = host().querySelector('.office-paper')?.textContent ?? '';
    expect(letter).toContain('supplied or installed it at North');
    expect(letter).toContain('The clip can break.');
    expect(letter).toContain('supplied to us by Synthetic Fixings');
  });
});
