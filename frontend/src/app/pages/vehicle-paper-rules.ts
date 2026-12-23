/**
 * A vehicle's papers (BC45, ADR 0049), worked out in the browser: which papers end soon for the
 * Overview's reminder, and which planned days fall after a vehicle's inspection certificate
 * ended. Flie reads the date the office typed from the paper and computes no interval, so a
 * vehicle with no certificate recorded gives nothing here. Advice only: nothing blocks the plan
 * or a trip. The server keeps the records; it works out none of this.
 */
import { shiftDays } from '../shared/today';

export const VEHICLE_PAPER_KINDS = ['inspection-certificate', 'exceptional-transport'] as const;
export type VehiclePaperKind = (typeof VEHICLE_PAPER_KINDS)[number];
/**
 * The regions' own pages on each paper, looked up on 23 December 2026. The regions run the
 * inspections and give the authorisations; Flie does not know which region a trip or a vehicle
 * falls under, so it lists all three and reads nothing from them.
 */
export const REGIONAL_PAGES: Readonly<
  Record<
    VehiclePaperKind,
    readonly { readonly region: 'flanders' | 'brussels' | 'wallonia'; readonly url: string }[]
  >
> = {
  'inspection-certificate': [
    {
      region: 'flanders',
      url: 'https://www.vlaanderen.be/en/mobility/vehicle-inspection',
    },
    {
      region: 'brussels',
      url: 'https://be.brussels/en/transport-mobility/drivers-license-and-vehicle-registration/vehicle-inspection-stations',
    },
    {
      region: 'wallonia',
      url: 'https://mobilite.wallonie.be/fr/demandes/2915_soumettre-son-vehicule-au-controle-technique.html',
    },
  ],
  'exceptional-transport': [
    { region: 'flanders', url: 'https://wegenenverkeer.be/zakelijk/uitzonderlijk-vervoer' },
    {
      region: 'brussels',
      url: 'https://be.brussels/en/transport-mobility/freight-transport-and-business-mobility/exceptional-transport',
    },
    {
      region: 'wallonia',
      url: 'https://infrastructures.wallonie.be/entreprises--non-marchand/nos-thematiques/routes/reglementation-routiere-1/transport-exceptionnel.html',
    },
  ],
};
export const TRANSPORT_CATEGORIES = [1, 2, 3, 4] as const;
export type TransportCategory = (typeof TRANSPORT_CATEGORIES)[number];

/** A paper as `GET /vehicle-papers` returns it. */
export interface VehiclePaper {
  readonly id: string;
  readonly vehicleId: string;
  readonly kind: VehiclePaperKind;
  readonly reference: string | null;
  readonly category: TransportCategory | null;
  readonly validUntil: string;
  readonly version: number;
}

export interface VehiclePaperAnswer {
  readonly papers: readonly VehiclePaper[];
  readonly reminderDays: number;
}

export type PaperState = 'valid' | 'ending' | 'ended';

/** Where a paper stands on `today`: ending means its last day is within `reminderDays`. */
export function paperState(paper: VehiclePaper, today: string, reminderDays: number): PaperState {
  if (paper.validUntil < today) return 'ended';
  return paper.validUntil <= shiftDays(today, reminderDays) ? 'ending' : 'valid';
}

/**
 * Two papers continue each other when they are of the same kind on the same vehicle, and for an
 * authorisation of the same category (or both without one).
 */
const sameKind = (a: VehiclePaper, b: VehiclePaper): boolean =>
  a.vehicleId === b.vehicleId && a.kind === b.kind && a.category === b.category;

/**
 * Papers whose last day is today or within `reminderDays`, soonest first, leaving out those a
 * later paper of the same kind on the same vehicle already continues. `vehicleIds`, when given,
 * keeps only those vehicles' papers (the active ones).
 */
export function papersEndingSoon(
  papers: readonly VehiclePaper[],
  today: string,
  reminderDays: number,
  vehicleIds?: ReadonlySet<string>,
): VehiclePaper[] {
  const horizon = shiftDays(today, reminderDays);
  return papers
    .filter((paper) => vehicleIds === undefined || vehicleIds.has(paper.vehicleId))
    .filter((paper) => paper.validUntil >= today && paper.validUntil <= horizon)
    .filter(
      (paper) =>
        !papers.some(
          (other) =>
            other.id !== paper.id && sameKind(other, paper) && other.validUntil > paper.validUntil,
        ),
    )
    .sort((a, b) => a.validUntil.localeCompare(b.validUntil) || a.id.localeCompare(b.id));
}

/** A planned shift as `GET /plan` returns it: only what the note reads. */
export interface PaperShift {
  readonly workerId: string;
  readonly workerName: string;
  readonly date: string;
}

/** What the note needs to know of a vehicle: who holds it on which days. */
export interface PaperVehicle {
  readonly id: string;
  readonly label: string;
  readonly plate: string | null;
  readonly assignments: readonly {
    readonly workerId: string;
    readonly startsOn: string;
    readonly endsOn: string | null;
  }[];
}

/** A vehicle planned on days after its latest inspection certificate ended. */
export interface CertificateNote {
  readonly vehicleId: string;
  readonly vehicleLabel: string;
  readonly plate: string | null;
  /** The last day of the latest certificate recorded for the vehicle. */
  readonly endedOn: string;
  /** The planned days after that, in order. */
  readonly dates: readonly string[];
  /** Who holds the vehicle on those days, in order of first appearance. */
  readonly workerNames: readonly string[];
}

/**
 * For each vehicle held on a day by a worker with a shift planned that day, the days after the
 * last day of the latest inspection certificate recorded for it. A vehicle with no certificate
 * recorded gives nothing: Flie does not know its inspection interval.
 */
export function certificateNotes(
  papers: readonly VehiclePaper[],
  vehicles: readonly PaperVehicle[],
  shifts: readonly PaperShift[],
): CertificateNote[] {
  const latest = new Map<string, string>();
  for (const paper of papers) {
    if (paper.kind !== 'inspection-certificate') continue;
    const known = latest.get(paper.vehicleId);
    if (known === undefined || paper.validUntil > known)
      latest.set(paper.vehicleId, paper.validUntil);
  }
  const notes: CertificateNote[] = [];
  for (const vehicle of vehicles) {
    const endedOn = latest.get(vehicle.id);
    if (endedOn === undefined) continue;
    const dates = new Set<string>();
    const names: string[] = [];
    for (const shift of shifts) {
      if (shift.date <= endedOn) continue;
      const held = vehicle.assignments.some(
        (a) =>
          a.workerId === shift.workerId &&
          a.startsOn <= shift.date &&
          (a.endsOn === null || a.endsOn >= shift.date),
      );
      if (!held) continue;
      dates.add(shift.date);
      if (!names.includes(shift.workerName)) names.push(shift.workerName);
    }
    if (dates.size === 0) continue;
    notes.push({
      vehicleId: vehicle.id,
      vehicleLabel: vehicle.label,
      plate: vehicle.plate,
      endedOn,
      dates: [...dates].sort(),
      workerNames: names,
    });
  }
  return notes.sort(
    (a, b) =>
      (a.dates[0] ?? '').localeCompare(b.dates[0] ?? '') ||
      a.vehicleLabel.localeCompare(b.vehicleLabel),
  );
}
