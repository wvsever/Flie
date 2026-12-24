import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import type { Type } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import InstalledDevicesPage from './installed-devices';
import InstallerNoticesPage from './installer-notices';
import { InstallerNoticesReminder } from './installer-notices-reminder';
import {
  customerDuty,
  csvDevices,
  deviceGaps,
  deviceProblems,
  FLUVIUS_COLUMNS,
  fluviusCsv,
  isDue,
  kilo,
  NO_DEVICE,
  noticeGroups,
  noticeList,
  noticePeriod,
  readKilo,
  type InstalledDevice,
  type NoticeDevice,
  type OrderDevicesPage,
} from './installer-notices-rules';

// BC56, ADR 0122: synthetic customers and connections throughout.
const EAN = '541448820060591126';
const device = (over: Partial<NoticeDevice> = {}): NoticeDevice => ({
  ...NO_DEVICE,
  id: 'd1',
  workOrderId: 'w1',
  placement: 'new',
  ean: EAN,
  installedOn: '2026-11-12',
  inServiceOn: '2026-11-13',
  inverterVa: 4600,
  panelsWp: 5250,
  customerName: 'Janssens (synthetic)',
  customerEmail: 'customer@example.invalid',
  changedAfterSent: false,
  version: 1,
  updatedByName: 'Alex Admin',
  updatedAt: '2026-11-13T08:00:00.000Z',
  title: 'Solar panels',
  worksiteId: 's1',
  worksiteLabel: 'Mill Lane (synthetic)',
  address: 'Mill Lane 4, 9000 Gent',
  region: 'flanders',
  country: 'BE',
  ...over,
});

describe('installer notice rules', () => {
  it('reads amounts with a comma or point, and writes them with a comma', () => {
    expect(readKilo('4,6')).toBe(4600);
    expect(readKilo('9.75')).toBe(9750);
    expect(readKilo('10')).toBe(10_000);
    for (const bad of ['', '0', '4,6 kVA', '-1', '1,2345']) expect(readKilo(bad)).toBeNull();
    expect([4600, 9750, 10_000, 5, null].map(kilo)).toEqual(['4,6', '9,75', '10', '0,005', '']);
  });

  it('puts each device on the list its region has, or on none', () => {
    const flanders = { region: 'flanders', country: 'BE' } as const;
    expect(noticeList('solar', flanders)).toBe('fluvius');
    expect(noticeList('battery', flanders)).toBe('fluvius');
    expect(noticeList('oil-boiler', flanders)).toBe('veka');
    expect(noticeList('heat-pump', flanders)).toBeNull();
    expect(noticeList('charging-point', flanders)).toBeNull();
    for (const kind of ['solar', 'battery', 'heat-pump', 'charging-point'] as const) {
      expect(noticeList(kind, { region: 'brussels', country: 'BE' })).toBe('sibelga');
      expect(noticeList(kind, { region: 'wallonia', country: 'BE' })).toBe('wallonia');
    }
    expect(noticeList('oil-boiler', { region: 'brussels', country: 'BE' })).toBeNull();
    expect(noticeList('oil-boiler', { region: 'wallonia', country: 'BE' })).toBeNull();
    expect(noticeList('solar', { region: null, country: 'BE' })).toBeNull();
    expect(noticeList('solar', { region: 'flanders', country: 'NL' })).toBeNull();
  });

  it('cuts months and quarters at their edges', () => {
    expect(noticePeriod('fluvius', '2026-11-30')).toBe('2026-11');
    expect(noticePeriod('fluvius', '2026-12-01')).toBe('2026-12');
    expect(noticePeriod('veka', '2026-09-30')).toBe('2026-Q3');
    expect(noticePeriod('veka', '2026-10-01')).toBe('2026-Q4');
    const groups = noticeGroups(
      [
        device({ id: 'a', installedOn: '2026-11-30' }),
        device({ id: 'b', installedOn: '2026-12-01' }),
        device({ id: 'c', device: 'oil-boiler', installedOn: '2026-09-30' }),
        device({ id: 'd', installedOn: null }),
        device({ id: 'e', region: 'wallonia' }),
        device({ id: 'f', region: 'brussels', device: 'heat-pump', installedOn: '2026-12-01' }),
        device({ id: 'g', region: 'wallonia', device: 'oil-boiler' }),
      ],
      '2026-12-01',
    );
    expect(groups.map(({ key, ended, open }) => [key, ended, open])).toEqual([
      ['fluvius-none', false, 1],
      ['fluvius-2026-12', false, 1],
      ['sibelga-2026-12', false, 1],
      ['fluvius-2026-11', true, 1],
      ['wallonia-2026-11', true, 1],
      ['veka-2026-Q3', true, 1],
    ]);
    // A Brussels job is told by itself; the Walloon customer declares, so the office is not reminded.
    expect(groups.filter(isDue).map(({ key }) => key)).toEqual([
      'sibelga-2026-12',
      'fluvius-2026-11',
      'veka-2026-Q3',
    ]);
  });

  it('names what is missing, with a 17-digit EAN code apart from none', () => {
    expect(deviceGaps(device())).toEqual([]);
    expect(deviceGaps(device({ ean: null }))).toEqual(['installed.gap.ean']);
    expect(deviceGaps(device({ ean: EAN.slice(1) }))).toEqual(['installed.gap.eanLength']);
    // An e-mail address or a phone number is enough, and a VAT number replaces the name.
    expect(deviceGaps(device({ customerEmail: null, customerPhone: '0470 00 00 00' }))).toEqual([]);
    expect(deviceGaps(device({ customerEmail: null }))).toEqual(['installed.gap.contact']);
    expect(deviceGaps(device({ customerName: null, customerVat: '0123456749' }))).toEqual([]);
    expect(deviceGaps(device({ device: 'battery', panelsWp: null }))).toEqual([
      'installed.gap.capacity',
    ]);
    expect(deviceGaps(device({ ...NO_DEVICE, device: 'oil-boiler', installedOn: null }))).toEqual([
      'installed.gap.installedOn',
    ]);
    expect(deviceGaps(device({ region: 'brussels', ean: null, placement: null }))).toEqual([
      'installed.gap.ean',
    ]);
    const heatPump = { device: 'heat-pump', inverterVa: null, panelsWp: null } as const;
    expect(deviceGaps(device({ ...heatPump, region: 'wallonia' }))).toEqual([
      'installed.gap.power',
    ]);
    expect(deviceGaps(device({ ...heatPump, region: 'brussels', powerW: 8000 }))).toEqual([]);
    // Brussels asks its notice before the placing, so no day is missing there.
    const undated = { installedOn: null, inServiceOn: null } as const;
    expect(deviceGaps(device({ ...undated, region: 'brussels' }))).toEqual([]);
    expect(
      noticeGroups([device({ ...undated, region: 'brussels' })], '2026-12-01').map(isDue),
    ).toEqual([true]);
    expect(noticeGroups([device(undated)], '2026-12-01').map(isDue)).toEqual([false]);
    expect(deviceGaps(device({ region: null, ean: null }))).toEqual([]);
  });

  it('writes solar panels only, with EAN as text and the national number empty', () => {
    const list = [
      device({ customerName: '=1+1', customerPhone: '+32 470 00 00 00' }),
      device({ id: 'd2', device: 'battery' }),
      device({ id: 'd3', route: 'in-customer-name' }),
      device({ id: 'd4', sentOn: '2026-12-01' }),
      device({ id: 'd5', sentOn: '2026-12-01', changedAfterSent: true }),
    ];
    expect(csvDevices(list).map(({ id }) => id)).toEqual(['d1', 'd5']);
    const [head, first, ...rest] = fluviusCsv(list).trimEnd().split('\r\n');
    expect(FLUVIUS_COLUMNS).toHaveLength(14);
    expect(must(head).split(';')).toHaveLength(14);
    expect(rest).toHaveLength(1);
    expect(must(first).split(';')).toEqual([
      `"${EAN}"`,
      '"PV-zonnepanelen"',
      '""',
      '""',
      `"'=1+1"`,
      '""',
      '"customer@example.invalid"',
      '"0032 470 00 00 00"',
      '"13/11/2026"',
      '""',
      '""',
      '""',
      '"4,6"',
      '"5,25"',
    ]);
  });

  it('says what the customer still declares, per region, and where nothing is known', () => {
    const duty = (
      kind: InstalledDevice['device'],
      region: NoticeDevice['region'],
      route: InstalledDevice['route'] = null,
    ) => customerDuty({ device: kind, route }, { region, country: 'BE' });
    expect(duty('solar', 'flanders')).toBe('flanders-power');
    expect(duty('solar', 'flanders', 'own-list')).toBe('flanders-power');
    expect(duty('battery', 'flanders', 'in-customer-name')).toBe('flanders-done');
    expect(duty('charging-point', 'flanders')).toBe('flanders-charger');
    expect(duty('heat-pump', 'brussels')).toBe('brussels-other');
    expect(duty('charging-point', 'brussels')).toBe('brussels-power');
    expect(duty('battery', 'brussels')).toBe('brussels-power');
    expect(duty('solar', 'wallonia', 'in-customer-name')).toBe('wallonia-power');
    expect(duty('charging-point', 'wallonia')).toBe('wallonia-charger');
    expect(duty('oil-boiler', 'wallonia')).toBe('boiler-limits');
    expect(duty('solar', null)).toBe('no-region');
    expect(customerDuty(device(), { region: null, country: 'FR' })).toBe('abroad');
  });

  it('finds what the server would refuse', () => {
    expect(deviceProblems(device({ ean: '5414 4882 0060 5911' }))).toEqual([]);
    expect(
      deviceProblems(
        device({ ean: 'EAN 5', customerVat: '0123', inspectorVat: '1', customerEmail: 'x' }),
      ),
    ).toEqual(['ean', 'inspectorVat', 'customerVat', 'customerEmail']);
    expect(deviceProblems(device({ customerVat: 'BE 0123.456.749' }))).toEqual([]);
  });
});

describe('installer notice pages', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<unknown>;
  const root = () => fixture.nativeElement as HTMLElement;
  const ORDER = '/api/v1/work-orders/w1/installed-devices';
  const LIST = '/api/v1/installer-notices';
  const button = (label: string) =>
    must([...root().querySelectorAll('button')].find((each) => each.textContent.includes(label)));
  const type = (selector: string, value: string) => {
    const field = must(root().querySelector<HTMLInputElement>(selector));
    field.value = value;
    field.dispatchEvent(new Event('input'));
  };

  async function open<T>(component: Type<T>): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    await TestBed.inject(I18n).loadPages();
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(component);
    if (component === (InstalledDevicesPage as Type<unknown>))
      fixture.componentRef.setInput('id', 'w1');
    fixture.detectChanges();
  }
  const page = (over: Partial<OrderDevicesPage> = {}): OrderDevicesPage => {
    const { title, worksiteId, worksiteLabel, address, region, country } = device();
    return {
      enabled: true,
      workOrder: {
        id: 'w1',
        plannedOn: '2026-11-12',
        state: 'completed',
        title,
        worksiteId,
        worksiteLabel,
        address,
        region,
        country,
      },
      devices: [],
      ...over,
    };
  };
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('asks only what fits the device, and sends amounts as whole units', async () => {
    await open(InstalledDevicesPage);
    http.expectOne(ORDER).flush(page());
    await settle(fixture);
    expect(root().querySelector('#installed-powerW')).toBeNull();
    expect(root().querySelector<HTMLInputElement>('#installed-installedOn')?.value).toBe(
      '2026-11-12',
    );
    type('#installed-ean', '5414 4882 0060 5911 26');
    type('#installed-inverterVa', '4,6');
    type('#installed-panelsWp', 'about 5');
    await settle(fixture);
    expect(button('Save').disabled).toBe(true);
    type('#installed-panelsWp', '5,25');
    await settle(fixture);
    must(root().querySelector('form')).dispatchEvent(new Event('submit'));
    const sent = http.expectOne({ method: 'POST', url: ORDER });
    expect(sent.request.body).toMatchObject({
      device: 'solar',
      ean: '5414 4882 0060 5911 26',
      inverterVa: 4600,
      panelsWp: 5250,
      capacityWh: null,
    });
    expect(sent.request.body).not.toHaveProperty('nationalNumber');
    sent.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne(ORDER).flush(page({ devices: [device({ ean: EAN.slice(1) })] }));
    await settle(fixture);
    expect(root().querySelector('[data-installed-device]')?.textContent).toContain(
      'EAN code does not have 18 digits',
    );
    // The next device on the order starts with the same connection and customer.
    expect(root().querySelector<HTMLInputElement>('#installed-customerName')?.value).toBe(
      'Janssens (synthetic)',
    );
    expect(root().querySelector('[data-installed-sheet]')?.textContent).toContain(
      'does not replace your own declaration',
    );
  });

  it('asks an oil boiler for no customer and no connection', async () => {
    await open(InstalledDevicesPage);
    http.expectOne(ORDER).flush(page({ devices: [device()] }));
    await settle(fixture);
    const select = must(root().querySelector<HTMLSelectElement>('#installed-device'));
    select.value = 'oil-boiler';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(root().querySelector('#installed-ean')).toBeNull();
    must(root().querySelector('form')).dispatchEvent(new Event('submit'));
    const sent = http.expectOne({ method: 'POST', url: ORDER });
    expect(sent.request.body).toMatchObject({
      device: 'oil-boiler',
      ean: null,
      customerName: null,
    });
    sent.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne(ORDER).flush(page());
  });

  it('points to the company choices while it is off', async () => {
    await open(InstalledDevicesPage);
    http.expectOne(ORDER).flush(page({ enabled: false }));
    await settle(fixture);
    expect(root().querySelector('form')).toBeNull();
    expect(root().querySelector('a[href="/settings/choices"]')).not.toBeNull();
  });

  it('lists a month with its gaps, and marks the ticked devices as sent', async () => {
    await open(InstallerNoticesPage);
    http.expectOne(LIST).flush({
      enabled: true,
      years: 5,
      devices: [
        device({ ean: null }),
        device({ id: 'd2', device: 'battery', capacityWh: 9600, panelsWp: null, version: 3 }),
      ],
    });
    await settle(fixture);
    const list = must(root().querySelector('[data-notice-list]'));
    expect(list.querySelector('h2')?.textContent).toContain('November 2026');
    expect(list.querySelectorAll('[data-gaps]')).toHaveLength(1);
    expect(list.textContent).toContain('9,6 kWh');
    expect(button('Download the file').textContent).toContain('1');
    must(list.querySelector<HTMLInputElement>('input[type=checkbox]')).click();
    await settle(fixture);
    must(list.querySelector('form')).dispatchEvent(new Event('submit'));
    const sent = http.expectOne({ method: 'POST', url: `${LIST}/sent` });
    expect(sent.request.body).toMatchObject({
      reference: null,
      devices: [{ id: 'd2', version: 3 }],
    });
    sent.flush({ reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http.expectOne(LIST).flush({ enabled: true, years: 5, devices: [] });
    await settle(fixture);
    expect(root().querySelector('[role=alert]')?.textContent).toContain('nothing is marked');
  });

  it('shows Brussels jobs for Sibelga and Walloon customers who declare themselves', async () => {
    await open(InstallerNoticesPage);
    http.expectOne(LIST).flush({
      enabled: true,
      years: 5,
      devices: [
        device({ region: 'brussels', device: 'heat-pump', powerW: 8000 }),
        device({ id: 'd2', region: 'wallonia' }),
      ],
    });
    await settle(fixture);
    const [brussels, wallonia, ...rest] = [...root().querySelectorAll('[data-notice-list]')];
    expect(rest).toEqual([]);
    expect(must(brussels).querySelector('h2')?.textContent).toContain('to tell Sibelga');
    expect(must(brussels).textContent).toContain('8 kW');
    expect(must(brussels).querySelector('a[target="_blank"]')?.getAttribute('href')).toContain(
      'sibelga.be',
    );
    expect(must(wallonia).querySelector('h2')?.textContent).toContain('the customer declares');
    expect(must(wallonia).querySelector('form')?.textContent).toContain('Declared by the customer');
    expect(must(wallonia).querySelector('a[target="_blank"]')).toBeNull();
    expect(root().textContent).not.toContain('Download the file');
  });

  it('reminds of months that are over, and stays away otherwise', async () => {
    await open(InstallerNoticesReminder);
    http.expectOne(LIST).flush({
      enabled: true,
      years: 5,
      devices: [
        device({ installedOn: '2020-11-12' }),
        device({ id: 'd2', installedOn: '2020-10-01', sentOn: '2020-11-02' }),
        device({ id: 'd3', installedOn: '2999-01-01' }),
      ],
    });
    await settle(fixture);
    const lines = [...root().querySelectorAll('li')].map((line) => line.textContent.trim());
    expect(lines).toEqual(['November 2020, for Fluvius: list not marked as sent (1)']);
    expect(root().textContent).not.toMatch(/late/i);
  });
});
