/**
 * Daily travel a supervisor records for the crew from the site (BC35, ADR 0077 amendment of
 * 29 December 2026), once the company chose it. The same total per role the office records. Nothing
 * recorded is read back, and nobody records their own travel here.
 */
import { readTravelDay, sameTravelDay } from '../domain/travel-days';
import { currentChoices } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import {
  crewEntry,
  crewEntryForm,
  type CrewEntryDeps,
  type CrewEntryForm,
} from './site-crew-entry';
import { recorded, type Recorded } from './site-reports';
import type { TravelDayDeps } from './travel-days';

export type SiteTravelDeps = CrewEntryDeps & Pick<TravelDayDeps, 'travel' | 'choices'>;

export interface SiteTravelForm extends CrewEntryForm {
  readonly enabled: boolean;
}

const enabled = async (deps: SiteTravelDeps): Promise<boolean> =>
  (await currentChoices(deps.choices)).siteTravelEntry;

export function siteTravelForm(
  deps: SiteTravelDeps,
  actor: Actor | null,
  worksiteId: string,
  rawDay: string | null,
): Promise<Result<SiteTravelForm>> {
  return crewEntryForm(deps, actor, worksiteId, rawDay, async () => {
    const on = await enabled(deps);
    return { on, extra: { enabled: on } };
  });
}

/** Records one total. The browser chooses the id, so a repeated request records it once. */
export async function addSiteTravelDay(
  deps: SiteTravelDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Recorded> {
  const entry = await crewEntry(deps, actor, worksiteId, 'own-travel', async () => {
    const read = readTravelDay(raw);
    if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
    return (await enabled(deps))
      ? ok(read.value)
      : fail({ kind: 'conflict', reason: 'switched-off' });
  });
  if (!entry.ok) return entry;
  const { value, userId, at } = entry.value;
  const existing = await deps.travel.get(value.id);
  if (existing !== null)
    return sameTravelDay(existing, value)
      ? recorded(true)
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const added = await deps.travel.add(value, userId, at, 'reported');
  if (added === 'added') return recorded(false);
  return fail({ kind: 'conflict', reason: added === 'duplicate' ? 'mutation-reused' : added });
}
