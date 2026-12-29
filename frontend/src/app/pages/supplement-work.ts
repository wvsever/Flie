import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { hoursLabel } from '../shared/absences';
import {
  parseTime,
  supplementArticle,
  supplementOf,
  supplementPercent,
  type SupplementHours,
} from '../shared/pay-records';
import { SUPPLEMENTS, type SupplementGroup } from './sector-allowances-data';

const GROUP_TITLES: Readonly<Record<SupplementGroup, MessageKey>> = {
  hours: 'allowances.hours',
  danger: 'allowances.danger',
  unhealthy: 'allowances.unhealthy',
  heavy: 'allowances.heavy',
};
const GROUPS = Object.keys(GROUP_TITLES) as readonly SupplementGroup[];

export interface Work {
  /** Empty while no kind of work is chosen. */
  readonly supplement: string;
  readonly caseNo: number;
  /** Null while the time cannot be read. */
  readonly minutes: number | null;
}
export const NO_WORK: Work = { supplement: '', caseNo: 0, minutes: null };

export function percentLabel(i18n: I18n, percent: number): string {
  const number = new Intl.NumberFormat(i18n.locale(), { maximumFractionDigits: 1 });
  return `+${number.format(percent)}%`;
}

/** The time, the work and its percentage in one line. */
export function describeWork(
  i18n: I18n,
  value: Pick<SupplementHours, 'supplement' | 'caseNo' | 'minutes'>,
): string {
  return i18n.t('payRecords.value', {
    time: hoursLabel(value.minutes),
    work: supplementOf(value.supplement)?.text[i18n.language()] ?? value.supplement,
    percent: percentLabel(i18n, supplementPercent(value)),
  });
}

/** The kind of work with a sector supplement, which case of its text, and the time (ADR 0118). */
@Component({
  selector: 'flie-supplement-work',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The fields take part in the spacing of the form around them.
  styles: ':host { display: contents; }',
  template: `
    <div class="field">
      <label class="field-label" for="supplement-kind">{{ i18n.t('payRecords.kind') }}</label>
      <select
        id="supplement-kind"
        required
        aria-describedby="supplement-kind-hint"
        (change)="choose($any($event.target).value)"
      >
        <option value="" [selected]="kind() === ''">
          {{ i18n.t('payRecords.kindChoose') }}
        </option>
        @for (group of kinds(); track group.group) {
          <optgroup [label]="i18n.t(group.title)">
            @for (one of group.rows; track one.id) {
              <option [value]="one.id" [selected]="one.id === kind()">
                {{ one.text[i18n.language()] }}
              </option>
            }
          </optgroup>
        }
      </select>
      <!-- The whole text: a phone cuts a long choice off. -->
      <span id="supplement-kind-hint" class="muted small">{{ hint() }}</span>
    </div>
    @if (percents().length > 1) {
      <div class="field">
        <label class="field-label" for="supplement-case">{{ i18n.t('payRecords.case') }}</label>
        <select
          id="supplement-case"
          aria-describedby="supplement-case-hint"
          (change)="pickCase(+$any($event.target).value)"
        >
          @for (percent of percents(); track $index) {
            <option [value]="$index" [selected]="$index === caseNo()">
              {{ percentLabel(percent) }}
            </option>
          }
        </select>
        <span id="supplement-case-hint" class="muted small">{{
          i18n.t('payRecords.caseHint')
        }}</span>
      </div>
    }
    <div class="field">
      <label class="field-label" for="supplement-time">{{ i18n.t('payRecords.time') }}</label>
      <input
        id="supplement-time"
        type="text"
        required
        autocomplete="off"
        aria-describedby="supplement-time-hint"
        [value]="time()"
        (input)="enter($any($event.target).value)"
      />
      <span id="supplement-time-hint" class="muted small">{{ i18n.t('payRecords.timeHint') }}</span>
    </div>
  `,
})
export class SupplementWork {
  protected readonly i18n = inject(I18n);
  /** The kinds the company records: shifts and special work are two choices. */
  readonly specialWork = input.required<boolean>();
  readonly shiftHours = input.required<boolean>();
  readonly workChange = output<Work>();
  protected readonly kind = signal('');
  protected readonly caseNo = signal(0);
  protected readonly time = signal('');
  protected readonly kinds = computed(() =>
    GROUPS.filter((group) => (group === 'hours' ? this.shiftHours() : this.specialWork())).map(
      (group) => ({
        group,
        title: GROUP_TITLES[group],
        rows: SUPPLEMENTS.filter((one) => one.group === group),
      }),
    ),
  );
  protected readonly percents = computed(() => supplementOf(this.kind())?.percents ?? []);
  protected readonly hint = computed(() => {
    const one = supplementOf(this.kind());
    if (one === null) return this.i18n.t('payRecords.kindHint');
    return this.i18n.t('payRecords.kindWhole', {
      work: one.text[this.i18n.language()],
      article: supplementArticle(one),
      percent: one.percents.map((percent) => this.percentLabel(percent)).join(' / '),
    });
  });

  protected percentLabel(percent: number): string {
    return percentLabel(this.i18n, percent);
  }
  protected choose(kind: string): void {
    this.kind.set(kind);
    this.pickCase(0);
  }
  protected pickCase(caseNo: number): void {
    this.caseNo.set(caseNo);
    this.changed();
  }
  protected enter(time: string): void {
    this.time.set(time);
    this.changed();
  }

  private changed(): void {
    this.workChange.emit({
      supplement: this.kind(),
      caseNo: this.caseNo(),
      minutes: parseTime(this.time()),
    });
  }
}
