/**
 * "Fetch from Catena" on a project's chain (BC33, ADR 0043, first step): reads what RSZ holds, for
 * the browser to compare with the chain typed in Flie. Administrators only, only when a person
 * asks, and nothing is stored or sent for registration.
 */
import { readDeclarationReference } from '../domain/declarations';
import { hasPermission } from '../domain/roles';
import type {
  CatenaChain,
  CatenaDeclaration,
  CatenaFailure,
  CatenaMode,
  CatenaPage,
  CatenaReader,
} from './catena-ports';
import type { ChainStore } from './chain';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';

export interface CatenaDeps {
  readonly store: Pick<SiteStore, 'getProject'>;
  readonly chain: Pick<ChainStore, 'list'>;
  /** Null while the installation has not configured Catena. */
  readonly catena: CatenaReader | null;
}

export type CatenaReading = { readonly mode: CatenaMode } & (
  | { readonly outcome: 'declarations'; readonly declarations: CatenaPage<CatenaDeclaration> }
  /** `chain` is null when Catena shows no such declaration to this company. */
  | { readonly outcome: 'chain'; readonly reference: string; readonly chain: CatenaChain | null }
  | { readonly outcome: 'failed'; readonly failure: CatenaFailure }
);

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/**
 * With a `reference`, that declaration and the companies under it; without one, the declarations
 * the company itself takes part in, found by the number recorded for "our company" in the chain.
 */
export async function readCatena(
  deps: CatenaDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<CatenaReading>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  if (!UUID.test(projectId) || (await deps.store.getProject(projectId)) === null)
    return fail({ kind: 'not-found' });
  const { catena } = deps;
  if (catena === null) return fail({ kind: 'conflict', reason: 'catena-off' });
  const typed =
    typeof raw === 'object' && raw !== null && 'reference' in raw ? raw.reference : null;
  const { mode } = catena;
  if (typed !== null) {
    const reference = typeof typed === 'string' ? readDeclarationReference(typed) : null;
    if (reference === null) return fail({ kind: 'invalid', field: 'reference', reason: 'format' });
    const answer = await catena.chainOf(reference);
    return ok(
      answer.kind === 'read'
        ? { mode, outcome: 'chain', reference, chain: answer.value }
        : { mode, outcome: 'failed', failure: answer },
    );
  }
  const own = (await deps.chain.list(projectId)).find((party) => party.ownCompany);
  if (own === undefined || own.companyNumber === null)
    return fail({ kind: 'conflict', reason: 'own-company-number' });
  const answer = await catena.declarationsOf(own.companyNumber);
  return ok(
    answer.kind === 'read'
      ? { mode, outcome: 'declarations', declarations: answer.value }
      : { mode, outcome: 'failed', failure: answer },
  );
}
