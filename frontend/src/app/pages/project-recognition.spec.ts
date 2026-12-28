import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { ChainParty, Project } from '../api/models';
import { settle } from '../testing/settle';
import { ProjectRecognition } from './project-recognition';
import type { PublicContract } from './public-contract-rules';
import type { CompanyRecognition, PartnershipShare } from './recognition-rules';

// BC31, ADR 0083: recognition and the chain on a public works contract; synthetic data.
const PROJECT: Project = {
  id: 'p1',
  label: 'Town hall (synthetic)',
  contractValueExclVatCents: 40_000_000,
  contractRole: 'main-contractor',
  subcontractingLevels: 2,
  priorNotice: null,
  state: 'active',
  version: 1,
};
const CONTRACT: PublicContract = {
  projectId: 'p1',
  authority: 'Town (synthetic)',
  reference: 'SYNTH-1',
  guaranteeBasisPoints: 500,
  warrantyMonths: 12,
  processingDays: 30,
  estimatedValueCents: null,
  orderedOn: '2026-01-15',
  completedOn: null,
  provisionalOn: null,
  finalOn: null,
  concludedOn: null,
  guaranteePostedOn: null,
  verificationDays: null,
  ownShareBasisPoints: null,
  buyer: 'authority',
  category: 'D13',
  version: 1,
};
const party = (id: string, role: ChainParty['role'], parentId: string | null): ChainParty => ({
  id,
  projectId: 'p1',
  parentId,
  role,
  name: `${id} (synthetic)`,
  companyNumber: null,
  ownCompany: role === 'main-contractor',
  contractValueExclVatCents: null,
  startsOn: null,
  endsOn: null,
  declarationStatus: null,
  declarationReference: null,
  declaredOn: null,
  declarationNote: null,
  instructionsClause: false,
  instructionsClauseOn: null,
  instructionsClauseReference: null,
  version: 1,
});
const CHAIN = [
  party('Town', 'client', null),
  party('Main', 'main-contractor', 'Town'),
  party('First', 'subcontractor', 'Main'),
  party('Second', 'subcontractor', 'First'),
  party('Third', 'subcontractor', 'Second'),
];
const own = (category: string, recognitionClass: number): CompanyRecognition => ({
  id: category,
  category,
  recognitionClass,
  registerNumber: null,
  provisional: false,
  validUntil: null,
});

describe('ProjectRecognition (BC31)', () => {
  let fixture: ComponentFixture<ProjectRecognition>;
  let http: HttpTestingController;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const tidy = (element: Element | null | undefined): string =>
    element?.textContent.replace(/\s+/g, ' ').trim() ?? '';

  async function show(
    contract: PublicContract,
    recognitions: CompanyRecognition[],
    parties: ChainParty[],
    projects: Project[] = [PROJECT],
    shares: PartnershipShare[] = [],
  ): Promise<void> {
    fixture.componentRef.setInput('project', PROJECT);
    fixture.componentRef.setInput('contract', contract);
    fixture.detectChanges();
    http.expectOne('/api/v1/company-recognitions').flush({ recognitions });
    http.expectOne('/api/v1/projects/p1/chain').flush({ parties, catena: null });
    http.expectOne('/api/v1/projects/p1/recognitions').flush({
      shares,
      recognitions: [
        {
          partyId: 'First',
          label: 'D13, class 2',
          reference: 'SYNTH-R',
          validFrom: '2024-01-01',
          validUntil: null,
        },
        {
          partyId: 'Second',
          label: null,
          reference: null,
          validFrom: '2020-01-01',
          validUntil: '2021-08-31',
        },
      ],
    });
    http.expectOne('/api/v1/projects').flush({ projects });
    await settle(fixture);
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProjectRecognition);
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
    vi.restoreAllMocks();
  });

  it('compares the class needed with the one recorded', async () => {
    await show({ ...CONTRACT, category: 'D' }, [own('D', 2)], []);
    expect(tidy(root())).toContain(
      'Class 3 or higher needed in D for €400,000.00; recorded: class 2. That is not enough.',
    );
    expect(tidy(root())).toContain('No subcontractors in this project’s chain');
    const exemption = (): string => tidy(root().querySelector('[data-exemption]'));
    expect(exemption()).toContain('fewer than six companies');
    expect(exemption()).toContain('Add the request to your tender');
    expect(exemption()).not.toContain('takes you over');
    fixture.componentRef.setInput('contract', { ...CONTRACT, category: null });
    await settle(fixture);
    expect(exemption()).toBe('');
    expect(tidy(root())).toContain('Choose the category from the contract documents');
  });

  it('adds up the active projects against what the class held allows at the same time', async () => {
    const works = [
      PROJECT,
      { ...PROJECT, id: 'p2', contractValueExclVatCents: 230_000_000 },
      { ...PROJECT, id: 'p3', contractValueExclVatCents: null },
      { ...PROJECT, id: 'p4', contractValueExclVatCents: 990_000_000, state: 'archived' as const },
    ];
    await show({ ...CONTRACT, category: 'D' }, [own('D', 2)], [], works);
    const line = (): string => tidy(root().querySelector('[data-together]'));
    expect(line()).toContain('class 2 allows €2,640,000.00 without VAT');
    expect(line()).toContain('add up to €2,700,000.00 (2 counted)');
    expect(line()).toContain('without a recorded value: 1.');
    expect(line()).toContain('That is above the limit.');
    expect(line()).not.toContain('temporary partnership:');
    // No class held, so there is no limit to compare with.
    fixture.componentRef.setInput('contract', { ...CONTRACT, category: 'S1' });
    await settle(fixture);
    expect(root().querySelector('[data-together]')).toBeNull();
  });

  it('counts only the company’s own share of works in a temporary partnership', async () => {
    const works = [PROJECT, { ...PROJECT, id: 'p2', contractValueExclVatCents: 230_000_000 }];
    await show({ ...CONTRACT, category: 'D' }, [own('D', 2)], [], works, [
      { projectId: 'p2', basisPoints: 5_000 },
    ]);
    const line = tidy(root().querySelector('[data-together]'));
    expect(line).toContain('add up to €1,550,000.00 (2 counted)');
    expect(line).toContain('your own share in a temporary partnership: 1.');
    expect(line).not.toContain('above the limit');
  });

  it('says when a temporary partnership reaches the class needed', async () => {
    const partner = (): string => tidy(root().querySelector('[data-partner]'));
    const hold = async (classes: CompanyRecognition[]): Promise<void> => {
      fixture.destroy();
      fixture = TestBed.createComponent(ProjectRecognition);
      await show({ ...CONTRACT, category: 'D' }, classes, []);
    };
    // Class 3 is needed: two partners of class 2 reach it together.
    await hold([own('D', 2)]);
    expect(partner()).toContain('also recognised in D, class 2, your temporary partnership counts');
    expect(partner()).toContain('one of its partners is recognised in D, class 3 or higher');
    // One class is all that sharing the same class adds.
    await hold([own('D', 1)]);
    expect(partner()).not.toContain('also recognised');
    expect(partner()).toContain('class 3 or higher');
    await hold([]);
    expect(partner()).not.toContain('also recognised');
    expect(partner()).toContain('class 3 or higher');
    await hold([own('D', 3)]);
    expect(partner()).toBe('');
  });

  it('says what the class asks and how to prove it, only when the class is too low', async () => {
    const needs = (): string => tidy(root().querySelector('[data-needs]'));
    await show({ ...CONTRACT, category: 'D' }, [own('D', 2)], []);
    expect(needs()).toContain('What class 3 asks in D');
    expect(needs()).toContain('Own equity of at least €85,000.00');
    expect(needs()).toContain('2 of €178,000.00');
    expect(needs()).toContain('give the authority proof');
    expect(needs()).not.toContain('30% lower');
    fixture.destroy();
    fixture = TestBed.createComponent(ProjectRecognition);
    await show({ ...CONTRACT, category: 'D' }, [own('D', 3)], []);
    expect(root().querySelector('[data-needs]')).toBeNull();
  });

  it('explains an exemption only when the class or the limit is a problem', async () => {
    const over = { ...PROJECT, id: 'p2', contractValueExclVatCents: 900_000_000 };
    await show({ ...CONTRACT, category: 'D' }, [own('D', 3)], [], [PROJECT, over]);
    const exemption = (): string => tidy(root().querySelector('[data-exemption]'));
    expect(exemption()).toContain('this contract that takes you over it');
    expect(exemption()).not.toContain('fewer than six companies');
  });

  it('explains no exemption when the class is enough and the works are within the limit', async () => {
    await show({ ...CONTRACT, category: 'D' }, [own('D', 3)], []);
    expect(tidy(root())).toContain('recorded: class 3');
    expect(root().querySelector('[data-exemption]')).toBeNull();
  });

  it('shows each subcontractor’s recognition, and the level that is too deep', async () => {
    await show(CONTRACT, [], CHAIN);
    expect(tidy(root())).toContain('no valid recognition recorded for it');
    const lines = [...root().querySelectorAll('[data-party]')].map(tidy);
    expect(lines[0]).toBe('First (synthetic) · level 1 · recognition recorded: D13, class 2');
    expect(lines[1]).toBe(
      'Second (synthetic) · level 2 · recognition ended on 31 Aug 2021: without a category',
    );
    expect(lines[2]).toContain('level 3 · recognition not recorded Deeper than 2 levels.');
  });

  it('prints every subcontractor with room for contact details and representatives', async () => {
    await show(CONTRACT, [], CHAIN);
    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    [...root().querySelectorAll('button')].find((b) => b.textContent.includes('Print'))?.click();
    await settle(fixture);
    await vi.waitFor(() => {
      expect(print).toHaveBeenCalledOnce();
    });
    expect(document.body.classList.contains('printing-chain')).toBe(true);
    const rows = [...root().querySelectorAll('.chain-list.printing tbody tr')].map((row) =>
      [...row.querySelectorAll('td')].map(tidy),
    );
    expect(rows).toEqual([
      ['First (synthetic)', '1', 'Main (synthetic)', '', ''],
      ['Second (synthetic)', '2', 'First (synthetic)', '', ''],
      ['Third (synthetic)', '3', 'Second (synthetic)', '', ''],
    ]);
    window.dispatchEvent(new Event('afterprint'));
    expect(document.body.classList.contains('printing-chain')).toBe(false);
  });
});
