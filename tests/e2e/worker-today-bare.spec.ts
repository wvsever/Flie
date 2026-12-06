import { expect, test, type Locator, type Page } from './fixtures';
import { firstPort, resetDatabase } from './servers';
import { asAdmin, expectNoAxeViolations, signInAs } from './support';

// What a worker with nothing but a plan sees on Today, locked in (AGENTS.md "Worker screens stay
// simple", ADR 0045 amendment of 6 December 2026). The worker has planned shifts and nothing else:
// no work order, vehicle, crew message, permit, safety course, CIaO duty, receipt or absence, and
// all six worker-screen choices off. Any new card on this screen makes the first test fail.

/**
 * The page's top-level regions, by accessible name, for a bare worker. A new card belongs behind
 * a company choice (Settings → Company choices) or a data condition, never here by default.
 */
const BARE_TODAY_REGIONS = ['Working time', 'Your plan'];

const ROBIN_WORKER_ID = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const HARBOUR_LANE_12_ID = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
/** Today and the next four days: five shifts, more than the three Today lists before Show all. */
const PLANNED_DAYS = 5;

function brusselsToday(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(new Date());
}

function addDays(iso: string, days: number): string {
  const date = new Date(`${iso}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/**
 * Whether Today offers "Hand in this week" once hours are recorded today (time-card.ts, handInDue):
 * from the last planned day of the week. The plan runs from today for five days, so today is the
 * last planned day of its week only on a Sunday. Before any hours today the button never shows.
 */
function handInDueToday(today: string): boolean {
  return new Date(`${today}T12:00:00Z`).getUTCDay() === 0;
}

/** Publishes shifts for Robin Worker at Harbour Lane 12 from today, through the API. */
async function planShifts(baseURL: string | undefined, today: string): Promise<void> {
  await asAdmin(baseURL, async (api, headers) => {
    for (let index = 0; index < PLANNED_DAYS; index += 1) {
      const added = await api.post('/api/v1/plan/shifts', {
        headers,
        data: {
          id: crypto.randomUUID(),
          workerId: ROBIN_WORKER_ID,
          worksiteId: HARBOUR_LANE_12_ID,
          date: addDays(today, index),
          startsAt: '07:00',
          endsAt: '16:00',
        },
      });
      expect(added.status(), await added.text()).toBe(201);
    }
    const plan = await api.get(`/api/v1/plan?from=${today}&to=${today}`, { headers });
    expect(plan.status(), await plan.text()).toBe(200);
    const { latestRevision } = (await plan.json()) as {
      latestRevision: { number: number } | null;
    };
    const published = await api.post('/api/v1/plan/publish', {
      headers,
      data: { mutationId: crypto.randomUUID(), basedOn: latestRevision?.number ?? null },
    });
    expect(published.status(), await published.text()).toBe(201);
  });
}

/** The visible top-level regions and cards in the page's main area, by accessible name. */
async function topLevelRegions(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const main = document.querySelector('main');
    if (main === null) return ['(no main)'];
    const selector = 'section, aside, [role="region"], [role="complementary"], .card';
    const visible = (element: Element): boolean => {
      const box = element.getBoundingClientRect();
      return box.width > 0 && box.height > 0 && getComputedStyle(element).visibility !== 'hidden';
    };
    const nameOf = (element: Element): string => {
      const label = element.getAttribute('aria-label');
      if (label !== null && label.trim() !== '') return label.trim();
      const ids = element.getAttribute('aria-labelledby');
      if (ids !== null) {
        const text = ids
          .split(/\s+/)
          .map((id) => document.getElementById(id)?.textContent.trim() ?? '')
          .join(' ')
          .trim();
        if (text !== '') return text;
      }
      return `(unnamed <${element.tagName.toLowerCase()} class="${element.className}">)`;
    };
    return [...main.querySelectorAll(selector)]
      .filter(visible)
      .filter((element) => element.parentElement?.closest(selector) === null)
      .map(nameOf);
  });
}

async function startBox(page: Page): Promise<{ y: number; bottom: number }> {
  const start = page.getByRole('button', { name: 'Start work' });
  await expect(start).toBeVisible();
  const box = await start.boundingBox();
  if (box === null) throw new Error('Start work has no box');
  return { y: Math.round(box.y), bottom: Math.round(box.y + box.height) };
}

async function topOf(locator: Locator): Promise<number> {
  const box = await locator.boundingBox();
  if (box === null) throw new Error('The button has no box');
  return Math.round(box.y);
}

async function openBareToday(
  page: Page,
  baseURL: string | undefined,
  parallelIndex: number,
  viewport: { width: number; height: number },
): Promise<string> {
  // Repeated runs of this file share a database: start each from the seed.
  await resetDatabase(firstPort + parallelIndex);
  const today = brusselsToday();
  await planShifts(baseURL, today);
  await page.setViewportSize(viewport);
  await signInAs(page, /Robin Worker/);
  await page.waitForLoadState('networkidle');
  await expect(page.getByRole('region', { name: 'Your plan' }).getByRole('listitem')).toHaveCount(
    3,
  );
  return today;
}

test('a worker with only a plan sees the day, the time card and the plan, nothing else', async ({
  page,
  baseURL,
}, testInfo) => {
  await openBareToday(page, baseURL, testInfo.parallelIndex, { width: 390, height: 844 });

  // Greeting and date.
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Hello, Robin');
  await expect(page.getByText(/^Today is /)).toBeVisible();

  expect(
    await topLevelRegions(page),
    'Today for a worker with only a plan must show exactly these sections. A new card on a ' +
      "worker's Today goes behind a company choice (Settings → Company choices) or a data " +
      'condition, off by default (AGENTS.md, "Worker screens stay simple"); extend this list ' +
      'only with the owner’s agreement.',
  ).toEqual(BARE_TODAY_REGIONS);

  // The time card: status, today's planned site and Start.
  const time = page.getByRole('region', { name: 'Working time' });
  await expect(time).toContainText('Harbour Lane 12 (demo)');
  await expect(time.getByRole('button', { name: 'Start work' })).toBeVisible();
  // No hours today yet, so no "Hand in this week" on any day of the week.
  await expect(time.getByRole('button', { name: 'Hand in this week' })).toHaveCount(0);

  // The plan: the next three shifts and Show all.
  const plan = page.getByRole('region', { name: 'Your plan' });
  await expect(plan.getByText('07:00–16:00')).toHaveCount(3);
  await expect(
    plan.getByRole('button', { name: `Show all ${String(PLANNED_DAYS)} shifts` }),
  ).toBeVisible();

  // No connection line while the service answers. The browser tests run a development build
  // (local sign-in, synthetic data), where Today's footer says so; a production build has none.
  await expect(page.getByRole('region', { name: 'Connection' })).toHaveCount(0);
  await expect(page.getByText('Development build with synthetic data only.')).toBeVisible();

  await expectNoAxeViolations(page);
});

for (const viewport of [
  { width: 390, height: 844 },
  { width: 360, height: 640 },
]) {
  const size = `${String(viewport.width)}×${String(viewport.height)}`;
  test(`on a ${size} phone, Start is on the first screen and check-in and out are one tap each`, async ({
    page,
    baseURL,
  }, testInfo) => {
    const today = await openBareToday(page, baseURL, testInfo.parallelIndex, viewport);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    const start = await startBox(page);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    // Fully within the first screen, without scrolling.
    expect(start.y).toBeGreaterThanOrEqual(0);
    expect(start.bottom).toBeLessThanOrEqual(viewport.height);

    await page.getByRole('button', { name: 'Start work' }).click();
    const stop = page.getByRole('button', { name: 'Stop work' });
    await expect(stop).toBeVisible();
    const stopTop = await topOf(stop);
    testInfo.annotations.push({
      type: 'measure',
      description: `${size}: Start top ${String(start.y)} px, bottom ${String(start.bottom)} px; Stop top ${String(stopTop)} px; page height ${String(height)} px`,
    });
    // Stop takes Start's place exactly (owner decision of 6 December 2026): the buttons sit
    // directly under the status line, above the site, its address, "Change site" and the CIaO
    // link, so nothing whose height changes between the states sits above them.
    expect(Math.abs(stopTop - start.y)).toBeLessThanOrEqual(1);
    // On a break, Resume takes Break's place and Stop stays where it was.
    await page.getByRole('button', { name: 'Take a break' }).click();
    const resume = page.getByRole('button', { name: 'Resume work' });
    await expect(resume).toBeVisible();
    expect(Math.abs((await topOf(resume)) - start.y)).toBeLessThanOrEqual(1);
    expect(Math.abs((await topOf(stop)) - start.y)).toBeLessThanOrEqual(1);
    await resume.click();
    await expect(page.getByRole('button', { name: 'Take a break' })).toBeVisible();
    expect(Math.abs((await topOf(stop)) - start.y)).toBeLessThanOrEqual(1);
    await stop.click();
    await expect(page.getByRole('button', { name: 'Start work' })).toBeVisible();
    // Start comes back exactly where it was.
    expect(Math.abs((await startBox(page)).y - start.y)).toBeLessThanOrEqual(1);
    // With hours today, "Hand in this week" follows the rule, below the buttons.
    await expect(page.getByRole('button', { name: 'Hand in this week' })).toHaveCount(
      handInDueToday(today) ? 1 : 0,
    );
  });
}
