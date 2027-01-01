import { expect, test } from './fixtures';
import {
  asAdmin,
  expectNoAxeViolations,
  installedForOffline,
  setCompanyChoices,
  signInAs,
} from './support';

// BC40, ADR 0188 amendment: a drawing the office opens to the site's crew.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
test.use({ freshDataPerTest: true });

test('a drawing opened to the crew is on their day and on the site’s page', async ({ page }) => {
  const title = 'Drawing floor 1 (demo)';
  await signInAs(page, /Alex Admin/);
  await page.goto(`/projects/${PROJECT}/handover`);
  const documents = page.getByRole('region', {
    name: 'Product, as-built and maintenance documents',
  });
  await documents.getByLabel('What it is').selectOption({ label: 'Other document' });
  await documents.getByLabel('Name of the document').fill(title);
  await documents.getByLabel('File', { exact: true }).setInputFiles({
    name: 'floor.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.7\nInvented drawing\n%%EOF'),
  });
  await documents.getByRole('button', { name: 'Add document' }).click();
  await expect(documents).toContainText('Document added.');
  await documents
    .getByLabel(`Who on the site can open ${title}`)
    .selectOption({ label: 'The site’s supervisors and crew' });
  await expect(documents.getByRole('status')).toContainText('Saved.');
  await expectNoAxeViolations(page);

  await page.goto(`/sites/${HARBOUR}`);
  await expect(page.getByRole('region', { name: 'Documents for this site' })).toContainText(title);

  await page.context().clearCookies();
  await signInAs(page, /Robin/);
  const mine = page.getByRole('region', { name: 'Documents for this site' });
  await expect(mine).toContainText(title);
  await mine.scrollIntoViewIfNeeded();
  await expectNoAxeViolations(page);
  const download = page.waitForEvent('download');
  await mine.getByRole('link', { name: title }).click();
  expect((await download).suggestedFilename()).toBe('Drawing-floor-1-demo.pdf');

  // A newer version takes its place on the site.
  await page.context().clearCookies();
  await signInAs(page, /Alex Admin/);
  await page.goto(`/projects/${PROJECT}/handover`);
  await documents.getByLabel('Replaces an older version').selectOption({ index: 1 });
  await expect(documents.getByLabel('Name of the document')).toHaveValue(title);
  await documents.getByLabel('Name of the document').fill(`${title} B`);
  await documents.getByLabel('File', { exact: true }).setInputFiles({
    name: 'floor-b.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.7\nInvented drawing B\n%%EOF'),
  });
  await documents.getByRole('button', { name: 'Add document' }).click();
  await expect(documents).toContainText('Replaced by a newer version');
  await expectNoAxeViolations(page);

  // The office tells the crew, with a message Flie starts and a person sends.
  await documents
    .getByRole('link', { name: `about ${title} B` })
    .first()
    .click();
  await expect(page).toHaveURL(new RegExp(`/sites/${HARBOUR}$`));
  const messages = page.getByRole('region', { name: 'Crew messages' });
  await expect(messages.getByLabel('Message', { exact: true })).toHaveValue(
    new RegExp('There is a new version of'),
  );
  await expect(messages.getByLabel('Message', { exact: true })).toBeFocused();
  await expect(messages.getByLabel('Message', { exact: true })).toBeInViewport();
  await messages.getByRole('button', { name: 'Send to the crew' }).click();
  await expect(messages.getByRole('listitem').first()).toContainText(`“${title} B”`);
  await expect(mine.getByRole('listitem')).toHaveCount(1);
  await expect(mine).toContainText(`${title} B`);
  await expect(mine).toContainText('new version');
});

test('a drawing kept on the phone opens without a signal, and says how old the list is', async ({
  page,
  browser,
  baseURL,
}) => {
  const title = 'Cellar drawing (demo)';
  await setCompanyChoices(baseURL, { keepSiteDocuments: true });
  await signInAs(page, /Alex Admin/);
  await page.goto(`/projects/${PROJECT}/handover`);
  const documents = page.getByRole('region', {
    name: 'Product, as-built and maintenance documents',
  });
  await documents.getByLabel('What it is').selectOption({ label: 'Other document' });
  await documents.getByLabel('Name of the document').fill(title);
  await documents.getByLabel('File', { exact: true }).setInputFiles({
    name: 'cellar.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.7\nInvented cellar\n%%EOF'),
  });
  await documents.getByRole('button', { name: 'Add document' }).click();
  await documents
    .getByLabel(`Who on the site can open ${title}`)
    .selectOption({ label: 'The site’s supervisors and crew' });
  await expect(documents.getByRole('status')).toContainText('Saved.');

  const context = await browser.newContext({ serviceWorkers: 'allow' });
  const phone = await context.newPage();
  await signInAs(phone, /Robin/);
  await installedForOffline(phone);
  await phone.reload();
  await phone.waitForFunction(() => navigator.serviceWorker.controller !== null);
  const mine = phone.getByRole('region', { name: 'Documents for this site' });
  const row = mine.getByRole('listitem').filter({ hasText: title });
  await expect(row).toContainText('on this phone', { timeout: 15_000 });

  await context.setOffline(true);
  await phone.reload();
  await expect(mine).toContainText('No signal. Your phone read this list on');
  await mine.scrollIntoViewIfNeeded();
  await expectNoAxeViolations(phone);
  const download = phone.waitForEvent('download');
  await row.getByRole('link', { name: title }).click();
  expect((await download).suggestedFilename()).toBe(`${title}.pdf`);
  await context.close();
});

test('a drawing for one site stays away from the crew of the project’s other site', async ({
  page,
  baseURL,
}) => {
  const title = 'Drawing house 2 (demo)';
  const house = (number: number): Promise<string> =>
    asAdmin(baseURL, async (api, headers) => {
      const response = await api.post('/api/v1/worksites', {
        headers,
        data: {
          projectId: PROJECT,
          label: `House ${String(number)} (demo)`,
          address: `Invented street ${String(number)}`,
          latitude: 50.88,
          longitude: 4.7,
        },
      });
      expect(response.ok(), await response.text()).toBe(true);
      return ((await response.json()) as { id: string }).id;
    });
  const other = await house(2);
  const third = await house(3);
  await signInAs(page, /Alex Admin/);
  await page.goto(`/projects/${PROJECT}/handover`);
  const documents = page.getByRole('region', {
    name: 'Product, as-built and maintenance documents',
  });
  await documents.getByLabel('What it is').selectOption({ label: 'Other document' });
  await documents.getByLabel('Name of the document').fill(title);
  await documents.getByLabel('File', { exact: true }).setInputFiles({
    name: 'house-2.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.7\nInvented house 2\n%%EOF'),
  });
  await documents.getByRole('button', { name: 'Add document' }).click();
  await expect(documents).toContainText('Document added.');
  await documents
    .getByLabel(`Which site ${title} is for`)
    .selectOption({ label: 'House 2 (demo)' });
  await expect(documents.getByRole('status')).toContainText('Saved.');
  await documents
    .getByLabel(`Who on the site can open ${title}`)
    .selectOption({ label: 'The site’s supervisors and crew' });
  await expect(documents.getByRole('link', { name: `about ${title}` })).toHaveCount(1);
  // Two of the three houses: the further one is ticked, and stays so.
  const further = documents.getByRole('group', { name: 'Also for these sites' });
  await further.getByRole('checkbox', { name: 'House 3 (demo)' }).click();
  await expect(documents.getByRole('link', { name: `about ${title}` })).toHaveCount(2);
  await page.reload();
  await expect(further.getByRole('checkbox', { name: 'House 3 (demo)' })).toBeChecked();
  await documents.getByLabel(`Which site ${title} is for`).scrollIntoViewIfNeeded();
  await expectNoAxeViolations(page);

  const onSite = page.getByRole('region', { name: 'Documents for this site' });
  await page.goto(`/sites/${other}`);
  await expect(onSite).toContainText(title);
  // The other site's list does not name it, nor does its page once that list was read.
  const listOf = (site: string): Promise<string> =>
    page.evaluate(async (url) => (await fetch(url)).text(), `/api/v1/worksites/${site}/documents`);
  expect(await listOf(other)).toContain(title);
  expect(await listOf(third)).toContain(title);
  expect(await listOf(HARBOUR)).toBe('{"documents":[]}');
  const read = page.waitForResponse((response) =>
    response.url().endsWith(`/worksites/${HARBOUR}/documents`),
  );
  await page.goto(`/sites/${HARBOUR}`);
  expect((await read).status()).toBe(200);
  await expect(page.getByRole('heading', { name: 'Snag list' })).toBeVisible();
  await expect(page.getByText(title)).toHaveCount(0);
});
