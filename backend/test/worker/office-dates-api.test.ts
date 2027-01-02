import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { sendOfficeMail } from '../../src/application/office-mail';
import { localDateIn } from '../../src/domain/dates';
import { anniversary } from '../../src/domain/long-service';
import { addDays } from '../../src/domain/timesheets';
import { D1CompanyChoicesStore } from '../../src/worker/adapters/d1-company-choices-store';
import { D1InspectionVisitStore } from '../../src/worker/adapters/d1-inspection-visit-store';
import { D1OfficeMailLog } from '../../src/worker/adapters/d1-office-mail-log';
import { D1PaymentHoldStore } from '../../src/worker/adapters/d1-payment-hold-store';
import { recordSealer } from '../../src/worker/adapters/record-cipher';
import { webRandom } from '../../src/worker/tokens';
import {
  DEVICES,
  isDue,
  noticeGroups,
  type InstallerNotices,
} from '../../../frontend/src/app/pages/installer-notices-rules';
import { INSTALLER_NOTICES_DUE } from '../../src/worker/adapters/installer-notices-due';
import { workerRequestStore } from '../../src/worker/adapters/d1-sealed-record-store';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// ADR 0171, amendment: hazardous products and trainings (BC49) on the Overview and in the weekly
// office e-mail; tenders (BC58), vehicle fines (BC60) and inspection visits (BC92) in the e-mail.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const VAN = 'aaaaaaaa-1111-4222-8333-000000000171';
const key = (seed: number): string =>
  btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + seed)));
const today = localDateIn(new Date(), 'Europe/Brussels');

let admin = '';
let workers: string[] = [];
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  const { results } = await env.DB.prepare(
    'SELECT id FROM workers WHERE active = 1 ORDER BY id LIMIT 2',
  ).all<{ id: string }>();
  workers = results.map(({ id }) => id);
});

async function made(method: string, path: string, body: unknown): Promise<Response> {
  const response = await call(`/api/v1${path}`, {
    method,
    cookie: admin,
    body,
    env: { OFFICIAL_ID_KEY: key(1) },
  });
  expect(response.ok, `${path}: ${await response.clone().text()}`).toBe(true);
  return response;
}
async function choose(choices: Record<string, unknown>): Promise<void> {
  const current = await json<object>(await call('/api/v1/company-choices', { cookie: admin }));
  await made('PUT', '/company-choices', { ...current, ...choices });
}
const reminders = async () =>
  json<{
    productsToComplete: number;
    trainingsEnding: number;
    certificatesEnding: number;
    pollution: { worksiteId: string; happenedOn: string }[];
    invoicesNotSent: number;
    asbestosNotices: { title: string; moved: boolean }[];
    asbestosTrainings: number;
  }>(await call('/api/v1/office-reminders', { cookie: admin }));

async function product(over: Record<string, unknown> = {}): Promise<string> {
  const id = crypto.randomUUID();
  await made('POST', '/hazardous-products', {
    id,
    name: 'PU foam (demo)',
    supplier: null,
    sheetUrl: 'https://chemicals.example.invalid/foam.pdf',
    sheetOn: null,
    sheetLanguage: null,
    diisocyanates: 'yes',
    ...over,
  });
  return id;
}
const use = (id: string, site = HARBOUR, workOrderId: string | null = null) =>
  made('PUT', `/worksites/${site}/products/${id}`, { workOrderId });
const training = (workerId: string, validUntil: string | null) =>
  made('POST', '/safety-qualifications', {
    id: crypto.randomUUID(),
    workerId,
    kind: 'diisocyanate-training',
    trainingLevel: 'general',
    obtainedOn: '2022-01-10',
    validUntil,
  });

describe('hazardous products and trainings on the Overview (BC49)', () => {
  it('counts each product in use without a sheet or an answer once', async () => {
    await product({ sheetUrl: null });
    await use(await product());
    expect((await reminders()).productsToComplete).toBe(0);
    const bare = await product({ sheetUrl: null, diisocyanates: 'unknown' });
    await use(bare);
    await use(bare, YARD);
    await use(await product({ diisocyanates: 'unknown' }));
    expect((await reminders()).productsToComplete).toBe(2);
  });

  it('stops at an accepted work order and an archived site', async () => {
    const order = crypto.randomUUID();
    await made('POST', `/worksites/${HARBOUR}/work-orders`, {
      id: order,
      title: 'Roof (demo)',
      plannedOn: today,
    });
    await use(await product({ sheetUrl: null }), HARBOUR, order);
    await use(await product({ sheetUrl: null }), YARD);
    expect((await reminders()).productsToComplete).toBe(2);
    await env.DB.batch([
      env.DB.prepare(
        "UPDATE work_orders SET state = 'accepted', assignee_worker_id = ? WHERE id = ?",
      ).bind(workers[0], order),
      env.DB.prepare("UPDATE worksites SET state = 'archived' WHERE id = ?").bind(YARD),
    ]);
    expect((await reminders()).productsToComplete).toBe(0);
  });

  it('counts a worker from 30 days before the last training ends, until a later one', async () => {
    const [an = '', bo = ''] = workers;
    await training(an, addDays(today, 31));
    await training(bo, null);
    expect((await reminders()).trainingsEnding).toBe(0);
    await env.DB.prepare('DELETE FROM safety_qualifications').run();
    await training(an, addDays(today, 30));
    await training(bo, addDays(today, -400));
    await training(bo, addDays(today, -40));
    expect((await reminders()).trainingsEnding).toBe(2);
    await training(an, addDays(today, 900));
    expect((await reminders()).trainingsEnding).toBe(1);
    await env.DB.prepare('UPDATE workers SET active = 0 WHERE id = ?').bind(bo).run();
    expect((await reminders()).trainingsEnding).toBe(0);
  });
});

describe('other safety qualifications on the Overview (ADR 0171)', () => {
  const record = (workerId: string, ends: number | null, over: Record<string, unknown> = {}) =>
    made('POST', '/safety-qualifications', {
      id: crypto.randomUUID(),
      workerId,
      kind: 'forklift',
      obtainedOn: '2015-01-10',
      validUntil: ends === null ? null : addDays(today, ends),
      ...over,
    });

  it('counts each kind once per worker, from 30 days before its end until 90 after', async () => {
    const [an = '', bo = ''] = workers;
    await env.DB.prepare('DELETE FROM safety_qualifications').run();
    await record(an, 31);
    await record(an, null, { kind: 'crane' });
    await record(bo, -91);
    await training(bo, addDays(today, 5));
    expect((await reminders()).certificatesEnding).toBe(0);
    await record(an, 30, { kind: 'first-aid' });
    await record(an, 10, { kind: 'first-aid' });
    await record(bo, -90, { kind: 'scaffolding' });
    await record(bo, 3, { kind: 'other', label: 'Rope work (demo)' });
    await record(bo, 3, { kind: 'other', label: 'Rail safety (demo)' });
    expect((await reminders()).certificatesEnding).toBe(4);
    // A later one of the same kind replaces it.
    await record(an, 700, { kind: 'first-aid' });
    await record(bo, 700, { kind: 'other', label: ' rope work (DEMO)' });
    expect((await reminders()).certificatesEnding).toBe(2);
  });
});

describe('pollution without a report noted (BC84, ADR 0171)', () => {
  const event = async (ago: number, cause = 'caused'): Promise<string> => {
    const id = crypto.randomUUID();
    const at = new Date().toISOString();
    await env.DB.prepare(
      `INSERT INTO pollution_events (id, worksite_id, cause, happened_on, place, recorded_by, created_at, updated_at)
       SELECT ?1, ?2, ?3, ?4, 'Behind the shed (demo)', MIN(id), ?5, ?5 FROM users`,
    )
      .bind(id, HARBOUR, cause, addDays(today, -ago), at)
      .run();
    return id;
  };
  const tell = async (id: string, party: string): Promise<void> => {
    const at = new Date().toISOString();
    await env.DB.prepare(
      `INSERT INTO pollution_notices (id, worksite_id, event_id, party, told_on, how, recorded_by, created_at, updated_at)
       SELECT ?1, ?2, ?3, ?4, ?5, 'phone', MIN(id), ?6, ?6 FROM users`,
    )
      .bind(crypto.randomUUID(), HARBOUR, id, party, today, at)
      .run();
  };
  const region = (name: string) =>
    env.DB.prepare('UPDATE worksites SET region = ?1 WHERE id = ?2').bind(name, HARBOUR).run();

  it('names what we caused until the party to tell in that region is noted', async () => {
    await region('flanders');
    const spill = await event(3);
    await event(91);
    await event(2, 'found');
    expect((await reminders()).pollution).toEqual([]);
    await choose({ pollutionLog: true });
    expect((await reminders()).pollution).toMatchObject([
      { worksiteId: HARBOUR, happenedOn: addDays(today, -3) },
    ]);
    await tell(spill, 'client');
    expect((await reminders()).pollution).toHaveLength(1);
    await region('wallonia');
    expect((await reminders()).pollution).toEqual([]);
    await region('flanders');
    await tell(spill, 'authority');
    expect((await reminders()).pollution).toEqual([]);
  });
});

describe('own asbestos removal on the Overview (BC48, ADR 0198)', () => {
  const removal = async (title: string, ahead: number, start?: number): Promise<string> => {
    const id = crypto.randomUUID();
    await made('POST', `/worksites/${HARBOUR}/work-orders`, {
      id,
      title,
      plannedOn: addDays(today, ahead),
    });
    await made('PUT', `/work-orders/${id}/asbestos-removal`, {
      version: 0,
      method: 'simple',
      ...(start === undefined ? {} : { noticeSentOn: today, noticeStartOn: addDays(today, start) }),
    });
    return id;
  };

  it('names work without a notice four weeks ahead, and work that moved since', async () => {
    await choose({ asbestosCheck: true, asbestosRemoval: true });
    await removal('Too far', 30);
    await removal('Soon', 29);
    await removal('Told', 25, 25);
    await removal('Moved', 40, 35);
    const accepted = await removal('Accepted', 5);
    await env.DB.prepare(
      "UPDATE work_orders SET state = 'accepted', assignee_worker_id = ? WHERE id = ?",
    )
      .bind(workers[0], accepted)
      .run();
    expect((await reminders()).asbestosNotices).toMatchObject([
      { title: 'Soon', moved: false },
      { title: 'Moved', moved: true },
    ]);
    await choose({ asbestosRemoval: false });
    expect(await reminders()).toMatchObject({ asbestosNotices: [], asbestosTrainings: 0 });
  });

  it('counts a worker whose training or refresher ends, one year without a last day', async () => {
    const [an = '', bo = ''] = workers;
    const trained = (workerId: string, kind: string, obtained: number, until: number | null) =>
      made('POST', '/safety-qualifications', {
        id: crypto.randomUUID(),
        workerId,
        kind,
        obtainedOn: addDays(today, obtained),
        validUntil: until === null ? null : addDays(today, until),
      });
    await trained(an, 'asbestos-training', -400, null);
    await trained(bo, 'asbestos-simple-training', -10, 31);
    expect((await reminders()).asbestosTrainings).toBe(0);
    await choose({ asbestosCheck: true, asbestosRemoval: true });
    expect((await reminders()).asbestosTrainings).toBe(1);
    await trained(an, 'asbestos-refresher', -40, null);
    expect((await reminders()).asbestosTrainings).toBe(0);
  });
});

describe('the weekly office e-mail', () => {
  /** What the nightly run would send, or why it sends nothing. */
  async function mail(secret: string | undefined, at?: string): Promise<string> {
    const unread = () => Promise.reject(new Error('read without a draft'));
    let text = '';
    const sealer = await recordSealer(secret === undefined ? {} : { OFFICIAL_ID_KEY: secret });
    const run = await sendOfficeMail({
      choices: new D1CompanyChoicesStore(env.DB),
      paperworkSources: {
        retention: { getPolicy: unread },
        photos: { getPolicy: unread },
        services: {},
      },
      log: new D1OfficeMailLog(
        env.DB,
        new D1InspectionVisitStore(env.DB, sealer),
        new D1PaymentHoldStore(env.DB, sealer),
        workerRequestStore(env.DB, () => Promise.resolve(sealer)),
        sealer,
      ),
      mail: {
        provider: 'mock',
        from: 'office@example.invalid',
        send: (message) => {
          text = `${message.subject}\n${message.text}`;
          return Promise.resolve({ ok: true, messageId: 'm' });
        },
      },
      company: () => Promise.resolve(null),
      clock: { now: () => at ?? new Date().toISOString() },
      random: webRandom,
      limit: 10,
    });
    await env.DB.prepare('DELETE FROM office_mails').run();
    return run.run === 'done' ? text : run.run;
  }
  const visit = (dueOn: string) =>
    made('POST', '/inspection-visits', {
      id: crypto.randomUUID(),
      worksiteId: HARBOUR,
      visitedOn: addDays(today, -8),
      authority: 'labour',
      reference: 'SYNTH-VISIT',
      lines: [{ id: crypto.randomUUID(), kind: 'papers', text: 'Synthetic proofs', dueOn }],
    });

  it('counts claims still to answer, without whose debt, with the right key only (BC82)', async () => {
    await choose({ officeMail: true, paymentHolds: true });
    const claim = (over: Record<string, unknown>) =>
      made('POST', '/payment-holds', {
        id: crypto.randomUUID(),
        partyName: 'Synthetic Roofing',
        companyNumber: '0876543270',
        claimantKind: 'tax',
        claimant: 'Synthetic Tax Office',
        reference: 'SYNTH-CLAIM-1',
        receivedOn: addDays(today, -3),
        kind: 'hold',
        amountCents: 420_000,
        declaredOn: null,
        closedOn: null,
        ...over,
      });
    // Declared, closed, or with rules of its own: nothing to send.
    await claim({ declaredOn: today });
    await claim({ closedOn: today });
    await claim({ kind: 'other' });
    expect(await mail(key(1))).toBe('nothing-due');
    await claim({});
    await claim({ receivedOn: addDays(today, -40) });
    const text = await mail(key(1));
    expect(text).toContain('Claims on what the company owes, with a declaration still to send: 2');
    expect(text).not.toMatch(/Synthetic|SYNTH|4[.,]?200/);
    expect(await mail(key(9))).toBe('nothing-due');
    expect(await mail(undefined)).toBe('nothing-due');
    await choose({ paymentHolds: false });
    expect(await mail(key(1))).toBe('nothing-due');
  });

  it('names and counts claims on a wage, never whose, with the right key only (BC82)', async () => {
    await choose({ officeMail: true, wageClaims: true });
    const claim = (over: Record<string, unknown>) =>
      made('POST', '/wage-claims', {
        id: crypto.randomUUID(),
        workerId: workers[0],
        receivedOn: addDays(today, -3),
        ...over,
      });
    const overview = async (secret: string) => {
      const found = await json(
        await call('/api/v1/office-reminders', {
          cookie: admin,
          env: { OFFICIAL_ID_KEY: secret },
        }),
      );
      return [found['undeclaredWageClaims'], found['wageClaimsToPass']];
    };
    await claim({ declaredOn: today, payrollOn: today });
    await claim({ closedOn: today });
    expect(await mail(key(1))).toBe('nothing-due');
    await claim({ declaredOn: today });
    await claim({ receivedOn: addDays(today, -40), payrollOn: today });
    expect(await overview(key(1))).toEqual([[addDays(today, -40)], 1]);
    expect(await overview(key(9))).toEqual([[], 0]);
    expect(await mail(key(1))).toContain(
      'Claims on a wage, still to declare or to pass to the payroll office: 2',
    );
    expect(await mail(key(9))).toBe('nothing-due');
    expect(await mail(undefined)).toBe('nothing-due');
    await choose({ wageClaims: false });
    expect(await mail(key(1))).toBe('nothing-due');
    expect(await overview(key(1))).toEqual([[], 0]);
  });

  it('counts maintenance near its last day, without the customer, while it is followed (BC57)', async () => {
    await choose({ officeMail: true, maintenanceRegister: true });
    await env.DB.prepare("UPDATE worksites SET region = 'flanders' WHERE id = ?")
      .bind(HARBOUR)
      .run();
    const appliance = async (worksiteId: string, visits: Record<string, unknown>[]) => {
      const id = crypto.randomUUID();
      await made('POST', '/maintained-appliances', {
        id,
        worksiteId,
        kind: 'boiler',
        label: 'Synthetic boiler',
        fuel: 'solid',
      });
      for (const visit of visits)
        await made('POST', `/maintained-appliances/${id}/visits`, {
          id: crypto.randomUUID(),
          kind: 'full-service',
          reference: 'SYNTH-CERT',
          ...visit,
        });
    };
    // Unknown days don't count: no visit yet, and a site without a region.
    await appliance(HARBOUR, []);
    await appliance(YARD, [{ doneOn: addDays(today, -400) }]);
    expect(await mail(key(1))).toBe('nothing-due');
    // The next service passed, and the report on the last one was never noted.
    await appliance(HARBOUR, [{ doneOn: addDays(today, -400) }]);
    // Only the report: the next service is almost a year away.
    await appliance(HARBOUR, [{ doneOn: today }]);
    const text = await mail(undefined);
    expect(text).toContain('Maintenance, leak checks and reports for appliances at customers: 3');
    expect(text).not.toMatch(/Synthetic|SYNTH|Harbour/);
    await choose({ maintenanceRegister: false });
    expect(await mail(key(1))).toBe('nothing-due');
  });

  it('counts tachographs and drivers’ cards, without a vehicle or a name (BC119)', async () => {
    await choose({ officeMail: true, driverCards: true });
    const [an = ''] = workers;
    const engagement = await env.DB.prepare(
      'SELECT id FROM engagements WHERE worker_id = ? ORDER BY starts_on DESC LIMIT 1',
    )
      .bind(an)
      .first<{ id: string }>();
    const vehicle = async (state: string, needed: number, downloadedOn: string | null) => {
      const id = crypto.randomUUID();
      await env.DB.batch([
        env.DB.prepare(
          `INSERT INTO vehicles (id, label, odometer_unit, state, created_at, updated_at)
           VALUES (?1, 'Synthetic lorry ' || ?1, 'km', ?2, ?3, ?3)`,
        ).bind(id, state, new Date().toISOString()),
        env.DB.prepare(
          `INSERT INTO vehicle_tachographs (vehicle_id, needed, downloaded_on, inspected_on,
             created_at, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, ?5)`,
        ).bind(id, needed, downloadedOn, needed ? today : null, new Date().toISOString()),
      ]);
    };
    // Just downloaded, sold, or without a tachograph that must be used.
    await vehicle('active', 1, today);
    await vehicle('archived', 1, addDays(today, -100));
    await vehicle('active', 0, null);
    expect(await mail(key(1))).toBe('nothing-due');
    await vehicle('active', 1, addDays(today, -100));
    await made('POST', '/driver-cards', {
      id: crypto.randomUUID(),
      workerId: an,
      engagementId: engagement?.id,
      endsOn: addDays(today, 400),
      downloadedOn: addDays(today, -20),
    });
    const text = await mail(key(1));
    expect(text).toContain('Tachographs to download or have inspected: 1');
    expect(text).toContain('Drivers’ tachograph cards to download or renew: 1');
    expect(text).not.toMatch(/Synthetic|demo/);
    // Without the key the cards can't be read; switched off, they are not looked at.
    expect(await mail(undefined)).not.toContain('Drivers’ tachograph cards');
    await choose({ driverCards: false });
    expect(await mail(key(1))).not.toContain('Drivers’ tachograph cards');
  });

  it('counts late site power and its yearly check, without a site (BC112)', async () => {
    await choose({ officeMail: true, sitePower: true });
    await env.DB.prepare('DELETE FROM site_power_cards').run();
    await env.DB.prepare("UPDATE worksites SET region = 'flanders' WHERE id IN (?1, ?2)")
      .bind(HARBOUR, YARD)
      .run();
    const card = (site: string, promised: number, connected: number, checked: number) =>
      env.DB.prepare(
        `INSERT INTO site_power_cards (id, worksite_id, recorded_by, promised_on, connected_on,
           checked_on, created_at, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?7)`,
      )
        .bind(
          crypto.randomUUID(),
          site,
          DEMO.admin,
          addDays(today, -promised),
          addDays(today, -connected),
          addDays(today, -checked),
          new Date().toISOString(),
        )
        .run();
    // On time and checked lately; late, but the thirty days to claim are over.
    await card(HARBOUR, 10, 10, 10);
    await card(HARBOUR, 50, 40, 40);
    expect(await mail(undefined)).toBe('nothing-due');
    // Late and still to claim for, and with a check that is a year old.
    await card(HARBOUR, 20, 10, 380);
    await card(YARD, 400, 400, 350);
    const text = await mail(undefined);
    expect(text).toContain('Site power that came late, or needs its yearly check: 3');
    expect(text).not.toMatch(/Synthetic|demo/);
    // An archived site is left out, and nothing counts while the company does not keep the cards.
    await env.DB.prepare("UPDATE worksites SET state = 'archived' WHERE id = ?").bind(YARD).run();
    expect(await mail(undefined)).toContain('yearly check: 2');
    await choose({ sitePower: false });
    expect(await mail(undefined)).toBe('nothing-due');
  });

  it('counts starters’ category dates and sites that need more toilets, without a name (BC35, BC80)', async () => {
    await choose({ officeMail: true });
    const [an = '', bo = ''] = workers;
    const category = (workerId: string, value: string, startsOn: string) =>
      env.DB.prepare(
        'INSERT INTO wage_categories (id, worker_id, category, starts_on, created_at) VALUES (?1, ?2, ?3, ?4, ?4)',
      ).bind(crypto.randomUUID(), workerId, value, startsOn);
    const planned = (workerId: string, day: string) =>
      env.DB.prepare(
        `INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, created_by, created_at)
         VALUES (?1, ?2, ?3, ?4, '07:00', '15:00', ?5, ?4)`,
      ).bind(crypto.randomUUID(), workerId, HARBOUR, day, DEMO.admin);
    await env.DB.batch([
      env.DB.prepare('DELETE FROM shifts'),
      // Assessed within nine months: that day is near. The other was hired long ago.
      category(an, 'I', addDays(today, -260)),
      category(bo, 'I', addDays(today, -900)),
      env.DB.prepare(
        `INSERT INTO site_facilities (worksite_id, other_workers, created_at, updated_at)
         VALUES (?1, 14, ?2, ?2)`,
      ).bind(HARBOUR, new Date().toISOString()),
      planned(an, today),
      planned(an, addDays(today, 3)),
      planned(bo, addDays(today, 3)),
    ]);
    const text = await mail(undefined);
    expect(text).toContain('Wage category dates of workers who may be starting out: 1');
    expect(text).toContain('Sites where the plan soon asks for more toilets or urinals: 1');
    expect(text).toContain('2 office dates to look at');
    expect(text).not.toMatch(/Harbour|demo/);
    // Assessed since, and the second person planned no longer.
    await env.DB.batch([
      category(an, 'II', addDays(today, -1)),
      env.DB.prepare('DELETE FROM shifts WHERE worker_id = ?').bind(bo),
    ]);
    expect(await mail(undefined)).toBe('nothing-due');
  });

  it('counts what waits after handover, without a customer or project (BC64, BC65, BC68, BC76)', async () => {
    await choose({ officeMail: true, afterSales: true, maintenanceRegister: true });
    await made('PUT', `/projects/${PROJECT}/acceptance`, {
      version: 0,
      contractOn: null,
      singleAcceptance: false,
      provisionalOn: addDays(today, -366),
      finalOn: null,
      reserved: null,
      reservations: null,
      guaranteeEndsOn: addDays(today, 60),
    });
    const repair = (nextBy: string | null, over: Record<string, unknown> = {}) =>
      made('POST', '/after-sales', {
        id: crypto.randomUUID(),
        worksiteId: HARBOUR,
        reportedOn: addDays(today, -5),
        description: 'Synthetic leak',
        basis: 'undecided',
        state: 'new',
        nextBy,
        ...over,
      });
    await repair(addDays(today, -1));
    await repair(today);
    await repair(null);
    // A Breyne deposit whose first half can be asked back, and money without anything to do.
    const held = crypto.randomUUID();
    const amount = (id: string, rule: string) =>
      made('POST', '/held-amounts', {
        id,
        projectId: PROJECT,
        side: 'ours',
        party: 'Synthetic buyer',
        form: 'deposit',
        amountCents: 777_700,
        rule,
      });
    await amount(held, 'breyne');
    await amount(crypto.randomUUID(), 'contract');
    // Renews within 45 days, and its yearly visit was never planned.
    const contract = (endsOn: string) =>
      made('POST', '/maintenance-contracts', {
        id: crypto.randomUUID(),
        worksiteId: HARBOUR,
        label: 'Synthetic boiler care',
        customerKind: 'business',
        startsOn: addDays(today, -340),
        endsOn,
        renewalMonths: 12,
        visitMonths: 12,
      });
    await contract(addDays(today, 30));
    const text = await mail(undefined);
    for (const line of [
      'Contract guarantees and warranties that end soon: 1',
      'Final acceptances to ask for, a year after the provisional one: 1',
      'Complaints and repairs with a step overdue: 1',
      'Amounts held back that need attention: 1',
      'Maintenance contracts that renew soon or need a visit planned: 2',
      '6 office dates to look at',
    ])
      expect(text).toContain(line);
    expect(text).not.toMatch(/Synthetic|Harbour|777/);
    // Asked back: nothing to do until the buyer is late.
    await made('POST', `/held-amounts/${held}/releases`, {
      id: crypto.randomUUID(),
      part: 'provisional',
      amountCents: 388_850,
      askedOn: today,
      releasedOn: null,
    });
    await choose({ afterSales: false, maintenanceRegister: false });
    expect(await mail(undefined)).toContain('2 office dates to look at');
  });

  it('counts installed devices to notify as the Overview does (BC56)', async () => {
    const order = async (site: string): Promise<string> => {
      const id = crypto.randomUUID();
      await made('POST', `/worksites/${site}/work-orders`, {
        id,
        title: 'Solar roof (demo)',
        plannedOn: today,
      });
      return id;
    };
    const orders: Readonly<Record<string, string>> = {
      [HARBOUR]: await order(HARBOUR),
      [YARD]: await order(YARD),
    };
    const days = [null, '2026-06-30', '2026-09-30', '2026-10-01', '2026-10-31', '2026-11-30'];
    const at = new Date().toISOString();
    const states = [
      [null, 0],
      ['2026-12-01', 0],
      ['2026-12-01', 1],
    ] as const;
    // Every kind of device, day and state on the first site, and nothing told on the second.
    await env.DB.batch(
      [HARBOUR, YARD].flatMap((site) =>
        DEVICES.flatMap((device) =>
          days.flatMap((day) =>
            (site === HARBOUR ? states : states.slice(0, 1)).map(([sentOn, changed]) =>
              env.DB.prepare(
                `INSERT INTO installed_devices (id, work_order_id, device, installed_on, sent_on,
                   changed_after_sent, version, updated_by, created_at, updated_at)
                 VALUES (?1, ?2, ?3, ?4, ?5, ?6, 1, ?7, ?8, ?8)`,
              ).bind(
                crypto.randomUUID(),
                orders[site],
                device,
                day,
                sentOn,
                changed,
                DEMO.admin,
                at,
              ),
            ),
          ),
        ),
      ),
    );
    await choose({ officeMail: true, installerNotices: true });
    const place = (region: string | null, country: string) =>
      env.DB.prepare('UPDATE worksites SET region = ?, country = ? WHERE id = ?')
        .bind(region, country, HARBOUR)
        .run();
    const seen = new Set<number>();
    for (const [region, country] of [
      ['flanders', 'BE'],
      ['brussels', 'BE'],
      ['wallonia', 'BE'],
      [null, 'BE'],
      ['flanders', 'NL'],
    ] as const) {
      await place(region, country);
      const { devices } = await json<InstallerNotices>(
        await call('/api/v1/installer-notices', { cookie: admin }),
      );
      expect(devices).toHaveLength(DEVICES.length * days.length * 4);
      for (const day of ['2026-10-01', '2026-11-30', '2026-12-31', '2027-01-01']) {
        const shown = noticeGroups(devices, day)
          .filter(isDue)
          .reduce((sum, group) => sum + group.open, 0);
        const row = await env.DB.prepare(`SELECT ${INSTALLER_NOTICES_DUE} AS due`)
          .bind(day)
          .first<{ due: number }>();
        expect(row?.due, `${String(region)} ${country} ${day}`).toBe(shown);
        seen.add(shown);
      }
    }
    expect(seen.size).toBeGreaterThan(3);
    await place('brussels', 'BE');
    const text = await mail(undefined);
    expect(text).toContain('Installed devices to notify to the grid operator or energy agency: ');
    expect(text).not.toMatch(/Solar roof|Harbour/);
    await choose({ installerNotices: false });
    expect(await mail(undefined)).toBe('nothing-due');
  });

  it('counts written requests still to answer with the right key, never who asked (BC91)', async () => {
    await choose({ officeMail: true, workerRequests: true, sickPayList: true });
    const request = (over: Record<string, unknown> = {}) =>
      made('POST', '/worker-requests', {
        id: crypto.randomUUID(),
        workerId: workers[0],
        kind: 'time-credit',
        madeOn: addDays(today, -10),
        size: null,
        answeredOn: null,
        ...over,
      });
    await request();
    await request({ kind: 'predictable-work' });
    await request({ madeOn: addDays(today, -40), answeredOn: today });
    await request({ kind: 'dismissal-reasons', alreadyGiven: true });
    // Health data stays on the Overview: a certificate to send is not counted here.
    await made('POST', '/sick-pay-claims', {
      id: crypto.randomUUID(),
      workerId: workers[1],
      firstDay: addDays(today, -5),
      kind: 'certificate',
      sentOn: null,
      confirmedOn: null,
      outcome: null,
      outcomeOn: null,
    });
    const text = await mail(key(1));
    expect(text).toContain('Written requests from workers still to answer: 2');
    expect(text).toContain('2 office dates to look at');
    expect(await mail(undefined)).toBe('nothing-due');
    expect(await mail(key(2))).toBe('nothing-due');
    await choose({ workerRequests: false });
    expect(await mail(key(1))).toBe('nothing-due');
  });

  it('counts public works whose term ends soon and whose authority is late, never which (BC97, BC117)', async () => {
    await choose({ officeMail: true });
    await env.DB.batch([
      env.DB.prepare(
        `INSERT INTO public_contracts (project_id, authority, guarantee_basis_points,
           warranty_months, processing_days, concluded_on, updated_at)
         VALUES (?, 'Town of Example (synthetic)', 500, 12, 30, ?, ?)`,
      ).bind(PROJECT, addDays(today, -200), today),
      env.DB.prepare(
        `INSERT INTO public_terms (project_id, term_count, term_unit, saturdays, term_criterion,
           extra_days, accepted_days, stoppages, start_on, version, updated_at)
         VALUES (?, 200, 'calendar', 0, 0, 0, '[]', '[]', ?, 1, ?)`,
      ).bind(PROJECT, addDays(today, -60), today),
    ]);
    const set = (sql: string, ...values: unknown[]) =>
      env.DB.prepare(`UPDATE ${sql}`)
        .bind(...values)
        .run();
    expect(await mail(undefined)).toBe('nothing-due');
    await set('public_terms SET term_count = 80');
    let text = await mail(undefined);
    expect(text).toContain('Contracts whose term ends soon, or has ended: 1');
    expect(text).toContain('1 office dates to look at');
    // A stop to report within two weeks and a claim paid late are two lines about the authority.
    await set(
      'public_terms SET stoppages = ?',
      JSON.stringify([{ from: addDays(today, -20), restartedOn: null }]),
    );
    await env.DB.prepare(
      `INSERT INTO public_claims (id, project_id, label, amount_cents, received_on, updated_at)
       VALUES ('c1', ?, '1', 100, ?, ?)`,
    )
      .bind(PROJECT, addDays(today, -90), today)
      .run();
    text = await mail(undefined);
    expect(text).toContain(
      'Public works where the authority pays late, stopped the works or ordered no start: 2',
    );
    expect(text).toContain('3 office dates to look at');
    expect(text).not.toContain('Town of Example');
    // Once the works are completed, only the claim still asks for a look.
    await set('public_contracts SET completed_on = ?', today);
    text = await mail(undefined);
    expect(text).toContain('ordered no start: 1');
    expect(text).not.toContain('whose term ends soon');
    await set('public_claims SET paid_on = ?', today);
    expect(await mail(undefined)).toBe('nothing-due');
  });

  it('counts temporary contracts with the right key, never whose (BC121)', async () => {
    await choose({ officeMail: true, temporaryContracts: true });
    const { results } = await env.DB.prepare(
      `SELECT e.id, e.worker_id AS workerId FROM engagements e
       JOIN employers m ON m.id = e.employer_id WHERE m.own_company = 1 ORDER BY e.id LIMIT 2`,
    ).all<{ id: string; workerId: string }>();
    const contract = (index: number, endsOn: string, signedOn: string | null) =>
      made('POST', '/contract-kinds', {
        id: crypto.randomUUID(),
        workerId: results[index]?.workerId,
        engagementId: results[index]?.id,
        kind: 'fixed-term',
        endsOn,
        signedOn,
      });
    await contract(0, addDays(today, 29), today);
    expect(await mail(key(1))).toBe('nothing-due');
    await contract(1, addDays(today, 28), today);
    const text = await mail(key(1));
    expect(text).toContain('Temporary contracts to sign, or that end soon: 1');
    expect(text).toContain('1 office dates to look at');
    expect(await mail(undefined)).toBe('nothing-due');
    expect(await mail(key(2))).toBe('nothing-due');
    // An engagement that is over asks for nothing.
    await env.DB.prepare('UPDATE engagements SET ends_on = ? WHERE id = ?')
      .bind(addDays(today, -1), results[1]?.id ?? '')
      .run();
    expect(await mail(key(1))).toBe('nothing-due');
  });

  it('counts who reaches 15 years of service soon, with the right key, never whose (BC126)', async () => {
    await choose({ officeMail: true, longService: true });
    const own = await env.DB.prepare(
      `SELECT e.id, e.worker_id AS workerId FROM engagements e
       JOIN employers m ON m.id = e.employer_id WHERE m.own_company = 1 ORDER BY e.id LIMIT 1`,
    ).first<{ id: string; workerId: string }>();
    const start = (from: string) =>
      env.DB.batch([
        env.DB.prepare(
          "UPDATE engagements SET starts_on = '2026-01-01', worker_category = 'manual'",
        ),
        env.DB.prepare('UPDATE engagements SET starts_on = ? WHERE id = ?').bind(
          from,
          own?.id ?? '',
        ),
      ]);
    await start(anniversary(addDays(today, 32), -15));
    expect(await mail(key(1))).toBe('nothing-due');
    await start(anniversary(addDays(today, 20), -15));
    const text = await mail(key(1));
    expect(text).toContain('Workers who reach 15, 25, 30 or 35 years of service soon: 1');
    expect(text).toContain('1 office dates to look at');
    expect(await mail(undefined)).toBe('nothing-due');
    // The day the office confirmed counts instead.
    await made('POST', '/long-service', {
      id: crypto.randomUUID(),
      workerId: own?.workerId,
      engagementId: own?.id,
      seniorityFrom: addDays(today, -400),
    });
    expect(await mail(key(1))).toBe('nothing-due');
    await env.DB.prepare('DELETE FROM sealed_worker_records').run();
    expect(await mail(key(1))).toContain('years of service soon: 1');
    // Another committee has its own agreements, and the company can switch the list off.
    await env.DB.prepare(
      "INSERT INTO joint_committees (id, staff_group, committee, starts_on, created_at) VALUES (?, 'manual', '121', '2020-01-01', '2020-01-01T00:00:00Z')",
    )
      .bind(crypto.randomUUID())
      .run();
    expect(await mail(key(1))).toBe('nothing-due');
    await env.DB.prepare('DELETE FROM joint_committees').run();
    await choose({ longService: false });
    expect(await mail(key(1))).toBe('nothing-due');
  });

  it('counts a building holiday near its six-week day while the holiday figures are kept (BC109)', async () => {
    await choose({ officeMail: true, leaveBalance: true });
    await env.DB.prepare('DELETE FROM calendar_entries').run();
    const close = (from: number) =>
      env.DB.prepare(
        "INSERT INTO calendar_entries (id, kind, name, starts_on, ends_on, created_at) VALUES (?, 'building-holiday', 'Closure (demo)', ?, ?, '2026-01-01T00:00:00Z')",
      )
        .bind(crypto.randomUUID(), addDays(today, from), addDays(today, from + 4))
        .run();
    await close(57);
    expect(await mail(undefined)).toBe('nothing-due');
    await close(42);
    expect(await mail(undefined)).toContain(
      'Building holidays to check: who has too few holiday days: 1',
    );
    await choose({ leaveBalance: false });
    expect(await mail(undefined)).toBe('nothing-due');
  });

  it('counts an energy declaration the company still has to file, without its project (BC101)', async () => {
    await choose({ officeMail: true });
    const save = (version: number, over: object) =>
      made('PUT', `/projects/${PROJECT}/energy-declaration`, {
        version,
        toSell: true,
        newBuilding: true,
        worksEndedOn: addDays(today, -330),
        ...over,
      });
    await save(0, {});
    expect(await mail(undefined)).toContain(
      'Energy declarations the company must file soon, or that are late: 1',
    );
    await save(1, { declaredOn: today });
    expect(await mail(undefined)).toBe('nothing-due');
  });

  it('counts an asbestos roof premium with a last day near, without its project (BC111)', async () => {
    await choose({ officeMail: true });
    await env.DB.prepare("UPDATE worksites SET region = 'flanders' WHERE project_id = ?")
      .bind(PROJECT)
      .run();
    const save = (version: number, over: object) =>
      made('PUT', `/projects/${PROJECT}/roof-premium`, {
        version,
        activationOn: addDays(today, -200),
        serviceOn: addDays(today, -70),
        ...over,
      });
    await save(0, {});
    expect(await mail(undefined)).toContain(
      'Asbestos roof premiums with a last day near or just passed: 1',
    );
    await save(1, { heated: true });
    expect(await mail(undefined)).toBe('nothing-due');
  });

  it('counts visits only with the right key and while the choice is on', async () => {
    await choose({ officeMail: true, inspectionVisits: true });
    await visit(addDays(today, 31));
    expect(await mail(key(1))).toBe('nothing-due');
    await visit(addDays(today, 30));
    await visit(addDays(today, -2));
    expect(await mail(key(1))).toContain('Inspection visits with something still to do: 2');
    expect(await mail(undefined)).toBe('nothing-due');
    expect(await mail(key(2))).toBe('nothing-due');
    await choose({ inspectionVisits: false });
    expect(await mail(key(1))).toBe('nothing-due');
  });

  it('counts returns for pumped water until 14 March, while the log is kept (BC88)', async () => {
    await choose({ officeMail: true, pumpingLog: true });
    await env.DB.prepare("UPDATE worksites SET region = 'flanders' WHERE id = ?")
      .bind(HARBOUR)
      .run();
    await made('POST', `/worksites/${HARBOUR}/pumping-jobs`, {
      id: crypto.randomUUID(),
      label: 'Basement',
      startedOn: '2026-02-01',
      litresPerHour: 20_000,
      route: 'sewer',
    });
    const line = 'Yearly returns for pumped groundwater to look at, before 15 March: 1';
    expect(await mail(undefined, '2027-03-14T08:00:00Z')).toContain(line);
    expect(await mail(undefined, '2027-03-15T08:00:00Z')).not.toContain(line);
    await choose({ pumpingLog: false });
    expect(await mail(undefined, '2027-03-14T08:00:00Z')).not.toContain(line);
  });

  it('counts what the Overview counts about money, and names nobody (BC14, BC66, BC69, BC70, BC77)', async () => {
    await choose({ officeMail: true, customerPayments: true, bankruptcyFiles: true });
    const at = `${addDays(today, -40)}T09:00:00.000Z`;
    const invoice = (id: string, issuedOn: string, sequence: number) =>
      env.DB.prepare(
        `INSERT INTO invoices (id, kind, project_id, bill_to_name, state, number_year,
           number_sequence, number, issued_on, due_on, net_cents, tax_cents, gross_cents,
           seller_name, seller_address, created_by, created_at, updated_at)
         VALUES (?1, 'invoice', ?2, 'Customer Example (synthetic)', 'issued', 2026, ?3, ?4, ?5,
           ?6, 100000, 0, 100000, 'Company Example (synthetic)', '', ?7, ?8, ?8)`,
      ).bind(
        id,
        PROJECT,
        sequence,
        `SYNTH-${String(sequence)}`,
        issuedOn,
        addDays(today, -1),
        DEMO.admin,
        at,
      );
    const [quotation, revision] = [crypto.randomUUID(), crypto.randomUUID()];
    await env.DB.batch([
      invoice(crypto.randomUUID(), addDays(today, -40), 1),
      // Older than the company follows payments.
      invoice(crypto.randomUUID(), '2001-01-01', 2),
      env.DB.prepare(
        'INSERT INTO quotations (id, project_id, created_by, created_at) VALUES (?, ?, ?, ?)',
      ).bind(quotation, PROJECT, DEMO.admin, at),
      env.DB.prepare(
        `INSERT INTO quotation_revisions (id, quotation_id, number, title, state, net_cents,
           tax_cents, gross_cents, created_by, created_at, updated_at, sent_at)
         VALUES (?1, ?2, 1, 'Roof (synthetic)', 'in-review', 1000, 210, 1210, ?3, ?4, ?4, ?4)`,
      ).bind(revision, quotation, DEMO.admin, at),
      env.DB.prepare(
        `INSERT INTO expense_receipts (id, submitted_by, worksite_id, spent_on, amount_cents,
           category, state, decided_by, decided_at, created_at, submitted_at)
         VALUES (?1, ?2, ?3, ?4, 1250, 'parking', 'approved', ?5, ?6, ?6, ?6)`,
      ).bind(crypto.randomUUID(), DEMO.employee, HARBOUR, addDays(today, -41), DEMO.admin, at),
    ]);
    await made('PUT', `/quotation-revisions/${revision}/follow-up`, {
      validUntil: null,
      askAgainOn: today,
      lostReason: null,
      version: 0,
    });
    for (const [number, days] of [
      ['SYNTH-S1', 7],
      ['SYNTH-S2', 8],
    ] as const)
      await made('POST', '/supplier-invoices', {
        id: crypto.randomUUID(),
        kind: 'invoice',
        companyNumber: '0876.543.270',
        supplierName: 'Roofing Example (synthetic)',
        number,
        issuedOn: addDays(today, -5),
        dueOn: addDays(today, days),
        netCents: 100_000,
        vatCents: 0,
      });
    await made('POST', '/bankruptcy-files', {
      id: crypto.randomUUID(),
      partyKind: 'customer',
      partyName: 'Customer Example (synthetic)',
      companyNumber: '0876.543.270',
      judgmentOn: addDays(today, -10),
      claimBy: addDays(today, 30),
      court: null,
      trustee: null,
      enteredOn: null,
      reference: null,
      closedOn: null,
      lines: [{ kind: 'work', invoiceId: null, description: 'Roof', amountCents: 1 }],
    });
    const text = await mail(key(1));
    expect(text).toContain('5 office dates to look at');
    for (const line of [
      'Customer invoices past their due day: 1',
      'Supplier invoices to pay within a week or overdue: 1',
      'Quotations to ask the customer about: 1',
      'Claims to enter in a bankruptcy: 1',
      'Approved receipts to pay back: 1',
    ])
      expect(text).toContain(line);
    expect(text).not.toMatch(/SYNTH|Example|1000|1250/);
    // What the company switched off is not counted; the rest is.
    await choose({ customerPayments: false, bankruptcyFiles: false });
    expect(await mail(key(1))).toContain('3 office dates to look at');
  });

  it('counts tenders, letters, products and trainings, and names nobody', async () => {
    await choose({ officeMail: true, vehicleLetters: true });
    expect(await mail(key(1))).toBe('nothing-due');
    const quotation = crypto.randomUUID();
    await made('POST', '/quotations', {
      id: quotation,
      revisionId: crypto.randomUUID(),
      projectId: PROJECT,
      title: 'School (synthetic)',
    });
    await made('PUT', `/quotations/${quotation}/tender`, {
      version: 0,
      authority: 'Example Town (synthetic)',
      reference: 'SYNTH-TENDER',
      procedure: 'open',
      closesOn: addDays(today, 12),
      estimateCents: null,
      bindingDays: 90,
      priceCheck: 'unknown',
      priceAnswerDays: 12,
    });
    const at = new Date().toISOString();
    await env.DB.prepare(
      "INSERT INTO vehicles (id, label, plate, odometer_unit, created_at, updated_at) VALUES (?1, 'Van 2 (demo)', '1-SYN-002', 'km', ?2, ?2)",
    )
      .bind(VAN, at)
      .run();
    await made('POST', '/vehicle-letters', {
      id: crypto.randomUUID(),
      vehicleId: VAN,
      factsOn: addDays(today, -20),
      sender: 'federal',
      holder: 'company',
      sentOn: addDays(today, -10),
      reference: 'SYNTH-LETTER',
      workerId: workers[0],
      outcome: 'open',
    });
    await use(await product({ sheetUrl: null }));
    await training(workers[0] ?? '', today);
    await made('POST', '/safety-qualifications', {
      id: crypto.randomUUID(),
      workerId: workers[0],
      kind: 'forklift',
      obtainedOn: '2020-01-10',
      validUntil: today,
    });
    const text = await mail(key(1));
    // The last day to submit, and the last day to report errors ten days before it.
    expect(text).toContain('6 office dates to look at');
    expect(text).toContain('Dates of public tenders: 2');
    expect(text).toContain('Letters about vehicle fines to answer or pay: 1');
    expect(text).toContain('Hazardous products in use without a sheet');
    expect(text).toContain('Diisocyanate trainings that end or have ended: 1');
    expect(text).toContain('Other safety certificates that end or ended lately: 1');
    expect(text).not.toMatch(/SYNTH|Example Town|Van 2|foam/);
    await choose({ vehicleLetters: false });
    expect(await mail(key(1))).not.toContain('vehicle fines');
  });
});
