import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { AgencyInvoiceLine, Employer, Worker } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { hoursAndMinutes, type PayrollWeek } from '../shared/payroll';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import { AGENCY_SUBCONTRACTOR_SOURCE } from './chain';
import {
  agencyNotes,
  agencySections,
  openDifferences,
  parseHours,
  type AgencyRow,
  type AgencySection,
} from './agency-invoice-rules';

/** Refusals the page explains in its own words; anything else gets the general message. */
const REFUSALS = [
  'not-an-agency',
  'no-agency-engagement',
  'line-exists',
  'stale-approval',
  'stale-version',
  'withdrawn',
  'own-company',
] as const;

/**
 * Temporary agency workers and agency invoices (BC15, ADR 0038), for administrators: per agency
 * and week, the hours each worker's invoice line lists, typed from the invoice, beside the hours
 * approved in Flie. The difference is worked out here; the office accepts or disputes each line
 * with a note. Flie keeps the invoice's reference, never a copy, and receives nothing yet.
 */
@Component({
  selector: 'flie-agency-invoices',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['../shared/week-nav.css'],
  styles: `
    /* A grid item grows to its table unless allowed to shrink; the table scrolls instead. */
    .agency-card {
      min-width: 0;
    }
    .agency-scroll {
      overflow-x: auto;
      max-width: 100%;
    }
    .agency-table {
      width: 100%;
      border-collapse: collapse;
      font-variant-numeric: tabular-nums;
    }
    .agency-table th,
    .agency-table td {
      padding: 0.375rem 0.5rem;
      text-align: left;
      border-bottom: 1px solid var(--border);
    }
    .agency-table input {
      width: 6rem;
    }
    .agency-differs {
      font-weight: 700;
    }
    .decision {
      border-left: 2px solid var(--border);
      padding-left: 0.75rem;
      margin-top: 1rem;
    }
    .decision-actions {
      margin-top: 0.75rem;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('agency.title') }}</h1>
        <p class="muted">{{ i18n.t('agency.hint') }}</p>
        <p class="small">
          <a routerLink="/payroll">{{ i18n.t('agency.backToPayroll') }}</a>
        </p>
      </header>

      <nav class="week-nav" [attr.aria-label]="i18n.t('timesheets.week')">
        <button type="button" class="btn btn-secondary" (click)="move(-7)">
          ← {{ i18n.t('timesheets.previous') }}
        </button>
        <p class="week-label">{{ weekLabel() }}</p>
        <button type="button" class="btn btn-secondary" (click)="move(7)">
          {{ i18n.t('timesheets.next') }} →
        </button>
      </nav>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (open() > 0) {
        <p class="notice notice-pending" role="status">
          {{ i18n.t('agency.openDifferences', { count: open() }) }}
        </p>
      }

      @for (section of sections(); track section.agency.id) {
        <section class="card agency-card" [attr.aria-labelledby]="'agency-' + section.agency.id">
          <h2 [id]="'agency-' + section.agency.id">{{ section.agency.displayName }}</h2>
          @if (section.rows.length === 0) {
            <p class="small muted">{{ i18n.t('agency.noWorkers') }}</p>
          } @else {
            <form novalidate (submit)="saveLines($event, section)">
              @if (missing(section)) {
                <div class="field">
                  <label class="field-label" [for]="'reference-' + section.agency.id">{{
                    i18n.t('agency.reference')
                  }}</label>
                  <input
                    [id]="'reference-' + section.agency.id"
                    maxlength="40"
                    autocomplete="off"
                    [value]="reference(section.agency.id)"
                    (input)="setReference(section.agency.id, $event)"
                  />
                </div>
              }
              <div
                class="agency-scroll"
                tabindex="0"
                role="region"
                [attr.aria-label]="i18n.t('agency.tableOf', { agency: section.agency.displayName })"
              >
                <table class="agency-table">
                  <caption class="visually-hidden">
                    {{
                      i18n.t('agency.tableOf', { agency: section.agency.displayName })
                    }}
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">{{ i18n.t('agency.worker') }}</th>
                      <th scope="col">{{ i18n.t('agency.approved') }}</th>
                      <th scope="col">{{ i18n.t('agency.invoiced') }}</th>
                      <th scope="col">{{ i18n.t('agency.difference') }}</th>
                      <th scope="col">{{ i18n.t('agency.decision') }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (row of section.rows; track row.worker.id) {
                      <tr [class.agency-differs]="row.difference !== null && row.difference !== 0">
                        <th scope="row">
                          {{ row.worker.displayName }}
                          @if (row.engagement.endsOn; as endsOn) {
                            <span class="small muted">
                              ·
                              {{ i18n.t('agency.ended', { date: i18n.formatLocalDate(endsOn) }) }}
                            </span>
                          }
                        </th>
                        <td>
                          {{ approvedText(row) }}
                          @if (row.weekMinutes; as total) {
                            <span class="small muted">{{
                              i18n.t('agency.ofWeek', { hours: hours(total) })
                            }}</span>
                          }
                        </td>
                        <td>
                          @if (row.line; as line) {
                            {{ hours(line.invoicedMinutes) }}
                            <span class="small muted">· {{ line.invoiceReference }}</span>
                          } @else {
                            <input
                              inputmode="decimal"
                              autocomplete="off"
                              [attr.aria-label]="
                                i18n.t('agency.hoursFor', { name: row.worker.displayName })
                              "
                              [value]="typed(section.agency.id, row.worker.id)"
                              (input)="type(section.agency.id, row.worker.id, $event)"
                            />
                          }
                        </td>
                        <td>{{ differenceText(row) }}</td>
                        <td>
                          @if (row.line; as line) {
                            <span class="badge">{{ decisionText(line) }}</span>
                          } @else {
                            <span class="muted">—</span>
                          }
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
              @if (limitNotes(section); as notes) {
                @if (notes.length > 0) {
                  <ul class="notice small" data-agency-notes>
                    @for (note of notes; track note) {
                      <li>{{ note }}</li>
                    }
                  </ul>
                }
              }
              @if (missing(section)) {
                <p>
                  <button type="submit" class="btn btn-primary" [disabled]="busy()">
                    {{ i18n.t('agency.saveLines') }}
                  </button>
                </p>
              }
            </form>

            @for (row of section.rows; track row.worker.id) {
              @if (row.line; as line) {
                <div class="decision">
                  <h3 class="small">{{ row.worker.displayName }} · {{ decisionText(line) }}</h3>
                  @if (line.decision !== 'open') {
                    <p class="small">
                      {{
                        i18n.t('agency.decidedBy', {
                          name: line.decidedByName ?? '—',
                          date: decidedOn(line),
                        })
                      }}
                      @if (line.decisionNote; as note) {
                        · {{ note }}
                      }
                    </p>
                    @if (row.decidedOnOther) {
                      <p class="notice small" role="note">
                        {{
                          i18n.t('agency.decidedOnOther', {
                            hours:
                              line.decidedApprovedMinutes === null
                                ? i18n.t('agency.nothingApproved')
                                : hours(line.decidedApprovedMinutes),
                          })
                        }}
                      </p>
                    }
                  }
                  @if (line.decision === 'open' || reopened().has(line.id)) {
                    <form
                      class="form"
                      novalidate
                      (submit)="$event.preventDefault()"
                      [attr.aria-label]="
                        i18n.t('agency.decideFor', { name: row.worker.displayName })
                      "
                    >
                      <div class="field">
                        <label class="field-label" [for]="'note-' + line.id">{{
                          i18n.t('agency.note')
                        }}</label>
                        <input
                          [id]="'note-' + line.id"
                          maxlength="300"
                          autocomplete="off"
                          [attr.aria-describedby]="'note-hint-' + line.id"
                          [value]="note(line.id)"
                          (input)="setNote(line.id, $event)"
                        />
                        <p class="small muted" [id]="'note-hint-' + line.id">
                          {{ i18n.t('agency.noteNeeded') }}
                        </p>
                      </div>
                      <div class="form-row">
                        <button
                          type="button"
                          class="btn btn-secondary"
                          [disabled]="busy()"
                          (click)="decide(row, line, 'accepted')"
                        >
                          {{ i18n.t('agency.accept') }}
                        </button>
                        <button
                          type="button"
                          class="btn btn-primary"
                          [disabled]="busy() || note(line.id).trim().length < 3"
                          (click)="decide(row, line, 'disputed')"
                        >
                          {{ i18n.t('agency.dispute') }}
                        </button>
                      </div>
                    </form>
                  }
                  <div class="form-row decision-actions">
                    @if (line.decision !== 'open' && !reopened().has(line.id)) {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        (click)="reopen(line.id)"
                      >
                        {{ i18n.t('agency.decideAgain') }}
                      </button>
                    }
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="
                        i18n.t('agency.withdrawFor', { name: row.worker.displayName })
                      "
                      (click)="withdraw(line)"
                    >
                      {{ i18n.t('agency.withdraw') }}
                    </button>
                  </div>
                </div>
              }
            }
          }
        </section>
      } @empty {
        <p class="muted">{{ i18n.t('agency.noAgencies') }}</p>
      }

      <section class="card" aria-labelledby="agency-employers-heading">
        <h2 id="agency-employers-heading">{{ i18n.t('agency.which') }}</h2>
        <p class="small muted">{{ i18n.t('agency.whichHint') }}</p>
        <ul class="rows">
          @for (employer of others(); track employer.id) {
            <li class="row">
              <label class="row-main">
                <input
                  type="checkbox"
                  [checked]="employer.temporaryAgency"
                  [disabled]="busy()"
                  (change)="mark(employer, $event)"
                />
                {{ employer.displayName }}
              </label>
            </li>
          } @empty {
            <li class="row muted">{{ i18n.t('agency.noEmployers') }}</li>
          }
        </ul>
      </section>

      <!-- Reminders, not checks (ADR 0038, amendment of 24 December 2026): Flie does not record why
        an agency worker is asked for, nor a collective dismissal. -->
      <section class="card" aria-labelledby="agency-limits-heading" data-agency-limits>
        <h2 id="agency-limits-heading">{{ i18n.t('agency.limits') }}</h2>
        <ul class="small">
          @for (limit of limits; track limit) {
            <li>{{ i18n.t(limit) }}</li>
          }
        </ul>
        <p class="small muted">{{ i18n.t('agency.limits.source') }}</p>
      </section>

      <p class="small muted">{{ i18n.t('agency.notes') }}</p>
      <!-- Guidance, not a rule (ADR 0038, amendment of 3 December 2026). -->
      <p class="small muted">
        {{ i18n.t('agency.chainGuidance') }}
        <a [href]="chainSource" rel="noopener noreferrer" target="_blank" lang="nl">{{
          i18n.t('agency.chainSource')
        }}</a>
      </p>
    </div>
  `,
})
export class AgencyInvoices implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly limits: readonly MessageKey[] = [
    'agency.limits.cases',
    'agency.limits.union',
    'agency.limits.agency',
    'agency.limits.unemployment',
    'agency.limits.dismissal',
    'agency.limits.former',
    'agency.limits.length',
    'agency.limits.user',
    'agency.limits.sanction',
  ];
  protected readonly chainSource = AGENCY_SUBCONTRACTOR_SOURCE;

  /** A link may name the week (?week=YYYY-MM-DD); any day is moved to its Monday. */
  private readonly linkedWeek = inject(ActivatedRoute).snapshot.queryParamMap.get('week');
  protected readonly week = signal(
    mondayOf(
      this.linkedWeek !== null && /^\d{4}-\d{2}-\d{2}$/.test(this.linkedWeek)
        ? this.linkedWeek
        : shiftDays(localToday(this.company.timeZone()), -7),
    ),
  );
  private readonly employers = signal<Employer[]>([]);
  private readonly workers = signal<Worker[]>([]);
  private readonly lines = signal<AgencyInvoiceLine[]>([]);
  private readonly payroll = signal<PayrollWeek | null>(null);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  /** Hours typed but not saved, by agency and worker. */
  private readonly drafts = signal<Readonly<Record<string, string>>>({});
  private readonly references = signal<Readonly<Record<string, string>>>({});
  private readonly notes = signal<Readonly<Record<string, string>>>({});
  /** Decided lines the office chose to decide again. */
  protected readonly reopened = signal<ReadonlySet<string>>(new Set());

  protected readonly sections = computed(() =>
    agencySections(this.week(), this.employers(), this.workers(), this.lines(), this.payroll()),
  );
  protected readonly open = computed(() => openDifferences(this.sections()));
  protected readonly others = computed(() =>
    this.employers().filter((employer) => !employer.ownCompany && employer.state === 'active'),
  );
  protected readonly weekLabel = computed(() =>
    this.i18n.t('timesheets.weekOf', {
      from: this.i18n.formatLocalDate(this.week()),
      to: this.i18n.formatLocalDate(shiftDays(this.week(), 6)),
    }),
  );

  ngOnInit(): void {
    void this.load();
  }

  protected async move(days: number): Promise<void> {
    this.week.set(shiftDays(this.week(), days));
    this.drafts.set({});
    await this.load();
  }

  private async load(): Promise<void> {
    const week = this.week();
    try {
      const [employers, workers, lines, payroll] = await Promise.all([
        this.api.get<{ employers: Employer[] }>('/employers'),
        this.api.get<{ workers: Worker[] }>('/workers'),
        this.api.get<{ lines: AgencyInvoiceLine[] }>(`/agency-invoices?week=${week}`),
        // The approved figures of the week, as the payroll file reads them (ADR 0023).
        this.api.get<PayrollWeek>(`/payroll/week?week=${week}`),
      ]);
      // A slower answer for a week no longer shown is ignored.
      if (week !== this.week()) return;
      this.employers.set(employers.employers);
      this.workers.set(workers.workers);
      this.lines.set(lines.lines);
      this.payroll.set(payroll);
      this.error.set(null);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected hours(minutes: number): string {
    return hoursAndMinutes(minutes);
  }

  protected approvedText(row: AgencyRow): string {
    return row.approvedMinutes !== null
      ? this.hours(row.approvedMinutes)
      : this.i18n.t(row.approval === 'no-time' ? 'agency.noTime' : 'agency.notApproved');
  }

  protected differenceText(row: AgencyRow): string {
    if (row.difference === null) return '—';
    if (row.difference === 0) return this.i18n.t('agency.matches');
    return `${row.difference > 0 ? '+' : ''}${this.hours(row.difference)}`;
  }

  protected decisionText(line: AgencyInvoiceLine): string {
    return this.i18n.t(`agency.decision.${line.decision}` as MessageKey);
  }

  protected decidedOn(line: AgencyInvoiceLine): string {
    return line.decidedAt === null
      ? '—'
      : this.i18n.formatDate(line.decidedAt, this.company.timeZone(), 'short');
  }

  /** What the engagements say about the limits of the agreement (arts. 11 and 13), as questions. */
  protected limitNotes(section: AgencySection): string[] {
    return section.rows.flatMap(({ worker }) =>
      agencyNotes(worker, this.employers(), this.week()).map((note) =>
        this.i18n.t(`agency.check.${note.kind}`, {
          name: worker.displayName,
          date: this.i18n.formatLocalDate(note.date),
          since: note.kind === 'six-months' ? this.i18n.formatLocalDate(note.since) : '',
        }),
      ),
    );
  }

  protected missing(section: AgencySection): boolean {
    return section.rows.some((row) => row.line === null);
  }

  protected typed(agencyId: string, workerId: string): string {
    return this.drafts()[`${agencyId}/${workerId}`] ?? '';
  }

  protected type(agencyId: string, workerId: string, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.drafts.update((drafts) => ({ ...drafts, [`${agencyId}/${workerId}`]: value }));
  }

  protected reference(agencyId: string): string {
    return this.references()[agencyId] ?? '';
  }

  protected setReference(agencyId: string, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.references.update((references) => ({ ...references, [agencyId]: value }));
  }

  protected note(lineId: string): string {
    return this.notes()[lineId] ?? '';
  }

  protected setNote(lineId: string, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.notes.update((notes) => ({ ...notes, [lineId]: value }));
  }

  protected reopen(lineId: string): void {
    this.reopened.update((ids) => new Set([...ids, lineId]));
  }

  /** Saves the hours typed for this agency, one line per worker, each with its own id. */
  protected async saveLines(event: Event, section: AgencySection): Promise<void> {
    event.preventDefault();
    const reference = this.reference(section.agency.id).trim();
    const typed = section.rows
      .filter((row) => row.line === null)
      .map((row) => ({ row, text: this.typed(section.agency.id, row.worker.id).trim() }))
      .filter(({ text }) => text !== '');
    if (reference === '') {
      this.error.set(this.i18n.t('agency.referenceNeeded'));
      return;
    }
    const parsed = typed.map(({ row, text }) => ({ row, minutes: parseHours(text) }));
    const wrong = parsed.find(({ minutes }) => minutes === null);
    if (wrong !== undefined) {
      this.error.set(this.i18n.t('agency.hoursWrong', { name: wrong.row.worker.displayName }));
      return;
    }
    if (parsed.length === 0) {
      this.error.set(this.i18n.t('agency.nothingTyped'));
      return;
    }
    await this.run(async () => {
      for (const { row, minutes } of parsed) {
        await this.api.send('POST', '/agency-invoice-lines', {
          id: crypto.randomUUID(),
          employerId: section.agency.id,
          week: this.week(),
          workerId: row.worker.id,
          invoiceReference: reference,
          invoicedMinutes: minutes,
        });
        this.drafts.update((drafts) =>
          Object.fromEntries(
            Object.entries(drafts).filter(
              ([key]) => key !== `${section.agency.id}/${row.worker.id}`,
            ),
          ),
        );
      }
    });
  }

  /** Accepts or disputes against the approved minutes shown, so a changed approval is refused. */
  protected async decide(
    row: AgencyRow,
    line: AgencyInvoiceLine,
    decision: 'accepted' | 'disputed',
  ): Promise<void> {
    const note = this.note(line.id).trim();
    await this.run(async () => {
      await this.api.send('PUT', `/agency-invoice-lines/${line.id}/decision`, {
        version: line.version,
        decision,
        note: note === '' ? null : note,
        approvedMinutes: row.approvedMinutes,
      });
      this.notes.update((notes) =>
        Object.fromEntries(Object.entries(notes).filter(([id]) => id !== line.id)),
      );
      this.reopened.update((ids) => new Set([...ids].filter((id) => id !== line.id)));
    });
  }

  protected async withdraw(line: AgencyInvoiceLine): Promise<void> {
    await this.run(() =>
      this.api.send('PATCH', `/agency-invoice-lines/${line.id}`, {
        version: line.version,
        withdrawn: true,
      }),
    );
  }

  protected async mark(employer: Employer, event: Event): Promise<void> {
    const checked = (event.target as HTMLInputElement).checked;
    await this.run(() =>
      this.api.send('PATCH', `/employers/${employer.id}`, {
        temporaryAgency: checked,
        version: employer.version,
      }),
    );
  }

  private async run(action: () => Promise<unknown>): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await action();
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    const message = this.error();
    await this.load();
    // Reloading clears the error; keep the one the action ran into.
    if (message !== null) this.error.set(message);
  }

  private fail(error: unknown): void {
    const reason = error instanceof ApiError ? error.reason : null;
    const known = REFUSALS.find((refusal) => refusal === reason);
    this.error.set(
      known !== undefined
        ? this.i18n.t(`agency.refused.${known}`)
        : this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
    );
  }
}
