import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { amountText, quantityText } from '../shared/quotations';

export type FieldValue = string | number | null;
export type FieldValues = Readonly<Record<string, FieldValue>>;
export interface FormField {
  readonly name: string;
  readonly label: MessageKey;
  readonly hint?: MessageKey;
  /** `amount` is a decimal kept in thousandths, `euro` one kept in cents. */
  readonly type: 'text' | 'lines' | 'date' | 'time' | 'select' | 'number' | 'amount' | 'euro';
  readonly max?: number | string;
  readonly min?: number;
  readonly required?: boolean;
  readonly options?: readonly { readonly value: string; readonly label: string }[];
}

/** Thousandths typed with a comma or a point; null when it is not such a number above zero. */
export function parseThousandths(text: string): number | null {
  const match = /^(\d{1,5})(?:[.,](\d{1,3}))?$/.exec(text.trim());
  if (match === null) return null;
  const value = Number(match[1]) * 1000 + Number((match[2] ?? '').padEnd(3, '0'));
  return value > 0 ? value : null;
}
/** Euro in cents, zero allowed, up to a hundred million; null when it is not an amount. */
export function parseCents(text: string): number | null {
  const match = /^(\d{1,8})(?:[.,](\d{1,2}))?$/.exec(text.replace(/[\s€]/g, ''));
  return match === null ? null : Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
}

function shown(field: FormField, value: FieldValue | undefined): string {
  if (value === null || value === undefined)
    return field.type === 'select' && field.required === true
      ? (field.options?.[0]?.value ?? '')
      : '';
  if (typeof value === 'number' && field.type === 'euro') return amountText(value);
  if (typeof value === 'number' && field.type === 'amount') return quantityText(value);
  return String(value);
}
/** What is sent for a field; undefined when it cannot be read. */
function sent(field: FormField, text: string): FieldValue | undefined {
  const value = text.trim();
  if (value === '') return field.required === true ? undefined : null;
  if (field.type === 'number') return /^\d{1,6}$/.test(value) ? Number(value) : undefined;
  if (field.type === 'euro') return parseCents(value) ?? undefined;
  if (field.type === 'amount') return parseThousandths(value) ?? undefined;
  return value;
}

/**
 * The form of one line in an office register (ADR 0137): the page describes the fields, this shows
 * them with their labels and hints and hands back what to send. A field that cannot be read is
 * marked, and the line is not sent.
 */
@Component({
  selector: 'flie-register-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .fields {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr));
      gap: 0.75rem 1rem;
    }
    .wide {
      grid-column: 1 / -1;
    }
  `,
  template: `
    <form class="form" (submit)="submit($event)">
      <div class="fields">
        @for (field of fields(); track field.name) {
          <div class="field" [class.wide]="field.type === 'lines'">
            <label class="field-label" [for]="id(field)">{{ i18n.t(field.label) }}</label>
            @switch (field.type) {
              @case ('select') {
                <select
                  [id]="id(field)"
                  [required]="field.required === true"
                  [attr.aria-describedby]="field.hint ? id(field) + '-hint' : null"
                  (change)="set(field, $any($event.target).value)"
                >
                  @if (field.required !== true) {
                    <option value="" [selected]="text(field) === ''">
                      {{ i18n.t('office.empty') }}
                    </option>
                  }
                  @for (option of field.options ?? []; track option.value) {
                    <option [value]="option.value" [selected]="option.value === text(field)">
                      {{ option.label }}
                    </option>
                  }
                </select>
              }
              @case ('lines') {
                <textarea
                  [id]="id(field)"
                  rows="4"
                  [required]="field.required === true"
                  [attr.maxlength]="field.max"
                  [attr.aria-describedby]="field.hint ? id(field) + '-hint' : null"
                  [value]="text(field)"
                  (input)="set(field, $any($event.target).value)"
                ></textarea>
              }
              @default {
                <input
                  [id]="id(field)"
                  [type]="inputType(field)"
                  autocomplete="off"
                  [required]="field.required === true"
                  [attr.maxlength]="field.type === 'text' ? field.max : null"
                  [attr.max]="field.type === 'text' ? null : field.max"
                  [attr.min]="field.min"
                  [attr.inputmode]="
                    field.type === 'euro' || field.type === 'amount' ? 'decimal' : null
                  "
                  [attr.aria-invalid]="wrong(field) ? 'true' : null"
                  [attr.aria-describedby]="field.hint || wrong(field) ? id(field) + '-hint' : null"
                  [value]="text(field)"
                  (input)="set(field, $any($event.target).value)"
                />
              }
            }
            @if (wrong(field)) {
              <span class="small" [id]="id(field) + '-hint'">{{ i18n.t('office.number') }}</span>
            } @else if (field.hint) {
              <span class="muted small" [id]="id(field) + '-hint'">{{ i18n.t(field.hint) }}</span>
            }
          </div>
        }
      </div>
      <div class="row-actions">
        <button type="submit" class="btn btn-primary" [disabled]="busy() || body() === null">
          {{ i18n.t(submitLabel()) }}
        </button>
        @if (cancellable()) {
          <button type="button" class="btn btn-secondary" (click)="cancelled.emit()">
            {{ i18n.t('common.cancel') }}
          </button>
        }
      </div>
    </form>
  `,
})
export class RegisterForm {
  protected readonly i18n = inject(I18n);
  /** Before each field's id, so two forms on a page never share one. */
  readonly prefix = input.required<string>();
  readonly fields = input.required<readonly FormField[]>();
  /** The line being changed or a start for a new one; a new object starts the form again. */
  readonly value = input<FieldValues>({});
  readonly busy = input(false);
  readonly submitLabel = input<MessageKey>('common.save');
  readonly cancellable = input(false);
  readonly saved = output<FieldValues>();
  readonly cancelled = output();

  private readonly typed = linkedSignal<FieldValues, Readonly<Record<string, string>>>({
    source: this.value,
    computation: () => ({}),
  });
  protected readonly body = computed((): FieldValues | null => {
    const body: Record<string, FieldValue> = {};
    for (const field of this.fields()) {
      const value = sent(field, this.text(field));
      if (value === undefined) return null;
      body[field.name] = value;
    }
    return body;
  });

  protected id(field: FormField): string {
    return `${this.prefix()}-${field.name}`;
  }
  protected inputType({ type }: FormField): string {
    return type === 'date' || type === 'time' || type === 'number' ? type : 'text';
  }
  /** What the field shows: what was typed, otherwise the value the page gave. */
  text(field: FormField): string {
    return this.typed()[field.name] ?? shown(field, this.value()[field.name]);
  }
  protected wrong(field: FormField): boolean {
    return (
      ['number', 'euro', 'amount'].includes(field.type) &&
      this.text(field).trim() !== '' &&
      sent(field, this.text(field)) === undefined
    );
  }
  set(field: Pick<FormField, 'name'>, value: string): void {
    this.typed.update((typed) => ({ ...typed, [field.name]: value }));
  }
  protected submit(event: Event): void {
    event.preventDefault();
    const body = this.body();
    if (body !== null && !this.busy()) this.saved.emit(body);
  }
}
