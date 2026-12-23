import type { APIRequestContext, Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// What an agent proposes waits for a person (ADR 0071, step 2).
const HOSTILE = '<img src=x onerror=alert(1)> https://example.invalid/';

async function makeAgent(page: Page, name: string): Promise<{ id: string; key: string }> {
  return page.evaluate(async (displayName) => {
    const response = await fetch('/api/v1/agents', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        id: crypto.randomUUID(),
        displayName,
        companyPapers: true,
        workerPapers: false,
        sharingConfirmed: true,
      }),
    });
    const made = (await response.json()) as { agent: { id: string }; key: string };
    return { id: made.agent.id, key: made.key };
  }, name);
}

test('an administrator records one proposal, corrected, and rejects another', async ({
  page,
  playwright,
}) => {
  await signInAs(page, /Alex Admin/);
  const name = `Test assistant ${String(Date.now())}`;
  const made = await makeAgent(page, name);
  const agent: APIRequestContext = await playwright.request.newContext({
    baseURL: new URL(page.url()).origin,
    extraHTTPHeaders: { authorization: `Bearer ${made.key}` },
  });
  const { companies } = (await (await agent.get('/api/v1/agent/papers')).json()) as {
    companies: { id: string; name: string }[];
  };
  const company = companies[0];
  if (company === undefined) throw new Error('no subcontractor');
  const stamp = String(Date.now());
  for (const [reference, source] of [
    [`KEEP-${stamp}`, HOSTILE],
    [`DROP-${stamp}`, 'mail of 12 December'],
  ]) {
    const proposed = await agent.post('/api/v1/agent/proposals', {
      data: {
        id: crypto.randomUUID(),
        companyId: company.id,
        kind: 'liability-insurance',
        reference,
        validUntil: '2027-11-30',
        source,
      },
    });
    expect(proposed.status()).toBe(201);
  }

  await page.goto('/');
  await page.getByRole('link', { name: 'Review them' }).click();
  await expect(page.getByRole('heading', { name: 'To review', level: 1 })).toBeVisible();
  const cards = page.locator('flie-proposal-card').filter({ hasText: name });
  await expect(cards).toHaveCount(2);
  const keep = cards.first();
  await expect(keep.locator('blockquote')).toHaveText(HOSTILE);
  await expect(page.locator('main img, blockquote a')).toHaveCount(0);
  await expect(keep.getByLabel('I saw the original today')).not.toBeChecked();
  await expectNoAxeViolations(page);

  await keep.getByRole('button', { name: 'Record in the dossier' }).click();
  await expect(keep.getByRole('alert')).toHaveText('Enter the first day it is valid.');
  await keep.getByLabel('Valid from').fill('2026-12-01');
  await keep.getByRole('button', { name: 'Record in the dossier' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Recorded:' })).toContainText(
    `Liability insurance of ${company.name}`,
  );
  await expect(cards).toHaveCount(1);
  page.once('dialog', (dialog) => void dialog.accept());
  await cards.first().getByRole('button', { name: 'Reject' }).click();
  await expect(cards).toHaveCount(0);

  await page.goto('/dossier');
  await expect(page.getByText(`KEEP-${stamp}`)).toBeVisible();
  await expect(page.getByText(`DROP-${stamp}`)).toHaveCount(0);

  await page.evaluate(
    (id) => fetch(`/api/v1/agents/${id}/revoke`, { method: 'POST' }).then((r) => r.status),
    made.id,
  );
  expect((await agent.get('/api/v1/agent/proposals')).status()).toBe(401);
  await agent.dispose();
});

test('a supervisor finds no review page', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/to-review');
  await expect(page.getByRole('heading', { name: 'To review' })).toHaveCount(0);
});
