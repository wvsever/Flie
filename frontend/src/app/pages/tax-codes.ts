import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { TaxCode } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';
import { formatRate, parseRateBasisPoints } from '../shared/quotations';

/**
 * The company's own tax codes, one list that the Quotations and the Invoices page both show
 * (ADR 0067 and ADR 0068, amendments of 23 December 2026). Flie ships no code, rate or statement.
 * A code's label and rate never change: another rate is another code, and the old one is archived.
 */
@Component({
  selector: 'flie-tax-codes',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" [attr.aria-label]="i18n.t('taxCodes.title')">
      <h2>{{ i18n.t('taxCodes.title') }}</h2>
      <p class="muted small">{{ i18n.t('taxCodes.intro') }}</p>
      @if (notice(); as notice) {
        <p
          id="tax-codes-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      <ul class="rows">
        @for (code of codes(); track code.id) {
          <li class="row" [attr.data-tax-code]="code.label">
            <div class="row-main">
              <span class="row-title">{{ code.label }} · {{ rate(code.rateBasisPoints) }}</span>
              @if (code.invoiceNote; as note) {
                <span class="row-meta">{{ note }}</span>
              }
              @if (!code.active) {
                <span class="row-meta">{{ i18n.t('taxCodes.archived') }}</span>
              }
            </div>
            <div class="row-actions">
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                [attr.aria-label]="
                  i18n.t(code.active ? 'taxCodes.archiveOne' : 'taxCodes.restoreOne', {
                    name: code.label,
                  })
                "
                (click)="toggle(code)"
              >
                {{ i18n.t(code.active ? 'taxCodes.archive' : 'taxCodes.restore') }}
              </button>
            </div>
          </li>
        } @empty {
          <li class="muted">{{ i18n.t('taxCodes.none') }}</li>
        }
      </ul>
      <form class="form" (submit)="$event.preventDefault(); add()">
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" for="tax-label">{{ i18n.t('taxCodes.label') }}</label>
            <input
              id="tax-label"
              maxlength="40"
              required
              autocomplete="off"
              [value]="label()"
              (input)="label.set($any($event.target).value)"
            />
          </div>
          <div class="field grow">
            <label class="field-label" for="tax-rate">{{ i18n.t('taxCodes.rate') }}</label>
            <input
              id="tax-rate"
              inputmode="decimal"
              maxlength="7"
              required
              autocomplete="off"
              aria-describedby="tax-rate-hint"
              [value]="typedRate()"
              (input)="typedRate.set($any($event.target).value)"
            />
            <span id="tax-rate-hint" class="muted small">{{ i18n.t('taxCodes.rateHint') }}</span>
          </div>
        </div>
        <div class="field">
          <label class="field-label" for="tax-note">{{ i18n.t('taxCodes.note') }}</label>
          <input
            id="tax-note"
            maxlength="300"
            autocomplete="off"
            [value]="note()"
            (input)="note.set($any($event.target).value)"
          />
        </div>
        <button type="submit" class="btn btn-secondary" [disabled]="busy()">
          {{ i18n.t('taxCodes.add') }}
        </button>
      </form>
    </section>
  `,
})
export class TaxCodes {
  readonly codes = input.required<readonly TaxCode[]>();
  /** The list changed, or was found to have changed: the page reads it again. */
  readonly changed = output();
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly busy = signal(false);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly label = signal('');
  protected readonly typedRate = signal('');
  protected readonly note = signal('');

  protected rate(basisPoints: number): string {
    return formatRate(basisPoints, this.i18n.locale());
  }

  protected async add(): Promise<void> {
    const label = this.label().trim();
    const rateBasisPoints = parseRateBasisPoints(this.typedRate());
    if (label === '' || rateBasisPoints === null) {
      this.notice.set({ text: this.i18n.t('taxCodes.invalid'), error: true });
      return;
    }
    await this.run(async () => {
      await this.api.send('POST', '/tax-codes', {
        id: crypto.randomUUID(),
        label,
        rateBasisPoints,
        invoiceNote: this.note().trim() || null,
      });
      this.label.set('');
      this.typedRate.set('');
      this.note.set('');
      return this.i18n.t('taxCodes.added', { name: label });
    });
  }

  protected async toggle(code: TaxCode): Promise<void> {
    await this.run(async () => {
      await this.api.send('PATCH', `/tax-codes/${code.id}`, {
        version: code.version,
        active: !code.active,
      });
      return this.i18n.t(code.active ? 'taxCodes.archivedDone' : 'taxCodes.restored', {
        name: code.label,
      });
    });
  }

  private async run(action: () => Promise<string>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('tax-codes-notice'));
    this.busy.set(true);
    try {
      this.notice.set({ text: await action(), error: false });
    } catch (error: unknown) {
      const key: MessageKey = error instanceof ApiError ? error.messageKey() : 'error.generic';
      this.notice.set({ text: this.i18n.t(key), error: true });
    } finally {
      this.busy.set(false);
    }
    this.changed.emit();
    restore();
  }
}
