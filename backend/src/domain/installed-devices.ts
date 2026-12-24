/**
 * Devices an installer placed on a work order and has to tell the network operator or the energy
 * agency about (BC56, ADR 0122): solar panels, batteries, heat pumps, charging points and oil
 * boilers. Every fact is optional while the job runs; the browser shows what is still missing.
 * Which notice is due where is advice, worked out in the browser. Pure rules, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { digitsOnly, validEnterpriseNumber } from './official-identifiers';

export const DEVICES = ['solar', 'battery', 'heat-pump', 'charging-point', 'oil-boiler'] as const;
export type Device = (typeof DEVICES)[number];
export const PLACEMENTS = ['new', 'extension'] as const;
export type Placement = (typeof PLACEMENTS)[number];
/** Who tells the operator: the company's own list, the company for the customer, or the customer. */
export const ROUTES = ['own-list', 'in-customer-name', 'customer-declares'] as const;
export type NoticeRoute = (typeof ROUTES)[number];

export const DEVICES_PER_ORDER = 50;
/** One notice list marked as sent in one go. */
export const DEVICES_PER_NOTICE = 500;
const AMOUNT_MAX = 100_000_000;

export interface DeviceFields {
  readonly device: Device;
  readonly placement: Placement | null;
  /** The connection's EAN code as typed, digits only. A Belgian one has 18; the browser says so. */
  readonly ean: string | null;
  readonly installedOn: LocalDate | null;
  readonly inServiceOn: LocalDate | null;
  readonly inverterVa: number | null;
  readonly panelsWp: number | null;
  readonly capacityWh: number | null;
  readonly powerW: number | null;
  readonly make: string | null;
  readonly model: string | null;
  readonly serial: string | null;
  readonly inspectedOn: LocalDate | null;
  readonly inspectionReport: string | null;
  readonly inspectorVat: string | null;
  readonly customerName: string | null;
  readonly customerFirstName: string | null;
  readonly customerEmail: string | null;
  readonly customerPhone: string | null;
  readonly customerVat: string | null;
  readonly route: NoticeRoute | null;
  readonly sentOn: LocalDate | null;
  readonly sentReference: string | null;
}

export type DeviceRead =
  | { readonly ok: true; readonly value: DeviceFields }
  | { readonly ok: false; readonly field: string; readonly reason: string };
type Body = Readonly<Record<string, unknown>>;

/** One line of text; undefined when it is not text or too long. */
export function optionalLine(value: unknown, max: number): string | null | undefined {
  if (value === undefined || value === null) return null;
  if (typeof value !== 'string') return undefined;
  const text = value.trim().replace(/\s+/g, ' ');
  // eslint-disable-next-line no-control-regex
  if (text.length > max || /[\u0000-\u001f\u007f]/.test(text)) return undefined;
  return text === '' ? null : text;
}

const LINES = {
  make: 80,
  model: 80,
  serial: 80,
  inspectionReport: 80,
  customerName: 120,
  customerFirstName: 80,
  customerPhone: 30,
  sentReference: 80,
} as const;
const AMOUNTS = ['inverterVa', 'panelsWp', 'capacityWh', 'powerW'] as const;
/** What happened, so never in the future; an installation may be typed in advance. */
const PAST_DAYS = ['inspectedOn', 'sentOn'] as const;
const DAYS = ['installedOn', 'inServiceOn'] as const;

const oneOf = <T extends string>(known: readonly T[], value: unknown): T | null | undefined =>
  value === undefined || value === null ? null : known.find((each) => each === value);

export function readDevice(body: Body, today: LocalDate): DeviceRead {
  const bad = (field: string, reason: string): DeviceRead => ({ ok: false, field, reason });
  // Never accepted, whatever an older page or a script sends (ADR 0122).
  if ('nationalNumber' in body) return bad('nationalNumber', 'not-allowed');
  const device = DEVICES.find((known) => known === body['device']);
  if (device === undefined) return bad('device', 'unknown');
  const placement = oneOf(PLACEMENTS, body['placement']);
  if (placement === undefined) return bad('placement', 'unknown');
  const route = oneOf(ROUTES, body['route']);
  if (route === undefined) return bad('route', 'unknown');

  const rawEan = body['ean'] ?? '';
  // A number would already have lost its last digits.
  if (typeof rawEan !== 'string') return bad('ean', 'digits');
  const ean = digitsOnly(rawEan);
  if (!/^\d{0,18}$/.test(ean)) return bad('ean', 'digits');

  const lines = {} as Record<keyof typeof LINES, string | null>;
  for (const field of Object.keys(LINES) as (keyof typeof LINES)[]) {
    const line = optionalLine(body[field], LINES[field]);
    if (line === undefined || (field === 'customerPhone' && line !== null && line.length < 3))
      return bad(field, 'length');
    lines[field] = line;
  }
  const email = optionalLine(body['customerEmail'], 254);
  if (email === undefined || (email !== null && !/^[^\s@]+@[^\s@]+$/.test(email)))
    return bad('customerEmail', 'email');

  const vat = { inspectorVat: null as string | null, customerVat: null as string | null };
  for (const field of ['inspectorVat', 'customerVat'] as const) {
    const typed = optionalLine(body[field], 20);
    if (typed === undefined) return bad(field, 'number');
    if (typed === null) continue;
    const digits = digitsOnly(typed.replace(/^BE\s*/i, ''));
    if (!validEnterpriseNumber(digits)) return bad(field, 'number');
    vat[field] = digits;
  }

  const amounts = {} as Record<(typeof AMOUNTS)[number], number | null>;
  for (const field of AMOUNTS) {
    const value = body[field] ?? null;
    if (
      value !== null &&
      (typeof value !== 'number' || !Number.isInteger(value) || value < 1 || value > AMOUNT_MAX)
    )
      return bad(field, 'range');
    amounts[field] = value;
  }

  const days = {} as Record<(typeof PAST_DAYS)[number] | (typeof DAYS)[number], LocalDate | null>;
  for (const field of [...DAYS, ...PAST_DAYS]) {
    const value = body[field] ?? null;
    if (value !== null && !isLocalDate(value)) return bad(field, 'date');
    if (value !== null && value > today && (PAST_DAYS as readonly string[]).includes(field))
      return bad(field, 'future');
    days[field] = value;
  }
  if (lines.sentReference !== null && days.sentOn === null) return bad('sentOn', 'required');

  return {
    ok: true,
    value: {
      device,
      placement,
      ean: ean === '' ? null : ean,
      ...days,
      ...amounts,
      ...lines,
      customerEmail: email,
      ...vat,
      route,
    },
  };
}

/** The facts a notice carries, in the order the page asks them. */
const NOTICE_FACTS = [
  'device',
  'placement',
  'ean',
  'installedOn',
  'inServiceOn',
  ...AMOUNTS,
  'make',
  'model',
  'serial',
  'inspectedOn',
  'inspectionReport',
  'inspectorVat',
  'customerName',
  'customerFirstName',
  'customerEmail',
  'customerPhone',
  'customerVat',
] as const satisfies readonly (keyof DeviceFields)[];

const sameFacts = (a: DeviceFields, b: DeviceFields): boolean =>
  NOTICE_FACTS.every((field) => a[field] === b[field]);

export const sameDevice = (a: DeviceFields, b: DeviceFields): boolean =>
  sameFacts(a, b) &&
  a.route === b.route &&
  a.sentOn === b.sentOn &&
  a.sentReference === b.sentReference;

/**
 * Whether the stored notice no longer holds what was sent: a fact changed while the day it was
 * sent stayed. Marking it as sent on another day, or clearing the day, starts afresh.
 */
export function changedAfterSent(
  before: DeviceFields & { readonly changedAfterSent: boolean },
  after: DeviceFields,
): boolean {
  if (after.sentOn === null || after.sentOn !== before.sentOn) return false;
  return before.changedAfterSent || !sameFacts(before, after);
}
