import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type {
  DossierAnswer,
  DossierDocument,
  DossierKind,
  Employer,
  Engagement,
  OfficialIdentifiers,
  PostingStatus,
  SafetyAnswer,
  SafetyProfile,
  SafetyQualification,
  Worker,
} from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { DossierDocuments } from './dossier-documents';
import { SafetyQualifications } from './safety-qualifications';
import { formatCompanyNumber } from './chain';
import {
  adviserQuestions,
  dossierEngagement,
  EMPLOYER_KINDS,
  longPosting,
  POSTING_STATUSES,
  reminderCounts,
  WORKER_KINDS,
  type LongPosting,
} from './dossier-rules';
import {
  counterpartyLines,
  counterpartyNamed,
  suggestedProject,
  type CounterpartyLine,
  type WithholdingListing,
} from './withholding-check-rules';

/** Official services a person opens to check or file; Flie fetches nothing from them. */
export const LIMOSA_SERVICE = 'https://www.workinginbelgium.be/en/limosa.html';
export const KBO_SERVICE = 'https://kbopub.economie.fgov.be/';

interface WorkerLine {
  readonly worker: Worker;
  readonly engagement: Engagement;
  /** The engagement starts within 30 days rather than covering today (ADR 0031 amendment). */
  readonly startsLater: boolean;
  readonly documents: readonly DossierDocument[];
  readonly questions: readonly DossierKind[];
  /** The day the Limosa receipt was seen; null when none, or the company's choice is off. */
  readonly limosaSeenOn: string | null;
  /** The days a long posting brings more Belgian terms (BC36); null while not near. */
  readonly long: LongPosting | null;
  /** Safety qualifications (BC8, ADR 0039). */
  readonly safety: readonly SafetyQualification[];
  /** Whether the company marked the worker as a PC 124 blue-collar worker, if it did. */
  readonly profile: SafetyProfile | null;
}

interface EmployerSection {
  readonly employer: Employer;
  /** Its latest withholding check, by its recorded number or its name in a chain. */
  readonly withholding: WithholdingLine | null;
  readonly documents: readonly DossierDocument[];
  readonly onward: readonly string[];
  readonly workers: readonly WorkerLine[];
}

interface WithholdingLine {
  /** The company's number, when recorded; the link fills it in. */
  readonly companyNumber: string | null;
  readonly line: CounterpartyLine | null;
}

/**
 * The subcontractor and posted-worker dossier, recorded by hand by administrators (BC4, ADR
 * 0031): per employer its documents and the workers it engages today or from within 30 days,
 * each with how they are engaged and their documents, and for a subcontractor its latest
 * withholding check with a link to record one (ADR 0031 amendment of 4 December 2026). Flie keeps references and dates, never copies, and says nothing
 * about what is required; no rule reads it.
 */
@Component({
  selector: 'flie-dossier',
  imports: [DossierDocuments, SafetyQualifications, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .worker {
      border-left: 2px solid var(--border);
      padding-left: 0.75rem;
      margin-top: 1rem;
    }
    form {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: end;
    }
    label {
      display: grid;
      gap: 0.25rem;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('dossier.title') }}</h1>
        <p class="muted">{{ i18n.t('dossier.hint') }}</p>
        <p>
          <a routerLink="/withholding-checks">{{ i18n.t('withholding.title') }}</a>
          · <a routerLink="/hazardous-products">{{ i18n.t('products.title') }}</a> ·
          <a routerLink="/wage-notices">{{ i18n.t('wageNotices.title') }}</a> ·
          <a routerLink="/company-papers">{{ i18n.t('companyPapers.title') }}</a> ·
          <a routerLink="/damage-files">{{ i18n.t('damage.title') }}</a>
          @if (equipmentRegister()) {
            · <a routerLink="/equipment-inspections">{{ i18n.t('equipment.title') }}</a>
          }
          @if (accidentLog()) {
            · <a routerLink="/accidents">{{ i18n.t('accidents.title') }}</a>
          }
          @if (installerNotices()) {
            · <a routerLink="/installer-notices">{{ i18n.t('notices.title') }}</a>
          }
        </p>
      </header>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (counts(); as counts) {
        @if (counts.ending > 0 || counts.ended > 0) {
          <p class="notice" role="status">{{ i18n.t('dossier.reminder', counts) }}</p>
        }
      }

      @for (section of sections(); track section.employer.id) {
        <section class="card" [attr.aria-labelledby]="'employer-' + section.employer.id">
          <h2 [id]="'employer-' + section.employer.id">
            {{ section.employer.displayName }}
            @if (section.employer.ownCompany) {
              <span class="badge">{{ i18n.t('dossier.own') }}</span>
            }
          </h2>
          @if (section.withholding; as withholding) {
            <p class="small" data-withholding>
              @if (withholding.line?.latest; as latest) {
                {{
                  i18n.t('dossier.withholdingLatest', {
                    outcome: i18n.t(outcomeKey(latest.outcome)),
                    date: i18n.formatLocalDate(latest.checkedAt.slice(0, 10)),
                  })
                }}
                <span class="badge" [attr.data-status]="freshnessStatus(withholding.line)">{{
                  i18n.t(freshnessKey(withholding.line))
                }}</span>
              } @else {
                {{ i18n.t('dossier.withholdingNone') }}
              }
              <a
                routerLink="/withholding-checks"
                [queryParams]="withholdingQuery(section.employer, withholding)"
                [attr.aria-label]="
                  i18n.t('withholding.recordFor', { name: section.employer.displayName })
                "
                >{{ i18n.t('withholding.record') }}</a
              >
            </p>
          }
          @if (section.onward.length > 0) {
            <p class="notice small" role="note">
              {{ i18n.t('dossier.onward', { projects: section.onward.join(', ') }) }}
            </p>
          }
          <h3 class="small">{{ i18n.t('dossier.companyDocuments') }}</h3>
          <flie-dossier-documents
            [documents]="section.documents"
            [kinds]="employerKinds"
            [employerId]="section.employer.id"
            [today]="today()"
            (changed)="reload()"
          />

          @for (line of section.workers; track line.worker.id) {
            <div class="worker" [id]="'worker-' + line.worker.id">
              <h3>
                {{ line.worker.displayName }}
                @if (line.startsLater) {
                  <span class="badge" data-status="pending">{{
                    i18n.t('dossier.startsOn', {
                      date: i18n.formatLocalDate(line.engagement.startsOn),
                    })
                  }}</span>
                }
              </h3>
              <form
                novalidate
                (submit)="savePosting($event, line.engagement)"
                [attr.aria-label]="i18n.t('dossier.postingOf', { name: line.worker.displayName })"
              >
                <label class="small">
                  <span>{{ i18n.t('dossier.posting') }}</span>
                  <select name="posting" (change)="choose(line.engagement, $event)">
                    @for (status of statuses; track status) {
                      <option [value]="status" [selected]="status === posting(line.engagement)">
                        {{ i18n.t(postingKey(status)) }}
                      </option>
                    }
                  </select>
                </label>
                @if (posting(line.engagement) === 'exempt') {
                  <label class="small">
                    <span>{{ i18n.t('dossier.postingNote') }}</span>
                    <input
                      name="postingNote"
                      maxlength="160"
                      [value]="postingNote(line.engagement)"
                      (input)="note(line.engagement, $event)"
                    />
                  </label>
                }
                @if (changedPosting(line.engagement)) {
                  <button type="submit" class="btn btn-primary" [disabled]="busy()">
                    {{ i18n.t('dossier.save') }}
                  </button>
                }
              </form>
              @if (limosaChoice() && line.engagement.postingStatus === 'posted') {
                <form
                  novalidate
                  (submit)="saveLimosa($event, line.engagement)"
                  [attr.aria-label]="i18n.t('dossier.limosaOf', { name: line.worker.displayName })"
                >
                  <label class="small">
                    <span>{{ i18n.t('dossier.limosaSeen') }}</span>
                    <input
                      type="date"
                      name="limosaSeenOn"
                      [max]="today()"
                      [value]="limosaDay(line)"
                      (input)="draftLimosa(line.engagement.id, $event)"
                    />
                  </label>
                  @if (limosaDay(line) !== (line.limosaSeenOn ?? '')) {
                    <button type="submit" class="btn btn-primary" [disabled]="busy()">
                      {{ i18n.t('dossier.save') }}
                    </button>
                  } @else if (line.limosaSeenOn === null) {
                    <button
                      type="button"
                      class="btn"
                      [disabled]="busy()"
                      (click)="putLimosa(line.engagement, today())"
                    >
                      {{ i18n.t('dossier.limosaToday') }}
                    </button>
                  }
                </form>
                <p class="small muted">{{ i18n.t('dossier.limosaHint') }}</p>
              }
              @if (line.questions.length > 0) {
                <p class="notice small" role="note">
                  {{ i18n.t('dossier.askAdviser', { kinds: kindList(line.questions) }) }}
                </p>
              }
              @if (line.long; as long) {
                <p class="notice small" role="note" data-long-posting>
                  {{
                    i18n.t(
                      today() < long.after12 ? 'dossier.longPosting' : 'dossier.longPostingPassed',
                      {
                        notice: date(long.noticeUntil),
                        from: date(long.after12),
                        later: date(long.after18),
                      }
                    )
                  }}
                  {{ i18n.t('dossier.longPostingLimit') }}
                </p>
              }
              <flie-dossier-documents
                [documents]="line.documents"
                [kinds]="workerKinds"
                [workerId]="line.worker.id"
                [today]="today()"
                (changed)="reload()"
              />
              <flie-safety-qualifications
                [records]="line.safety"
                [profile]="line.profile"
                [workerId]="line.worker.id"
                [workerName]="line.worker.displayName"
                [today]="today()"
                (changed)="reload()"
              />
            </div>
          } @empty {
            <p class="small muted">{{ i18n.t('dossier.noWorkers') }}</p>
          }
        </section>
      }

      <p class="small muted">
        {{ i18n.t('dossier.noRule') }}
        <a [href]="limosa" rel="noopener noreferrer" target="_blank">{{
          i18n.t('dossier.limosaService')
        }}</a>
        ·
        <a [href]="kbo" rel="noopener noreferrer" target="_blank">{{
          i18n.t('dossier.kboService')
        }}</a>
      </p>
    </div>
  `,
})
export class Dossier implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  /** A worker a link opened, such as a safety warning on the Plan page: shown once loaded. */
  private fragment = inject(ActivatedRoute).snapshot.fragment;

  protected readonly limosa = LIMOSA_SERVICE;
  protected readonly kbo = KBO_SERVICE;
  protected readonly statuses = POSTING_STATUSES;
  protected readonly workerKinds = WORKER_KINDS;
  protected readonly employerKinds = EMPLOYER_KINDS;
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  private readonly employers = signal<Employer[]>([]);
  private readonly workers = signal<Worker[]>([]);
  private readonly dossier = signal<DossierAnswer>({ documents: [], onwardSubcontracting: [] });
  private readonly safety = signal<SafetyAnswer>({
    qualifications: [],
    requirements: [],
    temporaryMobile: [],
    firstSiteDays: [],
    profiles: [],
  });
  /** Employers' recorded numbers and the withholding checks; empty when they cannot be read. */
  private readonly numbers = signal<OfficialIdentifiers['employers']>([]);
  private readonly checks = signal<WithholdingListing | null>(null);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  /** Posting choices not yet saved, by engagement. */
  private readonly drafts = signal<
    Readonly<Record<string, { status: PostingStatus; note: string }>>
  >({});

  /** Limosa days typed but not yet saved, by engagement. */
  private readonly limosaDrafts = signal<Readonly<Record<string, string>>>({});
  /** Whether the company records the day it saw a Limosa receipt (ADR 0031 amendment). */
  protected readonly limosaChoice = computed(() => (this.dossier().limosaSeen ?? null) !== null);

  protected readonly counts = computed(() =>
    reminderCounts(this.dossier().documents, this.today()),
  );

  protected readonly sections = computed<EmployerSection[]>(() => {
    const today = this.today();
    const { documents, onwardSubcontracting, limosaSeen } = this.dossier();
    const active = this.employers().filter((employer) => employer.state === 'active');
    // Subcontractors first; the company's own workers last.
    active.sort((a, b) => Number(a.ownCompany) - Number(b.ownCompany));
    const checks = this.checks();
    const lines = checks === null ? [] : counterpartyLines(checks, new Date());
    return active.map((employer) => ({
      employer,
      withholding:
        employer.ownCompany || checks === null ? null : this.withholding(employer, lines),
      documents: documents.filter((document) => document.employerId === employer.id),
      onward: onwardSubcontracting
        .filter((link) => link.employerId === employer.id)
        .map((link) => link.projectLabel),
      workers: this.workers().flatMap((worker) => {
        const listed = worker.active ? dossierEngagement(worker.engagements, today) : null;
        if (listed?.engagement.employerId !== employer.id) return [];
        const { engagement, startsLater } = listed;
        const own = documents.filter((document) => document.workerId === worker.id);
        const limosaSeenOn =
          limosaSeen?.find((row) => row.engagementId === engagement.id)?.seenOn ?? null;
        return [
          {
            worker,
            engagement,
            startsLater,
            documents: own,
            limosaSeenOn,
            // For work not started yet, what will hold on its first day.
            questions: adviserQuestions(
              engagement.postingStatus,
              own,
              startsLater ? engagement.startsOn : today,
              limosaSeenOn,
            ),
            long: longPosting(engagement, today),
            safety: this.safety().qualifications.filter((record) => record.workerId === worker.id),
            profile:
              this.safety().profiles.find((profile) => profile.workerId === worker.id) ?? null,
          },
        ];
      }),
    }));
  });

  /** Whether the company keeps its register of equipment inspections here (ADR 0111). */
  protected readonly equipmentRegister = signal(false);
  /** Whether it keeps its log of accidents and first aid here (ADR 0112). */
  protected readonly accidentLog = signal(false);
  protected readonly installerNotices = signal(false);

  ngOnInit(): void {
    void this.reload();
    void this.api
      .get<{ equipmentRegister?: boolean; accidentLog?: boolean; installerNotices?: boolean }>(
        '/company-choices',
      )
      .then((choices) => {
        this.equipmentRegister.set(choices.equipmentRegister ?? false);
        this.accidentLog.set(choices.accidentLog ?? false);
        this.installerNotices.set(choices.installerNotices ?? false);
      })
      .catch(() => undefined);
    void this.loadChecks();
  }

  /**
   * The employers' numbers and the withholding checks, read once: only to show each
   * subcontractor's latest check here. Without them the dossier works as before.
   */
  private async loadChecks(): Promise<void> {
    try {
      const [ids, checks] = await Promise.all([
        this.api.get<OfficialIdentifiers>('/official-identifiers'),
        this.api.get<WithholdingListing>('/withholding-checks'),
      ]);
      this.numbers.set(ids.employers);
      this.checks.set(checks);
    } catch {
      this.checks.set(null);
    }
  }

  /** An employer's line among the counterparties, by its enterprise number or else its name. */
  private withholding(employer: Employer, lines: readonly CounterpartyLine[]): WithholdingLine {
    const recorded = this.numbers().find(
      (entry) => entry.employerId === employer.id && entry.kind === 'enterprise',
    );
    const named = counterpartyNamed(
      employer.displayName,
      lines.map((line) => ({ ...line, name: line.name ?? '' })),
    );
    const companyNumber = recorded?.number ?? named?.companyNumber ?? null;
    return {
      companyNumber,
      line: lines.find((line) => line.companyNumber === companyNumber) ?? null,
    };
  }

  protected withholdingQuery(
    employer: Employer,
    withholding: WithholdingLine,
  ): Record<string, string> {
    if (withholding.companyNumber === null) return { name: employer.displayName };
    // The only active project whose chain holds the company: the check's purpose (ADR 0041
    // update of 5 December 2026).
    const project = suggestedProject(
      null,
      withholding.line?.projectIds ?? [],
      this.checks()?.projects ?? [],
    );
    return {
      number: formatCompanyNumber(withholding.companyNumber),
      name: employer.displayName,
      ...(project === null ? {} : { project }),
    };
  }

  protected outcomeKey(outcome: string): MessageKey {
    return `withholding.outcome.${outcome}` as MessageKey;
  }

  protected freshnessKey(line: CounterpartyLine | null): MessageKey {
    return `withholding.freshness.${line?.freshness ?? 'unknown'}` as MessageKey;
  }

  protected freshnessStatus(line: CounterpartyLine | null): string {
    const freshness = line?.freshness ?? 'unknown';
    return freshness === 'fresh' ? 'active' : freshness === 'stale' ? 'pending' : 'expired';
  }

  async reload(): Promise<void> {
    try {
      const [employers, workers, dossier, safety] = await Promise.all([
        this.api.get<{ employers: Employer[] }>('/employers'),
        this.api.get<{ workers: Worker[] }>('/workers'),
        this.api.get<DossierAnswer>('/dossier'),
        this.api.get<SafetyAnswer>('/safety'),
      ]);
      this.employers.set(employers.employers);
      this.workers.set(workers.workers);
      this.dossier.set(dossier);
      this.safety.set(safety);
      this.error.set(null);
      const target = this.fragment;
      this.fragment = null;
      // Angular renders the new list before the next frame's callbacks run; the browser's own
      // scheduling keeps afterNextRender, and its weight, out of the first download.
      if (target !== null)
        requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView());
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected date(value: string): string {
    return this.i18n.formatLocalDate(value);
  }

  protected postingKey(status: PostingStatus): MessageKey {
    return `dossier.posting.${status}` as MessageKey;
  }

  protected kindList(kinds: readonly DossierKind[]): string {
    return new Intl.ListFormat(this.i18n.locale(), { type: 'disjunction' }).format(
      kinds.map((kind) => this.i18n.t(`dossier.kind.${kind}` as MessageKey)),
    );
  }

  protected posting(engagement: Engagement): PostingStatus {
    return this.drafts()[engagement.id]?.status ?? engagement.postingStatus;
  }

  protected postingNote(engagement: Engagement): string {
    return this.drafts()[engagement.id]?.note ?? engagement.postingNote ?? '';
  }

  protected changedPosting(engagement: Engagement): boolean {
    const draft = this.drafts()[engagement.id];
    return (
      draft !== undefined &&
      (draft.status !== engagement.postingStatus || draft.note !== (engagement.postingNote ?? ''))
    );
  }

  protected choose(engagement: Engagement, event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    const status = POSTING_STATUSES.find((choice) => choice === value) ?? 'unknown';
    this.drafts.update((drafts) => ({
      ...drafts,
      [engagement.id]: { status, note: this.postingNote(engagement) },
    }));
  }

  protected note(engagement: Engagement, event: Event): void {
    const note = (event.target as HTMLInputElement).value;
    this.drafts.update((drafts) => ({
      ...drafts,
      [engagement.id]: { status: this.posting(engagement), note },
    }));
  }

  protected async savePosting(event: Event, engagement: Engagement): Promise<void> {
    event.preventDefault();
    this.busy.set(true);
    try {
      await this.api.send('PUT', `/engagements/${engagement.id}/posting`, {
        version: engagement.version,
        postingStatus: this.posting(engagement),
        postingNote: this.postingNote(engagement),
      });
      this.drafts.update((drafts) =>
        Object.fromEntries(Object.entries(drafts).filter(([id]) => id !== engagement.id)),
      );
      await this.reload();
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  protected limosaDay(line: WorkerLine): string {
    return this.limosaDrafts()[line.engagement.id] ?? line.limosaSeenOn ?? '';
  }

  protected draftLimosa(id: string, event: Event): void {
    const day = (event.target as HTMLInputElement).value;
    this.limosaDrafts.update((drafts) => ({ ...drafts, [id]: day }));
  }

  protected async saveLimosa(event: Event, engagement: Engagement): Promise<void> {
    event.preventDefault();
    const day = this.limosaDrafts()[engagement.id];
    if (day !== undefined) await this.putLimosa(engagement, day === '' ? null : day);
  }

  protected async putLimosa(engagement: Engagement, seenOn: string | null): Promise<void> {
    this.busy.set(true);
    try {
      await this.api.send('PUT', `/engagements/${engagement.id}/limosa-seen`, {
        version: engagement.version,
        seenOn,
      });
      this.limosaDrafts.update((drafts) =>
        Object.fromEntries(Object.entries(drafts).filter(([id]) => id !== engagement.id)),
      );
      await this.reload();
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private fail(error: unknown): void {
    const reason = error instanceof ApiError ? error.reason : null;
    this.error.set(
      reason === 'stale-version' || reason === 'choice-off' || reason === 'future'
        ? this.i18n.t(`dossier.refused.${reason}`)
        : this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
    );
  }
}
