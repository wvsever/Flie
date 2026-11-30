import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { Api, ApiError } from '../api/api';
import { I18n } from '../i18n/i18n.service';

interface RetentionPolicy {
  readonly timeRecordYears: number | null;
  readonly version: number;
}

const YEARS = Array.from({ length: 30 }, (_, index) => index + 1);

/** How long time records are kept. Unset until the company chooses from its legal duty. */
@Component({
  selector: 'flie-retention-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form
      class="card form"
      aria-labelledby="retention-settings-heading"
      (submit)="$event.preventDefault(); save()"
    >
      <h2 id="retention-settings-heading">{{ i18n.t('settings.records') }}</h2>
      <div class="field">
        <label class="field-label" for="record-years">{{ i18n.t('settings.recordYears') }}</label>
        <select
          id="record-years"
          aria-describedby="record-years-hint"
          [disabled]="policy() === null"
          (change)="years.set(parse($any($event.target).value))"
        >
          <option value="" [selected]="years() === null">
            {{ i18n.t('settings.recordNotSet') }}
          </option>
          @for (option of options; track option) {
            <option [value]="option" [selected]="option === years()">
              {{ i18n.t('settings.recordYearsOption', { years: option }) }}
            </option>
          }
        </select>
        <span id="record-years-hint" class="muted small">{{
          i18n.t(years() === null ? 'settings.recordUnsetHint' : 'settings.recordHint')
        }}</span>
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
      <button type="submit" class="btn btn-primary" [disabled]="busy() || policy() === null">
        {{ i18n.t('common.save') }}
      </button>
    </form>
  `,
})
export class RetentionSettings implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly options = YEARS;
  protected readonly policy = signal<RetentionPolicy | null>(null);
  protected readonly years = signal<number | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  ngOnInit(): void {
    void this.load();
  }

  protected parse(value: string): number | null {
    return value === '' ? null : Number(value);
  }

  private show(policy: RetentionPolicy): void {
    this.policy.set(policy);
    this.years.set(policy.timeRecordYears);
  }

  private fail(error: unknown): void {
    this.message.set({
      text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      error: true,
    });
  }

  private async load(): Promise<void> {
    try {
      this.show(await this.api.get<RetentionPolicy>('/retention-policy'));
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected async save(): Promise<void> {
    const current = this.policy();
    if (current === null) return;
    this.busy.set(true);
    try {
      this.show(
        await this.api.send<RetentionPolicy>('PUT', '/retention-policy', {
          timeRecordYears: this.years(),
          version: current.version,
        }),
      );
      this.message.set({ text: this.i18n.t('settings.recordSaved'), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }
}
