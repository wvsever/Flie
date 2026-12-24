import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { PrintPaper } from '../shared/print-paper';
import {
  stopRule,
  stopSheet,
  type NoClaim,
  type ProjectStop,
  type ProjectStopPage,
} from './project-stop-rules';

/**
 * The sheet of a stopped job (BC93, ADR 0147), from what is saved: one for the company, with the
 * margin per line, and one for the customer without. Nothing is stored or sent.
 */
@Component({
  selector: 'flie-project-stop-sheet',
  imports: [PrintPaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    td:not(:first-child),
    th:not(:first-child) {
      text-align: end;
    }
    .table-wrap {
      overflow-x: auto;
    }
  `,
  template: `
    <section class="card" aria-labelledby="stop-sheet">
      <h2 id="stop-sheet">{{ i18n.t('stop.sheet') }}</h2>
      <p class="notice small" role="note" data-law>{{ lawText() }}</p>
      @if (rule().noClaim; as why) {
        <p class="notice small" role="note" data-no-claim>
          {{ i18n.t(why === 'reason' ? 'stop.noClaim.reason' : noClaimKey(why)) }}
        </p>
      } @else {
        <div class="row-actions">
          @for (each of versions; track each) {
            <button
              type="button"
              class="btn btn-secondary"
              [attr.aria-pressed]="version() === each"
              (click)="version.set(each)"
            >
              {{ i18n.t(each === 'own' ? 'stop.version.own' : 'stop.version.customer') }}
            </button>
          }
        </div>
        <flie-print-paper />
        <article
          class="paper-doc"
          [attr.aria-label]="i18n.t('stop.sheet')"
          [attr.data-sheet]="version()"
        >
          <h3>{{ i18n.t('stop.doc.title', { project: page().projectLabel }) }}</h3>
          <p>{{ company.name() }}, {{ date(today()) }}</p>
          <p>{{ i18n.t('stop.doc.stopped', { date: date(stop().stoppedOn) }) }}</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">{{ i18n.t('stop.doc.line') }}</th>
                  <th scope="col">{{ i18n.t('stop.doc.price') }}</th>
                  <th scope="col">{{ i18n.t('stop.doc.done') }}</th>
                  <th scope="col">{{ i18n.t('stop.doc.doneAmount') }}</th>
                  @if (version() === 'own') {
                    <th scope="col">{{ i18n.t('stop.doc.margin') }}</th>
                  }
                </tr>
              </thead>
              <tbody>
                @for (part of sheet().lines; track part.line.id) {
                  <tr>
                    <td>{{ part.line.description }}</td>
                    <td>{{ euro(part.line.netCents) }}</td>
                    <td>{{ part.percent }}%</td>
                    <td>{{ euro(part.doneCents) }}</td>
                    @if (version() === 'own') {
                      <td>
                        {{
                          part.marginCents === null
                            ? i18n.t('stop.doc.marginUnknown')
                            : euro(part.marginCents)
                        }}
                      </td>
                    }
                  </tr>
                }
              </tbody>
            </table>
          </div>
          <p data-done>{{ i18n.t('stop.doc.workDone', { amount: euro(sheet().doneCents) }) }}</p>
          <p>{{ i18n.t('stop.doc.kept', { amount: euro(sheet().keptCents) }) }}</p>
          <ul data-materials>
            @for (material of kept(); track $index) {
              <li>
                {{
                  i18n.t('stop.doc.keptLine', {
                    item: material.description,
                    amount: euro(material.amountCents),
                  })
                }}
              </li>
            }
          </ul>
          <p data-margin>
            {{
              i18n.t('stop.doc.marginTotal', {
                amount: euro(sheet().marginCents),
                left: euro(sheet().leftCents),
              })
            }}
            @if (sheet().marginUnknown) {
              {{ i18n.t('stop.doc.marginPart') }}
            }
          </p>
          <p>{{ i18n.t('stop.doc.received', { amount: euro(sheet().receivedCents) }) }}</p>
          <p data-total>
            <strong>{{ i18n.t('stop.doc.total', { amount: euro(sheet().totalCents) }) }}</strong>
          </p>
          @if (version() === 'own') {
            <p>{{ i18n.t('stop.doc.invoiced', { amount: euro(page().invoicedCents ?? 0) }) }}</p>
            <p>{{ hours() }}</p>
            @if (sheet().undecided.length > 0) {
              <p data-undecided>
                {{ i18n.t('stop.doc.undecided', { count: sheet().undecided.length }) }}
              </p>
            }
          }
        </article>
      }
      <p class="muted small">{{ i18n.t('stop.source') }}</p>
    </section>
  `,
})
export class ProjectStopSheet {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  readonly page = input.required<ProjectStopPage>();
  /** What is saved, never what is being typed. */
  readonly stop = input.required<ProjectStop>();
  /** The approved hours in words. */
  readonly hours = input.required<string>();
  readonly today = input.required<string>();
  protected readonly versions = ['own', 'customer'] as const;
  protected readonly version = signal<'own' | 'customer'>('own');
  protected readonly rule = computed(() =>
    stopRule(this.stop(), this.page().publicContract ?? false),
  );
  protected readonly sheet = computed(() => stopSheet(this.page().lines ?? [], this.stop()));
  protected readonly kept = computed(() =>
    this.stop().materials.filter((material) => material.returnable === 'no'),
  );
  protected readonly lawText = computed(() => {
    const { law } = this.rule();
    return this.i18n.t(law === null ? 'stop.law.unknown' : `stop.law.${law}`);
  });

  protected noClaimKey(
    why: Exclude<NoClaim, 'reason'>,
  ): `stop.noClaim.${Exclude<NoClaim, 'reason'>}` {
    return `stop.noClaim.${why}`;
  }

  protected date(day: string): string {
    return this.i18n.formatLocalDate(day);
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }
}
