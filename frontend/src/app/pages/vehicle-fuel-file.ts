import { ChangeDetectionStrategy, Component, computed, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { VehicleView } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { formatEuro } from '../shared/expense-receipts';
import { FormField } from '../shared/form-field';
import { readTable, type BankTable as CsvTable } from './bank-csv';
import { BANK_FILE_MAX_BYTES, decodeBankFile } from './bank-file-rules';
import { RegisterPage } from './register-page';
import { COST_KINDS, kindKey, type CostKind, type VehicleCost } from './vehicle-cost-rules';
import {
  alreadyRecorded,
  FUEL_FIELDS,
  fuelLines,
  proposeFuelColumns,
  readFuelRows,
  type FuelField,
  type FuelLine,
} from './vehicle-fuel-file-rules';

/**
 * The file of a fuel card, charging card or toll company as costs of vehicles (BC45, ADR 0215
 * amendment), for administrators. It is read on the device; only a total per vehicle and month
 * that the office chooses is stored.
 */
@Component({
  selector: 'flie-vehicle-fuel-file',
  imports: [FormField, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('fuelFile.title') }}</h1>
        <p class="muted">{{ i18n.t('fuelFile.hint') }}</p>
        <p>
          <a routerLink="/vehicle-costs">{{ i18n.t('vehicleCosts.title') }}</a>
        </p>
      </header>
      @if (enabled()) {
        <section class="card">
          <div class="field">
            <label class="field-label" for="fuel-file">{{ i18n.t('fuelFile.choose') }}</label>
            <input
              id="fuel-file"
              type="file"
              aria-describedby="fuel-file-hint"
              [disabled]="busy()"
              (change)="open($any($event.target))"
            />
            <span id="fuel-file-hint" class="muted small">{{ i18n.t('fuelFile.chooseHint') }}</span>
          </div>
          <p class="notice small" role="note">{{ i18n.t('fuelFile.private') }}</p>
        </section>
      }
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (table() !== null) {
        <section class="card" aria-labelledby="fuel-columns">
          <h2 id="fuel-columns">{{ i18n.t('fuelFile.columns') }}</h2>
          <p class="muted">{{ i18n.t('fuelFile.columnsHint') }}</p>
          <div class="form">
            @for (field of columnFields; track field) {
              <flie-form-field
                [name]="'fuel-' + field"
                kind="select"
                [label]="i18n.t(columnKey(field))"
                [hint]="columnHint(field)"
                [required]="field !== 'reading' && field !== 'currency'"
                [options]="options()"
                [value]="picked(field)"
                (valueChange)="pick(field, $event)"
              />
            }
            <flie-form-field
              name="fuel-kind"
              kind="select"
              [label]="i18n.t('vehicleCosts.kind')"
              [options]="kinds()"
              [value]="kind()"
              (valueChange)="kind.set($any($event))"
            />
            <flie-form-field
              name="fuel-note"
              [label]="i18n.t('vehicleCosts.note')"
              [hint]="i18n.t('vehicleCosts.noteHint')"
              [max]="100"
              [value]="note()"
              (valueChange)="note.set($event)"
            />
          </div>
          <div aria-live="polite">
            @if (problem(); as problem) {
              <p class="notice notice-error" data-problem>{{ problem }}</p>
            }
          </div>
        </section>
        @if (problem() === null) {
          @if (unknown().length > 0) {
            <section class="card" aria-labelledby="fuel-unknown">
              <h2 id="fuel-unknown">{{ i18n.t('fuelFile.unknown') }}</h2>
              <p class="muted">{{ i18n.t('fuelFile.unknownHint') }}</p>
              <div class="form">
                @for (one of unknown(); track one.value; let index = $index) {
                  <flie-form-field
                    [name]="'fuel-unknown-' + index"
                    kind="select"
                    [label]="one.label"
                    [options]="vehicleOptions()"
                    [value]="chosen()[one.value] ?? ''"
                    (valueChange)="assign(one.value, $event)"
                  />
                }
              </div>
            </section>
          }
          <section class="card" aria-labelledby="fuel-lines">
            <h2 id="fuel-lines">{{ i18n.t('fuelFile.lines') }}</h2>
            @if (skipped() > 0) {
              <p class="muted small">{{ i18n.t('fuelFile.skipped', { count: skipped() }) }}</p>
            }
            <ul class="rows">
              @for (row of rows(); track row.line.key) {
                <li class="row" [class.row-inactive]="row.same" data-fuel>
                  <div class="row-main">
                    @if (row.same) {
                      <span class="row-title">{{ row.title }}</span>
                    } @else {
                      <label class="choice">
                        <input
                          type="checkbox"
                          [checked]="row.on"
                          [disabled]="busy()"
                          (change)="toggle(row.line.key, $any($event.target).checked)"
                        />
                        <span class="row-title">{{ row.title }}</span>
                      </label>
                    }
                    <span class="row-meta">{{ row.details }}</span>
                    @if (row.said !== '') {
                      <span class="small">{{ row.said }}</span>
                    }
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('fuelFile.none') }}</li>
              }
            </ul>
            @if (rows().length > 0) {
              <p aria-live="polite">{{ total() }}</p>
              <button
                type="button"
                class="btn btn-primary"
                [disabled]="busy() || toSave().length === 0"
                (click)="saveAll()"
              >
                {{ i18n.t('fuelFile.save') }}
              </button>
            }
          </section>
        }
      }
    </div>
  `,
})
export default class VehicleFuelFile extends RegisterPage<VehicleCost> {
  protected readonly path = '/vehicle-costs';
  protected readonly columnFields = FUEL_FIELDS;
  private readonly vehicles = signal<readonly VehicleView[]>([]);
  protected readonly table = signal<CsvTable | null>(null);
  private readonly columns = linkedSignal(() => {
    const table = this.table();
    return table === null ? null : proposeFuelColumns(table);
  });
  protected readonly kind = signal<CostKind>('fuel');
  protected readonly note = signal('');
  /** The vehicle the office gave to a plate or card that Flie does not know. */
  protected readonly chosen = signal<Readonly<Record<string, string>>>({});
  /** What the office ticked or unticked, instead of what Flie proposes. */
  private readonly ticked = signal<Readonly<Record<string, boolean>>>({});
  /** The id each line is sent under: after a lost answer the same line is not added twice. */
  private readonly ids = new Map<string, string>();

  private readonly file = computed(() => {
    const [table, columns] = [this.table(), this.columns()];
    return table === null || columns === null ? null : readFuelRows(table, columns, this.today());
  });
  protected readonly problem = computed(() => {
    const file = this.file();
    if (file === null || !('problem' in file)) return null;
    return file.problem === 'damaged'
      ? this.i18n.t('fuelFile.damaged')
      : this.i18n.t(`fuelFile.problem.${file.problem}`, { value: file.value ?? '' });
  });
  protected readonly skipped = computed(() => {
    const file = this.file();
    return file === null || 'problem' in file ? 0 : file.skipped;
  });
  private readonly found = computed(() => {
    const file = this.file();
    return fuelLines(
      file === null || 'problem' in file ? [] : file.rows,
      this.vehicles(),
      this.chosen(),
    );
  });
  protected readonly unknown = computed(() =>
    this.found().unknown.map(({ value, count, cents }) => ({
      value,
      label: this.i18n.t('fuelFile.unknownLabel', {
        value: value || this.i18n.t('fuelFile.noValue'),
        count,
        amount: this.euro(cents),
      }),
    })),
  );
  protected readonly rows = computed(() =>
    this.found().lines.map((line) => {
      const { same, otherCents } = alreadyRecorded(line, this.kind(), this.records());
      const month = new Intl.DateTimeFormat(this.i18n.locale(), {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(`${line.costOn}T00:00:00Z`));
      return {
        line,
        same,
        on: !same && (this.ticked()[line.key] ?? otherCents === 0),
        title: this.i18n.t('fuelFile.line', { vehicle: this.name(line.vehicleId), month }),
        details: [
          this.i18n.t('fuelFile.details', {
            amount: this.euro(line.cents),
            count: line.count,
            day: this.date(line.costOn),
          }),
          ...(line.reading === null ? [] : [this.reading(line.vehicleId, line.reading)]),
        ].join(' · '),
        said: same
          ? this.i18n.t('fuelFile.recorded')
          : otherCents === 0
            ? ''
            : this.i18n.t('fuelFile.other', { amount: this.euro(otherCents) }),
      };
    }),
  );
  protected readonly toSave = computed(() =>
    this.rows()
      .filter(({ on }) => on)
      .map(({ line }) => line),
  );
  protected readonly total = computed(() =>
    this.i18n.t('fuelFile.total', {
      count: this.toSave().length,
      amount: this.euro(this.toSave().reduce((sum, { cents }) => sum + cents, 0)),
    }),
  );
  protected readonly options = computed(() => [
    { value: '', label: this.i18n.t('bankCsv.noColumn') },
    // Only the names: an example could be a driver.
    ...(this.table()?.header ?? []).map((name, column) => ({
      value: String(column),
      label: name || this.i18n.t('bankCsv.nameless', { number: column + 1 }),
    })),
  ]);
  protected readonly kinds = computed(() =>
    COST_KINDS.map((kind) => ({ value: kind, label: this.i18n.t(kindKey(kind)) })),
  );
  protected readonly vehicleOptions = computed(() => [
    { value: '', label: this.i18n.t('office.empty') },
    ...this.vehicles()
      .filter(({ state }) => state === 'active')
      .map(({ id }) => ({ value: id, label: this.name(id) })),
  ]);

  protected override async prepare(): Promise<void> {
    this.vehicles.set((await this.api.get<{ vehicles: VehicleView[] }>('/vehicles')).vehicles);
  }

  protected columnKey(field: FuelField): MessageKey {
    return `fuelFile.column.${field}`;
  }
  protected columnHint(field: FuelField): string {
    return field === 'amount' || field === 'reading' ? this.i18n.t(`fuelFile.${field}Hint`) : '';
  }
  protected picked(field: FuelField): string {
    return String(this.columns()?.[field] ?? '');
  }
  protected pick(field: FuelField, value: string): void {
    this.columns.update((columns) =>
      columns === null ? null : { ...columns, [field]: value === '' ? null : Number(value) },
    );
  }
  protected assign(value: string, vehicleId: string): void {
    this.chosen.update((all) => ({ ...all, [value]: vehicleId }));
  }
  protected toggle(key: string, on: boolean): void {
    this.ticked.update((all) => ({ ...all, [key]: on }));
  }

  private euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }
  private vehicle(id: string): VehicleView | undefined {
    return this.vehicles().find((one) => one.id === id);
  }
  private name(id: string): string {
    const vehicle = this.vehicle(id);
    if (vehicle === undefined) return '…';
    return vehicle.plate === null ? vehicle.label : `${vehicle.label} (${vehicle.plate})`;
  }
  private reading(vehicleId: string, value: number): string {
    const number = new Intl.NumberFormat(this.i18n.locale()).format(value);
    return `${number} ${this.vehicle(vehicleId)?.unit ?? ''}`.trim();
  }

  protected async open(input: HTMLInputElement): Promise<void> {
    const file = input.files?.[0];
    if (file === undefined) return;
    this.message.set(null);
    this.table.set(null);
    this.chosen.set({});
    this.ticked.set({});
    this.note.set('');
    try {
      const table =
        file.size > BANK_FILE_MAX_BYTES
          ? null
          : readTable(decodeBankFile(await file.arrayBuffer()));
      this.table.set(table);
      if (table === null)
        this.fail(file.size > BANK_FILE_MAX_BYTES ? 'fuelFile.tooLarge' : 'fuelFile.notTable');
    } catch {
      this.fail('fuelFile.notTable');
    } finally {
      // The same file can be chosen again.
      input.value = '';
    }
  }
  private fail(key: MessageKey): void {
    this.message.set({ text: this.i18n.t(key), error: true });
  }

  /** Sends the lines one by one; after a refusal those saved before it show as recorded. */
  protected saveAll(): Promise<void> {
    const lines = this.toSave();
    return this.run(async () => {
      try {
        for (const line of lines) await this.send(line);
      } catch (error: unknown) {
        await this.load();
        throw error;
      }
      this.ticked.set({});
      return 'fuelFile.saved';
    });
  }
  private async send({ vehicleId, costOn, cents, reading }: FuelLine): Promise<void> {
    const fields = {
      vehicleId,
      kind: this.kind(),
      entry: cents < 0 ? 'credit' : 'cost',
      costOn,
      amountCents: Math.abs(cents),
      reading,
      note: this.note().trim() || null,
    };
    const body = JSON.stringify(fields);
    const id = this.ids.get(body) ?? crypto.randomUUID();
    this.ids.set(body, id);
    await this.api.send('POST', this.path, { id, ...fields });
  }
}
