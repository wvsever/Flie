import { env } from 'cloudflare:workers';
import { expect, it } from 'vitest';
import worker from '../../src/worker/index';
import { DEMO, json, resetDatabase, signIn, call, workerEnv } from '../support/api';
import { meteredD1, newMeter } from './metered-d1';

const SECRET = {
  OFFICIAL_ID_KEY: btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, i) => i + 1))),
};

// ADR 0137: the heaviest quiet night, with every period set, the weekly office e-mail sent and an
// old damage file deleted, stays under D1's 50 calls per run on the free plan.
it('sends the weekly office e-mail within the calls of one nightly run', async () => {
  await resetDatabase();
  const cookie = await signIn(DEMO.admin);
  const current = await json<object>(await call('/api/v1/company-choices', { cookie }));
  const body = { ...current, officeMail: true, inspectionVisits: true, vehicleLetters: true };
  expect((await call('/api/v1/company-choices', { method: 'PUT', cookie, body })).status).toBe(200);
  // A draft of the privacy papers is compared with today's settings (ADR 0171), without a call more.
  const papers = await json<{ settings: object; answers: object; version: number }>(
    await call('/api/v1/privacy-papers', { cookie }),
  );
  const kept = { answers: papers.answers, version: papers.version, draftOf: papers.settings };
  expect((await call('/api/v1/privacy-papers', { method: 'PUT', cookie, body: kept })).status).toBe(
    200,
  );
  // A visit by an inspectorate is stored encrypted and opened for the count (BC92, ADR 0171).
  const visit = {
    id: crypto.randomUUID(),
    worksiteId: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
    visitedOn: '2026-01-05',
    authority: 'labour',
    lines: [{ id: crypto.randomUUID(), kind: 'papers', text: 'Synthetic', dueOn: '2026-01-20' }],
  };
  const visits = { method: 'POST', cookie, body: visit, env: SECRET };
  expect((await call('/api/v1/inspection-visits', visits)).status).toBe(201);
  const at = new Date().toISOString();
  await env.DB.batch([
    env.DB.prepare(
      'INSERT INTO retention_policy (id, time_record_years, plan_years, work_order_years, audit_years, ended_record_years, version, updated_by, updated_at) VALUES (1, 1, 1, 1, 1, 1, 1, ?, ?)',
    ).bind(DEMO.admin, at),
    env.DB.prepare(
      "INSERT INTO company_papers (id, kind, name, notice_by, created_at, updated_at) VALUES ('p', 'other', 'Paper', '2026-01-01', ?1, ?1)",
    ).bind(at),
    env.DB.prepare(
      "INSERT INTO damage_files (id, kind, happened_on, place, description, closed_on, created_at, updated_at) VALUES ('d', 'theft', '2020-01-01', 'x', 'y', '2020-02-01', ?1, ?1)",
    ).bind(at),
  ]);
  // Older work permits in plain text wait for a night without the e-mail (ADR 0209).
  const permit = env.DB.prepare(
    "INSERT INTO dossier_documents (id, worker_id, kind, valid_from, created_at, updated_at) SELECT ?1, id, 'work-permit', '2026-01-01', ?2, ?2 FROM workers LIMIT 1",
  );
  await env.DB.batch([permit.bind('older-1', at), permit.bind('older-2', at)]);
  // So does a line of the accident log (ADR 0201), which goes before the permits.
  await env.DB.prepare(
    `INSERT INTO accident_log (id, worker_id, place, happened_on, happened_at, told_on, commuting,
       activity, event, protection, police, third_party, witnesses, handling, version, created_at,
       updated_at)
     SELECT 'older-3', id, 'Depot', ?2, '10:20', ?2, 0, 'Climbing', 'Slipped', '[]', 'no', 'no',
       'no', 'undecided', 1, ?1, ?1 FROM workers LIMIT 1`,
  )
    .bind(at, at.slice(0, 10))
    .run();
  const night = async (): Promise<number> => {
    const meter = newMeter();
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv({
        DB: meteredD1(env.DB, meter),
        ...SECRET,
        MAIL_PROVIDER: 'mock',
        MAIL_FROM: 'Office <office@example.invalid>',
      }),
    );
    return meter.calls;
  };
  const sealed = () => env.DB.prepare('SELECT count(*) AS n FROM sealed_work_permits').first('n');
  const accidents = () => env.DB.prepare('SELECT count(*) AS n FROM accident_records').first('n');
  const calls = await night();
  expect(await env.DB.prepare('SELECT state FROM office_mails').first('state')).toBe('sent');
  expect(await env.DB.prepare('SELECT count(*) AS n FROM damage_files').first('n')).toBe(0);
  expect(calls).toBeLessThan(50);
  expect([await accidents(), await sealed()]).toEqual([0, 0]);
  const second = await night();
  expect([await accidents(), await sealed()]).toEqual([1, 0]);
  const third = await night();
  expect([await accidents(), await sealed()]).toEqual([1, 2]);
  console.log(`D1 calls: ${[calls, second, third].join(', ')}, the first with the e-mail`);
  expect(second).toBeLessThan(50);
  expect(third).toBeLessThan(50);
});
