import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CheckinatworkRoute } from './checkinatwork-route';
import type { CompanyChoices } from './company-choices';
import { Api, ApiError } from '../api/api';
import type {
  Applicability,
  OfficialDay,
  OfficialSubmission,
  SubmissionState,
  Worker,
  Worksite,
} from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';

/** Refusals the server explains; its checks are the ones that count. */
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'date-not-allowed': 'officialDay.dateNotAllowed',
  'official-not-planned': 'official.notPlanned',
  'official-provider-not-enabled': 'official.notEnabled',
};

const STATE_KEYS: Readonly<Record<SubmissionState, MessageKey>> = {
  prepared: 'official.state.prepared',
  dispatching: 'official.state.dispatching',
  received: 'official.state.received',
  rejected: 'official.state.rejected',
  'outcome-unknown': 'official.state.outcome-unknown',
};

/** Unknown outcomes first: they need a person. */
const URGENCY: Readonly<Record<SubmissionState, number>> = {
  'outcome-unknown': 0,
  dispatching: 1,
  prepared: 2,
  rejected: 3,
  received: 4,
};

interface PresenceRequest {
  readonly id: string;
  readonly workerId: string;
  readonly worksiteId: string;
  readonly action: 'presence';
  readonly occurredAt: string;
}

/**
 * One day's official attendance for administrators (BE2, ADR 0017): what applies at each
 * declared site, a CIAW daily presence for the planned crew where CIAW applies, every
 * submission in words, and unknown outcomes to check with the service. Only the local mock
 * provider exists; it sends nothing to the government.
 */
@Component({
  selector: 'flie-official-attendance',
  imports: [CheckinatworkRoute, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('officialDay.title') }}</h1>
        <p class="muted">{{ i18n.t('officialDay.intro') }}</p>
        <p>
          <a routerLink="/official-identifiers">{{ i18n.t('officialIds.title') }}</a>
        </p>
        @if (agencyAttendance(); as choice) {
          <p class="small" data-agency-advice>
            {{
              i18n.t(
                choice === 'flie' ? 'choices.agencyAdvice.flie' : 'choices.agencyAdvice.rsz-service'
              )
            }}
            <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
          </p>
        }
      </header>

      <section class="card" aria-labelledby="official-day-heading">
        <h2 id="official-day-heading">{{ i18n.t('officialDay.dayTitle') }}</h2>
        <div class="field">
          <label class="field-label" for="official-day-date">{{
            i18n.t('officialDay.date')
          }}</label>
          <input
            id="official-day-date"
            type="date"
            [value]="date()"
            (change)="choose($any($event.target).value)"
          />
        </div>
        @if (day(); as day) {
          <p class="notice">
            {{ anyEnabled() ? i18n.t('officialDay.mock') : i18n.t('declarations.notEnabled') }}
          </p>
          @for (site of day.sites; track site.worksiteId) {
            <div class="site-today official-site">
              <p class="site-name">
                <a [routerLink]="['/sites', site.worksiteId]">{{ siteLabel(site.worksiteId) }}</a>
              </p>
              <p class="small">{{ decision(site.decision) }}</p>
              @if (ciawByHand(site)) {
                <flie-checkinatwork-route />
              }
              @if (presenceOpen(site)) {
                <ul class="rows">
                  @for (workerId of site.workerIds; track workerId) {
                    <li class="row">
                      <div class="row-main">
                        <span class="row-title">{{ workerName(workerId) }}</span>
                        @if (presenceOf(workerId, site.worksiteId); as done) {
                          <span class="row-meta" [attr.data-state]="done.state">{{
                            stateText(done)
                          }}</span>
                        }
                      </div>
                      @if (presenceOf(workerId, site.worksiteId) === undefined) {
                        <div class="row-actions">
                          <button
                            type="button"
                            class="btn btn-secondary"
                            [disabled]="busy()"
                            [attr.aria-label]="
                              i18n.t('officialDay.registerFor', { name: workerName(workerId) })
                            "
                            (click)="registerPresence(workerId, site.worksiteId)"
                          >
                            {{ i18n.t('officialDay.register') }}
                          </button>
                        </div>
                      }
                    </li>
                  } @empty {
                    <li class="muted">{{ i18n.t('officialDay.nobodyPlanned') }}</li>
                  }
                </ul>
              }
            </div>
          } @empty {
            <p class="muted">{{ i18n.t('officialDay.noDeclarations') }}</p>
          }
        }
        @if (message(); as message) {
          <p class="notice" [class.notice-error]="message.error" role="status">
            {{ message.text }}
          </p>
        }
        @if (pending() !== null) {
          <button type="button" class="btn btn-primary" [disabled]="busy()" (click)="retry()">
            {{ i18n.t('official.retry') }}
          </button>
        }
      </section>

      @if (unsettled().length > 0) {
        <section class="card" aria-labelledby="official-unsettled-heading">
          <h2 id="official-unsettled-heading">{{ i18n.t('officialDay.unsettledTitle') }}</h2>
          <p class="muted small">{{ i18n.t('officialDay.unsettledHint') }}</p>
          <ul class="rows official-unsettled">
            @for (submission of unsettled(); track submission.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">{{ describe(submission) }}</span>
                  <span class="row-meta" [attr.data-state]="submission.state">{{
                    stateText(submission)
                  }}</span>
                </div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="
                      i18n.t('officialDay.checkOne', { what: describe(submission) })
                    "
                    (click)="reconcile(submission)"
                  >
                    {{ i18n.t('officialDay.check') }}
                  </button>
                </div>
              </li>
            }
          </ul>
        </section>
      }

      <section class="card" aria-labelledby="official-submissions-heading">
        <h2 id="official-submissions-heading">{{ i18n.t('officialDay.submissionsTitle') }}</h2>
        <ul class="rows official-submissions">
          @for (submission of submissions(); track submission.id) {
            <li class="row">
              <div class="row-main">
                <span class="row-title">{{ describe(submission) }}</span>
                <span class="row-meta" [attr.data-state]="submission.state">{{
                  stateText(submission)
                }}</span>
              </div>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('officialDay.noSubmissions') }}</li>
          }
        </ul>
      </section>
    </div>
  `,
})
export class OfficialAttendance implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);

  protected readonly date = signal('');
  protected readonly day = signal<OfficialDay | null>(null);
  private readonly workers = signal<readonly Worker[]>([]);
  private readonly sites = signal<readonly Worksite[]>([]);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** A presence whose answer never arrived; sent again unchanged, so it cannot register twice. */
  protected readonly pending = signal<PresenceRequest | null>(null);

  protected readonly anyEnabled = computed(
    () => this.day()?.sites.some((site) => site.providerEnabled) ?? false,
  );
  protected readonly submissions = computed(() => this.sorted(this.day()?.submissions ?? []));
  protected readonly unsettled = computed(() => this.sorted(this.day()?.unsettled ?? []));
  private readonly workerNames = computed(
    () => new Map(this.workers().map((worker) => [worker.id, worker.displayName])),
  );
  private readonly siteLabels = computed(
    () => new Map(this.sites().map((site) => [site.id, site.label])),
  );

  /** The company's choice for agency and posted workers (ADR 0045); advice only. */
  protected readonly agencyAttendance = signal<CompanyChoices['agencyAttendance'] | null>(null);

  ngOnInit(): void {
    void this.start();
    void this.api
      .get<CompanyChoices>('/company-choices')
      .then((choices) => {
        this.agencyAttendance.set(choices.agencyAttendance);
      })
      .catch(() => undefined);
  }

  private async start(): Promise<void> {
    await this.run(async () => {
      const [workers, sites] = await Promise.all([
        this.api.get<{ workers: Worker[] }>('/workers'),
        this.api.get<{ worksites: Worksite[] }>('/worksites'),
      ]);
      this.workers.set(workers.workers);
      this.sites.set(sites.worksites);
      await this.load();
    });
  }

  private async load(): Promise<void> {
    const query = this.date() === '' ? '' : `?date=${this.date()}`;
    const day = await this.api.get<OfficialDay>(`/official-attendance${query}`);
    this.day.set(day);
    this.date.set(day.date);
  }

  protected async choose(value: string): Promise<void> {
    if (value === '') return;
    this.date.set(value);
    this.pending.set(null);
    await this.run(() => this.load());
  }

  private sorted(list: readonly OfficialSubmission[]): OfficialSubmission[] {
    return [...list].sort(
      (a, b) => URGENCY[a.state] - URGENCY[b.state] || b.occurredAt.localeCompare(a.occurredAt),
    );
  }

  protected workerName(id: string): string {
    return this.workerNames().get(id) ?? '—';
  }

  protected siteLabel(id: string): string {
    return this.siteLabels().get(id) ?? '—';
  }

  protected decision(decision: Applicability): string {
    if (decision.kind === 'provider')
      return this.i18n.t(
        decision.provider === 'ciao' ? 'declarations.provider.ciao' : 'declarations.provider.ciaw',
      );
    const reason = this.i18n.t(`declarations.reason.${decision.reason}` as MessageKey);
    return this.i18n.t(
      decision.kind === 'none' ? 'declarations.decisionNone' : 'declarations.decisionReview',
      { reason },
    );
  }

  /** CIAW presence is offered for today only (no anticipatory registration); the server checks it again. */
  protected presenceOpen(site: OfficialDay['sites'][number]): boolean {
    const day = this.day();
    if (day === null) return false;
    return (
      site.decision.kind === 'provider' &&
      site.decision.provider === 'ciaw' &&
      site.providerEnabled &&
      day.date === day.today
    );
  }

  /** CIAW applies and no provider is enabled, as in every deployment: the official service (ADR 0020). */
  protected ciawByHand(site: OfficialDay['sites'][number]): boolean {
    return (
      site.decision.kind === 'provider' &&
      site.decision.provider === 'ciaw' &&
      !site.providerEnabled
    );
  }

  /** A presence already submitted for that worker and site, unless it was refused. */
  protected presenceOf(workerId: string, worksiteId: string): OfficialSubmission | undefined {
    return this.day()?.submissions.find(
      (submission) =>
        submission.action === 'presence' &&
        submission.workerId === workerId &&
        submission.worksiteId === worksiteId &&
        submission.state !== 'rejected',
    );
  }

  protected describe(submission: OfficialSubmission): string {
    const action =
      submission.action === 'presence'
        ? this.i18n.t('officialDay.presence')
        : this.i18n.t(submission.action === 'out' ? 'official.departure' : 'official.arrival');
    return this.i18n.t('officialDay.line', {
      name: this.workerName(submission.workerId),
      action,
      site: this.siteLabel(submission.worksiteId),
      date: this.i18n.formatLocalDate(submission.registrationDate),
    });
  }

  protected stateText(submission: OfficialSubmission): string {
    return this.i18n.t(STATE_KEYS[submission.state], {
      reference: submission.receiptReference ?? '',
      codes: submission.problems.join(', '),
    });
  }

  protected async registerPresence(workerId: string, worksiteId: string): Promise<void> {
    const date = this.day()?.date;
    if (date === undefined) return;
    await this.sendPresence({
      id: crypto.randomUUID(),
      workerId,
      worksiteId,
      action: 'presence',
      // Midday UTC falls on the same calendar day in Brussels.
      occurredAt: `${date}T11:00:00.000Z`,
    });
  }

  protected async retry(): Promise<void> {
    const pending = this.pending();
    if (pending !== null) await this.sendPresence(pending);
  }

  private async sendPresence(request: PresenceRequest): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      const submission = await this.api.send<OfficialSubmission>(
        'POST',
        '/official-submissions',
        request,
        { timeoutMs: 20_000 },
      );
      this.pending.set(null);
      this.message.set({
        text: `${this.describe(submission)}: ${this.stateText(submission)}`,
        error: submission.state !== 'received',
      });
      await this.load();
    } catch (error: unknown) {
      const refusal = error instanceof ApiError ? REFUSALS[error.reason ?? ''] : undefined;
      const lost = error instanceof ApiError && (error.status === 0 || error.status >= 500);
      this.pending.set(lost && refusal === undefined ? request : null);
      this.message.set({
        text: this.i18n.t(
          refusal ??
            (lost
              ? 'official.noAnswer'
              : error instanceof ApiError
                ? error.messageKey()
                : 'error.generic'),
        ),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }

  protected async reconcile(submission: OfficialSubmission): Promise<void> {
    await this.run(async () => {
      const checked = await this.api.send<OfficialSubmission>(
        'POST',
        `/official-submissions/${submission.id}/reconcile`,
        {},
      );
      this.message.set({
        text: this.i18n.t(
          checked.state === 'outcome-unknown' ? 'officialDay.stillUnknown' : 'officialDay.settled',
          { state: this.stateText(checked) },
        ),
        error: checked.state !== 'received',
      });
      await this.load();
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    try {
      await action();
    } catch (error: unknown) {
      this.message.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
