import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { WorkOrder } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { Outbox } from '../offline/outbox';
import { PhotoQueue } from '../offline/photo-queue';
import { workOrderIdOf } from '../offline/work-order-queue';
import { resizeForUpload } from '../shared/photo-resize';

interface PhotoView {
  readonly id: string;
  readonly createdAt: string;
  /** When an administrator shared it with the project's customers (BC18); null when not. */
  readonly sharedAt: string | null;
}

/**
 * Photos of one work order. The assigned worker adds them while the work is in
 * progress; they wait on the device until uploaded. Everyone who may see the
 * order can open them; the server checks that on every image request. On a site's page an
 * administrator chooses which photos the project's customers see (BC18 slice 3).
 */
@Component({
  selector: 'flie-work-order-photos',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      flex-basis: 100%;
    }
    .photo-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: center;
    }
    .file-button input {
      position: absolute;
      width: 1px;
      height: 1px;
      opacity: 0;
    }
    .file-button:focus-within {
      outline: 3px solid var(--focus, #1d4ed8);
      outline-offset: 2px;
    }
    .thumbs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      list-style: none;
      padding: 0;
      margin: 0.5rem 0 0;
    }
    .thumbs li {
      display: grid;
      gap: 0.25rem;
      max-width: 9rem;
    }
    .share {
      display: flex;
      gap: 0.375rem;
      align-items: flex-start;
    }
    .thumbs img {
      width: 96px;
      height: 96px;
      object-fit: cover;
      border-radius: 8px;
      display: block;
    }
    .queued {
      list-style: none;
      padding: 0;
      margin: 0.5rem 0 0;
    }
  `,
  template: `
    <div class="photo-actions">
      @if (canAdd()) {
        <label class="btn btn-secondary file-button">
          {{ i18n.t('photos.add') }}
          <input type="file" accept="image/*" capture="environment" (change)="picked($event)" />
        </label>
      }
      <button type="button" class="link-button" (click)="toggle()">
        {{ shown() ? i18n.t('photos.hide') : i18n.t('photos.show') }}
      </button>
    </div>
    @if (message(); as message) {
      <p class="small" [class.notice-error]="message.error" role="status">{{ message.text }}</p>
    }
    @if (queued().length > 0) {
      <ul class="queued">
        @for (item of queued(); track item.id) {
          <li class="small">
            @if (queue.progress().get(item.id); as percent) {
              {{ i18n.t('photos.uploading', { percent }) }}
            } @else if (item.state === 'failed') {
              {{ i18n.t('photos.refused') }}
            } @else {
              {{ i18n.t('photos.waiting') }}
              <button type="button" class="link-button" (click)="send(item.id)">
                {{ i18n.t('photos.retry') }}
              </button>
            }
            <button type="button" class="link-button" (click)="queue.remove(item.id)">
              {{ i18n.t('photos.remove') }}
            </button>
          </li>
        }
      </ul>
    }
    @if (shown()) {
      <ul class="thumbs">
        @for (photo of photos(); track photo.id; let index = $index) {
          <li>
            <a [href]="url(photo.id)" target="_blank" rel="noopener">
              <img
                [src]="url(photo.id)"
                [alt]="i18n.t('photos.alt', { n: index + 1, title: order().title })"
                loading="lazy"
                width="96"
                height="96"
              />
            </a>
            @if (canShare()) {
              <label class="share small">
                <input
                  type="checkbox"
                  [checked]="photo.sharedAt !== null"
                  [disabled]="sharing() === photo.id"
                  (change)="toggleShare(photo, $any($event.target).checked)"
                />
                {{ i18n.t('photos.shareFor', { n: index + 1 }) }}
              </label>
            }
          </li>
        } @empty {
          <li class="muted small">{{ i18n.t('photos.none') }}</li>
        }
      </ul>
    }
  `,
})
export class WorkOrderPhotos implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  protected readonly queue = inject(PhotoQueue);
  private readonly api = inject(Api);
  private readonly outbox = inject(Outbox);
  readonly order = input.required<WorkOrder>();
  /** True for the assigned worker on Today; the server enforces it regardless. */
  readonly canAdd = input(false);
  /** True for administrators on a site of a project; the server enforces it regardless. */
  readonly canShare = input(false);
  /** The photo whose share is being changed. */
  protected readonly sharing = signal<string | null>(null);
  protected readonly shown = signal(false);
  protected readonly photos = signal<PhotoView[]>([]);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly queued = computed(() =>
    this.queue.mine().filter((item) => item.workOrderId === this.order().id),
  );
  /**
   * The worker's own actions on this order still waiting in the outbox. A photo waits for those
   * made before it: the server takes a photo only for an order it knows is in progress.
   */
  private readonly orderActions = computed(() =>
    this.outbox.pending().filter((action) => workOrderIdOf(action) === this.order().id),
  );
  private retryTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    // Send waiting photos as soon as the server has answered one of the worker's actions.
    let seen: number | null = null;
    effect(() => {
      const settled = this.outbox.workOrdersSettled();
      if (seen !== null && settled !== seen) void untracked(() => this.sendWaiting());
      seen = settled;
    });
  }
  /** The connection often returns in steps, so a failed attempt after reconnecting is tried again a few times. */
  private readonly onOnline = (): void => {
    void this.retryWaiting(3);
  };

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    void this.queue.load().then(() => this.sendWaiting());
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    clearTimeout(this.retryTimer);
  }

  private async retryWaiting(attemptsLeft: number): Promise<void> {
    await this.sendWaiting();
    const stillWaiting = this.queued().some((item) => item.state === 'waiting');
    if (stillWaiting && attemptsLeft > 0) {
      clearTimeout(this.retryTimer);
      this.retryTimer = setTimeout(
        () => void this.retryWaiting(attemptsLeft - 1),
        (4 - attemptsLeft) * 3000,
      );
    }
  }

  protected url(photoId: string): string {
    return `/api/v1/work-orders/${this.order().id}/photos/${photoId}`;
  }

  protected async toggle(): Promise<void> {
    const show = !this.shown();
    this.shown.set(show);
    if (show) await this.loadPhotos();
  }

  protected async picked(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file === undefined) return;
    let resized: Blob;
    try {
      resized = await resizeForUpload(file);
    } catch {
      this.message.set({ text: this.i18n.t('photos.unreadable'), error: true });
      return;
    }
    const item = await this.queue.add(this.order().id, resized);
    if (item === 'full') {
      this.message.set({ text: this.i18n.t('photos.full'), error: true });
      return;
    }
    await this.send(item.id);
  }

  protected async send(id: string): Promise<void> {
    this.message.set(null);
    const item = this.queue.mine().find((candidate) => candidate.id === id);
    // An action made before this photo, such as an offline start, must reach the server first.
    if (item !== undefined && this.orderActions().some((a) => a.capturedAt <= item.addedAt)) return;
    if (await this.queue.upload(id)) {
      // A completion made after this photo may have been held back for it.
      if (this.orderActions().length > 0) void this.outbox.sync();
      this.message.set({ text: this.i18n.t('photos.added'), error: false });
      if (this.shown()) await this.loadPhotos();
      return;
    }
    const failed = this.queue.mine().find((item) => item.id === id);
    if (failed?.state === 'failed' && failed.reason !== null) {
      const key = new ApiError(409, failed.reason, null).messageKey();
      this.message.set({ text: this.i18n.t(key), error: true });
    }
  }

  private async sendWaiting(): Promise<void> {
    for (const item of this.queued()) {
      if (item.state === 'waiting') await this.send(item.id);
    }
  }

  /** Shares the photo with the project's customers, or stops sharing it, at once. */
  protected async toggleShare(photo: PhotoView, share: boolean): Promise<void> {
    this.sharing.set(photo.id);
    this.message.set(null);
    try {
      const updated = await this.api.send<PhotoView>(
        share ? 'PUT' : 'DELETE',
        `/work-orders/${this.order().id}/photos/${photo.id}/share`,
      );
      this.photos.update((photos) =>
        photos.map((item) =>
          item.id === photo.id ? { ...item, sharedAt: updated.sharedAt } : item,
        ),
      );
      this.message.set({
        text: this.i18n.t(share ? 'photos.sharedNow' : 'photos.unsharedNow'),
        error: false,
      });
    } catch (error: unknown) {
      this.message.set({ text: this.i18n.t(shareErrorKey(error)), error: true });
      await this.loadPhotos();
    } finally {
      this.sharing.set(null);
    }
  }

  private async loadPhotos(): Promise<void> {
    try {
      const { photos } = await this.api.get<{ photos: PhotoView[] }>(
        `/work-orders/${this.order().id}/photos`,
      );
      this.photos.set(photos);
    } catch (error: unknown) {
      this.message.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    }
  }
}

function shareErrorKey(error: unknown): MessageKey {
  if (!(error instanceof ApiError)) return 'error.generic';
  if (error.reason === 'no-project') return 'photos.noProject';
  if (error.reason === 'project-archived') return 'photos.projectArchived';
  return error.messageKey();
}
