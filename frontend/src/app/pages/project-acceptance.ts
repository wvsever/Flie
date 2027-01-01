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
import { PrintPaper } from '../shared/print-paper';
import type { Snag } from '../shared/snags';
import { localToday } from '../shared/today';
import { AcceptanceRecords } from './acceptance-records';
import { ReferenceQuestion } from './reference-question';
import {
  acceptanceDays,
  breyneFinalFrom,
  endState,
  finalToAsk,
  liability,
  type AcceptancePage,
  type AcceptanceRecordFields,
  type TenYears,
} from './acceptance-rules';

const EMPTY = {
  contractOn: '',
  acceptances: '',
  provisionalOn: '',
  reserved: '',
  reservations: '',
  finalOn: '',
  guaranteeEndsOn: '',
};
interface Line {
  readonly title: string;
  readonly text: string;
  readonly badge: { readonly text: string; readonly tone: string } | null;
}
type Draft = Readonly<Record<keyof typeof EMPTY, string>>;
const answer = (value: string): boolean | null => (value === '' ? null : value === 'yes');
const shown = (value: boolean | null): string => (value === null ? '' : value ? 'yes' : 'no');

/**
 * Acceptance and guarantee dates of one project (BC65, ADR 0129), for administrators: the days the
 * office types, what follows from them as advice, and an acceptance record to print and sign.
 */
@Component({
  selector: 'flie-project-acceptance',
  imports: [AcceptanceRecords, FormField, PrintPaper, ReferenceQuestion, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/sites">← {{ i18n.t('handover.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('acceptance.title') }}</h1>
        <p class="muted">{{ page()?.projectLabel }}</p>
        <p class="muted">{{ i18n.t('acceptance.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (page(); as page) {
        <section class="card" aria-labelledby="acceptance-dates">
          <h2 id="acceptance-dates">{{ i18n.t('acceptance.dates') }}</h2>
          @if (page.publicContract !== null) {
            <p class="notice small" role="note">{{ i18n.t('acceptance.public') }}</p>
          }
          @if (canTakeOver()) {
            <p>
              <button type="button" class="btn btn-secondary" (click)="takeOver()">
                {{ i18n.t('acceptance.takeOver') }}
              </button>
            </p>
          }
          <form class="form" (submit)="save($event)">
            <flie-form-field
              name="contract"
              kind="date"
              [label]="i18n.t('acceptance.contractOn')"
              [hint]="i18n.t('acceptance.contractHint')"
              [max]="today()"
              [value]="draft().contractOn"
              (valueChange)="set('contractOn', $event)"
            />
            @if (page.publicContract === null) {
              <flie-form-field
                name="acceptances"
                kind="select"
                [label]="i18n.t('acceptance.count')"
                [options]="counts()"
                [value]="draft().acceptances"
                (valueChange)="set('acceptances', $event)"
              />
              @if (draft().acceptances !== 'yes') {
                <flie-form-field
                  name="provisional"
                  kind="date"
                  [label]="i18n.t('acceptance.provisional')"
                  [max]="today()"
                  [value]="draft().provisionalOn"
                  (valueChange)="set('provisionalOn', $event)"
                />
              }
              <flie-form-field
                name="final"
                kind="date"
                [label]="
                  i18n.t(draft().acceptances === 'yes' ? 'acceptance.single' : 'acceptance.final')
                "
                [max]="today()"
                [value]="draft().finalOn"
                (valueChange)="set('finalOn', $event)"
              />
            }
            <flie-form-field
              name="reserved"
              kind="select"
              [label]="i18n.t('acceptance.reserved')"
              [options]="answers()"
              [value]="draft().reserved"
              (valueChange)="set('reserved', $event)"
            />
            @if (draft().reserved === 'yes') {
              <flie-form-field
                name="reservations"
                kind="area"
                [label]="i18n.t('acceptance.reservations')"
                [hint]="i18n.t('acceptance.reservationsHint')"
                [max]="1000"
                [value]="draft().reservations"
                (valueChange)="set('reservations', $event)"
              />
            }
            <flie-form-field
              name="guarantee"
              kind="date"
              [label]="i18n.t('acceptance.guarantee')"
              [hint]="i18n.t('acceptance.guaranteeHint')"
              [value]="draft().guaranteeEndsOn"
              (valueChange)="set('guaranteeEndsOn', $event)"
            />
            <p>
              <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                {{ i18n.t('common.save') }}
              </button>
              @if (page.acceptance !== null) {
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

        <flie-reference-question [projectId]="id()" [finalOn]="finalOn()" />

        <section class="card" aria-labelledby="acceptance-follows">
          <h2 id="acceptance-follows">{{ i18n.t('acceptance.follows') }}</h2>
          <ul class="rows">
            @for (line of lines(); track line.title + line.text) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">
                    {{ line.title }}
                    @if (line.badge; as badge) {
                      <span class="badge" [attr.data-status]="badge.tone">{{ badge.text }}</span>
                    }
                  </span>
                  <span class="row-meta">{{ line.text }}</span>
                </div>
              </li>
            }
          </ul>
          <p class="muted small">{{ i18n.t('acceptance.law') }}</p>
          <p>
            <a routerLink="/held-amounts" [queryParams]="{ project: id() }">{{
              i18n.t('held.title')
            }}</a>
          </p>
        </section>

        <flie-acceptance-records
          [projectId]="id()"
          [projectLabel]="page.projectLabel"
          [snags]="openSnags()"
          [ownDays]="page.publicContract === null"
          (useDay)="takeDay($event)"
        />

        <section class="card" aria-labelledby="acceptance-paper">
          <h2 id="acceptance-paper">{{ i18n.t('acceptance.paper') }}</h2>
          <p class="muted small">{{ i18n.t('acceptance.paperHint') }}</p>
          <flie-form-field
            name="paper"
            kind="select"
            [label]="i18n.t('acceptance.paperKind')"
            [options]="papers()"
            [value]="paper()"
            (valueChange)="paper.set($event)"
          />
          <flie-print-paper />
          <article class="paper-doc" [attr.aria-label]="i18n.t('acceptance.paper')">
            <h3>{{ i18n.t(paperKey()) }}</h3>
            <p>
              {{ i18n.t('acceptance.doc.contractor', { name: company.name() }) }}<br />
              {{ i18n.t('acceptance.doc.client', { name: dots }) }}<br />
              {{ i18n.t('acceptance.doc.works', { name: page.projectLabel }) }}<br />
              {{ i18n.t('acceptance.doc.contract', { date: day(page.acceptance?.contractOn) }) }}
            </p>
            <p>{{ i18n.t('acceptance.doc.visit', { date: dots }) }}</p>
            <p>☐ {{ i18n.t('acceptance.doc.without') }}</p>
            <p>☐ {{ i18n.t('acceptance.doc.with') }}</p>
            @if (draft().reserved === 'yes' && draft().reservations !== '') {
              <p class="paper-lines">{{ draft().reservations }}</p>
            }
            <ul>
              @for (snag of openSnags(); track snag.id) {
                <li>{{ snag.siteLabel }}, {{ snag.location }}: {{ snag.description }}</li>
              } @empty {
                <li>{{ dots }}</li>
              }
            </ul>
            <p>☐ {{ i18n.t('acceptance.doc.refused', { reason: dots }) }}</p>
            <p>{{ i18n.t('acceptance.doc.repairBy', { date: dots }) }}</p>
            <p class="paper-sign">{{ i18n.t('acceptance.doc.signClient') }}</p>
            <p class="paper-sign">{{ i18n.t('acceptance.doc.signContractor') }}</p>
          </article>
        </section>
      }
    </div>
  `,
})
export class ProjectAcceptance implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected readonly dots = '…………………………';
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly page = signal<AcceptancePage | null>(null);
  protected readonly draft = signal<Draft>(EMPTY);
  protected readonly paper = signal('provisional');
  private readonly snags = signal<readonly Snag[]>([]);
  protected readonly openSnags = computed(() =>
    this.snags().filter((snag) => snag.state !== 'accepted'),
  );
  /** The stored day, never one still being typed. */
  protected readonly finalOn = computed(() => {
    const page = this.page();
    return page === null ? null : acceptanceDays(page).finalOn;
  });
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly canTakeOver = computed(() => {
    const page = this.page();
    return page?.breyne != null && page.publicContract === null && page.acceptance === null;
  });
  protected readonly counts = computed((): FieldOption[] =>
    this.options([
      ['', 'records.unknown'],
      ['no', 'acceptance.count.two'],
      ['yes', 'acceptance.count.one'],
    ]),
  );
  protected readonly answers = computed((): FieldOption[] =>
    this.options([
      ['', 'records.unknown'],
      ['no', 'acceptance.reserved.no'],
      ['yes', 'acceptance.reserved.yes'],
    ]),
  );
  protected readonly papers = computed((): FieldOption[] =>
    this.options([
      ['provisional', 'acceptance.doc.provisional'],
      ['final', 'acceptance.doc.final'],
      ['single', 'acceptance.doc.single'],
    ]),
  );
  protected readonly paperKey = computed(() => `acceptance.doc.${this.paper()}` as MessageKey);

  /** What follows from what is stored, never from what is still being typed. */
  protected readonly lines = computed(() => {
    const page = this.page();
    if (page === null) return [];
    const { acceptance } = page;
    const days = acceptanceDays(page);
    const line = (title: string, text: string, badge: Line['badge'] = null): Line => ({
      title,
      text,
      badge,
    });
    const ends = (title: string, endsOn: string): Line => {
      const state = endState(endsOn, this.today());
      return line(
        title,
        this.i18n.t('acceptance.until', { date: this.day(endsOn) }),
        state === 'running'
          ? null
          : {
              text: this.i18n.t(`acceptance.state.${state}`),
              tone: state === 'ended' ? 'expired' : 'pending',
            },
      );
    };
    const breyneFrom = page.breyne === null ? null : breyneFinalFrom(days.provisionalOn);
    return [
      ...(['provisionalOn', 'finalOn'] as const).flatMap((field) => {
        const value = days[field];
        const title = field === 'provisionalOn' ? 'acceptance.provisional' : 'acceptance.final';
        return page.publicContract === null || value === null
          ? []
          : [line(this.i18n.t(title), this.day(value))];
      }),
      acceptance?.guaranteeEndsOn == null
        ? line(this.i18n.t('acceptance.guarantee'), this.i18n.t('records.unknown'))
        : ends(this.i18n.t('acceptance.guarantee'), acceptance.guaranteeEndsOn),
      ...(page.publicContract === null &&
      acceptance !== null &&
      finalToAsk(acceptance, this.today())
        ? [line(this.i18n.t('acceptance.final'), this.i18n.t('acceptance.askFinal'))]
        : []),
      ...this.tenYears(page).map((text) => line(this.i18n.t('acceptance.tenYears'), text)),
      ...(breyneFrom === null || days.finalOn !== null
        ? []
        : [
            line(
              this.i18n.t('acceptance.breyne'),
              this.i18n.t('acceptance.breyneFrom', { date: this.day(breyneFrom) }),
            ),
          ]),
      ...page.warranties.map((warranty) =>
        ends(this.i18n.t('acceptance.warranty', { name: warranty.label }), warranty.endsOn),
      ),
    ];
  });

  ngOnInit(): void {
    void this.run.do(() => Promise.resolve());
  }

  private options(rows: readonly (readonly [string, MessageKey])[]): FieldOption[] {
    return rows.map(([value, key]) => ({ value, label: this.i18n.t(key) }));
  }

  protected day(date: string | null | undefined): string {
    return date == null ? this.dots : this.i18n.formatLocalDate(date);
  }

  private tenYears(page: AcceptancePage): string[] {
    const advice = liability(
      {
        contractOn: page.acceptance?.contractOn ?? null,
        singleAcceptance: page.acceptance?.singleAcceptance ?? null,
        ...acceptanceDays(page),
      },
      page.publicContract !== null,
    );
    const words = (period: TenYears): string =>
      this.i18n.t(period.claimUntil === null ? 'acceptance.ten.old' : 'acceptance.ten.new', {
        from: this.i18n.t(`acceptance.ten.from.${period.from}`),
        start: this.day(period.start),
        until: this.day(period.until),
        claim: this.day(period.claimUntil),
      });
    switch (advice.kind) {
      case 'no-day':
        return [this.i18n.t('acceptance.ten.noDay')];
      case 'contract-unknown':
        return [this.i18n.t('acceptance.ten.contract')];
      case 'new':
        return [
          advice.period === null ? this.i18n.t('acceptance.ten.notYet') : words(advice.period),
        ];
      case 'public':
        return [
          this.i18n.t('acceptance.ten.public', {
            start: this.day(advice.period.start),
            until: this.day(advice.period.until),
          }),
          ...(advice.newLaw
            ? [
                advice.other === null ? this.i18n.t('acceptance.ten.notYet') : words(advice.other),
                this.i18n.t('acceptance.ten.publicNew'),
              ]
            : []),
        ];
      case 'old':
        return advice.periods.map(words);
    }
  }

  protected set(field: keyof Draft, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected takeOver(): void {
    const { breyne } = this.page() ?? {};
    this.draft.update((draft) => ({
      ...draft,
      acceptances: 'no',
      contractOn: breyne?.signedOn ?? draft.contractOn,
      provisionalOn: breyne?.provisionalOn ?? draft.provisionalOn,
      finalOn: breyne?.finalOn ?? draft.finalOn,
    }));
  }

  /** Fills in the day of a record; the office still saves it. */
  protected takeDay(record: AcceptanceRecordFields): void {
    const single = record.kind === 'single';
    const { remarks, outcome } = record;
    this.draft.update((draft) => ({
      ...draft,
      acceptances: single ? 'yes' : 'no',
      provisionalOn: single
        ? ''
        : record.kind === 'provisional'
          ? record.acceptedOn
          : draft.provisionalOn,
      finalOn: record.kind === 'provisional' ? draft.finalOn : record.acceptedOn,
      reserved: outcome === 'with' ? 'yes' : 'no',
      reservations: outcome === 'with' ? (remarks ?? draft.reservations) : '',
    }));
  }

  protected save(event: Event): void {
    event.preventDefault();
    const page = this.page();
    if (page === null) return;
    const draft = this.draft();
    const own = page.publicContract === null;
    const single = own ? answer(draft.acceptances) : null;
    void this.run.do(
      () =>
        this.api.send('PUT', `/projects/${this.id()}/acceptance`, {
          version: page.acceptance?.version ?? 0,
          contractOn: draft.contractOn || null,
          singleAcceptance: single,
          provisionalOn: own && single !== true ? draft.provisionalOn || null : null,
          finalOn: own ? draft.finalOn || null : null,
          reserved: answer(draft.reserved),
          reservations: draft.reserved === 'yes' ? draft.reservations.trim() || null : null,
          guaranteeEndsOn: draft.guaranteeEndsOn || null,
        }),
      'records.saved',
    );
  }

  protected remove(): void {
    if (!window.confirm(this.i18n.t('acceptance.confirmRemove'))) return;
    void this.run.do(
      () => this.api.send('DELETE', `/projects/${this.id()}/acceptance`),
      'records.removed',
    );
  }

  private async load(): Promise<void> {
    const [page, { snags }] = await Promise.all([
      this.api.get<AcceptancePage>(`/projects/${this.id()}/acceptance`),
      this.api.get<{ snags: Snag[] }>(`/projects/${this.id()}/snags`),
    ]);
    const before = this.page()?.acceptance?.version;
    this.page.set(page);
    this.snags.set(snags);
    // A refused save keeps what was typed, unless somebody else saved meanwhile.
    const stored = page.acceptance;
    if (before === stored?.version && this.draft() !== EMPTY) return;
    this.draft.set(
      stored === null
        ? EMPTY
        : {
            contractOn: stored.contractOn ?? '',
            acceptances: shown(stored.singleAcceptance),
            provisionalOn: stored.provisionalOn ?? '',
            reserved: shown(stored.reserved),
            reservations: stored.reservations ?? '',
            finalOn: stored.finalOn ?? '',
            guaranteeEndsOn: stored.guaranteeEndsOn ?? '',
          },
    );
  }
}
