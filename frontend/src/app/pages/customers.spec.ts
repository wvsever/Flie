import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { Customer, Project } from '../api/models';
import { Session } from '../session/session.service';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { Customers } from './customers';

const PROJECTS: Project[] = [
  {
    id: 'p1',
    label: 'Kitchen renovation',
    contractValueExclVatCents: null,
    contractRole: null,
    subcontractingLevels: null,
    priorNotice: null,
    state: 'active',
    version: 1,
  },
  {
    id: 'p2',
    label: 'Old roof',
    contractValueExclVatCents: null,
    contractRole: null,
    subcontractingLevels: null,
    priorNotice: null,
    state: 'archived',
    version: 1,
  },
];

const DANA: Customer = {
  id: 'c1',
  displayName: 'Dana Homeowner',
  email: 'dana@example.invalid',
  state: 'active',
  version: 2,
  signedIn: false,
  erased: false,
  pendingInvitation: { id: 'i1', expiresAt: '2026-12-10T10:00:00Z' },
  projects: [
    {
      accessId: 'a1',
      projectId: 'p1',
      projectLabel: 'Kitchen renovation',
      startsOn: '2026-11-01',
      endsOn: null,
      version: 1,
    },
  ],
};

const LEE: Customer = {
  id: 'c2',
  displayName: 'Lee Former',
  email: 'lee@example.invalid',
  state: 'deactivated',
  version: 5,
  signedIn: true,
  erased: false,
  pendingInvitation: null,
  projects: [],
};

describe('Customers', () => {
  let fixture: ComponentFixture<Customers>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(customers: Customer[] = [DANA, LEE]): Promise<void> {
    TestBed.configureTestingModule({
      imports: [Customers],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    TestBed.inject(Session).user.set({ id: 'a', displayName: 'Alex Admin', role: 'admin' });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Customers);
    fixture.detectChanges();
    answerLoad(customers);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function answerLoad(customers: Customer[]): void {
    http.expectOne('/api/v1/customers').flush({ customers });
    http.expectOne('/api/v1/projects').flush({ projects: PROJECTS });
  }

  function card(name: string): HTMLElement {
    const found = [...root.querySelectorAll<HTMLElement>('article')].find((article) =>
      article.querySelector('h3')?.textContent.includes(name),
    );
    if (found === undefined) throw new Error(`No card for ${name}`);
    return found;
  }

  function button(scope: HTMLElement, text: string): HTMLButtonElement {
    const found = [...scope.querySelectorAll<HTMLButtonElement>('button')].find(
      (item) => item.textContent.trim() === text,
    );
    if (found === undefined) throw new Error(`No button ${text}`);
    return found;
  }

  function type(input: HTMLInputElement | HTMLSelectElement, value: string): void {
    input.value = value;
    input.dispatchEvent(new Event(input instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  it('lists customers with their state, sign-in, invitation and projects', async () => {
    await render();
    const dana = card('Dana Homeowner');
    expect(dana.textContent).toContain('dana@example.invalid');
    expect(dana.textContent).toContain('Active');
    expect(dana.textContent).toContain('Has not signed in yet');
    expect(dana.textContent).toContain('Invitation waiting');
    expect(dana.textContent).toContain('Kitchen renovation');
    const lee = card('Lee Former');
    expect(lee.textContent).toContain('Deactivated');
    expect(lee.textContent).toContain('Has signed in');
    // A deactivated customer can be given access again, exported or erased; nothing else.
    expect([...lee.querySelectorAll('button')].map((b) => b.textContent.trim())).toEqual([
      'Give access again',
      'Erase',
    ]);
    expect(lee.textContent).toContain('makes them active again');
    expect(root.querySelector('h1')?.textContent).toContain('Customers');
  });

  it('adds a customer with a client-chosen id, kept for a retry after a lost answer', async () => {
    await render([]);
    expect(root.textContent).toContain('No customers yet.');
    type(must(root.querySelector<HTMLInputElement>('#customer-name')), ' Sam Client ');
    type(must(root.querySelector<HTMLInputElement>('#customer-email')), 'sam@example.invalid');
    fixture.detectChanges();
    must(root.querySelector<HTMLFormElement>('form')).requestSubmit();
    const first = http.expectOne({ method: 'POST', url: '/api/v1/customers' });
    const body = first.request.body as { id: string; displayName: string; email: string };
    expect(body.displayName).toBe('Sam Client');
    expect(body.email).toBe('sam@example.invalid');
    expect(body.id).toMatch(/^[0-9a-f-]{36}$/);
    first.error(new ProgressEvent('error'));
    await settle(fixture);
    must(root.querySelector<HTMLFormElement>('form')).requestSubmit();
    const retry = http.expectOne({ method: 'POST', url: '/api/v1/customers' });
    expect((retry.request.body as { id: string }).id).toBe(body.id);
    retry.flush({ ...DANA, id: body.id }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    answerLoad([DANA]);
    await settle(fixture);
  });

  it('keeps the add button disabled without a valid email address', async () => {
    await render([]);
    type(must(root.querySelector<HTMLInputElement>('#customer-name')), 'Sam Client');
    type(must(root.querySelector<HTMLInputElement>('#customer-email')), 'no-at-sign');
    fixture.detectChanges();
    expect(button(root, 'Add customer').disabled).toBe(true);
  });

  it('shows a new invitation link once, with the token in the fragment and a copy button', async () => {
    await render();
    button(card('Dana Homeowner'), 'New invitation').click();
    const created = http.expectOne({ method: 'POST', url: '/api/v1/customers/c1/invitations' });
    expect(created.request.body).toEqual({});
    created.flush(
      { invitationId: 'i2', token: 'synthetic-token-123', expiresAt: '2026-12-10T10:00:00Z' },
      { status: 201, statusText: 'Created' },
    );
    await settle(fixture);
    answerLoad([DANA, LEE]);
    await settle(fixture);
    const box = must(card('Dana Homeowner').querySelector<HTMLElement>('.link-box'));
    expect(box.getAttribute('role')).toBe('status');
    expect(box.textContent).toContain('Flie sends no email');
    expect(box.textContent).toContain('7 days');
    expect(box.querySelector('input')?.value).toBe(
      `${window.location.origin}/customer-invite#token=synthetic-token-123`,
    );
    expect(box.querySelector('input')?.getAttribute('aria-label')).toBe(
      'Invitation link for Dana Homeowner',
    );
    expect(button(box, 'Copy link')).toBeTruthy();
  });

  it('revokes a pending invitation', async () => {
    await render();
    button(card('Dana Homeowner'), 'Revoke invitation').click();
    http
      .expectOne({ method: 'DELETE', url: '/api/v1/customer-invitations/i1' })
      .flush(null, { status: 204, statusText: 'No Content' });
    await settle(fixture);
    answerLoad([{ ...DANA, pendingInvitation: null }, LEE]);
    await settle(fixture);
    expect(card('Dana Homeowner').textContent).not.toContain('Invitation waiting');
  });

  it('edits a customer, sending only what changed with the expected version', async () => {
    await render();
    button(card('Dana Homeowner'), 'Edit').click();
    await settle(fixture);
    type(must(root.querySelector<HTMLInputElement>('#edit-email-c1')), 'dana.new@example.invalid');
    fixture.detectChanges();
    button(card('Dana Homeowner'), 'Save').click();
    const patch = http.expectOne({ method: 'PATCH', url: '/api/v1/customers/c1' });
    expect(patch.request.body).toEqual({
      expectedVersion: 2,
      email: 'dana.new@example.invalid',
    });
    patch.flush({ ...DANA, email: 'dana.new@example.invalid', version: 3 });
    await settle(fixture);
    answerLoad([{ ...DANA, email: 'dana.new@example.invalid', version: 3 }, LEE]);
    await settle(fixture);
    expect(card('Dana Homeowner').textContent).toContain('dana.new@example.invalid');
  });

  it('shows a conflict and reloads the latest state on 409', async () => {
    await render();
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    button(card('Dana Homeowner'), 'Deactivate').click();
    const deactivate = http.expectOne({
      method: 'POST',
      url: '/api/v1/customers/c1/deactivate',
    });
    expect(deactivate.request.body).toEqual({ expectedVersion: 2 });
    deactivate.flush(
      { status: 409, reason: 'stale-version' },
      { status: 409, statusText: 'Conflict' },
    );
    await settle(fixture);
    answerLoad([{ ...DANA, version: 3 }, LEE]);
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain(
      'Someone else changed this',
    );
  });

  it('asks before deactivating and does nothing when declined', async () => {
    await render();
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    button(card('Dana Homeowner'), 'Deactivate').click();
    expect(confirm).toHaveBeenCalledWith(expect.stringContaining('Dana Homeowner'));
    http.expectNone('/api/v1/customers/c1/deactivate');
  });

  it('explains a 404 and reloads', async () => {
    await render();
    button(card('Dana Homeowner'), 'Revoke invitation').click();
    http
      .expectOne('/api/v1/customer-invitations/i1')
      .flush({ status: 404 }, { status: 404, statusText: 'Not Found' });
    await settle(fixture);
    answerLoad([{ ...DANA, pendingInvitation: null }, LEE]);
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('no longer exists');
  });

  it('grants access to an active project from today, with an optional end', async () => {
    await render();
    button(card('Dana Homeowner'), 'Give access to a project').click();
    await settle(fixture);
    const select = must(root.querySelector<HTMLSelectElement>('#grant-project-c1'));
    const options = [...select.options].map((option) => option.textContent.trim());
    expect(options).toContain('Kitchen renovation');
    expect(options).not.toContain('Old roof');
    const start = must(root.querySelector<HTMLInputElement>('#grant-start-c1'));
    expect(start.value).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    type(select, 'p1');
    type(must(root.querySelector<HTMLInputElement>('#grant-end-c1')), '2027-03-31');
    fixture.detectChanges();
    button(card('Dana Homeowner'), 'Give access').click();
    const grant = http.expectOne({ method: 'POST', url: '/api/v1/customers/c1/projects' });
    const body = grant.request.body as Record<string, unknown>;
    expect(body).toMatchObject({ projectId: 'p1', startsOn: start.value, endsOn: '2027-03-31' });
    expect(body['id']).toMatch(/^[0-9a-f-]{36}$/);
    grant.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    answerLoad([DANA, LEE]);
    await settle(fixture);
  });

  it('ends access to a project with the expected version', async () => {
    await render();
    const end = must(
      card('Dana Homeowner').querySelector<HTMLButtonElement>(
        'button[aria-label="End access of Dana Homeowner to Kitchen renovation"]',
      ),
    );
    end.click();
    await settle(fixture);
    const date = must(
      card('Dana Homeowner').querySelector<HTMLInputElement>('flie-end-date input'),
    );
    type(date, '2026-12-20');
    fixture.detectChanges();
    button(card('Dana Homeowner'), 'End').click();
    const patch = http.expectOne({ method: 'PATCH', url: '/api/v1/customer-project-access/a1' });
    expect(patch.request.body).toEqual({ expectedVersion: 1, endsOn: '2026-12-20' });
    patch.flush({});
    await settle(fixture);
    answerLoad([DANA, LEE]);
    await settle(fixture);
  });

  it('offers a download of all data held about each customer', async () => {
    await render();
    for (const [name, id] of [
      ['Dana Homeowner', 'c1'],
      ['Lee Former', 'c2'],
    ] as const) {
      const link = must(card(name).querySelector<HTMLAnchorElement>('a[download]'));
      expect(link.getAttribute('href')).toBe(`/api/v1/customers/${id}/export`);
      expect(link.textContent.trim()).toBe('Export data');
      expect(link.getAttribute('aria-label')).toBe(`Export all data held about ${name}`);
    }
  });

  it('erases a deactivated customer once the name is typed, and shows the new label', async () => {
    await render();
    const toggle = must(
      card('Lee Former').querySelector<HTMLButtonElement>('button[aria-label="Erase Lee Former"]'),
    );
    toggle.click();
    await settle(fixture);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    const panel = must(root.querySelector<HTMLFormElement>('#erase-c2'));
    expect(panel.textContent).toContain('cannot be undone');
    expect(button(panel, 'Erase permanently').disabled).toBe(true);
    type(must(root.querySelector<HTMLInputElement>('#erase-name-c2')), 'Lee Former');
    fixture.detectChanges();
    panel.requestSubmit();
    const erase = http.expectOne({ method: 'POST', url: '/api/v1/customers/c2/erase' });
    expect(erase.request.body).toEqual({ confirmName: 'Lee Former' });
    erase.flush({ customerLabel: 'Former customer 4' });
    await settle(fixture);
    answerLoad([
      DANA,
      { ...LEE, displayName: 'Former customer 4', email: '', erased: true, version: 6 },
    ]);
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain(
      'The record is now Former customer 4',
    );
    const erased = card('Former customer 4');
    expect(erased.textContent).toContain('Erased');
    expect(erased.textContent).not.toContain('lee@example.invalid');
    expect(erased.querySelectorAll('button').length).toBe(0);
    expect(erased.querySelector('a[download]')).not.toBeNull();
  });

  it('says so when the typed name does not match, and keeps the panel open', async () => {
    await render();
    button(card('Lee Former'), 'Erase').click();
    await settle(fixture);
    type(must(root.querySelector<HTMLInputElement>('#erase-name-c2')), 'Someone');
    fixture.detectChanges();
    must(root.querySelector<HTMLFormElement>('#erase-c2')).requestSubmit();
    http
      .expectOne('/api/v1/customers/c2/erase')
      .flush(
        { status: 422, field: 'confirmName', reason: 'mismatch' },
        { status: 422, statusText: 'Unprocessable Entity' },
      );
    await settle(fixture);
    expect(root.querySelector('#erase-c2 [role="alert"]')?.textContent).toContain('does not match');
  });

  it('closes the erase panel on Cancel without asking the server', async () => {
    await render();
    button(card('Lee Former'), 'Erase').click();
    await settle(fixture);
    button(must(root.querySelector<HTMLElement>('#erase-c2')), 'Cancel').click();
    await settle(fixture);
    expect(root.querySelector('#erase-c2')).toBeNull();
    http.expectNone('/api/v1/customers/c2/erase');
  });

  it('gives a deactivated customer access again', async () => {
    await render();
    button(card('Lee Former'), 'Give access again').click();
    await settle(fixture);
    type(must(root.querySelector<HTMLSelectElement>('#grant-project-c2')), 'p1');
    fixture.detectChanges();
    button(card('Lee Former'), 'Give access').click();
    const grant = http.expectOne({ method: 'POST', url: '/api/v1/customers/c2/projects' });
    expect(grant.request.body).toMatchObject({ projectId: 'p1', endsOn: null });
    grant.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    answerLoad([DANA, { ...LEE, state: 'active', version: 6 }]);
    await settle(fixture);
    expect(card('Lee Former').textContent).toContain('Active');
  });
});
