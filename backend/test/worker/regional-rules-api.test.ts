import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC39, ADR 0093: which regional rules a site's page shows, by the site's region and the company's
// choice. Advice only.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const DEPOT = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03';
const path = (site: string) => `/api/v1/worksites/${site}/regional-rules`;

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const set = (column: 'region' | 'state' | 'country', value: string | null) =>
  env.DB.prepare(`UPDATE worksites SET ${column} = ? WHERE id = ?`).bind(value, HARBOUR).run();
const rules = async () =>
  (await json<{ rules: string[] }>(await call(path(HARBOUR), { cookie: admin }))).rules;

describe('regional rules on a site', () => {
  it('shows the federal asbestos rules in every region, on active sites in Belgium only', async () => {
    const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
    const saved = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...current, regionalDust: false, federalAsbestos: true },
    });
    expect(saved.status).toBe(200);
    for (const region of [null, 'flanders', 'brussels', 'wallonia']) {
      await set('region', region);
      expect(await rules()).toEqual(['asbestos']);
    }
    await set('region', null);
    await set('country', 'NL');
    expect(await rules()).toEqual([]);
    await set('country', 'BE');
    await set('state', 'archived');
    expect(await rules()).toEqual([]);
  });

  it('shows the rule on archaeological finds once a region is recorded', async () => {
    const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
    const saved = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...current, regionalDust: false, regionalFinds: true },
    });
    expect(saved.status).toBe(200);
    for (const region of ['flanders', 'brussels', 'wallonia']) {
      await set('region', region);
      expect(await rules()).toEqual(['finds']);
    }
    await set('region', null);
    expect(await rules()).toEqual([]);
  });

  it('shows each region’s own waste rules, and none without a region', async () => {
    const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
    const saved = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: {
        ...current,
        regionalDust: false,
        regionalBrusselsWaste: true,
        regionalFlemishWaste: true,
        regionalWalloonWaste: true,
      },
    });
    expect(saved.status).toBe(200);
    for (const [region, shown] of [
      ['brussels', ['brussels-waste']],
      ['flanders', ['flemish-waste']],
      ['wallonia', ['walloon-waste']],
      [null, []],
    ] as const) {
      await set('region', region);
      expect(await rules()).toEqual(shown);
    }
  });

  it('shows the Flemish asbestos and discharge rules, and the Brussels hours and dewatering', async () => {
    const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
    const fields = [
      'regionalFlemishAsbestos',
      'regionalFlemishDischarge',
      'regionalBrusselsHours',
      'regionalBrusselsDewatering',
    ];
    // Off until an administrator switches them on.
    for (const field of fields) expect(current).toHaveProperty(field, false);
    const save = (body: object) =>
      call('/api/v1/company-choices', { method: 'PUT', cookie: admin, body });
    const on = Object.fromEntries(fields.map((field) => [field, true]));
    const saved = await save({ ...current, regionalDust: false, ...on });
    expect(saved.status).toBe(200);
    const stored = await json<{ version: number; changes: { regionalRules: unknown } }>(saved);
    expect(stored).toMatchObject(on);
    expect(stored.changes.regionalRules).not.toBeNull();
    for (const [region, shown] of [
      ['flanders', ['flemish-asbestos', 'flemish-discharge']],
      ['brussels', ['brussels-hours', 'brussels-dewatering']],
      ['wallonia', []],
      [null, []],
    ] as const) {
      await set('region', region);
      expect(await rules()).toEqual(shown);
    }
    // A page saved before these choices existed leaves them as they are.
    const older = { ...stored, ...Object.fromEntries(fields.map((field) => [field, undefined])) };
    expect(await json(await save(older))).toMatchObject(on);
    expect((await save({ ...stored, regionalBrusselsHours: 'yes' })).status).toBe(422);
  });

  it('follows the region and the company’s choices, each rule on its own', async () => {
    await set('region', null);
    expect(await rules()).toEqual([]);
    await set('region', 'flanders');
    expect(await rules()).toEqual(['dust']);

    const choose = async (
      regionalDust: boolean,
      regionalDewatering: boolean,
      regionalWalloonSoil = false,
      regionalBrusselsSoil = false,
      regionalFlemishSoil = false,
      regionalFlemishCrusher = false,
    ) => {
      const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
      const saved = await call('/api/v1/company-choices', {
        method: 'PUT',
        cookie: admin,
        body: {
          ...current,
          regionalDust,
          regionalDewatering,
          regionalWalloonSoil,
          regionalBrusselsSoil,
          regionalFlemishSoil,
          regionalFlemishCrusher,
        },
      });
      expect(saved.status).toBe(200);
      return (await json<{ changes: { regionalRules: unknown } }>(saved)).changes.regionalRules;
    };
    expect(await choose(true, true)).not.toBeNull();
    expect(await rules()).toEqual(['dust', 'dewatering']);
    await choose(false, true);
    expect(await rules()).toEqual(['dewatering']);
    for (const region of ['brussels', 'wallonia']) {
      await set('region', region);
      expect(await rules()).toEqual([]);
    }
    await choose(false, true, true, true);
    await set('region', 'wallonia');
    expect(await rules()).toEqual(['walloon-soil']);
    await set('region', 'brussels');
    expect(await rules()).toEqual(['brussels-soil']);
    await set('region', 'flanders');
    await choose(true, false, true, true, true);
    expect(await rules()).toEqual(['dust', 'flemish-soil']);
    await choose(false, false, true, true, false, true);
    expect(await rules()).toEqual(['flemish-crusher']);
    await set('state', 'archived');
    expect(await rules()).toEqual([]);
  });

  it('answers the site’s supervisor, and nobody else', async () => {
    await set('region', 'flanders');
    const supervisor = await signIn(DEMO.supervisor);
    expect((await call(path(HARBOUR), { cookie: supervisor })).status).toBe(200);
    expect((await call(path(DEPOT), { cookie: supervisor })).status).toBe(404);
    expect((await call(path('unknown'), { cookie: admin })).status).toBe(404);
    const worker = await signIn(DEMO.employee);
    expect((await call(path(HARBOUR), { cookie: worker })).status).toBe(403);
    expect((await call(path(HARBOUR))).status).toBe(401);
  });
});
