import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { addDays } from '../../src/domain/timesheets';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

// BC6, ADR 0091 amendment of 24 December 2026: a worker's own last day lost to the weather, for
// the note on the control card; synthetic data.
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(new Date());
let admin = '';
let robin = '';

const lastDay = async (cookie = robin): Promise<string | null> => {
  const response = await call('/api/v1/me/weather-return', { cookie });
  expect(response.status).toBe(200);
  return (await json<{ lastDay: string | null }>(response)).lastDay;
};
async function choose(choices: Record<string, boolean>): Promise<void> {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, ...choices },
  });
  expect(saved.status).toBe(200);
}
async function notWorked(date: string, workerId = ROBIN): Promise<string> {
  const id = crypto.randomUUID();
  const response = await call(`/api/v1/worksites/${HARBOUR}/weather-stops`, {
    method: 'POST',
    cookie: admin,
    body: {
      id,
      date,
      kind: 'told-not-to-come',
      weather: 'frost',
      stoppedAt: `${date}T06:00:00.000Z`,
      workerIds: [workerId],
    },
  });
  expect(response.status, await response.clone().text()).toBe(201);
  return id;
}

beforeEach(async () => {
  await resetDatabase();
  [admin, robin] = await Promise.all([signIn(DEMO.admin), signIn(DEMO.employee)]);
});

describe('GET /me/weather-return', () => {
  it('asks for a session and gives nothing unless the company records such days and shows it', async () => {
    expect((await call('/api/v1/me/weather-return')).status).toBe(401);
    await choose({ weatherAbsences: true });
    await notWorked(addDays(today, -1));
    expect(await lastDay()).toBeNull();
    await choose({ weatherReturn: true });
    expect(await lastDay()).toBe(addDays(today, -1));
    await choose({ weatherAbsences: false });
    expect(await lastDay()).toBeNull();
  });

  it('gives a worker their own last day, not another’s, an old one or a withdrawn one', async () => {
    await choose({ weatherAbsences: true, weatherReturn: true });
    await notWorked(addDays(today, -1), KIM);
    expect(await lastDay()).toBeNull();
    await notWorked(addDays(today, -4));
    const later = await notWorked(addDays(today, -2));
    expect(await lastDay()).toBe(addDays(today, -2));
    const withdrawn = await call(`/api/v1/weather-stops/${later}/actions`, {
      method: 'POST',
      cookie: admin,
      body: { mutationId: crypto.randomUUID(), version: 1, action: 'withdraw' },
    });
    expect(withdrawn.status, await withdrawn.clone().text()).toBe(200);
    expect(await lastDay()).toBe(addDays(today, -4));
  });

  it('stops once the worker recorded time on a day since', async () => {
    await choose({ weatherAbsences: true, weatherReturn: true });
    await notWorked(addDays(today, -3));
    expect(await lastDay()).toBe(addDays(today, -3));
    const at = `${addDays(today, -1)}T07:00:00.000Z`;
    await env.DB.prepare(
      'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, 1000, ?, ?, ?, ?, ?)',
    )
      .bind(crypto.randomUUID(), ROBIN, 'start', at, at, HARBOUR, DEMO.employee)
      .run();
    expect(await lastDay()).toBeNull();
  });
});
