/**
 * Extra work the customer approves (BC10, BC18, ADR 0163). An extra is a quotation the office
 * marked as one. It may name one customer of the project, who then sees the price of a sent
 * version in the customer area and approves or refuses it. The answer is bound to the version and
 * to a digest of what was shown, and moves the version as the office's own move does, so approved
 * lines are billed through the quotation (ADR 0068). An approval on paper is recorded by the
 * office with its day. Nothing here blocks: an extra without an approval is only named as such.
 */
import type { LocalDate } from '../domain/dates';
import {
  quotationTotals,
  type Quotation,
  type QuotationLine,
  type QuotationTotals,
  type RevisionState,
} from '../domain/quotations';
import { oneOf, pastDay, reading, required, text, UUID, uuid } from '../domain/record-fields';
import type { CustomerAccessPort, CustomerActor } from './customer-ports';
import type { Actor } from './identity-ports';
import type { StoredRevision } from './quotations';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { sha256Hex } from './signatures';
import { today, type SiteDeps } from './sites';

export const REFERENCE_MAX = 120;
/** The most versions a customer is shown per project, newest first. */
export const SHOWN_EXTRAS = 50;

export type ExtraAnswerKind = 'approved' | 'refused';

export interface ExtraMark {
  /** The customer who sees the price and may answer; null when nobody does. */
  readonly customerId: string | null;
  /** The marked line of an accepted quotation that this orders more of (BC59, ADR 0196). */
  readonly measureLineId: string | null;
  readonly version: number;
}

/** A prevention measure of an accepted version, as another quotation refers to it. */
export interface ExtraMeasure {
  readonly lineId: string;
  readonly description: string;
  readonly quotationId: string;
  readonly title: string;
}

/** An extra that orders more of a measure of this quotation, as its newest version is. */
export interface MeasureExtra {
  readonly lineId: string;
  readonly quotationId: string;
  readonly title: string;
  readonly state: RevisionState;
  readonly netCents: number;
}

export interface ExtraAnswer {
  readonly revisionId: string;
  readonly answer: ExtraAnswerKind;
  readonly way: 'account' | 'paper';
  /** The customer's name now: a neutral label once erased, null for paper or a deleted customer. */
  readonly customerName: string | null;
  readonly answeredOn: LocalDate;
  readonly reference: string | null;
}

/** A customer who may see the quotation's project today. */
export interface ExtraCustomer {
  readonly id: string;
  readonly displayName: string;
}

export interface ExtraPage {
  readonly extra: ExtraMark | null;
  readonly customers: readonly ExtraCustomer[];
  readonly answers: readonly ExtraAnswer[];
  /** What this extra orders more of; null for any other. */
  readonly measure: ExtraMeasure | null;
  /** The extras that order more of this quotation's measures. */
  readonly ordered: readonly MeasureExtra[];
}

/** A version as stored for one customer: sent, or answered by them. */
export interface ShownRevision {
  readonly id: string;
  readonly number: number;
  readonly title: string;
  readonly state: RevisionState;
  readonly version: number;
  readonly sentAt: string;
  readonly lines: readonly QuotationLine[];
  readonly answer: { readonly answer: ExtraAnswerKind; readonly answeredOn: LocalDate } | null;
}

export interface QuotationExtraStore {
  get(quotationId: string): Promise<ExtraMark | null>;
  customers(projectId: string, today: LocalDate): Promise<ExtraCustomer[]>;
  answers(quotationId: string): Promise<ExtraAnswer[]>;
  /** A line marked as a prevention measure in an accepted version, with its project. */
  measure(lineId: string): Promise<(ExtraMeasure & { readonly projectId: string }) | null>;
  ordered(quotationId: string): Promise<MeasureExtra[]>;
  /** Writes version `mark.version`; false when the stored one is not the version before it. */
  save(quotationId: string, mark: ExtraMark, actorId: string, at: string): Promise<boolean>;
  /** False when the version changed or the customer already answered one. */
  unmark(quotationId: string, version: number, actorId: string, at: string): Promise<boolean>;
  /**
   * Records the paper approval of an accepted version, accepting a sent one at that version in
   * the same batch. Replaces an earlier paper approval, never an answer from the customer area.
   */
  approveOnPaper(
    revision: { readonly id: string; readonly version: number },
    approval: { readonly answeredOn: LocalDate; readonly reference: string | null },
    actorId: string,
    at: string,
  ): Promise<boolean>;
  /** What this customer is shown on the project, newest first, at most `SHOWN_EXTRAS`. */
  shown(customerId: string, projectId: string): Promise<ShownRevision[]>;
  /** False when the version is no longer that one, sent, and shown to this customer. */
  answer(
    customerId: string,
    revision: { readonly id: string; readonly version: number },
    value: {
      readonly answer: ExtraAnswerKind;
      readonly answeredOn: LocalDate;
      readonly digest: string;
    },
    at: string,
  ): Promise<boolean>;
}

export interface ExtraDeps extends SiteDeps {
  readonly extras: QuotationExtraStore;
  readonly quotations: {
    getQuotation(id: string): Promise<Quotation | null>;
    getRevision(id: string): Promise<StoredRevision | null>;
  };
}

export interface CustomerExtraDeps extends ExtraDeps {
  readonly customerAccess: CustomerAccessPort;
}

const versionOf = (value: unknown, least: number): number | null =>
  typeof value === 'number' && Number.isSafeInteger(value) && value >= least ? value : null;
const now = (deps: SiteDeps): string => new Date(deps.clock.now()).toISOString();
const noVersion = fail({ kind: 'invalid', field: 'version', reason: 'required' });
const stale = fail({ kind: 'conflict', reason: 'stale-version' });

// --- The office -------------------------------------------------------------------------------

export async function getExtra(
  deps: ExtraDeps,
  actor: Actor | null,
  quotationId: string,
): Promise<Result<ExtraPage>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const quotation = UUID.test(quotationId) ? await deps.quotations.getQuotation(quotationId) : null;
  if (quotation === null) return fail({ kind: 'not-found' });
  const [extra, customers, answers, ordered] = await Promise.all([
    deps.extras.get(quotationId),
    deps.extras.customers(quotation.projectId, await today(deps)),
    deps.extras.answers(quotationId),
    deps.extras.ordered(quotationId),
  ]);
  const found =
    extra === null || extra.measureLineId === null
      ? null
      : await deps.extras.measure(extra.measureLineId);
  const measure =
    found === null
      ? null
      : {
          lineId: found.lineId,
          description: found.description,
          quotationId: found.quotationId,
          title: found.title,
        };
  return ok({ extra, customers, answers, measure, ordered });
}

/**
 * Marks a quotation as an extra, or changes who sees it; version 0 marks it for the first time.
 * A body without `measureLineId` leaves the measure as it is.
 */
export async function saveExtra(
  deps: ExtraDeps,
  actor: Actor | null,
  quotationId: string,
  raw: unknown,
): Promise<Result<{ readonly extra: ExtraMark }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const quotation = UUID.test(quotationId) ? await deps.quotations.getQuotation(quotationId) : null;
  if (quotation === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = versionOf(body['version'], 0);
  if (version === null) return noVersion;
  const stored = await deps.extras.get(quotationId);
  const read = reading(() => ({
    customerId: uuid(body, 'customerId'),
    measureLineId:
      body['measureLineId'] === undefined
        ? (stored?.measureLineId ?? null)
        : uuid(body, 'measureLineId'),
  }));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { customerId, measureLineId } = read.fields;
  // The same request again changes nothing.
  if (stored?.customerId === customerId && stored.measureLineId === measureLineId)
    return ok({ extra: stored });
  if (
    customerId !== null &&
    !(await deps.extras.customers(quotation.projectId, await today(deps))).some(
      (each) => each.id === customerId,
    )
  )
    return fail({ kind: 'invalid', field: 'customerId', reason: 'no-access' });
  if (measureLineId !== null && measureLineId !== stored?.measureLineId) {
    const measure = await deps.extras.measure(measureLineId);
    if (measure?.projectId !== quotation.projectId || measure.quotationId === quotationId)
      return fail({ kind: 'invalid', field: 'measureLineId', reason: 'unknown' });
  }
  const extra = { customerId, measureLineId, version: version + 1 };
  return (await deps.extras.save(quotationId, extra, allowed.value.userId, now(deps)))
    ? ok({ extra })
    : stale;
}

/** Makes it an ordinary quotation again; refused once the customer answered a version. */
export async function removeExtra(
  deps: ExtraDeps,
  actor: Actor | null,
  quotationId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const stored = UUID.test(quotationId) ? await deps.extras.get(quotationId) : null;
  if (stored === null) return fail({ kind: 'not-found' });
  if ((await deps.extras.answers(quotationId)).length > 0)
    return fail({ kind: 'conflict', reason: 'answered' });
  return (await deps.extras.unmark(quotationId, stored.version, allowed.value.userId, now(deps)))
    ? ok({ removed: true })
    : stale;
}

/** The customer's approval on paper, of a sent or already accepted version of an extra. */
export async function approveOnPaper(
  deps: ExtraDeps,
  actor: Actor | null,
  revisionId: string,
  raw: unknown,
): Promise<Result<{ readonly answers: readonly ExtraAnswer[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const revision = UUID.test(revisionId) ? await deps.quotations.getRevision(revisionId) : null;
  if (revision === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = versionOf(body['version'], 1);
  if (version === null) return noVersion;
  const day = await today(deps);
  const read = reading(() => ({
    answeredOn: required('answeredOn', pastDay(body, 'answeredOn', day)),
    reference: text(body, 'reference', REFERENCE_MAX),
  }));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  if ((await deps.extras.get(revision.quotationId)) === null)
    return fail({ kind: 'conflict', reason: 'not-an-extra' });
  const answers = await deps.extras.answers(revision.quotationId);
  const stored = answers.find((each) => each.revisionId === revisionId);
  if (stored?.way === 'account') return fail({ kind: 'conflict', reason: 'answered' });
  // The same request again, also once it accepted the version.
  if (stored?.answeredOn === read.fields.answeredOn && stored.reference === read.fields.reference)
    return ok({ answers });
  if (revision.version !== version) return stale;
  if (revision.state !== 'in-review' && revision.state !== 'accepted')
    return fail({ kind: 'conflict', reason: 'invalid-transition' });
  return (await deps.extras.approveOnPaper(
    { id: revisionId, version },
    read.fields,
    allowed.value.userId,
    now(deps),
  ))
    ? ok({ answers: await deps.extras.answers(revision.quotationId) })
    : stale;
}

// --- The customer -----------------------------------------------------------------------------

/** What a customer reads of an extra: never a cost, a margin, the line kinds or the office's names. */
export interface CustomerExtra {
  readonly id: string;
  readonly number: number;
  readonly title: string;
  readonly state: 'in-review' | 'accepted' | 'rejected';
  readonly version: number;
  readonly sentAt: string;
  readonly lines: readonly {
    readonly description: string;
    readonly quantityThousandths: number;
    readonly unit: string;
    readonly unitPriceCents: number;
    readonly taxLabel: string;
    readonly taxRateBasisPoints: number;
    readonly netCents: number;
  }[];
  readonly totals: Pick<QuotationTotals, 'netCents' | 'taxCents' | 'grossCents' | 'byRate'>;
  readonly answer: ShownRevision['answer'];
  /** Of the version, its lines and totals; sent back with the answer. */
  readonly digest: string;
}

async function customerExtra(revision: ShownRevision): Promise<CustomerExtra> {
  const { netCents, taxCents, grossCents, byRate } = quotationTotals(revision.lines);
  const shown = {
    id: revision.id,
    number: revision.number,
    title: revision.title,
    lines: revision.lines.map((line) => ({
      description: line.description,
      quantityThousandths: line.quantityThousandths,
      unit: line.unit,
      unitPriceCents: line.unitPriceCents,
      taxLabel: line.taxLabel,
      taxRateBasisPoints: line.taxRateBasisPoints,
      netCents: line.netCents,
    })),
    totals: { netCents, taxCents, grossCents, byRate },
  };
  return {
    ...shown,
    digest: await sha256Hex(JSON.stringify(shown)),
    // `shown` never returns a draft.
    state: revision.state as CustomerExtra['state'],
    version: revision.version,
    sentAt: revision.sentAt,
    answer: revision.answer,
  };
}

const customerExtras = async (
  deps: CustomerExtraDeps,
  customerId: string,
  projectId: string,
): Promise<CustomerExtra[]> =>
  Promise.all((await deps.extras.shown(customerId, projectId)).map(customerExtra));

/** The extras this customer may answer or answered. Not-found for a project they may not see. */
export async function listCustomerExtras(
  deps: CustomerExtraDeps,
  customer: CustomerActor,
  projectId: string,
): Promise<Result<{ readonly extras: readonly CustomerExtra[] }>> {
  if (
    !UUID.test(projectId) ||
    !(await deps.customerAccess.canSeeProject(customer.customerId, projectId, await today(deps)))
  )
    return fail({ kind: 'not-found' });
  return ok({ extras: await customerExtras(deps, customer.customerId, projectId) });
}

/**
 * The customer's answer to one sent version. The digest is the one the page was shown with; an
 * answer to anything else is refused and nothing is stored. The same answer again returns what is
 * stored; an answer never changes.
 */
export async function answerExtra(
  deps: CustomerExtraDeps,
  customer: CustomerActor,
  revisionId: string,
  raw: unknown,
): Promise<Result<{ readonly extra: CustomerExtra }>> {
  const revision = UUID.test(revisionId) ? await deps.quotations.getRevision(revisionId) : null;
  const quotation =
    revision === null ? null : await deps.quotations.getQuotation(revision.quotationId);
  const day = await today(deps);
  if (
    quotation === null ||
    !(await deps.customerAccess.canSeeProject(customer.customerId, quotation.projectId, day))
  )
    return fail({ kind: 'not-found' });
  const find = async (): Promise<CustomerExtra | undefined> =>
    (await customerExtras(deps, customer.customerId, quotation.projectId)).find(
      (each) => each.id === revisionId,
    );
  const shown = await find();
  if (shown === undefined) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = versionOf(body['version'], 1);
  if (version === null) return noVersion;
  const read = reading(() =>
    required('answer', oneOf(body, 'answer', ['approved', 'refused'] as const)),
  );
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  if (body['digest'] !== shown.digest)
    return fail({ kind: 'conflict', reason: 'changed-since-shown' });
  if (shown.answer !== null)
    return shown.answer.answer === read.fields
      ? ok({ extra: shown })
      : fail({ kind: 'conflict', reason: 'answered' });
  if (shown.version !== version) return stale;
  const stored = await deps.extras.answer(
    customer.customerId,
    { id: revisionId, version },
    { answer: read.fields, answeredOn: day, digest: shown.digest },
    now(deps),
  );
  const after = stored ? await find() : undefined;
  return after === undefined ? stale : ok({ extra: after });
}
