import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { asAdmin, belgianDay, expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

// The building holiday's missing days, temporary contracts and long service (BC109, BC121, BC126;
// ADRs 0239 to 0241) against the real server, which has a test key. Synthetic data.
test.use({ freshDataPerTest: true });

const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const year = Number(belgianDay().slice(0, 4));

async function expectFits(page: Page): Promise<void> {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);
}
/** Robin's holiday days of a year, typed by the office. */
const typeLeave = (baseURL: string | undefined, of: number, days: number) =>
  asAdmin(baseURL, async (api, headers) => {
    const saved = await api.post('/api/v1/leave-allowances', {
      headers,
      data: {
        id: crypto.randomUUID(),
        workerId: ROBIN,
        year: of,
        halfDays: days * 2,
        correctionHalfDays: 0,
      },
    });
    expect(saved.status(), await saved.text()).toBe(201);
  });

test('a temporary contract: recorded, asked about, on the Overview and removed', async ({
  page,
  baseURL,
}) => {
  await setCompanyChoices(baseURL, { temporaryContracts: true });
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan');
  await page.getByRole('link', { name: 'Temporary contracts' }).click();
  await page.getByLabel('Worker and period').selectOption({ index: 1 });
  await page.getByLabel('Kind of contract').selectOption('Fixed term');
  await page.getByLabel('Last day in the contract').fill(belgianDay(200));
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator('#register-notice')).toHaveText('Saved.');
  await expect(page.locator('[data-note]').first()).toContainText(
    'Not signed, and the work has started.',
  );
  await expectFits(page);

  await page.goto('/');
  await expect(page.getByText('Temporary contracts that ask for a look: 1.')).toBeVisible();
  await page.getByRole('link', { name: 'Open the contracts' }).click();
  await page.getByRole('button', { name: /^Remove / }).click();
  await page.getByRole('button', { name: /^Yes, remove / }).click();
  await expect(page.locator('#register-notice')).toHaveText('Removed.');
  await expect(page.getByText('There are no contracts on the list yet.')).toBeVisible();
});

test('the building holiday: who has too few days', async ({ page, baseURL }) => {
  await setCompanyChoices(baseURL, { leaveBalance: true });
  const next = year + 1;
  await typeLeave(baseURL, next, 1);
  await asAdmin(baseURL, async (api, headers) => {
    const saved = await api.post('/api/v1/calendar/entries', {
      headers,
      data: {
        entries: [
          {
            id: crypto.randomUUID(),
            kind: 'building-holiday',
            name: 'Summer closure (demo)',
            startsOn: `${next}-07-05`,
            endsOn: `${next}-07-11`,
            origin: null,
          },
        ],
      },
    });
    expect(saved.ok(), await saved.text()).toBe(true);
  });
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan/closure-days');
  await expect(
    page.getByText(`There is no building holiday in the calendar for ${year}.`),
  ).toBeVisible();
  await page.getByRole('button', { name: `${next} →` }).click();
  // Seven days in a row always hold five working days.
  await expect(page.locator(`[data-worker="${ROBIN}"] [data-open]`)).toHaveText(
    'Days not covered: 4',
  );
  await expect(page.getByText('Not known: no holiday days typed').first()).toBeVisible();
  await expect(page.getByText('The royal decree asks for it six weeks before')).toBeVisible();
  await expectFits(page);
});

test('the building holiday is named on the Overview two weeks before the six-week day', async ({
  page,
  baseURL,
}) => {
  await setCompanyChoices(baseURL, { leaveBalance: true });
  // A Monday between 44 and 50 days ahead, so the closure always holds working days.
  const ahead = [44, 45, 46, 47, 48, 49, 50].find(
    (days) => new Date(`${belgianDay(days)}T00:00:00Z`).getUTCDay() === 1,
  );
  const startsOn = belgianDay(ahead ?? 44);
  await asAdmin(baseURL, async (api, headers) => {
    const saved = await api.post('/api/v1/calendar/entries', {
      headers,
      data: {
        entries: [
          {
            id: crypto.randomUUID(),
            kind: 'building-holiday',
            name: 'Closure soon (demo)',
            startsOn,
            endsOn: belgianDay((ahead ?? 44) + 4),
            origin: null,
          },
        ],
      },
    });
    expect(saved.ok(), await saved.text()).toBe(true);
  });
  await signInAs(page, /Alex Admin/);
  await page.goto('/');
  await expect(page.getByText('The building holiday starts on')).toBeVisible();
  await expectFits(page);
  await page.getByRole('link', { name: 'See who has too few days' }).click();
  await expect(page).toHaveURL(new RegExp(`/plan/closure-days\\?year=${startsOn.slice(0, 4)}$`));
  await expect(page.getByText('Closure soon (demo)')).toBeVisible();
});

test('long service: a start day confirmed and the extra days added once', async ({
  page,
  baseURL,
}) => {
  await setCompanyChoices(baseURL, { longService: true, leaveBalance: true });
  await typeLeave(baseURL, year, 20);
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan/long-service');
  await expect(page.getByText(`nobody has 15 years of service or more in ${year}.`)).toBeVisible();
  await page
    .getByLabel('Worker and period')
    .selectOption({ value: '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02' });
  await page.getByLabel('Service counts from').fill(`${year - 16}-06-01`);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator('[data-what]')).toHaveText(
    '16 years of service. Extra leave days this year: 1.',
  );
  await page
    .getByRole('button', { name: /^Add the extra days to the leave figure of Robin/ })
    .click();
  await expect(page.locator('[data-added]')).toHaveText(`Added to the leave figure of ${year}.`);
  await expectFits(page);

  await page.goto('/plan/leave-balances');
  await expect(page.locator(`[data-worker="${ROBIN}"]`)).toContainText('Typed: 21');
});
