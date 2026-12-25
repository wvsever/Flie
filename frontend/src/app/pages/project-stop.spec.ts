import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { settle } from '../testing/settle';
import ProjectStopView from './project-stop';
import type { ProjectStopPage } from './project-stop-rules';

// BC93, ADR 0147. The ticket's synthetic roof, stopped on 14 April 2027.
const URL = '/api/v1/projects/p1/stop';
const admin: ProjectStopPage = {
  projectLabel: 'Roof (synthetic)',
  canManage: true,
  stoppedOn: '2027-04-14',
  goods: [
    { source: 'delivered', item: 'Tiles', unit: 'box', quantityThousandths: 9000, amountCents: 1 },
  ],
  shifts: [{ date: '2027-04-20', worksiteId: 's1', worksiteLabel: 'Harbour Lane', people: 2 }],
  stop: {
    reason: 'customer',
    stoppedOn: '2027-04-14',
    told: 'email',
    contractOn: '2027-03-01',
    fixedPrice: 'yes',
    done: { l1: 30 },
    materials: [{ description: 'Tiles', amountCents: 180_000, returnable: 'no' }],
    receivedCents: 400_000,
    version: 2,
  },
  lines: [
    {
      id: 'l1',
      quotationTitle: 'Roof',
      description: 'Roof',
      netCents: 2_000_000,
      costCents: 1_500_000,
      taxCodeId: 'six',
    },
    {
      id: 'l2',
      quotationTitle: 'Roof',
      description: 'Gutter',
      netCents: 100,
      costCents: null,
      taxCodeId: 'six',
    },
  ],
  invoicedCents: 500_000,
  invoicedByTax: [{ taxCodeId: 'six', netCents: 500_000 }],
  invoice: null,
  orders: [{ id: 'o1', supplierName: 'Example Tiles', reference: null, expectedOn: null }],
  knownContractOn: '2027-03-01',
  publicContract: false,
};

async function render(page: ProjectStopPage) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(ProjectStopView);
  fixture.componentRef.setInput('id', 'p1');
  fixture.detectChanges();
  await settle(fixture);
  http.expectOne(`${URL}-hours`).flush({ minutes: 750, from: '2027-03-01', complete: true });
  http.expectOne({ method: 'GET', url: URL }).flush(page);
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const text = (selector = ''): string =>
    ((selector === '' ? root : root.querySelector(selector))?.textContent ?? '').replace(
      /\s+/g,
      ' ',
    );
  const click = async (name: string): Promise<void> => {
    [...root.querySelectorAll('button')]
      .find((one) => one.textContent.trim().startsWith(name))
      ?.click();
    fixture.detectChanges();
    await settle(fixture);
  };
  return { http, fixture, root, text, click };
}

describe('ProjectStopView', () => {
  it('prints the sheet of the example, and none of the margins per line for the customer', async () => {
    const page = await render(admin);
    expect(page.text('[data-hours]')).toContain('12:30');
    expect(page.text('[data-shifts]')).toContain('Harbour Lane: 2 planned');
    expect(page.text('[data-law]')).toContain('art. 1794');
    expect(page.text('[data-done]')).toContain('6,000.00');
    expect(page.text('[data-materials]')).toContain('1,800.00');
    expect(page.text('[data-margin]')).toContain('3,500.00');
    expect(page.text('[data-total]')).toContain('7,300.00');
    expect(page.text('table')).toContain('margin not known');
    expect(page.text('table')).toContain('3,500.00');

    await page.click('For the customer');
    expect(page.root.querySelector('[data-sheet=customer]')).not.toBeNull();
    expect(page.text('table')).not.toContain('margin');
    expect(page.text('table')).not.toContain('3,500.00');
    expect(page.text('article')).not.toContain('12:30');
  });

  it('prints no claim after a withdrawal, and names the new article from 1 September 2027', async () => {
    const stop = admin.stop as NonNullable<typeof admin.stop>;
    const page = await render({
      ...admin,
      stop: { ...stop, reason: 'withdrawal', contractOn: '2027-09-02' },
    });
    expect(page.text('[data-law]')).toContain('art. 7.4.32');
    expect(page.text('[data-no-claim]')).toContain('no sheet here');
    expect(page.root.querySelector('article')).toBeNull();
  });

  const prepared = async () => {
    const page = await render(admin);
    await page.click('Prepare the invoice');
    page.http.expectOne('/api/v1/invoices').flush({
      invoices: [
        {
          kind: 'invoice',
          projectId: 'p1',
          billToName: 'Customer Example',
          billToAddress: '1 Example Street',
          billToVatNumber: null,
          createdAt: '2027-03-02',
        },
      ],
      taxCodes: [{ id: 'high', label: '21%', active: true }],
    });
    await settle(page.fixture);
    page.http.expectOne({ method: 'GET', url: URL }).flush(admin);
    await settle(page.fixture);
    const select = page.root.querySelector<HTMLSelectElement>('#field-stop-tax');
    if (select === null) throw new Error('no VAT rate');
    select.value = 'high';
    select.dispatchEvent(new Event('change'));
    await settle(page.fixture);
    expect(page.text('[data-invoice-total]')).toContain('6,300.00');
    select.closest('form')?.dispatchEvent(new Event('submit'));
    const created = page.http.expectOne({ method: 'POST', url: '/api/v1/invoices' });
    const { id, ...body } = created.request.body as { id: string };
    expect(body).toEqual({
      projectId: 'p1',
      billToName: 'Customer Example',
      billToAddress: '1 Example Street',
      billToVatNumber: null,
      origin: { kind: 'project-stop' },
    });
    created.flush({});
    await settle(page.fixture);
    const line = () => page.http.expectOne(`/api/v1/invoices/${id}/lines`);
    return { ...page, id, line };
  };

  it('makes a draft invoice from the sheet, less what was invoiced (ADR 0173)', async () => {
    const page = await prepared();
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const sent: unknown[][] = [];
    for (let version = 1; version <= 4; version += 1) {
      const request = page.line();
      const body = request.request.body as Record<string, unknown>;
      expect(body['version']).toBe(version);
      sent.push([body['kind'], body['unitPriceCents'], body['taxCodeId']]);
      request.flush({});
      await settle(page.fixture);
    }
    // The gutter was not started, so it has no line.
    expect(sent).toEqual([
      ['fixed', 600_000, 'six'],
      ['fixed', 180_000, 'high'],
      ['fixed', 350_000, 'high'],
      ['other', -500_000, 'six'],
    ]);
    expect(navigate).toHaveBeenCalledWith(['/invoices', page.id]);
  });

  it('takes the draft back when a line is refused', async () => {
    const page = await prepared();
    page.line().flush({});
    await settle(page.fixture);
    page.line().flush({ reason: 'tax-code-inactive' }, { status: 409, statusText: 'Conflict' });
    await settle(page.fixture);
    const discard = page.http.expectOne(`/api/v1/invoices/${page.id}/discard`);
    expect(discard.request.body).toEqual({ version: 2 });
    discard.flush({ discarded: true });
    await settle(page.fixture);
    page.http.expectOne({ method: 'GET', url: URL }).flush(admin);
    await settle(page.fixture);
    expect(page.text('[role=alert]')).toContain('That tax code is switched off.');
  });

  it('links the invoice that was made, and offers no second one', async () => {
    const page = await render({ ...admin, invoice: { id: 'i9', number: '2027-0009' } });
    expect(page.root.querySelector('a[href="/invoices/i9"]')?.textContent).toContain('2027-0009');
    expect(page.text()).not.toContain('Prepare the invoice');
  });

  it('saves what was typed against the version read', async () => {
    const page = await render(admin);
    const field = page.root.querySelector<HTMLInputElement>('#field-done-l2');
    if (field === null) throw new Error('field');
    field.value = '101';
    field.dispatchEvent(new Event('input'));
    await settle(page.fixture);
    expect(page.text()).toContain('Check the numbers');
    field.value = '50';
    field.dispatchEvent(new Event('input'));
    await settle(page.fixture);
    // The example's days lie ahead, which the date fields refuse, so the form is sent itself.
    page.root.querySelector('form')?.dispatchEvent(new Event('submit'));
    const sent = page.http.expectOne({ method: 'PUT', url: URL });
    expect(sent.request.body).toEqual({ ...admin.stop, done: { l1: 30, l2: 50 } });
    sent.flush({ stop: admin.stop });
    await settle(page.fixture);
    page.http.expectOne({ method: 'GET', url: URL }).flush(admin);
    await settle(page.fixture);
    expect(page.text()).toContain('Saved.');
  });

  it('shows a supervisor hours, goods and shifts only', async () => {
    const page = await render({
      projectLabel: admin.projectLabel,
      canManage: false,
      stoppedOn: admin.stoppedOn,
      goods: [{ source: 'booked', item: 'Tiles', unit: 'box', quantityThousandths: 9000 }],
      shifts: admin.shifts,
    });
    expect(page.text()).toContain('Used: Tiles, 9 boxes');
    expect(page.text()).not.toContain('€');
    expect(page.root.querySelector('form')).toBeNull();
    expect(page.root.querySelector('a[href="/plan"]')).toBeNull();
  });
});
