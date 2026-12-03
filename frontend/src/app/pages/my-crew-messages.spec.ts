import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Outbox } from '../offline/outbox';
import { Session } from '../session/session.service';
import type { MyCrewMessage } from '../shared/crew-messages';
import { localToday } from '../shared/today';
import { settle } from '../testing/settle';
import { MyCrewMessages } from './my-crew-messages';

// BC20, ADR 0034: a note in Dutch with a French version, and one in Dutch only. Invented text.
const PATH = '/api/v1/me/crew-messages';
const today = localToday('Europe/Brussels');
const SAFETY: MyCrewMessage = {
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
  confirmedAt: null,
};

async function render(
  options: { language?: 'en' | 'nl' | 'fr'; messages?: MyCrewMessage[] | 'offline' } = {},
  device = new MemoryDeviceStore(true),
) {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      { provide: DEVICE_STORE, useValue: Promise.resolve(device) },
    ],
  });
  TestBed.inject(Session).user.set({ id: 'robin', displayName: 'Robin', role: 'employee' });
  // Always chosen: the choice is kept on the device, so a test must not inherit the last one.
  const i18n = TestBed.inject(I18n);
  i18n.choose(options.language ?? 'en');
  TestBed.tick();
  await i18n.loadPages();
  await i18n.ready();
  const http = TestBed.inject(HttpTestingController);
  const outbox = TestBed.inject(Outbox);
  const fixture = TestBed.createComponent(MyCrewMessages);
  fixture.detectChanges();
  await settle(fixture);
  const request = http.expectOne(PATH);
  const answer = options.messages ?? [SAFETY];
  if (answer === 'offline') request.error(new ProgressEvent('error'), { status: 0 });
  else request.flush({ messages: answer });
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  const button = (name: string) =>
    [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === name);
  return { fixture, http, outbox, root, text, button };
}

describe('MyCrewMessages', () => {
  it('shows the version in the phone’s language, with the original one tap away', async () => {
    const { text, root } = await render({ language: 'fr' });
    expect(text()).toContain('Note de sécurité');
    expect(text()).toContain('Casque obligatoire sur la dalle.');
    expect(text()).not.toContain('Pas disponible dans votre langue');
    expect(root.querySelector('.body')?.getAttribute('lang')).toBe('fr');
    expect(root.querySelector('details summary')?.textContent).toContain(
      'Afficher l’original en néerlandais',
    );
  });

  it('shows the original, marked as untranslated, in a language without a version', async () => {
    const { text, root } = await render({ language: 'en' });
    expect(text()).toContain('Not available in your language. Shown in Dutch');
    expect(text()).toContain('Helm verplicht op de vloerplaat.');
    expect(root.querySelector('.body')?.getAttribute('lang')).toBe('nl');
    expect(root.querySelector('details')).toBeNull();
  });

  it('keeps a confirmation on the phone and sends it with the outbox', async () => {
    const { button, fixture, http, outbox, text } = await render();
    button('I have read this')?.click();
    await settle(fixture);
    const sent = http.expectOne('/api/v1/crew-messages/m1/confirmations');
    expect(sent.request.method).toBe('POST');
    const mutationId = (sent.request.body as { mutationId: string }).mutationId;
    expect(mutationId).toMatch(/^[0-9a-f-]{36}$/);
    expect(text()).toContain('Confirmed on this phone');
    // Offline: it waits, and the button does not come back.
    sent.error(new ProgressEvent('error'), { status: 0 });
    await settle(fixture);
    expect(outbox.pending()).toHaveLength(1);
    expect(button('I have read this')).toBeUndefined();

    // Back online: the same mutation id goes again, and the messages are read again.
    void outbox.sync();
    await settle(fixture);
    const again = http.expectOne('/api/v1/crew-messages/m1/confirmations');
    expect(again.request.body).toEqual({ mutationId });
    again.flush(
      { confirmedAt: `${today}T06:00:00.000Z`, replayed: false },
      { status: 201, statusText: 'Created' },
    );
    await settle(fixture);
    expect(text()).toContain('Confirmed.');
    http
      .expectOne(PATH)
      .flush({ messages: [{ ...SAFETY, confirmedAt: `${today}T06:00:00.000Z` }] });
    await settle(fixture);
    expect(text()).toContain('You confirmed reading this on');
  });

  it('shows a refused confirmation and lets the worker discard it', async () => {
    const { button, fixture, http, outbox, text } = await render();
    button('I have read this')?.click();
    await settle(fixture);
    http
      .expectOne('/api/v1/crew-messages/m1/confirmations')
      .flush({ reason: 'no-confirmation-asked' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(text()).toContain('Your confirmation was refused');
    button('Discard')?.click();
    await settle(fixture);
    expect(outbox.actions()).toHaveLength(0);
    http.expectOne(PATH).flush({ messages: [SAFETY] });
  });

  it('keeps the messages for offline reading', async () => {
    const device = new MemoryDeviceStore(true);
    await render({}, device);
    TestBed.resetTestingModule();
    const { text } = await render({ messages: 'offline', language: 'nl' }, device);
    expect(text()).toContain('Bewaard op deze telefoon');
    expect(text()).toContain('Helm verplicht op de vloerplaat.');
    expect(text()).toContain('Ik heb dit gelezen');
  });

  it('shows nothing when there is no message, and hides a past one already confirmed', async () => {
    const { root } = await render({
      messages: [{ ...SAFETY, date: '2000-01-01', confirmedAt: '2000-01-01T07:00:00.000Z' }],
    });
    expect(root.querySelector('section')).toBeNull();
  });
});

// The cache is keyed by account: another member on the same phone never sees these messages.
describe('MyCrewMessages cache', () => {
  it('is scoped to the signed-in member', async () => {
    const device = new MemoryDeviceStore(true);
    await render({}, device);
    expect(await TestBed.inject(AccountCache).get('crewMessages')).toHaveLength(1);
    expect(await device.keys('cache:robin:crewMessages')).toEqual(['cache:robin:crewMessages']);
  });
});
