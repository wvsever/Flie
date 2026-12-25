import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

export interface FieldOption {
  readonly value: string;
  readonly label: string;
}

interface Stored {
  readonly id: string;
  readonly version: number;
}
/** Whether a form still shows the version it was filled from, so what was typed since can stay. */
export const sameStored = (now: Stored | null, before: Stored | null): boolean =>
  now !== null && before !== null && now.id === before.id && now.version === before.version;

/**
 * One labelled field of a form, with its hint. The value is always text; an empty one means that
 * nobody knows it. `name` is unique on the page and gives the field its id.
 */
@Component({
  selector: 'flie-form-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="field">
      <label class="field-label" [for]="id()">{{ label() }}</label>
      @switch (kind()) {
        @case ('select') {
          <select
            [id]="id()"
            [required]="required()"
            [attr.aria-describedby]="hintId()"
            (change)="changed($event)"
          >
            @for (option of options(); track option.value) {
              <option [value]="option.value" [selected]="option.value === value()">
                {{ option.label }}
              </option>
            }
          </select>
        }
        @case ('area') {
          <textarea
            [id]="id()"
            rows="3"
            [required]="required()"
            [attr.maxlength]="max()"
            [attr.aria-describedby]="hintId()"
            [value]="value()"
            (input)="changed($event)"
          ></textarea>
        }
        @default {
          <input
            [id]="id()"
            [type]="kind()"
            autocomplete="off"
            [attr.inputmode]="kind() === 'text' ? mode() : null"
            [required]="required()"
            [attr.maxlength]="kind() === 'text' ? max() : null"
            [attr.min]="min()"
            [attr.max]="kind() === 'number' || kind() === 'date' ? max() : null"
            [attr.aria-describedby]="hintId()"
            [value]="value()"
            (input)="changed($event)"
          />
        }
      }
      @if (hint() !== '') {
        <span [id]="id() + '-hint'" class="muted small">{{ hint() }}</span>
      }
    </div>
  `,
})
export class FormField {
  readonly name = input.required<string>();
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly kind = input<'text' | 'date' | 'time' | 'number' | 'area' | 'select'>('text');
  readonly options = input<readonly FieldOption[]>([]);
  readonly hint = input('');
  readonly required = input(false);
  readonly mode = input<'text' | 'decimal'>('text');
  /** The lowest value of a number or date. */
  readonly min = input<number | string | null>(null);
  /** The longest text, or the highest value of a number or date. */
  readonly max = input<number | string | null>(null);
  readonly valueChange = output<string>();
  protected readonly id = computed(() => `field-${this.name()}`);
  protected readonly hintId = computed(() => (this.hint() === '' ? null : `${this.id()}-hint`));

  protected changed(event: Event): void {
    this.valueChange.emit((event.target as HTMLInputElement).value);
  }
}
