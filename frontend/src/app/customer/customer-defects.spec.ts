import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { CustomerDefects as Defects } from '../api/models';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { CustomerDefects } from './customer-defects';

const PATH = '/api/v1/customer/projects/p1/defects';
const FOUND: Defects = {
  enabled: true,
  sites: [{ id: 's1', label: 'House (demo)' }],
  reports: [
    {
      id: 'r1',
      siteLabel: 'House (demo)',
      note: 'A door sticks',
      reportedOn: '2026-12-01',
      progress: 'not-taken-on',
    },
  ],
};

describe('CustomerDefects (BC64, ADR 0193)', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<CustomerDefects>;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const open = async (found: Defects): Promise<void> => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CustomerDefects);
    fixture.componentRef.setInput('projectId', 'p1');
    await settle(fixture);
    http.expectOne(PATH).flush(found);
    await settle(fixture);
  };
  const type = async (text: string): Promise<void> => {
    const area = must(root().querySelector('textarea'));
    area.value = text;
    area.dispatchEvent(new Event('input'));
    await settle(fixture);
  };
  const submit = async (): Promise<void> => {
    must(root().querySelector('form')).dispatchEvent(new Event('submit', { cancelable: true }));
    await settle(fixture);
  };
  afterEach(() => {
    http.verify();
  });

  it('shows nothing while the company does not take reports', async () => {
    await open({ enabled: false, sites: [], reports: [] });
    expect(root().textContent.trim()).toBe('');
  });

  it('sends the report again under the same id after a failure, then clears the form', async () => {
    await open(FOUND);
    expect(must(root().querySelector('[data-defect="not-taken-on"]')).textContent).toContain(
      'A door sticks',
    );
    // One site: no question about where.
    expect(root().querySelector('select')).toBeNull();
    await type(' Water under the sink ');
    await submit();
    const first = http.expectOne({ method: 'POST', url: PATH });
    const sent = first.request.body as { id: string };
    expect(sent).toMatchObject({ worksiteId: 's1', note: 'Water under the sink' });
    first.flush(null, { status: 503, statusText: 'Unavailable' });
    await settle(fixture);
    http.expectOne(PATH).flush(FOUND);
    await settle(fixture);
    expect(must(root().querySelector('textarea')).value).toContain('Water');

    await submit();
    const again = http.expectOne({ method: 'POST', url: PATH });
    expect((again.request.body as { id: string }).id).toBe(sent.id);
    again.flush({ report: {}, replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne(PATH).flush(FOUND);
    await settle(fixture);
    expect(must(root().querySelector('textarea')).value).toBe('');
    expect(must(root().querySelector('[role="status"]')).textContent).toContain('office');
  });

  it('asks which place when there are several', async () => {
    await open({ ...FOUND, sites: [...FOUND.sites, { id: 's2', label: 'Shed (demo)' }] });
    await type('A leak');
    expect(must(root().querySelector('button')).disabled).toBe(true);
    const select = must(root().querySelector('select'));
    select.value = 's2';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(must(root().querySelector('button')).disabled).toBe(false);
  });
});
