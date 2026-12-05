import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC4, ADR 0031 amendment of 4 December 2026: on the site page, a supervisor of the site today
// reads how its crew is engaged and the kind and days of the current papers of the crew and their
// employers; never a reference, country, note, who checked it or a withdrawn document.
const EMPLOYER = {
  own: '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01',
  roofing: '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02',
  // Employs only the yard's crew.
  plaster: '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d11',
  // Archived, yet still employing one of Harbour Lane's crew.
  scaffold: '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d12',
};
const WORKER = {
  sam: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01',
  robin: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02',
  kim: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03',
  // Left Harbour Lane yesterday.
  alex: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e11',
  // Works at the yard only.
  lee: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e12',
  // Engaged by the archived employer.
  jo: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e13',
  // Starts in ten days.
  pat: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e14',
  // Starts in 45 days: too far ahead to be shown.
  nia: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e15',
  // Inactive.
  ina: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e16',
};
const SITE = {
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
};
const UNKNOWN = '00000000-0000-4000-8000-000000000000';
const STAMP = '2026-01-05T08:00:00Z';

// Strings that must never reach a supervisor.
const SECRET = {
  reference: 'SYNTH-SECRET-REF',
  note: 'Synthetic private note',
  country: 'PL',
};

interface SiteDossier {
  worksiteId: string;
  date: string;
  crew: {
    workerId: string;
    workerName: string;
    engagement: {
      employerId: string;
      employerName: string;
      startsOn: string;
      endsOn: string | null;
      postingStatus: string;
    } | null;
  }[];
  documents: Record<string, unknown>[];
}

let admin = '';
let supervisor = '';
let worker = '';
let today = '';

const run = (sql: string, ...values: unknown[]) =>
  env.DB.prepare(sql)
    .bind(...values)
    .run();

async function addWorker(
  id: string,
  name: string,
  engagement: { employerId: string; startsOn: string } | null,
  assignment: { worksiteId: string; startsOn: string; endsOn: string | null },
  active = 1,
): Promise<void> {
  await run(
    'INSERT INTO workers (id, display_name, active, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
    id,
    name,
    active,
    STAMP,
    STAMP,
  );
  if (engagement !== null)
    await run(
      `INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at)
       VALUES (?, ?, ?, ?, NULL, ?, ?)`,
      crypto.randomUUID(),
      id,
      engagement.employerId,
      engagement.startsOn,
      STAMP,
      STAMP,
    );
  await run(
    `INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at)
     VALUES (?, ?, ?, 'crew', ?, ?, ?, ?)`,
    crypto.randomUUID(),
    id,
    assignment.worksiteId,
    assignment.startsOn,
    assignment.endsOn,
    STAMP,
    STAMP,
  );
}

async function addDocument(
  subject: { workerId: string } | { employerId: string },
  kind: string,
  fields: { label?: string; withdrawnOn?: string; issuingCountry?: string } = {},
): Promise<void> {
  await run(
    `INSERT INTO dossier_documents (id, worker_id, employer_id, kind, label, reference, issuing_country,
       valid_from, valid_until, note, checked_on, checked_by, withdrawn_on, version, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, '2026-01-01', '2027-06-30', ?, '2026-01-02', ?, ?, 1, ?, ?)`,
    crypto.randomUUID(),
    'workerId' in subject ? subject.workerId : null,
    'employerId' in subject ? subject.employerId : null,
    kind,
    fields.label ?? null,
    SECRET.reference,
    fields.issuingCountry ?? null,
    SECRET.note,
    DEMO.admin,
    fields.withdrawnOn ?? null,
    STAMP,
    STAMP,
  );
}

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, worker] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  today = localDateIn(new Date(), 'Europe/Brussels');

  await run(
    `INSERT INTO employers (id, display_name, own_company, state, created_at, updated_at) VALUES
       (?, 'Synthetic Plastering (demo)', 0, 'active', ?, ?),
       (?, 'Synthetic Scaffolding (demo, archived)', 0, 'archived', ?, ?)`,
    EMPLOYER.plaster,
    STAMP,
    STAMP,
    EMPLOYER.scaffold,
    STAMP,
    STAMP,
  );
  await run("UPDATE engagements SET posting_status = 'posted' WHERE worker_id = ?", WORKER.kim);
  await addWorker(
    WORKER.alex,
    'Alex Former (demo)',
    { employerId: EMPLOYER.roofing, startsOn: '2026-01-05' },
    { worksiteId: SITE.harbour, startsOn: '2026-01-05', endsOn: addDays(today, -1) },
  );
  await addWorker(
    WORKER.lee,
    'Lee Yard (demo)',
    { employerId: EMPLOYER.plaster, startsOn: '2026-01-05' },
    { worksiteId: SITE.yard, startsOn: '2026-01-05', endsOn: null },
  );
  await addWorker(
    WORKER.jo,
    'Jo Scaffolder (demo)',
    { employerId: EMPLOYER.scaffold, startsOn: '2026-01-05' },
    { worksiteId: SITE.harbour, startsOn: '2026-01-05', endsOn: null },
  );
  await addWorker(
    WORKER.pat,
    'Pat Newcomer (demo)',
    { employerId: EMPLOYER.roofing, startsOn: addDays(today, 10) },
    { worksiteId: SITE.harbour, startsOn: addDays(today, 10), endsOn: null },
  );
  // A second, later engagement: the earliest upcoming one is shown.
  await run(
    `INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at)
     VALUES (?, ?, ?, ?, NULL, ?, ?)`,
    crypto.randomUUID(),
    WORKER.pat,
    EMPLOYER.own,
    addDays(today, 20),
    STAMP,
    STAMP,
  );
  await addWorker(
    WORKER.nia,
    'Nia Later (demo)',
    { employerId: EMPLOYER.roofing, startsOn: addDays(today, 45) },
    { worksiteId: SITE.harbour, startsOn: addDays(today, 45), endsOn: null },
  );
  await addWorker(
    WORKER.ina,
    'Ina Inactive (demo)',
    { employerId: EMPLOYER.roofing, startsOn: '2026-01-05' },
    { worksiteId: SITE.harbour, startsOn: '2026-01-05', endsOn: null },
    0,
  );

  await addDocument({ workerId: WORKER.kim }, 'a1', { issuingCountry: SECRET.country });
  await addDocument({ workerId: WORKER.robin }, 'qualification', {
    label: 'Synthetic scaffold course',
  });
  await addDocument({ workerId: WORKER.robin }, 'work-permit', { withdrawnOn: '2026-11-01' });
  await addDocument({ workerId: WORKER.jo }, 'limosa');
  await addDocument({ employerId: EMPLOYER.roofing }, 'liability-insurance');
  await addDocument({ workerId: WORKER.alex }, 'limosa');
  await addDocument({ workerId: WORKER.lee }, 'limosa');
  await addDocument({ workerId: WORKER.ina }, 'limosa');
  await addDocument({ employerId: EMPLOYER.plaster }, 'liability-insurance');
  await addDocument({ employerId: EMPLOYER.scaffold }, 'accident-insurance');
});

const read = (site: string, cookie?: string) =>
  call(`/api/v1/worksites/${site}/dossier`, cookie === undefined ? {} : { cookie });

async function answer(site: string, cookie: string): Promise<SiteDossier> {
  const response = await read(site, cookie);
  expect(response.status, await response.clone().text()).toBe(200);
  return json<SiteDossier>(response);
}

describe("a site's papers on the site page", () => {
  it('refuses the unauthenticated and workers', async () => {
    expect((await read(SITE.harbour)).status).toBe(401);
    expect((await read(SITE.harbour, worker)).status).toBe(403);
  });

  it('answers 404 for another site, an unknown id and a malformed id', async () => {
    expect((await read(SITE.yard, supervisor)).status).toBe(404);
    expect((await read(UNKNOWN, supervisor)).status).toBe(404);
    expect((await read('not-a-uuid', supervisor)).status).toBe(404);
    expect((await read(UNKNOWN, admin)).status).toBe(404);
    expect((await read('not-a-uuid', admin)).status).toBe(404);
  });

  it("shows a site's supervisor the crew's engagements and current papers, nothing else", async () => {
    const site = await answer(SITE.harbour, supervisor);
    expect(site.worksiteId).toBe(SITE.harbour);
    expect(site.date).toBe(today);
    // Alex left yesterday, Lee works elsewhere and Ina is inactive.
    expect(site.crew.map((member) => member.workerId).sort()).toEqual(
      [WORKER.sam, WORKER.robin, WORKER.kim, WORKER.jo, WORKER.pat, WORKER.nia].sort(),
    );
    const kim = site.crew.find((member) => member.workerId === WORKER.kim);
    expect(kim).toEqual({
      workerId: WORKER.kim,
      workerName: 'Kim Roofer (demo, no login)',
      engagement: {
        employerId: EMPLOYER.roofing,
        employerName: 'Example Roofing Subcontractor (demo)',
        startsOn: '2026-01-05',
        endsOn: null,
        postingStatus: 'posted',
      },
    });

    const byKind = (subject: string) =>
      site.documents
        .filter((d) => d['workerId'] === subject || d['employerId'] === subject)
        .map((d) => d['kind'])
        .sort();
    expect(byKind(WORKER.kim)).toEqual(['a1']);
    // The withdrawn work permit is left out.
    expect(byKind(WORKER.robin)).toEqual(['qualification']);
    expect(byKind(WORKER.jo)).toEqual(['limosa']);
    expect(byKind(EMPLOYER.roofing)).toEqual(['liability-insurance']);
    expect(byKind(WORKER.alex)).toEqual([]);
    expect(byKind(WORKER.lee)).toEqual([]);
    expect(byKind(WORKER.ina)).toEqual([]);
    expect(byKind(EMPLOYER.plaster)).toEqual([]);
    expect(site.documents).toHaveLength(4);
    expect(site.documents.find((d) => d['kind'] === 'qualification')).toEqual({
      workerId: WORKER.robin,
      employerId: null,
      kind: 'qualification',
      label: 'Synthetic scaffold course',
      validFrom: '2026-01-01',
      validUntil: '2027-06-30',
    });
  });

  it('names an archived employer on the crew row but returns none of its papers', async () => {
    const site = await answer(SITE.harbour, supervisor);
    const jo = site.crew.find((member) => member.workerId === WORKER.jo);
    expect(jo?.engagement).toMatchObject({
      employerId: EMPLOYER.scaffold,
      employerName: 'Synthetic Scaffolding (demo, archived)',
    });
    expect(site.documents.some((d) => d['employerId'] === EMPLOYER.scaffold)).toBe(false);
  });

  it('shows an engagement starting within 30 days, the earliest first, and none further out', async () => {
    const site = await answer(SITE.harbour, supervisor);
    const pat = site.crew.find((member) => member.workerId === WORKER.pat);
    expect(pat?.engagement).toEqual({
      employerId: EMPLOYER.roofing,
      employerName: 'Example Roofing Subcontractor (demo)',
      startsOn: addDays(today, 10),
      endsOn: null,
      postingStatus: 'unknown',
    });
    const nia = site.crew.find((member) => member.workerId === WORKER.nia);
    expect(nia?.engagement).toBeNull();
  });

  it('keeps the crew whole when the installation has more workers and engagements than a list holds', async () => {
    // 1,200 older workers with four engagements each, named and dated to sort before the crew.
    await run(
      `WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 1200)
       INSERT INTO workers (id, display_name, active, created_at, updated_at)
       SELECT printf('f0000000-0000-4000-8000-%012d', i), printf('Aaa filler %04d (demo)', i), 1, ?, ?
       FROM n`,
      STAMP,
      STAMP,
    );
    await run(
      `WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 4800)
       INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at)
       SELECT printf('e0000000-0000-4000-8000-%012d', i),
              printf('f0000000-0000-4000-8000-%012d', (i - 1) % 1200 + 1), ?, '2000-01-01', '2000-12-31', ?, ?
       FROM n`,
      EMPLOYER.own,
      STAMP,
      STAMP,
    );
    const site = await answer(SITE.harbour, supervisor);
    expect(site.crew.map((member) => member.workerId).sort()).toEqual(
      [WORKER.sam, WORKER.robin, WORKER.kim, WORKER.jo, WORKER.pat, WORKER.nia].sort(),
    );
    expect(site.crew.find((member) => member.workerId === WORKER.kim)?.engagement).toMatchObject({
      employerId: EMPLOYER.roofing,
      postingStatus: 'posted',
    });
    expect(site.crew.find((member) => member.workerId === WORKER.pat)?.engagement?.startsOn).toBe(
      addDays(today, 10),
    );
  });

  it('never carries a reference, country, note, checker or document id', async () => {
    const response = await read(SITE.harbour, supervisor);
    const text = await response.clone().text();
    for (const secret of [SECRET.reference, SECRET.note, `"${SECRET.country}"`, DEMO.admin])
      expect(text).not.toContain(secret);
    const site = await json<SiteDossier>(response);
    for (const document of site.documents)
      expect(Object.keys(document).sort()).toEqual(
        ['employerId', 'kind', 'label', 'validFrom', 'validUntil', 'workerId'].sort(),
      );
    for (const key of [
      'reference',
      'issuingCountry',
      'note',
      'checkedBy',
      'checkedOn',
      'withdrawnOn',
      'version',
      'postingNote',
    ])
      expect(text).not.toContain(`"${key}"`);
  });

  it('lets an administrator read any site and writes no audit event', async () => {
    const before = await env.DB.prepare('SELECT count(*) AS n FROM audit_events').first('n');
    const yard = await answer(SITE.yard, admin);
    expect(yard.crew.map((member) => member.workerId)).toEqual([WORKER.lee]);
    expect(yard.documents.map((d) => d['kind']).sort()).toEqual(['liability-insurance', 'limosa']);
    const harbour = await answer(SITE.harbour, admin);
    expect(harbour.crew).toHaveLength(6);
    const after = await env.DB.prepare('SELECT count(*) AS n FROM audit_events').first('n');
    expect(after).toBe(before);
  });
});
