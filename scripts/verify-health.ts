/**
 * Post-deployment check: the health endpoint answers 200 with status "ok" and
 * an unknown API path answers a JSON 404. Retries briefly while the new
 * version propagates.
 *
 * With `--demo reviewer` or `--demo one-click`, it also checks that a demo installation offers
 * exactly that sign-in (ADR 0016): an authenticated demo with at least one provider and no
 * one-click members, so a configuration mistake fails the deployment instead of going unseen.
 *
 * Usage: node scripts/verify-health.ts https://flie.example.invalid [--demo reviewer|one-click]
 */
const base = (process.argv[2] ?? '').replace(/\/+$/, '');
const demoFlag = process.argv[3];
const demo = process.argv[4] ?? '';
const release = process.env['DEMO_RELEASE_SHA'] ?? '';
if (
  !/^https:\/\/[^/]+$/.test(base) ||
  (demoFlag !== undefined && (demoFlag !== '--demo' || !['reviewer', 'one-click'].includes(demo)))
) {
  console.error('Usage: node scripts/verify-health.ts https://<host> [--demo reviewer|one-click]');
  process.exit(2);
}

/** What a demo's sign-in methods must say, or null when they say it. */
/** Time the existing health requests through the full body read, with no extra probes. */
async function timedFetch(path: string): Promise<Response> {
  const started = performance.now();
  const response = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(10000) });
  // These endpoints have small bodies. Reconstruct the response for the existing checks.
  const body = await response.arrayBuffer();
  if (demoFlag !== undefined) {
    console.log(
      'Hosted API timing:',
      JSON.stringify({
        path,
        status: response.status,
        durationMs: Math.round(performance.now() - started),
      }),
    );
  }
  return new Response(body, {
    status: response.status,
    headers: response.headers,
  });
}

async function demoSignInProblem(): Promise<string | null> {
  if (demoFlag === undefined) return null;
  const response = await timedFetch('/api/v1/auth/methods');
  const methods = (await response.json()) as {
    demo?: unknown;
    demoSignIn?: unknown;
    providers?: unknown;
    development?: unknown;
  };
  const providers = Array.isArray(methods.providers) ? methods.providers.length : 0;
  if (methods.demo !== true || methods.demoSignIn !== demo || methods.development !== false)
    return `sign-in methods are not a ${demo} demo: ${JSON.stringify(methods)}`;
  if (demo === 'reviewer' && providers === 0) return 'the authenticated demo offers no provider';
  if (demo === 'one-click' && providers !== 0) return 'the one-click demo offers a provider';
  return null;
}

async function attempt(): Promise<string | null> {
  const health = await timedFetch('/api/v1/health');
  const body = (await health.json()) as { status?: unknown };
  if (health.status !== 200 || body.status !== 'ok') return `health returned HTTP ${health.status}`;
  if (release !== '' && health.headers.get('x-flie-release') !== release)
    return 'deployed release does not match the requested commit';
  const missing = await timedFetch('/api/v1/__deployment_check__');
  if (missing.status !== 404 || !(missing.headers.get('content-type') ?? '').includes('json')) {
    return `unknown API path returned HTTP ${missing.status}`;
  }
  return demoSignInProblem();
}

let lastError = 'no attempt made';
for (let tries = 0; tries < 10; tries += 1) {
  try {
    const failure = await attempt();
    if (failure === null) {
      console.log(`Healthy: ${base}`);
      process.exit(0);
    }
    lastError = failure;
  } catch (error: unknown) {
    lastError = error instanceof Error ? error.message : String(error);
  }
  await new Promise((resolve) => setTimeout(resolve, 3000));
}
console.error(`Deployment check failed: ${lastError}`);
process.exit(1);
