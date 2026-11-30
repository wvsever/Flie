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
