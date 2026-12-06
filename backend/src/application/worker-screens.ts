/**
 * What a worker's Today shows (ADR 0045 amendment of 6 December 2026). The company's
 * administrator switches each extra worker card on under Settings, Company choices; all are off
 * by default. The phone learns the choices from GET /me/day, which it already keeps offline, and
 * never reads the company choices themselves. A choice shapes the screens only: no route refuses
 * a receipt, trip, request or snag because a choice is off, so work queued while it was on is
 * accepted when the phone sends it later.
 */
import { workerScreens, type WorkerScreens } from '../domain/company-choices';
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
): Promise<Result<MyDayWithScreens>> {
  const day = await myDay(deps, actor);
  if (!day.ok) return day;
  const screens = workerScreens(await currentChoices(choices));
  const userId = actor?.userId ?? '';
  const siteIds = [...new Set(day.value.assignments.map((a) => a.worksite.id))];
  const [receiptsToFollow, openSnags] = await Promise.all([
    day.value.worker === null ? 0 : deps.expenseReceipts.countToFollow(userId),
    screens.snags && siteIds.length > 0 ? deps.snags.countOpenForSites(siteIds) : [],
  ]);
  return ok({ ...day.value, workerScreens: screens, receiptsToFollow, openSnags });
}
