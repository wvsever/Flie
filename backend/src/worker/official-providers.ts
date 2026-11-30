import type { OfficialAttendanceProvider } from '../application/official-attendance-ports';
import { MockAttendanceProvider } from '../integrations/mock/mock-attendance-provider';
import type { Env } from './env';

/**
 * The official attendance providers this installation has enabled (BE2, ADR 0017). None by
 * default: Flie makes no official registration until a provider passes BE3. Only the mock
 * exists, behind its own flag, and it sends nothing anywhere.
 */
export function officialProviders(
  env: Pick<Env, 'OFFICIAL_ATTENDANCE_MOCK'>,
): OfficialAttendanceProvider[] {
  return env.OFFICIAL_ATTENDANCE_MOCK === 'enabled'
    ? [new MockAttendanceProvider('ciaw'), new MockAttendanceProvider('ciao')]
    : [];
}
