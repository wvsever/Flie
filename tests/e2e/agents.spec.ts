import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// The company's own agents (ADR 0071, step 1): an administrator makes one, its key works outside
// the browser's session, and revoking ends it.
test('an administrator makes, tries and revokes an agent', async ({ page, playwright }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings');
  await page.getByRole('link', { name: 'Agents' }).click();
  await expect(page.getByRole('heading', { name: 'Agents', level: 1 })).toBeVisible();

  const name = `Test assistant ${String(Date.now())}`;
  const form = page.getByRole('form', { name: 'New agent' });
  await form.getByLabel('Name').fill(name);
  const boxes = await form.getByRole('checkbox').all();
  const widths = await Promise.all(boxes.map(async (box) => (await box.boundingBox())?.width));
  expect(new Set(widths).size, 'every checkbox keeps its size').toBe(1);
  await form.getByLabel('Company papers').check();
  await expect(form.getByRole('button', { name: 'Make agent' })).toBeDisabled();
  await form.getByLabel(/^I understand/).check();
  await form.getByRole('button', { name: 'Make agent' }).click();
  const key = await page.getByLabel(`Key of ${name}`).inputValue();
  expect(key).toMatch(/^flie_agent_/);
  await expectNoAxeViolations(page);

  const agent = await playwright.request.newContext({
    baseURL: new URL(page.url()).origin,
    extraHTTPHeaders: { authorization: `Bearer ${key}` },
  });
  const papers = await agent.get('/api/v1/agent/papers');
  expect(papers.status()).toBe(200);
  expect(await papers.json()).toMatchObject({ workers: [] });
  expect((await agent.get('/api/v1/dossier')).status()).toBe(401);

  await page.reload();
  await expect(page.getByLabel(`Key of ${name}`)).toHaveCount(0);
  page.once('dialog', (dialog) => void dialog.accept());
  await page.getByRole('button', { name: `Revoke ${name}` }).click();
  await expect(page.getByRole('listitem').filter({ hasText: name })).toContainText('Revoked');
  expect((await agent.get('/api/v1/agent/self')).status()).toBe(401);
  await agent.dispose();
});

test('a supervisor finds no agents page', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/settings/agents');
  await expect(page.getByRole('heading', { name: 'Agents' })).toHaveCount(0);
});
