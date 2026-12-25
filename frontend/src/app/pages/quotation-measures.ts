import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { QuotationExtraPage, TaxCode } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { formatEuro } from '../shared/expense-receipts';
import { FormField } from '../shared/form-field';
import { type QuotationDetail, type QuotationLine, type RevisionView } from '../shared/quotations';
import { parseQuantity } from './materials';

/** The most the server takes. */
const TITLE_MAX = 120;

/** The line's first version, so an amendment keeps what was ordered on the version before it. */
export function firstLine(id: string, revisions: readonly RevisionView[]): string {
  const sources = new Map(
    revisions.flatMap(({ lines }) => lines.map((line) => [line.id, line.sourceLineId] as const)),
  );
  let first = id;
  for (let next = sources.get(first); next != null; next = sources.get(first)) first = next;
  return first;
}

/**
 * Prevention measures ordered later (BC59, ADR 0196), on an accepted quotation with marked lines:
 * the extra work that orders more of each, and a start for the next. A new extra is a quotation
 * of its own at the price of the line; the accepted version stays as it is.
 */
@Component({
  selector: 'flie-quotation-measures',
  imports: [FormField, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="measures-heading" data-measures>
      <h2 id="measures-heading">{{ i18n.t('measures.title') }}</h2>
      <p class="muted small">{{ i18n.t('measures.intro') }}</p>
      <ul class="rows">
        @for (row of rows(); track row.line.id; let i = $index) {
          <li class="row">
            <div class="row-main">
              <span class="row-title">{{ row.line.description }}</span>
              <span class="row-meta">{{
                i18n.t('measures.quoted', { amount: euro(row.line.netCents) })
              }}</span>
              @for (extra of row.extras; track extra.quotationId) {
                <span class="small" data-measure-extra>
                  <a [routerLink]="['/quotations', extra.quotationId]">{{ extra.title }}</a>
                  · {{ i18n.t(stateKey(extra.state)) }} · {{ euro(extra.netCents) }}
                </span>
              }
              <form class="form" (submit)="$event.preventDefault(); start(row.line)">
                <flie-form-field
                  [name]="'measure-' + i"
                  mode="decimal"
                  [label]="i18n.t('measures.quantity', { unit: unit(row.line) })"
                  [value]="typed()[row.line.id] ?? ''"
                  (valueChange)="type(row.line.id, $event)"
                />
                <button
                  type="submit"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="
                    i18n.t('measures.startNamed', { description: row.line.description })
                  "
                >
                  {{ i18n.t('measures.start') }}
                </button>
              </form>
            </div>
          </li>
        }
      </ul>
      @if (problem(); as problem) {
        <p class="notice notice-error" role="alert">{{ i18n.t(problem) }}</p>
      }
    </section>
  `,
})
export class QuotationMeasures implements OnInit {
  readonly detail = input.required<QuotationDetail>();
  /** The accepted version the page shows. */
  readonly shown = input.required<RevisionView>();
  readonly taxCodes = input.required<readonly TaxCode[]>();
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly router = inject(Router);
  private readonly ordered = signal<QuotationExtraPage['ordered']>([]);
  protected readonly typed = signal<Readonly<Record<string, string>>>({});
  protected readonly busy = signal(false);
  protected readonly problem = signal<MessageKey | null>(null);
  /** Kept per line until its extra is stored, so trying again starts no second one. */
  private readonly ids = new Map<string, { quotation: string; revision: string; line: string }>();

  protected readonly rows = computed(() => {
    const { revisions } = this.detail();
    return this.shown()
      .lines.filter((line) => line.prevention)
      .map((line) => ({
        line,
        extras: this.ordered().filter(
          (extra) => firstLine(extra.lineId, revisions) === firstLine(line.id, revisions),
        ),
      }));
  });

  ngOnInit(): void {
    void this.api
      .get<QuotationExtraPage>(`/quotations/${this.detail().quotation.id}/extra`)
      .then(({ ordered }) => {
        this.ordered.set(ordered);
      })
      .catch((error: unknown) => {
        this.fail(error);
      });
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected stateKey(state: string): MessageKey {
    return `quotes.state.${state}` as MessageKey;
  }

  protected unit({ unit }: QuotationLine): string {
    return unit === 'hour' || unit === 'day' || unit === 'lump-sum'
      ? this.i18n.t(`quotes.unit.${unit}`)
      : this.i18n.t(`materials.unit.${unit}`);
  }

  protected type(id: string, value: string): void {
    this.typed.update((typed) => ({ ...typed, [id]: value }));
  }

  /** A draft with the one line, marked as extra work of this measure; then the page opens it. */
  protected async start(line: QuotationLine): Promise<void> {
    if (this.busy()) return;
    this.problem.set(null);
    const quantityThousandths = parseQuantity(this.typed()[line.id] ?? '');
    if (quantityThousandths === null) {
      this.problem.set('measures.noQuantity');
      return;
    }
    const code = this.codeFor(line);
    if (code === undefined) {
      this.problem.set('measures.noTaxCode');
      return;
    }
    const ids = this.ids.get(line.id) ?? {
      quotation: crypto.randomUUID(),
      revision: crypto.randomUUID(),
      line: crypto.randomUUID(),
    };
    this.ids.set(line.id, ids);
    this.busy.set(true);
    try {
      const path = `/quotations/${ids.quotation}`;
      await this.api.send('POST', '/quotations', {
        id: ids.quotation,
        revisionId: ids.revision,
        projectId: this.detail().quotation.projectId,
        title: this.i18n
          .t('measures.newTitle', { description: line.description })
          .slice(0, TITLE_MAX)
          .trim(),
      });
      const { extra } = await this.api.get<QuotationExtraPage>(`${path}/extra`);
      if (extra === null)
        await this.api.send('PUT', `${path}/extra`, {
          customerId: null,
          measureLineId: line.id,
          version: 0,
        });
      // What an earlier try stored already is read back, not written twice.
      const draft = (await this.api.get<QuotationDetail>(path)).revisions[0];
      if (draft?.state === 'draft' && draft.lines.length === 0)
        await this.api.send('PUT', `/quotation-revisions/${ids.revision}`, {
          version: draft.version,
          lines: [
            {
              id: ids.line,
              kind: line.kind,
              description: line.description,
              quantityThousandths,
              unit: line.unit,
              unitPriceCents: line.unitPriceCents,
              unitCostCents: line.unitCostCents,
              taxCodeId: code.id,
            },
          ],
        });
      this.ids.delete(line.id);
      await this.router.navigate(['/quotations', ids.quotation]);
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  /** The line's own tax code, or another at its rate when that one is switched off. */
  private codeFor(line: QuotationLine): TaxCode | undefined {
    const active = this.taxCodes().filter((code) => code.active);
    return (
      active.find((code) => code.id === line.taxCodeId) ??
      active.find((code) => code.rateBasisPoints === line.taxRateBasisPoints)
    );
  }

  private fail(error: unknown): void {
    this.problem.set(error instanceof ApiError ? error.messageKey() : 'error.generic');
  }
}
