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
import { Api, ApiError } from '../api/api';
import type { Employer, VehicleView, Worker } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { localToday } from '../shared/today';
import {
  ANSWERS,
  commissionUntil,
  notTheQuestion,
  plannedDays,
  planPeriods,
  QUESTIONS,
  readings,
  THROUGH,
  yearBack,
  type Answer,
  type Answers,
  type FirstAnswers,
  type PlannedDays,
  type PlannedShift,
  type Question,
  type Reading,
  type Through,
} from './nine-points-rules';
import type { WorkerItem } from './office-rules';
import { PrintButton } from './print-button';

/** Something of the company's that the person has or had in the period. */
interface Lent {
  readonly id: string;
  readonly name: string;
}

const FIRST = ['ownEmployee', 'family', 'sector'] as const;

/**
 * The nine points for a self-employed person in the crew, on one sheet to print (BC85, ADR 0160).
 * Administrators only. The answers stay in this page's memory: nothing is stored or sent. Flie
 * counts, shows what it knows beside three points, and gives no finding.
 */
@Component({
  selector: 'flie-nine-points',
  imports: [PrintButton, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .nowrap {
      white-space: nowrap;
    }
  `,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/workers">← {{ i18n.t('workers.title') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('ninePoints.title') }}</h1>
      </header>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (person(); as one) {
        <p>{{ i18n.t('ninePoints.intro') }}</p>
        <p class="notice small">{{ i18n.t('ninePoints.notStored') }}</p>
        <section class="card" aria-labelledby="nine-first">
          <h2 id="nine-first">{{ i18n.t('ninePoints.first') }}</h2>
          <div class="field">
            <label class="field-label" for="nine-through">{{
              i18n.t('ninePoints.through', { company: one.employer })
            }}</label>
            <select id="nine-through" (change)="set('through', $any($event.target).value)">
              @for (option of throughOptions; track option) {
                <option [value]="option">{{ throughLabel(option) }}</option>
              }
            </select>
          </div>
          @if (reason() !== 'employee') {
            @for (question of firstQuestions; track question) {
              <div class="field">
                <label class="field-label" [for]="'nine-' + question">{{
                  i18n.t(firstKey(question))
                }}</label>
                <select
                  [id]="'nine-' + question"
                  (change)="set(question, $any($event.target).value)"
                >
                  @for (option of answerOptions; track option) {
                    <option [value]="option">{{ answerLabel(option) }}</option>
                  }
                </select>
              </div>
            }
            <div class="field">
              <label class="field-label" for="nine-start">{{ i18n.t('ninePoints.start') }}</label>
              <input
                id="nine-start"
                type="date"
                aria-describedby="nine-start-hint"
                [value]="startsOn()"
                (change)="startsOn.set($any($event.target).value)"
              />
              <p id="nine-start-hint" class="small muted">{{ i18n.t('ninePoints.startHint') }}</p>
            </div>
          }
        </section>
        @if (reason() === 'employee') {
          <p class="notice" role="status">{{ i18n.t('ninePoints.reason.employee') }}</p>
        } @else {
          @if (reason() === null) {
            <section class="card" aria-labelledby="nine-points">
              <h2 id="nine-points">{{ i18n.t('ninePoints.points') }}</h2>
              <p class="small">{{ i18n.t('ninePoints.pointsHint') }}</p>
              @for (question of questions; track question) {
                <div class="field">
                  <label class="field-label" [for]="'nine-' + question">{{
                    questionText(question)
                  }}</label>
                  <select
                    [id]="'nine-' + question"
                    (change)="answer(question, $any($event.target).value)"
                  >
                    @for (option of answerOptions; track option) {
                      <option [value]="option">{{ answerLabel(option) }}</option>
                    }
                  </select>
                </div>
              }
            </section>
            @if (lent().length > 0) {
              <fieldset class="card">
                <legend>{{ i18n.t('ninePoints.rentedLegend') }}</legend>
                @for (thing of lent(); track thing.id) {
                  <label class="choice">
                    <input type="checkbox" (change)="toggleRented(thing.id)" />
                    {{ thing.name }}
                  </label>
                }
              </fieldset>
            }
          }
          <flie-print-button [sheet]="sheet" />
          <article class="print-sheet" #sheet tabindex="0" aria-labelledby="nine-sheet">
            <h2 id="nine-sheet">{{ i18n.t('ninePoints.sheet') }}</h2>
            <p>
              {{ company.name() }}<br />{{ one.worker.displayName }} ({{ one.employer }})<br />{{
                i18n.t('ninePoints.filledIn', { date: date(today()) })
              }}
            </p>
            <ul>
              <li>
                {{ i18n.t('ninePoints.through', { company: one.employer }) }}
                <strong>{{ throughLabel(first().through) }}</strong>
              </li>
              @for (question of firstQuestions; track question) {
                <li>
                  {{ i18n.t(firstKey(question)) }}
                  <strong>{{ answerLabel(first()[question]) }}</strong>
                </li>
              }
            </ul>
            @if (reason(); as why) {
              <p data-reason>
                <strong>{{ i18n.t('ninePoints.notTheQuestion') }}</strong>
                {{ i18n.t(reasonKey(why)) }}
              </p>
            } @else {
              @if (firstOpen()) {
                <p>{{ i18n.t('ninePoints.firstOpen') }}</p>
              }
              @if (first().through === 'company') {
                <p>{{ i18n.t('ninePoints.throughCompany') }}</p>
              }
              <table>
                <thead>
                  <tr>
                    <th scope="col">{{ i18n.t('ninePoints.point') }}</th>
                    <th scope="col">{{ i18n.t('ninePoints.answer') }}</th>
                  </tr>
                </thead>
                <tbody>
                  @for (question of questions; track question) {
                    <tr>
                      <td>{{ questionText(question) }}</td>
                      <td class="nowrap">{{ answerLabel(answers()[question] ?? 'unknown') }}</td>
                    </tr>
                  }
                </tbody>
              </table>
              <h3>{{ i18n.t('ninePoints.count') }}</h3>
              <ul data-count>
                @for (line of counted(); track $index) {
                  <li>{{ countText(line) }}</li>
                }
              </ul>
              @if (differs()) {
                <p>
                  <strong>{{ i18n.t('ninePoints.differs') }}</strong>
                </p>
              }
              <p>{{ i18n.t('ninePoints.rebut') }}</p>
              <h3>{{ i18n.t('ninePoints.facts') }}</h3>
              @if (reading()) {
                <p role="status">{{ i18n.t('common.loading') }}</p>
              } @else {
                <ul data-facts>
                  @if (planned(); as plan) {
                    <li>
                      {{
                        i18n.t('ninePoints.factDays', {
                          from: date(period().from),
                          to: date(period().to),
                          count: plan.days,
                        })
                      }}
                      @if (plan.days > 0) {
                        {{ months(plan) }}
                      }
                      {{ i18n.t('ninePoints.factDaysLimit') }}
                    </li>
                  }
                  @for (thing of lent(); track thing.id) {
                    <li>
                      {{
                        i18n.t(
                          rented().has(thing.id) ? 'ninePoints.factRented' : 'ninePoints.factLent',
                          { name: thing.name }
                        )
                      }}
                    </li>
                  }
                  @if (lent().length === 0 && unread().length === 0) {
                    <li>{{ i18n.t('ninePoints.factNothingLent') }}</li>
                  }
                  @if (itemsOff()) {
                    <li>{{ i18n.t('ninePoints.factItemsOff') }}</li>
                  }
                  @if (planned(); as plan) {
                    <li>
                      {{ i18n.t('ninePoints.factCrew', { count: plan.withOwn, total: plan.days }) }}
                    </li>
                  }
                </ul>
                @if (unread().length > 0) {
                  <p>{{ i18n.t('ninePoints.unread', { parts: unread().join(', ') }) }}</p>
                }
              }
            }
            <h3>{{ i18n.t('ninePoints.commission') }}</h3>
            @if (commission(); as until) {
              <p data-commission>
                {{
                  i18n.t(
                    until < today() ? 'ninePoints.commissionPassed' : 'ninePoints.commissionUntil',
                    { date: date(until) }
                  )
                }}
              </p>
            }
            <p>{{ i18n.t('ninePoints.commissionText') }}</p>
            <p>{{ i18n.t('ninePoints.inspector') }}</p>
            <p class="small">{{ i18n.t('ninePoints.source') }}</p>
          </article>
        }
      }
    </div>
  `,
})
export class NinePoints implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  /** The engagement's id, from the address. */
  readonly id = input.required<string>();

  protected readonly questions = QUESTIONS;
  protected readonly firstQuestions = FIRST;
  protected readonly answerOptions = ANSWERS;
  protected readonly throughOptions = THROUGH;

  protected readonly error = signal<string | null>(null);
  protected readonly person = signal<{ worker: Worker; employer: string } | null>(null);
  protected readonly first = signal<FirstAnswers>({
    through: 'unknown',
    ownEmployee: 'unknown',
    family: 'unknown',
    sector: 'unknown',
  });
  protected readonly answers = signal<Answers>({});
  protected readonly startsOn = signal('');
  protected readonly rented = signal<ReadonlySet<string>>(new Set());

  protected readonly reading = signal(true);
  protected readonly period = signal({ from: '', to: '' });
  protected readonly planned = signal<PlannedDays | null>(null);
  protected readonly lent = signal<readonly Lent[]>([]);
  protected readonly itemsOff = signal(false);
  protected readonly unread = signal<readonly string[]>([]);

  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly reason = computed(() => notTheQuestion(this.first()));
  protected readonly firstOpen = computed(() => Object.values(this.first()).includes('unknown'));
  protected readonly counted = computed(() => readings(this.answers()));
  protected readonly differs = computed(
    () => new Set(this.counted().map((one) => one.presumption)).size > 1,
  );
  protected readonly commission = computed(() =>
    this.startsOn() === '' ? null : commissionUntil(this.startsOn()),
  );

  ngOnInit(): void {
    void this.load();
  }

  protected date(value: string): string {
    return this.i18n.formatLocalDate(value);
  }

  protected set(question: keyof FirstAnswers, value: string): void {
    this.first.update((all) => ({ ...all, [question]: value }));
  }

  protected answer(question: Question, value: Answer): void {
    this.answers.update((all) => ({ ...all, [question]: value }));
  }

  protected toggleRented(id: string): void {
    this.rented.update((all) => {
      const next = new Set(all);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  protected firstKey(question: (typeof FIRST)[number]): MessageKey {
    return `ninePoints.first.${question}`;
  }

  protected throughLabel(option: Through): string {
    return option === 'unknown'
      ? this.answerLabel(option)
      : this.i18n.t(`ninePoints.through.${option}`);
  }

  protected answerLabel(option: Answer): string {
    return this.i18n.t(`ninePoints.answer.${option}`);
  }

  protected reasonKey(reason: 'employee' | 'ownEmployee' | 'family' | 'sector'): MessageKey {
    return `ninePoints.reason.${reason}`;
  }

  protected questionText(question: Question): string {
    return `${question.charAt(0)}) ${this.i18n.t(`ninePoints.q.${question}`)}`;
  }

  /** One count, named after the way of reading when there is more than one. */
  protected countText({ business, clients, yes, no, presumption }: Reading): string {
    const read = [
      ...(business === null ? [] : [this.i18n.t(`ninePoints.read${business}`)]),
      ...(clients === null ? [] : [this.i18n.t(`ninePoints.read.${clients}`)]),
    ];
    const count = this.i18n.t('ninePoints.counted', { yes, no, open: 9 - yes - no });
    return `${read.length === 0 ? '' : `${read.join(', ')}: `}${count} ${this.i18n.t(
      `ninePoints.presumption.${presumption}`,
    )}`;
  }

  protected months({ months }: PlannedDays): string {
    const format = new Intl.DateTimeFormat(this.i18n.language(), {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    });
    return `${months
      .map(({ month, days }) => `${format.format(new Date(`${month}-01`))}: ${String(days)}`)
      .join('; ')}.`;
  }

  private async load(): Promise<void> {
    try {
      const [{ workers }, { employers }] = await Promise.all([
        this.api.get<{ workers: Worker[] }>('/workers'),
        this.api.get<{ employers: Employer[] }>('/employers'),
      ]);
      const worker = workers.find((one) => one.engagements.some((e) => e.id === this.id()));
      const engagement = worker?.engagements.find((one) => one.id === this.id());
      const employer = employers.find((one) => one.id === engagement?.employerId);
      if (
        worker === undefined ||
        worker.erased ||
        engagement === undefined ||
        employer === undefined ||
        employer.ownCompany ||
        employer.temporaryAgency
      ) {
        this.error.set(this.i18n.t('ninePoints.notFound'));
        return;
      }
      this.startsOn.set(engagement.startsOn);
      this.person.set({ worker, employer: employer.displayName });
      const own = new Set(employers.filter((one) => one.ownCompany).map((one) => one.id));
      const today = this.today();
      const back = yearBack(today);
      const last =
        engagement.endsOn !== null && engagement.endsOn < today ? engagement.endsOn : today;
      await this.readFacts(worker.id, workers, own, {
        from: engagement.startsOn > back ? engagement.startsOn : back,
        to: last,
      });
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    } finally {
      this.reading.set(false);
    }
  }

  /** Each part is read on its own, so one that fails is named and the others still show. */
  private async readFacts(
    workerId: string,
    workers: readonly Worker[],
    own: ReadonlySet<string>,
    period: { from: string; to: string },
  ): Promise<void> {
    this.period.set(period);
    const failed: string[] = [];
    const part = async <T>(name: MessageKey, read: () => Promise<T>): Promise<T | null> => {
      try {
        return await read();
      } catch {
        failed.push(this.i18n.t(name));
        return null;
      }
    };
    const inPeriod = (from: string, to: string | null): boolean =>
      from <= period.to && (to === null || to >= period.from);
    const engagements = new Map(workers.map((one) => [one.id, one.engagements]));
    const isOwn = (id: string, day: string): boolean =>
      engagements
        .get(id)
        ?.some(
          (one) =>
            own.has(one.employerId) &&
            one.startsOn <= day &&
            (one.endsOn === null || one.endsOn >= day),
        ) ?? false;
    const [plan, vehicles, items] = await Promise.all([
      part('nav.plan', async () => {
        const answers = await Promise.all(
          planPeriods(period.from, period.to).map(({ from, to }) =>
            this.api.get<{ shifts: PlannedShift[] }>(`/plan?from=${from}&to=${to}`),
          ),
        );
        return plannedDays(
          answers.flatMap((one) => one.shifts),
          workerId,
          isOwn,
        );
      }),
      part('nav.vehicles', async () => {
        const { vehicles } = await this.api.get<{ vehicles: VehicleView[] }>('/vehicles');
        return vehicles
          .filter((vehicle) =>
            vehicle.assignments.some(
              (one) => one.workerId === workerId && inPeriod(one.startsOn, one.endsOn),
            ),
          )
          .map((vehicle): Lent => ({ id: vehicle.id, name: vehicle.label }));
      }),
      part('workerItems.title', async () => {
        const { enabled, records } = await this.api.get<{
          enabled: boolean;
          records: WorkerItem[];
        }>('/worker-items');
        this.itemsOff.set(!enabled);
        return records
          .filter((one) => one.workerId === workerId && inPeriod(one.givenOn, one.returnedOn))
          .map((one): Lent => ({
            id: one.id,
            name: one.quantity === 1 ? one.name : `${String(one.quantity)} × ${one.name}`,
          }));
      }),
    ]);
    this.planned.set(plan);
    this.lent.set([...(vehicles ?? []), ...(items ?? [])]);
    this.unread.set(failed);
  }
}
