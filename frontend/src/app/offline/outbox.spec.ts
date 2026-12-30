import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Session } from '../session/session.service';
import { MemoryDeviceStore } from './device-store';
import { DEVICE_STORE } from './device-store.token';
import { FORM_TIMEOUT_MS, formBody, Outbox, SEND_TIMEOUT_MS } from './outbox';
import { PhotoQueue } from './photo-queue';

const ROBIN = { id: 'robin', displayName: 'Robin', role: 'employee' as const };
const SAM = { id: 'sam', displayName: 'Sam', role: 'supervisor' as const };

describe('Outbox', () => {
  let device: MemoryDeviceStore;
  let http: HttpTestingController;
  let session: Session;

  function setup(): Outbox {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DEVICE_STORE, useValue: Promise.resolve(device) },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    session = TestBed.inject(Session);
    session.user.set(ROBIN);
    return TestBed.inject(Outbox);
  }

  const flushMicrotasks = () => new Promise((resolve) => setTimeout(resolve, 0));

  beforeEach(() => {
    device = new MemoryDeviceStore(true);
  });

  it('stores an action on the device before sending, and removes it once confirmed', async () => {
    const outbox = setup();
    await outbox.add('/me/time-events', { id: 'a1', type: 'start' });
    expect(await device.keys('outbox:')).toEqual(['outbox:a1']);
    const run = outbox.sync();
    await flushMicrotasks();
    http
      .expectOne({ method: 'POST', url: '/api/v1/me/time-events' })
      .flush({ replayed: false }, { status: 201, statusText: 'Created' });
    expect(await run).toBe('synced');
    expect(await device.keys('outbox:')).toEqual([]);
    expect(outbox.pending()).toEqual([]);
  });

  it('sends a tap made while a run is already sending, in the same run and in order', async () => {
    const outbox = setup();
    await outbox.add('/me/time-events', { id: 'a1', type: 'start' });
    const run = outbox.sync();
    await flushMicrotasks();
    const first = http.expectOne('/api/v1/me/time-events');
    // The worker taps Stop work while the start is on its way; that sync joins the running one.
    await outbox.add('/me/time-events', { id: 'a2', type: 'stop' });
    const joined = outbox.sync();
    first.flush({ replayed: false }, { status: 201, statusText: 'Created' });
    await flushMicrotasks();
    const second = http.expectOne('/api/v1/me/time-events');
    expect(second.request.body).toEqual({ id: 'a2', type: 'stop' });
    second.flush({ replayed: false }, { status: 201, statusText: 'Created' });
    expect(await run).toBe('synced');
    expect(await joined).toBe('synced');
    expect(outbox.pending()).toEqual([]);
    expect(outbox.confirmed().map((action) => action.id)).toEqual(['a1', 'a2']);
  });

  it('tries again after a run that ended offline, when a sync was asked for while it was sending', async () => {
    const outbox = setup();
    await outbox.add('/me/time-events', { id: 'a1', type: 'start' });
    // Offline: the run's send fails. The device reconnects while that send is still failing,
    // and the reconnect's sync must not just wait for the run that has already tried a1.
    const offlineRun = outbox.sync();
    await flushMicrotasks();
    const failing = http.expectOne('/api/v1/me/time-events');
    const reconnect = outbox.sync();
    failing.error(new ProgressEvent('error'), { status: 0, statusText: 'Unknown Error' });
    expect(await offlineRun).toBe('offline');
    await flushMicrotasks();
    http
      .expectOne('/api/v1/me/time-events')
      .flush({ replayed: false }, { status: 201, statusText: 'Created' });
    expect(await reconnect).toBe('synced');
    expect(outbox.pending()).toEqual([]);
  });

  it('runs at most once more for a burst of calls made while a run is sending', async () => {
    const outbox = setup();
    await outbox.add('/me/time-events', { id: 'a1', type: 'start' });
    const run = outbox.sync();
    await flushMicrotasks();
    const calls = [outbox.sync(), outbox.sync(), outbox.sync()];
    expect(new Set(calls).size).toBe(1);
    http
      .expectOne('/api/v1/me/time-events')
      .flush({ replayed: false }, { status: 201, statusText: 'Created' });
    expect(await run).toBe('synced');
    expect(await Promise.all(calls)).toEqual(['synced', 'synced', 'synced']);
    http.expectNone('/api/v1/me/time-events');
  });

  it('keeps an action waiting, not refused, on too many requests, and resends it after Retry-After', async () => {
    const outbox = setup();
    await outbox.add('/me/time-events', { id: 'a1', type: 'start' });
    await outbox.add('/me/time-events', { id: 'a2', type: 'stop' });
    vi.useFakeTimers({ toFake: ['setTimeout'] });
    try {
      const run = outbox.sync();
      await vi.advanceTimersByTimeAsync(0);
      http
        .expectOne('/api/v1/me/time-events')
        .flush(
          { status: 429, reason: 'rate-limited' },
          { status: 429, statusText: 'Too Many Requests', headers: { 'retry-after': '30' } },
        );
      expect(await run).toBe('throttled');
      // Nothing is refused, and nothing is sent again until the wait has passed.
      expect(outbox.pending().map((action) => action.id)).toEqual(['a1', 'a2']);
      expect(outbox.rejected()).toEqual([]);
      await vi.advanceTimersByTimeAsync(29_000);
      http.expectNone('/api/v1/me/time-events');

      await vi.advanceTimersByTimeAsync(1_000);
      http.expectOne('/api/v1/me/time-events').flush({}, { status: 201, statusText: 'Created' });
      await vi.advanceTimersByTimeAsync(0);
      http.expectOne('/api/v1/me/time-events').flush({}, { status: 201, statusText: 'Created' });
      await vi.advanceTimersByTimeAsync(0);
      expect(outbox.pending()).toEqual([]);
      expect(outbox.lastOutcome()).toBe('synced');
    } finally {
      vi.useRealTimers();
    }
  });

  it('tries again when the browser says the signal is back before its network answers', async () => {
    const outbox = setup();
    await outbox.add('/me/time-events', { id: 'a1', type: 'start' });
    vi.useFakeTimers({ toFake: ['setTimeout', 'Date'] });
    const fail = (): void => {
      http
        .expectOne('/api/v1/me/time-events')
        .error(new ProgressEvent('error'), { status: 0, statusText: 'Unknown Error' });
    };
    try {
      window.dispatchEvent(new Event('online'));
      const run = outbox.sync();
      await vi.advanceTimersByTimeAsync(0);
      fail();
      await vi.advanceTimersByTimeAsync(1_000);
      http.expectOne('/api/v1/me/time-events').flush({}, { status: 201, statusText: 'Created' });
      expect(await run).toBe('synced');

      // Long after that a failed send waits, as before.
      await outbox.add('/me/time-events', { id: 'a2', type: 'stop' });
      await vi.advanceTimersByTimeAsync(5_000);
      const later = outbox.sync();
      await vi.advanceTimersByTimeAsync(0);
      fail();
      expect(await later).toBe('offline');
      await vi.advanceTimersByTimeAsync(5_000);
      http.expectNone('/api/v1/me/time-events');
    } finally {
      vi.useRealTimers();
    }
  });

  it('keeps everything and stops when the network fails, then resends the identical body', async () => {
    const outbox = setup();
    await outbox.add('/me/time-events', {
      id: 'a1',
      type: 'start',
      occurredAt: '2026-11-30T07:00:00.000Z',
    });
    await outbox.add('/me/time-events', {
      id: 'a2',
      type: 'stop',
      occurredAt: '2026-11-30T15:00:00.000Z',
    });
    const first = outbox.sync();
    await flushMicrotasks();
    http.expectOne('/api/v1/me/time-events').error(new ProgressEvent('error'));
    expect(await first).toBe('offline');
    http.expectNone('/api/v1/me/time-events');
    expect(outbox.pending().map((action) => action.id)).toEqual(['a1', 'a2']);

    const second = outbox.sync();
    await flushMicrotasks();
    const resend = http.expectOne('/api/v1/me/time-events');
    expect(resend.request.body).toEqual({
      id: 'a1',
      type: 'start',
      occurredAt: '2026-11-30T07:00:00.000Z',
    });
    resend.flush({ replayed: true });
    await flushMicrotasks();
    http
      .expectOne('/api/v1/me/time-events')
      .flush({ replayed: false }, { status: 201, statusText: 'Created' });
    expect(await second).toBe('synced');
    expect(outbox.pending()).toEqual([]);
  });

  it('gives up on a send that never answers and keeps the action for a retry', async () => {
    vi.useFakeTimers();
    try {
      const outbox = setup();
      await outbox.add('/me/time-events', { id: 'a1', type: 'start' });
      const run = outbox.sync();
      await vi.advanceTimersByTimeAsync(0);
      const hanging = http.expectOne('/api/v1/me/time-events');
      await vi.advanceTimersByTimeAsync(SEND_TIMEOUT_MS);
      expect(hanging.cancelled).toBe(true);
      expect(await run).toBe('offline');
      expect(outbox.pending().map((action) => action.id)).toEqual(['a1']);
    } finally {
      vi.useRealTimers();
    }
  });

  it('marks a refused action as rejected with its reason and keeps sending the rest', async () => {
    const outbox = setup();
    await outbox.add('/me/time-events', { id: 'a1', type: 'break' });
    await outbox.add('/me/time-events', { id: 'a2', type: 'start' });
    const run = outbox.sync();
    await flushMicrotasks();
    http
      .expectOne('/api/v1/me/time-events')
      .flush(
        { status: 409, reason: 'invalid-transition' },
        { status: 409, statusText: 'Conflict' },
      );
    await flushMicrotasks();
    http.expectOne('/api/v1/me/time-events').flush({}, { status: 201, statusText: 'Created' });
    expect(await run).toBe('rejected');
    expect(outbox.rejected().map((action) => [action.id, action.reason])).toEqual([
      ['a1', 'invalid-transition'],
    ]);
    await outbox.discard('a1');
    expect(await device.keys('outbox:')).toEqual([]);
  });

  it('keeps actions when the session has expired', async () => {
    const outbox = setup();
    await outbox.add('/me/time-events', { id: 'a1', type: 'start' });
    const run = outbox.sync();
    await flushMicrotasks();
    http
      .expectOne('/api/v1/me/time-events')
      .flush({ status: 401 }, { status: 401, statusText: 'Unauthorized' });
    expect(await run).toBe('signed-out');
    expect(outbox.pending().map((action) => action.id)).toEqual(['a1']);
  });

  it('holds back a work-order completion until a photo taken before it has uploaded', async () => {
    const outbox = setup();
    const photos = TestBed.inject(PhotoQueue);
    await outbox.add('/work-orders/o1/actions', { mutationId: 'm1', action: 'start', version: 2 });
    await new Promise((resolve) => setTimeout(resolve, 2));
    const photo = await photos.add('o1', new Blob([new Uint8Array(4)], { type: 'image/webp' }));
    if (photo === 'full') throw new Error('queue full');
    await new Promise((resolve) => setTimeout(resolve, 2));
    await outbox.add('/work-orders/o1/actions', {
      mutationId: 'm2',
      action: 'complete',
      version: 3,
    });
    await outbox.add('/me/time-events', { id: 't1', type: 'stop' });

    const run = outbox.sync();
    await flushMicrotasks();
    http
      .expectOne('/api/v1/work-orders/o1/actions')
      .flush({ replayed: false }, { status: 200, statusText: 'OK' });
    await flushMicrotasks();
    // The completion waits for the photo; the time tap behind it is not held up.
    http.expectOne('/api/v1/me/time-events').flush({}, { status: 201, statusText: 'Created' });
    expect(await run).toBe('synced');
    expect(outbox.pending().map((action) => action.id)).toEqual(['m2']);

    await photos.remove(photo.id);
    const next = outbox.sync();
    await flushMicrotasks();
    const complete = http.expectOne('/api/v1/work-orders/o1/actions');
    expect(complete.request.body).toMatchObject({ action: 'complete' });
    complete.flush({ replayed: false }, { status: 200, statusText: 'OK' });
    expect(await next).toBe('synced');
  });

  it('survives a restart and hides another account’s actions', async () => {
    const outbox = setup();
    await outbox.add('/me/time-events', { id: 'a1', type: 'start' });
    TestBed.resetTestingModule();

    const restarted = setup();
    await restarted.load();
    expect(restarted.pending().map((action) => action.id)).toEqual(['a1']);
    session.user.set(SAM);
    expect(restarted.pending()).toEqual([]);
    expect(await restarted.sync()).toBe('idle');
    http.expectNone('/api/v1/me/time-events');
  });

  it('sends an expense receipt with its photo as one form, and keeps it while offline', async () => {
    const outbox = setup();
    const image = new Blob([new Uint8Array([0xff, 0xd8, 0xff])], { type: 'image/jpeg' });
    await outbox.add('/expense-receipts', { id: 'r1', amountCents: 1250, image });
    const offline = outbox.sync();
    await flushMicrotasks();
    http
      .expectOne('/api/v1/expense-receipts')
      .error(new ProgressEvent('error'), { status: 0, statusText: 'Unknown Error' });
    expect(await offline).toBe('offline');
    expect(outbox.pending().map((action) => action.id)).toEqual(['r1']);

    const online = outbox.sync();
    await flushMicrotasks();
    const request = http.expectOne('/api/v1/expense-receipts');
    const form = request.request.body as FormData;
    expect(form).toBeInstanceOf(FormData);
    expect(JSON.parse(form.get('receipt') as string)).toEqual({ id: 'r1', amountCents: 1250 });
    expect(form.get('image')).toBeInstanceOf(Blob);
    request.flush({ replayed: true }, { status: 200, statusText: 'OK' });
    expect(await online).toBe('synced');
    expect(outbox.pending()).toEqual([]);
  });

  it('builds a form only for a body that holds a file, with a longer wait', () => {
    expect(formBody({ id: 'a1', type: 'start' })).toBeNull();
    expect(FORM_TIMEOUT_MS).toBeGreaterThan(SEND_TIMEOUT_MS);
  });
});
