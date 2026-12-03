import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { Api, ApiError } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { AGENCY_PAYROLL_CHOICES, type AgencyPayrollChoice } from '../shared/payroll';

interface PayrollPolicy {
  readonly agencyWorkers: AgencyPayrollChoice;
  readonly version: number;
}

/**
 * A choice each company makes for itself with its payroll office (BC15, ADR 0038, amendment of
 * 3 December 2026): what the payroll file does with the days a temporary work agency pays.
 * Leaving them out and listing them is the default.
 */
@Component({
  selector: 'flie-payroll-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      border: 0;
      padding: 0;
      margin: 0;
      min-width: 0;
    }
    .choice {
      display: flex;
      gap: 0.5rem;
      align-items: flex-start;
      min-height: 2.75rem;
    }
    .choice input {
      margin-top: 0.25rem;
      width: 1.25rem;
      height: 1.25rem;
      flex: none;
    }
  `,
  template: `
    <form
      class="card form"
      aria-labelledby="payroll-settings-heading"
      (submit)="$event.preventDefault(); save()"
    >
      <h2 id="payroll-settings-heading">{{ i18n.t('payrollSettings.title') }}</h2>
      @if (policy() !== null) {
        <fieldset aria-describedby="payroll-settings-hint">
          <legend class="field-label">{{ i18n.t('payrollSettings.agencyWorkers') }}</legend>
          @for (choice of choices; track choice) {
            <label class="choice">
              <input
                type="radio"
                name="agencyWorkers"
                [value]="choice"
                [checked]="chosen() === choice"
                (change)="chosen.set(choice)"
              />
              <span>{{ i18n.t(choiceKey(choice)) }}</span>
            </label>
          }
          <p id="payroll-settings-hint" class="muted small">
            {{ i18n.t('payrollSettings.hint') }}
          </p>
        </fieldset>
      }
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      <button type="submit" class="btn btn-primary" [disabled]="busy() || policy() === null">
        {{ i18n.t('common.save') }}
      </button>
    </form>
  `,
})
export class PayrollSettings implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly choices = AGENCY_PAYROLL_CHOICES;
  protected readonly policy = signal<PayrollPolicy | null>(null);
  protected readonly chosen = signal<AgencyPayrollChoice>('leave-out');
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  ngOnInit(): void {
    void this.load();
  }

  protected choiceKey(choice: AgencyPayrollChoice): MessageKey {
    return `payrollSettings.choice.${choice}`;
  }

  private show(policy: PayrollPolicy): void {
    this.policy.set(policy);
    this.chosen.set(policy.agencyWorkers);
  }

  private fail(error: unknown): void {
    this.message.set({
      text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      error: true,
    });
  }

  private async load(): Promise<void> {
    try {
      this.show(await this.api.get<PayrollPolicy>('/payroll-policy'));
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected async save(): Promise<void> {
    const current = this.policy();
    if (current === null) return;
    this.busy.set(true);
    this.message.set(null);
    try {
      this.show(
        await this.api.send<PayrollPolicy>('PUT', '/payroll-policy', {
          agencyWorkers: this.chosen(),
          version: current.version,
        }),
      );
      this.message.set({ text: this.i18n.t('payrollSettings.saved'), error: false });
    } catch (error: unknown) {
      this.fail(error);
      // Someone else saved in between: show what is stored now.
      if (error instanceof ApiError && error.status === 409) await this.load();
    } finally {
      this.busy.set(false);
    }
  }
}
