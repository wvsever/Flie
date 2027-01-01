import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { localToday, shiftDays } from '../shared/today';
import { Accidents } from './accidents';
import type { Accident } from './accident-rules';

const URL = '/api/v1/accidents';
const TODAY = localToday('Europe/Brussels');
const engagement = { employerId: 'agency', startsOn: '2020-03-02', endsOn: null };
const accident = (over: Partial<Accident>): Accident => ({
  id: crypto.randomUUID(),
  workerId: 'w1',
  worksiteId: 's1',
  place: 'Harbour, Quay 1',
  happenedOn: shiftDays(TODAY, -3),
  happenedAt: '10:20',
  toldOn: shiftDays(TODAY, -3),
  commuting: false,
  activity: 'Climbing a ladder',
  event: 'The ladder slid away',
  protection: ['helmet', 'shoes'],
  police: 'no',
  thirdParty: 'unknown',
  witnesses: 'yes',
  measures: null,
  handling: 'declare',
  worsenedOn: null,
  declaredOn: null,
  insurerReference: null,
  version: 2,
  ...over,
});

async function render(enabled: boolean, accidents: readonly Accident[] = []) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(Accidents);
  fixture.detectChanges();
  http.expectOne('/api/v1/workers').flush({
    workers: [{ id: 'w1', displayName: 'Robin Example', active: true, engagements: [engagement] }],
  });
  http.expectOne('/api/v1/employers').flush({
    employers: [{ id: 'agency', displayName: 'Example Agency', ownCompany: false }],
  });
  http
    .expectOne('/api/v1/worksites')
    .flush({ worksites: [{ id: 's1', label: 'Harbour', address: 'Quay 1', state: 'active' }] });
  http
    .expectOne('/api/v1/site-reports')
    .flush({ accidents: accidents.slice(0, 1).map(({ id }) => ({ id, by: 'Sam Example' })) });
  await settle(fixture);
  http.expectOne(URL).flush({ enabled, years: 10, accidents });
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const fill = (id: string, value: string, event = 'input'): void => {
    const input = root.querySelector<HTMLInputElement>(id);
    if (input === null) throw new Error(id);
    input.value = value;
    input.dispatchEvent(new Event(event));
  };
  return { http, fixture, root, fill };
}

describe('Accidents', () => {
  it('says that the log is off, with where to switch it on', async () => {
    const { root } = await render(false);
    expect(root.querySelector('form')).toBeNull();
    expect(root.querySelector('a')?.getAttribute('href')).toBe('/settings/choices');
  });

  it('names who entered a line from the site, and nobody for the office’s own', async () => {
    const { root } = await render(true, [accident({}), accident({})]);
    expect([...root.querySelectorAll('[data-reported]')].map((x) => x.textContent.trim())).toEqual([
      'Entered from the site by Sam Example',
    ]);
  });

  it('shows where each declaration stands', async () => {
    const { root } = await render(true, [
      accident({}),
      accident({ handling: 'undecided', happenedOn: shiftDays(TODAY, -9) }),
      accident({ handling: 'first-aid' }),
      accident({ declaredOn: TODAY }),
    ]);
    const badges = [...root.querySelectorAll('.row-title .badge')].map((badge) =>
      badge.textContent.trim().replace(/ (by|on|was) .*/, ''),
    );
    expect(badges).toEqual([
      'Declare',
      'No declaration recorded; the last day',
      'First aid only',
      'Declared',
    ]);
  });

  it('lists the facts under the form’s numbers and what stays out of Flie', async () => {
    const { root } = await render(true, [accident({})]);
    const facts = [...root.querySelectorAll('dt')].map((term) => [
      term.textContent.trim().split('.')[0],
      term.nextElementSibling?.textContent.trim(),
    ]);
    expect(facts).toContainEqual(['8', 'Robin Example']);
    expect(facts).toContainEqual(['45', 'Helmet, Safety shoes']);
    expect(facts).toContainEqual(['46', 'not recorded']);
    expect(root.querySelector('details')?.textContent).toContain('the injury, the care');
    expect(root.querySelector('details')?.textContent).toContain(
      'declare to your insurer, on paper',
    );
  });

  it('fills in the site’s place, names another employer, and resends the same id', async () => {
    const { http, fixture, root, fill } = await render(true);
    fill('#accident-worker', 'w1', 'change');
    fill('#accident-site', 's1', 'change');
    fill('#accident-time', '10:20');
    fill('#accident-activity', 'Climbing a ladder');
    fill('#accident-event', ' It slid away ');
    await settle(fixture);
    expect(root.textContent).toContain('employed by Example Agency');
    const send = () => {
      root.querySelector('form')?.dispatchEvent(new Event('submit'));
      return http.expectOne({ method: 'POST', url: URL });
    };
    const first = send();
    first.flush({ reason: 'switched-off' }, { status: 409, statusText: 'x' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('does not keep');
    const second = send();
    expect(second.request.body).toEqual(first.request.body);
    expect(second.request.body).toMatchObject({
      place: 'Harbour, Quay 1',
      event: 'It slid away',
      handling: 'undecided',
      measures: null,
    });
    second.flush({});
    await settle(fixture);
    http.expectOne(URL).flush({ enabled: true, years: 10, accidents: [] });
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Saved.');
  });

  it('changes a line against its version, and drops the declaration for first aid only', async () => {
    const line = accident({ declaredOn: TODAY, insurerReference: 'SYNTH-1' });
    const { http, fixture, root, fill } = await render(true, [line]);
    root.querySelector<HTMLButtonElement>('li .row-actions button')?.click();
    await settle(fixture);
    fill('#accident-handling', 'first-aid', 'change');
    await settle(fixture);
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    const request = http.expectOne({ method: 'PUT', url: `${URL}/${line.id}` });
    expect(request.request.body).toMatchObject({
      version: 2,
      handling: 'first-aid',
      declaredOn: null,
      insurerReference: null,
    });
    request.flush({ reason: 'stale-version' }, { status: 409, statusText: 'x' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('in the meantime');
  });
});
