import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/** One labelled input of a form: a text, a date or a number, as the text the browser gives. */
@Component({
  selector: 'flie-text-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: ':host { display: contents; }',
  template: `
    <div class="field">
      <label class="field-label" [attr.for]="fieldId()">{{ label() }}</label>
      <input
        [id]="fieldId()"
        [type]="type()"
        autocomplete="off"
        [required]="required()"
        [attr.min]="min()"
        [attr.max]="max()"
        [attr.step]="step()"
        [attr.maxlength]="maxlength()"
        [attr.aria-describedby]="hint() === null ? null : fieldId() + '-hint'"
        [value]="value()"
        (input)="valueChange.emit($any($event.target).value)"
      />
      @if (hint(); as hint) {
        <span [id]="fieldId() + '-hint'" class="muted small">{{ hint }}</span>
      }
    </div>
  `,
})
export class TextField {
  readonly fieldId = input.required<string>();
  readonly label = input.required<string>();
  readonly type = input<'text' | 'date' | 'number'>('text');
  readonly value = input.required<string>();
  readonly valueChange = output<string>();
  readonly hint = input<string | null>(null);
  readonly required = input(false);
  readonly min = input<string | null>(null);
  readonly max = input<string | null>(null);
  readonly step = input<string | null>(null);
  readonly maxlength = input<number | null>(null);
}

export interface SelectOption {
  readonly value: string;
  readonly label: string;
}

/** One labelled list to choose from. */
@Component({
  selector: 'flie-select-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: ':host { display: contents; }',
  template: `
    <div class="field">
      <label class="field-label" [attr.for]="fieldId()">{{ label() }}</label>
      <select
        [id]="fieldId()"
        [required]="required()"
        [attr.aria-describedby]="hint() === null ? null : fieldId() + '-hint'"
        (change)="valueChange.emit($any($event.target).value)"
      >
        @for (option of options(); track option.value) {
          <option [value]="option.value" [selected]="option.value === value()">
            {{ option.label }}
          </option>
        }
      </select>
      @if (hint(); as hint) {
        <span [id]="fieldId() + '-hint'" class="muted small">{{ hint }}</span>
      }
    </div>
  `,
})
export class SelectField {
  readonly fieldId = input.required<string>();
  readonly label = input.required<string>();
  readonly options = input.required<readonly SelectOption[]>();
  readonly value = input.required<string>();
  readonly valueChange = output<string>();
  readonly hint = input<string | null>(null);
  readonly required = input(false);
}
