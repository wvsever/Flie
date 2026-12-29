/**
 * Hours with a sector supplement a supervisor records for the crew from the site (BC35, ADR 0118
 * amendment of 29 December 2026), once the company chose it. The same total the office records.
 * Nothing recorded is read back, and nobody records their own hours here.
 */
import { readSupplementHours, sameSupplementHours } from '../domain/pay-records';
import { currentChoices } from './company-choices';
import type { Actor } from './identity-ports';
import { takes, type PayRecordDeps } from './pay-records';
import { fail, ok, type Result } from './result';
import {
  crewEntry,
  crewEntryForm,
  type CrewEntryDeps,
  type CrewEntryForm,
} from './site-crew-entry';
import { recorded, type Recorded } from './site-reports';

export type SiteSupplementDeps = CrewEntryDeps & Pick<PayRecordDeps, 'records' | 'choices'>;

export interface SiteSupplementForm extends CrewEntryForm {
  readonly specialWork: boolean;
  readonly shiftHours: boolean;
}

/** The kinds the company both records and lets supervisors enter. */
async function kinds(
  deps: SiteSupplementDeps,
): Promise<{ readonly paySpecialWork: boolean; readonly payShiftHours: boolean }> {
  const choices = await currentChoices(deps.choices);
  const on = choices.siteSupplementEntry;
  return {
    paySpecialWork: on && choices.paySpecialWork,
    payShiftHours: on && choices.payShiftHours,
  };
}

export function siteSupplementForm(
  deps: SiteSupplementDeps,
  actor: Actor | null,
  worksiteId: string,
  rawDay: string | null,
): Promise<Result<SiteSupplementForm>> {
  return crewEntryForm(deps, actor, worksiteId, rawDay, async () => {
    const { paySpecialWork: specialWork, payShiftHours: shiftHours } = await kinds(deps);
    return { on: specialWork || shiftHours, extra: { specialWork, shiftHours } };
  });
}

/** Records one total. The browser chooses the id, so a repeated request records it once. */
export async function addSiteSupplementHours(
  deps: SiteSupplementDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Recorded> {
  const entry = await crewEntry(deps, actor, worksiteId, 'own-hours', async () => {
    const read = readSupplementHours(raw);
    if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
    return takes(await kinds(deps), read.value.supplement)
      ? ok(read.value)
      : fail({ kind: 'conflict', reason: 'switched-off' });
  });
  if (!entry.ok) return entry;
  const { value, userId, at } = entry.value;
  const existing = await deps.records.getHours(value.id);
  if (existing !== null)
    return sameSupplementHours(existing, value)
      ? recorded(true)
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const added = await deps.records.addHours(value, userId, at, 'reported');
  if (added === 'added') return recorded(false);
  return fail({ kind: 'conflict', reason: added === 'taken' ? 'kind-taken' : 'mutation-reused' });
}
