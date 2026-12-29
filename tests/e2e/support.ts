import {
  expect,
  request as apiRequest,
  type APIRequestContext,
  type ConsoleMessage,
  type Frame,
  type Page,
  type Request,
} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

/**
 * The day in Belgium, some days from today. Flie shows the Belgian day; the UTC day is still
 * yesterday in the first hour or two after midnight, and on a Monday that is another week.
 */
export function belgianDay(offset = 0): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
    Date.now() + offset * 86_400_000,
  );
}

export function collectProblems(page: Page): string[] {
  const problems: string[] = [];
  page.on('console', (message: ConsoleMessage) => {
    if (message.type() === 'error') problems.push(message.text());
  });
  page.on('pageerror', (error) => problems.push(error.message));
  return problems;
}

/**
 * Waits until the service worker holds the whole app, some four hundred files. Until then a page
 * that goes offline may miss one, and a loaded machine answers other requests too late. Only for a
 * context that goes offline: give the others no service worker, so they do not download it all.
 */
export async function installedForOffline(page: Page): Promise<void> {
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
}

/** Signs in with a synthetic demo account through the local development sign-in. */
/**
 * Signs in as the demo member whose name matches, through the same development endpoints as the
 * sign-in page's buttons, then opens Today. Loading the app once instead of twice saves about a
 * fifth of the CPU of a sign-in; offline.spec.ts clicks the page's buttons, and the accessibility
 * tests scan it.
 */
export async function signInAs(page: Page, name: RegExp): Promise<void> {
  await page.goto('/api/v1/health');
  await page.evaluate(
    async ({ source, flags }) => {
      const pattern = new RegExp(source, flags);
      const listed = await fetch('/api/v1/dev/members');
      if (!listed.ok) throw new Error(`Listing the demo members failed: ${String(listed.status)}`);
      const { members } = (await listed.json()) as {
        members: { id: string; displayName: string }[];
      };
      const member = members.find((candidate) => pattern.test(candidate.displayName));
      if (member === undefined) throw new Error(`No demo member matches ${pattern.source}`);
      const response = await fetch('/api/v1/dev/sign-in', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ userId: member.id }),
      });
      if (!response.ok) throw new Error(`Signing in failed: ${String(response.status)}`);
    },
    { source: name.source, flags: name.flags },
  );
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Hello', {
    timeout: FIRST_SCREEN_TIMEOUT_MS,
  });
}

/**
 * How long the first screen after signing in may take. A new browser context starts with no
 * cache, so this one wait covers parsing the whole first download (about 300 kB of scripts), the
 * signed-in pages' messages and Today's chunk, and Today's first requests to a `wrangler dev`
 * server. Measured over 314 sign-ins on a 4-core machine with a load average of 17 to 31: half
 * took under 0.9 s, one in ten over 3.4 s, the slowest 4.2 s, close to the 5 s every other
 * expectation keeps; other checks on the same machine pushed it past that. Later screens reuse
 * what this one loaded, so only this wait gets the longer limit.
 *
 * Where a test allows the service worker, this wait also covers saving the whole app, about 300
 * files: on localhost Angular's worker takes over the page and answers nothing before that is done
 * (elsewhere it saves in the background). With 300 ms per file no first screen came within 20 s,
 * and on a slow spell of a CI runner four tests in a row ran out of 20 s.
 */
export const FIRST_SCREEN_TIMEOUT_MS = 40_000;

const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'];
/** axe-core as @axe-core/playwright ships it, so both always run the same version. */
const axeSource = readFileSync(
  createRequire(createRequire(import.meta.url).resolve('@axe-core/playwright')).resolve(
    'axe-core/axe.min.js',
  ),
  'utf8',
);

interface AxeViolation {
  readonly id: string;
  readonly help: string;
  readonly nodes: readonly { readonly target: readonly unknown[] }[];
}

/**
 * Runs axe-core in the page itself. AxeBuilder does the same, but merges each frame's results in a
 * new blank page afterwards, which took about 350 ms a scan against about 100 ms. That merge only
 * matters for pages with frames, so a page with one still goes through AxeBuilder.
 */
async function axeViolations(page: Page): Promise<readonly AxeViolation[]> {
  if (page.frames().length > 1) {
    return (await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze()).violations;
  }
  if (!(await page.evaluate(() => 'axe' in window))) await page.evaluate(axeSource);
  return page.evaluate(async (tags) => {
    const axe = (
      window as unknown as {
        axe: {
          run: (context: Document, options: unknown) => Promise<{ violations: AxeViolation[] }>;
        };
      }
    ).axe;
    const results = await axe.run(document, { runOnly: { type: 'tag', values: tags } });
    return results.violations.map(({ id, help, nodes }) => ({
      id,
      help,
      nodes: nodes.map(({ target }) => ({ target })),
    }));
  }, AXE_TAGS);
}

export async function expectNoAxeViolations(page: Page): Promise<void> {
  // Content scrolls under the sticky top bar and the fixed tab bar, which is expected. Axe would
  // count a button half under a bar as too small, depending only on where the page was scrolled
  // and on the fonts installed, so the bars join the normal flow while it scans.
  const unpin = await page.addStyleTag({
    content: '.topbar, .tabbar { position: static !important; }',
  });
  const violations = await axeViolations(page);
  await unpin.evaluate((element) => {
    (element as Element).remove();
  });
  expect(
    violations.map(
      (violation) =>
        `${violation.id}: ${violation.help} (${violation.nodes.length}): ${violation.nodes
          .map((node) => node.target.join(' '))
          .join(', ')}`,
    ),
  ).toEqual([]);
}

/** Opens a destination that sits behind the tab bar's "More" menu. */
export async function openFromMore(page: Page, name: string): Promise<void> {
  const nav = page.getByRole('navigation', { name: 'Main' });
  await nav.getByRole('button', { name: 'More' }).click();
  await nav.getByRole('link', { name }).click();
}

/**
 * Opens `path` and waits until its first heading shows and the new document has had no open
 * request for `quietMs`. It is what `waitForLoadState('networkidle')` checks, with a shorter
 * window than that fixed 500 ms: a request that a response leads to starts well within it.
 * Requests the previous document left open are not counted, as they are never reported finished.
 */
export async function openSettled(page: Page, path: string, quietMs = 150): Promise<void> {
  const open = new Set<Request>();
  let committed = false;
  const onNavigated = (frame: Frame): void => {
    if (frame !== page.mainFrame()) return;
    open.clear();
    committed = true;
  };
  const onRequest = (request: Request): void => {
    if (committed) open.add(request);
  };
  const onDone = (request: Request): void => {
    open.delete(request);
  };
  page.on('framenavigated', onNavigated);
  page.on('request', onRequest);
  page.on('requestfinished', onDone);
  page.on('requestfailed', onDone);
  try {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const deadline = Date.now() + 30_000;
    let quietSince: number | null = null;
    for (;;) {
      if (open.size > 0) quietSince = null;
      else quietSince ??= Date.now();
      if (quietSince !== null && Date.now() - quietSince >= quietMs) break;
      if (Date.now() > deadline) {
        throw new Error(`requests still open: ${[...open].map((r) => r.url()).join(', ')}`);
      }
      await page.waitForTimeout(20);
    }
  } finally {
    page.off('framenavigated', onNavigated);
    page.off('request', onRequest);
    page.off('requestfinished', onDone);
    page.off('requestfailed', onDone);
  }
  if (process.env['E2E_SETTLE_AUDIT'] !== undefined) {
    const before = await page.evaluate(() => document.body.innerHTML.length);
    let started = 0;
    const count = (): void => {
      started += 1;
    };
    page.on('request', count);
    await page.waitForTimeout(1000);
    page.off('request', count);
    const after = await page.evaluate(() => document.body.innerHTML.length);
    console.log(
      `SETTLE-AUDIT ${page.url()} requestsAfter=${String(started)} domChange=${String(after - before)}`,
    );
  }
}

/** The company choices of what a worker's phone shows (ADR 0045 amendment, 6 December 2026). */
export const WORKER_SCREENS = [
  'workerExpenseReceipts',
  'workerTimeOff',
  'workerSnags',
  'workerTrips',
  'workerMaterials',
  'workerSignature',
  'workerDeliveries',
  'workerVehiclePapers',
  'workerEnergyPhoto',
  'workerProductSheets',
  'workerServiceJobs',
  'workerOwnItems',
  'workerOwnTravel',
  'workerSignRounds',
  'workerOwnSupplements',
  'workerTripCorrections',
] as const;

/**
 * Runs `use` with an API request context signed in as the seeded company's administrator, with
 * its own session, so a page's session is untouched. `headers` carries the session cookie.
 */
export async function asAdmin<T>(
  baseURL: string | undefined,
  use: (api: APIRequestContext, headers: Record<string, string>) => Promise<T>,
): Promise<T> {
  if (baseURL === undefined) throw new Error('No base URL');
  const api = await apiRequest.newContext({ baseURL, extraHTTPHeaders: { origin: baseURL } });
  try {
    const { members } = (await (await api.get('/api/v1/dev/members')).json()) as {
      members: { id: string; displayName: string; role: string }[];
    };
    const admin = members.find((member) => member.role === 'admin');
    if (admin === undefined) throw new Error('No administrator in the seed');
    const signedIn = await api.post('/api/v1/dev/sign-in', { data: { userId: admin.id } });
    expect(signedIn.ok()).toBe(true);
    // The session cookie is Secure, which a plain-HTTP request context does not send back, so
    // the cookies are passed on by hand.
    const cookie = signedIn
      .headersArray()
      .filter((header) => header.name.toLowerCase() === 'set-cookie')
      .map((header) => header.value.split(';')[0])
      .join('; ');
    return await use(api, { cookie });
  } finally {
    await api.dispose();
  }
}

/**
 * Sets the worker-screen choices as the seeded company's administrator. A new installation has
 * all six off; tests of a worker feature switch them on first. The database goes back to the
 * seed with the next file.
 */
export async function setWorkerScreens(baseURL: string | undefined, on: boolean): Promise<void> {
  await setCompanyChoices(baseURL, Object.fromEntries(WORKER_SCREENS.map((key) => [key, on])));
}

/** Saves some of the company's choices as its administrator, leaving the others as they are. */
export async function setCompanyChoices(
  baseURL: string | undefined,
  values: Readonly<Record<string, unknown>>,
): Promise<void> {
  await asAdmin(baseURL, async (api, headers) => {
    const read = await api.get('/api/v1/company-choices', { headers });
    expect(read.status(), await read.text()).toBe(200);
    const body: Record<string, unknown> = { ...((await read.json()) as Record<string, unknown>) };
    delete body['changes'];
    Object.assign(body, values);
    const saved = await api.put('/api/v1/company-choices', { data: body, headers });
    expect(saved.status(), await saved.text()).toBe(200);
  });
}
