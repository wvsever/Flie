import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { WorkOrder } from '../api/models';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Outbox } from '../offline/outbox';
import { PHOTO_UPLOADER, PhotoQueue } from '../offline/photo-queue';
import { workOrderActionPath } from '../offline/work-order-queue';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { WorkOrderPhotos } from './work-order-photos';

const ORDER: WorkOrder = {
  id: 'o1',
  worksiteId: 's1',
  worksiteLabel: 'Harbour Lane 12',
  title: 'Replace gutter',
  description: '',
  plannedOn: '2026-12-01',
  assigneeWorkerId: 'w1',
  assigneeName: 'Robin',
  // As Today shows it after a start made offline; the server still has it assigned.
  state: 'in-progress',
  completionNote: null,
  version: 3,
  createdAt: '2026-11-30T08:00:00.000Z',
  updatedAt: '2026-11-30T08:00:00.000Z',
};

describe('WorkOrderPhotos with an order started offline', () => {
  it('holds a photo until the order’s start has been sent, then uploads it', async () => {
    const uploads: string[] = [];
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
        {
          provide: PHOTO_UPLOADER,
          useValue: (url: string) => {
            uploads.push(url);
            return Promise.resolve({ status: 201, body: { replayed: false } });
          },
        },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'robin', displayName: 'Robin', role: 'employee' });
    const http = TestBed.inject(HttpTestingController);
    const outbox = TestBed.inject(Outbox);
    const queue = TestBed.inject(PhotoQueue);

    await outbox.add(workOrderActionPath('o1'), {
      mutationId: 'm1',
      action: 'start',
      version: 2,
    });
    const photo = await queue.add('o1', new Blob([new Uint8Array(10)], { type: 'image/webp' }));
    if (photo === 'full') throw new Error('queue full');

    const fixture = TestBed.createComponent(WorkOrderPhotos);
    fixture.componentRef.setInput('order', ORDER);
    fixture.componentRef.setInput('canAdd', true);
    fixture.detectChanges();
    await settle(fixture);
    // The server would refuse a photo for an order it does not yet know is started.
    expect(uploads).toEqual([]);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Photo waiting to upload.',
    );

    void outbox.sync();
    await settle(fixture);
    http
      .expectOne('/api/v1/work-orders/o1/actions')
      .flush({ workOrder: { ...ORDER, version: 3 }, replayed: false });
    await settle(fixture);
    await settle(fixture);
    expect(uploads).toEqual([`/api/v1/work-orders/o1/photos/${photo.id}`]);
    expect(queue.mine()).toEqual([]);
    fixture.destroy();
  });
});

describe('WorkOrderPhotos for an administrator on a site page', () => {
  function render(canShare: boolean) {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'alex', displayName: 'Alex', role: 'admin' });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(WorkOrderPhotos);
    fixture.componentRef.setInput('order', { ...ORDER, state: 'completed' });
    fixture.componentRef.setInput('canShare', canShare);
    fixture.detectChanges();
    return { http, fixture, root: fixture.nativeElement as HTMLElement };
  }

  async function show(
    http: HttpTestingController,
    fixture: ReturnType<typeof render>['fixture'],
    root: HTMLElement,
  ): Promise<void> {
    await settle(fixture);
    [...root.querySelectorAll<HTMLButtonElement>('button')]
      .find((button) => button.textContent.trim() === 'Show photos')
      ?.click();
    http.expectOne('/api/v1/work-orders/o1/photos').flush({
      photos: [
        { id: 'p1', createdAt: '2026-11-30T09:00:00Z', sharedAt: null },
        { id: 'p2', createdAt: '2026-11-30T10:00:00Z', sharedAt: '2026-11-30T11:00:00Z' },
      ],
    });
    await settle(fixture);
  }

  it('shares a photo with the customer and stops sharing it, saying so each time', async () => {
    const { http, fixture, root } = render(true);
    await show(http, fixture, root);
    const boxes = [...root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
    expect(boxes.map((box) => box.checked)).toEqual([false, true]);
    expect(boxes[0]?.closest('label')?.textContent).toContain('Show photo 1 to the customer');

    boxes[0]?.click();
    const shared = http.expectOne('/api/v1/work-orders/o1/photos/p1/share');
    expect(shared.request.method).toBe('PUT');
    shared.flush({ id: 'p1', createdAt: '2026-11-30T09:00:00Z', sharedAt: '2026-12-01T08:00:00Z' });
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain(
      'The customer now sees this photo.',
    );

    root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')[1]?.click();
    const unshared = http.expectOne('/api/v1/work-orders/o1/photos/p2/share');
    expect(unshared.request.method).toBe('DELETE');
    unshared.flush({ id: 'p2', createdAt: '2026-11-30T10:00:00Z', sharedAt: null });
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain(
      'The customer no longer sees this photo.',
    );
    expect(
      [...root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')].map((b) => b.checked),
    ).toEqual([true, false]);
    fixture.destroy();
  });

  it('explains a refusal and shows the photos as they are', async () => {
    const { http, fixture, root } = render(true);
    await show(http, fixture, root);
    root.querySelector<HTMLInputElement>('input[type="checkbox"]')?.click();
    http
      .expectOne('/api/v1/work-orders/o1/photos/p1/share')
      .flush({ status: 409, reason: 'project-archived' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http.expectOne('/api/v1/work-orders/o1/photos').flush({ photos: [] });
    await settle(fixture);
    expect(root.querySelector('.notice-error')?.textContent).toContain('This project is archived.');
    fixture.destroy();
  });

  it('offers no share toggle to anyone else', async () => {
    const { http, fixture, root } = render(false);
    await show(http, fixture, root);
    expect(root.querySelectorAll('input[type="checkbox"]').length).toBe(0);
    fixture.destroy();
  });
});
