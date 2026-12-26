import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Session } from '../session/session.service';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { MySignRounds } from './my-sign-rounds';

// BC87, ADR 0151 second amendment of 26 December 2026; every site and person is invented.
const TODAY = localToday('Europe/Brussels');
const POST = '/api/v1/worksites/s1/sign-rounds';
const site = (madeToday = false) => ({
  worksiteId: 's1',
  siteLabel: 'Harbour Lane (demo)',
  madeToday,
});

describe('MySignRounds (BC87)', () => {
  let fixture: ComponentFixture<MySignRounds>;
  let http: HttpTestingController;
  let device: MemoryDeviceStore;

  const open = async (): Promise<void> => {
    fixture = TestBed.createComponent(MySignRounds);
    fixture.detectChanges();
    await settle(fixture);
  };
  beforeEach(async () => {
    device = new MemoryDeviceStore(true);
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DEVICE_STORE, useValue: Promise.resolve(device) },
      ],
    });
    const user = { id: 'robin', displayName: 'Robin Worker (demo)', role: 'employee' } as const;
    TestBed.inject(Session).user.set(user);
    http = TestBed.inject(HttpTestingController);
    await open();
  });
  afterEach(() => {
    http.verify();
  });

  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const answer = async (sites: unknown[], today = TODAY): Promise<void> => {
    http.expectOne('/api/v1/me/sign-rounds').flush({ today, sites });
    await settle(fixture);
  };
  const lost = async (url: string): Promise<void> => {
    http.expectOne(url).error(new ProgressEvent('error'));
    await settle(fixture);
  };
  const button = (name: string): HTMLButtonElement => {
    const found = [...root().querySelectorAll('button')].find(
      (one) => one.textContent.trim() === name,
    );
    if (found === undefined) throw new Error(`No button ${name}`);
    return found;
  };
  const tap = async (name: string): Promise<void> => {
    button(name).click();
    await settle(fixture);
  };
  const remark = async (text: string): Promise<void> => {
    const area = root().querySelector('textarea');
    if (area === null) throw new Error('No remark');
    area.value = text;
    area.dispatchEvent(new Event('input'));
    await settle(fixture);
  };

  it('stays hidden while there is no site to check', async () => {
    await answer([]);
    expect(root().textContent.trim()).toBe('');
  });

  it('sends one tap for today, and asks what was wrong otherwise', async () => {
    await answer([site()]);
    expect(root().textContent).toContain('No round recorded today.');
    expect(button('Not in order').disabled).toBe(true);
    await remark('Lamp out');
    expect(button('Not in order').disabled).toBe(false);
    await tap('Not in order');
    const sent = http.expectOne(POST);
    expect(sent.request.body).toMatchObject({
      madeOn: TODAY,
      reason: 'daily',
      inOrder: false,
      remark: 'Lamp out',
    });
    sent.flush({ record: {}, replayed: false });
    await settle(fixture);
    // Also when the site's list was read just before the round arrived.
    await answer([site()]);
    expect(root().textContent).toContain('A round is recorded today.');
    expect(root().querySelector('textarea')?.value).toBe('');
  });

  it('keeps a round without a signal, and reopens with it', async () => {
    await answer([site()]);
    await tap('In order');
    await lost(POST);
    await lost('/api/v1/me/sign-rounds');
    expect(root().textContent).toContain('Kept on this phone.');
    fixture.destroy();
    await open();
    await lost(POST);
    await lost('/api/v1/me/sign-rounds');
    expect(root().textContent).toContain('Harbour Lane (demo)');
    expect(root().textContent).toContain('Kept on this phone.');
  });

  it('says why a round was refused, and does not call it recorded', async () => {
    await answer([site()]);
    await tap('In order');
    http.expectOne(POST).flush({ reason: 'no-permit' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    await answer([site()]);
    expect(root().querySelector('.notice-error')?.textContent).toContain('Not recorded:');
    expect(root().textContent).toContain('No round recorded today.');
    await tap('Remove');
    expect(root().querySelector('.notice-error')).toBeNull();
  });

  it('does not offer the sites of another day without a signal', async () => {
    await answer([site()], shiftDays(TODAY, -1));
    fixture.destroy();
    await open();
    await lost('/api/v1/me/sign-rounds');
    expect(root().textContent.trim()).toBe('');
  });
});
