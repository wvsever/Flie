import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { StaffVisit, Worksite } from '../api/models';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { ProjectVisits } from './project-visits';

const PLANNED: StaffVisit = {
  id: 'v1',
  projectId: 'p1',
  worksiteId: 's1',
  siteLabel: 'Harbour Lane 12',
  date: '2099-03-10',
  window: 'morning',
  state: 'planned',
  prepareNote: null,
  movedFrom: null,
  version: 1,
  flags: [],
};

const CONFIRMED: StaffVisit = {
  id: 'v2',
  projectId: 'p1',
  worksiteId: 's1',
  siteLabel: 'Harbour Lane 12',
  date: '2099-03-12',
  window: 'afternoon',
  state: 'confirmed',
  prepareNote: 'Please clear the kitchen.',
  movedFrom: { date: '2099-03-10', window: 'morning' },
  version: 4,
  flags: [
    {
      id: 'f1',
      customerName: 'Dana Homeowner',
      note: 'Away that week',
      createdAt: '2099-03-01T09:00:00Z',
      resolvedAt: null,
    },
    {
      id: 'f0',
      customerName: 'Dana Homeowner',
      note: 'Handled long ago',
      createdAt: '2099-02-01T09:00:00Z',
      resolvedAt: '2099-02-02T09:00:00Z',
    },
  ],
};

function site(id: string, label: string, projectId: string | null): Worksite {
  return {
    id,
    projectId,
    label,
    address: '',
    timezone: 'Europe/Brussels',
    latitude: null,
    longitude: null,
    officialAttendanceUrl: null,
    region: null,
    country: 'BE',
    state: 'active',
    version: 1,
  };
}

describe('ProjectVisits', () => {
  let fixture: ComponentFixture<ProjectVisits>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(canManage: boolean, visits: StaffVisit[] = [PLANNED, CONFIRMED]) {
    TestBed.configureTestingModule({
      imports: [ProjectVisits],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProjectVisits);
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.componentRef.setInput('siteId', 's1');
    fixture.componentRef.setInput('canManage', canManage);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/projects/p1/visits').flush({ visits });
    if (canManage) {
      http.expectOne('/api/v1/worksites').flush({
        worksites: [
          site('s1', 'Harbour Lane 12', 'p1'),
          site('s2', 'Harbour Lane 14', 'p1'),
          site('s9', 'Elsewhere', 'p2'),
        ],
      });
    } else {
      http.expectNone('/api/v1/worksites');
    }
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function row(id: string): HTMLElement {
    const visits = [...root.querySelectorAll<HTMLElement>('li.visit')];
    const index = [PLANNED, CONFIRMED].findIndex((visit) => visit.id === id);
    return must(visits[index]);
  }

  function button(scope: HTMLElement, text: string): HTMLButtonElement {
    const found = [...scope.querySelectorAll<HTMLButtonElement>('button')].find(
      (item) => item.textContent.trim() === text,
    );
    if (found === undefined) throw new Error(`No button ${text}`);
    return found;
  }

  function type(input: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement, value: string) {
    input.value = value;
    input.dispatchEvent(new Event(input instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  it('shows visits read-only to a supervisor, with state, window, note, move and open flags', async () => {
    await render(false);
    const text = root.textContent;
    expect(text).toContain('Customer visits');
    expect(row('v1').textContent).toContain('Planned');
    expect(row('v1').textContent).toContain('not shown to the customer yet');
    expect(row('v1').textContent).toContain('Tuesday 10 March, morning');
    expect(row('v2').textContent).toContain('Thursday 12 March, afternoon');
    expect(row('v2').textContent).toContain('Moved from Tuesday 10 March, morning');
    expect(row('v2').textContent).toContain('Please clear the kitchen.');
    expect(row('v2').textContent).toContain('Dana Homeowner can’t be there');
    expect(row('v2').textContent).toContain('Away that week');
    expect(text).not.toContain('Handled long ago');
    expect(root.querySelectorAll('button').length).toBe(0);
    expect(root.querySelector('form')).toBeNull();
  });

  it('lets an administrator confirm a planned visit with a mutation id and the expected version', async () => {
    await render(true);
    button(row('v1'), 'Confirm').click();
    const action = http.expectOne({ method: 'POST', url: '/api/v1/visits/v1/actions' });
    const body = action.request.body as Record<string, unknown>;
    expect(body['expectedVersion']).toBe(1);
    expect(body['action']).toEqual({ type: 'confirm' });
    expect(body['mutationId']).toMatch(/^[0-9a-f-]{36}$/);
    action.flush({ ...PLANNED, state: 'confirmed', version: 2 });
    await settle(fixture);
    expect(row('v1').textContent).toContain('Confirmed');
  });

  it('moves a visit to a new date and window', async () => {
    await render(true);
    must(
      root.querySelector<HTMLButtonElement>('button[aria-label^="Move the visit of Thursday"]'),
    ).click();
    await settle(fixture);
    type(must(root.querySelector<HTMLInputElement>('#move-date-v2')), '2099-03-13');
    type(must(root.querySelector<HTMLSelectElement>('#move-window-v2')), 'day');
    fixture.detectChanges();
    button(row('v2'), 'Move').click();
    const action = http.expectOne({ method: 'POST', url: '/api/v1/visits/v2/actions' });
    expect((action.request.body as Record<string, unknown>)['action']).toEqual({
      type: 'move',
      date: '2099-03-13',
      window: 'day',
    });
    expect((action.request.body as Record<string, unknown>)['expectedVersion']).toBe(4);
    action.flush({
      ...CONFIRMED,
      date: '2099-03-13',
      window: 'day',
      movedFrom: { date: '2099-03-12', window: 'afternoon' },
      version: 5,
    });
    await settle(fixture);
    expect(row('v2').textContent).toContain('Moved from Thursday 12 March, afternoon');
  });

  it('edits the note, sending null for an empty one', async () => {
    await render(true);
    must(
      root.querySelector<HTMLButtonElement>(
        'button[aria-label^="Edit what to prepare for Thursday"]',
      ),
    ).click();
    await settle(fixture);
    type(must(root.querySelector<HTMLTextAreaElement>('#note-v2')), '   ');
    fixture.detectChanges();
    button(row('v2'), 'Save').click();
    const action = http.expectOne('/api/v1/visits/v2/actions');
    expect((action.request.body as Record<string, unknown>)['action']).toEqual({
      type: 'editNote',
      prepareNote: null,
    });
    action.flush({ ...CONFIRMED, prepareNote: null, version: 5 });
    await settle(fixture);
  });

  it('marks a confirmed visit done and cancels only after confirmation', async () => {
    await render(true);
    button(row('v2'), 'Mark done').click();
    const done = http.expectOne('/api/v1/visits/v2/actions');
    expect((done.request.body as Record<string, unknown>)['action']).toEqual({ type: 'done' });
    done.flush({ ...CONFIRMED, state: 'done', version: 5 });
    await settle(fixture);
    expect(row('v2').textContent).toContain('Done');

    vi.spyOn(window, 'confirm').mockReturnValue(true);
    must(
      root.querySelector<HTMLButtonElement>('button[aria-label^="Cancel the visit of"]'),
    ).click();
    const cancel = http.expectOne('/api/v1/visits/v1/actions');
    expect((cancel.request.body as Record<string, unknown>)['action']).toEqual({
      type: 'cancel',
    });
    cancel.flush({ ...PLANNED, state: 'cancelled', version: 2 });
    await settle(fixture);
    expect(row('v1').textContent).toContain('Cancelled');
  });

  it('resolves a flag and reloads', async () => {
    await render(true);
    button(row('v2'), 'Mark as handled').click();
    const resolve = http.expectOne({ method: 'POST', url: '/api/v1/visit-flags/f1/resolve' });
    expect((resolve.request.body as { mutationId: string }).mutationId).toMatch(/^[0-9a-f-]{36}$/);
    resolve.flush({ ...CONFIRMED.flags[0], resolvedAt: '2099-03-02T09:00:00Z' });
    await settle(fixture);
    http.expectOne('/api/v1/projects/p1/visits').flush({
      visits: [PLANNED, { ...CONFIRMED, flags: [] }],
    });
    http.expectOne('/api/v1/worksites').flush({ worksites: [] });
    await settle(fixture);
    expect(root.textContent).not.toContain('Away that week');
  });

  it('adds a visit on a site of the project, planned or confirmed', async () => {
    await render(true);
    const siteSelect = must(root.querySelector<HTMLSelectElement>('#visit-site'));
    expect([...siteSelect.options].map((option) => option.textContent.trim())).toEqual([
      'Harbour Lane 12',
      'Harbour Lane 14',
    ]);
    expect(siteSelect.value).toBe('s1');
    type(siteSelect, 's2');
    type(must(root.querySelector<HTMLInputElement>('#visit-date')), '2099-04-01');
    type(must(root.querySelector<HTMLSelectElement>('#visit-window')), 'afternoon');
    type(must(root.querySelector<HTMLTextAreaElement>('#visit-note')), 'Keep the gate open.');
    must(root.querySelector<HTMLInputElement>('input[value="confirmed"]')).click();
    fixture.detectChanges();
    button(root, 'Add visit').click();
    const create = http.expectOne({ method: 'POST', url: '/api/v1/projects/p1/visits' });
    const body = create.request.body as Record<string, unknown>;
    expect(body).toMatchObject({
      worksiteId: 's2',
      date: '2099-04-01',
      window: 'afternoon',
      prepareNote: 'Keep the gate open.',
      state: 'confirmed',
    });
    expect(body['id']).toMatch(/^[0-9a-f-]{36}$/);
    create.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne('/api/v1/projects/p1/visits').flush({ visits: [PLANNED, CONFIRMED] });
    http.expectOne('/api/v1/worksites').flush({ worksites: [] });
    await settle(fixture);
  });

  it('shows a conflict on 409 and reloads the latest visits', async () => {
    await render(true);
    button(row('v1'), 'Confirm').click();
    http
      .expectOne('/api/v1/visits/v1/actions')
      .flush({ status: 409, reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http
      .expectOne('/api/v1/projects/p1/visits')
      .flush({ visits: [{ ...PLANNED, state: 'confirmed', version: 2 }, CONFIRMED] });
    http.expectOne('/api/v1/worksites').flush({ worksites: [] });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain(
      'Someone else changed this',
    );
  });

  it('says when there are no visits yet', async () => {
    await render(false, []);
    expect(root.textContent).toContain('No visits yet.');
  });
});
