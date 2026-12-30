import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Employer, Worker, Worksite } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { shiftDays } from '../shared/today';
import type { CalendarList, DayOff } from '../shared/calendar';
import { PrintPaper } from '../shared/print-paper';
import { hoursLabel, hoursOn, weekdayName, type WorkRulesHours } from '../shared/work-rules';
import type { FirstAidCardSettings } from './first-aid-settings';
import { RegisterForm, type FieldValues, type FormField } from './register-form';
import { RegisterPage, type Register } from './register-page';
import {
  copyBy,
  COUNCIL,
  effectiveOn,
  latestInForce,
  remarksUntil,
  REVIEW,
  reviewDue,
  RULES_ITEMS,
  siteStates,
  type RulesAnswer,
  type RulesChange,
  type RulesItem,
  type RulesItemKey,
  type SiteCopy,
  type SiteState,
  type TickedItem,
} from './work-rules-text-rules';

const ANSWERS = ['yes', 'no', 'not-needed'] as const;
const EMPTY_ROWS = [1, 2, 3, 4, 5, 6, 7, 8] as const;

/**
 * Keeping the work rules up to date (BC108, ADR 0236), for administrators: what they must hold and
 * since when, beside what Flie knows; the steps of a change with their days; the sites without a
 * copy; and three papers. The person writes the text, hears the workers and sends the copy.
 */
@Component({
  selector: 'flie-work-rules-text',
  imports: [PrintPaper, RegisterForm, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th,
    td {
      padding: 0.6rem 0.4rem;
      border: 1px solid var(--border);
      text-align: left;
    }
    .choices {
      display: flex;
      flex-wrap: wrap;
      gap: 0 1rem;
      margin: 0;
      padding: 0;
      border: 0;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings/work-rules">← {{ i18n.t('workRules.title') }}</a>
        </p>
        <h1>{{ i18n.t('workRulesText.title') }}</h1>
        <p class="muted">{{ i18n.t('workRulesText.intro') }}</p>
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
      @if (enabled()) {
        <section class="card" aria-labelledby="rules-items">
          <h2 id="rules-items">{{ i18n.t('workRulesText.contents') }}</h2>
          <p>{{ openText() }}</p>
          <p data-review>{{ reviewText() }}</p>
          <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="review()">
            {{ i18n.t('workRulesText.reviewed') }}
          </button>
          <ul class="rows">
            @for (item of items; track item.key) {
              <li class="row" [attr.data-item]="item.key">
                <div class="row-main">
                  <span class="row-title" [id]="'item-' + item.key">{{
                    i18n.t(itemKey(item.key))
                  }}</span>
                  <span class="row-meta">{{ itemMeta(item) }}</span>
                  @if (known()[item.key]; as fact) {
                    <span class="small" data-fact>{{ fact }}</span>
                  }
                </div>
                <fieldset class="choices" [attr.aria-labelledby]="'item-' + item.key">
                  @for (answer of answersFor(item); track answer) {
                    <label class="choice">
                      <input
                        type="radio"
                        [name]="'answer-' + item.key"
                        [value]="answer"
                        [checked]="answerOf(item.key) === answer"
                        [disabled]="busy()"
                        (change)="tick(item.key, answer)"
                      />
                      {{ i18n.t(answerKey(answer)) }}
                    </label>
                  }
                </fieldset>
              </li>
            }
          </ul>
          <p class="small muted">{{ i18n.t('workRulesText.contentsLaw') }}</p>
        </section>
        <section class="card" aria-labelledby="rules-change">
          <h2 id="rules-change">{{ i18n.t('workRulesText.changes') }}</h2>
          <label class="choice">
            <input
              type="checkbox"
              id="rules-council"
              [checked]="council()"
              [disabled]="busy()"
              (change)="tick(councilItem, council() ? 'no' : 'yes')"
            />
            {{ i18n.t('workRulesText.council') }}
          </label>
          @if (council()) {
            <p class="notice" role="note" data-council>{{ i18n.t('workRulesText.councilNote') }}</p>
          } @else {
            <flie-register-form
              prefix="change"
              [fields]="fields()"
              [value]="value()"
              [busy]="busy()"
              [cancellable]="editing() !== null"
              (saved)="save($event)"
              (cancelled)="reset()"
            />
            <p class="small muted">{{ i18n.t('workRulesText.exemptLaw') }}</p>
            <ul class="rows">
              @for (change of records(); track change.id) {
                <li class="row" data-change>
                  <div class="row-main">
                    <span class="row-title">{{ change.name }}</span>
                    <ol>
                      @for (step of steps(change); track $index) {
                        <li>{{ step }}</li>
                      }
                    </ol>
                  </div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.changeOne', { name: change.name })"
                      (click)="edit(change)"
                    >
                      {{ i18n.t('office.change') }}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.removeOne', { name: change.name })"
                      (click)="remove(change, change.name)"
                    >
                      {{ i18n.t('office.remove') }}
                    </button>
                  </div>
                </li>
              }
            </ul>
            <p class="small muted">{{ i18n.t('workRulesText.stepsLaw') }}</p>
          }
        </section>
        <section class="card" aria-labelledby="rules-sites">
          <h2 id="rules-sites">{{ i18n.t('workRulesText.sites') }}</h2>
          @if (sitesOpen(); as text) {
            <p class="notice" role="note" data-sites>{{ text }}</p>
          }
          <ul class="rows">
            @for (one of sites(); track one.site.id) {
              <li class="row" data-site>
                <div class="row-main">
                  <span class="row-title">{{ one.site.label }}</span>
                  <span class="row-meta">{{ siteText(one) }}</span>
                </div>
                <div class="row-actions">
                  @if (one.state !== 'there') {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('workRulesText.placeOne', { site: one.site.label })"
                      (click)="place(one)"
                    >
                      {{ i18n.t('workRulesText.place') }}
                    </button>
                  }
                  @if (one.copy; as copy) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.removeOne', { name: one.site.label })"
                      (click)="removeCopy(copy, one.site.label)"
                    >
                      {{ i18n.t('office.remove') }}
                    </button>
                  }
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('workRulesText.noSites') }}</li>
            }
          </ul>
          <p class="small muted">{{ i18n.t('workRulesText.sitesLaw') }}</p>
        </section>
        <section class="card" aria-labelledby="rules-notice">
          <h2 id="rules-notice">{{ i18n.t('workRulesText.notice') }}</h2>
          <p class="small">{{ i18n.t('workRulesText.noticeWhere') }}</p>
          <flie-print-paper />
          <article class="paper-doc" [attr.aria-label]="i18n.t('workRulesText.notice')">
            <h3>{{ i18n.t('workRulesText.notice') }}</h3>
            <p>{{ i18n.t('workRulesText.noticeText', { place: placeText() }) }}</p>
            <p>{{ i18n.t('workRulesText.noticeRight') }}</p>
            <p class="paper-sign">{{ i18n.t('workRulesText.dated') }}</p>
          </article>
        </section>
        @if (!council()) {
          <section class="card" aria-labelledby="rules-remarks">
            <h2 id="rules-remarks">{{ i18n.t('workRulesText.remarksSheet') }}</h2>
            <flie-print-paper />
            <article class="paper-doc" [attr.aria-label]="i18n.t('workRulesText.remarksSheet')">
              <h3>{{ i18n.t('workRulesText.remarksSheet') }}</h3>
              <p data-remarks-days>{{ remarksDays() }}</p>
              <p>{{ i18n.t('workRulesText.remarksRight') }}</p>
              <table>
                <thead>
                  <tr>
                    <th scope="col">{{ i18n.t('workRulesText.day') }}</th>
                    <th scope="col">{{ i18n.t('workRulesText.name') }}</th>
                    <th scope="col">{{ i18n.t('workRulesText.remark') }}</th>
                  </tr>
                </thead>
                <tbody>
                  @for (row of emptyRows; track row) {
                    <tr>
                      <td>&nbsp;</td>
                      <td></td>
                      <td></td>
                    </tr>
                  }
                </tbody>
              </table>
            </article>
          </section>
        }
        <section class="card" aria-labelledby="rules-signed">
          <h2 id="rules-signed">{{ i18n.t('workRulesText.signSheet') }}</h2>
          <flie-print-paper />
          <article class="paper-doc" [attr.aria-label]="i18n.t('workRulesText.signSheet')">
            <h3>{{ i18n.t('workRulesText.signSheet') }}</h3>
            <p>{{ i18n.t('workRulesText.signText') }}</p>
            <table>
              <thead>
                <tr>
                  <th scope="col">{{ i18n.t('workRulesText.name') }}</th>
                  <th scope="col">{{ i18n.t('workRulesText.day') }}</th>
                  <th scope="col">{{ i18n.t('workRulesText.signature') }}</th>
                </tr>
              </thead>
              <tbody>
                @for (worker of crew(); track worker.id) {
                  <tr>
                    <td>{{ worker.displayName }}</td>
                    <td></td>
                    <td></td>
                  </tr>
                }
              </tbody>
            </table>
          </article>
          <p class="small muted">{{ i18n.t('workRulesText.signLaw') }}</p>
        </section>
      }
    </div>
  `,
})
export default class WorkRulesText extends RegisterPage<RulesChange> {
  protected readonly path = '/work-rules-changes';
  protected readonly items: readonly (RulesItem & { readonly key: RulesItemKey })[] = RULES_ITEMS;
  protected readonly councilItem = COUNCIL;
  protected readonly emptyRows = EMPTY_ROWS;
  private readonly ticked = signal<readonly TickedItem[]>([]);
  private readonly copies = signal<readonly SiteCopy[]>([]);
  private readonly worksites = signal<readonly Worksite[]>([]);
  private readonly workers = signal<readonly Worker[]>([]);
  private readonly employers = signal<readonly Employer[]>([]);
  private readonly hours = signal<readonly WorkRulesHours[]>([]);
  private readonly daysOff = signal<readonly DayOff[]>([]);
  private readonly card = signal<FirstAidCardSettings | null>(null);

  protected readonly council = computed(() => this.answerOf(COUNCIL) === 'yes');
  protected readonly openText = computed(() => {
    const open = RULES_ITEMS.filter(({ key }) => (this.answerOf(key) ?? 'no') === 'no').length;
    return open === 0
      ? this.i18n.t('workRulesText.allTicked')
      : this.i18n.t('workRulesText.open', { count: open });
  });
  protected readonly reviewText = computed(() => {
    const day = this.line(REVIEW)?.checkedOn;
    if (day === undefined) return this.i18n.t('workRulesText.neverReviewed');
    return this.i18n.t(
      reviewDue(day, this.today()) ? 'workRulesText.reviewDue' : 'workRulesText.lastReviewed',
      { day: this.date(day) },
    );
  });
  /** What Flie holds itself, beside the content it belongs to. */
  protected readonly known = computed((): Partial<Record<RulesItemKey, string>> => {
    const facts: Partial<Record<RulesItemKey, string>> = {};
    const hours = hoursOn(this.hours(), this.today());
    if (hours !== null)
      facts.hours = this.i18n.t('workRulesText.flieHours', {
        days: hours.days.map((day) => weekdayName(this.i18n.locale(), day)).join(', '),
        from: hours.windowStart,
        to: hours.windowEnd,
        week:
          hours.normalWeeklyMinutes === null
            ? ''
            : `, ${hoursLabel(hours.normalWeeklyMinutes)} ${this.i18n.t('workRulesText.weekly')}`,
      });
    const closed = this.daysOff()
      .filter(({ kind, endsOn }) => kind === 'building-holiday' && endsOn >= this.today())
      .map(({ startsOn, endsOn }) =>
        startsOn === endsOn ? this.date(startsOn) : `${this.date(startsOn)} – ${this.date(endsOn)}`,
      );
    if (closed.length > 0)
      facts.closure = this.i18n.t('workRulesText.flieClosure', { days: closed.join('; ') });
    const card = this.card();
    if (card !== null && card.reach !== '')
      facts['first-aider'] = this.i18n.t('workRulesText.flieHolds', { text: card.reach });
    if (card !== null && card.boxPlace !== '')
      facts['first-aid-box'] = this.i18n.t('workRulesText.flieHolds', { text: card.boxPlace });
    return facts;
  });
  protected readonly placeText = computed(
    () => this.card()?.workRulesPlace.trim() || '…………………………………………',
  );
  protected readonly sites = computed(() =>
    siteStates(
      this.worksites().filter(({ state }) => state === 'active'),
      this.copies(),
      latestInForce(this.records(), this.today()),
    ),
  );
  protected readonly sitesOpen = computed(() => {
    const names = this.sites()
      .filter(({ state }) => state !== 'there')
      .map(({ site }) => site.label);
    return names.length === 0
      ? null
      : this.i18n.t('workRulesText.sitesOpen', { sites: names.join(', ') });
  });
  protected readonly remarksDays = computed(() => {
    const posted = this.records().find(
      ({ procedure, postedOn, remarks }) =>
        procedure === 'posting' &&
        postedOn !== null &&
        remarks === null &&
        remarksUntil(postedOn) >= this.today(),
    );
    return posted?.postedOn
      ? this.i18n.t('workRulesText.remarksFor', {
          name: posted.name,
          from: this.date(posted.postedOn),
          to: this.date(remarksUntil(posted.postedOn)),
        })
      : this.i18n.t('workRulesText.remarksBlank');
  });
  /** The company's own workers of today, for the list they sign. */
  protected readonly crew = computed(() => {
    const own = new Set(this.employers().flatMap(({ id, ownCompany }) => (ownCompany ? [id] : [])));
    const today = this.today();
    return this.workers()
      .filter(({ engagements }) =>
        engagements.some(
          ({ employerId, startsOn, endsOn }) =>
            own.has(employerId) && startsOn <= today && (endsOn === null || endsOn >= today),
        ),
      )
      .sort((a, b) => a.displayName.localeCompare(b.displayName));
  });
  protected readonly fields = computed((): FormField[] => [
    { name: 'name', label: 'workRulesText.what', type: 'text', max: 100, required: true },
    {
      name: 'procedure',
      label: 'workRulesText.procedure',
      hint: 'workRulesText.procedureHint',
      type: 'select',
      required: true,
      options: [
        { value: 'posting', label: this.i18n.t('workRulesText.posting') },
        { value: 'exempt', label: this.i18n.t('workRulesText.exempt') },
      ],
    },
    {
      name: 'postedOn',
      label: 'workRulesText.postedOn',
      hint: 'workRulesText.postedHint',
      type: 'date',
    },
    {
      name: 'remarks',
      label: 'workRulesText.remarks',
      type: 'select',
      options: [
        { value: 'no', label: this.i18n.t('workRulesText.remarksNo') },
        { value: 'yes', label: this.i18n.t('workRulesText.remarksYes') },
      ],
    },
    {
      name: 'startsOn',
      label: 'workRulesText.startsOn',
      hint: 'workRulesText.startsHint',
      type: 'date',
    },
    { name: 'sentOn', label: 'workRulesText.sentOn', type: 'date', max: this.today() },
    { name: 'handedOn', label: 'workRulesText.handedOn', type: 'date', max: this.today() },
  ]);

  protected override async prepare(): Promise<void> {
    const [sites, workers, employers, hours, calendar, card] = await Promise.all([
      this.api.get<{ worksites: Worksite[] }>('/worksites'),
      this.api.get<{ workers: Worker[] }>('/workers'),
      this.api.get<{ employers: Employer[] }>('/employers'),
      this.api.get<{ workRules: WorkRulesHours[] }>('/working-time/work-rules'),
      this.api.get<CalendarList>(
        `/calendar?from=${this.today()}&to=${shiftDays(this.today(), 365)}`,
      ),
      this.api.get<FirstAidCardSettings>('/first-aid-card'),
    ]);
    this.worksites.set(sites.worksites);
    this.workers.set(workers.workers);
    this.employers.set(employers.employers);
    this.hours.set(hours.workRules);
    this.daysOff.set(calendar.entries);
    this.card.set(card);
  }
  protected override async load(): Promise<void> {
    const [items, copies] = await Promise.all([
      this.api.get<Register<TickedItem>>('/work-rules-items'),
      this.api.get<Register<SiteCopy>>('/work-rules-copies'),
      super.load(),
    ]);
    this.ticked.set(items.records);
    this.copies.set(copies.records);
  }

  private line(item: string): TickedItem | undefined {
    return this.ticked().find((one) => one.item === item);
  }
  protected answerOf(item: string): RulesAnswer | null {
    return this.line(item)?.answer ?? null;
  }
  protected itemKey(key: RulesItemKey): MessageKey {
    return `workRulesText.item.${key}`;
  }
  /** "Not for us" only where the article itself leaves a company out; a stored one stays visible. */
  protected answersFor(item: RulesItem): readonly RulesAnswer[] {
    return item.optional === true || this.answerOf(item.key) === 'not-needed'
      ? ANSWERS
      : ANSWERS.filter((answer) => answer !== 'not-needed');
  }
  protected answerKey(answer: RulesAnswer): MessageKey {
    return `workRulesText.answer.${answer}`;
  }
  protected itemMeta({ key, law, since, changed }: RulesItem): string {
    const day = since ?? changed;
    const open = (this.answerOf(key) ?? 'no') === 'no';
    return [
      this.i18n.t('workRulesText.law', { law }),
      day === undefined
        ? null
        : this.i18n.t(since === undefined ? 'workRulesText.changed' : 'workRulesText.since', {
            day: this.date(day),
          }),
      open ? this.i18n.t('workRulesText.notTicked') : null,
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }
  protected steps(change: RulesChange): string[] {
    const text = (key: MessageKey, day: string): string =>
      this.i18n.t(key, { day: this.date(day) });
    const effective = effectiveOn(change);
    const lines: string[] = [];
    if (change.procedure === 'posting' && change.postedOn !== null) {
      lines.push(text('workRulesText.step.posted', change.postedOn));
      lines.push(text('workRulesText.step.remarks', remarksUntil(change.postedOn)));
      if (change.remarks === 'yes') lines.push(this.i18n.t('workRulesText.step.conciliation'));
      else if (change.remarks === null && change.startsOn === null)
        lines.push(this.i18n.t('workRulesText.step.ifNone'));
    } else lines.push(this.i18n.t('workRulesText.step.exempt'));
    if (effective === null) return lines;
    lines.push(text('workRulesText.step.effective', effective));
    lines.push(
      change.sentOn === null
        ? text('workRulesText.step.send', copyBy(effective))
        : text('workRulesText.step.sent', change.sentOn),
      change.handedOn === null
        ? this.i18n.t('workRulesText.step.hand')
        : text('workRulesText.step.handed', change.handedOn),
    );
    return lines;
  }
  protected siteText({ copy, state }: SiteState<Worksite>): string {
    return copy === null
      ? this.i18n.t('workRulesText.siteMissing')
      : this.i18n.t(state === 'old' ? 'workRulesText.siteOld' : 'workRulesText.siteThere', {
          day: this.date(copy.placedOn),
        });
  }

  protected tick(item: string, answer: RulesAnswer): Promise<void> {
    return this.keep('/work-rules-items', this.line(item) ?? null, {
      item,
      answer,
      checkedOn: this.today(),
    });
  }
  protected review(): Promise<void> {
    return this.tick(REVIEW, 'yes');
  }
  protected place({ site, copy }: SiteState<Worksite>): Promise<void> {
    return this.keep('/work-rules-copies', copy, { worksiteId: site.id, placedOn: this.today() });
  }
  protected removeCopy(copy: SiteCopy, name: string): Promise<void> {
    return this.remove(copy, name, '/work-rules-copies');
  }
  private keep(
    path: string,
    before: { readonly id: string; readonly version: number } | null,
    fields: FieldValues,
  ): Promise<void> {
    return this.run(async () => {
      await this.store(path, before, fields);
      return 'office.saved';
    });
  }
}
