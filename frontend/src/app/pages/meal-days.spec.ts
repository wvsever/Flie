import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday } from '../shared/today';
import { monthsOf, quarterToCorrect } from '../shared/meal-days';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { quarterOf, shiftQuarter } from './contract-quarters';
import { MealDays } from './meal-days';

// BC35, ADR 0118 amendment; synthetic data.
const AN = '11111111-1111-4111-8111-111111111111';
const today = localToday('Europe/Brussels');
/** The quarter the page opens on, whatever day the test runs. */
const current = quarterToCorrect(today) ?? quarterOf(today);

describe('MealDays', () => {
  let fixture: ComponentFixture<MealDays>;
  let http: HttpTestingController;
  let root: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(MealDays);
    root = fixture.nativeElement as HTMLElement;
    await settle(fixture);
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  const path = (month: string) => `/api/v1/payroll/worked-days?month=${month}`;
  async function answer(quarter: string, days = 1): Promise<void> {
    for (const month of monthsOf(quarter))
      http.expectOne(path(month)).flush({
        month,
        days: Array.from({ length: days }, (_, n) => ({
          workerId: AN,
          date: `${month}-0${String(n + 1)}`,
          minutes: 480,
          waiting: false,
        })),
        people: [
          {
            workerId: AN,
            workerName: 'An Example (demo)',
            employer: 'own',
            startsOn: '2020-01-01',
            endsOn: null,
          },
        ],
      });
    await settle(fixture);
  }
  /** The lists are unreadable here, as without a key: the count still shows. */
  async function lists(): Promise<void> {
    for (const list of ['/student-contracts', '/flexi-jobs', '/worker-categories'])
      http.expectOne(`/api/v1${list}`).flush(null, { status: 503, statusText: 'x' });
    await settle(fixture);
  }
  const press = async (text: string): Promise<void> => {
    must(
      [...root.querySelectorAll('button')].find((one) => one.textContent.includes(text)),
    ).click();
    await settle(fixture);
  };
  const type = async (id: string, value: string): Promise<void> => {
    const input = must(root.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#${id}`));
    input.value = value;
    input.dispatchEvent(new Event('input'));
    await settle(fixture);
  };

  it('counts the quarter, and by hours only once both figures are there', async () => {
    await answer(current, 2);
    await lists();
    const row = must(root.querySelector(`[data-worker="${AN}"]`));
    expect(row.textContent).toContain('Days worked: 6');
    expect(row.querySelector('[data-note="unknown-staff"]')).not.toBeNull();
    await type('meal-daily', '12');
    expect(row.querySelector('[data-by-hours]')).toBeNull();
    await type('meal-maximum', '65');
    expect(row.querySelector('[data-by-hours]')?.textContent).toContain('4');
    await type('meal-daily', '0');
    expect(row.querySelector('[data-by-hours]')).toBeNull();
  });

  it('drops the answer of a quarter that is no longer chosen', async () => {
    await press('Previous quarter');
    const previous = shiftQuarter(current, -1);
    await answer(current, 3);
    await lists();
    expect(root.querySelector('[data-worker]')).toBeNull();
    await answer(previous, 1);
    expect(root.textContent).toContain('Days worked: 3');
  });

  it('compares the quarter with a pasted list, and forgets it for another quarter', async () => {
    await answer(current, 2);
    await lists();
    const line = () => root.querySelector('[data-given]')?.textContent;
    expect(line()).toBeUndefined();
    await type('meal-given', 'Example An (demo) 6');
    expect(line()).toBe('Vouchers given: 6. That matches.');
    expect(root.querySelector('[data-different]')?.textContent).toContain(': 0');
    await type('meal-given', 'An Example (demo) 7\nBo 2');
    expect(line()).toBe('Vouchers given: 7. That is 1 too many.');
    expect(root.querySelector('[data-unread]')?.textContent).toContain('Bo 2');
    await type('meal-daily', '8');
    await type('meal-maximum', '5');
    expect(line()).toBe('Vouchers given: 7. That is 2 too many.');
    await type('meal-given', 'An Example (demo) 4');
    expect(line()).toBe('Vouchers given: 4. That is 1 too few.');
    await type('meal-given', 'Bo 2');
    expect(line()).toBe('Not in the list of vouchers given.');
    await press('Previous quarter');
    await answer(shiftQuarter(current, -1), 1);
    expect(line()).toBeUndefined();
    expect(must(root.querySelector<HTMLTextAreaElement>('#meal-given')).value).toBe('');
  });

  it('shows why nothing could be read', async () => {
    const [first, ...others] = monthsOf(current);
    http.expectOne(path(must(first))).flush(null, { status: 500, statusText: 'x' });
    for (const month of others) http.expectOne(path(month)).flush({ month, days: [], people: [] });
    await lists();
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    expect(root.textContent).not.toContain('Loading');
  });
});
