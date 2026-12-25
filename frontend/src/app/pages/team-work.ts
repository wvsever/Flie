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
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { downloadText } from '../shared/download';
import { holdFocus } from '../shared/focus';
import {
  employerOn,
  openSiteDays,
  siteProof,
  teamWorkCsv,
  teamWorkRows,
  verdict,
  type OpenSiteDay,
  type TeamOutcome,
  type TeamPartner,
  type TeamSite,
  type TeamWorkDay,
  type TeamWorkMonth,
} from '../shared/team-work';
import { localToday, shiftDays } from '../shared/today';
import type { Apprentice } from './apprentice-rules';
import { learnersOn, type Learners, type StudentList } from './team-learners';
import { TeamWorkCard, type TeamAnswer } from './team-work-card';
import { TeamWorkStatement } from './team-work-statement';
import { agencyStatements } from './team-work-statement-rules';

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'choice-off': 'teamWork.off',
  'week-not-approved': 'teamWork.notApproved',
  'more-than-worked': 'teamWork.moreThanWorked',
  'no-time': 'teamWork.noTime',
};

/**
 * Team work on site, a month at a time (BC51, ADR 0125), for administrators from the payroll
 * export, once the company switched it on. Flie shows who was on a site together in approved
 * weeks; the office says who worked as a team and on what. The month downloads as a draft list for
 * the payroll office. No pay, no tax, no amount.
 */
@Component({
  selector: 'flie-team-work',
  imports: [RouterLink, TeamWorkCard, TeamWorkStatement],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/payroll">← {{ i18n.t('wageCategories.back') }}</a>
        </p>
        <h1>{{ i18n.t('teamWork.title') }}</h1>
        <p class="muted">{{ i18n.t('teamWork.intro') }}</p>
        <p class="notice small" role="note" data-draft>{{ i18n.t('teamWork.draft') }}</p>
      </header>
      @if (notice(); as notice) {
        <p
          id="team-work-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (data()?.enabled === false) {
        <p class="notice" role="note" data-off>
          {{ i18n.t('teamWork.off') }}
          <a routerLink="/settings/choices">{{ i18n.t('partTime.settings') }}</a>
        </p>
      } @else {
        <div class="field">
          <label class="field-label" for="team-month">{{ i18n.t('travelDays.month') }}</label>
          <input
            id="team-month"
            type="month"
            required
            [value]="month()"
            (change)="show($any($event.target).value)"
          />
        </div>
      }
      @if (data(); as data) {
        @if (data.enabled) {
          <section class="card" aria-labelledby="team-open">
            <h2 id="team-open">{{ i18n.t('teamWork.open') }}</h2>
            <p class="small">{{ i18n.t('teamWork.openHint') }}</p>
            @if (unread()) {
              <p class="notice small" role="note" data-unread>
                {{ i18n.t('teamWork.listsUnread') }}
              </p>
            }
            @for (day of together(); track day.date + day.worksiteId) {
              <flie-team-work-card
                [day]="day"
                [site]="siteLabel(day.worksiteId)"
                [nameOf]="nameOf"
                [task]="taskAt(day.worksiteId)"
                [learners]="learnersOn(day.date)"
                [busy]="busy()"
                (answered)="answer(day, $event)"
              />
            } @empty {
              <p class="muted">{{ i18n.t('teamWork.noneOpen') }}</p>
            }
            @if (alone().length > 0) {
              <details>
                <summary>{{ i18n.t('teamWork.alone', { count: alone().length }) }}</summary>
                <p class="small">{{ i18n.t('teamWork.aloneHint') }}</p>
                @for (day of alone(); track day.date + day.worksiteId) {
                  <flie-team-work-card
                    [day]="day"
                    [site]="siteLabel(day.worksiteId)"
                    [nameOf]="nameOf"
                    [task]="taskAt(day.worksiteId)"
                    [learners]="learnersOn(day.date)"
                    [busy]="busy()"
                    (answered)="answer(day, $event)"
                  />
                }
              </details>
            }
          </section>

          <section class="card" aria-labelledby="team-answers">
            <h2 id="team-answers">{{ i18n.t('teamWork.answers') }}</h2>
            <ul class="rows">
              @for (day of data.days; track day.id) {
                <li class="row" [attr.data-answer]="day.outcome">
                  <div class="row-main">
                    <span class="row-title">{{
                      i18n.t('teamWork.answerTitle', {
                        date: i18n.formatLocalDate(day.date),
                        site: siteLabel(day.worksiteId),
                      })
                    }}</span>
                    <span class="row-meta">{{ describe(day) }}</span>
                    <span class="small">{{ members(day) }}</span>
                    @if (verdictText(day); as text) {
                      <span class="small" data-verdict>{{ text }}</span>
                    }
                    @if (notTicked(day); as names) {
                      <span class="notice small" data-not-ticked>{{
                        i18n.t('teamWork.notTicked', { names })
                      }}</span>
                    }
                    <span class="muted small">{{
                      i18n.t('teamWork.confirmed', {
                        name: day.confirmedByName,
                        date: i18n.formatDate(day.confirmedAt, data.timeZone, 'short'),
                      })
                    }}</span>
                  </div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="
                        i18n.t('teamWork.removeOne', {
                          date: i18n.formatLocalDate(day.date),
                          site: siteLabel(day.worksiteId),
                        })
                      "
                      (click)="remove(day)"
                    >
                      {{ i18n.t('wageCategories.remove') }}
                    </button>
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('teamWork.noAnswers') }}</li>
              }
            </ul>
          </section>

          <section class="card" aria-labelledby="team-list">
            <h2 id="team-list">{{ i18n.t('teamWork.list') }}</h2>
            <p class="small">{{ i18n.t('teamWork.listHint') }}</p>
            <ul class="rows">
              @for (row of rows(); track row.workerId) {
                <li class="row" [attr.data-worker]="row.workerId">
                  <div class="row-main">
                    <span class="row-title">{{ row.name }}</span>
                    <span class="row-meta">{{
                      i18n.t('teamWork.hours', { team: hours(row.team), total: hours(row.total) })
                    }}</span>
                    @if (row.third !== null) {
                      <span class="small" [attr.data-third]="row.third">{{
                        i18n.t(row.third ? 'teamWork.third' : 'teamWork.belowThird')
                      }}</span>
                    }
                    @if (row.unconfirmed > 0) {
                      <span class="small" data-unconfirmed>{{
                        i18n.t('teamWork.unconfirmed', { hours: hours(row.unconfirmed) })
                      }}</span>
                    }
                    @if (row.unclear > 0) {
                      <span class="small">{{
                        i18n.t('teamWork.unclearHours', { hours: hours(row.unclear) })
                      }}</span>
                    }
                    @if (row.waiting > 0) {
                      <span class="small" data-waiting>{{
                        i18n.t('teamWork.waiting', { hours: hours(row.waiting) })
                      }}</span>
                    }
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('teamWork.noTimeMonth') }}</li>
              }
            </ul>
            @if (rows().length > 0) {
              <button type="button" class="btn btn-secondary" (click)="download()">
                {{ i18n.t('teamWork.download') }}
              </button>
              <p class="muted small">{{ i18n.t('teamWork.downloadNote') }}</p>
            }
          </section>

          @if (sites().length > 0) {
            <section class="card" aria-labelledby="team-sites">
              <h2 id="team-sites">{{ i18n.t('teamWork.sites') }}</h2>
              <ul class="rows">
                @for (site of sites(); track site.worksiteId) {
                  <li class="row" [attr.data-proof]="proof(site)">
                    <div class="row-main">
                      <a class="row-title" [routerLink]="['/sites', site.worksiteId]">{{
                        site.label
                      }}</a>
                      <span class="row-meta">{{ proofText(site) }}</span>
                    </div>
                  </li>
                }
              </ul>
            </section>
          }

          @if (statements().length > 0) {
            <section class="card" aria-labelledby="team-statements">
              <h2 id="team-statements">{{ i18n.t('teamWork.statement.title') }}</h2>
              <p class="small">{{ i18n.t('teamWork.statement.hint') }}</p>
              <p class="notice small" role="note">{{ i18n.t('teamWork.statement.warning') }}</p>
              @for (statement of statements(); track statement.agencyId) {
                <flie-team-work-statement [data]="data" [statement]="statement" />
              }
              <p class="muted small">{{ i18n.t('teamWork.statement.source') }}</p>
            </section>
          }
        }
      }
      <p class="muted small">{{ i18n.t('teamWork.agency') }}</p>
      <p class="muted small">{{ i18n.t('teamWork.source') }}</p>
    </div>
  `,
})
export class TeamWork implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly data = signal<TeamWorkMonth | null>(null);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly month = signal('');

  /** The lists of students and apprentices; read once, and null where one could not be read. */
  private readonly learners = signal<Learners>({ students: null, apprentices: null });
  protected readonly unread = computed(
    () => this.learners().students === null || this.learners().apprentices === null,
  );

  private readonly names = computed(
    () => new Map((this.data()?.people ?? []).map((p) => [p.workerId, p.workerName])),
  );
  protected readonly nameOf = (id: string): string =>
    this.names().get(id) ?? this.i18n.t('wageCategories.unknownWorker');
  private readonly open = computed(() => {
    const data = this.data();
    return data === null ? [] : openSiteDays(data);
  });
  protected readonly together = computed(() => this.open().filter((day) => day.together));
  protected readonly alone = computed(() => this.open().filter((day) => !day.together));
  protected readonly rows = computed(() => {
    const data = this.data();
    return data === null ? [] : teamWorkRows(data);
  });
  /** The sites of the teams that count: only those need proof. */
  protected readonly sites = computed(() => {
    const used = new Set(this.rows().flatMap((row) => row.siteIds));
    return (this.data()?.sites ?? []).filter((site) => used.has(site.worksiteId));
  });

  /** One statement per temporary agency with a worker in the month. */
  protected readonly statements = computed(() => {
    const data = this.data();
    return data === null ? [] : agencyStatements(data);
  });

  ngOnInit(): void {
    // The month that just ended is the one the payroll office works on.
    const today = localToday(this.company.timeZone());
    void this.show(shiftDays(`${today.slice(0, 7)}-01`, -1).slice(0, 7));
  }

  /** The same set for a day until the lists change: a new one would reset what a card holds. */
  private readonly learnersPerDay = computed(() => {
    const [lists, days] = [this.learners(), new Map<string, ReadonlySet<string>>()];
    return (date: string): ReadonlySet<string> => {
      const known = days.get(date) ?? learnersOn(lists, date);
      days.set(date, known);
      return known;
    };
  });
  protected learnersOn(date: string): ReadonlySet<string> {
    return this.learnersPerDay()(date);
  }

  /** Members of a team the lists name as a student or learner, while the answer does not. */
  protected notTicked(day: TeamWorkDay): string {
    if (day.outcome !== 'team') return '';
    const listed = this.learnersOn(day.date);
    return day.members
      .filter((member) => !member.learner && listed.has(member.workerId))
      .map((member) => this.nameOf(member.workerId))
      .join(', ');
  }

  private listsRead: Promise<void> | null = null;
  /** Before the first month shows, so a tick never changes under the office's hands. */
  private readLists(): Promise<void> {
    this.listsRead ??= Promise.all([
      this.api.get<StudentList>('/student-contracts').catch(() => null),
      this.api
        .get<{ records: Apprentice[] }>('/apprentices')
        .then(({ records }) => records)
        .catch(() => null),
    ]).then(([students, apprentices]) => {
      this.learners.set({ students, apprentices });
    });
    return this.listsRead;
  }

  protected hours(minutes: number): string {
    return new Intl.NumberFormat(this.i18n.locale(), {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(minutes / 60);
  }

  protected siteLabel(id: string): string {
    return this.data()?.sites.find((site) => site.worksiteId === id)?.label ?? '';
  }

  /** The task last confirmed at the site this month, as a start. */
  protected taskAt(siteId: string): string {
    return (
      (this.data()?.days ?? [])
        .filter((day) => day.worksiteId === siteId && day.task !== null)
        .at(-1)?.task ?? ''
    );
  }

  protected proof(site: TeamSite): string {
    return siteProof(site);
  }

  protected proofText(site: TeamSite): string {
    const proof = siteProof(site);
    if (proof === 'declared')
      return this.i18n.t('teamWork.proof.declared', {
        reference: site.declarations.map((d) => d.reference).join(', '),
      });
    return proof === 'not-required'
      ? this.i18n.t('teamWork.proof.notRequired', { reason: site.notRequired.join(' ') })
      : this.i18n.t('teamWork.proof.none');
  }

  protected describe(day: TeamWorkDay): string {
    return day.outcome === 'team'
      ? this.i18n.t('teamWork.task', { task: day.task ?? '' })
      : this.i18n.t(`teamWork.outcome.${day.outcome}`);
  }

  protected members(day: TeamWorkDay): string {
    const people = this.data()?.people ?? [];
    const list = day.members.map((member) => {
      const text = this.i18n.t('teamWork.member', {
        name: this.nameOf(member.workerId),
        hours: this.hours(member.minutes),
      });
      const employer = employerOn(people, member.workerId, day.date);
      const notes = [
        ...(member.learner ? [this.i18n.t('teamWork.learner')] : []),
        ...(employer === 'agency' || employer === 'other'
          ? [this.i18n.t(`teamWork.employer.${employer}`)]
          : []),
      ];
      return notes.length === 0 ? text : `${text} (${notes.join(', ')})`;
    });
    if (day.partner !== null) list.push(this.i18n.t(this.partnerKey(day.partner)));
    return list.join('; ');
  }

  protected verdictText(day: TeamWorkDay): string {
    const data = this.data();
    const result = data === null ? 'none' : verdict(data, day);
    return result === 'none' || result === 'counts'
      ? ''
      : this.i18n.t(`teamWork.verdict.${result}`);
  }

  private partnerKey(partner: TeamPartner): MessageKey {
    return `teamWork.partner.${partner}`;
  }

  /** Shows a month; an answer for a month that is no longer chosen is dropped. */
  protected async show(month: string): Promise<void> {
    if (!/^\d{4}-\d{2}$/.test(month)) return;
    if (month !== this.month()) this.data.set(null);
    this.month.set(month);
    try {
      const data = await this.api.get<TeamWorkMonth>(`/payroll/team-work?month=${month}`);
      if (data.enabled) await this.readLists();
      if (this.month() === month) this.data.set(data);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected async answer(day: OpenSiteDay, answer: TeamAnswer): Promise<void> {
    const done: Record<TeamOutcome, MessageKey> = {
      team: 'teamWork.saved.team',
      separate: 'teamWork.saved.separate',
      unsure: 'teamWork.saved.unsure',
    };
    await this.run(async () => {
      await this.api.send('POST', '/payroll/team-work', {
        id: crypto.randomUUID(),
        worksiteId: day.worksiteId,
        date: day.date,
        ...answer,
      });
      return this.i18n.t(done[answer.outcome], {
        date: this.i18n.formatLocalDate(day.date),
        site: this.siteLabel(day.worksiteId),
      });
    });
  }

  protected async remove(day: TeamWorkDay): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/payroll/team-work/${day.id}`);
      return this.i18n.t('teamWork.removed', {
        date: this.i18n.formatLocalDate(day.date),
        site: this.siteLabel(day.worksiteId),
      });
    });
  }

  protected download(): void {
    const data = this.data();
    if (data === null) return;
    downloadText(`flie-team-work-${data.month}-draft.csv`, 'text/csv', teamWorkCsv(data));
  }

  private async run(action: () => Promise<string>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('team-work-notice'));
    this.busy.set(true);
    try {
      this.notice.set({ text: await action(), error: false });
      await this.show(this.month());
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    restore();
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError) key = REFUSALS[error.reason ?? ''] ?? error.messageKey();
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
