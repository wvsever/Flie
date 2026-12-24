/**
 * What a worker's Today shows (ADR 0045 amendment of 6 December 2026). The company's
 * administrator switches each extra worker card on under Settings, Company choices; all are off
 * by default. The phone learns the choices from GET /me/day, which it already keeps offline, and
 * never reads the company choices themselves. A choice shapes the screens only: no route refuses
 * a receipt, trip, request or snag because a choice is off, so work queued while it was on is
 * accepted when the phone sends it later.
 */
import { workerScreens, type WorkerScreens } from '../domain/company-choices';
import {
  phoneFirstAidCard,
  type FirstAidCardContent,
  type FirstAidCardStore,
} from './first-aid-card';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { ExpenseReceiptStore } from './expense-receipts';
import type { Actor } from './identity-ports';
import { ok, type Result } from './result';
import type { SnagStore } from './snag-ports';
import { myDay, type MyDay, type SiteDeps } from './sites';

export interface MyDayWithScreens extends MyDay {
  /** The company's choices for a worker's screens. */
  readonly workerScreens: WorkerScreens;
  /**
   * The reader's own receipts still waiting for a decision or rejected: with the receipts choice
   * off, the phone keeps the way to them while there are any, so nothing is lost.
   */
  readonly receiptsToFollow: number;
  /** Open snags of today's sites, only while the snags choice is on; otherwise empty. */
  readonly openSnags: readonly { readonly worksiteId: string; readonly count: number }[];
  /**
   * The company's first-aid card (BC44), for anyone with a worker record; null while the choice
   * is off or the card says nothing.
   */
  readonly firstAidCard: FirstAidCardContent | null;
  /**
   * Today's sites where a work order asks for a photo of the insulation before it is covered (BC62,
   * ADR 0117): both choices are on and the project's energy evidence names insulation.
   */
  readonly energyPhotoSites: readonly string[];
}

export interface WorkerScreenDeps extends SiteDeps {
  readonly expenseReceipts: Pick<ExpenseReceiptStore, 'countToFollow'>;
  readonly snags: Pick<SnagStore, 'countOpenForSites'>;
}

/** The member's own day, with what their Today shows. */
export async function myDayWithScreens(
  deps: WorkerScreenDeps,
  actor: Actor | null,
  choices: CompanyChoicesStore,
  firstAid: Pick<FirstAidCardStore, 'get'>,
  energy: { insulationSites(worksiteIds: readonly string[]): Promise<string[]> },
): Promise<Result<MyDayWithScreens>> {
  const day = await myDay(deps, actor);
  if (!day.ok) return day;
  const values = await currentChoices(choices);
  const screens = workerScreens(values);
  const userId = actor?.userId ?? '';
  const siteIds = [...new Set(day.value.assignments.map((a) => a.worksite.id))];
  const [receiptsToFollow, openSnags, firstAidCard, energyPhotoSites] = await Promise.all([
    day.value.worker === null ? 0 : deps.expenseReceipts.countToFollow(userId),
    screens.snags && siteIds.length > 0 ? deps.snags.countOpenForSites(siteIds) : [],
    values.workerFirstAid && day.value.worker !== null ? phoneFirstAidCard(firstAid) : null,
    values.energyEvidence && values.workerEnergyPhoto ? energy.insulationSites(siteIds) : [],
  ]);
  return ok({
    ...day.value,
    workerScreens: screens,
    receiptsToFollow,
    openSnags,
    firstAidCard,
    energyPhotoSites,
  });
}
