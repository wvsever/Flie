import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import SiteTravelDays from './site-travel-days';

// BC35, ADR 0077: a supervisor records how the crew travelled. Everybody is invented.
const URL = '/api/v1/worksites/s1/travel-days';
const TODAY = localToday('Europe/Brussels');
const FORM = {
  siteLabel: 'Harbour',
  today: TODAY,
  enabled: true,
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
  const fixture = TestBed.createComponent(SiteTravelDays);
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

describe('SiteTravelDays', () => {
  it('says so when the company does not use it', async () => {
    const { root } = await render({ enabled: false, crew: [] });
    expect(root.querySelector('form')).toBeNull();
    expect(root.querySelector('[role="note"]')?.textContent).toContain('does not use this');
  });

  it('records the same travel for the chosen crew, one person at a time', async () => {
    const { http, fixture, root, fill, submit, post } = await render();
    await fill('field-travel-worker', 'w1');
    await fill('travel-role', 'driver-staff');
    await fill('travel-km', 'far');
    await submit();
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Enter the kilometres');
    http.expectNone((r) => r.method === 'POST');
    await fill('travel-km', '42,5');
    root.querySelector<HTMLInputElement>('flie-crew-picker input')?.click();
    await submit();
    const first = post();
    expect(first.request.body).toMatchObject({
      workerId: 'w1',
      date: TODAY,
      role: 'driver-staff',
      kilometres: 42.5,
    });
    first.flush({ recorded: true, replayed: false }, created);
    await settle(fixture);
    const second = post();
    expect(second.request.body).toMatchObject({ workerId: 'w2', kilometres: 42.5 });
    second.flush({ reason: 'role-taken' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    const notice = root.querySelector('[role="alert"]')?.textContent;
    expect(notice).toContain('Recorded for Ann Example:');
    expect(notice).toContain('42.5 km');
    expect(notice).toContain('Not recorded for Bob Example');
  });

  it('sends the same record under the same id after a lost answer', async () => {
    const { root, fixture, fill, submit, post } = await render();
    await fill('field-travel-worker', 'w1');
    await fill('travel-role', 'driver-staff');
    await fill('travel-km', '2');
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
    await fill('field-travel-worker', 'w1');
    await fill('field-travel-day', day);
    http.expectOne(`${URL}?day=${day}`).flush({ ...FORM, crew: [FORM.crew[1]] });
    await settle(fixture);
    expect(root.textContent).not.toContain('Ann Example');
    await fill('travel-role', 'driver-staff');
    await fill('travel-km', '1');
    await submit();
    http.expectNone((r) => r.method === 'POST');
  });
});
