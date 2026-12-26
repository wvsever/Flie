import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { PublicAdvancePage } from './public-advance';
import { advanceLetter } from './public-advance-letter';
import { PublicAdvanceNote } from './public-advance-note';
import type { PublicAdvance, PublicAdvanceFacts } from './public-advance-rules';

const PATH = '/api/v1/projects/p1/public-advance';
const ADVANCE: PublicAdvance = {
  projectId: 'p1',
  authorityKind: 'public',
  procedure: 'published',
  excludedKind: false,
  durationTenths: 180,
  documentsBasisPoints: null,
  vat: '21',
  ownSetOff: false,
  higherAdvance: false,
  higherBasisPoints: null,
  askedOn: null,
  receivedOn: null,
  receivedCents: null,
  version: 3,
};
const FACTS: PublicAdvanceFacts = {
  projectLabel: 'Quay (demo)',
  authority: 'Town (demo)',
  reference: 'SYNTH-81',
  valueCents: 40_000_000,
  estimatedValueCents: 40_000_000,
  claimedCents: 12_000_000,
  advance: ADVANCE,
  size: 'small',
};
const words = (element: Element | null): string =>
  element?.textContent.replace(/\s+/g, ' ').trim() ?? '';

describe('PublicAdvancePage (BC81)', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
  });
  async function open(facts: PublicAdvanceFacts) {
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(PublicAdvancePage);
    fixture.componentRef.setInput('id', 'p1');
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne(PATH).flush(facts);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const type = (id: string, value: string, event = 'input'): void => {
      const field = root.querySelector<HTMLInputElement>(id);
      if (field === null) throw new Error(id);
      field.value = value;
      field.dispatchEvent(new Event(event));
    };
    const submit = async (): Promise<void> => {
      root.querySelector('form')?.dispatchEvent(new Event('submit'));
      await settle(fixture);
    };
    return { http, fixture, root, type, submit };
  }

  it('answers first, then the amount, the set-off and the request', async () => {
    const { root } = await open(FACTS);
    const answer = words(root.querySelector('[aria-labelledby="advance-answer"]'));
    expect(answer).toContain('An advance is due by the Act.');
    expect(answer).toContain('10% of the reference value of €322,666.67: €32,266.67');
    const setOff = words(root.querySelector('[data-set-off]'));
    expect(setOff).toContain('Your claims passed €145,200.00');
    expect(setOff).toContain('From €290,400.00 of work done');
    expect(words(root.querySelector('article'))).toContain('€32,266.67');
  });

  it('asks for the company’s size and saves what was typed as whole numbers', async () => {
    const { http, root, type, submit } = await open({ ...FACTS, advance: null, size: null });
    expect(words(root)).toContain('Nothing filled in yet.');
    expect(root.querySelector('a[href="/settings/choices"]')).not.toBeNull();
    type('#field-authority', 'public', 'change');
    type('#field-duration', '1,95');
    await submit();
    http.expectNone({ method: 'PUT', url: PATH });
    expect(words(root.querySelector('[role="alert"]'))).toContain('Check the length');
    type('#field-duration', '1,9');
    type('#field-documents', '12.5');
    await submit();
    expect(http.expectOne({ method: 'PUT', url: PATH }).request.body).toEqual({
      version: 0,
      authorityKind: 'public',
      procedure: null,
      excludedKind: false,
      durationTenths: 19,
      documentsBasisPoints: 1250,
      vat: '21',
      ownSetOff: false,
      higherAdvance: false,
      higherBasisPoints: null,
      askedOn: null,
      receivedOn: null,
      receivedCents: null,
    });
  });

  it('shows the limit of a higher advance, no usual set-off, and its own request', async () => {
    const { http, root, type, submit } = await open({
      ...FACTS,
      advance: { ...ADVANCE, higherAdvance: true, higherBasisPoints: 3000 },
    });
    const answer = words(root.querySelector('[aria-labelledby="advance-answer"]'));
    expect(answer).toContain('The authority gave you a higher advance.');
    expect(answer).toContain('30% of the original contract amount, without VAT: €120,000.00');
    expect(answer).toContain('At most half of that amount: €200,000.00');
    expect(words(root.querySelector('[data-set-off]'))).toContain('not written for a higher');
    const letter = words(root.querySelector('article'));
    expect(letter).toContain('art. 12/4, § 2, 4°');
    expect(letter).toContain('€120,000.00, which is 30% of the original contract amount');
    type('#field-higher-rate', '51');
    await submit();
    http.expectNone({ method: 'PUT', url: PATH });
    // Without a higher advance its percentage is not sent.
    type('#field-higher', 'no', 'change');
    await submit();
    expect(http.expectOne({ method: 'PUT', url: PATH }).request.body).toMatchObject({
      higherAdvance: false,
      higherBasisPoints: null,
    });
  });

  it('leaves the amount open in the request when two are possible', async () => {
    const { root } = await open({ ...FACTS, advance: { ...ADVANCE, vat: 'reverse' } });
    expect(words(root.querySelector('article'))).toContain('Amount: [to complete]');
    expect(words(root.querySelector('[aria-labelledby="advance-answer"]'))).toContain(
      'Without VAT',
    );
  });

  it('writes the request in the authority’s language', () => {
    const letter = advanceLetter(
      {
        company: 'Example (demo)',
        authority: 'Stad (demo)',
        reference: null,
        project: 'Kaai',
        day: '4 januari 2027',
        amount: null,
        percentage: null,
        ground: 'documents',
      },
      'nl',
    );
    expect(letter[0]).toBe('Verzoek om betaling van het voorschot');
    expect(letter.join('\n')).toContain('Datum: 4 januari 2027');
    expect(letter.join('\n')).toContain('de opdrachtdocumenten bepalen');
  });

  it('warns beside the claims only once an advance was received', async () => {
    const http = TestBed.inject(HttpTestingController);
    const show = async (advance: PublicAdvance): Promise<string> => {
      const fixture = TestBed.createComponent(PublicAdvanceNote);
      fixture.componentRef.setInput('projectId', 'p1');
      fixture.componentRef.setInput('claims', [
        {
          id: 'c1',
          label: '1',
          amountCents: 12_000_000,
          receivedOn: '2026-12-15',
          paidOn: null,
        },
      ]);
      fixture.detectChanges();
      http.expectOne(PATH).flush({ ...FACTS, advance });
      await settle(fixture);
      return words(fixture.nativeElement as HTMLElement);
    };
    expect(await show(ADVANCE)).not.toContain('taken back');
    const received = await show({
      ...ADVANCE,
      receivedOn: '2026-12-01',
      receivedCents: 3_226_667,
    });
    expect(received).toContain('€16,133.34 is taken back');
    // €120,000 plus 21% VAT, less the first half.
    expect(received).toContain('For claim 1, expect about €129,066.66 instead of €145,200.00');
  });
});
