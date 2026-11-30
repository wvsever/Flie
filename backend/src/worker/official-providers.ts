import type { OfficialAttendanceProvider } from '../application/official-attendance-ports';
import { isLocalDate, type LocalDate } from '../domain/dates';
import { MockAttendanceProvider } from '../integrations/mock/mock-attendance-provider';
import type { Env } from './env';

const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

/**
 * The official attendance providers this installation has enabled (BE2, ADR 0017). None by
 * default: Flie makes no official registration until a provider passes BE3. Only the mock
 * exists, behind its own flag and only on a loopback host, and it sends nothing anywhere.
 */
export function officialProviders(
  env: Pick<Env, 'OFFICIAL_ATTENDANCE_MOCK'>,
  hostname: string,
): OfficialAttendanceProvider[] {
  return env.OFFICIAL_ATTENDANCE_MOCK === 'enabled' && LOOPBACK_HOSTS.has(hostname)
    ? [new MockAttendanceProvider('ciaw'), new MockAttendanceProvider('ciao')]
    : [];
}

/**
 * The configured CIaO start for construction and ready-mixed concrete, or null while it is not
 * confirmed: the resolver then sends those sites to a person instead of guessing.
 */
export function ciaoStartDate(env: Pick<Env, 'CIAO_START_DATE'>): LocalDate | null {
  const value = env.CIAO_START_DATE;
  return isLocalDate(value) ? value : null;
}
