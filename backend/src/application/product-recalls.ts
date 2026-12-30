/**
 * A faulty or recalled product (BC106, ADR 0228), for administrators only. One search over what the
 * company recorded says on which sites the product may be, and how far back that goes; it stores
 * nothing. Whom the company told is a company choice, `productRecalls`, off by default, and is
 * stored encrypted (ADR 0153). Flie contacts nobody and never says that a site is or is not
 * concerned.
 */
import type { LocalDate } from '../domain/dates';
import {
  namesIt,
  queryWords,
  readRecallNotice,
  RECALL_NOTICES_MAX,
  type RecallNoticeFields,
} from '../domain/product-recalls';
import { UUID } from '../domain/record-fields';
import { receiptCutoffDay } from '../domain/expense-receipts';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { addRecord, administrator, updateRecord, type Recorded, type RecordStore } from './records';
import { fail, ok, type Result } from './result';
import type { RetentionStore } from './retention-ports';
import { NO_RECORD_KEY } from './sealed-records';
import { today, type SiteDeps } from './sites';

/** The most rows read of each kind of record; the page says when there were more. */
export const FOUND_PER_KIND = 300;

export const FOUND_KINDS = ['order', 'device', 'appliance', 'product', 'material'] as const;

/** One record whose words name the product. */
export interface FoundRecord {
  readonly kind: (typeof FOUND_KINDS)[number];
  readonly id: string;
  /** What was typed: the item, or make, model and serial number. */
  readonly name: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly worksiteAddress: string | null;
  readonly archived: boolean;
  readonly projectLabel: string | null;
  /** Delivered, installed or booked; the day of the order while nothing arrived. */
  readonly day: LocalDate | null;
  /** Only an order that nothing was delivered on is false. */
  readonly arrived: boolean;
  /** As it was recorded; null when Flie does not know who supplied it. */
  readonly supplier: string | null;
  readonly customer: string | null;
}

export interface ProductSearchStore {
  /** Records that hold every word somewhere, the latest first, at most `limit` of each kind. */
  search(words: readonly string[], limit: number, timeZone: string): Promise<FoundRecord[]>;
}

export type RecallNotice = Recorded<RecallNoticeFields>;
export interface RecallNoticeStore extends RecordStore<RecallNoticeFields> {
  /** Whether the installation has the key the lines are encrypted with. */
  readonly unlocked: boolean;
  list(): Promise<RecallNotice[]>;
  worksiteExists(id: string): Promise<boolean>;
}

export interface ProductSearchDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly productSearch: ProductSearchStore;
  readonly retention: Pick<RetentionStore, 'getPolicy'>;
}
export interface RecallNoticeDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly recallNotices: RecallNoticeStore;
}

export async function searchProduct(
  deps: ProductSearchDeps,
  actor: Actor | null,
  query: string | null,
): Promise<
  Result<{
    /** Finished purchases closed before this day are deleted, so they are not found. */
    readonly purchasesFrom: LocalDate;
    /** Installed devices are deleted this many years after the year they were installed. */
    readonly deviceYears: number;
    /** Records that hold every word in full, by site. */
    readonly found: readonly FoundRecord[];
    /** Names that only look like it, as K70 for K7: shown, never counted. */
    readonly similar: readonly FoundRecord[];
    /** Some kind of record had more than could be read. */
    readonly truncated: boolean;
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const words = queryWords(query);
  if (words === null) return fail({ kind: 'invalid', field: 'q', reason: 'length' });
  const [day, timeZone, policy, { installerNoticeYears }] = await Promise.all([
    today(deps),
    deps.companyTimeZone(),
    deps.retention.getPolicy(),
    currentChoices(deps.choices),
  ]);
  const records = await deps.productSearch.search(words, FOUND_PER_KIND + 1, timeZone);
  const kept = FOUND_KINDS.flatMap((kind) =>
    records.filter((record) => record.kind === kind).slice(0, FOUND_PER_KIND),
  );
  return ok({
    purchasesFrom: receiptCutoffDay(day, policy.receiptYears),
    deviceYears: installerNoticeYears,
    found: kept.filter(({ name }) => namesIt(name, words)),
    similar: kept.filter(({ name }) => !namesIt(name, words)),
    truncated: kept.length < records.length,
  });
}

const nowIn = (deps: SiteDeps): string => new Date(deps.clock.now()).toISOString();
const noKey = fail({ kind: 'unavailable', reason: NO_RECORD_KEY });

/** An administrator, while the company keeps these lines and they can be encrypted. */
async function writer(deps: RecallNoticeDeps, actor: Actor | null): Promise<Result<Actor>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).productRecalls)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  return deps.recallNotices.unlocked ? allowed : noKey;
}

/** While the choice is off, what is there is still shown, so that it can be removed. */
export async function listRecallNotices(
  deps: RecallNoticeDeps,
  actor: Actor | null,
): Promise<
  Result<{
    readonly enabled: boolean;
    /** Years after the year it was solved a line is kept. */
    readonly years: number;
    readonly notices: readonly RecallNotice[];
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const { productRecalls: enabled, productRecallYears: years } = await currentChoices(deps.choices);
  if (!enabled && (await deps.recallNotices.count()) === 0)
    return ok({ enabled, years, notices: [] });
  if (!deps.recallNotices.unlocked) return noKey;
  return ok({ enabled, years, notices: await deps.recallNotices.list() });
}

const siteCheck =
  (deps: RecallNoticeDeps) =>
  async ({ worksiteId }: RecallNoticeFields): Promise<string | null> =>
    (await deps.recallNotices.worksiteExists(worksiteId)) ? null : 'worksiteId';

export async function addRecallNotice(
  deps: RecallNoticeDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly notice: RecallNotice; readonly replayed: boolean }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const day = await today(deps);
  const added = await addRecord(
    deps.recallNotices,
    raw,
    (body) => readRecallNotice(body, day),
    siteCheck(deps),
    RECALL_NOTICES_MAX,
    { actorId: allowed.value.userId, at: nowIn(deps) },
  );
  return added.ok ? ok({ notice: added.value.record, replayed: added.value.replayed }) : added;
}

export async function updateRecallNotice(
  deps: RecallNoticeDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly notice: RecallNotice }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const day = await today(deps);
  const saved = await updateRecord(
    deps.recallNotices,
    id,
    raw,
    (body) => readRecallNotice(body, day),
    siteCheck(deps),
    { actorId: allowed.value.userId, at: nowIn(deps) },
  );
  return saved.ok ? ok({ notice: saved.value.record }) : saved;
}

/** Removes a line, also while the choice is off or the key is missing. */
export async function removeRecallNotice(
  deps: RecallNoticeDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(id) && (await deps.recallNotices.remove(id, allowed.value.userId, nowIn(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
