import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { ReceivedCrewMessage } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Session } from '../session/session.service';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { CrewMessagesCard } from './crew-messages-card';

const NOTE: ReceivedCrewMessage = {
  id: 'm1',
  siteLabel: 'Harbour Lane 12',
  date: '2026-06-01',
  kind: 'safety',
  originalLanguage: 'nl',
  requiresConfirmation: true,
  versions: [
    { language: 'nl', body: 'Draag een harnas vanaf niveau 3.' },
    { language: 'fr', body: 'Portez un harnais dès le niveau 3.' },
  ],
  senderName: 'Sam Supervisor',
  sentAt: '2026-06-01T06:00:00.000Z',
  confirmedAt: null,
  confirmedLanguage: null,
};

describe('CrewMessagesCard', () => {
  let http: HttpTestingController;

  async function render(answer: ReceivedCrewMessage[] | 'offline', cached?: ReceivedCrewMessage[]) {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'robin', displayName: 'Robin', role: 'employee' });
    if (cached !== undefined) await TestBed.inject(AccountCache).put('crewMessages', cached);
    await TestBed.inject(I18n).loadPages();
    http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(CrewMessagesCard);
    fixture.detectChanges();
    await settle(fixture);
    const request = http.expectOne('/api/v1/me/crew-messages');
    if (answer === 'offline') request.flush('', { status: 504, statusText: 'Gateway Timeout' });
    else request.flush({ messages: answer });
    await settle(fixture);
    return { fixture, root: fixture.nativeElement as HTMLElement };
  }

  function button(root: HTMLElement, text: string): HTMLButtonElement {
    return must(
      [...root.querySelectorAll<HTMLButtonElement>('button')].find(
        (item) => item.textContent.trim() === text,
      ),
    );
  }

  it('stays hidden without messages', async () => {
    const { root } = await render([]);
    expect(root.querySelector('section')).toBeNull();
  });

  it('shows the original marked as untranslated, and another version on request', async () => {
    const { fixture, root } = await render([NOTE]);
    expect(root.textContent).toContain('Draag een harnas vanaf niveau 3.');
    expect(root.textContent).toContain(
      'Not translated into English. This is the original in Dutch.',
    );
    expect(root.textContent).toContain('1 to confirm');
    button(root, 'French').click();
    await settle(fixture);
    expect(root.textContent).toContain('Portez un harnais dès le niveau 3.');
    expect(root.textContent).not.toContain('Not translated');
  });

  it('says when a version was suggested by a translator and who sent it', async () => {
    const suggested: ReceivedCrewMessage = {
      ...NOTE,
      versions: [
        { language: 'nl', body: 'Draag een harnas vanaf niveau 3.', suggested: false },
        { language: 'en', body: 'Wear a harness from level 3.', suggested: true },
      ],
    };
    const { root } = await render([suggested]);
    expect(root.textContent).toContain('Wear a harness from level 3.');
    expect(root.textContent).toContain(
      'Translation suggested by a translator and sent by Sam Supervisor.',
    );
  });

  it('follows the message language chosen on the phone, kept on the device only', async () => {
    const { fixture, root } = await render([NOTE]);
    const select = must(root.querySelector<HTMLSelectElement>('#crew-message-language'));
    select.value = 'fr';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(root.querySelector('.body')?.textContent).toContain('Portez un harnais');
    expect(root.querySelector('.body')?.getAttribute('lang')).toBe('fr');
    expect(localStorage.getItem('flie.messageLanguage')).toBe('fr');
  });

  it('confirms in the language shown and shows when Flie received it', async () => {
    const { fixture, root } = await render([NOTE]);
    button(root, 'French').click();
    await settle(fixture);
    button(root, 'I have read this').click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/me/crew-messages/m1/confirm');
    expect(request.request.body).toEqual({ language: 'fr' });
    request.flush({ ...NOTE, confirmedAt: '2026-06-01T07:12:00.000Z', confirmedLanguage: 'fr' });
    await settle(fixture);
    expect(root.textContent).toContain('You confirmed on');
    expect(root.textContent).toContain('in French');
    expect(root.textContent).not.toContain('I have read this');
  });

  it('shows the last list offline and does not confirm without a connection', async () => {
    const { root } = await render('offline', [NOTE]);
    expect(root.textContent).toContain('No connection');
    expect(button(root, 'I have read this').disabled).toBe(true);
    expect(root.textContent).toContain('Connect to confirm');
  });

  it('offers the language choice only when a message has another language version', async () => {
    const single: ReceivedCrewMessage = {
      ...NOTE,
      versions: [{ language: 'nl', body: 'Draag een harnas vanaf niveau 3.' }],
    };
    const { root } = await render([single]);
    expect(root.textContent).toContain('Draag een harnas vanaf niveau 3.');
    expect(root.querySelector('#crew-message-language')).toBeNull();
    TestBed.resetTestingModule();
    const both = await render([NOTE]);
    expect(both.root.querySelector('#crew-message-language')).not.toBeNull();
  });
});
