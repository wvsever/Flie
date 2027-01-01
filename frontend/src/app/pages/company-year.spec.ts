import type { Type } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import HeadcountPage from './headcount';
import { OfficeYear } from './office-year';
import OwnPremises from './own-premises';
import { lineDays, monthlyDays, openDays, withheldLines } from './pay-day-rules';
import PayDays from './pay-days';
import PremiseFire from './premise-fire';
import { countLevel, dayMark, suggestedNext, type Premise } from './premise-rules';

// BC100, BC105, BC115 and BC120 (ADRs 0230 to 0233), with synthetic yards and amounts.
const TODAY = localToday('Europe/Brussels');
const YEAR = TODAY.slice(0, 4);
const list = (...records: unknown[]) => ({ enabled: true, records });
const YARD: Premise = {
  id: 'y1',
  version: 4,
  name: 'Yard in Aalst (demo)',
  region: 'flanders',
  paperId: null,
  vehicleCount: null,
  dieselKg: null,
  dieselFlame: null,
  gasLitres: null,
  smallPacks: null,
  compressorWatts: null,
  woodWatts: null,
  closedOn: null,
};
const check = (over: object) => ({
  id: 'c1',
  version: 1,
  premiseId: 'y1',
  kind: 'extinguishers',
  name: null,
  lastOn: null,
  nextOn: null,
  note: null,
  ...over,
});
const COUNTED = {
  enabled: true,
  average: 19.4,
  today: 21,
  limits: [
    { limit: 20, state: 'near' },
    { limit: 50, state: 'below' },
  ],
};

async function render<T>(page: Type<T>, answers: Record<string, unknown>) {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      provideRouter([]),
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { paramMap: convertToParamMap({ id: 'y1' }) } },
      },
    ],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(page);
  fixture.detectChanges();
  const answer = async (): Promise<void> => {
    for (let round = 0; round < 5; round += 1) {
      for (const request of http.match((one) => one.method === 'GET')) {
        const path = request.request.url.replace('/api/v1', '');
        request.flush(
          // A new object each time, as from the server.
          structuredClone(
            answers[path] ??
              (path === '/vehicles'
                ? { vehicles: [] }
                : path === '/fire-part-files'
                  ? { files: [], ready: true }
                  : list()),
          ),
        );
      }
      await settle(fixture);
    }
  };
  await answer();
  const root = fixture.nativeElement as HTMLElement;
  const text = (selector: string): string =>
    (root.querySelector(selector)?.textContent ?? '').replace(/\s+/g, ' ').trim();
  const type = (id: string, value: string): void => {
    const field = root.querySelector<HTMLInputElement>(`#${id}`);
    if (field === null) throw new Error(id);
    field.value = value;
    field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input'));
  };
  const press = async (label: string): Promise<void> => {
    const button = [...root.querySelectorAll('button')].find(
      (one) => (one.getAttribute('aria-label') ?? one.textContent.trim()) === label,
    );
    if (button === undefined) throw new Error(label);
    button.click();
    await settle(fixture);
  };
  /** Submits the form that holds a field, and gives what was sent. */
  const submit = async (id: string, method: 'POST' | 'PUT', path: string) => {
    fixture.detectChanges();
    root.querySelector(`#${id}`)?.closest('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    const sent = http.expectOne({ method, url: `/api/v1${path}` });
    sent.flush({});
    await answer();
    return sent.request.body as Record<string, unknown>;
  };
  return { http, fixture, root, text, answer, type, press, submit };
}

describe('the Flemish limits (BC100)', () => {
  const level = (over: Partial<Premise>, count: Parameters<typeof countLevel>[1]) =>
    countLevel({ ...YARD, ...over }, count);

  it('compares vehicles, diesel and gas bottles as the list writes them', () => {
    expect([2, 3, 25, 26].map((vehicleCount) => level({ vehicleCount }, 'vehicleCount'))).toEqual([
      'below',
      'class3',
      'class3',
      'class2',
    ]);
    const diesel = (dieselKg: number, dieselFlame: Premise['dieselFlame']) =>
      level({ dieselKg, dieselFlame }, 'dieselKg');
    expect(diesel(99, 'yes')).toBe('below');
    expect(diesel(100, 'yes')).toBe('class3');
    expect(diesel(20_000, 'yes')).toBe('class3');
    expect(diesel(20_001, 'yes')).toBe('class2');
    expect(diesel(500_001, 'yes')).toBe('class1');
    expect(diesel(100, null)).toBe('unknown');
    expect(diesel(100, 'no')).toBe('other-list');
    expect(diesel(0, null)).toBe('below');
    expect([299, 300, 1_001, 10_001].map((gasLitres) => level({ gasLitres }, 'gasLitres'))).toEqual(
      ['below', 'class3', 'class2', 'class1'],
    );
    expect(level({ smallPacks: 5_001 }, 'smallPacks')).toBe('other');
    expect(level({ compressorWatts: 4_999 }, 'compressorWatts')).toBe('below');
    expect(level({ compressorWatts: 5_000 }, 'compressorWatts')).toBe('class3');
    expect(
      [4_999, 5_000, 100_000, 100_001, 200_000, 200_001].map((woodWatts) =>
        level({ woodWatts }, 'woodWatts'),
      ),
    ).toEqual(['below', 'class3', 'class3', 'class2-area', 'class2-area', 'class2']);
    expect(level({}, 'vehicleCount')).toBe('unknown');
  });

  it('suggests a next day only where the text gives a period', () => {
    expect(suggestedNext('extinguishers', 'brussels', '2026-03-10')).toBe('2027-03-10');
    expect(suggestedNext('declaration', 'wallonia', '2017-03-01')).toBe('2027-03-01');
    expect(suggestedNext('declaration', 'flanders', '2017-03-01')).toBeNull();
    expect(suggestedNext('tank', 'flanders', '2026-03-10')).toBeNull();
    expect(suggestedNext('extinguishers', 'flanders', null)).toBeNull();
    expect(dayMark('2027-01-31', '2027-01-01')).toBe('soon');
    expect(dayMark('2027-02-01', '2027-01-01')).toBeNull();
    expect(dayMark('2026-12-31', '2027-01-01')).toBe('late');
  });
});

describe('the days of each line (BC105)', () => {
  it('are those of the texts', () => {
    const days = (line: Parameters<typeof lineDays>[0]) =>
      lineDays(line, '2026-10-20', '2027-02-04');
    expect(days('advance')).toEqual(['2026-11-05', '2026-12-05', '2027-01-05']);
    expect(days('vat-month')).toEqual(['2026-10-20', '2026-11-20', '2026-12-20', '2027-01-20']);
    expect(days('vat-quarter')).toEqual(['2026-10-25', '2027-01-25']);
    expect(days('balance')).toEqual(['2026-10-31', '2027-01-31']);
    expect(days('stamps')).toEqual(days('balance'));
  });

  it('are due soon a week ahead, late a day after, and gone once ticked', () => {
    const on = [{ id: 'l1', version: 1, line: 'advance', firstOn: '2026-12-20' }] as const;
    const paid = {
      id: 'p1',
      version: 1,
      kind: 'advance',
      dueOn: '2027-01-05',
      amountCents: 420_000,
      outcome: 'done',
      doneOn: '2027-01-04',
      note: null,
    } as const;
    const first = (today: string, records = [] as (typeof paid)[]) =>
      openDays(on, records, today)[0];
    expect(first('2026-12-28')).toMatchObject({ dueOn: '2027-01-05', mark: null });
    expect(first('2026-12-29')?.mark).toBe('soon');
    expect(first('2027-01-06')?.mark).toBe('late');
    expect(first('2027-01-06', [paid])?.dueOn).toBe('2027-02-05');
  });

  it('gives a plan of twelve instalments twelve days', () => {
    const days = monthlyDays('2027-01-31', 12);
    expect(days).toHaveLength(12);
    expect(days.slice(0, 4)).toEqual(['2027-01-31', '2027-02-28', '2027-03-31', '2027-04-30']);
    expect(days[11]).toBe('2027-12-31');
    expect(monthlyDays('2026-12-15', 2)).toEqual(['2026-12-15', '2027-01-15']);
  });

  it('lists only what customers kept back, oldest first', () => {
    const invoice = (number: string, entries: object[]) =>
      ({ number, billToName: 'Example Builder (demo)', entries }) as never;
    const entry = (kind: string, happenedOn: string) => ({ kind, happenedOn, amountCents: 35_000 });
    expect(
      withheldLines({
        invoices: [
          invoice('2026-2', [entry('withheld', '2026-05-02'), entry('payment', '2026-05-02')]),
          invoice('2026-1', [entry('withheld', '2026-04-02')]),
        ],
      }).map(({ number }) => number),
    ).toEqual(['2026-1', '2026-2']);
  });
});

describe('OwnPremises (BC100)', () => {
  it('says whom to ask at a limit, with the paper, and changes only the counts', async () => {
    const page = await render(OwnPremises, {
      '/own-premises': list({ ...YARD, vehicleCount: 3, gasLitres: 299, paperId: 'p1' }),
      '/company-papers': list({
        id: 'p1',
        version: 1,
        kind: 'permit',
        name: 'Notification (demo)',
        startsOn: '2026-05-04',
        reference: 'OMV-SYNTH-1',
        closedOn: null,
      }),
      '/vehicles': { vehicles: [{ state: 'active' }, { state: 'archived' }] },
    });
    expect(page.text('[data-count="vehicleCount"]')).toContain('At or above the limit of class 3.');
    expect(page.text('[data-count="vehicleCount"]')).toContain('annex 1, 15.1');
    expect(page.text('[data-count="gasLitres"]')).toContain('299 l Below the first limit.');
    expect(page.text('[data-count="dieselKg"]')).toContain('not known');
    expect(page.root.textContent).toContain('Ask the municipality or your environment adviser');
    expect(page.root.textContent).toContain('Notification (demo), ');
    expect(page.root.textContent).toContain('OMV-SYNTH-1');
    expect(page.root.textContent).toContain('Active vehicles in Flie: 1.');
    expect(page.root.textContent).not.toMatch(/you must|exempt/i);

    await page.press('Fill in the counts of Yard in Aalst (demo)');
    page.type('counts-compressorWatts', '7,5');
    const sent = await page.submit('counts-compressorWatts', 'PUT', '/own-premises/y1');
    expect(sent).toMatchObject({
      name: YARD.name,
      paperId: 'p1',
      vehicleCount: 3,
      gasLitres: 299,
      compressorWatts: 7_500,
      version: 4,
    });
    expect(sent).not.toHaveProperty('id');
    expect(page.root.querySelector('#counts-compressorWatts')).toBeNull();
  });

  it('gives a Walloon yard no limits and fills in ten years for its declaration', async () => {
    const page = await render(OwnPremises, {
      '/own-premises': list({ ...YARD, region: 'wallonia', vehicleCount: 40 }),
    });
    expect(page.root.querySelector('[data-count]')).toBeNull();
    expect(page.root.textContent).toContain('Flie has no limits for this region');
    await page.press('Add a date for Yard in Aalst (demo)');
    page.type('check-y1-kind', 'declaration');
    page.type('check-y1-lastOn', '2017-03-01');
    const sent = await page.submit('check-y1-kind', 'POST', '/premise-checks');
    expect(sent).toMatchObject({ premiseId: 'y1', kind: 'declaration', nextOn: '2027-03-01' });
  });
});

describe('PremiseFire (BC120)', () => {
  it('says "not known" where nothing is recorded, and never "missing"', async () => {
    const page = await render(PremiseFire, {
      '/own-premises': list(YARD),
      '/premise-checks': list(check({ lastOn: '2026-03-10', nextOn: '2027-03-10' })),
    });
    expect(page.text('[data-next-drill]')).toContain('Last exercise: not known.');
    expect(page.text('[data-check]')).toContain('Check by ');
    expect(page.root.querySelectorAll('[data-part]')).toHaveLength(11);
    expect(page.text('[data-part="advice"]')).toContain('Where it is: not known');
    expect(page.root.textContent).not.toMatch(/missing/i);
  });

  it('takes a part that is not for us out of the list, and prints a report without names', async () => {
    const page = await render(PremiseFire, {
      '/own-premises': list(YARD),
      '/fire-parts': list({
        id: 'f1',
        version: 1,
        premiseId: 'y1',
        part: 'derogations',
        keptAt: null,
        updatedOn: null,
        notForUs: 'We never asked for one',
      }),
      '/fire-drills': list({
        id: 'd1',
        version: 1,
        premiseId: 'y1',
        heldOn: '2026-05-05',
        minutes: 4,
        people: 12,
        findings: 'Back door was locked',
      }),
    });
    expect(page.root.querySelector('[data-part="derogations"]')).toBeNull();
    expect(page.text('[data-left]')).toContain('We never asked for one');
    page.root.querySelector<HTMLButtonElement>('[data-drill] button')?.click();
    await settle(page.fixture);
    const report = page.text('.office-paper');
    for (const part of [YARD.name, 'Out in 4 minutes', '12 people', 'Back door was locked'])
      expect(report).toContain(part);

    await page.press('Fill in Evacuation plan');
    page.type('part-keptAt', 'Red folder (demo)');
    expect(await page.submit('part-keptAt', 'POST', '/fire-parts')).toMatchObject({
      premiseId: 'y1',
      part: 'evacuation-plan',
      keptAt: 'Red folder (demo)',
      notForUs: null,
    });
  });
});

describe('the papers of a fire file (BC120)', () => {
  it('go with a part that is recorded, and stay to remove on one that is not for us', async () => {
    const part = (id: string, name: string, over: object) => ({
      ...{ id, version: 1, premiseId: 'y1', part: name, keptAt: null, updatedOn: null },
      ...{ notForUs: null, ...over },
    });
    const file = (id: string, partId: string) => ({
      ...{ id, partId, contentType: 'application/pdf', sizeBytes: 2048 },
      addedAt: '2026-05-05T08:00:00.000Z',
    });
    const page = await render(PremiseFire, {
      '/own-premises': list(YARD),
      '/fire-parts': list(
        part('f1', 'evacuation-plan', { keptAt: 'Red folder (demo)' }),
        part('f2', 'derogations', { notForUs: 'Rented out' }),
      ),
      '/fire-part-files': { files: [file('a', 'f1'), file('b', 'f2')], ready: true },
    });
    const links = (at: string): (string | null)[] =>
      [...page.root.querySelectorAll(`${at} [data-paper-file] a`)].map((one) =>
        one.getAttribute('href'),
      );
    expect(links('[data-part="evacuation-plan"]')).toEqual(['/api/v1/fire-parts/f1/files/a']);
    expect(links('[data-left]')).toEqual(['/api/v1/fire-parts/f2/files/b']);
    // Only the part that is kept takes another paper.
    expect(page.root.querySelectorAll('input[type=file]')).toHaveLength(1);
    expect(
      page.root.querySelector('[data-part="evacuation-plan"] input[type=file]'),
    ).not.toBeNull();
  });
});

describe('PayDays (BC105)', () => {
  it('starts with every line off, and switches one on from today', async () => {
    const page = await render(PayDays, {});
    expect(page.root.querySelectorAll('[aria-pressed="false"]')).toHaveLength(5);
    expect(page.root.querySelector('[data-pay-day]')).toBeNull();
    await page.press('Remind me of Social security advance');
    page.http.expectOne({ method: 'POST', url: '/api/v1/pay-lines' }).flush({});
    await page.answer();
    expect(page.text('[role="status"]')).toContain('Flie now reminds you');
  });

  it('tells whom to ask about a late day, and ticks it with the amount', async () => {
    const late = shiftDays(TODAY, -3);
    const record = {
      id: 'p1',
      version: 2,
      kind: 'plan',
      dueOn: late,
      amountCents: 50_000,
      outcome: null,
      doneOn: null,
      note: null,
    };
    const page = await render(PayDays, { '/pay-days': list(record) });
    expect(page.text('[data-ask]')).toContain('Ask whoever agreed the plan');
    expect(page.root.textContent).not.toMatch(/debtor/i);
    const name = page.text('[data-pay-day] .row-title').replace(' Day passed', '');
    await page.press(`Tick ${name}`);
    const sent = await page.submit('pay-outcome', 'PUT', '/pay-days/p1');
    expect(sent).toEqual({
      kind: 'plan',
      dueOn: late,
      amountCents: 50_000,
      note: null,
      outcome: 'done',
      doneOn: TODAY,
      version: 2,
    });
  });

  it('adds each instalment once, also after a failure half way', async () => {
    const page = await render(PayDays, {});
    page.type('plan-dueOn', '2027-01-15');
    page.type('plan-count', '2');
    const send = async () => {
      page.fixture.detectChanges();
      page.root.querySelector('#plan-count')?.closest('form')?.dispatchEvent(new Event('submit'));
      await settle(page.fixture);
    };
    const next = () => page.http.expectOne({ method: 'POST', url: '/api/v1/pay-days' });
    await send();
    const first = next();
    first.flush({});
    await settle(page.fixture);
    next().flush(null, { status: 500, statusText: 'Synthetic' });
    await page.answer();
    await send();
    const again = next();
    expect(again.request.body).toEqual(first.request.body);
    expect(again.request.body).toMatchObject({ kind: 'plan', dueOn: '2027-01-15' });
    again.flush({});
    await settle(page.fixture);
    const second = next();
    expect(second.request.body).toMatchObject({ dueOn: '2027-02-15' });
    second.flush({});
    await page.answer();
    expect(page.text('[role="status"]')).toContain('Saved.');
  });

  it('makes a sheet of what customers kept back, only when asked', async () => {
    const page = await render(PayDays, {
      '/customer-payments': {
        enabled: true,
        years: 7,
        truncated: false,
        invoices: [
          {
            number: '2026-14',
            billToName: 'Example Builder (demo)',
            entries: [{ kind: 'withheld', happenedOn: '2026-05-02', amountCents: 35_000 }],
          },
        ],
      },
    });
    expect(page.root.querySelector('.office-paper')).toBeNull();
    await page.press('Make the sheet');
    await page.answer();
    const sheet = page.text('.office-paper');
    for (const part of [
      '2026-14',
      'Example Builder (demo)',
      '€350.00',
      'The RSZ',
      'RSVZ',
      'FPS Finance',
    ])
      expect(sheet).toContain(part);
  });
});

describe('HeadcountPage (BC115)', () => {
  it('is a link to the company choices while it is off', async () => {
    const page = await render(HeadcountPage, {
      '/headcount-ticks': { enabled: false, records: [] },
      '/headcount': { enabled: false, average: 0, today: 0, limits: [] },
    });
    expect(page.root.textContent).toContain('This estimate is switched off.');
    expect(page.root.querySelector('[data-average]')).toBeNull();
  });

  it('shows the lines of 20 near 20, always as an estimate, and ticks one', async () => {
    const page = await render(HeadcountPage, { '/headcount': COUNTED });
    expect(page.text('[data-average]')).toBe('Average over the last year: about 19.4 people');
    expect(page.text('[data-limit="20"]')).toBe('20 people: near.');
    expect(page.root.textContent).toContain('This is an estimate');
    expect(page.root.querySelectorAll('[data-line]')).toHaveLength(2);
    await page.press('Tick Prevention adviser');
    const sent = await page.submit('tick-outcome', 'POST', '/headcount-ticks');
    expect(sent).toMatchObject({ line: 'own-adviser', outcome: 'done', doneOn: TODAY });
  });

  it('keeps a ticked line when the company is below again', async () => {
    const page = await render(HeadcountPage, {
      '/headcount': {
        ...COUNTED,
        limits: COUNTED.limits.map((one) => ({ ...one, state: 'below' })),
      },
      '/headcount-ticks': list({
        id: 't1',
        version: 1,
        line: 'committee',
        outcome: 'not-needed',
        doneOn: '2026-05-05',
        note: null,
      }),
    });
    expect(page.root.querySelectorAll('[data-line]')).toHaveLength(1);
    expect(page.text('[data-line="committee"]')).toContain('Not needed');
  });
});

describe('the office year', () => {
  it('shows the days of buildings and payments beside its own lines', async () => {
    const page = await render(OfficeYear, {
      '/own-premises': list(YARD),
      '/premise-checks': list(check({ lastOn: `${YEAR}-01-01`, nextOn: `${YEAR}-12-31` })),
      '/pay-days': list({
        id: 'p1',
        version: 1,
        kind: 'other',
        dueOn: `${YEAR}-01-02`,
        amountCents: null,
        outcome: null,
        doneOn: null,
        note: null,
      }),
      '/headcount': COUNTED,
    });
    const days = [...page.root.querySelectorAll('[data-company-day]')].map((one) =>
      one.textContent.replace(/\s+/g, ' ').trim(),
    );
    expect(days).toHaveLength(2);
    expect(days[0]).toContain('Other payment');
    expect(days[1]).toContain('Yard in Aalst (demo): Extinguishers');
    expect(page.text('[data-near]')).toContain('near or above 20 people');
  });

  it('shows this year also what is due soon in the next one', async () => {
    const soon = shiftDays(TODAY, 5);
    const page = await render(OfficeYear, {
      '/headcount': COUNTED,
      '/pay-days': list({
        id: 'p1',
        version: 1,
        kind: 'plan',
        dueOn: soon,
        amountCents: null,
        outcome: null,
        doneOn: null,
        note: null,
      }),
    });
    expect(page.root.querySelectorAll('[data-company-day]')).toHaveLength(1);
    await page.press(`Back to ${String(Number(YEAR) - 1)}`);
    expect(page.root.querySelectorAll('[data-company-day]')).toHaveLength(0);
  });
});
