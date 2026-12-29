import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { weekStart } from '../../src/application/office-mail';
import { openPaperwork } from '../../src/application/open-paperwork';
import { currentChoices } from '../../src/application/company-choices';
import { composeOfficeMail, NOTHING_DUE, paperworkCounts } from '../../src/domain/office-mail';
import { D1CompanyChoicesStore } from '../../src/worker/adapters/d1-company-choices-store';
import { D1OfficeMailLog } from '../../src/worker/adapters/d1-office-mail-log';
import worker from '../../src/worker/index';
import {
  emptyFields,
  REGISTER_FIELDS,
  type WasteRemoval,
} from '../../../frontend/src/app/pages/waste-rules';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// ADR 0171: paperwork that is still open (BC52, BC63, BC86), and BC56's note on the ready check.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROOFER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
const today = localDateIn(new Date(), 'Europe/Brussels');

interface Reminders {
  wasteReceipts: { worksiteId: string; count: number }[];
  wasteRegister: { worksiteId: string; count: number }[];
  privacyRequests: unknown[];
  privacyIncidents: string[];
  privacySettingsChanged: boolean;
  termsPassed: number;
  contractDates: number;
  assessmentsToReview: { worksiteId: string; count: number }[];
}

let admin = '';
let supervisor = '';
beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor] = await Promise.all([signIn(DEMO.admin), signIn(DEMO.supervisor)]);
});

const send = (method: string, path: string, body?: unknown, cookie = admin) =>
  call(`/api/v1${path}`, { method, cookie, ...(body === undefined ? {} : { body }) });
async function made(method: string, path: string, body: unknown): Promise<void> {
  const response = await send(method, path, body);
  expect(response.ok, `${path}: ${await response.clone().text()}`).toBe(true);
}
async function choose(choices: Record<string, unknown>): Promise<void> {
  const current = await json<object>(await send('GET', '/company-choices'));
  await made('PUT', '/company-choices', { ...current, ...choices });
}
const reminders = async (): Promise<Reminders> => json(await send('GET', '/office-reminders'));
const removal = (removedOn: string, documentKind: string | null = null) =>
  made('POST', `/worksites/${HARBOUR}/waste-removals`, {
    id: crypto.randomUUID(),
    removedOn,
    stream: 'rubble',
    carrier: 'own',
    documentKind,
  });
interface Papers {
  settings: Record<string, unknown>;
  answers: unknown;
  version: number;
}
async function keepDraft(): Promise<void> {
  const { settings, answers, version } = await json<Papers>(await send('GET', '/privacy-papers'));
  await made('PUT', '/privacy-papers', { answers, version, draftOf: settings });
}

describe('open paperwork on the Overview', () => {
  it('counts removals without a receipt per site, from a week to a year old', async () => {
    await choose({ wasteRegister: true });
    for (const days of [0, 6, 7, 365, 366]) await removal(addDays(today, -days));
    await removal(addDays(today, -30), 'receipt');
    expect((await reminders()).wasteReceipts).toEqual([
      { worksiteId: HARBOUR, worksiteLabel: expect.any(String) as string, count: 2 },
    ]);
    await choose({ wasteRegister: false });
    expect((await reminders()).wasteReceipts).toEqual([]);
  });

  it('names sites with open snags whose last day has passed (BC19)', async () => {
    const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
    const late = async (cookie?: string) =>
      (
        await json<{ lateSnags: { worksiteId: string; count: number }[] }>(
          await send(
            'GET',
            cookie === undefined ? '/office-reminders' : '/site-reminders',
            undefined,
            cookie,
          ),
        )
      ).lateSnags.map(({ worksiteId, count }) => [worksiteId, count]);
    const snag = async (site: string, fixBy: string | null): Promise<string> => {
      const id = crypto.randomUUID();
      await made('POST', `/worksites/${site}/snags`, {
        id,
        location: 'Hall (demo)',
        description: 'Tile cracked.',
        fixBy,
      });
      return id;
    };
    await snag(HARBOUR, null);
    await snag(HARBOUR, today);
    expect(await late()).toEqual([]);
    await snag(HARBOUR, addDays(today, -1));
    const other = await snag(HARBOUR, addDays(today, -9));
    await snag(YARD, addDays(today, -1));
    expect(await late()).toEqual([
      [HARBOUR, 2],
      [YARD, 1],
    ]);
    // A supervisor reads it for the sites they lead, whatever the company chose.
    await choose({ wasteRegister: false, pollutionLog: false });
    expect(await late(supervisor)).toEqual([[HARBOUR, 2]]);
    const { counts, paperwork } = await new D1OfficeMailLog(env.DB).open(
      '2026-01-05',
      today,
      today,
    );
    expect(counts.lateSnags).toBe(0);
    expect(paperwork.lateSnags.map(({ count }) => count)).toEqual([2, 1]);
    // Reported fixed, or on an archived site: no longer late.
    await made('POST', `/snags/${other}/actions`, {
      mutationId: crypto.randomUUID(),
      action: 'fix',
      version: 1,
    });
    await env.DB.prepare("UPDATE worksites SET state = 'archived' WHERE id = ?").bind(YARD).run();
    expect(await late()).toEqual([[HARBOUR, 1]]);
  });

  it('gives a supervisor the lists of their own sites, and nobody else', async () => {
    const mine = async () =>
      json<Pick<Reminders, 'wasteReceipts' | 'wasteRegister'> & { pollution: unknown[] }>(
        await send('GET', '/site-reminders', undefined, supervisor),
      );
    const nothing = { wasteReceipts: [], wasteRegister: [], lateSnags: [], pollution: [] };
    await choose({ wasteRegister: true, pollutionLog: false });
    await removal(addDays(today, -40));
    await env.DB.prepare(
      "INSERT INTO pollution_events (id, worksite_id, happened_on, cause, place, recorded_by, created_at, updated_at) SELECT 'p', ?, ?, 'caused', 'Shed (demo)', id, ?, ? FROM users LIMIT 1",
    )
      .bind(HARBOUR, addDays(today, -2), today, today)
      .run();
    const office = await reminders();
    const led = await mine();
    expect(led.wasteReceipts).toEqual(office.wasteReceipts);
    expect(led.wasteReceipts).toHaveLength(1);
    expect(led.wasteRegister).toEqual(office.wasteRegister);
    expect(led.pollution).toEqual([]);
    await choose({ wasteRegister: false, pollutionLog: true });
    expect(await mine()).toMatchObject({
      wasteReceipts: [],
      wasteRegister: [],
      pollution: [{ worksiteId: HARBOUR, happenedOn: addDays(today, -2) }],
    });
    // Another supervisor leads no site here; a worker and nobody signed in are refused.
    await env.DB.prepare("DELETE FROM assignments WHERE site_role = 'supervisor'").run();
    expect(await mine()).toEqual(nothing);
    const worker = await signIn(DEMO.employee);
    expect((await send('GET', '/site-reminders', undefined, worker)).status).toBe(403);
    expect((await send('GET', '/site-reminders', undefined, '')).status).toBe(401);
  });

  it('counts receipts to pay back, and workers who may be starting out', async () => {
    const counts = async () => {
      const { receiptsToRepay, starters } = await json<Record<string, number>>(
        await send('GET', '/office-reminders'),
      );
      return [receiptsToRepay, starters];
    };
    expect(await counts()).toEqual([0, 0]);
    const user = await env.DB.prepare('SELECT id FROM users LIMIT 1').first('id');
    const receipt = (id: string, state: string, notNeeded: number) =>
      env.DB.prepare(
        "INSERT INTO expense_receipts (id, submitted_by, worksite_id, spent_on, amount_cents, category, state, version, created_at, submitted_at, repayment_not_needed, decided_at, decided_by) VALUES (?1, ?2, ?3, '2024-02-01', 100, 'parking', ?4, 1, ?5, ?5, ?6, IIF(?4 = 'approved', ?5, NULL), IIF(?4 = 'approved', ?2, NULL))",
      )
        .bind(id, user, HARBOUR, state, today, notNeeded)
        .run();
    await receipt('a', 'approved', 0);
    await receipt('b', 'approved', 1);
    await receipt('c', 'submitted', 0);
    const workers = (
      await env.DB.prepare('SELECT id FROM workers WHERE active = 1 LIMIT 3').all<{ id: string }>()
    ).results.map(({ id }) => id);
    const category = (worker: string | undefined, name: string, startsOn: string) =>
      env.DB.prepare(
        "INSERT INTO wage_categories (id, worker_id, category, starts_on, created_at) VALUES (?, ?, ?, ?, '')",
      )
        .bind(crypto.randomUUID(), worker ?? '', name, startsOn)
        .run();
    // The first category counts: not I A after an assessment, and not one of years ago.
    await category(workers[0], 'I', addDays(today, -200));
    await category(workers[1], 'II', addDays(today, -900));
    await category(workers[1], 'I-A', addDays(today, -100));
    await category(workers[2], 'I', addDays(today, -1200));
    expect(await counts()).toEqual([1, 1]);
  });

  it('counts Flemish removals with an empty register column once their month is over', async () => {
    await choose({ wasteRegister: true });
    const lastMonth = addDays(`${today.slice(0, 7)}-01`, -1);
    const base: WasteRemoval = {
      id: '',
      removedOn: lastMonth,
      stream: 'rubble',
      carrier: 'collector',
      description: 'Bricks',
      wasteCode: '170107',
      kilograms: 1000,
      transportMode: 'road',
      collectorRole: 'collector',
      collectorName: 'Collector (demo)',
      collectorAddress: 'Example Street 1',
      collectorNumber: '0876.543.210',
      destinationName: 'Sorting (demo)',
      destinationAddress: 'Example Street 2',
      destinationNumber: '0876.543.211',
      processing: 'sorting',
      documentKind: null,
      documentNumber: null,
      paperPlace: null,
      supplierInvoiceId: null,
      hasPhoto: false,
      version: 1,
    };
    const lines: WasteRemoval[] = [
      base,
      ...REGISTER_FIELDS.filter((field) => field !== 'removedOn' && field !== 'stream').flatMap(
        (field) => [
          { ...base, [field]: null },
          { ...base, carrier: 'own' as const, [field]: null },
        ],
      ),
    ];
    const add = (line: WasteRemoval) =>
      made('POST', `/worksites/${HARBOUR}/waste-removals`, { ...line, id: crypto.randomUUID() });
    for (const line of lines) await add(line);
    // Still this month, and longer ago than a year.
    await add({ ...base, removedOn: today, wasteCode: null });
    await add({ ...base, removedOn: addDays(today, -366), wasteCode: null });

    // The same lines as the site's page points at (`emptyFields`).
    const count = lines.filter((line) => emptyFields(line).length > 0).length;
    const region = (value: string | null) =>
      env.DB.prepare('UPDATE worksites SET region = ? WHERE id = ?').bind(value, HARBOUR).run();
    await region('flanders');
    expect((await reminders()).wasteRegister).toEqual([
      { worksiteId: HARBOUR, worksiteLabel: expect.any(String) as string, count },
    ]);
    for (const other of ['brussels', null]) {
      await region(other);
      expect((await reminders()).wasteRegister).toEqual([]);
    }
    await region('flanders');
    await choose({ wasteRegister: false });
    expect((await reminders()).wasteRegister).toEqual([]);
  });

  it('counts assessments to look at again per active site, until a later one replaces them', async () => {
    const assess = (subject: string, doneOn: string, reviewOn: string | null) =>
      made('POST', `/worksites/${HARBOUR}/safety-records`, {
        id: crypto.randomUUID(),
        kind: 'risk-assessment',
        subject,
        reference: null,
        doneOn,
        reviewOn,
      });
    await env.DB.prepare('DELETE FROM site_safety_records').run();
    const before = addDays(today, -40);
    await assess('Roof (demo)', before, today);
    await assess('Trench (demo)', before, addDays(today, -3));
    await assess('Crane (demo)', before, addDays(today, 1));
    await assess('Lift (demo)', before, null);
    const due = (count: number) => [
      { worksiteId: HARBOUR, worksiteLabel: expect.any(String) as string, count },
    ];
    expect((await reminders()).assessmentsToReview).toEqual(due(2));
    await assess(' roof (DEMO)', today, null);
    expect((await reminders()).assessmentsToReview).toEqual(due(1));
    await env.DB.prepare("UPDATE worksites SET state = 'archived' WHERE id = ?")
      .bind(HARBOUR)
      .run();
    expect((await reminders()).assessmentsToReview).toEqual([]);
  });

  it('lists open privacy requests and undecided incidents, only while the log is kept', async () => {
    await choose({ privacyLog: true });
    const request = {
      kind: 'request',
      receivedOn: today,
      requestType: 'access',
      who: 'Jan (demo)',
    };
    const noticedAt = new Date(Date.now() - 3_600_000).toISOString();
    const incident = { kind: 'incident', noticedAt, authority: 'open', note: 'Lost phone (demo)' };
    for (const line of [
      { ...request, extended: true },
      { ...request, closedOn: today },
      incident,
      { ...incident, authority: 'not-needed' },
    ])
      await made('POST', '/privacy-log', { id: crypto.randomUUID(), ...line });
    const found = await reminders();
    expect(found).toMatchObject({
      privacyRequests: [{ receivedOn: today, extended: true }],
      privacyIncidents: [noticedAt],
    });
    expect(JSON.stringify(found)).not.toContain('Jan');
    await choose({ privacyLog: false });
    expect(await reminders()).toMatchObject({ privacyRequests: [], privacyIncidents: [] });
  });

  it('says that settings changed only after a draft was kept, until it is kept again', async () => {
    await choose({ workerTrips: false });
    expect((await reminders()).privacySettingsChanged).toBe(false);
    await keepDraft();
    expect((await reminders()).privacySettingsChanged).toBe(false);
    await choose({ workerTrips: true });
    expect((await reminders()).privacySettingsChanged).toBe(true);
    await keepDraft();
    expect((await reminders()).privacySettingsChanged).toBe(false);
  });

  it('counts processors without a day of an agreement, whoever else receives data', async () => {
    expect(await reminders()).toMatchObject({ agreementsMissing: 0 });
    const office = { name: 'Office (demo)', purpose: 'wages', about: 'workers' };
    const save = async (recipients: readonly object[]): Promise<void> => {
      const { answers, version } = await json<Papers>(await send('GET', '/privacy-papers'));
      await made('PUT', '/privacy-papers', {
        answers: { ...(answers as object), recipients },
        version,
      });
    };
    await save([
      { ...office, role: 'processor' },
      { ...office, role: 'processor', agreementOn: '2026-01-05' },
      { ...office, role: 'own' },
      office,
    ]);
    const found = await reminders();
    expect(found).toMatchObject({ agreementsMissing: 1 });
    expect(JSON.stringify(found)).not.toContain('Office (demo)');
    await save([]);
    expect(await reminders()).toMatchObject({ agreementsMissing: 0 });
  });

  it('counts a term from the day after its last day, once sent and until closed', async () => {
    const file = async (office: Record<string, unknown>): Promise<void> => {
      const id = crypto.randomUUID();
      const facts = {
        worksiteId: HARBOUR,
        employerId: ROOFER,
        orderId: null,
        agreed: null,
        missing: 'Nobody came',
        since: addDays(today, -20),
        days: [],
        snagIds: [],
        linePositions: [],
      };
      await made('POST', '/shortcomings', { id, ...facts });
      await made('PUT', `/shortcomings/${id}`, { ...facts, ...office, version: 1 });
    };
    const sentOn = addDays(today, -10);
    const yesterday = addDays(today, -1);
    await file({ termOn: today, sentOn });
    await file({ termOn: yesterday });
    await file({ termOn: yesterday, sentOn, closedOn: today });
    expect((await reminders()).termsPassed).toBe(0);
    await file({ termOn: yesterday, sentOn });
    expect((await reminders()).termsPassed).toBe(1);
  });

  it('counts contracts with private customers while a last day runs (BC24)', async () => {
    const project = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
    const contract = async (facts: Record<string, string>): Promise<void> => {
      const id = crypto.randomUUID();
      const now = new Date().toISOString();
      await env.DB.prepare(
        'INSERT INTO quotations (id, project_id, created_by, created_at) VALUES (?, ?, ?, ?)',
      )
        .bind(id, project, DEMO.admin, now)
        .run();
      const columns = Object.keys(facts);
      await env.DB.prepare(
        `INSERT INTO quotation_contract_checks (quotation_id, updated_at, ${columns.join(', ')})
         VALUES (?, ?, ${columns.map(() => '?').join(', ')})`,
      )
        .bind(id, now, ...Object.values(facts))
        .run();
    };
    const long = addDays(today, -40);
    await contract({ breyne: 'yes' });
    await contract({ breyne: 'no', signed_on: long });
    await contract({ breyne: 'yes', signed_on: long, guarantee_proof_on: today });
    await contract({ breyne: 'yes', signed_on: long, withdrawn_on: addDays(today, -15) });
    expect((await reminders()).contractDates).toBe(0);
    await contract({ breyne: 'yes', signed_on: long });
    await contract({ withdrawn_on: addDays(today, -14) });
    await contract({
      breyne: 'yes',
      guarantee: 'deposit',
      guarantee_proof_on: long,
      first_release_on: addDays(today, -15),
    });
    expect((await reminders()).contractDates).toBe(3);
  });

  it('is for administrators only', async () => {
    expect((await send('GET', '/office-reminders', undefined, supervisor)).status).toBe(403);
  });
});

describe('open paperwork in the weekly office e-mail', () => {
  const nightly = () =>
    worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv({ MAIL_PROVIDER: 'mock', MAIL_FROM: 'Office <office@example.invalid>' }),
    );
  const mails = () => env.DB.prepare('SELECT COUNT(*) AS n FROM office_mails').first('n');

  it('is a reason to send it, and not while its choice is off', async () => {
    await choose({ officeMail: true, wasteRegister: true });
    await removal(addDays(today, -10));
    await choose({ wasteRegister: false });
    await nightly();
    expect(await mails()).toBe(0);
    await choose({ wasteRegister: true });
    await nightly();
    expect(await mails()).toBe(1);
  });

  it('counts lines, never a site or a person', async () => {
    await choose({ wasteRegister: true, privacyLog: true });
    await removal(addDays(today, -10));
    await removal(addDays(today, -11));
    await made('POST', '/privacy-log', {
      id: crypto.randomUUID(),
      kind: 'request',
      receivedOn: today,
      requestType: 'access',
      who: 'Jan (demo)',
    });
    const { paperwork } = await new D1OfficeMailLog(env.DB).open(weekStart(today), today, today);
    const open = await openPaperwork(
      paperwork,
      await currentChoices(new D1CompanyChoicesStore(env.DB)),
      {
        retention: { getPolicy: () => Promise.reject(new Error('read without a draft')) },
        photos: { getPolicy: () => Promise.reject(new Error('read without a draft')) },
        services: {},
      },
    );
    const counts = { ...NOTHING_DUE, ...paperworkCounts(open) };
    expect(counts).toEqual({ ...NOTHING_DUE, receipts: 2, privacyLog: 1 });
    const { subject, text } = composeOfficeMail('en', 'Demo', counts);
    expect(subject).toBe('Demo: 3 office dates to look at');
    expect(text).toContain('Waste removals without a receipt recorded: 2');
    expect(text).not.toContain('Terms given');
  });
});

describe('installed equipment on the ready-to-start check (BC56)', () => {
  const order = async (): Promise<string> => {
    const id = crypto.randomUUID();
    await made('POST', `/worksites/${HARBOUR}/work-orders`, {
      id,
      title: 'Solar panels (synthetic)',
      plannedOn: today,
    });
    return id;
  };
  const device = async (orderId: string, kind: string, sentOn: string | null = null) =>
    made('POST', `/work-orders/${orderId}/installed-devices`, {
      id: crypto.randomUUID(),
      device: kind,
      sentOn,
    });
  const region = (value: string | null) =>
    env.DB.prepare('UPDATE worksites SET region = ? WHERE id = ?').bind(value, HARBOUR).run();
  const untold = async (cookie = admin): Promise<unknown> =>
    (
      await json<{ untoldDevices?: unknown }>(
        await send('GET', `/ready-check?date=${today}`, undefined, cookie),
      )
    ).untoldDevices;

  it('gives an administrator the orders in Brussels nobody recorded a notice for', async () => {
    expect(await untold()).toBeUndefined();
    await choose({ installerNotices: true });
    const id = await order();
    await device(id, 'solar');
    await device(id, 'solar');
    await device(id, 'heat-pump');
    await device(id, 'battery', today);
    await device(id, 'oil-boiler');
    await region('brussels');
    expect(await untold()).toMatchObject([
      { workOrderId: id, region: 'brussels', devices: ['heat-pump', 'solar'] },
    ]);
    expect(await untold(supervisor)).toBeUndefined();
    await region(null);
    expect(await untold()).toMatchObject([{ workOrderId: id, region: null }]);
    await region('flanders');
    expect(await untold()).toEqual([]);
  });
});
