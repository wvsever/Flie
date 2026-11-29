import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import { I18n } from '../i18n/i18n.service';

let nextId = 0;

/** "End" button that reveals a date field, so ending something is explicit and dated. */
@Component({
  selector: 'flie-end-date',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open()) {
      <div class="end-date">
        <label class="field-label" [for]="id">{{ label() }}</label>
        <div class="form-row">
          <input
            [id]="id"
            type="date"
            [min]="min()"
            [value]="value()"
            (input)="value.set($any($event.target).value)"
          />
          <button
            type="button"
            class="btn btn-danger"
            [disabled]="disabled() || value() === ''"
            (click)="confirm()"
          >
            {{ i18n.t('common.end') }}
          </button>
          <button type="button" class="btn btn-secondary" (click)="open.set(false)">
            {{ i18n.t('common.cancel') }}
          </button>
        </div>
      </div>
    } @else {
      <button
        type="button"
        class="btn btn-secondary"
        [disabled]="disabled()"
        (click)="start()"
        [attr.aria-label]="label()"
      >
        {{ buttonText() || i18n.t('common.end') }}
      </button>
    }
  `,
})
export class EndDate {
  protected readonly i18n = inject(I18n);
  readonly label = input.required<string>();
  /** Visible text of the collapsed button; defaults to "End". */
  readonly buttonText = input('');
  readonly min = input<string>('');
  readonly defaultDate = input<string>('');
  readonly disabled = input(false);
  readonly endConfirmed = output<string>();

  protected readonly id = `end-date-${String(nextId++)}`;
  protected readonly open = signal(false);
  protected readonly value = signal('');

  protected start(): void {
    this.value.set(this.defaultDate());
    this.open.set(true);
  }

  protected confirm(): void {
    this.endConfirmed.emit(this.value());
    this.open.set(false);
  }
}
