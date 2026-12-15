import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

// BC1, ADR 0025 fourth amendment: the duties each person on site has, from stored assignments
// and the site's stored facts. Administrators see everyone, supervisors the people of their own
// sites, and a worker only their own duties today, with no other person and no site facts.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const SAM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const YARD_WORKER = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e77';
// This synthetic installation sends to CIaO from 1 June 2026; the duty itself follows the law,
// arrival and departure from 1 January 2027 (royal decree of 16 September 2026, art. 8).
const CIAO = { CIAO_START_DATE: '2026-06-01' } as const;
const IN_LAW = '2027-01-04';

interface Evaluation {
  obligation: string;
  party: string;
  state: string;
  reason: string;
  nextAction: string | null;
}
interface Person {
  workerId: string;
  workerName: string;
  siteRole: string;
  evaluations: Evaluation[];
}
interface Overview {
  sites: { worksiteId: string; people: Person[] }[];
}
interface Mine {
  date: string;
  rules: { obligation: string }[];
  sites: { worksiteId: string; siteRole: string; evaluations: Evaluation[] }[];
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
  const declared = await call(`/api/v1/worksites/${HARBOUR}/declarations`, {
    method: 'POST',
    cookie: admin,
    body: {
      activity: 'construction',
      declarationReference: 'SYNTH0000001A',
      amountExclVatEur: 750_000,
      startsOn: '2026-01-01',
      endsOn: null,
    },
  });
  expect(declared.status).toBe(201);
  // Someone on the yard, which the demo supervisor does not supervise.
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO workers (id, display_name, user_id, created_at, updated_at)
       VALUES (?1, 'Yara Yard (synthetic)', NULL, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')`,
    ).bind(YARD_WORKER),
    env.DB.prepare(
      `INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at)
       VALUES ('6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f77', ?1, '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01',
       '2026-01-05', NULL, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')`,
    ).bind(YARD_WORKER),
    env.DB.prepare(
      `INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at)
       VALUES ('9d6a5b8f-2c7e-4f4a-8b5d-6e7f8a9b0c77', ?1, ?2, 'crew', '2026-01-05', NULL,
       '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')`,
    ).bind(YARD_WORKER, YARD),
  ]);
});

const people = (body: Overview, site: string): Person[] =>
  body.sites.find((row) => row.worksiteId === site)?.people ?? [];
const duty = (evaluations: Evaluation[], obligation: string): Evaluation | undefined =>
  evaluations.find((row) => row.obligation === obligation);

describe('duties per person on site', () => {
  it('lists every assigned person with their own duties for an administrator', async () => {
    const response = await call(`/api/v1/compliance?date=${IN_LAW}`, { cookie: admin, env: CIAO });
    expect(response.status).toBe(200);
    const body = await json<Overview>(response);
    const harbour = people(body, HARBOUR);
    // Supervisors first, then by name; the worker without a login is a person on site too.
    expect(harbour.map((row) => [row.workerId, row.siteRole])).toEqual([
      [SAM, 'supervisor'],
      [KIM, 'crew'],
      [ROBIN, 'crew'],
    ]);
    for (const person of harbour) {
      expect(duty(person.evaluations, 'attendance-ciao-construction')).toMatchObject({
        party: 'person-on-site',
        state: 'required',
        nextAction: 'register-arrival-departure',
      });
      // The declaration of works is the company's duty, never a person's.
      expect(duty(person.evaluations, 'declaration-of-works')).toMatchObject({
        state: 'not-applicable',
        reason: 'no-duty-for-party',
      });
    }
    // The yard has no declaration: its person's duty is unknown, never "nothing to do".
    const [yard] = people(body, YARD);
    expect(yard?.workerId).toBe(YARD_WORKER);
    expect(duty(yard?.evaluations ?? [], 'attendance-ciao-construction')).toMatchObject({
      state: 'unknown',
      reason: 'activity-unknown',
    });
  });

  it('evaluates a person only on days their assignment, engagement and record are active', async () => {
    // Before the assignments start, nobody is on site.
    const before = await json<Overview>(
      await call('/api/v1/compliance?date=2026-01-04', { cookie: admin, env: CIAO }),
    );
    expect(people(before, HARBOUR)).toEqual([]);
    await env.DB.prepare('UPDATE workers SET active = 0 WHERE id = ?').bind(KIM).run();
    await env.DB.prepare(`UPDATE engagements SET ends_on = '2026-11-30' WHERE worker_id = ?`)
      .bind(SAM)
      .run();
    const after = await json<Overview>(
      await call('/api/v1/compliance?date=2026-12-01', { cookie: admin, env: CIAO }),
    );
    expect(people(after, HARBOUR).map((row) => row.workerId)).toEqual([ROBIN]);
  });

  it("shows a supervisor only their own sites' people", async () => {
    const response = await call('/api/v1/compliance?date=2026-12-01', {
      cookie: supervisor,
      env: CIAO,
    });
    expect(response.status).toBe(200);
    const text = await response.text();
    expect(text).not.toContain(YARD_WORKER);
    expect(text).not.toContain('Yara Yard');
    const body = JSON.parse(text) as Overview;
    expect(body.sites.map((row) => row.worksiteId)).toEqual([HARBOUR]);
    expect(people(body, HARBOUR)).toHaveLength(3);
  });

  it('gives a worker only their own duties today, whatever the request asks', async () => {
    const plain = await call('/api/v1/me/compliance', { cookie: worker, env: CIAO });
    expect(plain.status).toBe(200);
    expect(plain.headers.get('cache-control')).toContain('no-store');
    const text = await plain.text();
    const body = JSON.parse(text) as Mine;
    expect(body.sites.map((row) => [row.worksiteId, row.siteRole])).toEqual([[HARBOUR, 'crew']]);
    // Today: a person registers arrival and departure from 1 January 2027, before it has no duty.
    expect(duty(body.sites[0]?.evaluations ?? [], 'attendance-ciao-construction')).toMatchObject(
      body.date >= '2027-01-01'
        ? {
            party: 'person-on-site',
            state: 'required',
            nextAction: 'register-arrival-departure',
            timing: 'in-real-time',
          }
        : { party: 'person-on-site', state: 'not-applicable', reason: 'before-ciao-start' },
    );
    // No other person, and none of the site's facts.
    for (const hidden of [SAM, KIM, YARD_WORKER, 'Kim Roofer', 'SYNTH0000001A', 'amountExclVat'])
      expect(text).not.toContain(hidden);
    expect(body.rules.length).toBeGreaterThan(0);

    // Another day, another worker or another site in the query changes nothing.
    const asked = await call(
      `/api/v1/me/compliance?date=2026-01-04&workerId=${YARD_WORKER}&worksiteId=${YARD}`,
      { cookie: worker, env: CIAO },
    );
    const again: Partial<Mine & { evaluatedAt: string }> = await json<Mine>(asked);
    const first: Partial<Mine & { evaluatedAt: string }> = { ...body };
    delete again.evaluatedAt;
    delete first.evaluatedAt;
    expect(again).toEqual(first);
  });

  it('gives a member without a worker no sites, and refuses without a session', async () => {
    const mine = await json<Mine>(
      await call('/api/v1/me/compliance', { cookie: admin, env: CIAO }),
    );
    expect(mine.sites).toEqual([]);
    expect((await call('/api/v1/me/compliance', { env: CIAO })).status).toBe(401);
  });

  it('refuses the overview to a worker, as before', async () => {
    expect(
      (await call('/api/v1/compliance?date=2026-12-01', { cookie: worker, env: CIAO })).status,
    ).toBe(403);
  });
});
