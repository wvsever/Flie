import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { CrewEmployers, SentCrewMessage } from '../api/models';
import { provideRouter } from '@angular/router';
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
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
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

  it('starts from a note another page handed over, once', async () => {
    history.replaceState({ kept: 1, crewMessage: { body: 'Flue: ', tomorrow: true } }, '');
    await render([]);
    expect(must(root.querySelector<HTMLTextAreaElement>('#crew-message-body')).value).toBe(
      'Flue: ',
    );
    expect(must(root.querySelector<HTMLSelectElement>('#crew-message-kind')).value).toBe('safety');
    const days = root.querySelectorAll<HTMLInputElement>('[name="crew-message-day"]');
    expect([...days].map((day) => day.checked)).toEqual([false, true]);
    expect(history.state).toEqual({ kept: 1 });
    history.replaceState(null, '');
  });

  it('starts with the versions another page handed over, each marked as suggested', async () => {
    const crewMessage = {
      body: 'Vous pouvez…',
      tomorrow: false,
      kind: 'instruction',
      language: 'fr',
      translations: [
        { language: 'pl', body: 'Możesz…' },
        { language: 'xx', body: 'not a language of Flie' },
      ],
    };
    history.replaceState({ crewMessage }, '');
    await render([]);
    expect(must(root.querySelector<HTMLSelectElement>('#crew-message-original')).value).toBe('fr');
    const versions = [...root.querySelectorAll('.translation')];
    expect(versions).toHaveLength(1);
    expect(must(versions[0]?.querySelector('textarea')).value).toBe('Możesz…');
    expect(versions[0]?.textContent).toContain('the crew sees that it was suggested');
    expect(button('Send to the crew').disabled).toBe(false);
    history.replaceState(null, '');
  });

  it('starts as an instruction when the other page says so', async () => {
    const crewMessage = { body: 'New drawing', tomorrow: false, kind: 'instruction' };
    history.replaceState({ crewMessage }, '');
    await render([]);
    expect(must(root.querySelector<HTMLSelectElement>('#crew-message-kind')).value).toBe(
      'instruction',
    );
    history.replaceState(null, '');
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
      // An instruction does not ask for confirmation unless the sender ticks it.
      requiresConfirmation: false,
      translations: [{ language: 'fr', body: 'Casque obligatoire.' }],
    });
    request.flush(SENT);
    await settle(fixture);
    http.expectOne('/api/v1/worksites/s1/crew-messages').flush({ messages: [SENT] });
    await settle(fixture);
    expect(root.textContent).toContain('Sent to 3 people.');
  });

  it('asks for confirmation by default for a safety note only, and the sender can change it', async () => {
    await render([]);
    const ask = (): HTMLInputElement =>
      must(
        [...root.querySelectorAll<HTMLInputElement>('input[type=checkbox]')].find((box) =>
          box.parentElement?.textContent.includes('Ask each person to confirm'),
        ) ?? null,
      );
    expect(ask().checked).toBe(false);
    type('#crew-message-kind', 'safety');
    await settle(fixture);
    expect(ask().checked).toBe(true);
    type('#crew-message-kind', 'instruction');
    await settle(fixture);
    expect(ask().checked).toBe(false);
  });

  it("offers the languages of the site's last message first for a new version", async () => {
    await render([SENT]);
    // SENT was in Dutch and French; Dutch is the original here, so French comes first.
    type('#crew-message-original', 'nl');
    await settle(fixture);
    button('Add a version in another language').click();
    await settle(fixture);
    expect(must(root.querySelector<HTMLSelectElement>('.translation select')).value).toBe('fr');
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

    it('suggests a translation on the device, notes it is a suggestion, and sends the mark', async () => {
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
      expect(root.textContent).toContain('A suggested translation.');

      // No extra checkbox: the note says the crew sees it was suggested.
      expect(root.querySelector('input[name=checkedSuggestions]')).toBeNull();
      expect(root.textContent).toContain('the crew sees that it was suggested');
      type(`#${bodyId}`, 'Casque obligatoire.');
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

  // BC20, ADR 0034 amendment of 2 January 2027.
  describe('to several sites', () => {
    const site = (id: string, state = 'active') => ({ id, label: `Site ${id} (demo)`, state });
    const box = (id: string): HTMLInputElement =>
      must(root.querySelector<HTMLInputElement>(`[data-site="${id}"]`));
    const posts = (id: string) =>
      http.expectOne(
        (r) => r.method === 'POST' && r.url === `/api/v1/worksites/${id}/crew-messages`,
      );
    const results = () =>
      [...root.querySelectorAll('[data-results] li')].map((line) => line.textContent.trim());

    async function open(
      worksites: readonly object[] = [site('s1'), site('s3'), site('s2'), site('s4', 'archived')],
    ): Promise<void> {
      await render([]);
      must(root.querySelector('details')).dispatchEvent(new Event('toggle'));
      http.expectOne('/api/v1/worksites').flush({ worksites });
      await settle(fixture);
    }
    async function crew(id: string, employers: readonly string[]): Promise<void> {
      const request = http.expectOne((r) =>
        r.url.startsWith(`/api/v1/worksites/${id}/crew-messages/crew?date=`),
      );
      request.flush({
        date: must(request.request.url.split('date=')[1]),
        crew: employers.map((employerName) => ({
          employerId: employerName,
          employerName,
          ownCompany: employerName === 'Own',
          temporaryAgency: false,
        })),
        instructionsClauseRecorded: false,
      });
      await settle(fixture);
    }

    it('offers the other active sites, with the people and the note of a ticked one', async () => {
      await open();
      expect(
        [...root.querySelectorAll<HTMLElement>('[data-site]')].map((one) => one.dataset['site']),
      ).toEqual(['here', 's2', 's3']);
      expect(root.querySelector('[data-same-project]')).toBeNull();
      box('s2').click();
      await settle(fixture);
      await crew('s2', ['Own', 'Example Plastering']);
      expect(root.querySelector('[data-people="s2"]')?.textContent).toContain('people: 2');
      expect(root.querySelector('[data-note="s2"]')?.textContent).toContain('Example Plastering');
      box('here').click();
      await settle(fixture);
      box('s2').click();
      type('#crew-message-body', 'Helm op.');
      await settle(fixture);
      expect(button('Send to the crew').disabled).toBe(true);
    });

    it('ticks the other sites of the same project at once, and offers it only where there are any', async () => {
      const of = (id: string, projectId: string | null, state?: string) => ({
        ...site(id, state),
        projectId,
      });
      await open([
        of('s1', 'p'),
        of('s2', 'p'),
        of('s3', 'q'),
        of('s4', 'p', 'archived'),
        of('s5', null),
      ]);
      button('Tick the other sites of this project (1)').click();
      await settle(fixture);
      await crew('s2', ['Own']);
      expect(['here', 's2', 's3', 's5'].map((one) => box(one).checked)).toEqual([
        true,
        true,
        false,
        false,
      ]);
    });

    it('tries only the sites that failed again, with the same id', async () => {
      await open();
      button('Tick all sites').click();
      await settle(fixture);
      await crew('s2', ['Own']);
      await crew('s3', []);
      type('#crew-message-body', 'Crane at 10.');
      await settle(fixture);
      button('Send to the crew').click();
      await settle(fixture);
      posts('s1').flush(SENT);
      await settle(fixture);
      const failed = posts('s2');
      const { id } = failed.request.body as { id: string };
      failed.flush(null, { status: 500, statusText: 'x' });
      await settle(fixture);
      posts('s3').flush({ status: 409, reason: 'no-crew' }, { status: 409, statusText: 'x' });
      await settle(fixture);
      http.expectOne('/api/v1/worksites/s1/crew-messages').flush({ messages: [SENT] });
      await settle(fixture);
      expect(results()[0]).toBe('This site: sent to 3 people.');
      expect(results()[1]).toContain('Site s2 (demo): not sent.');
      expect(results()[2]).toContain('Site s3 (demo): nobody is planned');
      expect(['here', 's2', 's3'].map((one) => box(one).checked)).toEqual([false, true, false]);
      const text = must(root.querySelector<HTMLTextAreaElement>('#crew-message-body'));
      expect(text.value).toBe('Crane at 10.');

      button('Send to the crew').click();
      await settle(fixture);
      const again = posts('s2');
      expect(again.request.body).toMatchObject({ id, body: 'Crane at 10.' });
      again.flush(SENT);
      await settle(fixture);
      http.expectOne('/api/v1/worksites/s1/crew-messages').flush({ messages: [SENT] });
      await settle(fixture);
      expect(results()).toEqual(['Site s2 (demo): sent to 3 people.']);
      expect(text.value).toBe('');
      expect(['here', 's2'].map((one) => box(one).checked)).toEqual([true, false]);
      expect(root.querySelector('.notice-error')).toBeNull();
    });
  });

  // BC26, ADR 0047 amendment of 7 December 2026: the art. 31 note, advice only.
  describe("the note on instructions to another company's workers", () => {
    const member = (employerName: string, kind: 'own' | 'agency' | 'other') => ({
      employerId: `e-${employerName}`,
      employerName,
      ownCompany: kind === 'own',
      temporaryAgency: kind === 'agency',
    });
    const CREW: CrewEmployers = {
      date: '2026-06-01',
      crew: [
        member('Example Plastering', 'other'),
        member('Flie Demo', 'own'),
        member('Example Plastering', 'other'),
        member('Example Agency', 'agency'),
      ],
      instructionsClauseRecorded: false,
    };

    function crewRead(answer: CrewEmployers | 404, day?: string): void {
      const request = http.expectOne(
        (r) =>
          r.url.startsWith('/api/v1/worksites/s1/crew-messages/crew?date=') &&
          (day === undefined || r.url.endsWith(day)),
      );
      if (answer === 404) request.flush({ status: 404 }, { status: 404, statusText: 'Not Found' });
      else request.flush(answer);
    }

    const notes = () => root.querySelectorAll('[data-testid=instructions-note]');

    it('shows the note once, with the safety exception, and still sends', async () => {
      await render([]);
      crewRead(CREW);
      await settle(fixture);
      expect(notes().length).toBe(1);
      const text = notes()[0]?.textContent ?? '';
      expect(text).toContain('another company that day: 2 (Example Plastering)');
      expect(text).toContain('such as safety instructions, are excepted');
      expect(text).toContain('art. 31');
      expect(text).not.toContain('Example Agency');
      type('#crew-message-body', 'Start with the north wall.');
      await settle(fixture);
      expect(button('Send to the crew').disabled).toBe(false);
      button('Send to the crew').click();
      await settle(fixture);
      http.expectOne((r) => r.method === 'POST');
    });

    it('shows nothing once the clause is recorded', async () => {
      await render([]);
      crewRead({ ...CREW, instructionsClauseRecorded: true });
      await settle(fixture);
      expect(notes().length).toBe(0);
    });

    it('reads the crew of the day chosen, and says nothing when refused', async () => {
      await render([]);
      crewRead(CREW);
      await settle(fixture);
      must(root.querySelectorAll<HTMLInputElement>('input[name=crew-message-day]')[1]).click();
      await settle(fixture);
      expect(notes().length).toBe(0);
      crewRead(404);
      await settle(fixture);
      expect(notes().length).toBe(0);
      expect(root.querySelector('form')).not.toBeNull();
    });
  });
});
