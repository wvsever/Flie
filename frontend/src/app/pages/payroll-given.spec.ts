import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { I18n } from '../i18n/i18n.service';
import { buildPayrollFile } from '../shared/payroll';
import { REFERENCE_WEEK } from '../testing/payroll-week';
import { settle } from '../testing/settle';
import { PayrollGivenMark } from './payroll-given';
import { givenOfWeek, notGiven, weeksEndingIn, type GivenWeek } from './payroll-given-rules';

// BC53, ADR 0199; synthetic people.
const ANA = '00000000-0000-4000-8000-00000000000a';
const BO = '00000000-0000-4000-8000-00000000000b';
const WEEK = REFERENCE_WEEK.week;
const APPROVALS = givenOfWeek(REFERENCE_WEEK, buildPayrollFile(REFERENCE_WEEK).lines);
const given = (workerId: string, overrides: Partial<GivenWeek> = {}): GivenWeek => ({
  workerId,
  weekStart: WEEK,
  approvedAt: APPROVALS.find((one) => one.workerId === workerId)?.approvedAt ?? null,
  givenAt: null,
  givenBefore: null,
  ...overrides,
});

describe('weeks given to payroll', () => {
  it('takes the approved weeks in the file, not leave alone and not what waits', () => {
    expect(APPROVALS.map((one) => one.workerId)).toEqual([ANA, BO]);
    expect(givenOfWeek(REFERENCE_WEEK, [{ workerId: BO }])).toHaveLength(1);
  });

  it('marks a week with the file in which it ends', () => {
    const ending = (from: string, to: string): number =>
      weeksEndingIn({ from, to }, [REFERENCE_WEEK]).length;
    // The week runs from Monday 1 to Sunday 7 June.
    expect(ending('2026-06-01', '2026-06-06')).toBe(0);
    expect(ending('2026-06-01', '2026-06-07')).toBe(2);
    expect(ending('2026-06-07', '2026-06-21')).toBe(2);
    expect(ending('2026-06-08', '2026-06-21')).toBe(0);
  });

  it('lists weeks without a mark only from the first week the company marked', () => {
    const weeks = [
      given(ANA, { weekStart: '2026-05-25' }),
      given(ANA),
      given(ANA, { weekStart: '2026-06-08', givenAt: '2026-06-16T08:00:00.000Z' }),
      given(ANA, { weekStart: '2026-06-15', approvedAt: null }),
    ];
    expect(notGiven(null, weeks)).toEqual([]);
    expect(notGiven(WEEK, weeks)).toEqual([WEEK]);
  });
});

describe('PayrollGivenMark', () => {
  let fixture: ComponentFixture<PayrollGivenMark>;
  let http: HttpTestingController;
  let root: HTMLElement;
  afterEach(() => {
    http.verify();
  });
  async function render(week: string | null): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    await TestBed.inject(I18n).loadPages();
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PayrollGivenMark);
    fixture.componentRef.setInput('week', week);
    fixture.componentRef.setInput('approvals', APPROVALS);
    fixture.componentRef.setInput(
      'names',
      new Map(REFERENCE_WEEK.workers.map((worker) => [worker.workerId, worker.workerName])),
    );
    fixture.detectChanges();
    root = fixture.nativeElement as HTMLElement;
  }
  async function marks(weeks: GivenWeek[]): Promise<void> {
    http.expectOne(`/api/v1/payroll/given?week=${WEEK}`).flush({ since: WEEK, weeks });
    await settle(fixture);
  }
  const button = (label: string): HTMLButtonElement | undefined =>
    [...root.querySelectorAll('button')].find((one) => one.textContent.trim().startsWith(label));

  it('marks what is still open and takes the mark away', async () => {
    await render(WEEK);
    await marks([given(ANA, { givenAt: '2026-06-09T08:00:00.000Z' }), given(BO)]);
    expect(root.textContent).toContain('1 of the 2 approved weeks');
    expect(root.textContent).toContain('Not marked: Bo Example.');
    button('Mark this week')?.click();
    const post = http.expectOne('/api/v1/payroll/given');
    expect(post.request.body).toEqual({ given: true, approvals: [APPROVALS[1]] });
    post.flush({ given: true, count: 1 });
    await settle(fixture);
    const all = [ANA, BO].map((id) => given(id, { givenAt: '2026-06-09T08:00:00.000Z' }));
    await marks(all);
    expect(root.textContent).toContain('2 of the 2 approved weeks');
    expect(root.textContent).toContain('Marked as given to payroll.');
    expect(button('Mark this week')).toBeUndefined();
    button('Take the mark away')?.click();
    const undo = http.expectOne('/api/v1/payroll/given');
    expect(undo.request.body).toEqual({ given: false, approvals: APPROVALS });
    undo.flush(null, { status: 503, statusText: 'x' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
  });

  it('says when a week was reopened after it was given, and when a mark is refused', async () => {
    await render(WEEK);
    await marks([given(ANA, { givenBefore: '2026-06-09T08:00:00.000Z' }), given(BO)]);
    expect(root.querySelector('[data-given-changed]')?.textContent).toContain('Ana Example (');
    button('Mark this week')?.click();
    http
      .expectOne('/api/v1/payroll/given')
      .flush({ reason: 'week-changed' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('nothing was marked');
  });

  it('marks the complete weeks of a longer file once', async () => {
    await render(null);
    const mark = button('Mark as given to payroll: 2');
    mark?.click();
    http.expectOne('/api/v1/payroll/given').flush({ given: true, count: 2 });
    await settle(fixture);
    expect(mark?.disabled).toBe(true);
    expect(root.textContent).toContain('Marked as given to payroll.');
  });
});
