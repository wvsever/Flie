import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import type { CustomerPhoto, CustomerVisit } from '../api/models';
import { CustomerSession } from '../session/customer-session';
import { must } from '../testing/must';
import { settle } from '../testing/settle';

/** The photo grid starts fetching after the next paint (two animation frames). */
const painted = (): Promise<void> =>
  new Promise((resolve) => {
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        resolve();
      }),
    );
  });
import { CustomerHome } from './customer-home';

const MOVED: CustomerVisit = {
  id: 'v1',
  siteLabel: 'Harbour Lane 12',
  date: '2099-03-12',
  window: 'morning',
  state: 'confirmed',
  prepareNote: 'Please move the car from the driveway.',
  movedFrom: { date: '2099-03-10', window: 'morning' },
  myFlag: null,
};
const DONE: CustomerVisit = {
  id: 'v2',
  siteLabel: 'Harbour Lane 12',
  date: '2020-01-06',
  window: 'day',
  state: 'done',
  prepareNote: null,
  movedFrom: null,
  myFlag: null,
};
const PAST_CONFIRMED: CustomerVisit = { ...DONE, id: 'v3', state: 'confirmed' };
const FLAGGED: CustomerVisit = {
  ...MOVED,
  id: 'v4',
  date: '2099-03-20',
  window: 'afternoon',
  movedFrom: null,
  prepareNote: null,
  myFlag: { note: 'On holiday', createdAt: '2099-03-01T09:00:00Z' },
};

const PHOTO: CustomerPhoto = {
  id: 'ph1',
  siteLabel: 'Harbour Lane 12',
  uploadedAt: '2099-03-05T10:00:00Z',
};

describe('CustomerHome', () => {
  let fixture: ComponentFixture<CustomerHome>;
  let http: HttpTestingController;
  let root: HTMLElement;

  /** Extra work and the handover file (ADRs 0163, 0164) are read on their own; none here. */
  const nothingShared = async (): Promise<void> => {
    await settle(fixture);
    http.expectOne('/api/v1/customer/projects/p1/extras').flush({ extras: [] });
    http
      .expectOne('/api/v1/customer/projects/p1/handover')
      .flush({ handover: null, previous: null });
    await settle(fixture);
  };

  async function render(
    visits: CustomerVisit[] = [MOVED, DONE, PAST_CONFIRMED, FLAGGED],
    photos: CustomerPhoto[] = [],
  ) {
    TestBed.configureTestingModule({
      imports: [CustomerHome],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(CustomerSession).customer.set({
      customerId: 'c1',
      displayName: 'Dana Homeowner',
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CustomerHome);
    fixture.detectChanges();
    http
      .expectOne('/api/v1/customer/projects')
      .flush({ projects: [{ id: 'p1', label: 'Kitchen renovation' }] });
    await settle(fixture);
    http.expectOne('/api/v1/customer/projects/p1/visits').flush({ visits });
    http.expectOne('/api/v1/customer/projects/p1/photos').flush({ photos });
    await nothingShared();
    root = fixture.nativeElement as HTMLElement;
  }

  function article(id: string): HTMLElement {
    return must(root.querySelector<HTMLElement>(`article[aria-labelledby="visit-${id}"]`));
  }

  function button(scope: HTMLElement, text: string): HTMLButtonElement | undefined {
    return [...scope.querySelectorAll<HTMLButtonElement>('button')].find(
      (item) => item.textContent.trim() === text,
    );
  }

  it('shows each project with its visits written out, the window in words and what to prepare', async () => {
    await render();
    expect(root.querySelector('h2')?.textContent).toContain('Kitchen renovation');
    const moved = article('v1');
    expect(moved.querySelector('h3')?.textContent).toBe('Thursday, 12 March 2099 in the morning');
    expect(moved.textContent).toContain('Confirmed');
    expect(moved.textContent).toContain(
      'Moved from Tuesday 10 March in the morning to Thursday 12 March in the morning.',
    );
    expect(moved.textContent).toContain('Please move the car from the driveway.');
    expect(article('v2').querySelector('h3')?.textContent).toBe('Monday, 6 January 2020 all day');
    expect(article('v2').textContent).toContain('Done');
  });

  it('offers "I can’t be there" only on confirmed future visits without a flag', async () => {
    await render();
    expect(button(article('v1'), 'I can’t be there')).toBeDefined();
    expect(button(article('v2'), 'I can’t be there')).toBeUndefined();
    expect(button(article('v3'), 'I can’t be there')).toBeUndefined();
    expect(button(article('v4'), 'I can’t be there')).toBeUndefined();
    expect(article('v4').textContent).toContain('The office was told');
    expect(article('v4').textContent).toContain('On holiday');
  });

  it('sends a short note with a client id and shows that the office was told', async () => {
    await render();
    must(button(article('v1'), 'I can’t be there')).click();
    await settle(fixture);
    const note = must(root.querySelector<HTMLTextAreaElement>('#flag-note-v1'));
    expect(root.querySelector('label[for="flag-note-v1"]')?.textContent).toContain(
      'A short note for the office',
    );
    expect(must(button(article('v1'), 'Tell the office')).disabled).toBe(true);
    note.value = 'Away that morning, Friday works';
    note.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    must(button(article('v1'), 'Tell the office')).click();
    const flag = http.expectOne({ method: 'POST', url: '/api/v1/customer/visits/v1/flags' });
    const body = flag.request.body as { id: string; note: string };
    expect(body.note).toBe('Away that morning, Friday works');
    expect(body.id).toMatch(/^[0-9a-f-]{36}$/);
    flag.flush(
      { id: body.id, note: body.note, createdAt: '2099-03-02T09:00:00Z' },
      { status: 201, statusText: 'Created' },
    );
    await settle(fixture);
    const told = [...article('v1').querySelectorAll('p')].find((p) =>
      p.textContent.includes('The office was told'),
    );
    expect(told?.getAttribute('role')).toBe('status');
    expect(told?.textContent).toContain('Away that morning, Friday works');
    expect(button(article('v1'), 'I can’t be there')).toBeUndefined();
  });

  it('explains a second flag (409) and reloads', async () => {
    await render();
    must(button(article('v1'), 'I can’t be there')).click();
    await settle(fixture);
    const note = must(root.querySelector<HTMLTextAreaElement>('#flag-note-v1'));
    note.value = 'Away';
    note.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    must(button(article('v1'), 'Tell the office')).click();
    http
      .expectOne('/api/v1/customer/visits/v1/flags')
      .flush({ status: 409, reason: 'already-flagged' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http
      .expectOne('/api/v1/customer/projects')
      .flush({ projects: [{ id: 'p1', label: 'Kitchen renovation' }] });
    await settle(fixture);
    http.expectOne('/api/v1/customer/projects/p1/visits').flush({
      visits: [{ ...MOVED, myFlag: { note: 'Away', createdAt: '2099-03-02T09:00:00Z' } }],
    });
    http.expectOne('/api/v1/customer/projects/p1/photos').flush({ photos: [] });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('already told the office');
  });

  it('explains a visit that can no longer be flagged (404)', async () => {
    await render();
    must(button(article('v1'), 'I can’t be there')).click();
    await settle(fixture);
    const note = must(root.querySelector<HTMLTextAreaElement>('#flag-note-v1'));
    note.value = 'Away';
    note.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    must(button(article('v1'), 'Tell the office')).click();
    http
      .expectOne('/api/v1/customer/visits/v1/flags')
      .flush({ status: 404 }, { status: 404, statusText: 'Not Found' });
    await settle(fixture);
    http.expectOne('/api/v1/customer/projects').flush({ projects: [] });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('can no longer be changed');
  });

  it('sends the customer to sign in when the session has ended (401)', async () => {
    TestBed.configureTestingModule({
      imports: [CustomerHome],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CustomerHome);
    fixture.detectChanges();
    http
      .expectOne('/api/v1/customer/projects')
      .flush({ status: 401 }, { status: 401, statusText: 'Unauthorized' });
    await settle(fixture);
    expect(navigate).toHaveBeenCalledWith(['/sign-in']);
    expect(TestBed.inject(CustomerSession).customer()).toBeNull();
  });

  it('shows the photos the office shared, fetched with the session and shown from memory', async () => {
    const createObjectURL = vi.fn(() => 'blob:photo-1');
    const revokeObjectURL = vi.fn();
    vi.stubGlobal('URL', Object.assign(URL, { createObjectURL, revokeObjectURL }));
    await render([MOVED], [PHOTO]);
    const heading = [...root.querySelectorAll('h3')].find((h) => h.textContent === 'Photos');
    expect(heading).toBeDefined();
    const item = must(root.querySelector<HTMLElement>('li[data-photo="ph1"]'));
    expect(item.textContent).toContain('Harbour Lane 12');
    expect(item.textContent).toContain('5 March 2099');
    await painted();
    const bytes = http.expectOne('/api/v1/customer/projects/p1/photos/ph1');
    expect(bytes.request.method).toBe('GET');
    expect(bytes.request.responseType).toBe('blob');
    bytes.flush(new Blob([new Uint8Array([0xff, 0xd8, 0xff])], { type: 'image/jpeg' }));
    await settle(fixture);
    const image = must(item.querySelector('img'));
    expect(image.getAttribute('src')).toBe('blob:photo-1');
    expect(image.getAttribute('alt')).toBe('Photo 1 at Harbour Lane 12');
    fixture.destroy();
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:photo-1');
    vi.unstubAllGlobals();
  });

  it('says when no photo is shared yet', async () => {
    await render([MOVED], []);
    expect(root.textContent).toContain('No photos are shared yet.');
  });

  it('says when there is nothing to show yet', async () => {
    TestBed.configureTestingModule({
      imports: [CustomerHome],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CustomerHome);
    fixture.detectChanges();
    http.expectOne('/api/v1/customer/projects').flush({ projects: [] });
    await settle(fixture);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'There is nothing to show yet',
    );
  });
});
