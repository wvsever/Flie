import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC8, ADR 0039: the company requires a qualification on a site; the plan warns for a planned
// worker who lacks it until it is recorded; a supervisor reads validity only; a worker sees their
// own records on Today. Amendment of 5 December 2026: the site's supervisor records in one tap
// that it is a temporary or mobile construction site; basic safety training is then shown as what
// the royal decree asks, with its source, never as certain and never as a block; the dossier
// offers grounds that need proof, derives no end date, and shows the PC 124 refresher only for a
// worker the company marked as a PC 124 blue-collar worker.

const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';

test('a missing qualification warns on the plan until it is recorded, and never blocks', async ({
  browser,
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  // A worker of their own, planned today at Harbour Lane, so the browser projects do not meet.
  const name = `Noor ${test.info().project.name} ${String(Date.now())} (demo)`;
  const today = new Date().toISOString().slice(0, 10);
  const { assignmentId, statuses } = await page.evaluate(
    async ([displayName, employerId, site, day, robin]) => {
      const post = (url: string, body: unknown, method = 'POST') =>
        fetch(url, {
          method,
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
      const created = await post('/api/v1/workers', {
        displayName,
        employerId,
        startsOn: '2026-01-05',
      });
      const { id } = (await created.json()) as { id: string };
      const assigned = await post(`/api/v1/worksites/${site}/assignments`, {
        workerId: id,
        siteRole: 'crew',
        startsOn: '2026-01-05',
      });
      const planned = await post('/api/v1/plan/shifts', {
        id: crypto.randomUUID(),
        workerId: id,
        worksiteId: site,
        date: day,
        startsAt: '05:00',
        endsAt: '05:30',
      });
      // Robin's own first-aid course, for his Today.
      const robins = await post('/api/v1/safety-qualifications', {
        id: crypto.randomUUID(),
        workerId: robin,
        kind: 'first-aid',
        issuer: 'Synthetic Training Centre',
        reference: 'SYNTH-FA-E2E',
        obtainedOn: '2026-01-05',
        // Ending within 30 days, so Today shows it (6 December 2026 amendment of ADR 0039).
        validUntil: new Date(Date.now() + 10 * 86_400_000).toISOString().slice(0, 10),
      });
      const { id: assignmentId } = (await assigned.json()) as { id: string };
      return {
        assignmentId,
        statuses: [created.status, assigned.status, planned.status, robins.status],
      };
    },
    [name, OWN, HARBOUR, today, ROBIN] as const,
  );
  expect(statuses).toEqual([201, 201, 201, 201]);

  // The company requires first aid at Harbour Lane: its own choice, not a rule from Flie.
  await page.goto(`/sites/${HARBOUR}`);
  const site = page.getByRole('region', { name: 'Safety qualifications on this site' });
  await expect(site).toContainText('Flie does not say which training the law requires');
  // The other browser project shares this database and may have saved the choice already.
  const firstAid = site.getByLabel('First aid');
  if (!(await firstAid.isChecked())) {
    await firstAid.check();
    await site.getByRole('button', { name: 'Save' }).click();
    await expect(site.getByRole('status')).toContainText('Saved.');
  }
  const row = site.getByRole('listitem').filter({ hasText: name });
  await expect(row).toContainText('First aid: not recorded');
  await expectNoAxeViolations(page);

  await page.goto('/plan');
  const plan = page.getByRole('region', { name: 'Safety qualifications' });
  const warning = plan.getByRole('listitem').filter({ hasText: name });
  await expect(warning).toContainText(`${name} at Harbour Lane 12 (demo)`);
  await expect(warning).toContainText('First aid: not recorded');
  await expect(plan).toContainText('A warning never blocks the plan or the hours worked.');
  await expectNoAxeViolations(page);

  // The warning opens the worker in the dossier, where recording the course clears it.
  await warning.getByRole('link', { name: `Record it for ${name} in the dossier` }).click();
  await expect(page).toHaveURL(/\/dossier#worker-/);
  const block = page.locator('.worker').filter({ hasText: name });
  await expect(block).toBeInViewport();
  await block.getByText('Add a safety qualification').click();
  const form = block.getByRole('form', { name: `Add a safety qualification for ${name}` });
  await form.getByLabel('Qualification').selectOption('first-aid');
  await form.getByLabel('Obtained on').fill('2026-02-01');
  await form.getByRole('button', { name: 'Add' }).click();
  // The select already contains a First aid option before the save completes.
  // Wait for the persisted record in the list, which is populated by the dossier reload.
  const records = block.locator('flie-safety-qualifications');
  await expect(records.locator('ul.rows > li').filter({ hasText: 'First aid' })).toHaveCount(1);
  // A reload can recreate the disclosure; reopen it if the saved record closed it.
  if (!(await form.isVisible())) await block.getByText('Add a safety qualification').click();

  // An exemption from basic safety training, with a ground from the decree that needs proof.
  await form.getByLabel('Qualification').selectOption('basic-safety');
  await expect(form).toContainText('No fixed date in the royal decree');
  await form.getByLabel('This is an exemption').check();
  await form.getByLabel('Ground (optional)').selectOption('experience');
  await expect(form.getByLabel('Why exempt')).toHaveValue(
    'At least five years’ experience of work on temporary or mobile construction sites in the last ten (art. 50bis § 2), needs proof',
  );
  await form.getByLabel('Exempt from').fill('2026-02-01');
  await form.getByRole('button', { name: 'Add' }).click();
  await expect(records.locator('ul.rows')).toContainText(
    'exempt: At least five years’ experience of work on temporary or mobile construction sites in the last ten (art. 50bis § 2), needs proof',
  );
  // Not marked as a PC 124 blue-collar worker: the sector's refresher is not known to apply.
  await expect(records).toContainText('PC 124 refresher: not known to apply.');
  await records.getByText('PC 124 refresher', { exact: true }).click();
  const profile = records
    .locator('form')
    .filter({ has: page.getByLabel('PC 124 blue-collar worker') });
  await profile.getByLabel('PC 124 blue-collar worker').check();
  await profile.getByRole('button', { name: 'Save' }).click();
  // The decree's experience ground is not one of art. 6 of the PC 124 agreement: no § 3 date.
  await expect(records).toContainText(
    'PC 124 refresher: unknown, the recorded exemption ground is not one of art. 6 of the PC 124 agreement.',
  );
  await expectNoAxeViolations(page);
  await page.goto('/plan');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Plan');
  const after = page.getByRole('region', { name: 'Safety qualifications' });
  await expect(after.getByRole('heading', { name: 'Safety qualifications' })).toBeVisible();
  await expect(after.getByRole('listitem').filter({ hasText: name })).toHaveCount(0);

  // A supervisor of the site reads validity only; another site and the office's list stay closed.
  const samContext = await browser.newContext();
  const sam = await samContext.newPage();
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto(`/sites/${HARBOUR}`);
  const samSite = sam.getByRole('region', { name: 'Safety qualifications on this site' });
  await expect(samSite).toContainText('Required here:');
  await expect(samSite.getByRole('listitem').filter({ hasText: name })).toContainText(
    'Holds what is required',
  );
  await expect(samSite.getByRole('checkbox')).toHaveCount(0);
  await expect(samSite).not.toContainText('SYNTH');
  // One tap records that Harbour Lane is a temporary or mobile construction site. The other
  // browser project may have done so already; the same answer again changes nothing.
  const answers = samSite.getByRole('group', { name: 'Temporary or mobile construction site?' });
  await answers.getByRole('button', { name: 'Yes' }).click();
  await expect(answers.getByRole('button', { name: 'Yes' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(samSite).toContainText(
    'The royal decree asks for this for workers carrying out construction work on a temporary or mobile construction site: Basic safety training',
  );
  await expect(samSite).toContainText('Royal decree of 25 January 2001, arts. 50bis to 50septies');
  await expect(samSite).toContainText('AI reading of the saved text, not legal advice.');
  await expect(samSite).not.toContainText('required here for certain');
  await expectNoAxeViolations(sam);
  const refused = await sam.evaluate(
    async ([yard]) => [
      ...(await Promise.all(
        [`/api/v1/worksites/${yard}/safety`, '/api/v1/safety'].map(
          async (url) => (await fetch(url)).status,
        ),
      )),
      (
        await fetch(`/api/v1/worksites/${yard}/temporary-mobile`, {
          method: 'PUT',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ answer: 'yes' }),
        })
      ).status,
    ],
    [YARD] as const,
  );
  expect(refused).toEqual([404, 403, 403]);
  await samContext.close();

  // Robin sees his own course, ending soon, on Today.
  const robinContext = await browser.newContext();
  const robin = await robinContext.newPage();
  await signInAs(robin, /Robin Worker/);
  const mine = robin.getByRole('region', { name: 'My safety qualifications' });
  await expect(mine).toContainText('First aid');
  await expect(mine).toContainText('SYNTH-FA-E2E');
  await robinContext.close();

  // Tests that count Harbour Lane's crew share this worker's database: take Noor off it again.
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  const ended = await page.evaluate(
    async ([id, day]) =>
      (
        await fetch(`/api/v1/assignments/${id}/end`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ endsOn: day, version: 1 }),
        })
      ).status,
    [assignmentId, yesterday] as const,
  );
  expect(ended).toBe(200);
});
