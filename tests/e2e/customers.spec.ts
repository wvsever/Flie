import { expect, test, type Page } from './fixtures';
import {
  FIRST_SCREEN_TIMEOUT_MS,
  collectProblems,
  expectNoAxeViolations,
  openFromMore,
  signInAs,
} from './support';

/** Harbour Lane renovation (demo) and its main site, from database/seed/demo.sql. */
const HARBOUR_PROJECT = 'Harbour Lane renovation (demo)';
const HARBOUR_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test.describe.configure({ mode: 'serial' });

/** The company's local date (Europe/Brussels) plus some days, as YYYY-MM-DD. */
function daysFromToday(days: number): string {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
    new Date(),
  );
  const [year, month, day] = today.split('-').map(Number);
  return new Date(Date.UTC(year ?? 1970, (month ?? 1) - 1, (day ?? 1) + days))
    .toISOString()
    .slice(0, 10);
}

/** A visit's date as the app writes it in English, e.g. "Thursday 10 December". */
function written(date: string, year: boolean): string {
  const [y, m, d] = date.split('-').map(Number);
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    ...(year ? { year: 'numeric' } : {}),
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1)));
}

async function addCustomer(admin: Page, name: string): Promise<string> {
  await admin.goto('/customers');
  await expect(admin.getByRole('heading', { level: 1, name: 'Customers' })).toBeVisible();
  await admin.getByLabel('Name').fill(name);
  await admin.getByLabel('Email address').fill('homeowner@example.invalid');
  await admin.getByRole('button', { name: 'Add customer' }).click();
  const card = admin.getByRole('article', { name });
  await expect(card).toContainText('Has not signed in yet');
  // The new customer's id, as the page itself reads it.
  const { customers } = await admin.evaluate(async () => {
    const response = await fetch('/api/v1/customers');
    return (await response.json()) as { customers: { id: string; displayName: string }[] };
  });
  const customer = customers.find((item) => item.displayName === name);
  if (customer === undefined) throw new Error(`${name} was not created`);
  return customer.id;
}

/** Signs a customer in through the loopback development sign-in (as `signInAs` does for staff). */
async function signInAsCustomer(page: Page, customerId: string): Promise<void> {
  await page.goto('/sign-in');
  const status = await page.evaluate(async (id) => {
    const response = await fetch('/api/v1/dev/customer-sign-in', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ customerId: id }),
    });
    return response.status;
  }, customerId);
  expect(status).toBe(204);
  await page.goto('/customer');
  await expect(page.getByRole('heading', { level: 1, name: 'Your visits' })).toBeVisible({
    timeout: FIRST_SCREEN_TIMEOUT_MS,
  });
}

test('an administrator gives a customer a project, and the customer follows the visits', async ({
  browser,
}) => {
  const name = `Hanne Homeowner ${String(Date.now())} (demo)`;
  const note = `Clear the hallway ${String(Date.now())}`;
  const first = daysFromToday(10);
  const moved = daysFromToday(12);

  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  const adminProblems = collectProblems(admin);
  await signInAs(admin, /Alex Admin/);
  await openFromMore(admin, 'Customers');
  await expect(admin).toHaveURL(/\/customers$/);
  const customerId = await addCustomer(admin, name);
  const card = admin.getByRole('article', { name });

  await card.getByRole('button', { name: 'Give access to a project' }).click();
  await card.getByLabel('Project', { exact: true }).selectOption({ label: HARBOUR_PROJECT });
  await card.getByRole('button', { name: 'Give access' }).click();
  await expect(card.getByRole('listitem').filter({ hasText: HARBOUR_PROJECT })).toBeVisible();

  // The invitation link is shown once, with the token in the fragment.
  await card.getByRole('button', { name: 'Create invitation' }).click();
  const link = card.getByLabel(`Invitation link for ${name}`);
  await expect(link).toHaveValue(/\/customer-invite#token=[^&\s]+$/);
  await expect(card).toContainText('Invitation waiting, until');
  await expectNoAxeViolations(admin);
  await admin.reload();
  await expect(admin.getByRole('article', { name })).toContainText('Invitation waiting');
  await expect(admin.getByLabel(`Invitation link for ${name}`)).toHaveCount(0);

  // A confirmed visit with what to prepare, then moved two days later.
  await admin.goto(`/sites/${HARBOUR_SITE}`);
  const visits = admin.getByRole('region', { name: 'Customer visits' });
  await visits.getByLabel('Date', { exact: true }).fill(first);
  await visits.getByLabel('Time of day').selectOption('morning');
  await visits.getByLabel('What to prepare (optional)').fill(note);
  await visits.getByRole('radio', { name: 'Yes: confirmed' }).check();
  await visits.getByRole('button', { name: 'Add visit' }).click();
  const visit = visits.getByRole('listitem').filter({ hasText: note });
  await expect(visit).toContainText('Confirmed');
  await expect(visit).toContainText(`${written(first, false)}, morning`);
  await visit.getByRole('button', { name: /^Move the visit of/ }).click();
  await visit.getByLabel('New date').fill(moved);
  await visit.getByLabel('Time of day').selectOption('afternoon');
  await visit.getByRole('button', { name: 'Move', exact: true }).click();
  await expect(visit).toContainText(`${written(moved, false)}, afternoon`);
  await expect(visit).toContainText(`Moved from ${written(first, false)}, morning`);
  await expectNoAxeViolations(admin);

  // The customer sees the visit written out and says they can't be there.
  const customerContext = await browser.newContext();
  const customer = await customerContext.newPage();
  const customerProblems = collectProblems(customer);
  await signInAsCustomer(customer, customerId);
  const project = customer.getByRole('region', { name: HARBOUR_PROJECT });
  const theirs = project.getByRole('article').filter({ hasText: note });
  await expect(theirs.getByRole('heading')).toHaveText(`${written(moved, true)} in the afternoon`);
  await expect(theirs).toContainText(
    `Moved from ${written(first, false)} in the morning to ${written(moved, false)} in the afternoon.`,
  );
  await expect(theirs).toContainText('Please prepare');
  await theirs.getByRole('button', { name: 'I can’t be there' }).click();
  await theirs.getByLabel('A short note for the office').fill('Away that week (demo)');
  await theirs.getByRole('button', { name: 'Tell the office' }).click();
  await expect(theirs.getByRole('status')).toContainText('The office was told on');
  await expect(theirs).toContainText('Away that week (demo)');
  await expect(theirs.getByRole('button', { name: 'I can’t be there' })).toHaveCount(0);

  // The office sees the flag and handles it.
  await admin.reload();
  const flagged = admin
    .getByRole('region', { name: 'Customer visits' })
    .getByRole('listitem')
    .filter({ hasText: note });
  await expect(flagged).toContainText(`${name} can’t be there`);
  await expect(flagged).toContainText('Away that week (demo)');
  await flagged.getByRole('button', { name: 'Mark as handled' }).click();
  await expect(flagged).not.toContainText('Away that week (demo)');
  await expect(flagged.getByRole('button', { name: 'Mark as handled' })).toHaveCount(0);

  expect(adminProblems).toEqual([]);
  expect(customerProblems).toEqual([]);
  await customerContext.close();
  await adminContext.close();
});

test('a customer stays in their own area, without staff menus, workers or hours', async ({
  browser,
}) => {
  const name = `Hugo Homeowner ${String(Date.now())} (demo)`;
  const note = `Move the car ${String(Date.now())}`;
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  const customerId = await addCustomer(admin, name);
  const card = admin.getByRole('article', { name });
  await card.getByRole('button', { name: 'Give access to a project' }).click();
  await card.getByLabel('Project', { exact: true }).selectOption({ label: HARBOUR_PROJECT });
  await card.getByRole('button', { name: 'Give access' }).click();
  await expect(card.getByRole('listitem').filter({ hasText: HARBOUR_PROJECT })).toBeVisible();
  await admin.goto(`/sites/${HARBOUR_SITE}`);
  const visits = admin.getByRole('region', { name: 'Customer visits' });
  await visits.getByLabel('Date', { exact: true }).fill(daysFromToday(3));
  await visits.getByLabel('What to prepare (optional)').fill(note);
  await visits.getByRole('radio', { name: 'Yes: confirmed' }).check();
  await visits.getByRole('button', { name: 'Add visit' }).click();
  await expect(visits.getByRole('listitem').filter({ hasText: note })).toContainText('Confirmed');
  await expectNoAxeViolations(admin);
  await adminContext.close();

  const customerContext = await browser.newContext();
  const customer = await customerContext.newPage();
  const problems = collectProblems(customer);
  await signInAsCustomer(customer, customerId);
  await expect(customer.getByText(note)).toBeVisible();
  await expectNoAxeViolations(customer);

  for (const path of ['/', '/sites', `/sites/${HARBOUR_SITE}`, '/timesheets', '/sign-in']) {
    await customer.goto(path);
    await expect(customer).toHaveURL(/\/customer$/);
    await expect(customer.getByRole('heading', { level: 1, name: 'Your visits' })).toBeVisible();
    await expect(customer.getByRole('navigation', { name: 'Main' })).toHaveCount(0);
  }
  // The heading shows before the visits arrive: wait for them, so the checks below read the whole
  // page and signing out does not cut off a request (a 401 in the console).
  await expect(customer.getByText(note)).toBeVisible();
  // The seed's workers and anything that reads like hours never reach a customer.
  const text = await customer.locator('main').innerText();
  for (const worker of ['Robin Worker', 'Sam Supervisor', 'Alex Admin', 'Kim Roofer']) {
    expect(text).not.toContain(worker);
  }
  expect(text).not.toMatch(/\b\d{1,2}:\d{2}\b/);
  expect(text).not.toMatch(/\bhours?\b/i);
  expect(text).not.toContain('Harbour Lane, 9999');

  // Signing out leaves the customer area for good.
  await customer.getByRole('button', { name: 'Sign out' }).click();
  await expect(customer.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  expect(problems).toEqual([]);
  // Opening the customer area again asks the server, which no longer knows the session.
  await customer.goto('/customer');
  await expect(customer).toHaveURL(/\/sign-in/);
  await customerContext.close();
});

test('the invitation page previews a valid invitation and refuses a revoked one', async ({
  browser,
}) => {
  const name = `Ines Invitee ${String(Date.now())} (demo)`;
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await addCustomer(admin, name);
  const card = admin.getByRole('article', { name });
  await card.getByRole('button', { name: 'Create invitation' }).click();
  const link = await card.getByLabel(`Invitation link for ${name}`).inputValue();

  const visitorContext = await browser.newContext();
  const visitor = await visitorContext.newPage();
  await visitor.goto(link);
  await expect(visitor.getByRole('heading', { level: 1 })).toContainText('Follow your project');
  await expect(visitor.getByText(`invited ${name} to see when the team comes`)).toBeVisible();
  await expect(visitor.getByText(/can be used once, until/)).toBeVisible();
  // The token leaves the address bar straight away.
  await expect(visitor).toHaveURL(/\/customer-invite$/);
  await expectNoAxeViolations(visitor);

  await card.getByRole('button', { name: 'Revoke invitation' }).click();
  await expect(card).not.toContainText('Invitation waiting');
  // Opened again later, as from the message it came in.
  const later = await visitorContext.newPage();
  await later.goto(link);
  await expect(later.getByRole('alert')).toContainText(
    'not valid, has expired or was already used',
  );
  await expect(later.getByRole('button', { name: /Accept|Sign in/ })).toHaveCount(0);
  await expectNoAxeViolations(later);
  await visitorContext.close();
  await adminContext.close();
});

test('an administrator shares a read-only link, anyone with it sees the visits, and a revoked link stops working', async ({
  browser,
}) => {
  const note = `Keep the gate open ${String(Date.now())}`;
  const label = `Sent to the homeowner ${String(Date.now())}`;
  const date = daysFromToday(5);
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  const adminProblems = collectProblems(admin);
  await signInAs(admin, /Alex Admin/);
  await admin.goto(`/sites/${HARBOUR_SITE}`);
  const visits = admin.getByRole('region', { name: 'Customer visits' });
  await visits.getByLabel('Date', { exact: true }).fill(date);
  await visits.getByLabel('Time of day').selectOption('morning');
  await visits.getByLabel('What to prepare (optional)').fill(note);
  await visits.getByRole('radio', { name: 'Yes: confirmed' }).check();
  await visits.getByRole('button', { name: 'Add visit' }).click();
  await expect(visits.getByRole('listitem').filter({ hasText: note })).toContainText('Confirmed');

  // The link: a note for the office, an expiry 30 days ahead by default, its URL shown once.
  const links = admin.getByRole('group', { name: 'Share a read-only link' });
  await expect(links.getByLabel('Works until')).toHaveValue(daysFromToday(30));
  await links.getByLabel('Note for yourself').fill(label);
  await links.getByRole('button', { name: 'Create link' }).click();
  const field = links.getByLabel(`Read-only link “${label}”`);
  await expect(field).toHaveValue(/\/customer\/link#token=[A-Za-z0-9_-]{43}$/);
  await expect(links.getByRole('status')).toContainText('share it only with the customer');
  const url = await field.inputValue();
  const row = links.getByRole('listitem').filter({ hasText: label });
  await expect(row).toContainText('Works');
  await expect(row).toContainText('not opened yet');
  await expectNoAxeViolations(admin);

  // Anyone with the link, without an account, sees the visit and nothing to act on.
  const visitorContext = await browser.newContext();
  const visitor = await visitorContext.newPage();
  const visitorProblems = collectProblems(visitor);
  await visitor.goto(url);
  await expect(visitor.getByRole('heading', { level: 1 })).toHaveText(HARBOUR_PROJECT);
  // The token leaves the address bar straight away.
  await expect(visitor).toHaveURL(/\/customer\/link$/);
  const seen = visitor.getByRole('article').filter({ hasText: note });
  await expect(seen.getByRole('heading')).toHaveText(`${written(date, true)} in the morning`);
  await expect(seen).toContainText('Please prepare');
  await expect(visitor.getByRole('button', { name: 'I can’t be there' })).toHaveCount(0);
  const text = await visitor.locator('main').innerText();
  for (const hidden of ['Robin Worker', 'Sam Supervisor', 'Alex Admin', 'Harbour Lane, 9999'])
    expect(text).not.toContain(hidden);
  await expectNoAxeViolations(visitor);
  expect(visitorProblems).toEqual([]);

  // The office sees the opening, then revokes the link after confirming.
  await admin.reload();
  const opened = admin
    .getByRole('group', { name: 'Share a read-only link' })
    .getByRole('listitem')
    .filter({ hasText: label });
  await expect(opened).toContainText('opened 1×');
  await expect(admin.getByLabel(`Read-only link “${label}”`)).toHaveCount(0);
  admin.once('dialog', (dialog) => void dialog.accept());
  await opened.getByRole('button', { name: `Revoke the link “${label}”` }).click();
  await expect(opened).toContainText('Revoked');
  await expect(opened.getByRole('button')).toHaveCount(0);
  expect(adminProblems).toEqual([]);

  // Opened again later, as from the message it came in.
  const later = await visitorContext.newPage();
  await later.goto(url);
  await expect(later.getByRole('heading', { level: 1 })).toHaveText('This link no longer works');
  await expect(later.getByRole('alert')).toContainText('Ask');
  await expect(later.getByText(note)).toHaveCount(0);
  await expectNoAxeViolations(later);
  await visitorContext.close();
  await adminContext.close();
});

/** A real 1×1 PNG, so the browser decodes and re-encodes it like a camera photo. */
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

test('an administrator shows a work-order photo to the customer, who sees it in their area and on the link', async ({
  browser,
}) => {
  const title = `Progress photo ${String(Date.now())} (demo)`;
  const name = `Petra Homeowner ${String(Date.now())} (demo)`;
  const label = `Photos for the homeowner ${String(Date.now())}`;

  // A work order at the project's site with one photo from the assigned worker.
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  const adminProblems = collectProblems(admin);
  await signInAs(admin, /Alex Admin/);
  await admin.goto(`/sites/${HARBOUR_SITE}`);
  const orders = admin.getByRole('region', { name: 'Work orders' });
  await orders.getByLabel('Title').fill(title);
  await orders.getByRole('button', { name: 'Create' }).click();
  const row = orders.getByRole('listitem').filter({ hasText: title });
  await row.getByLabel('Assign to').selectOption({ label: 'Robin Worker (demo)' });
  await row.getByRole('button', { name: 'Assign' }).click();
  await expect(row).toContainText('For Robin Worker (demo)');

  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  const mine = worker
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await mine.getByRole('button', { name: 'Start' }).click();
  await expect(mine).toContainText('In progress');
  await mine
    .getByLabel('Add photo')
    .setInputFiles({ name: 'site.png', mimeType: 'image/png', buffer: PNG });
  await expect(mine).toContainText('Photo added.', { timeout: 20_000 });
  // The worker is not offered the choice: only administrators share photos.
  await mine.getByRole('button', { name: 'Show photos' }).click();
  await expect(mine.getByRole('img', { name: `Photo 1 of ${title}` })).toBeVisible();
  await expect(mine.getByRole('checkbox')).toHaveCount(0);
  await workerContext.close();

  // The administrator shows it to the project's customers from the site's work orders.
  await admin.reload();
  const review = admin
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await review.getByRole('button', { name: 'Show photos' }).click();
  const thumbnail = review.getByRole('img', { name: `Photo 1 of ${title}` });
  await expect(thumbnail).toBeVisible();
  const photoId = ((await thumbnail.getAttribute('src')) ?? '').split('/').pop() ?? '';
  expect(photoId).toMatch(/^[0-9a-f-]{36}$/);
  const toggle = review.getByRole('checkbox', { name: 'Show photo 1 to the customer' });
  await toggle.check();
  await expect(review.getByRole('status')).toContainText('The customer now sees this photo.');
  await expectNoAxeViolations(admin);

  // A customer with access sees it under Photos, with the site and the date, nothing more.
  const customerId = await addCustomer(admin, name);
  const card = admin.getByRole('article', { name });
  await card.getByRole('button', { name: 'Give access to a project' }).click();
  await card.getByLabel('Project', { exact: true }).selectOption({ label: HARBOUR_PROJECT });
  await card.getByRole('button', { name: 'Give access' }).click();
  await expect(card.getByRole('listitem').filter({ hasText: HARBOUR_PROJECT })).toBeVisible();

  const customerContext = await browser.newContext();
  const customer = await customerContext.newPage();
  const customerProblems = collectProblems(customer);
  await signInAsCustomer(customer, customerId);
  const project = customer.getByRole('region', { name: HARBOUR_PROJECT });
  await expect(project.getByRole('heading', { level: 3, name: 'Photos' })).toBeVisible();
  const theirs = project.locator(`li[data-photo="${photoId}"]`);
  await expect(theirs).toContainText('Harbour Lane 12 (demo)');
  // Each photo is fetched only once it scrolls into view.
  await theirs.scrollIntoViewIfNeeded();
  const image = theirs.getByRole('img');
  await expect(image).toHaveAttribute('src', /^blob:/);
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(1);
  const text = await customer.locator('main').innerText();
  for (const hidden of ['Robin Worker', title]) expect(text).not.toContain(hidden);
  await expectNoAxeViolations(customer);

  // The read-only link shows it too, fetched with the token in the request body.
  await admin.goto(`/sites/${HARBOUR_SITE}`);
  const links = admin.getByRole('group', { name: 'Share a read-only link' });
  await links.getByLabel('Note for yourself').fill(label);
  await links.getByRole('button', { name: 'Create link' }).click();
  const url = await links.getByLabel(`Read-only link “${label}”`).inputValue();
  const visitorContext = await browser.newContext();
  const visitor = await visitorContext.newPage();
  const visitorProblems = collectProblems(visitor);
  const imageRequests: string[] = [];
  visitor.on('request', (request) => {
    if (request.url().includes('/project-link/photos/')) imageRequests.push(request.url());
  });
  await visitor.goto(url);
  await expect(visitor.getByRole('heading', { level: 1 })).toHaveText(HARBOUR_PROJECT);
  await visitor.locator(`li[data-photo="${photoId}"]`).scrollIntoViewIfNeeded();
  const shown = visitor.locator(`li[data-photo="${photoId}"]`).getByRole('img');
  await expect.poll(() => shown.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(1);
  const token = url.split('#token=')[1] ?? '';
  expect(imageRequests.length).toBeGreaterThan(0);
  for (const requested of imageRequests) expect(requested).not.toContain(token);
  await expectNoAxeViolations(visitor);

  // Unsharing takes it away at once, from the customer and from the link.
  await admin.goto(`/sites/${HARBOUR_SITE}`);
  const again = admin
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await again.getByRole('button', { name: 'Show photos' }).click();
  await again.getByRole('checkbox', { name: 'Show photo 1 to the customer' }).uncheck();
  await expect(again.getByRole('status')).toContainText('The customer no longer sees this photo.');
  await customer.reload();
  await expect(customer.getByRole('heading', { level: 1, name: 'Your visits' })).toBeVisible();
  await expect(customer.locator(`li[data-photo="${photoId}"]`)).toHaveCount(0);
  const reopened = await visitorContext.newPage();
  await reopened.goto(url);
  await expect(reopened.getByRole('heading', { level: 1 })).toHaveText(HARBOUR_PROJECT);
  await expect(reopened.locator(`li[data-photo="${photoId}"]`)).toHaveCount(0);

  expect(adminProblems).toEqual([]);
  expect(customerProblems).toEqual([]);
  expect(visitorProblems).toEqual([]);
  await visitorContext.close();
  await customerContext.close();
  await adminContext.close();
});
