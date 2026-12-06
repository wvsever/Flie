import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { WorkingTimeArrangements } from './working-time-arrangements';

// BC22, ADR 0044 amendment: the company's working-time arrangements; synthetic data.
const ANN = '11111111-1111-4111-8111-111111111111';
const week = {
  id: '22222222-2222-4222-8222-222222222222',
  kind: 'normal-week',
  workerId: null,
  startsOn: '2027-01-04',
  endsOn: null,
  weeklyMinutes: 38 * 60,
  reference: 'Work rules, office binder (demo)',
};
const saturday = {
  id: '33333333-3333-4333-8333-333333333333',
  kind: 'saturday-agreement',
  workerId: ANN,
  startsOn: '2027-01-04',
  endsOn: '2027-03-31',
  weeklyMinutes: null,
  reference: null,
};

describe('WorkingTimeArrangements (BC22)', () => {
  let fixture: ComponentFixture<WorkingTimeArrangements>;
  let http: HttpTestingController;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(WorkingTimeArrangements);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/working-time/arrangements').flush({ arrangements: [week, saturday] });
    http.expectOne('/api/v1/workers').flush({
      workers: [
        { id: ANN, displayName: 'Ann (demo)', userId: null, active: true, erased: false },
        { id: 'gone', displayName: 'Former worker 1', userId: null, active: false, erased: true },
      ],
    });
    await settle(fixture);
  });

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;

  it('lists the company week and a worker agreement with where each document is kept', () => {
    const rows = [...root().querySelectorAll('li[data-kind]')].map((li) =>
      li.querySelector('.row-title')?.textContent.trim(),
    );
    expect(rows).toEqual([
      "The company's normal week · 38:00 a week",
      'Saturday agreement · Ann (demo)',
    ]);
    expect(root().textContent).toContain('Kept: Work rules, office binder (demo)');
  });

  it('adds a Saturday agreement for a chosen worker, with its dates and no minutes', async () => {
    const select = (id: string, value: string): void => {
      const element = root().querySelector<HTMLSelectElement>(`#${id}`);
      if (element === null) throw new Error(id);
      element.value = value;
      element.dispatchEvent(new Event('change'));
    };
    const type = (id: string, value: string): void => {
      const element = root().querySelector<HTMLInputElement>(`#${id}`);
      if (element === null) throw new Error(id);
      element.value = value;
      element.dispatchEvent(new Event('input'));
    };
    select('arrangement-kind', 'saturday-agreement');
    fixture.detectChanges();
    expect(root().querySelector('#arrangement-hours')).toBeNull();
    // An erased worker cannot be chosen.
    expect(root().querySelectorAll('#arrangement-worker option')).toHaveLength(2);
    select('arrangement-worker', ANN);
    type('arrangement-from', '2027-04-01');
    type('arrangement-until', '2027-06-30');
    type('arrangement-reference', ' Signed copy in the site cabin ');
    root().querySelector<HTMLFormElement>('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);

    const request = http.expectOne('/api/v1/working-time/arrangements');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      id: expect.any(String) as string,
      kind: 'saturday-agreement',
      workerId: ANN,
      startsOn: '2027-04-01',
      endsOn: '2027-06-30',
      weeklyMinutes: null,
      reference: 'Signed copy in the site cabin',
    });
    request.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne('/api/v1/working-time/arrangements').flush({ arrangements: [week, saturday] });
    await settle(fixture);
    expect(root().querySelector('[role="status"]')?.textContent).toContain(
      'Saturday agreement added.',
    );
  });
});
