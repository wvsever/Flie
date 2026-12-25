import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC26, ADR 0047 amendment of 7 December 2026: the art. 31 instructions clause per contract in a
// project's chain, and what a crew message's sender reads before sending: the crew with their
// employers and whether the site's chain records the clause. Advice only; synthetic data.

const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const SITE = {
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
};
const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const ROOFING = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';

interface Crew {
  date: string;
  crew: {
    employerId: string;
    employerName: string;
    ownCompany: boolean;
    temporaryAgency: boolean;
  }[];
  instructionsClauseRecorded: boolean;
}
interface Party {
  id: string;
  version: number;
  instructionsClause: boolean;
  instructionsClauseOn: string | null;
  instructionsClauseReference: string | null;
}

function localDay(offset = 0): string {
  const date = new Date(Date.now() + offset * 86_400_000);
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(date);
}

let admin = '';
let supervisor = '';
let worker = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, worker] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

function crew(cookie = admin, site = SITE.harbour, date: string = localDay()): Promise<Response> {
  return call(`/api/v1/worksites/${site}/crew-messages/crew?date=${date}`, { cookie });
}

async function add(body: Record<string, unknown>): Promise<Party> {
  const response = await call(`/api/v1/projects/${PROJECT}/chain`, {
    method: 'POST',
    cookie: admin,
    body: { id: crypto.randomUUID(), ...body },
  });
  expect(response.status, await response.clone().text()).toBe(201);
  return (await json<{ party: Party }>(response)).party;
}

/** The demo chain: the client, the company itself as main contractor, the roofer below it. */
async function chain(): Promise<{ own: Party; roofer: Party }> {
  const client = await add({ role: 'client', name: 'Owner (synthetic)' });
  const own = await add({
    role: 'main-contractor',
    parentId: client.id,
    name: 'Flie Demo',
    ownCompany: true,
  });
  const roofer = await add({
    role: 'subcontractor',
    parentId: own.id,
    name: 'Example Roofing Subcontractor (demo)',
  });
  return { own, roofer };
}

function patch(id: string, body: Record<string, unknown>, cookie = admin): Promise<Response> {
  return call(`/api/v1/chain-parties/${id}`, { method: 'PATCH', cookie, body });
}

describe('the crew a message would reach, with employers', () => {
  it('lists each crew member with their employer that day, for an administrator', async () => {
    const response = await crew();
    expect(response.status).toBe(200);
    const answer = await json<Crew>(response);
    expect(answer.date).toBe(localDay());
    expect(answer.instructionsClauseRecorded).toBe(false);
    // Sam, Robin and Kim: one entry each, with the employer but not who they are.
    expect(answer.crew.map((member) => member.employerId).sort()).toEqual(
      [OWN, OWN, ROOFING].sort(),
    );
    expect(answer.crew.find((member) => member.employerId === ROOFING)).toEqual({
      employerId: ROOFING,
      employerName: 'Example Roofing Subcontractor (demo)',
      ownCompany: false,
      temporaryAgency: false,
    });
    expect(JSON.stringify(answer)).not.toContain('Kim');
  });

  it('leaves the sender out, and limits a supervisor to the sites they supervise', async () => {
    const answer = await json<Crew>(await crew(supervisor, SITE.harbour, localDay(1)));
    // Robin and Kim; Sam sends, so he is left out.
    expect(answer.crew.map((member) => member.employerId).sort()).toEqual([OWN, ROOFING].sort());
    expect((await crew(supervisor, SITE.yard)).status).toBe(404);
    expect((await crew(worker)).status).toBe(403);
    expect((await crew('')).status).toBe(401);
    expect((await crew(admin, '00000000-0000-4000-8000-000000000000')).status).toBe(404);
  });

  it('answers only for today or tomorrow', async () => {
    for (const date of [localDay(2), localDay(-1), 'soon'])
      expect((await crew(admin, SITE.harbour, date)).status, date).toBe(422);
  });

  it('shows no chain to a supervisor, only whether the clause is recorded', async () => {
    const { roofer } = await chain();
    const before = await json(await crew(supervisor));
    expect(Object.keys(before).sort()).toEqual(['crew', 'date', 'instructionsClauseRecorded']);
    expect(before['instructionsClauseRecorded']).toBe(false);
    // The supervisor can neither read nor tick the chain.
    const read = await call(`/api/v1/projects/${PROJECT}/chain`, { cookie: supervisor });
    expect(read.status).toBe(403);
    const tick = await patch(roofer.id, { version: 1, instructionsClause: true }, supervisor);
    expect(tick.status).toBe(403);
  });
});

describe('the instructions clause on a contract in the chain', () => {
  it('is ticked with a day and reference, versioned and audited without them', async () => {
    const { roofer } = await chain();
    expect(roofer.instructionsClause).toBe(false);
    const response = await patch(roofer.id, {
      version: roofer.version,
      instructionsClause: true,
      instructionsClauseOn: '2026-11-20',
      instructionsClauseReference: 'Contract SYN-7',
    });
    expect(response.status, await response.clone().text()).toBe(200);
    const ticked = await json<Party>(response);
    expect(ticked).toMatchObject({
      version: roofer.version + 1,
      instructionsClause: true,
      instructionsClauseOn: '2026-11-20',
      instructionsClauseReference: 'Contract SYN-7',
    });
    // A second change against the version first read is refused.
    const stale = await patch(roofer.id, { version: roofer.version, instructionsClause: false });
    expect(stale.status).toBe(409);
    expect((await json<{ reason: string }>(stale)).reason).toBe('stale-version');

    const audit = await env.DB.prepare(
      `SELECT metadata FROM audit_events WHERE action = 'project.chain-party-changed'
       ORDER BY occurred_at DESC LIMIT 1`,
    ).first<{ metadata: string }>();
    expect(JSON.parse(audit?.metadata ?? '{}')).toEqual({
      partyId: roofer.id,
      role: 'subcontractor',
      declarationStatus: 'not-declared',
      contractClauses: [],
      instructionsClause: true,
      statement: { received: false, asked: false, complete: false, reported: false, wages: false },
      version: roofer.version + 1,
    });

    // The sender's read now says the clause is recorded, for a supervisor too.
    expect((await json<Crew>(await crew(supervisor))).instructionsClauseRecorded).toBe(true);

    // Unticking clears the day and the reference.
    const unticked = await json<Party>(
      await patch(roofer.id, { version: ticked.version, instructionsClause: false }),
    );
    expect(unticked).toMatchObject({
      instructionsClause: false,
      instructionsClauseOn: null,
      instructionsClauseReference: null,
    });
    expect((await json<Crew>(await crew())).instructionsClauseRecorded).toBe(false);
  });

  it('refuses a bad tick, day or reference, and keeps the client without one', async () => {
    const { roofer } = await chain();
    for (const [field, value] of [
      ['instructionsClause', 'yes'],
      ['instructionsClauseOn', '20-11-2026'],
      ['instructionsClauseReference', 'x'.repeat(41)],
    ] as const) {
      const response = await patch(roofer.id, { version: roofer.version, [field]: value });
      expect(response.status, field).toBe(422);
      expect((await json<{ field: string }>(response)).field).toBe(field);
    }
    const client = await env.DB.prepare(
      `SELECT id, version FROM project_chain_parties WHERE role = 'client'`,
    ).first<{ id: string; version: number }>();
    const answer = await json<Party>(
      await patch(client?.id ?? '', { version: client?.version ?? 0, instructionsClause: true }),
    );
    expect(answer.instructionsClause).toBe(false);
  });

  it('does not count a clause between two other companies', async () => {
    const { roofer } = await chain();
    const deeper = await add({
      role: 'subcontractor',
      parentId: roofer.id,
      name: 'Roofing helper (synthetic)',
      instructionsClause: true,
    });
    expect(deeper.instructionsClause).toBe(true);
    expect((await json<Crew>(await crew())).instructionsClauseRecorded).toBe(false);
  });

  it('never stops a message from being sent', async () => {
    const response = await call(`/api/v1/worksites/${SITE.harbour}/crew-messages`, {
      method: 'POST',
      cookie: supervisor,
      body: {
        id: crypto.randomUUID(),
        date: localDay(),
        kind: 'instruction',
        originalLanguage: 'en',
        body: 'Start with the north gutter.',
        requiresConfirmation: false,
      },
    });
    expect(response.status).toBe(201);
  });
});
