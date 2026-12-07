import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { DossierKind } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { afterPaint } from '../shared/focus';
import { localToday, shiftDays } from '../shared/today';
import { lacksText } from './safety-text';
import { permitName } from './site-permits';
import { loadReadyCheck } from './ready-check-load';
import {
  A1_POSTING_MONTHS,
  readyCounts,
  type AbroadMonths,
  type ReadyCheck,
  type ReadyItem,
} from './ready-check-rules';

/**
 * The ready-to-start check (BC11, ADR 0032): for today or tomorrow, each planned worker and site
 * that is not ready, with the next action, and who is. On the Plan page for administrators, who
 * check the draft for every site; on the Obligations page for supervisors, who check the
 * published plan for the sites they supervise (amendment of 3 December 2026). The server decides
 * the scope. Read only when opened, and again on each day switch, so a reference recorded
 * meanwhile clears its item. The Overview links here with `#ready` (tomorrow) or `#ready-today`,
 * which opens it on that day. It checks what is recorded in Flie, never with a government service.
 */
@Component({
  selector: 'flie-ready-check',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    summary h2 {
      display: inline;
      font-size: inherit;
    }
    .days {
      display: flex;
      gap: 0.5rem;
      margin: 0.5rem 0;
    }
    .notes {
      padding-inline-start: 1.25rem;
      margin: 0.5rem 0;
    }
    .items {
      list-style: none;
      padding: 0;
      margin: 0.5rem 0;
      display: grid;
      gap: 0.5rem;
    }
  `,
  template: `
    <section class="card" id="ready" aria-labelledby="ready-heading">
      <details [open]="startOpen" (toggle)="opened($event)">
        <summary>
          <h2 id="ready-heading">{{ i18n.t('ready.title') }}</h2>
        </summary>
        <p class="small muted">{{ i18n.t('ready.hint') }}</p>
        <div class="days" role="group" [attr.aria-label]="i18n.t('ready.day')">
          <button
            type="button"
            class="btn btn-secondary"
            [attr.aria-pressed]="!tomorrow()"
            (click)="show(false)"
          >
            {{ i18n.t('ready.today') }}
          </button>
          <button
            type="button"
            class="btn btn-secondary"
            [attr.aria-pressed]="tomorrow()"
            (click)="show(true)"
          >
            {{ i18n.t('ready.tomorrow') }}
          </button>
        </div>
        @if (error(); as error) {
          <p class="notice notice-error small" role="alert">{{ error }}</p>
        }
        @if (check(); as check) {
          <div role="status">
            <p class="small">
              {{
                i18n.t('ready.summary', {
                  date: i18n.formatLocalDate(check.date),
                  gaps: gaps(),
                  unknowns: unknowns(),
                })
              }}
            </p>
            @if (published()) {
              <p class="small">{{ i18n.t('ready.published') }}</p>
            } @else if (unpublished()) {
              <p class="small">{{ i18n.t('ready.unpublished') }}</p>
            }
          </div>
          @if (check.items.length === 0 && check.readyWorkers.length === 0) {
            <p class="small muted">{{ i18n.t('ready.nothingPlanned') }}</p>
          }
          <ul class="items">
            @for (
              item of check.items;
              track item.subject +
                item.id +
                item.code +
                (item.reason ?? '') +
                (item.label ?? '') +
                (item.site ?? '') +
                (item.permitKind ?? '') +
                (item.country ?? '')
            ) {
              <li class="small">
                <span
                  class="badge"
                  [attr.data-status]="item.kind === 'gap' ? 'expired' : 'pending'"
                  >{{
                    i18n.t(item.kind === 'gap' ? 'ready.gap' : 'ready.unknown')
                  }}</span>&ngsp;<strong>{{ item.name }}</strong
                >: {{ text(item) }}
                @if (item.subject === 'site' || !published()) {
                  <a [routerLink]="link(item)">{{ i18n.t(linkKey(item)) }}</a>
                }
              </li>
            }
          </ul>
          @if (limosa(); as limosa) {
            <p class="small">{{ i18n.t('ready.limosa.notes') }}</p>
            <ul class="small notes">
              @if (limosa.otherEmployer) {
                <li>{{ i18n.t('ready.limosa.employee') }}</li>
                <li>{{ i18n.t('ready.limosa.selfEmployed') }}</li>
              }
              <li>{{ i18n.t('ready.limosa.exemptions') }}</li>
            </ul>
          }
          @if (check.abroadSites?.length) {
            <p class="small">
              {{ i18n.t('ready.abroad', { names: (check.abroadSites ?? []).join(', ') }) }}
            </p>
          }
          @if (check.abroadMonths?.length) {
            <p class="small">
              <strong>{{ i18n.t('ready.months.title') }}</strong>
            </p>
            <ul class="small notes">
              @for (entry of check.abroadMonths; track entry.workerId + entry.country) {
                <li>{{ monthsText(entry) }}</li>
              }
            </ul>
            <p class="small">{{ limitText() }}</p>
            <p class="small muted">{{ i18n.t('ready.months.how') }}</p>
          }
          @if (check.readyWorkers.length > 0) {
            <p class="small">
              {{ i18n.t('ready.readyWorkers', { names: check.readyWorkers.join(', ') }) }}
            </p>
          }
          @if (check.readySites.length > 0) {
            <p class="small">
              {{ i18n.t('ready.readySites', { names: check.readySites.join(', ') }) }}
            </p>
          }
          @if (published() && askOffice()) {
            <p class="small">{{ i18n.t('ready.askOffice') }}</p>
          }
          <p class="small muted">{{ i18n.t('ready.noClaim') }}</p>
        }
      </details>
    </section>
  `,
})
export class ReadyCheckSection {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly fragment = inject(ActivatedRoute).snapshot.fragment;
  /** Opened from the Overview's link, on the day it named. */
  protected readonly startOpen = this.fragment === 'ready' || this.fragment === 'ready-today';

  protected readonly tomorrow = signal(this.fragment !== 'ready-today');
  protected readonly check = signal<ReadyCheck | null>(null);
  protected readonly unpublished = signal(false);
  /** A supervisor's check reads the published plan; workers' gaps are then the office's to fill. */
  protected readonly published = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly gaps = computed(() => {
    const check = this.check();
    return check === null ? 0 : readyCounts(check).gaps;
  });
  protected readonly unknowns = computed(() => {
    const check = this.check();
    return check === null ? 0 : readyCounts(check).unknowns;
  });
  /**
   * The notes said once under the list where a posted worker has no current Limosa reference
   * (ADR 0032 amendment of 5 December 2026): on another employer's worker, the subcontracting
   * chain and the self-employed; on any, the narrow exemptions.
   */
  protected readonly limosa = computed(() => {
    const items = this.check()?.items.filter((item) => item.code === 'limosa-missing') ?? [];
    return items.length === 0
      ? null
      : { otherEmployer: items.some((item) => item.ownCompany !== true) };
  });
  protected readonly askOffice = computed(
    () => this.check()?.items.some((item) => item.subject === 'worker') ?? false,
  );
  private open = false;

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    if (this.startOpen)
      afterPaint(() => {
        // Not every test document can scroll.
        if ('scrollIntoView' in host) host.scrollIntoView({ block: 'start' });
      });
  }

  protected opened(event: Event): void {
    this.open = (event.target as HTMLDetailsElement).open;
    if (this.open) void this.load();
  }

  protected show(tomorrow: boolean): void {
    this.tomorrow.set(tomorrow);
    void this.load();
  }

  async load(): Promise<void> {
    const today = localToday(this.company.timeZone());
    const date = this.tomorrow() ? shiftDays(today, 1) : today;
    try {
      const loaded = await loadReadyCheck(this.api, date);
      this.check.set(loaded.check);
      this.unpublished.set(loaded.unpublished);
      this.published.set(loaded.plan === 'published');
      this.error.set(null);
    } catch (error: unknown) {
      this.check.set(null);
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  protected text(item: ReadyItem): string {
    switch (item.code) {
      case 'posted-without':
        return this.i18n.t('ready.code.posted-without', { kinds: this.kindList(item.kinds ?? []) });
      case 'limosa-missing':
        // ADR 0032 update of 6 December 2026: on today's check, work may already have started, so
        // the company's own report is due without delay; the company as employer checks first.
        if (item.ownCompany === true) return this.i18n.t('ready.code.limosa-own');
        return this.tomorrow()
          ? this.i18n.t('ready.code.limosa-missing')
          : `${this.i18n.t('ready.code.limosa-missing')} ${this.i18n.t('ready.limosa.today')}`;
      case 'a1-abroad':
        return this.i18n.t('ready.code.a1-abroad', { country: this.countryName(item.country) });
      case 'qualification-ended':
        return this.i18n.t('ready.code.qualification-ended', {
          label: item.label ?? '',
          date: item.endedOn === undefined ? '' : this.i18n.formatLocalDate(item.endedOn),
        });
      case 'safety-missing':
        return this.i18n.t('ready.code.safety-missing', {
          site: item.site ?? '',
          lacks: lacksText(this.i18n, item.lacks ?? []),
        });
      case 'obligation-unknown': {
        const reason = this.i18n.t(`compliance.reason.${item.reason ?? 'other'}` as MessageKey);
        return item.action === null || item.action === undefined
          ? reason
          : `${reason} ${this.i18n.t('ready.next', {
              action: this.i18n.t(`compliance.action.${item.action}` as MessageKey),
            })}`;
      }
      case 'permit-ended':
        return this.i18n.t('ready.code.permit-ended', {
          name: permitName(this.i18n, {
            kind: item.permitKind ?? 'other',
            label: item.label === '' ? null : (item.label ?? null),
          }),
          date: item.endedOn === undefined ? '' : this.i18n.formatLocalDate(item.endedOn),
        });
      case 'coordinator-missing':
        return `${this.i18n.t('ready.code.coordinator-missing')} ${this.i18n.t(
          `coordination.appointer.${item.appointer ?? 'unknown'}` as MessageKey,
        )}`;
      default:
        return this.i18n.t(`ready.code.${item.code}` as MessageKey);
    }
  }

  /** BC28, ADR 0048 amendment: one line per own worker and country planned abroad that day. */
  protected monthsText(entry: AbroadMonths): string {
    return this.i18n.t('ready.months.line', {
      name: entry.name,
      country: this.countryName(entry.country),
      from: new Intl.DateTimeFormat(this.i18n.locale(), {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(`${entry.from}T00:00:00Z`)),
      count: entry.months.length,
      ahead: entry.ahead,
    });
  }

  /** The 24 months of art. 12 only where its text is saved; otherwise the limit is unknown. */
  protected limitText(): string {
    return A1_POSTING_MONTHS === null
      ? this.i18n.t('ready.months.unknown')
      : this.i18n.t('ready.months.limit', { months: A1_POSTING_MONTHS });
  }

  private countryName(country: string | undefined): string {
    return (
      new Intl.DisplayNames([this.i18n.locale()], { type: 'region' }).of(country ?? 'BE') ?? ''
    );
  }

  protected link(item: ReadyItem): string {
    if (item.subject === 'site') return `/sites/${item.id}`;
    return item.code === 'no-engagement' ? '/workers' : '/dossier';
  }

  protected linkKey(item: ReadyItem): MessageKey {
    if (item.subject === 'site') return 'ready.openSite';
    return item.code === 'no-engagement' ? 'ready.openWorkers' : 'ready.openDossier';
  }

  private kindList(kinds: readonly DossierKind[]): string {
    return new Intl.ListFormat(this.i18n.locale(), { type: 'disjunction' }).format(
      kinds.map((kind) => this.i18n.t(`dossier.kind.${kind}` as MessageKey)),
    );
  }
}
