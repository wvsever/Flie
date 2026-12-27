import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import SiteReport from './site-report';

// BC37 and BC73 from the site (ADR 0200). Every site, person and event is invented.
const URL = '/api/v1/worksites/s1/site-reports';
const TODAY = localToday('Europe/Brussels');
const FORM = {
  siteLabel: 'Harbour',
  today: TODAY,
  accident: true,
  damage: true,
  crew: [{ id: 'w1', displayName: 'Robin Example' }],
};

async function render(form: Partial<typeof FORM> = {}) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(SiteReport);
  fixture.componentRef.setInput('id', 's1');
  fixture.detectChanges();
  const answers = { ...FORM, ...form };
  http.expectOne(URL).flush(answers);
  await settle(fixture);
  if (answers.damage) {
    http
      .expectOne('/api/v1/worksites/s1/tools')
      .flush({ tools: [{ id: 't1', name: 'Drill (demo)' }] });
    await settle(fixture);
  }
  const root = fixture.nativeElement as HTMLElement;
  const fill = async (name: string, value: string): Promise<void> => {
    const input = root.querySelector<HTMLInputElement>(
      `:is(input, select, textarea)[id$="${name}"]`,
    );
    if (input === null) throw new Error(name);
    input.value = value;
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('change'));
    await settle(fixture);
  };
  const submit = async (heading: string): Promise<void> => {
    root
      .querySelector(`[aria-labelledby="${heading}"] form`)
      ?.dispatchEvent(new Event('submit', { cancelable: true }));
    await settle(fixture);
  };
  return { http, fixture, root, fill, submit };
}

describe('SiteReport', () => {
  it('shows only what the company switched on, and says so when that is nothing', async () => {
    const some = await render({ damage: false });
    expect(some.root.querySelectorAll('form')).toHaveLength(1);
    expect(some.root.textContent).toContain('phone the office at once');
    TestBed.resetTestingModule();
    const none = await render({ damage: false, accident: false });
    expect(none.root.querySelector('form')).toBeNull();
    expect(none.root.querySelector('[role="note"]')?.textContent).toContain('does not use this');
  });

  it('sends an accident, and the same one under the same id after a lost answer', async () => {
    const { http, fixture, root, fill, submit } = await render();
    await fill('accident-time', '10:20');
    await fill('accident-worker', 'w1');
    await fill('accident-activity', ' Climbing a ladder ');
    await fill('accident-event', 'The ladder slid away');
    root.querySelector<HTMLInputElement>('.worn input')?.click();
    await submit('report-accident');
    const first = http.expectOne(URL);
    const body = first.request.body as Record<string, unknown>;
    expect(body).toMatchObject({
      kind: 'accident',
      workerId: 'w1',
      happenedOn: TODAY,
      happenedAt: '10:20',
      activity: 'Climbing a ladder',
      police: 'unknown',
      measures: null,
    });
    expect(body['protection']).toHaveLength(1);
    first.error(new ProgressEvent('error'));
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    await submit('report-accident');
    const again = http.expectOne(URL);
    expect((again.request.body as { id: string }).id).toBe(body['id']);
    again.flush({ recorded: true, replayed: true });
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('in its log');
    expect(root.querySelector<HTMLTextAreaElement>('textarea')?.value).toBe('');
  });

  it('reads the crew of another day and forgets a worker who was not there', async () => {
    const { http, fixture, root, fill, submit } = await render({ damage: false });
    await fill('accident-worker', 'w1');
    const before = shiftDays(TODAY, -2);
    await fill('accident-day', before);
    http.expectOne(`${URL}?day=${before}`).flush({ ...FORM, damage: false, crew: [] });
    await settle(fixture);
    expect(root.textContent).not.toContain('Robin Example');
    await submit('report-accident');
    expect(http.expectOne(URL).request.body).toMatchObject({ workerId: '', happenedOn: before });
  });

  it('sends damage with a tool of the site, says why it was refused, and then takes photos', async () => {
    const { http, fixture, root, fill, submit } = await render({ accident: false });
    await fill('damage-kind', 'theft');
    await fill('damage-description', 'Two drills gone');
    await fill('damage-tool', 't1');
    await submit('report-damage');
    const refused = http.expectOne(URL);
    expect(refused.request.body).toMatchObject({
      kind: 'theft',
      happenedOn: TODAY,
      happenedAt: null,
      place: 'Harbour',
      toolId: 't1',
    });
    refused.flush({ reason: 'switched-off' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('does not use this');
    expect(root.querySelector('[data-photos]')).toBeNull();
    await submit('report-damage');
    http.expectOne(URL).flush({ recorded: true, replayed: false });
    await settle(fixture);
    expect(root.querySelector('[data-photos]')).not.toBeNull();
  });
});
