import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import {
  call,
  DEMO,
  json,
  resetDatabase,
  signIn,
  workerEnv,
  type EnvOverrides,
} from '../support/api';

// BC16, ADR 0052: permit expiry reminders e-mailed once by the nightly run to the company's own
// mailbox, through the mock provider only. Administrators turn them on and read the log.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ZONE = 'Europe/Brussels';
const MAIL: EnvOverrides = {
  MAIL_PROVIDER: 'mock',
  MAIL_FROM: 'Synthetic office <office@example.invalid>',
};
const REFUSING: EnvOverrides = {
  MAIL_PROVIDER: 'mock',
  MAIL_FROM: 'Synthetic office <office@refuse.example.invalid>',
};

interface Reminder {
  id: string;
  permitId: string;
  worksiteId: string;
  kind: string;
  validUntil: string;
  sendKey: string;
  state: 'pending' | 'sent' | 'failed';
  failure: string | null;
  provider: string | null;
  providerMessageId: string | null;
  attempts: number;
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

const today = (): string => localDateIn(new Date(), ZONE);

async function addPermit(
  validUntil: string,
  extra: Record<string, unknown> = {},
): Promise<{ id: string; version: number }> {
  const response = await call('/api/v1/site-permits', {
    method: 'POST',
    cookie: admin,
    body: {
      id: crypto.randomUUID(),
      worksiteId: HARBOUR,
      kind: 'container',
      reference: 'SYNTH-PERMIT-0042',
      validFrom: addDays(today(), -20),
      validUntil,
      ...extra,
    },
  });
  expect(response.status, await response.clone().text()).toBe(201);
  return (await json<{ permit: { id: string; version: number } }>(response)).permit;
}

async function settings(body: Record<string, unknown>, cookie = admin): Promise<Response> {
  return call('/api/v1/site-permit-settings', { method: 'PUT', cookie, body });
}

async function turnOn(): Promise<void> {
  expect((await settings({ emailReminders: true, version: 0 })).status).toBe(200);
}

async function nightly(overrides: EnvOverrides = MAIL): Promise<void> {
  await worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv(overrides),
  );
}

async function log(cookie = admin): Promise<Reminder[]> {
  const response = await call('/api/v1/site-permit-reminders', { cookie });
  expect(response.status).toBe(200);
  return (await json<{ reminders: Reminder[] }>(response)).reminders;
}

describe('the e-mail reminder setting', () => {
  it('is off by default, says whether mail is configured, and saves against its version', async () => {
    const path = '/api/v1/site-permit-settings';
    expect(await json(await call(path, { cookie: admin }))).toEqual({
      reminderDays: 14,
      emailReminders: false,
      vehiclePaperEmailReminders: false,
      version: 0,
      mail: 'not-configured',
    });
    expect(await json(await call(path, { cookie: admin, env: MAIL }))).toMatchObject({
      mail: 'configured',
    });
    const saved = await settings({ emailReminders: true, version: 0 });
    expect(await json(saved)).toEqual({
      reminderDays: 14,
      emailReminders: true,
      vehiclePaperEmailReminders: false,
      version: 1,
    });
    // A field left out keeps its value.
    expect(await json(await settings({ reminderDays: 5, version: 1 }))).toEqual({
      reminderDays: 5,
      emailReminders: true,
      vehiclePaperEmailReminders: false,
      version: 2,
    });
    expect((await settings({ emailReminders: false, version: 1 })).status).toBe(409);
    expect((await settings({ emailReminders: 'yes', version: 2 })).status).toBe(422);
    expect((await settings({ version: 2 })).status).toBe(422);

    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'site-permit-settings.update' ORDER BY rowid",
    ).all<{ metadata: string }>();
    expect(audit.results.map((row) => JSON.parse(row.metadata) as unknown)).toEqual([
      { reminderDays: 14, emailReminders: true, vehiclePaperEmailReminders: false },
      { reminderDays: 5, emailReminders: true, vehiclePaperEmailReminders: false },
    ]);
  });

  it('answers demo in a demo, which never sends', async () => {
    const answer = await call('/api/v1/site-permit-settings', {
      cookie: admin,
      env: { ...MAIL, DEMO_MODE: 'public-demo' },
    });
    expect(await json(answer)).toMatchObject({ mail: 'demo' });
  });

  it('refuses supervisors, workers and strangers the setting and the log', async () => {
    for (const cookie of [supervisor, employee]) {
      expect((await call('/api/v1/site-permit-reminders', { cookie })).status).toBe(403);
      expect((await settings({ emailReminders: true, version: 0 }, cookie)).status).toBe(403);
    }
    expect((await call('/api/v1/site-permit-reminders')).status).toBe(401);
    expect(await env.DB.prepare('SELECT count(*) AS n FROM site_permit_settings').first('n')).toBe(
      0,
    );
  });
});

describe('the nightly e-mail', () => {
  it('sends nothing while the setting is off or no provider is configured', async () => {
    await addPermit(addDays(today(), 3));
    await nightly();
    await turnOn();
    await nightly({});
    expect(await log()).toEqual([]);
  });

  it('e-mails a permit ending soon once, however often the night runs', async () => {
    const ending = await addPermit(addDays(today(), 3));
    await addPermit(addDays(today(), 40), { kind: 'scaffold' });
    await turnOn();
    await nightly();
    await nightly();
    const [reminder, ...rest] = await log();
    expect(rest).toEqual([]);
    expect(reminder).toMatchObject({
      permitId: ending.id,
      worksiteId: HARBOUR,
      kind: 'container',
      validUntil: addDays(today(), 3),
      state: 'sent',
      failure: null,
      provider: 'mock',
      attempts: 1,
    });
    expect(reminder?.providerMessageId).toBe(`mock-permit-reminder-${reminder?.sendKey ?? ''}`);
  });

  it('leaves out a permit a later one of the same kind continues', async () => {
    const until = addDays(today(), 2);
    await addPermit(until);
    await addPermit(addDays(today(), 60), { validFrom: addDays(until, 1) });
    await turnOn();
    await nightly();
    expect(await log()).toEqual([]);
  });

  it('reminds again of an extended permit once its new last day comes near', async () => {
    const permit = await addPermit(addDays(today(), 1));
    await turnOn();
    await nightly();
    const extended = await call(`/api/v1/site-permits/${permit.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { validUntil: addDays(today(), 10), version: permit.version },
    });
    expect(extended.status).toBe(200);
    await nightly();
    expect((await log()).map((r) => [r.validUntil, r.state])).toEqual(
      expect.arrayContaining([
        [addDays(today(), 1), 'sent'],
        [addDays(today(), 10), 'sent'],
      ]),
    );
  });

  it('records a refused send and tries it again with a new key on a later night', async () => {
    await addPermit(addDays(today(), 3));
    await turnOn();
    await nightly(REFUSING);
    const [failed] = await log();
    expect(failed).toMatchObject({ state: 'failed', failure: 'rejected', attempts: 1 });
    await nightly(MAIL);
    const [retried, ...rest] = await log();
    expect(rest).toEqual([]);
    expect(retried).toMatchObject({ id: failed?.id, state: 'sent', failure: null, attempts: 2 });
    expect(retried?.sendKey).not.toBe(failed?.sendKey);
  });

  it('removes the reminders with their permit', async () => {
    const permit = await addPermit(addDays(today(), 3));
    await turnOn();
    await nightly();
    expect(await log()).toHaveLength(1);
    const removed = await call(`/api/v1/site-permits/${permit.id}`, {
      method: 'DELETE',
      cookie: admin,
      body: { version: permit.version },
    });
    expect(removed.status).toBe(200);
    expect(await env.DB.prepare('SELECT count(*) AS n FROM site_permit_reminders').first('n')).toBe(
      0,
    );
  });
});
