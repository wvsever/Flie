import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

// ADR 0190. The test server has no mail provider, so the letter's own requests are answered here;
// backend/test/worker/letter-mails-api.test.ts holds the server's side. Everything is invented.
test('an administrator e-mails the invitation to look at the street', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings/choices');
  const cards = ['Street and neighbours before the work', 'Letters by e-mail'].map((name) =>
    page.getByRole('region', { name }),
  );
  for (const card of cards) await card.getByRole('radio', { name: /^Yes/ }).first().check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  for (const card of cards) await expect(card.locator('[data-changed]')).toContainText('Alex');

  const site = '/sites/8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01/condition';
  await page.goto(site);
  await page.getByRole('button', { name: 'Invitation for a visit' }).click();
  await expect(page.getByText('has no e-mail service')).toBeVisible();

  const mails: Record<string, unknown>[] = [];
  await page.route('**/api/v1/letter-mails**', async (route) => {
    if (route.request().method() === 'POST') {
      const body = route.request().postDataJSON() as Record<string, unknown>;
      const mail = { ...body, state: 'sent', failure: null, createdAt: new Date().toISOString() };
      mails.push(mail);
      return route.fulfill({ status: 201, json: { mail, replayed: false } });
    }
    // Both letters stand on one page, and each lists its own.
    const kind = new URL(route.request().url()).searchParams.get('kind');
    return route.fulfill({
      json: {
        enabled: true,
        from: 'office@example.invalid',
        suggested: null,
        mails: mails.filter((mail) => mail['kind'] === kind),
      },
    });
  });
  await page.goto(site);
  await page.getByRole('button', { name: 'Invitation for a visit' }).click();
  await page.getByRole('button', { name: 'Send by e-mail' }).click();
  await page.getByLabel('E-mail address').fill('neighbour@example.invalid');
  await page.getByLabel('Copy to').fill('architect@example.invalid');
  await expect(page.getByRole('button', { name: 'Send…' })).toBeDisabled();
  await page.getByLabel('Text', { exact: true }).fill('We come by on Monday at 10:00.');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Send…' }).click();
  await expect(
    page.getByText(
      'Send this letter to neighbour@example.invalid, with a copy to architect@example.invalid?',
    ),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Yes, send it' }).click();
  await expect(page.locator('[data-letter]')).toContainText('neighbour@example.invalid');
  await expectNoAxeViolations(page);
  expect(mails).toMatchObject([{ kind: 'street-invitation', copyTo: 'architect@example.invalid' }]);

  // The notice of access goes to the client, whose right it is, and never to the neighbour.
  mails.length = 0;
  await page.getByRole('button', { name: 'New access notice' }).click();
  await page.getByLabel('Neighbour’s address (no name)').fill('Example Street 3');
  await page.getByLabel('What the access is needed for').fill('Scaffolding (demo)');
  await page.getByLabel('From', { exact: true }).fill('2027-02-01');
  await page.getByLabel('To', { exact: true }).fill('2027-02-05');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  const notice = page.locator('[data-access]', { hasText: 'Example Street 3' });
  await notice.getByRole('button', { name: 'Letter' }).click();
  await page.getByRole('button', { name: 'E-mail it to your client' }).click();
  await expect(page.getByLabel('Text', { exact: true })).toHaveValue(
    /sign it and send it to your neighbour yourself[^]*Example Street 3[^]*Scaffolding \(demo\)/,
  );
  await page.getByLabel('E-mail address').fill('client@example.invalid');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Send…' }).click();
  await page.getByRole('button', { name: 'Yes, send it' }).click();
  // The invitation above still lists its own letter.
  await expect(page.locator('[data-letter]', { hasText: 'client@example.invalid' })).toHaveCount(1);
  expect(mails).toMatchObject([{ kind: 'access-notice' }]);
  expect(problems).toEqual([]);
});
