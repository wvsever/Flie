import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// E1, ADR 0027: customer signatures, bound to the version and summary the customer was shown.

const SITE = {
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
  depot: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03',
};
const WORKER = {
  sam: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01',
  robin: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02',
  kim: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03',
};
/** A second employee with a login, on the yard only. */
const LEE = {
  user: 'b1c2d3e4-0000-4000-8000-0000000000a1',
  worker: 'b1c2d3e4-0000-4000-8000-0000000000b1',
};

interface Order {
  id: string;
  state: string;
  version: number;
  assigneeWorkerId: string | null;
  assigneeName: string | null;
  worksiteLabel: string;
  completionNote: string | null;
  title: string;
  plannedOn: string;
}
interface Outcome {
  workOrder: Order;
  replayed: boolean;
}

const today = (): string => localDateIn(new Date(), 'Europe/Brussels');

async function addLee(): Promise<void> {
  const at = '2026-01-05T08:00:00Z';
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO users (id, display_name, role, status, created_at, updated_at) VALUES (?, 'Lee Yard (demo)', 'employee', 'active', ?, ?)",
    ).bind(LEE.user, at, at),
    env.DB.prepare(
      "INSERT INTO workers (id, display_name, user_id, created_at, updated_at) VALUES (?, 'Lee Yard (demo)', ?, ?, ?)",
    ).bind(LEE.worker, LEE.user, at, at),
    env.DB.prepare(
      "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01', '2026-01-05', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), LEE.worker, at, at),
    env.DB.prepare(
      "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, 'crew', '2026-01-05', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), LEE.worker, SITE.yard, at, at),
  ]);
}

let admin = '';
let sam = '';
let robin = '';
let lee = '';

beforeEach(async () => {
  await resetDatabase();
  await addLee();
  [admin, sam, robin, lee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
    signIn(LEE.user),
  ]);
});

async function create(
  site = SITE.harbour,
  fields: Record<string, unknown> = {},
  cookie = admin,
): Promise<Response> {
  return call(`/api/v1/worksites/${site}/work-orders`, {
    method: 'POST',
    cookie,
    body: {
      id: crypto.randomUUID(),
      title: 'Replace gutter (demo)',
      plannedOn: today(),
      ...fields,
    },
  });
}

async function act(
  order: Pick<Order, 'id' | 'version'>,
  action: string,
  cookie: string,
  extra: Record<string, unknown> = {},
): Promise<Response> {
  return call(`/api/v1/work-orders/${order.id}/actions`, {
    method: 'POST',
    cookie,
    body: { mutationId: crypto.randomUUID(), action, version: order.version, ...extra },
  });
}

async function expectOk(response: Response, status = 200): Promise<Order> {
  expect(response.status, await response.clone().text()).toBe(status);
  return (await json<Outcome>(response)).workOrder;
}

async function reason(response: Response): Promise<string | undefined> {
  return (await json<{ reason?: string }>(response)).reason;
}

interface Signature {
  id: string;
  orderVersion: number;
  signerName: string;
  strokes: string;
  digest: string;
  capturedByName: string;
  current: boolean;
}

async function sha256(text: string): Promise<string> {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** The digest of what the customer is shown, computed as the phone does. */
async function shown(
  order: Order & { description?: string },
  materials: [string, string, number][] = [],
): Promise<string> {
  const totals = new Map<string, { item: string; unit: string; quantityThousandths: number }>();
  for (const [item, unit, q] of materials) {
    const key = `${item.toLowerCase()}\u0000${unit}`;
    const t = totals.get(key);
    totals.set(key, {
      item: item.toLowerCase(),
      unit,
      quantityThousandths: (t?.quantityThousandths ?? 0) + q,
    });
  }
  const list = [...totals.values()]
    .filter((t) => t.quantityThousandths !== 0)
    .sort((a, b) => (a.item < b.item ? -1 : a.item > b.item ? 1 : a.unit < b.unit ? -1 : 1));
  const text = JSON.stringify({
    title: order.title,
    description: order.description ?? '',
    completionNote: order.completionNote,
    materials: list,
  });
  return sha256(text);
}

async function sign(
  order: Order,
  cookie: string,
  fields: Record<string, unknown> = {},
  id: string = crypto.randomUUID(),
): Promise<Response> {
  return call(`/api/v1/work-orders/${order.id}/signatures`, {
    method: 'POST',
    cookie,
    body: {
      id,
      version: order.version,
      signerName: 'Ann Peeters (demo customer)',
      strokes: '100,200 150,220 200,180;300,100 320,300',
      shownDigest: await shown(order),
      ...fields,
    },
  });
}

async function signatures(order: Pick<Order, 'id'>, cookie: string): Promise<Signature[]> {
  const response = await call(`/api/v1/work-orders/${order.id}/signatures`, { cookie });
  expect(response.status).toBe(200);
  return (await json<{ signatures: Signature[] }>(response)).signatures;
}

/** An order at the harbour, assigned to Robin, started and completed with a note. */
async function completed(): Promise<Order> {
  const created = await expectOk(await create(), 201);
  const assigned = await expectOk(await act(created, 'assign', admin, { workerId: WORKER.robin }));
  const started = await expectOk(await act(assigned, 'start', robin));
  return expectOk(await act(started, 'complete', robin, { note: 'Fitted and tested' }));
}

describe('customer signatures', () => {
  it('stores a signature for the completed version the customer saw, once, and replays it', async () => {
    const order = await completed();
    const id = crypto.randomUUID();
    const first = await sign(order, robin, {}, id);
    expect(first.status, await first.clone().text()).toBe(201);
    const stored = (await json<{ signature: Signature }>(first)).signature;
    expect(stored).toMatchObject({
      orderVersion: order.version,
      signerName: 'Ann Peeters (demo customer)',
      capturedByName: 'Robin Worker (demo)',
      current: true,
    });
    expect(stored.digest).toMatch(/^[0-9a-f]{64}$/);
    expect((await sign(order, robin, {}, id)).status).toBe(200);
    const reused = await sign(order, robin, { signerName: 'Someone else' }, id);
    expect(await reason(reused)).toBe('mutation-reused');
    // One signature per version; the supervisor sees it, and acceptance leaves it current.
    expect(await reason(await sign(order, sam))).toBe('already-signed');
    const accepted = await expectOk(await act(order, 'accept', sam));
    expect(accepted.version).toBe(order.version + 1);
    expect((await signatures(order, sam))[0]?.current).toBe(true);
    const snapshot = await env.DB.prepare('SELECT snapshot FROM work_order_signatures WHERE id = ?')
      .bind(id)
      .first<{ snapshot: string }>();
    expect(JSON.parse(snapshot?.snapshot ?? '{}')).toMatchObject({
      version: order.version,
      summary: { title: order.title, completionNote: 'Fitted and tested' },
    });
  });

  it('refuses what the customer did not see: another version, another summary, an open order', async () => {
    const order = await completed();
    expect(await reason(await sign(order, robin, { version: order.version - 1 }))).toBe(
      'stale-version',
    );
    // Material booked after the screen was shown changes the summary.
    expect(
      (
        await call(`/api/v1/work-orders/${order.id}/materials`, {
          method: 'POST',
          cookie: robin,
          body: {
            id: crypto.randomUUID(),
            item: 'Sealant (demo)',
            quantityThousandths: 1000,
            unit: 'pack',
          },
        })
      ).status,
    ).toBe(201);
    expect(await reason(await sign(order, robin))).toBe('changed-since-shown');
    const withMaterial = await sign(order, robin, {
      shownDigest: await shown(order, [['Sealant (demo)', 'pack', 1000]]),
    });
    expect(withMaterial.status).toBe(201);
    const open = await expectOk(await create(), 201);
    expect(await reason(await sign(open, admin))).toBe('not-signable');
  });

  it('needs a new signature once the order is sent back and completed again', async () => {
    const order = await completed();
    expect((await sign(order, robin)).status).toBe(201);
    const returned = await expectOk(await act(order, 'return', sam, { note: 'Missing a bracket' }));
    const again = await expectOk(await act(returned, 'complete', robin, { note: 'Bracket added' }));
    const [old] = await signatures(order, robin);
    expect(old?.current).toBe(false);
    expect((await sign(again, robin)).status).toBe(201);
    const both = await signatures(order, robin);
    expect(both.map((s) => s.current)).toEqual([false, true]);
  });

  it("hides another person's and another site's order, and checks the input", async () => {
    const order = await completed();
    expect((await sign(order, lee)).status).toBe(404);
    expect((await call(`/api/v1/work-orders/${order.id}/signatures`, { cookie: lee })).status).toBe(
      404,
    );
    expect((await call(`/api/v1/work-orders/${order.id}/signatures`)).status).toBe(401);
    for (const fields of [
      { signerName: ' ' },
      { strokes: '2000,10' },
      { shownDigest: 'abc' },
      { version: 0 },
      { id: 'not-a-uuid' },
    ])
      expect((await sign(order, robin, fields)).status, JSON.stringify(fields)).toBe(422);
    // A name alone is enough: the drawing is optional.
    expect((await sign(order, robin, { strokes: '' })).status).toBe(201);
  });

  describe('the customer copy by e-mail (ADR 0028)', () => {
    const MAIL = {
      MAIL_PROVIDER: 'mock',
      MAIL_FROM: 'Synthetic <copies@example.invalid>',
    } as const;

    async function emailCopy(
      order: Order,
      signatureId: string,
      env: Record<string, string> = MAIL,
      id: string = crypto.randomUUID(),
      cookie = robin,
    ): Promise<Response> {
      return call(`/api/v1/work-orders/${order.id}/signatures/${signatureId}/emails`, {
        method: 'POST',
        cookie,
        env,
        body: { id, language: 'nl' },
      });
    }

    it('keeps the address, suggests it at the same site, and e-mails the copy once', async () => {
      const order = await completed();
      const signed = await sign(order, robin, { signerEmail: ' Ann.Peeters@Example.Invalid ' });
      const { signature } = await json<{ signature: Signature & { signerEmail: string } }>(signed);
      expect(signature.signerEmail).toBe('ann.peeters@example.invalid');

      // Another order at the same site suggests the address; no provider means no server mail.
      const next = await completed();
      const list = await json<{ suggestedEmail: string | null; serverMail: boolean }>(
        await call(`/api/v1/work-orders/${next.id}/signatures`, { cookie: robin }),
      );
      expect(list).toMatchObject({
        suggestedEmail: 'ann.peeters@example.invalid',
        serverMail: false,
      });
      expect(await reason(await emailCopy(order, signature.id, {}))).toBe('mail-not-configured');

      const id = crypto.randomUUID();
      const sent = await emailCopy(order, signature.id, MAIL, id);
      expect(sent.status, await sent.clone().text()).toBe(201);
      expect(
        (await json<{ email: { state: string; recipient: string } }>(sent)).email,
      ).toMatchObject({
        state: 'sent',
        recipient: 'ann.peeters@example.invalid',
      });
      expect((await emailCopy(order, signature.id, MAIL, id)).status).toBe(200);
      const stored = await env.DB.prepare(
        'SELECT provider, provider_message_id FROM signature_emails WHERE id = ?',
      )
        .bind(id)
        .first<{ provider: string; provider_message_id: string }>();
      expect(stored).toEqual({ provider: 'mock', provider_message_id: `mock-${id}` });
      // The audit event names the outcome, not the customer's address.
      const audit = await env.DB.prepare(
        "SELECT metadata FROM audit_events WHERE action = 'work-order.copy-emailed'",
      ).first<{ metadata: string }>();
      expect(audit?.metadata).not.toContain('example.invalid');
      const shown = await json<{ signatures: { emails: { state: string }[] }[] }>(
        await call(`/api/v1/work-orders/${order.id}/signatures`, { cookie: sam, env: MAIL }),
      );
      expect(shown.signatures[0]?.emails.map((e) => e.state)).toEqual(['sent']);
    });

    it('records a refusal, needs an address and the current version, and never mails from a demo', async () => {
      const order = await completed();
      const refused = await json<{ signature: Signature }>(
        await sign(order, robin, { signerEmail: 'ann@refuse.example.invalid' }),
      );
      const failed = await emailCopy(order, refused.signature.id);
      expect((await json<{ email: { state: string; error: string } }>(failed)).email).toMatchObject(
        {
          state: 'failed',
          error: 'rejected',
        },
      );

      const other = await completed();
      const noEmail = await json<{ signature: Signature }>(await sign(other, robin));
      expect(await reason(await emailCopy(other, noEmail.signature.id))).toBe('no-email');

      const returned = await expectOk(await act(order, 'return', sam, { note: 'Again' }));
      await expectOk(await act(returned, 'complete', robin, { note: 'Done again' }));
      expect(await reason(await emailCopy(order, refused.signature.id))).toBe('not-current');

      expect((await emailCopy(order, crypto.randomUUID())).status).toBe(404);
      expect(
        (await emailCopy(order, refused.signature.id, MAIL, crypto.randomUUID(), lee)).status,
      ).toBe(404);
      expect(
        (await sign(other, robin, { signerEmail: 'not-an-address', version: other.version }))
          .status,
      ).toBe(422);
    });

    it('sends nothing from a demo, whatever its mail settings', async () => {
      const order = await completed();
      const signed = await json<{ signature: Signature }>(
        await sign(order, robin, { signerEmail: 'ann@example.invalid' }),
      );
      const demo = await emailCopy(order, signed.signature.id, {
        ...MAIL,
        DEMO_MODE: 'public-demo',
      });
      expect(demo.status).toBe(403);
      expect(await env.DB.prepare('SELECT count(*) AS n FROM signature_emails').first('n')).toBe(0);
    });
  });
});
