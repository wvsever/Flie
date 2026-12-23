import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import type { ProposalToReview } from './proposal-card';
import { ProposalsReminder } from './proposals-reminder';
import { ToReview } from './to-review';

const HOSTILE = '<img src=x onerror=alert(1)> https://example.invalid/';
const INSURANCE: ProposalToReview = {
  id: '11111111-1111-4111-8111-111111111111',
  agentName: 'Office assistant',
  source: HOSTILE,
  createdAt: '2026-12-22T10:00:00.000Z',
  workerId: null,
  employerId: '22222222-2222-4222-8222-222222222222',
  subjectName: 'Example Roofing',
  workerEmployerName: null,
  kind: 'liability-insurance',
  label: null,
  reference: 'POLICY-9',
  issuingCountry: null,
  validFrom: '2026-12-01',
  validUntil: '2027-11-30',
  current: [
    {
      id: '33333333-3333-4333-8333-333333333333',
      label: null,
      reference: 'POLICY 9',
      validFrom: '2026-12-01',
      validUntil: '2027-11-30',
      looksSame: true,
    },
  ],
};
const A1: ProposalToReview = {
  ...INSURANCE,
  id: '44444444-4444-4444-8444-444444444444',
  source: 'mail of 12 December',
  workerId: '55555555-5555-4555-8555-555555555555',
  employerId: null,
  subjectName: 'Robin Worker',
  workerEmployerName: 'Example Roofing',
  kind: 'a1',
  issuingCountry: 'PL',
  validFrom: null,
  current: [],
};

describe('ToReview', () => {
  let fixture: ComponentFixture<ToReview>;
  let http: HttpTestingController;
  let root: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ToReview],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ToReview);
    fixture.detectChanges();
    root = fixture.nativeElement as HTMLElement;
    document.body.append(root);
  });
  afterEach(() => {
    vi.restoreAllMocks();
    http.verify();
    fixture.destroy();
  });

  async function answer(proposals: readonly ProposalToReview[]): Promise<void> {
    await settle(fixture);
    http
      .expectOne({ method: 'GET', url: '/api/v1/agent-proposals' })
      .flush({ waiting: proposals.length, proposals });
    await settle(fixture);
  }
  const card = (n = 0): HTMLElement => {
    const found = root.querySelectorAll<HTMLElement>('flie-proposal-card')[n];
    if (found === undefined) throw new Error('no card');
    return found;
  };
  const type = (name: string, value: string): void => {
    const input = card().querySelector<HTMLInputElement>(`input[name="${name}"]`);
    if (input === null) throw new Error(`no ${name}`);
    input.value = value;
    input.dispatchEvent(new Event('input'));
  };
  const press = async (label: string): Promise<void> => {
    [...card().querySelectorAll('button')].find((b) => b.textContent.trim() === label)?.click();
    await settle(fixture);
  };
  const url = (proposal: ProposalToReview, action: string): string =>
    `/api/v1/agent-proposals/${proposal.id}/${action}`;

  it('says so when nothing waits', async () => {
    await answer([]);
    expect(root.textContent).toContain('Nothing to review.');
  });

  it('shows the source as text, the current papers, and nothing ticked or accepted at once', async () => {
    await answer([INSURANCE, A1]);
    expect(card().querySelector('blockquote')?.textContent).toBe(HOSTILE);
    expect(root.querySelector('img, blockquote a')).toBeNull();
    expect(card().querySelector('h2')?.textContent).toBe('Liability insurance of Example Roofing');
    expect(card().textContent).toContain('Looks the same');
    expect(card(1).textContent).toContain(
      'works for Example Roofing · proposed by Office assistant',
    );
    expect(card(1).textContent).toContain('Nothing of this kind.');
    expect(card(1).textContent).toContain('The agent could not read this date.');
    expect(root.querySelectorAll('input[type="checkbox"]:checked')).toHaveLength(0);
    // Two buttons per proposal and no other: there is no "accept all".
    expect(root.querySelectorAll('button')).toHaveLength(4);
  });

  it('records what the person corrected, then moves focus to the page', async () => {
    await answer([INSURANCE]);
    type('reference', 'POLICY-10');
    await press('Record in the dossier');
    const request = http.expectOne({ method: 'POST', url: url(INSURANCE, 'record') });
    expect(request.request.body).toEqual({
      kind: 'liability-insurance',
      label: null,
      reference: 'POLICY-10',
      issuingCountry: null,
      validFrom: '2026-12-01',
      validUntil: '2027-11-30',
      checkedOn: null,
    });
    request.flush({ document: {} });
    await answer([]);
    expect(root.querySelector('[role="status"]')?.textContent).toBe(
      'Recorded: Liability insurance of Example Roofing.',
    );
    expect(document.activeElement?.tagName).toBe('H1');
  });

  it('keeps the card with the reason when a field is refused', async () => {
    await answer([A1]);
    await press('Record in the dossier');
    http
      .expectOne(url(A1, 'record'))
      .flush({ field: 'validFrom', reason: 'date' }, { status: 422, statusText: 'Invalid' });
    await settle(fixture);
    expect(card().querySelector('[role="alert"]')?.textContent).toBe(
      'Enter the first day it is valid.',
    );
  });

  it('rejects only after a question, and reads the list again when it was already decided', async () => {
    await answer([INSURANCE]);
    const ask = vi.spyOn(window, 'confirm').mockReturnValue(false);
    await press('Reject');
    http.expectNone(url(INSURANCE, 'reject'));
    ask.mockReturnValue(true);
    await press('Reject');
    http
      .expectOne(url(INSURANCE, 'reject'))
      .flush({ reason: 'proposal-decided' }, { status: 409, statusText: 'Conflict' });
    await answer([]);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('already decided');
  });
});

describe('ProposalsReminder', () => {
  it('speaks only while something waits', async () => {
    TestBed.configureTestingModule({
      imports: [ProposalsReminder],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    for (const waiting of [0, 2]) {
      const fixture = TestBed.createComponent(ProposalsReminder);
      fixture.detectChanges();
      http.expectOne('/api/v1/agent-proposals/count').flush({ waiting });
      await settle(fixture);
      const root = fixture.nativeElement as HTMLElement;
      expect(root.querySelector('a')?.getAttribute('href') ?? null).toBe(
        waiting === 0 ? null : '/to-review',
      );
      fixture.destroy();
    }
    http.verify();
  });
});
