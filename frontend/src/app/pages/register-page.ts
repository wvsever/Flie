import { computed, Directive, inject, signal, type OnInit } from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import type { FieldValues } from './register-form';

interface Line {
  readonly id: string;
  readonly version: number;
}
/** What the server answers for a register. */
export interface Register<T> {
  readonly enabled: boolean;
  readonly records: readonly T[];
}
const REFUSALS: ReadonlySet<string> = new Set([
  'switched-off',
  'stale-version',
  'too-many-records',
  'too-many-photos',
  'already-recorded',
  'unknown',
  'order',
  'not-after-today',
  'not-allowed',
  'one-of',
  'date',
  'storage-budget',
  'demo-disabled',
]);

/**
 * What the pages of the office's registers share (ADR 0137): reading a register, sending a line
 * once, changing it against the version read, and removing it after a question.
 */
@Directive()
export abstract class RegisterPage<T extends Line> implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly api = inject(Api);
  protected readonly company = inject(CompanyProfile);

  protected abstract readonly path: string;
  /** Null until the server answered; false while the company choice it needs is off. */
  protected readonly enabled = signal<boolean | null>(null);
  protected readonly records = signal<readonly T[]>([]);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  /** The line being changed, and what the form shows; a new object starts the form again. */
  protected readonly editing = signal<T | null>(null);
  protected readonly value = signal<FieldValues>({});
  /** The last line sent and its id: sending the very same line again adds it once. */
  private last = { id: '', body: '' };

  ngOnInit(): void {
    void this.run(async () => {
      await this.prepare();
      return null;
    });
  }

  /** What the page needs once beside its register. */
  protected prepare(): Promise<void> {
    return Promise.resolve();
  }

  protected async load(): Promise<void> {
    const { enabled, records } = await this.api.get<Register<T>>(this.path);
    this.records.set(records);
    this.enabled.set(enabled);
  }

  protected date(day: string): string {
    return this.i18n.formatLocalDate(day);
  }

  /** What the form shows for a line. */
  protected values(record: T): FieldValues {
    return { ...(record as unknown as FieldValues) };
  }

  protected edit(record: T): void {
    this.message.set(null);
    this.editing.set(record);
    this.value.set(this.values(record));
    this.focusForm();
  }

  protected reset(): void {
    this.editing.set(null);
    this.value.set({});
  }

  protected focusForm(): void {
    document.querySelector<HTMLElement>('flie-register-form :is(input, select)')?.focus();
  }

  /** Adds a line, or changes the one given. */
  protected async store(path: string, before: Line | null, fields: FieldValues): Promise<void> {
    if (before !== null) {
      await this.api.send('PUT', `${path}/${before.id}`, { ...fields, version: before.version });
      return;
    }
    const body = JSON.stringify([path, fields]);
    if (this.last.body !== body) this.last = { id: crypto.randomUUID(), body };
    await this.api.send('POST', path, { id: this.last.id, ...fields });
    this.last = { id: '', body: '' };
  }

  protected save(fields: FieldValues): Promise<void> {
    return this.run(async () => {
      await this.store(this.path, this.editing(), fields);
      this.reset();
      return 'office.saved';
    });
  }

  protected async remove(record: Line, name: string, path = this.path): Promise<void> {
    if (!window.confirm(this.i18n.t('office.confirmRemove', { name }))) return;
    await this.run(async () => {
      await this.api.send('DELETE', `${path}/${record.id}`);
      if (this.editing()?.id === record.id) this.reset();
      return 'office.removed';
    });
  }

  /** Runs an action, reads the register again and says what happened. */
  protected async run(action: () => Promise<MessageKey | null>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      const done = await action();
      await this.load();
      if (done !== null) this.message.set({ text: this.i18n.t(done), error: false });
    } catch (error: unknown) {
      const reason = error instanceof ApiError ? (error.reason ?? '') : '';
      this.message.set({
        text: this.i18n.t(
          REFUSALS.has(reason)
            ? (`office.error.${reason}` as MessageKey)
            : error instanceof ApiError
              ? error.messageKey()
              : 'error.generic',
        ),
        error: true,
      });
      if (reason === 'stale-version') await this.reload();
    } finally {
      this.busy.set(false);
    }
  }

  /** After a stale version the stored line replaces the form, so nothing old is sent again. */
  private async reload(): Promise<void> {
    const id = this.editing()?.id;
    try {
      await this.load();
    } catch {
      return; // The message already says what to do.
    }
    const current = this.records().find((record) => record.id === id);
    if (current === undefined) {
      this.reset();
      return;
    }
    this.editing.set(current);
    this.value.set(this.values(current));
  }
}
