import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { WorkingTimeNotes } from './working-time-notes';

// BC22, ADR 0044: notes on one worker's week, worked out in the browser; synthetic entries.
const entry = (type: string, occurredAt: string) => ({
  id: crypto.randomUUID(),
  type,
  occurredAt,
  worksiteId: null,
  origin: 'recorded',
});

describe('WorkingTimeNotes (BC22)', () => {
  let fixture: ComponentFixture<WorkingTimeNotes>;
  let http: HttpTestingController;

  async function render(current: object[], before: object[] | 'not-found'): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(WorkingTimeNotes);
    fixture.componentRef.setInput('workerId', 'w-robin');
    fixture.componentRef.setInput('week', '2027-01-04');
    fixture.detectChanges();
    await settle(fixture);
    http
      .expectOne('/api/v1/timesheets/entries?workerId=w-robin&week=2027-01-04')
      .flush({ entries: current, voided: [] });
    const previous = http.expectOne('/api/v1/timesheets/entries?workerId=w-robin&week=2026-12-28');
    if (before === 'not-found')
      previous.flush({ error: 'not-found' }, { status: 404, statusText: 'Not Found' });
    else previous.flush({ entries: before, voided: [] });
    await settle(fixture);
    await settle(fixture);
    return fixture.nativeElement as HTMLElement;
  }

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('names short rest, Sunday work and its catch-up rest, and blocks nothing', async () => {
    const root = await render(
      [
        // Tuesday 13:00–22:00 with a break, Wednesday 07:00–12:00 (Brussels, UTC+1).
        entry('start', '2027-01-05T12:00:00Z'),
        entry('break', '2027-01-05T16:00:00Z'),
        entry('resume', '2027-01-05T16:30:00Z'),
        entry('stop', '2027-01-05T21:00:00Z'),
        entry('start', '2027-01-06T06:00:00Z'),
        entry('stop', '2027-01-06T11:00:00Z'),
        // Sunday 08:00–13:00.
        entry('start', '2027-01-10T07:00:00Z'),
        entry('stop', '2027-01-10T12:00:00Z'),
      ],
      'not-found',
    );
    const kinds = [...root.querySelectorAll('[data-note]')].map((li) =>
      li.getAttribute('data-note'),
    );
    expect(kinds).toEqual(['day-normal', 'short-rest', 'sunday', 'night']);
    expect(root.textContent).toContain('9:00 of rest before the first start');
    expect(root.textContent).toContain('a full day of catch-up rest is due by Saturday 16 January');
    expect(root.querySelector('button')).toBeNull();
  });

  it('says there is nothing to note for an ordinary week', async () => {
    const root = await render(
      [entry('start', '2027-01-05T07:00:00Z'), entry('stop', '2027-01-05T11:00:00Z')],
      [],
    );
    expect(root.textContent).toContain('No notes for this week.');
  });
});
