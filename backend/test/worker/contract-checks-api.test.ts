import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC24, ADR 0087: contract checks per quotation and the company's ten-year insurance.
// Administrators only; the server keeps the facts and never refuses a quotation because of them.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const UNKNOWN = '00000000-0000-4000-8000-0000000000ff';
const INSURANCE = {
  insurerName: 'Example Insurer (synthetic)',
  insurerNumber: '0123.456.749',
  policyNumber: 'TEN-0001',
};

let admin = '';
let supervisor = '';
let employee = '';
let quotation = '';
let revision = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  quotation = crypto.randomUUID();
  revision = crypto.randomUUID();
  const made = await call('/api/v1/quotations', {
    method: 'POST',
    cookie: admin,
    body: { id: quotation, revisionId: revision, projectId: PROJECT, title: 'House (synthetic)' },
  });
  expect(made.status).toBe(201);
});

const path = (id = quotation): string => `/api/v1/quotations/${id}/contract-checks`;
const put = (body: Record<string, unknown>, cookie = admin, id = quotation) =>
  call(path(id), { method: 'PUT', cookie, body });
const insure = (body: Record<string, unknown>, cookie = admin) =>
  call('/api/v1/liability-insurance', { method: 'PUT', cookie, body });
const read = async () =>
  json<{
    checks: Record<string, unknown>;
    insurance: Record<string, unknown> | null;
    seller: { name: string; address: string } | null;
  }>(await call(path(), { cookie: admin }));

describe('contract checks', () => {
  it('starts empty and stores the whole form against its version', async () => {
    expect(await read()).toMatchObject({
      checks: { version: 0, breyne: null, breyneItems: {} },
      insurance: null,
      seller: null,
    });
    const facts = {
      breyne: 'yes',
      architectRequired: 'yes',
      offPremises: 'yes',
      newOrConverted: 'no',
      breyneItems: { subsidies: 'missing', price: 'present' },
      depositCents: 1_000_000,
      worksDoneCents: 0,
      askedCents: 1_000_000,
      guarantee: 'deposit',
      certificateGivenOn: '2027-02-25',
      signedOn: '2027-03-01',
      conditionMetOn: '2027-03-02',
      guaranteeProofOn: '2027-03-10',
      provisionalOn: '2027-09-01',
      firstReleaseOn: '2027-09-02',
      finalOn: '2028-09-01',
      secondReleaseOn: '2028-09-02',
      urgentRepair: 'no',
      withdrawalInfoOn: '2027-03-01',
      earlyStartAskedOn: '2027-03-01',
      withdrawnOn: '2027-03-10',
      donePercent: 25,
    };
    const saved = await put({ version: 0, ...facts });
    expect(saved.status, await saved.clone().text()).toBe(200);
    expect(await json(saved)).toEqual({ ...facts, version: 1 });
    expect((await read()).checks).toEqual({ ...facts, version: 1 });

    // The same request again answers the stored record; another one with that version is stale.
    expect(await json(await put({ version: 0, ...facts }))).toMatchObject({ version: 1 });
    const stale = await put({ version: 0, breyne: 'no' });
    expect(stale.status).toBe(409);
    expect(await json(stale)).toMatchObject({ reason: 'stale-version' });

    expect(await json(await put({ version: 1, breyne: 'adviser' }))).toMatchObject({
      version: 2,
      breyne: 'adviser',
      depositCents: null,
      breyneItems: {},
    });
  });

  it('refuses a value it cannot read and a quotation it does not know', async () => {
    const bad = await put({ version: 0, signedOn: '1 March' });
    expect(bad.status).toBe(422);
    expect(await json(bad)).toMatchObject({ field: 'signedOn' });
    expect(await json(await put({ version: 0, donePercent: 101 }))).toMatchObject({
      field: 'donePercent',
    });
    expect((await put({ breyne: 'yes' })).status).toBe(422);
    expect((await put({ version: 0 }, admin, UNKNOWN)).status).toBe(404);
    expect((await call(path(UNKNOWN), { cookie: admin })).status).toBe(404);
  });

  it('keeps the insurance once for the company', async () => {
    expect((await insure({ version: 0, ...INSURANCE })).status).toBe(200);
    expect((await insure({ version: 0, ...INSURANCE })).status).toBe(200);
    expect((await read()).insurance).toEqual({ ...INSURANCE, version: 1 });
    expect((await insure({ version: 0, ...INSURANCE, policyNumber: 'TEN-2' })).status).toBe(409);
    const next = await insure({ version: 1, ...INSURANCE, policyNumber: 'TEN-2' });
    expect(await json(next)).toEqual({ ...INSURANCE, policyNumber: 'TEN-2', version: 2 });
    expect((await insure({ version: 2, ...INSURANCE, insurerName: '' })).status).toBe(422);
  });

  it('never stops a quotation, whatever is recorded', async () => {
    const taxCodeId = crypto.randomUUID();
    await call('/api/v1/tax-codes', {
      method: 'POST',
      cookie: admin,
      body: { id: taxCodeId, label: 'Company rate (synthetic)', rateBasisPoints: 2100 },
    });
    await put({
      version: 0,
      breyne: 'yes',
      architectRequired: 'yes',
      offPremises: 'yes',
      newOrConverted: 'no',
      breyneItems: { subsidies: 'missing' },
      depositCents: 9_999_999,
    });
    const line = {
      id: crypto.randomUUID(),
      kind: 'labour',
      description: 'Mason',
      quantityThousandths: 1000,
      unit: 'hour',
      unitPriceCents: 4500,
      unitCostCents: null,
      taxCodeId,
    };
    const saved = await call(`/api/v1/quotation-revisions/${revision}`, {
      method: 'PUT',
      cookie: admin,
      body: { version: 1, lines: [line] },
    });
    expect(saved.status).toBe(200);
    for (const [version, state] of [
      [2, 'in-review'],
      [3, 'accepted'],
    ] as const) {
      const moved = await call(`/api/v1/quotation-revisions/${revision}/state`, {
        method: 'PUT',
        cookie: admin,
        body: { version, state },
      });
      expect(moved.status).toBe(200);
    }
  });

  it('refuses supervisors, workers and anonymous requests, reads included', async () => {
    await insure({ version: 0, ...INSURANCE });
    for (const cookie of [supervisor, employee]) {
      const answers = [
        await call(path(), { cookie }),
        await put({ version: 0, breyne: 'yes' }, cookie),
        await call('/api/v1/liability-insurance', { cookie }),
        await insure({ version: 1, ...INSURANCE }, cookie),
      ];
      for (const answer of answers) {
        expect(answer.status).toBe(403);
        expect(await answer.text()).not.toContain('TEN-0001');
      }
    }
    expect((await call(path())).status).toBe(401);
    expect((await call('/api/v1/liability-insurance')).status).toBe(401);
  });

  it('audits each save by version only', async () => {
    await put({ version: 0, breyne: 'yes', depositCents: 123_456 });
    await insure({ version: 0, ...INSURANCE });
    const events = await env.DB.prepare(
      `SELECT action, resource_type, json_each.key AS key, json_each.value AS value FROM audit_events, json_each(metadata)
       WHERE action IN ('quotation.contract-checks-saved', 'liability-insurance.changed')
       ORDER BY action`,
    ).all();
    expect(events.results).toEqual([
      {
        action: 'liability-insurance.changed',
        resource_type: 'liability-insurance',
        key: 'version',
        value: 1,
      },
      {
        action: 'quotation.contract-checks-saved',
        resource_type: 'quotation',
        key: 'version',
        value: 1,
      },
    ]);
  });

  it('lists the contracts a customer may still withdraw from, for administrators (BC79)', async () => {
    const today = localDateIn(new Date(), 'Europe/Brussels');
    const open = {
      offPremises: 'yes',
      newOrConverted: 'no',
      signedOn: today,
      withdrawalInfoOn: today,
      earlyStartAskedOn: null,
    };
    const list = async (cookie = admin) => call('/api/v1/open-withdrawals', { cookie });
    let version = 0;
    const listed = async (facts: Record<string, unknown>) => {
      const saved = await put({ version, ...facts });
      expect(saved.status, await saved.clone().text()).toBe(200);
      version += 1;
      return (await json<{ contracts: Record<string, unknown>[] }>(await list())).contracts;
    };
    const [contract] = await listed(open);
    expect(contract).toMatchObject({
      quotationId: quotation,
      signedOn: today,
      withdrawalInfoOn: today,
      earlyStartAskedOn: null,
    });
    expect(contract?.['worksiteIds']).toContain('8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01');

    const old = addDays(today, -22);
    expect(await listed({ ...open, urgentRepair: 'yes' })).toEqual([]);
    expect(await listed({ ...open, newOrConverted: 'yes' })).toEqual([]);
    expect(await listed({ ...open, offPremises: 'no' })).toEqual([]);
    expect(await listed({ ...open, withdrawnOn: today })).toEqual([]);
    expect(await listed({ ...open, signedOn: old, withdrawalInfoOn: old })).toEqual([]);
    // Never informed: the customer keeps twelve months more.
    const uninformed = (days: number) =>
      listed({ ...open, signedOn: addDays(today, -days), withdrawalInfoOn: null });
    expect(await uninformed(22)).toHaveLength(1);
    expect(await uninformed(387)).toHaveLength(1);
    expect(await uninformed(388)).toEqual([]);
    // Information given late starts the fourteen days again.
    expect(await listed({ ...open, signedOn: old })).toHaveLength(1);

    expect((await list(supervisor)).status).toBe(
      (await call(path(), { cookie: supervisor })).status,
    );
    expect((await list(supervisor)).status).not.toBe(200);
    expect((await list(employee)).status).not.toBe(200);
  });
});
