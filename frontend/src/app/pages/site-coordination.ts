import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { ChainParty, Member, Worker } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { CompanyProfile } from '../company/company.service';
import { localToday } from '../shared/today';
import {
  chainCompanies,
  compareFigures,
  planFigures,
  planWindows,
  type PlanFigures,
  type PlannedDay,
} from './site-coordination-plan';
import {
  coordinatorAdvice,
  noticeAdvice,
  RISK_ACTIVITIES,
  type CoordinationFact,
  type RiskActivity,
  type SiteCoordination,
  type SiteSurface,
} from './site-coordination-rules';

/** The form's values; '' is not recorded. */
interface Draft {
  startsOn: string;
  surface: SiteSurface | '';
  annexV: 'yes' | 'no' | '';
  /** '' not recorded, 'no' none of the activities, 'yes' the ones ticked. */
  risk: 'yes' | 'no' | '';
  activities: RiskActivity[];
  workingDays: string;
  peakWorkers: string;
  manDays: string;
  contractors: string;
  noticeSentOn: string;
  noticeReference: string;
  coordinatorAppointedOn: string;
  coordinatorCompany: string;
  /** '' nobody, 'worker:<id>' or 'member:<id>'. */
  person: string;
}

/** A person the coordinator may be linked to, as the select offers them. */
interface PersonOption {
  readonly value: string;
  readonly name: string;
}

const COUNT_FIELDS = ['workingDays', 'peakWorkers', 'manDays', 'contractors'] as const;

function draftOf(facts: SiteCoordination): Draft {
  const count = (value: number | null): string => (value === null ? '' : String(value));
  return {
    startsOn: facts.startsOn ?? '',
    surface: facts.surface ?? '',
    annexV: facts.annexV === null ? '' : facts.annexV ? 'yes' : 'no',
    risk: facts.riskActivities === null ? '' : facts.riskActivities.length > 0 ? 'yes' : 'no',
    activities: [...(facts.riskActivities ?? [])],
    workingDays: count(facts.workingDays),
    peakWorkers: count(facts.peakWorkers),
    manDays: count(facts.manDays),
    contractors: count(facts.contractors),
    noticeSentOn: facts.noticeSentOn ?? '',
    noticeReference: facts.noticeReference ?? '',
    coordinatorAppointedOn: facts.coordinatorAppointedOn ?? '',
    coordinatorCompany: facts.coordinatorCompany ?? '',
    person:
      facts.coordinatorWorkerId !== null
        ? `worker:${facts.coordinatorWorkerId}`
        : facts.coordinatorMemberId !== null
          ? `member:${facts.coordinatorMemberId}`
          : '',
  };
}

/**
 * Prior notice and safety coordination on a site (BC23, ADR 0046). An administrator records the
 * facts the royal decree of 25 January 2001 turns on and what the company did; the card works
 * out in the browser whether a prior notice and an execution coordinator appear to be needed,
 * by when and who appoints, each with its article. A missing fact shows as unknown. Advice
 * only: nothing is filed, decided or refused. The site's supervisor reads it; workers see none.
 * The coordinator may be linked to a worker or member already in Flie (ADR 0046 amendment of
 * 6 December 2026); the supervisor then sees that person's name, to know whom to contact.
 * For an administrator, the card also works out the working days, peak crew, man-days and the
 * companies from the plan and the project chain, beside the typed figures, and says where they
 * differ (amendment of 7 December 2026); the advice keeps reading the typed facts.
 */
@Component({
  selector: 'flie-site-coordination',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      border: 0;
      padding: 0;
      margin: 0;
      display: grid;
      gap: 0.25rem;
    }
    .check {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      min-height: 44px;
    }
    .facts {
      display: grid;
      grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
      gap: 0.25rem 1rem;
      margin: 0;
    }
    .facts dt,
    .facts dd {
      margin: 0;
      overflow-wrap: anywhere;
    }
  `,
  template: `
    @if (facts(); as facts) {
      <section class="card" aria-labelledby="site-coordination-heading">
        <h2 id="site-coordination-heading">{{ i18n.t('coordination.title') }}</h2>
        <p class="muted small">{{ i18n.t('coordination.hint') }}</p>

        <h3 class="small">{{ i18n.t('coordination.notice.title') }}</h3>
        <p data-advice="notice">{{ noticeText() }}</p>
        @if (notice().late) {
          <p class="small">{{ i18n.t('coordination.notice.late') }}</p>
        }
        @if (notice().state === 'likely') {
          <p class="small muted">{{ i18n.t('coordination.notice.urgent') }}</p>
        }

        <h3 class="small">{{ i18n.t('coordination.coordinator.title') }}</h3>
        <p data-advice="coordinator">{{ coordinatorText() }}</p>
        @if (coordinator().late) {
          <p class="small">{{ i18n.t('coordination.coordinator.late') }}</p>
        }
        @if (coordinator().state === 'not-indicated') {
          <p class="small muted">{{ i18n.t('coordination.coordinator.oneMore') }}</p>
        }
        @if (facts.coordinatorName; as name) {
          <p data-advice="contact">{{ i18n.t('coordination.person.contact', { name }) }}</p>
        }
        @if (coordinator().state === 'needed' || coordinator().state === 'recorded') {
          <p class="small muted">{{ i18n.t('coordination.records') }}</p>
        }

        @if (derived(); as derived) {
          <h3 class="small">{{ i18n.t('coordination.derived.title') }}</h3>
          <p class="small muted">{{ derived.hint }}</p>
          <dl class="facts small" data-derived>
            @for (row of derived.rows; track row.label) {
              <dt>{{ row.label }}</dt>
              <dd>{{ row.value }}</dd>
            }
          </dl>
          <p class="small" data-advice="derived">{{ derived.verdict }}</p>
        }

        @if (missing(); as missing) {
          <p class="small" data-advice="missing">
            {{ i18n.t('coordination.missing', { facts: missing }) }}
          </p>
        }

        @if (canManage()) {
          <form class="form" (submit)="$event.preventDefault(); save()">
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="coord-start">{{
                  i18n.t('coordination.fact.startsOn')
                }}</label>
                <input
                  id="coord-start"
                  type="date"
                  [value]="draft().startsOn"
                  (input)="set('startsOn', $any($event.target).value)"
                />
              </div>
              <div class="field grow">
                <label class="field-label" for="coord-contractors">{{
                  i18n.t('coordination.fact.contractors')
                }}</label>
                <input
                  id="coord-contractors"
                  type="number"
                  inputmode="numeric"
                  min="1"
                  max="999"
                  [value]="draft().contractors"
                  (input)="set('contractors', $any($event.target).value)"
                />
              </div>
            </div>
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="coord-surface">{{
                  i18n.t('coordination.fact.surface')
                }}</label>
                <select id="coord-surface" (change)="set('surface', $any($event.target).value)">
                  <option value="" [selected]="draft().surface === ''">
                    {{ i18n.t('coordination.unknown') }}
                  </option>
                  <option value="under-500" [selected]="draft().surface === 'under-500'">
                    {{ i18n.t('coordination.surface.under-500') }}
                  </option>
                  <option value="500-or-more" [selected]="draft().surface === '500-or-more'">
                    {{ i18n.t('coordination.surface.500-or-more') }}
                  </option>
                </select>
              </div>
              <div class="field grow">
                <label class="field-label" for="coord-annex">{{
                  i18n.t('coordination.fact.annexV')
                }}</label>
                <select id="coord-annex" (change)="set('annexV', $any($event.target).value)">
                  <option value="" [selected]="draft().annexV === ''">
                    {{ i18n.t('coordination.unknown') }}
                  </option>
                  <option value="no" [selected]="draft().annexV === 'no'">
                    {{ i18n.t('coordination.no') }}
                  </option>
                  <option value="yes" [selected]="draft().annexV === 'yes'">
                    {{ i18n.t('coordination.yes') }}
                  </option>
                </select>
              </div>
            </div>
            <p class="small muted">{{ i18n.t('coordination.annexVHint') }}</p>
            <div class="field">
              <label class="field-label" for="coord-risk">{{
                i18n.t('coordination.fact.riskActivities')
              }}</label>
              <select id="coord-risk" (change)="set('risk', $any($event.target).value)">
                <option value="" [selected]="draft().risk === ''">
                  {{ i18n.t('coordination.unknown') }}
                </option>
                <option value="no" [selected]="draft().risk === 'no'">
                  {{ i18n.t('coordination.risk.none') }}
                </option>
                <option value="yes" [selected]="draft().risk === 'yes'">
                  {{ i18n.t('coordination.risk.some') }}
                </option>
              </select>
            </div>
            @if (draft().risk === 'yes') {
              <fieldset>
                <legend class="field-label">{{ i18n.t('coordination.risk.which') }}</legend>
                @for (activity of activities; track activity) {
                  <label class="check">
                    <input
                      type="checkbox"
                      [name]="'risk-' + activity"
                      [checked]="draft().activities.includes(activity)"
                      (change)="toggle(activity, $any($event.target).checked)"
                    />
                    {{ i18n.t(activityKey(activity)) }}
                  </label>
                }
              </fieldset>
            }
            <div class="form-row">
              @for (field of countFields; track field) {
                <div class="field grow">
                  <label class="field-label" [for]="'coord-' + field">{{
                    i18n.t(factKey(field))
                  }}</label>
                  <input
                    [id]="'coord-' + field"
                    type="number"
                    inputmode="numeric"
                    min="1"
                    [value]="draft()[field]"
                    (input)="set(field, $any($event.target).value)"
                  />
                </div>
              }
            </div>
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="coord-notice-on">{{
                  i18n.t('coordination.fact.noticeSentOn')
                }}</label>
                <input
                  id="coord-notice-on"
                  type="date"
                  [value]="draft().noticeSentOn"
                  (input)="set('noticeSentOn', $any($event.target).value)"
                />
              </div>
              <div class="field grow">
                <label class="field-label" for="coord-notice-ref">{{
                  i18n.t('coordination.fact.noticeReference')
                }}</label>
                <input
                  id="coord-notice-ref"
                  maxlength="60"
                  [value]="draft().noticeReference"
                  (input)="set('noticeReference', $any($event.target).value)"
                />
              </div>
            </div>
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="coord-appointed-on">{{
                  i18n.t('coordination.fact.coordinatorAppointedOn')
                }}</label>
                <input
                  id="coord-appointed-on"
                  type="date"
                  [value]="draft().coordinatorAppointedOn"
                  (input)="set('coordinatorAppointedOn', $any($event.target).value)"
                />
              </div>
              <div class="field grow">
                <label class="field-label" for="coord-company">{{
                  i18n.t('coordination.fact.coordinatorCompany')
                }}</label>
                <input
                  id="coord-company"
                  maxlength="120"
                  [value]="draft().coordinatorCompany"
                  (input)="set('coordinatorCompany', $any($event.target).value)"
                />
              </div>
            </div>
            <div class="field">
              <label class="field-label" for="coord-person">{{
                i18n.t('coordination.person')
              }}</label>
              <select id="coord-person" (change)="set('person', $any($event.target).value)">
                <option value="" [selected]="draft().person === ''">
                  {{ i18n.t('coordination.person.none') }}
                </option>
                @if (people().workers.length > 0) {
                  <optgroup [label]="i18n.t('coordination.person.workers')">
                    @for (option of people().workers; track option.value) {
                      <option [value]="option.value" [selected]="draft().person === option.value">
                        {{ option.name }}
                      </option>
                    }
                  </optgroup>
                }
                @if (people().members.length > 0) {
                  <optgroup [label]="i18n.t('coordination.person.members')">
                    @for (option of people().members; track option.value) {
                      <option [value]="option.value" [selected]="draft().person === option.value">
                        {{ option.name }}
                      </option>
                    }
                  </optgroup>
                }
              </select>
            </div>
            <p class="small muted">{{ i18n.t('coordination.person.hint') }}</p>
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy() || !changed()">
                {{ i18n.t('coordination.save') }}
              </button>
            </div>
          </form>
        } @else {
          <dl class="facts small">
            @for (line of factLines(); track line.label) {
              <dt>{{ line.label }}</dt>
              <dd>{{ line.value }}</dd>
            }
          </dl>
        }
        @if (message(); as message) {
          <p class="notice small" [class.notice-error]="message.error" role="status">
            {{ message.text }}
          </p>
        }
      </section>
    }
  `,
})
export class SiteCoordinationCard {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly siteId = input.required<string>();
  /** An administrator on an open site may record the facts. */
  readonly canManage = input(false);
  /** The site's project, whose chain counts the companies; null without one. */
  readonly projectId = input<string | null>(null);

  protected readonly activities = RISK_ACTIVITIES;
  protected readonly countFields = COUNT_FIELDS;
  protected readonly facts = signal<SiteCoordination | null>(null);
  protected readonly draft = signal<Draft>(draftOf(emptyFacts('')));
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  private readonly workers = signal<readonly Worker[]>([]);
  private readonly members = signal<readonly Member[]>([]);
  private readonly company = inject(CompanyProfile);
  /** What the plan and the chain say, for an administrator; null until read or when unreadable. */
  private readonly plan = signal<{ figures: PlanFigures; from: string; to: string } | null>(null);
  private readonly companies = signal<number | null>(null);

  /**
   * Who the coordinator may be linked to: workers and members not erased, a member who is also a
   * worker once, and the person linked now even if they no longer show in either list.
   */
  protected readonly people = computed(() => {
    const workers = this.workers().filter((worker) => !worker.erased);
    const asWorker = new Set(workers.map((worker) => worker.userId));
    const option = (kind: 'worker' | 'member', id: string, name: string): PersonOption => ({
      value: `${kind}:${id}`,
      name,
    });
    const result = {
      workers: workers.map((worker) => option('worker', worker.id, worker.displayName)),
      members: this.members()
        .filter((member) => member.status === 'active' && !asWorker.has(member.id))
        .map((member) => option('member', member.id, member.displayName)),
    };
    const facts = this.facts();
    const linked = facts === null ? '' : draftOf(facts).person;
    const listed = [...result.workers, ...result.members].some((o) => o.value === linked);
    if (linked !== '' && !listed && facts?.coordinatorName) {
      const entry = { value: linked, name: facts.coordinatorName };
      if (linked.startsWith('worker:')) result.workers.push(entry);
      else result.members.push(entry);
    }
    return result;
  });

  /** The advice follows what is stored, not the unsaved form. */
  protected readonly notice = computed(() => noticeAdvice(this.facts() ?? emptyFacts('')));
  protected readonly coordinator = computed(() =>
    coordinatorAdvice(this.facts() ?? emptyFacts('')),
  );
  protected readonly changed = computed(() => {
    const facts = this.facts();
    return facts !== null && JSON.stringify(this.body()) !== JSON.stringify(bodyOf(draftOf(facts)));
  });

  protected readonly noticeText = computed(() => {
    const advice = this.notice();
    const facts = this.facts();
    const date = (value: string | null): string =>
      value === null ? this.i18n.t('coordination.unknownDay') : this.i18n.formatLocalDate(value);
    switch (advice.state) {
      case 'recorded':
        return this.i18n.t(
          facts?.noticeReference
            ? 'coordination.notice.recordedWithReference'
            : 'coordination.notice.recorded',
          {
            date: date(facts?.noticeSentOn ?? null),
            reference: facts?.noticeReference ?? '',
          },
        );
      case 'likely':
        return this.i18n.t(
          advice.grounds.includes('risk')
            ? 'coordination.notice.likelyRisk'
            : 'coordination.notice.likelySize',
          { sendBy: date(advice.sendBy), postBy: date(advice.postBy) },
        );
      case 'not-indicated':
        return this.i18n.t('coordination.notice.notIndicated');
      case 'unknown':
        return this.i18n.t('coordination.notice.unknown');
    }
  });

  protected readonly coordinatorText = computed(() => {
    const advice = this.coordinator();
    const facts = this.facts();
    const appointer = this.i18n.t(`coordination.appointer.${advice.appointer}` as MessageKey);
    switch (advice.state) {
      case 'recorded':
        return this.i18n.t(
          facts?.coordinatorCompany
            ? 'coordination.coordinator.recordedWithCompany'
            : 'coordination.coordinator.recorded',
          {
            date: this.i18n.formatLocalDate(facts?.coordinatorAppointedOn ?? ''),
            company: facts?.coordinatorCompany ?? '',
          },
        );
      case 'needed':
        return this.i18n.t(
          advice.before === null
            ? 'coordination.coordinator.neededNoDate'
            : 'coordination.coordinator.needed',
          {
            date: advice.before === null ? '' : this.i18n.formatLocalDate(advice.before),
            appointer,
          },
        );
      case 'not-indicated':
        return this.i18n.t('coordination.coordinator.notIndicated');
      case 'unknown':
        return this.i18n.t('coordination.coordinator.unknown', { appointer });
    }
  });

  /**
   * The figures from the plan and the chain beside the typed ones, for an administrator: each
   * line reads "from the plan · typed", and one sentence says which differ (ADR 0046 amendment of
   * 7 December 2026). The advice above keeps reading the typed facts.
   */
  protected readonly derived = computed(() => {
    const facts = this.facts();
    const plan = this.plan();
    if (facts === null || plan === null || !this.canManage()) return null;
    // A site with nothing planned in the period has no figures from the plan, not zeros.
    const planned = plan.figures.workingDays > 0;
    const compared = compareFigures(facts, planned ? plan.figures : null, this.companies());
    const shown = (value: number | null): string =>
      value === null ? this.i18n.t('coordination.unknown') : String(value);
    const rows = compared.map((row) => ({
      label: this.i18n.t(this.factKey(row.fact)),
      value: this.i18n.t(
        row.fact === 'contractors' ? 'coordination.derived.chain' : 'coordination.derived.plan',
        { derived: shown(row.derived), typed: shown(row.typed) },
      ),
    }));
    const differing = compared.filter((row) => row.differs);
    const list = new Intl.ListFormat(this.i18n.locale(), { type: 'conjunction' }).format(
      differing.map((row) => this.i18n.t(this.factKey(row.fact)).toLowerCase()),
    );
    return {
      hint: this.i18n.t('coordination.derived.hint', {
        from: this.i18n.formatLocalDate(plan.from),
        to: this.i18n.formatLocalDate(plan.to),
      }),
      rows,
      verdict: [
        ...(planned ? [] : [this.i18n.t('coordination.derived.nothingPlanned')]),
        differing.length > 0
          ? this.i18n.t('coordination.derived.differs', { facts: list })
          : this.i18n.t('coordination.derived.same'),
      ].join(' '),
    };
  });

  /** The facts that would decide or date the advice and are not recorded, as one list. */
  protected readonly missing = computed(() => {
    const facts = [...new Set([...this.notice().missing, ...this.coordinator().missing])];
    if (facts.length === 0) return '';
    return new Intl.ListFormat(this.i18n.locale(), { type: 'conjunction' }).format(
      facts.map((fact) => this.i18n.t(this.factKey(fact)).toLowerCase()),
    );
  });

  /** The recorded facts, for a supervisor who reads them. */
  protected readonly factLines = computed(() => {
    const facts = this.facts();
    if (facts === null) return [];
    const unknown = this.i18n.t('coordination.unknown');
    const count = (value: number | null): string => (value === null ? unknown : String(value));
    const date = (value: string | null): string =>
      value === null ? unknown : this.i18n.formatLocalDate(value);
    const risk =
      facts.riskActivities === null
        ? unknown
        : facts.riskActivities.length === 0
          ? this.i18n.t('coordination.risk.none')
          : facts.riskActivities.map((a) => this.i18n.t(this.activityKey(a))).join('; ');
    const line = (fact: CoordinationFact, value: string): { label: string; value: string } => ({
      label: this.i18n.t(this.factKey(fact)),
      value,
    });
    return [
      line('startsOn', date(facts.startsOn)),
      line(
        'surface',
        facts.surface === null
          ? unknown
          : this.i18n.t(`coordination.surface.${facts.surface}` as MessageKey),
      ),
      line(
        'annexV',
        facts.annexV === null
          ? unknown
          : this.i18n.t(facts.annexV ? 'coordination.yes' : 'coordination.no'),
      ),
      line('riskActivities', risk),
      line('workingDays', count(facts.workingDays)),
      line('peakWorkers', count(facts.peakWorkers)),
      line('manDays', count(facts.manDays)),
      line('contractors', count(facts.contractors)),
    ];
  });

  constructor() {
    effect(() => {
      void this.load(this.siteId());
    });
    effect(() => {
      if (this.canManage()) void this.loadPeople();
    });
    effect(() => {
      const facts = this.facts();
      if (this.canManage() && facts !== null)
        void this.loadFigures(facts.worksiteId, facts.startsOn, this.projectId());
    });
  }

  /**
   * Reads the plan from the site's expected start, or today, for about six months, and the
   * project's chain; both are administrator reads. A failed read leaves that figure unknown.
   */
  private async loadFigures(
    siteId: string,
    startsOn: string | null,
    projectId: string | null,
  ): Promise<void> {
    // From the recorded start when it has passed, else from today: shifts may be planned before a
    // start typed for later, and none can be planned in the past from now on.
    const today = localToday(this.company.timeZone());
    const windows = planWindows(startsOn !== null && startsOn < today ? startsOn : today);
    const [plans, chain] = await Promise.all([
      Promise.all(
        windows.map((window) =>
          this.api.get<{ shifts: PlannedDay[] }>(`/plan?from=${window.from}&to=${window.to}`),
        ),
      ).catch(() => null),
      projectId === null
        ? Promise.resolve(null)
        : this.api.get<{ parties: ChainParty[] }>(`/projects/${projectId}/chain`).catch(() => null),
    ]);
    this.companies.set(chain === null ? null : chainCompanies(chain.parties));
    this.plan.set(
      plans === null
        ? null
        : {
            figures: planFigures(
              plans.flatMap((plan) => plan.shifts),
              siteId,
            ),
            from: windows[0]?.from ?? '',
            to: windows[windows.length - 1]?.to ?? '',
          },
    );
  }

  /** The people an administrator may link the coordinator to; only loaded for the form. */
  private async loadPeople(): Promise<void> {
    try {
      const [workers, members] = await Promise.all([
        this.api.get<{ workers: Worker[] }>('/workers'),
        this.api.get<{ members: Member[] }>('/members'),
      ]);
      this.workers.set(workers.workers);
      this.members.set(members.members);
    } catch {
      // Without the lists the form still keeps and clears the stored link.
    }
  }

  private async load(siteId: string): Promise<void> {
    try {
      const facts = await this.api.get<SiteCoordination>(`/worksites/${siteId}/coordination`);
      this.facts.set(facts);
      this.draft.set(draftOf(facts));
    } catch (error: unknown) {
      // A site the person cannot read shows nothing; the page already says why.
      if (!(error instanceof ApiError && (error.status === 403 || error.status === 404)))
        this.fail(error);
    }
  }

  protected factKey(fact: CoordinationFact): MessageKey {
    return `coordination.fact.${fact}` as MessageKey;
  }

  protected activityKey(activity: RiskActivity): MessageKey {
    return `coordination.risk.${activity}` as MessageKey;
  }

  protected set(field: Exclude<keyof Draft, 'activities'>, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected toggle(activity: RiskActivity, on: boolean): void {
    this.draft.update((draft) => {
      const rest = draft.activities.filter((chosen) => chosen !== activity);
      const next = on ? [...rest, activity] : rest;
      return { ...draft, activities: RISK_ACTIVITIES.filter((a) => next.includes(a)) };
    });
  }

  private body(): Record<string, unknown> {
    return bodyOf(this.draft());
  }

  protected async save(): Promise<void> {
    const facts = this.facts();
    if (facts === null) return;
    this.busy.set(true);
    this.message.set(null);
    try {
      const saved = await this.api.send<SiteCoordination>(
        'PUT',
        `/worksites/${this.siteId()}/coordination`,
        { ...this.body(), version: facts.version },
      );
      this.facts.set(saved);
      this.draft.set(draftOf(saved));
      this.message.set({ text: this.i18n.t('coordination.saved'), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private fail(error: unknown): void {
    const key =
      error instanceof ApiError && error.reason === 'stale-version'
        ? 'dossier.refused.stale-version'
        : error instanceof ApiError
          ? error.messageKey()
          : 'error.generic';
    this.message.set({ text: this.i18n.t(key), error: true });
  }
}

function emptyFacts(worksiteId: string): SiteCoordination {
  return {
    worksiteId,
    startsOn: null,
    surface: null,
    annexV: null,
    riskActivities: null,
    workingDays: null,
    peakWorkers: null,
    manDays: null,
    contractors: null,
    noticeSentOn: null,
    noticeReference: null,
    coordinatorAppointedOn: null,
    coordinatorCompany: null,
    coordinatorWorkerId: null,
    coordinatorMemberId: null,
    coordinatorName: null,
    version: 0,
  };
}

/** The request body for a draft: '' is null, a count is a whole number or null. */
function bodyOf(draft: Draft): Record<string, unknown> {
  const text = (value: string): string | null => (value.trim() === '' ? null : value.trim());
  const count = (value: string): number | null => {
    const number = Number(value);
    return value.trim() === '' || !Number.isFinite(number) ? null : number;
  };
  return {
    startsOn: text(draft.startsOn),
    surface: draft.surface === '' ? null : draft.surface,
    annexV: draft.annexV === '' ? null : draft.annexV === 'yes',
    // "Some of them" with none ticked stays unknown rather than none.
    riskActivities:
      draft.risk === ''
        ? null
        : draft.risk === 'no'
          ? []
          : draft.activities.length === 0
            ? null
            : draft.activities,
    workingDays: count(draft.workingDays),
    peakWorkers: count(draft.peakWorkers),
    manDays: count(draft.manDays),
    contractors: count(draft.contractors),
    noticeSentOn: text(draft.noticeSentOn),
    noticeReference: text(draft.noticeReference),
    coordinatorAppointedOn: text(draft.coordinatorAppointedOn),
    coordinatorCompany: text(draft.coordinatorCompany),
    coordinatorWorkerId: draft.person.startsWith('worker:') ? draft.person.slice(7) : null,
    coordinatorMemberId: draft.person.startsWith('member:') ? draft.person.slice(7) : null,
  };
}
