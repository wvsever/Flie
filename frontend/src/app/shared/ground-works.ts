/**
 * Ground works and utility plans, first slice (BC27, ADR 0066): the shapes the server sends and
 * the pure helpers the page uses. Records only: nothing here decides whether work may start.
 */
import type { OutboxAction } from '../offline/outbox';

export const INSTALLATIONS = [
  'electricity',
  'gas',
  'water',
  'sewer',
  'telecom',
  'other',
  'unknown',
] as const;
export type Installation = (typeof INSTALLATIONS)[number];
export type Situation = 'not-on-plan' | 'elsewhere';

export const KLIP_REFERENCE_MAX = 40;
export const FINDING_NOTE_MAX = 1000;
export const TOLD_WHOM_MAX = 200;
export const OFFSET_CM_MAX = 10_000;

/** Works near a transport pipeline or a gas distribution pipe, as the office types them (ADR 0090). */
export interface SpecialWorks {
  /** In the protected zone of a transport pipeline. */
  readonly nearPipeline: boolean;
  readonly operatorsNotifiedOn: string | null;
  readonly operatorsAnsweredOn: string | null;
  readonly startConfirmedOn: string | null;
  readonly findingsSignedOn: string | null;
  readonly nearGas: boolean;
}

/** A record's fields for these works; none for no record or a copy kept from before they existed. */
export function specialWorks(record: Partial<SpecialWorks> | null): SpecialWorks {
  return {
    nearPipeline: record?.nearPipeline ?? false,
    operatorsNotifiedOn: record?.operatorsNotifiedOn ?? null,
    operatorsAnsweredOn: record?.operatorsAnsweredOn ?? null,
    startConfirmedOn: record?.startConfirmedOn ?? null,
    findingsSignedOn: record?.findingsSignedOn ?? null,
    nearGas: record?.nearGas ?? false,
  };
}

/** A copy this phone kept from before ADR 0090 has none of the fields of `SpecialWorks`. */
export interface GroundWorks extends Partial<SpecialWorks> {
  readonly workOrderId: string;
  readonly flagged: boolean;
  readonly klipReference: string | null;
  readonly requestedOn: string | null;
  readonly plansReceivedOn: string | null;
  readonly version: number;
  readonly updatedByName: string;
  readonly updatedAt: string;
}

export interface GroundFinding {
  readonly id: string;
  readonly workOrderId: string;
  readonly installation: Installation;
  readonly situation: Situation;
  readonly offsetCm: number | null;
  readonly damaged: boolean;
  readonly note: string | null;
  readonly recordedByName: string;
  readonly recordedAt: string;
  readonly toldWhom: string | null;
  readonly toldAt: string | null;
  readonly toldByName: string | null;
  readonly version: number;
  readonly photos: readonly { readonly id: string; readonly createdAt: string }[];
}

export interface GroundWorksPage {
  readonly workOrder: {
    readonly id: string;
    readonly title: string;
    readonly worksiteId: string;
    readonly worksiteLabel: string;
    readonly plannedOn: string;
    readonly state: string;
    /**
     * The site's region, to administrators and the site's supervisor only (ADR 0069); absent on
     * the assigned worker's page, null when not recorded.
     */
    readonly region?: 'flanders' | 'brussels' | 'wallonia' | null;
  };
  readonly record: GroundWorks | null;
  readonly findings: readonly GroundFinding[];
  readonly canEdit: boolean;
  readonly canReport: boolean;
}

/** A finding as the page shows it: the server's, or one still waiting in this phone's outbox. */
export interface ShownFinding extends GroundFinding {
  readonly waiting: boolean;
}

export const findingsPath = (workOrderId: string): string =>
  `/work-orders/${workOrderId}/ground-findings`;

/** True when the outbox action records a finding on this work order. */
export function isFindingFor(action: OutboxAction, workOrderId: string): boolean {
  return action.path === findingsPath(workOrderId);
}

/**
 * The server's findings with the ones recorded on this phone and not yet confirmed shown on top,
 * oldest first. A queued finding the server already has is shown once, as the server has it.
 */
export function withQueuedFindings(
  workOrderId: string,
  findings: readonly GroundFinding[],
  queued: readonly OutboxAction[],
  myName: string,
): ShownFinding[] {
  const known = new Set(findings.map((finding) => finding.id));
  const shown: ShownFinding[] = findings.map((finding) => ({ ...finding, waiting: false }));
  for (const action of queued) {
    if (!isFindingFor(action, workOrderId) || action.state !== 'pending') continue;
    const body = action.body;
    const id = typeof body['id'] === 'string' ? body['id'] : action.id;
    if (known.has(id)) continue;
    known.add(id);
    shown.push({
      id,
      workOrderId,
      installation: (body['installation'] as Installation | undefined) ?? 'unknown',
      situation: (body['situation'] as Situation | undefined) ?? 'not-on-plan',
      offsetCm: typeof body['offsetCm'] === 'number' ? body['offsetCm'] : null,
      damaged: body['damaged'] === true,
      note: typeof body['note'] === 'string' ? body['note'] : null,
      recordedByName: myName,
      recordedAt: action.capturedAt,
      toldWhom: null,
      toldAt: null,
      toldByName: null,
      version: 0,
      photos: [],
      waiting: true,
    });
  }
  return shown;
}

/** The body of a new finding, from the form's values; the offset only for one found elsewhere. */
export function findingBody(form: {
  readonly installation: Installation;
  readonly situation: Situation;
  readonly offsetCm: string;
  readonly damaged: boolean;
  readonly note: string;
}): Record<string, unknown> & { id: string } {
  const offset = form.offsetCm.trim() === '' ? null : Number(form.offsetCm);
  const note = form.note.trim();
  return {
    id: crypto.randomUUID(),
    installation: form.installation,
    situation: form.situation,
    offsetCm:
      form.situation === 'elsewhere' && offset !== null && Number.isInteger(offset) ? offset : null,
    damaged: form.damaged,
    note: note === '' ? null : note,
  };
}

/** A `datetime-local` value (this device's clock and zone) as an instant, or null. */
export function instantOf(local: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(local)) return null;
  const date = new Date(local);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

/** Now as a `datetime-local` value on this device, to the minute. */
export function localNow(now: Date = new Date()): string {
  const pad = (n: number): string => String(n).padStart(2, '0');
  return `${String(now.getFullYear())}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(
    now.getHours(),
  )}:${pad(now.getMinutes())}`;
}
