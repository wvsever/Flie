import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { ApiError } from '../api/api';
import { SnagLinkApi, type SnagLink, type SnagLinkEmployer } from '../api/snag-links';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { localToday, shiftDays } from '../shared/today';
import { DEFAULT_LINK_DAYS, MAX_LINK_DAYS } from './project-links';

const LABEL_MAX = 80;
const KNOWN_REASONS = new Set(['no-snags']);

/**
 * Read-only snag links per subcontractor (BC19 second slice, ADR 0040 amendment), for
 * administrators on a site's page: list, make and revoke links that show one company's snags on
 * this site to anyone who has one. The token is shown once, inside the URL's fragment, and never
 * stored by the app. The server decides who may do this and whom a link can be for.
 */
@Component({
  selector: 'flie-snag-links',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .snag-links h2,
    .snag-links p {
      margin: 0;
      overflow-wrap: anywhere;
    }
  `,
  template: `
    <section class="card stack snag-links" aria-labelledby="snag-links-heading">
      <h2 id="snag-links-heading">{{ i18n.t('snagLinks.title') }}</h2>
      <p class="muted small">{{ i18n.t('snagLinks.intro') }}</p>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }

      @if (created(); as created) {
        <div class="link-box" role="status">
          <p>{{ i18n.t('snagLinks.ready') }}</p>
          <div class="form-row">
            <input
              class="grow mono"
              readonly
              [value]="created.url"
              [attr.aria-label]="i18n.t('snagLinks.url', { label: created.label })"
              (focus)="$any($event.target).select()"
            />
            <button type="button" class="btn btn-secondary" (click)="copy(created.url)">
              {{ copied() ? i18n.t('common.copied') : i18n.t('common.copy') }}
            </button>
          </div>
        </div>
      }

      @if (loaded() && links().length === 0) {
        <p class="muted">{{ i18n.t('links.none') }}</p>
      }
      @if (links().length > 0) {
        <ul class="rows">
          @for (link of links(); track link.id) {
            <li class="row" [class.row-inactive]="link.state !== 'active'">
              <div class="row-main">
                <span class="row-title">{{ link.label }}</span>
                <span class="row-meta">
                  {{ i18n.t('snagLinks.for', { company: link.employerName }) }} ·
                  <span class="badge" [attr.data-status]="link.state">{{
                    i18n.t(stateKey(link))
                  }}</span>
                  · {{ i18n.t('links.until', { date: i18n.formatLocalDate(link.expiresOn) }) }}
                  ·
                  @if (link.lastOpenedAt; as opened) {
                    {{
                      i18n.t('links.opened', {
                        count: link.openCount,
                        date: i18n.formatDate(opened, company.timeZone(), 'short'),
                      })
                    }}
                  } @else {
                    {{ i18n.t('links.neverOpened') }}
                  }
                </span>
              </div>
              @if (link.state === 'active') {
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-danger"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('links.revokeFor', { label: link.label })"
                    (click)="revoke(link)"
                  >
                    {{ i18n.t('links.revoke') }}
                  </button>
                </div>
              }
            </li>
          }
        </ul>
      }

      @if (siteActive() && loaded()) {
        @if (employers().length === 0) {
          <p class="muted">{{ i18n.t('snagLinks.noEmployers') }}</p>
        } @else {
          <form class="form" (submit)="create($event)" [attr.aria-label]="i18n.t('links.create')">
            <div class="form-row">
              <div class="field">
                <label class="field-label" for="snag-link-employer">{{
                  i18n.t('snagLinks.employer')
                }}</label>
                <select
                  id="snag-link-employer"
                  required
                  [value]="employerId()"
                  (change)="employerId.set($any($event.target).value)"
                >
                  <option value="" disabled>{{ i18n.t('snagLinks.choose') }}</option>
                  @for (employer of employers(); track employer.id) {
                    <option [value]="employer.id" [selected]="employer.id === employerId()">
                      {{ option(employer) }}
                    </option>
                  }
                </select>
              </div>
              <div class="field grow">
                <label class="field-label" for="snag-link-label">{{ i18n.t('links.label') }}</label>
                <input
                  id="snag-link-label"
                  type="text"
                  required
                  [attr.maxlength]="labelMax"
                  aria-describedby="snag-link-label-hint"
                  [value]="label()"
                  (input)="label.set($any($event.target).value)"
                />
                <p id="snag-link-label-hint" class="muted small">
                  {{ i18n.t('snagLinks.labelHint') }}
                </p>
              </div>
              <div class="field">
                <label class="field-label" for="snag-link-expires">{{
                  i18n.t('links.expiresOn')
                }}</label>
                <input
                  id="snag-link-expires"
                  type="date"
                  required
                  [min]="today()"
                  [max]="latest()"
                  aria-describedby="snag-link-expires-hint"
                  [value]="expiresOn()"
                  (input)="expiresOn.set($any($event.target).value)"
                />
                <p id="snag-link-expires-hint" class="muted small">
                  {{ i18n.t('links.expiresHint', { days: maxDays }) }}
                </p>
              </div>
            </div>
            <button type="submit" class="btn btn-secondary" [disabled]="busy() || !canCreate()">
              {{ i18n.t('links.create') }}
            </button>
          </form>
        }
      }
    </section>
  `,
})
export class SnagLinks {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(SnagLinkApi);

  readonly siteId = input.required<string>();
  /** New links only on an active site; the server refuses others anyway. */
  readonly siteActive = input(true);

  protected readonly labelMax = LABEL_MAX;
  protected readonly maxDays = MAX_LINK_DAYS;
  protected readonly links = signal<readonly SnagLink[]>([]);
  protected readonly employers = signal<readonly SnagLinkEmployer[]>([]);
  protected readonly loaded = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly copied = signal(false);
  /** The link just made, with its URL: shown once, never stored. */
  protected readonly created = signal<{ label: string; url: string } | null>(null);

  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly latest = computed(() => shiftDays(this.today(), MAX_LINK_DAYS));
  protected readonly employerId = signal('');
  protected readonly label = signal('');
  protected readonly expiresOn = signal('');
  /** A convenience check; the server decides. */
  protected readonly canCreate = computed(() => {
    const label = this.label().trim();
    const expiresOn = this.expiresOn();
    return (
      this.employerId() !== '' &&
      label !== '' &&
      label.length <= LABEL_MAX &&
      expiresOn >= this.today() &&
      expiresOn <= this.latest()
    );
  });
  /** Kept until the link is made, so a retry after a lost answer is the same request. */
  private createId = crypto.randomUUID();

  constructor() {
    effect(() => {
      const siteId = this.siteId();
      untracked(() => {
        this.created.set(null);
        this.expiresOn.set(shiftDays(this.today(), DEFAULT_LINK_DAYS));
        void this.run(() => this.load(siteId));
      });
    });
  }

  private async load(siteId: string = this.siteId()): Promise<void> {
    const data = await this.api.siteLinks(siteId);
    this.links.set(data.links);
    this.employers.set(data.employers);
    if (data.employers.length === 1) this.employerId.set(data.employers[0]?.id ?? '');
    this.loaded.set(true);
  }

  protected option(employer: SnagLinkEmployer): string {
    return this.i18n.t('snagLinks.employerOption', {
      name: employer.displayName,
      count: employer.snagCount,
    });
  }

  protected stateKey(link: SnagLink): MessageKey {
    return `links.state.${link.state}`;
  }

  protected async create(event: Event): Promise<void> {
    event.preventDefault();
    if (!this.canCreate()) return;
    const label = this.label().trim();
    await this.run(async () => {
      const result = await this.api.create(this.siteId(), {
        id: this.createId,
        employerId: this.employerId(),
        label,
        expiresOn: this.expiresOn(),
      });
      this.createId = crypto.randomUUID();
      this.copied.set(false);
      // A replayed request returns no token: the link exists, but its URL cannot be shown again.
      this.created.set(
        result.token === null
          ? null
          : { label, url: `${window.location.origin}/customer/snags#token=${result.token}` },
      );
      this.label.set('');
      this.expiresOn.set(shiftDays(this.today(), DEFAULT_LINK_DAYS));
      await this.load();
    });
  }

  protected async revoke(link: SnagLink): Promise<void> {
    if (!window.confirm(this.i18n.t('links.confirmRevoke', { label: link.label }))) return;
    await this.run(async () => {
      const revoked = await this.api.revoke(link.id);
      this.links.update((list) => list.map((item) => (item.id === revoked.id ? revoked : item)));
    });
  }

  protected async copy(url: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(url);
      this.copied.set(true);
    } catch {
      // Clipboard can be blocked; the read-only field remains selectable.
    }
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await action();
    } catch (error: unknown) {
      this.error.set(this.i18n.t(errorKey(error)));
      if (error instanceof ApiError && (error.status === 409 || error.status === 404))
        await this.load().catch(() => undefined);
    } finally {
      this.busy.set(false);
    }
  }
}

function errorKey(error: unknown): MessageKey {
  if (!(error instanceof ApiError)) return 'error.generic';
  if (error.status === 404) return 'links.gone';
  if (error.reason === 'site-archived') return 'snags.error.site-archived';
  if (error.reason !== null && KNOWN_REASONS.has(error.reason))
    return `snagLinks.error.${error.reason}` as MessageKey;
  return error.messageKey();
}
