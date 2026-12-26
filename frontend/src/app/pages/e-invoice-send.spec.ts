import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { InvoiceSend, InvoiceSends } from '../api/models';
import { settle } from '../testing/settle';
import { EInvoiceSend } from './e-invoice-send';

const SEND: InvoiceSend = {
  id: 's1',
  invoiceId: 'i1',
  provider: 'mock',
  test: false,
  next: 'ask',
  state: 'sent',
  failure: null,
  createdAt: '2026-12-01T09:00:00.000Z',
  updatedAt: '2026-12-01T09:00:00.000Z',
};
const MOCK: InvoiceSends['provider'] = { label: 'Mock', kind: 'mock', test: false };
const PATH = '/api/v1/invoices/i1/sends';

describe('EInvoiceSend', () => {
  let fixture: ComponentFixture<EInvoiceSend>;
  let http: HttpTestingController;
  let connected: boolean | null;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    connected = null;
  });
  afterEach(() => {
    http.verify();
  });

  const page = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const button = (text: string): HTMLButtonElement | null =>
    [...page().querySelectorAll('button')].find((each) => each.textContent.trim() === text) ?? null;
  async function list(sends: readonly InvoiceSend[], provider: InvoiceSends['provider'] = MOCK) {
    http.expectOne({ method: 'GET', url: PATH }).flush({ provider, sends });
    await settle(fixture);
  }
  async function show(
    sends: readonly InvoiceSend[],
    provider: InvoiceSends['provider'] = MOCK,
    xml: string | null = '<file/>',
  ): Promise<void> {
    fixture = TestBed.createComponent(EInvoiceSend);
    fixture.componentRef.setInput('invoiceId', 'i1');
    fixture.componentRef.setInput('number', '2026-0002');
    fixture.componentRef.setInput('customer', 'Example Client NV (synthetic)');
    fixture.componentRef.setInput('xml', xml);
    fixture.componentInstance.connected.subscribe((value) => (connected = value));
    await fixture.whenStable();
    await list(sends, provider);
  }

  it('shows nothing where no provider is configured', async () => {
    await show([], null);
    expect(page().textContent.trim()).toBe('');
    expect(connected).toBe(false);
  });

  it('asks before it sends, and does not offer a second send', async () => {
    await show([]);
    expect(connected).toBe(true);
    button('Send to the customer')?.click();
    await settle(fixture);
    expect(page().textContent).toContain('Send 2026-0002 to Example Client NV (synthetic)?');
    button('Yes, send it')?.click();
    const request = http.expectOne({ method: 'POST', url: PATH });
    expect(request.request.body).toMatchObject({ xml: '<file/>' });
    request.flush({ send: SEND, replayed: false });
    await settle(fixture);
    await list([SEND]);
    expect(page().textContent).toContain('Your provider took it.');
    expect(button('Send to the customer')).toBeNull();
  });

  it('waits for a complete file', async () => {
    await show([], MOCK, null);
    expect(button('Send to the customer')?.disabled).toBe(true);
  });

  it('repeats the same request after a lost connection', async () => {
    await show([]);
    button('Send to the customer')?.click();
    await settle(fixture);
    button('Yes, send it')?.click();
    const first = http.expectOne({ method: 'POST', url: PATH });
    first.error(new ProgressEvent('error'));
    await settle(fixture);
    await list([]);
    expect(page().querySelector('[role="alert"]')?.textContent).toContain('did not work');
    button('Yes, send it')?.click();
    const second = http.expectOne({ method: 'POST', url: PATH });
    expect(second.request.body).toEqual(first.request.body);
    second.flush({ send: SEND, replayed: true });
    await settle(fixture);
    await list([SEND]);
  });

  it('offers an unconfirmed send again, and never calls it sent', async () => {
    const open: InvoiceSend = {
      ...SEND,
      state: 'unconfirmed',
      failure: 'unavailable',
      next: 'retry',
    };
    await show([open]);
    expect(page().textContent).toContain('may or may not have been sent');
    expect(page().textContent).toContain('Your provider did not answer.');
    expect(button('Send to the customer')).toBeNull();
    button('Try again')?.click();
    http.expectOne({ method: 'POST', url: '/api/v1/invoice-sends/s1/follow-up' }).flush(SEND);
    await settle(fixture);
    await list([SEND]);
    expect(button('Ask what happened')).not.toBeNull();
  });

  it('lets a refused invoice go again, and keeps the earlier send when the provider is gone', async () => {
    await show([{ ...SEND, state: 'refused', failure: 'unknown-receiver', next: null }]);
    expect(page().textContent).toContain('not found on the Peppol network');
    expect(button('Send to the customer')).not.toBeNull();
    await show([{ ...SEND, next: 'return' }], null);
    expect(page().textContent).toContain('Your provider took it.');
    expect(button('Ask what happened')).toBeNull();
    expect(button('Download what was sent')).not.toBeNull();
  });

  it('lets the office say what happened where a repeat could send it twice', async () => {
    const open: InvoiceSend = { ...SEND, state: 'unconfirmed', failure: null, next: 'check' };
    const label = 'Example Provider';
    await show([open], { label, kind: 'api', test: false });
    expect(page().textContent).toContain('Look at your provider whether it went out.');
    expect(button('Try again')).toBeNull();
    button('It went out')?.click();
    const sent = http.expectOne({ method: 'POST', url: '/api/v1/invoice-sends/s1/settle' });
    expect(sent.request.body).toEqual({ outcome: 'sent' });
    sent.flush({ ...SEND, next: 'return' });
    await settle(fixture);
    await list([{ ...SEND, next: 'return' }], { label, kind: 'api', test: false });

    const confirm = vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValue(true);
    button('It did not arrive')?.click();
    await settle(fixture);
    http.expectNone('/api/v1/invoice-sends/s1/settle');
    button('It did not arrive')?.click();
    const returned = http.expectOne('/api/v1/invoice-sends/s1/settle');
    expect(returned.request.body).toEqual({ outcome: 'refused' });
    returned.flush({ ...SEND, state: 'refused', next: null });
    await settle(fixture);
    await list([{ ...SEND, state: 'refused', next: null }], { label, kind: 'api', test: false });
    confirm.mockRestore();
    expect(page().textContent).toContain('Did not go out, as noted by the office.');
    expect(button('Send to the customer')).not.toBeNull();
  });

  it('marks a test, which leaves the real send still to do', async () => {
    const test: InvoiceSend = { ...SEND, test: true, state: 'delivered', next: null };
    await show([test], { label: 'Example Provider', kind: 'api', test: true });
    expect(page().textContent).toContain('test environment of Example Provider');
    expect(button('Send as a test')).toBeNull();
    await show([test], { label: 'Example Provider', kind: 'api', test: false });
    expect(page().querySelector('[data-e-invoice="sends"]')?.textContent).toContain('Test:');
    expect(button('Send to the customer')).not.toBeNull();
  });

  it('asks the office to load the file itself where there is no other way', async () => {
    await show([], { label: 'Example Portal', kind: 'hand', test: false });
    button('I loaded it at Example Portal')?.click();
    await settle(fixture);
    expect(page().textContent).toContain('Note that you loaded 2026-0002 at Example Portal?');
    button('Yes, note it')?.click();
    http
      .expectOne({ method: 'POST', url: PATH })
      .flush({ send: { ...SEND, next: 'return' }, replayed: false });
    await settle(fixture);
    await list([{ ...SEND, next: 'return' }], {
      label: 'Example Portal',
      kind: 'hand',
      test: false,
    });
  });
});
