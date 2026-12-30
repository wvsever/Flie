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
import {
  currentChecks,
  dayMark,
  suggestedNext,
  type CheckKind,
  type DayMark,
  type Premise,
  type PremiseCheck,
} from './premise-rules';
import { RegisterForm, type FieldValues, type FormField } from './register-form';

/** The days that come back at one of the company's own buildings (BC100, BC120): list and form. */
@Component({
  selector: 'flie-premise-checks',
  imports: [RegisterForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="rows">
      @for (line of lines(); track line.check.id) {
        <li class="row" data-check>
          <div class="row-main">
            <span class="row-title">
              {{ line.name }}
              @if (line.mark; as mark) {
                <span class="badge" data-status="pending">{{ i18n.t(mark) }}</span>
              }
            </span>
            <span class="row-meta">{{ line.details }}</span>
          </div>
          <div class="row-actions">
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="busy()"
              [attr.aria-label]="i18n.t('office.changeOne', { name: line.name })"
              (click)="open.set(line.check)"
            >
              {{ i18n.t('office.change') }}
            </button>
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="busy()"
              [attr.aria-label]="i18n.t('office.removeOne', { name: line.name })"
              (click)="removed.emit({ check: line.check, name: line.name })"
            >
              {{ i18n.t('office.remove') }}
            </button>
          </div>
        </li>
      } @empty {
        <li class="muted">{{ i18n.t('premises.noDays') }}</li>
      }
    </ul>
    @if (open(); as check) {
      <flie-register-form
        [prefix]="prefix()"
        [fields]="fields()"
        [value]="value()"
        [busy]="busy()"
        [cancellable]="true"
        (saved)="save($event)"
        (cancelled)="open.set(null)"
      />
    } @else {
      <button
        type="button"
        class="btn btn-secondary"
        [disabled]="busy()"
        [attr.aria-label]="i18n.t('premises.addDayTo', { name: premise().name })"
        (click)="open.set('new')"
      >
        {{ i18n.t('premises.addDay') }}
      </button>
    }
  `,
})
export class PremiseChecks {
  protected readonly i18n = inject(I18n);
  readonly premise = input.required<Premise>();
  readonly kinds = input.required<readonly CheckKind[]>();
  /** Every check in the register, latest done first. */
  readonly checks = input.required<readonly PremiseCheck[]>();
  readonly today = input.required<string>();
  readonly busy = input(false);
  readonly saved = output<{ check: PremiseCheck | null; fields: FieldValues }>();
  readonly removed = output<{ check: PremiseCheck; name: string }>();

  protected readonly prefix = computed(() => `check-${this.premise().id}`);
  private readonly own = computed(() =>
    this.checks().filter(
      ({ premiseId, kind }) => premiseId === this.premise().id && this.kinds().includes(kind),
    ),
  );
  /** The form closes when the register was read again. */
  protected readonly open = linkedSignal<readonly PremiseCheck[], PremiseCheck | 'new' | null>({
    source: this.checks,
    computation: () => null,
  });
  protected readonly value = computed((): FieldValues => {
    const open = this.open();
    return open === null || open === 'new' ? {} : (open as unknown as FieldValues);
  });
  protected readonly fields = computed((): FormField[] => [
    {
      name: 'kind',
      label: 'premises.day.kind',
      type: 'select',
      required: true,
      options: this.kinds().map((kind) => ({ value: kind, label: this.kind(kind) })),
    },
    {
      name: 'name',
      label: 'premises.day.name',
      hint: 'premises.day.nameHint',
      type: 'text',
      max: 80,
    },
    { name: 'lastOn', label: 'premises.day.lastOn', type: 'date', max: this.today() },
    {
      name: 'nextOn',
      label: 'premises.day.nextOn',
      hint: this.kinds().includes('extinguishers')
        ? 'premises.day.nextFire'
        : this.premise().region === 'wallonia'
          ? 'premises.day.nextWallonia'
          : this.premise().region === 'flanders'
            ? 'premises.day.nextFlanders'
            : 'premises.day.nextHint',
      type: 'date',
    },
    {
      name: 'note',
      label: 'premises.day.note',
      hint: 'premises.noNames',
      type: 'text',
      max: 200,
    },
  ]);
  protected readonly lines = computed(() => {
    const current = new Set(currentChecks(this.own()));
    return this.own().map((check) => ({
      check,
      name: [this.kind(check.kind), check.name].filter((part) => part !== null).join(': '),
      mark: this.mark(
        current.has(check) && this.premise().closedOn === null
          ? dayMark(check.nextOn, this.today())
          : null,
      ),
      details: [
        ...(check.lastOn === null
          ? []
          : [this.i18n.t('premises.day.last', { date: this.date(check.lastOn) })]),
        ...(check.nextOn === null
          ? []
          : [this.i18n.t('premises.day.by', { date: this.date(check.nextOn) })]),
        ...(check.note === null ? [] : [check.note]),
        ...(current.has(check) ? [] : [this.i18n.t('premises.day.earlier')]),
      ].join(' · '),
    }));
  });

  private kind(kind: CheckKind): string {
    return this.i18n.t(`premises.kind.${kind}`);
  }
  private date(day: string): string {
    return this.i18n.formatLocalDate(day);
  }
  private mark(mark: DayMark): MessageKey | null {
    return mark === null ? null : `companyDays.${mark}`;
  }
  protected save(fields: FieldValues): void {
    const open = this.open();
    const { id: premiseId, region } = this.premise();
    this.saved.emit({
      check: open === 'new' ? null : open,
      fields: {
        ...fields,
        premiseId,
        nextOn:
          fields['nextOn'] ??
          suggestedNext(fields['kind'] as CheckKind, region, fields['lastOn'] as string | null),
      },
    });
  }
}
