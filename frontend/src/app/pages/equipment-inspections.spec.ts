import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { localToday, shiftDays } from '../shared/today';
import { EquipmentInspections } from './equipment-inspections';
import type { EquipmentInspection } from './inspection-rules';

const URL = '/api/v1/equipment-inspections';
const FILES = '/api/v1/equipment-inspection-files';
const TODAY = localToday('Europe/Brussels');
const inspection = (over: Partial<EquipmentInspection>): EquipmentInspection => ({
  id: crypto.randomUUID(),
  kind: 'lifting',
  equipment: 'Crane',
  identifier: null,
  worksiteId: 's1',
  inspectedOn: shiftDays(TODAY, -10),
  inspectedBy: 'Example Inspections',
  result: 'clear',
  reference: null,
  nextOn: null,
  ...over,
});

const DIGGER = {
  id: 't1',
  version: 3,
  kind: 'machine',
  name: 'Digger',
  identifier: 'SYNTH-D-1',
  worksiteId: 's1',
  nextInspectionOn: TODAY,
  goneOn: null,
};

async function render(
  enabled: boolean,
  inspections: readonly EquipmentInspection[] = [],
  tools: readonly object[] = [],
  files: readonly object[] = [],
) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(EquipmentInspections);
  fixture.detectChanges();
  http
    .expectOne('/api/v1/worksites')
    .flush({ worksites: [{ id: 's1', label: 'Harbour', state: 'active' }] });
  await settle(fixture);
  http.expectOne('/api/v1/tools').flush({ enabled: true, records: tools });
  await settle(fixture);
  http.expectOne(URL).flush({ enabled, inspections });
  http.expectOne(FILES).flush({ files, ready: true });
  await settle(fixture);
  return { http, fixture, root: fixture.nativeElement as HTMLElement };
}

describe('EquipmentInspections', () => {
  it('says that the register is off, with where to switch it on', async () => {
    const { root } = await render(false);
    expect(root.querySelector('form')).toBeNull();
    expect(root.querySelector('a')?.getAttribute('href')).toBe('/settings/choices');
  });

  it('marks a passed next day on an equipment’s latest inspection only', async () => {
    const passed = shiftDays(TODAY, -1);
    const { root } = await render(true, [
      inspection({ result: 'remarks', nextOn: shiftDays(TODAY, 80) }),
      inspection({ inspectedOn: shiftDays(TODAY, -100), nextOn: passed }),
      inspection({ equipment: 'Lift', inspectedOn: shiftDays(TODAY, -100), nextOn: passed }),
    ]);
    const badges = [...root.querySelectorAll('li')].map((row) =>
      [...row.querySelectorAll('.badge')].map((badge) => badge.textContent.trim()),
    );
    expect(badges).toEqual([['Remarks to deal with'], [], ['Next inspection day passed']]);
    expect(root.querySelector('li')?.textContent).toContain('Harbour');
  });

  it('offers each report to download or remove, by inspection', async () => {
    const crane = inspection({});
    const stored = {
      id: 'f1',
      inspectionId: crane.id,
      contentType: 'application/pdf',
      sizeBytes: 2048,
      addedAt: `${TODAY}T10:00:00.000Z`,
    };
    const { http, fixture, root } = await render(
      true,
      [crane],
      [],
      [stored, { ...stored, id: 'f2', inspectionId: 'other' }],
    );
    const link = `/api/v1/equipment-inspections/${crane.id}/files/f1`;
    const links = [...root.querySelectorAll<HTMLAnchorElement>('[data-paper-file] a')];
    expect(links.map((one) => one.getAttribute('href'))).toEqual([link]);
    expect(root.textContent).toContain('Add the report itself');
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    root.querySelector<HTMLButtonElement>('[data-paper-file] button')?.click();
    await settle(fixture);
    http.expectOne({ method: 'DELETE', url: link }).flush({ removed: true });
    await settle(fixture);
    http.expectOne(URL).flush({ enabled: true, inspections: [crane] });
    http.expectOne(FILES).flush({ files: [], ready: false });
    await settle(fixture);
    expect(root.querySelector('[data-paper-file]')).toBeNull();
    // Without the installation's key nothing can be added, and the page says why.
    expect(root.querySelector('input[type="file"]')).toBeNull();
    expect(root.textContent).toContain('must first set the key');
    confirm.mockRestore();
  });

  it.each([
    ['puts the next day of the report on the tool it was filled in from', false, 200, 'has the'],
    ['says so when the tool could not be changed', false, 409, 'couldn’t be changed'],
    ['leaves the tool alone when there is a later report', true, 200, 'has the'],
  ])('%s', async (_, later, status, said) => {
    const { http, fixture, root } = await render(
      true,
      later
        ? [inspection({ equipment: 'digger', identifier: 'SYNTH-D-1', inspectedOn: TODAY })]
        : [],
      [DIGGER, { ...DIGGER, id: 't2', goneOn: TODAY }],
    );
    const set = (id: string, value: string, event = 'input'): void => {
      const input = root.querySelector<HTMLInputElement>(id);
      if (input === null) throw new Error(id);
      input.value = value;
      input.dispatchEvent(new Event(event));
    };
    expect(root.querySelectorAll('#equipment-tool option')).toHaveLength(2);
    set('#equipment-tool', 't1', 'change');
    set('#equipment-by', 'Example Inspections');
    set('#equipment-day', shiftDays(TODAY, -1));
    set('#equipment-next', shiftDays(TODAY, 90));
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    const sent = http.expectOne({ method: 'POST', url: URL });
    expect(sent.request.body).toMatchObject({
      equipment: 'Digger',
      identifier: 'SYNTH-D-1',
      worksiteId: 's1',
    });
    sent.flush({});
    await settle(fixture);
    if (!later) {
      const put = http.expectOne({ method: 'PUT', url: '/api/v1/tools/t1' });
      expect(put.request.body).toMatchObject({
        version: 3,
        name: 'Digger',
        nextInspectionOn: shiftDays(TODAY, 90),
      });
      put.flush({}, { status, statusText: 'x' });
      await settle(fixture);
    }
    http.expectOne('/api/v1/tools').flush({ enabled: true, records: [DIGGER] });
    await settle(fixture);
    http.expectOne(URL).flush({ enabled: true, inspections: [] });
    http.expectOne(FILES).flush({ files: [], ready: true });
    await settle(fixture);
    expect(root.querySelector('.notice')?.textContent).toContain(said);
    http.verify();
  });

  it('keeps the same id when a failed line is sent again', async () => {
    const { http, fixture, root } = await render(true);
    const type = (id: string, value: string): void => {
      const input = root.querySelector<HTMLInputElement>(id);
      if (input === null) throw new Error(id);
      input.value = value;
      input.dispatchEvent(new Event('input'));
    };
    type('#equipment-name', ' Crane ');
    type('#equipment-by', 'Example Inspections');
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
    expect(second.request.body).toMatchObject({ equipment: 'Crane', worksiteId: null });
    second.flush({});
    await settle(fixture);
    http.expectOne(URL).flush({ enabled: true, inspections: [] });
    http.expectOne(FILES).flush({ files: [], ready: true });
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Inspection recorded.');
  });
});
