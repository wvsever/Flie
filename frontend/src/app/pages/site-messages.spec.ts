import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { I18n } from '../i18n/i18n.service';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import SiteMessages from './site-messages';

const person = (workerName: string, more: object = {}): object => ({
  workerId: workerName,
  workerName,
  confirmedAt: null,
  confirmedLanguage: null,
  canRead: true,
  ...more,
});
const message = (id: string, more: object = {}): object => ({
  id,
  date: '2026-03-10',
  kind: 'safety',
  originalLanguage: 'nl',
  requiresConfirmation: true,
  senderName: 'Sam Supervisor',
  sentAt: '2026-03-10T07:00:00.000Z',
  versions: [
    { language: 'nl', body: 'Draag een helm.', suggested: false },
    { language: 'fr', body: 'Portez un casque.', suggested: false },
  ],
  recipients: [
    person('Robin', {
      confirmedAt: '2026-03-10T07:05:00.000Z',
      confirmedLanguage: 'fr',
      canRead: false,
    }),
    person('Kim', { canRead: false }),
    person('Alex'),
  ],
  ...more,
});
const PLAIN = {
  kind: 'instruction',
  requiresConfirmation: false,
  versions: [{ language: 'nl', body: 'Kraan om 10 uur.', suggested: false }],
  recipients: [person('Robin')],
};

describe('SiteMessages (BC20)', () => {
  let fixture: ComponentFixture<SiteMessages>;
  let http: HttpTestingController;
  let root: HTMLElement;

  const days = (): string[] =>
    ['#messages-from', '#messages-to'].map(
      (id) => must(root.querySelector<HTMLInputElement>(id)).value,
    );

  async function answer(messages: object[]): Promise<void> {
    const [from, to] = days();
    http
      .expectOne(`/api/v1/worksites/s1/crew-messages?from=${from ?? ''}&to=${to ?? ''}`)
      .flush({ messages });
    await settle(fixture);
  }

  async function render(messages: object[]): Promise<void> {
    TestBed.configureTestingModule({
      imports: [SiteMessages],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    await TestBed.inject(I18n).loadPages();
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SiteMessages);
    fixture.componentRef.setInput('id', 's1');
    root = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    http.expectOne('/api/v1/worksites/s1').flush({ label: 'Harbour Lane 12' });
    await answer(messages);
  }

  async function choose(from: string, to: string): Promise<void> {
    for (const [id, value] of [
      ['#messages-from', from],
      ['#messages-to', to],
    ] as const) {
      const field = must(root.querySelector<HTMLInputElement>(id));
      field.value = value;
      field.dispatchEvent(new Event('change'));
    }
    await settle(fixture);
    must(root.querySelector('form')).dispatchEvent(new Event('submit', { cancelable: true }));
    await settle(fixture);
  }

  const cards = (): string[] =>
    [...root.querySelectorAll('section[aria-labelledby^="message-"]')].map(
      (one) => one.textContent,
    );
  const paper = (): string => must(root.querySelector('.print-area')).textContent;

  afterEach(() => {
    http.verify();
  });

  it('shows each message with every version and who confirmed, also on paper', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    await render([message('m1'), message('m2', PLAIN)]);
    expect(cards()).toHaveLength(2);
    for (const text of [cards()[0], paper()]) {
      expect(text).toContain('Sam Supervisor');
      expect(text).toContain('Draag een helm.');
      expect(text).toContain('Portez un casque.');
      expect(text).toContain('1 of 2 confirmed');
      expect(text).toContain('Kim: no login in Flie today');
    }
    expect(cards()[1]).not.toContain('confirmed');
    expect(paper()).toContain('Harbour Lane 12');
    must(
      [...root.querySelectorAll('button')].find((one) => one.textContent.includes('Print these')),
    ).click();
    await vi.waitFor(() => {
      expect(print).toHaveBeenCalledOnce();
    });
    window.dispatchEvent(new Event('afterprint'));
  });

  it('narrows to the safety notes, also on paper', async () => {
    await render([message('m1'), message('m2', PLAIN)]);
    must(root.querySelector<HTMLInputElement>('input[type="checkbox"]')).click();
    await settle(fixture);
    expect(cards()).toHaveLength(1);
    expect(paper()).not.toContain('Kraan om 10 uur.');
    expect(paper()).toContain('Only safety notes');
  });

  it('reads another period, and refuses one that is too long or the wrong way round', async () => {
    await render([]);
    expect(root.textContent).toContain('No messages in this period.');
    await choose('2026-03-01', '2026-06-01');
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('at most 92 days');
    await choose('2026-03-02', '2026-03-01');
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    await choose('2026-03-01', '2026-05-31');
    await answer([message('m1')]);
    expect(root.querySelector('[role="alert"]')).toBeNull();
    expect(cards()).toHaveLength(1);
  });

  it('says so when the list is cut off', async () => {
    await render(Array.from({ length: 200 }, (_, at) => message(`m${String(at)}`, PLAIN)));
    expect(root.querySelector('[data-cut-off]')).not.toBeNull();
    expect(paper()).toContain('Only the 200 newest messages');
  });
});
