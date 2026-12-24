import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import type { EnergyEvidence } from './energy-rules';
import { ProjectEnergy } from './project-energy';

const URL = '/api/v1/projects/p1/energy-evidence';
const RECORDS: EnergyEvidence['records'] = [
  {
    kind: 'delivery',
    recordId: 'd1',
    line: 1,
    label: 'PIR board',
    quantityThousandths: 8000,
    unit: 'pack',
    day: '2026-06-01',
    workOrderId: null,
    hasImage: true,
  },
  {
    kind: 'photo',
    recordId: 'f1',
    line: 0,
    label: 'Insulate the roof',
    quantityThousandths: null,
    unit: null,
    day: '2026-06-02',
    workOrderId: 'w1',
    hasImage: true,
  },
];

async function render(answer: EnergyEvidence) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(ProjectEnergy);
  fixture.componentRef.setInput('id', 'p1');
  fixture.detectChanges();
  http.expectOne('/api/v1/projects').flush({ projects: [{ id: 'p1', label: 'Harbour' }] });
  await settle(fixture);
  http.expectOne(URL).flush(answer);
  await settle(fixture);
  return { http, fixture, root: fixture.nativeElement as HTMLElement };
}

describe('ProjectEnergy', () => {
  it('says that the choice is off, with where to switch it on', async () => {
    const { root } = await render({ enabled: false, file: null, records: [] });
    expect(root.querySelector('button')).toBeNull();
    expect(root.querySelector('[role="note"] a')?.getAttribute('href')).toBe('/settings/choices');
  });

  it('starts a list only when somebody says that a reporter is involved', async () => {
    const { http, root } = await render({ enabled: true, file: null, records: [] });
    root.querySelector('button')?.click();
    expect(http.expectOne({ method: 'PUT', url: URL }).request.body).toEqual({
      askedOn: null,
      givenOn: null,
      parts: [],
      version: 0,
    });
  });

  it('links a record to a part and saves it against the version read', async () => {
    const { http, fixture, root } = await render({
      enabled: true,
      file: { askedOn: null, givenOn: null, parts: [], version: 3 },
      records: RECORDS,
    });
    root.querySelector<HTMLInputElement>('input[type="checkbox"]')?.click();
    await settle(fixture);
    const select = root.querySelector<HTMLSelectElement>('#energy-link-insulation');
    if (select === null) throw new Error('no select');
    expect(select.querySelectorAll('optgroup')).toHaveLength(2);
    select.value = 'delivery:d1:1';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(root.querySelector('[aria-labelledby="energy-insulation"]')?.textContent).toContain(
      'PIR board',
    );
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    const sent = http.expectOne({ method: 'PUT', url: URL });
    expect(sent.request.body).toMatchObject({
      version: 3,
      parts: [{ part: 'insulation', links: [{ kind: 'delivery', recordId: 'd1', line: 1 }] }],
    });
    sent.flush({ reason: 'stale-version' }, { status: 409, statusText: 'x' });
    await settle(fixture);
    http.expectOne(URL).flush({ enabled: true, file: null, records: [] });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Somebody changed');
  });

  it('prints what is stored, with gaps named and no claim of compliance', async () => {
    const { root } = await render({
      enabled: true,
      file: {
        askedOn: null,
        givenOn: null,
        version: 1,
        parts: [
          {
            part: 'insulation',
            product: null,
            thicknessMm: null,
            links: [
              { kind: 'photo', recordId: 'f1', line: 0 },
              { kind: 'material', recordId: 'gone', line: 0 },
            ],
          },
        ],
      },
      records: RECORDS,
    });
    const sheet = root.querySelector('.energy-sheet');
    expect(sheet?.textContent).toContain('Product not recorded');
    expect(sheet?.textContent).toContain('no longer holds');
    expect(sheet?.textContent).toContain('does not prove');
    expect(sheet?.querySelector('img')?.getAttribute('src')).toBe(
      '/api/v1/work-orders/w1/photos/f1',
    );
  });
});
