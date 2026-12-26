import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { SafetyAnswer } from '../api/models';
import { settle } from '../testing/settle';
import { PlanSafety } from './plan-safety';
import type { PlannedVisit } from './safety-rules';

// BC8 acceptance, ADR 0039: a missing or expired qualification the company requires on a site
// raises a warning on the plan; nothing here blocks the plan or the hours.

const SHIFTS: PlannedVisit[] = [
  {
    workerId: 'robin',
    workerName: 'Robin (demo)',
    worksiteId: 'harbour',
    worksiteLabel: 'Harbour Lane 12 (demo)',
    date: '2026-12-08',
  },
  {
    workerId: 'kim',
    workerName: 'Kim (demo)',
    worksiteId: 'harbour',
    worksiteLabel: 'Harbour Lane 12 (demo)',
    date: '2026-12-08',
  },
  {
    workerId: 'sam',
    workerName: 'Sam (demo)',
    worksiteId: 'harbour',
    worksiteLabel: 'Harbour Lane 12 (demo)',
    date: '2026-12-08',
  },
];

const record = (workerId: string, validUntil: string | null) => ({
  id: `q-${workerId}`,
  workerId,
  kind: 'work-at-height' as const,
  label: null,
  issuer: null,
  reference: 'SYNTH-1',
  obtainedOn: '2024-01-01',
  validUntil,
  exemptionReason: null,
  exemptionGround: null,
  withdrawnOn: null,
  version: 1,
});

describe('PlanSafety', () => {
  let fixture: ComponentFixture<PlanSafety>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(answer: SafetyAnswer): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PlanSafety);
    fixture.componentRef.setInput('shifts', SHIFTS);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/safety').flush(answer);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('shows nothing while the company requires nothing on any site', async () => {
    await render({
      requirements: [],
      temporaryMobile: [],
      firstSiteDays: [],
      profiles: [],
      qualifications: [record('robin', '2020-01-01')],
    });
    expect(root.textContent.trim()).toBe('');
  });

  it('warns for a missing and an expired qualification, not for a valid one', async () => {
    await render({
      requirements: [{ worksiteId: 'harbour', kinds: ['work-at-height'], version: 1 }],
      temporaryMobile: [],
      firstSiteDays: [],
      profiles: [],
      qualifications: [record('robin', '2026-06-30'), record('sam', null)],
    });
    const warnings = [...root.querySelectorAll('.warning')].map((li) => li.textContent);
    expect(warnings).toHaveLength(2);
    expect(warnings.join()).toContain('Robin (demo) at Harbour Lane 12 (demo)');
    expect(warnings.join()).toContain('Working at height: ended on');
    expect(warnings.join()).toContain('Kim (demo) at Harbour Lane 12 (demo)');
    expect(warnings.join()).toContain('Working at height: not recorded');
    expect(warnings.join()).not.toContain('Sam');
    expect(root.textContent).toContain('A warning never blocks the plan or the hours worked.');
    // Nothing is written: a warning offers the dossier, never a block.
    expect(root.querySelector('button')).toBeNull();
    expect(root.querySelector('a[href="/dossier#worker-kim"]')?.textContent).toContain(
      'Record it for Kim (demo) in the dossier',
    );
  });

  it('says a gap once for the planned days it covers', async () => {
    const days = ['2026-12-08', '2026-12-09', '2026-12-10'].map((date) => ({
      workerId: 'kim',
      workerName: 'Kim (demo)',
      worksiteId: 'harbour',
      worksiteLabel: 'Harbour Lane 12 (demo)',
      date,
    }));
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PlanSafety);
    fixture.componentRef.setInput('shifts', days);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/safety').flush({
      requirements: [{ worksiteId: 'harbour', kinds: ['work-at-height'], version: 1 }],
      temporaryMobile: [],
      firstSiteDays: [],
      profiles: [],
      qualifications: [],
    });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
    const warnings = [...root.querySelectorAll('.warning')].map((li) => li.textContent);
    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toContain('Kim (demo) at Harbour Lane 12 (demo): 3 planned days,');
  });

  it('asks once per worker and site about the training where a product needs it', async () => {
    const training = (workerId: string, validUntil: string) => ({
      ...record(workerId, validUntil),
      kind: 'diisocyanate-training' as const,
      trainingLevel: 'general' as const,
    });
    await render({
      requirements: [],
      temporaryMobile: [],
      firstSiteDays: [],
      profiles: [],
      qualifications: [training('robin', '2026-12-07'), training('sam', '2028-12-31')],
      diisocyanateProducts: [
        { worksiteId: 'harbour', name: 'PU foam (demo)' },
        { worksiteId: 'harbour', name: 'Glue (demo)' },
        { worksiteId: 'yard', name: 'Coating (demo)' },
      ],
    });
    const kim = SHIFTS[1];
    if (kim === undefined) throw new Error('no shift');
    fixture.componentRef.setInput('shifts', [...SHIFTS, kim, { ...kim, date: '2026-12-10' }]);
    await settle(fixture);
    const notes = [...root.querySelectorAll('[data-training]')].map((li) => li.textContent);
    expect(notes).toHaveLength(2);
    expect(notes[0]).toContain('Robin (demo) at Harbour Lane 12 (demo) on');
    expect(notes[0]).toContain('PU foam (demo), Glue (demo): whoever works with it');
    expect(notes[1]).toContain('Kim (demo) at Harbour Lane 12 (demo): 2 planned days,');
    expect(root.textContent).not.toContain('Coating');
    // The card about the company's own requirements stays away.
    expect(root.querySelector('#plan-safety-heading')).toBeNull();
    expect(root.querySelector('button')).toBeNull();
  });
});
