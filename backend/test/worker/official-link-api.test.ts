import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

// BE2, first slice: the official Check In and Out at Work link per worksite
// (decision D-bc8847cb-6945-48fe-90cf-5231e77fe3f3). Synthetic links only; nothing is opened.

const SITE = {
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
};
const LINK = 'https://checkinout.socialsecurity.be/?example=synthetic-declaration';

async function version(cookie: string, id: string): Promise<number> {
  return (await json<{ version: number }>(await call(`/api/v1/worksites/${id}`, { cookie })))
    .version;
}

async function setLink(cookie: string, id: string, link: unknown): Promise<Response> {
  return call(`/api/v1/worksites/${id}`, {
    method: 'PATCH',
    cookie,
    body: { officialAttendanceUrl: link, version: await version(await signIn(DEMO.admin), id) },
  });
}

let admin = '';

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

describe('official attendance link per worksite', () => {
  it('is unset by default, and an administrator stores, shows and clears it', async () => {
    const site = await json<{ officialAttendanceUrl: string | null }>(
      await call(`/api/v1/worksites/${SITE.harbour}`, { cookie: admin }),
    );
    expect(site.officialAttendanceUrl).toBeNull();

    const saved = await setLink(admin, SITE.harbour, LINK);
    expect(saved.status).toBe(200);
    expect(await json(saved)).toMatchObject({ officialAttendanceUrl: LINK });

    const cleared = await setLink(admin, SITE.harbour, null);
    expect(await json(cleared)).toMatchObject({ officialAttendanceUrl: null });
  });

  it('accepts only an HTTPS address on the government service host', async () => {
    const refused: [unknown, string][] = [
      ['http://checkinout.socialsecurity.be/', 'https'],
      ['javascript:alert(1)', 'https'],
      ['not a link', 'https'],
      ['https://someone@checkinout.socialsecurity.be/', 'https'],
      ['https://checkinout.socialsecurity.be:8443/', 'https'],
      ['https://checkinout.socialsecurity.be.example.invalid/', 'host'],
      ['https://example.invalid/checkinout.socialsecurity.be', 'host'],
      ['https://www.socialsecurity.be/', 'host'],
      [`https://checkinout.socialsecurity.be/?q=${'x'.repeat(500)}`, 'length'],
      [42, 'type'],
    ];
    for (const [link, reason] of refused) {
      const response = await setLink(admin, SITE.harbour, link);
      expect(response.status, String(link)).toBe(422);
      expect(await json(response)).toMatchObject({ field: 'officialAttendanceUrl', reason });
    }
    // Nothing was stored by the refusals.
    const site = await json<{ officialAttendanceUrl: string | null }>(
      await call(`/api/v1/worksites/${SITE.harbour}`, { cookie: admin }),
    );
    expect(site.officialAttendanceUrl).toBeNull();
  });

  it('can be set only by administrators', async () => {
    for (const userId of [DEMO.supervisor, DEMO.employee]) {
      const response = await setLink(await signIn(userId), SITE.harbour, LINK);
      expect(response.status).toBe(403);
    }
  });

  it('reaches the worker only for their own assigned site, as the address does', async () => {
    await setLink(admin, SITE.harbour, LINK);
    await setLink(admin, SITE.yard, 'https://checkinout.socialsecurity.be/?example=other-site');
    const worker = await signIn(DEMO.employee);
    const day = await json<{
      assignments: { worksite: { id: string; officialAttendanceUrl: string | null } }[];
    }>(await call('/api/v1/me/day', { cookie: worker }));
    expect(day.assignments.map((a) => [a.worksite.id, a.worksite.officialAttendanceUrl])).toEqual([
      [SITE.harbour, LINK],
    ]);
    // Company site labels never carry it, and an unassigned site stays out of reach.
    const labels = await call('/api/v1/site-labels', { cookie: worker });
    expect(await labels.text()).not.toContain('checkinout');
    expect((await call(`/api/v1/worksites/${SITE.yard}`, { cookie: worker })).status).not.toBe(
      200,
    );
  });
});
