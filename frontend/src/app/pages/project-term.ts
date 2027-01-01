import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { FormField, type FieldOption } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { formatEuro } from '../shared/expense-receipts';
import { amountText } from '../shared/quotations';
import { localToday } from '../shared/today';
import { parseCents } from './register-form';
import { ProjectTermLetter } from './project-term-letter';
import { ProjectTermRequests } from './project-term-requests';
import {
  delayCost,
  privateTermLines,
  type ProjectTerm,
  type ProjectTermFacts,
} from './project-term-rules';
import { weatherDays, type WeatherDay } from './public-term-rules';

const EMPTY = {
  count: '',
  unit: '',
  startOn: '',
  saturdays: 'no',
  extraDays: '',
  completedOn: '',
  delayEuro: '',
  delayUnit: 'calendar',
  delayMax: '',
};
type Draft = Readonly<Record<keyof typeof EMPTY, string>>;
/** A whole number of days; null when it is not one. */
const wholeDays = (text: string): number | null =>
  /^\d{1,4}$/.test(text) && Number(text) <= 3650 ? Number(text) : null;

/**
 * The days of the term in a contract with a private customer (BC97, ADR 0222 amendment of 1 January
 * 2027), for administrators: the count, with the recorded bad weather the customer accepted. The
 * contract decides what counts; a public works contract has its own page, with the decree's rules.
 */
@Component({
  selector: 'flie-project-term',
  imports: [FormField, ProjectTermLetter, ProjectTermRequests, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/sites">← {{ i18n.t('handover.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('projectTerm.title') }}</h1>
        <p class="muted">{{ facts()?.projectLabel }}</p>
        <p class="muted">{{ i18n.t('projectTerm.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (facts(); as facts) {
        @if (facts.publicContract) {
          <p class="notice" role="note">
            {{ i18n.t('projectTerm.public') }}
            <a [routerLink]="['/projects', id(), 'public-term']">{{
              i18n.t('publicTerm.title')
            }}</a>
          </p>
        } @else {
          <section class="card" aria-labelledby="term-status">
            <h2 id="term-status">{{ i18n.t('publicTerm.status') }}</h2>
            @if (lines().length > 0) {
              <ul data-term>
                @for (line of lines(); track line) {
                  <li>{{ line }}</li>
                }
              </ul>
              @if (cost(); as cost) {
                <p data-delay-cost>{{ cost }}</p>
                <p class="muted small">{{ i18n.t('projectTerm.cost.hint') }}</p>
              }
            } @else {
              <p>{{ i18n.t('publicTerm.none') }}</p>
            }
          </section>

          <section class="card" aria-labelledby="term-facts">
            <h2 id="term-facts">{{ i18n.t('projectTerm.facts') }}</h2>
            <form class="form" (submit)="save($event)">
              <flie-form-field
                name="count"
                mode="decimal"
                [label]="i18n.t('publicTerm.count')"
                [required]="true"
                [max]="4"
                [value]="draft().count"
                (valueChange)="set('count', $event)"
              />
              <flie-form-field
                name="unit"
                kind="select"
                [label]="i18n.t('publicTerm.unit')"
                [required]="true"
                [options]="units()"
                [value]="draft().unit"
                (valueChange)="set('unit', $event)"
              />
              <flie-form-field
                name="start-on"
                kind="date"
                [label]="i18n.t('publicTerm.startOn')"
                [hint]="i18n.t('publicTerm.startHint')"
                [required]="true"
                [value]="draft().startOn"
                (valueChange)="set('startOn', $event)"
              />
              <flie-form-field
                name="saturdays"
                kind="select"
                [label]="i18n.t('publicTerm.saturdays')"
                [options]="answers()"
                [value]="draft().saturdays"
                (valueChange)="set('saturdays', $event)"
              />
              <flie-form-field
                name="extra-days"
                mode="decimal"
                [label]="i18n.t('projectTerm.extraDays')"
                [hint]="i18n.t('publicTerm.extraHint')"
                [max]="4"
                [value]="draft().extraDays"
                (valueChange)="set('extraDays', $event)"
              />
              <flie-form-field
                name="completed-on"
                kind="date"
                [label]="i18n.t('projectTerm.completedOn')"
                [hint]="i18n.t('projectTerm.completedHint')"
                [min]="draft().startOn || null"
                [max]="today()"
                [value]="draft().completedOn"
                (valueChange)="set('completedOn', $event)"
              />
              <flie-form-field
                name="delay-euro"
                mode="decimal"
                [label]="i18n.t('projectTerm.delayEuro')"
                [hint]="i18n.t('projectTerm.delayHint')"
                [max]="12"
                [value]="draft().delayEuro"
                (valueChange)="set('delayEuro', $event)"
              />
              <flie-form-field
                name="delay-unit"
                kind="select"
                [label]="i18n.t('projectTerm.delayUnit')"
                [options]="delayUnits()"
                [value]="draft().delayUnit"
                (valueChange)="set('delayUnit', $event)"
              />
              <flie-form-field
                name="delay-max"
                mode="decimal"
                [label]="i18n.t('projectTerm.delayMax')"
                [hint]="i18n.t('projectTerm.delayMaxHint')"
                [max]="12"
                [value]="draft().delayMax"
                (valueChange)="set('delayMax', $event)"
              />
              <p>
                <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                  {{ i18n.t('common.save') }}
                </button>
                @if (facts.term !== null) {
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="run.busy()"
                    (click)="remove()"
                  >
                    {{ i18n.t('records.remove') }}
                  </button>
                }
              </p>
            </form>
          </section>

          @if (facts.term; as term) {
            <section class="card" aria-labelledby="term-weather">
              <h2 id="term-weather">{{ i18n.t('publicTerm.weather') }}</h2>
              @if (term.termUnit === 'calendar') {
                <p>{{ i18n.t('projectTerm.weatherCalendar') }}</p>
              } @else {
                <p class="muted small">{{ i18n.t('projectTerm.weatherHint') }}</p>
                <ul class="rows">
                  @for (one of weather(); track one.day) {
                    <li class="row" data-weather>
                      <label class="check">
                        <input
                          type="checkbox"
                          [checked]="one.accepted"
                          [disabled]="run.busy()"
                          (change)="accept(one.day, $any($event.target).checked)"
                        />
                        <span>{{
                          i18n.t('publicTerm.accepted', { day: i18n.formatLocalDate(one.day) })
                        }}</span>
                      </label>
                      <span class="small muted">{{ weatherText(one) }}</span>
                    </li>
                  } @empty {
                    <li>{{ i18n.t('publicTerm.weatherNone') }}</li>
                  }
                </ul>
                <form class="form" (submit)="acceptOther($event)">
                  <flie-form-field
                    name="other-day"
                    kind="date"
                    [label]="i18n.t('publicTerm.weatherOther')"
                    [required]="true"
                    [min]="term.startOn"
                    [max]="today()"
                    [value]="otherDay()"
                    (valueChange)="otherDay.set($event)"
                  />
                  <p>
                    <button type="submit" class="btn btn-secondary" [disabled]="run.busy()">
                      {{ i18n.t('publicTerm.weatherAdd') }}
                    </button>
                  </p>
                </form>
              }
            </section>
            <flie-project-term-letter
              [projectId]="id()"
              [facts]="facts"
              [today]="today()"
              [requests]="requests.own()"
              (noted)="requests.note($event)"
            />
            <flie-project-term-requests
              #requests
              [projectId]="id()"
              [extraDays]="term.extraDays"
              [extras]="facts.extras"
            />
          }
        }
      }
    </div>
  `,
})
export class ProjectTermPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly facts = signal<ProjectTermFacts | null>(null);
  protected readonly draft = signal<Draft>(EMPTY);
  /** Whether the form follows what is stored; a tick leaves what is typed in it. */
  private refill = true;
  protected readonly otherDay = signal('');
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  protected readonly lines = computed(() => {
    const facts = this.facts();
    return facts === null ? [] : privateTermLines(facts, this.today(), this.i18n);
  });
  protected readonly cost = computed(() => {
    const facts = this.facts();
    const cost = facts === null ? null : delayCost(facts, this.today());
    const term = facts?.term;
    if (cost === null || !term?.delayCents) return null;
    const unit = term.delayUnit === 'working' ? 'working' : 'calendar';
    return this.i18n.t(cost.capped ? 'projectTerm.cost.capped' : `projectTerm.cost.${unit}`, {
      days: cost.days,
      rate: formatEuro(term.delayCents, this.i18n.locale()),
      total: formatEuro(cost.cents, this.i18n.locale()),
    });
  });
  protected readonly weather = computed(() => {
    const facts = this.facts();
    return facts === null || facts.term === null
      ? []
      : weatherDays({ ...facts, term: { ...facts.term, stoppages: [] } });
  });
  protected readonly units = computed(() =>
    this.choices([
      ['', 'records.unknown'],
      ['working', 'publicTerm.unit.working'],
      ['calendar', 'publicTerm.unit.calendar'],
    ]),
  );
  protected readonly delayUnits = computed(() =>
    this.choices([
      ['calendar', 'publicTerm.unit.calendar'],
      ['working', 'publicTerm.unit.working'],
    ]),
  );
  protected readonly answers = computed(() =>
    this.choices([
      ['no', 'publicAdvance.no'],
      ['yes', 'publicAdvance.yes'],
    ]),
  );

  ngOnInit(): void {
    void this.run.do(() => Promise.resolve());
  }

  private choices(rows: readonly (readonly [string, MessageKey])[]): FieldOption[] {
    return rows.map(([value, key]) => ({ value, label: this.i18n.t(key) }));
  }

  protected weatherText({ sites, whole, minutes }: WeatherDay): string {
    const hours = new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 1 }).format(
      (minutes ?? 0) / 60,
    );
    const length =
      sites.length === 0
        ? this.i18n.t('publicTerm.weather.manual')
        : whole
          ? this.i18n.t('publicTerm.weather.whole')
          : minutes === null
            ? this.i18n.t('publicTerm.weather.unknown')
            : this.i18n.t('publicTerm.weather.hours', { hours });
    return [...sites, length].join(' · ');
  }

  protected set(field: keyof Draft, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  private put(body: Omit<ProjectTerm, 'projectId' | 'version'>): Promise<boolean> {
    const version = this.facts()?.term?.version ?? 0;
    return this.run.do(
      () => this.api.send('PUT', `/projects/${this.id()}/term`, { ...body, version }),
      'records.saved',
    );
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const termCount = wholeDays(draft.count.trim());
    const extraDays = wholeDays(draft.extraDays.trim() || '0');
    if (!termCount || extraDays === null) {
      this.run.message.set({ text: this.i18n.t('publicTerm.badValue'), error: true });
      return;
    }
    if (draft.unit !== 'working' && draft.unit !== 'calendar') {
      this.run.message.set({ text: this.i18n.t('publicTerm.badLength'), error: true });
      return;
    }
    const [delayEuro, delayMax] = [draft.delayEuro.trim(), draft.delayMax.trim()];
    const delayCents = delayEuro === '' ? null : parseCents(delayEuro);
    const delayMaxCents = delayMax === '' ? null : parseCents(delayMax);
    // An amount that is no number or zero, or a maximum without an amount per day.
    if ((delayEuro !== '' && !delayCents) || (delayMax !== '' && !(delayMaxCents && delayCents))) {
      this.run.message.set({ text: this.i18n.t('projectTerm.badAmount'), error: true });
      return;
    }
    this.refill = true;
    void this.put({
      termCount,
      termUnit: draft.unit,
      saturdays: draft.saturdays === 'yes',
      startOn: draft.startOn,
      extraDays,
      completedOn: draft.completedOn || null,
      acceptedDays: this.facts()?.term?.acceptedDays ?? [],
      delayCents,
      delayUnit:
        delayCents === null ? null : draft.delayUnit === 'working' ? 'working' : 'calendar',
      delayMaxCents,
    });
  }

  protected accept(day: string, accepted: boolean): Promise<boolean> {
    const term = this.facts()?.term ?? null;
    if (term === null) return Promise.resolve(false);
    const others = term.acceptedDays.filter((one) => one !== day);
    // `put` sets the version; the server takes the project from the path.
    return this.put({ ...term, acceptedDays: accepted ? [...others, day] : others });
  }
  protected async acceptOther(event: Event): Promise<void> {
    event.preventDefault();
    if (await this.accept(this.otherDay(), true)) this.otherDay.set('');
  }

  protected remove(): void {
    if (!window.confirm(this.i18n.t('projectTerm.confirmRemove'))) return;
    this.refill = true;
    void this.run.do(
      () => this.api.send('DELETE', `/projects/${this.id()}/term`),
      'records.removed',
    );
  }

  private async load(): Promise<void> {
    const facts = await this.api.get<ProjectTermFacts>(`/projects/${this.id()}/term`);
    const failed = this.run.message()?.error === true;
    this.facts.set(facts);
    // A refused save keeps what was typed.
    if (!this.refill || failed) return;
    this.refill = false;
    const { term } = facts;
    this.draft.set(
      term === null
        ? EMPTY
        : {
            count: String(term.termCount),
            unit: term.termUnit,
            startOn: term.startOn,
            saturdays: term.saturdays ? 'yes' : 'no',
            extraDays: term.extraDays === 0 ? '' : String(term.extraDays),
            completedOn: term.completedOn ?? '',
            delayEuro: term.delayCents ? amountText(term.delayCents) : '',
            delayUnit: term.delayUnit ?? 'calendar',
            delayMax: term.delayMaxCents ? amountText(term.delayMaxCents) : '',
          },
    );
  }
}
