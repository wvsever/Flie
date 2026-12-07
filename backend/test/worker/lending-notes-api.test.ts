import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { DEFAULT_LENDING_NOTE_YEARS } from '../../src/domain/lending-notes';
import { yearsBefore } from '../../src/domain/retention';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC26, ADR 0047 amendment of 6 December 2026 (D-a7dc4e58-4870-44b3-b4a6-34c460e02b19): an
// administrator records that an own worker is lent to another company. A link to the worker's
// record, the borrower, the days and an optional reference; administrators only, audited
// without the content, kept for a period, in the person's export and unlinked on erasure.
const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const ROOFING = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const SAM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01';
const UNKNOWN = '00000000-0000-4000-8000-0000000000ff';
const ZONE = 'Europe/Brussels';

interface Note {
  id: string;
  workerId: string | null;
  borrowerEmployerId: string | null;
  borrowerCompanyNumber: string | null;
  startsOn: string;
  endsOn: string;
  referenceKind: string | null;
  reference: string | null;
  version: number;
}

let admin = '';
let supervisor = '';
let employee = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

const BODY = {
  workerId: ROBIN,
  borrowerEmployerId: ROOFING,
  startsOn: '2026-12-07',
  endsOn: '2026-12-11',
  referenceKind: 'permission',
  reference: 'SYNTH-TOE-0001',
};

async function add(body: Record<string, unknown>, cookie = admin, id = crypto.randomUUID()) {
  return call('/api/v1/lending-notes', { method: 'POST', cookie, body: { id, ...body } });
}

async function note(response: Response, status = 201): Promise<Note> {
  expect(response.status, await response.clone().text()).toBe(status);
  return (await json<{ note: Note }>(response)).note;
}

const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response)).reason;
const field = async (response: Response): Promise<string | undefined> =>
  (await json<{ field?: string }>(response)).field;

describe('lending notes', () => {
  it('records a note for an own worker and audits it without the reference, days or company', async () => {
    const created = await note(await add(BODY));
    expect(created).toMatchObject({ ...BODY, borrowerCompanyNumber: null, version: 1 });
    const listing = await json<{ notes: Note[] }>(
      await call('/api/v1/lending-notes', { cookie: admin }),
    );
    expect(listing.notes.map((n) => n.id)).toEqual([created.id]);

    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'lending-note'",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((row) => row.action)).toEqual(['lending-note.added']);
    const metadata = audit.results[0]?.metadata ?? '';
    for (const value of [BODY.reference, BODY.startsOn, BODY.endsOn, ROOFING, ROBIN])
      expect(metadata).not.toContain(value);
  });

  it('takes a company number instead of an employer, and never both or neither', async () => {
    const byNumber = await note(
      await add({
        workerId: ROBIN,
        borrowerCompanyNumber: 'BE 0812.345.603',
        startsOn: '2026-12-07',
        endsOn: '2026-12-07',
      }),
    );
    expect(byNumber).toMatchObject({
      borrowerEmployerId: null,
      borrowerCompanyNumber: '0812345603',
      referenceKind: null,
      reference: null,
    });
    const both = await add({ ...BODY, borrowerCompanyNumber: '0812345603' });
    expect(both.status).toBe(422);
    const neither = await add({ ...BODY, borrowerEmployerId: undefined });
    expect(neither.status).toBe(422);
    expect(await field(neither)).toBe('borrowerEmployerId');
    const badNumber = await add({
      ...BODY,
      borrowerEmployerId: undefined,
      borrowerCompanyNumber: '0812345604',
    });
    expect(await field(badNumber)).toBe('borrowerCompanyNumber');
    const backwards = await add({ ...BODY, startsOn: '2026-12-11', endsOn: '2026-12-07' });
    expect(await field(backwards)).toBe('endsOn');
    const referenceAlone = await add({ ...BODY, referenceKind: null });
    expect(await field(referenceAlone)).toBe('referenceKind');
    // Free text about the person has nowhere to go: unknown fields are not stored.
    const extra = await note(await add({ ...BODY, note: 'Robin prefers mornings (synthetic)' }));
    expect(JSON.stringify(extra)).not.toContain('mornings');
  });

  it("refuses another employer's worker, the own company as borrower and unknown records", async () => {
    // Kim works for the roofing subcontractor: not an own worker, so not lent by the company.
    const other = await add({ ...BODY, workerId: KIM });
    expect(other.status).toBe(409);
    expect(await reason(other)).toBe('not-own-employee');
    const own = await add({ ...BODY, borrowerEmployerId: OWN });
    expect(own.status).toBe(409);
    expect(await reason(own)).toBe('own-company');
    expect((await add({ ...BODY, workerId: UNKNOWN })).status).toBe(404);
    const unknownEmployer = await add({ ...BODY, borrowerEmployerId: UNKNOWN });
    expect(await reason(unknownEmployer)).toBe('unknown-employer');
    // Before Robin's engagement with the company started, Robin was not an own employee.
    const before = await add({ ...BODY, startsOn: '2025-12-01', endsOn: '2025-12-05' });
    expect(await reason(before)).toBe('not-own-employee');
  });

  it('refuses moving the first day of a note to before the own engagement', async () => {
    const created = await note(await add(BODY));
    const moved = await call(`/api/v1/lending-notes/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { startsOn: '2025-12-01', endsOn: '2025-12-05', version: 1 },
    });
    expect(moved.status).toBe(409);
    expect(await reason(moved)).toBe('not-own-employee');
    // A change that keeps the first day is not checked again.
    const later = await call(`/api/v1/lending-notes/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { endsOn: '2026-12-12', version: 1 },
    });
    expect(later.status).toBe(200);
  });

  it('keeps a note on its worker and refuses moving it to another worker', async () => {
    const created = await note(await add(BODY));
    const moved = await call(`/api/v1/lending-notes/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { workerId: SAM, version: 1 },
    });
    expect(moved.status).toBe(422);
    expect(await field(moved)).toBe('workerId');
    const stored = await env.DB.prepare('SELECT worker_id FROM lending_notes WHERE id = ?')
      .bind(created.id)
      .first<{ worker_id: string }>();
    expect(stored?.worker_id).toBe(ROBIN);
  });

  it('corrects and removes against the version read, and refuses a stale version', async () => {
    const created = await note(await add(BODY));
    const corrected = await call(`/api/v1/lending-notes/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { borrowerCompanyNumber: '0123456749', endsOn: '2026-12-18', version: 1 },
    });
    expect(corrected.status).toBe(200);
    expect(await json<Note>(corrected)).toMatchObject({
      borrowerEmployerId: null,
      borrowerCompanyNumber: '0123456749',
      endsOn: '2026-12-18',
      version: 2,
    });
    const stale = await call(`/api/v1/lending-notes/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { reference: 'SYNTH-TOE-0002', version: 1 },
    });
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-version');
    const staleRemove = await call(`/api/v1/lending-notes/${created.id}`, {
      method: 'DELETE',
      cookie: admin,
      body: { version: 1 },
    });
    expect(staleRemove.status).toBe(409);
    const removed = await call(`/api/v1/lending-notes/${created.id}`, {
      method: 'DELETE',
      cookie: admin,
      body: { version: 2 },
    });
    expect(removed.status).toBe(200);
    const actions = await env.DB.prepare(
      "SELECT action FROM audit_events WHERE resource_type = 'lending-note' ORDER BY rowid",
    ).all<{ action: string }>();
    expect(actions.results.map((row) => row.action)).toEqual([
      'lending-note.added',
      'lending-note.changed',
      'lending-note.removed',
    ]);
    const again = await call(`/api/v1/lending-notes/${created.id}`, {
      method: 'DELETE',
      cookie: admin,
      body: { version: 2 },
    });
    expect(again.status).toBe(404);
  });

  it('returns the same note for a replayed request and refuses a reused id', async () => {
    const id = crypto.randomUUID();
    const first = await note(await add(BODY, admin, id));
    const again = await note(await add(BODY, admin, id), 200);
    expect(again).toEqual(first);
    const reused = await add({ ...BODY, workerId: SAM }, admin, id);
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');
    expect(
      (
        await env.DB.prepare(
          "SELECT count(*) AS n FROM audit_events WHERE resource_type = 'lending-note'",
        ).first<{ n: number }>()
      )?.n,
    ).toBe(1);
  });

  it("refuses the site's supervisor and the lent worker, for reading and for every change", async () => {
    // Sam supervises the site Robin is assigned to; Robin is the lent worker. Neither reads.
    const created = await note(await add(BODY));
    for (const cookie of [supervisor, employee]) {
      expect((await call('/api/v1/lending-notes', { cookie })).status).toBe(403);
      expect((await add(BODY, cookie)).status).toBe(403);
      expect(
        (
          await call(`/api/v1/lending-notes/${created.id}`, {
            method: 'PATCH',
            cookie,
            body: { endsOn: '2027-01-31', version: 1 },
          })
        ).status,
      ).toBe(403);
      expect(
        (
          await call(`/api/v1/lending-notes/${created.id}`, {
            method: 'DELETE',
            cookie,
            body: { version: 1 },
          })
        ).status,
      ).toBe(403);
    }
    expect((await call('/api/v1/lending-notes')).status).toBe(401);
    expect(
      (
        await env.DB.prepare('SELECT version FROM lending_notes WHERE id = ?')
          .bind(created.id)
          .first<{ version: number }>()
      )?.version,
    ).toBe(1);
  });
});

describe('lending notes and the person', () => {
  it("are in the lent worker's own data export and in no one else's", async () => {
    await note(await add(BODY));
    const robin = await json<{ sections: Record<string, Record<string, unknown>[]> }>(
      await call(`/api/v1/privacy/export?workerId=${ROBIN}`, { cookie: admin }),
    );
    expect(robin.sections['lendingNotes']).toEqual([
      expect.objectContaining({
        borrowerEmployer: 'Example Roofing Subcontractor (demo)',
        startsOn: BODY.startsOn,
        endsOn: BODY.endsOn,
        referenceKind: 'permission',
        reference: BODY.reference,
      }),
    ]);
    const sam = await json<{ sections: Record<string, unknown[]> }>(
      await call(`/api/v1/privacy/export?workerId=${SAM}`, { cookie: admin }),
    );
    expect(sam.sections['lendingNotes'] ?? []).toEqual([]);
  });

  it('lose their link when the person is erased, and keep the company facts', async () => {
    // A former worker without a login, so nothing blocks the erasure.
    const formerId = crypto.randomUUID();
    const at = '2026-01-05T08:00:00.000Z';
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO workers (id, display_name, user_id, active, created_at, updated_at) VALUES (?, 'Lent Former (synthetic)', NULL, 0, ?, ?)",
      ).bind(formerId, at, at),
      env.DB.prepare(
        "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, '2026-01-05', '2026-03-31', ?, ?)",
      ).bind(crypto.randomUUID(), formerId, OWN, at, at),
    ]);
    const created = await note(
      await add({ ...BODY, workerId: formerId, startsOn: '2026-02-02', endsOn: '2026-02-06' }),
    );
    const erased = await call('/api/v1/privacy/erase', {
      method: 'POST',
      cookie: admin,
      body: { workerId: formerId, confirmName: 'Lent Former (synthetic)' },
    });
    expect(erased.status, await erased.clone().text()).toBe(200);
    const row = await env.DB.prepare(
      'SELECT worker_id, borrower_employer_id, reference FROM lending_notes WHERE id = ?',
    )
      .bind(created.id)
      .first<{ worker_id: string | null; borrower_employer_id: string; reference: string }>();
    expect(row).toEqual({
      worker_id: null,
      borrower_employer_id: ROOFING,
      reference: BODY.reference,
    });
  });
});

describe('retention of lending notes', () => {
  const today = (): string => localDateIn(new Date(), ZONE);
  const run = () =>
    worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
  const exists = async (id: string): Promise<boolean> =>
    (await env.DB.prepare('SELECT 1 FROM lending_notes WHERE id = ?').bind(id).first()) !== null;
  /** A note inserted directly, since Robin was not an own employee years ago. */
  async function stored(endsOn: string): Promise<string> {
    const id = crypto.randomUUID();
    const at = new Date().toISOString();
    await env.DB.prepare(
      "INSERT INTO lending_notes (id, worker_id, borrower_company_number, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, '0812345603', ?, ?, ?, ?)",
    )
      .bind(id, ROBIN, endsOn, endsOn, at, at)
      .run();
    await env.DB.prepare(
      "INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata) VALUES (?, ?, 'lending-note.added', 'lending-note', ?, ?, '{}')",
    )
      .bind(crypto.randomUUID(), DEMO.admin, id, at)
      .run();
    return id;
  }

  it('keeps a note five years after its last day while no ended-record period is set', async () => {
    const cutoff = yearsBefore(today(), DEFAULT_LENDING_NOTE_YEARS);
    const old = await stored(addDays(cutoff, -1));
    const kept = await stored(cutoff);
    await run();
    expect(await exists(old)).toBe(false);
    expect(await exists(kept)).toBe(true);
    const events = await env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE resource_type = 'lending-note' AND resource_id = ?",
    )
      .bind(old)
      .first<{ n: number }>();
    expect(events?.n).toBe(0);
  });

  it('follows the ended-record period once the company sets one', async () => {
    const { version } = await json<{ version: number }>(
      await call('/api/v1/retention-policy', { cookie: admin }),
    );
    expect(
      (
        await call('/api/v1/retention-policy', {
          method: 'PUT',
          cookie: admin,
          body: { endedRecordYears: 1, version },
        })
      ).status,
    ).toBe(200);
    const cutoff = yearsBefore(today(), 1);
    const old = await stored(addDays(cutoff, -1));
    const kept = await stored(cutoff);
    await run();
    expect(await exists(old)).toBe(false);
    expect(await exists(kept)).toBe(true);
  });
});
