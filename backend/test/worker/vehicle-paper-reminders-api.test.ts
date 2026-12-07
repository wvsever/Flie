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

// BC45, ADR 0049 amendment of 7 December 2026: vehicle paper reminders e-mailed once by the
// nightly run to the company's own mailbox, through the permit reminders' mailer (ADR 0052) and
// the mock provider only. Their own switch; administrators turn it on and read the log.
const ZONE = 'Europe/Brussels';
const MAIL: EnvOverrides = {
  MAIL_PROVIDER: 'mock',
  MAIL_FROM: 'Synthetic office <office@example.invalid>',
};

interface Reminder {
  id: string;
  paperId: string;
  vehicleId: string;
  kind: string;
  validUntil: string;
  sendKey: string;
  state: 'pending' | 'sent' | 'failed';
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

async function van(): Promise<string> {
  const response = await call('/api/v1/vehicles', {
    method: 'POST',
    cookie: admin,
    body: { label: 'Van 1 (demo)', unit: 'km' },
  });
  expect(response.status).toBe(201);
  return (await json<{ id: string }>(response)).id;
}

async function addPaper(
  vehicleId: string,
  validUntil: string,
): Promise<{ id: string; version: number }> {
  const response = await call('/api/v1/vehicle-papers', {
    method: 'POST',
    cookie: admin,
    body: {
      id: crypto.randomUUID(),
      vehicleId,
      kind: 'inspection-certificate',
      reference: 'SYNTH-CERT-0042',
      validUntil,
    },
  });
  expect(response.status, await response.clone().text()).toBe(201);
  return (await json<{ paper: { id: string; version: number } }>(response)).paper;
}

async function settings(body: Record<string, unknown>, cookie = admin): Promise<Response> {
  return call('/api/v1/site-permit-settings', { method: 'PUT', cookie, body });
}

async function nightly(overrides: EnvOverrides = MAIL): Promise<void> {
  await worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv(overrides),
  );
}

async function log(cookie = admin): Promise<Reminder[]> {
  const response = await call('/api/v1/vehicle-paper-reminders', { cookie });
  expect(response.status).toBe(200);
  return (await json<{ reminders: Reminder[] }>(response)).reminders;
}

describe('vehicle paper reminders by e-mail', () => {
  it('has its own switch, off by default, saved and audited with the permit settings', async () => {
    const saved = await settings({ vehiclePaperEmailReminders: true, version: 0 });
    expect(await json(saved)).toEqual({
      reminderDays: 14,
      emailReminders: false,
      vehiclePaperEmailReminders: true,
      version: 1,
    });
    expect((await settings({ vehiclePaperEmailReminders: 1, version: 1 })).status).toBe(422);
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'site-permit-settings.update'",
    ).first<{ metadata: string }>();
    expect(JSON.parse(audit?.metadata ?? '{}')).toEqual({
      reminderDays: 14,
      emailReminders: false,
      vehiclePaperEmailReminders: true,
    });
  });

  it('refuses supervisors, workers and strangers the switch and the log', async () => {
    for (const cookie of [supervisor, employee]) {
      expect((await call('/api/v1/vehicle-paper-reminders', { cookie })).status).toBe(403);
      expect(
        (await settings({ vehiclePaperEmailReminders: true, version: 0 }, cookie)).status,
      ).toBe(403);
    }
    expect((await call('/api/v1/vehicle-paper-reminders')).status).toBe(401);
  });

  it('sends nothing while off, with only the permit switch on, or without a provider', async () => {
    await addPaper(await van(), addDays(today(), 3));
    await nightly();
    expect((await settings({ emailReminders: true, version: 0 })).status).toBe(200);
    await nightly();
    expect((await settings({ vehiclePaperEmailReminders: true, version: 1 })).status).toBe(200);
    await nightly({});
    expect(await log()).toEqual([]);
  });

  it('e-mails a paper ending soon once, and removes the log with the paper', async () => {
    const vehicleId = await van();
    const ending = await addPaper(vehicleId, addDays(today(), 3));
    await addPaper(vehicleId, addDays(today(), -400));
    expect((await settings({ vehiclePaperEmailReminders: true, version: 0 })).status).toBe(200);
    await nightly();
    await nightly();
    const [reminder, ...rest] = await log();
    expect(rest).toEqual([]);
    expect(reminder).toMatchObject({
      paperId: ending.id,
      vehicleId,
      kind: 'inspection-certificate',
      validUntil: addDays(today(), 3),
      state: 'sent',
      provider: 'mock',
      attempts: 1,
    });
    expect(reminder?.providerMessageId).toBe(
      `mock-vehicle-paper-reminder-${reminder?.sendKey ?? ''}`,
    );
    const removed = await call(`/api/v1/vehicle-papers/${ending.id}`, {
      method: 'DELETE',
      cookie: admin,
      body: { version: ending.version },
    });
    expect(removed.status).toBe(200);
    expect(
      await env.DB.prepare('SELECT count(*) AS n FROM vehicle_paper_reminders').first('n'),
    ).toBe(0);
  });

  it('never sends in a demo', async () => {
    await addPaper(await van(), addDays(today(), 3));
    expect((await settings({ vehiclePaperEmailReminders: true, version: 0 })).status).toBe(200);
    await nightly({ ...MAIL, DEMO_MODE: 'public-demo' });
    expect(
      await env.DB.prepare('SELECT count(*) AS n FROM vehicle_paper_reminders').first('n'),
    ).toBe(0);
  });
});
