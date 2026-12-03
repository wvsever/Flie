import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  inject,
  input,
  signal,
  type OnDestroy,
} from '@angular/core';
import type { CustomerPhoto } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { afterPaint } from '../shared/focus';

/** Loads one shared photo's bytes; the caller decides how (a customer session or a link token). */
export type PhotoLoader = (photoId: string) => Promise<Blob>;

/**
 * The progress photos the office shared with a project (BC18 slice 3, ADR 0029), for a customer
 * with an account and for the read-only link. Each photo is fetched only when it scrolls into
 * view and shown from an object URL, so the link's token never appears in an image address; the
 * URLs are released when the page closes. Only the site's label and the upload date are shown.
 */
@Component({
  selector: 'flie-shared-photo-grid',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
      gap: 0.75rem;
      list-style: none;
      padding: 0;
      margin: 0;
    }

    figure {
      margin: 0;
      display: grid;
      gap: 0.25rem;
    }

    .frame {
      display: block;
      aspect-ratio: 1;
      border-radius: 8px;
      background: var(--surface-2);
      overflow: hidden;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    figcaption {
      overflow-wrap: anywhere;
    }
  `,
  template: `
    @if (photos().length === 0) {
      <p class="muted">{{ i18n.t('sharedPhotos.none') }}</p>
    } @else {
      <ul class="grid">
        @for (photo of photos(); track photo.id; let index = $index) {
          <li [attr.data-photo]="photo.id">
            <figure>
              @if (urls().get(photo.id); as url) {
                <a class="frame" [href]="url" target="_blank" rel="noopener">
                  <img
                    [src]="url"
                    [alt]="i18n.t('sharedPhotos.alt', { n: index + 1, site: photo.siteLabel })"
                    width="144"
                    height="144"
                  />
                </a>
              } @else if (failed().has(photo.id)) {
                <span
                  class="frame muted small"
                  role="img"
                  [attr.aria-label]="i18n.t('sharedPhotos.unavailable')"
                ></span>
              } @else {
                <span class="frame" aria-hidden="true"></span>
              }
              <figcaption class="small">
                {{ photo.siteLabel }} ·
                {{ i18n.formatDate(photo.uploadedAt, company.timeZone(), 'long') }}
              </figcaption>
            </figure>
          </li>
        }
      </ul>
    }
  `,
})
export class SharedPhotoGrid implements OnDestroy {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly photos = input.required<readonly CustomerPhoto[]>();
  readonly load = input.required<PhotoLoader>();

  protected readonly urls = signal<ReadonlyMap<string, string>>(new Map());
  protected readonly failed = signal<ReadonlySet<string>>(new Set());
  private readonly started = new Set<string>();
  private observer: IntersectionObserver | null = null;

  constructor() {
    // Watch the photos' places once they are on the page, again whenever the list changes.
    effect(() => {
      this.photos();
      afterPaint(() => {
        this.watch();
      });
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    for (const url of this.urls().values()) URL.revokeObjectURL(url);
  }

  /** Fetches each photo once its place nears the screen, or all at once without an observer. */
  private watch(): void {
    const items = [
      ...this.host.nativeElement.querySelectorAll<HTMLElement>('li[data-photo]'),
    ].filter((item) => !this.started.has(item.dataset['photo'] ?? ''));
    if (typeof IntersectionObserver === 'undefined') {
      for (const item of items) void this.fetch(item.dataset['photo'] ?? '');
      return;
    }
    this.observer ??= new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          this.observer?.unobserve(entry.target);
          void this.fetch((entry.target as HTMLElement).dataset['photo'] ?? '');
        }
      },
      { rootMargin: '200px' },
    );
    for (const item of items) this.observer.observe(item);
  }

  private async fetch(photoId: string): Promise<void> {
    if (photoId === '' || this.started.has(photoId)) return;
    this.started.add(photoId);
    try {
      const blob = await this.load()(photoId);
      const url = URL.createObjectURL(blob);
      this.urls.update((urls) => new Map(urls).set(photoId, url));
    } catch {
      this.failed.update((failed) => new Set(failed).add(photoId));
    }
  }
}
