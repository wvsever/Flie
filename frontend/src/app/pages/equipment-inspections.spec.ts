import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { localToday, shiftDays } from '../shared/today';
import { EquipmentInspections } from './equipment-inspections';
import type { EquipmentInspection } from './inspection-rules';

const URL = '/api/v1/equipment-inspections';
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

async function render(enabled: boolean, inspections: readonly EquipmentInspection[] = []) {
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
  http.expectOne(URL).flush({ enabled, inspections });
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
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Inspection recorded.');
  });
});
