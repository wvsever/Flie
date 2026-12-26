import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { SiteInspection } from './site-inspection';

const URL = '/api/v1/worksites/s1/inspection-dossiers';

describe('SiteInspection', () => {
  let fixture: ComponentFixture<SiteInspection>;
  let http: HttpTestingController;
  let root: HTMLElement;
  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  const submit = () => root.querySelector('form')?.dispatchEvent(new Event('submit'));

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SiteInspection);
    fixture.componentRef.setInput('id', 's1');
    fixture.detectChanges();
    http.expectOne('/api/v1/worksites/s1').flush({ id: 's1', label: 'Harbour' });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  });
  afterEach(() => {
    fixture.destroy();
  });

  it('asks for the chosen inspection and shows what is open, the hours and what is outside', async () => {
    submit();
    const request = http.expectOne({ method: 'POST', url: URL });
    expect(request.request.body).toMatchObject({ inspector: 'social' });
    request.flush({
      worksiteId: 's1',
      inspector: 'social',
      from: '2026-01-12',
      to: '2026-01-13',
      madeAt: '2026-01-14T08:00:00.000Z',
      site: { label: 'Harbour', address: 'Quay 1' },
      people: [
        {
          workerId: 'w1',
          name: 'Kim',
          active: true,
          engagements: [
            { employerId: 'e1', startsOn: '2025-01-01', endsOn: null, postingStatus: 'domestic' },
          ],
        },
      ],
      employers: [{ employerId: 'e1', name: 'Own', ownCompany: true, active: true }],
      qualifications: [],
      riskAssessments: [],
      equipment: null,
      social: {
        sessions: [
          {
            workerId: 'w1',
            startedAt: '2026-01-12T06:00:00.000Z',
            endedAt: '2026-01-12T14:30:00.000Z',
            workedMs: 8 * 3_600_000,
            breakMs: 1_800_000,
          },
        ],
        documents: [],
        declarations: [{ reference: 'SYNTH-D', startsOn: '2026-01-01', endsOn: null }],
      },
      wellBeing: null,
    });
    await settle(fixture);
    const section = (id: string): string =>
      (root.querySelector(`[aria-labelledby="${id}"]`)?.textContent ?? '').replace(/\s+/g, ' ');
    expect(section('inspection-open')).toContain('Kim: Basic safety training');
    expect(section('inspection-open')).not.toContain('Declaration of works');
    expect(section('inspection-recorded')).toContain(
      'Declaration of worksSYNTH-D · From 1 Jan 2026',
    );
    expect(root.querySelectorAll('[data-copy-on-site]')).toHaveLength(1);
    expect(section('inspection-time')).toContain('not Checkinatwork');
    expect(section('inspection-time')).toMatch(/12 Jan 2026Kim07:0015:308:00/);
    expect(section('inspection-outside')).toContain('Dimona declarations');
    expect(section('inspection-outside')).toContain('Inspection reports of cranes');

    // Another choice takes the dossier off the page.
    const kind = root.querySelector<HTMLSelectElement>('#inspection-kind');
    if (kind === null) throw new Error('no select');
    kind.value = 'well-being';
    kind.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(root.querySelector('article')).toBeNull();
    expect(text()).toContain('Leaves out hours, posting papers and insurance.');
  });

  it('words a refused period and shows no dossier', async () => {
    submit();
    http
      .expectOne({ method: 'POST', url: URL })
      .flush({ field: 'to', reason: 'too-long' }, { status: 422, statusText: 'x' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('at most 31 days');
    expect(root.querySelector('article')).toBeNull();
  });
});
