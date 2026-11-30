import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { PlanPage } from './plan';

describe('PlanPage', () => {
  it('publishes based on the revision it showed and reloads', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    TestBed.inject(Session).user.set({ id: 'a', displayName: 'Alex', role: 'admin' });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(PlanPage);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/workers').flush({ workers: [] });
    http.expectOne('/api/v1/worksites').flush({ worksites: [] });
    http
      .expectOne((r) => r.url.startsWith('/api/v1/plan?from='))
      .flush({
        shifts: [],
        absences: [],
        latestRevision: { number: 3, publishedAt: '2026-06-10T08:00:00.000Z' },
        unpublished: true,
      });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Unpublished changes');
    [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Publish')?.click();
    await settle(fixture);
    const publish = http.expectOne('/api/v1/plan/publish');
    expect(publish.request.body).toMatchObject({ basedOn: 3 });
    publish.flush({ revision: { number: 4 }, replayed: false });
    await settle(fixture);
    http
      .expectOne((r) => r.url.startsWith('/api/v1/plan?from='))
      .flush({
        shifts: [],
        absences: [],
        latestRevision: { number: 4, publishedAt: '2026-06-10T09:00:00.000Z' },
        unpublished: false,
      });
    await settle(fixture);
    expect(root.textContent).toContain('Plan published.');
    expect(root.textContent).toContain('Revision 4 published');
  });
});
