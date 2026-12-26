/**
 * Declares a subcontractor in RSZ's Catena (BC33, ADR 0187), with the reads around it. It can only
 * reach the simulation address: the company's qualification run uses it, and so does the mock,
 * which sends nothing. There is no way here to reach production, on purpose.
 */
import type {
  CatenaAnswer,
  CatenaCodes,
  CatenaContract,
  CatenaDeclaration,
  CatenaDeclarer,
  CatenaHiring,
  CatenaRelationship,
  DeclareAnswer,
  SubcontractorFacts,
} from '../../application/catena-ports';
import { problemCode } from '../rsz/rsz-problem';
import { postToRsz, readFromRsz, requestRsz, type RszPostDeps } from '../rsz/rsz-post';
import {
  byIdBody,
  CATENA_BASE_URL,
  CATENA_PAGE_SIZE,
  hiredBody,
  readCodes,
  readContract,
  readDeclaration,
  readPage,
  readRelationship,
  relationshipsPath,
  subcontractorBody,
} from './catena-contract';

export class CatenaSubcontractors implements CatenaDeclarer {
  constructor(private readonly deps: RszPostDeps) {}

  private search<T>(
    path: string,
    body: unknown,
    read: (item: unknown) => T | null,
  ): Promise<CatenaAnswer<readonly T[]>> {
    return postToRsz(
      this.deps,
      `${CATENA_BASE_URL.simulation}${path}/search?page=1&pageSize=${String(CATENA_PAGE_SIZE)}`,
      body,
      (answer) => readPage(answer, read)?.items ?? null,
    );
  }

  private async one<T>(
    path: string,
    id: string,
    read: (item: unknown) => T | null,
    same: (item: T) => boolean,
  ): Promise<CatenaAnswer<T | null>> {
    const found = await this.search(path, byIdBody(id), read);
    return found.kind === 'read' ? { kind: 'read', value: found.value.find(same) ?? null } : found;
  }

  async codes(): Promise<CatenaAnswer<CatenaCodes>> {
    const list = (path: string): Promise<CatenaAnswer<CatenaCodes['activities']>> =>
      readFromRsz(
        this.deps,
        'GET',
        `${CATENA_BASE_URL.simulation}/refData/${path}`,
        undefined,
        readCodes,
      );
    const [activities, risks] = await Promise.all([
      list('subcontractorActivities'),
      list('workRisks'),
    ]);
    if (activities.kind !== 'read') return activities;
    if (risks.kind !== 'read') return risks;
    return { kind: 'read', value: { activities: activities.value, risks: risks.value } };
  }

  declaration(reference: string): Promise<CatenaAnswer<CatenaDeclaration | null>> {
    return this.one(
      '/declarations',
      reference,
      readDeclaration,
      (item) => item.reference === reference,
    );
  }

  contract(reference: string): Promise<CatenaAnswer<CatenaContract | null>> {
    return this.one('/contracts', reference, readContract, (item) => item.reference === reference);
  }

  relationship(id: string): Promise<CatenaAnswer<CatenaRelationship | null>> {
    return this.one('/subcontractingRelationships', id, readRelationship, (item) => item.id === id);
  }

  async hired(hiring: CatenaHiring): Promise<CatenaAnswer<readonly CatenaRelationship[]>> {
    const found = await this.search(
      '/subcontractingRelationships',
      hiredBody(hiring),
      readRelationship,
    );
    if (found.kind !== 'read') return found;
    // Whatever else the search returned is not this company's line.
    return {
      kind: 'read',
      value: found.value.filter(
        (item) =>
          item.parentId === hiring.parentId && item.company?.companyNumber === hiring.companyNumber,
      ),
    };
  }

  async declare(facts: SubcontractorFacts): Promise<DeclareAnswer> {
    const response = await requestRsz(
      this.deps,
      'POST',
      `${CATENA_BASE_URL.simulation}${relationshipsPath(facts.contractReference)}`,
      subcontractorBody(facts),
    );
    if (response.kind === 'unavailable')
      return response.note === 'no-token'
        ? { kind: 'refused', code: 'no-token' }
        : { kind: 'unknown', note: response.note };
    const { status, body } = response;
    if (status >= 500) return { kind: 'unknown', note: 'server-error' };
    // 408: the service gave up waiting, which does not say that it did nothing.
    if (status === 408) return { kind: 'unknown', note: 'timeout' };
    if (status >= 400) return { kind: 'refused', code: problemCode(body, status) };
    const made = status === 201 ? readRelationship(body) : null;
    return made === null
      ? { kind: 'unknown', note: 'unreadable' }
      : { kind: 'declared', relationshipId: made.id };
  }
}
