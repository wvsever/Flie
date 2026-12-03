import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { ProjectLink, ProjectLinkCreated } from '../api/models';
import { localToday, shiftDays } from '../shared/today';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { ProjectLinks } from './project-links';

const OPENED: ProjectLink = {
  id: 'l1',
  projectId: 'p1',
  label: 'Sent to the homeowner',
  expiresOn: '2099-03-31',
  state: 'active',
  createdAt: '2099-03-01T09:00:00Z',
  createdByName: 'Alex Admin',
  revokedAt: null,
  openCount: 3,
  lastOpenedAt: '2099-03-05T09:00:00Z',
};
const REVOKED: ProjectLink = {
  ...OPENED,
  id: 'l2',
  label: 'Old link',
  state: 'revoked',
  revokedAt: '2099-03-02T09:00:00Z',
  openCount: 0,
  lastOpenedAt: null,
};

describe('ProjectLinks', () => {
  let fixture: ComponentFixture<ProjectLinks>;
  let http: HttpTestingController;
  let root: HTMLElement;
  const today = localToday('Europe/Brussels');

  async function render(links: ProjectLink[] = [OPENED, REVOKED], projectActive = true) {
    TestBed.configureTestingModule({
      imports: [ProjectLinks],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProjectLinks);
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.componentRef.setInput('projectActive', projectActive);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/projects/p1/links').flush({ links });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function type(input: HTMLInputElement, value: string) {
    input.value = value;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }

  function rows(): HTMLElement[] {
    return [...root.querySelectorAll<HTMLElement>('li.row')];
  }

  function button(text: string): HTMLButtonElement {
    const found = [...root.querySelectorAll<HTMLButtonElement>('button')].find(
      (item) => item.textContent.trim() === text,
    );
    if (found === undefined) throw new Error(`No button ${text}`);
    return found;
  }

  it('lists links with their state, expiry and openings, and offers revoke only on working ones', async () => {
    await render();
    const [opened, revoked] = rows();
    expect(opened?.textContent).toContain('Sent to the homeowner');
    expect(opened?.textContent).toContain('Works');
    expect(opened?.textContent).toContain('until 31 Mar 2099');
    expect(opened?.textContent).toContain('opened 3×, last on 5 Mar');
    expect(opened?.querySelector('button')?.getAttribute('aria-label')).toBe(
      'Revoke the link “Sent to the homeowner”',
    );
    expect(revoked?.textContent).toContain('Revoked');
    expect(revoked?.textContent).toContain('not opened yet');
    expect(revoked?.querySelector('button')).toBeNull();
  });

  it('says when there are no links, and offers no form on an archived project', async () => {
    await render([], false);
    expect(root.textContent).toContain('No links yet.');
    expect(root.querySelector('form')).toBeNull();
  });

  it('defaults the expiry to 30 days ahead and keeps it within 90 days', async () => {
    await render([]);
    const expires = must(root.querySelector<HTMLInputElement>('#link-expires'));
    expect(expires.value).toBe(shiftDays(today, 30));
    expect(expires.min).toBe(today);
    expect(expires.max).toBe(shiftDays(today, 90));
    type(must(root.querySelector<HTMLInputElement>('#link-label')), 'For the homeowner');
    expect(button('Create link').disabled).toBe(false);
    type(expires, shiftDays(today, 91));
    expect(button('Create link').disabled).toBe(true);
  });

  it('creates a link with a client id and shows its URL once, with the token in the fragment', async () => {
    await render([]);
    type(must(root.querySelector<HTMLInputElement>('#link-label')), '  For the homeowner ');
    button('Create link').click();
    const create = http.expectOne({ method: 'POST', url: '/api/v1/projects/p1/links' });
    const body = create.request.body as { id: string; label: string; expiresOn: string };
    expect(body.id).toMatch(/^[0-9a-f-]{36}$/);
    expect(body.label).toBe('For the homeowner');
    expect(body.expiresOn).toBe(shiftDays(today, 30));
    const made: ProjectLink = {
      ...OPENED,
      id: 'l3',
      label: 'For the homeowner',
      openCount: 0,
      lastOpenedAt: null,
    };
    const answer: ProjectLinkCreated = { link: made, token: 'synthetic-token' };
    create.flush(answer, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne('/api/v1/projects/p1/links').flush({ links: [made] });
    await settle(fixture);
    const box = must(root.querySelector<HTMLElement>('.link-box'));
    expect(box.getAttribute('role')).toBe('status');
    expect(box.textContent).toContain('share it only with the customer');
    const url = must(box.querySelector<HTMLInputElement>('input'));
    expect(url.value).toBe(`${window.location.origin}/customer/link#token=synthetic-token`);
    expect(url.getAttribute('aria-label')).toBe('Read-only link “For the homeowner”');
    expect(must(root.querySelector<HTMLInputElement>('#link-label')).value).toBe('');
  });

  it('revokes only after confirmation', async () => {
    await render();
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    button('Revoke').click();
    http.expectNone('/api/v1/project-links/l1/revoke');
    expect(confirm).toHaveBeenCalledWith(
      'Revoke the link “Sent to the homeowner”? It stops working at once for everyone who has it.',
    );
    confirm.mockReturnValue(true);
    button('Revoke').click();
    const revoke = http.expectOne({ method: 'POST', url: '/api/v1/project-links/l1/revoke' });
    revoke.flush({ ...OPENED, state: 'revoked', revokedAt: '2099-03-06T09:00:00Z' });
    await settle(fixture);
    expect(rows()[0]?.textContent).toContain('Revoked');
    expect(rows()[0]?.querySelector('button')).toBeNull();
  });
});
