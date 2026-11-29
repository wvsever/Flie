import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { MyDay } from '../api/models';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { Today } from './today';

async function render(day: MyDay): Promise<HTMLElement> {
  TestBed.configureTestingModule({
    imports: [Today],
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  TestBed.inject(Session).user.set({ id: 'u', displayName: 'Robin Worker', role: 'employee' });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(Today);
  fixture.detectChanges();
  http.expectOne('/api/v1/me/day').flush(day);
  http.match('/api/v1/health').forEach((request) => {
    request.flush({ status: 'ok' });
  });
  await settle(fixture);
  return fixture.nativeElement as HTMLElement;
}

describe('Today', () => {
  it('shows the single assigned site with its address', async () => {
    const root = await render({
      date: '2026-11-30',
      worker: { id: 'w', displayName: 'Robin Worker' },
      assignments: [
        {
          assignmentId: 'a',
          siteRole: 'crew',
          worksite: {
            id: 's',
            label: 'Harbour Lane 12',
            address: '12 Harbour Lane',
            timezone: 'Europe/Brussels',
          },
        },
      ],
    });
    expect(root.querySelector('#site-heading')?.textContent).toContain('Your site today');
    expect(root.querySelector('.site-name')?.textContent).toContain('Harbour Lane 12');
    expect(root.textContent).toContain('12 Harbour Lane');
  });

  it('explains when nothing is planned, without blocking the day', async () => {
    const root = await render({
      date: '2026-11-30',
      worker: { id: 'w', displayName: 'Robin' },
      assignments: [],
    });
    expect(root.textContent).toContain('No site is planned for you today');
  });

  it('explains a member without a worker record', async () => {
    const root = await render({ date: '2026-11-30', worker: null, assignments: [] });
    expect(root.textContent).toContain('not linked to a worker record');
  });
});
