import { TestBed } from '@angular/core/testing';
import { Session } from '../session/session.service';
import { MemoryDeviceStore } from './device-store';
import { DEVICE_STORE } from './device-store.token';
import {
  ownedPhotoPath,
  PHOTO_QUEUE_MAX,
  PHOTO_UPLOADER,
  PhotoQueue,
  type UploadResult,
} from './photo-queue';

describe('PhotoQueue', () => {
  let device: MemoryDeviceStore;

  /** Uploads answered by the test, in order; each records what was sent. */
  let answers: UploadResult[] = [];
  let sent: { url: string; type: string }[] = [];

  function setUp(userId = 'robin'): { queue: PhotoQueue } {
    TestBed.configureTestingModule({
      providers: [
        { provide: DEVICE_STORE, useValue: Promise.resolve(device) },
        {
          provide: PHOTO_UPLOADER,
          useValue: (url: string, blob: Blob, onProgress: (percent: number) => void) => {
            sent.push({ url, type: blob.type });
            onProgress(50);
            return Promise.resolve(answers.shift() ?? { status: 0, body: null });
          },
        },
      ],
    });
    TestBed.inject(Session).user.set({ id: userId, displayName: userId, role: 'employee' });
    return { queue: TestBed.inject(PhotoQueue) };
  }

  const photo = (size = 100): Blob => new Blob([new Uint8Array(size)], { type: 'image/webp' });

  beforeEach(() => {
    device = new MemoryDeviceStore(true);
    answers = [];
    sent = [];
  });

  it('keeps the photo on the device, uploads it under its own id and then forgets it', async () => {
    const { queue } = setUp();
    const item = await queue.add('o1', photo());
    if (item === 'full') throw new Error('full');
    expect(await device.keys('photo:')).toHaveLength(1);
    answers = [{ status: 201, body: { replayed: false } }];
    expect(await queue.upload(item.id)).toBe(true);
    expect(sent).toEqual([{ url: `/api/v1/work-orders/o1/photos/${item.id}`, type: 'image/webp' }]);
    expect(await device.keys('photo:')).toEqual([]);
  });

  it('sends a photo of a place next to the site with the time it was taken', async () => {
    const { queue } = setUp();
    const item = await queue.add('', photo(), undefined, undefined, 'place-1');
    if (item === 'full') throw new Error('full');
    answers = [{ status: 201, body: {} }];
    expect(await queue.upload(item.id)).toBe(true);
    expect(sent.map(({ url }) => url)).toEqual([
      `/api/v1/condition-places/place-1/photos/${item.id}?takenAt=${encodeURIComponent(item.addedAt)}`,
    ]);
  });

  it('sends a photo of a site’s log to the record it belongs to', async () => {
    const { queue } = setUp();
    const owner = '/pollution-events/e1';
    expect(ownedPhotoPath('/inspection-visits/v1?line=l2', 'p1')).toBe(
      '/api/v1/inspection-visits/v1/photos/p1?line=l2',
    );
    const item = await queue.add('', photo(), undefined, undefined, undefined, owner);
    if (item === 'full') throw new Error('full');
    answers = [{ status: 201, body: {} }];
    expect(await queue.upload(item.id)).toBe(true);
    expect(sent.map(({ url }) => url)).toEqual([`/api/v1${owner}/photos/${item.id}`]);
  });

  it('waits after a network failure and marks a refusal for the worker', async () => {
    const { queue } = setUp();
    const first = await queue.add('o1', photo());
    const second = await queue.add('o1', photo());
    if (first === 'full' || second === 'full') throw new Error('full');
    answers = [
      { status: 0, body: null },
      { status: 409, body: { status: 409, reason: 'not-in-progress' } },
    ];
    expect(await queue.upload(first.id)).toBe(false);
    expect(await queue.upload(second.id)).toBe(false);
    const states = Object.fromEntries(
      queue.mine().map((item) => [item.id, [item.state, item.reason]]),
    );
    expect(states[first.id]).toEqual(['waiting', null]);
    expect(states[second.id]).toEqual(['failed', 'not-in-progress']);
  });

  it('tries again when the signal has only just come back', async () => {
    const { queue } = setUp();
    const item = await queue.add('o1', photo());
    if (item === 'full') throw new Error('full');
    vi.useFakeTimers({ toFake: ['setTimeout', 'Date'] });
    try {
      window.dispatchEvent(new Event('online'));
      // The service worker answers 504 for a network that is not there yet.
      answers = [
        { status: 0, body: null },
        { status: 504, body: null },
        { status: 201, body: {} },
      ];
      const upload = queue.upload(item.id);
      await vi.advanceTimersByTimeAsync(2_000);
      expect(await upload).toBe(true);
      expect(sent).toHaveLength(3);
      expect(queue.mine()).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });

  it('keeps a photo waiting when the server says there were too many requests', async () => {
    const { queue } = setUp();
    const item = await queue.add('o1', photo());
    if (item === 'full') throw new Error('full');
    answers = [{ status: 429, body: { status: 429, reason: 'rate-limited' } }];
    expect(await queue.upload(item.id)).toBe(false);
    expect(queue.mine().map((entry) => entry.state)).toEqual(['waiting']);
  });

  it('refuses more photos than the device should hold', async () => {
    const { queue } = setUp();
    for (let index = 0; index < PHOTO_QUEUE_MAX; index += 1) await queue.add('o1', photo());
    expect(await queue.add('o1', photo())).toBe('full');
    await queue.remove(queue.mine()[0]?.id ?? '');
    expect(await queue.add('o1', photo(21 * 1024 * 1024))).toBe('full');
  });

  it("never shows one member's waiting photos to another member on the same device", async () => {
    const first = setUp('robin');
    await first.queue.add('o1', photo());
    TestBed.resetTestingModule();
    const second = setUp('kim');
    await second.queue.load();
    expect(second.queue.mine()).toEqual([]);
    expect(await device.keys('photo:')).toHaveLength(1);
  });
});
