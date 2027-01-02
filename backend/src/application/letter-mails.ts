/**
 * Letters an administrator e-mails from Flie through the installation's mail provider (ADR 0190):
 * the invitation to look at the street and the notice of access for the client to sign (BC54), the papers about a complaint (BC64), the reminder
 * of an invoice and the letter with interest and costs (BC66), a quotation and the question about it (BC69),
 * the reminder that a maintenance contract renews (BC76), an order to a supplier (BC13) and a
 * subcontractor's snags on one site or on all of them (BC19), the reservation to a carrier (BC116),
 * the letter that contests a supplier's invoice (BC124) the one that says service is due (BC57)
 * and the one about the bad-weather days of a private contract's term (BC97). Anyone else gets 404. Nothing goes out by itself: a person presses send
 * for one letter to one address, with one more address in copy at most. It works only while the
 * company choice `letterMails` is on and a provider is configured. A letter is written down before
 * the provider is called; without an answer nobody claims that it was sent.
 */
import type { LocalDate } from '../domain/dates';
import { ENTRIES_PER_INVOICE } from '../domain/customer-payments';
import {
  ALSO_INVOICES_MAX,
  LETTERS_PER_DAY,
  readLetter,
  readLetterKind,
  type LetterFields,
  type LetterKind,
} from '../domain/letter-mails';
import { hasPermission } from '../domain/roles';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import type { MailFailure, MailSender } from './mail-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export type LetterState = 'unconfirmed' | 'sent' | 'failed';

export interface LetterMail extends LetterFields {
  readonly id: string;
  readonly kind: LetterKind;
  /** The site, complaint, invoice, quotation version, maintenance contract, notice, order, company,
   * delivery, supplier's invoice, appliance or project it is about. */
  readonly subjectId: string;
  /** The company the snag list of a site goes to; null for every other kind. */
  readonly companyId: string | null;
  /** The other late invoices a payment reminder names; empty for every other kind. */
  readonly alsoInvoiceIds: readonly string[];
  readonly provider: string;
  readonly state: LetterState;
  readonly failure: MailFailure | null;
  readonly createdAt: string;
  readonly updatedAt: string;
}
export interface StoredLetterMail extends LetterMail {
  readonly providerMessageId: string | null;
}

/** What decides whether a letter about a record may go now. */
export interface LetterFacts {
  /** The site is archived, the order is closed or cancelled, the quotation no longer waits, the company has nothing left to fix, the supplier brought the goods
   * itself, the invoice has no open contest, the appliance is out of service, the project has no private term to write about, the contract will not renew, or the law
   * lets the company ask no interest or costs yet. */
  readonly closed: boolean;
  /** For an invoice only. */
  readonly disputed: boolean;
  readonly askableCents: number;
  readonly entries: number;
  /** False when a reminder names invoices of different customers. */
  readonly sameCustomer: boolean;
}

/** The record a letter is about; a site's snag list also needs the company that has to fix the snags. */
export interface LetterSubject {
  readonly kind: LetterKind;
  readonly subjectId: string;
  readonly companyId: string | null;
  /** For a payment reminder only: the other invoices in it. */
  readonly alsoInvoiceIds: readonly string[];
}

export interface LetterMailStore {
  /** Null when there is no such record, or one of several. `on` is the company's day. */
  facts(about: LetterSubject, on: LocalDate): Promise<LetterFacts | null>;
  /** The address to propose; null when none is certain. `on` is the company's day. */
  suggested(about: LetterSubject, on: LocalDate): Promise<string | null>;
  /** Newest first. */
  list(about: LetterSubject): Promise<LetterMail[]>;
  get(id: string): Promise<StoredLetterMail | null>;
  countSince(at: string): Promise<number>;
  /** Writes an unconfirmed letter and its audit event; false when the id is taken. */
  add(value: StoredLetterMail, actorId: string): Promise<boolean>;
  /**
   * Writes the provider's answer over an unconfirmed letter. A reminder that was sent is recorded
   * on its invoices or contract in the same step. False when the letter was no longer unconfirmed.
   */
  answer(value: StoredLetterMail, actorId: string): Promise<boolean>;
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

/** Why a letter about a closed record does not go. */
const CLOSED: Readonly<Record<LetterKind, string>> = {
  'street-invitation': 'site-archived',
  'after-sales': 'site-archived',
  'payment-reminder': 'nothing-open',
  'quotation-question': 'not-waiting',
  'contract-renewal': 'not-renewing',
  'late-claim': 'no-claim',
  'access-notice': 'site-archived',
  'purchase-order': 'order-closed',
  'snag-list': 'no-snags',
  'company-snags': 'no-snags',
  quotation: 'not-waiting',
  'carrier-reservation': 'no-carrier',
  'invoice-contest': 'not-contested',
  'service-due': 'appliance-ended',
  'contract-term': 'no-term',
};

export interface LetterMailDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly letters: LetterMailStore;
  /** Null when the installation has no provider, or in demo mode. */
  readonly mail: MailSender | null;
}

export interface LetterMails {
  readonly enabled: boolean;
  /** The address letters go out from; null while no provider is configured. */
  readonly from: string | null;
  readonly suggested: string | null;
  readonly mails: readonly LetterMail[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const DAY_MS = 86_400_000;
const nowOf = (deps: SiteDeps): string => new Date(deps.clock.now()).toISOString();

/** The record a request names, or why it names none. */
function readSubject(
  kind: LetterKind,
  subjectId: unknown,
  companyId: unknown,
  also: unknown = null,
): Result<LetterSubject> {
  if (typeof subjectId !== 'string' || !UUID.test(subjectId)) return fail({ kind: 'not-found' });
  const others: readonly unknown[] | null =
    also === undefined || also === null ? [] : Array.isArray(also) ? also : null;
  const ids = others?.filter((id): id is string => typeof id === 'string' && UUID.test(id)) ?? [];
  if (
    others === null ||
    ids.length !== others.length ||
    ids.length > ALSO_INVOICES_MAX ||
    new Set([subjectId, ...ids]).size !== ids.length + 1 ||
    (ids.length > 0 && kind !== 'payment-reminder')
  )
    return fail({ kind: 'invalid', field: 'alsoInvoiceIds', reason: 'unknown' });
  if (kind === 'snag-list')
    return typeof companyId === 'string' && UUID.test(companyId)
      ? ok({ kind, subjectId, companyId, alsoInvoiceIds: [] })
      : fail({ kind: 'not-found' });
  return companyId === undefined || companyId === null
    ? ok({ kind, subjectId, companyId: null, alsoInvoiceIds: ids })
    : fail({ kind: 'invalid', field: 'companyId', reason: 'unknown' });
}

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'invoices:manage') ? ok(actor) : fail({ kind: 'not-found' });
}

const shown = (value: LetterMail): LetterMail => ({
  id: value.id,
  kind: value.kind,
  subjectId: value.subjectId,
  companyId: value.companyId,
  alsoInvoiceIds: value.alsoInvoiceIds,
  recipient: value.recipient,
  copyTo: value.copyTo,
  subject: value.subject,
  text: value.text,
  writtenOn: value.writtenOn,
  provider: value.provider,
  state: value.state,
  failure: value.failure,
  createdAt: value.createdAt,
  updatedAt: value.updatedAt,
});

export async function listLetterMails(
  deps: LetterMailDeps,
  actor: Actor | null,
  rawKind: string | null,
  subjectId: string | null,
  companyId: string | null,
): Promise<Result<LetterMails>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const kind = readLetterKind(rawKind);
  if (kind === null) return fail({ kind: 'invalid', field: 'kind', reason: 'unknown' });
  const about = readSubject(kind, subjectId, companyId);
  if (!about.ok) return about;
  if (!(await currentChoices(deps.choices)).letterMails)
    return ok({ enabled: false, from: null, suggested: null, mails: [] });
  const on = await today(deps);
  if ((await deps.letters.facts(about.value, on)) === null) return fail({ kind: 'not-found' });
  const [suggested, mails] = await Promise.all([
    deps.letters.suggested(about.value, on),
    deps.letters.list(about.value),
  ]);
  return ok({ enabled: true, from: deps.mail?.from ?? null, suggested, mails });
}

/** The provider, when a letter of this kind about this record may go now. */
async function mayGo(deps: LetterMailDeps, about: LetterSubject): Promise<Result<MailSender>> {
  const { kind } = about;
  const facts = await deps.letters.facts(about, await today(deps));
  if (facts === null) return fail({ kind: 'not-found' });
  const choices = await currentChoices(deps.choices);
  /** The register each letter belongs to. */
  const registers: Readonly<Record<LetterKind, boolean>> = {
    'street-invitation': choices.neighbourPhotos,
    'after-sales': choices.afterSales,
    'payment-reminder': choices.customerPayments,
    'quotation-question': true,
    quotation: true,
    'contract-renewal': choices.maintenanceRegister,
    'late-claim': choices.customerPayments,
    'access-notice': choices.neighbourPhotos,
    'purchase-order': true,
    'snag-list': true,
    'company-snags': true,
    'carrier-reservation': true,
    'invoice-contest': true,
    'service-due': choices.maintenanceRegister,
    'contract-term': true,
  };
  if (!choices.letterMails || !registers[kind])
    return fail({ kind: 'conflict', reason: 'switched-off' });
  if (deps.mail === null) return fail({ kind: 'conflict', reason: 'mail-not-configured' });
  // An invoice can be both; the dispute is what the office must hear first.
  if (kind === 'late-claim' && facts.disputed)
    return fail({ kind: 'conflict', reason: 'disputed' });
  if (!facts.sameCustomer)
    return fail({ kind: 'invalid', field: 'alsoInvoiceIds', reason: 'other-customer' });
  if (facts.closed) return fail({ kind: 'conflict', reason: CLOSED[kind] });
  if (kind === 'payment-reminder') {
    if (facts.disputed) return fail({ kind: 'conflict', reason: 'disputed' });
    if (facts.askableCents <= 0) return fail({ kind: 'conflict', reason: 'nothing-open' });
    // The reminder is recorded on the invoice once it was sent, so there must be room for it.
    if (facts.entries >= ENTRIES_PER_INVOICE)
      return fail({ kind: 'conflict', reason: 'too-many-records' });
  }
  return ok(deps.mail);
}

/** Calls the provider and writes its answer down. Only a clear refusal ends a letter as failed. */
async function deliver(
  deps: LetterMailDeps,
  mail: MailSender,
  actor: Actor,
  letter: StoredLetterMail,
): Promise<Result<LetterMail>> {
  const result = await mail.send({
    from: mail.from,
    to: letter.recipient,
    cc: letter.copyTo,
    subject: letter.subject,
    text: letter.text,
    attachments: [],
    idempotencyKey: letter.id,
  });
  const next: StoredLetterMail = {
    ...letter,
    updatedAt: nowOf(deps),
    ...(result.ok
      ? { state: 'sent', failure: null, providerMessageId: result.messageId }
      : {
          state: result.reason === 'unavailable' ? 'unconfirmed' : 'failed',
          failure: result.reason,
        }),
  };
  if (await deps.letters.answer(next, actor.userId)) return ok(shown(next));
  // Another request had the provider's answer first.
  const latest = await deps.letters.get(letter.id);
  return latest === null ? fail({ kind: 'not-found' }) : ok(shown(latest));
}

export async function sendLetterMail(
  deps: LetterMailDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly mail: LetterMail; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>;
  const { id } = body;
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const kind = readLetterKind(body['kind']);
  if (kind === null) return fail({ kind: 'invalid', field: 'kind', reason: 'unknown' });
  const about = readSubject(kind, body['subjectId'], body['companyId'], body['alsoInvoiceIds']);
  if (!about.ok) return about;
  const read = readLetter(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { fields } = read;

  // A repeated request answers what became of the first one and sends nothing.
  const replay = (stored: StoredLetterMail | null): Result<{ mail: LetterMail; replayed: true }> =>
    stored !== null &&
    stored.kind === kind &&
    stored.subjectId === about.value.subjectId &&
    stored.companyId === about.value.companyId &&
    stored.alsoInvoiceIds.join() === about.value.alsoInvoiceIds.join() &&
    stored.recipient === fields.recipient &&
    stored.copyTo === fields.copyTo &&
    stored.subject === fields.subject &&
    stored.text === fields.text
      ? ok({ mail: shown(stored), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const existing = await deps.letters.get(id);
  if (existing !== null) return replay(existing);

  const mail = await mayGo(deps, about.value);
  if (!mail.ok) return mail;
  if (fields.writtenOn !== (await today(deps)))
    return fail({ kind: 'conflict', reason: 'other-day' });
  const dayAgo = new Date(Date.parse(deps.clock.now()) - DAY_MS).toISOString();
  if ((await deps.letters.countSince(dayAgo)) >= LETTERS_PER_DAY)
    return fail({ kind: 'conflict', reason: 'too-many-mails' });
  const at = nowOf(deps);
  const letter: StoredLetterMail = {
    id,
    ...about.value,
    ...fields,
    provider: mail.value.provider,
    state: 'unconfirmed',
    failure: null,
    providerMessageId: null,
    createdAt: at,
    updatedAt: at,
  };
  if (!(await deps.letters.add(letter, allowed.value.userId)))
    return replay(await deps.letters.get(id));
  const sent = await deliver(deps, mail.value, allowed.value, letter);
  return sent.ok ? ok({ mail: sent.value, replayed: false }) : sent;
}

/**
 * Offers a letter without an answer again, the same text under the same id. Only on the day it was
 * written: its date and its term would no longer be right, and the provider forgets the id.
 */
export async function retryLetterMail(
  deps: LetterMailDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<LetterMail>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const letter = UUID.test(id) ? await deps.letters.get(id) : null;
  if (letter === null) return fail({ kind: 'not-found' });
  if (letter.state !== 'unconfirmed') return ok(shown(letter));
  const mail = await mayGo(deps, letter);
  if (!mail.ok) return mail;
  if (mail.value.provider !== letter.provider)
    return fail({ kind: 'conflict', reason: 'other-provider' });
  if (letter.writtenOn !== (await today(deps)))
    return fail({ kind: 'conflict', reason: 'other-day' });
  return deliver(deps, mail.value, allowed.value, letter);
}

/** Forgets a letter and its address, also while the choice is off. It takes nothing back. */
export async function removeLetterMail(
  deps: LetterMailDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(id) && (await deps.letters.remove(id, allowed.value.userId, nowOf(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
