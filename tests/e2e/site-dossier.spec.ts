import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC4, ADR 0031 amendment of 4 December 2026: a site's supervisor reads, on the site page, the
// kind and days of the papers recorded for the crew and their employers, never references. A
// worker and a supervisor of another site cannot read them.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';

const day = (offset: number): string =>
  new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);

test('a supervisor sees the papers on file for the crew of their site, and no one else does', async ({
  browser,
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  // A subcontractor and its posted worker of their own, so the browser projects do not meet.
  const suffix = `${test.info().project.name} ${String(Date.now())}`;
  const worker = `Piotr ${suffix} (demo)`;
  const employer = `Scaffolds ${suffix} (demo)`;
  const statuses = await page.evaluate(
    async ([workerName, employerName, site, a1Until, insuranceUntil]) => {
      const send = (method: string, url: string, body: unknown) =>
        fetch(`/api/v1${url}`, {
          method,
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
      const createdEmployer = await send('POST', '/employers', { displayName: employerName });
      const { id: employerId } = (await createdEmployer.json()) as { id: string };
      const createdWorker = await send('POST', '/workers', {
        displayName: workerName,
        employerId,
        startsOn: '2026-01-05',
      });
      const { id: workerId } = (await createdWorker.json()) as { id: string };
      const { workers } = (await (await fetch('/api/v1/workers')).json()) as {
        workers: { id: string; engagements: { id: string; version: number }[] }[];
      };
      const engagement = workers.find((candidate) => candidate.id === workerId)?.engagements[0];
      if (engagement === undefined) throw new Error('The new worker has no engagement.');
      const posted = await send('PUT', `/engagements/${engagement.id}/posting`, {
        version: engagement.version,
        postingStatus: 'posted',
      });
      const assigned = await send('POST', `/worksites/${site}/assignments`, {
        workerId,
        siteRole: 'crew',
        startsOn: '2026-01-05',
      });
      const a1 = await send('POST', '/dossier-documents', {
        id: crypto.randomUUID(),
        workerId,
        kind: 'a1',
        reference: 'SYNTH-A1-SITE-E2E',
        issuingCountry: 'PL',
        validFrom: '2026-01-05',
        validUntil: a1Until,
      });
      const insurance = await send('POST', '/dossier-documents', {
        id: crypto.randomUUID(),
        employerId,
        kind: 'liability-insurance',
        reference: 'SYNTH-POLICY-SITE-E2E',
        validFrom: '2026-01-05',
        validUntil: insuranceUntil,
      });
      return [
        createdEmployer.status,
        createdWorker.status,
        posted.status,
        assigned.status,
        a1.status,
        insurance.status,
      ];
    },
    [worker, employer, HARBOUR, day(10), day(-3)] as const,
  );
  expect(statuses).toEqual([201, 201, 200, 201, 201, 201]);

  // Sam supervises Harbour Lane: on a narrow phone, the section shows validity in words.
  const samContext = await browser.newContext({ viewport: { width: 320, height: 640 } });
  const sam = await samContext.newPage();
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto(`/sites/${HARBOUR}`);
  const papers = sam.getByRole('region', { name: 'Papers on file' });
  await expect(papers).toContainText('The office keeps the dossier.');
  const crew = papers.getByRole('listitem').filter({ hasText: worker }).first();
  await expect(crew).toContainText(`Employer: ${employer}. Engaged as: Posted to Belgium.`);
  await expect(crew.getByRole('list', { name: `Papers of ${worker}` })).toContainText(
    'A1 certificate',
  );
  await expect(crew).toContainText('Ends soon');
  await expect(crew).toContainText(
    'Posted to Belgium, but no current Limosa declaration recorded. Ask the office.',
  );
  await expect(crew).toContainText('Not recorded: Limosa declaration');
  const company = papers.getByRole('list', { name: `Papers of ${employer}` });
  await expect(company).toContainText('Liability insurance');
  await expect(company).toContainText('Ended');
  await expect(papers).not.toContainText('SYNTH');
  await expect(papers.getByRole('link')).toHaveCount(0);
  await expect(papers.getByRole('button')).toHaveCount(0);
  const overflow = await sam.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  await expectNoAxeViolations(sam);

  // Another site answers 404 to Sam, whatever he asks for.
  const other = await sam.evaluate(
    async ([yard]) => (await fetch(`/api/v1/worksites/${yard}/dossier`)).status,
    [YARD] as const,
  );
  expect(other).toBe(404);
  await samContext.close();

  // A worker cannot read it, even for the site they work on.
  const robinContext = await browser.newContext();
  const robin = await robinContext.newPage();
  await signInAs(robin, /Robin Worker/);
  const refused = await robin.evaluate(
    async ([site]) => (await fetch(`/api/v1/worksites/${site}/dossier`)).status,
    [HARBOUR] as const,
  );
  expect(refused).toBe(403);
  await robinContext.close();
});
