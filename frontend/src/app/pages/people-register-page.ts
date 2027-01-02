import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Worker } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { holdFocus } from '../shared/focus';
import type { SelectOption } from '../shared/text-field';
import { localToday } from '../shared/today';

/** Refusals the page explains; the server's check is the one that counts. */
const REASONS = [
  'choice-off',
  'already-there',
  'stale-version',
  'not-after-today',
  'before-first-day',
  'before-sent',
  'before-asked',
  'before-start',
  'before-received',
  'outside-training',
  'required',
  'past-period',
  'self',
  'too-late',
  'other-employer',
  'unknown',
  'hours',
  'before-request',
  'same-month',
  'days',
  'personal-data-key-missing',
  'personal-data-unreadable',
  'phone',
  'email',
  'length',
  'range',
] as const;

/** The words for a refusal or a failure of these registers. */
export function registerErrorKey(error: unknown): MessageKey {
  if (!(error instanceof ApiError)) return 'error.generic';
  const reason = REASONS.find((known) => known === error.reason);
  return reason === undefined ? error.messageKey() : `officeRecords.error.${reason}`;
}

export type Stored<F> = F & { readonly id: string; readonly version: number };
export interface RegisterNotice {
  readonly text: string;
  readonly error: boolean;
}

/**
 * What the pages of the office's registers share (ADRs 0141 to 0144): reading the list and the
 * workers' names, saving against the version read, removing, and saying what happened. The id of a
 * new record is chosen once per form, so a repeated save makes no second record.
 */
export abstract class RegisterPage<F extends object> {
  protected readonly i18n = inject(I18n);
  protected readonly api = inject(Api);
  protected readonly company = inject(CompanyProfile);
  /** Where records are added; also the list, unless `read` says otherwise. */
  protected abstract readonly path: string;
  /** Null until read. */
  protected readonly enabled = signal<boolean | null>(null);
  protected readonly records = signal<readonly Stored<F>[]>([]);
  protected readonly workers = signal<readonly Worker[]>([]);
  protected readonly notice = signal<RegisterNotice | null>(null);
  protected readonly busy = signal(false);
  /** The record in the form; null for a new one. */
  protected readonly editing = signal<Stored<F> | null>(null);
  private newId = crypto.randomUUID();

  protected readonly names = computed(
    () => new Map(this.workers().map((worker) => [worker.id, worker.displayName])),
  );
  protected readonly workerOptions = computed((): SelectOption[] => [
    { value: '', label: this.i18n.t('wageCategories.workerChoose') },
    ...this.workers()
      .filter((worker) => worker.active && !worker.erased)
      .map((worker) => ({ value: worker.id, label: worker.displayName }))
      .sort((a, b) => a.label.localeCompare(b.label)),
  ]);

  /** Clears the form for a new record. */
  protected abstract clear(): void;

  /** Reads the list and the names; each page calls it when it opens. */
  protected start(): void {
    this.clear();
    void this.load();
    void this.api
      .get<{ workers: Worker[] }>('/workers')
      .then(({ workers }) => {
        this.workers.set(workers);
      })
      .catch((error: unknown) => {
        this.fail(error);
      });
  }

  protected today(): string {
    return localToday(this.company.timeZone());
  }

  protected name(workerId: string): string {
    return this.names().get(workerId) ?? this.i18n.t('wageCategories.unknownWorker');
  }

  protected date(day: string): string {
    return this.i18n.formatLocalDate(day);
  }

  protected async read(): Promise<void> {
    const list = await this.api.get<{ enabled: boolean; records: Stored<F>[] }>(this.path);
    this.enabled.set(list.enabled);
    this.records.set(list.records);
  }

  protected async load(): Promise<void> {
    try {
      await this.read();
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected cancel(): void {
    this.editing.set(null);
    this.clear();
  }

  /** Adds the form's record or changes the one it was opened from. */
  protected async store(fields: F): Promise<void> {
    const editing = this.editing();
    await this.run(async () => {
      if (editing === null) await this.api.send('POST', this.path, { ...fields, id: this.newId });
      else
        await this.api.send('PUT', `${this.path}/${editing.id}`, {
          ...fields,
          version: editing.version,
        });
      this.newId = crypto.randomUUID();
      this.cancel();
      return this.i18n.t('officeRecords.saved');
    });
  }

  protected async remove(record: Stored<F>): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `${this.path}/${record.id}`);
      if (this.editing()?.id === record.id) this.cancel();
      return this.i18n.t('officeRecords.removed');
    });
  }

  protected async run(action: () => Promise<string>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('register-notice'));
    this.busy.set(true);
    try {
      this.notice.set({ text: await action(), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    await this.load();
    restore();
  }

  protected fail(error: unknown): void {
    this.notice.set({ text: this.i18n.t(registerErrorKey(error)), error: true });
  }
}

/** The top of such a page: the way back, what it is for, what happened, and that it is off. */
@Component({
  selector: 'flie-register-head',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="page-header">
      <p class="small">
        @if (back(); as back) {
          <a [routerLink]="back">← {{ backLabel() }}</a>
        } @else if (payroll()) {
          <a routerLink="/payroll">← {{ i18n.t('wageCategories.back') }}</a>
        } @else {
          <a routerLink="/plan">← {{ i18n.t('economic.back') }}</a>
        }
      </p>
      <h1>{{ heading() }}</h1>
      <p class="muted">{{ intro() }}</p>
    </header>
    @if (notice(); as notice) {
      <p
        id="register-notice"
        tabindex="-1"
        class="notice"
        [class.notice-error]="notice.error"
        [attr.role]="notice.error ? 'alert' : 'status'"
      >
        {{ notice.text }}
      </p>
    }
    @if (enabled() === false) {
      <p class="notice" role="note" data-off>
        {{ i18n.t('officeRecords.off') }}
        <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
      </p>
    }
  `,
})
export class RegisterHead {
  protected readonly i18n = inject(I18n);
  readonly heading = input.required<string>();
  readonly intro = input.required<string>();
  readonly notice = input.required<RegisterNotice | null>();
  readonly enabled = input.required<boolean | null>();
  /** For a register that belongs to the payroll export: the way back goes there. */
  readonly payroll = input(false);
  /** For a register elsewhere: where the way back goes, and its name. */
  readonly back = input<string | null>(null);
  readonly backLabel = input('');
}

/** Change and remove for one record; removing asks once more in the same place. */
@Component({
  selector: 'flie-register-actions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="row-actions">
      <button
        type="button"
        class="btn btn-secondary"
        [disabled]="busy()"
        [attr.aria-label]="i18n.t('officeRecords.changeOne', { what: what() })"
        (click)="edit.emit()"
      >
        {{ i18n.t('officeRecords.change') }}
      </button>
      <button
        type="button"
        class="btn btn-secondary"
        [disabled]="busy()"
        [attr.aria-label]="
          i18n.t(asked() ? 'officeRecords.removeSure' : 'officeRecords.removeOne', { what: what() })
        "
        (click)="asked() ? removed.emit() : asked.set(true)"
      >
        {{ i18n.t(asked() ? 'officeRecords.sure' : 'officeRecords.remove') }}
      </button>
    </div>
  `,
})
export class RegisterActions {
  protected readonly i18n = inject(I18n);
  readonly what = input.required<string>();
  readonly busy = input.required<boolean>();
  readonly edit = output();
  readonly removed = output();
  protected readonly asked = signal(false);
}
