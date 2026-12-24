import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { VehicleLetterReminder } from './vehicle-letter-reminder';
import type { VehicleLetter } from './vehicle-letter-rules';
import { VehicleLetters } from './vehicle-letters';

// BC60, ADR 0128; every vehicle, person and letter is invented.
const URL = '/api/v1/vehicle-letters';
const TODAY = localToday('Europe/Brussels');
const VEHICLES = [{ id: 'v1', label: 'Van 2', plate: '1-SYN-002', state: 'active' }];
const letter = (over: Partial<VehicleLetter> = {}): VehicleLetter => ({
  id: 'l1',
  vehicleId: 'v1',
  factsOn: shiftDays(TODAY, -10),
  factsAt: '07:45',
  sender: 'federal',
  holder: 'company',
  sentOn: shiftDays(TODAY, -3),
  receivedOn: null,
  notifiedOn: null,
  reference: 'SYNTH-60',
  workerId: null,
  outcome: 'open',
  answeredOn: null,
  closedOn: null,
  linkEndsOn: null,
  linkEndedOn: null,
  people: [{ source: 'assignment', workerId: 'w1', workerName: 'Robin Example' }],
  version: 3,
  ...over,
});

function configure(): HttpTestingController {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  return TestBed.inject(HttpTestingController);
}

async function render(letters: readonly VehicleLetter[], enabled = true) {
  const http = configure();
  const fixture = TestBed.createComponent(VehicleLetters);
  fixture.detectChanges();
  http.expectOne('/api/v1/vehicles').flush({ vehicles: VEHICLES });
  http
    .expectOne('/api/v1/workers')
    .flush({ workers: [{ id: 'w1', displayName: 'Robin Example' }] });
  http.expectOne('/api/v1/members').flush({
    members: [
      { id: 'm1', displayName: 'Alex Admin', role: 'admin', status: 'active' },
      { id: 'm2', displayName: 'Former Admin', role: 'admin', status: 'deactivated' },
      { id: 'm3', displayName: 'Sam Supervisor', role: 'supervisor', status: 'active' },
    ],
  });
  await settle(fixture);
  http.expectOne(URL).flush({ enabled, days: 90, years: 3, letters });
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  const button = (name: string): HTMLButtonElement => {
    const found = [...root.querySelectorAll('button')].find((known) =>
      (known.getAttribute('aria-label') ?? known.textContent).trim().startsWith(name),
    );
    if (found === undefined) throw new Error(name);
    return found;
  };
  const fill = (id: string, value: string, event = 'input'): void => {
    const input = root.querySelector<HTMLInputElement>(id);
    if (input === null) throw new Error(id);
    input.value = value;
    input.dispatchEvent(new Event(event));
    fixture.detectChanges();
  };
  return { http, fixture, root, text, button, fill };
}

describe('VehicleLetters', () => {
  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
  });

  it('says "assigned to", with the last day and its article, and never "driver" of anybody', async () => {
    const { text } = await render([letter()]);
    expect(text()).toContain('Assigned that day to: Robin Example');
    expect(text()).toContain('Answer by');
    expect(text()).toContain('art. 67ter');
    expect(text()).not.toContain('You confirmed');
    expect(text()).toContain('Alex Admin');
    expect(text()).not.toContain('Former Admin');
  });

  it('says when nobody is recorded, which day is missing, and when names are gone', async () => {
    const { text } = await render([
      letter({ people: [], sentOn: null }),
      letter({
        id: 'l2',
        people: [],
        outcome: 'driver-named',
        answeredOn: '2026-01-02',
        linkEndedOn: '2026-04-03',
      }),
    ]);
    expect(text()).toContain('Nobody recorded for this vehicle that day.');
    expect(text()).toContain('Fill in the day the letter was sent');
    expect(text()).toContain('Names are no longer kept with this letter.');
  });

  it('drafts an answer that leaves the name open until the office confirmed somebody', async () => {
    const { root, fixture, button, text } = await render([letter()]);
    button('Draft answer').click();
    fixture.detectChanges();
    const paper = (): string => root.querySelector('article')?.textContent ?? '';
    expect(paper()).toContain('SYNTH-60');
    expect(paper()).not.toContain('Robin Example');
    expect(text()).toContain('justonweb.be/fines');
    // One paper at a time, so printing never prints two.
    button('Paper to print and sign').click();
    fixture.detectChanges();
    expect(root.querySelectorAll('article')).toHaveLength(1);
    expect(paper()).toContain('Alex Admin, administrator');
  });

  it('records a letter, and asks for the notification only where a period runs from it', async () => {
    const { http, root, fill, button, fixture } = await render([]);
    expect(root.querySelector('#letter-notifiedOn')).toBeNull();
    fill('#letter-sender', 'flemish-zone', 'change');
    fill('#letter-notifiedOn', TODAY);
    fill('#letter-vehicle', 'v1', 'change');
    fill('#letter-facts', shiftDays(TODAY, -5));
    button('Save the letter').click();
    const request = http.expectOne({ method: 'POST', url: URL });
    expect(request.request.body).toMatchObject({
      vehicleId: 'v1',
      sender: 'flemish-zone',
      notifiedOn: TODAY,
      workerId: null,
      outcome: 'open',
      answeredOn: null,
    });
    request.flush({});
    await settle(fixture);
    http.expectOne(URL).flush({ enabled: true, days: 90, years: 3, letters: [letter()] });
    await settle(fixture);
  });

  it('loads the letter again when somebody changed it first', async () => {
    const { http, root, button, text, fixture } = await render([letter()]);
    button('Change').click();
    fixture.detectChanges();
    button('Save the letter').click();
    const request = http.expectOne({ method: 'PUT', url: `${URL}/l1` });
    expect(request.request.body).toMatchObject({ version: 3 });
    request.flush(
      { status: 409, reason: 'stale-version' },
      { status: 409, statusText: 'Conflict' },
    );
    await settle(fixture);
    const stored = letter({ reference: 'SYNTH-61', version: 4 });
    http.expectOne(URL).flush({ enabled: true, days: 90, years: 3, letters: [stored] });
    await settle(fixture);
    expect(text()).toContain('It is loaded again.');
    expect(root.querySelector<HTMLInputElement>('#letter-reference')?.value).toBe('SYNTH-61');
  });

  it('shows only a link to the choice while the company does not record letters', async () => {
    const { root, text } = await render([], false);
    expect(text()).toContain('The company does not record these letters in Flie.');
    expect(root.querySelector('form')).toBeNull();
  });
});

describe('VehicleLetterReminder', () => {
  it('names the vehicle and the last day only', async () => {
    const http = configure();
    const fixture = TestBed.createComponent(VehicleLetterReminder);
    fixture.detectChanges();
    http.expectOne(`${URL}/due`).flush({ letters: [letter()] });
    await settle(fixture);
    http.expectOne('/api/v1/vehicles').flush({ vehicles: VEHICLES });
    await settle(fixture);
    const text = (fixture.nativeElement as HTMLElement).textContent;
    expect(text).toContain('Van 2: answer by');
    expect(text).not.toContain('Robin');
    expect(text).not.toContain('Federal');
  });
});
