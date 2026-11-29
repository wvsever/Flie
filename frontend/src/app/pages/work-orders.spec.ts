import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { Assignment, WorkOrder } from '../api/models';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Session } from '../session/session.service';
import { localToday } from '../shared/today';
import { settle } from '../testing/settle';
import { MyWorkOrders, SiteWorkOrders } from './work-orders';

const TODAY = localToday('Europe/Brussels');

function order(overrides: Partial<WorkOrder> = {}): WorkOrder {
  return {
    id: 'o1',
    worksiteId: 's1',
    worksiteLabel: 'Harbour Lane 12',
    title: 'Replace gutter',
    description: 'North side',
    plannedOn: TODAY,
    assigneeWorkerId: 'w1',
    assigneeName: 'Robin',
    state: 'assigned',
    completionNote: null,
    version: 2,
    createdAt: '2026-06-01T08:00:00.000Z',
    updatedAt: '2026-06-01T08:00:00.000Z',
    ...overrides,
  };
}

function setUp(): HttpTestingController {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
    ],
  });
  TestBed.inject(Session).user.set({ id: 'robin', displayName: 'Robin', role: 'employee' });
  return TestBed.inject(HttpTestingController);
}

function button(root: HTMLElement, text: string): HTMLButtonElement {
  const found = [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === text);
  if (found === undefined) throw new Error(`no button ${text}`);
  return found;
}

describe('MyWorkOrders', () => {
  let fixture: ComponentFixture<MyWorkOrders>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(orders: WorkOrder[]): Promise<void> {
    http = setUp();
    fixture = TestBed.createComponent(MyWorkOrders);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/me/work-orders').flush({ workOrders: orders });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  afterEach(() => {
    fixture.destroy();
  });

  it('starts an assigned order with the version the worker saw', async () => {
    await render([order()]);
    expect(root.textContent).toContain('Replace gutter');
    expect(root.textContent).toContain('Assigned');
    button(root, 'Start').click();
    await settle(fixture);
    const request = http.expectOne({ method: 'POST', url: '/api/v1/work-orders/o1/actions' });
    expect(request.request.body).toMatchObject({ action: 'start', version: 2 });
    expect((request.request.body as { mutationId: string }).mutationId).toMatch(/^[0-9a-f-]{36}$/);
    request.flush({ workOrder: order({ state: 'in-progress', version: 3 }), replayed: false });
    await settle(fixture);
    expect(root.textContent).toContain('In progress');
    expect(() => button(root, 'Mark complete')).not.toThrow();
  });

  it('completes with an optional note', async () => {
    await render([order({ state: 'in-progress', version: 3 })]);
    button(root, 'Mark complete').click();
    await settle(fixture);
    const note = root.querySelector('textarea');
    if (note === null) throw new Error('no note field');
    note.value = 'Fitted and tested';
    note.dispatchEvent(new Event('input'));
    await settle(fixture);
    button(root, 'Send').click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/work-orders/o1/actions');
    expect(request.request.body).toMatchObject({
      action: 'complete',
      version: 3,
      note: 'Fitted and tested',
    });
  });

  it('reloads and explains when someone changed the order first', async () => {
    await render([order()]);
    button(root, 'Start').click();
    await settle(fixture);
    http
      .expectOne('/api/v1/work-orders/o1/actions')
      .flush({ status: 409, reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http
      .expectOne('/api/v1/me/work-orders')
      .flush({ workOrders: [order({ title: 'Replace both gutters', version: 3 })] });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('changed this work order');
    expect(root.textContent).toContain('Replace both gutters');
  });

  it('says when there is nothing for today', async () => {
    await render([]);
    expect(root.textContent).toContain('No work orders for today.');
  });
});

describe('SiteWorkOrders', () => {
  let fixture: ComponentFixture<SiteWorkOrders>;
  let http: HttpTestingController;
  let root: HTMLElement;

  const crew: Assignment[] = [
    {
      id: 'a1',
      workerId: 'w1',
      worksiteId: 's1',
      siteRole: 'crew',
      startsOn: '2026-01-05',
      endsOn: null,
      version: 1,
      workerName: 'Robin',
    },
    {
      id: 'a2',
      workerId: 'w2',
      worksiteId: 's1',
      siteRole: 'crew',
      startsOn: '2026-01-05',
      endsOn: '2026-01-31',
      version: 1,
      workerName: 'Former crew',
    },
  ];

  async function render(orders: WorkOrder[], canManage: boolean): Promise<void> {
    http = setUp();
    fixture = TestBed.createComponent(SiteWorkOrders);
    fixture.componentRef.setInput('siteId', 's1');
    fixture.componentRef.setInput('assignments', crew);
    fixture.componentRef.setInput('canManage', canManage);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/worksites/s1/work-orders').flush({ workOrders: orders });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  afterEach(() => {
    fixture.destroy();
  });

  it('offers only workers on the site on the planned date, and assigns one', async () => {
    await render(
      [order({ state: 'draft', assigneeWorkerId: null, assigneeName: null, version: 1 })],
      true,
    );
    const select = root.querySelector<HTMLSelectElement>('select');
    if (select === null) throw new Error('no select');
    const names = [...select.options].map((option) => option.textContent.trim());
    expect(names).toEqual(['Choose a worker', 'Robin']);
    select.value = 'w1';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    button(root, 'Assign').click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/work-orders/o1/actions');
    expect(request.request.body).toMatchObject({ action: 'assign', version: 1, workerId: 'w1' });
  });

  it('creates a draft with a client id', async () => {
    await render([], true);
    const title = root.querySelector<HTMLInputElement>('#wo-title');
    if (title === null) throw new Error('no title');
    title.value = 'Seal joints';
    title.dispatchEvent(new Event('input'));
    await settle(fixture);
    button(root, 'Create').click();
    await settle(fixture);
    const request = http.expectOne({ method: 'POST', url: '/api/v1/worksites/s1/work-orders' });
    expect(request.request.body).toMatchObject({ title: 'Seal joints', plannedOn: TODAY });
    request.flush(
      { workOrder: order({ id: 'o2', title: 'Seal joints', state: 'draft' }), replayed: false },
      { status: 201, statusText: 'Created' },
    );
    await settle(fixture);
    expect(root.textContent).toContain('Work order created.');
  });

  it('lets a reviewer accept, or send back only with a reason', async () => {
    await render([order({ state: 'completed', version: 4, completionNote: 'Done' })], false);
    expect(root.querySelector('#wo-title')).toBeNull();
    expect(root.textContent).toContain('Note: Done');
    button(root, 'Send back').click();
    await settle(fixture);
    expect(button(root, 'Send').disabled).toBe(true);
    const reason = root.querySelector('textarea');
    if (reason === null) throw new Error('no reason');
    reason.value = 'Downpipe loose';
    reason.dispatchEvent(new Event('input'));
    await settle(fixture);
    button(root, 'Send').click();
    await settle(fixture);
    expect(http.expectOne('/api/v1/work-orders/o1/actions').request.body).toMatchObject({
      action: 'return',
      version: 4,
      note: 'Downpipe loose',
    });
  });
});
