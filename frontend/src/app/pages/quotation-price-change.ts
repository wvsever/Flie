import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { amountText, parseAmountCents, parseRateBasisPoints } from '../shared/quotations';

export interface PricedLine {
  readonly id: string;
  readonly price: string;
  readonly prevention: boolean;
}

/** New unit prices by line id, as they stand in the form. */
export type NewPrices = Readonly<Record<string, string>>;

/**
 * Every readable price of the draft lowered or raised by a percentage, each rounded to the cent.
 * A prevention line of a safety plan keeps its price: it is priced apart (ADR 0120).
 */
export function changedPrices(lines: readonly PricedLine[], basisPoints: number): NewPrices {
  const prices: Record<string, string> = {};
  for (const line of lines) {
    const cents = line.prevention ? null : parseAmountCents(line.price);
    if (cents === null || cents === 0) continue;
    prices[line.id] = amountText(Math.round((cents * (10_000 + basisPoints)) / 10_000));
  }
  return prices;
}

/**
 * Lowers or raises all unit prices of a draft quotation in one step (ADR 0067, 27 December 2026).
 * It only fills the form: costs stay, the office checks the totals and saves, or undoes it.
 */
@Component({
  selector: 'flie-quotation-price-change',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="quote-change-heading" data-price-change>
      <h2 id="quote-change-heading">{{ i18n.t('quoteChange.title') }}</h2>
      <p class="small">{{ i18n.t('quoteChange.intro') }}</p>
      <form class="form-row" (submit)="$event.preventDefault(); apply()">
        <div class="field">
          <label class="field-label" for="quote-change-way">{{ i18n.t('quoteChange.way') }}</label>
          <select id="quote-change-way" (change)="raise.set($any($event.target).value === 'raise')">
            <option value="lower" [selected]="!raise()">{{ i18n.t('quoteChange.lower') }}</option>
            <option value="raise" [selected]="raise()">{{ i18n.t('quoteChange.raise') }}</option>
          </select>
        </div>
        <div class="field">
          <label class="field-label" for="quote-change-rate">{{
            i18n.t('quoteChange.rate')
          }}</label>
          <input
            id="quote-change-rate"
            inputmode="decimal"
            autocomplete="off"
            [value]="typed()"
            (input)="typed.set($any($event.target).value)"
          />
        </div>
        <button type="submit" class="btn btn-secondary" [disabled]="busy() || points() === null">
          {{ i18n.t('quoteChange.apply') }}
        </button>
        @if (canUndo()) {
          <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="undo()">
            {{ i18n.t('quoteChange.undo') }}
          </button>
        }
      </form>
      <p class="small" role="status">{{ message() }}</p>
    </section>
  `,
})
export class QuotationPriceChange {
  protected readonly i18n = inject(I18n);
  readonly lines = input.required<readonly PricedLine[]>();
  readonly busy = input(false);
  readonly pricesChosen = output<NewPrices>();

  protected readonly raise = signal(false);
  protected readonly typed = signal('');
  protected readonly message = signal('');
  private readonly last = signal<{ readonly before: NewPrices; readonly after: NewPrices } | null>(
    null,
  );

  /** The change in hundredths of a percent; null while it cannot be read or would leave no price. */
  protected readonly points = computed(() => {
    const points = parseRateBasisPoints(this.typed());
    if (points === null || points === 0 || (points === 10_000 && !this.raise())) return null;
    return this.raise() ? points : -points;
  });

  /** Only prices nobody touched since go back. */
  private readonly toUndo = computed<NewPrices>(() => {
    const last = this.last();
    if (last === null) return {};
    return Object.fromEntries(
      this.lines()
        .filter((line) => last.after[line.id] === line.price)
        .map((line) => [line.id, last.before[line.id] ?? line.price]),
    );
  });
  protected readonly canUndo = computed(() => Object.keys(this.toUndo()).length > 0);

  protected apply(): void {
    const points = this.points();
    if (points === null || this.busy()) return;
    const lines = this.lines();
    const after = changedPrices(lines, points);
    const count = Object.keys(after).length;
    this.last.set({
      before: Object.fromEntries(lines.map((line) => [line.id, line.price])),
      after,
    });
    if (count > 0) this.pricesChosen.emit(after);
    this.message.set(this.i18n.t('quoteChange.done', { count, kept: lines.length - count }));
  }

  protected undo(): void {
    const before = this.toUndo();
    this.last.set(null);
    this.pricesChosen.emit(before);
    this.message.set(this.i18n.t('quoteChange.undone'));
    document.getElementById('quote-change-rate')?.focus();
  }
}
