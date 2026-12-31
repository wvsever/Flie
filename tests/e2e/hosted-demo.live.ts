import { expect, test } from '@playwright/test';

async function identityToken(): Promise<string> {
  const endpoint = process.env['ACTIONS_ID_TOKEN_REQUEST_URL'];
  const requestToken = process.env['ACTIONS_ID_TOKEN_REQUEST_TOKEN'];
  if (!endpoint || !requestToken) throw new Error('GitHub Actions OIDC permission is required.');
  const url = new URL(endpoint);
  url.searchParams.set('audience', 'flie-demo-reviewer');
  const response = await fetch(url, { headers: { authorization: `Bearer ${requestToken}` } });
  if (!response.ok) throw new Error(`GitHub OIDC returned HTTP ${String(response.status)}`);
  const result = (await response.json()) as { value?: string };
  if (!result.value) throw new Error('GitHub OIDC returned no token.');
  // Mask the credential in the runner log; never save headers, storage state or traces.
  process.stdout.write(`::add-mask::${result.value}\n`);
  return result.value;
}

test('hosted demo authentication, personas and read-only role boundaries', async ({
  page,
  context,
  baseURL,
}, testInfo) => {
  // A new release's first pages can be slow (cold start), so page loads wait up to 15 seconds.
  test.setTimeout(90_000);
  await page.addInitScript(() => {
    localStorage.setItem('flie.language', 'en');
  });
  const methods = await context.request.get('/api/v1/auth/methods');
  expect(methods.status()).toBe(200);
  expect(await methods.json()).toMatchObject({
    demo: true,
    demoSignIn: 'reviewer',
    development: false,
    developmentReviewer: false,
  });
  const denied = await context.request.post('/api/v1/demo/ci-sign-in', {
    headers: { authorization: 'Bearer invalid' },
  });
  expect(denied.status()).toBe(401);
  expect((await context.request.get('/api/v1/demo/personas')).status()).toBe(401);
  expect((await context.request.post('/api/v1/dev/reviewer')).status()).toBe(404);

  const signInStarted = performance.now();
  await page.goto('/sign-in');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Try Flie', {
    timeout: 15_000,
  });
  const signInReadyMs = Math.round(performance.now() - signInStarted);
  const navigation = await page.evaluate(() => {
    const entry = performance.getEntriesByType('navigation')[0];
    if (!(entry instanceof PerformanceNavigationTiming)) return null;
    return {
      ttfbMs: Math.round(entry.responseStart - entry.requestStart),
      domContentLoadedMs: Math.round(entry.domContentLoadedEventEnd),
      transferBytes: entry.transferSize,
    };
  });
  console.log('Hosted sign-in timing:', JSON.stringify({ signInReadyMs, navigation }));
  await page.screenshot({ path: testInfo.outputPath('sign-in.png'), fullPage: true });

  const token = await identityToken();
  const exchangeStarted = performance.now();
  const signedIn = await context.request.post('/api/v1/demo/ci-sign-in', {
    headers: { authorization: `Bearer ${token}` },
  });
  expect(signedIn.status()).toBe(204);
  console.log('Hosted OIDC exchange ms:', Math.round(performance.now() - exchangeStarted));
  const session = await context.request.get('/api/v1/session');
  expect(await session.json()).toMatchObject({ user: null, demo: { reviewer: true } });
  expect((await context.request.get('/api/v1/members')).status()).toBe(401);

  // The public demo is shared. Only change the reviewer's own persona and session, not
  // business records. Reload the page for each role to exercise the real browser navigation.
  const list = (await (await context.request.get('/api/v1/demo/personas')).json()) as {
    personas: { id: string; displayName: string; role: string }[];
  };
  for (const [role, label] of [
    ['employee', 'Worker'],
    ['supervisor', 'Supervisor'],
    ['admin', 'Administrator'],
  ] as const) {
    const persona = list.personas.find((person) => person.role === role);
    if (persona === undefined) throw new Error(`Demo has no active ${role} persona`);
    await page.goto('/persona');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Choose who to be', {
      timeout: 15_000,
    });
    await page.getByText(label, { exact: true }).click();
    const personaStarted = performance.now();
    await page
      .getByRole('button', { name: `Continue as ${persona.displayName}, ${label}` })
      .click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Hello', {
      timeout: 15_000,
    });
    console.log(
      'Hosted persona ready:',
      JSON.stringify({ role, durationMs: Math.round(performance.now() - personaStarted) }),
    );
    expect(await (await context.request.get('/api/v1/session')).json()).toMatchObject({
      user: { id: persona.id, role },
    });
    if (role === 'employee')
      expect((await context.request.get('/api/v1/members')).status()).toBe(403);
    if (role === 'admin') expect((await context.request.get('/api/v1/members')).status()).toBe(200);
    await page.screenshot({ path: testInfo.outputPath(`${role}.png`), fullPage: true });
  }
  const replay = await context.request.post('/api/v1/demo/ci-sign-in', {
    headers: { authorization: `Bearer ${token}`, origin: baseURL ?? '' },
  });
  expect(replay.status()).toBe(401);
  const out = await context.request.delete('/api/v1/session', {
    headers: { origin: baseURL ?? '' },
  });
  expect(out.status()).toBe(204);
  expect(await (await context.request.get('/api/v1/session')).json()).toEqual({ user: null });
});
