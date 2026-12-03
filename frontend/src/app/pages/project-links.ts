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
import { CustomerApi } from '../api/customers';
import type { ProjectLink } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { localToday, shiftDays } from '../shared/today';

/** A new link expires this many days ahead unless the administrator chooses otherwise. */
export const DEFAULT_LINK_DAYS = 30;
/** The server refuses an expiry further ahead than this. */
export const MAX_LINK_DAYS = 90;
const LABEL_MAX = 80;

/**
 * Read-only project links (BC18 slice 2, ADR 0029), for administrators in the Customer visits
 * section: list, make and revoke links that show the confirmed visits to anyone who has one.
 * The link's token is shown once, inside the URL's fragment, and never stored by the app.
 */
@Component({
  selector: 'flie-project-links',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .links {
      display: grid;
      gap: 0.75rem;
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px solid var(--border);
    }

    .links h3,
    .links p {
      margin: 0;
      overflow-wrap: anywhere;
    }
  `,
  template: `
    <div class="links" role="group" aria-labelledby="links-heading">
      <h3 id="links-heading">{{ i18n.t('links.title') }}</h3>
      <p class="muted small">{{ i18n.t('links.intro') }}</p>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }

      @if (created(); as created) {
        <div class="link-box" role="status">
          <p>{{ i18n.t('links.ready') }}</p>
          <div class="form-row">
            <input
              class="grow mono"
              readonly
              [value]="created.url"
              [attr.aria-label]="i18n.t('links.url', { label: created.label })"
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

      @if (projectActive()) {
        <form class="form" (submit)="create($event)" [attr.aria-label]="i18n.t('links.create')">
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="link-label">{{ i18n.t('links.label') }}</label>
              <input
                id="link-label"
                type="text"
                required
                [attr.maxlength]="labelMax"
                aria-describedby="link-label-hint"
                [value]="label()"
                (input)="label.set($any($event.target).value)"
              />
              <p id="link-label-hint" class="muted small">{{ i18n.t('links.labelHint') }}</p>
            </div>
            <div class="field">
              <label class="field-label" for="link-expires">{{ i18n.t('links.expiresOn') }}</label>
              <input
                id="link-expires"
                type="date"
                required
                [min]="today()"
                [max]="latest()"
                aria-describedby="link-expires-hint"
                [value]="expiresOn()"
                (input)="expiresOn.set($any($event.target).value)"
              />
              <p id="link-expires-hint" class="muted small">
                {{ i18n.t('links.expiresHint', { days: maxDays }) }}
              </p>
            </div>
          </div>
          <button type="submit" class="btn btn-secondary" [disabled]="busy() || !canCreate()">
            {{ i18n.t('links.create') }}
          </button>
        </form>
      }
    </div>
  `,
})
export class ProjectLinks {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(CustomerApi);

  readonly projectId = input.required<string>();
  /** New links only for an active project; the server refuses others anyway. */
  readonly projectActive = input(true);

  protected readonly labelMax = LABEL_MAX;
  protected readonly maxDays = MAX_LINK_DAYS;
  protected readonly links = signal<ProjectLink[]>([]);
  protected readonly loaded = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly copied = signal(false);
  /** The link just made, with its URL: shown once, never stored. */
  protected readonly created = signal<{ label: string; url: string } | null>(null);

  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly latest = computed(() => shiftDays(this.today(), MAX_LINK_DAYS));
  protected readonly label = signal('');
  protected readonly expiresOn = signal('');
  /** A convenience check; the server decides. */
  protected readonly canCreate = computed(() => {
    const label = this.label().trim();
    const expiresOn = this.expiresOn();
    return (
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
      const projectId = this.projectId();
      untracked(() => {
        this.created.set(null);
        this.expiresOn.set(shiftDays(this.today(), DEFAULT_LINK_DAYS));
        void this.run(() => this.load(projectId));
      });
    });
  }

  private async load(projectId: string = this.projectId()): Promise<void> {
    this.links.set(await this.api.projectLinks(projectId));
    this.loaded.set(true);
  }

  protected stateKey(link: ProjectLink): MessageKey {
    return `links.state.${link.state}`;
  }

  protected async create(event: Event): Promise<void> {
    event.preventDefault();
    if (!this.canCreate()) return;
    const label = this.label().trim();
    await this.run(async () => {
      const result = await this.api.createProjectLink(this.projectId(), {
        id: this.createId,
        label,
        expiresOn: this.expiresOn(),
      });
      this.createId = crypto.randomUUID();
      this.copied.set(false);
      // A replayed request returns no token: the link exists, but its URL cannot be shown again.
      this.created.set(
        result.token === null
          ? null
          : { label, url: `${window.location.origin}/customer/link#token=${result.token}` },
      );
      this.label.set('');
      this.expiresOn.set(shiftDays(this.today(), DEFAULT_LINK_DAYS));
      await this.load();
    });
  }

  protected async revoke(link: ProjectLink): Promise<void> {
    if (!window.confirm(this.i18n.t('links.confirmRevoke', { label: link.label }))) return;
    await this.run(async () => {
      const revoked = await this.api.revokeProjectLink(link.id);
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
      this.error.set(
        this.i18n.t(
          error instanceof ApiError
            ? error.status === 404
              ? 'links.gone'
              : error.messageKey()
            : 'error.generic',
        ),
      );
      if (error instanceof ApiError && (error.status === 409 || error.status === 404))
        await this.load().catch(() => undefined);
    } finally {
      this.busy.set(false);
    }
  }
}
