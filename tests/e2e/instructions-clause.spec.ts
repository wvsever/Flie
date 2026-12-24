import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

// BC26, ADR 0047 amendment of 7 December 2026 (Act of 24 July 1987, art. 31): a crew message to
// a site whose crew includes another company's workers shows the sender one note before sending
// until the chain records the instructions clause on a contract the company is party to. Advice
// only: the message is sent either way. A supervisor sees it only for their own sites.

const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
/** Sam Supervisor (demo)'s worker record, from database/seed/demo.sql. */
const SAM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01';
/** Harbour Lane yard (demo), which Sam does not supervise. */
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';

test('the art. 31 note shows before a crew message until the chain records the clause', async ({
  browser,
}) => {
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  const problems = collectProblems(admin);
  await signInAs(admin, /Alex Admin/);
  // A project, site, subcontractor and crew of their own, so the browser projects do not meet.
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  const made = await admin.evaluate(
    async ([tag, ownId, samId]) => {
      const post = async (url: string, body: unknown) => {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
        return {
          status: response.status,
          body: (await response.json()) as { id?: string; party?: { id: string } },
        };
      };
      const project = await post('/api/v1/projects', { label: `Clause ${tag} (demo)` });
      const projectId = String(project.body.id);
      const site = await post('/api/v1/worksites', {
        label: `Clause site ${tag} (demo)`,
        address: 'Voorbeeldstraat 2, 3000 Leuven',
        latitude: 50.88,
        longitude: 4.7,
        projectId,
      });
      const siteId = String(site.body.id);
      const plasterer = await post('/api/v1/employers', {
        displayName: `Plastering ${tag} (demo)`,
      });
      const statuses = [project.status, site.status, plasterer.status];
      for (const [name, employerId] of [
        [`Plasterer A ${tag} (demo)`, String(plasterer.body.id)],
        [`Plasterer B ${tag} (demo)`, String(plasterer.body.id)],
        [`Own mason ${tag} (demo)`, ownId],
      ]) {
        const worker = await post('/api/v1/workers', {
          displayName: name,
          employerId,
          startsOn: '2026-01-05',
        });
        const assignment = await post(`/api/v1/worksites/${siteId}/assignments`, {
          workerId: worker.body.id,
          siteRole: 'crew',
          startsOn: '2026-01-05',
        });
        statuses.push(worker.status, assignment.status);
        if (employerId === ownId) continue;
        const shift = await post('/api/v1/plan/shifts', {
          id: crypto.randomUUID(),
          workerId: worker.body.id,
          worksiteId: siteId,
          date: new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
            new Date(),
          ),
          startsAt: '07:00',
          endsAt: '15:00',
        });
        statuses.push(shift.status);
      }
      const supervisor = await post(`/api/v1/worksites/${siteId}/assignments`, {
        workerId: samId,
        siteRole: 'supervisor',
        startsOn: '2026-01-05',
      });
      const chain = async (body: Record<string, unknown>) =>
        post(`/api/v1/projects/${projectId}/chain`, { id: crypto.randomUUID(), ...body });
      const client = await chain({ role: 'client', name: `Owner ${tag} (synthetic)` });
      const own = await chain({
        role: 'main-contractor',
        parentId: client.body.party?.id,
        name: `Flie Demo ${tag}`,
        ownCompany: true,
      });
      const sub = await chain({
        role: 'subcontractor',
        parentId: own.body.party?.id,
        name: `Plastering ${tag} (demo)`,
      });
      statuses.push(supervisor.status, client.status, own.status, sub.status);
      return { siteId, statuses };
    },
    [tag, OWN, SAM] as const,
  );
  expect(made.statuses.every((status) => status === 201)).toBe(true);

  // The administrator sees the note once, with the safety exception, and can still send.
  await admin.goto(`/sites/${made.siteId}`);
  const section = admin.getByRole('region', { name: 'Crew messages' });
  const note = section.getByRole('note');
  await expect(note).toHaveCount(1);
  await expect(note).toContainText(
    `Recipients who work for another company that day: 2 (Plastering ${tag} (demo))`,
  );
  await expect(note).toContainText('such as safety instructions, are excepted');
  await expectNoAxeViolations(admin);
  await section.getByLabel('Message', { exact: true }).fill(`Start with the north wall (${tag}).`);
  await section.getByRole('button', { name: 'Send to the crew' }).click();
  await expect(section.getByRole('status')).toContainText('Sent to 4 people.');

  // The Plan page says the same before publishing (ADR 0047 amendment of 23 December 2026).
  await admin.goto('/plan');
  const planned = admin
    .getByRole('region', { name: 'Another company’s workers on this plan' })
    .getByRole('listitem')
    .filter({ hasText: `Plastering ${tag} (demo), workers planned: 2` });
  await expect(planned).toHaveCount(1);
  await expectNoAxeViolations(admin);

  // Sam supervises this site: he sees the same note; for a site he does not supervise the read
  // is refused like the messages themselves.
  const samContext = await browser.newContext();
  const sam = await samContext.newPage();
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto(`/sites/${made.siteId}`);
  const samNote = sam.getByRole('region', { name: 'Crew messages' }).getByRole('note');
  await expect(samNote).toContainText('another company that day: 2');
  const refused = await sam.evaluate(async (site) => {
    const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
      new Date(),
    );
    return (await fetch(`/api/v1/worksites/${site}/crew-messages/crew?date=${day}`)).status;
  }, YARD);
  expect(refused).toBe(404);

  // Ticking the clause on the subcontractor's contract, under Sites, removes the note.
  await admin.goto('/sites');
  const projects = admin.locator('section[aria-labelledby="projects-heading"]');
  const row = projects
    .getByRole('listitem')
    .filter({ hasText: `Clause ${tag} (demo)` })
    .first();
  await row.getByText(/Chain of companies \(\d+\)/).click();
  const contract = row
    .getByRole('listitem')
    .filter({ hasText: `Plastering ${tag} (demo) · Subcontractor` });
  await expect(contract).toContainText('Instructions clause: not recorded.');
  await contract
    .getByRole('button', { name: `Record the instructions clause for Plastering ${tag} (demo)` })
    .click();
  await contract.getByLabel('This written contract lists the instructions').check();
  await contract.getByLabel('Contract signed on (optional)').fill('2026-11-20');
  await contract.getByLabel('Contract reference (optional)').fill('Contract SYN-7');
  await contract.getByRole('button', { name: 'Save' }).click();
  await expect(contract).toContainText('Instructions clause: recorded (');
  await expect(contract).toContainText('Contract SYN-7');
  // The company hired the plasterer and gives the instructions, so its works council is named.
  await expect(contract).toContainText('tells its works council about the contract');
  await expectNoAxeViolations(admin);

  // Wait for the crew read itself, so the absence of the note is not checked too early.
  const read = sam.waitForResponse((response) => response.url().includes('/crew-messages/crew?'));
  await sam.reload();
  expect((await read).status()).toBe(200);
  await expect(sam.getByRole('region', { name: 'Crew messages' })).toBeVisible();
  await expect(sam.getByRole('region', { name: 'Crew messages' }).getByRole('note')).toHaveCount(0);

  const chain = admin.waitForResponse((response) =>
    /\/projects\/[^/]+\/chain$/.test(response.url()),
  );
  await admin.goto('/plan');
  await chain;
  await expect(admin.getByRole('region', { name: 'Ready to start' })).toBeVisible();
  await expect(planned).toHaveCount(0);

  expect(problems).toEqual([]);
  await adminContext.close();
  await samContext.close();
});
