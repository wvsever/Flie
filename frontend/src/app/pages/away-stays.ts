import { ChangeDetectionStrategy, Component, computed, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  stayCsv,
  staysIn,
  travelWhileAway,
  workedIn,
  type AwayStay,
  type StayForm,
  type Worked,
} from '../shared/away-stays';
import { downloadText } from '../shared/download';
import type { WorkedDays } from '../shared/meal-days';
import type { TravelDay } from '../shared/travel-days';
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import { RegisterActions, RegisterHead, RegisterPage, type Stored } from './people-register-page';

interface Draft {
  readonly workerId: string;
  readonly from: string;
  readonly to: string;
  readonly days: string;
  readonly lodging: StayForm | '';
  readonly meals: StayForm | '';
}
const BLANK: Draft = { workerId: '', from: '', to: '', days: '', lodging: '', meals: '' };
const FORMS: readonly StayForm[] = ['provided', 'paid'];

/**
 * Work away from home (BC35, ADR 0214), for administrators, once the company switched it on: the
 * days on which a worker could not go home, and whether the company gave board and lodging or pays
 * the amount. Stored encrypted. Beside each line stands how many of its days have approved time, and
 * the days in between that also have daily travel, which could then be paid twice; the month downloads as a file for the payroll office.
 */
@Component({
  selector: 'flie-away-stays',
  imports: [RegisterActions, RegisterHead, RouterLink, SelectField, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-register-head
        [heading]="i18n.t('awayStays.title')"
        [intro]="i18n.t('awayStays.intro')"
        [notice]="notice()"
        [enabled]="enabled()"
        [payroll]="true"
      />
      @if (enabled()) {
        <section class="card" aria-labelledby="stay-form">
          <h2 id="stay-form">
            {{ i18n.t(editing() === null ? 'awayStays.add' : 'awayStays.change') }}
          </h2>
          <form class="form" (submit)="$event.preventDefault(); save()">
            <flie-select-field
              fieldId="stay-worker"
              [label]="i18n.t('wageCategories.worker')"
              [options]="people()"
              [required]="true"
              [value]="draft().workerId"
              (valueChange)="set({ workerId: $event })"
            />
            <flie-text-field
              fieldId="stay-from"
              type="date"
              [label]="i18n.t('awayStays.from')"
              [required]="true"
              [max]="today()"
              [value]="draft().from"
              (valueChange)="set({ from: $event })"
            />
            <flie-text-field
              fieldId="stay-to"
              type="date"
              [label]="i18n.t('awayStays.to')"
              [hint]="i18n.t('awayStays.toHint')"
              [required]="true"
              [min]="draft().from"
              [max]="today()"
              [value]="draft().to"
              (valueChange)="set({ to: $event })"
            />
            <flie-text-field
              fieldId="stay-days"
              type="number"
              min="1"
              max="31"
              [label]="i18n.t('awayStays.days')"
              [hint]="i18n.t('awayStays.daysHint')"
              [required]="true"
              [value]="draft().days"
              (valueChange)="set({ days: $event })"
            />
            <flie-select-field
              fieldId="stay-lodging"
              [label]="i18n.t('awayStays.lodging')"
              [options]="forms()"
              [required]="true"
              [value]="draft().lodging"
              (valueChange)="set({ lodging: $any($event) })"
            />
            <flie-select-field
              fieldId="stay-meals"
              [label]="i18n.t('awayStays.meals')"
              [options]="forms()"
              [required]="true"
              [value]="draft().meals"
              (valueChange)="set({ meals: $any($event) })"
            />
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('officeRecords.save') }}
              </button>
              @if (editing() !== null) {
                <button type="button" class="btn btn-secondary" (click)="cancel()">
                  {{ i18n.t('officeRecords.cancel') }}
                </button>
              }
            </div>
          </form>
        </section>
        <section class="card" aria-labelledby="stay-list">
          <h2 id="stay-list">{{ i18n.t('awayStays.list') }}</h2>
          <div class="field">
            <label class="field-label" for="stay-month">{{ i18n.t('travelDays.month') }}</label>
            <input
              id="stay-month"
              type="month"
              [max]="today().slice(0, 7)"
              [value]="month()"
              (change)="show($any($event.target).value)"
            />
          </div>
          <ul class="rows">
            @for (row of rows(); track row.stay.id) {
              <li class="row" [attr.data-stay]="row.stay.id">
                <div class="row-main">
                  <span class="row-title">{{ row.name }}</span>
                  <span class="row-meta">{{ row.period }}</span>
                  <span class="small">{{ row.lodging }}</span>
                  <span class="small">{{ row.meals }}</span>
                  @if (row.worked; as worked) {
                    <span
                      class="small"
                      data-worked
                      [class.notice]="worked.approved !== row.stay.days"
                      >{{
                        i18n.t('awayStays.worked', {
                          approved: worked.approved,
                          waiting: worked.waiting,
                        })
                      }}</span
                    >
                    @if (worked.otherEmployer) {
                      <span class="notice small" data-other>{{
                        i18n.t('awayStays.otherEmployer')
                      }}</span>
                    }
                  }
                  @if (row.travel !== '') {
                    <span class="notice small" data-travel>
                      {{ i18n.t('awayStays.travel', { days: row.travel }) }}
                      <a routerLink="/payroll/travel-days">{{ i18n.t('travelDays.title') }}</a>
                    </span>
                  }
                </div>
                <flie-register-actions
                  [what]="row.name + ', ' + row.period"
                  [busy]="busy()"
                  (edit)="edit(row.stay)"
                  (removed)="remove(row.stay)"
                />
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('awayStays.empty') }}</li>
            }
          </ul>
          @if (rows().length > 0) {
            <button type="button" class="btn btn-secondary" (click)="download()">
              {{ i18n.t('awayStays.download') }}
            </button>
          }
        </section>
        <section class="card" aria-labelledby="stay-know">
          <h2 id="stay-know">{{ i18n.t('awayStays.know') }}</h2>
          <p class="small">{{ i18n.t('allowances.kit.lodging') }}</p>
          <p class="small">{{ i18n.t('awayStays.decide') }}</p>
          <p class="small">
            <a routerLink="/settings/agreements/allowances">{{ i18n.t('mealDays.amounts') }}</a>
          </p>
        </section>
      }
      <p class="muted small">{{ i18n.t('awayStays.source') }}</p>
    </div>
  `,
})
export class AwayStays extends RegisterPage<AwayStay> implements OnInit {
  protected readonly path = '/away-stays';
  protected readonly draft = signal<Draft>(BLANK);
  protected readonly month = signal('');
  /** The month's days with time; null until read, and when it could not be read. */
  private readonly worked = signal<WorkedDays | null>(null);
  /** The month's daily travel; empty until read, and when it could not be read. */
  private readonly travel = signal<readonly TravelDay[]>([]);

  /** Also people who left: the last month is often done after somebody's last day. */
  protected readonly people = computed((): SelectOption[] => [
    { value: '', label: this.i18n.t('wageCategories.workerChoose') },
    ...this.workers()
      .filter((worker) => !worker.erased)
      .map((worker) => ({ value: worker.id, label: worker.displayName }))
      .sort((a, b) => a.label.localeCompare(b.label)),
  ]);
  /** Without a first choice: what the company did is for the office to say. */
  protected readonly forms = computed((): SelectOption[] => [
    { value: '', label: this.i18n.t('awayStays.choose') },
    ...FORMS.map((form) => ({ value: form, label: this.i18n.t(`awayStays.form.${form}`) })),
  ]);
  protected readonly rows = computed(() => {
    const read = this.worked();
    return staysIn(this.records(), this.month()).map((stay) => ({
      stay,
      name: this.name(stay.workerId),
      period: this.i18n.t('awayStays.period', {
        from: this.date(stay.from),
        to: this.date(stay.to),
        days: stay.days,
      }),
      lodging: this.i18n.t(`awayStays.lodging.${stay.lodging}`),
      meals: this.i18n.t(`awayStays.meals.${stay.meals}`),
      worked: read === null ? null : (workedIn(stay, read) satisfies Worked),
      travel: travelWhileAway(stay, this.travel())
        .map((day) => this.date(day))
        .join(', '),
    }));
  });

  ngOnInit(): void {
    this.month.set(this.today().slice(0, 7));
    this.start();
  }

  protected clear(): void {
    this.draft.set(BLANK);
  }

  protected set(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }

  protected edit(stay: Stored<AwayStay>): void {
    this.editing.set(stay);
    const { workerId, from, to, lodging, meals } = stay;
    this.draft.set({ workerId, from, to, days: String(stay.days), lodging, meals });
    document.getElementById('stay-form')?.scrollIntoView();
  }

  protected override async read(): Promise<void> {
    await super.read();
    if (this.enabled() === true) this.compare(this.month());
  }

  protected show(month: string): void {
    if (!/^\d{4}-\d{2}$/.test(month) || month === this.month()) return;
    this.month.set(month);
    this.worked.set(null);
    this.travel.set([]);
    this.compare(month);
  }

  private compare(month: string): void {
    void this.readWorked(month);
    void this.readTravel(month);
  }

  private async readTravel(month: string): Promise<void> {
    await this.api
      .get<{ days: TravelDay[] }>(`/payroll/travel-days?month=${month}`)
      .then(({ days }) => {
        if (this.month() === month) this.travel.set(days);
      })
      .catch(() => undefined);
  }

  /** An answer for a month that is no longer chosen is dropped. */
  private async readWorked(month: string): Promise<void> {
    await this.api
      .get<WorkedDays>(`/payroll/worked-days?month=${month}`)
      .then((read) => {
        if (this.month() === month) this.worked.set(read);
      })
      // The comparison is extra: without it the lines still show.
      .catch(() => undefined);
  }

  protected async save(): Promise<void> {
    const { workerId, from, to, days, lodging, meals } = this.draft();
    if (workerId === '' || from === '' || to === '' || lodging === '' || meals === '') return;
    await this.store({ workerId, from, to, days: Number(days), lodging, meals });
    // Show the month that was just filled in.
    if (this.notice()?.error === false) this.show(from.slice(0, 7));
  }

  protected download(): void {
    downloadText(`flie-away-from-home-${this.month()}.csv`, 'text/csv', stayCsv(this.rows()));
  }
}
