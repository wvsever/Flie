import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC25, ADR 0082: a project's public works contract and its claims, for administrators. The server
// keeps the facts only; deadlines are the browser's.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const PATH = `/api/v1/projects/${PROJECT}/public-contract`;

const terms = (over: Record<string, unknown> = {}) => ({
  version: 0,
  authority: ' Town of  Example (synthetic) ',
  reference: 'SYNTH-2026-01',
  guaranteeBasisPoints: 500,
  warrantyMonths: 12,
  processingDays: 30,
  estimatedValueCents: 25_000_000,
  orderedOn: '2026-01-15',
  completedOn: null,
  provisionalOn: null,
  finalOn: null,
  category: null,
  concludedOn: '2026-02-02',
  guaranteePostedOn: null,
  verificationDays: null,
  buyer: 'authority',
  ownShareBasisPoints: null,
  ...over,
});
const facts = (over: Record<string, unknown> = {}) => ({
  projectId: PROJECT,
  version: 0,
  label: '1',
  amountCents: 5_000_000,
  receivedOn: '2026-03-02',
  recordOn: null,
  invoiceOn: null,
  suspendedDays: 0,
  paidOn: null,
  slowNoticeOn: null,
  ...over,
});

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const put = (path: string, body: unknown, cookie = admin) =>
  call(path, { method: 'PUT', cookie, body });
const claimPath = (id: string): string => `/api/v1/public-claims/${id}`;
const read = async () =>
  json<{ contract: Record<string, unknown> | null; claims: Record<string, unknown>[] }>(
    await call(PATH, { cookie: admin }),
  );
const refusal = async (response: Response): Promise<unknown[]> => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field ?? null, reason];
};

describe('public contracts', () => {
  it('marks a project, changes its terms against the version read and undoes the marking', async () => {
    expect(await read()).toEqual({ contract: null, claims: [] });
    expect((await put(PATH, terms())).status).toBe(200);
    expect((await read()).contract).toEqual({
      ...terms({ version: 1, authority: 'Town of Example (synthetic)' }),
      projectId: PROJECT,
    });
    expect(await refusal(await put(PATH, terms()))).toEqual([409, null, 'stale-version']);
    expect(await refusal(await put(PATH, terms({ version: 7 })))).toEqual([
      409,
      null,
      'stale-version',
    ]);
    expect((await put(PATH, terms({ version: 1, provisionalOn: '2026-09-01' }))).status).toBe(200);
    expect((await read()).contract).toMatchObject({ version: 2, provisionalOn: '2026-09-01' });
    expect((await call(PATH, { method: 'DELETE', cookie: admin })).status).toBe(200);
    expect((await call(PATH, { method: 'DELETE', cookie: admin })).status).toBe(404);
    expect((await read()).contract).toBeNull();
    // A change to a contract that is gone does not bring it back.
    expect((await put(PATH, terms({ version: 2 }))).status).toBe(409);
    expect((await read()).contract).toBeNull();
  });

  it('records a claim once, changes it, and keeps the contract while it has claims', async () => {
    const id = crypto.randomUUID();
    expect(await refusal(await put(claimPath(id), facts()))).toEqual([
      409,
      null,
      'no-public-contract',
    ]);
    await put(PATH, terms());
    expect((await put(claimPath(id), facts())).status).toBe(200);
    expect((await put(claimPath(id), facts())).status).toBe(200);
    expect(await refusal(await put(claimPath(id), facts({ label: '2' })))).toEqual([
      409,
      null,
      'stale-version',
    ]);
    const changed = facts({ version: 1, recordOn: '2026-03-20', invoiceOn: '2026-03-27' });
    expect((await put(claimPath(id), changed)).status).toBe(200);
    expect((await read()).claims).toEqual([{ ...changed, id, version: 2 }]);
    expect(await refusal(await call(PATH, { method: 'DELETE', cookie: admin }))).toEqual([
      409,
      null,
      'has-claims',
    ]);
    expect((await call(claimPath(id), { method: 'DELETE', cookie: admin })).status).toBe(200);
    expect((await call(claimPath(id), { method: 'DELETE', cookie: admin })).status).toBe(404);
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE action LIKE 'project.public-%' ORDER BY rowid",
    ).all<{ action: string; metadata: string }>();
    // One event per change that was made; none for a repeat or a refusal, and no content.
    expect(
      audit.results.map(({ action, metadata }) => [action, JSON.parse(metadata) as unknown]),
    ).toEqual([
      ['project.public-contract-saved', { version: 1 }],
      ['project.public-claim-saved', { claimId: id, version: 1 }],
      ['project.public-claim-saved', { claimId: id, version: 2 }],
      ['project.public-claim-removed', { claimId: id }],
    ]);
  });

  it('keeps a claim’s detailed statement, its amount and the version read', async () => {
    await put(PATH, terms());
    const [id, key] = [crypto.randomUUID(), crypto.randomUUID()];
    await put(claimPath(id), facts());
    const item = {
      kind: 'item',
      itemKey: key,
      description: 'Zinc gutter',
      unit: 'metre',
      unitPriceCents: 4_250,
      listedThousandths: 120_000,
      quantityThousandths: 60_500,
      revisionFactor: null,
      revisionBaseCents: null,
      acceptedCents: null as number | null,
    };
    const extra = {
      ...item,
      kind: 'order',
      itemKey: null,
      listedThousandths: null,
      description: 'Order 3: extra downpipe',
      quantityThousandths: -1_000,
    };
    const revision = {
      ...extra,
      kind: 'revision',
      description: 'Price revision',
      unit: 'lump-sum',
      revisionFactor: 98_765,
      revisionBaseCents: 252_875,
    };
    const save = (over: Record<string, unknown> = {}, cookie = admin) =>
      put(
        `${claimPath(id)}/statement`,
        { version: 1, amountCents: 252_875, lines: [item, extra], ...over },
        cookie,
      );
    const statements = async () =>
      (
        await json<{ statements: unknown[] }>(
          await call(`/api/v1/projects/${PROJECT}/claim-statements`, { cookie: admin }),
        )
      ).statements;
    expect(await statements()).toEqual([]);
    expect((await save()).status).toBe(200);
    expect((await save()).status).toBe(200); // the same save again
    expect(await statements()).toEqual([{ claimId: id, lines: [item, extra] }]);
    expect((await read()).claims).toMatchObject([{ amountCents: 252_875, version: 2 }]);
    // Another content against the version already used changes nothing.
    expect(await refusal(await save({ lines: [item] }))).toEqual([409, null, 'stale-version']);
    expect(await statements()).toEqual([{ claimId: id, lines: [item, extra] }]);

    for (const [lines, field, reason] of [
      [[item, item], 'itemKey', 'twice'],
      [[{ ...item, itemKey: null }], 'itemKey', 'uuid'],
      [[{ ...extra, itemKey: key }], 'itemKey', 'not-an-item'],
      [[{ ...item, quantityThousandths: 0 }], 'quantityThousandths', 'range'],
      [[{ ...item, unit: 'furlong' }], 'unit', 'unknown'],
      [[{ ...item, kind: 'gift' }], 'kind', 'unknown'],
      [[{ ...revision, revisionFactor: null }], 'revisionFactor', 'range'],
      [[{ ...revision, revisionBaseCents: 0 }], 'revisionBaseCents', 'range'],
      [[{ ...item, revisionFactor: 100_000 }], 'revisionFactor', 'not-a-revision'],
      [[revision, revision], 'kind', 'twice'],
      [[{ ...item, acceptedCents: 0.5 }], 'acceptedCents', 'range'],
      [Array.from({ length: 301 }, () => extra), 'lines', 'too-many'],
      [null, 'lines', 'required'],
    ] as const)
      expect(await refusal(await save({ version: 2, lines }))).toEqual([422, field, reason]);

    const supervisor = await signIn(DEMO.supervisor);
    expect((await save({ version: 2 }, supervisor)).status).toBe(403);
    expect(
      (await call(`/api/v1/projects/${PROJECT}/claim-statements`, { cookie: supervisor })).status,
    ).toBe(403);
    const missing = `${claimPath(crypto.randomUUID())}/statement`;
    expect((await put(missing, { version: 1, amountCents: 1, lines: [] })).status).toBe(404);

    // What the authority accepted instead, also nothing at all; the claim keeps its amount.
    const corrected = [
      { ...item, acceptedCents: 200_000 },
      { ...extra, acceptedCents: 0 },
    ];
    expect((await save({ version: 2, lines: corrected })).status).toBe(200);
    expect(await statements()).toEqual([{ claimId: id, lines: corrected }]);
    expect((await read()).claims).toMatchObject([{ amountCents: 252_875, version: 3 }]);

    // The statement goes with its claim, and an empty one removes it.
    expect((await save({ version: 3, lines: [] })).status).toBe(200);
    expect(await statements()).toEqual([]);
    expect((await save({ version: 4, lines: [item, revision] })).status).toBe(200);
    expect(await statements()).toEqual([{ claimId: id, lines: [item, revision] }]);
    expect((await call(claimPath(id), { method: 'DELETE', cookie: admin })).status).toBe(200);
    const left = await env.DB.prepare('SELECT COUNT(*) AS n FROM public_claim_lines').first();
    expect(left).toEqual({ n: 0 });
  });

  it('refuses values that are not facts of a contract or a claim', async () => {
    for (const [over, field, reason] of [
      [{ authority: ' ' }, 'authority', 'required'],
      [{ guaranteeBasisPoints: 10_001 }, 'guaranteeBasisPoints', 'range'],
      [{ warrantyMonths: 1.5 }, 'warrantyMonths', 'range'],
      [{ processingDays: 45 }, 'processingDays', 'unknown'],
      [{ orderedOn: '2026-02-30' }, 'orderedOn', 'date'],
      [{ concludedOn: '2026-02-30' }, 'concludedOn', 'date'],
      [{ guaranteePostedOn: 'soon' }, 'guaranteePostedOn', 'date'],
      [{ buyer: 'someone' }, 'buyer', 'unknown'],
      [{ ownShareBasisPoints: 0 }, 'ownShareBasisPoints', 'range'],
      [{ ownShareBasisPoints: 10_001 }, 'ownShareBasisPoints', 'range'],
      [{ verificationDays: 30 }, 'verificationDays', 'needs-60'],
      [{ processingDays: 60, verificationDays: 31 }, 'verificationDays', 'range'],
      [{ provisionalOn: '2026-09-02', finalOn: '2026-09-01' }, 'finalOn', 'order'],
      [{ version: undefined }, 'version', 'required'],
    ] as const)
      expect(await refusal(await put(PATH, terms(over)))).toEqual([422, field, reason]);
    await put(PATH, terms());
    for (const [over, field, reason] of [
      [{ label: '' }, 'label', 'required'],
      [{ amountCents: 0 }, 'amountCents', 'range'],
      [{ receivedOn: null }, 'receivedOn', 'required'],
      [{ paidOn: '2026-03-01' }, 'paidOn', 'order'],
      [{ suspendedDays: -1 }, 'suspendedDays', 'range'],
    ] as const)
      expect(await refusal(await put(claimPath(crypto.randomUUID()), facts(over)))).toEqual([
        422,
        field,
        reason,
      ]);
  });

  it('keeps the own share in a temporary partnership for the limit on works at the same time', async () => {
    const shares = async (): Promise<unknown> =>
      (
        await json<{ shares: unknown }>(
          await call(`/api/v1/projects/${PROJECT}/recognitions`, { cookie: admin }),
        )
      ).shares;
    await put(PATH, terms());
    expect(await shares()).toEqual([]);
    await put(PATH, terms({ version: 1, ownShareBasisPoints: 4_000 }));
    expect((await read()).contract).toMatchObject({ ownShareBasisPoints: 4_000 });
    expect(await shares()).toEqual([{ projectId: PROJECT, basisPoints: 4_000 }]);
    const cookie = await signIn(DEMO.supervisor);
    expect((await call(`/api/v1/projects/${PROJECT}/recognitions`, { cookie })).status).toBe(403);
    await put(PATH, terms({ version: 2 }));
    expect(await shares()).toEqual([]);
  });

  it('is for administrators only, on a project that exists', async () => {
    await put(PATH, terms());
    const id = crypto.randomUUID();
    await put(claimPath(id), facts());
    for (const who of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(who);
      expect((await call(PATH, { cookie })).status).toBe(403);
      expect((await put(PATH, terms({ version: 1 }), cookie)).status).toBe(403);
      expect((await call(PATH, { method: 'DELETE', cookie })).status).toBe(403);
      expect((await put(claimPath(id), facts({ version: 1 }), cookie)).status).toBe(403);
      expect((await call(claimPath(id), { method: 'DELETE', cookie })).status).toBe(403);
    }
    expect((await call(PATH)).status).toBe(401);
    const unknown = crypto.randomUUID();
    expect(
      (await call(`/api/v1/projects/${unknown}/public-contract`, { cookie: admin })).status,
    ).toBe(404);
    expect((await put(claimPath(id), facts({ projectId: unknown }))).status).toBe(404);
  });

  it('gives a site’s supervisor the days, without amounts, and nobody else', async () => {
    const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
    const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
    await env.DB.prepare('UPDATE worksites SET project_id = ? WHERE id = ?')
      .bind(PROJECT, SITE)
      .run();
    const [supervisor, worker] = await Promise.all([
      signIn(DEMO.supervisor),
      signIn(DEMO.employee),
    ]);
    const site = (id: string, cookie: string) =>
      call(`/api/v1/worksites/${id}/public-contract`, { cookie });
    expect(await json(await site(SITE, supervisor))).toEqual({
      contract: null,
      claims: [],
      term: null,
      privateTerm: null,
      subcontractors: [],
      recordsEvents: false,
    });
    await put(PATH, terms());
    await put(claimPath(crypto.randomUUID()), facts());
    for (const cookie of [supervisor, admin])
      expect(await json(await site(SITE, cookie))).toEqual({
        contract: {
          authority: 'Town of Example (synthetic)',
          category: null,
          processingDays: 30,
          warrantyMonths: 12,
          completedOn: null,
          provisionalOn: null,
          finalOn: null,
          verificationDays: null,
          buyer: 'authority',
          decree: 'yes',
        },
        term: null,
        privateTerm: null,
        subcontractors: [],
        recordsEvents: false,
        claims: [
          {
            label: '1',
            receivedOn: '2026-03-02',
            recordOn: null,
            invoiceOn: null,
            suspendedDays: 0,
            paidOn: null,
            slowNoticeOn: null,
          },
        ],
      });
    // The estimate stays with the office; the site learns only that the decree does not apply.
    const small = { version: 1, estimatedValueCents: 2_999_999, processingDays: 60 };
    expect((await put(PATH, terms({ ...small, verificationDays: 30 }))).status).toBe(200);
    const shown = await (await site(SITE, supervisor)).text();
    expect(JSON.parse(shown)).toMatchObject({ contract: { decree: 'no', verificationDays: 30 } });
    expect(shown).not.toMatch(/estimated|2999999|concluded|guarantee/);
    await put(PATH, terms({ version: 2, estimatedValueCents: null }));
    expect(await json(await site(SITE, supervisor))).toMatchObject({
      contract: { decree: 'unknown' },
    });
    await put(PATH, terms({ version: 3, buyer: 'exempt' }));
    expect(await json(await site(SITE, supervisor))).toMatchObject({
      contract: { decree: 'no', buyer: 'exempt' },
    });
    // Without the fact, as an older page sends it, the kind of buyer is not known.
    await put(PATH, terms({ version: 4, buyer: undefined }));
    expect(await json(await call(PATH, { cookie: admin }))).toMatchObject({
      contract: { buyer: 'unknown', version: 5 },
    });
    expect((await site(YARD, supervisor)).status).toBe(404);
    expect((await site(SITE, worker)).status).toBe(403);
    expect((await call(`/api/v1/worksites/${SITE}/public-contract`)).status).toBe(401);
  });
});
