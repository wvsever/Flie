import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import UninvoicedWork from './uninvoiced-work';

const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const line = (over: object = {}) => ({
  kind: 'hours',
  count: 1,
  minutes: 1920,
  cents: 0,
  onDraft: 0,
  shared: 0,
  oldest: '2020-11-09',
  latest: '2020-11-09',
  invoiceBy: '2020-12-15',
  dismissed: null,
  ...over,
});
const list = (lines: object[], orders: object[] = []) => ({
  from: '2020-01-01',
  projects: lines.length === 0 ? [] : [{ id: PROJECT, label: 'Harbour', archived: false, lines }],
  ordersWithoutProject: 0,
  orders,
});

describe('work not invoiced yet', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<UninvoicedWork>;
  const host = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const answer = async (body: object): Promise<void> => {
    await settle(fixture);
    http.expectOne('/api/v1/uninvoiced-work').flush(body);
    await settle(fixture);
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(UninvoicedWork);
    fixture.detectChanges();
  });

  it('names subcontractors on site after their last invoice', async () => {
    const one = {
      employerId: 'e',
      employerName: 'Roofer (demo)',
      hasNumber: true,
      projectLabel: 'Harbour',
      worksiteLabels: ['Quay', 'Shed'],
      days: 3,
      firstOn: '2020-11-02',
      lastOn: '2020-11-06',
    };
    const other = { ...one, employerName: 'Tiler (demo)', hasNumber: false, days: 1 };
    await answer({ ...list([]), subcontractors: [one, other] });
    const row = (name: string) => host().querySelector(`[data-subcontractor="${name}"]`);
    expect(row('Roofer (demo)')?.textContent).toMatch(/Harbour · Quay, Shed · 3 days, from/);
    expect(row('Roofer (demo)')?.querySelector('[data-no-number]')).toBeNull();
    expect(row('Tiler (demo)')?.textContent).toMatch(/1 day:.*No company number/s);
  });

  it('shows the hours of a project, the day to invoice by and orders without an invoice', async () => {
    await answer(
      list(
        [
          line({ onDraft: 1 }),
          line({
            kind: 'contract',
            cents: 500_000,
            oldest: null,
            latest: null,
            invoiceBy: null,
          }),
        ],
        [
          {
            id: 'a',
            supplierName: 'Timber Example',
            reference: null,
            worksiteLabel: 'Quay',
            projectLabel: 'Harbour',
            lastDeliveredOn: '2020-11-20',
          },
        ],
      ),
    );
    const hours = host().querySelector('[data-kind="hours"]')?.textContent ?? '';
    expect(hours).toContain('Approved hours: 32 h');
    expect(hours).toContain('the day to invoice by was');
    expect(hours).toContain('On a draft invoice: 1');
    expect(host().querySelector('[data-kind="contract"]')?.textContent).toContain('5,000');
    expect(host().querySelector('[data-order]')?.textContent).toContain('Harbour · Quay');
    expect(host().querySelector('a.btn')?.getAttribute('href')).toBe(
      `/invoices?project=${PROJECT}`,
    );
  });

  it('asks a reason, sends it with the last day, and lists the work again on request', async () => {
    await answer(list([line()]));
    host().querySelector<HTMLButtonElement>('.row-actions button')?.click();
    fixture.detectChanges();
    const reason = host().querySelector<HTMLInputElement>('#uninvoiced-reason');
    if (reason === null) throw new Error('no form');
    reason.value = 'Our own mistake';
    host()
      .querySelector('form')
      ?.dispatchEvent(new Event('submit', { cancelable: true }));
    await settle(fixture);
    const saved = http.expectOne({ method: 'PUT', url: `/api/v1/uninvoiced-work/${PROJECT}` });
    expect(saved.request.body).toEqual({
      kind: 'hours',
      through: '2020-11-09',
      reason: 'Our own mistake',
    });
    saved.flush({});
    await answer(list([line({ dismissed: { through: '2020-11-09', reason: 'Our own mistake' } })]));
    expect(host().querySelector('[data-dismissed]')?.textContent).toContain('Our own mistake');
    expect(host().querySelector('form')).toBeNull();
    host().querySelector<HTMLButtonElement>('.row-actions button')?.click();
    await settle(fixture);
    http.expectOne(`/api/v1/uninvoiced-work/${PROJECT}?kind=hours`).flush({});
    await answer(list([line()]));
  });
});
