import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { localToday, shiftDays } from '../shared/today';
import { AfterSales } from './after-sales';
import { AfterSalesFilePage } from './after-sales-file';
import {
  fieldsOf,
  guaranteeFacts,
  inOrder,
  isLate,
  shortText,
  type AfterSalesFile,
} from './after-sales-rules';

const URL = '/api/v1/after-sales';
const TODAY = localToday('Europe/Brussels');
const file = (over: Partial<AfterSalesFile> = {}): AfterSalesFile => ({
  id: 'f1',
  version: 3,
  worksiteId: 's1',
  place: null,
  reportedOn: shiftDays(TODAY, -5),
  reportedBy: null,
  description: 'Leak at the roof window',
  basis: 'undecided',
  state: 'new',
  nextStep: null,
  nextBy: null,
  refusal: null,
  closedOn: null,
  repeatOf: null,
  employerId: null,
  supplier: null,
  supplierReference: null,
  visitId: null,
  workOrderId: null,
  snagId: null,
  siteLabel: 'Harbour',
  siteAddress: null,
  siteArchived: false,
  projectId: 'p1',
  projectLabel: 'Quay (demo)',
  provisionalOn: null,
  finalOn: null,
  guaranteeEndsOn: null,
  employerName: null,
  photos: [],
  ...over,
});
const WORKSITES = {
  worksites: [{ id: 's1', label: 'Harbour', state: 'active', region: null, version: 7 }],
};
const EMPLOYERS = {
  employers: [
    { id: 'e0', displayName: 'Own (demo)', ownCompany: true, temporaryAgency: false },
    { id: 'e1', displayName: 'Roofer (demo)', ownCompany: false, temporaryAgency: false },
  ],
};

beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
});
function type(root: HTMLElement, id: string, value: string, event = 'input'): void {
  const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(id);
  if (field === null) throw new Error(id);
  field.value = value;
  field.dispatchEvent(new Event(event));
}
async function list(enabled: boolean, files: readonly AfterSalesFile[] = []) {
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(AfterSales);
  fixture.detectChanges();
  http.expectOne('/api/v1/worksites').flush(WORKSITES);
  http.expectOne('/api/v1/employers').flush(EMPLOYERS);
  await settle(fixture);
  http.expectOne(URL).flush({ enabled, years: 10, files });
  await settle(fixture);
  return { http, fixture, root: fixture.nativeElement as HTMLElement };
}
async function detail(...files: AfterSalesFile[]) {
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(AfterSalesFilePage);
  fixture.componentRef.setInput('id', 'f1');
  const answer = async (now: readonly AfterSalesFile[] = files) => {
    http.expectOne(URL).flush({ enabled: true, years: 10, files: now });
    http.expectOne('/api/v1/worksites').flush(WORKSITES);
    await settle(fixture);
  };
  fixture.detectChanges();
  http.expectOne('/api/v1/employers').flush(EMPLOYERS);
  await settle(fixture);
  await answer();
  return { http, fixture, answer, root: fixture.nativeElement as HTMLElement };
}

describe('after-sales rules (BC64)', () => {
  it('puts the report next to the recorded days and decides nothing', () => {
    const days = { reportedOn: '2026-12-01', provisionalOn: null, finalOn: null };
    expect(guaranteeFacts({ ...days, guaranteeEndsOn: null })).toEqual([
      { kind: 'nothing', date: null },
    ]);
    expect(
      guaranteeFacts({ ...days, guaranteeEndsOn: '2026-11-30', provisionalOn: '2016-12-01' }),
    ).toEqual([
      { kind: 'contract-after', date: '2026-11-30' },
      { kind: 'ten-within', date: '2026-12-01' },
    ]);
    expect(guaranteeFacts({ ...days, guaranteeEndsOn: null, finalOn: '2016-11-30' })).toEqual([
      { kind: 'ten-after', date: '2026-11-30' },
    ]);
  });

  it('orders open files by their next step, closed ones last', () => {
    const late = file({ id: 'late', nextBy: shiftDays(TODAY, -1) });
    const done = file({ id: 'done', state: 'done', closedOn: TODAY, nextBy: null });
    expect(inOrder([done, file({ id: 'none' }), late]).map(({ id }) => id)).toEqual([
      'late',
      'none',
      'done',
    ]);
    expect(isLate(late, TODAY)).toBe(true);
    expect(isLate(file({ nextBy: TODAY }), TODAY)).toBe(false);
    expect(shortText('One\nTwo')).toBe('One');
    expect(shortText('x'.repeat(100))).toHaveLength(80);
  });
});

describe('AfterSales', () => {
  it('says that it is off, with where to switch it on', async () => {
    const { root } = await list(false);
    expect(root.querySelector('form')).toBeNull();
    expect(root.querySelector('a')?.getAttribute('href')).toBe('/settings/choices');
  });

  it('shows open files first and closed ones when asked', async () => {
    const { fixture, root } = await list(true, [
      file(),
      file({ id: 'f2', state: 'done', closedOn: TODAY, description: 'Door sticks' }),
    ]);
    const card = root.querySelector('[aria-labelledby="after-sales-list"]');
    expect(card?.textContent).toContain('Leak at the roof window');
    expect(card?.textContent).not.toContain('Door sticks');
    type(root, '#field-show', 'closed', 'change');
    await settle(fixture);
    expect(card?.textContent).toContain('Door sticks');
  });

  it('adds a file once, with unknown facts as null', async () => {
    const { http, fixture, root } = await list(true);
    type(root, '#field-place', ' Dorpsstraat 1 ');
    type(root, '#field-description', 'Crack in the wall');
    const send = () => {
      root.querySelector('form')?.dispatchEvent(new Event('submit'));
      return http.expectOne({ method: 'POST', url: URL });
    };
    const first = send();
    expect(first.request.body).toMatchObject({
      worksiteId: null,
      place: 'Dorpsstraat 1',
      reportedOn: TODAY,
      reportedBy: null,
      basis: 'undecided',
      state: 'new',
      employerId: null,
      visitId: null,
    });
    first.flush(null, { status: 500, statusText: 'x' });
    await settle(fixture);
    http.expectOne(URL).flush({ enabled: true, years: 10, files: [] });
    await settle(fixture);
    // What was typed stays, and the same id goes again.
    const second = send();
    const id = (one: typeof first) => (one.request.body as { id: string }).id;
    expect(id(second)).toBe(id(first));
    second.flush({ file: file(), replayed: false });
    await settle(fixture);
    http.expectOne(URL).flush({ enabled: true, years: 10, files: [file()] });
    await settle(fixture);
    expect(root.querySelector<HTMLTextAreaElement>('#field-description')?.value).toBe('');
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Saved.');
  });
});

describe('AfterSalesFilePage', () => {
  it('makes a work order and notes it on the file', async () => {
    const { http, fixture, answer, root } = await detail(file({ projectId: null }));
    const form = root.querySelector('[aria-labelledby="after-sales-repair"] form');
    // Without a project there is no customer visit.
    expect(root.querySelector('#field-work option[value="visit"]')).toBeNull();
    form?.dispatchEvent(new Event('submit'));
    const made = http.expectOne({ method: 'POST', url: '/api/v1/worksites/s1/work-orders' });
    const { id } = made.request.body as { id: string };
    expect(made.request.body).toMatchObject({
      title: 'Repair: Leak at the roof window',
      plannedOn: TODAY,
    });
    made.flush({});
    await settle(fixture);
    const put = http.expectOne({ method: 'PUT', url: `${URL}/f1` });
    expect(put.request.body).toEqual({
      ...fieldsOf(file({ projectId: null })),
      workOrderId: id,
      state: 'planned',
      version: 3,
    });
    put.flush({});
    await settle(fixture);
    await answer([file({ version: 4, workOrderId: id, state: 'planned' })]);
    expect(root.textContent).toContain('A work order exists.');
    expect(root.querySelector<HTMLSelectElement>('#field-state')?.value).toBe('planned');
  });

  it('asks for a day and a reason once a file is refused', async () => {
    const { http, fixture, root } = await detail(file({ nextStep: 'Call back' }));
    type(root, '#field-state', 'refused', 'change');
    await settle(fixture);
    expect(root.querySelector('#field-next-step')).toBeNull();
    type(root, '#field-refusal', 'Wear, not a defect');
    root
      .querySelector('[aria-labelledby="after-sales-facts"] form')
      ?.dispatchEvent(new Event('submit'));
    const put = http.expectOne({ method: 'PUT', url: `${URL}/f1` });
    expect(put.request.body).toMatchObject({
      state: 'refused',
      refusal: 'Wear, not a defect',
      closedOn: TODAY,
      nextStep: null,
    });
  });

  it('offers to restore an archived site before work is planned there', async () => {
    const { root } = await detail(file({ siteArchived: true }));
    const repair = root.querySelector('[aria-labelledby="after-sales-repair"]');
    expect(repair?.querySelector('form')).toBeNull();
    expect(repair?.querySelector('button')?.textContent).toContain('Restore the site');
  });

  it('says when the file is gone', async () => {
    const { root } = await detail(file({ id: 'other' }));
    expect(root.textContent).toContain('no longer exists');
  });
});
