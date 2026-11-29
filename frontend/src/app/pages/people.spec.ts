import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { Member } from '../api/models';
import { Session } from '../session/session.service';
import { People } from './people';
import { settle } from '../testing/settle';

const MEMBERS: Member[] = [
  { id: 'a', displayName: 'Alex Admin', role: 'admin', status: 'active', version: 1 },
  { id: 's', displayName: 'Sam Supervisor', role: 'supervisor', status: 'active', version: 3 },
  { id: 'w', displayName: 'Robin Worker', role: 'employee', status: 'active', version: 1 },
];

describe('People', () => {
  let fixture: ComponentFixture<People>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(): Promise<void> {
    TestBed.configureTestingModule({
      imports: [People],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    TestBed.inject(Session).user.set({ id: 'a', displayName: 'Alex Admin', role: 'admin' });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(People);
    fixture.detectChanges();
    http.expectOne('/api/v1/members').flush({ members: MEMBERS });
    http.expectOne('/api/v1/invitations').flush({ invitations: [] });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  it('shows each member with their actual role selected (regression: selects showed the first option)', async () => {
    await render();
    const sam = root.querySelector<HTMLSelectElement>(
      'select[aria-label="Role for Sam Supervisor"]',
    );
    const robin = root.querySelector<HTMLSelectElement>(
      'select[aria-label="Role for Robin Worker"]',
    );
    expect(sam?.value).toBe('supervisor');
    expect(robin?.value).toBe('employee');
  });

  it('shows the administrator their own role as text, without controls to lock themselves out', async () => {
    await render();
    expect(root.querySelector('select[aria-label="Role for Alex Admin"]')).toBeNull();
    const ownRow = [...root.querySelectorAll('.row')].find((row) =>
      row.textContent.includes('Alex Admin'),
    );
    expect(ownRow?.textContent).toContain('Administrator');
    expect(ownRow?.querySelector('button')).toBeNull();
  });

  it('sends the role change with the version it was based on', async () => {
    await render();
    const sam = root.querySelector<HTMLSelectElement>(
      'select[aria-label="Role for Sam Supervisor"]',
    );
    if (sam === null) throw new Error('missing select');
    sam.value = 'admin';
    sam.dispatchEvent(new Event('change'));
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/members/s/role' });
    expect(request.request.body).toEqual({ role: 'admin', version: 3 });
  });

  it('explains a last-administrator refusal in plain language', async () => {
    await render();
    const sam = root.querySelector<HTMLSelectElement>(
      'select[aria-label="Role for Sam Supervisor"]',
    );
    if (sam === null) throw new Error('missing select');
    sam.value = 'employee';
    sam.dispatchEvent(new Event('change'));
    http
      .expectOne('/api/v1/members/s/role')
      .flush({ status: 409, reason: 'last-admin' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http.expectOne('/api/v1/members').flush({ members: MEMBERS });
    http.expectOne('/api/v1/invitations').flush({ invitations: [] });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain(
      'at least one active administrator',
    );
    expect(
      root.querySelector<HTMLSelectElement>('select[aria-label="Role for Sam Supervisor"]')?.value,
    ).toBe('supervisor');
  });
});
