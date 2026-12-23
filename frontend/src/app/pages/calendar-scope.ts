import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import type { SiteRegion, Worksite } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import type { CalendarScope } from '../shared/calendar';

const REGIONS: readonly SiteRegion[] = ['flanders', 'brussels', 'wallonia'];

/** Where a day off applies: the whole company, the sites of a region, or one site (BC12). */
@Component({
  selector: 'flie-calendar-scope',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="field">
      <label class="field-label" [attr.for]="fieldId()">{{ i18n.t('calendar.scope') }}</label>
      <select
        [id]="fieldId()"
        [attr.aria-describedby]="fieldId() + '-hint'"
        (change)="scopeChange.emit($any($event.target).value)"
      >
        <option value="" [selected]="scope() === ''">{{ i18n.t('calendar.scope.company') }}</option>
        <optgroup [label]="i18n.t('calendar.scope.regions')">
          @for (region of regions; track region) {
            <option [value]="'region:' + region" [selected]="scope() === 'region:' + region">
              {{ i18n.t('calendar.scope.region', { region: i18n.t($any('region.' + region)) }) }}
            </option>
          }
        </optgroup>
        @if (sites().length > 0) {
          <optgroup [label]="i18n.t('calendar.scope.sites')">
            @for (site of sites(); track site.id) {
              <option [value]="'site:' + site.id" [selected]="scope() === 'site:' + site.id">
                {{ site.label }}
              </option>
            }
          </optgroup>
        }
      </select>
      <span [id]="fieldId() + '-hint'" class="muted small">{{ i18n.t('calendar.scopeHint') }}</span>
    </div>
  `,
})
export class CalendarScopeField {
  protected readonly i18n = inject(I18n);
  protected readonly regions = REGIONS;
  readonly fieldId = input.required<string>();
  readonly sites = input.required<readonly Worksite[]>();
  readonly scope = input.required<CalendarScope>();
  readonly scopeChange = output<CalendarScope>();
}
