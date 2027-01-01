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
import { localToday } from '../shared/today';
import { REQUEST_LANGUAGES, type RequestLanguage } from './chain-request-text';
import { OfficePaper } from './office-paper';
import { ProjectTermRequests } from './project-term-requests';
import type { PublicClaim, PublicContract } from './public-contract-rules';
import {
  lateDays,
  latePayments,
  longestStop,
  noStart,
  partPayment,
  stoppedWorks,
  type StoppedWorks,
  type LatePayment,
} from './public-rights-rules';
import { TERM_LETTERS, termLetter, type TermLetterKind } from './public-term-letter';
import {
  countTerm,
  weatherDays,
  type PublicTerm,
  type PublicTermFacts,
  type Stoppage,
  type TermFacts,
  type WeatherDay,
} from './public-term-rules';
import { documentLines, lateLines, startLines, stopLines, termLines } from './public-term-text';

const EMPTY = {
  count: '',
  unit: '',
  saturdays: 'no',
  letterOn: '',
  startOn: '',
  extraDays: '',
  large: '',
  criterion: 'no',
  balanceOn: '',
};
type Draft = Readonly<Record<keyof typeof EMPTY, string>>;
type Changes = Partial<Omit<PublicTerm, 'projectId' | 'version'>>;
interface ContractAnswer {
  readonly contract: PublicContract | null;
  readonly claims: readonly PublicClaim[];
}
const LOCALES: Readonly<Record<RequestLanguage, string>> = {
  nl: 'nl-BE',
  fr: 'fr-BE',
  en: 'en-GB',
};
/** What an absent record holds, so that a tick or a stop can be saved before the facts are. */
const NOTHING: Required<Changes> = {
  termCount: null,
  termUnit: null,
  saturdays: false,
  startLetterOn: null,
  startOn: null,
  largeWorks: null,
  termCriterion: false,
  extraDays: 0,
  balancePaidOn: null,
  acceptedDays: [],
  stoppages: [],
};
const yes = (value: boolean): string => (value ? 'yes' : 'no');
/** A whole number of days; null when it is not one. */
const wholeDays = (text: string): number | null =>
  /^\d{1,4}$/.test(text) && Number(text) <= 3650 ? Number(text) : null;

/**
 * The term of a public works contract and what the contractor may do when the authority is late
 * (BC97 and BC117, ADRs 0221 and 0222), for administrators: the count with the bad-weather days the
 * authority accepted, the delay and an estimate of the fine, the rights when no start day is set,
 * the works are stopped or a claim stays unpaid, and a letter for each. Flie sends none.
 */
@Component({
  selector: 'flie-public-term',
  imports: [FormField, OfficePaper, ProjectTermRequests, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/sites">← {{ i18n.t('handover.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('publicTerm.title') }}</h1>
        <p class="muted">{{ facts()?.projectLabel }}</p>
        <p class="muted">{{ i18n.t('publicTerm.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (facts(); as facts) {
        <section class="card" aria-labelledby="term-status">
          <h2 id="term-status">{{ i18n.t('publicTerm.status') }}</h2>
          @if (lines().length > 0) {
            <ul data-term>
              @for (line of lines(); track line) {
                <li>{{ line }}</li>
              }
            </ul>
          } @else {
            <p>{{ i18n.t('publicTerm.none') }}</p>
          }
          <p class="muted small">{{ i18n.t('publicTerm.law') }}</p>
        </section>

        @if (rights().length > 0) {
          <section class="card" aria-labelledby="term-rights">
            <h2 id="term-rights">{{ i18n.t('publicRights.title') }}</h2>
            <ul data-rights>
              @for (line of rights(); track line) {
                <li>{{ line }}</li>
              }
            </ul>
            @for (claim of unpaid(); track claim.id) {
              <flie-form-field
                [name]="'notice-' + claim.id"
                kind="date"
                [label]="i18n.t('publicRights.noticeOn', { label: claim.label })"
                [hint]="i18n.t('publicRights.noticeHint')"
                [min]="claim.receivedOn"
                [max]="today()"
                [value]="claim.slowNoticeOn ?? ''"
                (valueChange)="notices.set({ id: claim.id, day: $event })"
              />
              <p>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="run.busy()"
                  [attr.aria-label]="i18n.t('publicRights.noticeSave', { label: claim.label })"
                  (click)="saveNotice(claim)"
                >
                  {{ i18n.t('common.save') }}
                </button>
              </p>
            }
            <p class="notice small" role="note">{{ i18n.t('publicRights.lawyer') }}</p>
            <p class="muted small">{{ i18n.t('publicRights.law') }}</p>
          </section>
        }

        <section class="card" aria-labelledby="term-facts">
          <h2 id="term-facts">{{ i18n.t('publicTerm.facts') }}</h2>
          <form class="form" (submit)="save($event)">
            <flie-form-field
              name="count"
              mode="decimal"
              [label]="i18n.t('publicTerm.count')"
              [max]="4"
              [value]="draft().count"
              (valueChange)="set('count', $event)"
            />
            <flie-form-field
              name="unit"
              kind="select"
              [label]="i18n.t('publicTerm.unit')"
              [options]="units()"
              [value]="draft().unit"
              (valueChange)="set('unit', $event)"
            />
            <flie-form-field
              name="letter-on"
              kind="date"
              [label]="i18n.t('publicTerm.letterOn')"
              [max]="today()"
              [value]="draft().letterOn"
              (valueChange)="set('letterOn', $event)"
            />
            <flie-form-field
              name="start-on"
              kind="date"
              [label]="i18n.t('publicTerm.startOn')"
              [hint]="i18n.t('publicTerm.startHint')"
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
              [label]="i18n.t('publicTerm.extraDays')"
              [hint]="i18n.t('publicTerm.extraHint')"
              [max]="4"
              [value]="draft().extraDays"
              (valueChange)="set('extraDays', $event)"
            />
            <flie-form-field
              name="criterion"
              kind="select"
              [label]="i18n.t('publicTerm.criterion')"
              [options]="answers()"
              [value]="draft().criterion"
              (valueChange)="set('criterion', $event)"
            />
            <flie-form-field
              name="large"
              kind="select"
              [label]="i18n.t('publicTerm.large')"
              [hint]="i18n.t('publicTerm.largeHint')"
              [options]="known()"
              [value]="draft().large"
              (valueChange)="set('large', $event)"
            />
            <flie-form-field
              name="balance-on"
              kind="date"
              [label]="i18n.t('publicTerm.balanceOn')"
              [max]="today()"
              [value]="draft().balanceOn"
              (valueChange)="set('balanceOn', $event)"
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

        @if (facts.term?.startOn) {
          <section class="card" aria-labelledby="term-weather">
            <h2 id="term-weather">{{ i18n.t('publicTerm.weather') }}</h2>
            @if (facts.term?.termUnit !== 'working') {
              <p>{{ i18n.t('publicTerm.weatherCalendar') }}</p>
            } @else {
              <p class="muted small">{{ i18n.t('publicTerm.weatherHint') }}</p>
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
                      <span>{{ i18n.t('publicTerm.accepted', { day: day(one.day) }) }}</span>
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
                  [min]="facts.term?.startOn ?? null"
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
        }

        <section class="card" aria-labelledby="term-stops">
          <h2 id="term-stops">{{ i18n.t('publicTerm.stops') }}</h2>
          <p class="muted small">{{ i18n.t('publicTerm.stopsHint') }}</p>
          <ul class="rows">
            @for (stop of facts.term?.stoppages ?? []; track stop.from) {
              <li class="row" data-stop>
                <div class="row-main">{{ stopText(stop) }}</div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="i18n.t('publicTerm.stopChange', { day: day(stop.from) })"
                    (click)="stopDraft.set(stop)"
                  >
                    {{ i18n.t('office.change') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="run.busy()"
                    [attr.aria-label]="i18n.t('publicTerm.stopRemove', { day: day(stop.from) })"
                    (click)="removeStop(stop.from)"
                  >
                    {{ i18n.t('office.remove') }}
                  </button>
                </div>
              </li>
            }
          </ul>
          <form class="form" (submit)="saveStop($event)">
            <flie-form-field
              name="stop-from"
              kind="date"
              [label]="i18n.t('publicTerm.stopFrom')"
              [required]="true"
              [max]="today()"
              [value]="stopDraft().from"
              (valueChange)="setStop({ from: $event })"
            />
            <flie-form-field
              name="stop-until"
              kind="date"
              [label]="i18n.t('publicTerm.stopUntil')"
              [hint]="i18n.t('publicTerm.stopUntilHint')"
              [max]="today()"
              [value]="stopDraft().restartedOn ?? ''"
              (valueChange)="setStop({ restartedOn: $event || null })"
            />
            <p>
              <button type="submit" class="btn btn-secondary" [disabled]="run.busy()">
                {{ i18n.t('publicTerm.stopSave') }}
              </button>
            </p>
          </form>
        </section>

        @if (letters().length > 0) {
          <section class="card" aria-labelledby="term-letters">
            <h2 id="term-letters">{{ i18n.t('publicTerm.letters') }}</h2>
            <p class="muted small">{{ i18n.t('publicTerm.lettersHint') }}</p>
            <flie-form-field
              name="letter"
              kind="select"
              [label]="i18n.t('publicTerm.letter')"
              [options]="letters()"
              [value]="kind()"
              (valueChange)="chosenKind.set($event)"
            />
            <flie-form-field
              name="language"
              kind="select"
              [label]="i18n.t('publicAdvance.language')"
              [options]="languages()"
              [value]="language()"
              (valueChange)="setLanguage($event)"
            />
            <flie-office-paper
              [label]="i18n.t('publicTerm.letter')"
              [paragraphs]="paper()"
              [attr.lang]="language()"
            />
          </section>
        }

        @if (facts.term; as term) {
          <flie-project-term-requests
            [projectId]="id()"
            [extraDays]="term.extraDays"
            [authority]="true"
          />
        }
      }
    </div>
  `,
})
export class PublicTermPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly facts = signal<PublicTermFacts | null>(null);
  private readonly contract = signal<PublicContract | null>(null);
  private readonly claims = signal<readonly PublicClaim[]>([]);
  protected readonly draft = signal<Draft>(EMPTY);
  /** Whether the form follows what is stored; a tick or a stop leaves what is typed in it. */
  private refill = true;
  protected readonly otherDay = signal('');
  protected readonly stopDraft = signal<Stoppage>({ from: '', restartedOn: null });
  /** The day typed for a claim's notice, until it is saved. */
  protected readonly notices = signal<{ readonly id: string; readonly day: string } | null>(null);
  protected readonly chosenKind = signal('');
  private readonly chosenLanguage = signal<RequestLanguage | null>(null);
  protected readonly language = computed(() => this.chosenLanguage() ?? this.i18n.language());
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  /** The stored facts with their term; null while nothing is recorded. */
  private readonly recorded = computed((): (TermFacts & PublicTermFacts) | null => {
    const facts = this.facts();
    return facts === null || facts.term === null ? null : { ...facts, term: facts.term };
  });
  private readonly count = computed(() => {
    const facts = this.recorded();
    return facts === null ? null : countTerm(facts, this.today());
  });
  protected readonly weather = computed(() => {
    const facts = this.recorded();
    return facts === null ? [] : weatherDays(facts);
  });
  protected readonly lines = computed(() => {
    const [facts, contract] = [this.recorded(), this.contract()];
    return facts === null || contract === null || this.count() === null
      ? []
      : termLines(facts, contract, facts.valueCents, this.today(), this.i18n);
  });
  private readonly late = computed(() => {
    const contract = this.contract();
    // Arts. 69 and 95 do not reach a public undertaking, so no payment period is known.
    return contract === null || contract.buyer === 'undertaking'
      ? []
      : latePayments(this.claims(), contract, this.today());
  });
  protected readonly unpaid = computed(() =>
    this.late()
      .map(({ claim }) => claim)
      .filter(({ paidOn }) => paidOn === null),
  );
  protected readonly rights = computed(() => {
    const [facts, contract, today] = [this.facts(), this.contract(), this.today()];
    if (facts === null || contract === null) return [];
    const recorded = this.recorded();
    const lines = [
      ...startLines(contract.concludedOn, facts.term, facts.valueCents, today, this.i18n),
      ...(recorded === null ? [] : stopLines(recorded, today, this.i18n)),
      ...(contract.buyer === 'undertaking'
        ? []
        : lateLines(this.claims(), contract, this.count(), today, this.i18n)),
    ];
    return lines.length === 0 ? [] : [...lines, ...documentLines(contract, this.i18n)];
  });

  protected readonly units = computed(() =>
    this.choices([
      ['', 'records.unknown'],
      ['working', 'publicTerm.unit.working'],
      ['calendar', 'publicTerm.unit.calendar'],
    ]),
  );
  protected readonly answers = computed(() =>
    this.choices([
      ['no', 'publicAdvance.no'],
      ['yes', 'publicAdvance.yes'],
    ]),
  );
  protected readonly known = computed(() => [
    ...this.choices([['', 'records.unknown']]),
    ...this.answers(),
  ]);
  protected readonly languages = computed((): FieldOption[] =>
    REQUEST_LANGUAGES.map((value) => ({ value, label: this.i18n.t(`chain.request.${value}`) })),
  );

  /** Only the letters the facts give a reason for. */
  protected readonly letters = computed((): FieldOption[] =>
    TERM_LETTERS.filter((kind) => this.applies(kind)).map((value) => ({
      value,
      label: this.i18n.t(`publicTerm.letter.${value}`),
    })),
  );
  protected readonly kind = computed(() => {
    const options = this.letters();
    return (options.find(({ value }) => value === this.chosenKind()) ?? options[0])?.value ?? '';
  });
  protected readonly paper = computed((): readonly string[] => {
    const kind = TERM_LETTERS.find((one) => one === this.kind());
    const [facts, contract, today] = [this.facts(), this.contract(), this.today()];
    if (kind === undefined || facts === null || contract === null) return [];
    const language = this.language();
    const format = new Intl.DateTimeFormat(LOCALES[language], {
      dateStyle: 'long',
      timeZone: 'UTC',
    });
    const long = (day: string): string => format.format(new Date(`${day}T00:00:00Z`));
    const span = ({ from, restartedOn }: Stoppage): string =>
      `${long(from)} – ${restartedOn === null ? '…' : long(restartedOn)}`;
    // One letter for every claim still without a notice, from the first day that is safe for all.
    const unpaid = this.toNotify();
    const slowFrom =
      unpaid
        .map((one) => one.slowFrom ?? '')
        .sort()
        .at(-1) ?? null;
    const stops = facts.term?.stoppages ?? [];
    const details: Readonly<
      Record<TermLetterKind, { items?: string[]; on?: string | null; count?: number | null }>
    > = {
      weather: { items: this.weatherItems(long) },
      'more-time': { on: this.count()?.endsOn ?? null },
      'fine-back': {},
      slow: { items: unpaid.map(({ claim }) => this.claimText(claim, long)), on: slowFrom },
      'late-time': {
        items: this.late()
          .filter(({ claim, thirtyEnds }) => (claim.paidOn ?? today) > thirtyEnds)
          .map(({ claim }) => this.claimText(claim, long)),
        count: lateDays(this.late(), today),
      },
      stop: { items: stops.map(span), count: this.stopped()?.days ?? null },
      'part-payment': {
        items: stops.filter((stop) => partPayment({ stoppages: [stop] }, today)).map(span),
      },
      end: { on: noStart(contract.concludedOn, facts.term, facts.valueCents, today)?.limitOn },
    };
    const { items = [], on = null, count = null } = details[kind];
    return termLetter(
      {
        kind,
        company: this.company.name(),
        authority: contract.authority,
        reference: contract.reference,
        project: facts.projectLabel,
        day: long(today),
        items,
        on: on === null ? null : long(on),
        count,
      },
      language,
    );
  });

  ngOnInit(): void {
    void this.run.do(() => Promise.resolve());
  }

  /** The claims past the thirty days that wait for a notice (art. 70). */
  private toNotify(): LatePayment<PublicClaim>[] {
    return this.late().filter(
      ({ slowFrom, thirtyEnds, noticeSent }) =>
        slowFrom !== null && !noticeSent && thirtyEnds < this.today(),
    );
  }

  private stopped(): StoppedWorks | null {
    const facts = this.recorded();
    return facts === null ? null : stoppedWorks(facts, this.count()?.endsOn ?? null, this.today());
  }

  private applies(kind: TermLetterKind): boolean {
    const [facts, count, today] = [this.facts(), this.count(), this.today()];
    const running = count === null || today <= count.endsOn;
    const term = facts?.term ?? null;
    switch (kind) {
      case 'weather':
        return (count?.open.length ?? 0) > 0;
      case 'more-time':
        return count !== null && running && this.contract()?.completedOn === null;
      case 'fine-back':
        return term?.balancePaidOn != null;
      case 'slow':
        return this.toNotify().length > 0;
      case 'late-time':
        return running && lateDays(this.late(), today) > 0;
      case 'stop':
        return this.stopped()?.damages === true;
      case 'part-payment':
        return term !== null && longestStop(term, today) > 0 && partPayment(term, today);
      case 'end':
        return (
          noStart(this.contract()?.concludedOn ?? null, term, facts?.valueCents ?? null, today)
            ?.open === true
        );
    }
  }

  /** The days to accept; how long work was impossible is left open where nobody recorded it. */
  private weatherItems(long: (day: string) => string): string[] {
    const facts = this.recorded();
    if (facts === null) return [];
    const unknown = new Set(
      weatherDays(facts)
        .filter(({ minutes, whole }) => minutes === null && !whole)
        .map(({ day }) => day),
    );
    return (this.count()?.open ?? []).map((day) =>
      unknown.has(day) ? `${long(day)} (… h)` : long(day),
    );
  }

  /** A claim in a letter: its own name and the day the authority received it, in no language. */
  private claimText({ label, receivedOn }: PublicClaim, long: (day: string) => string): string {
    return `${label} (${long(receivedOn)})`;
  }

  private choices(rows: readonly (readonly [string, MessageKey])[]): FieldOption[] {
    return rows.map(([value, key]) => ({ value, label: this.i18n.t(key) }));
  }

  protected day(date: string): string {
    return this.i18n.formatLocalDate(date);
  }
  protected weatherText(one: WeatherDay): string {
    const length =
      one.sites.length === 0
        ? 'publicTerm.weather.manual'
        : one.whole
          ? 'publicTerm.weather.whole'
          : one.minutes === null
            ? 'publicTerm.weather.unknown'
            : null;
    const hours = new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 1 }).format(
      (one.minutes ?? 0) / 60,
    );
    return [
      ...one.sites,
      length === null ? this.i18n.t('publicTerm.weather.hours', { hours }) : this.i18n.t(length),
      ...(one.proposed || one.sites.length === 0 ? [] : [this.i18n.t('publicTerm.weather.short')]),
    ].join(' · ');
  }
  protected stopText({ from, restartedOn }: Stoppage): string {
    return restartedOn === null
      ? this.i18n.t('publicTerm.stopLasts', { from: this.day(from) })
      : this.i18n.t('publicTerm.stopLine', { from: this.day(from), day: this.day(restartedOn) });
  }

  protected set(field: keyof Draft, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }
  protected setStop(change: Partial<Stoppage>): void {
    this.stopDraft.update((stop) => ({ ...stop, ...change }));
  }
  protected setLanguage(value: string): void {
    this.chosenLanguage.set(REQUEST_LANGUAGES.find((language) => language === value) ?? null);
  }

  /** Saves the stored facts with these changes over the version read. */
  private store(changes: Changes, refill = false): Promise<boolean> {
    const term = this.facts()?.term ?? null;
    const { projectId, version, ...stored } = term ?? { ...NOTHING, projectId: '', version: 0 };
    if (refill) this.refill = true;
    return this.run.do(
      () =>
        this.api.send('PUT', `/projects/${projectId || this.id()}/public-term`, {
          ...stored,
          ...changes,
          version,
        }),
      'records.saved',
    );
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const typed = draft.count.trim();
    const termCount = typed === '' ? null : wholeDays(typed);
    const extraDays = wholeDays(draft.extraDays.trim() || '0');
    if ((typed !== '' && !termCount) || extraDays === null) {
      this.run.message.set({ text: this.i18n.t('publicTerm.badValue'), error: true });
      return;
    }
    if ((termCount === null) !== (draft.unit === '')) {
      this.run.message.set({ text: this.i18n.t('publicTerm.badLength'), error: true });
      return;
    }
    void this.store(
      {
        termCount,
        termUnit: (draft.unit || null) as PublicTerm['termUnit'],
        saturdays: draft.saturdays === 'yes',
        startLetterOn: draft.letterOn || null,
        startOn: draft.startOn || null,
        extraDays,
        largeWorks: draft.large === '' ? null : draft.large === 'yes',
        termCriterion: draft.criterion === 'yes',
        balancePaidOn: draft.balanceOn || null,
      },
      true,
    );
  }

  protected accept(day: string, accepted: boolean): void {
    const days = this.facts()?.term?.acceptedDays ?? [];
    const others = days.filter((one) => one !== day);
    void this.store({ acceptedDays: accepted ? [...others, day] : others });
  }
  protected async acceptOther(event: Event): Promise<void> {
    event.preventDefault();
    const days = this.facts()?.term?.acceptedDays ?? [];
    if (await this.store({ acceptedDays: [...days, this.otherDay()] })) this.otherDay.set('');
  }

  protected async saveStop(event: Event): Promise<void> {
    event.preventDefault();
    const stop = this.stopDraft();
    const others = (this.facts()?.term?.stoppages ?? []).filter(({ from }) => from !== stop.from);
    if (await this.store({ stoppages: [...others, stop] }))
      this.stopDraft.set({ from: '', restartedOn: null });
  }
  protected removeStop(day: string): void {
    const stops = this.facts()?.term?.stoppages ?? [];
    void this.store({ stoppages: stops.filter(({ from }) => from !== day) });
  }

  protected saveNotice(claim: PublicClaim): void {
    const typed = this.notices();
    const slowNoticeOn = typed?.id === claim.id ? typed.day || null : claim.slowNoticeOn;
    const { id, ...facts } = claim;
    void this.run.do(
      () => this.api.send('PUT', `/public-claims/${id}`, { ...facts, slowNoticeOn }),
      'records.saved',
    );
  }

  protected remove(): void {
    if (!window.confirm(this.i18n.t('publicTerm.confirmRemove'))) return;
    this.refill = true;
    void this.run.do(
      () => this.api.send('DELETE', `/projects/${this.id()}/public-term`),
      'records.removed',
    );
  }

  private async load(): Promise<void> {
    const project = `/projects/${this.id()}`;
    const [facts, { contract, claims }] = await Promise.all([
      this.api.get<PublicTermFacts>(`${project}/public-term`),
      this.api.get<ContractAnswer>(`${project}/public-contract`),
    ]);
    const failed = this.run.message()?.error === true;
    this.facts.set(facts);
    this.contract.set(contract);
    this.claims.set(claims);
    this.notices.set(null);
    // A refused save keeps what was typed.
    if (!this.refill || failed) return;
    this.refill = false;
    const { term } = facts;
    this.draft.set(
      term === null
        ? EMPTY
        : {
            count: term.termCount === null ? '' : String(term.termCount),
            unit: term.termUnit ?? '',
            saturdays: yes(term.saturdays),
            letterOn: term.startLetterOn ?? '',
            startOn: term.startOn ?? '',
            extraDays: term.extraDays === 0 ? '' : String(term.extraDays),
            large: term.largeWorks === null ? '' : yes(term.largeWorks),
            criterion: yes(term.termCriterion),
            balanceOn: term.balancePaidOn ?? '',
          },
    );
  }
}
