import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import type { Type } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Session } from '../session/session.service';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import PumpingYear from './pumping-year';
import { PumpingReminder } from './pumping-reminder';
import { SignRoundReminder } from './sign-round-reminder';
import SiteEnergy from './site-energy';
import SiteFacilities from './site-facilities';
import { SiteLogLinks } from './site-log-links';
import SitePublicEvents from './site-public-events';
import SitePollution from './site-pollution';
import SitePumping from './site-pumping';
import SiteSigns from './site-signs';
import SiteTools from './site-tools';

// BC80, BC84, BC87 and BC88 (ADRs 0149 to 0152). Every site, person and number is invented.
const TODAY = localToday('Europe/Brussels');
const SITE = 's1';
const PAGE = {
  enabled: true,
  siteLabel: 'Harbour Lane (demo)',
  address: 'Example Street 1',
  region: 'flanders',
  country: 'BE',
  today: TODAY,
};
const BY = { recordedBy: 'sam', recordedByName: 'Sam Supervisor (demo)', version: 1 };

let http: HttpTestingController;
let fixture: ComponentFixture<unknown>;
let root: HTMLElement;
let device: MemoryDeviceStore;

async function render(
  page: Type<unknown>,
  role: 'admin' | 'supervisor',
  inputs: Record<string, unknown> = { id: SITE },
): Promise<void> {
  device = new MemoryDeviceStore(true);
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      provideRouter([]),
      { provide: DEVICE_STORE, useValue: Promise.resolve(device) },
    ],
  });
  TestBed.inject(Session).user.set({ id: 'sam', displayName: 'Sam Supervisor (demo)', role });
  http = TestBed.inject(HttpTestingController);
  fixture = TestBed.createComponent(page);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  fixture.detectChanges();
  await settle(fixture);
  root = fixture.nativeElement as HTMLElement;
}
const answer = async (path: string, body: object): Promise<void> => {
  http.expectOne({ method: 'GET', url: `/api/v1${path}` }).flush(body);
  await settle(fixture);
};
const text = (selector: string): string =>
  (root.querySelector(selector)?.textContent ?? '').replace(/\s+/g, ' ').trim();
function fill(id: string, value: string): void {
  const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(`#field-${id}`);
  if (field === null) throw new Error(`no ${id}`);
  field.value = value;
  field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input'));
  fixture.detectChanges();
}
async function press(label: string): Promise<void> {
  const button = [...root.querySelectorAll('button')].find(
    (one) => (one.getAttribute('aria-label') ?? one.textContent.trim()) === label,
  );
  if (button === undefined) throw new Error(`no ${label}`);
  button.click();
  await settle(fixture);
}
async function sent(method: string, path: string): Promise<Record<string, unknown>> {
  const request = http.expectOne({ method, url: `/api/v1${path}` });
  request.flush({});
  await settle(fixture);
  return request.request.body as Record<string, unknown>;
}

afterEach(() => {
  http.verify();
  fixture.destroy();
});

describe('SitePublicEvents (BC43)', () => {
  const path = `/worksites/${SITE}/public-events`;
  const page = { ...PAGE, decree: 'yes', events: [] as object[] };

  it('records an oral order, keeps it on the phone and shows the 48 hours', async () => {
    await render(SitePublicEvents, 'supervisor');
    await answer(path, page);
    expect(root.querySelector('#field-occurred-at')).toBeNull();
    fill('kind', 'oral-order');
    fill('occurred', '2026-03-03');
    fill('occurred-at', '10:00');
    fill('description', 'Extra drain (demo)');
    await press('Save');
    http
      .expectOne({ method: 'POST', url: `/api/v1${path}` })
      .error(new ProgressEvent('error'), { status: 0 });
    await settle(fixture);
    http.expectOne({ method: 'GET', url: `/api/v1${path}` }).error(new ProgressEvent('error'));
    await settle(fixture);
    expect(text('[data-event]')).toContain('waiting to be sent');
    expect(text('[data-event]')).toContain('by 5 Mar 2026 at 10:00 (48 hours)');
    expect(text('[data-event]')).toContain('Period over');
  });

  it('shows an event’s photos, to add but not to remove (ADR 0189)', async () => {
    await render(SitePublicEvents, 'supervisor');
    const event = {
      id: 'e1',
      kind: 'circumstance',
      occurredOn: TODAY,
      occurredAt: null,
      description: 'Old foundation (demo)',
      effect: null,
      answerBy: null,
      sentOn: null,
      photos: ['f1'],
    };
    await answer(path, { ...page, events: [event], photosReady: true });
    expect(root.querySelector('[data-event] img')?.getAttribute('src')).toBe(
      '/api/v1/public-events/e1/photos/f1',
    );
    expect(root.querySelector('[data-event] input[type=file]')).not.toBeNull();
    expect(root.querySelector('[data-event] .link-button')).toBeNull();
  });

  it('sends only what belongs to the kind', async () => {
    await render(SitePublicEvents, 'supervisor');
    await answer(path, page);
    fill('effect', 'Two days (demo)');
    fill('kind', 'failure-record');
    fill('answer-by', TODAY);
    fill('description', 'Late planning (demo)');
    await press('Save');
    expect(await sent('POST', path)).toMatchObject({
      kind: 'failure-record',
      occurredOn: TODAY,
      occurredAt: null,
      effect: null,
      answerBy: TODAY,
    });
    await answer(path, page);
  });

  it('offers no form without a public contract, or while the choice is off', async () => {
    await render(SitePublicEvents, 'admin');
    await answer(path, { ...page, decree: null });
    expect(root.querySelector('form')).toBeNull();
    expect(root.textContent).toContain('has no public works contract');
    window.dispatchEvent(new Event('online'));
    await settle(fixture);
    await answer(path, { ...page, enabled: false, decree: null });
    expect(root.querySelector('form')).toBeNull();
    expect(text('[data-off]')).toContain('does not record this');
  });
});

describe('SitePollution', () => {
  const event = {
    ...BY,
    id: 'e1',
    cause: 'caused',
    happenedOn: shiftDays(TODAY, -31),
    happenedTime: null,
    place: 'Behind the shed (demo)',
    product: 'diesel',
    litres: 20,
    measures: null,
    decisionOn: null,
    photos: [],
  };
  const path = `/worksites/${SITE}/pollution`;

  it('records what happened and whom to tell, and asks nothing else', async () => {
    await render(SitePollution, 'supervisor');
    await answer(path, { ...PAGE, region: null, events: [], notices: [] });
    expect(root.querySelectorAll('[data-tell] li')).toHaveLength(3);
    fill('place', 'By the digger (demo)');
    fill('litres', '15');
    await press('Save');
    expect(await sent('POST', `/worksites/${SITE}/pollution-events`)).toMatchObject({
      cause: 'caused',
      happenedOn: TODAY,
      place: 'By the digger (demo)',
      litres: 15,
      product: null,
    });
    await answer(path, { ...PAGE, events: [], notices: [] });
  });

  it('asks to call the authority after day 30, and is quiet once it was told', async () => {
    await render(SitePollution, 'supervisor');
    await answer(path, { ...PAGE, events: [event], notices: [] });
    expect(text('[data-days]')).toContain('ask the authority which procedure applies');
    expect(text('[data-days]')).not.toContain('too late');
    await press('Record who was told');
    fill('whom', 'Example Town (demo)');
    const [, save] = [...root.querySelectorAll('button')].filter(
      ({ textContent }) => textContent.trim() === 'Save',
    );
    save?.click();
    await settle(fixture);
    expect(await sent('POST', '/pollution-events/e1/notices')).toMatchObject({
      party: 'authority',
      whom: 'Example Town (demo)',
      how: 'phone',
    });
    const notice = {
      ...BY,
      id: 'n1',
      eventId: 'e1',
      party: 'authority',
      whom: 'Example Town (demo)',
      toldOn: TODAY,
      toldTime: null,
      how: 'phone',
    };
    await answer(path, { ...PAGE, events: [event], notices: [notice] });
    expect(root.querySelector('[data-days]')).toBeNull();
    await press('Facts on one page');
    expect(text('article')).toContain('Example Town (demo)');
  });
});

describe('SiteSigns', () => {
  const path = `/worksites/${SITE}/signs`;
  const permits = [
    {
      kind: 'scaffold',
      label: null,
      reference: 'REF-1',
      validFrom: shiftDays(TODAY, -1),
      validUntil: shiftDays(TODAY, 5),
    },
  ];
  const signs = { ...PAGE, years: 5, permits, contacts: [], rounds: [], calls: [] };
  const contact = {
    ...BY,
    id: 'c1',
    name: 'Kai Contact (demo)',
    phone: '0000 00 00 01',
    firm: null,
    workerId: null,
  };

  it('records a round of today without a location, and leaves no contact on the phone', async () => {
    await render(SiteSigns, 'supervisor');
    await answer(path, { ...signs, contacts: [contact] });
    expect(text('[data-contact]')).toContain('0000 00 00 01');
    expect(root.querySelector('[data-asked]')?.getAttribute('data-asked')).toBe('open');
    fill('round-remark', 'One cone moved (demo)');
    await press('In order');
    const body = await sent('POST', `/worksites/${SITE}/sign-rounds`);
    expect(Object.keys(body).sort()).toEqual([
      'id',
      'inOrder',
      'madeOn',
      'madeTime',
      'reason',
      'remark',
    ]);
    expect(body).toMatchObject({ madeOn: TODAY, inOrder: true });
    const round = { ...BY, ...body, photos: [] };
    await answer(path, { ...signs, contacts: [contact], rounds: [round] });
    expect(root.querySelector('[data-asked]')?.getAttribute('data-asked')).toBe('done');
    const kept = await Promise.all((await device.keys('')).map((key) => device.get(key)));
    expect(JSON.stringify(kept)).not.toContain('0000 00 00 01');
    expect(JSON.stringify(kept)).not.toContain('One cone moved');
  });

  it('leaves a day without a round empty on the sheet', async () => {
    await render(SiteSigns, 'admin');
    http.expectOne('/api/v1/workers').flush({ workers: [] });
    await answer(path, {
      ...signs,
      rounds: [
        {
          ...BY,
          id: 'r1',
          madeOn: TODAY,
          madeTime: '07:10',
          reason: 'daily',
          inOrder: true,
          remark: null,
          photos: [],
        },
      ],
    });
    expect(text(`[data-day="${shiftDays(TODAY, -1)}"] td`)).toBe('');
    expect(text(`[data-day="${TODAY}"] td`)).toContain('07:10');
    expect(root.querySelectorAll('[data-day]')).toHaveLength(2);
  });

  it('asks for the permit first where there is none', async () => {
    await render(SiteSigns, 'supervisor');
    await answer(path, { ...signs, permits: [] });
    expect(root.querySelector('[data-no-permit]')).not.toBeNull();
    expect(root.querySelector('form')).toBeNull();
  });
});

describe('SignRoundReminder', () => {
  it('names five sites with their last round, counts the others, and is quiet without any', async () => {
    await render(SignRoundReminder, 'supervisor', {});
    const one = (n: number) => ({
      worksiteId: `s${String(n)}`,
      siteLabel: `Site ${String(n)} (demo)`,
      lastOn: n === 1 ? null : '2026-12-01',
    });
    await answer('/missing-sign-rounds', { sites: [1, 2, 3, 4, 5, 6, 7].map(one) });
    const lines = [...root.querySelectorAll('li')].map(({ textContent }) => textContent.trim());
    expect(lines).toHaveLength(6);
    expect(lines[0]).toBe('Signs at Site 1 (demo): no round recorded yet, also not for today.');
    expect(lines[1]).toContain('Last round: 1 Dec 2026.');
    expect(lines[5]).toBe('And 2 more sites without a round today.');
    expect(root.querySelector('a')?.getAttribute('href')).toBe('/sites/s1/signs');
  });

  it('shows nothing when no site is without a round', async () => {
    await render(SignRoundReminder, 'admin', {});
    await answer('/missing-sign-rounds', { sites: [] });
    expect(root.querySelector('[data-sign-rounds]')).toBeNull();
  });
});

describe('PumpingReminder', () => {
  const monday = '2027-02-15';
  const pump = (id: string, fields: object = {}) => ({
    id,
    label: `Job ${id}`,
    worksiteId: 's1',
    siteLabel: 'Quay (demo)',
    acknowledgedOn: null,
    startedOn: '2027-02-01',
    stoppedOn: null,
    lastReadOn: '2027-02-08',
    ...fields,
  });

  it('asks what the site’s own page asks, per job', async () => {
    await render(PumpingReminder, 'supervisor', {});
    await answer('/running-pumps', {
      today: monday,
      jobs: [
        pump('a'),
        pump('b', { lastReadOn: monday }),
        pump('c', { startedOn: '2027-02-12', lastReadOn: null }),
        pump('d', { startedOn: monday, lastReadOn: null }),
      ],
    });
    const lines = [...root.querySelectorAll('li')].map(({ textContent }) => textContent.trim());
    expect(lines).toEqual([
      'Pumping at Quay (demo), Job a: no meter reading this week yet.',
      'Pumping at Quay (demo), Job c: no meter reading today yet.',
    ]);
    expect(root.querySelector('a')?.getAttribute('href')).toBe('/sites/s1/pumping');
  });

  it('names five jobs and counts the others', async () => {
    await render(PumpingReminder, 'admin', {});
    await answer('/running-pumps', {
      today: monday,
      jobs: ['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((id) => pump(id)),
    });
    expect(root.querySelectorAll('li')).toHaveLength(6);
    expect(root.textContent).toContain('And 2 more jobs that pump without a reading.');
  });

  it('shows nothing when every meter was read', async () => {
    await render(PumpingReminder, 'admin', {});
    await answer('/running-pumps', { today: monday, jobs: [pump('b', { lastReadOn: monday })] });
    expect(root.querySelector('[data-pumping]')).toBeNull();
  });
});

describe('SitePumping', () => {
  const path = `/worksites/${SITE}/pumping`;
  const job = {
    ...BY,
    id: 'j1',
    label: 'Basement (demo)',
    reference: null,
    acknowledgedOn: null,
    holder: null,
    driller: null,
    startedOn: shiftDays(TODAY, -40),
    stoppedOn: null,
    litresPerHour: 12_000,
    route: 'sewer-plant',
    consentOn: null,
    consentReference: null,
    returnCheckedYear: null,
  };

  it('asks for the consent and a weekly reading, and saves the reading in litres', async () => {
    await render(SitePumping, 'supervisor');
    await answer(path, { ...PAGE, jobs: [job], readings: [] });
    const notes = text('[data-job]');
    expect(notes).toContain('No reading this week');
    expect(notes).toContain('express consent');
    expect(notes).toContain('Check who files');
    await press('Add a reading: Basement (demo)');
    fill('meter', 'M1');
    fill('volume', 'a lot');
    const save = async (): Promise<void> => {
      root.querySelector<HTMLButtonElement>('[data-job] button[type=submit]')?.click();
      await settle(fixture);
    };
    await save();
    expect(text('[role=alert]')).toContain('number in m³');
    fill('volume', '12,5');
    await save();
    expect(await sent('POST', '/pumping-jobs/j1/readings')).toMatchObject({
      meter: 'M1',
      litres: 12_500,
      readOn: TODAY,
    });
    await answer(path, { ...PAGE, jobs: [job], readings: [] });
  });

  it('gives no Flemish advice for a site in another region', async () => {
    await render(SitePumping, 'supervisor');
    await answer(path, { ...PAGE, region: 'wallonia', jobs: [job], readings: [] });
    expect(root.querySelector('[data-region]')).not.toBeNull();
    expect(root.querySelector('[data-note]')).toBeNull();
  });

  it('lists a year and lets the office tick the return', async () => {
    await render(PumpingYear, 'admin', {});
    const year = Number(TODAY.slice(0, 4)) - (TODAY.slice(5) < '03-15' ? 1 : 0);
    const listed = {
      enabled: true,
      year,
      today: TODAY,
      jobs: [{ ...job, siteLabel: 'Harbour Lane (demo)', region: 'flanders' }],
      readings: [
        { ...BY, id: 'a', jobId: 'j1', meter: 'M1', readOn: `${year}-02-01`, litres: 0 },
        { ...BY, id: 'b', jobId: 'j1', meter: 'M1', readOn: `${year}-02-08`, litres: 1_500_000 },
      ],
    };
    await answer(`/pumping-years?year=${year}`, listed);
    expect(text('[data-year-job]')).toContain('1,500 m³');
    expect(text('[data-note]')).toContain('Check who files');
    await press('Return checked: Harbour Lane (demo), Basement (demo)');
    expect(await sent('PUT', '/pumping-jobs/j1')).toMatchObject({ returnCheckedYear: year });
    const checked = listed.jobs.map((one) => ({ ...one, returnCheckedYear: year }));
    await answer(`/pumping-years?year=${year}`, { ...listed, jobs: checked });
    expect(text('[data-note]')).toContain('Somebody checked the return');
  });
});

describe('SiteFacilities', () => {
  const path = `/worksites/${SITE}/facilities`;
  const empty = { by: null, from: null, paper: null };
  const items = {
    toilets: empty,
    urinals: empty,
    taps: empty,
    showers: empty,
    canteen: empty,
    firstAid: empty,
    changing: empty,
  };
  const page = {
    siteLabel: 'Harbour Lane (demo)',
    today: TODAY,
    committee: '124',
    planned: [{ date: TODAY, workers: 9 }],
    card: null,
    previous: null,
  };

  it('counts with the people of other companies and saves who provides what', async () => {
    await render(SiteFacilities, 'admin');
    await answer(path, page);
    fill('others', '6');
    fill('toilets-by', 'main-contractor');
    await press('Save');
    expect(await sent('PUT', path)).toMatchObject({
      otherWorkers: 6,
      items: { toilets: { by: 'main-contractor' } },
      version: 0,
    });
    const card = {
      otherWorkers: 6,
      showerWork: 'no',
      items: { ...items, toilets: { ...empty, by: 'main-contractor' } },
      version: 1,
    };
    await answer(path, { ...page, card });
    const cells = [...root.querySelectorAll('[data-step] td')].map(({ textContent }) =>
      textContent.trim(),
    );
    expect(cells.slice(0, 3)).toEqual(['15', '1', '2']);
    expect(text('article')).toContain('Main contractor');
  });

  it('shows a supervisor who provides what, and nothing to fill in', async () => {
    await render(SiteFacilities, 'supervisor');
    const toilets = { by: 'main-contractor', from: '2027-03-01', paper: 'Site binder (demo)' };
    const card = { otherWorkers: 6, showerWork: null, items: { ...items, toilets }, version: 1 };
    await answer(path, { ...page, committee: null, planned: [], card });
    expect(text('[data-provided="toilets"] .row-meta')).toBe(
      'Main contractor · From 1 Mar 2027 · Where the written agreement is kept: Site binder (demo)',
    );
    expect(text('[data-provided="taps"] .row-meta')).toBe('Not agreed yet');
    expect(root.querySelectorAll('form, button, article, [data-not-counted]')).toHaveLength(0);
  });

  it('gives no numbers under another committee, and says so when nobody is planned', async () => {
    await render(SiteFacilities, 'admin');
    await answer(path, { ...page, committee: '149.01' });
    expect(root.querySelector('[data-committee]')).not.toBeNull();
    expect(root.querySelector('[data-step]')).toBeNull();
  });

  it('is not counted without a plan', async () => {
    await render(SiteFacilities, 'admin');
    await answer(path, { ...page, planned: [] });
    expect(root.querySelector('[data-not-counted]')).not.toBeNull();
  });
});

describe('SiteTools (BC72)', () => {
  const tool = {
    id: 't1',
    kind: 'machine',
    name: 'Mini digger (demo)',
    identifier: 'SYNTH-1',
    placedOn: TODAY,
    hireEndsOn: shiftDays(TODAY, 7),
    nextInspectionOn: shiftDays(TODAY, -1),
  };
  const path = `/worksites/${SITE}/tools`;
  const inspections = `/worksites/${SITE}/equipment-inspections`;

  it('lists what is there and marks the days that come up', async () => {
    await render(SiteTools, 'supervisor');
    await answer(path, {
      siteLabel: 'Harbour Lane (demo)',
      today: TODAY,
      tools: [
        tool,
        {
          ...tool,
          id: 't2',
          identifier: null,
          hireEndsOn: shiftDays(TODAY, 8),
          nextInspectionOn: shiftDays(TODAY, 31),
        },
      ],
    });
    await answer(inspections, { enabled: false, inspections: [] });
    expect(root.querySelector('#site-inspections')).toBeNull();
    const rows = [...root.querySelectorAll('li')];
    expect(rows[0]?.textContent).toContain('Mini digger (demo) (SYNTH-1)');
    expect(
      rows.map((row) => [...row.querySelectorAll('.badge')].map((b) => b.textContent)),
    ).toEqual([['Hire ends soon', 'Inspection day has passed'], []]);
    expect(root.querySelector('a[href="/tools"]')).toBeNull();
  });

  it('says when nothing is recorded, and links the office to its register', async () => {
    await render(SiteTools, 'admin');
    await answer(path, { siteLabel: 'Harbour Lane (demo)', today: TODAY, tools: [] });
    await answer(inspections, { enabled: true, inspections: [] });
    expect(text('.rows')).toBe('The office recorded no tool at this site.');
    expect(root.querySelector('a[href="/tools"]')).not.toBeNull();
  });

  it('shows what the inspection reports say, with a mark for what must not be used', async () => {
    await render(SiteTools, 'supervisor');
    await answer(path, { siteLabel: 'Harbour Lane (demo)', today: TODAY, tools: [] });
    const crane = {
      id: 'i1',
      kind: 'lifting',
      equipment: 'Tower crane 2',
      identifier: 'SYNTH-TC-2',
      inspectedOn: shiftDays(TODAY, -10),
      result: 'out-of-use',
      nextOn: shiftDays(TODAY, 30),
    };
    const hoist = { ...crane, id: 'i2', equipment: 'Hoist', result: 'clear', nextOn: null };
    await answer(inspections, { enabled: true, inspections: [crane, hoist] });
    const rows = [...root.querySelectorAll('[aria-labelledby="site-inspections"] li')];
    expect(rows[0]?.textContent).toContain('Tower crane 2 (SYNTH-TC-2)');
    expect(
      rows.map((row) => [...row.querySelectorAll('.badge-warning')].map((b) => b.textContent)),
    ).toEqual([['Not to be used', 'Inspection soon'], []]);
  });
});

describe('SiteEnergy (BC62)', () => {
  const path = `/worksites/${SITE}/energy-evidence`;
  const none = { product: null, thicknessMm: null, deliveries: 0, materials: 0, photos: 0 };

  it('marks the parts with nothing that shows what was used', async () => {
    await render(SiteEnergy, 'supervisor');
    await answer(path, {
      siteLabel: 'Harbour Lane (demo)',
      parts: [
        {
          ...none,
          part: 'insulation',
          product: 'Example board',
          thicknessMm: 100,
          deliveries: 1,
          photos: 2,
        },
        { ...none, part: 'glazing' },
      ],
    });
    const rows = [...root.querySelectorAll('li')].map((row) => row.textContent);
    expect(rows[0]).toContain('Example board · Thickness (mm): 100');
    expect(rows[0]).toContain('Deliveries: 1 · Work photos: 2');
    expect(rows[0]).not.toContain('Nothing linked yet');
    expect(rows[1]).toContain('Product not recorded');
    expect(rows[1]).toContain('Nothing linked yet');
  });

  it('says when the project keeps no list', async () => {
    await render(SiteEnergy, 'supervisor');
    await answer(path, { siteLabel: 'Harbour Lane (demo)', parts: null });
    expect(text('.rows')).toBe('The office keeps no such list for this site’s project.');
  });
});

describe('SiteLogLinks', () => {
  const inputs = { siteId: SITE, country: 'BE', region: 'flanders' };
  const links = (): (string | null)[] =>
    [...root.querySelectorAll('a')].map((link) => link.getAttribute('href'));

  it('shows the logs that are on, and the signs only with a street permit', async () => {
    await render(SiteLogLinks, 'admin', inputs);
    await answer('/company-choices', { pollutionLog: true, signRounds: true, pumpingLog: true });
    await answer(`/site-permits?worksiteId=${SITE}`, { permits: [] });
    expect(links()).toEqual([
      `/sites/${SITE}/tools`,
      `/sites/${SITE}/facilities`,
      `/sites/${SITE}/pollution`,
      `/sites/${SITE}/pumping`,
    ]);
  });

  it('lets a supervisor report from the site once chosen, an accident only with the log', async () => {
    const report = `/sites/${SITE}/report`;
    await render(SiteLogLinks, 'supervisor', inputs);
    await answer('/company-choices', { siteAccidentEntry: true });
    expect(links()).not.toContain(report);
    TestBed.resetTestingModule();
    await render(SiteLogLinks, 'supervisor', inputs);
    await answer('/company-choices', { siteAccidentEntry: true, accidentLog: true });
    expect(links()).toContain(report);
    TestBed.resetTestingModule();
    await render(SiteLogLinks, 'admin', inputs);
    await answer('/company-choices', { siteDamageEntry: true });
    expect(links()).not.toContain(report);
  });

  it('lets a supervisor record hours with a supplement once the company chose it and records them', async () => {
    const hours = `/sites/${SITE}/supplement-hours`;
    for (const [role, choices, shown] of [
      ['supervisor', { siteSupplementEntry: true }, false],
      ['supervisor', { siteSupplementEntry: true, payShiftHours: true }, true],
      ['supervisor', { paySpecialWork: true }, false],
      ['admin', { siteSupplementEntry: true, paySpecialWork: true }, false],
    ] as const) {
      TestBed.resetTestingModule();
      await render(SiteLogLinks, role, inputs);
      await answer('/company-choices', choices);
      expect(links().includes(hours)).toBe(shown);
    }
  });

  it('lets a supervisor record daily travel once the company chose it', async () => {
    const travel = `/sites/${SITE}/travel-days`;
    for (const [role, choices, shown] of [
      ['supervisor', {}, false],
      ['supervisor', { siteTravelEntry: true }, true],
      ['admin', { siteTravelEntry: true }, false],
    ] as const) {
      TestBed.resetTestingModule();
      await render(SiteLogLinks, role, inputs);
      await answer('/company-choices', choices);
      expect(links().includes(travel)).toBe(shown);
    }
  });

  it('links the energy evidence only when the project keeps that list', async () => {
    await render(SiteLogLinks, 'supervisor', inputs);
    await answer('/company-choices', { energyEvidence: true });
    expect(links()).not.toContain(`/sites/${SITE}/energy`);
    await answer(`/worksites/${SITE}/energy-evidence`, { siteLabel: 'x', parts: [] });
    expect(links()).toContain(`/sites/${SITE}/energy`);
  });

  it('shows a supervisor the tools and facilities while every choice is off, and only tools abroad', async () => {
    await render(SiteLogLinks, 'supervisor', inputs);
    await answer('/company-choices', {});
    expect(links()).toEqual([`/sites/${SITE}/tools`, `/sites/${SITE}/facilities`]);
    fixture.componentRef.setInput('country', 'NL');
    await settle(fixture);
    expect(links()).toEqual([`/sites/${SITE}/tools`]);
  });
});
