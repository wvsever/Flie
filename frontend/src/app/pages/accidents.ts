import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Employer, Engagement, Worker, Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { AccidentFollowUp } from './accident-follow-up';
import {
  declareBy,
  FORM_ONLY,
  HANDLINGS,
  KNOWN,
  PROTECTION,
  type Accident,
  type FormField,
  type Handling,
  type Known,
  type Protection,
} from './accident-rules';

interface Draft {
  workerId: string;
  worksiteId: string;
  place: string;
  happenedOn: string;
  happenedAt: string;
  toldOn: string;
  commuting: boolean;
  activity: string;
  event: string;
  protection: readonly Protection[];
  police: Known;
  thirdParty: Known;
  witnesses: Known;
  measures: string;
  handling: Handling;
  worsenedOn: string;
  declaredOn: string;
  insurerReference: string;
}

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'switched-off': 'accidents.off',
  'too-many-records': 'accidents.tooMany',
  'not-after-today': 'accidents.future',
  'before-accident': 'accidents.before',
  'stale-version': 'accidents.stale',
  // The lines are kept encrypted (ADR 0201).
  'personal-data-key-missing': 'records.error.noKey',
  'personal-data-unreadable': 'records.error.unreadable',
};

/**
 * The log of accidents and first aid (BC37, ADR 0112), for administrators, while the company keeps
 * one. It holds the facts the insurer's form asks that the office can know, the last day to
 * declare and what the office decided. No injury, care, incapacity, pay or witness's name; Flie
 * declares nothing and does not judge how serious an accident is.
 */
@Component({
  selector: 'flie-accidents',
  imports: [RouterLink, AccidentFollowUp],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      border: 0;
      padding: 0;
      margin: 0;
      min-width: 0;
    }
    .worn {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 13rem), 1fr));
      gap: 0 1rem;
    }
    .worn input {
      flex: none;
      width: 1.25rem;
      height: 1.25rem;
      min-height: 0;
      margin: 0;
    }
    li.row {
      align-items: flex-start;
    }
    .worn label {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      min-height: 2.75rem;
    }
    dt {
      font-weight: 600;
      margin-top: 0.5rem;
    }
    dd {
      margin: 0;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('accidents.title') }}</h1>
        <p class="muted">{{ i18n.t('accidents.hint') }}</p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (enabled() === false) {
        <p class="notice" role="note">
          {{ i18n.t('accidents.off') }}
          <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
        </p>
      }
      @if (enabled()) {
        <p class="notice small" role="note">{{ i18n.t('accidents.serious') }}</p>

        <section class="card" aria-labelledby="accident-form">
          <h2 id="accident-form">
            {{ i18n.t(editing() === null ? 'accidents.add' : 'accidents.change') }}
          </h2>
          <form class="form" (submit)="save($event)">
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="accident-worker">{{
                  i18n.t('accidents.worker')
                }}</label>
                <select
                  id="accident-worker"
                  required
                  (change)="set('workerId', $any($event.target).value)"
                >
                  <option value="" [selected]="draft().workerId === ''">
                    {{ i18n.t('accidents.chooseWorker') }}
                  </option>
                  @for (worker of selectable(); track worker.id) {
                    <option [value]="worker.id" [selected]="worker.id === draft().workerId">
                      {{ worker.displayName }}
                    </option>
                  }
                </select>
              </div>
              <div class="field grow">
                <label class="field-label" for="accident-day">{{ i18n.t('accidents.day') }}</label>
                <input
                  id="accident-day"
                  type="date"
                  required
                  [max]="today()"
                  [value]="draft().happenedOn"
                  (input)="set('happenedOn', $any($event.target).value)"
                />
              </div>
              <div class="field grow">
                <label class="field-label" for="accident-time">{{
                  i18n.t('accidents.time')
                }}</label>
                <input
                  id="accident-time"
                  type="time"
                  required
                  [value]="draft().happenedAt"
                  (input)="set('happenedAt', $any($event.target).value.slice(0, 5))"
                />
              </div>
              <div class="field grow">
                <label class="field-label" for="accident-told">{{
                  i18n.t('accidents.told')
                }}</label>
                <input
                  id="accident-told"
                  type="date"
                  required
                  [min]="draft().happenedOn"
                  [max]="today()"
                  [value]="draft().toldOn"
                  (input)="set('toldOn', $any($event.target).value)"
                />
              </div>
            </div>
            @if (otherEmployer(); as employer) {
              <p class="notice small" role="note">
                {{ i18n.t('accidents.otherEmployer', { employer }) }}
              </p>
            }
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="accident-kind">{{
                  i18n.t('accidents.kind')
                }}</label>
                <select
                  id="accident-kind"
                  (change)="set('commuting', $any($event.target).value === 'commuting')"
                >
                  <option value="work" [selected]="!draft().commuting">
                    {{ i18n.t('accidents.atWork') }}
                  </option>
                  <option value="commuting" [selected]="draft().commuting">
                    {{ i18n.t('accidents.commuting') }}
                  </option>
                </select>
              </div>
              <div class="field grow">
                <label class="field-label" for="accident-site">{{
                  i18n.t('accidents.site')
                }}</label>
                <select id="accident-site" (change)="pickSite($any($event.target).value)">
                  <option value="" [selected]="draft().worksiteId === ''">
                    {{ i18n.t('accidents.noSite') }}
                  </option>
                  @for (site of sites(); track site.id) {
                    <option [value]="site.id" [selected]="site.id === draft().worksiteId">
                      {{ site.label }}
                    </option>
                  }
                </select>
              </div>
            </div>
            <div class="field">
              <label class="field-label" for="accident-place">{{
                i18n.t('accidents.place')
              }}</label>
              <input
                id="accident-place"
                required
                maxlength="200"
                [value]="draft().place"
                (input)="set('place', $any($event.target).value)"
              />
            </div>
            <div class="field">
              <label class="field-label" for="accident-activity">{{
                i18n.t('accidents.activity')
              }}</label>
              <textarea
                id="accident-activity"
                rows="2"
                required
                maxlength="300"
                [value]="draft().activity"
                (input)="set('activity', $any($event.target).value)"
              ></textarea>
            </div>
            <div class="field">
              <label class="field-label" for="accident-event">{{
                i18n.t('accidents.event')
              }}</label>
              <textarea
                id="accident-event"
                rows="3"
                required
                maxlength="500"
                aria-describedby="accident-event-hint"
                [value]="draft().event"
                (input)="set('event', $any($event.target).value)"
              ></textarea>
              <span id="accident-event-hint" class="muted small">{{
                i18n.t('accidents.eventHint')
              }}</span>
            </div>
            <fieldset>
              <legend class="field-label">{{ i18n.t('accidents.protection') }}</legend>
              <div class="worn">
                @for (item of protection; track item) {
                  <label>
                    <input
                      type="checkbox"
                      [checked]="draft().protection.includes(item)"
                      (change)="wear(item, $any($event.target).checked)"
                    />
                    {{ i18n.t(protectionKey(item)) }}
                  </label>
                }
              </div>
            </fieldset>
            <div class="form-row">
              @for (question of questions; track question) {
                <div class="field grow">
                  <label class="field-label" [for]="'accident-' + question">{{
                    i18n.t(questionKey(question))
                  }}</label>
                  <select
                    [id]="'accident-' + question"
                    (change)="set(question, $any($event.target).value)"
                  >
                    @for (answer of known; track answer) {
                      <option [value]="answer" [selected]="answer === draft()[question]">
                        {{ i18n.t(knownKey(answer)) }}
                      </option>
                    }
                  </select>
                </div>
              }
            </div>
            <div class="field">
              <label class="field-label" for="accident-measures">{{
                i18n.t('accidents.measures')
              }}</label>
              <textarea
                id="accident-measures"
                rows="2"
                maxlength="300"
                [value]="draft().measures"
                (input)="set('measures', $any($event.target).value)"
              ></textarea>
            </div>
            <div class="field">
              <label class="field-label" for="accident-handling">{{
                i18n.t('accidents.handling')
              }}</label>
              <select
                id="accident-handling"
                aria-describedby="accident-handling-hint"
                (change)="set('handling', $any($event.target).value)"
              >
                @for (handling of handlings; track handling) {
                  <option [value]="handling" [selected]="handling === draft().handling">
                    {{ i18n.t(handlingKey(handling)) }}
                  </option>
                }
              </select>
              <span id="accident-handling-hint" class="muted small">{{
                i18n.t('accidents.handlingHint')
              }}</span>
              @if (draft().handling === 'first-aid') {
                <p class="small" data-register>{{ i18n.t('accidents.firstAidRegister') }}</p>
              }
            </div>
            @if (draft().handling === 'declare') {
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="accident-worsened">{{
                    i18n.t('accidents.worsened')
                  }}</label>
                  <input
                    id="accident-worsened"
                    type="date"
                    aria-describedby="accident-worsened-hint"
                    [min]="draft().happenedOn"
                    [max]="today()"
                    [value]="draft().worsenedOn"
                    (input)="set('worsenedOn', $any($event.target).value)"
                  />
                  <span id="accident-worsened-hint" class="muted small">{{
                    i18n.t('accidents.worsenedHint')
                  }}</span>
                </div>
                <div class="field grow">
                  <label class="field-label" for="accident-declared">{{
                    i18n.t('accidents.declaredOn')
                  }}</label>
                  <input
                    id="accident-declared"
                    type="date"
                    [min]="draft().happenedOn"
                    [max]="today()"
                    [value]="draft().declaredOn"
                    (input)="set('declaredOn', $any($event.target).value)"
                  />
                </div>
                <div class="field grow">
                  <label class="field-label" for="accident-reference">{{
                    i18n.t('accidents.reference')
                  }}</label>
                  <input
                    id="accident-reference"
                    maxlength="60"
                    spellcheck="false"
                    [value]="draft().insurerReference"
                    (input)="set('insurerReference', $any($event.target).value)"
                  />
                </div>
              </div>
            }
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy() || !complete()">
                {{ i18n.t(editing() === null ? 'accidents.save' : 'accidents.saveChange') }}
              </button>
              @if (editing() !== null) {
                <button type="button" class="btn btn-secondary" (click)="reset()">
                  {{ i18n.t('common.cancel') }}
                </button>
              }
            </div>
          </form>
        </section>

        <section class="card" aria-labelledby="accident-list">
          <h2 id="accident-list">{{ i18n.t('accidents.list') }}</h2>
          <p class="muted small">{{ i18n.t('accidents.kept', { years: years() }) }}</p>
          <ul class="rows">
            @for (accident of accidents(); track accident.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">
                    {{ workerName(accident) }}, {{ when(accident) }}
                    <span class="badge" [attr.data-status]="status(accident).tone">{{
                      status(accident).text
                    }}</span>
                  </span>
                  <span class="row-meta">{{ accident.place }}</span>
                  @if (reported().get(accident.id); as name) {
                    <span class="row-meta" data-reported>{{
                      i18n.t('siteReport.by', { name })
                    }}</span>
                  }
                  <details>
                    <summary>{{ i18n.t('accidents.facts') }}</summary>
                    <p class="small">{{ i18n.t('accidents.factsHint') }}</p>
                    <dl class="small">
                      @for (fact of facts(accident); track fact.field) {
                        <dt>{{ fact.field }}. {{ i18n.t(fieldKey(fact.field)) }}</dt>
                        <dd>{{ fact.value }}</dd>
                      }
                    </dl>
                    <flie-accident-follow-up [accident]="accident" />
                    <p class="small">{{ i18n.t('accidents.formOnly') }}</p>
                    <ul class="small">
                      @for (item of formOnly; track item) {
                        <li>{{ i18n.t(formOnlyKey(item)) }}</li>
                      }
                    </ul>
                  </details>
                </div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('accidents.changeOne', { name: label(accident) })"
                    (click)="edit(accident)"
                  >
                    {{ i18n.t('accidents.changeButton') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('accidents.removeOne', { name: label(accident) })"
                    (click)="remove(accident)"
                  >
                    {{ i18n.t('accidents.remove') }}
                  </button>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('accidents.none') }}</li>
            }
          </ul>
        </section>
      }
    </div>
  `,
})
export class Accidents implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  protected readonly protection = PROTECTION;
  protected readonly known = KNOWN;
  protected readonly handlings = HANDLINGS;
  protected readonly formOnly = FORM_ONLY;
  protected readonly questions = ['police', 'thirdParty', 'witnesses'] as const;

  /** Null until the server answered. */
  protected readonly enabled = signal<boolean | null>(null);
  protected readonly years = signal(0);
  protected readonly accidents = signal<readonly Accident[]>([]);
  /** Who entered a line from the site (ADR 0200), by line. */
  protected readonly reported = signal<ReadonlyMap<string, string>>(new Map());
  private readonly workers = signal<readonly Worker[]>([]);
  private readonly employers = signal<readonly Employer[]>([]);
  protected readonly sites = signal<readonly Worksite[]>([]);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  /** The line being changed; null while recording a new one. */
  protected readonly editing = signal<Accident | null>(null);
  protected readonly draft = signal<Draft>(this.empty());
  /** Active workers, and the one a line being changed is about. */
  protected readonly selectable = computed(() =>
    this.workers().filter((worker) => worker.active || worker.id === this.draft().workerId),
  );
  protected readonly complete = computed(() => {
    const draft = this.draft();
    return [
      draft.workerId,
      draft.happenedOn,
      draft.happenedAt,
      draft.toldOn,
      draft.place.trim(),
      draft.activity.trim(),
      draft.event.trim(),
    ].every((value) => value !== '');
  });
  /** The company that employed the worker that day, when it is not this company. */
  protected readonly otherEmployer = computed(() => {
    const { workerId, happenedOn } = this.draft();
    const engagement = this.engagement(workerId, happenedOn);
    const employer = this.employers().find((known) => known.id === engagement?.employerId);
    return employer === undefined || employer.ownCompany ? null : employer.displayName;
  });
  /** Kept until the line is saved or edited, so sending the same line again adds it once. */
  private sendId: string = crypto.randomUUID();

  ngOnInit(): void {
    void this.run(async () => {
      const [workers, employers, sites, reports] = await Promise.all([
        this.api.get<{ workers: Worker[] }>('/workers'),
        this.api.get<{ employers: Employer[] }>('/employers'),
        this.api.get<{ worksites: Worksite[] }>('/worksites'),
        this.api.get<{ accidents: { id: string; by: string }[] }>('/site-reports'),
      ]);
      this.reported.set(new Map(reports.accidents.map(({ id, by }) => [id, by])));
      this.workers.set(workers.workers);
      this.employers.set(employers.employers);
      this.sites.set(sites.worksites);
    });
  }

  private empty(): Draft {
    const today = localToday(this.company.timeZone());
    return {
      workerId: '',
      worksiteId: '',
      place: '',
      happenedOn: today,
      happenedAt: '',
      toldOn: today,
      commuting: false,
      activity: '',
      event: '',
      protection: [],
      police: 'unknown',
      thirdParty: 'unknown',
      witnesses: 'unknown',
      measures: '',
      handling: 'undecided',
      worsenedOn: '',
      declaredOn: '',
      insurerReference: '',
    };
  }

  private engagement(workerId: string, day: string): Engagement | undefined {
    return this.workers()
      .find((worker) => worker.id === workerId)
      ?.engagements.find(
        (known) => known.startsOn <= day && (known.endsOn === null || known.endsOn >= day),
      );
  }

  protected set<K extends keyof Draft>(field: K, value: Draft[K]): void {
    this.sendId = crypto.randomUUID();
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  /** Fills in the site's address, which the office can still change. */
  protected pickSite(id: string): void {
    this.set('worksiteId', id);
    const site = this.sites().find((known) => known.id === id);
    if (site !== undefined)
      this.set('place', [site.label, site.address].filter((part) => part !== '').join(', '));
  }

  protected wear(item: Protection, worn: boolean): void {
    const now = this.draft().protection;
    this.set(
      'protection',
      PROTECTION.filter((code) => (code === item ? worn : now.includes(code))),
    );
  }

  protected edit(accident: Accident): void {
    this.message.set(null);
    this.editing.set(accident);
    this.draft.set({
      ...accident,
      worksiteId: accident.worksiteId ?? '',
      measures: accident.measures ?? '',
      worsenedOn: accident.worsenedOn ?? '',
      declaredOn: accident.declaredOn ?? '',
      insurerReference: accident.insurerReference ?? '',
    });
    document.getElementById('accident-worker')?.focus();
  }

  protected reset(): void {
    this.editing.set(null);
    this.draft.set(this.empty());
    this.sendId = crypto.randomUUID();
  }

  protected protectionKey(item: Protection): MessageKey {
    return `accidents.protection.${item}`;
  }
  protected questionKey(question: 'police' | 'thirdParty' | 'witnesses'): MessageKey {
    return `accidents.${question}`;
  }
  protected knownKey(answer: Known): MessageKey {
    return `accidents.known.${answer}`;
  }
  protected handlingKey(handling: Handling): MessageKey {
    return `accidents.handling.${handling}`;
  }
  protected fieldKey(field: FormField): MessageKey {
    return `accidents.field.${field}`;
  }
  protected formOnlyKey(item: (typeof FORM_ONLY)[number]): MessageKey {
    return `accidents.formOnly.${item}`;
  }

  protected workerName(accident: Accident): string {
    return this.workers().find((worker) => worker.id === accident.workerId)?.displayName ?? '';
  }

  protected when(accident: Accident): string {
    return `${this.i18n.formatLocalDate(accident.happenedOn)} ${accident.happenedAt}`;
  }

  protected label(accident: Accident): string {
    return `${this.workerName(accident)}, ${this.when(accident)}`;
  }

  /** Where the declaration stands; the office decides whether there is one to make. */
  protected status(accident: Accident): { readonly text: string; readonly tone: string } {
    const day = (value: string): string => this.i18n.formatLocalDate(value);
    if (accident.declaredOn !== null)
      return {
        text: this.i18n.t('accidents.status.declared', { date: day(accident.declaredOn) }),
        tone: 'active',
      };
    const due = declareBy(accident);
    if (due === null) return { text: this.i18n.t('accidents.status.first-aid'), tone: 'active' };
    return due < this.today()
      ? { text: this.i18n.t('accidents.status.passed', { date: day(due) }), tone: 'expired' }
      : {
          text: this.i18n.t(
            accident.handling === 'declare' ? 'accidents.status.due' : 'accidents.status.decide',
            { date: day(due) },
          ),
          tone: 'pending',
        };
  }

  /** What the log answers of the insurer's form, in the form's order. */
  protected facts(accident: Accident): { readonly field: FormField; readonly value: string }[] {
    const day = (value: string): string => this.i18n.formatLocalDate(value);
    const started = this.engagement(accident.workerId, accident.happenedOn)?.startsOn;
    const worn = accident.protection.map((item) => this.i18n.t(this.protectionKey(item)));
    const none = this.i18n.t('accidents.notRecorded');
    return [
      { field: '8', value: this.workerName(accident) },
      { field: '16', value: started === undefined ? none : day(started) },
      { field: '21', value: this.when(accident) },
      { field: '22', value: day(accident.toldOn) },
      {
        field: '23',
        value: this.i18n.t(accident.commuting ? 'accidents.commuting' : 'accidents.atWork'),
      },
      { field: '25', value: accident.place },
      { field: '28', value: accident.activity },
      { field: '30', value: accident.event },
      { field: '33', value: this.i18n.t(this.knownKey(accident.police)) },
      { field: '34', value: this.i18n.t(this.knownKey(accident.thirdParty)) },
      { field: '35', value: this.i18n.t(this.knownKey(accident.witnesses)) },
      { field: '45', value: worn.length === 0 ? none : worn.join(', ') },
      { field: '46', value: accident.measures ?? none },
    ];
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const draft = this.draft();
    const editing = this.editing();
    const optional = (value: string): string | null => (value.trim() === '' ? null : value.trim());
    const declare = draft.handling === 'declare';
    const fields = {
      workerId: draft.workerId,
      worksiteId: optional(draft.worksiteId),
      place: draft.place.trim(),
      happenedOn: draft.happenedOn,
      happenedAt: draft.happenedAt,
      toldOn: draft.toldOn,
      commuting: draft.commuting,
      activity: draft.activity.trim(),
      event: draft.event.trim(),
      protection: draft.protection,
      police: draft.police,
      thirdParty: draft.thirdParty,
      witnesses: draft.witnesses,
      measures: optional(draft.measures),
      handling: draft.handling,
      worsenedOn: declare ? optional(draft.worsenedOn) : null,
      declaredOn: declare ? optional(draft.declaredOn) : null,
      insurerReference: declare ? optional(draft.insurerReference) : null,
    };
    await this.run(async () => {
      if (editing === null)
        await this.api.send('POST', '/accidents', { id: this.sendId, ...fields });
      else
        await this.api.send('PUT', `/accidents/${editing.id}`, {
          ...fields,
          version: editing.version,
        });
      this.reset();
      this.message.set({ text: this.i18n.t('accidents.saved'), error: false });
    });
  }

  protected async remove(accident: Accident): Promise<void> {
    if (!window.confirm(this.i18n.t('accidents.confirmRemove', { name: this.label(accident) })))
      return;
    await this.run(async () => {
      await this.api.send('DELETE', `/accidents/${accident.id}`);
      if (this.editing()?.id === accident.id) this.reset();
      this.message.set({ text: this.i18n.t('accidents.removed'), error: false });
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      const log = await this.api.get<{
        enabled: boolean;
        years: number;
        accidents: Accident[];
      }>('/accidents');
      this.accidents.set(log.accidents);
      this.years.set(log.years);
      this.enabled.set(log.enabled);
    } catch (error: unknown) {
      const refusal = error instanceof ApiError ? REFUSALS[error.reason ?? ''] : undefined;
      this.message.set({
        text: this.i18n.t(
          refusal ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'),
        ),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
