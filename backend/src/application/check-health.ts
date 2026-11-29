import { summarizeHealth, type ComponentStatus, type HealthReport } from '../domain/health';
import type { DatabaseProbe } from './ports';

export interface CheckHealthDependencies {
  readonly database: DatabaseProbe;
  /** Receives probe failures so the caller can log them without exposing details. */
  readonly onProbeFailure?: (component: string, error: unknown) => void;
}

export async function checkHealth(deps: CheckHealthDependencies): Promise<HealthReport> {
  const database = await probe('database', () => deps.database.ping(), deps.onProbeFailure);
  return summarizeHealth({ database });
}

async function probe(
  component: string,
  run: () => Promise<void>,
  onFailure: CheckHealthDependencies['onProbeFailure'],
): Promise<ComponentStatus> {
  try {
    await run();
    return 'ok';
  } catch (error: unknown) {
    onFailure?.(component, error);
    return 'unavailable';
  }
}
