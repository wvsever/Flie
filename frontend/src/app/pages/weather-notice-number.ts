import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { TextField } from '../shared/text-field';

export interface NoticeNumber {
  readonly id: string;
  readonly version: number;
  readonly workerId: string;
  /** The calendar month of the notice, `2026-12`. */
  readonly month: string;
  readonly number: string;
}

/**
 * The number on the RVA's receipt for one worker's monthly notice, typed by the office and stored
 * encrypted (BC6, ADR 0091). Saving an empty field removes it. Flie never says that a notice was
 * made: it shows the number, or that none is typed.
 */
@Component({
  selector: 'flie-weather-notice-number',
  imports: [TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="row-meta" data-number>{{
      stored() === null
        ? i18n.t('weatherNotice.noNumber')
        : i18n.t('weatherNotice.number', { number: stored()!.number })
    }}</span>
    <form class="form" (submit)="$event.preventDefault(); save()">
      <flie-text-field
        [fieldId]="'notice-number-' + workerId()"
        [label]="i18n.t('weatherNotice.numberField', { name: name() })"
        [hint]="i18n.t('weatherNotice.numberHint')"
        [maxlength]="40"
        [value]="draft()"
        (valueChange)="draft.set($event)"
      />
      <div class="row-actions">
        <button
          type="submit"
          class="btn btn-secondary"
          [disabled]="busy()"
          [attr.aria-label]="i18n.t('weatherNotice.saveOne', { name: name() })"
        >
          {{ i18n.t('officeRecords.save') }}
        </button>
      </div>
    </form>
    <p class="small" role="status">{{ said() }}</p>
  `,
})
export class WeatherNoticeNumber {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly workerId = input.required<string>();
  readonly name = input.required<string>();
  readonly month = input.required<string>();
  readonly stored = input.required<NoticeNumber | null>();
  /** What is stored now has to be read again. */
  readonly changed = output();

  protected readonly draft = linkedSignal(() => this.stored()?.number ?? '');
  protected readonly busy = signal(false);
  protected readonly said = signal('');
  /** One id per month without a number, so a repeated save makes no second record. */
  private readonly newId = computed(() => (this.stored() === null ? crypto.randomUUID() : ''));

  protected async save(): Promise<void> {
    const stored = this.stored();
    const number = this.draft().trim();
    if (number === (stored?.number ?? '')) return;
    const fields = { workerId: this.workerId(), month: this.month(), number };
    this.busy.set(true);
    try {
      if (stored === null)
        await this.api.send('POST', '/weather-notice-numbers', { ...fields, id: this.newId() });
      else if (number === '') await this.api.send('DELETE', `/weather-notice-numbers/${stored.id}`);
      else
        await this.api.send('PUT', `/weather-notice-numbers/${stored.id}`, {
          ...fields,
          version: stored.version,
        });
      this.said.set(this.i18n.t(number === '' ? 'officeRecords.removed' : 'officeRecords.saved'));
      this.changed.emit();
    } catch (error: unknown) {
      const reason = error instanceof ApiError ? error.reason : null;
      const stale = reason === 'stale-version' || reason === 'already-there';
      this.said.set(
        this.i18n.t(
          stale
            ? `officeRecords.error.${reason}`
            : error instanceof ApiError
              ? error.messageKey()
              : 'error.generic',
        ),
      );
      if (stale) this.changed.emit();
    } finally {
      this.busy.set(false);
    }
  }
}
