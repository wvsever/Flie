import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { AccidentFollowUp } from './accident-follow-up';
import { reportBy, steps, type Answers } from './accident-follow-up-rules';

const answers = (over: Partial<Answers>): Answers => ({
  outcome: 'unknown',
  onList: 'unknown',
  fourDays: false,
  ...over,
});

const away = (date: string, over: object = {}): object => ({
  workerId: 'w1',
  date,
  reason: '',
  requestId: null,
  catchUpRest: false,
  ...over,
});

describe('what follows an accident (BC8)', () => {
  it('names the steps of the Code for each answer', () => {
    expect(steps(answers({}), false)).toEqual(['inspection-maybe']);
    expect(steps(answers({ outcome: 'death', onList: 'no' }), false)).toEqual([
      'inspection-now',
      'report-ten-days',
    ]);
    expect(steps(answers({ outcome: 'permanent', onList: 'yes' }), false)).toEqual([
      'inspection-now',
      'report-ten-days',
    ]);
    // A temporary injury on the list needs the report, not the notice at once (art. I.6-3).
    expect(steps(answers({ outcome: 'listed', onList: 'yes' }), false)).toEqual([
      'report-ten-days',
    ]);
    expect(steps(answers({ outcome: 'permanent', onList: 'no' }), false)).toEqual(['not-serious']);
    expect(steps(answers({ outcome: 'permanent' }), false)).toEqual(['inspection-maybe']);
    expect(steps(answers({ outcome: 'other', fourDays: true }), false)).toEqual([
      'not-serious',
      'sheet',
    ]);
    expect(steps(answers({ outcome: 'death', fourDays: true }), true)).toEqual([
      'commuting',
      'sheet',
    ]);
    expect(reportBy('2027-01-11')).toBe('2027-01-21');
  });

  it('looks up that day only on request, and saves none of the answers', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(AccidentFollowUp);
    fixture.componentRef.setInput('accident', {
      id: 'a1',
      workerId: 'w1',
      happenedOn: '2027-01-11',
      commuting: false,
    });
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const outcome = root.querySelector<HTMLSelectElement>('#outcome-a1');
    if (outcome) outcome.value = 'death';
    outcome?.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(root.querySelector('[data-step="report-ten-days"]')?.textContent).toContain('21');
    http.verify();

    root.querySelector('button')?.click();
    http.expectOne('/api/v1/plan?from=2027-01-11&to=2027-02-10').flush({
      absences: [
        away('2027-01-13', { reason: 'Unfit' }),
        away('2027-01-12'),
        // The day itself, leave, rest and somebody else say nothing about the days unfit.
        away('2027-01-11'),
        away('2027-01-14', { requestId: 'r1' }),
        away('2027-01-15', { catchUpRest: true }),
        away('2027-01-12', { workerId: 'w2', reason: 'Other' }),
      ],
      shifts: [
        { workerId: 'w1', date: '2027-01-11', startsAt: '07:30', endsAt: '16:00' },
        { workerId: 'w2', date: '2027-01-11', startsAt: '06:00', endsAt: '14:00' },
        { workerId: 'w1', date: '2027-01-12', startsAt: '07:00', endsAt: '15:00' },
      ],
    });
    http.expectOne('/api/v1/timesheets/entries?workerId=w1&week=2027-01-11').flush({
      entries: [
        { type: 'start', occurredAt: '2027-01-11T06:28:00Z' },
        { type: 'start', occurredAt: '2027-01-12T06:30:00Z' },
      ],
    });
    http.expectOne('/api/v1/joint-committees').flush({
      committees: [{ id: 'c', staffGroup: 'manual', committee: '124', startsOn: '2026-01-01' }],
    });
    http.expectOne('/api/v1/worker-categories').flush({
      engagements: [
        { workerId: 'w1', startsOn: '2026-01-01', endsOn: null, workerCategory: 'manual' },
      ],
      manualCommittee: [],
    });
    await settle(fixture);
    const facts = [...root.querySelectorAll('[data-day] dd')].map((dd) => dd.textContent.trim());
    expect(facts.slice(0, 3)).toEqual(['07:30–16:00', 'start 07:28', '124']);
    expect(facts[3]).toMatch(/^12 Jan 2027, 13 Jan 2027 \(Unfit\)\s/);
    expect(facts[3]).toContain('not whether the accident caused them');
    http.verify();
  });
});
