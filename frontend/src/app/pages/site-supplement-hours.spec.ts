import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import SiteSupplementHours from './site-supplement-hours';

// BC35, ADR 0118: a supervisor records the crew's hours with a supplement. Everybody is invented.
const URL = '/api/v1/worksites/s1/supplement-hours';
const TODAY = localToday('Europe/Brussels');
const FORM = {
  siteLabel: 'Harbour',
  today: TODAY,
  specialWork: true,
  shiftHours: false,
  crew: [
    { id: 'w1', displayName: 'Ann Example' },
    { id: 'w2', displayName: 'Bob Example' },
  ],
};

async function render(form: Partial<typeof FORM> = {}) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(SiteSupplementHours);
  fixture.componentRef.setInput('id', 's1');
  fixture.detectChanges();
  http.expectOne(URL).flush({ ...FORM, ...form });
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const fill = async (id: string, value: string): Promise<void> => {
    const field = root.querySelector<HTMLInputElement>(`#${id}`);
    if (field === null) throw new Error(id);
    field.value = value;
    field.dispatchEvent(new Event('input'));
    field.dispatchEvent(new Event('change'));
    await settle(fixture);
  };
  const submit = async (): Promise<void> => {
    root.querySelector('form')?.dispatchEvent(new Event('submit', { cancelable: true }));
    await settle(fixture);
  };
  const post = () => http.expectOne((r) => r.method === 'POST' && r.url === URL);
  return { http, fixture, root, fill, submit, post };
}
const created = { status: 201, statusText: 'Created' };

describe('SiteSupplementHours', () => {
  it('says so when the company does not use it', async () => {
    const { root } = await render({ specialWork: false, crew: [] });
    expect(root.querySelector('form')).toBeNull();
    expect(root.querySelector('[role="note"]')?.textContent).toContain('does not use this');
  });

  it('records the same work for the chosen crew, one person at a time', async () => {
    const { http, fixture, root, fill, submit, post } = await render();
    expect(root.querySelector('option[value="night"]')).toBeNull();
    await fill('field-supplement-worker', 'w1');
    await fill('supplement-kind', 'torch');
    await fill('supplement-time', 'long');
    await submit();
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Enter the time in hours');
    http.expectNone((r) => r.method === 'POST');
    await fill('supplement-time', '1:30');
    root.querySelector<HTMLInputElement>('flie-crew-picker input')?.click();
    await submit();
    const first = post();
    expect(first.request.body).toMatchObject({
      workerId: 'w1',
      date: TODAY,
      supplement: 'torch',
      caseNo: 0,
      minutes: 90,
    });
    first.flush({ recorded: true, replayed: false }, created);
    await settle(fixture);
    const second = post();
    expect(second.request.body).toMatchObject({ workerId: 'w2', minutes: 90 });
    second.flush({ reason: 'kind-taken' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    const notice = root.querySelector('[role="alert"]')?.textContent;
    expect(notice).toContain('Recorded for Ann Example: 1:30');
    expect(notice).toContain('Not recorded for Bob Example');
  });

  it('sends the same record under the same id after a lost answer', async () => {
    const { root, fixture, fill, submit, post } = await render();
    await fill('field-supplement-worker', 'w1');
    await fill('supplement-kind', 'torch');
    await fill('supplement-time', '2');
    await submit();
    const lost = post();
    const { id } = lost.request.body as { id: string };
    lost.error(new ProgressEvent('error'));
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    await submit();
    const again = post();
    expect(again.request.body).toMatchObject({ id });
    again.flush({ recorded: true, replayed: true });
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Recorded for Ann');
  });

  it('offers the crew of the chosen day and drops who was not there', async () => {
    const { http, fixture, root, fill, submit } = await render();
    const day = shiftDays(TODAY, -2);
    await fill('field-supplement-worker', 'w1');
    await fill('field-supplement-day', day);
    http.expectOne(`${URL}?day=${day}`).flush({ ...FORM, crew: [FORM.crew[1]] });
    await settle(fixture);
    expect(root.textContent).not.toContain('Ann Example');
    await fill('supplement-kind', 'torch');
    await fill('supplement-time', '1');
    await submit();
    http.expectNone((r) => r.method === 'POST');
  });
});
