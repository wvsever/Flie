import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { Worker, Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { AbsenceCategory } from '../shared/absences';
import {
  entriesOn,
  reachesSite,
  type CalendarEntry,
  type CalendarKind,
  type CalendarList,
} from '../shared/calendar';
import { holdFocus } from '../shared/focus';
import { RouterLink } from '@angular/router';
import { AbsenceReview } from './absence-review';
import { PlanLending } from './plan-lending';
import { PlanSafety } from './plan-safety';
import { PlanZones } from './plan-zones';
import { ReadyCheckSection } from './ready-check';
import { SitePermitGaps } from './site-permit-gaps';
import { PlanVehiclePapers } from './plan-vehicle-papers';
import { PlanApprentices } from './plan-apprentices';
import { PlanContracts } from './plan-contracts';
import { PlanStudents } from './plan-students';
import { PlanEarlyStarts } from './plan-early-starts';
import { PlanPartTime } from './plan-part-time';
import { PlanWorkRules } from './plan-work-rules';
import { PlanWorkingTime } from './plan-working-time';
import { localToday, mondayOf, shiftDays } from '../shared/today';

interface PlanShift {
  readonly id: string;
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly note: string;
  /** Why the shift is on a company day off; null when the day was not off when planned (BC12). */
  readonly dayOffReason: string | null;
}
interface PlanAbsence {
  readonly id: string;
  readonly workerId: string;
  readonly workerName: string;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly reason: string;
  /** Set when the absence is a day of an approved time-off request (ADR 0024). */
  readonly requestId: string | null;
  readonly category: AbsenceCategory | null;
  /** Marked as a catch-up rest day (BC22, ADR 0044 amendment); absent from an older server. */
  readonly catchUpRest?: boolean;
  /** A day of "no work, economic reasons" (BC42 Part B, ADR 0064); absent from an older server. */
  readonly kind?: 'other' | 'economic-unemployment';
}
interface Plan {
  readonly shifts: PlanShift[];
  readonly absences: PlanAbsence[];
  readonly latestRevision: { readonly number: number; readonly publishedAt: string } | null;
  readonly unpublished: boolean;
  /** The company's days off that touch the week (BC12, ADR 0033). */
  readonly calendar: CalendarEntry[];
  /** Days off of one site or region: only a shift there is on a day off. */
  readonly siteCalendar?: CalendarEntry[];
}

/** Administrators plan shifts per worker and site, then publish a revision workers see. */
@Component({
  selector: 'flie-plan',
  imports: [
    AbsenceReview,
    PlanLending,
    PlanSafety,
    PlanVehiclePapers,
    PlanApprentices,
    PlanContracts,
    PlanStudents,
    PlanEarlyStarts,
    PlanPartTime,
    PlanWorkRules,
    PlanWorkingTime,
    PlanZones,
    ReadyCheckSection,
    RouterLink,
    SitePermitGaps,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .page.plan-page {
      max-width: 80rem;
    }
    /* Let the week grid scroll inside its card instead of widening the page. */
    .plan-page > *,
    .plan-layout > *,
    .plan-layout .col > * {
      min-width: 0;
    }
    .plan-layout {
      display: grid;
      gap: 1rem;
    }
    /* Wide screens: the week and the add form fill the page; publishing and leave requests sit
       beside them, so the week is in view without scrolling past the requests first. */
    @media (min-width: 1600px) {
      .page.plan-page {
        max-width: 96rem;
      }
      .plan-layout {
        grid-template-columns: minmax(0, 1fr) minmax(20rem, 24rem);
        grid-template-areas: 'main side';
        align-items: start;
      }
      .plan-side {
        grid-area: side;
      }
      .plan-main {
        grid-area: main;
      }
    }
    .publish {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem 0.75rem;
      align-items: center;
      justify-content: space-between;
    }
    .publish p {
      margin: 0;
    }
    .week-head {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.75rem;
    }
    .week-head h2 {
      margin: 0;
    }
    .week-head .row-actions {
      flex-wrap: nowrap;
    }
    .week-head .btn {
      min-height: 44px;
      padding: 0 0.75rem;
    }
    @media (max-width: 767px) {
      .week-head .row-actions {
        flex-wrap: wrap;
        width: 100%;
      }
      .week-head .btn {
        flex: 1 1 auto;
        padding-inline: 0.5rem;
      }
    }
    .grid-scroll {
      overflow-x: auto;
    }
    .grid-scroll:focus-visible {
      outline: 3px solid var(--focus);
    }
    .week-grid {
      width: 100%;
      min-width: 52rem;
      border-collapse: collapse;
      table-layout: fixed;
      font-size: 0.875rem;
    }
    .week-grid th,
    .week-grid td {
      padding: 0.375rem;
      border-top: 1px solid var(--border);
      vertical-align: top;
      text-align: left;
    }
    .week-grid thead th {
      border-top: 0;
      color: var(--muted);
      font-weight: 600;
      font-size: 0.8125rem;
    }
    .week-grid .col-name {
      width: 11rem;
    }
    .week-grid .col-total {
      width: 4rem;
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
    .week-grid tbody th {
      font-weight: 600;
      overflow-wrap: anywhere;
    }
    .week-grid .today {
      background: var(--accent-soft);
    }
    .week-grid abbr {
      text-decoration: none;
    }
    .week-grid thead .today {
      color: var(--accent);
    }
    .cell {
      display: grid;
      gap: 0.25rem;
      min-height: 2.5rem;
    }
    .entry {
      position: relative;
      display: grid;
      padding: 0.25rem 1.75rem 0.25rem 0.375rem;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: var(--surface);
      line-height: 1.3;
    }
    .entry-time {
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .entry-site {
      color: var(--muted);
      font-size: 0.75rem;
      overflow-wrap: anywhere;
    }
    .entry-absence {
      background: var(--surface-2);
      border-style: dashed;
    }
    /* A company day off (BC12): striped, so it reads without colour too. */
    .week-grid td.day-off {
      background: repeating-linear-gradient(
        -45deg,
        var(--surface-2),
        var(--surface-2) 6px,
        transparent 6px,
        transparent 12px
      );
    }
    .day-off-name {
      display: block;
      color: var(--muted);
      font-size: 0.6875rem;
      font-weight: 400;
      overflow-wrap: anywhere;
    }
    .entry-warning {
      border-color: var(--warn);
    }
    .entry-note {
      font-size: 0.75rem;
      overflow-wrap: anywhere;
    }
    .entry-warning .entry-note {
      color: var(--warn);
    }
    .calendar-link {
      margin: 0.5rem 0 0;
    }
    .entry-remove {
      position: absolute;
      top: 0;
      right: 0;
      display: grid;
      place-items: center;
      width: 1.625rem;
      height: 1.625rem;
      padding: 0;
      border: 0;
      border-radius: 6px;
      background: transparent;
      color: var(--muted);
      font: inherit;
      font-size: 1.125rem;
      line-height: 1;
      cursor: pointer;
    }
    .entry-remove:hover:not(:disabled) {
      background: var(--danger-soft);
      color: var(--danger);
    }
    .cell-add {
      min-height: 2.5rem;
      padding: 0;
      border: 1px dashed transparent;
      border-radius: 6px;
      background: transparent;
      color: var(--muted);
      font: inherit;
      cursor: pointer;
    }
    td:hover .cell-add {
      border-color: var(--border);
    }
    .cell-add:hover {
      border-color: var(--accent);
      color: var(--accent);
    }
    .day-picker {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 0.25rem;
      margin-bottom: 0.75rem;
    }
    .day-picker button {
      display: grid;
      min-height: 48px;
      padding: 0.25rem 0;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--surface);
      color: var(--text);
      font: inherit;
      font-size: 0.75rem;
      line-height: 1.2;
      cursor: pointer;
    }
    .day-picker button[aria-pressed='true'] {
      border-color: var(--accent);
      background: var(--accent-soft);
      color: var(--accent);
      font-weight: 700;
    }
    .day-picker strong {
      font-size: 1rem;
    }
    .day-count {
      color: var(--muted);
      font-size: 0.6875rem;
    }
    .day-list .row {
      padding: 0.5rem 0;
      flex-wrap: nowrap;
    }
    .day-list .entry-remove {
      position: static;
      flex: none;
      width: 44px;
      height: 44px;
      border: 1px solid var(--border);
    }
    /* Wide screens: the add form is one row of fields under the week. */
    @media (min-width: 768px) {
      .plan-form {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
        gap: 0.75rem;
        align-items: end;
      }
      .plan-form .form-row {
        display: contents;
      }
      .plan-form .field {
        margin: 0;
      }
    }
  `,
  template: `
    <div class="page plan-page">
      <header class="page-header">
        <h1>{{ i18n.t('plan.title') }}</h1>
        <p class="muted">{{ i18n.t('plan.intro') }}</p>
      </header>

      @if (notice(); as notice) {
        @if (notice.at === 'top') {
          <p
            id="plan-notice-top"
            tabindex="-1"
            class="notice"
            [class.notice-error]="notice.error"
            [attr.role]="notice.error ? 'alert' : 'status'"
          >
            {{ notice.text }}
          </p>
        }
      }

      <div class="plan-layout">
        <div class="col plan-side">
          <section class="card" aria-labelledby="publish-heading">
            <div class="publish">
              <div>
                <h2 id="publish-heading">{{ i18n.t('plan.publishTitle') }}</h2>
                <p>
                  @if (plan()?.latestRevision; as revision) {
                    {{
                      i18n.t('plan.published', {
                        n: revision.number,
                        time: i18n.formatDate(revision.publishedAt, company.timeZone(), 'short'),
                      })
                    }}
                  } @else {
                    {{ i18n.t('plan.neverPublished') }}
                  }
                  @if (plan()?.unpublished) {
                    <span class="badge" data-status="pending">{{
                      i18n.t('plan.unpublished')
                    }}</span>
                  }
                </p>
              </div>
              <button
                type="button"
                class="btn btn-primary"
                [disabled]="busy() || !plan()?.unpublished"
                (click)="publish()"
              >
                {{ i18n.t('plan.publish') }}
              </button>
            </div>
            <p class="small calendar-link">
              <a routerLink="/plan/calendar">{{ i18n.t('plan.calendarLink') }}</a>
            </p>
            <p class="small calendar-link">
              <a routerLink="/plan/catch-up-rest">{{ i18n.t('plan.catchUpRestLink') }}</a>
            </p>
            <p class="small calendar-link">
              <a routerLink="/plan/weekend-work">{{ i18n.t('weekendWork.title') }}</a>
            </p>
            <p class="small calendar-link">
              <a routerLink="/plan/economic-unemployment">{{
                i18n.t('plan.economicUnemploymentLink')
              }}</a>
            </p>
            <p class="small calendar-link">
              <a routerLink="/economic-unemployment">{{ i18n.t('plan.economicDaysLink') }}</a>
            </p>
            <p class="small calendar-link">
              <a routerLink="/plan/sick-pay-refund">{{ i18n.t('sickPay.title') }}</a>
            </p>
            <p class="small calendar-link">
              <a routerLink="/plan/leave-balances">{{ i18n.t('leaveDays.title') }}</a>
            </p>
            <p class="small calendar-link">
              <a routerLink="/plan/closure-days">{{ i18n.t('closureDays.title') }}</a>
            </p>
            <p class="small calendar-link">
              <a routerLink="/plan/trainings">{{ i18n.t('trainings.title') }}</a>
            </p>
            <p class="small calendar-link">
              <a routerLink="/plan/apprentices">{{ i18n.t('apprentices.title') }}</a>
            </p>
            <p class="small calendar-link">
              <a routerLink="/plan/flexi-jobs">{{ i18n.t('flexiJobs.title') }}</a>
            </p>
            <p class="small calendar-link">
              <a routerLink="/plan/student-contracts">{{ i18n.t('studentWork.title') }}</a>
            </p>
            <p class="small calendar-link">
              <a routerLink="/plan/temporary-contracts">{{ i18n.t('tempContracts.title') }}</a>
            </p>
            <p class="small calendar-link">
              <a routerLink="/plan/long-service">{{ i18n.t('longService.title') }}</a>
            </p>
            <p class="small calendar-link">
              <a routerLink="/plan/worker-requests">{{ i18n.t('workerRequests.title') }}</a>
            </p>
          </section>

          <flie-ready-check />
          <flie-plan-work-rules [shifts]="plan()?.shifts ?? []" [week]="week()" />
          <flie-plan-part-time
            [shifts]="plan()?.shifts ?? []"
            [week]="week()"
            [revision]="plan()?.latestRevision?.number ?? null"
          />
          <flie-plan-apprentices [shifts]="plan()?.shifts ?? []" />
          <flie-plan-students [shifts]="plan()?.shifts ?? []" [week]="week()" />
          <flie-plan-contracts [shifts]="plan()?.shifts ?? []" />
          <flie-plan-early-starts [shifts]="plan()?.shifts ?? []" />
          <flie-plan-working-time [plan]="plan()" [sites]="sites()" [week]="week()" />
          <flie-site-permit-gaps [shifts]="plan()?.shifts ?? []" />
          <flie-absence-review [workers]="workers()" (changed)="reload()" />
          <flie-plan-safety [shifts]="plan()?.shifts ?? []" />
          <flie-plan-lending
            [shifts]="plan()?.shifts ?? []"
            [workers]="workers()"
            [sites]="sites()"
          />
          <flie-plan-vehicle-papers [shifts]="plan()?.shifts ?? []" />
          <flie-plan-zones
            [shifts]="plan()?.shifts ?? []"
            [from]="week()"
            [to]="days()[6] ?? week()"
          />
        </div>

        <div class="col plan-main">
          <section class="card" aria-labelledby="week-heading">
            <div class="week-head">
              <h2 id="week-heading">
                {{ i18n.t('plan.week', { date: i18n.formatLocalDate(week()) }) }}
              </h2>
              <div class="row-actions">
                <button type="button" class="btn btn-secondary" (click)="move(-7)">
                  ← {{ i18n.t('plan.previous') }}
                </button>
                <button type="button" class="btn btn-secondary" (click)="move(7)">
                  {{ i18n.t('plan.next') }} →
                </button>
              </div>
            </div>
            @if (unexplained() > 0) {
              <p class="notice" role="status">
                {{ i18n.t('plan.dayOffWarnings', { n: unexplained() }) }}
              </p>
            }

            @if (wide()) {
              <!-- People down the side, days across: the whole week of a crew on one screen. -->
              <div
                class="grid-scroll"
                tabindex="0"
                role="region"
                [attr.aria-label]="i18n.t('plan.week', { date: i18n.formatLocalDate(week()) })"
              >
                <table class="week-grid">
                  <thead>
                    <tr>
                      <th scope="col" class="col-name">{{ i18n.t('plan.worker') }}</th>
                      @for (day of dayLabels(); track day.date) {
                        <th scope="col" [class.today]="day.date === today">
                          <abbr [attr.title]="day.long">{{ day.short }}</abbr>
                          @for (off of daysOffOn(day.date); track off.id) {
                            <span class="day-off-name">{{ off.name }}</span>
                          }
                        </th>
                      }
                      <th scope="col" class="col-total">{{ i18n.t('timesheets.total') }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (person of people(); track person.id) {
                      <tr>
                        <th scope="row">{{ person.name }}</th>
                        @for (day of days(); track day) {
                          <td [class.today]="day === today" [class.day-off]="isDayOff(day)">
                            <div class="cell">
                              @for (shift of shiftsFor(person.id, day); track shift.id) {
                                <div class="entry" [class.entry-warning]="unexplainedShift(shift)">
                                  <span class="entry-time"
                                    >{{ shift.startsAt }}–{{ shift.endsAt }}</span
                                  >
                                  <span class="entry-site">{{ shift.worksiteLabel }}</span>
                                  @if (dayOffNote(shift); as note) {
                                    <span class="entry-note">{{ note }}</span>
                                  }
                                  <button
                                    type="button"
                                    class="entry-remove"
                                    [disabled]="busy()"
                                    (click)="removeShift(shift.id)"
                                    [attr.aria-label]="
                                      i18n.t('plan.removeShift', {
                                        name: shift.workerName,
                                        date: i18n.formatLocalDate(shift.date),
                                        time: shift.startsAt,
                                      })
                                    "
                                    [attr.title]="i18n.t('plan.remove')"
                                  >
                                    ×
                                  </button>
                                </div>
                              }
                              @for (absence of absencesFor(person.id, day); track absence.id) {
                                <div class="entry entry-absence">
                                  <span class="entry-time"
                                    >{{ absence.startsAt }}–{{ absence.endsAt }}</span
                                  >
                                  <span class="entry-site"
                                    >{{ i18n.t('plan.absent') }} {{ absenceLabel(absence) }}</span
                                  >
                                  <!-- A day of an approved request goes by cancelling the request. -->
                                  @if (absence.requestId === null) {
                                    <button
                                      type="button"
                                      class="entry-remove"
                                      [disabled]="busy()"
                                      (click)="removeAbsence(absence.id)"
                                      [attr.aria-label]="
                                        i18n.t('plan.removeAbsence', {
                                          name: absence.workerName,
                                          date: i18n.formatLocalDate(absence.date),
                                          time: absence.startsAt,
                                        })
                                      "
                                      [attr.title]="i18n.t('plan.remove')"
                                    >
                                      ×
                                    </button>
                                  }
                                </div>
                              }
                              @if (
                                shiftsFor(person.id, day).length === 0 &&
                                absencesFor(person.id, day).length === 0
                              ) {
                                <!-- A pointer shortcut that fills in the form below; the form itself is the keyboard path. -->
                                <button
                                  type="button"
                                  class="cell-add"
                                  tabindex="-1"
                                  [attr.aria-label]="
                                    i18n.t('plan.addFor', {
                                      name: person.name,
                                      date: i18n.formatLocalDate(day),
                                    })
                                  "
                                  (click)="prefill(person.id, day)"
                                >
                                  +
                                </button>
                              }
                            </div>
                          </td>
                        }
                        <td class="col-total">{{ weekHours(person.id) }}</td>
                      </tr>
                    } @empty {
                      <tr>
                        <td [attr.colspan]="9" class="muted">{{ i18n.t('plan.nothing') }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            } @else {
              <!-- Phones: one day at a time, with the number of entries on each day. -->
              <div class="day-picker" role="group" [attr.aria-label]="i18n.t('plan.chooseDay')">
                @for (day of dayLabels(); track day.date) {
                  <button
                    type="button"
                    [attr.aria-pressed]="day.date === selectedDay()"
                    [attr.aria-label]="day.long"
                    (click)="selectedDay.set(day.date)"
                  >
                    <span>{{ day.weekday }}</span>
                    <strong>{{ day.dayOfMonth }}</strong>
                    <span class="day-count"
                      >{{ countOn(day.date)
                      }}{{ isDayOff(day.date) ? ' · ' + i18n.t('plan.off') : '' }}</span
                    >
                  </button>
                }
              </div>
              <h3 class="visually-hidden">
                {{ i18n.formatDate(selectedDay() + 'T12:00:00Z', 'UTC') }}
              </h3>
              @for (off of daysOffOn(selectedDay()); track off.id) {
                <p class="small">
                  <span class="badge" data-status="draft">{{ i18n.t('plan.off') }}</span>
                  {{ off.name }} · {{ kindLabel(off.kind) }}
                </p>
              }
              <ul class="rows day-list">
                @for (shift of shiftsOn(selectedDay()); track shift.id) {
                  <li class="row">
                    <div class="row-main">
                      <span class="row-title">{{ shift.workerName }}</span>
                      <span class="row-meta"
                        >{{ shift.startsAt }}–{{ shift.endsAt }} · {{ shift.worksiteLabel }}</span
                      >
                      @if (dayOffNote(shift); as note) {
                        <span class="row-meta" [class.entry-warning]="unexplainedShift(shift)">
                          <span class="entry-note">{{ note }}</span>
                        </span>
                      }
                    </div>
                    <button
                      type="button"
                      class="entry-remove"
                      [disabled]="busy()"
                      (click)="removeShift(shift.id)"
                      [attr.aria-label]="
                        i18n.t('plan.removeShift', {
                          name: shift.workerName,
                          date: i18n.formatLocalDate(shift.date),
                          time: shift.startsAt,
                        })
                      "
                      [attr.title]="i18n.t('plan.remove')"
                    >
                      ×
                    </button>
                  </li>
                }
                @for (absence of absencesOn(selectedDay()); track absence.id) {
                  <li class="row">
                    <div class="row-main">
                      <span class="row-title">{{ absence.workerName }}</span>
                      <span class="row-meta">
                        <span class="badge" data-status="draft">{{ i18n.t('plan.absent') }}</span>
                        {{ absence.startsAt }}–{{ absence.endsAt }} {{ absenceLabel(absence) }}
                      </span>
                    </div>
                    @if (absence.requestId === null) {
                      <button
                        type="button"
                        class="entry-remove"
                        [disabled]="busy()"
                        (click)="removeAbsence(absence.id)"
                        [attr.aria-label]="
                          i18n.t('plan.removeAbsence', {
                            name: absence.workerName,
                            date: i18n.formatLocalDate(absence.date),
                            time: absence.startsAt,
                          })
                        "
                        [attr.title]="i18n.t('plan.remove')"
                      >
                        ×
                      </button>
                    }
                  </li>
                }
                @if (countOn(selectedDay()) === 0) {
                  <li class="muted small">{{ i18n.t('plan.nothing') }}</li>
                }
              </ul>
            }
          </section>

          <div>
            <section class="card" aria-labelledby="add-heading">
              <h2 id="add-heading">{{ i18n.t('plan.add') }}</h2>
              <form class="form plan-form" (submit)="$event.preventDefault(); add()">
                <div class="field">
                  <label class="field-label" for="plan-kind">{{ i18n.t('plan.kind') }}</label>
                  <select id="plan-kind" (change)="kind.set($any($event.target).value)">
                    <option value="shift" [selected]="kind() === 'shift'">
                      {{ i18n.t('plan.kindShift') }}
                    </option>
                    <option value="absence" [selected]="kind() === 'absence'">
                      {{ i18n.t('plan.kindAbsence') }}
                    </option>
                  </select>
                </div>
                <div class="field">
                  <label class="field-label" for="plan-worker">{{ i18n.t('plan.worker') }}</label>
                  <select
                    id="plan-worker"
                    required
                    (change)="workerId.set($any($event.target).value)"
                  >
                    <option value="" [selected]="workerId() === ''" disabled>—</option>
                    @for (worker of workers(); track worker.id) {
                      <option [value]="worker.id" [selected]="worker.id === workerId()">
                        {{ worker.displayName }}
                      </option>
                    }
                  </select>
                </div>
                @if (kind() === 'shift') {
                  <div class="field">
                    <label class="field-label" for="plan-site">{{ i18n.t('plan.site') }}</label>
                    <select
                      id="plan-site"
                      required
                      (change)="siteId.set($any($event.target).value)"
                    >
                      <option value="" [selected]="siteId() === ''" disabled>—</option>
                      @for (site of sites(); track site.id) {
                        <option [value]="site.id" [selected]="site.id === siteId()">
                          {{ site.label }}
                        </option>
                      }
                    </select>
                  </div>
                }
                <div class="form-row">
                  <div class="field">
                    <label class="field-label" for="plan-date">{{ i18n.t('plan.date') }}</label>
                    <input
                      id="plan-date"
                      type="date"
                      required
                      [value]="dateField()"
                      (input)="setDate($any($event.target).value)"
                    />
                  </div>
                  <div class="field">
                    <label class="field-label" for="plan-start">{{ i18n.t('plan.from') }}</label>
                    <input
                      id="plan-start"
                      type="time"
                      required
                      [value]="startsAt()"
                      (input)="startsAt.set($any($event.target).value)"
                    />
                  </div>
                  <div class="field">
                    <label class="field-label" for="plan-end">{{ i18n.t('plan.until') }}</label>
                    <input
                      id="plan-end"
                      type="time"
                      required
                      [value]="endsAt()"
                      (input)="endsAt.set($any($event.target).value)"
                    />
                  </div>
                </div>
                @if (kind() === 'shift' && formDaysOff().length > 0) {
                  <p class="notice" id="plan-day-off-warning">
                    {{
                      i18n.t('plan.dayOffWarning', {
                        date: i18n.formatLocalDate(date()),
                        names: dayOffNames(formDaysOff()),
                      })
                    }}
                    @if (formRestDay()) {
                      {{ i18n.t('plan.restDayWarning') }}
                    }
                  </p>
                  <div class="field">
                    <label class="field-label" for="plan-day-off-reason">{{
                      i18n.t('plan.dayOffReason')
                    }}</label>
                    <input
                      id="plan-day-off-reason"
                      maxlength="200"
                      aria-describedby="plan-day-off-warning"
                      [value]="dayOffReason()"
                      (input)="dayOffReason.set($any($event.target).value)"
                    />
                  </div>
                }
                @if (kind() === 'absence') {
                  <div class="field">
                    <label class="field-label" for="plan-reason">{{ i18n.t('plan.reason') }}</label>
                    <input
                      id="plan-reason"
                      maxlength="200"
                      [value]="reason()"
                      (input)="reason.set($any($event.target).value)"
                    />
                  </div>
                  <label class="choice">
                    <input
                      type="checkbox"
                      [checked]="catchUpRest()"
                      [disabled]="economic()"
                      (change)="catchUpRest.set($any($event.target).checked)"
                    />
                    <span>{{ i18n.t('plan.catchUpRest') }}</span>
                  </label>
                  <!-- BC42 Part B (ADR 0064): the worker still just sees no work. -->
                  <label class="choice">
                    <input
                      type="checkbox"
                      data-testid="plan-economic"
                      [checked]="economic()"
                      [disabled]="catchUpRest()"
                      (change)="economic.set($any($event.target).checked)"
                    />
                    <span>{{ i18n.t('plan.economic') }}</span>
                  </label>
                }
                <button type="submit" class="btn btn-primary" [disabled]="busy() || !canAdd()">
                  {{ i18n.t('plan.addButton') }}
                </button>
              </form>
              <!-- Feedback where the person is looking: the form is at the bottom of a long page. -->
              @if (notice(); as notice) {
                @if (notice.at === 'form') {
                  <p
                    id="plan-notice-form"
                    tabindex="-1"
                    class="notice"
                    [class.notice-error]="notice.error"
                    [attr.role]="notice.error ? 'alert' : 'status'"
                  >
                    {{ notice.text }}
                  </p>
                }
              }
            </section>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class PlanPage implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  protected readonly week = signal(mondayOf(localToday(this.company.timeZone())));
  protected readonly days = computed(() =>
    [0, 1, 2, 3, 4, 5, 6].map((n) => shiftDays(this.week(), n)),
  );
  protected readonly today = localToday(this.company.timeZone());
  /** Phones show one day at a time; wider screens show the week as a grid. */
  protected readonly wide = signal(true);
  protected readonly selectedDay = signal(this.today);
  protected readonly dayLabels = computed(() =>
    this.days().map((date) => {
      const instant = new Date(`${date}T12:00:00Z`);
      const format = (options: Intl.DateTimeFormatOptions): string =>
        new Intl.DateTimeFormat(this.i18n.locale(), { ...options, timeZone: 'UTC' }).format(
          instant,
        );
      return {
        date,
        short: format({ weekday: 'short', day: 'numeric' }),
        weekday: format({ weekday: 'short' }),
        dayOfMonth: format({ day: 'numeric' }),
        long: format({ weekday: 'long', day: 'numeric', month: 'long' }),
      };
    }),
  );
  protected readonly plan = signal<Plan | null>(null);
  protected readonly workers = signal<Worker[]>([]);
  protected readonly sites = signal<Worksite[]>([]);
  /** Archived sites included: a planned shift may still name one. */
  private readonly siteFacts = signal<ReadonlyMap<string, Worksite>>(new Map());
  protected readonly notice = signal<{
    text: string;
    error: boolean;
    at: 'top' | 'form';
  } | null>(null);
  protected readonly busy = signal(false);
  protected readonly kind = signal<'shift' | 'absence'>('shift');
  protected readonly workerId = signal('');
  protected readonly siteId = signal('');
  protected readonly date = signal(localToday(this.company.timeZone()));
  /**
   * What the date field shows, set only when the page picks a day. Typing updates `date` alone:
   * writing the typed value back into the field restarts the browser's part-by-part entry, which
   * turned a typed 01/01/2027 into 10/12/0027.
   */
  protected readonly dateField = signal(this.date());
  protected readonly startsAt = signal('07:00');
  protected readonly endsAt = signal('15:30');
  protected readonly reason = signal('');
  /** Whether a new absence is a catch-up rest day for the working-time ledger (BC22). */
  protected readonly catchUpRest = signal(false);
  /** Whether a new absence is a day of "no work, economic reasons" (BC42 Part B). */
  protected readonly economic = signal(false);
  /** The days off on the form's date, which may lie outside the week on screen (BC12). */
  private readonly formCalendar = signal<CalendarList>({ entries: [] });
  /** The company's days off on that date and, once a site is chosen, that site's. */
  protected readonly formDaysOff = computed(() => {
    const { entries, siteEntries } = this.formCalendar();
    return [...entries, ...this.forSite(siteEntries ?? [], this.siteId())];
  });
  /** A collective rest day: the sector's own days have a rule on work and catch-up rest. */
  protected readonly formRestDay = computed(() =>
    this.formDaysOff().some((entry) => entry.kind === 'rest-day'),
  );
  protected readonly dayOffReason = signal('');
  protected readonly canAdd = computed(
    () =>
      this.workerId() !== '' &&
      this.date() !== '' &&
      this.startsAt() < this.endsAt() &&
      (this.kind() === 'absence' || this.siteId() !== ''),
  );
  /** Shifts this week on a day off with no reason, such as a day added after they were planned. */
  protected readonly unexplained = computed(
    () => (this.plan()?.shifts ?? []).filter((shift) => this.unexplainedShift(shift)).length,
  );

  /** Everyone who can be planned, plus anyone already planned this week, by name. */
  protected readonly people = computed(() => {
    const names = new Map<string, string>();
    for (const worker of this.workers()) names.set(worker.id, worker.displayName);
    const plan = this.plan();
    for (const entry of [...(plan?.shifts ?? []), ...(plan?.absences ?? [])])
      if (!names.has(entry.workerId)) names.set(entry.workerId, entry.workerName);
    return [...names]
      .map(([id, name]) => ({ id, name }))
      .sort((a, b) => a.name.localeCompare(b.name, this.i18n.locale()));
  });

  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    void this.load();
    void this.loadFormDay();
    void this.api.get<{ workers: Worker[] }>('/workers').then(({ workers }) => {
      this.workers.set(workers.filter((worker) => worker.active));
    });
    void this.api.get<{ worksites: Worksite[] }>('/worksites').then(({ worksites }) => {
      this.sites.set(worksites.filter((site) => site.state === 'active'));
      this.siteFacts.set(new Map(worksites.map((site) => [site.id, site])));
    });
    if (typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia('(min-width: 768px)');
    this.wide.set(query.matches);
    const update = (event: MediaQueryListEvent): void => {
      this.wide.set(event.matches);
    };
    query.addEventListener('change', update);
    this.destroyRef.onDestroy(() => {
      query.removeEventListener('change', update);
    });
  }

  protected shiftsOn(day: string): PlanShift[] {
    return (this.plan()?.shifts ?? []).filter((shift) => shift.date === day);
  }

  protected absencesOn(day: string): PlanAbsence[] {
    return (this.plan()?.absences ?? []).filter((absence) => absence.date === day);
  }

  protected daysOffOn(day: string): CalendarEntry[] {
    return entriesOn(this.plan()?.calendar ?? [], day);
  }

  private forSite(entries: readonly CalendarEntry[], siteId: string): CalendarEntry[] {
    const region = this.siteFacts().get(siteId)?.region ?? null;
    return entries.filter((entry) => reachesSite(entry, { id: siteId, region }));
  }

  /** The days off a shift is on: the company's, and those of its site or the site's region. */
  private shiftDaysOff(shift: PlanShift): CalendarEntry[] {
    const forSites = entriesOn(this.plan()?.siteCalendar ?? [], shift.date);
    return [...this.daysOffOn(shift.date), ...this.forSite(forSites, shift.worksiteId)];
  }

  protected isDayOff(day: string): boolean {
    return this.daysOffOn(day).length > 0;
  }

  protected unexplainedShift(shift: PlanShift): boolean {
    return shift.dayOffReason === null && this.shiftDaysOff(shift).length > 0;
  }

  /** What the plan says about a shift on a day off: its reason, or that it has none. */
  protected dayOffNote(shift: PlanShift): string | null {
    if (shift.dayOffReason !== null)
      return this.i18n.t('plan.dayOffShift', { reason: shift.dayOffReason });
    const off = this.shiftDaysOff(shift);
    return off.length > 0
      ? this.i18n.t('plan.dayOffNoReason', { names: this.dayOffNames(off) })
      : null;
  }

  protected kindLabel(kind: CalendarKind): string {
    return this.i18n.t(`calendar.kind.${kind}`);
  }

  protected dayOffNames(entries: readonly CalendarEntry[]): string {
    return entries.map((entry) => entry.name).join(', ');
  }

  protected setDate(date: string): void {
    this.date.set(date);
    void this.loadFormDay();
  }

  /** Reads whether the form's date is a day off, so the form can ask for a reason beforehand. */
  private async loadFormDay(): Promise<void> {
    const date = this.date();
    if (date === '') {
      this.formCalendar.set({ entries: [] });
      return;
    }
    try {
      const list = await this.api.get<CalendarList>(`/calendar?from=${date}&to=${date}`);
      if (date === this.date()) this.formCalendar.set(list);
    } catch {
      // Unknown: the server still asks for a reason if the day turns out to be off.
      if (date === this.date()) this.formCalendar.set({ entries: [] });
    }
  }

  protected shiftsFor(workerId: string, day: string): PlanShift[] {
    return this.shiftsOn(day).filter((shift) => shift.workerId === workerId);
  }

  protected absencesFor(workerId: string, day: string): PlanAbsence[] {
    return this.absencesOn(day).filter((absence) => absence.workerId === workerId);
  }

  /** The free-text reason of an absence entered here, or the category of a request's day. */
  protected absenceLabel(absence: PlanAbsence): string {
    const label =
      absence.category === null
        ? absence.reason
        : this.i18n.t(`absence.category.${absence.category}`);
    if (absence.kind === 'economic-unemployment')
      return `${this.i18n.t('plan.economicShort')}${label === '' ? '' : ` · ${label}`}`;
    return absence.catchUpRest === true
      ? `${this.i18n.t('plan.catchUpRestShort')}${label === '' ? '' : ` · ${label}`}`
      : label;
  }

  /** After a request is approved or cancelled, its days appear on or leave the plan. */
  protected reload(): void {
    void this.load();
  }

  protected countOn(day: string): number {
    return this.shiftsOn(day).length + this.absencesOn(day).length;
  }

  /** Planned shift hours in the week, as h:mm; a display sum, not a payroll figure. */
  protected weekHours(workerId: string): string {
    const minutes = (this.plan()?.shifts ?? [])
      .filter((shift) => shift.workerId === workerId)
      .reduce((sum, shift) => sum + toMinutes(shift.endsAt) - toMinutes(shift.startsAt), 0);
    if (minutes === 0) return '–';
    return `${String(Math.floor(minutes / 60))}:${String(minutes % 60).padStart(2, '0')}`;
  }

  /** Fills in the form for a person and day picked in the grid, then moves there. */
  protected prefill(workerId: string, day: string): void {
    this.kind.set('shift');
    this.workerId.set(workerId);
    this.dateField.set(day);
    this.setDate(day);
    // Focusing the field also scrolls it into view.
    document.getElementById('plan-site')?.focus();
  }

  protected move(days: number): void {
    this.week.set(shiftDays(this.week(), days));
    const today = this.today;
    this.selectedDay.set(
      today >= this.week() && today <= shiftDays(this.week(), 6) ? today : this.week(),
    );
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      this.plan.set(
        await this.api.get<Plan>(`/plan?from=${this.week()}&to=${shiftDays(this.week(), 6)}`),
      );
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected async add(): Promise<void> {
    const shift = this.kind() === 'shift';
    // On a phone, show the day of the new entry when it is in the week on screen.
    if (this.days().includes(this.date())) this.selectedDay.set(this.date());
    await this.run(
      () =>
        this.api.send('POST', shift ? '/plan/shifts' : '/plan/absences', {
          id: crypto.randomUUID(),
          workerId: this.workerId(),
          date: this.date(),
          startsAt: this.startsAt(),
          endsAt: this.endsAt(),
          ...(shift
            ? {
                worksiteId: this.siteId(),
                ...(this.formDaysOff().length > 0 && this.dayOffReason().trim() !== ''
                  ? { dayOffReason: this.dayOffReason().trim() }
                  : {}),
              }
            : {
                reason: this.reason().trim(),
                ...(this.catchUpRest() ? { catchUpRest: true } : {}),
                ...(this.economic() ? { kind: 'economic-unemployment' } : {}),
              }),
        }),
      shift ? 'plan.shiftAdded' : 'plan.absenceAdded',
    );
    if (shift) await this.loadFormDay();
  }

  protected async removeShift(id: string): Promise<void> {
    await this.run(() => this.api.send('DELETE', `/plan/shifts/${id}`), 'plan.removed');
  }

  protected async removeAbsence(id: string): Promise<void> {
    await this.run(() => this.api.send('DELETE', `/plan/absences/${id}`), 'plan.removed');
  }

  protected async publish(): Promise<void> {
    const basedOn = this.plan()?.latestRevision?.number ?? null;
    await this.run(
      () => this.api.send('POST', '/plan/publish', { mutationId: crypto.randomUUID(), basedOn }),
      'plan.publishedNow',
    );
  }

  private async run(
    action: () => Promise<unknown>,
    done: 'plan.shiftAdded' | 'plan.absenceAdded' | 'plan.removed' | 'plan.publishedNow',
  ): Promise<void> {
    const at = done === 'plan.shiftAdded' || done === 'plan.absenceAdded' ? 'form' : 'top';
    const restore = holdFocus(() => document.getElementById(`plan-notice-${at}`));
    this.busy.set(true);
    try {
      await action();
      this.notice.set({ text: this.i18n.t(done), error: false, at });
    } catch (error: unknown) {
      this.fail(error, at);
    } finally {
      this.busy.set(false);
    }
    await this.load();
    restore();
  }

  private fail(error: unknown, at: 'top' | 'form' = 'top'): void {
    this.notice.set({
      text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      error: true,
      at,
    });
  }
}

function toMinutes(time: string): number {
  const [hours = '0', minutes = '0'] = time.split(':');
  return Number(hours) * 60 + Number(minutes);
}
