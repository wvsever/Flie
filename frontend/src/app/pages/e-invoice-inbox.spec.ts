import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { EInvoiceInbox, type OpenedDocument } from './e-invoice-inbox';

const DOCUMENT = { reference: 'mock-in-1', sender: '0876543270', receivedOn: '2026-12-02' };
const PATH = '/api/v1/e-invoice-inbox';

describe('EInvoiceInbox', () => {
  let fixture: ComponentFixture<EInvoiceInbox>;
  let http: HttpTestingController;
  let opened: OpenedDocument[];
  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    opened = [];
    fixture = TestBed.createComponent(EInvoiceInbox);
    fixture.componentRef.setInput('provider', 'mock');
    fixture.componentInstance.opened.subscribe((document) => opened.push(document));
    await fixture.whenStable();
  });
  afterEach(() => {
    http.verify();
    vi.restoreAllMocks();
  });

  const page = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const press = (text: string): void => {
    [...page().querySelectorAll('button')]
      .find((each) => each.textContent.trim() === text)
      ?.click();
  };
  async function answer(documents: readonly unknown[], truncated = false): Promise<void> {
    http.expectOne(PATH).flush({ documents, truncated });
    await settle(fixture);
  }

  it('asks the provider only when somebody presses, and hands a document over', async () => {
    fixture.componentRef.setInput('changed', 1);
    await settle(fixture);
    http.expectNone(PATH);
    press('Look for new invoices');
    await answer([DOCUMENT, { ...DOCUMENT, reference: 'x', sender: null }], true);
    expect(page().textContent).toContain('0876.543.270');
    expect(page().textContent).toContain('Sender unknown');
    expect(page().textContent).toContain('These are the first 2.');
    press('Open');
    http.expectOne(`${PATH}/document?reference=mock-in-1`).flush({ xml: '<x/>' });
    await settle(fixture);
    expect(opened).toEqual([{ reference: 'mock-in-1', xml: '<x/>' }]);
    // Once something was recorded, the open list is asked for again.
    fixture.componentRef.setInput('changed', 2);
    await settle(fixture);
    await answer([]);
    expect(page().textContent).toContain('No new invoices at your provider.');
  });

  it('sets one aside after a question', async () => {
    press('Look for new invoices');
    await answer([DOCUMENT]);
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    press('Set aside');
    confirm.mockReturnValue(true);
    press('Set aside');
    const request = http.expectOne(`${PATH}/set-aside`);
    expect(request.request.body).toEqual({ reference: 'mock-in-1' });
    request.flush({ setAside: true });
    await settle(fixture);
    await answer([]);
    expect(page().querySelector('[data-inbox]')).toBeNull();
  });

  it('never reads silence as an empty inbox', async () => {
    press('Look for new invoices');
    http
      .expectOne(PATH)
      .flush({ reason: 'unavailable' }, { status: 503, statusText: 'Service Unavailable' });
    await settle(fixture);
    expect(page().querySelector('[role="alert"]')?.textContent).toContain('did not answer');
    expect(page().textContent).not.toContain('No new invoices');
  });
});
