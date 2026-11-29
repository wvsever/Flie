/**
 * Health of the installation as seen by the API. Pure domain logic: no
 * Cloudflare bindings or I/O here, so the rule stays portable.
 */
export type ComponentStatus = 'ok' | 'unavailable';

export type HealthComponent = 'database';

export type HealthChecks = Readonly<Record<HealthComponent, ComponentStatus>>;

export interface HealthReport {
  readonly status: ComponentStatus;
  readonly checks: HealthChecks;
}

/** The installation is healthy only when every dependency is healthy. */
export function summarizeHealth(checks: HealthChecks): HealthReport {
  const status: ComponentStatus = Object.values(checks).every((value) => value === 'ok')
    ? 'ok'
    : 'unavailable';
  return { status, checks };
}
