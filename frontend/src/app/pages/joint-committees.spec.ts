import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { JointCommittees } from './joint-committees';

// BC29, ADR 0050: the joint committee per staff group, from a date; synthetic values.
const PATH = '/api/v1/joint-committees';
const pc124 = {
  id: '44444444-4444-4444-8444-444444444444',
  staffGroup: 'manual',
  committee: '124',
  startsOn: '2026-01-01',
};

describe('JointCommittees (BC29)', () => {
  let fixture: ComponentFixture<JointCommittees>;
  let http: HttpTestingController;

  const open = async (committees: unknown[]): Promise<void> => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(JointCommittees);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne(PATH).flush({ committees });
    await settle(fixture);
  };

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const today = (group: string): string =>
    root().querySelector(`[aria-label="In force today"] li[data-group="${group}"]`)?.textContent ??
    '';

  it('shows each staff group today, and names PC 200 as usual for other staff', async () => {
    await open([pc124]);
    expect(today('manual')).toContain('Manual workers: joint committee 124, since');
    expect(today('other')).toContain(
      'Other staff: not recorded. Your social secretariat knows the committee it uses.',
    );
    expect(today('other')).toContain(
      'normally joint committee 200; your social secretariat confirms it.',
    );
    // The helper quotes the scope articles and names 200 as usual for office staff (15 December 2026).
    expect(root().textContent).toContain('royal decree of 13 March 1985');
    expect(root().textContent).toContain(
      'For white-collar staff of a construction company this is normally joint committee 200',
    );
  });

  it('warns that construction notes may not fit manual workers under another committee', async () => {
    await open([{ ...pc124, committee: '111' }]);
    expect(today('manual')).toContain('may not apply to these workers');
  });

  it('records a value from a date and explains a taken date', async () => {
    await open([]);
    const type = (id: string, value: string): void => {
      const element = root().querySelector<HTMLInputElement>(`#${id}`);
      if (element === null) throw new Error(id);
      element.value = value;
      element.dispatchEvent(new Event('input'));
    };
    const submit = async (): Promise<void> => {
      root().querySelector<HTMLFormElement>('form')?.dispatchEvent(new Event('submit'));
      await settle(fixture);
    };
    type('committee-number', ' 124 ');
    type('committee-from', '2026-01-01');
    await submit();
    const request = http.expectOne(PATH);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      id: expect.any(String) as string,
      staffGroup: 'manual',
      committee: '124',
      startsOn: '2026-01-01',
    });
    request.flush({ committee: pc124 }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne(PATH).flush({ committees: [pc124] });
    await settle(fixture);
    expect(root().querySelector('[role="status"]')?.textContent).toContain(
      'Manual workers · joint committee 124 recorded.',
    );

    type('committee-number', '');
    await submit();
    http
      .expectOne(PATH)
      .flush({ reason: 'date-taken', status: 409 }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http.expectOne(PATH).flush({ committees: [pc124] });
    await settle(fixture);
    expect(root().querySelector('[role="alert"]')?.textContent).toContain(
      'already has a value from that date',
    );
  });
});
