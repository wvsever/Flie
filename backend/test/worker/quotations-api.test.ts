import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// B1, ADR 0067: itemised quotations. Administrators only; the server recomputes every amount,
// changes only drafts, freezes an accepted version as the budget and never mutates it again.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const ARCHIVED_PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a02';
const UNKNOWN = '00000000-0000-4000-8000-0000000000ff';

interface Line {
  id: string;
  revisionId: string;
  position: number;
  sourceLineId: string | null;
  kind: string;
  description: string;
  quantityThousandths: number;
  unit: string;
  unitPriceCents: number;
  unitCostCents: number | null;
  taxCodeId: string;
  taxLabel: string;
  taxRateBasisPoints: number;
  netCents: number;
  prevention: boolean;
}
interface Revision {
  id: string;
  number: number;
  state: string;
  version: number;
  title: string;
  basedOnId: string | null;
  totals: {
    netCents: number;
    taxCents: number;
    grossCents: number;
    costCents: number | null;
  } | null;
  safetyPlan: {
    requested: boolean;
    reference: string | null;
    parts: string | null;
    approach: string | null;
  };
  lines: Line[];
  computed: {
    netCents: number;
    taxCents: number;
    grossCents: number;
    costCents: number | null;
    marginCents: number | null;
  };
}
interface Detail {
  quotation: { id: string; projectId: string };
  budgetRevisionId: string | null;
  revisions: Revision[];
}

let admin = '';
let supervisor = '';
let employee = '';
let rate = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  rate = await taxCode('Company standard (synthetic)', 2100);
});

const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response.clone())).reason;

async function taxCode(label: string, rateBasisPoints: number): Promise<string> {
  const id = crypto.randomUUID();
  const response = await call('/api/v1/tax-codes', {
    method: 'POST',
    cookie: admin,
    body: { id, label, rateBasisPoints },
  });
  expect(response.status, await response.clone().text()).toBe(201);
  return id;
}

async function start(projectId = PROJECT, cookie = admin) {
  const id = crypto.randomUUID();
  const revisionId = crypto.randomUUID();
  const response = await call('/api/v1/quotations', {
    method: 'POST',
    cookie,
    body: { id, revisionId, projectId, title: 'Kitchen renovation (synthetic)' },
  });
  return { id, revisionId, response };
}

const detail = async (id: string, cookie = admin): Promise<Detail> => {
  const response = await call(`/api/v1/quotations/${id}`, { cookie });
  expect(response.status).toBe(200);
  return json<Detail>(response);
};

const lineBody = (patch: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  kind: 'labour',
  description: 'Tiler, per hour',
  quantityThousandths: 2333,
  unit: 'hour',
  unitPriceCents: 4500,
  unitCostCents: 3000,
  taxCodeId: rate,
  ...patch,
});

const save = (revisionId: string, version: number, lines: unknown[], cookie = admin) =>
  call(`/api/v1/quotation-revisions/${revisionId}`, {
    method: 'PUT',
    cookie,
    body: { version, lines },
  });

const move = (revisionId: string, version: number, state: string, cookie = admin) =>
  call(`/api/v1/quotation-revisions/${revisionId}/state`, {
    method: 'PUT',
    cookie,
    body: { version, state },
  });

/** A quotation with one saved draft of the given lines, sent and accepted. */
async function accepted(lines: unknown[]) {
  const { id, revisionId } = await start();
  expect((await save(revisionId, 1, lines)).status).toBe(200);
  expect((await move(revisionId, 2, 'in-review')).status).toBe(200);
  expect((await move(revisionId, 3, 'accepted')).status).toBe(200);
  return { id, revisionId };
}

describe('the accepted work on the site (ADR 0067 amendment)', () => {
  const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
  const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
  const work = (cookie?: string, site = HARBOUR): Promise<Response> =>
    call(`/api/v1/worksites/${site}/quoted-work`, cookie === undefined ? {} : { cookie });
  const choose = async (siteQuotedWork: boolean): Promise<void> => {
    const choices = await json(await call('/api/v1/company-choices', { cookie: admin }));
    const saved = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...choices, siteQuotedWork },
    });
    expect(saved.status, await saved.clone().text()).toBe(200);
  };

  it('shows the site’s supervisor what was accepted, without any amount, once chosen', async () => {
    const { id, revisionId } = await accepted([lineBody()]);
    expect(await json(await work(supervisor))).toEqual({ quotations: [] });
    await choose(true);
    const answer = await work(supervisor);
    expect(answer.status).toBe(200);
    const [first] = (await json<{ quotations: Record<string, unknown>[] }>(answer)).quotations;
    // Exactly these fields: a price, a cost, a tax or an id would be one more.
    expect(first).toEqual({
      title: 'Kitchen renovation (synthetic)',
      version: 1,
      acceptedAt: expect.any(String) as string,
      lines: [
        {
          kind: 'labour',
          description: 'Tiler, per hour',
          quantityThousandths: 2333,
          unit: 'hour',
          prevention: false,
        },
      ],
    });

    // An amendment counts only once the customer accepts it, and then replaces the first version.
    const second = crypto.randomUUID();
    const made = await call(`/api/v1/quotations/${id}/revisions`, {
      method: 'POST',
      cookie: admin,
      body: { id: second, basedOnId: revisionId },
    });
    expect(made.status, await made.clone().text()).toBe(201);
    const changed = await save(second, 1, [lineBody({ quantityThousandths: 5000 })]);
    expect(changed.status, await changed.clone().text()).toBe(200);
    const versions = async (): Promise<unknown[]> =>
      (
        await json<{ quotations: { version: number; lines: Line[] }[] }>(await work(admin))
      ).quotations.map(({ version, lines }) => [version, lines[0]?.quantityThousandths]);
    expect(await versions()).toEqual([[1, 2333]]);
    expect((await move(second, 2, 'in-review')).status).toBe(200);
    expect(await versions()).toEqual([[1, 2333]]);
    expect((await move(second, 3, 'accepted')).status).toBe(200);
    expect(await versions()).toEqual([[2, 5000]]);

    await choose(false);
    expect(await json(await work(admin))).toEqual({ quotations: [] });
  });

  it('answers nobody else, and leaves the quotation routes closed to a supervisor', async () => {
    const { id } = await accepted([lineBody()]);
    await choose(true);
    expect((await work()).status).toBe(401);
    expect((await work(employee)).status).toBe(403);
    expect((await work(supervisor, UNKNOWN)).status).toBe(404);
    await env.DB.prepare(
      "DELETE FROM assignments WHERE worksite_id = ? AND site_role = 'supervisor'",
    )
      .bind(YARD)
      .run();
    expect((await work(supervisor, YARD)).status).toBe(404);
    expect((await work(admin, YARD)).status).toBe(200);
    expect((await call(`/api/v1/quotations/${id}`, { cookie: supervisor })).status).toBe(403);
  });
});

describe('quotations', () => {
  it('saves a draft and recomputes each line and the totals on the server', async () => {
    const { id, revisionId, response } = await start();
    expect(response.status, await response.clone().text()).toBe(201);
    const machine = lineBody({
      kind: 'machine',
      description: 'Mini excavator',
      quantityThousandths: 6000,
      unitPriceCents: 6500,
      unitCostCents: 4000,
    });
    const material = lineBody({
      kind: 'material',
      description: 'Tile adhesive',
      quantityThousandths: 2500,
      unit: 'bag',
      unitPriceCents: 1999,
      unitCostCents: null,
      // The browser cannot set an amount or a tax snapshot; the server works them out.
      netCents: 1,
      taxLabel: 'zero',
      taxRateBasisPoints: 0,
    });
    const saved = await save(revisionId, 1, [lineBody(), machine, material]);
    expect(saved.status, await saved.clone().text()).toBe(200);
    const revision = await json<Revision>(saved);
    expect(revision.version).toBe(2);
    // 2.333 h × €45 = €104.985 → 10499; 6 h × €65 = 39000; 2.5 × €19.99 = 4997.5 → 4998.
    expect(revision.lines.map((line) => line.netCents)).toEqual([10499, 39000, 4998]);
    expect(revision.lines[2]).toMatchObject({
      taxLabel: 'Company standard (synthetic)',
      taxRateBasisPoints: 2100,
      unitCostCents: null,
      position: 3,
    });
    // Tax once on the code's sum: 54497 × 21% = 11444.37 → 11444.
    expect(revision.computed).toMatchObject({
      netCents: 54497,
      taxCents: 11444,
      grossCents: 65941,
      costCents: null,
      marginCents: null,
    });

    const read = await detail(id);
    expect(read.revisions).toHaveLength(1);
    expect(read.revisions[0]?.lines).toHaveLength(3);
    expect(read.budgetRevisionId).toBeNull();
  });

  it('saves a version of 200 long lines in one request', async () => {
    const { id, revisionId } = await start();
    const lines = Array.from({ length: 200 }, () => lineBody({ description: 'x'.repeat(200) }));
    expect((await save(revisionId, 1, lines)).status).toBe(200);
    expect((await detail(id)).revisions[0]?.lines).toHaveLength(200);
  });

  it('freezes the accepted version as the budget and stores its totals', async () => {
    const { id, revisionId } = await accepted([lineBody({ unitCostCents: 2000 })]);
    const read = await detail(id);
    expect(read.budgetRevisionId).toBe(revisionId);
    expect(read.revisions[0]).toMatchObject({
      state: 'accepted',
      version: 4,
      totals: { netCents: 10499, taxCents: 2205, grossCents: 12704, costCents: 4666 },
      computed: { marginCents: 10499 - 4666 },
    });
    // No more saves or moves on a frozen version.
    const again = await save(revisionId, 4, [lineBody()]);
    expect(again.status).toBe(409);
    expect(await reason(again)).toBe('not-a-draft');
    const reject = await move(revisionId, 4, 'rejected');
    expect(await reason(reject)).toBe('invalid-transition');
    const listing = await json<{ quotations: { id: string; budgetRevisionId: string | null }[] }>(
      await call('/api/v1/quotations', { cookie: admin }),
    );
    expect(listing.quotations).toEqual([
      expect.objectContaining({ id, projectId: PROJECT, budgetRevisionId: revisionId }),
    ]);
  });

  it('amends an accepted version into a new draft and leaves the accepted one as it was', async () => {
    const first = lineBody();
    const { id, revisionId } = await accepted([first]);
    const before = (await detail(id)).revisions[0];

    const amendmentId = crypto.randomUUID();
    const amended = await call(`/api/v1/quotations/${id}/revisions`, {
      method: 'POST',
      cookie: admin,
      body: { id: amendmentId, basedOnId: revisionId },
    });
    expect(amended.status, await amended.clone().text()).toBe(201);
    const draft = (await json<{ revision: Revision }>(amended)).revision;
    expect(draft).toMatchObject({ number: 2, state: 'draft', basedOnId: revisionId, version: 1 });
    const copied = draft.lines[0];
    expect(copied?.sourceLineId).toBe(first.id);
    expect(copied?.id).not.toBe(first.id);

    // Change the copied line and add one; the copy keeps its source.
    const saved = await save(amendmentId, 1, [
      { ...lineBody(), id: copied?.id, quantityThousandths: 4000 },
      lineBody({ description: 'Extra skirting (synthetic)' }),
    ]);
    expect(saved.status, await saved.clone().text()).toBe(200);
    const after = await detail(id);
    expect(after.revisions[0]).toEqual(before);
    expect(after.revisions[1]?.lines.map((line) => line.sourceLineId)).toEqual([first.id, null]);
    // The budget stays the accepted version until the amendment is accepted.
    expect(after.budgetRevisionId).toBe(revisionId);

    // A line id of the frozen version cannot be reused in the draft.
    const stolen = await save(amendmentId, 2, [{ ...lineBody(), id: first.id }]);
    expect(stolen.status).toBe(409);
    expect(await reason(stolen)).toBe('mutation-reused');
    expect((await detail(id)).revisions[0]).toEqual(before);

    expect((await move(amendmentId, 2, 'in-review')).status).toBe(200);
    expect((await move(amendmentId, 3, 'accepted')).status).toBe(200);
    const final = await detail(id);
    expect(final.budgetRevisionId).toBe(amendmentId);
    expect(final.revisions[0]).toEqual(before);
  });

  it('keeps the safety plan and the marked lines per version (BC59)', async () => {
    const { id, revisionId } = await start();
    const plan = {
      requested: true,
      reference: 'VGP-3',
      parts: null,
      approach: 'Edge protection first.\nThen the roof.',
    };
    const lines = [lineBody({ prevention: true }), lineBody(), lineBody({ prevention: true })];
    const put = (revision: string, version: number, body: Record<string, unknown>) =>
      call(`/api/v1/quotation-revisions/${revision}`, {
        method: 'PUT',
        cookie: admin,
        body: { version, lines, ...body },
      });
    const saved = await put(revisionId, 1, { safetyPlan: plan });
    expect(saved.status, await saved.clone().text()).toBe(200);
    expect(await json<Revision>(saved)).toMatchObject({ safetyPlan: plan });

    // A page that does not know the plan or the marks changes neither.
    const plain = lines.map((line) => ({ ...line, prevention: undefined }));
    const older = await json<Revision>(await put(revisionId, 2, { lines: plain }));
    expect(older.safetyPlan).toEqual(plan);
    expect(older.lines.map((line) => line.prevention)).toEqual([true, false, true]);

    const long = await put(revisionId, 3, { safetyPlan: { approach: 'x'.repeat(4001) } });
    expect(long.status).toBe(422);
    expect((await json<{ field: string }>(long)).field).toBe('safetyPlan.approach');

    // The list says a text is written, and does not carry it.
    const listed = await (await call('/api/v1/quotations', { cookie: admin })).text();
    expect(listed).toContain('"safetyPlanWritten":true');
    expect(listed).not.toContain('Edge protection');

    expect((await move(revisionId, 3, 'in-review')).status).toBe(200);
    expect((await move(revisionId, 4, 'accepted')).status).toBe(200);
    const before = (await detail(id)).revisions[0];
    const amendment = crypto.randomUUID();
    const amended = await call(`/api/v1/quotations/${id}/revisions`, {
      method: 'POST',
      cookie: admin,
      body: { id: amendment, basedOnId: revisionId },
    });
    const draft = (await json<{ revision: Revision }>(amended)).revision;
    expect(draft.safetyPlan).toEqual(plan);
    expect(draft.lines.map((line) => line.prevention)).toEqual([true, false, true]);
    const off = await put(amendment, 1, { lines: [], safetyPlan: { requested: false } });
    expect((await json<Revision>(off)).safetyPlan).toEqual({ ...plan, requested: false });
    expect((await detail(id)).revisions[0]).toEqual(before);
  });

  it('allows one open version at a time and amends from a rejected one', async () => {
    const { id, revisionId } = await start();
    const early = await call(`/api/v1/quotations/${id}/revisions`, {
      method: 'POST',
      cookie: admin,
      body: { id: crypto.randomUUID(), basedOnId: revisionId },
    });
    expect(early.status).toBe(409);
    expect(await reason(early)).toBe('version-open');
    // An empty draft cannot be sent.
    const empty = await move(revisionId, 1, 'in-review');
    expect(await reason(empty)).toBe('no-lines');
    expect((await save(revisionId, 1, [lineBody()])).status).toBe(200);
    expect((await move(revisionId, 2, 'in-review')).status).toBe(200);
    expect((await move(revisionId, 3, 'rejected')).status).toBe(200);
    const amended = await call(`/api/v1/quotations/${id}/revisions`, {
      method: 'POST',
      cookie: admin,
      body: { id: crypto.randomUUID(), basedOnId: revisionId },
    });
    expect(amended.status).toBe(201);
    expect((await detail(id)).budgetRevisionId).toBeNull();
  });

  it('refuses a stale version and answers a replayed move with the stored version', async () => {
    const { revisionId } = await start();
    expect((await save(revisionId, 1, [lineBody()])).status).toBe(200);
    const stale = await save(revisionId, 1, [lineBody(), lineBody()]);
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-version');

    const sent = await move(revisionId, 2, 'in-review');
    expect(sent.status).toBe(200);
    const replay = await move(revisionId, 2, 'in-review');
    expect(replay.status).toBe(200);
    expect(await json<{ replayed: boolean; version: number }>(replay)).toMatchObject({
      replayed: true,
      version: 3,
    });
    const otherMove = await move(revisionId, 2, 'accepted');
    expect(await reason(otherMove)).toBe('stale-version');
    const backwards = await move(revisionId, 3, 'draft');
    expect(backwards.status).toBe(422);
    // A stale save after sending changes nothing.
    const late = await save(revisionId, 2, []);
    expect(late.status).toBe(409);
    const lines = await env.DB.prepare(
      'SELECT count(*) AS n FROM quotation_lines WHERE revision_id = ?',
    )
      .bind(revisionId)
      .first<{ n: number }>();
    expect(lines?.n).toBe(1);
  });

  it('fills in the last day of the price when a version is sent, once the company chose a period', async () => {
    const followUp = async (id: string) =>
      json(await call(`/api/v1/quotation-revisions/${id}/follow-up`, { cookie: admin }));
    const draft = async () => {
      const { revisionId } = await start();
      expect((await save(revisionId, 1, [lineBody()])).status).toBe(200);
      return revisionId;
    };
    const without = await draft();
    expect((await move(without, 2, 'in-review')).status).toBe(200);
    expect(await followUp(without)).toMatchObject({ validUntil: null, version: 0 });

    const choices = await json(await call('/api/v1/company-choices', { cookie: admin }));
    const chosen = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...choices, quotationValidDays: 30 },
    });
    expect(chosen.status).toBe(200);
    const sent = await draft();
    const answer = await json<{ sentAt: string }>(await move(sent, 2, 'in-review'));
    const validUntil = addDays(localDateIn(new Date(answer.sentAt), 'Europe/Brussels'), 30);
    expect(await followUp(sent)).toMatchObject({ validUntil, askAgainOn: null, version: 1 });
    // The office can clear it, and neither a repeat nor the customer's answer brings it back.
    const cleared = await call(`/api/v1/quotation-revisions/${sent}/follow-up`, {
      method: 'PUT',
      cookie: admin,
      body: { validUntil: null, askAgainOn: null, lostReason: null, version: 1 },
    });
    expect(cleared.status).toBe(200);
    expect((await move(sent, 2, 'in-review')).status).toBe(200);
    expect((await move(sent, 3, 'accepted')).status).toBe(200);
    expect(await followUp(sent)).toMatchObject({ validUntil: null, version: 2 });

    // A day the office saved on the draft stays.
    const own = await draft();
    const saved = await call(`/api/v1/quotation-revisions/${own}/follow-up`, {
      method: 'PUT',
      cookie: admin,
      body: { validUntil: '2027-12-31', askAgainOn: null, lostReason: null, version: 0 },
    });
    expect(saved.status).toBe(200);
    expect((await move(own, 2, 'in-review')).status).toBe(200);
    expect(await followUp(own)).toMatchObject({ validUntil: '2027-12-31', version: 1 });
  });

  it('starts with the lines of another quotation, without what belongs to that customer', async () => {
    const copy = async (copyFromId: unknown) => {
      const [id, revisionId] = [crypto.randomUUID(), crypto.randomUUID()];
      const body = { id, revisionId, projectId: PROJECT, title: 'Next kitchen', copyFromId };
      const send = () => call('/api/v1/quotations', { method: 'POST', cookie: admin, body });
      return { id, response: await send(), again: send };
    };
    const { id: source, revisionId } = await accepted([
      lineBody({ prevention: true }),
      lineBody({ kind: 'material', description: 'Tiles', unitCostCents: null }),
    ]);
    const before = await detail(source);
    // A later draft is not what was agreed, so the accepted version is copied.
    const amended = await call(`/api/v1/quotations/${source}/revisions`, {
      method: 'POST',
      cookie: admin,
      body: { id: crypto.randomUUID(), basedOnId: revisionId },
    });
    expect(amended.status).toBe(201);

    const { id, response, again } = await copy(source);
    expect(response.status, await response.clone().text()).toBe(201);
    const [draft] = (await detail(id)).revisions;
    const [from] = before.revisions;
    expect(draft).toMatchObject({ number: 1, state: 'draft', title: 'Next kitchen' });
    expect(draft?.computed.netCents).toBe(from?.computed.netCents);
    expect(draft?.lines).toEqual(
      from?.lines.map((line) => ({
        ...line,
        id: expect.any(String) as string,
        revisionId: draft?.id,
        sourceLineId: null,
        prevention: false,
        premium: null,
      })),
    );
    const ids = new Set([...(draft?.lines ?? []), ...(from?.lines ?? [])].map((line) => line.id));
    expect(ids.size).toBe(4);
    expect((await detail(source)).revisions[0]).toEqual(from);

    // Sending it again adds nothing.
    expect((await again()).status).toBe(200);
    expect((await detail(id)).revisions[0]?.lines).toHaveLength(2);
    expect((await copy(UNKNOWN)).response.status).toBe(422);
    expect((await copy('x')).response.status).toBe(422);
  });

  it('replays a creation by its ids and refuses an id reused for something else', async () => {
    const { id, revisionId, response } = await start();
    expect(response.status).toBe(201);
    const again = await call('/api/v1/quotations', {
      method: 'POST',
      cookie: admin,
      body: { id, revisionId, projectId: PROJECT, title: 'Kitchen renovation (synthetic)' },
    });
    expect(again.status).toBe(200);
    expect(await json<{ replayed: boolean }>(again)).toMatchObject({ replayed: true });
    const reused = await call('/api/v1/quotations', {
      method: 'POST',
      cookie: admin,
      body: { id, revisionId: crypto.randomUUID(), projectId: PROJECT, title: 'Other' },
    });
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');

    const amendmentId = crypto.randomUUID();
    expect((await save(revisionId, 1, [lineBody()])).status).toBe(200);
    expect((await move(revisionId, 2, 'in-review')).status).toBe(200);
    expect((await move(revisionId, 3, 'accepted')).status).toBe(200);
    const body = { id: amendmentId, basedOnId: revisionId };
    const first = await call(`/api/v1/quotations/${id}/revisions`, {
      method: 'POST',
      cookie: admin,
      body,
    });
    const second = await call(`/api/v1/quotations/${id}/revisions`, {
      method: 'POST',
      cookie: admin,
      body,
    });
    expect([first.status, second.status]).toEqual([201, 200]);
    expect((await detail(id)).revisions).toHaveLength(2);

    const codeId = crypto.randomUUID();
    const code = { id: codeId, label: 'Reduced (synthetic)', rateBasisPoints: 600 };
    const codeFirst = await call('/api/v1/tax-codes', {
      method: 'POST',
      cookie: admin,
      body: code,
    });
    const codeAgain = await call('/api/v1/tax-codes', {
      method: 'POST',
      cookie: admin,
      body: code,
    });
    const codeReused = await call('/api/v1/tax-codes', {
      method: 'POST',
      cookie: admin,
      body: { ...code, rateBasisPoints: 1200 },
    });
    expect([codeFirst.status, codeAgain.status, codeReused.status]).toEqual([201, 200, 409]);
  });

  it('keeps a tax code rate fixed, and an archived code off new lines', async () => {
    const codes = await json<{ taxCodes: { id: string; version: number }[] }>(
      await call('/api/v1/tax-codes', { cookie: admin }),
    );
    const code = codes.taxCodes.find((each) => each.id === rate);
    const change = await call(`/api/v1/tax-codes/${rate}`, {
      method: 'PATCH',
      cookie: admin,
      body: { version: code?.version, rateBasisPoints: 600, active: true },
    });
    expect(change.status).toBe(422);
    const { revisionId } = await start();
    expect((await save(revisionId, 1, [lineBody()])).status).toBe(200);
    const archive = await call(`/api/v1/tax-codes/${rate}`, {
      method: 'PATCH',
      cookie: admin,
      body: { version: code?.version, active: false },
    });
    expect(archive.status).toBe(200);
    const kept = await json<Revision>(await save(revisionId, 2, (await linesOf(revisionId)) ?? []));
    expect(kept.lines).toHaveLength(1);
    const fresh = await save(revisionId, 3, [lineBody()]);
    expect(fresh.status).toBe(422);
  });

  it('checks the project and the lines', async () => {
    expect((await start(UNKNOWN)).response.status).toBe(404);
    const archived = (await start(ARCHIVED_PROJECT)).response;
    expect(archived.status).toBe(409);
    expect(await reason(archived)).toBe('project-archived');
    const { revisionId } = await start();
    const bad = await save(revisionId, 1, [lineBody({ unit: 'furlong' })]);
    expect(bad.status).toBe(422);
    expect((await json<{ field: string }>(bad)).field).toBe('lines[0].unit');
    const unknownCode = await save(revisionId, 1, [lineBody({ taxCodeId: UNKNOWN })]);
    expect(unknownCode.status).toBe(422);
    expect((await call(`/api/v1/quotations/${UNKNOWN}`, { cookie: admin })).status).toBe(404);
    expect((await move(UNKNOWN, 1, 'in-review')).status).toBe(404);
  });

  it('refuses supervisors and workers everything, cost rates and margins included', async () => {
    const { id, revisionId } = await accepted([lineBody()]);
    for (const cookie of [supervisor, employee]) {
      const reads = [
        await call('/api/v1/quotations', { cookie }),
        await call(`/api/v1/quotations/${id}`, { cookie }),
        await call('/api/v1/tax-codes', { cookie }),
      ];
      for (const response of reads) {
        expect(response.status).toBe(403);
        const text = await response.text();
        expect(text).not.toContain('unitCostCents');
        expect(text).not.toContain('marginCents');
        expect(text).not.toContain('Tiler');
      }
      expect((await start(PROJECT, cookie)).response.status).toBe(403);
      expect((await save(revisionId, 4, [lineBody()], cookie)).status).toBe(403);
      expect((await move(revisionId, 4, 'rejected', cookie)).status).toBe(403);
      const amend = await call(`/api/v1/quotations/${id}/revisions`, {
        method: 'POST',
        cookie,
        body: { id: crypto.randomUUID(), basedOnId: revisionId },
      });
      expect(amend.status).toBe(403);
      const code = await call('/api/v1/tax-codes', {
        method: 'POST',
        cookie,
        body: { id: crypto.randomUUID(), label: 'x', rateBasisPoints: 0 },
      });
      expect(code.status).toBe(403);
    }
    expect((await call('/api/v1/quotations')).status).toBe(401);
  });

  it('audits each change without amounts, rates or line text', async () => {
    await accepted([lineBody()]);
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type LIKE 'quotation%' OR resource_type = 'tax-code' ORDER BY occurred_at, action",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((row) => row.action).sort()).toEqual(
      [
        'tax-code.added',
        'quotation.added',
        'quotation-revision.saved',
        'quotation-revision.sent',
        'quotation-revision.accepted',
      ].sort(),
    );
    const text = JSON.stringify(audit.results);
    for (const value of ['Tiler', '4500', '2100', '10499', 'synthetic'])
      expect(text).not.toContain(value);
  });
});

async function linesOf(revisionId: string): Promise<unknown[] | undefined> {
  const rows = await env.DB.prepare(
    'SELECT id, kind, description, quantity_thousandths, unit, unit_price_cents, unit_cost_cents, tax_code_id FROM quotation_lines WHERE revision_id = ? ORDER BY position',
  )
    .bind(revisionId)
    .all();
  return rows.results.map((row) => ({
    id: row['id'],
    kind: row['kind'],
    description: row['description'],
    quantityThousandths: row['quantity_thousandths'],
    unit: row['unit'],
    unitPriceCents: row['unit_price_cents'],
    unitCostCents: row['unit_cost_cents'],
    taxCodeId: row['tax_code_id'],
  }));
}
