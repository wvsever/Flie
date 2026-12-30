import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import type { CalendarList, DayOff } from '../shared/calendar';
import { PrintPaper } from '../shared/print-paper';
import { closures, type ClosureLine } from './closure-rules';
import type { LeaveAllowance, LeaveYear } from './leave-rules';
import { RegisterHead, RegisterPage } from './people-register-page';

/**
 * Who has too few paid days for the building holiday (BC109, ADR 0239), for administrators, with
 * the leave figures of BC71 switched on. Worked out in the browser and printed for the payroll
 * office; nothing is stored, and no reason for an absence is shown.
 */
@Component({
  selector: 'flie-closure-days',
  imports: [PrintPaper, RegisterHead, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-register-head
        [heading]="i18n.t('closureDays.title')"
        [intro]="i18n.t('closureDays.intro')"
        [notice]="notice()"
        [enabled]="enabled()"
      />
      @if (enabled()) {
        <div class="row-actions">
          <button type="button" class="btn btn-secondary" (click)="move(-1)">
            ← {{ year() - 1 }}
          </button>
          <strong data-year>{{ year() }}</strong>
          <button type="button" class="btn btn-secondary" (click)="move(1)">
            {{ year() + 1 }} →
          </button>
        </div>
        <p class="small">
          <a routerLink="/plan/leave-balances">{{ i18n.t('leaveDays.title') }}</a> ·
          <a routerLink="/plan/calendar">{{ i18n.t('plan.calendarLink') }}</a>
        </p>
        @for (closure of list(); track closure.id) {
          <section class="card" [attr.data-closure]="closure.id">
            <flie-print-paper />
            <article class="paper-doc">
              <h2>{{ closure.heading }}</h2>
              <ul class="small">
                <li>{{ closure.fund }}</li>
                <li>{{ closure.month }}</li>
              </ul>
              <ul class="rows">
                @for (line of closure.lines; track line.workerId) {
                  <li class="row" [attr.data-worker]="line.workerId">
                    <div class="row-main">
                      <span class="row-title">{{ line.name }}</span>
                      <strong data-open>{{ line.open }}</strong>
                      <span class="row-meta">{{ line.needed }}</span>
                      @if (line.ownChoice; as own) {
                        <span class="small" data-own-choice>{{ own }}</span>
                      }
                    </div>
                  </li>
                } @empty {
                  <li class="muted">{{ i18n.t('closureDays.nobody') }}</li>
                }
              </ul>
              @if (closure.apart.length > 0) {
                <h3>{{ i18n.t('closureDays.apart') }}</h3>
                <ul data-apart>
                  @for (one of closure.apart; track one) {
                    <li>{{ one }}</li>
                  }
                </ul>
                <p class="small">{{ i18n.t('closureDays.apartHint') }}</p>
              }
            </article>
          </section>
        } @empty {
          <p class="muted">{{ i18n.t('closureDays.none', { year: year() }) }}</p>
        }
        <section class="card" aria-labelledby="closure-know">
          <h2 id="closure-know">{{ i18n.t('studentWork.know') }}</h2>
          <ul class="small">
            <li>{{ i18n.t('closureDays.know.count') }}</li>
            <li>{{ i18n.t('closureDays.know.first') }}</li>
            <li>{{ i18n.t('closureDays.know.claim') }}</li>
            <li>{{ i18n.t('closureDays.know.decide') }}</li>
          </ul>
        </section>
      }
      <p class="muted small">{{ i18n.t('closureDays.source') }}</p>
    </div>
  `,
})
export class ClosureDaysPage extends RegisterPage<LeaveAllowance> implements OnInit {
  protected readonly path = '/leave-allowances';
  protected readonly year = signal(0);
  /** The Overview links to the year of the closure, which can be the next one. */
  private readonly route = inject(ActivatedRoute);
  private readonly data = signal<LeaveYear | null>(null);
  private readonly daysOff = signal<readonly DayOff[]>([]);

  protected readonly list = computed(() => {
    const data = this.data();
    if (data === null) return [];
    const month = new Intl.DateTimeFormat(this.i18n.locale(), { month: 'long', timeZone: 'UTC' });
    return closures(data, this.daysOff()).map((closure) => ({
      id: closure.id,
      heading: this.i18n.t('closureDays.heading', {
        name: closure.name,
        from: this.date(closure.startsOn),
        to: this.date(closure.endsOn),
      }),
      fund: this.i18n.t('closureDays.fund', { date: this.date(closure.tellFundBy) }),
      month: this.i18n.t('closureDays.month', {
        months: new Intl.ListFormat(this.i18n.locale()).format(
          closure.months.map((one) => month.format(new Date(`${one}-01T00:00:00Z`))),
        ),
      }),
      // Who falls short first, then who has no figure.
      lines: [...closure.lines]
        .sort(
          (a, b) => rank(a) - rank(b) || this.name(a.workerId).localeCompare(this.name(b.workerId)),
        )
        .map((line) => ({
          workerId: line.workerId,
          name: this.name(line.workerId),
          open:
            line.open === null
              ? this.i18n.t('closureDays.unknown')
              : this.i18n.t('closureDays.open', { days: this.days(line.open) }),
          needed: this.i18n.t('closureDays.needed', { days: this.days(line.needed) }),
          ownChoice:
            line.ownChoice === 0
              ? null
              : this.i18n.t('closureDays.ownChoice', { days: this.days(line.ownChoice) }),
        })),
      apart: closure.apart
        .map(
          ({ workerId, kind }) =>
            `${this.name(workerId)}: ${this.i18n.t(`closureDays.kind.${kind}`)}`,
        )
        .sort((a, b) => a.localeCompare(b)),
    }));
  });

  ngOnInit(): void {
    const asked = this.route.snapshot.queryParamMap.get('year') ?? '';
    this.year.set(Number(/^20[2-9]\d$/.test(asked) ? asked : this.today().slice(0, 4)));
    this.start();
  }

  protected clear(): void {
    // This page has no form.
  }

  protected move(years: number): void {
    this.year.update((year) => Math.min(2100, Math.max(2020, year + years)));
    this.data.set(null);
    void this.load();
  }

  protected override async read(): Promise<void> {
    const year = this.year();
    const data = await this.api.get<LeaveYear>(`${this.path}?year=${year}`);
    const calendar = data.enabled
      ? await this.api.get<CalendarList>(`/calendar?from=${year}-01-01&to=${year}-12-31`)
      : { entries: [] };
    // Somebody moved to another year in the meantime.
    if (year !== this.year()) return;
    this.enabled.set(data.enabled);
    this.daysOff.set(calendar.entries);
    this.data.set(data);
  }

  private days(halfDays: number): string {
    return new Intl.NumberFormat(this.i18n.locale()).format(halfDays / 2);
  }
}

const rank = ({ open }: ClosureLine): number => (open === null ? 1 : open > 0 ? 0 : 2);
