import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { Assignment, WorkOrder } from '../api/models';
import { AccountCache } from '../offline/account-cache';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Outbox } from '../offline/outbox';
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
      provideRouter([]),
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

  it('links to the ground-works page only on an order the office marked (BC27)', async () => {
    await render([order(), order({ id: 'o2', title: 'Dig trench', groundWorks: true })]);
    const links = [...root.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(links).toEqual(['/work-orders/o2/ground-works']);
  });

  it('keeps a technician’s job on the phone, and forgets it with the order (ADR 0176)', async () => {
    await render([order({ serviceJob: true })]);
    expect(root.querySelector('a[href="/work-orders/o1/job"]')).not.toBeNull();
    http.expectOne('/api/v1/work-orders/o1/job').flush({ enabled: true });
    await settle(fixture);
    const device = await TestBed.inject(DEVICE_STORE);
    expect(await device.get('cache:robin:job:o1')).toEqual({ enabled: true });
    fixture.destroy();
    fixture = TestBed.createComponent(MyWorkOrders);
    fixture.detectChanges();
    http.expectOne('/api/v1/me/work-orders').flush({ workOrders: [] });
    await settle(fixture);
    expect(await device.get('cache:robin:job:o1')).toBeUndefined();
  });

  it('asks to photograph insulation on its sites only, while the work can still be done (BC62)', async () => {
    await render([
      order(),
      order({ id: 'o2', state: 'completed' }),
      order({ id: 'o3', worksiteId: 'elsewhere' }),
    ]);
    expect(root.textContent).not.toContain('Photograph it');
    fixture.componentRef.setInput('insulationSites', [order().worksiteId]);
    await settle(fixture);
    expect(root.textContent.match(/Photograph it and its label first/g)).toHaveLength(1);
  });

  it('starts an assigned order with the version the worker saw', async () => {
    await render([order()]);
    expect(root.textContent).toContain('Replace gutter');
    expect(root.textContent).toContain('Assigned');
    button(root, 'Start').click();
    await settle(fixture);
    // Neither above the button nor gone once this is sent: the button would move, and a browser
    // makes no click of a press that ends beside the button.
    const waiting = root.querySelector('.wo-waiting');
    if (waiting === null) throw new Error('no waiting line');
    expect(waiting.textContent).toContain('Waiting to be sent');
    expect(button(root, 'Mark complete').compareDocumentPosition(waiting)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    const request = http.expectOne({ method: 'POST', url: '/api/v1/work-orders/o1/actions' });
    expect(request.request.body).toMatchObject({ action: 'start', version: 2 });
    expect((request.request.body as { mutationId: string }).mutationId).toMatch(/^[0-9a-f-]{36}$/);
    request.flush({ workOrder: order({ state: 'in-progress', version: 3 }), replayed: false });
    await settle(fixture);
    expect(root.textContent).toContain('In progress');
    expect(waiting.isConnected).toBe(true);
    expect(waiting.textContent.trim()).toBe('');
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

  it('keeps a refused start on the order with its reason, and tries again against the new version', async () => {
    await render([order()]);
    button(root, 'Start').click();
    await settle(fixture);
    http
      .expectOne('/api/v1/work-orders/o1/actions')
      .flush({ status: 409, reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    // The supervisor changed the order meanwhile; the list is fetched again.
    http
      .expectOne('/api/v1/me/work-orders')
      .flush({ workOrders: [order({ title: 'Replace both gutters', version: 3 })] });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain(
      'Start was not accepted: the order changed meanwhile',
    );
    expect(root.textContent).toContain('Replace both gutters');

    button(root, 'Try again').click();
    await settle(fixture);
    http
      .expectOne('/api/v1/me/work-orders')
      .flush({ workOrders: [order({ title: 'Replace both gutters', version: 3 })] });
    await settle(fixture);
    const retry = http.expectOne('/api/v1/work-orders/o1/actions');
    expect(retry.request.body).toMatchObject({ action: 'start', version: 3 });
    retry.flush({ workOrder: order({ state: 'in-progress', version: 4 }), replayed: false });
    await settle(fixture);
    http.expectOne('/api/v1/me/work-orders').flush({
      workOrders: [order({ title: 'Replace both gutters', state: 'in-progress', version: 4 })],
    });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).toBeNull();
    expect(root.textContent).toContain('In progress');
  });

  it('starts and completes offline, shows both at once, and sends them in order on reconnect', async () => {
    await render([order()]);
    const offline = () => {
      http
        .expectOne('/api/v1/work-orders/o1/actions')
        .error(new ProgressEvent('error'), { status: 0, statusText: 'Unknown Error' });
    };

    button(root, 'Start').click();
    await settle(fixture);
    offline();
    await settle(fixture);
    expect(root.textContent).toContain('In progress');
    expect(root.textContent).toContain('Waiting to be sent from this device.');

    button(root, 'Mark complete').click();
    await settle(fixture);
    const note = root.querySelector('textarea');
    if (note === null) throw new Error('no note field');
    note.value = 'Done without signal';
    note.dispatchEvent(new Event('input'));
    await settle(fixture);
    button(root, 'Send').click();
    await settle(fixture);
    // Still offline: the run tries the start again and stops.
    offline();
    await settle(fixture);
    expect(root.textContent).toContain('Completed');
    expect(root.textContent).toContain('Note: Done without signal');

    // Back online: the start, then the completion against the version the start produced.
    void TestBed.inject(Outbox).sync();
    await settle(fixture);
    const start = http.expectOne('/api/v1/work-orders/o1/actions');
    expect(start.request.body).toMatchObject({ action: 'start', version: 2 });
    start.flush({ workOrder: order({ state: 'in-progress', version: 3 }), replayed: false });
    await settle(fixture);
    const complete = http.expectOne({ method: 'POST', url: '/api/v1/work-orders/o1/actions' });
    expect(complete.request.body).toMatchObject({
      action: 'complete',
      version: 3,
      note: 'Done without signal',
    });
    complete.flush({
      workOrder: order({ state: 'completed', version: 4, completionNote: 'Done without signal' }),
      replayed: false,
    });
    await settle(fixture);
    for (const reload of http.match('/api/v1/me/work-orders'))
      reload.flush({
        workOrders: [
          order({ state: 'completed', version: 4, completionNote: 'Done without signal' }),
        ],
      });
    await settle(fixture);
    expect(root.textContent).not.toContain('Waiting to be sent');
    expect(root.textContent).toContain('Completed');
  });

  it('resends the same mutation after a lost answer, and a replay clears it', async () => {
    await render([order()]);
    button(root, 'Start').click();
    await settle(fixture);
    const first = http.expectOne('/api/v1/work-orders/o1/actions');
    const mutationId = (first.request.body as { mutationId: string }).mutationId;
    first.error(new ProgressEvent('error'), { status: 0, statusText: 'Unknown Error' });
    await settle(fixture);

    void TestBed.inject(Outbox).sync();
    await settle(fixture);
    const again = http.expectOne('/api/v1/work-orders/o1/actions');
    expect((again.request.body as { mutationId: string }).mutationId).toBe(mutationId);
    again.flush({ workOrder: order({ state: 'in-progress', version: 3 }), replayed: true });
    await settle(fixture);
    http
      .expectOne('/api/v1/me/work-orders')
      .flush({ workOrders: [order({ state: 'in-progress', version: 3 })] });
    await settle(fixture);
    expect(TestBed.inject(Outbox).actions()).toEqual([]);
    expect(root.textContent).toContain('In progress');
  });

  it('shows the refusal for an order that is not the worker’s, and discards it', async () => {
    await render([order({ id: 'o2', title: 'Someone else’s job' })]);
    button(root, 'Start').click();
    await settle(fixture);
    http
      .expectOne('/api/v1/work-orders/o2/actions')
      .flush({ status: 403 }, { status: 403, statusText: 'Forbidden' });
    await settle(fixture);
    http.expectOne('/api/v1/me/work-orders').flush({ workOrders: [] });
    await settle(fixture);
    // The order left the worker's list; its refusal is still shown, by title, until discarded.
    expect(root.textContent).not.toContain('No work orders for today.');
    const alert = root.querySelector('[role="alert"]')?.textContent ?? '';
    expect(alert).toContain('“Someone else’s job” is no longer in your work orders.');
    expect(alert).toContain('Start was not accepted: You do not have permission to do this.');
    button(root, 'Discard').click();
    await settle(fixture);
    http.expectOne('/api/v1/me/work-orders').flush({ workOrders: [] });
    await settle(fixture);
    expect(TestBed.inject(Outbox).actions()).toEqual([]);
    expect(root.querySelector('[role="alert"]')).toBeNull();
  });

  it('keeps a confirmed start when the reload after it fails offline', async () => {
    await render([order()]);
    button(root, 'Start').click();
    await settle(fixture);
    http
      .expectOne('/api/v1/work-orders/o1/actions')
      .flush({ workOrder: order({ state: 'in-progress', version: 3 }), replayed: false });
    await settle(fixture);
    // The connection drops before the reload answers, and the time card clears confirmed actions.
    http
      .expectOne('/api/v1/me/work-orders')
      .error(new ProgressEvent('error'), { status: 0, statusText: 'Unknown Error' });
    await settle(fixture);
    TestBed.inject(Outbox).clearConfirmed();
    await settle(fixture);
    expect(root.textContent).toContain('In progress');
    expect(() => button(root, 'Mark complete')).not.toThrow();
  });

  it('ignores a list asked for before a completion when it answers after the newer one', async () => {
    await render([order()]);
    button(root, 'Start').click();
    await settle(fixture);
    http
      .expectOne('/api/v1/work-orders/o1/actions')
      .flush({ workOrder: order({ state: 'in-progress', version: 3 }), replayed: false });
    await settle(fixture);
    // The reload after the start is slow to answer.
    const beforeCompletion = http.expectOne('/api/v1/me/work-orders');
    button(root, 'Mark complete').click();
    await settle(fixture);
    button(root, 'Send').click();
    await settle(fixture);
    http.expectOne('/api/v1/work-orders/o1/actions').flush({
      workOrder: order({ state: 'completed', version: 4 }),
      replayed: false,
    });
    await settle(fixture);
    http
      .expectOne('/api/v1/me/work-orders')
      .flush({ workOrders: [order({ state: 'completed', version: 4 })] });
    await settle(fixture);
    beforeCompletion.flush({ workOrders: [order({ state: 'in-progress', version: 3 })] });
    await settle(fixture);
    // The time card clears confirmed actions once it has refreshed, for example on reconnect.
    TestBed.inject(Outbox).clearConfirmed();
    await settle(fixture);
    expect(root.textContent).toContain('Completed');
    expect(() => button(root, 'Mark complete')).toThrow();
  });

  it('ignores a list asked for before a completion while that completion is still being stored', async () => {
    await render([order({ state: 'in-progress', version: 3 })]);
    // A list is on its way when the worker completes the order.
    void (fixture.componentInstance as unknown as { reload(): Promise<void> }).reload();
    const beforeCompletion = http.expectOne('/api/v1/me/work-orders');
    button(root, 'Mark complete').click();
    await settle(fixture);
    button(root, 'Send').click();
    await settle(fixture);
    let stored = (): void => undefined;
    vi.spyOn(TestBed.inject(AccountCache), 'put').mockImplementationOnce(
      () => new Promise((resolve) => (stored = resolve)),
    );
    http.expectOne('/api/v1/work-orders/o1/actions').flush({
      workOrder: order({ state: 'completed', version: 4 }),
      replayed: false,
    });
    await settle(fixture);
    // The time card has refreshed, and the older list answers before the phone has stored the order.
    TestBed.inject(Outbox).clearConfirmed();
    beforeCompletion.flush({ workOrders: [order({ state: 'in-progress', version: 3 })] });
    await settle(fixture);
    expect(root.textContent).toContain('Completed');
    // The connection drops, so no newer list can put it right.
    stored();
    await settle(fixture);
    http
      .expectOne('/api/v1/me/work-orders')
      .error(new ProgressEvent('error'), { status: 0, statusText: 'Unknown Error' });
    await settle(fixture);
    expect(root.textContent).toContain('Completed');
  });

  it('shows no card when there is nothing for today', async () => {
    await render([]);
    expect(root.querySelector('#my-wo-heading')).toBeNull();
    expect(root.textContent).not.toContain('No work orders for today.');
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

  it('links to installed equipment for administrators, only while the company keeps it', async () => {
    const link = () => root.querySelector('a[href$="/installed-devices"]');
    await render([order({ state: 'draft', assigneeWorkerId: null, assigneeName: null })], true);
    expect(link()).toBeNull();
    http.expectOne('/api/v1/company-choices').flush({ installerNotices: true });
    await settle(fixture);
    expect(link()).not.toBeNull();
    fixture.destroy();
    TestBed.resetTestingModule();
    await render([order({ state: 'draft', assigneeWorkerId: null, assigneeName: null })], false);
    http.expectNone('/api/v1/company-choices');
    expect(link()).toBeNull();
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
