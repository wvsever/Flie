import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import type { Type } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Session } from '../session/session.service';
import { localToday, shiftDays } from '../shared/today';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import EquipmentAbroad from './equipment-abroad';
import { SiteLogLinks } from './site-log-links';
import SitePower from './site-power';
import SiteStreet from './site-street';
import { StreetReminder } from './street-reminder';
import { TachographReminder } from './tachograph-reminder';
import Tachographs from './tachographs';

// BC103, BC112, BC119, BC122 and BC123 (ADRs 0245 to 0249). Every site, person and number is invented.
const TODAY = localToday('Europe/Brussels');
const START = shiftDays(TODAY, 30);
const PAGE = {
  enabled: true,
  siteLabel: 'Harbour Lane (demo)',
  address: 'Voorbeeldstraat 1, 9000 Gent',
  region: 'flanders',
  country: 'BE',
  today: TODAY,
};
const BY = { recordedBy: 'sam', recordedByName: 'Sam (demo)', version: 1 };
const PERMIT = {
  id: 'p1',
  kind: 'scaffold',
  label: null,
  reference: 'REF-1 (demo)',
  validFrom: START,
  validUntil: shiftDays(START, 20),
  plannedOn: null as string | null,
};
const LETTER = {
  id: 'l1',
  ...BY,
  permitId: 'p1',
  startsOn: START,
  endsOn: null,
  work: 'Scaffold (demo)',
  hindrance: 'No parking',
  fullClosure: false,
  streetWorks: false,
  executionPermit: null,
  contactName: 'Kim (demo)',
  contactPhone: '0000 00 00 01',
  workerId: null,
  deliveredOn: null as string | null,
};
const SIGNS = {
  id: 's1',
  ...BY,
  permitId: 'p1',
  startsOn: START,
  startsTime: '07:00',
  hoursBefore: null,
  upOn: null,
  upTime: null,
  removedOn: null,
  photos: [],
};
const STREET = {
  ...PAGE,
  letterOn: true,
  parkingOn: true,
  keptDays: 90,
  permits: [PERMIT],
  letters: [LETTER],
  parking: [SIGNS],
};

let http: HttpTestingController;
let fixture: ComponentFixture<unknown>;
let root: HTMLElement;

async function render(
  page: Type<unknown>,
  role: 'admin' | 'supervisor',
  inputs: Record<string, unknown> = {},
): Promise<void> {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      provideRouter([]),
      { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
    ],
  });
  TestBed.inject(Session).user.set({ id: 'sam', displayName: 'Sam (demo)', role });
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
function fill(selector: string, value: string): void {
  const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(selector);
  if (field === null) throw new Error(`no ${selector}`);
  field.value = value;
  field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input'));
  fixture.detectChanges();
}
async function press(label: string): Promise<void> {
  const button = [...root.querySelectorAll('button')].find((one) =>
    (one.getAttribute('aria-label') ?? one.textContent.trim()).startsWith(label),
  );
  if (button === undefined) throw new Error(`no ${label}`);
  button.click();
  await settle(fixture);
}
async function submit(selector: string): Promise<void> {
  root.querySelector(selector)?.dispatchEvent(new Event('submit', { cancelable: true }));
  await settle(fixture);
}
async function sent(method: string, path: string): Promise<Record<string, unknown>> {
  const request = http.expectOne({ method, url: `/api/v1${path}` });
  request.flush({});
  await settle(fixture);
  return request.request.body as Record<string, unknown>;
}

// jsdom has no layout, so nothing to scroll.
beforeAll(() => {
  Element.prototype.scrollIntoView = () => undefined;
});
afterEach(() => {
  http.verify();
  fixture.destroy();
});

describe('SiteStreet (BC103, BC123)', () => {
  const path = '/worksites/s1/street';
  async function open(role: 'admin' | 'supervisor', page: object): Promise<void> {
    await render(SiteStreet, role, { id: 's1' });
    if (role === 'admin') await answer('/workers', { workers: [] });
    await answer(path, page);
  }

  it('names the last day for the letter and the hour for the signs, and marks a delivery', async () => {
    await open('admin', STREET);
    expect(text('[data-ghent]')).toContain('this site is in Ghent');
    expect(text('[data-rule]')).toContain('at least 5 days before the start');
    expect(text('[data-delivered]')).toBe('Not delivered yet.');
    expect(text('[data-by]')).toMatch(/^Signs up by .*, 07:00$/);
    expect(text('[data-place]')).toMatch(/Place them by .*, 16:00/);
    expect(text('[data-missing]')).toContain('fill in the expected end');
    // The permit starts in 2027 or later: the city puts up new no-parking signs itself.
    expect(text('[data-city]')).toContain('Ghent places the no-parking signs');
    await press('Delivered today');
    expect(await sent('PUT', '/neighbour-letters/l1')).toMatchObject({
      deliveredOn: TODAY,
      fullClosure: false,
      version: 1,
    });
    await answer(path, STREET);
  });

  it('makes the text for the board, with the address of the invoices, and saves nothing', async () => {
    await open('admin', STREET);
    const board = root.querySelector<HTMLDetailsElement>('flie-street-board details');
    if (board === null) throw new Error('no board');
    board.open = true;
    board.dispatchEvent(new Event('toggle'));
    await answer('/invoices', { settings: { sellerAddress: '1 Example Street (demo)' } });
    expect(text('[data-board-rule]')).toContain('Ghent asks the company');
    fill('#field-board-client-l1', 'Client (demo)');
    const paper = text('flie-street-board article');
    expect(paper).toContain('1 Example Street (demo)');
    expect(paper).toContain('Opdrachtgever: Client (demo)');
    expect(paper).toContain('0000 00 00 01');
    expect(paper).not.toContain('Kim');
  });

  it('shows that the start moved, and starts a new letter with it', async () => {
    const planned = shiftDays(START, 7);
    await open('admin', {
      ...STREET,
      permits: [{ ...PERMIT, plannedOn: planned }],
      letters: [{ ...LETTER, deliveredOn: TODAY }],
    });
    expect(text('[data-moved]')).toContain('The neighbours were told');
    await press('New letter with this start');
    await submit('#street-letter-form + form');
    const body = await sent('POST', '/worksites/s1/neighbour-letters');
    expect(body).toMatchObject({ startsOn: planned, deliveredOn: null, work: 'Scaffold (demo)' });
    await answer(path, STREET);
  });

  it('shows a supervisor the signs without the letters, and records when they went up', async () => {
    await open('supervisor', { ...STREET, letterOn: false, letters: [] });
    expect(root.querySelector('#street-letters')).toBeNull();
    expect(root.textContent).not.toContain('Remove every letter');
    await press('They stand now');
    expect(await sent('PUT', '/parking-signs/s1')).toMatchObject({
      upOn: TODAY,
      upTime: expect.stringMatching(/^\d\d:\d\d$/) as string,
      hoursBefore: null,
    });
    await answer(path, { ...STREET, letterOn: false, letters: [] });
  });

  it('says that signs went up late, and asks the hours in another town', async () => {
    const late = { ...SIGNS, upOn: shiftDays(START, -2), upTime: '09:00' };
    await open('supervisor', { ...STREET, letterOn: false, letters: [], parking: [late] });
    expect(text('[data-late]')).toContain('Later than 48 hours before the start');
    fixture.destroy();
    TestBed.resetTestingModule();
    await open('supervisor', {
      ...STREET,
      address: 'Voorbeeldstraat 1, 3000 Leuven',
      letterOn: false,
      letters: [],
    });
    expect(text('[data-by]')).toContain('Fill in how many hours');
    expect(root.querySelector('[data-city]')).toBeNull();
  });

  it('asks nothing on a site without a street permit', async () => {
    await open('supervisor', { ...STREET, permits: [], letters: [], parking: [] });
    expect(root.querySelector('[data-no-permit]')).not.toBeNull();
    expect(root.querySelector('form')).toBeNull();
  });
});

describe('SitePower (BC112)', () => {
  const path = '/worksites/s1/power';
  const card = {
    id: 'c1',
    ...BY,
    supply: 'electricity',
    kind: 'temporary',
    reference: 'Q-1 (demo)',
    askedOn: null,
    promisedOn: shiftDays(TODAY, -18),
    connectedOn: shiftDays(TODAY, -10),
    claimedOn: null,
    checkedOn: null,
    report: null,
    endAskedOn: null,
    endedOn: null,
  };

  it('shows the delay in Flanders, and saves the check', async () => {
    await render(SitePower, 'admin', { id: 's1' });
    await answer(path, { ...PAGE, cards: [card] });
    const notes = [...root.querySelectorAll('[data-note]')].map((one) => one.textContent);
    expect(notes[0]).toContain('8 days late: claim by');
    expect(notes[1]).toContain('base amount for this kind is €50 per day late. It is indexed');
    expect(text('[data-check]')).toBe('No check of the installation recorded.');
    await press('Change: Q-1 (demo)');
    fill('#field-checkedOn', TODAY);
    await submit('form');
    expect(await sent('PUT', '/power-cards/c1')).toMatchObject({
      checkedOn: TODAY,
      reference: 'Q-1 (demo)',
      endedOn: null,
      version: 1,
    });
    await answer(path, { ...PAGE, cards: [{ ...card, checkedOn: TODAY }] });
    expect(text('[data-check]')).toContain('next check by');
  });

  it('offers the claim to administrators, and follows it afterwards', async () => {
    await render(SitePower, 'admin', { id: 's1' });
    await answer(path, { ...PAGE, cards: [card] });
    const letter = root.querySelector('flie-site-power-claim article');
    expect(letter?.getAttribute('lang')).toBe('nl');
    expect(letter?.textContent).toContain('Voorbeeldstraat 1, 9000 Gent');
    fixture.destroy();
    TestBed.resetTestingModule();
    await render(SitePower, 'admin', { id: 's1' });
    const claimed = { ...card, claimedOn: TODAY };
    const old = { ...card, id: 'c2', claimedOn: shiftDays(TODAY, -61) };
    const ended = { ...old, id: 'c3', endedOn: TODAY };
    await answer(path, { ...PAGE, cards: [claimed, old, ended] });
    expect(root.querySelector('flie-site-power-claim')).toBeNull();
    const notes = [...root.querySelectorAll('[data-note]')].map((one) => one.textContent);
    expect(notes).toHaveLength(2);
    expect(notes[0]).toContain('must pay a complete claim');
    expect(notes[1]).toContain('ended on');
    fixture.destroy();
    TestBed.resetTestingModule();
    await render(SitePower, 'supervisor', { id: 's1' });
    await answer(path, { ...PAGE, cards: [card] });
    expect(root.querySelector('flie-site-power-claim')).toBeNull();
  });

  it('keeps a water card without a check or a claim, and drops what was typed for them', async () => {
    await render(SitePower, 'admin', { id: 's1' });
    const water = { ...card, supply: 'water', kind: null, reference: 'W-1 (demo)' };
    await answer(path, { ...PAGE, cards: [water, { ...water, id: 'c2', connectedOn: null }] });
    expect(root.querySelector('[data-note]')).toBeNull();
    expect(root.querySelector('flie-site-power-claim')).toBeNull();
    expect(text('[data-power] h2')).toBe('Water: W-1 (demo)');
    const checks = [...root.querySelectorAll('[data-check]')].map((one) => one.textContent);
    expect(checks[0]).toContain('Connected and not ended yet.');
    expect(checks[1]).toBe('Not connected yet.');
    fill('#field-checkedOn', TODAY);
    fill('#field-connectedOn', TODAY);
    const supply = must(root.querySelector<HTMLSelectElement>('#field-supply'));
    supply.value = 'water';
    supply.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(root.querySelector('#field-checkedOn')).toBeNull();
    expect(root.querySelector('#field-kind')).toBeNull();
    await submit('form');
    expect(await sent('POST', '/worksites/s1/power-cards')).toMatchObject({
      supply: 'water',
      connectedOn: TODAY,
      checkedOn: null,
    });
    await answer(path, { ...PAGE, cards: [water] });
  });

  it('shows no amount in Wallonia, and no form to a supervisor', async () => {
    await render(SitePower, 'supervisor', { id: 's1' });
    await answer(path, { ...PAGE, region: 'wallonia', cards: [card] });
    expect(root.querySelector('[data-note]')).toBeNull();
    expect(text('[data-region]')).toContain('Rules of other regions were not read');
    expect(root.querySelector('form')).toBeNull();
  });
});

describe('Tachographs (BC119)', () => {
  const line = (vehicleId: string, tachograph: object | null) => ({
    vehicleId,
    label: `Lorry ${vehicleId} (demo)`,
    plate: null,
    tachograph,
  });
  const LORRY = { needed: true, downloadedOn: TODAY, inspectedOn: null, version: 3 };
  const INSPECTED = { ...LORRY, inspectedOn: TODAY };

  it('shows the days, and stores an answer and a download', async () => {
    const list = {
      today: TODAY,
      vehicles: [line('a', LORRY), line('b', { ...LORRY, needed: false }), line('c', null)],
    };
    await render(Tachographs, 'admin');
    await answer('/vehicle-tachographs', list);
    await answer('/workers', { workers: [] });
    await answer('/employers', { employers: [] });
    await answer('/driver-cards', { enabled: false, records: [] });
    expect(text('[data-vehicle="a"]')).toContain('again by');
    expect(text('[data-vehicle="a"]')).toContain('No inspection of the tachograph recorded yet.');
    expect(text('[data-vehicle="b"]')).toContain('No tachograph needed');
    expect(root.querySelector('[data-vehicle="b"] [data-day]')).toBeNull();
    await press('Downloaded today: Lorry a (demo)');
    expect(await sent('PUT', '/vehicles/a/tachograph')).toEqual({
      needed: true,
      downloadedOn: TODAY,
      inspectedOn: null,
      version: 3,
    });
    await answer('/vehicle-tachographs', list);
    await press('Change: Lorry c (demo)');
    fill('#field-tacho-needed', 'no');
    await submit('[data-vehicle="c"] form');
    expect(await sent('PUT', '/vehicles/c/tachograph')).toMatchObject({
      needed: false,
      version: 0,
    });
    await answer('/vehicle-tachographs', list);
  });

  it('shows a supervisor the vehicles only', async () => {
    await render(Tachographs, 'supervisor');
    await answer('/vehicle-tachographs', { today: TODAY, vehicles: [line('a', LORRY)] });
    expect(root.querySelector('button')).toBeNull();
    expect(root.querySelector('flie-driver-cards')).toBeNull();
  });

  it('reminds of vehicles, and only an administrator of cards', async () => {
    const list = {
      today: TODAY,
      vehicles: [line('a', { ...INSPECTED, downloadedOn: null }), line('b', INSPECTED)],
    };
    await render(TachographReminder, 'admin');
    await answer('/vehicle-tachographs', list);
    await answer('/driver-cards', {
      records: [{ workerId: 'w', engagementId: 'e', endsOn: null, downloadedOn: null }],
    });
    expect(text('ul')).toContain('Lorry a (demo) (1)');
    expect(text('ul')).toContain('that end soon: 1');
    fixture.destroy();
    TestBed.resetTestingModule();
    await render(TachographReminder, 'supervisor');
    await answer('/vehicle-tachographs', { ...list, vehicles: [] });
    expect(root.querySelector('ul')).toBeNull();
  });
});

describe('StreetReminder', () => {
  it('names a moved start once per permit, and signs to put up', async () => {
    const told = {
      permitId: 'p1',
      worksiteId: 's1',
      siteLabel: 'Quay (demo)',
      address: PAGE.address,
      region: 'flanders',
      plannedOn: shiftDays(START, 7),
      startsOn: START,
      fullClosure: false,
      streetWorks: false,
      executionPermit: null,
      deliveredOn: TODAY,
    };
    await render(StreetReminder, 'admin');
    await answer('/street-reminders', {
      today: TODAY,
      letters: [told, { ...told, startsOn: shiftDays(START, 7), deliveredOn: null }],
      parking: [
        {
          id: 'x',
          worksiteId: 's1',
          siteLabel: 'Quay (demo)',
          address: PAGE.address,
          region: 'flanders',
          startsOn: shiftDays(TODAY, 3),
          startsTime: '07:00',
          hoursBefore: null,
          upOn: null,
          upTime: null,
          validUntil: START,
        },
      ],
      power: [
        {
          id: 'c1',
          worksiteId: 's2',
          siteLabel: 'Yard (demo)',
          region: 'flanders',
          kind: null,
          promisedOn: shiftDays(TODAY, -18),
          connectedOn: shiftDays(TODAY, -10),
          claimedOn: null,
          checkedOn: null,
          endedOn: null,
        },
      ],
    });
    const lines = [...root.querySelectorAll('li')].map(({ textContent }) => textContent.trim());
    expect(lines).toHaveLength(3);
    expect(lines[0]).toContain('Yard (demo): the power was connected 8 days late. Claim');
    expect(lines[1]).toContain('Quay (demo): the neighbours were told');
    expect(lines[2]).toContain('put up the no-parking signs by');
    const links = [...root.querySelectorAll('a')].map((link) => link.getAttribute('href'));
    expect(links).toEqual(['/sites/s2/power', '/sites/s1/street', '/sites/s1/street']);
  });
});

describe('EquipmentAbroad (BC122)', () => {
  const crane = {
    id: 't1',
    version: 1,
    name: 'Mini crane',
    identifier: 'SYNTH-1',
    ownership: 'own',
    worksiteId: 'breda',
    placedOn: shiftDays(TODAY, -5),
    goneOn: null,
  };
  const site = (id: string, country: string) => ({
    id,
    country,
    label: `${id} (demo)`,
    address: `Voorbeeldweg 1, ${id}`,
  });

  it('starts a numbered line from the tool, and keeps it open while a part is still there', async () => {
    await render(EquipmentAbroad, 'admin');
    await answer('/tools', { records: [crane, { ...crane, id: 't2', worksiteId: 'kent' }] });
    await answer('/worksites', { worksites: [site('breda', 'NL'), site('kent', 'GB')] });
    await answer('/equipment-abroad', { enabled: true, records: [] });
    expect(root.querySelectorAll('[data-ask]')).toHaveLength(2);
    expect(text('[data-customs]')).toContain('customs');
    await press('Start a line: Mini crane');
    fill('#abroad-quantity', '2');
    fill('#abroad-valueCents', '45000');
    fill('#abroad-returnedOn', TODAY);
    fill('#abroad-returnedQuantity', '1');
    await submit('flie-register-form form');
    const sentLine = await sent('POST', '/equipment-abroad');
    expect(sentLine).toMatchObject({
      number: 1,
      toolId: 't1',
      worksiteId: 'breda',
      country: 'NL',
      quantity: 2,
      valueCents: 4_500_000,
      returnedQuantity: 1,
      notReturned: null,
    });
    const record = { ...sentLine, version: 1 };
    await answer('/equipment-abroad', { enabled: true, records: [record] });
    expect(text('[data-rest]')).toContain('1 still there.');

    // The second one comes back: a part of its own on the same line.
    await press('It came back: 1. Mini crane');
    expect(text('[data-earlier]')).toContain('1 came back on');
    await submit('flie-register-form form');
    const both = await sent('PUT', `/equipment-abroad/${String(sentLine['id'])}`);
    const parts = { returnedOn: TODAY, returnedQuantity: 2, earlierReturns: `${TODAY}: 1` };
    expect(both).toMatchObject({ ...parts, version: 1 });
    await answer('/equipment-abroad', {
      enabled: true,
      records: [{ ...record, ...parts, version: 2 }],
    });
    expect(root.querySelector('[data-rest]')).toBeNull();
    expect(text('[data-state]').match(/1 came back on/g)).toHaveLength(2);

    // Taking the earlier part out leaves the line open again.
    await press('Change 1. Mini crane');
    root.querySelector<HTMLElement>('[data-earlier] button')?.click();
    await submit('flie-register-form form');
    expect(await sent('PUT', `/equipment-abroad/${String(sentLine['id'])}`)).toMatchObject({
      returnedOn: TODAY,
      returnedQuantity: 1,
      earlierReturns: null,
    });
    await answer('/equipment-abroad', { enabled: true, records: [] });
  });
});

describe('SiteLogLinks', () => {
  it('shows letters to the office and signs to both, with a street permit', async () => {
    const links = (): (string | null)[] =>
      [...root.querySelectorAll('a')].map((link) => link.getAttribute('href'));
    const inputs = { siteId: 's1', country: 'BE', region: 'flanders' };
    for (const [role, choices, shown] of [
      ['admin', { neighbourLetters: true }, true],
      ['supervisor', { neighbourLetters: true }, false],
      ['supervisor', { parkingSigns: true, sitePower: true }, true],
    ] as const) {
      TestBed.resetTestingModule();
      await render(SiteLogLinks, role, inputs);
      await answer('/company-choices', choices);
      await answer('/site-permits?worksiteId=s1', { permits: [PERMIT] });
      expect(links().includes('/sites/s1/street')).toBe(shown);
      expect(links().includes('/sites/s1/power')).toBe('sitePower' in choices);
    }
  });
});
