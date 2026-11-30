import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { D1TimeStore } from '../../src/worker/adapters/d1-time-store';
import { DEMO, resetDatabase } from '../support/api';

// Robin Worker and the Harbour site from the synthetic demo seed.
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

/** Inserts finished shifts with a pending site, each linked later; returns the start event ids. */
async function seedLinkedStarts(count: number): Promise<string[]> {
  const ids: string[] = [];
  const statements: D1PreparedStatement[] = [];
  for (let index = 0; index < count; index += 1) {
    const id = crypto.randomUUID();
    ids.push(id);
    const day = new Date(Date.UTC(2026, 0, 5 + index)).toISOString().slice(0, 10);
    statements.push(
      env.DB.prepare(
        "INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, 'start', ?, ?, NULL, ?)",
      ).bind(
        id,
        ROBIN,
        2 * index + 1,
        `${day}T07:00:00.000Z`,
        `${day}T07:00:00.000Z`,
        DEMO.employee,
      ),
      env.DB.prepare(
        "INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, 'stop', ?, ?, NULL, ?)",
      ).bind(
        crypto.randomUUID(),
        ROBIN,
        2 * index + 2,
        `${day}T15:00:00.000Z`,
        `${day}T15:00:00.000Z`,
        DEMO.employee,
      ),
      env.DB.prepare(
        "INSERT INTO time_corrections (id, event_id, kind, worksite_id, actor_user_id, reason, created_at) VALUES (?, ?, 'link-site', ?, ?, '', ?)",
      ).bind(crypto.randomUUID(), id, HARBOUR, DEMO.supervisor, `${day}T16:00:00.000Z`),
    );
  }
  await env.DB.batch(statements);
  return ids;
}

describe('D1 time store, whole-crew reads', () => {
  beforeEach(async () => {
    await resetDatabase();
  });

  it('finds the site links of more events than one statement can bind', async () => {
    const ids = await seedLinkedStarts(130);
    const links = await new D1TimeStore(env.DB).siteLinksFor(ids);
    expect(new Set(links.map((link) => link.eventId))).toEqual(new Set(ids));
  });

  it("returns each worker's last event and last start", async () => {
    const ids = await seedLinkedStarts(3);
    const latest = await new D1TimeStore(env.DB).latestEventsForAll();
    const robin = latest.filter((event) => event.workerId === ROBIN);
    expect(robin.map((event) => [event.type, event.sequence])).toEqual([
      ['start', 5],
      ['stop', 6],
    ]);
    expect(robin[0]?.id).toBe(ids[2]);
  });

  it('reads only starts without a site, and only inside the interval', async () => {
    await seedLinkedStarts(4);
    const starts = await new D1TimeStore(env.DB).startsWithoutSiteBetweenForAll(
      '2026-01-06T00:00:00.000Z',
      '2026-01-08T00:00:00.000Z',
    );
    expect(starts.map((event) => event.occurredAt)).toEqual([
      '2026-01-06T07:00:00.000Z',
      '2026-01-07T07:00:00.000Z',
    ]);
  });
});
