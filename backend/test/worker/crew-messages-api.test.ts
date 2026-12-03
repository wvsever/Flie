import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn, startOfLocalDay } from '../../src/domain/dates';
import { yearsBefore } from '../../src/domain/retention';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC20, ADR 0034: crew messages. Harbour Lane 12's crew is Sam (supervisor), Robin and Kim (no
// sign-in); Lou, added here, works at the yard only. Every text is invented.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const DEPOT = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03';
const SAM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const EMPLOYER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const LOU_USER = '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a09';
const LOU = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e09';
const ZONE = 'Europe/Brussels';

const today = (): string => localDateIn(new Date(), ZONE);

interface Recipient {
  workerId: string;
  workerName: string;
  hasSignIn: boolean;
  confirmedAt: string | null;
}
interface Message {
  id: string;
  worksiteId: string;
  date: string;
  kind: string;
  originalLanguage: string;
  texts: { language: string; body: string; suggested?: boolean }[];
  askConfirmation: boolean;
  sentByName: string;
  confirmedAt?: string | null;
  recipients?: Recipient[];
}

const note = (overrides: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  date: today(),
  kind: 'safety',
  originalLanguage: 'nl',
  askConfirmation: true,
  texts: [
    { language: 'nl', body: 'Helm en veiligheidsschoenen verplicht op de vloerplaat (demo).' },
    { language: 'fr', body: 'Casque et chaussures de sécurité obligatoires sur la dalle (démo).' },
  ],
  ...overrides,
});

let admin = '';
let sam = '';
let robin = '';
let lou = '';

beforeEach(async () => {
  await resetDatabase();
  const at = '2026-01-05T08:00:00.000Z';
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO users (id, display_name, role, status, created_at, updated_at) VALUES (?, 'Lou Yard (demo)', 'employee', 'active', ?, ?)",
    ).bind(LOU_USER, at, at),
    env.DB.prepare(
      "INSERT INTO workers (id, display_name, user_id, created_at, updated_at) VALUES (?, 'Lou Yard (demo)', ?, ?, ?)",
    ).bind(LOU, LOU_USER, at, at),
    env.DB.prepare(
      "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, '2026-01-05', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), LOU, EMPLOYER, at, at),
    env.DB.prepare(
      "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, 'crew', '2026-01-05', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), LOU, YARD, at, at),
  ]);
  admin = await signIn(DEMO.admin);
  sam = await signIn(DEMO.supervisor);
  robin = await signIn(DEMO.employee);
  lou = await signIn(LOU_USER);
});

const send = (cookie: string, site: string, body: unknown) =>
  call(`/api/v1/worksites/${site}/crew-messages`, { method: 'POST', cookie, body });
const siteList = async (cookie: string, site = HARBOUR) =>
  call(`/api/v1/worksites/${site}/crew-messages`, { cookie });
const mine = async (cookie: string): Promise<Message[]> => {
  const response = await call('/api/v1/me/crew-messages', { cookie });
  expect(response.status).toBe(200);
  return (await json<{ messages: Message[] }>(response)).messages;
};
const confirm = (cookie: string, id: string, mutationId: string = crypto.randomUUID()) =>
  call(`/api/v1/crew-messages/${id}/confirmations`, {
    method: 'POST',
    cookie,
    body: { mutationId },
  });

describe('sending a crew message', () => {
  it("sends to the site's crew that day, and a repeat is a replay", async () => {
    const body = note();
    const sent = await send(admin, HARBOUR, body);
    expect(sent.status).toBe(201);
    expect(await json(sent)).toEqual({ id: body.id, recipients: 3, replayed: false });

    const again = await send(admin, HARBOUR, body);
    expect(again.status).toBe(200);
    expect(await json(again)).toEqual({ id: body.id, recipients: 3, replayed: true });
    const reused = await send(admin, HARBOUR, { ...body, texts: [body.texts[0]] });
    expect(reused.status).toBe(409);
    expect(await json(reused)).toMatchObject({ reason: 'mutation-reused' });

    const list = await json<{ messages: Message[] }>(await siteList(admin));
    expect(list.messages).toHaveLength(1);
    expect(list.messages[0]).toMatchObject({
      id: body.id,
      kind: 'safety',
      originalLanguage: 'nl',
      askConfirmation: true,
      sentByName: 'Alex Admin (demo)',
    });
    expect(list.messages[0]?.texts.map((text) => text.language)).toEqual(['nl', 'fr']);
    expect(list.messages[0]?.texts.map((text) => text.suggested)).toEqual([false, false]);
    expect(list.messages[0]?.recipients).toEqual([
      {
        workerId: KIM,
        workerName: 'Kim Roofer (demo, no login)',
        hasSignIn: false,
        confirmedAt: null,
      },
      { workerId: ROBIN, workerName: 'Robin Worker (demo)', hasSignIn: true, confirmedAt: null },
      { workerId: SAM, workerName: 'Sam Supervisor (demo)', hasSignIn: true, confirmedAt: null },
    ]);
    // Counts and languages only in the audit trail, never the text.
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'crew-message.send' AND resource_id = ?",
    )
      .bind(body.id)
      .first<{ metadata: string }>();
    expect(JSON.parse(audit?.metadata ?? '{}')).toEqual({
      worksiteId: HARBOUR,
      recipients: 3,
      languages: ['nl', 'fr'],
      kind: 'safety',
    });
  });

  it('keeps a version the browser suggested, marked for the crew, and refuses a suggested original', async () => {
    const body = note({
      texts: [
        { language: 'nl', body: 'Helm verplicht op de vloerplaat (demo).' },
        { language: 'fr', body: 'Casque obligatoire sur la dalle (démo).', suggested: true },
      ],
    });
    expect((await send(admin, HARBOUR, body)).status).toBe(201);
    // The mark is part of the message: the same texts without it are another message.
    const unmarked = note({ id: body.id });
    expect((await send(admin, HARBOUR, unmarked)).status).toBe(409);
    expect((await send(admin, HARBOUR, body)).status).toBe(200);
    const robins = await mine(robin);
    expect(robins[0]?.texts).toEqual([
      { language: 'nl', body: 'Helm verplicht op de vloerplaat (demo).', suggested: false },
      { language: 'fr', body: 'Casque obligatoire sur la dalle (démo).', suggested: true },
    ]);

    const original = await send(
      admin,
      HARBOUR,
      note({ texts: [{ language: 'nl', body: 'Helm op (demo).', suggested: true }] }),
    );
    expect(original.status).toBe(422);
  });

  it('lets a supervisor write to their own crew only, without themselves', async () => {
    const sent = await send(sam, HARBOUR, note());
    expect(sent.status).toBe(201);
    expect(await json(sent)).toMatchObject({ recipients: 2 });
    // The yard is not Sam's: it reads as unknown, for sending and for reading.
    expect((await send(sam, YARD, note())).status).toBe(404);
    expect((await siteList(sam, YARD)).status).toBe(404);
    expect((await siteList(sam)).status).toBe(200);
  });

  it('refuses workers, other days, sites without a crew and archived sites', async () => {
    expect((await send(robin, HARBOUR, note())).status).toBe(403);
    expect((await siteList(robin)).status).toBe(403);
    const past = await send(admin, HARBOUR, note({ date: addDays(today(), -1) }));
    expect(past.status).toBe(422);
    expect(await json(past)).toMatchObject({ field: 'date', reason: 'in-the-past' });
    expect((await send(admin, HARBOUR, note({ date: addDays(today(), 15) }))).status).toBe(422);
    const empty = await send(admin, HARBOUR, note({ texts: [{ language: 'fr', body: 'Casque' }] }));
    expect(await json(empty)).toMatchObject({ field: 'texts', reason: 'missing-original' });
    const noCrew = await send(admin, DEPOT, note());
    expect(noCrew.status).toBe(409);
    expect(await json(noCrew)).toMatchObject({ reason: 'site-archived' });
    // Lou's yard has a crew of one; a day after an unknown site has none.
    expect((await send(admin, crypto.randomUUID(), note())).status).toBe(404);
    expect(await env.DB.prepare('SELECT count(*) AS n FROM crew_messages').first('n')).toBe(0);
  });

  it('refuses a site whose crew is empty that day', async () => {
    await env.DB.prepare('UPDATE assignments SET ends_on = ? WHERE worker_id = ?')
      .bind(addDays(today(), -1), LOU)
      .run();
    const response = await send(admin, YARD, note());
    expect(response.status).toBe(409);
    expect(await json(response)).toMatchObject({ reason: 'no-crew' });
  });
});

describe('reading and confirming', () => {
  it('shows each worker only their own messages and their own confirmation', async () => {
    const body = note();
    await send(admin, HARBOUR, body);
    await send(admin, YARD, note({ kind: 'instruction', askConfirmation: false }));

    const robins = await mine(robin);
    expect(robins).toHaveLength(1);
    expect(robins[0]).toMatchObject({ id: body.id, confirmedAt: null, worksiteId: HARBOUR });
    expect(robins[0]).not.toHaveProperty('recipients');
    expect(JSON.stringify(robins)).not.toContain(KIM);
    const lous = await mine(lou);
    expect(lous.map((message) => message.worksiteId)).toEqual([YARD]);

    // Another worker's message reads as unknown, and nothing changes.
    expect((await confirm(lou, body.id)).status).toBe(404);
    // Admins have no worker record here: nothing is addressed to them.
    expect(await mine(admin)).toEqual([]);
    expect((await confirm(admin, body.id)).status).toBe(404);
  });

  it('records a confirmation once; a replay and a second tap keep the first time', async () => {
    const body = note();
    await send(admin, HARBOUR, body);
    const mutationId = crypto.randomUUID();
    const first = await confirm(robin, body.id, mutationId);
    expect(first.status).toBe(201);
    const { confirmedAt } = await json<{ confirmedAt: string }>(first);

    const replay = await confirm(robin, body.id, mutationId);
    expect(replay.status).toBe(200);
    expect(await json(replay)).toEqual({ confirmedAt, replayed: true });
    const second = await confirm(robin, body.id);
    expect(await json(second)).toEqual({ confirmedAt, replayed: true });
    expect((await mine(robin))[0]?.confirmedAt).toBe(confirmedAt);

    // The same mutation id from Sam's phone is not Sam's confirmation.
    const reused = await confirm(sam, body.id, mutationId);
    expect(reused.status).toBe(409);
    expect(await json(reused)).toMatchObject({ reason: 'mutation-reused' });

    const list = await json<{ messages: Message[] }>(await siteList(sam));
    expect(list.messages[0]?.recipients?.map((r) => [r.workerId, r.confirmedAt])).toEqual([
      [KIM, null],
      [ROBIN, confirmedAt],
      [SAM, null],
    ]);
  });

  it('refuses a confirmation nobody asked for, and a malformed one', async () => {
    const body = note({ askConfirmation: false });
    await send(admin, HARBOUR, body);
    const response = await confirm(robin, body.id);
    expect(response.status).toBe(409);
    expect(await json(response)).toMatchObject({ reason: 'no-confirmation-asked' });
    const malformed = await call(`/api/v1/crew-messages/${body.id}/confirmations`, {
      method: 'POST',
      cookie: robin,
      body: { mutationId: 'tap-1' },
    });
    expect(malformed.status).toBe(422);
  });
});

describe('retention', () => {
  it('deletes messages dated before the plan period with their texts, recipients and audit events', async () => {
    const cutoff = yearsBefore(today(), 1);
    const old = crypto.randomUUID();
    const kept = crypto.randomUUID();
    for (const [id, date] of [
      [old, addDays(cutoff, -1)],
      [kept, cutoff],
    ] as const) {
      const at = startOfLocalDay(date, ZONE);
      await env.DB.batch([
        env.DB.prepare(
          "INSERT INTO crew_messages (id, worksite_id, message_date, kind, original_language, ask_confirmation, sent_by, sent_at) VALUES (?, ?, ?, 'instruction', 'en', 0, ?, ?)",
        ).bind(id, HARBOUR, date, DEMO.admin, at),
        env.DB.prepare(
          "INSERT INTO crew_message_texts (message_id, language, body) VALUES (?, 'en', 'Delivery at 10 (demo)')",
        ).bind(id),
        env.DB.prepare(
          'INSERT INTO crew_message_recipients (message_id, worker_id) VALUES (?, ?)',
        ).bind(id, ROBIN),
        env.DB.prepare(
          "INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata) VALUES (?, ?, 'crew-message.send', 'crew-message', ?, ?, '{}')",
        ).bind(crypto.randomUUID(), DEMO.admin, id, at),
      ]);
    }
    const { version } = await json<{ version: number }>(
      await call('/api/v1/retention-policy', { cookie: admin }),
    );
    expect(
      (
        await call('/api/v1/retention-policy', {
          method: 'PUT',
          cookie: admin,
          body: { planYears: 1, version },
        })
      ).status,
    ).toBe(200);
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    const count = async (table: string, column: string, id: string): Promise<unknown> =>
      env.DB.prepare(`SELECT count(*) AS n FROM ${table} WHERE ${column} = ?`).bind(id).first('n');
    expect(await count('crew_messages', 'id', old)).toBe(0);
    expect(await count('crew_message_texts', 'message_id', old)).toBe(0);
    expect(await count('crew_message_recipients', 'message_id', old)).toBe(0);
    expect(await count('audit_events', 'resource_id', old)).toBe(0);
    expect(await count('crew_messages', 'id', kept)).toBe(1);
    expect(await count('crew_message_recipients', 'message_id', kept)).toBe(1);
    expect(await count('audit_events', 'resource_id', kept)).toBe(1);
    const sweep = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'retention.records-sweep' ORDER BY rowid DESC LIMIT 1",
    ).first<{ metadata: string }>();
    expect(JSON.parse(sweep?.metadata ?? '{}')).toMatchObject({ plans: { crewMessages: 1 } });
  });
});
