import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { Api, ApiError } from '../api/api';
import { I18n } from '../i18n/i18n.service';

interface CompliancePolicy {
  readonly supervisorsSeeContractValue: boolean;
  readonly exportIncludesEvidence: boolean;
  readonly version: number;
}

/**
 * Two choices each company makes for itself about compliance records (BC1, ADR 0025 third
 * amendment): whether supervisors see a project's contract value, and whether a person's data
 * export lists the kept evaluations they kept or recorded a status on. Both start off.
 */
@Component({
  selector: 'flie-compliance-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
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
      aria-labelledby="compliance-settings-heading"
      (submit)="$event.preventDefault(); save()"
    >
      <h2 id="compliance-settings-heading">{{ i18n.t('complianceSettings.title') }}</h2>
      @if (policy() !== null) {
        <label class="choice">
          <input
            type="checkbox"
            name="supervisorsSeeContractValue"
            [checked]="seeValue()"
            (change)="seeValue.set($any($event.target).checked)"
          />
          <span>
            {{ i18n.t('complianceSettings.supervisorsSeeContractValue') }}
            <br />
            <span class="muted small">{{ i18n.t('complianceSettings.supervisorsHint') }}</span>
          </span>
        </label>
        <label class="choice">
          <input
            type="checkbox"
            name="exportIncludesEvidence"
            [checked]="exportEvidence()"
            (change)="exportEvidence.set($any($event.target).checked)"
          />
          <span>
            {{ i18n.t('complianceSettings.exportIncludesEvidence') }}
            <br />
            <span class="muted small">{{ i18n.t('complianceSettings.exportHint') }}</span>
          </span>
        </label>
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
export class ComplianceSettings implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly policy = signal<CompliancePolicy | null>(null);
  protected readonly seeValue = signal(false);
  protected readonly exportEvidence = signal(false);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  ngOnInit(): void {
    void this.load();
  }

  private show(policy: CompliancePolicy): void {
    this.policy.set(policy);
    this.seeValue.set(policy.supervisorsSeeContractValue);
    this.exportEvidence.set(policy.exportIncludesEvidence);
  }

  private fail(error: unknown): void {
    this.message.set({
      text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      error: true,
    });
  }

  private async load(): Promise<void> {
    try {
      this.show(await this.api.get<CompliancePolicy>('/compliance-policy'));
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
        await this.api.send<CompliancePolicy>('PUT', '/compliance-policy', {
          supervisorsSeeContractValue: this.seeValue(),
          exportIncludesEvidence: this.exportEvidence(),
          version: current.version,
        }),
      );
      this.message.set({ text: this.i18n.t('complianceSettings.saved'), error: false });
    } catch (error: unknown) {
      this.fail(error);
      // Someone else saved in between: show what is stored now.
      if (error instanceof ApiError && error.status === 409) await this.load();
    } finally {
      this.busy.set(false);
    }
  }
}
