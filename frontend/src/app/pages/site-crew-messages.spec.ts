import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { SentCrewMessage } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { SiteCrewMessages } from './site-crew-messages';

const SENT: SentCrewMessage = {
  id: 'm1',
  worksiteId: 's1',
  siteLabel: 'Harbour Lane 12',
  date: '2026-06-01',
  kind: 'safety',
  originalLanguage: 'nl',
  requiresConfirmation: true,
  versions: [
    { language: 'nl', body: 'Helm op.' },
    { language: 'fr', body: 'Casque obligatoire.' },
  ],
  senderName: 'Sam Supervisor',
  sentAt: '2026-06-01T06:00:00.000Z',
  recipients: [
    {
      workerId: 'w1',
      workerName: 'Kim Roofer',
      canRead: false,
      confirmedAt: null,
      confirmedLanguage: null,
    },
    {
      workerId: 'w2',
      workerName: 'Robin Worker',
      canRead: true,
      confirmedAt: '2026-06-01T07:12:00.000Z',
      confirmedLanguage: 'fr',
    },
    {
      workerId: 'w3',
      workerName: 'Lee Mason',
      canRead: true,
      confirmedAt: null,
      confirmedLanguage: null,
    },
  ],
};

describe('SiteCrewMessages', () => {
  let fixture: ComponentFixture<SiteCrewMessages>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(answer: SentCrewMessage[] | 403) {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [SiteCrewMessages],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    await TestBed.inject(I18n).loadPages();
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SiteCrewMessages);
    fixture.componentRef.setInput('siteId', 's1');
    fixture.detectChanges();
    await settle(fixture);
    const request = http.expectOne('/api/v1/worksites/s1/crew-messages');
    if (answer === 403) request.flush({ status: 403 }, { status: 403, statusText: 'Forbidden' });
    else request.flush({ messages: answer });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function type(selector: string, value: string): void {
    const field = must(
      root.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(selector),
    );
    field.value = value;
    field.dispatchEvent(new Event(field instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  function button(text: string): HTMLButtonElement {
    return must(
      [...root.querySelectorAll<HTMLButtonElement>('button')].find(
        (item) => item.textContent.trim() === text,
      ),
    );
  }

  it('hides itself from someone the server refuses', async () => {
    await render(403);
    expect(root.querySelector('section')).toBeNull();
  });

  it('lists who confirmed, in which language, and who has no login', async () => {
    await render([SENT]);
    expect(root.textContent).toContain('1 of 2 confirmed');
    expect(root.textContent).toContain('Robin Worker —');
    expect(root.textContent).toContain('in French');
    expect(root.textContent).toContain('Kim Roofer — no login: tell them in person');
    expect(root.textContent).toContain('Lee Mason — not confirmed yet');
    expect(root.textContent).toContain('In: Dutch, French');
  });

  it('sends the original and typed versions, and warns about a language given twice', async () => {
    await render([]);
    type('#crew-message-original', 'nl');
    type('#crew-message-body', 'Helm op.');
    button('Add a version in another language').click();
    await settle(fixture);
    const languageId = must(root.querySelector('.translation select')).id;
    const bodyId = must(root.querySelector('.translation textarea')).id;
    type(`#${languageId}`, 'nl');
    type(`#${bodyId}`, 'Casque obligatoire.');
    await settle(fixture);
    expect(root.textContent).toContain('Each language can have one version only.');
    expect(button('Send to the crew').disabled).toBe(true);
    type(`#${languageId}`, 'fr');
    await settle(fixture);
    expect(button('Send to the crew').disabled).toBe(false);
    button('Send to the crew').click();
    await settle(fixture);
    const request = http.expectOne(
      (r) => r.method === 'POST' && r.url === '/api/v1/worksites/s1/crew-messages',
    );
    expect(request.request.body).toMatchObject({
      kind: 'instruction',
      originalLanguage: 'nl',
      body: 'Helm op.',
      requiresConfirmation: true,
      translations: [{ language: 'fr', body: 'Casque obligatoire.' }],
    });
    request.flush(SENT);
    await settle(fixture);
    http.expectOne('/api/v1/worksites/s1/crew-messages').flush({ messages: [SENT] });
    await settle(fixture);
    expect(root.textContent).toContain('Sent to 3 people.');
  });

  describe("with the browser's built-in translator", () => {
    const calls: string[] = [];
    beforeEach(() => {
      calls.length = 0;
      // A fake of the browser's on-device Translator API: Dutch to French only.
      (globalThis as { Translator?: unknown }).Translator = {
        availability: ({ sourceLanguage, targetLanguage }: Record<string, string>) =>
          Promise.resolve(
            sourceLanguage === 'nl' && targetLanguage === 'fr' ? 'downloadable' : 'unavailable',
          ),
        create: () =>
          Promise.resolve({
            translate: (input: string) => {
              calls.push(input);
              return Promise.resolve(`[fr] ${input}`);
            },
            destroy: () => undefined,
          }),
      };
    });
    afterEach(() => {
      delete (globalThis as { Translator?: unknown }).Translator;
    });

    it('suggests a translation on the device, asks the sender to check it, and sends the mark', async () => {
      await render([]);
      type('#crew-message-original', 'nl');
      type('#crew-message-body', 'Helm op.');
      button('Add a version in another language').click();
      await settle(fixture);
      const languageId = must(root.querySelector('.translation select')).id;
      const bodyId = must(root.querySelector('.translation textarea')).id;
      // German has no model in this browser: no button.
      type(`#${languageId}`, 'de');
      await settle(fixture);
      expect(root.textContent).not.toContain('Suggest a translation');
      type(`#${languageId}`, 'fr');
      await settle(fixture);
      button('Suggest a translation').click();
      await settle(fixture);
      expect(calls).toEqual(['Helm op.']);
      expect(must(root.querySelector<HTMLTextAreaElement>(`#${bodyId}`)).value).toBe(
        '[fr] Helm op.',
      );
      expect(root.textContent).toContain("Suggested by this browser's translator, on this device.");

      // Not sent before the sender says they read it.
      button('Send to the crew').click();
      await settle(fixture);
      http.expectNone((r) => r.method === 'POST');
      expect(root.textContent).toContain('Read the suggested versions and confirm');
      type(`#${bodyId}`, 'Casque obligatoire.');
      const check = must(root.querySelector<HTMLInputElement>('input[name=checkedSuggestions]'));
      check.checked = true;
      check.dispatchEvent(new Event('change'));
      await settle(fixture);
      button('Send to the crew').click();
      await settle(fixture);
      const request = http.expectOne(
        (r) => r.method === 'POST' && r.url === '/api/v1/worksites/s1/crew-messages',
      );
      expect((request.request.body as { translations: unknown }).translations).toEqual([
        { language: 'fr', body: 'Casque obligatoire.', suggested: true },
      ]);
    });
  });

  it('words the refusal when nobody else is on the site', async () => {
    await render([]);
    type('#crew-message-body', 'Helm op.');
    await settle(fixture);
    button('Send to the crew').click();
    await settle(fixture);
    http
      .expectOne((r) => r.method === 'POST')
      .flush({ status: 409, reason: 'no-crew' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(root.textContent).toContain('Nobody else is assigned to this site that day.');
  });
});
