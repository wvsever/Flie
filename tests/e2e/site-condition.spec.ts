import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

// BC54, ADR 0127: photos of the street and the neighbours are off until an administrator switches
// them on under Company choices. Every address and photo here is invented.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
/** A real 1×1 PNG, so the browser decodes and re-encodes it like a camera photo. */
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

test('a supervisor photographs the street offline, and each photo arrives once', async ({
  browser,
}) => {
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto('/settings/choices');
  const card = admin.getByRole('region', { name: 'Street and neighbours before the work' });
  await card.getByLabel(/^Yes:/).check();
  await admin.getByRole('button', { name: 'Save the choices' }).click();
  await expect(card.locator('[data-changed]')).toContainText('Alex Admin');

  const samContext = await browser.newContext();
  const sam = await samContext.newPage();
  const problems = collectProblems(sam);
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto(`/sites/${HARBOUR}`);
  await sam
    .getByRole('region', { name: 'Street and neighbours' })
    .getByRole('link', { name: 'Open the photos' })
    .click();
  await expect(sam.getByRole('heading', { name: 'New round' })).toBeVisible();
  // The after-the-work form is loaded too: nothing more is fetched once the signal is gone.
  await samContext.setOffline(true);
  const remarks = `Dry weather ${String(Date.now())} (demo)`;
  const start = sam.getByRole('region', { name: 'New round' });
  await start.getByLabel('When').selectOption({ label: 'Before the work' });
  await start.getByLabel('Remarks').fill(remarks);
  await start.getByRole('button', { name: 'Start the round' }).click();
  const round = sam.locator('[data-round]').filter({ hasText: remarks });
  await expect(round).toContainText('waiting to be sent');
  for (const name of ['Number 14, front wall', 'Pavement and kerb']) {
    await round.getByLabel('Place', { exact: true }).fill(name);
    await round.getByRole('button', { name: 'Add place' }).click();
    const place = round.locator('[data-place]').filter({ hasText: name });
    for (const count of [1, 2, 3]) {
      await place
        .getByLabel(`Add photo: ${name}`)
        .setInputFiles({ name: 'street.png', mimeType: 'image/png', buffer: PNG });
      await expect(place.locator('[data-waiting-photo]')).toHaveCount(count);
    }
  }
  await samContext.setOffline(false);
  await sam.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(round.getByRole('img')).toHaveCount(6, { timeout: 30_000 });
  await expect(round.locator('[data-waiting-photo]')).toHaveCount(0);
  await expect(round).not.toContainText('waiting to be sent');

  await round.getByRole('button', { name: 'Report to print and sign' }).click();
  const report = round.getByRole('article');
  await expect(report).toContainText('Number 14, front wall');
  await expect(round.getByRole('button', { name: 'Print', exact: true })).toBeEnabled();
  const download = sam.waitForEvent('download');
  await round.getByRole('button', { name: 'Download 6 photo(s)' }).click();
  expect((await download).suggestedFilename()).toMatch(/^photos-\d{4}-\d{2}-\d{2}\.zip$/);
  await expectNoAxeViolations(sam);

  // A notice for a scaffold on the neighbour's land, in the client's name.
  const access = sam.getByRole('region', { name: 'Access over a neighbour’s land' });
  const address = `Example street 14, ${String(Date.now())} (demo)`;
  await access.getByRole('button', { name: 'New access notice' }).click();
  await access.getByLabel('Neighbour’s address (no name)').fill(address);
  await access.getByLabel('What the access is needed for').fill('Scaffold (demo)');
  await access.getByLabel('From', { exact: true }).fill('2027-03-08');
  await access.getByLabel('To', { exact: true }).fill('2027-03-19');
  await access.getByRole('button', { name: 'Save' }).click();
  const notice = access.locator('[data-access]').filter({ hasText: address });
  await expect(notice).toContainText('not sent yet');
  await notice.getByRole('button', { name: 'Letter' }).click();
  await expect(access.getByRole('article')).toContainText('article 3.67');
  await expectNoAxeViolations(sam);

  sam.on('dialog', (dialog) => void dialog.accept());
  await notice.getByRole('button', { name: 'Remove' }).click();
  await expect(notice).toHaveCount(0);
  await round.getByRole('button', { name: 'Remove this round' }).click();
  await expect(round).toHaveCount(0);
  // Requests tried while offline fail by design; nothing else may.
  expect(problems.filter((problem) => !problem.includes('ERR_INTERNET_DISCONNECTED'))).toEqual([]);
  await samContext.close();

  // Off again: the site page shows no card, and the page itself says so.
  await card.getByLabel(/^No:/).check();
  await admin.getByRole('button', { name: 'Save the choices' }).click();
  await expect(card.getByLabel(/^No:/)).toBeChecked();
  await admin.goto(`/sites/${HARBOUR}/condition`);
  await expect(admin.getByText('The company does not record this in Flie.')).toBeVisible();
  await adminContext.close();
});
