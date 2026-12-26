import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import PeppolProvider, { type PeppolConnectionView } from './peppol-provider';

const URL = '/api/v1/e-invoice-connection';
const EMPTY: PeppolConnectionView = {
  known: [
    {
      id: 'example',
      label: 'Example Provider',
      docs: 'https://docs.example.invalid/',
      fields: [
        { name: 'account', secret: false },
        { name: 'apiKey', secret: true },
      ],
      asks: false,
      receives: true,
      sameAddress: true,
      note: 'own-use',
    },
  ],
  connection: null,
  canKeepKeys: true,
  canMail: false,
  demo: false,
};
const CONNECTED: PeppolConnectionView = {
  ...EMPTY,
  connection: {
    provider: 'example',
    label: 'Example Provider',
    test: true,
    values: { account: 'c-1' },
    secrets: ['apiKey'],
    usable: true,
    version: 3,
  },
};

describe('PeppolProvider', () => {
  let fixture: ComponentFixture<PeppolProvider>;
  let http: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => {
    http.verify();
  });

  const page = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (): string => page().textContent.replace(/\s+/g, ' ');
  const button = (name: string): HTMLButtonElement | undefined =>
    [...page().querySelectorAll('button')].find((each) => each.textContent.trim() === name);
  const field = (id: string): HTMLInputElement | null => page().querySelector(`#peppol-${id}`);
  async function type(id: string, value: string, event = 'input'): Promise<void> {
    const input = field(id);
    if (input === null) throw new Error(`No field ${id}`);
    input.value = value;
    input.dispatchEvent(new Event(event));
    await settle(fixture);
  }
  async function show(view: PeppolConnectionView): Promise<void> {
    fixture = TestBed.createComponent(PeppolProvider);
    fixture.detectChanges();
    http.expectOne({ method: 'GET', url: URL }).flush(view);
    await settle(fixture);
  }

  it('connects a known provider, starting in its test environment, and forgets the typed key', async () => {
    await show(EMPTY);
    expect(text()).toContain('No provider yet');
    await type('provider', 'example', 'change');
    expect(text()).toContain('Not: ask whether they arrived');
    expect(text()).toContain('Read invoices from suppliers');
    expect(text()).toContain('one address for both');
    await type('account', 'c-1');
    await type('apiKey', 'typed');
    button('Save')?.click();
    const request = http.expectOne({ method: 'PUT', url: URL });
    expect(request.request.body).toEqual({
      provider: 'example',
      version: 0,
      test: true,
      values: { account: 'c-1' },
      secrets: { apiKey: 'typed' },
    });
    request.flush(CONNECTED);
    await settle(fixture);
    expect(text()).toContain('Test environment: nothing reaches your customers.');
    expect(field('apiKey')?.value).toBe('');
    expect(text()).toContain('Stored. Leave empty to keep it.');
    await type('environment', 'real', 'change');
    expect(text()).not.toContain('Stored. Leave empty to keep it.');
  });

  it('names the field the server refused', async () => {
    await show(EMPTY);
    await type('provider', 'other', 'change');
    await type('label', 'Another');
    expect(field('api-headerName')).toBeNull();
    await type('api-auth', 'headers', 'change');
    expect(field('api-headerName')).not.toBeNull();
    await type('api-sendPath', '/{account}/send');
    expect(field('account')).not.toBeNull();
    button('Save')?.click();
    const request = http.expectOne({ method: 'PUT', url: URL });
    expect(request.request.body).toMatchObject({
      provider: 'other',
      label: 'Another',
      api: { auth: 'headers', sendPath: '/{account}/send', body: 'xml' },
      secrets: { key: '' },
    });
    request.flush(
      { field: 'api.baseUrl', reason: 'format' },
      { status: 422, statusText: 'Unprocessable' },
    );
    await settle(fixture);
    expect(page().querySelector('[role="alert"]')?.textContent).toContain(
      'This is not usable: Address of the interface (https).',
    );
  });

  it('checks and removes the connection', async () => {
    await show(CONNECTED);
    button('Check the connection')?.click();
    http
      .expectOne({ method: 'POST', url: `${URL}/check` })
      .flush({ outcome: 'reached', waiting: 2 });
    await settle(fixture);
    expect(text()).toContain('Documents waiting there: 2.');
    button('Check the connection')?.click();
    http.expectOne(`${URL}/check`).flush({ outcome: 'unauthorized' });
    await settle(fixture);
    expect(page().querySelector('[role="alert"]')?.textContent).toContain('did not accept');
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    button('Disconnect')?.click();
    const request = http.expectOne({ method: 'DELETE', url: URL });
    expect(request.request.body).toEqual({ version: 3 });
    request.flush(EMPTY);
    await settle(fixture);
    confirm.mockRestore();
    expect(text()).toContain('No provider yet');
  });

  it('offers e-mail and hand, and says what the installation lacks', async () => {
    await show({ ...EMPTY, canKeepKeys: false });
    await type('provider', 'mail', 'change');
    expect(text()).toContain('cannot send e-mail yet');
    await type('provider', 'example', 'change');
    expect(text()).toContain('no encryption key');
    await type('provider', 'hand', 'change');
    await type('label', 'Portal');
    button('Save')?.click();
    const request = http.expectOne({ method: 'PUT', url: URL });
    expect(request.request.body).toEqual({ provider: 'hand', version: 0, label: 'Portal' });
    request.flush(EMPTY);
    await settle(fixture);
  });

  it('connects nothing in a demonstration', async () => {
    await show({ ...EMPTY, demo: true });
    expect(text()).toContain('connects no real provider');
    expect(field('provider')).toBeNull();
  });
});
