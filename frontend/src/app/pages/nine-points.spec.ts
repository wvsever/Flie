import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { settle } from '../testing/settle';
import { NinePoints } from './nine-points';

// BC85, ADR 0160; synthetic people. A tiler planned on 19, 21 and 20 days with the own crew.
const engagement = (id: string, workerId: string, employerId: string, startsOn: string) => ({
  id,
  workerId,
  employerId,
  startsOn,
  endsOn: null,
  postingStatus: 'domestic',
  postingNote: null,
  version: 1,
});
const worker = (id: string, displayName: string, employerId: string, startsOn: string) => ({
  id,
  displayName,
  userId: null,
  active: true,
  erased: false,
  version: 1,
  engagements: [engagement(`e-${id}`, id, employerId, startsOn)],
});
const days = (month: string, count: number): string[] =>
  Array.from({ length: count }, (_, day) => `${month}-${String(day + 1).padStart(2, '0')}`);
const PLANNED = [...days('2026-03', 19), ...days('2026-04', 21), ...days('2026-05', 20)];

async function render(id = 'e-tiler', failItems = false) {
  localStorage.clear();
  TestBed.configureTestingModule({
    imports: [NinePoints],
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  await TestBed.inject(I18n).loadPages();
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(NinePoints);
  fixture.componentRef.setInput('id', id);
  fixture.detectChanges();
  const asked: string[] = [];
  for (let round = 0; round < 4; round++) {
    for (const request of http.match(() => true)) {
      const url = request.request.url;
      asked.push(`${request.request.method} ${url}`);
      if (url === '/api/v1/workers')
        request.flush({
          workers: [
            worker('tiler', 'Tia Tiler', 'tia', '2026-03-01'),
            worker('own', 'Tom Roofer', 'own', '2020-01-06'),
            worker('temp', 'Ada Agency', 'agency', '2026-03-01'),
          ],
        });
      else if (url === '/api/v1/employers')
        request.flush({
          employers: [
            { id: 'own', displayName: 'Us', ownCompany: true, temporaryAgency: false },
            { id: 'tia', displayName: 'Tia Tiles', ownCompany: false, temporaryAgency: false },
            { id: 'agency', displayName: 'Agency', ownCompany: false, temporaryAgency: true },
          ],
        });
      else if (url.startsWith('/api/v1/plan?')) {
        const query = new URLSearchParams(url.split('?')[1]);
        const from = query.get('from') ?? '';
        const to = query.get('to') ?? '';
        request.flush({
          shifts: PLANNED.filter((date) => date >= from && date <= to).flatMap((date) => [
            { workerId: 'tiler', worksiteId: 's1', date },
            { workerId: 'own', worksiteId: 's1', date },
          ]),
        });
      } else if (url === '/api/v1/vehicles')
        request.flush({
          vehicles: [
            {
              id: 'v1',
              label: 'Van 3',
              assignments: [{ workerId: 'tiler', startsOn: '2026-03-01', endsOn: '2026-03-31' }],
            },
            {
              id: 'v2',
              label: 'Van 4',
              assignments: [{ workerId: 'own', startsOn: '2026-01-01', endsOn: null }],
            },
          ],
        });
      else if (failItems)
        request.flush({ status: 503 }, { status: 503, statusText: 'Service Unavailable' });
      else
        request.flush({
          enabled: true,
          records: [
            {
              id: 'i1',
              workerId: 'tiler',
              name: 'Tile saw',
              quantity: 1,
              givenOn: '2026-03-02',
              returnedOn: null,
            },
            {
              id: 'i2',
              workerId: 'tiler',
              name: 'Mixer',
              quantity: 2,
              givenOn: '2026-01-02',
              returnedOn: '2026-02-02',
            },
          ],
        });
    }
    await settle(fixture);
  }
  const root = fixture.nativeElement as HTMLElement;
  return {
    asked,
    root,
    text: () => root.textContent.replace(/\s+/g, ' '),
    sheet: () => root.querySelector('.print-sheet')?.textContent.replace(/\s+/g, ' ') ?? '',
    choose: async (name: string, value: string): Promise<void> => {
      const select = root.querySelector<HTMLSelectElement>(`#nine-${name}`);
      if (select === null) throw new Error(`no question ${name}`);
      select.value = value;
      select.dispatchEvent(new Event('change'));
      await settle(fixture);
    },
    tick: async (index: number): Promise<void> => {
      root.querySelectorAll<HTMLInputElement>('input[type=checkbox]')[index]?.click();
      await settle(fixture);
    },
  };
}

describe('NinePoints', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-05-31T09:00:00Z') });
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows what Flie knows and leaves every answer open', async () => {
    const page = await render();
    const sheet = page.sheet();
    expect(sheet).toContain('Tia Tiler (Tia Tiles)');
    expect(sheet).toContain('Days planned with you from 1 Mar 2026 to 31 May 2026: 60.');
    expect(sheet).toContain('March 2026: 19; April 2026: 21; May 2026: 20.');
    expect(sheet).toContain('Lent by you: Van 3.');
    expect(sheet).toContain('Lent by you: Tile saw.');
    expect(sheet).not.toContain('Mixer');
    expect(sheet).not.toContain('Van 4');
    expect(sheet).toContain('at the same site as your own workers: 60 of 60.');
    expect(sheet).toContain('yes 0, no 0, not known 9.');
    expect(sheet).toContain('Commission: until 28 Feb 2027.');
    expect(sheet).not.toMatch(/false self-employed|safe\b/i);
    expect(page.asked.every((one) => one.startsWith('GET '))).toBe(true);
  });

  it('shows a rented machine as rented', async () => {
    const page = await render();
    await page.tick(1);
    expect(page.sheet()).toContain('Rented from you: Tile saw.');
    expect(page.sheet()).toContain('Lent by you: Van 3.');
  });

  it('counts the answers and says when the ways of reading differ', async () => {
    const page = await render();
    for (const question of ['d', 'e', 'f', 'h', 'i']) await page.choose(question, 'yes');
    expect(page.sheet()).toContain('yes 5, no 0, not known 4. Five or more yes');
    await page.choose('i', 'no');
    await page.choose('h', 'no');
    for (const point of ['a', 'b', 'c']) {
      await page.choose(`${point}Company`, 'yes');
      await page.choose(`${point}Person`, 'no');
    }
    expect(page.sheet()).toContain('a, b and c for your company: yes 6, no 2');
    expect(page.sheet()).toContain('a, b and c for their own business: yes 3, no 5');
    expect(page.sheet()).toContain('The ways of reading give different results.');
  });

  it('shows why the nine points are not the question', async () => {
    const page = await render();
    await page.choose('family', 'yes');
    expect(page.sheet()).toContain('The nine points are not the question here.');
    expect(page.sheet()).toContain('art. 337/1, § 3');
    expect(page.root.querySelector('#nine-d')).toBeNull();
    await page.choose('ownEmployee', 'yes');
    expect(page.sheet()).toContain('art. 5bis');
  });

  it('gives no sheet for an employee of the other company', async () => {
    const page = await render();
    await page.choose('through', 'employee');
    expect(page.root.querySelector('.print-sheet')).toBeNull();
    expect(page.root.querySelector('flie-print-button')).toBeNull();
    expect(page.text()).toContain('employee of another company');
  });

  it('names what could not be read', async () => {
    const page = await render('e-tiler', true);
    expect(page.sheet()).toContain('Could not be read:');
    expect(page.sheet()).toContain('Lent by you: Van 3.');
  });

  it.each(['e-own', 'e-temp', 'none'])('refuses %s', async (id) => {
    const page = await render(id);
    expect(page.text()).toContain('only for someone recorded with another company');
    expect(page.root.querySelector('.print-sheet')).toBeNull();
  });
});
