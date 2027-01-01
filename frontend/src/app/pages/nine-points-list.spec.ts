import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { Employer, Worker } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { localToday, shiftDays } from '../shared/today';
import { API, render } from '../testing/office-page';
import { settle } from '../testing/settle';
import { NinePointsList } from './nine-points-list';
import { commissionUntil, outsiders } from './nine-points-rules';

// BC85, ADR 0212 amendment; synthetic people.
const worker = (
  id: string,
  employerId: string,
  over: Record<string, unknown> = {},
  engagement: Record<string, unknown> = {},
) => ({
  id,
  displayName: id,
  userId: null,
  active: true,
  erased: false,
  version: 1,
  engagements: [
    {
      id: `e-${id}`,
      workerId: id,
      employerId,
      startsOn: '2026-03-01',
      endsOn: null,
      ...engagement,
    },
  ],
  ...over,
});
const EMPLOYERS = [
  { id: 'own', displayName: 'Us', ownCompany: true, temporaryAgency: false },
  { id: 'tia', displayName: 'Tia Tiles', ownCompany: false, temporaryAgency: false },
  { id: 'agency', displayName: 'Agency', ownCompany: false, temporaryAgency: true },
];
const answers = (id: string, answeredOn: string, startsOn = '2026-03-01') => ({
  id: `r-${id}`,
  engagementId: `e-${id}`,
  answeredOn,
  startsOn,
});

describe('people from another company', () => {
  const list = (
    workers: readonly object[],
    saved: readonly ReturnType<typeof answers>[] = [],
  ): string[] =>
    outsiders(workers as Worker[], EMPLOYERS as unknown as Employer[], saved, '2026-12-01').map(
      ({ name }) => name,
    );

  it('leaves out own workers, agency workers and who has left', () => {
    expect(
      list([
        worker('Tom', 'own'),
        worker('Ada', 'agency'),
        worker('Left', 'tia', {}, { endsOn: '2026-11-30' }),
        worker('Archived', 'tia', { active: false }),
        worker('Erased', 'tia', { erased: true }),
        worker('Last day', 'tia', {}, { endsOn: '2026-12-01' }),
        worker('Later', 'tia', {}, { startsOn: '2027-02-01' }),
      ]),
    ).toEqual(['Last day', 'Later']);
  });

  it('puts who has no answers first, then the oldest answers', () => {
    const all = ['Cas', 'Bo', 'Ann', 'Dia'].map((name) => worker(name, 'tia'));
    const saved = [answers('Ann', '2026-11-01'), answers('Cas', '2026-04-10')];
    expect(list(all, saved)).toEqual(['Bo', 'Dia', 'Cas', 'Ann']);
  });

  it('counts the year of the commission from the start that the office corrected', () => {
    const [one] = outsiders(
      [worker('Ann', 'tia')] as unknown as Worker[],
      EMPLOYERS as unknown as Employer[],
      [answers('Ann', '2026-04-10', '2026-02-01')],
      '2026-12-01',
    );
    expect(one?.commissionUntil).toBe('2027-01-31');
  });
});

describe('NinePointsList', () => {
  const today = localToday('Europe/Brussels');
  const startsOn = shiftDays(today, -30);
  const open = (saved: object) =>
    render(
      NinePointsList,
      [
        '/workers',
        {
          workers: [
            worker('Tia Tiler', 'tia', {}, { startsOn }),
            worker('Ray Roofer', 'tia', {}, { startsOn: '2020-03-01' }),
          ],
        },
      ],
      ['/employers', { employers: EMPLOYERS }],
      ['/nine-points', saved],
    );
  const rows = (root: HTMLElement): string[] =>
    [...root.querySelectorAll('[data-outsider]')].map((row) =>
      row.textContent.replace(/\s+/g, ' ').trim(),
    );

  it('names who has answers, and until when the commission can be asked', async () => {
    const page = await open({
      enabled: true,
      records: [answers('Tia Tiler', '2026-04-10', startsOn)],
    });
    const day = (date: string): string => TestBed.inject(I18n).formatLocalDate(date);
    const [first, second] = rows(page.root);
    expect(first).toContain('Ray Roofer');
    expect(first).toContain('No saved answers.');
    expect(first).toContain('the year after the start ended on 28 Feb 2021');
    expect(second).toContain('Answers of 10 Apr 2026.');
    expect(second).toContain(`until ${day(commissionUntil(startsOn))}`);
    expect(page.root.querySelector('[data-outsider] a')?.getAttribute('href')).toBe(
      '/workers/nine-points/e-Ray%20Roofer',
    );
    expect(page.root.querySelector('[role=note]')).toBeNull();
  });

  it('does not say that answers are missing when the company keeps none', async () => {
    const page = await open({ enabled: false, records: [] });
    expect(page.text('[role=note]')).toContain('does not keep the answers');
    expect(page.text()).not.toContain('No saved answers.');
    expect(rows(page.root)).toHaveLength(2);
  });

  it('still lists the people when the answers cannot be read', async () => {
    const page = await render(
      NinePointsList,
      ['/workers', { workers: [worker('Tia Tiler', 'tia')] }],
      ['/employers', { employers: EMPLOYERS }],
    );
    TestBed.inject(HttpTestingController)
      .expectOne(`${API}/nine-points`)
      .flush({ reason: 'personal-data-key-missing' }, { status: 503, statusText: 'Unavailable' });
    await settle(page.fixture);
    expect(page.text('[role=alert]')).toContain('could not be read');
    expect(rows(page.root)).toHaveLength(1);
    expect(page.text()).not.toContain('No saved answers.');
  });
});
