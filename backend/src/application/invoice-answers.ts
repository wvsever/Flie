/**
 * What the company answers to a supplier's invoice (BC124, ADR 0226), for administrators only:
 * contested, with the amount in dispute and the letter, or nothing to object. The browser drafts
 * the letter from the order, the deliveries and the invoice; a person changes and sends it. What is
 * in dispute stays out of what is asked now. Flie sends nothing and calls no day too late.
 */
import { isLocalDate, startOfLocalDay, type LocalDate } from '../domain/dates';
import { isPurchaseId, isVersion } from '../domain/purchases';
import { hasPermission } from '../domain/roles';
import type { SupplierInvoice } from '../domain/supplier-invoices';
import { addDays } from '../domain/timesheets';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor } from './identity-ports';
import { asBody } from './records';
import { fail, ok, type Result } from './result';
import type { SupplierInvoiceStore } from './supplier-invoices';
import { today, type SiteDeps } from './sites';

export const LETTER_MAX = 6000;
/** It only bounds the listing. */
export const ANSWERS_LISTED = 500;

export interface InvoiceAnswerFacts {
  readonly answer: 'agreed' | 'contested';
  /** The day it was sent; null while the letter is a draft. */
  readonly answeredOn: LocalDate | null;
  /** With VAT; null when there is nothing to object. */
  readonly disputedCents: number | null;
  readonly letter: string | null;
  readonly solvedOn: LocalDate | null;
}
export interface InvoiceAnswer extends InvoiceAnswerFacts {
  readonly version: number;
}

/** An invoice that waits for an answer, or has one. */
export interface AnsweredInvoice {
  readonly id: string;
  readonly supplierName: string;
  readonly number: string;
  readonly issuedOn: LocalDate;
  readonly recordedAt: string;
  readonly totalCents: number;
  readonly openCents: number;
  /** What of the open amount is in dispute now. */
  readonly disputedNowCents: number;
  readonly approval: 'open' | 'approved' | null;
  /** Neither approved, settled nor answered for the days the company chose. */
  readonly waiting: boolean;
  readonly answer: Omit<InvoiceAnswer, 'letter'> | null;
}

export interface InvoiceAnswerStore {
  get(invoiceId: string): Promise<InvoiceAnswer | null>;
  /** Waiting ones recorded before `before`, and every one with an answer; latest first. */
  list(before: string, limit: number): Promise<AnsweredInvoice[]>;
  /** False when it is no longer at the version; 0 for an invoice without an answer. */
  save(
    invoiceId: string,
    version: number,
    facts: InvoiceAnswerFacts,
    actorId: string,
    at: string,
  ): Promise<boolean>;
  remove(invoiceId: string, version: number, actorId: string, at: string): Promise<boolean>;
}

export interface InvoiceAnswerDeps extends SiteDeps {
  readonly invoiceAnswers: InvoiceAnswerStore;
  readonly supplierInvoices: Pick<SupplierInvoiceStore, 'get'>;
  readonly choices: Pick<CompanyChoicesStore, 'get'>;
}

export interface InvoiceAnswerView {
  readonly invoice: SupplierInvoice;
  readonly answer: InvoiceAnswer | null;
}

/**
 * Invoices recorded before this moment have waited the days the company chose: recorded on 1 March
 * with eight days, it is reached on 9 March. Empty, which nothing comes before, while that is off.
 */
export const answerThreshold = (days: number, day: LocalDate, timeZone: string): string =>
  days === 0 ? '' : startOfLocalDay(addDays(day, 1 - days), timeZone);

async function invoiceFor(
  deps: InvoiceAnswerDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ actor: Actor; invoice: SupplierInvoice }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const invoice = isPurchaseId(id) ? await deps.supplierInvoices.get(id) : null;
  return invoice?.kind === 'invoice' ? ok({ actor, invoice }) : fail({ kind: 'not-found' });
}

export async function listInvoiceAnswers(
  deps: InvoiceAnswerDeps,
  actor: Actor | null,
): Promise<Result<{ readonly days: number; readonly invoices: readonly AnsweredInvoice[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const [{ invoiceAnswerDays: days }, day, timeZone] = await Promise.all([
    currentChoices(deps.choices),
    today(deps),
    deps.companyTimeZone(),
  ]);
  const before = answerThreshold(days, day, timeZone);
  return ok({ days, invoices: await deps.invoiceAnswers.list(before, ANSWERS_LISTED) });
}

export async function readInvoiceAnswer(
  deps: InvoiceAnswerDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<InvoiceAnswerView>> {
  const found = await invoiceFor(deps, actor, id);
  if (!found.ok) return found;
  return ok({ invoice: found.value.invoice, answer: await deps.invoiceAnswers.get(id) });
}

type Read =
  | { readonly ok: true; readonly facts: InvoiceAnswerFacts }
  | { readonly ok: false; readonly field: string; readonly reason: string };

function readAnswer(
  body: Readonly<Record<string, unknown>>,
  invoice: SupplierInvoice,
  now: LocalDate,
): Read {
  const wrong = (field: string, reason: string): Read => ({ ok: false, field, reason });
  const day = (value: unknown, from: LocalDate): string | null => {
    if (!isLocalDate(value)) return 'date';
    if (value > now) return 'not-after-today';
    return value < from ? 'order' : null;
  };
  const answeredOn = body['answeredOn'] ?? null;
  if (answeredOn !== null) {
    const problem = day(answeredOn, invoice.issuedOn);
    if (problem !== null) return wrong('answeredOn', problem);
  }
  if (body['answer'] === 'agreed')
    return answeredOn === null
      ? wrong('answeredOn', 'required')
      : {
          ok: true,
          facts: {
            answer: 'agreed',
            answeredOn: answeredOn as LocalDate,
            disputedCents: null,
            letter: null,
            solvedOn: null,
          },
        };
  if (body['answer'] !== 'contested') return wrong('answer', 'unknown');
  const { disputedCents } = body;
  if (typeof disputedCents !== 'number' || !Number.isSafeInteger(disputedCents))
    return wrong('disputedCents', 'integer');
  if (disputedCents < 1 || disputedCents > invoice.netCents + invoice.vatCents)
    return wrong('disputedCents', 'range');
  const letter = typeof body['letter'] === 'string' ? body['letter'].trim() : '';
  // Line breaks and tabs only: the text is printed as it is.
  // eslint-disable-next-line no-control-regex
  if (letter === '' || letter.length > LETTER_MAX || /[\u0000-\u0008\u000b-\u001f]/.test(letter))
    return wrong('letter', 'text');
  const solvedOn = body['solvedOn'] ?? null;
  if (solvedOn !== null) {
    if (answeredOn === null) return wrong('solvedOn', 'not-sent');
    const problem = day(solvedOn, answeredOn as LocalDate);
    if (problem !== null) return wrong('solvedOn', problem);
  }
  return {
    ok: true,
    facts: {
      answer: 'contested',
      answeredOn: answeredOn as LocalDate | null,
      disputedCents,
      letter,
      solvedOn: solvedOn as LocalDate | null,
    },
  };
}

const FACTS = ['answer', 'answeredOn', 'disputedCents', 'letter', 'solvedOn'] as const;

/** Records or changes the answer; version 0 for an invoice without one. The same again replays. */
export async function answerInvoice(
  deps: InvoiceAnswerDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<InvoiceAnswerView>> {
  const found = await invoiceFor(deps, actor, id);
  if (!found.ok) return found;
  const { actor: admin, invoice } = found.value;
  const body = asBody(raw);
  const { version } = body;
  if (version !== 0 && !isVersion(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'integer' });
  const read = readAnswer(body, invoice, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const before = await deps.invoiceAnswers.get(id);
  if (
    before?.version === version + 1 &&
    FACTS.every((field) => before[field] === read.facts[field])
  )
    return ok({ invoice, answer: before });
  const at = new Date(deps.clock.now()).toISOString();
  if (!(await deps.invoiceAnswers.save(id, version, read.facts, admin.userId, at)))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ invoice, answer: { ...read.facts, version: version + 1 } });
}

/** Takes back an answer recorded by mistake. */
export async function removeInvoiceAnswer(
  deps: InvoiceAnswerDeps,
  actor: Actor | null,
  id: string,
  version: number,
): Promise<Result<InvoiceAnswerView>> {
  const found = await invoiceFor(deps, actor, id);
  if (!found.ok) return found;
  const at = new Date(deps.clock.now()).toISOString();
  if (
    !(await deps.invoiceAnswers.remove(id, version, found.value.actor.userId, at)) &&
    (await deps.invoiceAnswers.get(id)) !== null
  )
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ invoice: found.value.invoice, answer: null });
}
