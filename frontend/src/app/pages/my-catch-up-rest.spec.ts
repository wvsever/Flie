import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { MyCatchUpRest } from './my-catch-up-rest';

// BC22, ADR 0044 amendment of 24 December 2026: a worker's own catch-up rest; synthetic data.
const H = 3_600_000;
const NONE = [0, 0, 0, 0, 0, 0, 0];
const sundayWork = (hours: number) => [0, 0, 0, 0, 0, 0, hours * H];

describe('MyCatchUpRest (BC22)', () => {
  let fixture: ComponentFixture<MyCatchUpRest>;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(MyCatchUpRest);
    fixture.detectChanges();
  });

  afterEach(() => {
    http.verify();
  });

  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  async function answer(body: object): Promise<string[]> {
    http.expectOne('/api/v1/me/catch-up-rest').flush({
      enabled: true,
      today: '2026-06-16',
      weeks: [],
      restDays: [],
      holidays: [],
      ...body,
    });
    await settle(fixture);
    return [...root().querySelectorAll('[data-rest]')].map((row) => row.textContent.trim());
  }

  it('shows rest still owed and rest planned ahead, and leaves out rest already taken', async () => {
    const rows = await answer({
      weeks: [
        { monday: '2026-06-01', dailyMs: sundayWork(5) },
        { monday: '2026-06-08', dailyMs: sundayWork(3) },
        { monday: '2026-06-15', dailyMs: NONE },
      ],
      // The Sunday of 7 June was made good on 9 June.
      restDays: ['2026-06-09'],
    });
    expect(rows).toHaveLength(1);
    expect(rows[0]).toContain('14 June');
    expect(rows[0]).toContain('3:00');
    expect(rows[0]).toContain('20 June');
    expect(root().textContent).toContain('Ask the office');
  });

  it('names the rest day the office planned', async () => {
    const rows = await answer({
      weeks: [
        { monday: '2026-06-08', dailyMs: sundayWork(6) },
        { monday: '2026-06-15', dailyMs: NONE },
      ],
      restDays: ['2026-06-18'],
    });
    expect(rows).toHaveLength(1);
    expect(rows[0]).toContain('Rest day planned on Thursday 18 June');
  });

  it('says when only half of the full day owed is planned', async () => {
    const rows = await answer({
      weeks: [{ monday: '2026-06-08', dailyMs: sundayWork(6) }],
      restDays: ['2026-06-18'],
      halfRestDays: ['2026-06-18'],
    });
    expect(rows).toHaveLength(1);
    expect(rows[0]).toContain('a full day of catch-up rest by Saturday 20 June');
    expect(rows[0]).toContain('Only half a day of rest is planned, on Thursday 18 June');
  });

  it('stays hidden while the company does not show it, with nothing owed and offline', async () => {
    expect(await answer({ enabled: false })).toEqual([]);
    expect(root().querySelector('section')).toBeNull();

    const quiet = TestBed.createComponent(MyCatchUpRest);
    quiet.detectChanges();
    http.expectOne('/api/v1/me/catch-up-rest').error(new ProgressEvent('error'));
    await settle(quiet);
    expect((quiet.nativeElement as HTMLElement).querySelector('section')).toBeNull();
  });
});
