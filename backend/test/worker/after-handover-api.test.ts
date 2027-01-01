import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  declarant,
  declareBy,
  type EnergyDeclaration,
} from '../../../frontend/src/app/pages/energy-declaration-rules';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { D1EnergyDeclarationStore } from '../../src/worker/adapters/d1-energy-declaration-store';
import worker from '../../src/worker/index';
import { call, DEMO, json, ORIGIN, resetDatabase, signIn, workerEnv } from '../support/api';

// What follows a handover: acceptance and guarantee dates (BC65, ADR 0129), complaints (BC64,
// ADR 0130), money held back (BC68, ADR 0131) and maintenance contracts (BC76, ADR 0132).
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const OTHER_EMPLOYER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
const today = localDateIn(new Date(), 'Europe/Brussels');
const ago = (days: number): string => addDays(today, -days);

type Fields = Record<string, unknown>;
let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
const send = (method: string) => (path: string, body?: Fields) =>
  call(`/api/v1${path}`, { method, cookie: admin, ...(body === undefined ? {} : { body }) });
const post = send('POST');
const put = send('PUT');
const remove = send('DELETE');
const get = async <T = Fields>(path: string): Promise<T> => {
  const response = await call(`/api/v1${path}`, { cookie: admin });
  expect(response.status, await response.clone().text()).toBe(200);
  return json<T>(response);
};
const reasonOf = async (response: Response | Promise<Response>): Promise<unknown[]> => {
  const answer = await response;
  const { field, reason } = await json<{ field?: string; reason?: string }>(answer);
  return [answer.status, field, reason];
};
const choose = async (fields: Fields): Promise<void> => {
  const current = await get('/company-choices');
  expect((await put('/company-choices', { ...current, ...fields })).status).toBe(200);
};
async function added(path: string, fields: Fields): Promise<string> {
  const response = await post(path, fields);
  expect(response.status, await response.clone().text()).toBe(201);
  return String(fields['id']);
}
const rows = async (sql: string): Promise<number> =>
  (await env.DB.prepare(`SELECT count(*) AS n FROM ${sql}`).first<{ n: number }>())?.n ?? -1;
/** What the audit holds about a record: actions in order, and no text that was typed. */
const audit = async (resourceId: string): Promise<string[]> => {
  const { results } = await env.DB.prepare(
    'SELECT action, metadata FROM audit_events WHERE resource_id = ? ORDER BY rowid',
  )
    .bind(resourceId)
    .all<{ action: string; metadata: string }>();
  for (const { metadata } of results) expect(metadata).not.toMatch(/synthetic/i);
  return results.map(({ action }) => action);
};
const nightly = (): Promise<void> =>
  worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv({ DEV_SIGN_IN: undefined }),
  );

describe('the asbestos roof premium (BC111, ADR 0218)', () => {
  const PATH = `/projects/${PROJECT}/roof-premium`;

  it('saves against the version read and keeps the facts out of the audit', async () => {
    expect(await get(PATH)).toMatchObject({ premium: null });
    const fields = {
      version: 0,
      heated: false,
      clearedDm2: 50_000,
      corrugatedDm2: 60_000,
      serviceOn: addDays(today, 30),
      papers: ['ownSite', 'removalPrice'],
    };
    const stored = {
      version: 1,
      heated: false,
      home: null,
      clearedDm2: 50_000,
      corrugatedDm2: 60_000,
    };
    expect(await json(await put(PATH, fields))).toMatchObject({
      premium: { ...stored, papers: ['removalPrice', 'ownSite'] },
    });
    expect(await json(await put(PATH, fields))).toMatchObject({ premium: { version: 1 } });
    expect(await get(PATH)).toMatchObject({ premium: stored });
    const later = { ...fields, removalCents: 600_000 };
    expect(await reasonOf(put(PATH, later))).toEqual([409, undefined, 'stale-version']);
    expect((await put(PATH, { ...later, version: 1 })).status).toBe(200);
    const wrong = (over: object) => reasonOf(put(PATH, { ...later, version: 2, ...over }));
    expect(await wrong({ panelDm2: 1.5 })).toEqual([422, 'panelDm2', 'range']);
    expect(await wrong({ papers: ['another'] })).toEqual([422, 'papers', 'unknown']);
    expect(await wrong({ papers: 'ownSite' })).toEqual([422, 'papers', 'unknown']);
    expect((await remove(PATH)).status).toBe(200);
    expect((await remove(PATH)).status).toBe(404);
    const { results } = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE action LIKE 'project.roof-premium%' ORDER BY rowid",
    ).all();
    expect(results).toEqual([
      { action: 'project.roof-premium-saved', metadata: '{"version":1}' },
      { action: 'project.roof-premium-saved', metadata: '{"version":2}' },
      { action: 'project.roof-premium-removed', metadata: '{}' },
    ]);
  });

  it('names the next last day on the Overview, also once the site is closed', async () => {
    const due = async (): Promise<unknown> =>
      (await get<{ roofPremiums: unknown }>('/handover-reminders')).roofPremiums;
    await env.DB.prepare("UPDATE worksites SET region = 'flanders' WHERE project_id = ?")
      .bind(PROJECT)
      .run();
    // Three months after the panels went into service.
    await put(PATH, { version: 0, activationOn: ago(200), serviceOn: ago(70) });
    expect(await due()).toMatchObject([
      { projectId: PROJECT, projectLabel: expect.any(String) as string, step: 'notify' },
    ]);
    await env.DB.prepare("UPDATE worksites SET state = 'archived' WHERE project_id = ?")
      .bind(PROJECT)
      .run();
    expect(await due()).toHaveLength(1);
    expect(await get(PATH)).toMatchObject({ inFlanders: true });
    await put(PATH, { version: 1, serviceOn: ago(70), notifiedOn: ago(60), paymentAskedOn: today });
    expect(await due()).toEqual([]);
    await put(PATH, { version: 2, serviceOn: ago(70), notifiedOn: ago(60) });
    expect(await due()).toMatchObject([{ step: 'ask' }]);
    await env.DB.prepare("UPDATE worksites SET region = 'wallonia' WHERE project_id = ?")
      .bind(PROJECT)
      .run();
    expect(await due()).toEqual([]);
  });
});

describe('the Flemish energy declaration (BC101, ADR 0217)', () => {
  const PATH = `/projects/${PROJECT}/energy-declaration`;

  it('saves against the version read and keeps the days out of the audit', async () => {
    expect(await get(PATH)).toMatchObject({ declaration: null, breyne: false });
    const fields = { version: 0, toSell: true, newBuilding: true, permitOn: ago(400) };
    expect(await json(await put(PATH, fields))).toMatchObject({
      declaration: { version: 1, toSell: true, permitOn: ago(400), firstUseOn: null },
    });
    expect(await json(await put(PATH, fields))).toMatchObject({ declaration: { version: 1 } });
    const later = { ...fields, declaredOn: ago(1) };
    expect(await reasonOf(put(PATH, later))).toEqual([409, undefined, 'stale-version']);
    expect((await put(PATH, { ...later, version: 1 })).status).toBe(200);
    expect(await reasonOf(put(PATH, { ...later, version: 2, declaredOn: ago(500) }))).toEqual([
      422,
      'declaredOn',
      'order',
    ]);
    expect((await put(PATH, { version: 2, permitOn: addDays(today, 1) })).status).toBe(422);
    expect((await remove(PATH)).status).toBe(200);
    expect((await remove(PATH)).status).toBe(404);
    const { results } = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE action LIKE 'project.energy-declaration%' ORDER BY rowid",
    ).all();
    expect(results).toEqual([
      { action: 'project.energy-declaration-saved', metadata: '{"version":1}' },
      { action: 'project.energy-declaration-saved', metadata: '{"version":2}' },
      { action: 'project.energy-declaration-removed', metadata: '{}' },
    ]);
  });

  it('knows a site in Flanders and a contract marked as falling under the Breyne Act', async () => {
    await env.DB.prepare("UPDATE worksites SET region = 'flanders' WHERE project_id = ?")
      .bind(PROJECT)
      .run();
    expect(await get(PATH)).toMatchObject({ inFlanders: true, breyne: false });
    await env.DB.prepare("UPDATE worksites SET region = 'wallonia' WHERE project_id = ?")
      .bind(PROJECT)
      .run();
    expect(await get(PATH)).toMatchObject({ inFlanders: false });
  });

  const due = async (): Promise<unknown> =>
    (await get<{ energyDeclarations: unknown }>('/handover-reminders')).energyDeclarations;
  const mark = async (breyne: 'yes' | 'no'): Promise<void> => {
    const quotation = crypto.randomUUID();
    await env.DB.batch([
      env.DB.prepare(
        'INSERT INTO quotations (id, project_id, created_by, created_at) VALUES (?, ?, ?, ?)',
      ).bind(quotation, PROJECT, DEMO.admin, '2026-01-01T00:00:00Z'),
      env.DB.prepare(
        'INSERT INTO quotation_contract_checks (quotation_id, updated_at, breyne) VALUES (?, ?, ?)',
      ).bind(quotation, '2026-01-01T00:00:00Z', breyne),
    ]);
  };

  it('is named on the Overview from 60 days before its last day, until it is filed', async () => {
    const fields = { toSell: true, newBuilding: true, firstUseOn: ago(310) };
    const { declaration } = await json<{ declaration: EnergyDeclaration }>(
      await put(PATH, { ...fields, version: 0 }),
    );
    const lastOn = declareBy(declaration)?.date;
    expect(await due()).toEqual([
      { projectId: PROJECT, projectLabel: expect.any(String) as string, lastOn },
    ]);
    await put(PATH, { ...fields, version: 1, firstUseOn: ago(290) });
    expect(await due()).toEqual([]);
    // Long past, also for a project that was closed since.
    await put(PATH, { ...fields, version: 2, firstUseOn: ago(900) });
    await env.DB.prepare("UPDATE projects SET state = 'archived' WHERE id = ?").bind(PROJECT).run();
    expect(await due()).toHaveLength(1);
    await env.DB.prepare('UPDATE project_energy_declarations SET declared_on = ?')
      .bind(today)
      .run();
    expect(await due()).toEqual([]);
  });

  it('works out who owes it and by when as the page does', async () => {
    const store = new D1EnergyDeclarationStore(env.DB);
    const compare = async (breyne: boolean): Promise<number> => {
      let owed = 0;
      for (const toSell of [true, false, null])
        for (const newBuilding of [true, false, null])
          for (const [permitOn, firstUseOn, worksEndedOn] of [
            [null, null, null],
            ['2024-02-29', null, null],
            ['2020-01-31', '2024-02-29', '2024-02-28'],
            ['2018-03-01', '2024-02-29', null],
            [null, null, '2023-12-31'],
          ] as const)
            for (const transferred of [0, 2, 3]) {
              const days = [0, 1, 2].map((index) => (index < transferred ? '2024-01-10' : null));
              await env.DB.prepare(
                `INSERT OR REPLACE INTO project_energy_declarations (project_id, to_sell, new_building,
                   permit_on, first_use_on, works_ended_on, deed_clause_on, interim_report_on,
                   data_given_on, created_at, updated_at)
                 VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, '', '')`,
              )
                .bind(
                  PROJECT,
                  toSell === null ? null : Number(toSell),
                  newBuilding === null ? null : Number(newBuilding),
                  permitOn,
                  firstUseOn,
                  worksEndedOn,
                  ...days,
                )
                .run();
              const { declaration } = await store.facts(PROJECT);
              const page = { projectLabel: '', declaration, inFlanders: true, breyne };
              const last =
                declarant(page).kind === 'company' ? (declareBy(declaration)?.date ?? null) : null;
              const [found] = await store.due('9999-12-31');
              expect(found?.lastOn ?? null, JSON.stringify(page)).toBe(last);
              owed += last === null ? 0 : 1;
            }
      return owed;
    };
    await mark('no');
    expect(await compare(false)).toBe(14);
    await mark('yes');
    expect(await compare(true)).toBe(42);
  });
});

describe('acceptance and guarantee dates', () => {
  const PATH = `/projects/${PROJECT}/acceptance`;
  const dates = (over: Fields = {}): Fields => ({
    version: 0,
    contractOn: ago(400),
    singleAcceptance: false,
    provisionalOn: ago(30),
    reserved: true,
    reservations: 'Paint in the hall (synthetic)',
    guaranteeEndsOn: addDays(today, 20),
    ...over,
  });

  it('saves against the version read, answers a repeat, and keeps the text out of the audit', async () => {
    expect(await get(PATH)).toMatchObject({ acceptance: null, publicContract: null, breyne: null });
    expect(await json(await put(PATH, dates()))).toMatchObject({
      acceptance: { version: 1, provisionalOn: ago(30), finalOn: null },
    });
    expect(await json(await put(PATH, dates()))).toMatchObject({ acceptance: { version: 1 } });
    expect(await reasonOf(put(PATH, dates({ finalOn: today })))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    expect((await put(PATH, dates({ version: 1, finalOn: today }))).status).toBe(200);
    expect((await remove(PATH)).status).toBe(200);
    expect((await remove(PATH)).status).toBe(404);
    expect((await audit(PROJECT)).filter((action) => action.includes('acceptance'))).toEqual([
      'project.acceptance-saved',
      'project.acceptance-saved',
      'project.acceptance-removed',
    ]);
  });

  it('refuses days that contradict each other', async () => {
    for (const [over, field, reason] of [
      [{ singleAcceptance: true }, 'provisionalOn', 'not-allowed'],
      [{ finalOn: ago(31) }, 'finalOn', 'order'],
      [{ provisionalOn: ago(401) }, 'provisionalOn', 'order'],
      [{ finalOn: addDays(today, 1) }, 'finalOn', 'not-after-today'],
      [{ guaranteeEndsOn: ago(31) }, 'guaranteeEndsOn', 'order'],
      [{ reserved: false }, 'reservations', 'not-allowed'],
      [{ contractOn: 'soon' }, 'contractOn', 'date'],
      [{ version: undefined }, 'version', 'required'],
    ] as const)
      expect(await reasonOf(put(PATH, dates(over)))).toEqual([422, field, reason]);
  });

  it('takes the acceptance days of a public works contract from that contract', async () => {
    await env.DB.prepare(
      `INSERT INTO public_contracts (project_id, authority, guarantee_basis_points, warranty_months,
         processing_days, provisional_on, updated_at)
       VALUES (?, 'Town (synthetic)', 500, 12, 30, ?, '2026-01-01T00:00:00Z')`,
    )
      .bind(PROJECT, ago(10))
      .run();
    expect(await reasonOf(put(PATH, dates()))).toEqual([
      422,
      'singleAcceptance',
      'public-contract',
    ]);
    const own = dates({ singleAcceptance: null, provisionalOn: null });
    expect((await put(PATH, own)).status).toBe(200);
    expect(await get(PATH)).toMatchObject({
      publicContract: { provisionalOn: ago(10), finalOn: null },
    });
  });

  it('names a final acceptance to ask for a year after the provisional one, until there is one', async () => {
    const waiting = async () =>
      (await get<{ finalAcceptances: Fields[] }>('/handover-reminders')).finalAcceptances;
    const [year, rest] = [Number(today.slice(0, 4)) - 1, today.slice(4)];
    // A year before 29 February is 1 March, as SQLite counts it.
    const yearAgo = rest === '-02-29' ? `${String(year)}-03-01` : `${String(year)}${rest}`;
    const old = { contractOn: null, guaranteeEndsOn: null };
    await put(PATH, dates({ ...old, provisionalOn: addDays(yearAgo, 1) }));
    expect(await waiting()).toEqual([]);
    await put(PATH, dates({ ...old, version: 1, provisionalOn: yearAgo }));
    expect(await waiting()).toMatchObject([{ projectId: PROJECT, provisionalOn: yearAgo }]);

    const record = (part: string | null, kind: string, outcome: string) =>
      env.DB.prepare(
        `INSERT INTO acceptance_records (id, project_id, part, kind, accepted_on, outcome, created_at)
         VALUES (?, ?, ?, ?, ?, ?, '2026-01-01T00:00:00Z')`,
      )
        .bind(crypto.randomUUID(), PROJECT, part, kind, today, outcome)
        .run();
    await record('Block A', 'final', 'without');
    await record(null, 'final', 'refused');
    await record(null, 'provisional', 'without');
    expect(await waiting()).toHaveLength(1);
    await record(null, 'final', 'with');
    expect(await waiting()).toEqual([]);

    await env.DB.prepare('DELETE FROM acceptance_records').run();
    await put(PATH, dates({ ...old, version: 2, provisionalOn: yearAgo, finalOn: today }));
    expect(await waiting()).toEqual([]);
    await put(PATH, dates({ ...old, version: 3, provisionalOn: yearAgo }));
    expect(await waiting()).toHaveLength(1);
    await env.DB.prepare("UPDATE projects SET state = 'archived' WHERE id = ?").bind(PROJECT).run();
    expect(await waiting()).toEqual([]);
  });

  it('lists warranties with a last day, and names what ends within sixty days', async () => {
    const warranty = (label: string, endsOn: string | null, over: Fields = {}): Fields => ({
      id: crypto.randomUUID(),
      kind: 'warranty',
      state: 'present',
      label,
      issuedOn: ago(100),
      endsOn,
      ...over,
    });
    const line = `/projects/${PROJECT}/certificates`;
    await added(line, warranty('Roof', addDays(today, 60)));
    await added(line, warranty('Lift', addDays(today, 61)));
    await added(line, warranty('Doors', null));
    expect(
      await reasonOf(post(line, warranty('', today, { kind: 'asbestos', label: null }))),
    ).toEqual([422, 'endsOn', 'not-allowed']);
    expect(await reasonOf(post(line, warranty('Gate', ago(101))))).toEqual([
      422,
      'endsOn',
      'order',
    ]);
    await put(PATH, dates());
    const { warranties } = await get<{ warranties: { label: string }[] }>(PATH);
    expect(warranties.map(({ label }) => label)).toEqual(['Roof', 'Lift']);
    const { ending } = await get<{ ending: { guarantees: Fields[]; warranties: Fields[] } }>(
      '/handover-reminders',
    );
    expect(ending.guarantees).toMatchObject([{ projectId: PROJECT }]);
    expect(ending.warranties).toMatchObject([{ label: 'Roof' }]);
  });
});

describe('complaints after handover', () => {
  const PATH = '/after-sales';
  const complaint = (over: Fields = {}): Fields => ({
    id: crypto.randomUUID(),
    worksiteId: HARBOUR,
    reportedOn: ago(5),
    reportedBy: 'Alex Example (synthetic)',
    description: 'Water at the window\nafter rain (synthetic)',
    basis: 'undecided',
    state: 'new',
    ...over,
  });
  interface Listed {
    enabled: boolean;
    years: number;
    files: (Fields & { photos: { id: string }[] })[];
  }
  const image = (fill: number): Uint8Array =>
    new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(fill)]);
  const upload = (fileId: string, id: string, fill = 1, type = 'image/jpeg'): Promise<Response> =>
    worker.fetch(
      new Request(`${ORIGIN}/api/v1${PATH}/${fileId}/photos/${id}`, {
        method: 'PUT',
        headers: { cookie: admin, 'content-type': type, 'sec-fetch-site': 'same-origin' },
        body: image(fill),
      }),
      workerEnv(),
    );
  const objects = async (): Promise<number> => (await env.FILES.list()).objects.length;

  it('is off until chosen, and then hides but keeps what is there', async () => {
    expect(await get(PATH)).toEqual({ enabled: false, years: 10, files: [] });
    expect(await reasonOf(post(PATH, complaint()))).toEqual([409, undefined, 'switched-off']);
    await choose({ afterSales: true });
    const id = await added(PATH, complaint());
    await choose({ afterSales: false });
    expect((await get<Listed>(PATH)).files).toEqual([]);
    expect((await get<{ afterSales: unknown[] }>('/handover-reminders')).afterSales).toEqual([]);
    expect(await reasonOf(put(`${PATH}/${id}`, { ...complaint(), version: 1 }))).toEqual([
      409,
      undefined,
      'switched-off',
    ]);
    expect(await reasonOf(upload(id, crypto.randomUUID()))).toEqual([
      409,
      undefined,
      'switched-off',
    ]);
    expect(await rows('after_sales_files')).toBe(1);
    expect((await remove(`${PATH}/${id}`)).status).toBe(200);
    expect(await audit(id)).toEqual(['after-sales-file.added', 'after-sales-file.removed']);
  });

  it('accepts an archived site, replays a repeat, and follows a file to its end', async () => {
    await choose({ afterSales: true });
    await env.DB.prepare("UPDATE worksites SET state = 'archived' WHERE id = ?")
      .bind(HARBOUR)
      .run();
    const first = complaint();
    const id = await added(PATH, first);
    expect((await post(PATH, first)).status).toBe(200);
    expect(await reasonOf(post(PATH, { ...first, basis: 'paid' }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    const refused = { ...first, version: 1, state: 'refused', closedOn: today };
    expect(await reasonOf(put(`${PATH}/${id}`, refused))).toEqual([422, 'refusal', 'required']);
    const why = { ...refused, refusal: 'Not our work (synthetic)' };
    expect((await put(`${PATH}/${id}`, why)).status).toBe(200);
    // Opened again: the earlier reason stays readable.
    const again = { ...why, version: 2, state: 'waiting', closedOn: null };
    expect(await json(await put(`${PATH}/${id}`, again))).toMatchObject({
      file: { version: 3, state: 'waiting', refusal: 'Not our work (synthetic)' },
    });
    expect(await reasonOf(put(`${PATH}/${id}`, { ...again, state: 'new' }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    const repeat = await added(PATH, complaint({ repeatOf: id, employerId: OTHER_EMPLOYER }));
    expect(await reasonOf(post(PATH, complaint({ repeatOf: repeat })))).toEqual([
      422,
      'repeatOf',
      'unknown',
    ]);
    const { files } = await get<Listed>(PATH);
    expect(files).toHaveLength(2);
    expect(files.find((file) => file['id'] === id)).toMatchObject({
      siteArchived: true,
      projectId: PROJECT,
      description: 'Water at the window\nafter rain (synthetic)',
    });
    expect((await remove(`${PATH}/${id}`)).status).toBe(200);
    expect((await get<Listed>(PATH)).files).toMatchObject([{ id: repeat, repeatOf: null }]);
  });

  it('refuses a file without a place, with two, or tied to work elsewhere', async () => {
    await choose({ afterSales: true });
    const visit = crypto.randomUUID();
    await env.DB.prepare(
      `INSERT INTO visits (id, project_id, worksite_id, visit_date, time_window, state, created_by, created_at, updated_at)
       VALUES (?, ?, ?, ?, 'day', 'planned', ?, '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')`,
    )
      .bind(visit, PROJECT, HARBOUR, today, DEMO.admin)
      .run();
    for (const [over, field, reason] of [
      [{ worksiteId: null }, 'place', 'required'],
      [{ place: 'Example street 1' }, 'place', 'not-allowed'],
      [{ worksiteId: YARD, visitId: visit }, 'visitId', 'unknown'],
      [{ worksiteId: crypto.randomUUID() }, 'worksiteId', 'unknown'],
      [{ employerId: crypto.randomUUID() }, 'employerId', 'unknown'],
      [{ snagId: crypto.randomUUID() }, 'snagId', 'unknown'],
      [{ workOrderId: crypto.randomUUID() }, 'workOrderId', 'unknown'],
      [{ supplierReference: 'SYNTH-1' }, 'supplier', 'required'],
      [{ state: 'done' }, 'closedOn', 'required'],
      [{ closedOn: today }, 'closedOn', 'not-allowed'],
      [{ state: 'done', closedOn: ago(6) }, 'closedOn', 'order'],
      [{ reportedOn: addDays(today, 1) }, 'reportedOn', 'not-after-today'],
      [{ description: 'x'.repeat(1001) }, 'description', 'length'],
      [{ basis: 'sure' }, 'basis', 'unknown'],
    ] as const)
      expect(await reasonOf(post(PATH, complaint(over)))).toEqual([422, field, reason]);
    await added(PATH, complaint({ visitId: visit }));
    await added(PATH, complaint({ worksiteId: null, place: 'Example street 1' }));
    // A visit that goes under its own retention leaves the file.
    await env.DB.prepare('DELETE FROM visits WHERE id = ?').bind(visit).run();
    expect((await get<Listed>(PATH)).files.map((file) => file['visitId'])).toEqual([null, null]);
  });

  it('keeps up to ten photos, each once, and removes them with their file', async () => {
    await choose({ afterSales: true });
    const id = await added(PATH, complaint());
    const start = await objects();
    const photos = Array.from({ length: 10 }, () => crypto.randomUUID());
    for (const [n, photo] of photos.entries())
      expect((await upload(id, photo, n)).status).toBe(201);
    const first = photos[0] ?? '';
    expect((await upload(id, first, 0)).status).toBe(200);
    expect(await reasonOf(upload(id, first, 99))).toEqual([409, undefined, 'mutation-reused']);
    expect(await reasonOf(upload(id, crypto.randomUUID()))).toEqual([
      409,
      undefined,
      'too-many-photos',
    ]);
    expect((await upload(id, crypto.randomUUID(), 1, 'image/png')).status).toBe(422);
    expect((await upload(crypto.randomUUID(), crypto.randomUUID())).status).toBe(404);
    const one = `${PATH}/${id}/photos/${first}`;
    const shown = await call(`/api/v1${one}`, { cookie: admin });
    expect(shown.headers.get('cache-control')).toBe('private, no-store');
    expect(new Uint8Array(await shown.arrayBuffer())).toEqual(image(0));
    expect((await remove(one)).status).toBe(200);
    expect((await call(`/api/v1${one}`, { cookie: admin })).status).toBe(404);
    expect((await get<Listed>(PATH)).files[0]?.photos).toHaveLength(9);
    expect((await remove(`${PATH}/${id}`)).status).toBe(200);
    expect(await objects()).toBe(start);
    expect(await rows('after_sales_photos')).toBe(0);
  });

  it('removes a closed file after its years, never an open one, also while switched off', async () => {
    const year = Number(today.slice(0, 4));
    await choose({ afterSales: true, afterSalesYears: 2 });
    const closed = (closedOn: string): Fields =>
      complaint({ reportedOn: `${String(year - 5)}-03-02`, state: 'done', closedOn });
    const old = await added(PATH, closed(`${String(year - 3)}-12-31`));
    const start = await objects();
    await upload(old, crypto.randomUUID());
    const kept = await added(PATH, closed(`${String(year - 2)}-01-01`));
    const open = await added(PATH, complaint({ reportedOn: `${String(year - 5)}-03-02` }));
    await env.DB.prepare(
      `INSERT INTO after_sales_photos (id, file_id, object_key, content_type, size_bytes, sha256, state, created_at)
       VALUES (?, ?, 'photos/abandoned', 'image/jpeg', 64, ?, 'reserved', '2026-03-03T09:00:00.000Z')`,
    )
      .bind(crypto.randomUUID(), open, 'a'.repeat(64))
      .run();
    await choose({ afterSales: false });
    await nightly();
    const { results } = await env.DB.prepare('SELECT id FROM after_sales_files').all();
    expect(results.map((row) => row['id']).sort()).toEqual([kept, open].sort());
    expect(await rows('after_sales_photos')).toBe(0);
    expect(await objects()).toBe(start);
    expect(await audit(old)).toEqual([]);
  });
});

describe('money held back and guarantees', () => {
  const PATH = '/held-amounts';
  const held = (over: Fields = {}): Fields => ({
    id: crypto.randomUUID(),
    projectId: PROJECT,
    side: 'ours',
    party: 'Example Bank (synthetic)',
    form: 'deposit',
    amountCents: 1_000_001,
    rule: 'breyne',
    reference: 'SYNTHETIC-1',
    heldOn: ago(300),
    ...over,
  });
  const release = (over: Fields = {}): Fields => ({
    id: crypto.randomUUID(),
    part: 'provisional',
    amountCents: 500_000,
    askedOn: ago(20),
    ...over,
  });
  interface Listed {
    amounts: (Fields & { releases: Fields[] })[];
  }

  it('records an amount and never lets the requests exceed it', async () => {
    await put(`/projects/${PROJECT}/acceptance`, { version: 0, provisionalOn: ago(25) });
    const first = held();
    const id = await added(PATH, first);
    expect((await post(PATH, first)).status).toBe(200);
    const half = release();
    await added(`${PATH}/${id}/releases`, half);
    expect((await post(`${PATH}/${id}/releases`, half)).status).toBe(200);
    expect(
      await reasonOf(post(`${PATH}/${id}/releases`, release({ amountCents: 500_002 }))),
    ).toEqual([422, 'amountCents', 'above-held']);
    const rest = release({ part: 'final', amountCents: 500_001, askedOn: today });
    await added(`${PATH}/${id}/releases`, rest);
    expect((await get<Listed>(PATH)).amounts).toMatchObject([
      { id, version: 3, provisionalOn: ago(25), finalOn: null, releases: [half, rest] },
    ]);
    // Each request moved the version, so a page from before it cannot lower the amount.
    expect(await reasonOf(put(`${PATH}/${id}`, { ...first, version: 1, party: 'Other' }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    expect(
      await reasonOf(put(`${PATH}/${id}`, { ...first, version: 3, amountCents: 1_000_000 })),
    ).toEqual([422, 'amountCents', 'below-releases']);

    const path = `/held-releases/${String(half['id'])}`;
    expect(await reasonOf(put(path, { ...half, releasedOn: ago(21) }))).toEqual([
      422,
      'releasedOn',
      'order',
    ]);
    expect((await put(path, { ...half, releasedOn: today })).status).toBe(200);
    const pending = async (): Promise<number> =>
      (await get<{ held: unknown[] }>('/handover-reminders')).held.length;
    expect(await pending()).toBe(1);
    await put(`/held-releases/${String(rest['id'])}`, { ...rest, releasedOn: today });
    expect(await pending()).toBe(0);
    expect((await remove(path)).status).toBe(200);
    expect((await remove(path)).status).toBe(404);
    expect(await pending()).toBe(1);
    expect((await remove(`${PATH}/${id}`)).status).toBe(200);
    expect(await rows('held_releases')).toBe(0);
    expect((await audit(id)).at(0)).toBe('held-amount.added');
    expect((await audit(id)).at(-1)).toBe('held-amount.removed');
  });

  it('names the subcontractor’s invoice, and loses only the link with it (ADR 0172)', async () => {
    const invoice = async (projectId: string | null, number: string): Promise<string> => {
      const id = crypto.randomUUID();
      await env.DB.prepare(
        `INSERT INTO supplier_invoices (id, kind, company_number, supplier_name, number, issued_on,
           net_cents, vat_cents, project_id, recorded_by, recorded_at)
         VALUES (?, 'invoice', '0123456749', 'Roofer (synthetic)', ?, ?, 1000, 0, ?, ?, ?)`,
      )
        .bind(id, number, ago(30), projectId, DEMO.admin, ago(30))
        .run();
      return id;
    };
    const linked = await invoice(null, 'SYNTHETIC-A');
    const other = await invoice('7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a02', 'SYNTHETIC-B');
    const fields = held({ side: 'theirs', form: 'money', rule: 'contract' });
    expect(await reasonOf(post(PATH, { ...fields, supplierInvoiceId: other }))).toEqual([
      422,
      'supplierInvoiceId',
      'unknown',
    ]);
    await added(PATH, { ...fields, supplierInvoiceId: linked });
    expect((await get<Listed>(PATH)).amounts).toMatchObject([{ invoiceNumber: 'SYNTHETIC-A' }]);
    expect((await remove(`/supplier-invoices/${linked}`)).status).toBe(200);
    expect((await get<Listed>(PATH)).amounts).toMatchObject([
      { id: fields['id'], supplierInvoiceId: null, invoiceNumber: null },
    ]);
  });

  it('refuses what cannot be', async () => {
    for (const [over, field, reason] of [
      [{ side: 'theirs' }, 'rule', 'not-allowed'],
      [{ projectId: crypto.randomUUID() }, 'projectId', 'unknown'],
      [{ amountCents: 0 }, 'amountCents', 'range'],
      [{ amountCents: 10.5 }, 'amountCents', 'range'],
      [{ party: ' ' }, 'party', 'required'],
      [{ endsOn: ago(301) }, 'endsOn', 'order'],
      [{ form: 'gold' }, 'form', 'unknown'],
    ] as const)
      expect(await reasonOf(post(PATH, held(over)))).toEqual([422, field, reason]);
    expect((await post(`${PATH}/${crypto.randomUUID()}/releases`, release())).status).toBe(404);
  });
});

describe('maintenance contracts', () => {
  const PATH = '/maintenance-contracts';
  const contract = (over: Fields = {}): Fields => ({
    id: crypto.randomUUID(),
    worksiteId: HARBOUR,
    label: 'Boiler service (synthetic)',
    customer: 'Alex Example (synthetic)',
    customerKind: 'consumer',
    startsOn: ago(300),
    endsOn: addDays(today, 65),
    renewalMonths: 12,
    objectBy: addDays(today, 35),
    noticeMonths: 2,
    ...over,
  });

  // ADR 0181: a visit is an ordinary shift, linked to the contract it was planned from.
  it('plans a visit at the contract’s site once, and forgets it with the shift or the contract', async () => {
    await choose({ maintenanceRegister: true });
    // No renewal: the overview names it for its visits alone.
    const fields = contract({ endsOn: null, renewalMonths: null, objectBy: null, visitMonths: 6 });
    const id = await added(PATH, fields);
    const visits = async (): Promise<unknown[]> =>
      (await get<{ contracts: { visits: unknown[] }[] }>(PATH)).contracts[0]?.visits ?? [];
    expect(
      (await get<{ contracts: Fields[] }>('/handover-reminders')).contracts.map((c) => c['id']),
    ).toEqual([id]);
    const visit = {
      id: crypto.randomUUID(),
      workerId: KIM,
      date: addDays(today, 7),
      startsAt: '08:00',
      endsAt: '10:00',
    };
    expect((await post(`${PATH}/${id}/visits`, visit)).status).toBe(201);
    expect((await post(`${PATH}/${id}/visits`, visit)).status).toBe(200);
    const { id: shiftId, ...rest } = visit;
    expect(await visits()).toEqual([
      { shiftId, ...rest, workerName: expect.any(String) as unknown },
    ]);
    const plan = await get<{ shifts: Fields[] }>(`/plan?from=${visit.date}&to=${visit.date}`);
    expect(plan.shifts).toEqual([
      expect.objectContaining({ id: shiftId, worksiteId: HARBOUR, note: fields['label'] }),
    ]);

    const other = await added(PATH, contract());
    expect(await reasonOf(post(`${PATH}/${other}/visits`, visit))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    expect((await remove(`/plan/shifts/${shiftId}`)).status).toBe(200);
    expect(await rows('contract_visits')).toBe(0);

    const again = { ...visit, id: crypto.randomUUID() };
    expect((await post(`${PATH}/${id}/visits`, again)).status).toBe(201);
    expect((await remove(`${PATH}/${id}`)).status).toBe(200);
    // The shift stays in the plan: people may count on it.
    expect(await rows('contract_visits')).toBe(0);
    expect(await rows('shifts')).toBe(1);
  });

  it('plans no visit after the contract stopped, for a stranger to the site, or while off', async () => {
    await choose({ maintenanceRegister: true });
    const id = await added(PATH, contract({ endedOn: today }));
    const path = `${PATH}/${id}/visits`;
    const visit = {
      id: crypto.randomUUID(),
      workerId: KIM,
      date: addDays(today, 1),
      startsAt: '08:00',
      endsAt: '10:00',
    };
    expect(await reasonOf(post(path, visit))).toEqual([409, undefined, 'contract-ended']);
    expect((await post(`${PATH}/${crypto.randomUUID()}/visits`, visit)).status).toBe(404);
    const yard = await added(PATH, contract({ worksiteId: YARD }));
    expect((await post(`${PATH}/${yard}/visits`, visit)).status).toBeGreaterThanOrEqual(409);
    await choose({ maintenanceRegister: false });
    expect(await reasonOf(post(path, visit))).toEqual([409, undefined, 'switched-off']);
    expect(await rows('shifts')).toBe(0);
    expect(await rows('contract_visits')).toBe(0);
  });

  it('refuses an interval of no months', async () => {
    await choose({ maintenanceRegister: true });
    expect((await post(PATH, contract({ visitMonths: 0 }))).status).toBe(422);
  });

  it('follows the maintenance register, renews against the version, and is named while it runs', async () => {
    expect(await get(PATH)).toEqual({ enabled: false, contracts: [] });
    expect(await reasonOf(post(PATH, contract()))).toEqual([409, undefined, 'switched-off']);
    await choose({ maintenanceRegister: true });
    const first = contract();
    const id = await added(PATH, first);
    const named = async (): Promise<unknown[]> =>
      (await get<{ contracts: unknown[] }>('/handover-reminders')).contracts;
    expect(await named()).toHaveLength(1);
    const renewed = { ...first, version: 1, endsOn: addDays(today, 430), remindedOn: today };
    expect(await json(await put(`${PATH}/${id}`, renewed))).toMatchObject({
      contract: { version: 2, remindedOn: today },
    });
    expect((await put(`${PATH}/${id}`, { ...renewed, version: 2, endedOn: today })).status).toBe(
      200,
    );
    expect(await named()).toEqual([]);
    await choose({ maintenanceRegister: false });
    expect((await remove(`${PATH}/${id}`)).status).toBe(200);
    expect(await audit(id)).toHaveLength(4);
  });

  it('refuses what cannot be', async () => {
    await choose({ maintenanceRegister: true });
    for (const [over, field, reason] of [
      [{ endsOn: null }, 'endsOn', 'required'],
      [{ endsOn: ago(301) }, 'endsOn', 'order'],
      [{ renewalMonths: null }, 'objectBy', 'not-allowed'],
      [{ objectBy: addDays(today, 66) }, 'objectBy', 'order'],
      [{ renewalMonths: 0 }, 'renewalMonths', 'range'],
      [{ customerKind: 'friend' }, 'customerKind', 'unknown'],
      [{ remindedOn: addDays(today, 1) }, 'remindedOn', 'not-after-today'],
      [{ worksiteId: crypto.randomUUID() }, 'worksiteId', 'unknown'],
    ] as const)
      expect(await reasonOf(post(PATH, contract(over)))).toEqual([422, field, reason]);
  });
});

it('is for administrators only', async () => {
  const cookies = await Promise.all([signIn(DEMO.supervisor), signIn(DEMO.employee)]);
  const id = crypto.randomUUID();
  const paths: Record<string, string[]> = {
    [`/projects/${PROJECT}/acceptance`]: ['GET', 'PUT', 'DELETE'],
    [`/projects/${PROJECT}/energy-declaration`]: ['GET', 'PUT', 'DELETE'],
    [`/projects/${PROJECT}/roof-premium`]: ['GET', 'PUT', 'DELETE'],
    '/after-sales': ['GET', 'POST'],
    [`/after-sales/${id}`]: ['PUT', 'DELETE'],
    [`/after-sales/${id}/photos/${id}`]: ['GET', 'DELETE'],
    '/held-amounts': ['GET', 'POST'],
    [`/held-amounts/${id}`]: ['PUT', 'DELETE'],
    [`/held-amounts/${id}/releases`]: ['POST'],
    [`/held-releases/${id}`]: ['PUT', 'DELETE'],
    '/maintenance-contracts': ['GET', 'POST'],
    [`/maintenance-contracts/${id}`]: ['PUT', 'DELETE'],
    [`/maintenance-contracts/${id}/visits`]: ['POST'],
    '/handover-reminders': ['GET'],
  };
  for (const [path, methods] of Object.entries(paths))
    for (const method of methods) {
      const body = method === 'PUT' || method === 'POST' ? { body: {} } : {};
      for (const cookie of cookies)
        expect((await call(`/api/v1${path}`, { method, cookie, ...body })).status, path).toBe(403);
      expect((await call(`/api/v1${path}`, { method, ...body })).status, path).toBe(401);
    }
});
