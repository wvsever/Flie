import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import EnergyDeclarationForProject from './energy-declaration';
import {
  declarant,
  declareBy,
  type EnergyDeclaration,
  type EnergyDeclarationPage,
} from './energy-declaration-rules';

// BC101, ADR 0217. A synthetic firm sells a home off plan in Aalst.
const declaration = (over: Partial<EnergyDeclaration> = {}): EnergyDeclaration => ({
  projectId: 'p1',
  version: 1,
  toSell: null,
  newBuilding: true,
  permitOn: null,
  reporterOn: null,
  startDeclaredOn: null,
  firstUseOn: null,
  worksEndedOn: null,
  declaredOn: null,
  certificateGivenOn: null,
  deedClauseOn: null,
  interimReportOn: null,
  dataGivenOn: null,
  ...over,
});
const page = (over: Partial<EnergyDeclarationPage> = {}): EnergyDeclarationPage => ({
  projectLabel: 'Homes (demo)',
  declaration: null,
  inFlanders: true,
  breyne: true,
  ...over,
});
const two = { deedClauseOn: '2026-03-02', interimReportOn: '2026-03-02' };

describe('who owes the declaration', () => {
  it('names the company under the Breyne Act or when it builds to sell', () => {
    expect(declarant(page()).kind).toBe('company');
    const toSell = (value: boolean | null): string =>
      declarant(page({ breyne: false, declaration: declaration({ toSell: value }) })).kind;
    expect([toSell(true), toSell(false), toSell(null)]).toEqual(['company', 'client', 'unknown']);
  });

  it('names the new owner only with all three conditions', () => {
    expect(declarant(page({ declaration: declaration(two) }))).toEqual({
      kind: 'company',
      missing: ['dataGivenOn'],
    });
    const all = declaration({ ...two, dataGivenOn: '2026-09-01' });
    expect(declarant(page({ declaration: all }))).toEqual({
      kind: 'new-owner',
      deedOn: '2026-03-02',
    });
  });
});

describe('the last day of the declaration', () => {
  it('counts twelve months from the first use or the end, within six years of the permit', () => {
    const firstUseOn = '2027-03-15';
    const last = (over: Partial<EnergyDeclaration>) => declareBy(declaration(over));
    expect(last({ firstUseOn, permitOn: '2025-02-01' })).toEqual({
      date: '2028-03-15',
      open: false,
    });
    expect(last({ firstUseOn, permitOn: '2022-02-01' })).toEqual({
      date: '2028-02-01',
      open: false,
    });
    // One of the two days is missing, so it can still be earlier.
    expect(last({ firstUseOn, worksEndedOn: '2027-02-01' })).toEqual({
      date: '2028-02-01',
      open: true,
    });
    expect(last({ permitOn: '2025-02-01' })).toEqual({ date: '2031-02-01', open: true });
  });

  it('counts six years from the permit for other works, and guesses nothing', () => {
    const other = { newBuilding: false, firstUseOn: '2027-03-15' };
    expect(declareBy(declaration({ ...other, permitOn: '2024-05-06' }))).toEqual({
      date: '2030-05-06',
      open: false,
    });
    expect(declareBy(declaration(other))).toBeNull();
    expect(declareBy(declaration({ newBuilding: null, permitOn: '2024-05-06' }))).toBeNull();
    expect(declareBy(null)).toBeNull();
  });
});

describe('EnergyDeclarationForProject', () => {
  const URL = '/api/v1/projects/p1/energy-declaration';
  async function open(answer: EnergyDeclarationPage) {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(EnergyDeclarationForProject);
    fixture.componentRef.setInput('id', 'p1');
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne(URL).flush(answer);
    await settle(fixture);
    return { http, fixture, root: fixture.nativeElement as HTMLElement };
  }

  it('says what follows and sends the days that were typed', async () => {
    const { http, root } = await open(page({ declaration: declaration(two) }));
    const advice = root.querySelector('[data-advice]')?.textContent;
    expect(advice).toContain('Your company normally owes the declaration.');
    expect(advice).toContain('Data on the works given to the new owner');
    expect(root.querySelector('#field-toSell')).toBeNull();
    const field = root.querySelector<HTMLInputElement>('#field-permitOn');
    if (field === null) throw new Error('no permit field');
    field.value = '2025-01-10';
    field.dispatchEvent(new Event('input'));
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    const put = http.expectOne({ method: 'PUT', url: URL });
    expect({ projectId: 'p1', ...(put.request.body as object) }).toEqual(
      declaration({ ...two, permitOn: '2025-01-10' }),
    );
  });

  it('asks nothing for a project outside Flanders', async () => {
    const { root } = await open(page({ inFlanders: false, breyne: false }));
    expect(root.textContent).toContain('These rules are Flemish only.');
    expect(root.querySelector('form')).toBeNull();
  });
});
