import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api } from '../api/api';
import type { BillableSources, InvoiceOverview } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { FormField, type FieldOption } from '../shared/form-field';
import { lineNetCents } from '../shared/quotations';
import { formatQuantity, unitKey } from './invoice-rules';
import type { ROOF_PRICES, RoofFacts } from './roof-premium-rules';

export type RoofLineUse = 'removal' | 'disposal';
export type RoofTaken = Partial<
  Pick<RoofFacts, (typeof ROOF_PRICES)[number] | 'clearedDm2' | 'firstInvoiceOn'>
>;
interface UsedLine {
  readonly use: RoofLineUse;
  readonly unit: string;
  readonly quantityThousandths: number;
  readonly unitPriceCents: number;
}
/**
 * What the chosen quotation lines and invoice say. Only what they say: a price nobody chose a line
 * for stays as it was typed, and the area comes only from one removal line in m², because a covering
 * and its underlay count once.
 */
export function roofFrom(lines: readonly UsedLine[], firstInvoiceOn: string | null): RoofTaken {
  const priced = (use: RoofLineUse): number | null => {
    const used = lines.filter((line) => line.use === use);
    return used.length === 0
      ? null
      : used.reduce(
          (sum, line) => sum + lineNetCents(line.quantityThousandths, line.unitPriceCents),
          0,
        );
  };
  const [removalCents, disposalCents] = [priced('removal'), priced('disposal')];
  const areas = lines.filter(({ use, unit }) => use === 'removal' && unit === 'square-metre');
  const area = areas.length === 1 ? areas[0] : undefined;
  return {
    ...(removalCents === null ? {} : { removalCents }),
    ...(disposalCents === null ? {} : { disposalCents }),
    ...(area === undefined ? {} : { clearedDm2: Math.round(area.quantityThousandths / 10) }),
    ...(firstInvoiceOn === null ? {} : { firstInvoiceOn }),
  };
}

const USES: readonly RoofLineUse[] = ['removal', 'disposal'];

/**
 * Prices, area and the first invoice of the asbestos roof premium from what Flie holds of the
 * project: its accepted quotations and issued invoices (BC111, ADR 0218). The office says which
 * lines are the removal and the disposal; nothing is guessed from their words, and nothing is saved
 * until the form is.
 */
@Component({
  selector: 'flie-roof-premium-source',
  imports: [FormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <details (toggle)="opened($event)">
      <summary>{{ i18n.t('roofPremium.take') }}</summary>
      <p class="muted small">{{ i18n.t('roofPremium.takeHint') }}</p>
      @if (failed()) {
        <p class="notice notice-error" role="alert">{{ i18n.t('roofPremium.takeFailed') }}</p>
      }
      @if (lines(); as lines) {
        @for (line of lines; track line.id) {
          <flie-form-field
            [name]="'take-' + line.id"
            kind="select"
            [label]="line.description"
            [hint]="about(line)"
            [options]="uses()"
            [value]="chosen()[line.id] ?? ''"
            (valueChange)="choose(line.id, $event)"
          />
        } @empty {
          <p>{{ i18n.t('roofPremium.takeNoLine') }}</p>
        }
        @if (invoices().length > 1) {
          <flie-form-field
            name="take-invoice"
            kind="select"
            [label]="i18n.t('roofPremium.field.firstInvoiceOn')"
            [options]="invoices()"
            [value]="invoice()"
            (valueChange)="invoice.set($event)"
          />
        }
        <button type="button" class="btn btn-secondary" [disabled]="nothing()" (click)="take()">
          {{ i18n.t('roofPremium.takeFill') }}
        </button>
        <p class="small" role="status">
          @if (done()) {
            {{ i18n.t('roofPremium.takeDone') }}
          }
        </p>
      }
    </details>
  `,
})
export class RoofPremiumSource {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly projectId = input.required<string>();
  readonly taken = output<RoofTaken>();

  protected readonly lines = signal<BillableSources['quotationLines'] | null>(null);
  protected readonly invoices = signal<readonly FieldOption[]>([]);
  protected readonly chosen = signal<Readonly<Record<string, string>>>({});
  protected readonly invoice = signal('');
  protected readonly failed = signal(false);
  protected readonly done = signal(false);
  protected readonly nothing = computed(
    () => this.invoice() === '' && Object.values(this.chosen()).every((use) => use === ''),
  );
  protected readonly uses = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('roofPremium.use.none') },
    ...USES.map((value) => ({ value, label: this.i18n.t(`roofPremium.use.${value}`) })),
  ]);

  protected about(line: BillableSources['quotationLines'][number]): string {
    const locale = this.i18n.locale();
    const key = unitKey(line.unit);
    return [
      line.quotationTitle,
      `${formatQuantity(line.quantityThousandths, locale)} ${key === null ? line.unit : this.i18n.t(key)}`,
      formatEuro(lineNetCents(line.quantityThousandths, line.unitPriceCents), locale),
    ].join(' · ');
  }
  protected choose(id: string, use: string): void {
    this.done.set(false);
    this.chosen.update((chosen) => ({ ...chosen, [id]: use }));
  }

  protected opened(event: Event): void {
    if (!(event.target as HTMLDetailsElement).open || this.lines() !== null) return;
    this.failed.set(false);
    void Promise.all([
      this.api.get<BillableSources>(`/projects/${this.projectId()}/billable`),
      this.api.get<InvoiceOverview>('/invoices'),
    ]).then(
      ([{ quotationLines }, { invoices }]) => {
        // One choice per day: only the day is taken over.
        const byDay = new Map<string, string>();
        for (const { projectId, kind, issuedOn, number } of invoices)
          if (projectId === this.projectId() && kind === 'invoice' && issuedOn !== null)
            byDay.set(issuedOn, [byDay.get(issuedOn), number].filter(Boolean).join(', '));
        this.invoices.set([
          { value: '', label: this.i18n.t('roofPremium.use.none') },
          ...[...byDay]
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([day, numbers]) => ({
              value: day,
              label: `${this.i18n.formatLocalDate(day)} · ${numbers}`,
            })),
        ]);
        this.lines.set(quotationLines);
      },
      () => {
        this.failed.set(true);
      },
    );
  }

  protected take(): void {
    const chosen = this.chosen();
    this.taken.emit(
      roofFrom(
        (this.lines() ?? []).flatMap((line) => {
          const use = USES.find((one) => one === chosen[line.id]);
          return use === undefined ? [] : [{ ...line, use }];
        }),
        this.invoice() || null,
      ),
    );
    this.done.set(true);
  }
}
