/**
 * Renovation premium sheet of an invoice (BC17, ADR 0088). Administrators only, reads included.
 * The browser works out what a region asks and what is missing; the server keeps the facts, and
 * the sheet as printed once it is issued. Nothing is applied for, signed, computed or refused.
 */
import {
  EMPTY_PREMIUM_SHEET,
  readPremiumContent,
  readPremiumFacts,
  samePremiumFacts,
  type PremiumContent,
  type PremiumFacts,
  type PremiumLine,
  type PremiumSheet,
} from '../domain/premium-sheets';
import { hasPermission } from '../domain/roles';
import type { SiteRegion } from '../domain/sites';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';

export interface PremiumInvoice {
  readonly id: string;
  readonly projectId: string;
  readonly kind: 'invoice' | 'credit-note';
  readonly state: 'draft' | 'issued';
  readonly lineIds: readonly string[];
}

export interface PremiumCertificate {
  readonly number: string;
  readonly label: string;
  readonly workerName: string;
  readonly validUntil: string | null;
}

/** What Flie already holds about the invoice's project, offered so nobody types it again. */
export interface PremiumSources {
  readonly sites: readonly {
    readonly id: string;
    readonly label: string;
    readonly address: string;
    readonly region: SiteRegion | null;
  }[];
  readonly declarations: readonly {
    readonly worksiteId: string;
    readonly reference: string;
    readonly startsOn: string;
  }[];
  readonly orders: readonly {
    readonly id: string;
    readonly worksiteId: string;
    readonly title: string;
    readonly plannedOn: string;
  }[];
  readonly photos: readonly {
    readonly id: string;
    readonly orderId: string;
    readonly worksiteId: string;
    readonly orderTitle: string;
    readonly addedAt: string;
  }[];
  /**
   * Workers' recorded certificates with a number, only while the company chose it (ADR 0211). The
   * office picks one; the name is for the office and is never printed.
   */
  readonly certificates?: readonly PremiumCertificate[];
  /** Per invoice line that bills a quotation line: the product facts typed there (ADR 0166). */
  readonly quoted: Readonly<Record<string, PremiumLine>>;
}

export interface PremiumStatement {
  readonly id: string;
  readonly rulesVersion: number;
  readonly content: PremiumContent;
  readonly issuedAt: string;
}

export interface PremiumSheetStore {
  invoice(id: string): Promise<PremiumInvoice | null>;
  get(invoiceId: string): Promise<PremiumSheet | null>;
  /** Creates (expected version 0) or updates; false when the stored version no longer matches. */
  save(
    actorId: string,
    invoiceId: string,
    facts: PremiumFacts,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  sources(projectId: string): Promise<Omit<PremiumSources, 'quoted' | 'certificates'>>;
  quoted(invoiceId: string): Promise<PremiumSources['quoted']>;
  certificates(): Promise<readonly PremiumCertificate[]>;
  statements(invoiceId: string): Promise<readonly PremiumStatement[]>;
  statement(id: string): Promise<(PremiumStatement & { readonly invoiceId: string }) | null>;
  /** False when the sheet moved on from `sheetVersion`, or the id was used meanwhile. */
  issue(
    actorId: string,
    invoiceId: string,
    sheetVersion: number,
    statement: PremiumStatement,
  ): Promise<boolean>;
}

export interface PremiumSheetDeps extends Pick<CompanyChoicesDeps, 'choices'> {
  readonly premiums: PremiumSheetStore;
  readonly clock: Clock;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** Statements kept per invoice; far above any real use, and it bounds one read. */
const MAX_STATEMENTS = 20;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const whole = (raw: unknown, min: number): raw is number =>
  typeof raw === 'number' && Number.isSafeInteger(raw) && raw >= min;

/** The invoice, for an administrator; a credit note has no premium sheet. */
async function open(
  deps: PremiumSheetDeps,
  actor: Actor | null,
  invoiceId: string,
): Promise<Result<{ readonly actor: Actor; readonly invoice: PremiumInvoice }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'invoices:manage')) return fail({ kind: 'not-found' });
  const invoice = UUID.test(invoiceId) ? await deps.premiums.invoice(invoiceId) : null;
  return invoice === null || invoice.kind !== 'invoice'
    ? fail({ kind: 'not-found' })
    : ok({ actor, invoice });
}

export async function getPremiumSheet(
  deps: PremiumSheetDeps,
  actor: Actor | null,
  invoiceId: string,
): Promise<
  Result<{
    readonly sheet: PremiumSheet;
    readonly sources: PremiumSources;
    readonly statements: readonly PremiumStatement[];
  }>
> {
  const opened = await open(deps, actor, invoiceId);
  if (!opened.ok) return opened;
  const [sheet, sources, quoted, statements] = await Promise.all([
    deps.premiums.get(invoiceId),
    deps.premiums.sources(opened.value.invoice.projectId),
    deps.premiums.quoted(invoiceId),
    deps.premiums.statements(invoiceId),
  ]);
  const { premiumCertificates } = await currentChoices(deps.choices);
  return ok({
    sheet: sheet ?? EMPTY_PREMIUM_SHEET,
    sources: {
      ...sources,
      quoted,
      ...(premiumCertificates ? { certificates: await deps.premiums.certificates() } : {}),
    },
    statements,
  });
}

/** Saves the whole sheet against the version read; the same request again returns the record. */
export async function savePremiumSheet(
  deps: PremiumSheetDeps,
  actor: Actor | null,
  invoiceId: string,
  raw: unknown,
): Promise<Result<PremiumSheet>> {
  const opened = await open(deps, actor, invoiceId);
  if (!opened.ok) return opened;
  const { invoice } = opened.value;
  const body = asBody(raw);
  const version = body['version'];
  if (!whole(version, 0)) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const facts = readPremiumFacts(body, invoice.lineIds);
  if ('field' in facts) return fail({ kind: 'invalid', ...facts });
  if (facts.worksiteId !== null) {
    const { sites } = await deps.premiums.sources(invoice.projectId);
    if (!sites.some((site) => site.id === facts.worksiteId))
      return fail({ kind: 'invalid', field: 'worksiteId', reason: 'other-project' });
  }
  const current = (await deps.premiums.get(invoiceId)) ?? EMPTY_PREMIUM_SHEET;
  if (
    samePremiumFacts(current, facts) &&
    (current.version === version || current.version === version + 1)
  )
    return ok(current);
  if (current.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  const saved = await deps.premiums.save(
    opened.value.actor.userId,
    invoiceId,
    facts,
    version,
    deps.clock.now(),
  );
  return saved
    ? ok({ ...facts, version: version + 1 })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/**
 * Keeps the sheet as printed, for an issued invoice. It is never changed afterwards: a new rule
 * version or a corrected fact makes another statement. Gaps do not stop it; the sheet names them.
 */
export async function issuePremiumStatement(
  deps: PremiumSheetDeps,
  actor: Actor | null,
  invoiceId: string,
  raw: unknown,
): Promise<Result<{ readonly statement: PremiumStatement; readonly replayed: boolean }>> {
  const opened = await open(deps, actor, invoiceId);
  if (!opened.ok) return opened;
  const body = asBody(raw);
  const { id, sheetVersion, rulesVersion } = body;
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'id' });
  if (!whole(sheetVersion, 1))
    return fail({ kind: 'invalid', field: 'sheetVersion', reason: 'required' });
  if (!whole(rulesVersion, 1))
    return fail({ kind: 'invalid', field: 'rulesVersion', reason: 'required' });
  const content = readPremiumContent(body['content']);
  if (content === null) return fail({ kind: 'invalid', field: 'content', reason: 'shape' });

  const stored = await deps.premiums.statement(id);
  if (stored !== null) {
    const { invoiceId: storedFor, ...statement } = stored;
    return storedFor === invoiceId && JSON.stringify(stored.content) === JSON.stringify(content)
      ? ok({ statement, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  if (opened.value.invoice.state !== 'issued')
    return fail({ kind: 'conflict', reason: 'not-issued' });
  if ((await deps.premiums.statements(invoiceId)).length >= MAX_STATEMENTS)
    return fail({ kind: 'conflict', reason: 'too-many-statements' });
  const statement = { id, rulesVersion, content, issuedAt: deps.clock.now() };
  return (await deps.premiums.issue(opened.value.actor.userId, invoiceId, sheetVersion, statement))
    ? ok({ statement, replayed: false })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}
