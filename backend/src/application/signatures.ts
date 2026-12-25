/**
 * Customer signatures on completed work orders (E1, ADR 0027). The server stores a signature
 * only for the order version and summary the customer was shown, with a snapshot of the order
 * and its digest. A signature never changes; a later completion needs a new one.
 */
import { composeCopyMail, drawingSvg, mailLanguage, strokePath } from '../domain/signature-mail';
import {
  canonicalSummary,
  readEmail,
  readSignerName,
  readStrokes,
  summaryMaterials,
  type ShownSummary,
} from '../domain/signatures';
import type { Actor } from './identity-ports';
import type { MailFailure, MailSender } from './mail-ports';
import type { MaterialStore } from './materials';
import { fail, ok, type Result } from './result';
import { visibleOrder, type WorkOrderDeps } from './work-orders';
import type { WorkOrder } from './work-order-ports';

export interface Signature {
  readonly id: string;
  readonly workOrderId: string;
  readonly orderVersion: number;
  readonly signerName: string;
  readonly strokes: string;
  readonly snapshot: string;
  readonly digest: string;
  readonly capturedBy: string;
  readonly signedAt: string;
  /** The customer's address for their copy (ADR 0028); null when none was given. */
  readonly signerEmail: string | null;
}

/** A copy e-mailed from the server (ADR 0028). */
export interface SignatureEmail {
  readonly id: string;
  readonly signatureId: string;
  readonly workOrderId: string;
  readonly recipient: string;
  readonly state: 'sent' | 'failed';
  readonly provider: string;
  readonly providerMessageId: string | null;
  readonly error: MailFailure | null;
  readonly requestedBy: string;
  readonly requestedAt: string;
}

export interface SignatureStore {
  get(id: string): Promise<Signature | null>;
  /** The order's signatures, oldest first, with the name of who handed over the phone. */
  listForOrder(workOrderId: string): Promise<(Signature & { capturedByName: string })[]>;
  /** The version the order had when it was last completed; null if it never was. */
  lastCompletedVersion(workOrderId: string): Promise<number | null>;
  /** Stored photo checksums of the order, oldest first. */
  photoChecksums(workOrderId: string): Promise<string[]>;
  /** Inserts the signature and its audit event; 'duplicate' when the id or version is taken. */
  create(signature: Signature): Promise<'created' | 'duplicate'>;
  /** The address of the last signature at the site that had one, to suggest it again. */
  lastEmailAtSite(worksiteId: string): Promise<string | null>;
  getEmail(id: string): Promise<SignatureEmail | null>;
  /** The order's e-mailed copies, oldest first. */
  listEmails(workOrderId: string): Promise<SignatureEmail[]>;
  /** Records a send and its audit event; false when the id exists. */
  recordEmail(email: SignatureEmail): Promise<boolean>;
}

export interface SignatureDeps extends WorkOrderDeps {
  readonly signatures: SignatureStore;
  readonly materials: MaterialStore;
  /** The configured mail provider; null when the installation has none, or in demo mode. */
  readonly mail: MailSender | null;
  readonly companyName: () => Promise<string>;
}

export interface SignatureView {
  readonly id: string;
  readonly orderVersion: number;
  readonly signerName: string;
  readonly strokes: string;
  readonly digest: string;
  readonly signedAt: string;
  readonly capturedByName: string;
  /** True while the order's last completion is the version that was signed. */
  readonly current: boolean;
  readonly signerEmail: string | null;
  /** Copies e-mailed from the server, oldest first. */
  readonly emails: readonly {
    readonly id: string;
    readonly recipient: string;
    readonly state: 'sent' | 'failed';
    readonly error: MailFailure | null;
    readonly requestedAt: string;
  }[];
}

export interface SignatureList {
  readonly signatures: readonly SignatureView[];
  /** The last address given at this site, to suggest on the signing screen. */
  readonly suggestedEmail: string | null;
  /** Whether the installation can e-mail copies from the server. */
  readonly serverMail: boolean;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const DIGEST = /^[0-9a-f]{64}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

export async function sha256Hex(text: string): Promise<string> {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function views(
  rows: readonly (Signature & { capturedByName: string })[],
  lastCompleted: number | null,
  emails: readonly SignatureEmail[] = [],
): SignatureView[] {
  return rows.map((row) => ({
    signerEmail: row.signerEmail,
    emails: emails
      .filter((email) => email.signatureId === row.id)
      .map((email) => ({
        id: email.id,
        recipient: email.recipient,
        state: email.state,
        error: email.error,
        requestedAt: email.requestedAt,
      })),
    id: row.id,
    orderVersion: row.orderVersion,
    signerName: row.signerName,
    strokes: row.strokes,
    digest: row.digest,
    signedAt: row.signedAt,
    capturedByName: row.capturedByName,
    current: row.orderVersion === lastCompleted,
  }));
}

export async function listSignatures(
  deps: SignatureDeps,
  actor: Actor | null,
  workOrderId: string,
): Promise<Result<SignatureList>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order } = found.value;
  const [rows, last, emails, suggestedEmail] = await Promise.all([
    deps.signatures.listForOrder(order.id),
    deps.signatures.lastCompletedVersion(order.id),
    deps.signatures.listEmails(order.id),
    deps.signatures.lastEmailAtSite(order.worksiteId),
  ]);
  return ok({
    signatures: views(rows, last, emails),
    suggestedEmail,
    serverMail: deps.mail !== null,
  });
}

/** What the customer was shown, as the server stores it. */
async function summaryOf(deps: SignatureDeps, order: WorkOrder): Promise<ShownSummary> {
  const rows = await deps.materials.listForOrder(order.id);
  return {
    title: order.title,
    description: order.description,
    completionNote: order.completionNote,
    materials: summaryMaterials(rows),
  };
}

/**
 * Stores a customer's signature for the version and summary they were shown. The id is chosen
 * by the browser: the same request again returns the stored signature.
 */
export async function signWorkOrder(
  deps: SignatureDeps,
  actor: Actor | null,
  workOrderId: string,
  raw: unknown,
): Promise<Result<{ readonly signature: SignatureView; readonly replayed: boolean }>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order, relation } = found.value;
  const me = found.value.actor;
  if (!relation.admin && !relation.supervises && !relation.workerActive)
    return fail({ kind: 'conflict', reason: 'worker-inactive' });

  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const signerName = readSignerName(body['signerName']);
  if (signerName === null)
    return fail({ kind: 'invalid', field: 'signerName', reason: 'required' });
  const strokes = readStrokes(body['strokes']);
  if (strokes === null) return fail({ kind: 'invalid', field: 'strokes', reason: 'drawing' });
  const email = readEmail(body['signerEmail']);
  if (!email.valid) return fail({ kind: 'invalid', field: 'signerEmail', reason: 'email' });
  const shownDigest = body['shownDigest'];
  if (typeof shownDigest !== 'string' || !DIGEST.test(shownDigest))
    return fail({ kind: 'invalid', field: 'shownDigest', reason: 'digest' });

  const respond = async (
    stored: Signature,
    replayed: boolean,
  ): Promise<Result<{ readonly signature: SignatureView; readonly replayed: boolean }>> => {
    const [rows, last] = await Promise.all([
      deps.signatures.listForOrder(order.id),
      deps.signatures.lastCompletedVersion(order.id),
    ]);
    const view = views(rows, last).find((row) => row.id === stored.id);
    return view === undefined
      ? fail({ kind: 'conflict', reason: 'mutation-reused' })
      : ok({ signature: view, replayed });
  };

  const existing = await deps.signatures.get(id);
  if (existing !== null) {
    const same =
      existing.workOrderId === order.id &&
      existing.orderVersion === version &&
      existing.signerName === signerName &&
      existing.strokes === strokes &&
      existing.signerEmail === email.email &&
      existing.capturedBy === me.userId;
    return same ? respond(existing, true) : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }

  if (order.state !== 'completed') return fail({ kind: 'conflict', reason: 'not-signable' });
  if (order.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  const summary = await summaryOf(deps, order);
  const canonical = canonicalSummary(summary);
  if ((await sha256Hex(canonical)) !== shownDigest)
    return fail({ kind: 'conflict', reason: 'changed-since-shown' });

  const [rows, photos] = await Promise.all([
    deps.materials.listForOrder(order.id),
    deps.signatures.photoChecksums(order.id),
  ]);
  const snapshot = JSON.stringify({
    workOrderId: order.id,
    version: order.version,
    worksite: order.worksiteLabel,
    summary: JSON.parse(canonical) as unknown,
    materialRowIds: rows.map((row) => row.id),
    photoChecksums: photos,
  });
  const signature: Signature = {
    id,
    workOrderId: order.id,
    orderVersion: version,
    signerName,
    strokes,
    snapshot,
    digest: await sha256Hex(snapshot),
    capturedBy: me.userId,
    signedAt: new Date(deps.clock.now()).toISOString(),
    signerEmail: email.email,
  };
  if ((await deps.signatures.create(signature)) === 'duplicate') {
    const again = await deps.signatures.get(id);
    return again === null
      ? fail({ kind: 'conflict', reason: 'already-signed' })
      : respond(again, true);
  }
  return respond(signature, false);
}

/**
 * E-mails the customer's copy of the current signature from the company's address (ADR 0028),
 * to the address the customer gave. The id is chosen by the browser: the same request again
 * returns the recorded outcome and sends nothing. Off without a configured provider.
 */
export async function emailSignature(
  deps: SignatureDeps,
  actor: Actor | null,
  workOrderId: string,
  signatureId: string,
  raw: unknown,
): Promise<
  Result<{ readonly email: SignatureView['emails'][number]; readonly replayed: boolean }>
> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order } = found.value;
  const me = found.value.actor;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const signature = UUID.test(signatureId) ? await deps.signatures.get(signatureId) : null;
  if (signature === null || signature.workOrderId !== order.id) return fail({ kind: 'not-found' });

  const view = (email: SignatureEmail): SignatureView['emails'][number] => ({
    id: email.id,
    recipient: email.recipient,
    state: email.state,
    error: email.error,
    requestedAt: email.requestedAt,
  });
  const existing = await deps.signatures.getEmail(id);
  if (existing !== null)
    return existing.signatureId === signature.id && existing.requestedBy === me.userId
      ? ok({ email: view(existing), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  const mail = deps.mail;
  if (mail === null) return fail({ kind: 'conflict', reason: 'mail-not-configured' });
  if (signature.signerEmail === null) return fail({ kind: 'conflict', reason: 'no-email' });
  if ((await deps.signatures.lastCompletedVersion(order.id)) !== signature.orderVersion)
    return fail({ kind: 'conflict', reason: 'not-current' });

  const snapshot = JSON.parse(signature.snapshot) as {
    worksite: string;
    summary: {
      title: string;
      description: string;
      completionNote: string | null;
      materials: { item: string; unit: string; quantityThousandths: number }[];
    };
  };
  const path = strokePath(signature.strokes);
  const { subject, text } = composeCopyMail({
    language: mailLanguage(body['language']),
    company: await deps.companyName(),
    timeZone: await deps.companyTimeZone(),
    worksite: snapshot.worksite,
    title: snapshot.summary.title,
    description: snapshot.summary.description,
    completionNote: snapshot.summary.completionNote,
    materials: snapshot.summary.materials,
    signerName: signature.signerName,
    signedAt: signature.signedAt,
    version: signature.orderVersion,
    digest: signature.digest,
    hasDrawing: path !== '',
  });
  const result = await mail.send({
    from: mail.from,
    to: signature.signerEmail,
    subject,
    text,
    attachments:
      path === ''
        ? []
        : [
            {
              filename: 'signature.svg',
              contentType: 'image/svg+xml',
              contentBase64: btoa(drawingSvg(path)),
            },
          ],
    idempotencyKey: id,
  });
  const record: SignatureEmail = {
    id,
    signatureId: signature.id,
    workOrderId: order.id,
    recipient: signature.signerEmail,
    state: result.ok ? 'sent' : 'failed',
    provider: mail.provider,
    providerMessageId: result.ok ? result.messageId : null,
    error: result.ok ? null : result.reason,
    requestedBy: me.userId,
    requestedAt: new Date(deps.clock.now()).toISOString(),
  };
  if (!(await deps.signatures.recordEmail(record))) {
    const again = await deps.signatures.getEmail(id);
    return again === null
      ? fail({ kind: 'conflict', reason: 'mutation-reused' })
      : ok({ email: view(again), replayed: true });
  }
  return ok({ email: view(record), replayed: false });
}
