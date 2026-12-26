import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC82, ADR 0158: letters by which a creditor claims what the company owes, encrypted, for
// administrators. The last day for the declaration is the browser's (payment-hold-rules.spec.ts).
const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
const LOCKED = {};
const UNLOCKED = { OFFICIAL_ID_KEY: KEY };
const FIRST = '5d2c8e14-3f6a-4b7c-9d8e-0a1b2c3d4e82';
const SECOND = '5d2c8e14-3f6a-4b7c-9d8e-0a1b2c3d4e83';
const today = localDateIn(new Date(), 'Europe/Brussels');
const ago = (days: number): string => addDays(today, -days);

type Fields = Record<string, unknown>;
let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
const send = (method: string, path: string, body?: Fields, cookie = admin, keys = UNLOCKED) =>
  call(`/api/v1${path}`, {
    method,
    cookie,
    env: keys,
    ...(body === undefined ? {} : { body }),
  });
const refusal = async (response: Response): Promise<unknown[]> => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field, reason];
};
const choose = async (fields: Fields): Promise<void> => {
  const current = await json<Fields>(await send('GET', '/company-choices'));
  expect((await send('PUT', '/company-choices', { ...current, ...fields })).status).toBe(200);
};
const letter = (over: Fields = {}): Fields => ({
  id: FIRST,
  partyName: 'Synthetic Roofing',
  companyNumber: '0876.543.270',
  claimantKind: 'tax',
  claimant: 'Synthetic Tax Office',
  reference: 'SYNTH-CLAIM-1',
  receivedOn: ago(20),
  kind: 'hold',
  amountCents: 420_000,
  declaredOn: null,
  closedOn: null,
  ...over,
});
const list = async (): Promise<{ enabled: boolean; years: number; holds: Fields[] }> =>
  json(await send('GET', '/payment-holds'));

describe('letters that a creditor claims what the company owes', () => {
  it('gives the Overview the days of open letters, and nothing without the key', async () => {
    const days = async (keys = UNLOCKED as { OFFICIAL_ID_KEY?: string }): Promise<unknown> =>
      (
        await json<Fields>(
          await send('GET', '/office-reminders', undefined, admin, keys as typeof UNLOCKED),
        )
      )['undeclaredHolds'];
    expect(await days()).toEqual([]);
    await choose({ paymentHolds: true });
    await send('POST', '/payment-holds', letter());
    await send('POST', '/payment-holds', letter({ id: SECOND, kind: 'other' }));
    expect(await days()).toEqual([ago(20)]);
    expect(await days({})).toEqual([]);
    const other = btoa(String.fromCharCode(...Array.from({ length: 32 }, () => 7)));
    expect(await days({ OFFICIAL_ID_KEY: other })).toEqual([]);
    await send('PUT', `/payment-holds/${FIRST}`, letter({ version: 1, declaredOn: ago(1) }));
    expect(await days()).toEqual([]);
  });

  it('keeps nothing until the company chooses to', async () => {
    expect(await list()).toEqual({ enabled: false, years: 5, holds: [] });
    expect(await refusal(await send('POST', '/payment-holds', letter()))).toEqual([
      409,
      undefined,
      'switched-off',
    ]);
  });

  it('adds once, changes against the version read, and stores no fact readably', async () => {
    await choose({ paymentHolds: true });
    expect((await send('POST', '/payment-holds', letter())).status).toBe(201);
    expect((await send('POST', '/payment-holds', letter())).status).toBe(200);
    expect(
      await refusal(await send('POST', '/payment-holds', letter({ claimant: 'Another' }))),
    ).toEqual([409, undefined, 'mutation-reused']);
    const stored = letter({ companyNumber: '0876543270', version: 1 });
    expect((await list()).holds).toEqual([stored]);

    const row = await env.DB.prepare('SELECT * FROM payment_holds').first<Fields>();
    expect(Object.keys(row ?? {}).sort()).toEqual(
      ['closed_on', 'created_at', 'id', 'sealed', 'updated_at', 'version'].sort(),
    );
    expect(String(row?.['sealed'])).toMatch(/^v1\./);
    expect(JSON.stringify(row)).not.toMatch(/Synthetic|SYNTH|0876543270|420000/);

    const declared = letter({ version: 1, declaredOn: ago(1), closedOn: today });
    expect((await send('PUT', `/payment-holds/${FIRST}`, declared)).status).toBe(200);
    expect(
      await refusal(await send('PUT', `/payment-holds/${FIRST}`, letter({ version: 1 }))),
    ).toEqual([409, undefined, 'stale-version']);
    expect((await list()).holds).toMatchObject([{ version: 2, closedOn: today }]);

    // The audit says that a letter was there, never whose debt it was about.
    const { results } = await env.DB.prepare(
      `SELECT action, metadata FROM audit_events WHERE action LIKE 'payment-hold%' ORDER BY rowid`,
    ).all<{ action: string; metadata: string }>();
    expect(results.map(({ action }) => action)).toEqual([
      'payment-hold.added',
      'payment-holds.viewed',
      'payment-hold.changed',
      'payment-holds.viewed',
    ]);
    expect(results.map(({ metadata }) => JSON.parse(metadata) as unknown)).toEqual([
      { version: 1 },
      { records: 1 },
      { version: 2 },
      { records: 1 },
    ]);
  });

  it('warns for a company while a letter about it is open, with no other fact', async () => {
    await choose({ paymentHolds: true });
    await send('POST', '/payment-holds', letter());
    await send('POST', '/payment-holds', letter({ id: SECOND, receivedOn: ago(15) }));
    const companies = async (): Promise<unknown> =>
      json(await send('GET', '/payment-holds/companies'));
    expect(await companies()).toEqual({ companies: [{ companyNumber: '0876543270', claims: 2 }] });
    await send('PUT', `/payment-holds/${FIRST}`, letter({ version: 1, closedOn: today }));
    expect(await companies()).toEqual({ companies: [{ companyNumber: '0876543270', claims: 1 }] });
    await choose({ paymentHolds: false });
    expect(await companies()).toEqual({ companies: [] });
  });

  it('neither reads nor saves without a key, but removes', async () => {
    await choose({ paymentHolds: true });
    await send('POST', '/payment-holds', letter());
    const missing = [503, undefined, 'personal-data-key-missing'];
    const locked = (method: string, path: string, body?: Fields) =>
      send(method, path, body, admin, LOCKED as typeof UNLOCKED);
    expect(await refusal(await locked('GET', '/payment-holds'))).toEqual(missing);
    expect(await refusal(await locked('GET', '/payment-holds/companies'))).toEqual(missing);
    expect(await refusal(await locked('POST', '/payment-holds', letter({ id: SECOND })))).toEqual(
      missing,
    );
    expect((await locked('DELETE', `/payment-holds/${FIRST}`)).status).toBe(200);
    expect((await list()).holds).toEqual([]);
  });

  it('shows and removes a letter while the choice is off, and changes none', async () => {
    await choose({ paymentHolds: true });
    await send('POST', '/payment-holds', letter());
    await choose({ paymentHolds: false });
    expect(await list()).toMatchObject({ enabled: false, holds: [{ id: FIRST }] });
    expect(
      await refusal(await send('PUT', `/payment-holds/${FIRST}`, letter({ version: 1 }))),
    ).toEqual([409, undefined, 'switched-off']);
    expect((await send('DELETE', `/payment-holds/${FIRST}`)).status).toBe(200);
    expect((await send('DELETE', `/payment-holds/${FIRST}`)).status).toBe(404);
  });

  it.each([
    [{ partyName: ' ' }, 'partyName', 'required'],
    [{ companyNumber: '0876.543.271' }, 'companyNumber', 'company-number'],
    [{ claimantKind: null }, 'claimantKind', 'required'],
    [{ claimant: '' }, 'claimant', 'required'],
    [{ receivedOn: addDays(today, 1) }, 'receivedOn', 'not-after-today'],
    [{ kind: 'wages' }, 'kind', 'unknown'],
    [{ amountCents: 0 }, 'amountCents', 'range'],
    [{ declaredOn: ago(21) }, 'declaredOn', 'order'],
    [{ closedOn: ago(21) }, 'closedOn', 'order'],
  ])('refuses %j', async (over: Fields, field, reason) => {
    await choose({ paymentHolds: true });
    expect(await refusal(await send('POST', '/payment-holds', letter(over)))).toEqual([
      422,
      field,
      reason,
    ]);
  });

  it('is for administrators only', async () => {
    await choose({ paymentHolds: true });
    await send('POST', '/payment-holds', letter());
    for (const persona of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(persona);
      for (const [method, path, body] of [
        ['GET', '/payment-holds'],
        ['GET', '/payment-holds/companies'],
        ['POST', '/payment-holds', letter({ id: SECOND })],
        ['PUT', `/payment-holds/${FIRST}`, letter({ version: 1 })],
        ['DELETE', `/payment-holds/${FIRST}`],
      ] as const)
        expect((await send(method, path, body, cookie)).status).toBe(403);
    }
  });

  it('goes after the company’s years once closed, also while the choice is off', async () => {
    await choose({ paymentHolds: true, paymentHoldYears: 1 });
    const old = { receivedOn: ago(900), closedOn: ago(800) };
    await send('POST', '/payment-holds', letter(old));
    // An open letter stays, however old it is.
    await send('POST', '/payment-holds', letter({ id: SECOND, receivedOn: ago(900) }));
    await choose({ paymentHolds: false });
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv({ DEV_SIGN_IN: undefined }),
    );
    expect((await list()).holds).toMatchObject([{ id: SECOND }]);
    const left = await env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE resource_type = 'payment-hold' AND resource_id = ?",
    )
      .bind(FIRST)
      .first<{ n: number }>();
    expect(left?.n).toBe(0);
  });
});
