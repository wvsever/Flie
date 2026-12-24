import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

// BC43, ADR 0097: the office records an oral order on public works, sees the 48 hours and drafts
// the letter.
test('an oral order shows its 48 hours and a draft letter', async ({ page }, info) => {
  const label = `Events ${info.project.name} ${String(Date.now())} (demo)`;
  await signInAs(page, /Alex Admin/);
  await page.goto('/sites');
  const projects = page.locator('section[aria-labelledby="projects-heading"]');
  await projects.locator('#project-label').fill(label);
  await projects.locator('form.form-row button[type=submit]').click();
  const row = projects.getByRole('listitem').filter({ hasText: label });
  await row.getByText('Public works contract', { exact: true }).click();
  await row.getByRole('button', { name: 'This is a public works contract' }).click();
  await expect(row.getByLabel('Contracting authority')).toBeFocused();
  await row.getByLabel('Contracting authority').fill('Town (synthetic)');
  await row.getByRole('button', { name: 'Save' }).click();
  await expect(row).toContainText('Guarantee of 5%.');

  await row.getByText('Events, deadlines and letters', { exact: true }).click();
  await row.getByRole('button', { name: 'Record an event' }).click();
  // A select's options count as text of the label around it, so an exact label does not match.
  const kind = row.getByRole('combobox', { name: 'What happened' });
  await expect(kind).toBeFocused();
  await kind.selectOption('oral-order');
  await row.getByLabel('Day of the order').fill('2026-03-03');
  await row.getByLabel(/^Time of the order/).fill('10:00');
  await row.getByLabel('What happened, or your answer').fill('Extra drain (synthetic)');
  await row.getByRole('button', { name: 'Save' }).click();
  const event = row.getByRole('article', { name: /^Oral order/ });
  await expect(event).toContainText('by 5 Mar 2026 at 10:00 (48 hours)');
  await expect(event).toContainText('Period over');

  await event.getByRole('button', { name: /^Draft letter/ }).click();
  await event.getByLabel('Language').selectOption('nl');
  const letter = event.getByRole('region', { name: /mondeling bevel/ });
  await expect(letter).toContainText('Aan: Town (synthetic)');
  await expect(letter).toContainText('Op 3 maart 2026 om 10:00');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);

  await event.getByRole('button', { name: /^Remove/ }).click();
  await expect(row.getByText('The event is removed.')).toBeVisible();
  await expect(row).toContainText('Nothing recorded.');
});

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test('a supervisor records an oral order on site without a signal, and the office sees it once', async ({
  browser,
}, info) => {
  const what = `Extra drain ${info.project.name} ${String(Date.now())} (demo)`;
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto('/settings/choices');
  const card = admin.getByRole('region', {
    name: 'Events on public works, recorded on site',
    exact: true,
  });
  await card.getByRole('radio', { name: /^Yes/ }).check();
  await admin.getByRole('button', { name: 'Save the choices' }).click();
  await expect(card.locator('[data-changed]')).toContainText('Alex Admin');
  const project = await admin.evaluate(async (site) => {
    const { worksites } = (await (await fetch('/api/v1/worksites')).json()) as {
      worksites: { id: string; projectId: string }[];
    };
    const id = worksites.find((one) => one.id === site)?.projectId ?? '';
    // Another run may have marked it already.
    await fetch(`/api/v1/projects/${id}/public-contract`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        version: 0,
        authority: 'Town (synthetic)',
        guaranteeBasisPoints: 500,
        warrantyMonths: 12,
        processingDays: 30,
      }),
    });
    return id;
  }, HARBOUR);

  const samContext = await browser.newContext();
  const sam = await samContext.newPage();
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto(`/sites/${HARBOUR}`);
  await sam.getByRole('link', { name: 'Record what may cost time or money' }).click();
  await expect(sam.getByRole('heading', { name: 'Record an event' })).toBeVisible();
  await samContext.setOffline(true);
  await sam.getByLabel('What happened', { exact: true }).first().selectOption('oral-order');
  await sam.getByLabel('Day of the order').fill('2026-03-03');
  await sam.getByLabel(/^Time of the order/).fill('10:00');
  await sam.locator('#field-description').fill(what);
  await sam.getByRole('button', { name: 'Save', exact: true }).click();
  const recorded = sam.locator('[data-event]').filter({ hasText: what });
  await expect(recorded).toContainText('waiting to be sent');
  await expect(recorded).toContainText('by 5 Mar 2026 at 10:00 (48 hours)');
  // A photo waits with the event it belongs to (ADR 0189).
  await recorded
    .getByLabel('Add photo')
    .setInputFiles({ name: 'drain.png', mimeType: 'image/png', buffer: PNG });
  await expect(recorded).toContainText('Photo waiting to upload.');
  await samContext.setOffline(false);
  await sam.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(recorded).not.toContainText('waiting to be sent', { timeout: 30_000 });
  await expect(recorded.getByRole('img')).toBeVisible({ timeout: 30_000 });
  await sam.reload();
  await expect(recorded).toHaveCount(1);
  expect(
    await sam.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(sam);
  await samContext.close();

  await admin.goto('/sites');
  const row = admin
    .locator('section[aria-labelledby="projects-heading"]')
    .getByRole('listitem')
    .filter({ hasText: 'Harbour Lane renovation (demo)' });
  await row.getByText('Public works contract', { exact: true }).click();
  await row.getByText('Events, deadlines and letters', { exact: true }).click();
  const event = row.locator('[data-event]').filter({ hasText: what });
  await expect(event).toHaveCount(1);
  await expect(event).toContainText('Recorded on site: Harbour Lane 12 (demo)');
  await expect(event.getByRole('img')).toBeVisible();
  await event.getByRole('button', { name: /^Remove: |^Remove$|^Remove(?! photo)/ }).click();
  await expect(event).toHaveCount(0);
  // Leaves the project as it was, unless another run still has events on it.
  await admin.evaluate(
    (id) => fetch(`/api/v1/projects/${id}/public-contract`, { method: 'DELETE' }),
    project,
  );
  await adminContext.close();
});
