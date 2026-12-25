import type { MessageKey } from '../i18n/messages';
import { enterpriseNumberLooksValid } from '../shared/enterprise-number';
import { csvField } from '../shared/trip-csv';

/**
 * Notices about installed solar panels, batteries, heat pumps, charging points and oil boilers
 * (BC56, ADR 0122). Everything here is advice on facts the office recorded: which list a device
 * belongs on, what that list still misses, and the file for Fluvius. No date is called late,
 * because the texts read name no filing day.
 */
export const DEVICES = ['solar', 'battery', 'heat-pump', 'charging-point', 'oil-boiler'] as const;
export type Device = (typeof DEVICES)[number];
export type NoticeRoute = 'own-list' | 'in-customer-name' | 'customer-declares';
export const NOTICE_ROUTES: readonly NoticeRoute[] = [
  'own-list',
  'in-customer-name',
  'customer-declares',
];
export type Region = 'flanders' | 'brussels' | 'wallonia';

export interface DeviceFields {
  readonly device: Device;
  readonly placement: 'new' | 'extension' | null;
  /** Always text: as a number an EAN code loses its last digits. */
  readonly ean: string | null;
  readonly installedOn: string | null;
  readonly inServiceOn: string | null;
  readonly inverterVa: number | null;
  readonly panelsWp: number | null;
  readonly capacityWh: number | null;
  readonly powerW: number | null;
  readonly make: string | null;
  readonly model: string | null;
  readonly serial: string | null;
  readonly inspectedOn: string | null;
  readonly inspectionReport: string | null;
  readonly inspectorVat: string | null;
  readonly customerName: string | null;
  readonly customerFirstName: string | null;
  readonly customerEmail: string | null;
  readonly customerPhone: string | null;
  readonly customerVat: string | null;
  readonly route: NoticeRoute | null;
  readonly sentOn: string | null;
  readonly sentReference: string | null;
}

export interface InstalledDevice extends DeviceFields {
  readonly id: string;
  readonly workOrderId: string;
  readonly changedAfterSent: boolean;
  readonly version: number;
  readonly updatedByName: string;
  readonly updatedAt: string;
}

export interface DevicePlace {
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly address: string;
  readonly region: Region | null;
  readonly country: string;
}

export type NoticeDevice = InstalledDevice & DevicePlace;

export interface OrderDevicesPage {
  readonly enabled: boolean;
  readonly workOrder: DevicePlace & {
    readonly id: string;
    readonly plannedOn: string;
    readonly state: string;
  };
  readonly devices: readonly InstalledDevice[];
}

export interface InstallerNotices {
  readonly enabled: boolean;
  readonly years: number;
  readonly devices: readonly NoticeDevice[];
}

export const NO_DEVICE: DeviceFields = {
  device: 'solar',
  placement: null,
  ean: null,
  installedOn: null,
  inServiceOn: null,
  inverterVa: null,
  panelsWp: null,
  capacityWh: null,
  powerW: null,
  make: null,
  model: null,
  serial: null,
  inspectedOn: null,
  inspectionReport: null,
  inspectorVat: null,
  customerName: null,
  customerFirstName: null,
  customerEmail: null,
  customerPhone: null,
  customerVat: null,
  route: null,
  sentOn: null,
  sentReference: null,
};

export type AmountField = 'inverterVa' | 'panelsWp' | 'capacityWh' | 'powerW';
/** The amounts that describe each kind of device; the others stay empty. */
export const DEVICE_AMOUNTS: Readonly<Record<Device, readonly AmountField[]>> = {
  solar: ['inverterVa', 'panelsWp'],
  battery: ['inverterVa', 'capacityWh'],
  'heat-pump': ['powerW'],
  'charging-point': ['powerW'],
  'oil-boiler': [],
};

/** Typed in kVA, kWp, kWh or kW with a comma or point, as whole VA, Wp, Wh or W; null if unreadable. */
export function readKilo(typed: string): number | null {
  const match = /^(\d{1,5})(?:[.,](\d{1,3}))?$/.exec(typed.trim());
  if (match === null) return null;
  const units = Number(match[1]) * 1000 + Number((match[2] ?? '').padEnd(3, '0'));
  return units > 0 ? units : null;
}

/** 4600 → "4,6", with the comma Belgian offices use. */
export function kilo(units: number | null): string {
  if (units === null) return '';
  const rest = String(units % 1000)
    .padStart(3, '0')
    .replace(/0+$/, '');
  return `${String(Math.floor(units / 1000))}${rest === '' ? '' : `,${rest}`}`;
}

/**
 * Where a device is notified: Fluvius's month and VEKA's quarter in Flanders, one notice per job to
 * Sibelga in Brussels (Brugel's regulation, art. 2.5, names the installer), and in Wallonia the
 * customer's own declaration to the network operator, which the office only follows up (CWaPE's
 * regulation, art. I.15 § 1). Null when the texts read name none.
 */
export type NoticeList = 'fluvius' | 'veka' | 'sibelga' | 'wallonia';
export function noticeList(
  device: Device,
  place: Pick<DevicePlace, 'region' | 'country'>,
): NoticeList | null {
  if (place.country !== 'BE' || place.region === null) return null;
  if (place.region !== 'flanders') {
    if (device === 'oil-boiler') return null;
    return place.region === 'brussels' ? 'sibelga' : 'wallonia';
  }
  if (device === 'solar' || device === 'battery') return 'fluvius';
  return device === 'oil-boiler' ? 'veka' : null;
}

/** "2026-Q4" for VEKA's quarterly list, "2026-11" for the others. */
export function noticePeriod(list: NoticeList, day: string): string {
  const month = day.slice(0, 7);
  return list !== 'veka'
    ? month
    : `${day.slice(0, 4)}-Q${String(Math.ceil(Number(day.slice(5, 7)) / 3))}`;
}

/** What the list asks and nobody recorded yet, in the order of the form. */
export function deviceGaps(device: NoticeDevice): MessageKey[] {
  const list = noticeList(device.device, device);
  if (list === null) return [];
  const gaps: MessageKey[] = [];
  // Brussels asks its notice before the placing, so no day is waited for there.
  const dated = list !== 'sibelga';
  if (dated && device.installedOn === null) gaps.push('installed.gap.installedOn');
  if (device.address.trim() === '') gaps.push('installed.gap.address');
  if (list === 'veka') return gaps;
  if (device.ean === null) gaps.push('installed.gap.ean');
  else if (device.ean.length !== 18) gaps.push('installed.gap.eanLength');
  if (list === 'fluvius' && device.placement === null) gaps.push('installed.gap.placement');
  if (dated && device.inServiceOn === null) gaps.push('installed.gap.inServiceOn');
  if (DEVICE_AMOUNTS[device.device].includes('powerW') && device.powerW === null)
    gaps.push('installed.gap.power');
  if (DEVICE_AMOUNTS[device.device].includes('inverterVa') && device.inverterVa === null)
    gaps.push('installed.gap.inverter');
  if (device.device === 'solar' && device.panelsWp === null) gaps.push('installed.gap.panels');
  if (device.device === 'battery' && device.capacityWh === null)
    gaps.push('installed.gap.capacity');
  if (device.customerName === null && device.customerVat === null)
    gaps.push('installed.gap.customer');
  if (device.customerEmail === null && device.customerPhone === null)
    gaps.push('installed.gap.contact');
  return gaps;
}

/**
 * Whether the Overview names a list: a month or quarter that is over, and in Brussels at once, also
 * without a day, because each job is told by itself and before the placing. Never Wallonia, where the customer declares.
 */
export const isDue = (group: NoticeGroup): boolean =>
  group.open > 0 && (group.list === 'sibelga' || (group.list !== 'wallonia' && group.ended));

/** Whether a list can be copied and marked: all but those that wait for a day of installation. */
export const isReady = (group: NoticeGroup): boolean =>
  group.period !== null || group.list === 'sibelga';

export const isOpen = (device: InstalledDevice): boolean =>
  device.sentOn === null || device.changedAfterSent;

export interface NoticeGroup {
  readonly key: string;
  readonly list: NoticeList;
  /** Null for devices without a day: they are on no list yet. */
  readonly period: string | null;
  /** Whether the month or quarter is over, so its list can be complete. */
  readonly ended: boolean;
  readonly devices: readonly NoticeDevice[];
  readonly open: number;
}

/** The lists, newest first, with the devices that have no day yet in front. */
export function noticeGroups(devices: readonly NoticeDevice[], today: string): NoticeGroup[] {
  const groups = new Map<string, { list: NoticeList; period: string | null; of: NoticeDevice[] }>();
  for (const device of devices) {
    const list = noticeList(device.device, device);
    if (list === null) continue;
    const period = device.installedOn === null ? null : noticePeriod(list, device.installedOn);
    const key = `${list}-${period ?? 'none'}`;
    const group = groups.get(key) ?? { list, period, of: [] };
    group.of.push(device);
    groups.set(key, group);
  }
  // Compared by the period's first month, so a quarter sorts among the months.
  const start = (period: string | null): string =>
    period === null
      ? '9999'
      : period.replace(/Q(\d)/, (_, quarter: string) =>
          String(Number(quarter) * 3 - 2).padStart(2, '0'),
        );
  return [...groups]
    .map(([key, { list, period, of }]) => ({
      key,
      list,
      period,
      ended: period !== null && period < noticePeriod(list, today),
      devices: of.sort(
        (a, b) =>
          (a.installedOn ?? '').localeCompare(b.installedOn ?? '') ||
          a.worksiteLabel.localeCompare(b.worksiteLabel),
      ),
      open: of.filter(isOpen).length,
    }))
    .sort((a, b) => start(b.period).localeCompare(start(a.period)) || a.list.localeCompare(b.list));
}

/** Solar panels of a list that go in Fluvius's file: not those already declared in full by name. */
export const csvDevices = (devices: readonly NoticeDevice[]): NoticeDevice[] =>
  devices.filter(
    (device) => device.device === 'solar' && device.route !== 'in-customer-name' && isOpen(device),
  );

/**
 * The fourteen columns Fluvius describes for its bulk file, in its order. It publishes no exact
 * header names, date form or separator, so these headers are Flie's and the page says to compare
 * with Fluvius's own example first.
 */
export const FLUVIUS_COLUMNS = [
  'EAN-code',
  'Type installatie',
  'Rijksregisternummer',
  'Btw-nummer',
  'Naam',
  'Voornaam',
  'E-mailadres',
  'Telefoonnummer',
  'Datum indienststelling',
  'Datum keuring',
  'Btw-nummer keuringsorganisme',
  'Verslagnummer keuring',
  'Vermogen omvormer (kVA)',
  'Vermogen zonnepanelen (kWp)',
] as const;

const slashed = (date: string | null): string =>
  date === null ? '' : date.split('-').reverse().join('/');

export function fluviusCsv(devices: readonly NoticeDevice[]): string {
  const lines = csvDevices(devices).map((device) => [
    device.ean ?? '',
    'PV-zonnepanelen',
    // The national register number: Flie has none and never asks it (ADR 0122).
    '',
    device.customerVat ?? '',
    device.customerName ?? '',
    device.customerFirstName ?? '',
    device.customerEmail ?? '',
    // A leading plus would be read as a formula by a spreadsheet.
    (device.customerPhone ?? '').replace(/^\+/, '00'),
    slashed(device.inServiceOn),
    slashed(device.inspectedOn),
    device.inspectorVat ?? '',
    device.inspectionReport ?? '',
    kilo(device.inverterVa),
    kilo(device.panelsWp),
  ]);
  return [FLUVIUS_COLUMNS, ...lines].map((line) => `${line.map(csvField).join(';')}\r\n`).join('');
}

/** What the customer still has to do, as a key of the sheet's texts (`installed-sheet-text.ts`). */
export type CustomerDuty =
  | 'abroad'
  | 'no-region'
  | 'flanders-power'
  | 'flanders-done'
  | 'flanders-charger'
  | 'flanders-heat-pump'
  | 'flanders-boiler'
  | 'brussels-power'
  | 'brussels-other'
  | 'wallonia-charger'
  | 'wallonia-power'
  | 'wallonia-heat-pump'
  | 'boiler-limits';

export function customerDuty(
  device: Pick<DeviceFields, 'device' | 'route'>,
  place: Pick<DevicePlace, 'region' | 'country'>,
): CustomerDuty {
  if (place.country !== 'BE') return 'abroad';
  if (place.region === null) return 'no-region';
  const power = device.device === 'solar' || device.device === 'battery';
  if (place.region === 'flanders') {
    if (power) return device.route === 'in-customer-name' ? 'flanders-done' : 'flanders-power';
    if (device.device === 'charging-point') return 'flanders-charger';
    return device.device === 'heat-pump' ? 'flanders-heat-pump' : 'flanders-boiler';
  }
  if (device.device === 'oil-boiler') return 'boiler-limits';
  // Charging points too: art. 3.71, § 3, in French; the Dutch text names a storage point there.
  if (place.region === 'brussels')
    return device.device === 'heat-pump' ? 'brussels-other' : 'brussels-power';
  if (power) return 'wallonia-power';
  return device.device === 'charging-point' ? 'wallonia-charger' : 'wallonia-heat-pump';
}

export type DeviceProblem = 'ean' | 'inspectorVat' | 'customerVat' | 'customerEmail';
/** What the server would refuse, found before sending. An EAN code of another length is saved. */
export function deviceProblems(fields: DeviceFields): DeviceProblem[] {
  const vat = (typed: string | null): boolean =>
    typed === null ||
    typed.trim() === '' ||
    enterpriseNumberLooksValid(typed.replace(/^\s*BE/i, ''));
  const email = (fields.customerEmail ?? '').trim();
  return [
    ...(/^[\d\s.\-/]*$/.test(fields.ean ?? '') && (fields.ean ?? '').replace(/\D/g, '').length <= 18
      ? []
      : (['ean'] as const)),
    ...(vat(fields.inspectorVat) ? [] : (['inspectorVat'] as const)),
    ...(vat(fields.customerVat) ? [] : (['customerVat'] as const)),
    ...(email === '' || /^[^\s@]+@[^\s@]+$/.test(email) ? [] : (['customerEmail'] as const)),
  ];
}
