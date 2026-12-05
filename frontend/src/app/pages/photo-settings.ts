import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { I18n } from '../i18n/i18n.service';

interface PhotoPolicy {
  readonly retentionDays: number;
  readonly budgetBytes: number;
  readonly receiptRetentionDays: number;
  readonly version: number;
  readonly storedBytes: number;
  readonly photoCount: number;
}

const MIB = 1024 * 1024;

/**
 * Photo retention, the storage budget with how much is used now, and how long decided expense
 * receipts are kept (their own period, ADR 0037 amendment of 5 December 2026).
 */
@Component({
  selector: 'flie-photo-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    meter {
      width: 100%;
      height: 1rem;
    }
  `,
  template: `
    <form
      class="card form"
      aria-labelledby="photo-settings-heading"
      (submit)="$event.preventDefault(); save()"
    >
      <h2 id="photo-settings-heading">{{ i18n.t('settings.photos') }}</h2>
      @if (policy(); as p) {
        <p>
          {{
            i18n.t('settings.photoUsage', {
              used: mb(p.storedBytes),
              budget: mb(p.budgetBytes),
              percent: percent(),
              count: p.photoCount,
            })
          }}
        </p>
        <meter
          min="0"
          [max]="p.budgetBytes"
          [value]="p.storedBytes"
          [attr.aria-label]="i18n.t('settings.photoUsageLabel')"
        ></meter>
        <div class="form-row">
          <div class="field">
            <label class="field-label" for="photo-retention">{{
              i18n.t('settings.photoRetention')
            }}</label>
            <input
              id="photo-retention"
              type="number"
              min="30"
              max="3650"
              required
              [value]="days()"
              (input)="days.set(+$any($event.target).value)"
            />
          </div>
          <div class="field">
            <label class="field-label" for="photo-budget">{{
              i18n.t('settings.photoBudget')
            }}</label>
            <input
              id="photo-budget"
              type="number"
              min="100"
              max="1048576"
              required
              [value]="budgetMb()"
              (input)="budgetMb.set(+$any($event.target).value)"
            />
          </div>
        </div>
        <p class="muted small">{{ i18n.t('settings.photoHint') }}</p>
        <div class="field">
          <label class="field-label" for="receipt-retention">{{
            i18n.t('settings.receiptRetention')
          }}</label>
          <input
            id="receipt-retention"
            type="number"
            min="30"
            max="3650"
            required
            aria-describedby="receipt-retention-reference"
            [value]="receiptDays()"
            (input)="receiptDays.set(+$any($event.target).value)"
          />
          <span id="receipt-retention-reference" class="muted small">{{
            i18n.t('settings.receiptRetentionReference')
          }}</span>
        </div>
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
export class PhotoSettings implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly policy = signal<PhotoPolicy | null>(null);
  protected readonly days = signal(730);
  protected readonly budgetMb = signal(8192);
  protected readonly receiptDays = signal(2922);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly percent = computed(() => {
    const p = this.policy();
    return p === null || p.budgetBytes === 0
      ? 0
      : Math.round((p.storedBytes / p.budgetBytes) * 100);
  });

  ngOnInit(): void {
    void this.load();
  }

  protected mb(bytes: number): string {
    return new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 1 }).format(
      bytes / MIB,
    );
  }

  private show(policy: PhotoPolicy): void {
    this.policy.set(policy);
    this.days.set(policy.retentionDays);
    this.budgetMb.set(Math.round(policy.budgetBytes / MIB));
    this.receiptDays.set(policy.receiptRetentionDays);
  }

  private async load(): Promise<void> {
    try {
      this.show(await this.api.get<PhotoPolicy>('/photo-policy'));
    } catch (error: unknown) {
      this.message.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    }
  }

  protected async save(): Promise<void> {
    const current = this.policy();
    if (current === null) return;
    this.busy.set(true);
    try {
      this.show(
        await this.api.send<PhotoPolicy>('PUT', '/photo-policy', {
          retentionDays: this.days(),
          budgetMb: this.budgetMb(),
          receiptRetentionDays: this.receiptDays(),
          version: current.version,
        }),
      );
      this.message.set({ text: this.i18n.t('settings.photoSaved'), error: false });
    } catch (error: unknown) {
      this.message.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
