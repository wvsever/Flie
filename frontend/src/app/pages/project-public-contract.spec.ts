import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { Project } from '../api/models';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { ProjectPublicContract } from './project-public-contract';
import { PublicAdvanceNote } from './public-advance-note';
import { ProjectRecognition } from './project-recognition';
import type { PublicClaim, PublicContract } from './public-contract-rules';

// BC25, ADR 0082: a public works contract and its claims; synthetic data.
const PROJECT: Project = {
  id: 'p1',
  label: 'School (synthetic)',
  contractValueExclVatCents: 25_000_000,
  contractRole: 'main-contractor',
  subcontractingLevels: 0,
  priorNotice: null,
  state: 'active',
  version: 1,
};
const PATH = '/api/v1/projects/p1/public-contract';
const CONTRACT: PublicContract = {
  projectId: 'p1',
  authority: 'Town (synthetic)',
  reference: 'SYNTH-1',
  guaranteeBasisPoints: 500,
  warrantyMonths: 12,
  processingDays: 30,
  estimatedValueCents: 25_000_000,
  orderedOn: '2026-01-15',
  completedOn: null,
  provisionalOn: null,
  finalOn: null,
  category: null,
  concludedOn: null,
  guaranteePostedOn: null,
  verificationDays: null,
  ownShareBasisPoints: null,
  buyer: 'authority',
  version: 3,
};
const today = localToday('Europe/Brussels');
const CLAIM: PublicClaim = {
  id: 'c1',
  projectId: 'p1',
  label: '1',
  amountCents: 5_000_000,
  receivedOn: shiftDays(today, -33),
  recordOn: shiftDays(today, -15),
  invoiceOn: shiftDays(today, -8),
  suspendedDays: 0,
  slowNoticeOn: null,
  paidOn: null,
  version: 2,
};

/** Fixed days: whether a period ends in a weekend decides what is late. */
const PAID_LATE: PublicClaim = {
  ...CLAIM,
  receivedOn: '2026-03-02',
  recordOn: '2026-03-20',
  invoiceOn: '2026-03-27',
  paidOn: '2026-04-04',
};

describe('ProjectPublicContract (BC25)', () => {
  let fixture: ComponentFixture<ProjectPublicContract>;
  let http: HttpTestingController;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (selector: string): string =>
    root().querySelector(selector)?.textContent.replace(/\s+/g, ' ').trim() ?? '';
  const button = (label: string): HTMLButtonElement => {
    const found = [...root().querySelectorAll('button')].find(
      (b) => (b.getAttribute('aria-label') ?? b.textContent.trim()) === label,
    );
    if (found === undefined) throw new Error(`no button ${label}`);
    return found;
  };
  const set = (name: string, value: string): void => {
    const input = root().querySelector<HTMLInputElement>(`[name="${name}"]`);
    if (input === null) throw new Error(`no ${name}`);
    input.value = value;
    input.dispatchEvent(new Event('input'));
  };
  const submit = async (): Promise<void> => {
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
  };
  let tenders: unknown[] = [];
  const answer = async (contract: PublicContract | null, claims: PublicClaim[]): Promise<void> => {
    http.expectOne({ method: 'GET', url: PATH }).flush({ contract, claims });
    await settle(fixture);
    if (contract !== null) return;
    http.expectOne('/api/v1/tenders').flush({ tenders });
    await settle(fixture);
  };
  async function open(contract: PublicContract | null, claims: PublicClaim[] = []): Promise<void> {
    http.expectNone(PATH);
    const details = root().querySelector('details');
    if (details === null) throw new Error('no details');
    details.open = true;
    details.dispatchEvent(new Event('toggle'));
    await answer(contract, claims);
  }

  beforeEach(() => {
    tenders = [];
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    // The recognition part and the advance have their own requests and specs.
    TestBed.overrideComponent(ProjectPublicContract, {
      remove: { imports: [ProjectRecognition, PublicAdvanceNote] },
      add: { schemas: [CUSTOM_ELEMENTS_SCHEMA] },
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProjectPublicContract);
    fixture.componentRef.setInput('project', PROJECT);
    fixture.detectChanges();
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('begins with the project’s own tender when one was recorded (BC58)', async () => {
    tenders = [
      {
        projectId: 'p1',
        authority: 'Town (synthetic)',
        reference: 'SYNTH-9',
        estimateCents: 22_000_000,
        refusedOn: null,
      },
    ];
    await open(null);
    button('This is a public works contract').click();
    await settle(fixture);
    const value = (name: string) =>
      root().querySelector<HTMLInputElement>(`[name="${name}"]`)?.value;
    expect([value('authority'), value('reference'), value('estimatedValue')]).toEqual([
      'Town (synthetic)',
      'SYNTH-9',
      '220000.00',
    ]);
    expect(text('[role="status"]')).toContain('come from the tender');
  });

  it('says nothing about a project that is not marked, and marks it with the usual terms', async () => {
    await open(null);
    expect(root().querySelector('[data-terms]')).toBeNull();
    button('This is a public works contract').click();
    await settle(fixture);
    set('authority', 'Town (synthetic)');
    set('guarantee', 'five');
    await submit();
    http.expectNone({ method: 'PUT', url: PATH });
    expect(text('[role="alert"]')).toContain('Check the amounts');
    set('guarantee', '5');
    await submit();
    const put = http.expectOne({ method: 'PUT', url: PATH });
    expect(put.request.body).toEqual({
      version: 0,
      authority: 'Town (synthetic)',
      reference: null,
      guaranteeBasisPoints: 500,
      warrantyMonths: 12,
      processingDays: 30,
      estimatedValueCents: null,
      orderedOn: null,
      completedOn: null,
      provisionalOn: null,
      finalOn: null,
      category: null,
      concludedOn: null,
      guaranteePostedOn: null,
      verificationDays: null,
      buyer: 'unknown',
      ownShareBasisPoints: null,
    });
    put.flush({});
    await settle(fixture);
    await answer(CONTRACT, []);
    expect(root().querySelector('form')).toBeNull();
    expect(text('[data-terms]')).toContain('Guarantee of 5% of the contract value: €12,500.00.');
    expect(text('[data-terms]')).toContain('An electronic invoice');
  });

  it('records the share in a temporary partnership and refuses one that is no share', async () => {
    await open({ ...CONTRACT, ownShareBasisPoints: 4_050 }, []);
    expect(text('[data-terms]')).toContain('your share is 40.5% of the recorded contract value');
    button('Change the terms').click();
    await settle(fixture);
    expect(root().querySelector<HTMLInputElement>('[name="ownShare"]')?.value).toBe('40.5');
    const save = async (value: string): Promise<void> => {
      set('ownShare', value);
      await submit();
    };
    for (const wrong of ['0', '101', 'half']) await save(wrong);
    http.expectNone({ method: 'PUT' });
    expect(text('.notice-error')).not.toBe('');
    await save('33,33');
    const put = http.expectOne({ method: 'PUT' });
    expect(put.request.body).toMatchObject({ ownShareBasisPoints: 3_333 });
    put.flush({});
    await settle(fixture);
    await answer({ ...CONTRACT, ownShareBasisPoints: 3_333 }, []);
    expect(text('[data-terms]')).toContain('33.33%');
  });

  it('shows a late payment with its rule, and the days a late invoice added', async () => {
    await open(CONTRACT, [PAID_LATE]);
    const claim = text('[data-claim]');
    // The invoice two days late moves the payment to Friday 3 April; it came a day later.
    expect(claim).toContain('Claim 1 · €50,000.00 Late');
    expect(claim).toContain('Invoice late by (days): 2.');
    expect(claim).toContain('Late by (days): 1. If you met your own obligations, interest and €40');
    expect(text('details')).toContain('no specialist has checked this');
  });

  it('leaves art. 69 out below an estimate of €30,000, and asks for a missing one', async () => {
    await open({ ...CONTRACT, estimatedValueCents: 2_500_000 }, [PAID_LATE]);
    expect(text('[data-terms]')).toContain('below €30,000');
    expect(text('[data-terms]')).not.toContain('(art. 27)');
    expect(text('[data-claim]')).toContain('Late by (days): 1.');
    expect(text('[data-claim]')).not.toContain('art. 69');
  });

  it('leaves out the rules that do not cover a buyer in the special sectors', async () => {
    await open({ ...CONTRACT, buyer: 'undertaking' }, [PAID_LATE]);
    expect(text('[data-terms]')).toContain('on claims, payment and interest do not apply');
    expect(text('[data-terms]')).toContain('within 30 days after the contract is concluded');
    expect(text('[data-claim]')).toContain('Late by (days): ');
    expect(text('[data-claim]')).not.toContain('art. 69');
  });

  it('names the separate checking period only where art. 9 applies', async () => {
    await open({ ...CONTRACT, buyer: 'undertaking', processingDays: 60 });
    expect(text('[data-terms]')).not.toContain('recognised for health care');
  });

  it('says when nearly the whole decree does not apply, and asks for the kind of buyer', async () => {
    await open({ ...CONTRACT, buyer: 'exempt' }, [PAID_LATE]);
    expect(text('[data-terms]')).toContain('does not apply by itself, except for some rules');
    expect(text('[data-terms]')).not.toContain('within 30 days after the contract is concluded');
    expect(text('[data-claim]')).not.toContain('art. 69');
    button('Change the terms').click();
    await settle(fixture);
    const select = root().querySelector<HTMLSelectElement>('[name="buyer"]');
    if (select === null) throw new Error('no field');
    select.value = 'unknown';
    select.dispatchEvent(new Event('change'));
    await submit();
    const put = http.expectOne({ method: 'PUT', url: PATH });
    expect(put.request.body).toMatchObject({ buyer: 'unknown' });
    put.flush({});
    await settle(fixture);
    await answer({ ...CONTRACT, buyer: 'unknown' }, []);
    expect(text('[data-terms]')).toContain('Choose the kind of buyer');
  });

  it('names the days to post the guarantee and to release it', async () => {
    await open({ ...CONTRACT, estimatedValueCents: null });
    expect(text('[data-terms]')).toContain('Fill in the estimated value: below €30,000');
    expect(text('[data-terms]')).toContain('within 30 days after the contract is concluded');
  });

  it('works out the day to post the guarantee until it was posted', async () => {
    await open({ ...CONTRACT, concludedOn: shiftDays(today, -5) });
    expect(text('[data-terms]')).toContain('Post the guarantee by ');
    expect(text('[data-terms]')).toContain('(art. 27)');
  });

  it('says when those thirty days have passed, and stops once it was posted', async () => {
    await open({ ...CONTRACT, concludedOn: '2026-02-02' });
    expect(text('[data-terms]')).toContain('ended on 4 Mar 2026');
    button('Change the terms').click();
    await settle(fixture);
    set('guaranteePostedOn', '2026-02-20');
    set('verificationDays', '30');
    await submit();
    const put = http.expectOne({ method: 'PUT', url: PATH });
    expect(put.request.body).toMatchObject({
      concludedOn: '2026-02-02',
      guaranteePostedOn: '2026-02-20',
      verificationDays: 30,
    });
    put.flush(
      { status: 422, field: 'verificationDays', reason: 'needs-60' },
      { status: 422, statusText: 'Unprocessable' },
    );
    await settle(fixture);
    await answer({ ...CONTRACT, guaranteePostedOn: '2026-02-20' }, []);
    expect(text('[role="alert"]')).toContain('only goes with a payment period of 60 days');
    expect(text('[data-terms]')).toContain('Guarantee posted on 20 Feb 2026.');
    expect(text('[data-terms]')).not.toContain('(art. 27)');
  });

  it('follows a separate checking period of a health-care authority', async () => {
    await open({ ...CONTRACT, processingDays: 60, verificationDays: 30 }, [
      { ...PAID_LATE, recordOn: null, invoiceOn: null, paidOn: null },
    ]);
    expect(text('[data-terms]')).toContain('period to check a claim, in days: 30.');
    expect(text('[data-claim]')).toContain('checks the claim by 1 Apr 2026');
    expect(text('[data-claim]')).toContain('Payment due by 1 Jun 2026.');
  });

  it('shows which half of the guarantee is due back after the provisional acceptance', async () => {
    await open({ ...CONTRACT, provisionalOn: '2026-09-01' });
    expect(text('[data-terms]')).toContain('after the provisional acceptance: €6,250.00');
    expect(text('[data-terms]')).toContain('by 16 Sept 2026, also if you do not ask');
    expect(text('[data-terms]')).toContain('Warranty ends on 1 Sept 2027');
  });

  it('changes a claim against the version read, and shows what is stored after a refusal', async () => {
    await open(CONTRACT, [CLAIM]);
    button('Change Claim 1').click();
    await settle(fixture);
    set('paidOn', '2020-01-01');
    await submit();
    const put = http.expectOne({ method: 'PUT', url: '/api/v1/public-claims/c1' });
    expect(put.request.body).toMatchObject({
      projectId: 'p1',
      version: 2,
      amountCents: 5_000_000,
      paidOn: '2020-01-01',
    });
    put.flush(
      { status: 422, field: 'paidOn', reason: 'order' },
      { status: 422, statusText: 'Unprocessable' },
    );
    await settle(fixture);
    await answer(CONTRACT, [CLAIM]);
    expect(text('[role="alert"]')).toContain('A day comes too early');
    expect(root().querySelector('form')).not.toBeNull();
  });

  it('removes a claim, and undoes the marking only without claims', async () => {
    await open(CONTRACT, [CLAIM]);
    expect(() => button('Not a public contract')).toThrow();
    button('Remove Claim 1').click();
    http.expectOne({ method: 'DELETE', url: '/api/v1/public-claims/c1' }).flush({});
    await settle(fixture);
    await answer(CONTRACT, []);
    button('Not a public contract').click();
    http.expectOne({ method: 'DELETE', url: PATH }).flush({});
    await settle(fixture);
    await answer(null, []);
    expect(text('[role="status"]')).toContain('no longer marked');
  });
});
