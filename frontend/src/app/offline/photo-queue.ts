import { Injectable, InjectionToken, computed, inject, signal } from '@angular/core';
import { Session } from '../session/session.service';
import { DEVICE_STORE } from './device-store.token';
import { SignalBack } from './signal-back';

const PREFIX = 'photo:';

/** Status and parsed body of an upload; status 0 when the request never got an answer. */
export interface UploadResult {
  readonly status: number;
  readonly body: unknown;
}
export type PhotoUploader = (
  url: string,
  blob: Blob,
  onProgress: (percent: number) => void,
) => Promise<UploadResult>;

/**
 * Sends one photo with XMLHttpRequest, the browser API that reports upload
 * progress (fetch does not). Same-origin, so the session cookie goes along.
 */
export const xhrUploader: PhotoUploader = (url, blob, onProgress) =>
  new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    xhr.open('PUT', url);
    xhr.setRequestHeader('content-type', blob.type);
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && event.total > 0)
        onProgress(Math.round((event.loaded / event.total) * 100));
    };
    xhr.onload = () => {
      let body: unknown = null;
      try {
        body = JSON.parse(xhr.responseText) as unknown;
      } catch {
        // Not JSON, for example the service worker's bare 504 when offline.
      }
      resolve({ status: xhr.status, body });
    };
    xhr.onerror = () => {
      resolve({ status: 0, body: null });
    };
    xhr.send(blob);
  });

export const PHOTO_UPLOADER = new InjectionToken<PhotoUploader>('PhotoUploader', {
  providedIn: 'root',
  factory: () => xhrUploader,
});
/** At most this many photos wait on one device, so a phone without signal cannot fill its storage. */
export const PHOTO_QUEUE_MAX = 10;
export const PHOTO_QUEUE_MAX_BYTES = 20 * 1024 * 1024;

export interface QueuedPhoto {
  readonly id: string;
  readonly userId: string;
  /** The work order the photo belongs to; empty for a snag's photo. */
  readonly workOrderId: string;
  /** The snag the photo belongs to (BC19, ADR 0040), when it is not a work order's. */
  readonly snagId?: string;
  /** The ground finding the photo belongs to (BC27, ADR 0066), when it is not a work order's. */
  readonly findingId?: string;
  /** The place in a round of site photos it belongs to (BC54, ADR 0127). */
  readonly placeId?: string;
  /**
   * The API path of the record it belongs to, for a photo in a log of the site (BC84, BC87), or of
   * the photo itself where a record has one. A query goes along, such as the line of a visit by an
   * inspectorate (BC92).
   */
  readonly owner?: string;
  readonly blob: Blob;
  readonly addedAt: string;
  readonly state: 'waiting' | 'failed';
  /** Problem reason from the server, or null for a network failure. */
  readonly reason: string | null;
}

/** The API path of one photo of a record, with the query of the record's path at its end. */
export function ownedPhotoPath(owner: string, photoId: string): string {
  const [record = '', query] = owner.split('?');
  return `/api/v1${record}/photos/${photoId}${query === undefined ? '' : `?${query}`}`;
}

/** Where a waiting photo goes; a site photo also says when it was taken, by this phone's clock. */
function uploadPath(item: QueuedPhoto): string {
  if (item.owner !== undefined)
    // A record with one photo names the photo itself, such as the receipt of a waste removal (BC52).
    return item.owner.endsWith('/photo')
      ? `/api/v1${item.owner}`
      : ownedPhotoPath(item.owner, item.id);
  if (item.placeId !== undefined)
    return `/api/v1/condition-places/${item.placeId}/photos/${item.id}?takenAt=${encodeURIComponent(item.addedAt)}`;
  if (item.findingId !== undefined)
    return `/api/v1/ground-findings/${item.findingId}/photos/${item.id}`;
  return item.snagId === undefined
    ? `/api/v1/work-orders/${item.workOrderId}/photos/${item.id}`
    : `/api/v1/snags/${item.snagId}/photos/${item.id}`;
}

/**
 * Photos waiting to upload, kept on the device until the server has them.
 * Each keeps its id, so a retry after a lost answer is a replay, not a copy.
 */
@Injectable({ providedIn: 'root' })
export class PhotoQueue {
  private readonly uploader = inject(PHOTO_UPLOADER);
  private readonly session = inject(Session);
  private readonly device = inject(DEVICE_STORE);
  private readonly signal = inject(SignalBack);
  private readonly items = signal<QueuedPhoto[]>([]);
  /** Upload progress per photo id, 0–100, while sending. */
  readonly progress = signal<ReadonlyMap<string, number>>(new Map());
  /** Only the signed-in member's photos. */
  readonly mine = computed(() => {
    const userId = this.session.user()?.id;
    return this.items().filter((item) => item.userId === userId);
  });

  async load(): Promise<void> {
    const device = await this.device;
    const loaded: QueuedPhoto[] = [];
    for (const key of await device.keys(PREFIX)) {
      const item = await device.get<QueuedPhoto>(key);
      if (item !== undefined) loaded.push(item);
    }
    this.items.set(loaded.sort((a, b) => a.addedAt.localeCompare(b.addedAt)));
  }

  /** True while a photo for the order, added before the given time, still waits to upload. */
  waitingFor(workOrderId: string, before: string): boolean {
    return this.mine().some(
      (item) =>
        item.workOrderId === workOrderId && item.state === 'waiting' && item.addedAt < before,
    );
  }

  /**
   * Keeps the photo on the device first; 'full' when the queue is at its limit. A snag's photo
   * (BC19) shares the queue and its limits, under an empty work order.
   */
  async add(
    workOrderId: string,
    blob: Blob,
    snagId?: string,
    findingId?: string,
    placeId?: string,
    owner?: string,
  ): Promise<QueuedPhoto | 'full'> {
    const userId = this.session.user()?.id;
    if (userId === undefined) throw new Error('No signed-in member');
    const queued = this.items();
    const bytes = queued.reduce((sum, item) => sum + item.blob.size, 0);
    if (queued.length >= PHOTO_QUEUE_MAX || bytes + blob.size > PHOTO_QUEUE_MAX_BYTES)
      return 'full';
    const item: QueuedPhoto = {
      id: crypto.randomUUID(),
      userId,
      workOrderId,
      ...(snagId === undefined ? {} : { snagId }),
      ...(findingId === undefined ? {} : { findingId }),
      ...(placeId === undefined ? {} : { placeId }),
      ...(owner === undefined ? {} : { owner }),
      blob,
      addedAt: new Date().toISOString(),
      state: 'waiting',
      reason: null,
    };
    await this.save(item);
    return item;
  }

  /** Sends one photo, reporting progress. Resolves true when the server has it. */
  async upload(id: string): Promise<boolean> {
    const item = this.items().find((candidate) => candidate.id === id);
    if (item === undefined) return false;
    this.setProgress(id, 0);
    try {
      const result = await this.signal.send(
        () =>
          this.uploader(uploadPath(item), item.blob, (percent) => {
            this.setProgress(id, percent);
          }),
        ({ status }) => status === 0 || status >= 500,
      );
      if (result.status === 200 || result.status === 201) {
        await this.remove(id);
        return true;
      }
      const body = (result.body ?? {}) as { reason?: unknown };
      const reason = typeof body.reason === 'string' ? body.reason : null;
      // A refusal (4xx) needs the worker's attention; no answer, a server error or too many
      // requests at once (429) just waits for a retry.
      const refused = result.status >= 400 && result.status < 500 && result.status !== 429;
      await this.save({ ...item, state: refused ? 'failed' : 'waiting', reason });
      return false;
    } finally {
      this.progress.update((map) => {
        const next = new Map(map);
        next.delete(id);
        return next;
      });
    }
  }

  async remove(id: string): Promise<void> {
    await (await this.device).delete(PREFIX + id);
    this.items.update((items) => items.filter((item) => item.id !== id));
  }

  private setProgress(id: string, value: number): void {
    this.progress.update((map) => new Map(map).set(id, value));
  }

  private async save(item: QueuedPhoto): Promise<void> {
    await (await this.device).set(PREFIX + item.id, item);
    this.items.update((items) => [...items.filter((other) => other.id !== item.id), item]);
  }
}
