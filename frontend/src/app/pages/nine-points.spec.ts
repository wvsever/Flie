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

const saved = (over: Record<string, unknown> = {}) => ({
  id: 'r1',
  version: 3,
  workerId: 'tiler',
  engagementId: 'e-tiler',
  answeredOn: '2026-04-10',
  startsOn: '2026-02-01',
  first: { through: 'self', ownEmployee: 'no', family: 'no', sector: 'yes' },
  answers: { d: 'yes', e: 'yes', f: 'no' },
  rented: ['i1'],
  ...over,
});
/** What the register answers; null when it cannot be read. */
type Kept = { enabled: boolean; records: unknown[] } | null;

async function render(
  id = 'e-tiler',
  failItems = false,
  kept: Kept = { enabled: false, records: [] },
) {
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
  for (let round = 0; round < 5; round++) {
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
      } else if (url === '/api/v1/nine-points') {
        if (kept === null)
          request.flush(
            { status: 503, reason: 'personal-data-key-missing' },
            { status: 503, statusText: 'Service Unavailable' },
          );
        else request.flush(kept);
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
  const button = (name: string): HTMLButtonElement | undefined =>
    [...root.querySelectorAll('button')].find((one) => one.textContent.trim() === name);
  return {
    asked,
    http,
    button,
    press: async (name: string): Promise<void> => {
      const found = button(name);
      if (found === undefined) throw new Error(`no button ${name}`);
      found.click();
      await settle(fixture);
    },
    settled: () => settle(fixture),
    value: (name: string) => root.querySelector<HTMLSelectElement>(`#nine-${name}`)?.value,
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

  it('saves nothing while the company does not keep the answers', async () => {
    const page = await render();
    expect(page.text()).toContain('Flie does not store the answers.');
    expect(page.button('Save the answers')).toBeUndefined();
  });

  it('saves the answers once and changes them against the version read (ADR 0212)', async () => {
    const page = await render('e-tiler', false, { enabled: true, records: [] });
    expect(page.text()).toContain('No answers are saved for this person.');
    expect(page.button('Remove the saved answers')).toBeUndefined();
    await page.choose('d', 'yes');
    await page.press('Save the answers');
    const post = page.http.expectOne('/api/v1/nine-points');
    expect(post.request.method).toBe('POST');
    expect(post.request.body).toMatchObject({
      workerId: 'tiler',
      engagementId: 'e-tiler',
      answeredOn: '2026-05-31',
      startsOn: '2026-03-01',
      answers: { d: 'yes' },
      rented: [],
    });
    post.flush(saved({ version: 1, answeredOn: '2026-05-31', answers: { d: 'yes' } }));
    await page.settled();
    expect(page.text()).toContain('These are the answers of 31 May 2026.');
    await page.choose('e', 'no');
    expect(page.text()).toContain('The saved answers are still those of 31 May 2026.');
    await page.press('Save the answers');
    const put = page.http.expectOne('/api/v1/nine-points/r1');
    expect(put.request.method).toBe('PUT');
    expect(put.request.body).toMatchObject({ version: 1, answers: { d: 'yes', e: 'no' } });
    put.flush({ status: 409, reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await page.settled();
    expect(page.text()).toContain('Somebody else saved answers');
    // What the office typed is still there.
    expect(page.value('e')).toBe('no');
  });

  it('shows the saved answers with their day, and removes them after asking', async () => {
    const page = await render('e-tiler', false, {
      enabled: true,
      records: [saved({ id: 'other', engagementId: 'e-else' }), saved()],
    });
    expect(page.value('through')).toBe('self');
    expect(page.value('d')).toBe('yes');
    expect(page.value('f')).toBe('no');
    expect(page.value('i')).toBe('unknown');
    expect(page.sheet()).toContain('Filled in on 10 Apr 2026');
    expect(page.sheet()).toContain('yes 2, no 1, not known 6.');
    expect(page.sheet()).toContain('Rented from you: Tile saw.');
    expect(page.sheet()).toContain('Commission: until 31 Jan 2027.');
    await page.press('Remove the saved answers');
    page.http.expectNone('/api/v1/nine-points/r1');
    await page.press('Yes, remove them for good');
    const removed = page.http.expectOne('/api/v1/nine-points/r1');
    expect(removed.request.method).toBe('DELETE');
    removed.flush({ removed: true });
    await page.settled();
    expect(page.text()).toContain('No answers are saved for this person.');
    expect(page.sheet()).toContain('Filled in on 31 May 2026');
  });

  it('still prints when the saved answers cannot be read, and saves nothing over them', async () => {
    const page = await render('e-tiler', false, null);
    expect(page.text()).toContain('Flie could not read the saved answers.');
    expect(page.button('Save the answers')).toBeUndefined();
    expect(page.sheet()).toContain('yes 0, no 0, not known 9.');
  });

  it('lets old answers be removed, not saved, for an employee of the other company', async () => {
    const page = await render('e-tiler', false, { enabled: true, records: [saved()] });
    await page.choose('through', 'employee');
    expect(page.button('Save the answers')).toBeUndefined();
    expect(page.button('Remove the saved answers')).toBeDefined();
  });

  it.each(['e-own', 'e-temp', 'none'])('refuses %s', async (id) => {
    const page = await render(id);
    expect(page.text()).toContain('only for someone recorded with another company');
    expect(page.root.querySelector('.print-sheet')).toBeNull();
  });
});
