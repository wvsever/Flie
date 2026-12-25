import type { LocalDate } from '../domain/dates';
import type { TimeRange } from '../domain/planning';
import type { StopAction, StopKind, StopState, StopWeather } from '../domain/weather-stops';

/** A worker of a stop, with their planned times at the site as the plan stood at receipt. */
export interface StopWorker {
  readonly workerId: string;
  /** Read on each request, never copied, so erasure's label shows at once. */
  readonly workerName: string;
  readonly employerName: string | null;
  /** True when the company recorded the engagement as other staff than manual (ADR 0050). */
  readonly otherStaff: boolean;
  readonly planned: readonly TimeRange[];
}

export interface WeatherStop extends StopState {
  readonly id: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly kind: StopKind;
  readonly weather: StopWeather;
  readonly version: number;
  readonly recordedBy: string;
  readonly recordedByName: string;
  readonly recordedAt: string;
  readonly workers: readonly StopWorker[];
}

export interface NewWeatherStop {
  readonly id: string;
  readonly worksiteId: string;
  readonly date: LocalDate;
  readonly kind: StopKind;
  readonly weather: StopWeather;
  readonly stoppedAt: string;
  readonly keptAvailable: boolean;
  readonly recordedBy: string;
  readonly recordedAt: string;
  readonly workers: readonly {
    readonly workerId: string;
    readonly planned: readonly TimeRange[];
  }[];
}

export interface StopChange {
  readonly id: string;
  readonly stopId: string;
  readonly action: StopAction;
  readonly actorUserId: string;
  readonly versionAfter: number;
  readonly occurredAt: string;
}

/** Persistence for weather stops. Every write is audited in the same batch, without names. */
export interface WeatherStopStore {
  get(id: string): Promise<WeatherStop | null>;
  /** The stops dated in the inclusive range, at one site or at every site, in order. */
  between(from: LocalDate, to: LocalDate, worksiteId?: string): Promise<WeatherStop[]>;
  /**
   * The worker's last whole day not worked in the range, not withdrawn, unless they were
   * other staff that day; null without one.
   */
  lastWholeDay(workerId: string, from: LocalDate, before: LocalDate): Promise<LocalDate | null>;
  create(stop: NewWeatherStop): Promise<'created' | 'duplicate-id'>;
  getChange(id: string): Promise<StopChange | null>;
  /** Writes the stop's new state if it is still at the version before the change. */
  change(change: StopChange, next: StopState): Promise<'updated' | 'stale' | 'duplicate-id'>;
}
