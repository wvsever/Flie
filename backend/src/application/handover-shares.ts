/**
 * The handover file shared with the customer (BC40, BC18, ADR 0164). The office's page assembles
 * the dossier in the browser (ADR 0085); sharing keeps the lines as the customer will read them,
 * as a numbered version. Every customer who may see the project today reads the newest version
 * that is not withdrawn, with the one before it, so the page can say what changed. A customer may
 * confirm having received a version, which accepts nothing.
 */
import { reading, refuse, UUID, type Body } from '../domain/record-fields';
import type { AttachedFileStore } from './attached-files';
import type { CustomerAccessPort, CustomerActor } from './customer-ports';
import type { Actor } from './identity-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export const HANDOVER_SECTIONS = [
  'certificates',
  'work',
  'signatures',
  'photos',
  'materials',
  'energy',
  'documents',
  'snags',
] as const;
export type HandoverSection = (typeof HANDOVER_SECTIONS)[number];
export const LINES_PER_SHARE = 2000;
export const SHARES_PER_PROJECT = 50;
/** What a share may weigh: one row of the database holds it. */
export const SHARE_MAX_BYTES = 1_000_000;
const MAX = { key: 260, name: 2300, state: 40, detail: 600 } as const;

export interface HandoverLine {
  readonly section: HandoverSection;
  readonly key: string;
  readonly name: string;
  readonly state: string;
  readonly detail: string;
}
export interface HandoverContent {
  readonly sections: readonly HandoverSection[];
  readonly lines: readonly HandoverLine[];
}
export interface HandoverShare {
  readonly id: string;
  readonly number: number;
  readonly sharedAt: string;
  readonly withdrawnAt: string | null;
  readonly lineCount: number;
}
export interface HandoverReceipt {
  readonly shareId: string;
  readonly customerName: string;
  readonly receivedAt: string;
}
export interface SharedHandover extends HandoverContent {
  readonly id: string;
  readonly number: number;
  readonly sharedAt: string;
}

export interface HandoverShareStore {
  /** Newest first. */
  list(projectId: string): Promise<{ shares: HandoverShare[]; receipts: HandoverReceipt[] }>;
  get(id: string): Promise<(HandoverContent & HandoverShare & { projectId: string }) | null>;
  /** Under the project's next number; 'refused' when the id exists or the project is archived. */
  add(
    share: HandoverContent & { readonly id: string; readonly projectId: string },
    actorId: string,
    at: string,
  ): Promise<'added' | 'refused'>;
  withdraw(id: string, actorId: string, at: string): Promise<boolean>;
  /** The newest two versions that are not withdrawn, newest first. */
  latest(projectId: string): Promise<SharedHandover[]>;
  receivedAt(shareId: string, customerId: string): Promise<string | null>;
  /** Once per customer and version; a repeat changes nothing. */
  receive(shareId: string, customerId: string, at: string): Promise<void>;
}

export interface HandoverShareDeps extends SiteDeps {
  readonly handovers: HandoverShareStore;
}
export interface CustomerHandoverDeps extends HandoverShareDeps {
  readonly customerAccess: CustomerAccessPort;
  readonly attached: Pick<AttachedFileStore, 'of'>;
}

/** The documents a shared file names (ADR 0188): the line about one holds its id as the key. */
export const sharedDocumentIds = (lines: readonly HandoverLine[]): string[] =>
  lines
    .filter(({ section, key }) => section === 'documents' && UUID.test(key))
    .map(({ key }) => key);

const now = (deps: SiteDeps): string => new Date(deps.clock.now()).toISOString();

function readContent(body: Body): HandoverContent {
  const chosen: unknown = body['sections'];
  if (!Array.isArray(chosen) || chosen.length === 0) return refuse('sections', 'required');
  // In one fixed order, each once.
  const sections = HANDOVER_SECTIONS.filter((section) => chosen.includes(section));
  if (sections.length !== chosen.length) return refuse('sections', 'unknown');
  const raw: unknown = body['lines'];
  if (!Array.isArray(raw) || raw.length === 0) return refuse('lines', 'required');
  if (raw.length > LINES_PER_SHARE) return refuse('lines', 'too-many-lines');
  const seen = new Set<string>();
  const lines = raw.map((each: unknown, index): HandoverLine => {
    const line = asBody(each);
    const field = `lines[${String(index)}]`;
    const section = sections.find((one) => one === line['section']);
    if (section === undefined) return refuse(`${field}.section`, 'unknown');
    const text = (name: keyof typeof MAX, empty = false): string => {
      const value = line[name];
      return typeof value === 'string' && value.length <= MAX[name] && (empty || value !== '')
        ? value
        : refuse(`${field}.${name}`, 'length');
    };
    const read = {
      section,
      key: text('key'),
      name: text('name'),
      state: text('state'),
      detail: text('detail', true),
    };
    if (seen.has(`${section}/${read.key}`)) return refuse(`${field}.key`, 'duplicate');
    seen.add(`${section}/${read.key}`);
    return read;
  });
  if (new TextEncoder().encode(JSON.stringify(lines)).length > SHARE_MAX_BYTES)
    return refuse('lines', 'too-large');
  return { sections, lines };
}

// --- The office -------------------------------------------------------------------------------

export async function listHandoverShares(
  deps: HandoverShareDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<{ shares: HandoverShare[]; receipts: HandoverReceipt[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(projectId) || (await deps.store.getProject(projectId)) === null)
    return fail({ kind: 'not-found' });
  return ok(await deps.handovers.list(projectId));
}

const summary = (share: HandoverShare): HandoverShare => ({
  id: share.id,
  number: share.number,
  sharedAt: share.sharedAt,
  withdrawnAt: share.withdrawnAt,
  lineCount: share.lineCount,
});

/** Shares a version under an id the browser chose; the same request again returns what is stored. */
export async function shareHandover(
  deps: HandoverShareDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<{ readonly share: HandoverShare; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const project = UUID.test(projectId) ? await deps.store.getProject(projectId) : null;
  if (project === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = reading(() => readContent(body));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const existing = await deps.handovers.get(id);
  if (existing !== null)
    return existing.projectId === projectId &&
      JSON.stringify([existing.sections, existing.lines]) ===
        JSON.stringify([read.fields.sections, read.fields.lines])
      ? ok({ share: summary(existing), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (project.state === 'archived') return fail({ kind: 'conflict', reason: 'project-archived' });
  if ((await deps.handovers.list(projectId)).shares.length >= SHARES_PER_PROJECT)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const added = await deps.handovers.add(
    { ...read.fields, id, projectId },
    allowed.value.userId,
    now(deps),
  );
  const stored = added === 'added' ? await deps.handovers.get(id) : null;
  return stored === null
    ? fail({ kind: 'conflict', reason: 'mutation-reused' })
    : ok({ share: summary(stored), replayed: false });
}

/**
 * Customers stop seeing it at once and its lines are deleted, so a text shared by mistake is gone.
 * Withdrawing a withdrawn version returns it unchanged.
 */
export async function withdrawHandover(
  deps: HandoverShareDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly share: HandoverShare }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (UUID.test(id)) await deps.handovers.withdraw(id, allowed.value.userId, now(deps));
  const stored = UUID.test(id) ? await deps.handovers.get(id) : null;
  return stored === null ? fail({ kind: 'not-found' }) : ok({ share: summary(stored) });
}

// --- The customer -----------------------------------------------------------------------------

export interface CustomerHandover {
  readonly handover:
    | (SharedHandover & {
        readonly receivedAt: string | null;
        /** The documents in it that can still be opened. */
        readonly documents: readonly string[];
      })
    | null;
  /** The version shared before it, to say what changed. */
  readonly previous: Pick<SharedHandover, 'number' | 'lines'> | null;
}

export async function getCustomerHandover(
  deps: CustomerHandoverDeps,
  customer: CustomerActor,
  projectId: string,
): Promise<Result<CustomerHandover>> {
  if (
    !UUID.test(projectId) ||
    !(await deps.customerAccess.canSeeProject(customer.customerId, projectId, await today(deps)))
  )
    return fail({ kind: 'not-found' });
  const [current, before] = await deps.handovers.latest(projectId);
  if (current === undefined) return ok({ handover: null, previous: null });
  const named = sharedDocumentIds(current.lines);
  const files =
    named.length === 0 ? [] : await deps.attached.of({ kind: 'project', id: projectId });
  return ok({
    handover: {
      ...current,
      receivedAt: await deps.handovers.receivedAt(current.id, customer.customerId),
      documents: files
        .filter((file) => file.state === 'stored' && named.includes(file.id))
        .map(({ id }) => id),
    },
    previous: before === undefined ? null : { number: before.number, lines: before.lines },
  });
}

/** "I have received this": only for the version shown now, and only once. */
export async function receiveHandover(
  deps: CustomerHandoverDeps,
  customer: CustomerActor,
  id: string,
): Promise<Result<{ readonly receivedAt: string }>> {
  const share = UUID.test(id) ? await deps.handovers.get(id) : null;
  if (
    share?.withdrawnAt !== null ||
    !(await deps.customerAccess.canSeeProject(
      customer.customerId,
      share.projectId,
      await today(deps),
    ))
  )
    return fail({ kind: 'not-found' });
  const earlier = await deps.handovers.receivedAt(id, customer.customerId);
  if (earlier !== null) return ok({ receivedAt: earlier });
  if ((await deps.handovers.latest(share.projectId))[0]?.id !== id)
    return fail({ kind: 'conflict', reason: 'changed-since-shown' });
  await deps.handovers.receive(id, customer.customerId, now(deps));
  const receivedAt = await deps.handovers.receivedAt(id, customer.customerId);
  return receivedAt === null ? fail({ kind: 'not-found' }) : ok({ receivedAt });
}
