import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  output,
  signal,
} from '@angular/core';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import {
  parseKilometres,
  TRAVEL_ARTICLES,
  TRAVEL_ROLES,
  type TravelDay,
  type TravelRole,
} from '../shared/travel-days';

export interface Travel {
  readonly role: TravelRole;
  /** Null while the kilometres cannot be read. */
  readonly kilometres: number | null;
}
export const NO_TRAVEL: Travel = { role: 'passenger', kilometres: null };

const roleKey = (role: TravelRole): MessageKey => `travelDays.role.${role}`;

export function kilometreLabel(i18n: I18n, value: number): string {
  return new Intl.NumberFormat(i18n.locale(), { maximumFractionDigits: 1 }).format(value);
}

/** The way of travelling and its kilometres in one line. */
export function describeTravel(i18n: I18n, value: Pick<TravelDay, 'role' | 'kilometres'>): string {
  return i18n.t('travelDays.value', {
    role: i18n.t(roleKey(value.role)),
    km: kilometreLabel(i18n, value.kilometres),
  });
}

/** How somebody travelled and the day's kilometres (BC35, ADR 0077), for the office and the site. */
@Component({
  selector: 'flie-travel-fields',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: ':host { display: contents; }',
  template: `
    <div class="field">
      <label class="field-label" for="travel-role">{{ i18n.t('travelDays.role') }}</label>
      <select
        id="travel-role"
        aria-describedby="travel-role-hint"
        (change)="pick($any($event.target).value)"
      >
        @for (option of roles; track option) {
          <option [value]="option" [selected]="option === role()">
            {{ i18n.t(roleKey(option)) }}
          </option>
        }
      </select>
      <span id="travel-role-hint" class="muted small">{{ hint() }}</span>
    </div>
    <div class="field">
      <label class="field-label" for="travel-km">{{ i18n.t('travelDays.km') }}</label>
      <input
        id="travel-km"
        type="text"
        inputmode="decimal"
        required
        autocomplete="off"
        aria-describedby="travel-km-hint"
        [value]="kilometres()"
        (input)="enter($any($event.target).value)"
      />
      <span id="travel-km-hint" class="muted small">{{ i18n.t('travelDays.kmHint') }}</span>
    </div>
  `,
})
export class TravelFields {
  protected readonly i18n = inject(I18n);
  readonly travelChange = output<Travel>();
  protected readonly roles = TRAVEL_ROLES;
  protected readonly roleKey = roleKey;
  protected readonly role = signal<TravelRole>(NO_TRAVEL.role);
  protected readonly kilometres = signal('');
  protected readonly hint = computed(() =>
    this.i18n.t(`travelDays.hint.${this.role()}`, { article: TRAVEL_ARTICLES[this.role()] }),
  );

  protected pick(role: TravelRole): void {
    this.role.set(role);
    this.changed();
  }
  protected enter(kilometres: string): void {
    this.kilometres.set(kilometres);
    this.changed();
  }

  private changed(): void {
    this.travelChange.emit({
      role: this.role(),
      kilometres: parseKilometres(this.kilometres()),
    });
  }
}
