import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { Api, ApiError } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { enterpriseNumberLooksValid } from '../shared/enterprise-number';
import { holdFocus } from '../shared/focus';
import type { LiabilityInsurance } from './contract-check-rules';

type Field = 'insurerName' | 'insurerNumber' | 'policyNumber';

/**
 * The company's ten-year liability insurance, typed once on the Quotations page and named on the
 * contracts that need it (BC24, ADR 0087). An enterprise number whose check digits do not add up
 * is pointed out, never refused: a foreign insurer may have another kind of number.
 */
@Component({
  selector: 'flie-liability-insurance',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" [attr.aria-label]="i18n.t('contract.insurance.title')">
      <h2>{{ i18n.t('contract.insurance.title') }}</h2>
      <p class="muted small">{{ i18n.t('contract.insurance.intro') }}</p>
      @if (notice(); as notice) {
        <p
          id="insurance-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (loaded()) {
        <form class="form" (submit)="$event.preventDefault(); save()">
          @for (field of fields; track field.name) {
            <div class="field">
              <label class="field-label" [for]="'insurance-' + field.name">{{
                i18n.t(field.label)
              }}</label>
              <input
                [id]="'insurance-' + field.name"
                [attr.maxlength]="field.max"
                required
                autocomplete="off"
                [value]="typed()[field.name]"
                (input)="set(field.name, $any($event.target).value)"
              />
            </div>
          }
          @if (doubtful()) {
            <p class="small" data-insurance-number>
              {{ i18n.t('contract.insurance.numberDoubt') }}
            </p>
          }
          <button type="submit" class="btn btn-secondary" [disabled]="busy()">
            {{ i18n.t('contract.insurance.save') }}
          </button>
        </form>
      }
    </section>
  `,
})
export class LiabilityInsuranceCard implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly fields: readonly { name: Field; label: MessageKey; max: number }[] = [
    { name: 'insurerName', label: 'contract.insurance.name', max: 120 },
    { name: 'insurerNumber', label: 'contract.insurance.number', max: 30 },
    { name: 'policyNumber', label: 'contract.insurance.policy', max: 60 },
  ];
  protected readonly typed = signal<Record<Field, string>>({
    insurerName: '',
    insurerNumber: '',
    policyNumber: '',
  });
  private version = 0;
  protected readonly loaded = signal(false);
  protected readonly busy = signal(false);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);

  ngOnInit(): void {
    void this.load();
  }

  protected doubtful(): boolean {
    const number = this.typed().insurerNumber.trim();
    return number !== '' && !enterpriseNumberLooksValid(number);
  }

  protected set(field: Field, value: string): void {
    this.typed.update((typed) => ({ ...typed, [field]: value }));
  }

  protected async save(): Promise<void> {
    const typed = this.typed();
    if (this.fields.some(({ name }) => typed[name].trim() === '')) {
      this.notice.set({ text: this.i18n.t('contract.insurance.incomplete'), error: true });
      return;
    }
    const restore = holdFocus(() => document.getElementById('insurance-notice'));
    this.busy.set(true);
    try {
      this.show(
        await this.api.send<LiabilityInsurance>('PUT', '/liability-insurance', {
          version: this.version,
          ...typed,
        }),
      );
      this.notice.set({ text: this.i18n.t('contract.insurance.saved'), error: false });
    } catch (error: unknown) {
      const stale = error instanceof ApiError && error.reason === 'stale-version';
      if (stale) await this.load();
      this.fail(error, stale);
    } finally {
      this.busy.set(false);
    }
    restore();
  }

  private show({ version, insurerName, insurerNumber, policyNumber }: LiabilityInsurance): void {
    this.version = version;
    this.typed.set({ insurerName, insurerNumber, policyNumber });
  }

  private async load(): Promise<void> {
    try {
      const { insurance } = await this.api.get<{ insurance: LiabilityInsurance | null }>(
        '/liability-insurance',
      );
      if (insurance !== null) this.show(insurance);
      this.loaded.set(true);
    } catch (error: unknown) {
      this.fail(error, false);
    }
  }

  private fail(error: unknown, stale: boolean): void {
    let key: MessageKey = 'error.generic';
    if (stale) key = 'contract.stale';
    else if (error instanceof ApiError) key = error.messageKey();
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
