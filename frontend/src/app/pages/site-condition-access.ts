import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import { Api, ApiError } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import type { AccessNotice, SiteCondition } from '../shared/site-condition';
import { SiteConditionPrint } from './site-condition-print';

type FieldName = Exclude<keyof AccessNotice, 'id' | 'version'>;
interface Field {
  readonly name: FieldName;
  readonly kind: 'text' | 'day' | 'answer';
  readonly required?: boolean;
  readonly max?: number;
}
/** The notice itself, and what the office learns after sending it. */
const DRAFT: readonly Field[] = [
  { name: 'address', kind: 'text', required: true, max: 200 },
  { name: 'purpose', kind: 'text', required: true, max: 300 },
  { name: 'fromOn', kind: 'day', required: true },
  { name: 'untilOn', kind: 'day', required: true },
  { name: 'area', kind: 'text', max: 300 },
  { name: 'protection', kind: 'text', max: 300 },
];
const FOLLOW: readonly Field[] = [
  { name: 'sentOn', kind: 'day' },
  { name: 'answer', kind: 'answer' },
  { name: 'answeredOn', kind: 'day' },
  { name: 'restoredOn', kind: 'day' },
];
const EMPTY = Object.fromEntries([...DRAFT, ...FOLLOW].map(({ name }) => [name, ''])) as Record<
  FieldName,
  string
>;

/**
 * Notices for access over a neighbour's land (BC54, ADR 0127; Civil Code, art. 3.67, § 2): drafted
 * here, printed in the client's name, and followed until the ground is left as it was. Flie sends
 * nothing and never says whether a refusal is justified.
 */
@Component({
  selector: 'flie-site-condition-access',
  imports: [SiteConditionPrint],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="access-heading">
      <h2 id="access-heading">{{ i18n.t('siteCondition.accessTitle') }}</h2>
      <p class="small">{{ i18n.t('siteCondition.accessHint') }}</p>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      <ul class="rows">
        @for (notice of site().access; track notice.id) {
          <li class="row" data-access>
            <div class="row-main">
              <span class="row-title">{{ notice.address }}</span>
              <span class="row-meta">{{ period(notice) }} · {{ state(notice) }}</span>
            </div>
            <div class="row-actions">
              <button type="button" class="btn btn-secondary" (click)="edit(notice)">
                {{ i18n.t('siteCondition.change') }}
              </button>
              <button type="button" class="btn btn-secondary" (click)="toggle(notice.id)">
                {{ i18n.t('siteCondition.letterButton') }}
              </button>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                (click)="remove(notice)"
              >
                {{ i18n.t('photos.remove') }}
              </button>
            </div>
          </li>
          @if (letter() === notice.id) {
            <li>
              <flie-site-condition-print
                [siteId]="siteId()"
                [site]="site()"
                [doc]="{ kind: 'access', notice }"
              />
            </li>
          }
        }
      </ul>
      @if (form(); as form) {
        <form class="form" (submit)="save($event)">
          @for (field of form.version === null ? draft : all; track field.name) {
            <div class="field">
              <label class="field-label" [for]="'access-' + field.name">{{
                i18n.t(label(field.name))
              }}</label>
              @if (field.kind === 'answer') {
                <select
                  [id]="'access-' + field.name"
                  (change)="set(field.name, $any($event.target).value)"
                >
                  @for (answer of ['', 'agreed', 'refused']; track answer) {
                    <option [value]="answer" [selected]="answer === form.values[field.name]">
                      {{ answerText(answer) }}
                    </option>
                  }
                </select>
              } @else {
                <input
                  [id]="'access-' + field.name"
                  [type]="field.kind === 'day' ? 'date' : 'text'"
                  [required]="field.required ?? false"
                  [attr.maxlength]="field.max ?? null"
                  [value]="form.values[field.name]"
                  (input)="set(field.name, $any($event.target).value)"
                />
              }
            </div>
          }
          <button type="submit" class="btn btn-primary" [disabled]="busy()">
            {{ i18n.t('common.save') }}
          </button>
          <button type="button" class="btn btn-secondary" (click)="close()">
            {{ i18n.t('common.cancel') }}
          </button>
        </form>
      } @else {
        <button type="button" class="btn btn-secondary" (click)="start()">
          {{ i18n.t('siteCondition.accessNew') }}
        </button>
      }
    </section>
  `,
})
export class SiteConditionAccess {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly siteId = input.required<string>();
  readonly site = input.required<SiteCondition>();
  /** Something was saved, so the page reads the site again. */
  readonly changed = output();

  protected readonly draft = DRAFT;
  protected readonly all = [...DRAFT, ...FOLLOW];
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly letter = signal<string | null>(null);
  /** The open form; `version` is null for a new notice. */
  protected readonly form = signal<{
    readonly id: string;
    readonly version: number | null;
    readonly values: Readonly<Record<FieldName, string>>;
  } | null>(null);

  protected label(name: FieldName): MessageKey {
    return `siteCondition.access.${name}`;
  }

  protected answerText(answer: string): string {
    return this.i18n.t(
      answer === ''
        ? 'siteCondition.access.none'
        : answer === 'agreed'
          ? 'siteCondition.access.agreed'
          : 'siteCondition.access.refused',
    );
  }

  protected period(notice: AccessNotice): string {
    return this.i18n.t('common.fromTo', {
      from: this.i18n.formatLocalDate(notice.fromOn),
      to: this.i18n.formatLocalDate(notice.untilOn),
    });
  }

  protected state(notice: AccessNotice): string {
    if (notice.answer !== null && notice.answeredOn !== null)
      return `${this.answerText(notice.answer)} ${this.i18n.formatLocalDate(notice.answeredOn)}`;
    return notice.sentOn === null
      ? this.i18n.t('siteCondition.access.notSent')
      : this.i18n.t('siteCondition.access.sent', {
          date: this.i18n.formatLocalDate(notice.sentOn),
        });
  }

  protected toggle(id: string): void {
    this.letter.update((open) => (open === id ? null : id));
  }

  protected start(): void {
    this.form.set({ id: crypto.randomUUID(), version: null, values: EMPTY });
  }

  protected edit(notice: AccessNotice): void {
    const values = { ...EMPTY };
    for (const { name } of [...DRAFT, ...FOLLOW]) values[name] = notice[name] ?? '';
    this.form.set({ id: notice.id, version: notice.version, values });
  }

  protected close(): void {
    this.form.set(null);
  }

  protected set(name: FieldName, value: string): void {
    this.form.update((form) =>
      form === null ? null : { ...form, values: { ...form.values, [name]: value } },
    );
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const form = this.form();
    if (form === null) return;
    const body = Object.fromEntries(
      Object.entries(form.values).map(([name, value]) => [name, value === '' ? null : value]),
    );
    await this.run(async () => {
      if (form.version === null)
        await this.api.send('POST', `/worksites/${this.siteId()}/access-notices`, {
          id: form.id,
          ...body,
        });
      else
        await this.api.send('PUT', `/access-notices/${form.id}`, {
          ...body,
          version: form.version,
        });
      this.form.set(null);
    });
  }

  protected async remove(notice: AccessNotice): Promise<void> {
    if (!window.confirm(this.i18n.t('siteCondition.confirmAccess', { address: notice.address })))
      return;
    await this.run(() => this.api.send('DELETE', `/access-notices/${notice.id}`));
  }

  private async run(action: () => Promise<unknown>): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await action();
      this.changed.emit();
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
      // Someone else changed it: show what is stored now.
      if (error instanceof ApiError && error.status === 409) {
        this.form.set(null);
        this.changed.emit();
      }
    } finally {
      this.busy.set(false);
    }
  }
}
