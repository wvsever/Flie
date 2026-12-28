import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { I18n } from '../i18n/i18n.service';
import { localToday, shiftDays } from '../shared/today';
import { DEVICE_STORE } from '../offline/device-store.token';
import { MemoryDeviceStore } from '../offline/device-store';
import { PHOTO_UPLOADER, PhotoQueue } from '../offline/photo-queue';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import type { PublicContract } from './public-contract-rules';
import type { PublicEvent } from './public-event-rules';
import { PublicEvents } from './public-events';

// BC43, ADR 0097: what happened on a public works contract; synthetic data.
const PATH = '/api/v1/projects/p1/public-events';
const today = localToday('Europe/Brussels');
const CONTRACT: PublicContract = {
  projectId: 'p1',
  authority: 'Town (synthetic)',
  reference: 'SYNTH-1',
  guaranteeBasisPoints: 500,
  warrantyMonths: 12,
  processingDays: 30,
  estimatedValueCents: null,
  orderedOn: null,
  completedOn: null,
  provisionalOn: null,
  finalOn: null,
  category: null,
  concludedOn: null,
  guaranteePostedOn: null,
  verificationDays: null,
  ownShareBasisPoints: null,
  buyer: 'authority',
  version: 1,
};
const EVENT: PublicEvent = {
  id: 'e1',
  projectId: 'p1',
  kind: 'circumstance',
  occurredOn: shiftDays(today, -40),
  occurredAt: null,
  description: 'Old foundation in the trench',
  effect: null,
  answerBy: null,
  sentOn: null,
  figuresSentOn: null,
  siteLabel: 'Harbour Lane (synthetic)',
  version: 4,
};

describe('PublicEvents (BC43)', () => {
  let fixture: ComponentFixture<PublicEvents>;
  let http: HttpTestingController;
  const uploads: string[] = [];
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (): string => root().textContent.replace(/\s+/g, ' ');
  const button = (label: string): HTMLButtonElement => {
    const found = [...root().querySelectorAll('button')].find((b) =>
      (b.getAttribute('aria-label') ?? b.textContent.trim()).startsWith(label),
    );
    if (found === undefined) throw new Error(`no button ${label}`);
    return found;
  };
  const set = (name: string, value: string, type = 'input'): void => {
    const field = root().querySelector<HTMLInputElement>(`[name="${name}"]`);
    if (field === null) throw new Error(`no ${name}`);
    field.value = value;
    field.dispatchEvent(new Event(type));
    fixture.detectChanges();
  };
  const answer = async (events: PublicEvent[]): Promise<void> => {
    http.expectOne(PATH).flush({ events });
    await settle(fixture);
  };
  const open = async (events: PublicEvent[]): Promise<void> => {
    const details = root().querySelector('details');
    if (details === null) throw new Error('no details');
    details.open = true;
    details.dispatchEvent(new Event('toggle'));
    await settle(fixture);
    await answer(events);
  };

  beforeEach(() => {
    uploads.length = 0;
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
        {
          provide: PHOTO_UPLOADER,
          useValue: (url: string) => {
            uploads.push(url);
            return Promise.resolve({ status: 201, body: null });
          },
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PublicEvents);
    fixture.componentRef.setInput('contract', CONTRACT);
    fixture.componentRef.setInput('project', 'Town hall');
    fixture.detectChanges();
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('shows a period that ended, and says it differently once the letter was sent', async () => {
    await open([
      EVENT,
      { ...EVENT, id: 'e2', kind: 'diary-entry', sentOn: shiftDays(today, -29) },
      { ...EVENT, id: 'e3', kind: 'diary-entry', sentOn: shiftDays(today, -1) },
    ]);
    const [first, second, third] = [...root().querySelectorAll('[data-event]')].map(
      (row) => row.textContent,
    );
    expect(first).toContain('Period over');
    expect(first).toContain('within 90 days after you are notified');
    expect(second).not.toContain('Period over');
    expect(second).not.toContain('after that period');
    expect(third).toContain('after that period');
  });

  it('says until when the authority can refute an order that was confirmed in time', async () => {
    const order = { ...EVENT, kind: 'oral-order', occurredOn: '2026-12-22' } as const;
    await open([
      // Sent on a Wednesday before Christmas: Thursday, Monday and Tuesday are the working days.
      { ...order, sentOn: '2026-12-23' },
      { ...order, id: 'e2', sentOn: '2026-12-28' },
    ]);
    const [inTime, late] = [...root().querySelectorAll('[data-event]')].map(
      (row) => row.textContent,
    );
    expect(inTime).toContain('until 29 Dec 2026 if that was on 23 Dec 2026');
    expect(late).toContain('after that period');
    expect(late).not.toContain('can refute');
  });

  it('asks only what the kind needs, and saves it with its version', async () => {
    await open([EVENT]);
    button('Record an event').click();
    fixture.detectChanges();
    set('kind', 'oral-order', 'change');
    expect(root().querySelector('[name="occurredAt"]')).not.toBeNull();
    expect(root().querySelector('[name="figuresSentOn"]')).toBeNull();
    set('occurredOn', today);
    set('occurredAt', '10:00');
    set('description', ' Extra drain ');
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    const request = http.expectOne(({ method }) => method === 'PUT');
    expect(request.request.body).toEqual({
      projectId: 'p1',
      version: 0,
      kind: 'oral-order',
      occurredOn: today,
      occurredAt: '10:00',
      description: 'Extra drain',
      effect: null,
      sentOn: null,
    });
    request.flush({ event: EVENT });
    await settle(fixture);
    await answer([EVENT]);
    expect(root().querySelector('form')).toBeNull();

    button('Change').click();
    fixture.detectChanges();
    set('sentOn', today);
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    const change = http.expectOne('/api/v1/public-events/e1');
    expect(change.request.body).toMatchObject({ version: 4, sentOn: today });
    change.flush({ error: { code: 'invalid', reason: 'order' } }, { status: 400, statusText: 'x' });
    await settle(fixture);
    await answer([EVENT]);
    // Refused: the form stays, with what was typed.
    expect(root().querySelector('form')).not.toBeNull();
    expect(root().querySelector('[role=alert]')).not.toBeNull();
  });

  it('drafts the letter in the language chosen for it, whatever the screen’s', async () => {
    await open([EVENT]);
    button('Draft letter').click();
    fixture.detectChanges();
    expect(text()).toContain('Report of unforeseeable circumstances');
    set('letterLanguage', 'nl', 'change');
    const letter = root().querySelector('.public-event-letter');
    expect(letter?.getAttribute('lang')).toBe('nl');
    expect(letter?.textContent).toContain('Aan: Town (synthetic)');
    expect(letter?.textContent).toContain('[aan te vullen');
    expect(TestBed.inject(I18n).language()).toBe('en');
    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    button('Print').click();
    expect(print).toHaveBeenCalledOnce();
    expect(document.body.classList).toContain('printing-event');
    window.dispatchEvent(new Event('afterprint'));
    expect(document.body.classList).not.toContain('printing-event');
  });

  it('removes an event after a click on its own button', async () => {
    await open([EVENT]);
    button('Remove').click();
    http.expectOne({ method: 'DELETE', url: '/api/v1/public-events/e1' }).flush(null);
    await settle(fixture);
    await answer([]);
    expect(text()).toContain('Nothing recorded.');
  });

  it('shows an event’s photos and sends one that waited on this device (ADR 0189)', async () => {
    const queue = TestBed.inject(PhotoQueue);
    TestBed.inject(Session).user.set({ id: 'alex', displayName: 'Alex', role: 'admin' });
    const waiting = await queue.add(
      '',
      new Blob(['x']),
      undefined,
      undefined,
      undefined,
      '/public-events/e1',
    );
    if (waiting === 'full') throw new Error('full');
    await open([{ ...EVENT, photos: ['f1'] }]);
    expect(uploads).toEqual([`/api/v1/public-events/e1/photos/${waiting.id}`]);
    http
      .expectOne(PATH)
      .flush({ events: [{ ...EVENT, photos: ['f1', waiting.id] }], photosReady: true });
    await settle(fixture);
    expect([...root().querySelectorAll('img')].map((image) => image.getAttribute('src'))).toEqual([
      '/api/v1/public-events/e1/photos/f1',
      `/api/v1/public-events/e1/photos/${waiting.id}`,
    ]);
    expect(root().querySelector('input[type=file]')).not.toBeNull();
  });

  it('offers no photo while the installation has no key', async () => {
    await open([EVENT]);
    expect(root().querySelector('input[type=file]')).toBeNull();
    expect(text()).toContain('first set the key that encrypts files');
  });
});
