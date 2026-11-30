import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import seedSql from '../../../database/seed/demo.sql?raw';
import worker from '../../src/worker/index';
import { seedStatements } from '../../src/worker/demo';
import {
  DEMO,
  call,
  json,
  resetDatabase,
  signIn,
  workerEnv,
  type EnvOverrides,
} from '../support/api';

// A public demo is reached on its own host, never on loopback, and has no development flag.
const DEMO_HOST = 'https://flie-demo.example.invalid';
const DEMO_ENV: EnvOverrides = { DEMO_MODE: 'public-demo', DEV_SIGN_IN: undefined };
const ONE_PROVIDER: EnvOverrides = {
  ...DEMO_ENV,
  OIDC_ISSUER: 'https://id.example.invalid',
  OIDC_CLIENT_ID: 'synthetic-client',
};

function demoCall(
  path: string,
  options: Parameters<typeof call>[1] = {},
  overrides: EnvOverrides = DEMO_ENV,
): Promise<Response> {
  return call(path, { origin: DEMO_HOST, ...options, env: { ...overrides, ...options.env } });
}

async function demoSignIn(userId: string): Promise<string> {
  const response = await demoCall('/api/v1/dev/sign-in', { method: 'POST', body: { userId } });
  expect(response.status).toBe(204);
  return (response.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
}

async function runNightly(overrides: EnvOverrides): Promise<void> {
  const controller = { scheduledTime: Date.now(), cron: '17 3 * * *', noRetry: () => undefined };
  await worker.scheduled(controller, workerEnv(overrides));
}

beforeEach(resetDatabase);

describe('public demo sign-in', () => {
  it('reports demo mode and lists the active synthetic members on a public host', async () => {
    expect(await json(await demoCall('/api/v1/auth/methods'))).toEqual({
      oidc: false,
      providers: [],
      development: false,
      demo: true,
    });
    const { members } = await json<{ members: { id: string; role: string }[] }>(
      await demoCall('/api/v1/dev/members'),
    );
    // In the order people were added (the seed's order), so a demo can put its guide's people first.
    expect(members.map((member) => member.id)).toEqual([
      DEMO.admin,
      DEMO.supervisor,
      DEMO.employee,
    ]);
  });

  it('signs in as a worker who then sees only their own records', async () => {
    const worker = await demoSignIn(DEMO.employee);
    expect(await json(await demoCall('/api/v1/session', { cookie: worker }))).toMatchObject({
      user: { id: DEMO.employee, role: 'employee' },
    });
    expect((await demoCall('/api/v1/members', { cookie: worker })).status).toBe(403);
  });

  it('refuses a deactivated member', async () => {
    const response = await demoCall('/api/v1/dev/sign-in', {
      method: 'POST',
      body: { userId: DEMO.deactivated },
    });
    expect(response.status).toBe(403);
  });

  it('stays off without the exact flag value', async () => {
    for (const value of [undefined, 'enabled', 'true', 'PUBLIC-DEMO']) {
      const overrides: EnvOverrides = { DEMO_MODE: value, DEV_SIGN_IN: undefined };
      expect((await demoCall('/api/v1/dev/members', {}, overrides)).status).toBe(404);
      const response = await demoCall(
        '/api/v1/dev/sign-in',
        { method: 'POST', body: { userId: DEMO.admin } },
        overrides,
      );
      expect(response.status).toBe(404);
    }
  });

  it('stays off when a sign-in provider is configured, so a real installation never opens up', async () => {
    expect(await json(await demoCall('/api/v1/auth/methods', {}, ONE_PROVIDER))).toMatchObject({
      oidc: true,
      demo: false,
    });
    expect((await demoCall('/api/v1/dev/members', {}, ONE_PROVIDER)).status).toBe(404);
    const response = await demoCall(
      '/api/v1/dev/sign-in',
      { method: 'POST', body: { userId: DEMO.admin } },
      ONE_PROVIDER,
    );
    expect(response.status).toBe(404);
  });

  it('still refuses cross-site sign-in requests', async () => {
    const response = await demoCall('/api/v1/dev/sign-in', {
      method: 'POST',
      body: { userId: DEMO.admin },
      headers: { 'sec-fetch-site': 'cross-site' },
    });
    expect(response.status).toBe(403);
  });
});

describe('features the public demo turns off', () => {
  it('refuses invitations, even for an administrator', async () => {
    const admin = await demoSignIn(DEMO.admin);
    const response = await demoCall('/api/v1/invitations', {
      method: 'POST',
      cookie: admin,
      body: { displayName: 'Invented Person', role: 'employee' },
    });
    expect(response.status).toBe(403);
    expect(await json(response)).toMatchObject({ reason: 'demo-disabled' });
    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM invitations').first('n')).toBe(0);
  });

  it('refuses photo uploads before reading the body', async () => {
    const worker = await demoSignIn(DEMO.employee);
    const response = await demoCall(
      '/api/v1/work-orders/00000000-0000-4000-8000-000000000001/photos/00000000-0000-4000-8000-000000000002',
      {
        method: 'PUT',
        cookie: worker,
        headers: { 'content-type': 'image/jpeg' },
        body: 'synthetic bytes',
      },
    );
    expect(response.status).toBe(403);
    expect(await json(response)).toMatchObject({ reason: 'demo-disabled' });
  });

  it('keeps invitations working outside demo mode', async () => {
    const admin = await signIn(DEMO.admin);
    const response = await call('/api/v1/invitations', {
      method: 'POST',
      cookie: admin,
      body: { displayName: 'Invented Person', role: 'employee' },
    });
    expect(response.status).toBe(201);
  });
});

describe('nightly demo reset', () => {
  it('splits the seed into whole statements', () => {
    const statements = seedStatements(seedSql);
    expect(statements).toHaveLength(10);
    for (const statement of statements) expect(statement).toMatch(/^(INSERT|UPDATE) /);
  });

  it('restores the synthetic seed and deletes every stored object and session', async () => {
    const admin = await demoSignIn(DEMO.admin);
    await env.DB.prepare(
      `UPDATE company_settings SET display_name = 'Changed by a reviewer'`,
    ).run();
    await env.DB.prepare(`DELETE FROM assignments`).run();
    await env.FILES.put('photos/synthetic-object', 'synthetic bytes');

    await runNightly(DEMO_ENV);

    expect(
      await env.DB.prepare('SELECT display_name FROM company_settings').first('display_name'),
    ).toBe('Flie Demo');
    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM assignments').first('n')).toBe(4);
    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM sessions').first('n')).toBe(0);
    expect((await env.FILES.list()).objects).toHaveLength(0);
    expect(await json(await demoCall('/api/v1/session', { cookie: admin }))).toEqual({
      user: null,
    });
    // Migrations stay recorded, so the next deployment does not re-apply them.
    expect(
      await env.DB.prepare(
        "SELECT COUNT(*) AS n FROM sqlite_master WHERE name = 'company_settings'",
      ).first('n'),
    ).toBe(1);
  });

  it('never resets an installation that is not a public demo', async () => {
    await env.DB.prepare(`UPDATE company_settings SET display_name = 'Real company'`).run();
    await env.FILES.put('photos/synthetic-object', 'synthetic bytes');
    await runNightly({ DEMO_MODE: undefined });
    await runNightly(ONE_PROVIDER);
    expect(
      await env.DB.prepare('SELECT display_name FROM company_settings').first('display_name'),
    ).toBe('Real company');
    expect((await env.FILES.list()).objects).toHaveLength(1);
    await env.FILES.delete('photos/synthetic-object');
  });
});

describe('a free demo without a photo bucket', () => {
  const NO_BUCKET: EnvOverrides = { ...DEMO_ENV, FILES: undefined };

  it('signs in, shows work orders and resets nightly without R2', async () => {
    const supervisor = await demoCall(
      '/api/v1/dev/sign-in',
      { method: 'POST', body: { userId: DEMO.supervisor } },
      NO_BUCKET,
    );
    expect(supervisor.status).toBe(204);
    const cookie = (supervisor.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
    const today = await demoCall('/api/v1/session', { cookie }, NO_BUCKET);
    expect(await json(today)).toMatchObject({ user: { id: DEMO.supervisor } });

    await env.DB.prepare(
      `UPDATE company_settings SET display_name = 'Changed by a reviewer'`,
    ).run();
    await runNightly(NO_BUCKET);
    expect(
      await env.DB.prepare('SELECT display_name FROM company_settings').first('display_name'),
    ).toBe('Flie Demo');
  });

  it('refuses a photo upload with no-photo-storage outside demo mode, storing nothing', async () => {
    const worker = await signIn(DEMO.employee);
    const response = await call(
      '/api/v1/work-orders/00000000-0000-4000-8000-000000000001/photos/00000000-0000-4000-8000-000000000002',
      {
        method: 'PUT',
        cookie: worker,
        headers: { 'content-type': 'image/jpeg' },
        body: 'synthetic bytes',
        env: { FILES: undefined },
      },
    );
    expect(response.status).toBe(503);
    expect(await json(response)).toMatchObject({ reason: 'no-photo-storage' });
    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM work_order_photos').first('n')).toBe(0);
  });
});
