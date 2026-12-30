import type { Type } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { CompanyPapers } from './company-papers';
import { DamageFiles } from './damage-files';
import { DamageLetter } from './damage-letter';
import type { CompanyPaper, DamageFile } from './office-rules';
import { OfficeDue } from './office-due';
import { OfficeYear } from './office-year';
import { toolCodeUrl } from './tool-labels';
import { Tools } from './tools';
import { VehicleLoads } from './vehicle-loads';
import { WorkerItems } from './worker-items';

// The pages of the office's registers (ADRs 0137 to 0140): each reads its register, adds a line
// once, and shows what asks for a look.
const TODAY = localToday('Europe/Brussels');
const YEAR = Number(TODAY.slice(0, 4));
type Answers = Readonly<Record<string, unknown>>;
const list = (...records: unknown[]) => ({ enabled: true, records });

async function render<T>(page: Type<T>, answers: Answers, query: Record<string, string> = {}) {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      provideRouter([]),
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { queryParamMap: convertToParamMap(query) } },
      },
    ],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture: ComponentFixture<T> = TestBed.createComponent(page);
  fixture.detectChanges();
  /** Answers every read that waits, until the page asks for nothing more. */
  const answer = async (): Promise<void> => {
    for (let round = 0; round < 5; round += 1) {
      for (const request of http.match((one) => one.method === 'GET'))
        request.flush(
          answers[request.request.url.replace('/api/v1', '')] ??
            (/\/(company-paper-files|damage-papers)$/.test(request.request.url)
              ? { files: [], ready: true }
              : request.request.url.endsWith('/headcount')
                ? { enabled: false, average: 0, today: 0, limits: [] }
                : list()),
        );
      await settle(fixture);
    }
  };
  await answer();
  const root = fixture.nativeElement as HTMLElement;
  const type = (id: string, value: string): void => {
    const input = root.querySelector<HTMLInputElement>(`#${id}`);
    if (input === null) throw new Error(id);
    input.value = value;
    input.dispatchEvent(new Event(input.tagName === 'SELECT' ? 'change' : 'input'));
  };
  const press = async (label: string): Promise<void> => {
    const button = [...root.querySelectorAll('button')].find(
      (one) => (one.getAttribute('aria-label') ?? one.textContent.trim()) === label,
    );
    if (button === undefined) throw new Error(label);
    button.click();
    await settle(fixture);
  };
  const submit = async (): Promise<void> => {
    fixture.detectChanges();
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
  };
  return { http, fixture, root, answer, type, press, submit };
}
const badges = (root: HTMLElement): string[] =>
  [...root.querySelectorAll('.badge')].map((badge) => badge.textContent.trim());

const PAPER = {
  id: 'p1',
  version: 3,
  kind: 'lease',
  name: 'Yard lease (demo)',
  otherParty: 'Example Lessor (demo)',
  reference: 'SYNTH-1',
  startsOn: null,
  endsOn: shiftDays(TODAY, 90),
  noticeBy: shiftDays(TODAY, 10),
  keptAt: 'Green binder',
  closedOn: null,
  replacesId: null,
};
const DIGGER = {
  id: 't1',
  version: 1,
  kind: 'machine',
  name: 'Mini digger (demo)',
  identifier: 'SYNTH-9',
  ownership: 'hired',
  owner: 'Example Hire (demo)',
  worksiteId: 's1',
  vehicleId: null,
  placedOn: null,
  hiredOn: shiftDays(TODAY, -4),
  hireEndsOn: shiftDays(TODAY, 2),
  dayCostCents: 14_500,
  goneOn: null,
  conformity: 'yes',
  conformityPlace: null,
  nextInspectionOn: shiftDays(TODAY, -1),
};
const LOOKUPS: Answers = {
  '/site-reports': { accidents: [], damage: [] },
  '/worksites': { worksites: [{ id: 's1', label: 'Harbour', state: 'active' }] },
  '/vehicles': {
    vehicles: [
      { id: 'v1', label: 'Van 1', plate: null, assignments: [] },
      { id: 'v2', label: 'Van 2', plate: 'SYN-002', assignments: [] },
    ],
  },
};

describe('office pages', () => {
  it('marks a notice day and renews a paper, which keeps the link to the old one', async () => {
    const page = await render(CompanyPapers, { '/company-papers': list(PAPER) });
    expect(badges(page.root)).toEqual(['Notice day soon']);
    await page.press('Renew: Yard lease (demo)');
    page.type('paper-endsOn', shiftDays(TODAY, 455));
    await page.submit();
    const sent = page.http.expectOne({ method: 'POST', url: '/api/v1/company-papers' });
    expect(sent.request.body).toMatchObject({
      name: 'Yard lease (demo)',
      reference: null,
      noticeBy: null,
      replacesId: 'p1',
    });
    sent.flush({});
    await page.answer();
    expect(page.root.querySelector('[role="status"]')?.textContent).toContain('Saved.');
  });

  it('adds the paper itself once, offers it as a download and removes it after a question', async () => {
    const answers: Record<string, unknown> = { '/company-papers': list(PAPER) };
    const page = await render(CompanyPapers, answers);
    const url = /^\/api\/v1\/company-papers\/p1\/files\/[0-9a-f-]{36}$/;
    const choose = async (file: File): Promise<void> => {
      const input = page.root.querySelector<HTMLInputElement>('#paper-file-p1');
      if (input === null) throw new Error('no file field');
      Object.defineProperty(input, 'files', { value: [file], configurable: true });
      input.dispatchEvent(new Event('change'));
      await settle(page.fixture);
    };
    const sent = () => page.http.expectOne((one) => one.method === 'PUT' && url.test(one.url));
    await choose(new File(['text'], 'note.txt', { type: 'text/plain' }));
    expect(page.root.querySelector('[role="alert"]')?.textContent).toContain('PDF or a photo');

    const pdf = new File(['%PDF-1.7'], 'lease.pdf', { type: 'application/pdf', lastModified: 1 });
    await choose(pdf);
    const lost = sent();
    lost.error(new ProgressEvent('error'));
    await page.answer();
    await choose(pdf);
    const again = sent();
    expect(again.request.url).toBe(lost.request.url);
    expect(again.request.body).toBe(pdf);
    again.flush({});
    const added = {
      id: 'f1',
      paperId: 'p1',
      contentType: 'application/pdf',
      sizeBytes: 2048,
      addedAt: `${TODAY}T10:00:00.000Z`,
    };
    answers['/company-paper-files'] = {
      files: [added, { ...added, id: 'f2', paperId: 'p2' }],
      ready: true,
    };
    await page.answer();
    const links = [...page.root.querySelectorAll<HTMLAnchorElement>('[data-paper-file] a')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/api/v1/company-papers/p1/files/f1',
    ]);
    expect(links[0]?.textContent).toContain('PDF, 2 kB');

    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    const remove = page.root.querySelector<HTMLButtonElement>('[data-paper-file] button');
    remove?.click();
    await settle(page.fixture);
    expect(confirm).toHaveBeenCalledWith(expect.stringContaining('Yard lease (demo)'));
    page.http
      .expectOne({ method: 'DELETE', url: '/api/v1/company-papers/p1/files/f1' })
      .flush({ removed: true });
    answers['/company-paper-files'] = { files: [], ready: false };
    await page.answer();
    expect(page.root.querySelector('[data-paper-file]')).toBeNull();
    // Without the installation's key nothing can be added, and the page says why.
    expect(page.root.querySelector('#paper-file-p1')).toBeNull();
    expect(page.root.textContent).toContain('must first set the key');
    confirm.mockRestore();
  });

  it('keeps the id when the same line is sent again, and a new one after a change', async () => {
    const page = await render(CompanyPapers, {});
    const send = async () => {
      await page.submit();
      const sent = page.http.expectOne({ method: 'POST', url: '/api/v1/company-papers' });
      sent.flush({ reason: 'too-many-records' }, { status: 409, statusText: 'x' });
      await page.answer();
      return (sent.request.body as { id: string }).id;
    };
    page.type('paper-name', 'Policy');
    const first = await send();
    expect(page.root.querySelector('[role="alert"]')?.textContent).toContain('list is full');
    expect(await send()).toBe(first);
    page.type('paper-name', 'Other policy');
    expect(await send()).not.toBe(first);
  });

  it('shows the stored line after someone else changed it', async () => {
    const answers: Record<string, unknown> = { '/company-papers': list(PAPER) };
    const page = await render(CompanyPapers, answers);
    await page.press('Change Yard lease (demo)');
    page.type('paper-name', 'Mine');
    await page.submit();
    answers['/company-papers'] = list({ ...PAPER, name: 'Theirs', version: 4 });
    const sent = page.http.expectOne({ method: 'PUT', url: '/api/v1/company-papers/p1' });
    expect(sent.request.body).toMatchObject({ name: 'Mine', version: 3 });
    sent.flush({ reason: 'stale-version' }, { status: 409, statusText: 'x' });
    await page.answer();
    expect(page.root.querySelector<HTMLInputElement>('#paper-name')?.value).toBe('Theirs');
    expect(page.root.querySelector('[role="alert"]')?.textContent).toContain('Someone else');
  });

  it('names who had the renewed paper, and notes their copy of the new one', async () => {
    const answers: Record<string, unknown> = {
      '/company-papers': list(PAPER, { ...PAPER, id: 'p2', replacesId: 'p1' }),
      '/company-paper-copies': list(
        { id: 'c1', version: 1, paperId: 'p1', sentTo: 'Architect (demo)', sentOn: TODAY },
        { id: 'c2', version: 1, paperId: 'p1', sentTo: 'Client (demo)', sentOn: null },
        { id: 'c3', version: 1, paperId: 'p2', sentTo: 'client (demo) ', sentOn: null },
      ),
    };
    const page = await render(CompanyPapers, answers);
    expect(page.root.textContent).toContain('Had the paper before this one: Architect (demo).');
    expect(page.root.textContent).not.toContain('before this one: Client');
    await page.press('Copy sent today to Architect (demo)');
    const sent = page.http.expectOne({ method: 'POST', url: '/api/v1/company-paper-copies' });
    expect(sent.request.body).toMatchObject({
      paperId: 'p2',
      sentTo: 'Architect (demo)',
      sentOn: TODAY,
    });
    sent.flush({});
    await page.answer();
    expect(page.root.querySelector('[role="status"]')?.textContent).toContain('Saved.');
    // Another copy is typed under its paper.
    await page.press('Note a copy: Yard lease (demo)');
    page.type('copy-sentTo', 'Bank (demo)');
    page.fixture.detectChanges();
    page.root.querySelector('#copy-sentTo')?.closest('form')?.dispatchEvent(new Event('submit'));
    expect(
      page.http.expectOne({ method: 'POST', url: '/api/v1/company-paper-copies' }).request.body,
    ).toMatchObject({ paperId: 'p2', sentTo: 'Bank (demo)', sentOn: TODAY });
  });

  it('ticks a line of the office year, and marks an own line that is due', async () => {
    const page = await render(OfficeYear, {
      '/office-tasks': list({
        id: 'k1',
        version: 1,
        name: 'Accounts (demo)',
        dueMonth: 1,
        dueDay: 1,
        firstYear: YEAR,
        lastYear: null,
      }),
      '/office-ticks': list({
        id: 'x',
        version: 1,
        year: YEAR,
        line: 'training-plan',
        taskId: null,
        outcome: 'not-needed',
        doneOn: TODAY,
        proof: null,
      }),
    });
    expect(badges(page.root)).toEqual(['Not needed', 'To do']);
    await page.press('Tick Accounts (demo)');
    page.type('tick-proof', 'Blue binder');
    await page.submit();
    const sent = page.http.expectOne({ method: 'POST', url: '/api/v1/office-ticks' });
    expect(sent.request.body).toMatchObject({
      year: YEAR,
      line: null,
      taskId: 'k1',
      outcome: 'done',
      doneOn: TODAY,
      proof: 'Blue binder',
    });
  });

  it("chooses a day for a line of Flie's, marks it when due and removes the day", async () => {
    const chosen = {
      id: 'd1',
      version: 3,
      line: 'action-plan',
      dueMonth: 1,
      dueDay: 1,
      firstYear: YEAR,
    };
    const page = await render(OfficeYear, { '/office-line-days': list(chosen) });
    expect(badges(page.root)).toEqual(['To do']);
    expect(page.root.textContent).toContain('Your day:');
    await page.press('Reminder day of Training plan');
    page.type('day-dueDay', '31');
    page.type('day-dueMonth', '3');
    await page.submit();
    const sent = page.http.expectOne({ method: 'POST', url: '/api/v1/office-line-days' });
    expect(sent.request.body).toMatchObject({
      line: 'training-plan',
      dueDay: 31,
      dueMonth: 3,
      firstYear: YEAR,
    });
    sent.flush({});
    await page.answer();
    await page.press('Reminder day of Prevention action plan for next year');
    await page.submit();
    const changed = page.http.expectOne({ method: 'PUT', url: '/api/v1/office-line-days/d1' });
    expect(changed.request.body).toMatchObject({ line: 'action-plan', dueMonth: 1, version: 3 });
    changed.flush({});
    await page.answer();
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    await page.press('Remove the day of Prevention action plan for next year');
    page.http.expectOne({ method: 'DELETE', url: '/api/v1/office-line-days/d1' });
    confirm.mockRestore();
  });

  it('shows what is on hire with its cost so far, and drops hire facts of an own tool', async () => {
    const page = await render(Tools, { ...LOOKUPS, '/tools': list(DIGGER) });
    expect(badges(page.root)).toEqual(['Hire ends soon', 'Inspection day passed']);
    const sheet = page.root.querySelector('.print-sheet')?.textContent ?? '';
    expect(sheet).toContain('5 days: €725.00');
    expect(sheet).toContain('Harbour');
    await page.press('Change Mini digger (demo) (SYNTH-9)');
    page.type('tool-ownership', 'own');
    await page.submit();
    const sent = page.http.expectOne({ method: 'PUT', url: '/api/v1/tools/t1' });
    expect(sent.request.body).toMatchObject({
      ownership: 'own',
      owner: null,
      hiredOn: null,
      hireEndsOn: null,
      dayCostCents: null,
      worksiteId: 's1',
    });
  });

  it('finds a tool by its number or its place', async () => {
    const page = await render(Tools, {
      ...LOOKUPS,
      '/tools': list(DIGGER, { ...DIGGER, id: 't2', name: 'Laser', identifier: 'SYNTH-4' }),
    });
    const found = (query: string): number => {
      page.type('tools-search', query);
      page.fixture.detectChanges();
      return page.root.querySelectorAll('[aria-labelledby="tool-list"] li.row').length;
    };
    expect(found('synth-4')).toBe(1);
    expect(found('harbour')).toBe(2);
    expect(found('nowhere')).toBe(0);
  });

  it('shows where a tool was, only once it is opened', async () => {
    const page = await render(Tools, {
      ...LOOKUPS,
      '/tools': list(DIGGER),
      '/tools/t1/places': {
        places: [
          { worksiteId: 's1', vehicleId: null, placedOn: '2026-12-01', recordedAt: '' },
          {
            worksiteId: null,
            vehicleId: 'v1',
            placedOn: null,
            recordedAt: '2026-11-19T23:30:00.000Z',
          },
        ],
      },
    });
    expect(page.root.querySelector('[data-tool-places]')).toBeNull();
    const details = page.root.querySelector('details');
    if (details === null) throw new Error('no history');
    details.open = true;
    details.dispatchEvent(new Event('toggle'));
    await page.answer();
    const lines = [...page.root.querySelectorAll('[data-tool-places] li')].map((line) =>
      line.textContent.trim(),
    );
    // The day it was entered is the day in Belgium.
    expect(lines).toEqual(['Harbour, since 1 Dec 2026', 'Van 1, entered on 20 Nov 2026']);
  });

  it('lists what is at one place to tick, and warns about a tool left at a closed site', async () => {
    const tool = (id: string, name: string, over: object) => ({
      ...DIGGER,
      id,
      name,
      identifier: null,
      hireEndsOn: null,
      nextInspectionOn: null,
      ...over,
    });
    const page = await render(Tools, {
      ...LOOKUPS,
      '/worksites': { worksites: [{ id: 's1', label: 'Harbour', state: 'archived' }] },
      '/tools': list(
        tool('t1', 'Digger', {}),
        tool('t2', 'Laser', { worksiteId: null, vehicleId: 'v1' }),
        tool('t3', 'Old drill', { goneOn: TODAY }),
        tool('t4', 'Ladder', { worksiteId: null }),
      ),
    });
    expect(badges(page.root)).toEqual(['Still at a closed site']);
    const options = [...page.root.querySelectorAll('#tool-check-place option')].map((one) =>
      one.textContent.trim(),
    );
    // A place without tools is not offered, and what is gone is not counted.
    expect(options).toEqual([
      'Choose a place',
      'Harbour (1)',
      'Van 1 (1)',
      'no site or vehicle (1)',
    ]);
    page.type('tool-check-place', 's1');
    await settle(page.fixture);
    const sheet = page.root.querySelector('flie-tool-place-list .print-sheet')?.textContent ?? '';
    expect(sheet).toContain('Digger');
    expect(sheet).not.toContain('Old drill');
    expect(sheet).not.toContain('Laser');
    // The labels are for the same place, and show no cost, owner or place.
    const labels = [...page.root.querySelectorAll('flie-tool-labels li')];
    expect(labels.map((one) => one.textContent.trim())).toEqual(['Digger']);
    expect(labels[0]?.querySelector('path')?.getAttribute('d')).toMatch(/^M0 0h1v1h-1z/);
  });

  it('opens the tool whose label was scanned, and says when it is unknown', async () => {
    const answers = { ...LOOKUPS, '/tools': list(DIGGER) };
    const page = await render(Tools, answers, { tool: 't1' });
    const card = page.root.querySelector('[data-scanned]');
    expect(card?.textContent).toContain('Mini digger (demo) (SYNTH-9)');
    expect(card?.textContent).toContain('Harbour');
    await page.press('Change this tool');
    await page.submit();
    page.http.expectOne({ method: 'PUT', url: '/api/v1/tools/t1' });
    TestBed.resetTestingModule();
    const other = await render(Tools, answers, { tool: 'gone' });
    expect(other.root.querySelector('[data-scanned]')?.textContent).toContain(
      'no longer in the register',
    );
    TestBed.resetTestingModule();
    const plain = await render(Tools, answers);
    expect(plain.root.querySelector('[data-scanned]')).toBeNull();
  });

  it('puts only the address of the tool in a scan code', () => {
    expect(toolCodeUrl('https://flie.example.invalid', 'a b')).toBe(
      'https://flie.example.invalid/tools?tool=a%20b',
    );
  });

  it('says that things handed over are not recorded while the choice is off', async () => {
    const page = await render(WorkerItems, {
      '/workers': { workers: [] },
      '/worker-items': { enabled: false, records: [] },
    });
    expect(page.root.querySelector('form')).toBeNull();
    expect(page.root.querySelector('[role="note"] a')?.getAttribute('href')).toBe(
      '/settings/choices',
    );
  });

  it('puts who left with something first, prints a receipt, and takes a thing back', async () => {
    const worker = (id: string, displayName: string, endsOn: string | null) => ({
      id,
      displayName,
      active: true,
      engagements: [{ id: `e-${id}`, endsOn }],
    });
    const item = (id: string, workerId: string, name: string) => ({
      id,
      version: 1,
      workerId,
      kind: 'protective',
      name,
      identifier: null,
      quantity: 2,
      givenOn: shiftDays(TODAY, -30),
      returnedOn: null,
    });
    const page = await render(WorkerItems, {
      '/workers': { workers: [worker('a', 'Ann', null), worker('b', 'Bo', shiftDays(TODAY, -1))] },
      '/worker-items': list(item('i1', 'a', 'Helmet'), item('i2', 'b', 'Harness')),
    });
    expect([...page.root.querySelectorAll('h3')].map((h) => h.textContent.trim())[0]).toMatch(
      /^Bo\s+Left on/,
    );
    await page.press('Receipt to sign: Ann');
    const sheet = page.root.querySelector('.print-sheet')?.textContent ?? '';
    expect(sheet).toContain('2 × Helmet');
    expect(sheet).not.toContain('Harness');
    await page.press('Returned today: 2 × Harness');
    const sent = page.http.expectOne({ method: 'PUT', url: '/api/v1/worker-items/i2' });
    expect(sent.request.body).toMatchObject({ returnedOn: TODAY, workerId: 'b', version: 1 });
  });

  it('counts the term of a policy, notes a weekend, and puts the day in the form', async () => {
    const page = await render(DamageFiles, LOOKUPS);
    page.type('term-from', '2026-12-18');
    page.type('term-days', '8');
    page.fixture.detectChanges();
    const term = page.root.querySelector('[data-term]')?.textContent ?? '';
    expect(term).toContain('A weekend day or public holiday');
    await page.press('Put it in the form');
    expect(page.root.querySelector<HTMLInputElement>('#damage-reportBy')?.value).toBe('2026-12-26');
  });

  it('counts a term in hours, also over a clock change', async () => {
    const page = await render(DamageFiles, LOOKUPS);
    const term = () => page.root.querySelector('[data-term]')?.textContent ?? '';
    const count = (from: string, at: string, hours: string) => {
      page.type('term-from', from);
      page.type('term-at', at);
      page.type('term-days', hours);
      page.fixture.detectChanges();
    };
    const unit = page.root.querySelector<HTMLSelectElement>('#term-unit');
    if (unit !== null) unit.value = 'hours';
    unit?.dispatchEvent(new Event('change'));
    page.fixture.detectChanges();
    // Without the time it starts, there is nothing to count from.
    page.type('term-from', '2026-12-17');
    page.type('term-days', '48');
    page.fixture.detectChanges();
    expect(term()).toBe('');
    count('2026-12-17', '14:30', '48');
    expect(term()).toContain('Ends at 14:30 on');
    expect(term()).toContain('A weekend day or public holiday');
    // The clock goes back on 25 October 2026 and forward on 28 March 2027.
    count('2026-10-24', '14:30', '24');
    expect(term()).toContain('Ends at 13:30 on');
    count('2027-03-27', '14:30', '24');
    expect(term()).toContain('Ends at 15:30 on');
    await page.press('Put it in the form');
    expect(page.root.querySelector<HTMLInputElement>('#damage-reportBy')?.value).toBe('2027-03-28');
  });

  it('makes a summary of a damage file without the office’s own days', async () => {
    const page = await render(DamageFiles, {
      ...LOOKUPS,
      '/damage-files/d1/photos': { photos: ['f1'] },
      '/damage-papers': {
        files: ['d1', 'd2'].map((damageId) => ({
          id: `paper-${damageId}`,
          damageId,
          contentType: 'application/pdf',
          sizeBytes: 2048,
          addedAt: `${TODAY}T10:00:00.000Z`,
        })),
        ready: true,
      },
      '/damage-files': list({
        id: 'd1',
        version: 1,
        kind: 'theft',
        happenedOn: '2026-12-01',
        happenedAt: null,
        place: 'Harbour',
        description: 'Two drills',
        worksiteId: 's1',
        vehicleId: null,
        toolId: null,
        paperId: null,
        policeReference: null,
        claimNumber: null,
        reportBy: '2026-12-09',
        reportedOn: null,
        answerBy: null,
        estimatedCents: 120_000,
        ownShareCents: null,
        paidCents: null,
        closedOn: null,
      }),
    });
    const open = [...page.root.querySelectorAll('button')].find(
      (one) => one.textContent.trim() === 'Photos and summary',
    );
    open?.click();
    await page.answer();
    // Only the papers of this file.
    expect(
      [...page.root.querySelectorAll('flie-record-files a')].map((link) =>
        link.getAttribute('href'),
      ),
    ).toEqual(['/api/v1/damage-files/d1/files/paper-d1']);
    const sheet = page.root.querySelector('.print-sheet');
    expect(sheet?.querySelector('img')?.getAttribute('src')).toBe(
      '/api/v1/damage-files/d1/photos/f1',
    );
    expect(sheet?.textContent).toContain('€1,200.00');
    expect(sheet?.textContent).not.toContain('Tell the insurer by');
    const letter = page.root.querySelector('.office-paper')?.textContent ?? '';
    expect(letter).toContain('Two drills');
    expect(letter).toContain('Photos enclosed: 1.');
    // No policy chosen: the insurer and the number stay open.
    expect(letter).toContain('Policy number: …');
  });

  it('writes the report to the insurer first, and a question about the claim after it', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(DamageLetter);
    const file: DamageFile = {
      id: 'd1',
      version: 1,
      kind: 'theft',
      happenedOn: '2026-12-01',
      happenedAt: '07:15',
      place: 'Harbour',
      description: 'Two drills',
      worksiteId: null,
      vehicleId: null,
      toolId: 't1',
      paperId: 'p1',
      policeReference: 'PV 12 (demo)',
      claimNumber: null,
      reportBy: null,
      reportedOn: null,
      answerBy: null,
      estimatedCents: null,
      ownShareCents: 25_000,
      paidCents: null,
      closedOn: null,
    };
    const policy: CompanyPaper = {
      id: 'p1',
      version: 1,
      kind: 'insurance',
      name: 'Tools policy',
      otherParty: 'Insurer (demo)',
      reference: 'POL-1',
      startsOn: null,
      endsOn: null,
      noticeBy: null,
      keptAt: null,
      closedOn: null,
      replacesId: null,
    };
    const text = (changes: Partial<DamageFile> = {}): string => {
      fixture.componentRef.setInput('file', { ...file, ...changes });
      fixture.componentRef.setInput('policy', policy);
      fixture.componentRef.setInput('items', ['Drill set']);
      fixture.componentRef.setInput('photos', 0);
      fixture.componentRef.setInput('today', '2026-12-02');
      fixture.detectChanges();
      return (
        (fixture.nativeElement as HTMLElement).querySelector('.office-paper')?.textContent ?? ''
      );
    };
    const report = text();
    for (const part of ['Insurer (demo)', 'POL-1', '07:15', 'Drill set', 'PV 12 (demo)'])
      expect(report).toContain(part);
    // Nothing empty is mentioned, and the own share is not the insurer's news.
    for (const part of ['estimate', 'Photos', '250']) expect(report).not.toContain(part);

    const ask = text({ reportedOn: '2026-12-02' });
    expect(ask).toContain('We have no claim number yet.');
    expect(ask).toContain('when we can expect your decision');
    const paid = text({ reportedOn: '2026-12-02', claimNumber: 'C-9', paidCents: 50_000 });
    expect(paid).toContain('Claim number: C-9');
    expect(paid).toContain('You have paid €500.00.');
    expect(paid).not.toContain('no claim number');
  });

  it('lists a van’s products per unit, with what the sheet lacks, and nothing for an empty van', async () => {
    const product = (id: string, name: string, transportLine: string | null) => ({
      id,
      name,
      transportLine,
      hasFile: false,
      sheetUrl: transportLine === null ? null : 'https://example.invalid/s',
    });
    const load = (id: string, productId: string, amountThousandths: number, unit: string) => ({
      id,
      version: 1,
      vehicleId: 'v1',
      productId,
      packages: 6,
      amountThousandths,
      unit,
      countedOn: TODAY,
    });
    const page = await render(VehicleLoads, {
      ...LOOKUPS,
      '/hazardous-products': {
        products: [product('a', 'Foam', 'UN 1950 (demo)'), product('b', 'Fuel', null)],
      },
      '/vehicle-loads': list(load('l1', 'a', 750, 'l'), load('l2', 'b', 1000, 'kg')),
    });
    const sheet = page.root.querySelector('.print-sheet')?.textContent ?? '';
    expect(sheet).toContain('UN 1950 (demo)');
    expect(sheet).toContain('In all: 4.5 l, 6 kg');
    expect(page.root.textContent).toContain('No safety data sheet in Flie');
    page.type('load-van', 'v2');
    await settle(page.fixture);
    expect(page.root.querySelector('.print-sheet')).toBeNull();
    expect(page.root.textContent).toContain('Nothing is recorded for this vehicle.');
  });

  it('reminds on the Overview with counts, and stays away when nothing is due', async () => {
    const some = await render(OfficeDue, {
      '/office-due': {
        papers: 2,
        tasks: 0,
        tools: 1,
        damage: 0,
        doctorNotice: 0,
        workRules: 0,
        dust: 0,
      },
      '/site-reports': { accidents: [{ open: true }, { open: false }], damage: [{ open: false }] },
    });
    expect([...some.root.querySelectorAll('a')].map((a) => a.getAttribute('href'))).toEqual([
      '/accidents',
      '/company-papers',
      '/tools',
    ]);
    expect(some.root.textContent).toContain('Accidents entered from a site, to decide: 1');
    TestBed.resetTestingModule();
    const none = await render(OfficeDue, {
      '/office-due': {
        papers: 0,
        tasks: 0,
        tools: 0,
        damage: 0,
        doctorNotice: 0,
        workRules: 0,
        dust: 0,
      },
      '/site-reports': { accidents: [], damage: [] },
    });
    expect(none.root.textContent.trim()).toBe('');
  });
});
