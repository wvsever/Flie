import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import type { InvoiceMatch } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import {
  isDocument,
  quantities,
  sameLine,
  targetsFor,
  type OrderTarget,
} from './invoice-file-quantities-rules';
import {
  INVOICE_FILE_MAX_BYTES,
  readInvoiceFile,
  type InvoiceFileLine,
} from './supplier-invoice-file';
import { unitOfCode } from './e-invoice-rules';
import type { MessageKey } from '../i18n/messages';

/**
 * Reads the quantities of a structured invoice into the form that compares it with its orders
 * (BC13, ADR 0086). The file is read on this device and never sent. Lines with the same name and
 * unit are proposed; the office chooses the others, fills in and still saves itself.
 */
@Component({
  selector: 'flie-invoice-file-quantities',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="field">
      <label class="field-label" for="invoice-file">{{ i18n.t('invoiceFile.choose') }}</label>
      <span class="small muted" id="invoice-file-hint">{{ i18n.t('invoiceFile.hint') }}</span>
      <input
        id="invoice-file"
        type="file"
        accept=".xml,application/xml,text/xml"
        aria-describedby="invoice-file-hint"
        (change)="open($any($event.target))"
      />
    </div>
    @if (message(); as message) {
      <p
        class="notice"
        [class.notice-error]="message.error"
        [attr.role]="message.error ? 'alert' : 'status'"
      >
        {{ message.text }}
      </p>
    }
    @if (lines(); as lines) {
      <div role="group" class="form" [attr.aria-label]="i18n.t('invoiceFile.lines')">
        @for (line of lines; track $index; let at = $index) {
          <div class="field">
            @if (line.quantityThousandths === null) {
              <span class="field-label">{{ lineText(line) }}</span>
              <span class="small muted">{{ i18n.t('invoiceFile.noQuantity') }}</span>
            } @else {
              <label class="field-label" [for]="'invoice-file-' + at">{{ lineText(line) }}</label>
              <select [id]="'invoice-file-' + at" (change)="pick(at, $any($event.target).value)">
                <option value="" [selected]="keys()[at] === null">
                  {{ i18n.t('invoiceFile.notOrdered') }}
                </option>
                @for (target of offered(line); track target.key) {
                  <option [value]="target.key" [selected]="target.key === keys()[at]">
                    {{ target.item }} ({{ unit(target.unit) }})
                  </option>
                }
              </select>
            }
          </div>
        }
        <div>
          <button
            type="button"
            class="btn btn-secondary"
            [disabled]="found().size === 0"
            (click)="fill()"
          >
            {{ i18n.t('invoiceFile.fill') }}
          </button>
        </div>
      </div>
    }
  `,
})
export class InvoiceFileQuantities {
  protected readonly i18n = inject(I18n);
  /** The document on the page; a file of another one is refused. */
  readonly invoice = input.required<InvoiceMatch['invoice']>();
  readonly targets = input.required<readonly OrderTarget[]>();
  /** Thousandths per order line, for the form to show. */
  readonly filled = output<ReadonlyMap<string, number>>();

  protected readonly lines = signal<readonly InvoiceFileLine[] | null>(null);
  /** What a person chose per line; the others follow the proposal. */
  private readonly picked = signal<ReadonlyMap<number, string | null>>(new Map());
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  /** The order line of each line, also after an order was added or left out. */
  protected readonly keys = computed(() =>
    (this.lines() ?? []).map((line, at) => {
      const key = this.picked().has(at)
        ? (this.picked().get(at) ?? null)
        : sameLine(line, this.targets());
      return this.targets().some((target) => target.key === key) ? key : null;
    }),
  );
  protected readonly found = computed(() => quantities(this.lines() ?? [], this.keys()));

  protected async open(chooser: HTMLInputElement): Promise<void> {
    const file = chooser.files?.[0];
    if (file === undefined) return;
    this.lines.set(null);
    this.picked.set(new Map());
    const read =
      file.size > INVOICE_FILE_MAX_BYTES
        ? { problem: 'too-large' as const }
        : readInvoiceFile(await file.text());
    // The same file can be chosen again.
    chooser.value = '';
    if ('problem' in read) this.say(this.i18n.t(`supplierInvoices.problem.${read.problem}`), true);
    else if (!isDocument(read.file, this.invoice()))
      this.say(
        this.i18n.t('invoiceFile.other', {
          number: read.file.number,
          supplier: read.file.supplierName,
        }),
        true,
      );
    else {
      this.lines.set(read.file.lines);
      const matched = this.keys().filter((key) => key !== null).length;
      this.say(this.i18n.t('invoiceFile.read', { matched, count: read.file.lines.length }), false);
    }
  }

  private say(text: string, error: boolean): void {
    this.message.set({ text, error });
  }

  protected unit(unit: string): string {
    return this.i18n.t(`materials.unit.${unit}` as MessageKey);
  }

  protected lineText(line: InvoiceFileLine): string {
    if (line.quantityThousandths === null) return line.name;
    const number = new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 3 });
    const known = this.offeredUnit(line);
    return `${number.format(line.quantityThousandths / 1000)} ${known} · ${line.name}`;
  }
  /** The unit in words when an order can have it, or else the code as the supplier wrote it. */
  private offeredUnit(line: InvoiceFileLine): string {
    const unit = unitOfCode(line.unitCode);
    const key = `materials.unit.${unit ?? ''}` as MessageKey;
    return unit === null || ['hour', 'day', 'lump-sum'].includes(unit)
      ? line.unitCode
      : this.i18n.t(key);
  }

  protected offered(line: InvoiceFileLine): readonly OrderTarget[] {
    return targetsFor(line, this.targets());
  }

  protected pick(at: number, key: string): void {
    this.picked.update((picked) => new Map(picked).set(at, key === '' ? null : key));
  }

  protected fill(): void {
    this.filled.emit(this.found());
    this.say(this.i18n.t('invoiceFile.filled', { count: this.found().size }), false);
  }
}
