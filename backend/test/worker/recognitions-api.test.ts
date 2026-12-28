import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC31, ADR 0083: the company's recognitions, and those in the dossiers of a project's chain.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const ROOFING = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
const PATH = '/api/v1/company-recognitions';

const line = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  category: 'D',
  recognitionClass: 2,
  registerNumber: ' SYNTH  123 ',
  provisional: false,
  validUntil: null,
  ...over,
});

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const post = (path: string, body: unknown, cookie = admin) =>
  call(path, { method: 'POST', cookie, body });
const list = async () =>
  (await json<{ recognitions: unknown[] }>(await call(PATH, { cookie: admin }))).recognitions;

describe('company recognitions', () => {
  it('keeps one per category, replays a repeat and corrects by removing', async () => {
    const one = line();
    expect((await post(PATH, one)).status).toBe(201);
    expect((await post(PATH, one)).status).toBe(200);
    const reused = await post(PATH, { ...one, recognitionClass: 3 });
    expect([reused.status, (await json<{ reason: string }>(reused)).reason]).toEqual([
      409,
      'mutation-reused',
    ]);
    const taken = await post(PATH, line({ recognitionClass: 3 }));
    expect([taken.status, (await json<{ reason: string }>(taken)).reason]).toEqual([
      409,
      'category-taken',
    ]);
    expect(await list()).toEqual([{ ...one, registerNumber: 'SYNTH 123' }]);
    const remove = () => call(`${PATH}/${one.id}`, { method: 'DELETE', cookie: admin });
    expect((await remove()).status).toBe(200);
    expect((await remove()).status).toBe(404);
    expect(await list()).toEqual([]);
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'company-recognition' ORDER BY rowid",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((r) => [r.action, JSON.parse(r.metadata) as unknown])).toEqual([
      ['company.recognition-added', { category: 'D', class: 2 }],
      ['company.recognition-removed', { category: 'D', class: 2 }],
    ]);
  });

  it.each([
    [{ category: 'P' }, 'category'],
    [{ category: 'D2' }, 'category'],
    [{ recognitionClass: 9 }, 'recognitionClass'],
    [{ registerNumber: 'x'.repeat(41) }, 'registerNumber'],
    [{ provisional: true }, 'validUntil'],
    [{ validUntil: '2027-02-30' }, 'validUntil'],
  ])('refuses %j', async (over, field) => {
    const response = await post(PATH, line(over));
    expect(response.status).toBe(422);
    expect((await json<{ field: string }>(response)).field).toBe(field);
  });

  it('is for administrators', async () => {
    for (const person of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(person);
      expect((await call(PATH, { cookie })).status).toBe(403);
      expect((await post(PATH, line(), cookie)).status).toBe(403);
      expect((await call(`/api/v1/projects/${PROJECT}/recognitions`, { cookie })).status).toBe(403);
    }
    expect((await call(PATH)).status).toBe(401);
  });

  it('finds a subcontractor’s recognition by its company number', async () => {
    const number = '0876543270';
    await call(`/api/v1/employers/${ROOFING}/official-number`, {
      method: 'PUT',
      cookie: admin,
      body: { kind: 'enterprise', number },
    });
    const document = {
      employerId: ROOFING,
      kind: 'recognition',
      label: 'D8, class 2',
      reference: 'SYNTH-REC-1',
      validFrom: '2026-01-01',
      validUntil: null,
    };
    expect(
      (await post('/api/v1/dossier-documents', { id: crypto.randomUUID(), ...document })).status,
    ).toBe(201);
    const party = async (body: Record<string, unknown>): Promise<string> =>
      (
        await json<{ party: { id: string } }>(
          await post(`/api/v1/projects/${PROJECT}/chain`, { id: crypto.randomUUID(), ...body }),
        )
      ).party.id;
    const client = await party({ role: 'client', name: 'Town (synthetic)' });
    const main = await party({
      role: 'main-contractor',
      parentId: client,
      name: 'Main (synthetic)',
    });
    const roofer = await party({
      role: 'subcontractor',
      parentId: main,
      name: 'Roofing (synthetic)',
      companyNumber: number,
    });
    const read = async (project: string) =>
      call(`/api/v1/projects/${project}/recognitions`, { cookie: admin });
    await party({ role: 'subcontractor', parentId: roofer, name: 'Painting (synthetic)' });
    const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
    await env.DB.prepare('UPDATE worksites SET project_id = ? WHERE id = ?')
      .bind(PROJECT, SITE)
      .run();
    expect(
      (
        await call(`/api/v1/projects/${PROJECT}/public-contract`, {
          method: 'PUT',
          cookie: admin,
          body: {
            version: 0,
            authority: 'Town (synthetic)',
            reference: null,
            guaranteeBasisPoints: 500,
            warrantyMonths: 12,
            processingDays: 30,
            estimatedValueCents: null,
            orderedOn: null,
            completedOn: null,
            provisionalOn: null,
            finalOn: null,
            category: 'D8',
          },
        })
      ).status,
    ).toBe(200);
    // The site's supervisor gets names, levels and whether one is recorded; no number or reference.
    const site = await json<{ subcontractors: unknown }>(
      await call(`/api/v1/worksites/${SITE}/public-contract`, {
        cookie: await signIn(DEMO.supervisor),
      }),
    );
    expect(site).toMatchObject({ contract: { category: 'D8' } });
    expect(site.subcontractors).toEqual([
      { name: 'Roofing (synthetic)', level: 1, recognition: 'recorded' },
      { name: 'Painting (synthetic)', level: 2, recognition: 'not-recorded' },
    ]);
    expect(await json(await read(PROJECT))).toEqual({
      shares: [],
      recognitions: [
        {
          partyId: roofer,
          label: 'D8, class 2',
          reference: 'SYNTH-REC-1',
          validFrom: '2026-01-01',
          validUntil: null,
        },
      ],
    });
    expect((await read(crypto.randomUUID())).status).toBe(404);
  });
});
