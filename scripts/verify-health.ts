/**
 * Post-deployment check: the health endpoint answers 200 with status "ok" and
 * an unknown API path answers a JSON 404. Retries briefly while the new
 * version propagates.
 *
 * Usage: node scripts/verify-health.ts https://flie.example.invalid
 */
const base = (process.argv[2] ?? '').replace(/\/+$/, '');
if (!/^https:\/\/[^/]+$/.test(base)) {
  console.error('Usage: node scripts/verify-health.ts https://<host>');
  process.exit(2);
}

async function attempt(): Promise<string | null> {
  const health = await fetch(`${base}/api/v1/health`);
  const body = (await health.json()) as { status?: unknown };
  if (health.status !== 200 || body.status !== 'ok') return `health returned HTTP ${health.status}`;
  const missing = await fetch(`${base}/api/v1/__deployment_check__`);
  if (missing.status !== 404 || !(missing.headers.get('content-type') ?? '').includes('json')) {
    return `unknown API path returned HTTP ${missing.status}`;
  }
  return null;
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
