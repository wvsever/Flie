import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { ownedPhotoPath, PhotoQueue } from '../offline/photo-queue';
import { reasonKey, refusalKey } from '../shared/page-run';
import { resizeForUpload } from '../shared/photo-resize';

/**
 * The photos of one record in a log of the site (BC84, BC87), with those that still wait on this
 * phone, and the button to add one. The page sends them once the server knows the record.
 */
@Component({
  selector: 'flie-site-log-photos',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .thumbs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      list-style: none;
      padding: 0;
      margin: 0.5rem 0;
    }
    .thumbs img {
      width: 96px;
      height: 96px;
      object-fit: cover;
      border-radius: 8px;
      display: block;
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
  `,
  template: `
    @if (photos().length > 0) {
      <ul class="thumbs">
        @for (photo of photos(); track photo; let n = $index) {
          <li>
            <a [href]="url(photo)" target="_blank" rel="noopener">
              <img
                [src]="url(photo)"
                [alt]="i18n.t('photos.alt', { n: n + 1, title: name() })"
                loading="lazy"
                width="96"
                height="96"
              />
            </a>
            @if (removable()) {
              <button
                type="button"
                class="link-button"
                [attr.aria-label]="i18n.t('siteCondition.removePhoto', { n: n + 1, place: name() })"
                (click)="remove(photo)"
              >
                {{ i18n.t('photos.remove') }}
              </button>
            }
          </li>
        }
      </ul>
    }
    @for (item of waiting(); track item.id) {
      <p class="small" data-waiting-photo>
        {{ i18n.t(item.state === 'failed' ? refusedKey(item.reason) : 'photos.waiting') }}
        <button type="button" class="link-button" (click)="queue.remove(item.id)">
          {{ i18n.t('photos.remove') }}
        </button>
      </p>
    }
    @if (problem(); as problem) {
      <p class="notice notice-error small" role="alert">{{ i18n.t(problem) }}</p>
    }
    @if (!ready()) {
      <p class="small muted">{{ i18n.t('attached.noKey') }}</p>
    } @else if (photos().length + waiting().length < most()) {
      <label class="btn btn-secondary file-button">
        {{ i18n.t('photos.add') }}
        <input
          type="file"
          accept="image/*"
          [attr.capture]="camera() ? 'environment' : null"
          [attr.aria-label]="i18n.t('photos.add') + ': ' + name()"
          (change)="add($event)"
        />
      </label>
    }
  `,
})
export class SiteLogPhotos {
  protected readonly i18n = inject(I18n);
  protected readonly queue = inject(PhotoQueue);
  private readonly api = inject(Api);
  /** The API path of the record, such as `/pollution-events/<id>`. */
  readonly owner = input.required<string>();
  /** What the record is about, for whoever cannot see the photo. */
  readonly name = input.required<string>();
  readonly photos = input<readonly string[]>([]);
  /** How many the record may have; the server decides. */
  readonly most = input(5);
  readonly removable = input(true);
  /** False when the installation cannot store them, because it has no key. */
  readonly ready = input(true);
  /** Opens the camera at once; without it the phone also offers photos taken earlier. */
  readonly camera = input(true);
  readonly changed = output();
  protected readonly problem = signal<MessageKey | null>(null);
  protected readonly waiting = computed(() =>
    this.queue.mine().filter(({ owner }) => owner === this.owner()),
  );

  protected url(photo: string): string {
    return ownedPhotoPath(this.owner(), photo);
  }

  protected refusedKey(reason: string | null): MessageKey {
    return reasonKey(reason) ?? 'photos.refused';
  }

  protected async add(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file === undefined) return;
    this.problem.set(null);
    let blob: Blob;
    try {
      blob = await resizeForUpload(file);
    } catch {
      this.problem.set('photos.unreadable');
      return;
    }
    if (
      (await this.queue.add('', blob, undefined, undefined, undefined, this.owner())) === 'full'
    ) {
      this.problem.set('photos.full');
      return;
    }
    this.changed.emit();
  }

  protected async remove(photo: string): Promise<void> {
    if (!window.confirm(this.i18n.t('siteLog.confirmRemove'))) return;
    this.problem.set(null);
    try {
      await this.api.send('DELETE', `${this.owner()}/photos/${photo}`);
      this.changed.emit();
    } catch (error: unknown) {
      this.problem.set(refusalKey(error));
    }
  }
}
