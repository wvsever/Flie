import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

/** Harbour Lane 12 (demo), from database/seed/demo.sql: Robin works there. */
const HARBOUR_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROBIN_WORKER = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';

/** The company's choice, through the office's own API; everything else stays as it was. */
async function choose(admin: Page, asbestosCheck: boolean, asbestosRemoval = false): Promise<void> {
  const status = await admin.evaluate(
    async (chosen) => {
      const current = (await (await fetch('/api/v1/company-choices')).json()) as Record<
        string,
        unknown
      >;
      const values = Object.fromEntries(
        Object.entries(current).filter(([key]) => key !== 'changes'),
      );
      const response = await fetch('/api/v1/company-choices', {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...values, ...chosen }),
      });
      return response.status;
    },
    { asbestosCheck, asbestosRemoval },
  );
  expect(status).toBe(200);
}

// BC48, ADR 0096: records and advice only; the hours and the plan are never held back.
test('the office answers the asbestos question; the crew records suspect material offline', async ({
  browser,
}) => {
  const title = `Strip a flat roof ${String(Date.now())}`;
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  const problems = collectProblems(admin);
  await signInAs(admin, /Alex Admin/);
  await choose(admin, true);
  try {
    const orderId = await admin.evaluate(
      async ({ site, worker, title }) => {
        const post = async (url: string, body: unknown): Promise<{ workOrder: { id: string } }> =>
          (await (
            await fetch(url, {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify(body),
            })
          ).json()) as { workOrder: { id: string } };
        const plannedOn = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
          new Date(),
        );
        const { workOrder } = await post(`/api/v1/worksites/${site}/work-orders`, {
          id: crypto.randomUUID(),
          title,
          plannedOn,
        });
        await post(`/api/v1/work-orders/${workOrder.id}/actions`, {
          mutationId: crypto.randomUUID(),
          action: 'assign',
          version: 1,
          workerId: worker,
        });
        return workOrder.id;
      },
      { site: HARBOUR_SITE, worker: ROBIN_WORKER, title },
    );

    // The ready-to-start check asks, and links to the order's page.
    await admin.goto('/plan#ready-today');
    const asked = admin
      .getByRole('listitem')
      .filter({ hasText: title })
      .filter({ hasText: 'Nobody has recorded what is known about asbestos' });
    await asked.getByRole('link', { name: 'Open the asbestos question' }).click();
    await expect(admin).toHaveURL(new RegExp(`/work-orders/${orderId}/asbestos$`));
    await admin.getByText('Request to the customer').click();
    await expect(admin.locator('pre').first()).toContainText(title);
    await admin.getByLabel('An earlier identification or a laboratory result is used').check();
    await admin.getByLabel('Reference (report or certificate number)').fill('LAB-0042 (demo)');
    await admin.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(admin.getByRole('status').filter({ hasText: 'Saved.' })).toBeVisible();
    await expectNoAxeViolations(admin);
    await admin.goto('/plan#ready-today');
    await expect(admin.getByRole('heading', { name: 'Ready to start' })).toBeVisible();
    await expect(asked).toHaveCount(0);

    // Robin finds a board with no signal: it waits on the phone and is sent once.
    const robinContext = await browser.newContext();
    const robin = await robinContext.newPage();
    await signInAs(robin, /Robin Worker/);
    await robin
      .getByRole('listitem')
      .filter({ hasText: title })
      .getByRole('link', { name: 'Suspect material? (asbestos)' })
      .click();
    await expect(robin.getByText('LAB-0042 (demo)')).toBeVisible();
    await expect(robin.getByText('Nothing recorded.')).toBeVisible();
    await expectNoAxeViolations(robin);
    await robinContext.setOffline(true);
    await robin.getByLabel('What and where?').fill('Grey board behind the boiler');
    await robin.getByRole('button', { name: 'Record', exact: true }).click();
    const find = robin.getByRole('listitem').filter({ hasText: 'Grey board behind the boiler' });
    await expect(find).toContainText('Waiting to send');
    await robinContext.setOffline(false);
    await robin.evaluate(() => window.dispatchEvent(new Event('online')));
    await expect(find).not.toContainText('Waiting to send');
    await expect(find).toContainText('Customer: not recorded as told');
    await robinContext.close();

    // The office sees it once, tells the customer and records it.
    await admin.goto(`/work-orders/${orderId}/asbestos`);
    const shown = admin.getByRole('listitem').filter({ hasText: 'Grey board behind the boiler' });
    await expect(shown).toHaveCount(1);
    await shown.getByText('Notice to the customer').click();
    await expect(shown.locator('pre')).toContainText('art. VI.3-10, § 2');
    await shown.getByText('Customer, analysis and restart').click();
    await shown.getByLabel('Who was told?').fill('Example Housing (demo)');
    await shown.getByLabel('When').fill(
      await admin.evaluate(() => {
        const now = new Date(Date.now() - 60_000);
        const pad = (n: number): string => String(n).padStart(2, '0');
        return `${String(now.getFullYear())}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
      }),
    );
    await shown.getByRole('button', { name: 'Save who was told' }).click();
    await expect(shown).toContainText('Told Example Housing (demo)');
    await expectNoAxeViolations(admin);
    await expect(admin.getByText(/asbestos-free/i)).toHaveCount(0);
    expect(problems).toEqual([]);
  } finally {
    await choose(admin, false);
    await adminContext.close();
  }
});

// ADR 0198: a company that removes asbestos itself. Flie sends no notice and holds no plan back.
test('the office follows the notice for its own asbestos removal', async ({ browser }) => {
  const title = `Take roof sheets away ${String(Date.now())}`;
  const context = await browser.newContext();
  const admin = await context.newPage();
  const problems = collectProblems(admin);
  await signInAs(admin, /Alex Admin/);
  await choose(admin, true, true);
  try {
    const { orderId, today } = await admin.evaluate(
      async ({ site, title }) => {
        const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
          new Date(),
        );
        const orderId = crypto.randomUUID();
        await fetch(`/api/v1/worksites/${site}/work-orders`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ id: orderId, title, plannedOn: today }),
        });
        return { orderId, today };
      },
      { site: HARBOUR_SITE, title },
    );
    await admin.goto(`/work-orders/${orderId}/asbestos`);
    const card = admin.getByRole('region', { name: 'Your own asbestos removal' });
    await card
      .getByLabel('Do you remove asbestos yourself on this job?')
      .selectOption({ label: 'Yes, simple operations only' });
    await card.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(card).toContainText('its last day has passed');
    await expectNoAxeViolations(admin);

    // The Overview and the ready-to-start check both lead back here.
    await admin.goto('/');
    await expect(
      admin.getByRole('link', { name: `Asbestos removal “${title}”`, exact: false }),
    ).toHaveAttribute('href', `/work-orders/${orderId}/asbestos`);
    await admin.goto('/plan#ready-today');
    await admin
      .getByRole('listitem')
      .filter({ hasText: title })
      .filter({ hasText: 'has no notice to the labour inspectorate recorded' })
      .getByRole('link', { name: 'Open the asbestos question' })
      .click();

    await card.getByLabel('Notice sent on').fill(today);
    await card.getByLabel('Start stated in the notice').fill(today);
    await card.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(card).toContainText('less than 15 calendar days before the start');
    await card.getByLabel('Written agreement for urgent work on (optional)').fill(today);
    await card.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(card.getByRole('note')).toHaveCount(0);
    await expectNoAxeViolations(admin);
    expect(problems).toEqual([]);
  } finally {
    await choose(admin, false);
    await context.close();
  }
});
