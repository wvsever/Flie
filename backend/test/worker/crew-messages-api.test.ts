import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC20 crew messages (ADR 0034): administrators send to any site's crew, a supervisor to the
// crew of a site they supervise today; recipients are fixed when sent; each recipient reads
// and confirms only their own; everyone else gets 404.

const SITE = {
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
  depot: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03',
};
const WORKER = {
  sam: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01',
  robin: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02',
  kim: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03',
};

interface Recipient {
  workerId: string;
  workerName: string;
  canRead: boolean;
  confirmedAt: string | null;
  confirmedLanguage: string | null;
}
interface Sent {
  id: string;
  worksiteId: string;
  date: string;
  kind: string;
  originalLanguage: string;
  requiresConfirmation: boolean;
  versions: { language: string; body: string; suggested?: boolean }[];
  senderName: string;
  recipients: Recipient[];
}
interface Received {
  id: string;
  siteLabel: string;
  versions: { language: string; body: string; suggested?: boolean }[];
  confirmedAt: string | null;
  confirmedLanguage: string | null;
}

/** The company's today and tomorrow, in Europe/Brussels as the demo company is. */
function localDay(offset = 0): string {
  const date = new Date(Date.now() + offset * 86_400_000);
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(date);
}

let admin = '';
let sam = '';
let robin = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, sam, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

const NOTE = {
  kind: 'safety',
  originalLanguage: 'nl',
  body: 'Draag een harnas op de stelling vanaf niveau 3.',
  requiresConfirmation: true,
  translations: [{ language: 'fr', body: "Portez un harnais sur l'échafaudage dès le niveau 3." }],
};

function send(
  fields: Record<string, unknown> = {},
  cookie = admin,
  site = SITE.harbour,
): Promise<Response> {
  return call(`/api/v1/worksites/${site}/crew-messages`, {
    method: 'POST',
    cookie,
    body: { id: crypto.randomUUID(), date: localDay(), ...NOTE, ...fields },
  });
}

function confirm(id: string, language: string, cookie = robin): Promise<Response> {
  return call(`/api/v1/me/crew-messages/${id}/confirm`, {
    method: 'POST',
    cookie,
    body: { language },
  });
}

describe('sending a crew message', () => {
  it('fixes the recipients to the site crew of the day, except the sender', async () => {
    const response = await send({}, sam);
    expect(response.status).toBe(201);
    const message = await json<Sent>(response);
    expect(message.senderName).toBe('Sam Supervisor (demo)');
    expect(message.versions).toEqual([
      { language: 'nl', body: NOTE.body, suggested: false },
      { language: 'fr', body: NOTE.translations[0]?.body, suggested: false },
    ]);
    expect(message.recipients).toEqual([
      {
        workerId: WORKER.kim,
        workerName: 'Kim Roofer (demo, no login)',
        canRead: false,
        confirmedAt: null,
        confirmedLanguage: null,
      },
      {
        workerId: WORKER.robin,
        workerName: 'Robin Worker (demo)',
        canRead: true,
        confirmedAt: null,
        confirmedLanguage: null,
      },
    ]);
    // A later assignment change does not change who was asked.
    await env.DB.prepare('UPDATE assignments SET ends_on = ? WHERE worker_id = ?')
      .bind('2026-01-06', WORKER.robin)
      .run();
    const list = await json<{ messages: Sent[] }>(
      await call(`/api/v1/worksites/${SITE.harbour}/crew-messages`, { cookie: admin }),
    );
    expect(list.messages.map((m) => m.recipients.length)).toEqual([2]);
  });

  it('lets an administrator send to tomorrow and includes the supervisor', async () => {
    const message = await json<Sent>(await send({ date: localDay(1) }));
    expect(message.date).toBe(localDay(1));
    expect(message.recipients.map((r) => r.workerId).sort()).toEqual(
      [WORKER.kim, WORKER.robin, WORKER.sam].sort(),
    );
  });

  it('keeps a translation the browser suggested, and counts the mark as part of the message', async () => {
    const id = crypto.randomUUID();
    const suggested = { translations: [{ ...NOTE.translations[0], suggested: true }] };
    const response = await send({ id, ...suggested });
    expect(response.status).toBe(201);
    expect((await json<Sent>(response)).versions.map((version) => version.suggested)).toEqual([
      false,
      true,
    ]);
    // The same texts without the mark are another message under a used id.
    expect((await send({ id })).status).toBe(409);
    expect((await send({ id, ...suggested })).status).toBe(200);
  });

  it('answers a replay with the stored message and refuses a reused id', async () => {
    const id = crypto.randomUUID();
    expect((await send({ id })).status).toBe(201);
    const replay = await send({ id });
    expect(replay.status).toBe(200);
    expect((await json<Sent>(replay)).id).toBe(id);
    const reused = await send({ id, body: 'Something else' });
    expect(reused.status).toBe(409);
    expect((await json<{ reason: string }>(reused)).reason).toBe('mutation-reused');
    expect(
      await env.DB.prepare(
        "SELECT count(*) AS n FROM audit_events WHERE action = 'crew-message.send'",
      ).first<number>('n'),
    ).toBe(1);
  });

  it('refuses workers, other supervisors’ sites, unknown sites and an empty crew', async () => {
    expect((await send({}, robin)).status).toBe(403);
    expect((await send({}, sam, SITE.yard)).status).toBe(404);
    expect((await send({}, admin, crypto.randomUUID())).status).toBe(404);
    const empty = await send({}, admin, SITE.yard);
    expect(empty.status).toBe(409);
    expect((await json<{ reason: string }>(empty)).reason).toBe('no-crew');
    const archived = await send({}, admin, SITE.depot);
    expect(archived.status).toBe(409);
    expect((await json<{ reason: string }>(archived)).reason).toBe('site-archived');
  });

  it('validates the day, kind, languages and text', async () => {
    const cases: [Record<string, unknown>, string][] = [
      [{ date: localDay(2) }, 'date'],
      [{ date: localDay(-1) }, 'date'],
      [{ kind: 'gossip' }, 'kind'],
      [{ originalLanguage: 'xx' }, 'originalLanguage'],
      [{ body: '   ' }, 'body'],
      [{ body: 'x'.repeat(1001) }, 'body'],
      [{ translations: [{ language: 'nl', body: 'dubbel' }] }, 'translations'],
      [{ translations: [{ language: 'qq', body: 'x' }] }, 'translations'],
      [
        {
          translations: ['fr', 'de', 'en', 'pl', 'ro', 'pt'].map((language) => ({
            language,
            body: 'x',
          })),
        },
        'translations',
      ],
      [{ requiresConfirmation: 'yes' }, 'requiresConfirmation'],
    ];
    for (const [fields, field] of cases) {
      const response = await send(fields);
      expect(response.status, JSON.stringify(fields)).toBe(422);
      expect((await json<{ field: string }>(response)).field).toBe(field);
    }
  });

  it('limits a site to 20 messages a day', async () => {
    for (let index = 0; index < 20; index += 1)
      expect((await send({ requiresConfirmation: false })).status).toBe(201);
    const response = await send();
    expect(response.status).toBe(409);
    expect((await json<{ reason: string }>(response)).reason).toBe('too-many-messages');
  });
});

describe('reading and confirming', () => {
  it('shows a recipient their own messages and confirmation only', async () => {
    const sent = await json<Sent>(await send());
    const mine = await json<{ messages: Received[] }>(
      await call('/api/v1/me/crew-messages', { cookie: robin }),
    );
    expect(mine.messages).toHaveLength(1);
    expect(mine.messages[0]).not.toHaveProperty('recipients');
    expect(mine.messages[0]?.siteLabel).toBe('Harbour Lane 12 (demo)');

    const confirmed = await confirm(sent.id, 'fr');
    expect(confirmed.status).toBe(200);
    const first = await json<Received>(confirmed);
    expect(first.confirmedLanguage).toBe('fr');
    expect(first.confirmedAt).not.toBeNull();
    // A second confirmation, in another language, returns the first unchanged.
    const again = await json<Received>(await confirm(sent.id, 'nl'));
    expect(again.confirmedAt).toBe(first.confirmedAt);
    expect(again.confirmedLanguage).toBe('fr');
    expect(
      await env.DB.prepare(
        "SELECT count(*) AS n FROM audit_events WHERE action = 'crew-message.confirm'",
      ).first<number>('n'),
    ).toBe(1);

    const site = await json<{ messages: Sent[] }>(
      await call(`/api/v1/worksites/${SITE.harbour}/crew-messages`, { cookie: sam }),
    );
    const robinRow = site.messages[0]?.recipients.find((r) => r.workerId === WORKER.robin);
    expect(robinRow?.confirmedLanguage).toBe('fr');
  });

  it('refuses another person’s message, a language without a version and an unasked confirmation', async () => {
    // Sam sends; Sam is not a recipient of his own message.
    const own = await json<Sent>(await send({}, sam));
    expect((await confirm(own.id, 'nl', sam)).status).toBe(404);
    expect((await confirm(crypto.randomUUID(), 'nl')).status).toBe(404);
    const missing = await confirm(own.id, 'de');
    expect(missing.status).toBe(422);
    const plain = await json<Sent>(await send({ requiresConfirmation: false }));
    const unasked = await confirm(plain.id, 'nl');
    expect(unasked.status).toBe(409);
    expect((await json<{ reason: string }>(unasked)).reason).toBe('not-requested');
    // Sam receives the administrator's message, never his own.
    const samList = await json<{ messages: Received[] }>(
      await call('/api/v1/me/crew-messages', { cookie: sam }),
    );
    expect(samList.messages.map((m) => m.id)).toEqual([plain.id]);
  });

  // ADR 0034 amendment of 2 January 2027.
  it('looks up an earlier period for an administrator only', async () => {
    const { id } = await json<Sent>(await send());
    await env.DB.prepare("UPDATE crew_messages SET message_date = '2026-03-10' WHERE id = ?")
      .bind(id)
      .run();
    const read = (query: string, cookie = admin): Promise<Response> =>
      call(`/api/v1/worksites/${SITE.harbour}/crew-messages${query}`, { cookie });
    const ids = async (query: string): Promise<string[]> =>
      (await json<{ messages: Sent[] }>(await read(query))).messages.map((one) => one.id);
    expect(await ids('')).toEqual([]);
    expect(await ids('?from=2026-03-10&to=2026-03-10')).toEqual([id]);
    expect(await ids('?from=2026-01-01&to=2026-03-09')).toEqual([]);
    expect(await ids('?from=2026-03-11&to=2026-06-10')).toEqual([]);
    for (const [query, reason] of [
      ['?from=2026-03-10', 'date'],
      ['?to=2026-03-10', 'order'],
      ['?from=2026-03-11&to=2026-03-10', 'order'],
      ['?from=2026-03-10&to=2026-06-10', 'too-long'],
    ] as const) {
      const refused = await read(query);
      expect(refused.status).toBe(422);
      expect(await json<{ reason: string }>(refused)).toMatchObject({ reason });
    }
    const period = '?from=2026-03-10&to=2026-03-10';
    expect((await read(period, sam)).status).toBe(403);
    expect((await read(period, robin)).status).toBe(403);
  });

  it('keeps a site’s messages from workers and other supervisors', async () => {
    await send();
    expect(
      (await call(`/api/v1/worksites/${SITE.harbour}/crew-messages`, { cookie: robin })).status,
    ).toBe(403);
    expect(
      (await call(`/api/v1/worksites/${SITE.yard}/crew-messages`, { cookie: sam })).status,
    ).toBe(404);
    expect((await call('/api/v1/me/crew-messages')).status).toBe(401);
  });
});

describe('privacy', () => {
  it('exports received and sent messages and erases a recipient’s rows', async () => {
    const sent = await json<Sent>(await send({}, sam));
    await confirm(sent.id, 'nl');
    const exported = await json<{
      sections: { crewMessagesReceived: { id: string }[]; crewMessagesSent: { id: string }[] };
    }>(
      await call(`/api/v1/privacy/export?workerId=${WORKER.robin}`, {
        cookie: admin,
      }),
    );
    expect(exported.sections.crewMessagesReceived.map((m) => m.id)).toEqual([sent.id]);
    const samExport = await json<{ sections: { crewMessagesSent: { id: string }[] } }>(
      await call(`/api/v1/privacy/export?userId=${DEMO.supervisor}`, { cookie: admin }),
    );
    expect(samExport.sections.crewMessagesSent.map((m) => m.id)).toEqual([sent.id]);
  });

  it('erases a former worker’s recipient rows and keeps what others sent', async () => {
    const sent = await json<Sent>(await send());
    await confirm(sent.id, 'fr');
    // Robin leaves: no current engagement, assignment or login, so erasure is allowed.
    await env.DB.batch([
      env.DB.prepare('UPDATE engagements SET ends_on = ? WHERE worker_id = ?').bind(
        '2026-01-06',
        WORKER.robin,
      ),
      env.DB.prepare('UPDATE assignments SET ends_on = ? WHERE worker_id = ?').bind(
        '2026-01-06',
        WORKER.robin,
      ),
      env.DB.prepare("UPDATE users SET status = 'deactivated' WHERE id = ?").bind(DEMO.employee),
      env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(DEMO.employee),
    ]);
    const erased = await call('/api/v1/privacy/erase', {
      method: 'POST',
      cookie: admin,
      body: { workerId: WORKER.robin, confirmName: 'Robin Worker (demo)' },
    });
    expect(erased.status).toBe(200);
    const site = await json<{ messages: Sent[] }>(
      await call(`/api/v1/worksites/${SITE.harbour}/crew-messages`, { cookie: admin }),
    );
    expect(site.messages[0]?.recipients.map((r) => r.workerId)).toEqual([WORKER.kim, WORKER.sam]);
  });
});
