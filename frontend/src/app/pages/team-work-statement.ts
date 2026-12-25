import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { PrintPaper } from '../shared/print-paper';
import type { TeamWorkMonth } from '../shared/team-work';
import { localToday } from '../shared/today';
import {
  mayStand,
  proofOf,
  type AgencyStatement,
  type StatementLine,
} from './team-work-statement-rules';

/**
 * The month's statement for one temporary agency (BC51, ADR 0125 amendment): the office ticks the
 * confirmed team work that belongs on it, prints it and signs it. Nothing is stored or sent.
 */
@Component({
  selector: 'flie-team-work-statement',
  imports: [PrintPaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    /* On a phone the table scrolls instead of breaking its dates and hours. */
    .lines {
      overflow-x: auto;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 0.75rem 0;
    }
    .no-break {
      white-space: nowrap;
    }
    th,
    td {
      padding: 0.25rem 0.5rem 0.25rem 0;
      text-align: left;
      vertical-align: top;
      border-bottom: 1px solid var(--border);
      overflow-wrap: normal;
    }
  `,
  template: `
    <section class="agency-statement" [attr.data-agency]="statement().agencyId">
      <h3>{{ statement().agency }}</h3>
      @for (line of statement().lines; track line.key) {
        <div class="field" [attr.data-line]="line.verdict">
          <label class="choice">
            <input
              type="checkbox"
              [checked]="isIn(line)"
              [disabled]="!allowed(line)"
              (change)="pick(line, $any($event.target).checked)"
            />
            <span>
              {{
                i18n.t('teamWork.statement.line', {
                  date: i18n.formatLocalDate(line.date),
                  name: nameOf(line.workerId),
                  site: siteOf(line.worksiteId),
                  hours: hours(line.minutes),
                  task: line.task,
                })
              }}
              @if (line.learner) {
                ({{ i18n.t('teamWork.learner') }})
              }
            </span>
          </label>
          @if (line.verdict !== 'counts') {
            <span class="muted small">{{
              i18n.t(
                line.verdict === 'unclear'
                  ? 'teamWork.statement.unclear'
                  : line.verdict === 'changed'
                    ? 'teamWork.verdict.changed'
                    : 'teamWork.verdict.too-small'
              )
            }}</span>
          }
        </div>
      } @empty {
        <p class="muted" data-nothing>{{ i18n.t('teamWork.statement.nothing') }}</p>
      }
      @if (waiting(); as names) {
        <p class="notice small" role="note" data-waiting>
          {{ i18n.t('teamWork.statement.waiting', { names }) }}
        </p>
      }
      @if (chosen().length > 0) {
        @if (noProof(); as sites) {
          <p class="notice small" role="note" data-no-proof>
            {{ i18n.t('teamWork.statement.noProof', { sites }) }}
          </p>
        }
        <flie-print-paper />
        <article class="paper-doc" [attr.aria-label]="i18n.t('teamWork.statement.paper')">
          <h4>{{ i18n.t('teamWork.statement.paper') }}</h4>
          <p>
            {{
              i18n.t('teamWork.statement.between', {
                company: company.name(),
                agency: statement().agency,
                month: monthName(),
              })
            }}
          </p>
          <p>{{ i18n.t('teamWork.statement.declares', { company: company.name() }) }}</p>
          <div
            class="lines"
            tabindex="0"
            role="region"
            [attr.aria-label]="i18n.t('teamWork.statement.task')"
          >
            <table>
              <thead>
                <tr>
                  <th scope="col">{{ i18n.t('teamWork.statement.date') }}</th>
                  <th scope="col">{{ i18n.t('teamWork.statement.worker') }}</th>
                  <th scope="col">{{ i18n.t('teamWork.statement.site') }}</th>
                  <th scope="col">{{ i18n.t('teamWork.statement.task') }}</th>
                  <th scope="col">{{ i18n.t('teamWork.statement.hours') }}</th>
                </tr>
              </thead>
              <tbody>
                @for (line of chosen(); track line.key) {
                  <tr>
                    <td class="no-break">{{ i18n.formatLocalDate(line.date) }}</td>
                    <td>{{ nameOf(line.workerId) }}</td>
                    <td>{{ siteOf(line.worksiteId) }}</td>
                    <td>{{ line.task }}</td>
                    <td>{{ hours(line.minutes) }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
          <ul>
            @for (total of totals(); track total.workerId) {
              <li [attr.data-total]="total.workerId">
                {{
                  i18n.t('teamWork.statement.total', {
                    name: total.name,
                    team: hours(total.team),
                    total: hours(total.recorded),
                  })
                }}
                @if (total.waiting > 0) {
                  {{ i18n.t('teamWork.statement.totalWaiting') }}
                }
              </li>
            }
          </ul>
          <ul>
            @for (site of sites(); track site.id) {
              <li>{{ site.text }}</li>
            }
          </ul>
          <p>{{ i18n.t('teamWork.statement.proof', { company: company.name() }) }}</p>
          <p>{{ i18n.t('teamWork.statement.made', { date: today() }) }}</p>
          <p class="paper-sign">
            {{ i18n.t('teamWork.statement.sign', { company: company.name() }) }}
          </p>
        </article>
      }
    </section>
  `,
})
export class TeamWorkStatement {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  readonly data = input.required<TeamWorkMonth>();
  readonly statement = input.required<AgencyStatement>();

  /** What the office ticked or unticked; everything else follows the line's verdict. */
  private readonly picked = signal<ReadonlyMap<string, boolean>>(new Map());
  protected readonly chosen = computed(() =>
    this.statement().lines.filter((line) => this.isIn(line)),
  );
  protected readonly totals = computed(() =>
    this.statement()
      .workers.map((worker) => ({
        ...worker,
        team: this.chosen()
          .filter((line) => line.workerId === worker.workerId)
          .reduce((sum, line) => sum + line.minutes, 0),
      }))
      .filter((worker) => worker.team > 0),
  );
  protected readonly waiting = computed(() =>
    this.statement()
      .workers.filter((worker) => worker.waiting > 0)
      .map((worker) => worker.name)
      .join(', '),
  );
  protected readonly sites = computed(() =>
    [...new Set(this.chosen().map((line) => line.worksiteId))].map((id) => {
      const { kind, text } = proofOf(this.data(), id);
      const proof =
        kind === 'declared'
          ? this.i18n.t('teamWork.proof.declared', { reference: text })
          : kind === 'not-required'
            ? this.i18n.t('teamWork.proof.notRequired', { reason: text })
            : this.i18n.t('teamWork.statement.none');
      return { id, kind, text: `${this.siteOf(id)}: ${proof}` };
    }),
  );
  protected readonly noProof = computed(() =>
    this.sites()
      .filter((site) => site.kind === 'none')
      .map((site) => this.siteOf(site.id))
      .join(', '),
  );

  protected allowed(line: StatementLine): boolean {
    return mayStand(line);
  }

  protected isIn(line: StatementLine): boolean {
    return mayStand(line) && (this.picked().get(line.key) ?? line.verdict === 'counts');
  }

  protected pick(line: StatementLine, on: boolean): void {
    this.picked.update((picked) => new Map(picked).set(line.key, on));
  }

  protected nameOf(id: string): string {
    return this.statement().workers.find((worker) => worker.workerId === id)?.name ?? '';
  }

  protected siteOf(id: string): string {
    return this.data().sites.find((site) => site.worksiteId === id)?.label ?? '';
  }

  protected monthName(): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${this.data().month}-01T00:00:00Z`));
  }

  protected today(): string {
    return this.i18n.formatLocalDate(localToday(this.company.timeZone()));
  }

  protected hours(minutes: number): string {
    return new Intl.NumberFormat(this.i18n.locale(), {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(minutes / 60);
  }
}
