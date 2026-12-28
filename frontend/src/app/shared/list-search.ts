import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { I18n } from '../i18n/i18n.service';

/**
 * The search field above a list the page already holds. It keeps the typed text and says how many
 * rows match; the page filters its rows with `matchesSearch`. Nothing is sent or remembered.
 */
@Component({
  selector: 'flie-list-search',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible()) {
      <div class="field">
        <label class="field-label" [attr.for]="fieldId()">{{ i18n.t('listSearch.label') }}</label>
        <input
          type="search"
          autocomplete="off"
          [id]="fieldId()"
          [attr.aria-describedby]="fieldId() + '-hint'"
          [value]="query()"
          (input)="queryChange.emit($any($event.target).value)"
        />
        <span [id]="fieldId() + '-hint'" class="muted small">{{ hint() }}</span>
      </div>
      <p class="small muted" aria-live="polite">
        @if (query().trim() !== '') {
          {{ i18n.t('listSearch.found', { shown: shown(), total: total() }) }}
        }
      </p>
    }
  `,
})
export class ListSearch {
  protected readonly i18n = inject(I18n);
  readonly fieldId = input.required<string>();
  readonly hint = input.required<string>();
  readonly shown = input.required<number>();
  readonly total = input.required<number>();
  readonly query = input.required<string>();
  readonly queryChange = output<string>();
  /** One row needs no search, but a typed text always stays visible so it can be cleared. */
  protected readonly visible = computed(() => this.total() > 1 || this.query() !== '');
}
