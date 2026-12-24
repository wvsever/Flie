import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { CustomerApi } from '../api/customers';
import type { CustomerExtra } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { afterPaint } from '../shared/focus';
import { PageRun, RunMessage } from '../shared/page-run';
import { formatRate, quantityWithUnit } from '../shared/quantity-text';

type Answer = 'approved' | 'refused';

/**
 * Extra work with its price for the customer to approve or refuse (BC10, BC18, ADR 0163). The
 * answer is asked for twice, because it cannot be changed here, and goes back with the digest of
 * what was shown. Without extras nothing is shown.
 */
@Component({
  selector: 'flie-customer-extras',
  imports: [RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .sheet {
      display: grid;
      gap: 0.75rem;
      margin-bottom: 0.75rem;
    }
    .sheet > * {
      margin: 0;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      padding: 0.5rem 0;
      border-bottom: 1px solid var(--border);
      overflow-wrap: anywhere;
    }
  `,
  template: `
    @if (extras().length > 0) {
      <h3>{{ i18n.t('customerExtras.title') }}</h3>
    }
    @for (extra of extras(); track extra.id) {
      <article
        class="card sheet"
        [attr.aria-labelledby]="'extra-' + extra.id"
        [attr.data-extra]="extra.state"
      >
        <h4 [id]="'extra-' + extra.id">
          {{ i18n.t('customerExtras.name', { title: extra.title, version: extra.number }) }}
        </h4>
        <ul>
          @for (line of extra.lines; track $index) {
            <li>
              {{ line.description }}<br />
              <span class="muted small">
                {{ quantity(line.quantityThousandths, line.unit) }} ×
                {{ euro(line.unitPriceCents) }}
              </span>
              · {{ euro(line.netCents) }}
            </li>
          }
        </ul>
        <p>
          {{ i18n.t('quotes.net') }}: {{ euro(extra.totals.netCents) }}<br />
          @for (group of extra.totals.byRate; track group.rateBasisPoints) {
            {{
              i18n.t('quotes.taxOn', {
                label: group.label,
                rate: rate(group.rateBasisPoints),
                base: euro(group.baseCents),
              })
            }}: {{ euro(group.taxCents) }}<br />
          }
          <strong>{{ i18n.t('quotes.gross') }}: {{ euro(extra.totals.grossCents) }}</strong>
        </p>
        @if (extra.answer; as answer) {
          <p data-answer>
            <strong>{{
              i18n.t(
                answer.answer === 'approved' ? 'customerExtras.approved' : 'customerExtras.refused',
                { day: i18n.formatLocalDate(answer.answeredOn) }
              )
            }}</strong>
          </p>
        } @else if (asking()?.id === extra.id) {
          <div role="group" [attr.aria-labelledby]="'extra-ask-' + extra.id">
            <p [id]="'extra-ask-' + extra.id" tabindex="-1">
              {{
                i18n.t(
                  asking()?.answer === 'approved'
                    ? 'customerExtras.askApprove'
                    : 'customerExtras.askRefuse',
                  { version: extra.number, amount: euro(extra.totals.grossCents) }
                )
              }}
            </p>
            <div class="form-row">
              <button
                type="button"
                class="btn btn-primary"
                [disabled]="run.busy()"
                (click)="send(extra)"
              >
                {{
                  i18n.t(
                    asking()?.answer === 'approved'
                      ? 'customerExtras.confirmApprove'
                      : 'customerExtras.confirmRefuse'
                  )
                }}
              </button>
              <button type="button" class="btn btn-secondary" (click)="cancel(extra)">
                {{ i18n.t('common.cancel') }}
              </button>
            </div>
          </div>
        } @else {
          <p class="muted small">
            {{ i18n.t('customerExtras.hint', { company: company.name() }) }}
          </p>
          <div class="form-row">
            <button
              type="button"
              class="btn btn-primary"
              [id]="'extra-open-' + extra.id"
              [disabled]="run.busy()"
              (click)="ask(extra, 'approved')"
            >
              {{ i18n.t('customerExtras.approve') }}
            </button>
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="run.busy()"
              (click)="ask(extra, 'refused')"
            >
              {{ i18n.t('customerExtras.refuse') }}
            </button>
          </div>
        }
      </article>
    }
    <flie-run-message [run]="run" />
  `,
})
export class CustomerExtras implements OnInit {
  readonly projectId = input.required<string>();
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(CustomerApi);
  protected readonly extras = signal<readonly CustomerExtra[]>([]);
  protected readonly asking = signal<{ readonly id: string; readonly answer: Answer } | null>(null);
  protected readonly run = new PageRun(this.i18n, async () => {
    this.extras.set(await this.api.customerExtras(this.projectId()));
  });

  ngOnInit(): void {
    void this.run.refresh();
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected rate(basisPoints: number): string {
    return formatRate(basisPoints, this.i18n.locale());
  }

  protected quantity(thousandths: number, unit: string): string {
    return quantityWithUnit(this.i18n, thousandths, unit);
  }

  protected ask(extra: CustomerExtra, answer: Answer): void {
    this.asking.set({ id: extra.id, answer });
    afterPaint(() => document.getElementById(`extra-ask-${extra.id}`)?.focus());
  }

  protected cancel(extra: CustomerExtra): void {
    this.asking.set(null);
    afterPaint(() => document.getElementById(`extra-open-${extra.id}`)?.focus());
  }

  protected async send(extra: CustomerExtra): Promise<void> {
    const answer = this.asking()?.answer;
    if (answer === undefined) return;
    await this.run.do(
      () =>
        this.api.answerExtra(extra.id, { answer, version: extra.version, digest: extra.digest }),
      'customerExtras.sent',
    );
    // After a refusal the page shows what is stored now, to be read and answered afresh.
    this.asking.set(null);
  }
}
