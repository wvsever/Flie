import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { I18n } from '../i18n/i18n.service';
import type { SiteCrewMessage } from '../shared/crew-messages';
import { localToday } from '../shared/today';
import { settle } from '../testing/settle';
import { SiteCrewMessages } from './site-crew-messages';

// BC20, ADR 0034: the sender's side on the site page. Invented names and text.
const PATH = '/api/v1/worksites/s1/crew-messages';
const today = localToday('Europe/Brussels');
const SENT: SiteCrewMessage = {
  id: 'm1',
  worksiteId: 's1',
  worksiteLabel: 'Harbour Lane 12',
  date: today,
  kind: 'safety',
  originalLanguage: 'nl',
  texts: [
    { language: 'nl', body: 'Helm verplicht op de vloerplaat.' },
    { language: 'fr', body: 'Casque obligatoire sur la dalle.' },
  ],
  askConfirmation: true,
  sentByName: 'Sam Supervisor',
  sentAt: `${today}T05:00:00.000Z`,
  recipients: [
    { workerId: 'w1', workerName: 'Ann', hasSignIn: true, confirmedAt: `${today}T06:00:00.000Z` },
    { workerId: 'w2', workerName: 'Bert', hasSignIn: true, confirmedAt: null },
    { workerId: 'w3', workerName: 'Kim', hasSignIn: false, confirmedAt: null },
  ],
};

async function render(messages: SiteCrewMessage[] = [SENT], language: 'en' | 'nl' = 'en') {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  const i18n = TestBed.inject(I18n);
  i18n.choose(language);
  TestBed.tick();
  await i18n.loadPages();
  await i18n.ready();
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(SiteCrewMessages);
  fixture.componentRef.setInput('siteId', 's1');
  fixture.detectChanges();
  await settle(fixture);
  http.expectOne(PATH).flush({ messages });
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  const set = async (selector: string, value: string, event = 'input'): Promise<void> => {
    const field = root.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
      selector,
    );
    if (field === null) throw new Error(selector);
    field.value = value;
    field.dispatchEvent(new Event(event));
    await settle(fixture);
  };
  const submit = async (): Promise<void> => {
    root.querySelector<HTMLButtonElement>('button[type=submit]')?.click();
    await settle(fixture);
  };
  return { fixture, http, root, text, set, submit };
}

describe('SiteCrewMessages', () => {
  it('shows who confirmed, and who Flie cannot reach', async () => {
    const { text } = await render();
    expect(text()).toContain('Helm verplicht op de vloerplaat.');
    expect(text()).toContain('Not available in your language. Shown in Dutch');
    expect(text()).toContain('Written in: Dutch, French.');
    expect(text()).toContain('1 of 2 confirmed reading it');
    expect(text()).toContain('Ann: confirmed on');
    expect(text()).toContain('Bert: not confirmed yet');
    expect(text()).toContain('Kim: has no sign-in, so Flie cannot show it.');
  });

  it('sends the original and only the versions a person filled in, and keeps the id for a retry', async () => {
    const { fixture, http, set, submit, text } = await render([]);
    expect(text()).toContain('No messages in the last 30 days.');
    await set('#crew-message-kind', 'safety', 'change');
    await set('#crew-message-language', 'nl', 'change');
    await set('#crew-message-original', 'Helm verplicht.');
    await set('#crew-message-fr', 'Casque obligatoire.');
    await submit();
    const first = http.expectOne((r) => r.method === 'POST' && r.url === PATH);
    const body = first.request.body as Record<string, unknown>;
    expect(body).toMatchObject({
      date: today,
      kind: 'safety',
      originalLanguage: 'nl',
      askConfirmation: true,
      texts: [
        { language: 'nl', body: 'Helm verplicht.' },
        { language: 'fr', body: 'Casque obligatoire.' },
      ],
    });
    // A lost answer: sending again is the same message, which the server replays.
    first.error(new ProgressEvent('error'), { status: 0 });
    await settle(fixture);
    await submit();
    const second = http.expectOne((r) => r.method === 'POST' && r.url === PATH);
    expect((second.request.body as { id: string }).id).toBe(body['id']);
    second.flush({ id: body['id'], recipients: 2, replayed: true });
    await settle(fixture);
    expect(text()).toContain('Sent to 2 people.');
    http.expectOne((r) => r.method === 'GET' && r.url === PATH).flush({ messages: [SENT] });
  });

  it('refuses an empty original before sending, and explains the server’s refusals', async () => {
    const { fixture, http, set, submit, text } = await render([]);
    // Only spaces passes the browser's required check; the page's own check catches it.
    await set('#crew-message-original', '   ');
    await submit();
    expect(text()).toContain('Write the message in the language you chose');
    http.expectNone((r) => r.method === 'POST');
    await set('#crew-message-original', 'Delivery at ten.');
    await submit();
    http
      .expectOne((r) => r.method === 'POST' && r.url === PATH)
      .flush({ reason: 'no-crew' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(text()).toContain('Nobody is assigned to this site on that day.');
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

    it('suggests a version on the device, asks the sender to check it, and marks it as suggested', async () => {
      const { fixture, http, root, set, submit, text } = await render([]);
      await set('#crew-message-language', 'nl', 'change');
      await settle(fixture);
      const buttons = (): HTMLButtonElement[] =>
        [...root.querySelectorAll<HTMLButtonElement>('button')].filter((button) =>
          button.textContent.includes('Suggest a translation'),
        );
      // Only the pair the browser can translate gets a button, disabled until there is a text.
      expect(buttons()).toHaveLength(1);
      expect(buttons()[0]?.disabled).toBe(true);
      await set('#crew-message-original', 'Helm verplicht.');
      buttons()[0]?.click();
      await settle(fixture);
      expect(calls).toEqual(['Helm verplicht.']);
      expect(root.querySelector<HTMLTextAreaElement>('#crew-message-fr')?.value).toBe(
        '[fr] Helm verplicht.',
      );
      expect(text()).toContain("Suggested by this browser's translator, on this device.");

      // Not sent before the sender says they read it.
      await submit();
      http.expectNone((r) => r.method === 'POST');
      expect(text()).toContain('Read the suggested versions and confirm');
      await set('#crew-message-fr', 'Casque obligatoire.');
      const check = root.querySelector<HTMLInputElement>('input[name=checkedSuggestions]');
      if (check === null) throw new Error('no check box');
      check.checked = true;
      check.dispatchEvent(new Event('change'));
      await settle(fixture);
      await submit();
      const sent = http.expectOne((r) => r.method === 'POST' && r.url === PATH);
      expect((sent.request.body as { texts: unknown[] }).texts).toEqual([
        { language: 'nl', body: 'Helm verplicht.', suggested: false },
        { language: 'fr', body: 'Casque obligatoire.', suggested: true },
      ]);
    });

    it('shows a suggested version as suggested and checked by the sender', async () => {
      const suggested: SiteCrewMessage = {
        ...SENT,
        texts: [
          { language: 'nl', body: 'Helm verplicht op de vloerplaat.', suggested: false },
          { language: 'en', body: 'Helmet required on the slab.', suggested: true },
        ],
      };
      const { text } = await render([suggested]);
      expect(text()).toContain('Helmet required on the slab.');
      expect(text()).toContain(
        'Translation suggested by a translator and checked by Sam Supervisor.',
      );
    });
  });

  it('speaks Dutch', async () => {
    const { text } = await render([SENT], 'nl');
    expect(text()).toContain('Werfberichten');
    expect(text()).toContain('1 van 2 bevestigden dat ze het lazen');
    expect(text()).not.toContain('Niet beschikbaar in jouw taal');
  });
});
