import { ChangeDetectionStrategy, Component, computed, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { MessageKey } from '../i18n/messages';
import { formatEuro } from '../shared/expense-receipts';
import { dayOff } from './office-rules';
import {
  monthlyDays,
  openDays,
  PAY_LINES,
  type OpenDay,
  type PayDay,
  type PayKind,
  type PayLine,
  type PayLineOn,
} from './pay-day-rules';
import { RegisterForm, type FieldValues, type FormField } from './register-form';
import { RegisterPage, type Register } from './register-page';
import { WithheldSheet } from './withheld-sheet';

/** At most this many instalments in one go. */
const MOST_INSTALMENTS = 60;
/** Ticked days that stay in view. */
const TICKED_SHOWN = 24;

/**
 * The company's own pay days (BC105, ADR 0231), for administrators: which days Flie reminds of,
 * what is still open, a payment plan, and a sheet for amounts customers kept back. Flie works out no
 * amount, pays nothing and never says that the company is a debtor.
 */
@Component({
  selector: 'flie-pay-days',
  imports: [RouterLink, RegisterForm, WithheldSheet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('payDays.title') }}</h1>
        <p class="muted">{{ i18n.t('payDays.hint') }}</p>
        <p>
          <a routerLink="/office-year">{{ i18n.t('officeYear.title') }}</a>
        </p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (enabled()) {
        <section class="card" aria-labelledby="pay-open">
          <h2 id="pay-open">{{ i18n.t('payDays.open') }}</h2>
          <ul class="rows">
            @for (line of open(); track line.key) {
              <li class="row" data-pay-day>
                <div class="row-main">
                  <span class="row-title">
                    {{ line.name }}
                    @if (line.day.mark; as mark) {
                      <span class="badge" data-status="pending">{{
                        i18n.t(mark === 'late' ? 'companyDays.late' : 'companyDays.soon')
                      }}</span>
                    }
                  </span>
                  <span class="row-meta">{{ line.details }}</span>
                  @if (line.day.mark === 'late' && line.ask !== null) {
                    <span data-ask>{{ i18n.t(line.ask) }}</span>
                  }
                  @if (line.dayOff) {
                    <span class="small">{{ i18n.t('payDays.dayOff') }}</span>
                  }
                  @if (filling()?.key === line.key) {
                    <flie-register-form
                      prefix="pay"
                      [fields]="tickFields()"
                      [value]="tickValue()"
                      [busy]="busy()"
                      [cancellable]="true"
                      (saved)="fill(line.day, $event)"
                      (cancelled)="filling.set(null)"
                    />
                  }
                </div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('officeYear.tickOne', { name: line.name })"
                    (click)="filling.set({ key: line.key, day: line.day, tick: true })"
                  >
                    {{ i18n.t('officeYear.tick') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('payDays.amountOne', { name: line.name })"
                    (click)="filling.set({ key: line.key, day: line.day, tick: false })"
                  >
                    {{ i18n.t('payDays.amount') }}
                  </button>
                  @if (line.typed; as record) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.removeOne', { name: line.name })"
                      (click)="remove(record, line.name)"
                    >
                      {{ i18n.t('office.remove') }}
                    </button>
                  }
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('payDays.none') }}</li>
            }
          </ul>
        </section>
        <section class="card" aria-labelledby="pay-lines">
          <h2 id="pay-lines">{{ i18n.t('payDays.lines') }}</h2>
          <p class="muted">{{ i18n.t('payDays.linesHint') }}</p>
          <ul class="rows">
            @for (line of choices(); track line.line) {
              <li class="row" [attr.data-line]="line.line">
                <div class="row-main">
                  <span class="row-title">{{ line.name }}</span>
                  <span class="row-meta">{{ line.when }}</span>
                  @if (line.on; as on) {
                    <span class="small">{{
                      i18n.t('payDays.since', { date: date(on.firstOn) })
                    }}</span>
                  }
                </div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-pressed]="line.on !== null"
                    [attr.aria-label]="i18n.t('payDays.remindOf', { name: line.name })"
                    (click)="toggle(line.line, line.on)"
                  >
                    {{ i18n.t(line.on === null ? 'payDays.switchOn' : 'payDays.switchOff') }}
                  </button>
                </div>
              </li>
            }
          </ul>
          <p class="small muted">{{ i18n.t('payDays.source') }}</p>
        </section>
        <section class="card" aria-labelledby="pay-plan">
          <h2 id="pay-plan">{{ i18n.t('payDays.add') }}</h2>
          <p class="muted">{{ i18n.t('payDays.addHint') }}</p>
          <flie-register-form
            prefix="plan"
            [fields]="planFields()"
            [value]="planValue()"
            [busy]="busy()"
            (saved)="addPlan($event)"
          />
        </section>
        @if (ticked().length > 0) {
          <section class="card" aria-labelledby="pay-ticked">
            <h2 id="pay-ticked">{{ i18n.t('payDays.ticked') }}</h2>
            <ul class="rows">
              @for (line of ticked(); track line.record.id) {
                <li class="row" data-ticked>
                  <div class="row-main">
                    <span class="row-title">{{ line.name }}</span>
                    <span class="row-meta">{{ line.details }}</span>
                  </div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('officeYear.untickOne', { name: line.name })"
                      (click)="untick(line.record)"
                    >
                      {{ i18n.t('officeYear.untick') }}
                    </button>
                  </div>
                </li>
              }
            </ul>
          </section>
        }
        <section class="card" aria-labelledby="pay-withheld">
          <h2 id="pay-withheld">{{ i18n.t('withheld.title') }}</h2>
          <flie-withheld-sheet />
        </section>
      }
    </div>
  `,
})
export default class PayDays extends RegisterPage<PayDay> {
  protected readonly path = '/pay-days';
  private readonly lines = signal<readonly PayLineOn[]>([]);
  /** The day being filled in: with a tick, or only its amount. */
  protected readonly filling = linkedSignal<
    readonly PayDay[],
    { readonly key: string; readonly day: OpenDay; readonly tick: boolean } | null
  >({ source: this.records, computation: () => null });
  /** The instalments last sent and their ids: sending them again adds each once. */
  private plan: { body: string; ids: string[] } = { body: '', ids: [] };

  protected readonly choices = computed(() =>
    PAY_LINES.map((line) => ({
      line,
      name: this.kind(line),
      when: this.i18n.t(`payDays.when.${line}`),
      on: this.lines().find((one) => one.line === line) ?? null,
    })),
  );
  protected readonly open = computed(() =>
    openDays(this.lines(), this.records(), this.today()).map((day) => ({
      key: day.record?.id ?? `${day.kind} ${day.dueOn}`,
      day,
      name: this.name(day.kind, day.dueOn),
      details: this.details(day.record),
      ask: this.ask(day.kind),
      dayOff: dayOff(day.dueOn),
      // A day of a line comes back by itself, so only typed days can be removed.
      typed: day.kind === 'plan' || day.kind === 'other' ? day.record : null,
    })),
  );
  protected readonly ticked = computed(() =>
    this.records()
      .filter(({ outcome }) => outcome !== null)
      .slice(0, TICKED_SHOWN)
      .map((record) => ({
        record,
        name: this.name(record.kind, record.dueOn),
        details: [
          this.i18n.t(record.outcome === 'done' ? 'officeYear.done' : 'officeYear.not-needed'),
          ...(record.doneOn === null ? [] : [this.date(record.doneOn)]),
          this.details(record),
        ].join(' · '),
      })),
  );
  private readonly amountFields: readonly FormField[] = [
    { name: 'amountCents', label: 'payDays.cents', hint: 'payDays.centsHint', type: 'euro' },
    { name: 'note', label: 'payDays.note', hint: 'premises.noNames', type: 'text', max: 100 },
  ];
  protected readonly tickFields = computed((): FormField[] => [
    ...(this.filling()?.tick === true
      ? ([
          {
            name: 'outcome',
            label: 'officeYear.outcome',
            type: 'select',
            required: true,
            options: [
              { value: 'done', label: this.i18n.t('officeYear.done') },
              { value: 'not-needed', label: this.i18n.t('officeYear.not-needed') },
            ],
          },
          {
            name: 'doneOn',
            label: 'officeYear.doneOn',
            type: 'date',
            max: this.today(),
            required: true,
          },
        ] as const)
      : []),
    ...this.amountFields,
  ]);
  protected readonly tickValue = computed((): FieldValues => {
    const record = this.filling()?.day.record ?? null;
    return {
      doneOn: this.today(),
      amountCents: record?.amountCents ?? null,
      note: record?.note ?? null,
    };
  });
  protected readonly planFields = computed((): FormField[] => [
    {
      name: 'kind',
      label: 'payDays.kind',
      type: 'select',
      required: true,
      options: (['plan', 'other'] as const).map((kind) => ({
        value: kind,
        label: this.kind(kind),
      })),
    },
    { name: 'dueOn', label: 'payDays.firstDay', type: 'date', required: true },
    {
      name: 'count',
      label: 'payDays.count',
      hint: 'payDays.countHint',
      type: 'number',
      min: 1,
      max: MOST_INSTALMENTS,
      required: true,
    },
    ...this.amountFields,
  ]);
  protected readonly planValue = computed((): FieldValues => {
    this.records(); // A new object after each save empties the form.
    return { count: 1 };
  });

  private kind(kind: PayKind): string {
    return this.i18n.t(`payDays.kind.${kind}`);
  }
  private name(kind: PayKind, dueOn: string): string {
    return `${this.kind(kind)}, ${this.date(dueOn)}`;
  }
  private details(record: PayDay | null): string {
    const cents = record?.amountCents ?? null;
    return [
      cents === null ? this.i18n.t('payDays.noAmount') : formatEuro(cents, this.i18n.locale()),
      ...(record?.note ? [record.note] : []),
    ].join(' · ');
  }
  /** Whom to ask about a late day; nothing for a day the office named itself. */
  private ask(kind: PayKind): MessageKey | null {
    if (kind === 'other') return null;
    if (kind === 'advance' || kind === 'balance') return 'payDays.ask.rsz';
    return kind === 'stamps' || kind === 'plan' ? `payDays.ask.${kind}` : 'payDays.ask.vat';
  }

  protected override async load(): Promise<void> {
    const [lines] = await Promise.all([
      this.api.get<Register<PayLineOn>>('/pay-lines'),
      super.load(),
    ]);
    this.lines.set(lines.records);
  }
  protected toggle(line: PayLine, on: PayLineOn | null): Promise<void> {
    return this.run(async () => {
      if (on === null) await this.store('/pay-lines', null, { line, firstOn: this.today() });
      else await this.api.send('DELETE', `/pay-lines/${on.id}`);
      return on === null ? 'payDays.isOn' : 'payDays.isOff';
    });
  }
  protected fill({ kind, dueOn, record }: OpenDay, fields: FieldValues): Promise<void> {
    return this.run(async () => {
      await this.store(this.path, record, { outcome: null, doneOn: null, ...fields, kind, dueOn });
      return 'office.saved';
    });
  }
  protected untick({ id, version, kind, dueOn, amountCents, note }: PayDay): Promise<void> {
    return this.run(async () => {
      await this.store(
        this.path,
        { id, version },
        { kind, dueOn, amountCents, note, outcome: null, doneOn: null },
      );
      return 'office.saved';
    });
  }
  protected addPlan({ count, ...fields }: FieldValues): Promise<void> {
    return this.run(async () => {
      const number = Number(count);
      if (number < 1 || number > MOST_INSTALMENTS) return 'payDays.countWrong';
      const body = JSON.stringify([count, fields]);
      if (this.plan.body !== body)
        this.plan = { body, ids: Array.from({ length: number }, () => crypto.randomUUID()) };
      const days = monthlyDays(String(fields['dueOn']), number);
      for (const [index, dueOn] of days.entries())
        await this.api.send('POST', this.path, {
          id: this.plan.ids[index],
          outcome: null,
          doneOn: null,
          ...fields,
          dueOn,
        });
      this.plan = { body: '', ids: [] };
      return 'office.saved';
    });
  }
}
