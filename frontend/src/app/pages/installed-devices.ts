import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { InstalledDevicesSheet } from './installed-devices-sheet';
import {
  DEVICE_AMOUNTS,
  deviceGaps,
  deviceProblems,
  DEVICES,
  kilo,
  NO_DEVICE,
  NOTICE_ROUTES,
  noticeList,
  readKilo,
  type AmountField,
  type Device,
  type DeviceFields,
  type InstalledDevice,
  type NoticeRoute,
  type OrderDevicesPage,
} from './installer-notices-rules';

const REASONS: Readonly<Record<string, MessageKey>> = {
  'stale-version': 'installed.error.stale',
  'switched-off': 'installed.off',
  'too-many-records': 'installed.error.tooMany',
  future: 'installed.error.future',
  required: 'installed.error.sentOn',
};

type TextField = {
  [Key in keyof DeviceFields]: DeviceFields[Key] extends string | null ? Key : never;
}[keyof DeviceFields];
interface Line {
  readonly field: TextField;
  readonly label: MessageKey;
  readonly max: number;
  readonly type?: 'email' | 'tel';
}
const CUSTOMER: readonly Line[] = [
  { field: 'customerName', label: 'installed.customerName', max: 120 },
  { field: 'customerFirstName', label: 'installed.customerFirstName', max: 80 },
  { field: 'customerEmail', label: 'installed.customerEmail', max: 254, type: 'email' },
  { field: 'customerPhone', label: 'installed.customerPhone', max: 30, type: 'tel' },
  { field: 'customerVat', label: 'installed.customerVat', max: 20 },
];
const MACHINE: readonly Line[] = [
  { field: 'make', label: 'installed.make', max: 80 },
  { field: 'model', label: 'installed.model', max: 80 },
  { field: 'serial', label: 'installed.serial', max: 80 },
];

/** The typed amounts, kept as typed until they are saved. */
type Amounts = Readonly<Record<AmountField, string>>;
const amountsOf = (fields: DeviceFields): Amounts => ({
  inverterVa: kilo(fields.inverterVa),
  panelsWp: kilo(fields.panelsWp),
  capacityWh: kilo(fields.capacityWh),
  powerW: kilo(fields.powerW),
});

/**
 * The devices installed on a work order (BC56, ADR 0122), for administrators, while the company
 * chose to keep them. Every fact can follow later; each device says what its notice still misses.
 * The national register number is never asked. The customer's paper stands below.
 */
@Component({
  selector: 'flie-installed-devices',
  imports: [RouterLink, InstalledDevicesSheet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      border: 0;
      padding: 0;
      margin: 0;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        @if (page(); as p) {
          <p>
            <a [routerLink]="['/sites', p.workOrder.worksiteId]">{{ i18n.t('fire.back') }}</a>
            @if (p.enabled) {
              · <a routerLink="/installer-notices">{{ i18n.t('notices.title') }}</a>
            }
          </p>
        }
        <h1>{{ i18n.t('installed.title') }}</h1>
        @if (page(); as p) {
          <p class="muted">{{ p.workOrder.title }} · {{ p.workOrder.worksiteLabel }}</p>
        }
      </header>

      @if (message(); as m) {
        <p class="notice" [class.notice-error]="m.error" [attr.role]="m.error ? 'alert' : 'status'">
          {{ m.text }}
        </p>
      }

      @if (page(); as p) {
        @if (!p.enabled) {
          <p class="notice" role="note">
            {{ i18n.t('installed.off') }}
            <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
          </p>
        } @else {
          @if (p.workOrder.country === 'BE' && p.workOrder.region === null) {
            <p class="notice" role="note">{{ i18n.t('installed.noRegion') }}</p>
          }
          @if (rows().length > 0) {
            <section class="card" aria-labelledby="installed-list-heading">
              <h2 id="installed-list-heading">{{ i18n.t('installed.list') }}</h2>
              <ul class="rows">
                @for (row of rows(); track row.device.id) {
                  <li class="row" data-installed-device>
                    <div>
                      <strong>{{ i18n.t(deviceKey(row.device.device)) }}</strong>
                      @if (row.device.installedOn; as day) {
                        <span class="muted">
                          {{ i18n.t('installed.on', { date: i18n.formatLocalDate(day) }) }}</span
                        >
                      }
                      @if (row.device.changedAfterSent) {
                        <span class="badge" data-status="pending">{{
                          i18n.t('installed.changedAfterSent')
                        }}</span>
                      } @else if (row.device.sentOn; as sent) {
                        <span class="badge">{{
                          i18n.t('installed.sent', { date: i18n.formatLocalDate(sent) })
                        }}</span>
                      }
                      @if (row.gaps !== '') {
                        <p class="small">{{ i18n.t('installed.missing', { list: row.gaps }) }}</p>
                      }
                    </div>
                    <div class="row-actions">
                      <button type="button" class="btn btn-secondary" (click)="edit(row.device)">
                        {{ i18n.t('installed.edit') }}
                      </button>
                      @if (removing() === row.device.id) {
                        <button
                          type="button"
                          class="btn btn-danger"
                          [disabled]="busy()"
                          (click)="remove(row.device)"
                        >
                          {{ i18n.t('installed.removeSure') }}
                        </button>
                      } @else {
                        <button
                          type="button"
                          class="btn btn-secondary"
                          (click)="removing.set(row.device.id)"
                        >
                          {{ i18n.t('installed.remove') }}
                        </button>
                      }
                    </div>
                  </li>
                }
              </ul>
            </section>
          }

          <section class="card" aria-labelledby="installed-form-heading">
            <h2 id="installed-form-heading">
              {{ i18n.t(editing() === null ? 'installed.add' : 'installed.change') }}
            </h2>
            <form class="form" (submit)="save($event)">
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="installed-device">{{
                    i18n.t('installed.device')
                  }}</label>
                  <select
                    id="installed-device"
                    (change)="set({ device: $any($event.target).value })"
                  >
                    @for (each of devices; track each) {
                      <option [value]="each" [selected]="each === fields().device">
                        {{ i18n.t(deviceKey(each)) }}
                      </option>
                    }
                  </select>
                </div>
                <div class="field grow">
                  <label class="field-label" for="installed-installedOn">{{
                    i18n.t('installed.installedOn')
                  }}</label>
                  <input
                    id="installed-installedOn"
                    type="date"
                    [value]="fields().installedOn ?? ''"
                    (input)="setText('installedOn', $any($event.target).value)"
                  />
                </div>
              </div>
              @if (boilerNote(); as note) {
                <p class="notice" role="note">{{ i18n.t(note) }}</p>
              }
              @if (power()) {
                <fieldset class="field">
                  <legend class="field-label">{{ i18n.t('installed.placement') }}</legend>
                  @for (each of placements; track each) {
                    <label class="choice">
                      <input
                        type="radio"
                        name="installed-placement"
                        [value]="each"
                        [checked]="fields().placement === each"
                        (change)="set({ placement: each })"
                      />
                      {{ i18n.t(placementKey(each)) }}
                    </label>
                  }
                </fieldset>
              }
              @if (!boiler()) {
                <div class="field">
                  <label class="field-label" for="installed-ean">{{
                    i18n.t('installed.ean')
                  }}</label>
                  <input
                    id="installed-ean"
                    inputmode="numeric"
                    autocomplete="off"
                    maxlength="30"
                    aria-describedby="installed-ean-hint"
                    [attr.aria-invalid]="problems().includes('ean')"
                    [value]="fields().ean ?? ''"
                    (input)="setText('ean', $any($event.target).value)"
                  />
                  <span id="installed-ean-hint" class="small muted">{{
                    i18n.t('installed.eanHint', { count: eanDigits() })
                  }}</span>
                </div>
              }
              <div class="form-row">
                @if (!boiler()) {
                  <div class="field grow">
                    <label class="field-label" for="installed-inServiceOn">{{
                      i18n.t('installed.inServiceOn')
                    }}</label>
                    <input
                      id="installed-inServiceOn"
                      type="date"
                      [value]="fields().inServiceOn ?? ''"
                      (input)="setText('inServiceOn', $any($event.target).value)"
                    />
                  </div>
                }
                @for (field of amountFields(); track field) {
                  <div class="field grow">
                    <label class="field-label" [for]="'installed-' + field">{{
                      i18n.t(amountKey(field))
                    }}</label>
                    <input
                      [id]="'installed-' + field"
                      inputmode="decimal"
                      autocomplete="off"
                      maxlength="9"
                      [attr.aria-invalid]="badAmount(field)"
                      [value]="amounts()[field]"
                      (input)="setAmount(field, $any($event.target).value)"
                    />
                    @if (badAmount(field)) {
                      <span class="small notice-error">{{ i18n.t('installed.error.amount') }}</span>
                    }
                  </div>
                }
              </div>
              @if (!boiler()) {
                <fieldset class="field">
                  <legend class="field-label">{{ i18n.t('installed.customer') }}</legend>
                  <p class="small muted">{{ i18n.t('installed.customerHint') }}</p>
                  <div class="form-row">
                    @for (line of customer; track line.field) {
                      <div class="field grow">
                        <label class="field-label" [for]="'installed-' + line.field">{{
                          i18n.t(line.label)
                        }}</label>
                        <input
                          [id]="'installed-' + line.field"
                          [type]="line.type ?? 'text'"
                          autocomplete="off"
                          [maxLength]="line.max"
                          [value]="fields()[line.field] ?? ''"
                          (input)="setText(line.field, $any($event.target).value)"
                        />
                      </div>
                    }
                  </div>
                </fieldset>
              }
              @if (fluvius()) {
                <fieldset class="field">
                  <legend class="field-label">{{ i18n.t('installed.route') }}</legend>
                  @for (route of routes; track route) {
                    <label class="choice">
                      <input
                        type="radio"
                        name="installed-route"
                        [value]="route"
                        [checked]="fields().route === route"
                        (change)="set({ route: route })"
                      />
                      {{ i18n.t(routeKey(route)) }}
                    </label>
                  }
                </fieldset>
              }
              <details>
                <summary>{{ i18n.t('installed.more') }}</summary>
                <div class="form-row">
                  @for (line of machine; track line.field) {
                    <div class="field grow">
                      <label class="field-label" [for]="'installed-' + line.field">{{
                        i18n.t(line.label)
                      }}</label>
                      <input
                        [id]="'installed-' + line.field"
                        autocomplete="off"
                        [maxLength]="line.max"
                        [value]="fields()[line.field] ?? ''"
                        (input)="setText(line.field, $any($event.target).value)"
                      />
                    </div>
                  }
                </div>
                @if (!boiler()) {
                  <div class="form-row">
                    <div class="field grow">
                      <label class="field-label" for="installed-inspectedOn">{{
                        i18n.t('installed.inspectedOn')
                      }}</label>
                      <input
                        id="installed-inspectedOn"
                        type="date"
                        [max]="today()"
                        [value]="fields().inspectedOn ?? ''"
                        (input)="setText('inspectedOn', $any($event.target).value)"
                      />
                    </div>
                    <div class="field grow">
                      <label class="field-label" for="installed-inspectionReport">{{
                        i18n.t('installed.inspectionReport')
                      }}</label>
                      <input
                        id="installed-inspectionReport"
                        autocomplete="off"
                        maxlength="80"
                        [value]="fields().inspectionReport ?? ''"
                        (input)="setText('inspectionReport', $any($event.target).value)"
                      />
                    </div>
                    <div class="field grow">
                      <label class="field-label" for="installed-inspectorVat">{{
                        i18n.t('installed.inspectorVat')
                      }}</label>
                      <input
                        id="installed-inspectorVat"
                        autocomplete="off"
                        maxlength="20"
                        [value]="fields().inspectorVat ?? ''"
                        (input)="setText('inspectorVat', $any($event.target).value)"
                      />
                    </div>
                  </div>
                }
                @if (editing() !== null) {
                  <div class="form-row">
                    <div class="field grow">
                      <label class="field-label" for="installed-sentOn">{{
                        i18n.t('notices.sentOn')
                      }}</label>
                      <input
                        id="installed-sentOn"
                        type="date"
                        [max]="today()"
                        [value]="fields().sentOn ?? ''"
                        (input)="setText('sentOn', $any($event.target).value)"
                      />
                    </div>
                    <div class="field grow">
                      <label class="field-label" for="installed-sentReference">{{
                        i18n.t('notices.reference')
                      }}</label>
                      <input
                        id="installed-sentReference"
                        autocomplete="off"
                        maxlength="80"
                        [value]="fields().sentReference ?? ''"
                        (input)="setText('sentReference', $any($event.target).value)"
                      />
                    </div>
                  </div>
                }
              </details>
              @if (problems().length > 0) {
                <ul class="notice notice-error small">
                  @for (problem of problems(); track problem) {
                    <li>{{ i18n.t(problemKey(problem)) }}</li>
                  }
                </ul>
              }
              <div class="row-actions">
                <button
                  type="submit"
                  class="btn btn-primary"
                  [disabled]="busy() || problems().length > 0 || anyBadAmount()"
                >
                  {{ i18n.t('fire.save') }}
                </button>
                @if (editing() !== null) {
                  <button type="button" class="btn btn-secondary" (click)="fresh()">
                    {{ i18n.t('installed.cancel') }}
                  </button>
                }
              </div>
              <p class="small muted">{{ i18n.t('installed.noNational') }}</p>
            </form>
          </section>

          @if (p.devices.length > 0) {
            <section class="card" aria-labelledby="installed-sheet-heading">
              <h2 id="installed-sheet-heading">{{ i18n.t('installed.sheet.title') }}</h2>
              <p class="small muted">{{ i18n.t('installed.sheet.hint') }}</p>
              <flie-installed-devices-sheet [page]="p" />
            </section>
          }
        }
      }
    </div>
  `,
})
export default class InstalledDevicesPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);

  /** The work order, from the route. */
  readonly id = input.required<string>();

  protected readonly devices = DEVICES;
  protected readonly routes = NOTICE_ROUTES;
  protected readonly placements = ['new', 'extension'] as const;
  protected readonly customer = CUSTOMER;
  protected readonly machine = MACHINE;

  protected readonly page = signal<OrderDevicesPage | null>(null);
  protected readonly fields = signal<DeviceFields>(NO_DEVICE);
  protected readonly amounts = signal<Amounts>(amountsOf(NO_DEVICE));
  /** The saved device being changed; null while adding one. */
  protected readonly editing = signal<InstalledDevice | null>(null);
  /** Kept until the new device is saved, so a repeated request adds it once. */
  private newId = crypto.randomUUID();
  protected readonly removing = signal<string | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly today = computed(() =>
    new Intl.DateTimeFormat('en-CA', { timeZone: this.company.timeZone() }).format(new Date()),
  );

  protected readonly boiler = computed(() => this.fields().device === 'oil-boiler');
  /** Where the region limits oil boilers; it stops nothing. */
  protected readonly boilerNote = computed(() => {
    const order = this.page()?.workOrder;
    return this.boiler() && order?.country === 'BE' && order.region !== null
      ? (`installed.boiler.${order.region}` as const)
      : null;
  });
  protected readonly power = computed(
    () => this.fields().device === 'solar' || this.fields().device === 'battery',
  );
  protected readonly fluvius = computed(() => {
    const page = this.page();
    return page !== null && noticeList(this.fields().device, page.workOrder) === 'fluvius';
  });
  protected readonly amountFields = computed(() => DEVICE_AMOUNTS[this.fields().device]);
  protected readonly problems = computed(() => deviceProblems(this.relevant()));
  protected readonly anyBadAmount = computed(() =>
    this.amountFields().some((field) => this.badAmount(field)),
  );
  protected readonly eanDigits = computed(
    () => (this.fields().ean ?? '').replace(/\D/g, '').length,
  );
  protected readonly rows = computed(() => {
    const page = this.page();
    return (page?.devices ?? []).map((device) => ({
      device,
      gaps:
        page === null
          ? ''
          : deviceGaps({ ...page.workOrder, ...device })
              .map((key) => this.i18n.t(key))
              .join(', '),
    }));
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      this.page.set(await this.api.get<OrderDevicesPage>(this.path()));
      this.fresh();
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private path(): string {
    return `/work-orders/${this.id()}/installed-devices`;
  }

  /** An empty form; the connection and the customer are the same for the order's next device. */
  protected fresh(): void {
    const page = this.page();
    const last = page?.devices.filter((device) => device.device !== 'oil-boiler').at(-1);
    this.editing.set(null);
    this.newId = crypto.randomUUID();
    this.show({
      ...NO_DEVICE,
      installedOn: last?.installedOn ?? page?.workOrder.plannedOn ?? null,
      ean: last?.ean ?? null,
      customerName: last?.customerName ?? null,
      customerFirstName: last?.customerFirstName ?? null,
      customerEmail: last?.customerEmail ?? null,
      customerPhone: last?.customerPhone ?? null,
      customerVat: last?.customerVat ?? null,
    });
  }

  protected edit(device: InstalledDevice): void {
    this.message.set(null);
    this.editing.set(device);
    this.show(device);
    document.getElementById('installed-device')?.focus();
  }

  private show(fields: DeviceFields): void {
    this.fields.set(fields);
    this.amounts.set(amountsOf(fields));
  }

  protected set(patch: Partial<DeviceFields>): void {
    this.fields.update((fields) => ({ ...fields, ...patch }));
  }

  protected setText(field: TextField, value: string): void {
    this.set({ [field]: value === '' ? null : value });
  }

  protected setAmount(field: AmountField, value: string): void {
    this.amounts.update((amounts) => ({ ...amounts, [field]: value }));
  }

  protected badAmount(field: AmountField): boolean {
    const typed = this.amounts()[field];
    return typed.trim() !== '' && readKilo(typed) === null;
  }

  /** What is saved: only the facts this kind of device has, so nothing hidden is sent along. */
  private relevant(): DeviceFields {
    const all = this.fields();
    const amount = (field: AmountField): number | null =>
      this.amountFields().includes(field) ? readKilo(this.amounts()[field]) : null;
    const fields: DeviceFields = {
      device: all.device,
      placement: this.power() ? all.placement : null,
      ean: all.ean,
      installedOn: all.installedOn,
      inServiceOn: all.inServiceOn,
      inverterVa: amount('inverterVa'),
      panelsWp: amount('panelsWp'),
      capacityWh: amount('capacityWh'),
      powerW: amount('powerW'),
      make: all.make,
      model: all.model,
      serial: all.serial,
      inspectedOn: all.inspectedOn,
      inspectionReport: all.inspectionReport,
      inspectorVat: all.inspectorVat,
      customerName: all.customerName,
      customerFirstName: all.customerFirstName,
      customerEmail: all.customerEmail,
      customerPhone: all.customerPhone,
      customerVat: all.customerVat,
      route: this.fluvius() ? all.route : null,
      sentOn: all.sentOn,
      sentReference: all.sentReference,
    };
    // The quarterly list names the address only, so no customer is kept with an oil boiler.
    return this.boiler()
      ? {
          ...NO_DEVICE,
          device: 'oil-boiler',
          installedOn: all.installedOn,
          make: all.make,
          model: all.model,
          serial: all.serial,
          sentOn: all.sentOn,
          sentReference: all.sentReference,
        }
      : fields;
  }

  protected deviceKey(device: Device): MessageKey {
    return `installed.device.${device}`;
  }
  protected placementKey(placement: 'new' | 'extension'): MessageKey {
    return `installed.placement.${placement}`;
  }
  protected routeKey(route: NoticeRoute): MessageKey {
    return `installed.route.${route}`;
  }
  protected amountKey(field: AmountField): MessageKey {
    return `installed.${field}`;
  }
  protected problemKey(problem: ReturnType<typeof deviceProblems>[number]): MessageKey {
    return `installed.error.${problem}`;
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    if (this.problems().length > 0 || this.anyBadAmount()) return;
    this.message.set(null);
    this.busy.set(true);
    try {
      const editing = this.editing();
      if (editing === null)
        await this.api.send('POST', this.path(), { id: this.newId, ...this.relevant() });
      else
        await this.api.send('PUT', `/installed-devices/${editing.id}`, {
          ...this.relevant(),
          version: editing.version,
        });
      await this.load();
      this.message.set({ text: this.i18n.t('fire.saved'), error: false });
    } catch (error: unknown) {
      // Someone else saved first: show what they saved, so the next save starts from it.
      if (error instanceof ApiError && error.reason === 'stale-version') await this.load();
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  protected async remove(device: InstalledDevice): Promise<void> {
    this.message.set(null);
    this.busy.set(true);
    try {
      await this.api.send('DELETE', `/installed-devices/${device.id}`);
      this.removing.set(null);
      await this.load();
      this.message.set({ text: this.i18n.t('installed.removed'), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private fail(error: unknown): void {
    const key =
      error instanceof ApiError
        ? (REASONS[error.reason ?? ''] ?? error.messageKey())
        : 'error.generic';
    this.message.set({ text: this.i18n.t(key), error: true });
  }
}
