import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

/**
 * BC20, ADR 0034: a supervisor sends a note in Dutch with a French version to the crew of
 * Harbour Lane 12 (Robin, with a sign-in, and Kim, without). Robin reads it in his language, or
 * the original marked as not translated, and confirms; the supervisor sees who confirmed.
 * The browser projects share one database, so each sends its own text.
 */
test('a note in Dutch with a French version reaches the crew, who confirm reading it', async ({
  browser,
}, testInfo) => {
  const tag = testInfo.project.name;
  const dutch = `Helm verplicht op de vloerplaat (${tag}).`;
  const french = `Casque obligatoire sur la dalle (${tag}).`;

  const supervisorContext = await browser.newContext();
  const supervisor = await supervisorContext.newPage();
  await signInAs(supervisor, /Sam Supervisor/);
  await supervisor
    .getByRole('navigation', { name: 'Main' })
    .getByRole('link', { name: 'Sites' })
    .click();
  await supervisor
    .getByRole('region', { name: 'Sites', exact: true })
    .getByRole('link', { name: 'Harbour Lane 12 (demo)' })
    .click();
  const messages = supervisor.getByRole('region', { name: 'Site messages' });
  await messages.getByLabel('Kind').selectOption({ label: 'Safety note' });
  await messages.getByLabel('Written in').selectOption({ label: 'Dutch' });
  await messages.getByLabel('Message in Dutch').fill(dutch);
  await messages.getByLabel('Version in French').fill(french);
  await messages.getByRole('button', { name: 'Send to the crew' }).click();
  await expect(messages.getByRole('status')).toContainText('Sent to 2 people.');
  const sent = messages.getByRole('listitem').filter({ hasText: dutch });
  await expect(sent).toContainText('Written in: Dutch, French.');
  await expect(sent).toContainText('Kim Roofer (demo, no login): has no sign-in');
  await expect(sent).toContainText('Robin Worker (demo): not confirmed yet');
  await expectNoAxeViolations(supervisor);

  // In English there is no version: the original, marked as not translated.
  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  const card = worker.getByRole('region', { name: 'Messages from your site' });
  const note = card.getByRole('listitem').filter({ hasText: dutch });
  await expect(note).toContainText('Not available in your language. Shown in Dutch');
  await expectNoAxeViolations(worker);
  await note.getByRole('button', { name: 'I have read this' }).click();
  await expect(note).toContainText(/Confirmed\.|You confirmed reading this on/);

  // In French, the French version, with the original one tap away.
  await worker.evaluate(() => {
    localStorage.setItem('flie.language', 'fr');
  });
  await worker.reload();
  const carte = worker.getByRole('region', { name: 'Messages de votre chantier' });
  const version = carte.getByRole('listitem').filter({ hasText: french });
  await expect(version).not.toContainText('Pas disponible dans votre langue');
  await expect(version).toContainText('Vous avez confirmé l’avoir lu le');
  await expectNoAxeViolations(worker);

  await supervisor.reload();
  await expect(
    supervisor
      .getByRole('region', { name: 'Site messages' })
      .getByRole('listitem')
      .filter({ hasText: dutch }),
  ).toContainText('Robin Worker (demo): confirmed on');
  await workerContext.close();
  await supervisorContext.close();
});
