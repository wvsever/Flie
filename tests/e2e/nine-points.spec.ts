import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

/** Somebody at a company of their own, engaged since 1 March 2026. */
async function addSelfEmployed(page: Page, name: string): Promise<void> {
  await page.evaluate(async (name) => {
    const post = async (url: string, body: unknown) => {
      const response = await fetch(`/api/v1${url}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`${url}: ${await response.text()}`);
      return (await response.json()) as { id: string };
    };
    const employer = await post('/employers', { displayName: `Business of ${name}` });
    await post('/workers', {
      displayName: name,
      employerId: employer.id,
      startsOn: '2026-03-01',
      userId: null,
    });
  }, name);
}

// BC85, ADR 0160: the nine points for a self-employed person, answered and printed, not stored by default.
test('an administrator prints the nine points for a self-employed person', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const name = `Tiler ${test.info().project.name} ${String(Date.now())}`;
  await addSelfEmployed(page, name);

  await page.goto('/workers');
  await page.getByRole('link', { name: `Self-employed? The nine points for ${name}` }).click();
  await expect(
    page.getByRole('heading', { name: 'Self-employed in your crew: the nine points' }),
  ).toBeVisible();
  const writes: string[] = [];
  page.on('request', (request) => {
    if (request.method() !== 'GET') writes.push(request.url());
  });
  await page.getByLabel(/^How does this person work/).selectOption('self');
  await page.getByLabel(/^d\) /).selectOption('yes');
  const sheet = page.locator('.print-sheet');
  await expect(sheet).toContainText('yes 1, no 0, not known 8.');
  await expect(sheet).toContainText('Commission: until 28 Feb 2027.');
  await expect(sheet).toContainText('Flie holds no vehicle or item of yours');
  await expectNoAxeViolations(page);
  expect(writes).toEqual([]);
  // The answers are gone after leaving the page.
  await page.reload();
  await expect(sheet).toContainText('yes 0, no 0, not known 9.');
});

// ADR 0212: a company may choose to keep the answers. They are encrypted, so this needs the test key.
test('an administrator saves the nine points, finds them again and removes them', async ({
  page,
  baseURL,
}, testInfo) => {
  await setCompanyChoices(baseURL, { ninePointsAnswers: true });
  await signInAs(page, /Alex Admin/);
  const name = `Roofer ${testInfo.project.name} ${String(Date.now())}`;
  await addSelfEmployed(page, name);
  await page.goto('/workers');
  await page.getByRole('link', { name: `Self-employed? The nine points for ${name}` }).click();
  const keep = page.locator('[data-keep]');
  await expect(keep).toContainText('No answers are saved for this person.');
  await page.getByLabel(/^How does this person work/).selectOption('self');
  await page.getByLabel(/^d\) /).selectOption('yes');
  await keep.getByRole('button', { name: 'Save the answers' }).click();
  await expect(keep).toContainText('Saved.');
  await expect(keep).toContainText('These are the answers of');
  await expectNoAxeViolations(page);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  if (process.env['E2E_SCREENS'] === '1')
    await keep.screenshot({ path: testInfo.outputPath('nine-points-saved.png') });

  // The list of everybody from another company says since when.
  await page.goto('/workers');
  await page.getByRole('link', { name: 'From another company: the nine points' }).click();
  const row = page.locator('[data-outsider]').filter({ hasText: `Business of ${name}` });
  await expect(row).toContainText('Answers of');
  await expectNoAxeViolations(page);
  await row.getByRole('link', { name }).click();

  const sheet = page.locator('.print-sheet');
  await expect(sheet).toContainText('yes 1, no 0, not known 8.');
  await expect(page.getByLabel(/^d\) /)).toHaveValue('yes');
  await expect(page.getByLabel(/^How does this person work/)).toHaveValue('self');

  await keep.getByRole('button', { name: 'Remove the saved answers' }).click();
  await keep.getByRole('button', { name: 'Yes, remove them for good' }).click();
  await expect(keep).toContainText('No answers are saved for this person.');
  await page.reload();
  await expect(sheet).toContainText('yes 0, no 0, not known 9.');
  await setCompanyChoices(baseURL, { ninePointsAnswers: false });
});
