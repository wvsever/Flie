import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { ApiError } from '../api/api';
import type { CustomerPhoto } from '../api/models';
import { SnagLinkApi, type LinkedSnag, type SnagLinkView } from '../api/snag-links';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { LanguagePicker } from '../shell/language-picker';
import { SharedPhotoGrid, type PhotoLoader } from './shared-photo-grid';

/**
 * A read-only snag link (BC19 second slice, ADR 0040 amendment): what a subcontractor holding the
 * link sees, without an account. It follows the read-only project link: the token is read from
 * the URL fragment, which browsers never send to servers, removed from the address bar straight
 * away and posted to the server. The page shows that company's snags on one site, where, what is
 * wrong, the state and dates, and their photos, with neutral wording and no names of people. It
 * offers no action.
 */
@Component({
  selector: 'flie-snag-link',
  imports: [LanguagePicker, SharedPhotoGrid],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .link-bar {
      flex-wrap: wrap;
    }

    .snag {
      display: grid;
      gap: 0.5rem;
    }

    .snag h3,
    .snag p {
      margin: 0;
      overflow-wrap: anywhere;
    }

    .snag-accepted h3 {
      color: var(--muted);
    }
  `,
  template: `
    <header class="topbar link-bar">
      <span class="brand">
        <img src="icons/flie-icon-192.png" alt="" width="36" height="36" />
        <span class="brand-name">{{ view()?.companyName ?? company.name() }}</span>
      </span>
      <flie-language-picker [hideLabel]="true" />
    </header>

    <main id="main" tabindex="-1" class="no-tabbar">
      <div class="page">
        @if (view(); as view) {
          <header class="page-header">
            <h1>{{ i18n.t('snagLink.title', { site: view.siteLabel }) }}</h1>
            <p class="muted">
              {{
                i18n.t('snagLink.intro', { company: view.companyName, employer: view.employerName })
              }}
            </p>
          </header>
          <section class="stack" aria-labelledby="snag-link-heading">
            <h2 id="snag-link-heading">{{ i18n.t('snags.title') }}</h2>
            @for (snag of view.snags; track snag.id; let n = $index) {
              <article
                class="card snag"
                [class.snag-accepted]="snag.state === 'accepted'"
                [attr.aria-labelledby]="'snag-' + snag.id"
              >
                <h3 [id]="'snag-' + snag.id">{{ n + 1 }}. {{ snag.location }}</h3>
                <p>{{ snag.description }}</p>
                <p>
                  <span class="badge" [attr.data-status]="badge(snag)">{{
                    i18n.t(stateKey(snag))
                  }}</span>
                  <span class="muted">
                    · {{ i18n.t('snags.since', { date: day(snag.stateSince) }) }} ·
                    {{ i18n.t('snagLink.recorded', { date: day(snag.recordedAt) }) }}</span
                  >
                </p>
                @if (snag.state === 'open' && snag.fixBy !== null) {
                  <p>{{ i18n.t('snags.readyBy', { date: i18n.formatLocalDate(snag.fixBy) }) }}</p>
                }
                @if (snag.photos.length > 0) {
                  <flie-shared-photo-grid [photos]="photosOf(snag)" [load]="loadPhoto" />
                }
              </article>
            } @empty {
              <p class="muted">{{ i18n.t('snagLink.none') }}</p>
            }
          </section>
          <p class="muted small">
            {{ i18n.t('snagLink.readOnly', { company: view.companyName }) }}
          </p>
        } @else if (unusable()) {
          <h1>{{ i18n.t('projectLink.unusableTitle') }}</h1>
          <p class="notice notice-error" role="alert">
            {{ i18n.t('projectLink.unusable', { company: company.name() }) }}
          </p>
        } @else if (error(); as error) {
          <p class="notice notice-error" role="alert">{{ error }}</p>
          <button type="button" class="btn btn-secondary" (click)="retry()">
            {{ i18n.t('common.retry') }}
          </button>
        } @else {
          <p class="muted" role="status">{{ i18n.t('common.loading') }}</p>
        }
      </div>
    </main>
  `,
})
export class SnagLinkPage implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(SnagLinkApi);

  /** Kept in memory only, so a retry after a lost connection needs no fragment. */
  private token = '';
  protected readonly view = signal<SnagLinkView | null>(null);
  protected readonly unusable = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly loadPhoto: PhotoLoader = (photoId) => this.api.photo(this.token, photoId);
  private readonly photoLists = new Map<string, CustomerPhoto[]>();

  ngOnInit(): void {
    this.token = new URLSearchParams(window.location.hash.slice(1)).get('token') ?? '';
    // Keep the token out of history, screenshots and links copied from the address bar.
    history.replaceState(history.state, '', window.location.pathname);
    if (this.token === '') this.unusable.set(true);
    else void this.load();
  }

  private async load(): Promise<void> {
    this.error.set(null);
    try {
      this.photoLists.clear();
      this.view.set(await this.api.view(this.token));
    } catch (error: unknown) {
      if (error instanceof ApiError && error.status === 404) this.unusable.set(true);
      else
        this.error.set(
          this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        );
    }
  }

  protected retry(): void {
    void this.load();
  }

  protected day(at: string): string {
    return this.i18n.formatDate(at, this.company.timeZone(), 'long');
  }

  /** The snag's photos in the grid's shape, captioned with where the snag is. Kept per snag. */
  protected photosOf(snag: LinkedSnag): CustomerPhoto[] {
    let list = this.photoLists.get(snag.id);
    if (list === undefined) {
      list = snag.photos.map((photo) => ({
        id: photo.id,
        siteLabel: snag.location,
        uploadedAt: photo.createdAt,
      }));
      this.photoLists.set(snag.id, list);
    }
    return list;
  }

  protected stateKey(snag: LinkedSnag): MessageKey {
    return `snags.state.${snag.state}`;
  }

  protected badge(snag: LinkedSnag): string | null {
    return snag.state === 'open' ? 'pending' : snag.state === 'accepted' ? 'approved' : null;
  }
}
