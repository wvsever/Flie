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
import { I18n } from '../i18n/i18n.service';
import type { Headcount } from './headcount-rules';
import { openDays, PAY_DAYS_AHEAD, type PayDay, type PayLineOn } from './pay-day-rules';
import {
  dayMark,
  premiseDays,
  PREMISE_DAYS,
  type FireDrill,
  type Premise,
  type PremiseCheck,
} from './premise-rules';
import type { Register } from './register-page';

/**
 * The days of the company's own buildings and its pay days beside the office year (BC100, BC105,
 * BC115, BC120; ADRs 0230 to 0233), with links to the pages where they are kept. A failure leaves
 * only the links.
 */
@Component({
  selector: 'flie-office-year-days',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="company-days">
      <h2 id="company-days">{{ i18n.t('companyDays.title', { year: year() }) }}</h2>
      <p>
        <a routerLink="/own-premises">{{ i18n.t('premises.title') }}</a> ·
        <a routerLink="/pay-days">{{ i18n.t('payDays.title') }}</a> ·
        <a routerLink="/headcount">{{ i18n.t('headcount.title') }}</a>
      </p>
      @if (near(); as limit) {
        <p class="notice" role="note" data-near>
          <a routerLink="/headcount">{{ i18n.t('companyDays.near', { limit }) }}</a>
        </p>
      }
      <ul class="rows">
        @for (line of lines(); track $index) {
          <li class="row" data-company-day>
            <div class="row-main">
              <span class="row-title">
                <a [routerLink]="line.link">{{ line.name }}</a>
                @if (line.mark; as mark) {
                  <span class="badge" data-status="pending">{{
                    i18n.t(mark === 'late' ? 'companyDays.late' : 'companyDays.soon')
                  }}</span>
                }
              </span>
              <span class="row-meta">{{ line.date }}</span>
            </div>
          </li>
        } @empty {
          <li class="muted">{{ i18n.t('companyDays.none') }}</li>
        }
      </ul>
    </section>
  `,
})
export class OfficeYearDays implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly year = input.required<number>();
  readonly today = input.required<string>();
  private readonly buildings = signal<ReturnType<typeof premiseDays>>([]);
  private readonly payLines = signal<readonly PayLineOn[]>([]);
  private readonly payDays = signal<readonly PayDay[]>([]);
  private readonly headcount = signal<Headcount | null>(null);
  /** The highest limit that is near or reached. */
  protected readonly near = computed(
    () =>
      this.headcount()
        ?.limits.filter(({ state }) => state !== 'below')
        .at(-1)?.limit ?? null,
  );
  protected readonly lines = computed(() =>
    [
      ...this.buildings().map(({ premise, kind, name, day }) => ({
        day,
        link: ['extinguishers', 'heating', 'electricity', 'exercise'].includes(kind)
          ? ['/own-premises', premise.id, 'fire']
          : ['/own-premises'],
        name: [premise.name, this.i18n.t(`premises.kind.${kind}`), name]
          .filter((part) => part !== null)
          .join(': '),
        mark: dayMark(day, this.today(), PREMISE_DAYS),
      })),
      ...openDays(this.payLines(), this.payDays(), this.today()).map(({ kind, dueOn }) => ({
        day: dueOn,
        link: ['/pay-days'],
        name: this.i18n.t(`payDays.kind.${kind}`),
        mark: dayMark(dueOn, this.today(), PAY_DAYS_AHEAD),
      })),
    ]
      .filter(
        ({ day, mark }) =>
          day.startsWith(String(this.year())) ||
          // At the end of this year, also what is due early in the next one.
          (mark !== null && this.today().startsWith(String(this.year()))),
      )
      .sort((a, b) => a.day.localeCompare(b.day))
      .map((line) => ({
        ...line,
        date: this.i18n.t('officeYear.dueShown', { date: this.i18n.formatLocalDate(line.day) }),
      })),
  );

  ngOnInit(): void {
    void this.load();
  }
  private async load(): Promise<void> {
    const list = async <T>(path: string): Promise<readonly T[]> =>
      (await this.api.get<Register<T>>(path)).records;
    try {
      const [premises, checks, drills, lines, days, headcount] = await Promise.all([
        list<Premise>('/own-premises'),
        list<PremiseCheck>('/premise-checks'),
        list<FireDrill>('/fire-drills'),
        list<PayLineOn>('/pay-lines'),
        list<PayDay>('/pay-days'),
        this.api.get<Headcount>('/headcount'),
      ]);
      this.buildings.set(premiseDays(premises, checks, drills));
      this.payLines.set(lines);
      this.payDays.set(days);
      this.headcount.set(headcount);
    } catch {
      // The links above still work, and each page says what went wrong.
    }
  }
}
