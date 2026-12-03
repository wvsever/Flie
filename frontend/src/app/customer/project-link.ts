import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { ApiError } from '../api/api';
import { CustomerApi } from '../api/customers';
import type { LinkVisit, ProjectLinkView, VisitSlot, VisitWindow } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { LanguagePicker } from '../shell/language-picker';
import { formatVisitDate } from '../shared/visit-format';
import { SharedPhotoGrid, type PhotoLoader } from './shared-photo-grid';

/**
 * A read-only project link (BC18 slice 2, ADR 0029): what anyone holding the link sees, without
 * an account. The token is read from the URL fragment, which browsers never send to servers,
 * removed from the address bar straight away and posted to the server. The page shows the
 * visits as a customer's own page does and the photos the office shared, and offers no action.
 * Each photo is posted for with the token in the body, never in an image address.
 */
@Component({
  selector: 'flie-project-link',
  imports: [LanguagePicker, SharedPhotoGrid],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .link-bar {
      flex-wrap: wrap;
    }

    .visit {
      display: grid;
      gap: 0.5rem;
    }

    .visit h3 {
      margin: 0;
      font-size: 1.0625rem;
      overflow-wrap: anywhere;
    }

    .visit p {
      margin: 0;
      overflow-wrap: anywhere;
    }

    .visit-cancelled h3 {
      color: var(--muted);
      text-decoration: line-through;
    }

    .visit-prepare {
      padding: 0.75rem;
      border-radius: 8px;
      background: var(--surface-2);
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
            <h1>{{ view.projectLabel }}</h1>
            <p class="muted">{{ i18n.t('customerArea.intro', { company: view.companyName }) }}</p>
          </header>
          <section class="stack" aria-labelledby="link-visits-heading">
            <h2 id="link-visits-heading">{{ i18n.t('customerArea.title') }}</h2>
            @for (visit of view.visits; track visit.id) {
              <article
                class="card visit"
                [class.visit-cancelled]="visit.state === 'cancelled'"
                [attr.aria-labelledby]="'visit-' + visit.id"
              >
                <h3 [id]="'visit-' + visit.id">{{ slot(visit, true) }}</h3>
                <p>
                  <span class="badge" [attr.data-status]="visit.state">{{
                    i18n.t(stateKey(visit))
                  }}</span>
                  <span class="muted"> · {{ visit.siteLabel }}</span>
                </p>
                @if (visit.movedFrom; as from) {
                  <p>
                    {{
                      i18n.t('customerArea.movedFrom', {
                        from: slot(from, false),
                        to: slot(visit, false),
                      })
                    }}
                  </p>
                }
                @if (visit.prepareNote && visit.state === 'confirmed') {
                  <div class="visit-prepare">
                    <p>
                      <strong>{{ i18n.t('customerArea.prepare') }}</strong>
                    </p>
                    <p>{{ visit.prepareNote }}</p>
                  </div>
                }
              </article>
            } @empty {
              <p class="muted">{{ i18n.t('customerArea.noVisits') }}</p>
            }
          </section>
          <section class="stack" aria-labelledby="link-photos-heading">
            <h2 id="link-photos-heading">{{ i18n.t('sharedPhotos.title') }}</h2>
            <flie-shared-photo-grid [photos]="view.photos" [load]="loadPhoto" />
          </section>
          <p class="muted small">
            {{ i18n.t('projectLink.readOnly', { company: view.companyName }) }}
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
export class ProjectLinkPage implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(CustomerApi);

  /** Kept in memory only, so a retry after a lost connection needs no fragment. */
  private token = '';
  protected readonly view = signal<ProjectLinkView | null>(null);
  protected readonly unusable = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly loadPhoto: PhotoLoader = (photoId) => this.api.linkPhoto(this.token, photoId);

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
      this.view.set(await this.api.viewProjectLink(this.token));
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

  protected slot(slot: VisitSlot, year: boolean): string {
    return this.i18n.t('customerArea.slot', {
      date: formatVisitDate(slot.date, this.i18n.locale(), { year }),
      window: this.i18n.t(this.windowKey(slot.window)),
    });
  }

  private windowKey(window: VisitWindow): MessageKey {
    return `customerArea.window.${window}`;
  }

  protected stateKey(visit: LinkVisit): MessageKey {
    return `customerArea.state.${visit.state}`;
  }
}
