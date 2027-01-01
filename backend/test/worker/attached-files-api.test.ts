import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import worker from '../../src/worker/index';
import {
  call,
  DEMO,
  json,
  ORIGIN,
  resetDatabase,
  signIn,
  workerEnv,
  type EnvOverrides,
} from '../support/api';

// ADRs 0188 and 0189: photos with a public works event (BC43), photos of a signed fire permission
// (BC61) and a project's documents (BC40, BC62), each sealed with the installation's key.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
const KEYED: EnvOverrides = { OFFICIAL_ID_KEY: KEY };
const today = localDateIn(new Date(), 'Europe/Brussels');
const AT = '2026-01-01T00:00:00.000Z';

const TEXT = '%PDF-1.7 synthetic data sheet for Alex Example';
const PDF = new TextEncoder().encode(TEXT);
const jpeg = (fill = 1): Uint8Array =>
  new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(fill)]);

let admin = '';
let supervisor = '';
let employee = '';

const send = async (
  method: string,
  path: string,
  body?: unknown,
  status = 200,
  cookie = admin,
): Promise<Record<string, unknown>> => {
  const response = await call(`/api/v1${path}`, { method, cookie, body });
  expect(response.status, `${method} ${path}: ${await response.clone().text()}`).toBe(status);
  return json(response);
};
/** A request with the file itself, or without one; the key is there unless a test takes it away. */
const raw = (
  method: string,
  path: string,
  {
    cookie = admin,
    overrides = KEYED,
    bytes = jpeg(),
    type = 'image/jpeg',
  }: { cookie?: string; overrides?: EnvOverrides; bytes?: Uint8Array; type?: string } = {},
): Promise<Response> =>
  Promise.resolve(
    worker.fetch(
      new Request(`${ORIGIN}/api/v1${path}`, {
        method,
        headers: { cookie, 'content-type': type, 'sec-fetch-site': 'same-origin' },
        ...(method === 'PUT' ? { body: bytes } : {}),
      }),
      workerEnv(overrides),
    ),
  );
const refusal = async (response: Response): Promise<unknown[]> => [
  response.status,
  (await json<{ reason?: string }>(response)).reason,
];
const keys = async (): Promise<string[]> => (await env.FILES.list()).objects.map(({ key }) => key);
const rows = async (sql: string): Promise<Record<string, unknown>[]> =>
  (await env.DB.prepare(sql).all()).results;
const nightly = (): Promise<void> =>
  worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv(),
  );
const choose = async (choice: Record<string, unknown>): Promise<void> => {
  const current = await send('GET', '/company-choices');
  await send('PUT', '/company-choices', { ...current, ...choice });
};

beforeEach(async () => {
  await resetDatabase();
  for (const key of await keys()) await env.FILES.delete(key);
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

describe('photos with an event on public works', () => {
  const EVENT = 'd1a7c1de-0f43-4b7e-9a51-1c0de0000001';
  const OFFICE = 'd1a7c1de-0f43-4b7e-9a51-1c0de0000002';
  const photo = (id: string, event = EVENT): string => `/public-events/${event}/photos/${id}`;
  const facts = {
    kind: 'oral-order',
    occurredOn: '2026-01-05',
    occurredAt: '10:00',
    description: 'Extra drain (synthetic)',
    effect: null,
    answerBy: null,
  };
  const officePhotos = async (): Promise<unknown> => {
    const response = await raw('GET', `/projects/${PROJECT}/public-events`);
    const { events } = await json<{ events: { id: string; photos: string[] }[] }>(response);
    return events.find(({ id }) => id === EVENT)?.photos;
  };

  beforeEach(async () => {
    await env.DB.prepare('UPDATE worksites SET project_id = ? WHERE id = ?')
      .bind(PROJECT, SITE)
      .run();
    await send('PUT', `/projects/${PROJECT}/public-contract`, {
      version: 0,
      authority: 'Town (synthetic)',
      guaranteeBasisPoints: 500,
      warrantyMonths: 12,
      processingDays: 30,
    });
    await choose({ publicSiteEvents: true });
    const site = `/worksites/${SITE}/public-events`;
    await send('POST', site, { id: EVENT, ...facts }, 201, supervisor);
    await send('PUT', `/public-events/${OFFICE}`, {
      ...facts,
      projectId: PROJECT,
      version: 0,
      sentOn: null,
      figuresSentOn: null,
    });
  });

  it('come from the site once, sealed, and reach the office', async () => {
    const id = crypto.randomUUID();
    expect((await raw('PUT', photo(id), { cookie: supervisor })).status).toBe(201);
    expect((await raw('PUT', photo(id), { cookie: supervisor })).status).toBe(200);
    expect(await refusal(await raw('PUT', photo(id), { bytes: jpeg(2) }))).toEqual([
      409,
      'mutation-reused',
    ]);
    expect(await refusal(await raw('PUT', photo(id, OFFICE)))).toEqual([409, 'mutation-reused']);
    expect(await officePhotos()).toEqual([id]);
    const [key = '', ...others] = await keys();
    expect([key.startsWith('attached/'), others]).toEqual([true, []]);
    const sealed = new Uint8Array((await (await env.FILES.get(key))?.arrayBuffer()) ?? []);
    expect(sealed.length).toBeGreaterThan(jpeg().length);
    expect([...sealed.slice(0, 4)]).not.toEqual([...jpeg().slice(0, 4)]);
    for (const cookie of [admin, supervisor]) {
      const read = await raw('GET', photo(id), { cookie });
      expect(read.headers.get('content-type')).toBe('image/jpeg');
      expect(read.headers.get('cache-control')).toContain('no-store');
      expect(new Uint8Array(await read.arrayBuffer())).toEqual(jpeg());
    }
    const onSite = await raw('GET', `/worksites/${SITE}/public-events`, { cookie: supervisor });
    expect(await json(onSite)).toMatchObject({ events: [{ id: EVENT, photos: [id] }] });
    expect(
      await rows("SELECT metadata FROM audit_events WHERE action LIKE '%photo-added'"),
    ).toEqual([{ metadata: JSON.stringify({ fileId: id, eventId: EVENT }) }]);
  });

  it('are closed to the crew, to other sites and to the site once the choice is off', async () => {
    const id = crypto.randomUUID();
    await raw('PUT', photo(id));
    const [office, other] = [photo(crypto.randomUUID(), OFFICE), photo(crypto.randomUUID())];
    expect((await raw('PUT', office)).status).toBe(201);
    // What the office recorded is not the site's.
    expect((await raw('GET', office, { cookie: supervisor })).status).toBe(404);
    expect((await raw('PUT', office, { cookie: supervisor })).status).toBe(404);
    for (const method of ['GET', 'PUT'])
      expect((await raw(method, photo(id), { cookie: employee })).status).toBe(403);
    // The site adds; the office removes.
    expect((await raw('DELETE', photo(id), { cookie: supervisor })).status).toBe(403);
    await env.DB.prepare('UPDATE public_events SET worksite_id = ? WHERE id = ?')
      .bind(YARD, EVENT)
      .run();
    expect((await raw('GET', photo(id), { cookie: supervisor })).status).toBe(404);
    await env.DB.prepare('UPDATE public_events SET worksite_id = ? WHERE id = ?')
      .bind(SITE, EVENT)
      .run();
    expect((await raw('GET', photo(id), { cookie: supervisor })).status).toBe(200);
    await choose({ publicSiteEvents: false });
    expect((await raw('GET', photo(id), { cookie: supervisor })).status).toBe(404);
    expect((await raw('PUT', other, { cookie: supervisor })).status).toBe(404);
    expect((await raw('GET', photo(id))).status).toBe(200);
  });

  it('are refused without the key, over ten, and when they are no photo', async () => {
    const path = (): string => photo(crypto.randomUUID());
    expect(await refusal(await raw('PUT', path(), { overrides: {} }))).toEqual([
      503,
      'personal-data-key-missing',
    ]);
    expect((await raw('PUT', path(), { bytes: PDF })).status).toBe(422);
    expect((await raw('PUT', path(), { type: 'image/png' })).status).toBe(422);
    expect((await raw('PUT', photo('nonsense'))).status).toBe(404);
    expect(await rows('SELECT id FROM attached_files')).toEqual([]);
    for (let count = 0; count < 10; count += 1) expect((await raw('PUT', path())).status).toBe(201);
    expect(await refusal(await raw('PUT', path()))).toEqual([409, 'too-many-photos']);
  });

  it('go with the event, and one by one', async () => {
    const [one, two] = [crypto.randomUUID(), crypto.randomUUID()];
    for (const id of [one, two]) await raw('PUT', photo(id));
    // Without the key what is stored can still go.
    expect((await raw('DELETE', photo(one), { overrides: {} })).status).toBe(200);
    expect((await raw('DELETE', photo(one))).status).toBe(404);
    expect(await officePhotos()).toEqual([two]);
    await send('DELETE', `/public-events/${EVENT}`);
    expect([await keys(), await rows('SELECT id FROM attached_files')]).toEqual([[], []]);
  });

  it('are deleted by the nightly run once the event is gone or the upload stopped', async () => {
    const [kept, orphan] = [crypto.randomUUID(), crypto.randomUUID()];
    await raw('PUT', photo(kept, OFFICE));
    await raw('PUT', photo(orphan));
    await env.DB.prepare('DELETE FROM public_events WHERE id = ?').bind(EVENT).run();
    expect((await raw('GET', photo(orphan))).status).toBe(404);
    expect(await keys()).toHaveLength(2);
    await env.DB.prepare(
      `INSERT INTO attached_files (id, public_event_id, object_key, state, created_at)
       VALUES (?, ?, 'attached/none', 'reserved', ?)`,
    )
      .bind(crypto.randomUUID(), OFFICE, AT)
      .run();
    await nightly();
    expect(await rows('SELECT id FROM attached_files')).toEqual([{ id: kept }]);
    expect(await keys()).toHaveLength(1);
  });
});

describe('photos of a signed fire permission', () => {
  let order = '';
  const photo = (id: string = crypto.randomUUID()): string =>
    `/work-orders/${order}/fire-permission/photos/${id}`;
  const page = async (overrides = KEYED): Promise<unknown> => {
    const response = await raw('GET', `/work-orders/${order}/fire-permission`, { overrides });
    return (await json(response))['signedCopy'];
  };
  const permission = (): Promise<unknown> =>
    send('PUT', `/work-orders/${order}/fire-permission`, {
      version: 0,
      inBusiness: true,
      customerEmploys: 'yes',
      fireRisk: true,
      kinds: ['welding'],
    });

  beforeEach(async () => {
    order = crypto.randomUUID();
    const body = { id: order, title: 'Replace a flue (synthetic)', plannedOn: today };
    await send('POST', `/worksites/${SITE}/work-orders`, body, 201);
  });

  it('are a company choice, and need the permission itself', async () => {
    expect(await page()).toBeNull();
    expect(await refusal(await raw('PUT', photo()))).toEqual([409, 'switched-off']);
    await choose({ signedPaperPhotos: true });
    expect(await refusal(await raw('PUT', photo()))).toEqual([409, 'no-fire-permission']);
    await permission();
    expect(await page({})).toEqual({ photos: [], ready: false });
    const ids = Array.from({ length: 4 }, () => crypto.randomUUID());
    for (const id of ids)
      expect((await raw('PUT', photo(id), { cookie: supervisor })).status).toBe(201);
    expect(await refusal(await raw('PUT', photo()))).toEqual([409, 'too-many-photos']);
    expect(await page()).toMatchObject({ ready: true });
    expect(((await page()) as { photos: string[] }).photos.sort()).toEqual([...ids].sort());
    const [first = '', second = ''] = ids;
    expect((await raw('GET', photo(first), { cookie: supervisor })).status).toBe(200);
    expect((await raw('GET', photo(first), { cookie: employee })).status).toBeGreaterThan(402);
    expect((await raw('DELETE', photo(first), { cookie: supervisor })).status).toBe(200);
    // Switched off, nobody opens one; removing still works.
    await choose({ signedPaperPhotos: false });
    expect((await raw('GET', photo(second))).status).toBe(404);
    expect((await raw('DELETE', photo(second))).status).toBe(200);
    expect(await keys()).toHaveLength(2);
  });

  it('go after five years, or the company’s own period', async () => {
    await choose({ signedPaperPhotos: true });
    await permission();
    await raw('PUT', photo());
    await nightly();
    expect(await keys()).toHaveLength(1);
    await env.DB.prepare("UPDATE attached_files SET created_at = '2020-01-01T00:00:00.000Z'").run();
    await nightly();
    expect([await keys(), await rows('SELECT id FROM attached_files')]).toEqual([[], []]);
  });
});

describe('documents of a project', () => {
  const announce = (over: Record<string, unknown> = {}) => ({
    id: crypto.randomUUID(),
    kind: 'product',
    title: 'Roof boards (synthetic)',
    part: 'insulation',
    ...over,
  });
  const list = `/projects/${PROJECT}/documents`;
  const file = (id: string): string => `/project-documents/${id}/file`;
  const pdf = { bytes: PDF, type: 'application/pdf' };
  const documents = async (): Promise<Record<string, unknown>[]> =>
    (await json<{ documents: Record<string, unknown>[] }>(await raw('GET', list))).documents;
  const add = async (over: Record<string, unknown> = {}): Promise<string> => {
    const body = announce(over);
    await send('POST', list, body, 201);
    expect((await raw('PUT', file(body.id), pdf)).status).toBe(201);
    return body.id;
  };

  it('are announced, stored sealed once and always downloaded', async () => {
    const body = announce();
    await send('POST', list, body, 201);
    await send('POST', list, body);
    await send('POST', list, { ...body, title: 'Other' }, 409);
    // Announced only: not listed, and nothing to open.
    expect(await documents()).toEqual([]);
    expect((await raw('GET', file(body.id))).status).toBe(404);
    expect((await raw('PUT', file(body.id), pdf)).status).toBe(201);
    expect((await raw('PUT', file(body.id), pdf)).status).toBe(200);
    expect(await refusal(await raw('PUT', file(body.id), { ...pdf, bytes: jpeg() }))).toEqual([
      409,
      'mutation-reused',
    ]);
    expect(await documents()).toEqual([
      {
        ...body,
        contentType: 'application/pdf',
        sizeBytes: PDF.length,
        addedAt: expect.any(String) as string,
        siteAccess: null,
        onlyWorksiteId: null,
        alsoWorksiteIds: [],
        replacesId: null,
        replaced: false,
      },
    ]);
    const [key = ''] = await keys();
    const sealed = await (await env.FILES.get(key))?.text();
    expect(sealed).not.toContain('Alex');
    const read = await raw('GET', file(body.id));
    expect(read.headers.get('content-disposition')).toBe(
      'attachment; filename="Roof-boards-synthetic.pdf"',
    );
    expect(read.headers.get('content-security-policy')).toContain('sandbox');
    expect(await read.text()).toBe(TEXT);
    // No title reaches the audit.
    expect(JSON.stringify(await rows('SELECT metadata FROM audit_events'))).not.toContain('Roof');
    await send('DELETE', `/project-documents/${body.id}`);
    expect([await documents(), await keys()]).toEqual([[], []]);
  });

  it('refuse what is no document', async () => {
    for (const over of [
      { id: 'x' },
      { kind: 'wages' },
      { title: ' ' },
      { title: 'n'.repeat(121) },
      { kind: 'as-built' },
      { part: 'roof' },
    ])
      await send('POST', list, announce(over), 422);
    // The coordinator's post-intervention file is one of the kinds (BC40, ADR 0198).
    await send('POST', list, announce({ kind: 'post-intervention', part: null }), 201);
    const body = announce({ kind: 'as-built', part: null });
    await send('POST', list, body, 201);
    for (const bytes of [new Uint8Array(), new TextEncoder().encode('<html>')])
      expect((await raw('PUT', file(body.id), { ...pdf, bytes })).status).toBe(422);
    const large = new Uint8Array(5 * 1024 * 1024 + 1);
    large.set(PDF);
    expect((await raw('PUT', file(body.id), { ...pdf, bytes: large })).status).toBeGreaterThan(400);
    expect(await refusal(await raw('PUT', file(body.id), { ...pdf, overrides: {} }))).toEqual([
      503,
      'personal-data-key-missing',
    ]);
    expect((await raw('PUT', file(crypto.randomUUID()), pdf)).status).toBe(404);
    expect(await keys()).toEqual([]);
    await env.DB.prepare(
      `WITH RECURSIVE n (i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 98)
       INSERT INTO attached_files (id, project_id, document_kind, title, object_key, state, created_at)
       SELECT 'f' || i, ?, 'other', 'x', 'k' || i, 'reserved', ? FROM n`,
    )
      .bind(PROJECT, AT)
      .run();
    await send('POST', list, announce(), 409);
  });

  it('count in the storage budget shared with the photos', async () => {
    const id = await add();
    expect(await rows('SELECT size_bytes FROM attached_files')).toEqual([
      { size_bytes: PDF.length },
    ]);
    const policy = await send('GET', '/photo-policy');
    expect(JSON.stringify(policy)).toContain(String(PDF.length));
    await send('DELETE', `/project-documents/${id}`);
  });

  it('give way on the site to a newer version once its file is stored', async () => {
    await env.DB.prepare('UPDATE worksites SET project_id = ? WHERE id = ?')
      .bind(PROJECT, SITE)
      .run();
    const drawing = { kind: 'other', part: null, title: 'Drawing floor 1' };
    const first = await add(drawing);
    await send('PUT', `/project-documents/${first}/site-access`, { siteAccess: 'crew' });
    const onSite = async (): Promise<unknown[]> => {
      const response = await raw('GET', `/worksites/${SITE}/documents`, { cookie: employee });
      const { documents } = await json<{ documents: { id: string; newVersion: boolean }[] }>(
        response,
      );
      return documents.map(({ id, newVersion }) => [id, newVersion]);
    };
    const opened = async (id: string): Promise<number> =>
      (await raw('GET', `/worksites/${SITE}/documents/${id}`, { cookie: employee })).status;
    const replaced = async (): Promise<unknown[]> =>
      (await documents()).filter((one) => one['replaced'] === true).map(({ id }) => id);

    // Announced only: the site keeps the version it has.
    const second = announce({ ...drawing, replacesId: first });
    await send('POST', list, second, 201);
    await send('POST', list, second);
    await send('POST', list, { ...second, replacesId: null }, 409);
    expect(await onSite()).toEqual([[first, false]]);
    expect((await raw('PUT', file(second.id), pdf)).status).toBe(201);
    // Open to the same people, and the audit says so.
    expect(await onSite()).toEqual([[second.id, true]]);
    expect([await opened(first), await opened(second.id)]).toEqual([404, 200]);
    expect(await replaced()).toEqual([first]);
    expect(
      await rows(
        "SELECT metadata FROM audit_events WHERE action = 'project.document-added' ORDER BY occurred_at, rowid",
      ),
    ).toEqual([
      { metadata: JSON.stringify({ fileId: first }) },
      { metadata: JSON.stringify({ fileId: second.id, replacesId: first, siteAccess: 'crew' }) },
    ]);

    // Only a stored document of this project that is still the newest can be replaced.
    await send('POST', list, announce({ ...drawing, replacesId: first }), 409);
    await send('POST', list, announce({ ...drawing, replacesId: crypto.randomUUID() }), 422);
    const own = announce(drawing);
    await send('POST', list, { ...own, replacesId: own.id }, 422);

    // Closing the newest does not bring the older one back.
    await send('PUT', `/project-documents/${second.id}/site-access`, { siteAccess: null });
    expect(await onSite()).toEqual([]);
    await send('PUT', `/project-documents/${second.id}/site-access`, { siteAccess: 'crew' });

    // Nor does removing one in the middle; removing the newest does.
    const third = await add({ ...drawing, replacesId: second.id });
    await send('DELETE', `/project-documents/${second.id}`);
    expect(await onSite()).toEqual([[third, true]]);
    expect(await replaced()).toEqual([first]);
    await send('DELETE', `/project-documents/${third}`);
    expect(await onSite()).toEqual([[first, false]]);
    expect(await replaced()).toEqual([]);
  });

  it('open to a site’s supervisors, or its crew, only while the office says so', async () => {
    await env.DB.prepare('UPDATE worksites SET project_id = ? WHERE id = ?')
      .bind(PROJECT, SITE)
      .run();
    await env.DB.prepare('UPDATE worksites SET project_id = NULL WHERE id = ?').bind(YARD).run();
    const drawing = await add({ kind: 'other', part: null, title: 'Drawing floor 1' });
    const access = (siteAccess: unknown, status = 200, cookie = admin): Promise<unknown> =>
      send('PUT', `/project-documents/${drawing}/site-access`, { siteAccess }, status, cookie);
    const listed = async (path: string, cookie: string): Promise<unknown> => {
      const response = await raw('GET', path, { cookie });
      if (response.status !== 200) return response.status;
      const { documents } = await json<{ documents: { id: string }[] }>(response);
      return documents.map(({ id }) => id);
    };
    const site = `/worksites/${SITE}/documents`;
    /** What the site's page, the reader's own day and the file itself answer. */
    const seen = async (cookie: string): Promise<unknown[]> => [
      await listed(site, cookie),
      await listed('/me/site-documents', cookie),
      (await raw('GET', `${site}/${drawing}`, { cookie })).status,
    ];
    const [open, shut] = [
      [[drawing], [drawing], 200],
      [[], [], 404],
    ];
    expect([await seen(supervisor), await seen(employee)]).toEqual([shut, shut]);

    await access('supervisors');
    expect([await seen(supervisor), await seen(employee)]).toEqual([open, shut]);
    expect(await listed(site, admin)).toEqual([drawing]);
    await access('crew');
    await access('crew');
    expect([await seen(supervisor), await seen(employee)]).toEqual([open, open]);
    // The office's own addresses stay closed, and another site's address opens nothing.
    expect((await raw('GET', file(drawing), { cookie: employee })).status).toBe(403);
    expect((await raw('GET', `/worksites/${YARD}/documents/${drawing}`)).status).toBe(404);
    const read = await raw('GET', `${site}/${drawing}`, { cookie: employee });
    expect(read.headers.get('content-disposition')).toContain('attachment');
    expect(await read.text()).toBe(TEXT);

    // Whether the reader's phone may keep them is the company's choice, off by default.
    const keep = async (): Promise<unknown> =>
      (await send('GET', '/me/site-documents', undefined, 200, employee))['keepOnPhone'];
    expect(await keep()).toBe(false);
    await choose({ keepSiteDocuments: true });
    expect(await keep()).toBe(true);

    await access('everyone', 422);
    await access(undefined, 422);
    await access(null, 403, supervisor);
    expect(
      await rows("SELECT metadata FROM audit_events WHERE action = 'project.document-access'"),
    ).toHaveLength(2);

    // Someone whose assignment ended reads nothing any more, and closing counts at once.
    await env.DB.prepare(
      `UPDATE assignments SET ends_on = '2026-01-02', starts_on = '2026-01-01' WHERE worksite_id = ?
       AND worker_id = (SELECT id FROM workers WHERE user_id = ?)`,
    )
      .bind(SITE, DEMO.employee)
      .run();
    expect(await seen(employee)).toEqual([404, [], 404]);
    await access(null);
    expect(await seen(supervisor)).toEqual(shut);
  });

  it('can be for one site of the project, and never open wider by themselves', async () => {
    const projectOf = (site: string, project: string | null): Promise<unknown> =>
      env.DB.prepare('UPDATE worksites SET project_id = ? WHERE id = ?').bind(project, site).run();
    await projectOf(SITE, PROJECT);
    await projectOf(YARD, PROJECT);
    const plan = { kind: 'other', part: null, title: 'Drawing yard' };
    const drawing = await add(plan);
    const access = (id: string, body: object, status = 200): Promise<unknown> =>
      send('PUT', `/project-documents/${id}/site-access`, body, status);
    /** Which of both sites lists it, and which one's address gives the file. */
    const seen = async (id: string): Promise<unknown[]> => {
      const out: unknown[] = [];
      for (const site of [SITE, YARD]) {
        const response = await raw('GET', `/worksites/${site}/documents`);
        const listed = await json<{ documents: { id: string }[] }>(response);
        out.push(
          listed.documents.some((one) => one.id === id),
          (await raw('GET', `/worksites/${site}/documents/${id}`)).status,
        );
      }
      return out;
    };
    const [both, yard, none] = [
      [true, 200, true, 200],
      [false, 404, true, 200],
      [false, 404, false, 404],
    ];
    // Chosen while still closed, so no other site sees it in between.
    await access(drawing, { siteAccess: null, onlyWorksiteId: YARD });
    expect(await seen(drawing)).toEqual(none);
    await access(drawing, { siteAccess: 'crew' });
    expect(await seen(drawing)).toEqual(yard);
    // Someone assigned to the other site only finds it nowhere.
    const mine = await raw('GET', '/me/site-documents', { cookie: employee });
    expect((await json<{ documents: unknown[] }>(mine)).documents).toEqual([]);

    // A newer version is for the same site, and the audit names it by id.
    const newer = await add({ ...plan, replacesId: drawing });
    expect(await seen(newer)).toEqual(yard);
    expect(
      await rows(
        "SELECT metadata FROM audit_events WHERE action = 'project.document-added' ORDER BY rowid DESC LIMIT 1",
      ),
    ).toEqual([
      {
        metadata: JSON.stringify({
          fileId: newer,
          replacesId: drawing,
          siteAccess: 'crew',
          worksiteId: YARD,
        }),
      },
    ]);
    await access(newer, { siteAccess: 'crew', onlyWorksiteId: null });
    expect(await seen(newer)).toEqual(both);

    // Only a site of this project; and once the site leaves it, no other one gets the document.
    await access(newer, { siteAccess: 'crew', onlyWorksiteId: 'yard' }, 422);
    await access(newer, { siteAccess: 'crew', onlyWorksiteId: crypto.randomUUID() }, 422);
    await access(newer, { siteAccess: 'crew', onlyWorksiteId: YARD });
    await projectOf(YARD, null);
    expect(await seen(newer)).toEqual(none);
    await access(newer, { siteAccess: 'supervisors', onlyWorksiteId: YARD });
    await access(drawing, { siteAccess: 'crew', onlyWorksiteId: null });
    await access(drawing, { siteAccess: 'crew', onlyWorksiteId: YARD }, 422);
  });

  it('can be for some sites of the project, also in a newer version', async () => {
    const third = crypto.randomUUID();
    await env.DB.batch([
      env.DB.prepare('UPDATE worksites SET project_id = ? WHERE id IN (?, ?)').bind(
        PROJECT,
        SITE,
        YARD,
      ),
      env.DB.prepare(
        `INSERT INTO worksites (id, label, project_id, state, timezone, created_at, updated_at)
         SELECT ?, 'House 3 (synthetic)', ?, 'active', timezone, created_at, updated_at FROM worksites WHERE id = ?`,
      ).bind(third, PROJECT, SITE),
    ]);
    const plan = { kind: 'other', part: null, title: 'Drawing houses' };
    const drawing = await add(plan);
    const access = async (id: string, body: object, status = 200): Promise<unknown> =>
      send('PUT', `/project-documents/${id}/site-access`, body, status);
    const seen = async (id: string): Promise<boolean[]> =>
      Promise.all(
        [SITE, YARD, third].map(async (site) => {
          const response = await raw('GET', `/worksites/${site}/documents`);
          const listed = await json<{ documents: { id: string }[] }>(response);
          return listed.documents.some((one) => one.id === id);
        }),
      );
    const crew = { siteAccess: 'crew' };
    expect(
      await access(drawing, { ...crew, onlyWorksiteId: YARD, alsoWorksiteIds: [third, YARD] }),
    ).toEqual({ ...crew, onlyWorksiteId: YARD, alsoWorksiteIds: [third] });
    expect(await seen(drawing)).toEqual([false, true, true]);
    // Who may open it changes, its sites stay, and a newer version takes them over.
    await access(drawing, { siteAccess: 'supervisors' });
    expect(await seen(drawing)).toEqual([false, true, true]);
    const newer = await add({ ...plan, replacesId: drawing });
    expect(await seen(newer)).toEqual([false, true, true]);

    await access(newer, { ...crew, onlyWorksiteId: null, alsoWorksiteIds: [third] }, 422);
    await access(newer, { ...crew, alsoWorksiteIds: [crypto.randomUUID()] }, 422);
    await access(newer, { ...crew, alsoWorksiteIds: 'all' }, 422);
    // The first site leaves the project: the others keep the document, nobody else gets it.
    await env.DB.prepare('UPDATE worksites SET project_id = NULL WHERE id = ?').bind(YARD).run();
    expect(await seen(newer)).toEqual([false, false, true]);
    // Another first site alone, as an older page sends it, drops the further ones.
    await access(newer, { ...crew, onlyWorksiteId: SITE });
    expect(await seen(newer)).toEqual([true, false, false]);
  });

  it('are for administrators, and for a customer only while shared', async () => {
    const [shared, hidden] = [await add(), await add({ title: 'Prices (synthetic)' })];
    for (const cookie of [supervisor, employee]) {
      await send('GET', list, undefined, 403, cookie);
      await send('POST', list, announce(), 403, cookie);
      await send('DELETE', `/project-documents/${shared}`, undefined, 403, cookie);
      for (const method of ['GET', 'PUT'])
        expect((await raw(method, file(shared), { ...pdf, cookie })).status).toBe(403);
    }

    const customer = async (name: string, projectId: string): Promise<string> => {
      const id = crypto.randomUUID();
      await send('POST', '/customers', { id, displayName: name, email: 'c@example.invalid' }, 201);
      const link = { id: crypto.randomUUID(), projectId, startsOn: today, endsOn: null };
      await send('POST', `/customers/${id}/projects`, link, 201);
      const signedIn = await call('/api/v1/dev/customer-sign-in', {
        method: 'POST',
        body: { customerId: id },
      });
      return (signedIn.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
    };
    const other = crypto.randomUUID();
    await env.DB.prepare(
      "INSERT INTO projects (id, label, created_at, updated_at) VALUES (?, 'Other (demo)', ?, ?)",
    )
      .bind(other, AT, AT)
      .run();
    const dana = await customer('Dana Homeowner (synthetic)', PROJECT);
    const noor = await customer('Noor Elsewhere (synthetic)', other);
    const open = async (id: string, cookie = dana, project = PROJECT): Promise<number> =>
      (await raw('GET', `/customer/projects/${project}/documents/${id}`, { cookie })).status;
    const share = async (ids: string[]): Promise<string> => {
      const id = crypto.randomUUID();
      const lines = [...ids, 'product'].map((key) => ({
        section: 'documents',
        key,
        name: 'Roof boards',
        state: 'present',
        detail: '',
      }));
      const body = { id, sections: ['documents'], lines };
      await send('POST', `/projects/${PROJECT}/handover-shares`, body, 201);
      return id;
    };

    expect(await open(shared)).toBe(404);
    const version = await share([shared]);
    expect([await open(shared), await open(hidden)]).toEqual([200, 404]);
    expect([await open(shared, noor), await open(shared, noor, other)]).toEqual([404, 404]);
    expect(await open(shared, admin)).toBe(401);
    expect(
      await send('GET', `/customer/projects/${PROJECT}/handover`, undefined, 200, dana),
    ).toMatchObject({ handover: { documents: [shared] } });
    // A newer version without it closes it; withdrawing does too.
    const newer = await share([]);
    expect(await open(shared)).toBe(404);
    await send('POST', `/handover-shares/${newer}/withdraw`, {});
    expect(await open(shared)).toBe(200);
    await send('POST', `/handover-shares/${version}/withdraw`, {});
    expect(await open(shared)).toBe(404);
    // A document removed after sharing is no longer offered.
    await share([shared]);
    await send('DELETE', `/project-documents/${shared}`);
    expect(await open(shared)).toBe(404);
    expect(
      await send('GET', `/customer/projects/${PROJECT}/handover`, undefined, 200, dana),
    ).toMatchObject({ handover: { documents: [] } });
  });
});

describe('files of a company paper (BC67, ADR 0137)', () => {
  const PAPER = 'd1a7c1de-0f43-4b7e-9a51-1c0de0000101';
  const file = (id: string, paper = PAPER): string => `/company-papers/${paper}/files/${id}`;
  const pdf = { bytes: PDF, type: 'application/pdf' };
  const files = async (overrides = KEYED): Promise<Record<string, unknown>> =>
    json(await raw('GET', '/company-paper-files', { overrides }));
  const add = async (): Promise<string> => {
    const id = crypto.randomUUID();
    expect((await raw('PUT', file(id), pdf)).status).toBe(201);
    return id;
  };

  beforeEach(async () => {
    const paper = { id: PAPER, kind: 'insurance', name: 'Site policy (synthetic)' };
    await send('POST', '/company-papers', paper, 201);
  });

  it('are stored sealed once and always downloaded under the paper’s name', async () => {
    const id = await add();
    expect((await raw('PUT', file(id), pdf)).status).toBe(200);
    expect(await refusal(await raw('PUT', file(id), { ...pdf, bytes: jpeg() }))).toEqual([
      409,
      'mutation-reused',
    ]);
    expect(await files()).toEqual({
      ready: true,
      files: [
        {
          id,
          paperId: PAPER,
          contentType: 'application/pdf',
          sizeBytes: PDF.length,
          addedAt: expect.any(String) as string,
        },
      ],
    });
    const [key = ''] = await keys();
    expect(await (await env.FILES.get(key))?.text()).not.toContain('Alex');
    const read = await raw('GET', file(id));
    expect(read.headers.get('content-disposition')).toBe(
      'attachment; filename="Site-policy-synthetic.pdf"',
    );
    expect(read.headers.get('content-security-policy')).toContain('sandbox');
    expect(await read.text()).toBe(TEXT);
    await send('DELETE', file(id));
    expect([(await files())['files'], await keys()]).toEqual([[], []]);
    const events = await rows(
      "SELECT action, metadata FROM audit_events WHERE action LIKE 'company-paper.file-%' ORDER BY action",
    );
    expect(events).toEqual([
      { action: 'company-paper.file-added', metadata: JSON.stringify({ fileId: id }) },
      { action: 'company-paper.file-removed', metadata: JSON.stringify({ fileId: id }) },
    ]);
  });

  it('refuse another paper, what is no document, a sixth file and an installation without the key', async () => {
    const id = await add();
    const other = 'd1a7c1de-0f43-4b7e-9a51-1c0de0000102';
    expect((await raw('PUT', file(crypto.randomUUID(), other), pdf)).status).toBe(404);
    expect((await raw('GET', file(id, other))).status).toBe(404);
    const text = { bytes: new TextEncoder().encode('no document'), type: 'application/pdf' };
    expect(await refusal(await raw('PUT', file(crypto.randomUUID()), text))).toEqual([422, 'type']);
    for (let more = 0; more < 4; more += 1) await add();
    expect(await refusal(await raw('PUT', file(crypto.randomUUID()), pdf))).toEqual([
      409,
      'too-many-records',
    ]);
    const missing = [503, 'personal-data-key-missing'];
    expect(await refusal(await raw('GET', file(id), { overrides: {} }))).toEqual(missing);
    expect((await files({}))['ready']).toBe(false);
    // Removing needs no key.
    expect((await raw('DELETE', file(id), { overrides: {} })).status).toBe(200);
    expect(
      await refusal(await raw('PUT', file(crypto.randomUUID()), { ...pdf, overrides: {} })),
    ).toEqual(missing);
  });

  it('are for administrators only', async () => {
    const id = await add();
    for (const cookie of [supervisor, employee]) {
      expect((await raw('GET', '/company-paper-files', { cookie })).status).toBe(403);
      expect((await raw('GET', file(id), { cookie })).status).toBe(403);
      expect((await raw('PUT', file(crypto.randomUUID()), { ...pdf, cookie })).status).toBe(403);
      expect((await raw('DELETE', file(id), { cookie })).status).toBe(403);
    }
  });

  it('count in the storage budget and go at night once the paper is gone', async () => {
    const id = await add();
    await nightly();
    expect(await keys()).toHaveLength(1);
    const usage = await rows('SELECT size_bytes FROM company_paper_files');
    expect(usage).toEqual([{ size_bytes: PDF.length }]);
    await send('DELETE', `/company-papers/${PAPER}`);
    expect((await raw('GET', file(id))).status).toBe(404);
    await nightly();
    expect([await keys(), await rows('SELECT id FROM company_paper_files')]).toEqual([[], []]);
    // An upload nobody finished goes after a day.
    await send('POST', '/company-papers', { id: PAPER, kind: 'lease', name: 'Yard' }, 201);
    const unfinished = await add();
    await env.DB.prepare(
      "UPDATE company_paper_files SET state = 'reserved', created_at = ? WHERE id = ?",
    )
      .bind(AT, unfinished)
      .run();
    expect((await files())['files']).toEqual([]);
    await nightly();
    expect(await keys()).toEqual([]);
  });
});

describe('the certificate of a maintenance visit (BC57, ADR 0116)', () => {
  const APPLIANCE = 'd1a7c1de-0f43-4b7e-9a51-1c0de0000201';
  const VISIT = 'd1a7c1de-0f43-4b7e-9a51-1c0de0000202';
  const pdf = { bytes: PDF, type: 'application/pdf' };
  const file = (id: string, visit = VISIT): string => `/appliance-visits/${visit}/files/${id}`;
  const files = async (): Promise<Record<string, unknown>> =>
    json(await raw('GET', '/appliance-visit-files'));
  const follow = (on: boolean): Promise<void> => choose({ maintenanceRegister: on });
  const add = async (): Promise<string> => {
    const id = crypto.randomUUID();
    expect((await raw('PUT', file(id), pdf)).status).toBe(201);
    return id;
  };

  beforeEach(async () => {
    await follow(true);
    const appliance = {
      id: APPLIANCE,
      worksiteId: SITE,
      kind: 'boiler',
      label: 'Gas boiler (synthetic)',
      fuel: 'gas',
      powerWatts: 24_000,
    };
    await send('POST', '/maintained-appliances', appliance, 201);
    const visit = { id: VISIT, doneOn: today, kind: 'full-service' };
    await send('POST', `/maintained-appliances/${APPLIANCE}/visits`, visit, 201);
  });

  it('is stored sealed, downloaded under the appliance and day, and audited on the appliance', async () => {
    const id = await add();
    expect((await raw('PUT', file(id), pdf)).status).toBe(200);
    expect(await files()).toEqual({
      ready: true,
      files: [
        {
          id,
          visitId: VISIT,
          contentType: 'application/pdf',
          sizeBytes: PDF.length,
          addedAt: expect.any(String) as string,
        },
      ],
    });
    const [key = ''] = await keys();
    expect(await (await env.FILES.get(key))?.text()).not.toContain('Alex');
    const read = await raw('GET', file(id));
    expect(read.headers.get('content-disposition')).toBe(
      `attachment; filename="Gas-boiler-synthetic-${today}.pdf"`,
    );
    expect(await read.text()).toBe(TEXT);
    expect((await raw('GET', file(id, APPLIANCE))).status).toBe(404);
    expect((await raw('PUT', file(crypto.randomUUID(), APPLIANCE), pdf)).status).toBe(404);
    await send('DELETE', file(id));
    expect([(await files())['files'], await keys()]).toEqual([[], []]);
    expect(
      await rows(
        "SELECT action, resource_id, metadata FROM audit_events WHERE action LIKE '%visit-file-%' ORDER BY action",
      ),
    ).toEqual(
      ['added', 'removed'].map((change) => ({
        action: `maintained-appliance.visit-file-${change}`,
        resource_id: APPLIANCE,
        metadata: JSON.stringify({ fileId: id }),
      })),
    );
  });

  it('is for administrators only, and can only be removed while the register is off', async () => {
    const id = await add();
    for (const cookie of [supervisor, employee]) {
      expect((await raw('GET', '/appliance-visit-files', { cookie })).status).toBe(403);
      expect((await raw('GET', file(id), { cookie })).status).toBe(403);
      expect((await raw('PUT', file(crypto.randomUUID()), { ...pdf, cookie })).status).toBe(403);
      expect((await raw('DELETE', file(id), { cookie })).status).toBe(403);
    }
    await follow(false);
    expect((await files())['files']).toEqual([]);
    expect(await refusal(await raw('GET', file(id)))).toEqual([409, 'switched-off']);
    expect(await refusal(await raw('PUT', file(crypto.randomUUID()), pdf))).toEqual([
      409,
      'switched-off',
    ]);
    expect((await raw('DELETE', file(id))).status).toBe(200);
    expect(await keys()).toEqual([]);
  });

  it('does not stop its visit from being removed', async () => {
    await add();
    const visit = `/appliance-visits/${VISIT}`;
    await send('DELETE', visit);
    expect((await raw('DELETE', visit)).status).toBe(404);
  });

  it('goes at night once its visit or appliance is gone', async () => {
    const id = await add();
    await nightly();
    expect(await keys()).toHaveLength(1);
    await send('DELETE', `/maintained-appliances/${APPLIANCE}`);
    expect((await raw('GET', file(id))).status).toBe(404);
    await nightly();
    expect([await keys(), await rows('SELECT id FROM appliance_visit_files')]).toEqual([[], []]);
  });
});

describe('the report of an equipment inspection (BC37, ADR 0111)', () => {
  const INSPECTION = 'd1a7c1de-0f43-4b7e-9a51-1c0de0000301';
  const pdf = { bytes: PDF, type: 'application/pdf' };
  const file = (id: string): string => `/equipment-inspections/${INSPECTION}/files/${id}`;
  const files = async (): Promise<unknown> =>
    (await json(await raw('GET', '/equipment-inspection-files')))['files'];
  const add = async (): Promise<string> => {
    const id = crypto.randomUUID();
    expect((await raw('PUT', file(id), pdf)).status).toBe(201);
    return id;
  };

  beforeEach(async () => {
    await choose({ equipmentRegister: true });
    const inspection = {
      id: INSPECTION,
      kind: 'lifting',
      equipment: 'Hoist (synthetic)',
      inspectedOn: today,
      inspectedBy: 'Example Inspections',
      result: 'clear',
    };
    await send('POST', '/equipment-inspections', inspection, 201);
  });

  it('is downloaded under the equipment and day, and audited on the inspection', async () => {
    const id = await add();
    expect(await files()).toEqual([
      expect.objectContaining({ id, inspectionId: INSPECTION, sizeBytes: PDF.length }),
    ]);
    const read = await raw('GET', file(id));
    expect(read.headers.get('content-disposition')).toBe(
      `attachment; filename="Hoist-synthetic-${today}.pdf"`,
    );
    expect(await read.text()).toBe(TEXT);
    expect(
      await rows(
        "SELECT resource_id, metadata FROM audit_events WHERE action = 'equipment-inspection.file-added'",
      ),
    ).toEqual([{ resource_id: INSPECTION, metadata: JSON.stringify({ fileId: id }) }]);
  });

  it('is for administrators only, and can only be removed while the register is off', async () => {
    const id = await add();
    for (const cookie of [supervisor, employee]) {
      expect((await raw('GET', '/equipment-inspection-files', { cookie })).status).toBe(403);
      expect((await raw('GET', file(id), { cookie })).status).toBe(403);
      expect((await raw('PUT', file(crypto.randomUUID()), { ...pdf, cookie })).status).toBe(403);
      expect((await raw('DELETE', file(id), { cookie })).status).toBe(403);
    }
    await choose({ equipmentRegister: false });
    expect(await files()).toEqual([]);
    expect(await refusal(await raw('GET', file(id)))).toEqual([409, 'switched-off']);
    expect((await raw('DELETE', file(id))).status).toBe(200);
    expect(await keys()).toEqual([]);
  });

  it('goes at night once its inspection is gone', async () => {
    await add();
    await nightly();
    expect(await keys()).toHaveLength(1);
    await send('DELETE', `/equipment-inspections/${INSPECTION}`);
    await nightly();
    expect([await keys(), await rows('SELECT id FROM equipment_inspection_files')]).toEqual([
      [],
      [],
    ]);
  });
});

describe("the paper itself with a vehicle's paper (BC45, ADR 0049)", () => {
  const PAPER = 'd1a7c1de-0f43-4b7e-9a51-1c0de0000402';
  const pdf = { bytes: PDF, type: 'application/pdf' };
  const file = (id: string): string => `/vehicle-papers/${PAPER}/files/${id}`;
  const files = async (): Promise<unknown> =>
    (await json(await raw('GET', '/vehicle-paper-files')))['files'];
  const add = async (): Promise<string> => {
    const id = crypto.randomUUID();
    expect((await raw('PUT', file(id), pdf)).status).toBe(201);
    return id;
  };

  beforeEach(async () => {
    const van = await send('POST', '/vehicles', { label: 'Van 1 (synthetic)', unit: 'km' }, 201);
    const paper = {
      id: PAPER,
      vehicleId: (van['vehicle'] as { id: string } | undefined)?.id ?? van['id'],
      kind: 'inspection-certificate',
      validUntil: today,
    };
    await send('POST', '/vehicle-papers', paper, 201);
  });

  it('is stored sealed, downloaded under the vehicle and last day, and audited on the paper', async () => {
    const id = await add();
    expect(await files()).toEqual([
      expect.objectContaining({ id, paperId: PAPER, sizeBytes: PDF.length }),
    ]);
    const [key = ''] = await keys();
    expect(await (await env.FILES.get(key))?.text()).not.toContain('Alex');
    const read = await raw('GET', file(id));
    expect(read.headers.get('content-disposition')).toBe(
      `attachment; filename="Van-1-synthetic-${today}.pdf"`,
    );
    expect(await read.text()).toBe(TEXT);
    await send('DELETE', file(id));
    expect([await files(), await keys()]).toEqual([[], []]);
    expect(
      await rows(
        "SELECT action, resource_id, metadata FROM audit_events WHERE action LIKE 'vehicle-paper.file-%' ORDER BY action",
      ),
    ).toEqual(
      ['added', 'removed'].map((change) => ({
        action: `vehicle-paper.file-${change}`,
        resource_id: PAPER,
        metadata: JSON.stringify({ fileId: id }),
      })),
    );
  });

  it('is for administrators only', async () => {
    const id = await add();
    for (const cookie of [supervisor, employee]) {
      expect((await raw('GET', '/vehicle-paper-files', { cookie })).status).toBe(403);
      expect((await raw('GET', file(id), { cookie })).status).toBe(403);
      expect((await raw('PUT', file(crypto.randomUUID()), { ...pdf, cookie })).status).toBe(403);
      expect((await raw('DELETE', file(id), { cookie })).status).toBe(403);
    }
  });

  it('goes at night once its paper is gone, and the removal is answered and audited', async () => {
    const id = await add();
    await nightly();
    expect(await keys()).toHaveLength(1);
    await send('DELETE', `/vehicle-papers/${PAPER}`, { version: 1 });
    expect(
      await rows("SELECT resource_id FROM audit_events WHERE action = 'vehicle-paper.removed'"),
    ).toEqual([{ resource_id: PAPER }]);
    expect((await raw('GET', file(id))).status).toBe(404);
    await nightly();
    expect([await keys(), await rows('SELECT id FROM vehicle_paper_files')]).toEqual([[], []]);
  });
});

describe('the receipt itself with a waste removal (BC52, ADR 0115)', () => {
  const REMOVAL = 'd1a7c1de-0f43-4b7e-9a51-1c0de0000403';
  const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
  const pdf = { bytes: PDF, type: 'application/pdf' };
  const file = (id: string): string => `/waste-removals/${REMOVAL}/files/${id}`;
  const files = async (): Promise<unknown> =>
    (await json(await raw('GET', '/waste-removal-files')))['files'];
  const add = async (): Promise<string> => {
    const id = crypto.randomUUID();
    expect((await raw('PUT', file(id), pdf)).status).toBe(201);
    return id;
  };

  beforeEach(async () => {
    await choose({ wasteRegister: true });
    const load = { id: REMOVAL, removedOn: today, stream: 'rubble', carrier: 'collector' };
    await send('POST', `/worksites/${HARBOUR}/waste-removals`, load, 201);
  });

  it('is stored sealed, downloaded under the waste and its day, and audited on the line', async () => {
    const id = await add();
    expect(await files()).toEqual([
      expect.objectContaining({ id, removalId: REMOVAL, sizeBytes: PDF.length }),
    ]);
    const [key = ''] = await keys();
    expect(await (await env.FILES.get(key))?.text()).not.toContain('Alex');
    const read = await raw('GET', file(id));
    expect(read.headers.get('content-disposition')).toBe(
      `attachment; filename="waste-rubble-${today}.pdf"`,
    );
    expect(await read.text()).toBe(TEXT);
    await send('DELETE', file(id));
    expect([await files(), await keys()]).toEqual([[], []]);
    expect(
      await rows(
        "SELECT action, resource_id, metadata FROM audit_events WHERE action LIKE 'waste-removal.file-%' ORDER BY action",
      ),
    ).toEqual(
      ['added', 'removed'].map((change) => ({
        action: `waste-removal.file-${change}`,
        resource_id: REMOVAL,
        metadata: JSON.stringify({ fileId: id }),
      })),
    );
  });

  it('is for administrators only, also for the supervisor who records the lines', async () => {
    const id = await add();
    for (const cookie of [supervisor, employee]) {
      expect((await raw('GET', '/waste-removal-files', { cookie })).status).toBe(403);
      expect((await raw('GET', file(id), { cookie })).status).toBe(403);
      expect((await raw('PUT', file(crypto.randomUUID()), { ...pdf, cookie })).status).toBe(403);
      expect((await raw('DELETE', file(id), { cookie })).status).toBe(403);
    }
  });

  it('is closed while the register is off, and can still be removed', async () => {
    const id = await add();
    await choose({ wasteRegister: false });
    expect(await files()).toEqual([]);
    expect((await raw('GET', file(id))).status).toBe(409);
    expect((await raw('PUT', file(crypto.randomUUID()), pdf)).status).toBe(409);
    await send('DELETE', file(id));
    expect(await keys()).toEqual([]);
  });

  it('goes at night once its line is gone, and not before', async () => {
    const id = await add();
    await nightly();
    expect(await keys()).toHaveLength(1);
    await send('DELETE', `/waste-removals/${REMOVAL}`);
    expect((await raw('GET', file(id))).status).toBe(404);
    await nightly();
    expect([await keys(), await rows('SELECT id FROM waste_removal_files')]).toEqual([[], []]);
  });
});

describe('the invoice itself with a supplier invoice (BC38, ADR 0080)', () => {
  const INVOICE = 'd1a7c1de-0f43-4b7e-9a51-1c0de0000501';
  const pdf = { bytes: PDF, type: 'application/pdf' };
  const file = (id: string): string => `/supplier-invoices/${INVOICE}/files/${id}`;
  const files = async (): Promise<unknown> =>
    (await json(await raw('GET', '/supplier-invoice-files')))['files'];
  const record = (issuedOn: string) =>
    send(
      'POST',
      '/supplier-invoices',
      {
        id: INVOICE,
        kind: 'invoice',
        companyNumber: '0876543270',
        supplierName: 'Roofing Example (synthetic)',
        number: 'SYNTH/12',
        issuedOn,
        dueOn: null,
        netCents: 10_000,
        vatCents: 2_100,
        projectId: null,
      },
      201,
    );
  const add = async (): Promise<string> => {
    const id = crypto.randomUUID();
    expect((await raw('PUT', file(id), pdf)).status).toBe(201);
    return id;
  };

  it('is stored sealed, downloaded under supplier and number, and audited on the invoice', async () => {
    await record(today);
    const id = await add();
    expect(await files()).toEqual([
      expect.objectContaining({ id, invoiceId: INVOICE, sizeBytes: PDF.length }),
    ]);
    const [key = ''] = await keys();
    expect(await (await env.FILES.get(key))?.text()).not.toContain('Alex');
    const read = await raw('GET', file(id));
    expect(read.headers.get('content-disposition')).toMatch(
      /^attachment; filename="[\w .()-]+\.pdf"$/,
    );
    expect(await read.text()).toBe(TEXT);
    await send('DELETE', file(id));
    expect([await files(), await keys()]).toEqual([[], []]);
    expect(
      await rows(
        "SELECT action, metadata FROM audit_events WHERE action LIKE 'supplier-invoice.file-%' ORDER BY action",
      ),
    ).toEqual(
      ['added', 'removed'].map((change) => ({
        action: `supplier-invoice.file-${change}`,
        metadata: JSON.stringify({ fileId: id }),
      })),
    );
  });

  it('is for administrators only', async () => {
    await record(today);
    const id = await add();
    for (const cookie of [supervisor, employee]) {
      expect((await raw('GET', '/supplier-invoice-files', { cookie })).status).toBe(403);
      expect((await raw('GET', file(id), { cookie })).status).toBe(403);
      expect((await raw('PUT', file(crypto.randomUUID()), { ...pdf, cookie })).status).toBe(403);
      expect((await raw('DELETE', file(id), { cookie })).status).toBe(403);
    }
  });

  it('closes at once when its invoice is removed, and goes at night', async () => {
    await record(today);
    const id = await add();
    await nightly();
    expect(await keys()).toHaveLength(1);
    await send('DELETE', `/supplier-invoices/${INVOICE}`);
    expect((await raw('GET', file(id))).status).toBe(404);
    await nightly();
    expect([await keys(), await rows('SELECT id FROM supplier_invoice_files')]).toEqual([[], []]);
  });

  it('goes with an invoice past the years for payments', async () => {
    await record(today);
    const id = await add();
    await env.DB.prepare("UPDATE supplier_invoices SET issued_on = '2001-01-01'").run();
    await nightly();
    expect((await raw('GET', file(id))).status).toBe(404);
    await nightly();
    expect([await keys(), await rows('SELECT id FROM supplier_invoice_files')]).toEqual([[], []]);
  });
});

describe('the papers of a damage or theft file (BC73, ADR 0139)', () => {
  const DAMAGE = 'd1a7c1de-0f43-4b7e-9a51-1c0de0000601';
  const pdf = { bytes: PDF, type: 'application/pdf' };
  const paper = (id: string): string => `/damage-files/${DAMAGE}/files/${id}`;
  const papers = async (): Promise<unknown> =>
    (await json(await raw('GET', '/damage-papers')))['files'];
  const record = () =>
    send(
      'POST',
      '/damage-files',
      {
        id: DAMAGE,
        kind: 'theft',
        happenedOn: today,
        place: 'Harbour site (demo)',
        description: 'Two drills gone.',
      },
      201,
    );
  const add = async (): Promise<string> => {
    const id = crypto.randomUUID();
    expect((await raw('PUT', paper(id), pdf)).status).toBe(201);
    return id;
  };

  it('are stored sealed, downloaded, and audited on the damage file', async () => {
    await record();
    const id = await add();
    expect(await papers()).toEqual([
      expect.objectContaining({ id, damageId: DAMAGE, sizeBytes: PDF.length }),
    ]);
    const [key = ''] = await keys();
    expect(await (await env.FILES.get(key))?.text()).not.toContain('Alex');
    const read = await raw('GET', paper(id));
    expect(read.headers.get('content-disposition')).toMatch(/^attachment; filename="damage/);
    expect(await read.text()).toBe(TEXT);
    await send('DELETE', paper(id));
    expect([await papers(), await keys()]).toEqual([[], []]);
    expect(
      await rows(
        "SELECT action, resource_type, metadata FROM audit_events WHERE action LIKE 'damage-file.paper-%' ORDER BY action",
      ),
    ).toEqual(
      ['added', 'removed'].map((change) => ({
        action: `damage-file.paper-${change}`,
        resource_type: 'damage-file',
        metadata: JSON.stringify({ fileId: id }),
      })),
    );
  });

  it('are for administrators only', async () => {
    await record();
    const id = await add();
    for (const cookie of [supervisor, employee]) {
      expect((await raw('GET', '/damage-papers', { cookie })).status).toBe(403);
      expect((await raw('GET', paper(id), { cookie })).status).toBe(403);
      expect((await raw('PUT', paper(crypto.randomUUID()), { ...pdf, cookie })).status).toBe(403);
      expect((await raw('DELETE', paper(id), { cookie })).status).toBe(403);
    }
  });

  it.each(['by hand', 'by the period of ended records'])(
    'close with their damage file and go at night (%s)',
    async (how) => {
      await record();
      const id = await add();
      await nightly();
      expect(await keys()).toHaveLength(1);
      if (how === 'by hand') await send('DELETE', `/damage-files/${DAMAGE}`);
      else {
        await env.DB.prepare(
          "UPDATE damage_files SET happened_on = '2001-01-01', closed_on = '2001-01-02'",
        ).run();
        const { version } = await send('GET', '/retention-policy');
        await send('PUT', '/retention-policy', { endedRecordYears: 1, version });
        await nightly();
      }
      expect((await raw('GET', paper(id))).status).toBe(404);
      await nightly();
      expect([await keys(), await rows('SELECT id FROM damage_papers')]).toEqual([[], []]);
    },
  );
});

describe('the papers of recycled material (BC104, ADR 0229)', () => {
  const LOAD = 'd1a7c1de-0f43-4b7e-9a51-1c0de0000801';
  const ORDER = 'd1a7c1de-0f43-4b7e-9a51-1c0de0000802';
  const pdf = { bytes: PDF, type: 'application/pdf' };
  const paper = (id: string): string => `/recycled-loads/${LOAD}/files/${id}`;
  const papers = async (): Promise<unknown> =>
    (await json(await raw('GET', '/recycled-load-files')))['files'];
  const deliver = () =>
    env.DB.batch([
      env.DB.prepare(
        `INSERT INTO purchase_orders (id, worksite_id, supplier_name, ordered_on, request_sha256, state, ordered_by, created_at)
         SELECT ?1, id, 'Synthetic Crushing', ?2, ?3, 'ordered', ?4, ?2 FROM worksites LIMIT 1`,
      ).bind(ORDER, today, 'a'.repeat(64), DEMO.admin),
      env.DB.prepare(
        `INSERT INTO purchase_deliveries (id, order_id, delivered_on, state, recorded_by, recorded_at)
         VALUES (?1, ?2, ?3, 'recorded', ?4, ?3)`,
      ).bind(LOAD, ORDER, today, DEMO.admin),
    ]);
  const mark = () =>
    send('PUT', `/recycled-loads/${LOAD}`, {
      version: 0,
      paper: 'declaration',
      paperReference: 'SYNTH-104',
      usedFor: 'fill',
      temporary: false,
      place: null,
      laidOn: today,
      acceptanceOn: null,
      outcome: null,
      outcomeOn: null,
    });
  const add = async (): Promise<string> => {
    const id = crypto.randomUUID();
    expect((await raw('PUT', paper(id), pdf)).status).toBe(201);
    return id;
  };

  it('need a mark, are stored sealed, downloaded, and audited on the delivery', async () => {
    await deliver();
    expect((await raw('PUT', paper(crypto.randomUUID()), pdf)).status).toBe(404);
    await mark();
    const id = await add();
    expect(await papers()).toEqual([
      expect.objectContaining({ id, deliveryId: LOAD, sizeBytes: PDF.length }),
    ]);
    const [key = ''] = await keys();
    expect(await (await env.FILES.get(key))?.text()).not.toContain('Alex');
    const read = await raw('GET', paper(id));
    expect(read.headers.get('content-disposition')).toMatch(/^attachment; filename="recycled/);
    expect(await read.text()).toBe(TEXT);
    await send('DELETE', paper(id));
    expect([await papers(), await keys()]).toEqual([[], []]);
    expect(
      await rows(
        "SELECT action, resource_type, resource_id, metadata FROM audit_events WHERE action LIKE 'purchase-delivery.recycled-file-%' ORDER BY action",
      ),
    ).toEqual(
      ['added', 'removed'].map((change) => ({
        action: `purchase-delivery.recycled-file-${change}`,
        resource_type: 'purchase-delivery',
        resource_id: LOAD,
        metadata: JSON.stringify({ fileId: id }),
      })),
    );
  });

  it('are for administrators only', async () => {
    await deliver();
    await mark();
    const id = await add();
    for (const cookie of [supervisor, employee]) {
      expect((await raw('GET', '/recycled-load-files', { cookie })).status).toBe(403);
      expect((await raw('GET', paper(id), { cookie })).status).toBe(403);
      expect((await raw('PUT', paper(crypto.randomUUID()), { ...pdf, cookie })).status).toBe(403);
      expect((await raw('DELETE', paper(id), { cookie })).status).toBe(403);
    }
  });

  it.each(['the mark', 'the delivery'])('close and go at night with %s', async (gone) => {
    await deliver();
    await mark();
    const ids = [await add(), await add()];
    await nightly();
    expect(await keys()).toHaveLength(2);
    // Two files lose their owner; the mark is still removed once, with a plain answer.
    if (gone === 'the mark') await send('DELETE', `/recycled-loads/${LOAD}`);
    else await env.DB.prepare('DELETE FROM purchase_deliveries WHERE id = ?').bind(LOAD).run();
    for (const id of ids) expect((await raw('GET', paper(id))).status).toBe(404);
    expect(await papers()).toEqual([]);
    await nightly();
    expect([await keys(), await rows('SELECT id FROM recycled_load_files')]).toEqual([[], []]);
  });
});

describe('the papers of a fire file (BC120, ADR 0233)', () => {
  const PREMISE = 'd1a7c1de-0f43-4b7e-9a51-1c0de0000901';
  const PART = 'd1a7c1de-0f43-4b7e-9a51-1c0de0000902';
  const pdf = { bytes: PDF, type: 'application/pdf' };
  const paper = (id: string): string => `/fire-parts/${PART}/files/${id}`;
  const papers = async (): Promise<unknown> =>
    (await json(await raw('GET', '/fire-part-files')))['files'];
  const facts = { premiseId: PREMISE, part: 'evacuation-plan', updatedOn: null };
  const keep = async (): Promise<void> => {
    await env.DB.prepare(
      `INSERT INTO own_premises (id, name, region, created_at, updated_at)
       VALUES (?1, 'Synthetic yard', 'flanders', ?2, ?2)`,
    )
      .bind(PREMISE, AT)
      .run();
    await send(
      'POST',
      '/fire-parts',
      { id: PART, ...facts, keptAt: 'Red folder', notForUs: null },
      201,
    );
  };
  const add = async (): Promise<string> => {
    const id = crypto.randomUUID();
    expect((await raw('PUT', paper(id), pdf)).status).toBe(201);
    return id;
  };

  it('need a part that is kept, are stored sealed, downloaded, and audited', async () => {
    expect((await raw('PUT', paper(crypto.randomUUID()), pdf)).status).toBe(404);
    await keep();
    const id = await add();
    expect(await papers()).toEqual([
      expect.objectContaining({ id, partId: PART, sizeBytes: PDF.length }),
    ]);
    const [key = ''] = await keys();
    expect(await (await env.FILES.get(key))?.text()).not.toContain('Alex');
    const read = await raw('GET', paper(id));
    expect(read.headers.get('content-disposition')).toMatch(/^attachment; filename="fire/);
    expect(await read.text()).toBe(TEXT);

    // Not for us any more: the paper stays to open or remove, and no other can be added.
    const away = { ...facts, keptAt: null, notForUs: 'Rented out', version: 1 };
    await send('PUT', `/fire-parts/${PART}`, away);
    expect((await raw('PUT', paper(crypto.randomUUID()), pdf)).status).toBe(404);
    expect((await raw('GET', paper(id))).status).toBe(200);
    await send('DELETE', paper(id));
    expect([await papers(), await keys()]).toEqual([[], []]);
    expect(
      await rows(
        "SELECT action, resource_id, metadata FROM audit_events WHERE action LIKE 'fire-part.file-%' ORDER BY action",
      ),
    ).toEqual(
      ['added', 'removed'].map((change) => ({
        action: `fire-part.file-${change}`,
        resource_id: PART,
        metadata: JSON.stringify({ fileId: id }),
      })),
    );
  });

  it('are for administrators only', async () => {
    await keep();
    const id = await add();
    for (const cookie of [supervisor, employee]) {
      expect((await raw('GET', '/fire-part-files', { cookie })).status).toBe(403);
      expect((await raw('GET', paper(id), { cookie })).status).toBe(403);
      expect((await raw('PUT', paper(crypto.randomUUID()), { ...pdf, cookie })).status).toBe(403);
      expect((await raw('DELETE', paper(id), { cookie })).status).toBe(403);
    }
  });

  it.each([`/fire-parts/${PART}`, `/own-premises/${PREMISE}`])(
    'close and go at night once %s is removed',
    async (gone) => {
      await keep();
      const ids = [await add(), await add()];
      await nightly();
      expect(await keys()).toHaveLength(2);
      await send('DELETE', gone);
      for (const id of ids) expect((await raw('GET', paper(id))).status).toBe(404);
      expect(await papers()).toEqual([]);
      await nightly();
      expect([await keys(), await rows('SELECT id FROM fire_part_files')]).toEqual([[], []]);
    },
  );
});
