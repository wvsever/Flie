import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import type { Type } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { PrivacyIncidentPage } from './privacy-incident';
import { PrivacyLogPage } from './privacy-log';
import { PrivacyPapersPage } from './privacy-papers';

// BC63, ADR 0119: the drafts and the log; synthetic data.
const PAPERS = '/api/v1/privacy-papers';
const LOG = '/api/v1/privacy-log';
const settings = { 'choice.workerTrips': true, 'period.time': 5, 'period.mileage': null };
const answers = {
  contact: '',
  officer: '',
  transfers: '',
  duty: '',
  customerDuty: '',
  measures: '',
  bases: {},
};

let http: HttpTestingController;
let root: HTMLElement;
let fixture: ComponentFixture<unknown>;

function open(page: Type<unknown>): void {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      provideRouter([]),
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { paramMap: convertToParamMap({ id: 'i1' }) } },
      },
    ],
  });
  http = TestBed.inject(HttpTestingController);
  fixture = TestBed.createComponent(page);
  fixture.detectChanges();
  root = fixture.nativeElement as HTMLElement;
}
const set = (selector: string, value: string, event = 'change'): void => {
  const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(selector);
  if (field === null) throw new Error(`no ${selector}`);
  field.value = value;
  field.dispatchEvent(new Event(event));
  fixture.detectChanges();
};
const press = (label: string): void => {
  const button = [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === label);
  if (button === undefined) throw new Error(`no button ${label}`);
  button.click();
};
const text = (): string => root.textContent.replace(/\s+/g, ' ');

afterEach(() => {
  http.verify();
  fixture.destroy();
});

describe('PrivacyPapersPage (BC63)', () => {
  it('warns that settings changed, and keeps a new draft of the settings shown', async () => {
    open(PrivacyPapersPage);
    http.expectOne(PAPERS).flush({
      settings,
      answers,
      draft: {
        settings: { ...settings, 'choice.workerTrips': false },
        at: '2027-03-10T09:00:00.000Z',
        byName: 'Robin (demo)',
      },
      version: 4,
    });
    await settle(fixture);
    expect(text()).toContain('Settings changed since your draft');
    expect(text()).toContain('Trips on the phone: from no to yes');
    set('#papers-basis-time', 'Our basis', 'input');
    press('Keep as our draft');
    const sent = http.expectOne((r) => r.method === 'PUT' && r.url === PAPERS);
    expect(sent.request.body).toEqual({
      answers: { ...answers, bases: { time: 'Our basis' } },
      version: 4,
      draftOf: settings,
    });
    sent.flush({
      settings,
      answers: { ...answers, bases: { time: 'Our basis' } },
      draft: { settings, at: '2027-03-11T09:00:00.000Z', byName: 'Robin (demo)' },
      version: 5,
    });
    await settle(fixture);
    expect(text()).not.toContain('Settings changed since your draft');
    set('#papers-language', 'nl');
    const paper = root.querySelector('[data-testid="privacy-paper"]');
    expect(paper?.getAttribute('lang')).toBe('nl');
    expect(paper?.textContent).toContain('5 jaar na de goedgekeurde week');
    expect(paper?.textContent).toContain('Our basis');
  });

  it('adds a recipient, and saves none that is half filled in', async () => {
    open(PrivacyPapersPage);
    http.expectOne(PAPERS).flush({ settings, answers, draft: null, version: 0 });
    await settle(fixture);
    press('Add a recipient');
    fixture.detectChanges();
    set('#recipient-name-0', 'Payroll (demo)', 'input');
    press('Save answers');
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Nothing was saved.');

    set('#recipient-purpose-0', 'Wages', 'input');
    set('#recipient-role-0', 'processor');
    set('#recipient-agreement-0', '2026-01-12');
    expect(root.querySelector('[data-testid="privacy-paper"]')?.textContent).toContain(
      'Payroll (demo): Wages (processor on our behalf, agreement of 12 January 2026)',
    );
    // Another role has no agreement.
    set('#recipient-role-0', 'own');
    expect(root.querySelector('#recipient-agreement-0')).toBeNull();
    press('Save answers');
    const sent = http.expectOne((r) => r.method === 'PUT' && r.url === PAPERS);
    const recipient = {
      name: 'Payroll (demo)',
      purpose: 'Wages',
      about: 'workers',
      role: 'own',
      agreementOn: null,
    };
    expect(sent.request.body).toMatchObject({ answers: { recipients: [recipient] } });
    sent.flush({
      settings,
      answers: { ...answers, recipients: [recipient] },
      draft: null,
      version: 1,
    });
    await settle(fixture);
    press('Remove');
    fixture.detectChanges();
    expect(root.querySelector('#recipient-name-0')).toBeNull();
  });

  it('keeps what was typed when someone else saved first', async () => {
    open(PrivacyPapersPage);
    http.expectOne(PAPERS).flush({ settings, answers, draft: null, version: 0 });
    await settle(fixture);
    set('#papers-contact', 'Desk 1', 'input');
    press('Save answers');
    const sent = http.expectOne((r) => r.method === 'PUT' && r.url === PAPERS);
    expect(sent.request.body).not.toHaveProperty('draftOf');
    sent.flush({ status: 409, reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(text()).toContain('Someone else saved in the meantime');
    expect(root.querySelector<HTMLTextAreaElement>('#papers-contact')?.value).toBe('Desk 1');
  });
});

describe('PrivacyLogPage (BC63)', () => {
  const shared = { version: 1, recordedAt: '2027-03-10T10:00:00.000Z', note: null, closedOn: null };
  const request = {
    ...shared,
    id: 'r1',
    kind: 'request',
    receivedOn: '2020-03-10',
    requestType: 'access',
    workerId: null,
    who: 'Ann (demo)',
    extended: false,
  };
  const incident = {
    ...shared,
    id: 'i1',
    kind: 'incident',
    noticedAt: '2020-03-10T08:00:00.000Z',
    authority: 'open',
    authorityAt: null,
    peopleToldOn: null,
  };
  const start = async (entries: unknown[], enabled = true): Promise<void> => {
    open(PrivacyLogPage);
    http.expectOne(LOG).flush({ enabled, years: 5, entries });
    http.expectOne('/api/v1/workers').flush({ workers: [] });
    await settle(fixture);
  };

  it('shows the last day to answer and the 72-hour moment', async () => {
    await start([request, incident]);
    const due = [...root.querySelectorAll('[data-due]')].map((one) => one.textContent);
    expect(due[0]).toContain('10 Apr 2020');
    expect(due[1]).toMatch(/13 Mar 2020.*09:00/);
  });

  it('leads to the drafts of an incident, unless the authority need not know', async () => {
    const noRisk = { ...incident, id: 'i2', authority: 'not-needed', note: 'Encrypted (demo)' };
    await start([request, incident, noRisk]);
    const links = [...root.querySelectorAll('a')].map((one) => one.getAttribute('href'));
    expect(links.filter((href) => href?.startsWith('/settings/privacy-log/'))).toEqual([
      '/settings/privacy-log/i1',
    ]);
  });

  it('drafts the message to the authority, then the one to the people', async () => {
    open(PrivacyIncidentPage);
    http.expectOne(LOG).flush({ enabled: true, years: 5, entries: [request, incident] });
    http.expectOne(PAPERS).flush({ settings, answers, draft: null, version: 0 });
    await settle(fixture);
    // Noticed in 2020 and still open, so the reason for the delay is asked.
    expect(text()).toContain('why the notification comes later than 72 hours');
    set('#incident-paper', 'people');
    expect(text()).toContain('Message about an incident with your data');
    set('#incident-language', 'fr');
    expect(root.querySelector('.privacy-paper')?.getAttribute('lang')).toBe('fr');
  });

  it.each([
    [true, 'This incident is not in the log any more.'],
    [false, 'Your company does not keep this log.'],
  ])('drafts nothing without the incident (log on: %s)', async (enabled, message) => {
    open(PrivacyIncidentPage);
    http.expectOne(LOG).flush({ enabled, years: 5, entries: [request] });
    http.expectOne(PAPERS).flush({ settings, answers, draft: null, version: 0 });
    await settle(fixture);
    expect(text()).toContain(message);
    expect(root.querySelector('.privacy-paper')).toBeNull();
  });

  it('adds a request, and finishes one against its version', async () => {
    await start([request]);
    set('#log-who', 'Bo (demo)', 'input');
    set('#log-type', 'erasure');
    press('Save');
    const added = http.expectOne((r) => r.method === 'POST' && r.url === LOG);
    expect(added.request.body).toMatchObject({
      kind: 'request',
      requestType: 'erasure',
      who: 'Bo (demo)',
      workerId: null,
      extended: false,
      note: null,
      closedOn: null,
    });
    added.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne(LOG).flush({ enabled: true, years: 5, entries: [request] });
    await settle(fixture);
    press('Change');
    fixture.detectChanges();
    set('#log-closed', '2020-03-20', 'input');
    press('Save');
    const changed = http.expectOne((r) => r.method === 'PUT' && r.url === `${LOG}/r1`);
    expect(changed.request.body).toMatchObject({
      version: 1,
      receivedOn: '2020-03-10',
      who: 'Ann (demo)',
      closedOn: '2020-03-20',
    });
    changed.flush({});
    await settle(fixture);
    http.expectOne(LOG).flush({ enabled: true, years: 5, entries: [] });
    await settle(fixture);
  });

  it('offers no form while the company keeps no log', async () => {
    await start([], false);
    expect(text()).toContain('Your company does not keep this log.');
    expect(root.querySelector('form')).toBeNull();
  });
});
