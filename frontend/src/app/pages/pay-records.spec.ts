import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import type { Type } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday } from '../shared/today';
import { settle } from '../testing/settle';
import { OwnToolsPage } from './own-tools';
import { PayRecordLinks } from './pay-record-links';
import { SupplementHoursPage } from './supplement-hours';

// BC35, ADR 0118: hours with a supplement and own tools per worker; synthetic data.
const ANN = '11111111-1111-4111-8111-111111111111';
const BOB = '22222222-2222-4222-8222-222222222222';
const today = localToday('Europe/Brussels');
const month = today.slice(0, 7);
const HOURS = '/api/v1/payroll/supplement-hours';
const TOOLS = '/api/v1/payroll/own-tools';

let http: HttpTestingController;
let root: HTMLElement;
let fixture: ComponentFixture<unknown>;

function open(page: Type<unknown>): void {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  http = TestBed.inject(HttpTestingController);
  fixture = TestBed.createComponent(page);
  fixture.detectChanges();
  root = fixture.nativeElement as HTMLElement;
}
const workers = (): void => {
  http.expectOne('/api/v1/workers').flush({
    workers: [
      { id: ANN, displayName: 'Ann (demo)', userId: null, active: true, erased: false },
      { id: BOB, displayName: 'Bob (demo)', userId: null, active: true, erased: false },
    ],
  });
};
const set = (selector: string, value: string, event = 'change'): void => {
  const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(selector);
  if (field === null) throw new Error(`no ${selector}`);
  field.value = value;
  field.dispatchEvent(new Event(event));
  fixture.detectChanges();
};
const text = (): string => root.textContent.replace(/\s+/g, ' ');

describe('pay records (BC35)', () => {
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('links only to what the company records', async () => {
    open(PayRecordLinks);
    http.expectOne('/api/v1/company-choices').flush({ payOwnTools: true });
    await settle(fixture);
    expect([...root.querySelectorAll('a')].map((a) => a.textContent)).toEqual(['Own tools']);
  });

  it('sends a day of special work, and refuses a time it cannot read', async () => {
    open(SupplementHoursPage);
    http
      .expectOne(`${HOURS}?month=${month}`)
      .flush({ month, specialWork: true, shiftHours: false, hours: [] });
    workers();
    await settle(fixture);
    // Shifts are off, so only special work can be chosen.
    expect(root.querySelector('#supplement-kind option[value="torch"]')).not.toBeNull();
    expect(root.querySelector('#supplement-kind option[value="night"]')).toBeNull();
    set('#supplement-worker', ANN);
    set('#supplement-kind', 'torch');
    set('#supplement-time', 'long', 'input');
    root.querySelector('form')?.requestSubmit();
    await settle(fixture);
    expect(text()).toContain('Enter the time in hours');
    root.querySelector<HTMLInputElement>('flie-crew-picker input')?.click();
    set('#supplement-time', '1:30', 'input');
    root.querySelector('form')?.requestSubmit();
    const sent = http.expectOne((r) => r.method === 'POST' && r.url === HOURS);
    expect(sent.request.body).toMatchObject({
      workerId: ANN,
      date: today,
      supplement: 'torch',
      caseNo: 0,
      minutes: 90,
    });
    const value = sent.request.body as { id: string };
    sent.flush({ hours: value, replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    const second = http.expectOne((r) => r.method === 'POST' && r.url === HOURS);
    expect(second.request.body).toMatchObject({ workerId: BOB, supplement: 'torch', minutes: 90 });
    second.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    expect(text()).toContain('Recorded for Ann (demo) and Bob (demo):');
    http
      .expectOne(`${HOURS}?month=${month}`)
      .flush({ month, specialWork: true, shiftHours: false, hours: [value] });
    await settle(fixture);
    expect(root.querySelector(`[data-worker="${ANN}"]`)?.textContent).toContain('Ann (demo)');
  });

  it('names the supervisor who recorded a line from the site', async () => {
    open(SupplementHoursPage);
    const one = {
      id: 'h1',
      workerId: ANN,
      date: today,
      supplement: 'torch',
      caseNo: 0,
      minutes: 60,
    };
    http.expectOne(`${HOURS}?month=${month}`).flush({
      month,
      specialWork: true,
      shiftHours: false,
      hours: [one, { ...one, id: 'h2', supplement: 'spray' }],
      fromSite: [{ id: 'h1', by: 'Sam (demo)' }],
    });
    workers();
    await settle(fixture);
    const marks = [...root.querySelectorAll('[data-from-site]')];
    expect(marks.map((mark) => mark.textContent)).toEqual(['Entered from the site by Sam (demo)']);
  });

  it('compares each line of a day with the approved time', async () => {
    const one = (id: string, day: string, minutes: number) => ({
      id,
      workerId: ANN,
      date: `2026-06-${day}`,
      supplement: 'torch',
      caseNo: 0,
      minutes,
    });
    open(SupplementHoursPage);
    http.expectOne(`${HOURS}?month=${month}`).flush({
      month,
      specialWork: true,
      shiftHours: false,
      hours: [one('a', '01', 300), one('b', '02', 300), one('c', '03', 60)],
      approved: [
        { workerId: ANN, date: '2026-06-01', minutes: 299 },
        { workerId: ANN, date: '2026-06-02', minutes: 300 },
      ],
    });
    workers();
    await settle(fixture);
    const notes = [...root.querySelectorAll('[data-note]')].map((note) =>
      note.getAttribute('data-note'),
    );
    expect(notes).toEqual(['longer-than-approved', 'none-approved']);
  });

  it('records whose tools are complete, and says when the company keeps none of it', async () => {
    open(OwnToolsPage);
    http.expectOne(TOOLS).flush({ enabled: true, tools: [] });
    workers();
    await settle(fixture);
    set('#tools-worker', ANN);
    set('#tools-trade', 'joinery');
    root.querySelector('form')?.requestSubmit();
    const sent = http.expectOne((r) => r.method === 'POST' && r.url === TOOLS);
    expect(sent.request.body).toMatchObject({ workerId: ANN, trade: 'joinery', startsOn: today });
    sent.flush({ status: 409, reason: 'choice-off' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http.expectOne(TOOLS).flush({ enabled: false, tools: [] });
    await settle(fixture);
    expect(text()).toContain('Your company does not record this.');
    expect(root.querySelector('form')).toBeNull();
  });
});
