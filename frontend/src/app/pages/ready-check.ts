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
import { mentorFor, type Apprentice } from './apprentice-rules';
import { loadReadyCheck, type LoadedReadyCheck } from './ready-check-load';
import {
  A1_POSTING_MONTHS,
  isNewcomer,
  readyCounts,
  type AbroadMonths,
  type PossibleReplacement,
  type ReadyCheck,
  type ReadyItem,
  type ReadyWelcome,
} from './ready-check-rules';
import { ReadyWelcomeEntry } from './ready-welcome';
import { FlexiDay } from './flexi-day';
import { StartNotices } from './start-notices';
import type { ComingStart } from './start-notices-rules';

/**
 * The social security portal's page where an employer requests an A1 (BC28), read on 23 December
 * 2026. The page exists in Dutch and French, not in English.
 */
export const a1RequestService = (locale: string): string =>
  `https://www.socialsecurity.be/site_${locale.startsWith('fr') ? 'fr' : 'nl'}/employer/applics/gotot/index.htm`;

/** Items about a newcomer's welcome (BC44): answered in the welcome list below, not elsewhere. */
const WELCOME_CODES: ReadonlySet<string> = new Set([
  'welcome-missing',
  'sheet-unknown',
  'health-surveillance-unknown',
]);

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
  imports: [FlexiDay, RouterLink, ReadyWelcomeEntry, StartNotices],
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
    .welcome {
      display: grid;
      gap: 0.75rem;
      margin: 0.75rem 0;
    }
    .welcome h3 {
      font-size: inherit;
      margin: 0;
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
                (item.country ?? '') +
                (item.quotationId ?? '')
            ) {
              <li class="small">
                <span
                  class="badge"
                  [attr.data-status]="item.kind === 'gap' ? 'expired' : 'pending'"
                  >{{
                    i18n.t(item.kind === 'gap' ? 'ready.gap' : 'ready.unknown')
                  }}</span>&ngsp;<strong>{{ item.name }}</strong
                >: {{ text(item) }}
                @if ((item.subject !== 'worker' || !published()) && !welcomeCode(item)) {
                  <a [routerLink]="link(item)">{{ i18n.t(linkKey(item)) }}</a>
                }
              </li>
            }
          </ul>
          @if (apprenticeNotes().length > 0) {
            <h3>{{ i18n.t('apprentices.title') }}</h3>
            <ul class="small notes" data-apprentice-notes>
              @for (note of apprenticeNotes(); track note.key) {
                <li [attr.data-note]="note.kind">{{ note.text }}</li>
              }
            </ul>
            <p class="small muted">{{ i18n.t('apprentices.siteNote') }}</p>
          }
          @if (flexiJobs()) {
            <flie-flexi-day [date]="check.date" />
          }
          <flie-start-notices [starts]="starts()" (changed)="load()" />
          @if (newcomers().length > 0) {
            <section class="welcome" aria-labelledby="welcome-heading">
              <h3 id="welcome-heading">{{ i18n.t('welcome.title') }}</h3>
              <p class="small muted">{{ i18n.t('welcome.hint') }}</p>
              @for (entry of newcomers(); track entry.engagementId) {
                <flie-ready-welcome
                  [entry]="entry"
                  [name]="nameOf(entry.workerId)"
                  [planned]="planned()"
                  [mentor]="mentorOf(entry.workerId)"
                  (changed)="load()"
                />
              }
            </section>
          }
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
            <ul class="small notes">
              <li>{{ i18n.t('ready.abroad.host') }}</li>
              <li>{{ i18n.t('ready.abroad.document') }}</li>
            </ul>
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
            @if (check.replacements?.length) {
              <p class="small">
                <strong>{{ i18n.t('ready.replace.title') }}</strong>
              </p>
              <ul class="small notes">
                @for (entry of check.replacements; track entry.workerId + entry.site) {
                  <li>{{ replacementText(entry) }}</li>
                }
              </ul>
              <p class="small">{{ i18n.t('ready.replace.rule') }}</p>
            }
            <p class="small">
              {{ i18n.t('ready.a1.request') }}
              <a [href]="a1Service()" rel="noopener noreferrer" target="_blank">{{
                i18n.t('ready.a1.link')
              }}</a>
            </p>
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
  protected readonly starts = signal<readonly ComingStart[]>([]);
  /** A supervisor's check reads the published plan; workers' gaps are then the office's to fill. */
  protected readonly published = signal(false);
  /** Whether the company keeps flexi-jobs, for an administrator (BC89, ADR 0154). */
  protected readonly flexiJobs = signal(false);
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
    () =>
      this.check()?.items.some((item) => item.subject === 'worker' && !this.welcomeCode(item)) ??
      false,
  );
  /** The planned workers' engagements with their welcome, and who is planned (BC44, ADR 0065). */
  private readonly welcome = signal<readonly ReadyWelcome[]>([]);
  protected readonly planned = signal<readonly { readonly id: string; readonly name: string }[]>(
    [],
  );
  /** Newcomers planned that day, whose welcome is recorded or not. */
  protected readonly newcomers = computed(() => {
    const check = this.check();
    return check === null ? [] : this.welcome().filter((entry) => isNewcomer(entry, check.date));
  });
  /** The office's list of apprentices, for the mentor (BC75, ADR 0180); never read by others. */
  private readonly apprentices = signal<readonly Apprentice[]>([]);
  private readonly notes = signal<LoadedReadyCheck['apprenticeNotes']>([]);
  /** A supervisor's, in words; the office reads its own beside the plan. */
  protected readonly apprenticeNotes = computed(() => {
    const dates = this.i18n.formatLocalDate(this.check()?.date ?? '');
    return this.notes().map(({ workerId, kind }) => ({
      key: `${workerId} ${kind}`,
      kind,
      text: this.i18n.t(`apprentices.note.${kind}`, { name: this.nameOf(workerId), dates }),
    }));
  });
  private open = false;
  /** Counts the reads, so an answer that arrives after a later one's request is dropped. */
  private reads = 0;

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
    const read = ++this.reads;
    const today = localToday(this.company.timeZone());
    const date = this.tomorrow() ? shiftDays(today, 1) : today;
    try {
      const loaded = await loadReadyCheck(this.api, date);
      if (read !== this.reads) return;
      this.check.set(loaded.check);
      this.welcome.set(loaded.welcome);
      this.planned.set(loaded.planned);
      this.unpublished.set(loaded.unpublished);
      this.starts.set(loaded.starts);
      this.flexiJobs.set(loaded.flexiJobs);
      this.notes.set(loaded.apprenticeNotes);
      this.published.set(loaded.plan === 'published');
      this.error.set(null);
      if (loaded.apprentices && this.newcomers().some((entry) => entry.record === null))
        void this.readApprentices();
    } catch (error: unknown) {
      if (read !== this.reads) return;
      this.check.set(null);
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  protected mentorOf(workerId: string): string | null {
    return mentorFor(this.apprentices(), workerId, this.check()?.date ?? '');
  }

  private async readApprentices(): Promise<void> {
    await this.api
      .get<{ records: Apprentice[] }>('/apprentices')
      .then(({ records }) => {
        this.apprentices.set(records);
      })
      .catch(() => undefined);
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
      // BC36, ADR 0202: with the day the renewal was asked for, where the office recorded it.
      case 'work-permit-ended':
        return [
          this.i18n.t('ready.code.work-permit-ended', {
            date: this.i18n.formatLocalDate(item.endedOn ?? ''),
          }),
          ...(item.askedOn === undefined
            ? []
            : [
                this.i18n.t('ready.permit.asked', {
                  date: this.i18n.formatLocalDate(item.askedOn),
                }),
              ]),
        ].join(' ');
      // BC27, ADR 0069: advice with its source, no penalty and no exemption decided.
      case 'ground-plans-missing':
      case 'ground-region-unknown':
      case 'asbestos-open':
      case 'asbestos-doubt':
      case 'asbestos-notice':
      case 'asbestos-notice-short':
      case 'asbestos-notice-moved':
      case 'asbestos-training':
      case 'asbestos-refresher':
        return this.i18n.t(`ready.code.${item.code}`, { site: item.site ?? '' });
      // BC102, ADR 0237: a question for whoever plans; it names nobody and holds nothing.
      case 'risk-supervisor':
        return this.i18n.t('ready.code.risk-supervisor', {
          site: item.site ?? '',
          kind: this.i18n.t(`risk.kind.${item.risk ?? 'demolition'}` as MessageKey),
        });
      case 'dust-instruction':
        return `${
          item.endedOn === undefined
            ? this.i18n.t('ready.dust.never', { site: item.site ?? '' })
            : this.i18n.t('ready.dust.last', {
                site: item.site ?? '',
                day: this.i18n.formatLocalDate(item.endedOn),
              })
        } ${this.i18n.t('dust.young')}`;
      case 'scaffold-inspection':
        return [
          this.i18n.t(`ready.scaffold.${item.reason ?? 'never'}` as MessageKey, {
            site: item.site ?? '',
            day: item.endedOn ? this.i18n.formatLocalDate(item.endedOn) : '',
          }),
          ...(item.nobodyPlanned === true ? [this.i18n.t('ready.scaffold.nobody')] : []),
        ].join(' ');
      // BC27, ADR 0090: what has no day recorded, and the last day to phone where that is open.
      case 'pipeline-steps': {
        const steps = item.steps ?? [];
        const text = this.i18n.t('ready.code.pipeline-steps', {
          site: item.site ?? '',
          date: this.i18n.formatLocalDate(item.plannedOn ?? ''),
          steps: new Intl.ListFormat(this.i18n.locale(), { type: 'conjunction' }).format(
            steps.map((step) => this.i18n.t(`ready.pipeline.${step}`)),
          ),
        });
        const by = steps.includes('confirmation')
          ? ` ${this.i18n.t('ready.pipeline.by', {
              date: this.i18n.formatLocalDate(item.confirmBy ?? ''),
            })}`
          : '';
        return `${text}${by} ${this.i18n.t('ready.pipeline.source')}`;
      }
      // BC61, ADR 0121: a question about the customer's paper, with its source.
      case 'fire-permission-missing':
      case 'fire-permission-ended':
      case 'fire-permission-early':
      case 'fire-employer-unknown':
        return `${this.i18n.t(`ready.code.${item.code}`, {
          site: item.site ?? '',
          date: item.endedOn === undefined ? '' : this.i18n.formatLocalDate(item.endedOn),
        })} ${this.i18n.t('ready.fire.source')}`;
      // BC36, ADR 0031 amendment: advice with its source, only where the company asked for it.
      case 'chain-check':
        return this.i18n.t('ready.code.chain-check', {
          name: item.label ?? '',
          parts: new Intl.ListFormat(this.i18n.locale(), { type: 'conjunction' }).format(
            (item.parts ?? []).map((part) => this.i18n.t(`ready.chain.${part}`)),
          ),
        });
      // BC56, ADR 0122: advice with its source, until the day it was told is recorded.
      case 'operator-before-placing':
      case 'operator-before-service':
      case 'operator-region-unknown':
        return this.i18n.t(`ready.code.${item.code}`, {
          site: item.site ?? '',
          devices: new Intl.ListFormat(this.i18n.locale(), { type: 'conjunction' }).format(
            (item.devices ?? []).map((device) => this.i18n.t(`installed.device.${device}`)),
          ),
        });
      case 'power-unchecked':
      case 'power-check-past':
        return this.i18n.t(`ready.code.${item.code}`, { site: item.name });
      case 'first-aid-open':
        return this.i18n.t('ready.code.first-aid-open', { site: item.name });
      case 'diisocyanate-training':
      case 'diisocyanates-unknown':
        return this.i18n.t(`ready.code.${item.code}`, {
          site: item.site ?? item.name,
          products: item.label ?? '',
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
      case 'early-start':
      case 'early-start-uninformed':
      case 'early-start-never-informed':
        return this.i18n.t(`ready.code.${item.code}`, {
          until: item.endedOn === undefined ? '' : this.i18n.formatLocalDate(item.endedOn),
        });
      case 'coordinator-missing':
        return `${this.i18n.t('ready.code.coordinator-missing')} ${this.i18n.t(
          `coordination.appointer.${item.appointer ?? 'unknown'}` as MessageKey,
        )}`;
      default:
        return this.i18n.t(`ready.code.${item.code}` as MessageKey);
    }
  }

  protected welcomeCode(item: ReadyItem): boolean {
    return WELCOME_CODES.has(item.code);
  }

  protected nameOf(workerId: string): string {
    return this.planned().find((person) => person.id === workerId)?.name ?? '';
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

  /** BC28, ADR 0048 amendment of 23 December 2026: who may replace whom, asked and not decided. */
  protected replacementText(entry: PossibleReplacement): string {
    return this.i18n.t('ready.replace.line', {
      name: entry.name,
      site: entry.site,
      first: this.i18n.formatLocalDate(entry.firstOn),
      earlier: new Intl.ListFormat(this.i18n.locale(), { type: 'conjunction' }).format(
        entry.earlier,
      ),
      last: this.i18n.formatLocalDate(entry.lastOn),
    });
  }

  protected a1Service(): string {
    return a1RequestService(this.i18n.locale());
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
    if (item.subject === 'order' && item.code.startsWith('asbestos-'))
      return `/work-orders/${item.id}/asbestos`;
    if (item.risk !== undefined || item.code === 'scaffold-inspection')
      return `/work-orders/${item.id}/risks`;
    if (item.code.startsWith('fire-')) return `/work-orders/${item.id}/fire-permission`;
    if (item.code.startsWith('operator-')) return `/work-orders/${item.id}/installed-devices`;
    if (item.subject === 'order') return `/work-orders/${item.id}/ground-works`;
    // The chain of companies is on the Sites page, under its project.
    if (item.code === 'chain-check') return '/sites';
    if (item.quotationId !== undefined) return `/quotations/${item.quotationId}`;
    if (item.subject === 'site') return `/sites/${item.id}`;
    return item.code === 'no-engagement' ? '/workers' : '/dossier';
  }

  protected linkKey(item: ReadyItem): MessageKey {
    if (item.subject === 'order' && item.code.startsWith('asbestos-')) return 'ready.openAsbestos';
    if (item.risk !== undefined || item.code === 'scaffold-inspection') return 'ready.openRisks';
    if (item.code.startsWith('fire-')) return 'ready.openFire';
    if (item.code.startsWith('operator-')) return 'ready.openDevices';
    if (item.subject === 'order') return 'ready.openGroundWorks';
    if (item.code === 'chain-check') return 'ready.openChain';
    if (item.quotationId !== undefined) return 'early.open';
    if (item.subject === 'site') return 'ready.openSite';
    return item.code === 'no-engagement' ? 'ready.openWorkers' : 'ready.openDossier';
  }

  private kindList(kinds: readonly DossierKind[]): string {
    return new Intl.ListFormat(this.i18n.locale(), { type: 'disjunction' }).format(
      kinds.map((kind) => this.i18n.t(`dossier.kind.${kind}` as MessageKey)),
    );
  }
}
