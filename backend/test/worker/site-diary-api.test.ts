import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC7 site diary, first slice (ADR 0051): administrators read and write every site's diary, a
// supervisor that of a site they supervise on the diary's day; workers get 403 and everyone
// else 404. The server returns the stored weather and note and the day's time sessions; the
// browser assembles the rest.

const SITE = {
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
  depot: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03',
};
const WORKER = {
  robin: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02',
  kim: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03',
};

interface Entry {
  weather: string | null;
  note: string;
  version: number;
  updatedByName: string;
  updatedAt: string;
}
interface Day {
  worksiteId: string;
  siteLabel: string;
  date: string;
  entry: Entry | null;
  sessions: {
    workerId: string;
    workerName: string;
    employerName: string | null;
    startedAt: string;
    endedAt: string | null;
    workedMs: number;
    breakMs: number;
  }[];
  canWrite: boolean;
}
interface Written {
  entry: Entry;
  replayed: boolean;
}

/** The company's day, offset by whole days, in Europe/Brussels as the demo company is. */
function localDay(offset = 0): string {
  const date = new Date(Date.now() + offset * 86_400_000);
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(date);
}

let admin = '';
let sam = '';
let robin = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, sam, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

let sequence = 0;
async function event(
  workerId: string,
  type: string,
  at: string,
  site: string | null,
): Promise<string> {
  const id = crypto.randomUUID();
  sequence += 1;
  await env.DB.prepare(
    'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
  )
    .bind(id, workerId, sequence, type, at, at, site, DEMO.admin)
    .run();
  return id;
}

function read(cookie: string, date: string | null, site = SITE.harbour): Promise<Response> {
  const query = date === null ? '' : `?date=${date}`;
  return call(`/api/v1/worksites/${site}/diary${query}`, { cookie });
}

function write(
  cookie: string,
  body: Record<string, unknown>,
  site = SITE.harbour,
): Promise<Response> {
  return call(`/api/v1/worksites/${site}/diary`, { method: 'PUT', cookie, body });
}

describe('reading a site diary', () => {
  it("returns the day's sessions at the site with names and employers, and no entry yet", async () => {
    const day = localDay(-1);
    // Robin works at the harbour with a break; Kim starts without a site, linked to it later;
    // Kim's session at the yard and Robin's the day before are not part of this day.
    await event(WORKER.robin, 'start', `${day}T06:00:00.000Z`, SITE.harbour);
    await event(WORKER.robin, 'break', `${day}T10:00:00.000Z`, null);
    await event(WORKER.robin, 'resume', `${day}T10:30:00.000Z`, null);
    await event(WORKER.robin, 'stop', `${day}T14:30:00.000Z`, null);
    const pending = await event(WORKER.kim, 'start', `${day}T07:00:00.000Z`, null);
    await event(WORKER.kim, 'stop', `${day}T11:00:00.000Z`, null);
    await env.DB.prepare(
      "INSERT INTO time_corrections (id, event_id, kind, worksite_id, actor_user_id, created_at) VALUES (?, ?, 'link-site', ?, ?, ?)",
    )
      .bind(crypto.randomUUID(), pending, SITE.harbour, DEMO.supervisor, `${day}T12:00:00.000Z`)
      .run();
    await event(WORKER.kim, 'start', `${day}T12:00:00.000Z`, SITE.yard);
    await event(WORKER.kim, 'stop', `${day}T15:00:00.000Z`, null);

    const response = await read(sam, day);
    expect(response.status).toBe(200);
    const diary = await json<Day>(response);
    expect(diary).toMatchObject({
      worksiteId: SITE.harbour,
      siteLabel: 'Harbour Lane 12 (demo)',
      date: day,
      entry: null,
      canWrite: true,
    });
    expect(diary.sessions).toEqual([
      {
        workerId: WORKER.robin,
        workerName: 'Robin Worker (demo)',
        employerName: 'Flie Demo',
        startedAt: `${day}T06:00:00.000Z`,
        endedAt: `${day}T14:30:00.000Z`,
        workedMs: 8 * 3_600_000,
        breakMs: 1_800_000,
      },
      {
        workerId: WORKER.kim,
        workerName: 'Kim Roofer (demo, no login)',
        employerName: 'Example Roofing Subcontractor (demo)',
        startedAt: `${day}T07:00:00.000Z`,
        endedAt: `${day}T11:00:00.000Z`,
        workedMs: 4 * 3_600_000,
        breakMs: 0,
      },
    ]);
    const yard = await json<Day>(await read(admin, day, SITE.yard));
    expect(yard.sessions.map((s) => s.workedMs)).toEqual([3 * 3_600_000]);
  });

  it('answers 404 for another site, an unknown or malformed id and a day before the supervision', async () => {
    expect((await read(sam, localDay(), SITE.yard)).status).toBe(404);
    expect((await read(sam, localDay(), crypto.randomUUID())).status).toBe(404);
    expect((await read(sam, localDay(), 'not-a-site')).status).toBe(404);
    // Sam supervises the harbour from 5 January 2026.
    expect((await read(sam, '2026-01-04')).status).toBe(404);
    expect((await read(sam, '2026-01-05')).status).toBe(200);
    expect((await read(admin, localDay(), SITE.yard)).status).toBe(200);
  });

  it('forbids workers and refuses a day after today or no day', async () => {
    expect((await read(robin, localDay())).status).toBe(403);
    expect((await call(`/api/v1/worksites/${SITE.harbour}/diary`, {})).status).toBe(401);
    expect((await read(admin, localDay(1))).status).toBe(422);
    expect((await read(admin, null)).status).toBe(422);
    expect((await read(admin, '2026-02-30')).status).toBe(422);
  });

  it('shows an archived site to administrators, who can no longer write to it', async () => {
    const diary = await json<Day>(await read(admin, localDay(), SITE.depot));
    expect(diary.canWrite).toBe(false);
    const refused = await write(
      admin,
      { date: localDay(), version: 0, note: 'Late note' },
      SITE.depot,
    );
    expect(refused.status).toBe(409);
  });
});

it('adds up the material booked that day at the site, without what was undone', async () => {
  const day = localDay(-1);
  const [tiles, yard] = [crypto.randomUUID(), crypto.randomUUID()];
  for (const [id, site, title] of [
    [tiles, SITE.harbour, 'Tiles (demo)'],
    [yard, SITE.yard, 'Yard (demo)'],
  ])
    await env.DB.prepare(
      `INSERT INTO work_orders (id, worksite_id, title, description, planned_on, state, version,
         created_by, created_at, updated_at) VALUES (?, ?, ?, '', '2026-01-05', 'draft', 1, ?, ?, ?)`,
    )
      .bind(id, site, title, DEMO.admin, `${day}T05:00:00.000Z`, `${day}T05:00:00.000Z`)
      .run();
  const book = async (
    order: string,
    item: string,
    quantity: number,
    at: string,
    reverses: string | null = null,
  ): Promise<string> => {
    const id = crypto.randomUUID();
    await env.DB.prepare(
      'INSERT INTO work_order_materials (id, work_order_id, item, quantity_thousandths, unit, reverses_id, booked_by, booked_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    )
      .bind(id, order, item, quantity, 'bag', reverses, DEMO.employee, at)
      .run();
    return id;
  };
  await book(tiles, 'Glue (demo)', 2000, `${day}T08:00:00.000Z`);
  await book(tiles, 'glue (demo)', 500, `${day}T09:00:00.000Z`);
  const wrong = await book(tiles, 'Sand (demo)', 9000, `${day}T10:00:00.000Z`);
  await book(tiles, 'Sand (demo)', -9000, `${localDay()}T00:30:00.000Z`, wrong);
  await book(tiles, 'Grout (demo)', 1000, `${localDay(-3)}T08:00:00.000Z`);
  await book(yard, 'Gravel (demo)', 1000, `${day}T08:00:00.000Z`);

  const { materials } = await json<{ materials: unknown[] }>(await read(sam, day));
  expect(materials).toEqual([
    {
      workOrderId: tiles,
      workOrderTitle: 'Tiles (demo)',
      item: 'Glue (demo)',
      quantityThousandths: 2500,
      unit: 'bag',
    },
  ]);
});

it('names who the last plan published for the day had at the site', async () => {
  const [day, before] = [localDay(-1), localDay(-2)];
  const shift = (workerId: string, date: string, worksiteId = SITE.harbour): object => ({
    id: crypto.randomUUID(),
    workerId,
    worksiteId,
    date,
    startsAt: '07:00',
    endsAt: '15:30',
    note: 'Bring the ladder',
    dayOffReason: null,
  });
  const publish = (number: number, from: string, shifts: object[]): Promise<unknown> =>
    env.DB.prepare(
      'INSERT INTO schedule_revisions (number, mutation_id, published_by, published_at, from_date, shifts) VALUES (?, ?, ?, ?, ?, ?)',
    )
      .bind(
        number,
        crypto.randomUUID(),
        DEMO.admin,
        `${from}T05:00:00.000Z`,
        from,
        JSON.stringify(shifts),
      )
      .run();
  const planned = async (date: string): Promise<unknown> =>
    (await json<{ planned: unknown }>(await read(admin, date))).planned;
  // The seeded plans, if any, are not this test's.
  await env.DB.batch([
    env.DB.prepare('DELETE FROM schedule_revision_parts'),
    env.DB.prepare('DELETE FROM schedule_revisions'),
  ]);
  expect(await planned(day)).toBeNull();

  await publish(1, before, [shift(WORKER.kim, before), shift(WORKER.kim, day)]);
  await publish(2, day, [shift(WORKER.robin, day), shift(WORKER.kim, day, SITE.yard)]);
  await publish(3, localDay(), [shift(WORKER.kim, localDay())]);
  await env.DB.prepare(
    'INSERT INTO schedule_revision_parts (revision_number, position, shifts) VALUES (2, 2, ?)',
  )
    .bind(JSON.stringify([{ ...shift(WORKER.kim, day), startsAt: '08:00' }]))
    .run();
  const times = { startsAt: '07:00', endsAt: '15:30' };
  const robinShift = { workerId: WORKER.robin, workerName: 'Robin Worker (demo)', ...times };
  const kimShift = { workerId: WORKER.kim, workerName: 'Kim Roofer (demo, no login)', ...times };
  expect(await planned(day)).toEqual([robinShift, { ...kimShift, startsAt: '08:00' }]);
  expect(await planned(before)).toEqual([kimShift]);
  expect(await planned(localDay(-3))).toBeNull();
});

it("shows the day's crew messages with how many confirmed, never who", async () => {
  const day = localDay(-1);
  const message = async (site: string, date: string, body: string): Promise<void> => {
    const id = crypto.randomUUID();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO crew_messages (id, worksite_id, message_date, kind, original_language, requires_confirmation, sent_by, sent_at) VALUES (?, ?, ?, 'safety', 'en', 1, ?, ?)",
      ).bind(id, site, date, DEMO.admin, `${date}T06:00:00.000Z`),
      env.DB.prepare(
        "INSERT INTO crew_message_versions (message_id, language, body, position) VALUES (?1, 'en', ?2, 0), (?1, 'nl', 'Vertaling', 1)",
      ).bind(id, body),
      env.DB.prepare(
        "INSERT INTO crew_message_recipients (message_id, worker_id, confirmed_at, confirmed_language) VALUES (?1, ?2, ?3, 'en'), (?1, ?4, NULL, NULL)",
      ).bind(id, WORKER.robin, `${date}T06:10:00.000Z`, WORKER.kim),
    ]);
  };
  await message(SITE.harbour, day, 'Scaffold closed (demo)');
  await message(SITE.harbour, localDay(-2), 'Older (demo)');
  await message(SITE.yard, day, 'Elsewhere (demo)');
  const { messages } = await json<{ messages: unknown[] }>(await read(sam, day));
  expect(messages).toEqual([
    {
      kind: 'safety',
      text: 'Scaffold closed (demo)',
      sentAt: `${day}T06:00:00.000Z`,
      requiresConfirmation: true,
      recipients: 2,
      confirmed: 1,
    },
  ]);
});

describe('writing a site diary entry', () => {
  it('stores the weather and note under a version, and answers a repeat as a replay', async () => {
    const date = localDay();
    const first = await write(sam, {
      date,
      version: 0,
      weather: 'rain',
      note: '  Formwork east wall.  ',
    });
    expect(first.status).toBe(200);
    const created = await json<Written>(first);
    expect(created).toMatchObject({
      replayed: false,
      entry: {
        weather: 'rain',
        note: 'Formwork east wall.',
        version: 1,
        updatedByName: 'Sam Supervisor (demo)',
      },
    });
    const again = await json<Written>(
      await write(sam, { date, version: 0, weather: 'rain', note: 'Formwork east wall.' }),
    );
    expect(again).toMatchObject({ replayed: true, entry: { version: 1 } });

    // A change made against the version before is stale; against the current one it applies.
    const stale = await write(admin, { date, version: 0, weather: 'wind', note: '' });
    expect(stale.status).toBe(409);
    expect((await json<{ reason: string }>(stale)).reason).toBe('stale-version');
    const changed = await json<Written>(
      await write(admin, { date, version: 1, weather: 'wind', note: 'Crane stopped at 14:00.' }),
    );
    expect(changed.entry).toMatchObject({
      weather: 'wind',
      version: 2,
      updatedByName: 'Alex Admin (demo)',
    });
    const diary = await json<Day>(await read(sam, date));
    expect(diary.entry).toMatchObject({ weather: 'wind', note: 'Crane stopped at 14:00.' });

    // The audit trail holds the weather and the note's length, never its text.
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE resource_type = 'site-diary' ORDER BY occurred_at",
    ).all<{ metadata: string }>();
    expect(audit.results).toHaveLength(2);
    expect(audit.results.map((r) => r.metadata).join()).not.toContain('Crane');
    expect(JSON.parse(audit.results[1]?.metadata ?? '{}')).toMatchObject({
      date,
      weather: 'wind',
      noteLength: 23,
      version: 2,
    });
  });

  it('refuses other sites, workers, old days, empty first entries and bad values', async () => {
    const date = localDay();
    expect((await write(sam, { date, version: 0, note: 'x' }, SITE.yard)).status).toBe(404);
    expect((await write(sam, { date, version: 0, note: 'x' }, crypto.randomUUID())).status).toBe(
      404,
    );
    expect((await write(robin, { date, version: 0, note: 'x' })).status).toBe(403);
    const old = await write(admin, { date: localDay(-7), version: 0, note: 'x' });
    expect(old.status).toBe(422);
    expect((await json<{ reason: string }>(old)).reason).toBe('diary-window');
    expect((await write(admin, { date: localDay(-6), version: 0, note: 'x' })).status).toBe(200);
    expect((await write(admin, { date: localDay(1), version: 0, note: 'x' })).status).toBe(422);
    expect((await write(admin, { date, version: 0, note: '  ' })).status).toBe(422);
    expect((await write(admin, { date, version: 0, weather: 'sunny', note: '' })).status).toBe(422);
    expect((await write(admin, { date, version: 0, note: 'x'.repeat(1001) })).status).toBe(422);
    expect((await write(admin, { date, version: -1, note: 'x' })).status).toBe(422);
    expect(
      (await env.DB.prepare('SELECT count(*) AS n FROM site_diary_entries').first<{ n: number }>())
        ?.n,
    ).toBe(1);
  });

  it('keeps the measures ticked on a cold day, and offers the list only once switched on', async () => {
    const date = localDay();
    const list = async (cookie: string): Promise<boolean> =>
      (await json<{ temperatureList: boolean }>(await read(cookie, date))).temperatureList;
    expect(await list(sam)).toBe(false);
    const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
    const saved = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...current, diaryTemperature: true },
    });
    expect(saved.status).toBe(200);
    expect(await list(sam)).toBe(true);

    const cold = { date, version: 0, note: '', dayMark: 'cold', measures: ['heating', 'clothing'] };
    expect((await write(sam, cold)).status).toBe(200);
    expect(await json(await write(sam, cold))).toMatchObject({ replayed: true });
    // A page that does not know the list leaves the ticks as they are.
    await write(sam, { date, version: 1, weather: 'frost', note: 'Started at 9.' });
    expect((await json<Day>(await read(admin, date))).entry).toMatchObject({
      weather: 'frost',
      dayMark: 'cold',
      measures: ['heating', 'clothing'],
      version: 2,
    });
    const wrong = await write(sam, { ...cold, version: 2, measures: ['cool-drinks'] });
    expect(wrong.status).toBe(422);
  });

  it('lists the entries a member last changed in their data export', async () => {
    await write(sam, { date: localDay(), version: 0, weather: 'dry', note: 'Scaffold inspected.' });
    const exported = await json<{
      sections: { siteDiaryEntries: { worksite: string; weather: string; note: string }[] };
    }>(await call(`/api/v1/privacy/export?userId=${DEMO.supervisor}`, { cookie: admin }));
    expect(exported.sections.siteDiaryEntries).toMatchObject([
      { worksite: 'Harbour Lane 12 (demo)', weather: 'dry', note: 'Scaffold inspected.' },
    ]);
  });
});

describe('GET /worksites/:id/diary-period', () => {
  interface Period {
    siteLabel: string;
    days: {
      date: string;
      weather: string | null;
      note: string;
      companies: {
        employerName: string | null;
        people: number;
        workedMs: number;
        notStopped: number;
      }[];
    }[];
  }
  const period = (cookie: string, from: string, to: string, site = SITE.harbour) =>
    call(`/api/v1/worksites/${site}/diary-period?from=${from}&to=${to}`, { cookie });

  it('gives what was written and the people and hours per company, without a name', async () => {
    await env.DB.prepare('DELETE FROM time_events').run();
    const day = localDay(-2);
    await event(WORKER.robin, 'start', `${day}T07:00:00.000Z`, SITE.harbour);
    await event(WORKER.robin, 'stop', `${day}T10:00:00.000Z`, SITE.harbour);
    // The same person twice on a day counts once; another site does not count.
    await event(WORKER.robin, 'start', `${day}T11:00:00.000Z`, SITE.harbour);
    await event(WORKER.robin, 'stop', `${day}T13:00:00.000Z`, SITE.harbour);
    await event(WORKER.robin, 'start', `${day}T14:00:00.000Z`, SITE.yard);
    await event(WORKER.robin, 'stop', `${day}T15:00:00.000Z`, SITE.yard);
    await event(WORKER.kim, 'start', `${day}T08:00:00.000Z`, SITE.harbour);
    await event(WORKER.kim, 'stop', `${day}T09:30:00.000Z`, SITE.harbour);
    expect(
      (await write(admin, { date: day, version: 0, weather: 'rain', note: 'Roof closed' })).status,
    ).toBe(200);
    const names = (await json<Day>(await read(admin, day))).sessions.map((one) => ({
      worker: one.workerName,
      employer: one.employerName,
    }));

    const response = await period(admin, localDay(-3), localDay(-1));
    expect(response.status).toBe(200);
    const text = await response.text();
    const body = JSON.parse(text) as Period;
    expect(body.days.map((one) => one.date)).toEqual([localDay(-3), day, localDay(-1)]);
    expect(body.days[0]).toMatchObject({ weather: null, note: '', companies: [] });
    expect(body.days[1]).toMatchObject({ weather: 'rain', note: 'Roof closed' });
    // The same employers as the day itself shows.
    expect(new Set(body.days[1]?.companies.map((one) => one.employerName))).toEqual(
      new Set(names.map((one) => one.employer)),
    );
    const total = (pick: (one: Period['days'][number]['companies'][number]) => number): number =>
      (body.days[1]?.companies ?? []).reduce((sum, one) => sum + pick(one), 0);
    expect(total((one) => one.people)).toBe(2);
    expect(total((one) => one.workedMs)).toBe(6.5 * 3_600_000);
    expect(total((one) => one.notStopped)).toBe(0);
    for (const { worker } of names) expect(text).not.toContain(worker);
  });

  it('says how many had not stopped their work', async () => {
    await env.DB.prepare('DELETE FROM time_events').run();
    await event(WORKER.robin, 'start', new Date(Date.now() - 60_000).toISOString(), SITE.harbour);
    // Just after midnight the minute before belongs to yesterday.
    const body = await json<Period>(await period(admin, localDay(-1), localDay()));
    expect(body.days.flatMap((one) => one.companies)).toMatchObject([{ people: 1, notStopped: 1 }]);
  });

  it('gives a supervisor only the days on which they supervised the site', async () => {
    const whole = await json<Period>(await period(sam, localDay(-6), localDay()));
    expect(whole.days).toHaveLength(7);
    await env.DB.prepare(
      `UPDATE assignments SET starts_on = ?1, ends_on = ?2 WHERE worksite_id = ?3 AND site_role = 'supervisor'`,
    )
      .bind(localDay(-4), localDay(-2), SITE.harbour)
      .run();
    const part = await json<Period>(await period(sam, localDay(-6), localDay()));
    expect(part.days.map((one) => one.date)).toEqual([localDay(-4), localDay(-3), localDay(-2)]);
    expect((await period(sam, localDay(-1), localDay())).status).toBe(404);
    expect((await period(sam, localDay(-6), localDay(-5))).status).toBe(404);
    // The office reads every day.
    expect((await json<Period>(await period(admin, localDay(-6), localDay()))).days).toHaveLength(
      7,
    );
  });

  it('refuses workers, other sites and a period that is not one', async () => {
    expect((await call(`/api/v1/worksites/${SITE.harbour}/diary-period`)).status).toBe(401);
    expect((await period(robin, localDay(-1), localDay())).status).toBe(403);
    expect((await period(sam, localDay(-1), localDay(), SITE.yard)).status).toBe(404);
    expect((await period(admin, localDay(-1), localDay(), crypto.randomUUID())).status).toBe(404);
    for (const [from, to] of [
      [localDay(), localDay(1)],
      [localDay(), localDay(-1)],
      ['yesterday', localDay()],
      [localDay(-31), localDay()],
    ] as const)
      expect((await period(admin, from, to)).status).toBe(422);
    expect((await period(admin, localDay(-30), localDay())).status).toBe(200);
  });
});
