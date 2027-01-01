import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { settle } from '../testing/settle';
import { localToday, shiftDays } from '../shared/today';
import { ApplianceDetail } from './appliance-detail';
import { Maintenance } from './maintenance';
import { addMonths, type Appliance, type ApplianceVisit } from './maintenance-rules';

const URL = '/api/v1/maintained-appliances';
const TODAY = localToday('Europe/Brussels');
const visit = (over: Partial<ApplianceVisit>): ApplianceVisit => ({
  id: 'v1',
  applianceId: 'a1',
  doneOn: shiftDays(TODAY, -10),
  kind: 'full-service',
  workerId: null,
  workerName: null,
  workerNumber: null,
  companyNumber: null,
  reference: null,
  refrigerant: null,
  quantityGrams: null,
  reason: null,
  gasOrigin: null,
  gasSource: null,
  findings: null,
  parts: null,
  reportedOn: null,
  recordedAt: `${TODAY}T08:00:00Z`,
  ...over,
});
const appliance = (over: Partial<Appliance> = {}): Appliance => ({
  id: 'a1',
  worksiteId: 's1',
  kind: 'boiler',
  label: 'Gas boiler',
  identifier: null,
  buildYear: null,
  fuel: 'gas',
  powerWatts: 24_000,
  refrigerant: null,
  gasGroup: null,
  chargeGrams: null,
  co2eKg: null,
  sealed: null,
  residential: null,
  leakDetection: null,
  marketProof: null,
  endedOn: null,
  version: 1,
  visits: [],
  ...over,
});
const WORKSITES = {
  worksites: [
    { id: 's1', label: 'Harbour', state: 'active', region: 'flanders' },
    { id: 's2', label: 'Canal', state: 'active', region: 'brussels' },
  ],
};

beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
});
async function list(enabled: boolean, appliances: readonly Appliance[] = []) {
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(Maintenance);
  fixture.detectChanges();
  http.expectOne('/api/v1/worksites').flush(WORKSITES);
  await settle(fixture);
  http.expectOne(URL).flush({ enabled, appliances });
  await settle(fixture);
  return { http, fixture, root: fixture.nativeElement as HTMLElement };
}
const FILES = '/api/v1/appliance-visit-files';
async function detail(one: Appliance, files: readonly unknown[] = [], ready = true) {
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(ApplianceDetail);
  fixture.componentRef.setInput('id', 'a1');
  fixture.detectChanges();
  http.expectOne('/api/v1/worksites').flush(WORKSITES);
  http.expectOne('/api/v1/workers').flush({ workers: [] });
  await settle(fixture);
  http.expectOne(URL).flush({ enabled: true, appliances: [one] });
  http.expectOne(FILES).flush({ files, ready });
  await settle(fixture);
  return { http, fixture, root: fixture.nativeElement as HTMLElement };
}
function type(root: HTMLElement, id: string, value: string, event = 'input'): void {
  const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(id);
  if (field === null) throw new Error(id);
  field.value = value;
  field.dispatchEvent(new Event(event));
}

describe('Maintenance', () => {
  it('says that the register is off, with where to switch it on', async () => {
    const { root } = await list(false);
    expect(root.querySelector('form')).toBeNull();
    expect(root.querySelector('a')?.getAttribute('href')).toBe('/settings/choices');
  });

  it('lists what is to do, and an unknown day as unknown', async () => {
    const { root } = await list(true, [
      appliance({ visits: [visit({ doneOn: shiftDays(TODAY, -40) })] }),
      appliance({ id: 'a2', worksiteId: 's2', label: 'Elsewhere' }),
    ]);
    const rows = [...root.querySelectorAll('[aria-labelledby="maintenance-todo"] li')].map(
      (row) => row.textContent,
    );
    expect(rows).toHaveLength(3);
    expect(rows[0]).toContain('Report the visit');
    expect(rows[0]).toContain('Day passed');
    expect(rows[1]).toContain('Full service');
    expect(rows[2]).toContain('Next day not known');
  });

  it('sends typed amounts whole, unknown facts as null, and the same id again', async () => {
    const { http, fixture, root } = await list(true);
    type(root, '#appliance-label', ' Boiler ');
    type(root, '#appliance-site', 's1', 'change');
    type(root, '#appliance-power', 'much');
    fixture.detectChanges();
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    http.expectNone({ method: 'POST', url: URL });
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Type a number');
    type(root, '#appliance-power', '24,5');
    const send = () => {
      root.querySelector('form')?.dispatchEvent(new Event('submit'));
      return http.expectOne({ method: 'POST', url: URL });
    };
    const first = send();
    expect(first.request.body).toMatchObject({
      label: 'Boiler',
      powerWatts: 24_500,
      fuel: null,
      gasGroup: null,
    });
    first.flush(null, { status: 500, statusText: 'x' });
    await settle(fixture);
    expect(send().request.body).toEqual(first.request.body);
  });
});

describe('ApplianceDetail', () => {
  it('writes to the customer when the next visit falls, with a day to propose', async () => {
    const soon = addMonths(shiftDays(TODAY, -10), 24);
    const letter = async (one: Appliance) => {
      const { http, fixture, root } = await detail(one);
      const part = root.querySelector<HTMLDetailsElement>('flie-appliance-letter details');
      if (part === null) return { http, fixture, root, text: () => null };
      part.open = true;
      part.dispatchEvent(new Event('toggle'));
      fixture.detectChanges();
      http
        .expectOne('/api/v1/letter-mails?kind=service-due&subjectId=a1')
        .flush({ enabled: false, from: null, suggested: null, mails: [] });
      await settle(fixture);
      return { http, fixture, root, text: () => part.querySelector('article')?.textContent };
    };
    const day = (date: string) => TestBed.inject(I18n).formatLocalDate(date);
    const due = await letter(appliance({ identifier: 'SN-1', visits: [visit({})] }));
    expect(due.text()).toContain('Gas boiler (SN-1)');
    expect(due.text()).toContain(`The next full service is due by ${day(soon)}`);
    expect(due.text()).toContain('which day suits you');
    type(due.root, '#service-due-day', shiftDays(TODAY, 7));
    due.fixture.detectChanges();
    expect(due.text()).toContain(`We propose to come on ${day(shiftDays(TODAY, 7))}`);
    due.fixture.destroy();
    const late = await letter(appliance({ visits: [visit({ doneOn: shiftDays(TODAY, -900) })] }));
    expect(late.text()).toContain('The full service was due by');
    late.fixture.destroy();
    // Without a rule for the region Flie names no day.
    const unknown = await letter(appliance({ worksiteId: 's3', visits: [visit({})] }));
    expect(unknown.text()).toContain('agree a day for the next visit');
    expect(unknown.text()).not.toContain('due by');
    unknown.fixture.destroy();
    expect((await letter(appliance({ endedOn: TODAY }))).text()).toBeNull();
  });

  it('says when a boiler is due, and what to report until it is noted', async () => {
    const done = shiftDays(TODAY, -10);
    const { http, fixture, root } = await detail(appliance({ visits: [visit({})] }));
    const text = root.querySelector('[aria-labelledby="appliance-next"]')?.textContent ?? '';
    expect(text).toContain('every 24 months');
    expect(root.querySelector<HTMLInputElement>('#appliance-plan')?.value).toBe(
      addMonths(done, 24),
    );
    const report = [...root.querySelectorAll('button')].find((button) =>
      button.textContent.includes('Reported today'),
    );
    report?.click();
    const sent = http.expectOne('/api/v1/appliance-visits/v1/report');
    expect(sent.request.body).toEqual({ reportedOn: TODAY });
    sent.flush({});
    await settle(fixture);
    http.expectOne(URL).flush({
      enabled: true,
      appliances: [appliance({ visits: [visit({ reportedOn: TODAY })] })],
    });
    http.expectOne(FILES).flush({ files: [], ready: true });
    await settle(fixture);
    expect(root.textContent).toContain('Noted as reported');
    expect(root.textContent).not.toContain('Reported today');
  });

  it('names the Brussels rule for a boiler in words, without a date', async () => {
    const { root } = await detail(appliance({ worksiteId: 's2', visits: [visit({})] }));
    expect(root.textContent).toContain('decree of 21 June 2018, art. 2.2.1');
    expect(root.textContent).not.toContain('Flie does not hold a rule');
    expect(root.textContent).not.toContain('Flemish decree');
    expect(root.textContent).not.toContain('energy agency by');
  });

  it('names the Brussels decrees for a heat pump, not only a guide', async () => {
    const { root } = await detail(
      appliance({ worksiteId: 's2', kind: 'heat-pump', fuel: null, visits: [] }),
    );
    expect(root.textContent).toContain('decree of 29 November 2018');
    expect(root.textContent).toContain('from 3 kg of a refrigerant in safety group A2L');
    expect(root.textContent).toContain('acceptance check within a month');
    expect(root.textContent).not.toContain('That guide explains the rules');
  });

  it('offers each certificate to download or remove, by visit', async () => {
    const stored = {
      id: 'f1',
      visitId: 'v1',
      contentType: 'application/pdf',
      sizeBytes: 2048,
      addedAt: `${TODAY}T10:00:00.000Z`,
    };
    const { http, fixture, root } = await detail(appliance({ visits: [visit({})] }), [
      stored,
      { ...stored, id: 'f2', visitId: 'v2' },
    ]);
    const links = [...root.querySelectorAll<HTMLAnchorElement>('[data-paper-file] a')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/api/v1/appliance-visits/v1/files/f1',
    ]);
    expect(root.textContent).toContain('Add the certificate itself');
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    root.querySelector<HTMLButtonElement>('[data-paper-file] button')?.click();
    await settle(fixture);
    http
      .expectOne({ method: 'DELETE', url: '/api/v1/appliance-visits/v1/files/f1' })
      .flush({ removed: true });
    await settle(fixture);
    http.expectOne(URL).flush({ enabled: true, appliances: [appliance({ visits: [visit({})] })] });
    http.expectOne(FILES).flush({ files: [], ready: false });
    await settle(fixture);
    expect(root.querySelector('[data-paper-file]')).toBeNull();
    // Without the installation's key nothing can be added, and the page says why.
    expect(root.querySelector('input[type="file"]')).toBeNull();
    expect(root.textContent).toContain('must first set the key');
    confirm.mockRestore();
  });

  it('makes a work order in one tap', async () => {
    const { http, fixture, root } = await detail(appliance());
    root
      .querySelector('[aria-labelledby="appliance-next"] form')
      ?.dispatchEvent(new Event('submit'));
    const sent = http.expectOne('/api/v1/worksites/s1/work-orders');
    expect(sent.request.body).toMatchObject({
      title: 'Full service: Gas boiler',
      plannedOn: TODAY,
    });
    sent.flush({});
    await settle(fixture);
    // The order names the appliance, so its technician can open it (ADR 0176).
    const { id } = sent.request.body as { id: string };
    http
      .expectOne({ method: 'PUT', url: `${URL}/${appliance().id}/work-orders/${id}` })
      .flush({ linked: true });
    await settle(fixture);
    http.expectOne(URL).flush({ enabled: true, appliances: [appliance()] });
    await settle(fixture);
    expect(root.querySelector('[role="status"] a')?.getAttribute('href')).toBe('/sites/s1');
  });

  it('asks for the proof of a heat pump placed after its end date, and shows it once noted', async () => {
    const pump = appliance({
      kind: 'heat-pump',
      fuel: null,
      powerWatts: null,
      gasGroup: 'hfc',
      visits: [visit({ kind: 'installed', doneOn: '2027-01-15' })],
    });
    const open = await detail(pump);
    expect(open.root.textContent).toContain('No proof is noted yet');
    expect(open.root.querySelector<HTMLInputElement>('#appliance-market-proof')?.value).toBe('');
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const noted = await detail({ ...pump, marketProof: 'Letter SYNTH-9' });
    expect(noted.root.textContent).toContain('end date: Letter SYNTH-9.');
    expect(noted.root.textContent).not.toContain('No proof is noted yet');
  });

  it('works out the leak loss of the year, and counts a Brussels boiler', async () => {
    const topUps = ['2026-02-01', '2026-06-01'].map((doneOn) =>
      visit({ id: doneOn, kind: 'refrigerant-added', doneOn, quantityGrams: 150 }),
    );
    const unit = appliance({
      kind: 'air-conditioner',
      fuel: null,
      powerWatts: null,
      gasGroup: 'hfc',
      co2eKg: 6_000,
      chargeGrams: 4_000,
      sealed: false,
      visits: topUps,
    });
    const { root } = await detail(unit);
    expect(root.textContent).toContain('leak loss in 2026: 7.5%');
    expect(root.textContent).toContain('Above 5% in 2026');
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const boiler = await detail(
      appliance({ worksiteId: 's2', visits: [visit({ doneOn: '2026-03-10' })] }),
    );
    expect(boiler.root.textContent).toContain('A periodic check every 24 months');
    expect(boiler.root.textContent).toContain('Send the certificate of this visit to Brussels');
  });

  it('prints the owner’s copy with what is missing marked', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    const topUp = visit({ kind: 'refrigerant-added', refrigerant: 'R-32', quantityGrams: 300 });
    const { fixture, root } = await detail(
      appliance({ kind: 'air-conditioner', fuel: null, powerWatts: null, visits: [topUp] }),
    );
    expect(root.textContent).toContain('cannot be said');
    [...root.querySelectorAll('button')]
      .find((button) => button.textContent.includes('Print the owner'))
      ?.click();
    await settle(fixture);
    await vi.waitFor(() => {
      expect(print).toHaveBeenCalledOnce();
    });
    expect(document.body.classList.contains('printing-appliance')).toBe(true);
    window.dispatchEvent(new Event('afterprint'));
    expect(document.body.classList.contains('printing-appliance')).toBe(false);
    const copy = root.querySelector('.appliance-copy')?.textContent ?? '';
    expect(copy).toContain('0.3 kg');
    // The charge is not recorded, so the leak loss is left to fill in as well.
    expect(copy).toContain('Relative leak loss');
    expect(copy.match(/fill in by hand/g)).toHaveLength(5);
    print.mockRestore();
  });
});
