import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { KeptEvaluation, SiteCompliance } from '../api/models';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { ComplianceEvidence } from './compliance-evidence';

const inputs = {
  declarationId: 'd1',
  declarationVersion: 1,
  activity: 'construction',
  amountExclVatCents: 75_000_000,
  subcontractingLevels: null,
  ciaoStartDate: '2099-01-01',
};

const kept = (overrides: Partial<KeptEvaluation> = {}): KeptEvaluation => ({
  id: 'k1',
  worksiteId: 's1',
  date: '2026-11-29',
  evaluation: {
    obligation: 'attendance-ciaw',
    ruleVersion: 1,
    party: 'company',
    state: 'required',
    reason: 'threshold-reached',
    nextAction: 'register-ciaw-before-work',
  },
  inputs,
  status: 'pending',
  statusReference: null,
  statusBy: null,
  statusAt: null,
  recordedBy: 'u1',
  recordedAt: '2026-11-29T09:00:00.000Z',
  version: 1,
  recordedByName: 'Alex Admin',
  statusByName: null,
  stale: false,
  ...overrides,
});

const site = (rows: KeptEvaluation[]): SiteCompliance => ({
  worksiteId: 's1',
  worksiteLabel: 'Harbour Lane 12',
  people: [],
  projectId: null,
  projectLabel: null,
  inputs,
  evaluations: [
    {
      obligation: 'attendance-ciaw',
      ruleVersion: 1,
      party: 'company',
      state: 'required',
      reason: 'threshold-reached',
      nextAction: 'register-ciaw-before-work',
    },
    {
      obligation: 'attendance-ciao-construction',
      ruleVersion: 1,
      party: 'company',
      state: 'not-applicable',
      reason: 'before-ciao-start',
      nextAction: null,
    },
    {
      obligation: 'declaration-of-works',
      ruleVersion: 1,
      party: 'company',
      state: 'unknown',
      reason: 'rule-not-validated',
      nextAction: 'ask-adviser',
    },
  ],
  kept: rows,
});

describe('ComplianceEvidence', () => {
  async function render(role: 'admin' | 'supervisor', rows: KeptEvaluation[]) {
    TestBed.configureTestingModule({
      imports: [ComplianceEvidence],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    TestBed.inject(Session).user.set({ id: 'u', displayName: 'Alex', role });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(ComplianceEvidence);
    fixture.componentRef.setInput('site', site(rows));
    fixture.componentRef.setInput('date', '2026-11-29');
    let changed = 0;
    fixture.componentInstance.changed.subscribe(() => changed++);
    fixture.detectChanges();
    await settle(fixture);
    return { http, fixture, root: fixture.nativeElement as HTMLElement, changes: () => changed };
  }

  it('keeps what needs attention, one request per obligation, and asks for a reload', async () => {
    const { http, fixture, root, changes } = await render('admin', []);
    const button = [...root.querySelectorAll('button')].find(
      (b) => b.textContent.trim() === 'Keep as evidence',
    );
    button?.click();
    await settle(fixture);
    const first = http.expectOne('/api/v1/compliance/evidence');
    expect(first.request.body).toMatchObject({
      worksiteId: 's1',
      date: '2026-11-29',
      obligation: 'attendance-ciaw',
    });
    first.flush({});
    await settle(fixture);
    const second = http.expectOne('/api/v1/compliance/evidence');
    // Not applicable is not kept; unknown is.
    expect(second.request.body).toMatchObject({ obligation: 'declaration-of-works' });
    second.flush({});
    await settle(fixture);
    expect(changes()).toBe(1);
    expect(root.textContent).toContain('Kept. It will not change');
    http.verify();
  });

  it('sends a lost keep again with the same ids', async () => {
    const { http, fixture, root } = await render('admin', []);
    const click = () =>
      [...root.querySelectorAll('button')]
        .find((b) => b.textContent.trim() === 'Keep as evidence')
        ?.click();
    click();
    await settle(fixture);
    const lost = http.expectOne('/api/v1/compliance/evidence');
    const id = (lost.request.body as { id: string }).id;
    lost.error(new ProgressEvent('error'), { status: 0 });
    await settle(fixture);
    click();
    await settle(fixture);
    expect((http.expectOne('/api/v1/compliance/evidence').request.body as { id: string }).id).toBe(
      id,
    );
  });

  it('records a status with a reference on a required kept evaluation', async () => {
    const { http, fixture, root } = await render('admin', [kept()]);
    expect(root.textContent).toContain('Kept as evidence (1)');
    expect(root.textContent).toContain('No status recorded yet.');
    const select = root.querySelector('select');
    if (select === null) throw new Error('no status choice');
    expect([...select.options].map((o) => o.value)).toEqual(['confirmed', 'remarks', 'refused']);
    select.value = 'remarks';
    select.dispatchEvent(new Event('change'));
    const reference = root.querySelector<HTMLInputElement>('input');
    if (reference === null) throw new Error('no reference field');
    reference.value = 'R-17';
    reference.dispatchEvent(new Event('input'));
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    const request = http.expectOne('/api/v1/compliance/evidence/k1/status');
    expect(request.request.body).toMatchObject({
      version: 1,
      status: 'remarks',
      reference: 'R-17',
    });
  });

  it('refuses a reference over two lines before sending', async () => {
    const { http, fixture, root } = await render('admin', [kept()]);
    const reference = root.querySelector<HTMLInputElement>('input');
    if (reference === null) throw new Error('no reference field');
    reference.value = '<b>';
    reference.dispatchEvent(new Event('input'));
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    http.expectNone('/api/v1/compliance/evidence/k1/status');
    expect(root.textContent).toContain('Use one line of letters');
  });

  it('shows stale and recorded statuses, and gives supervisors no form or keep button', async () => {
    const { root } = await render('supervisor', [
      kept({
        stale: true,
        status: 'confirmed',
        statusReference: 'C-1',
        statusByName: 'Alex Admin',
        statusAt: '2026-11-29T10:00:00.000Z',
      }),
      kept({
        id: 'k2',
        evaluation: { ...kept().evaluation, state: 'unknown', reason: 'activity-unknown' },
      }),
    ]);
    expect(root.querySelector('form')).toBeNull();
    expect(root.querySelector('button')).toBeNull();
    expect(root.textContent).toContain('Stale');
    expect(root.textContent).toContain('Confirmed, recorded');
    expect(root.textContent).toContain('(C-1)');
    expect(root.textContent).toContain('Not required when kept, so it takes no status.');
  });

  it('says what changed on a stale record, or that the rule or result did', async () => {
    const { root } = await render('admin', [
      kept({ stale: true, inputs: { ...inputs, amountExclVatCents: 40_000_000 } }),
      kept({ id: 'k2', stale: true }),
    ]);
    const rows = [...root.querySelectorAll('[data-kept]')].map((li) => li.textContent);
    expect(rows[0]).toContain('Changed since it was kept: declaration of works.');
    expect(rows[1]).toContain('The rule or its result changed since it was kept.');
  });
});
