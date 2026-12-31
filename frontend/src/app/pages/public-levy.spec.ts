import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { PublicLevyPage } from './public-levy';

const API = '/api/v1/projects/p1';
const CONTRACT = {
  projectId: 'p1',
  authority: 'Town (demo)',
  reference: 'SYNTH-118',
  estimatedValueCents: 40_000_000,
  buyer: 'authority',
};
const words = (element: Element | null): string =>
  element?.textContent.replace(/\s+/g, ' ').trim() ?? '';

describe('PublicLevyPage (BC118)', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
  });
  async function open(contract: object | null, valueCents: number | null = 40_000_000) {
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(PublicLevyPage);
    fixture.componentRef.setInput('id', 'p1');
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne(`${API}/public-contract`).flush({ contract, claims: [] });
    await settle(fixture);
    if (contract !== null) {
      http
        .expectOne(`${API}/public-term`)
        .flush({ projectLabel: 'Quay (demo)', valueCents, term: null, weather: [], daysOff: [] });
      http
        .expectOne('/api/v1/tenders')
        .flush({ tenders: [{ projectId: 'p1', refusedOn: null, closesOn: '2027-03-15' }] });
    }
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const type = async (values: Record<string, string>): Promise<string> => {
      for (const [name, value] of Object.entries(values)) {
        const field = root.querySelector<HTMLInputElement>(`#field-${name}`);
        if (field === null) throw new Error(name);
        field.value = value;
        field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input'));
        await settle(fixture);
      }
      await settle(fixture);
      return words(root.querySelector('article'));
    };
    return { root, type };
  }
  const COSTS = { 'old-cost': '10,00', 'new-cost': '12.50', quantity: '100' };

  it('compares a levy with the tenth day before the tenders, taken from the tender', async () => {
    const { root, type } = await open(CONTRACT);
    expect(words(root)).toContain('Fill in the old and new cost');
    expect(root.querySelector<HTMLInputElement>('#field-tenders-on')?.value).toBe('2027-03-15');
    const early = await type({ ...COSTS, 'levy-on': '2027-03-05' });
    expect(early).toContain('€250.00');
    expect(early).toContain('not after 5 Mar 2027');
    expect(await type({ 'levy-on': '2027-03-06' })).toContain('after 5 Mar 2027, the tenth day');
    expect(await type({ 'in-formula': 'yes' })).toContain('already in the revision formula');
    expect(root.querySelector('flie-public-events')).not.toBeNull();
  });

  it('compares a cost with 2.5% and never says that a claim is due', async () => {
    const { root, type } = await open(CONTRACT);
    const below = await type({ kind: 'cost', ...COSTS, 'new-cost': '109.99' });
    expect(below).toContain('€10,000.00');
    expect(below).toContain('below the limit');
    const reached = await type({ 'new-cost': '110' });
    expect(reached).toContain('Limit reached; the other conditions still count.');
    expect(reached).not.toMatch(/is due|you are entitled/i);
    expect(root.querySelector('#field-mainly-price')).toBeNull();
    expect(await type({ 'new-cost': '9' })).toContain('did not go up');
  });

  it('adds up several items of the same event against one limit', async () => {
    const { root, type } = await open(CONTRACT);
    const press = async (text: string): Promise<void> => {
      [...root.querySelectorAll('button')].find((one) => words(one) === text)?.click();
      await type({});
    };
    // €6,000 for the first item: below the limit of €10,000 on its own.
    const one = await type({ kind: 'cost', ...COSTS, item: 'Diesel', 'new-cost': '70' });
    expect(one).toContain('below the limit');
    expect(one).not.toContain('Together');
    expect(words(root)).not.toContain('Remove item');
    await press('Add another item');
    // An empty item changes nothing; a half-filled one holds the sheet back.
    expect(await type({})).toContain('below the limit');
    expect(await type({ 'item-2': 'Steel', 'old-cost-2': '100' })).toBe('');
    const both = await type({ 'new-cost-2': '500', 'quantity-2': '10' });
    expect(both).toContain('Steel');
    expect(both).toContain('Together, 2 items: €10,000.00 extra.');
    expect(both).toContain('Limit reached');
    await press('Remove item 1');
    expect(await type({})).not.toContain('Diesel');
    expect(await type({})).toContain('below the limit');
    expect(root.querySelectorAll('[data-item]')).toHaveLength(1);
  });

  it('asks about the weight of the price only for a large contract', async () => {
    const { type } = await open(CONTRACT, 800_000_000);
    const text = await type({ kind: 'cost', ...COSTS, 'new-cost': '1760' });
    expect(text).toContain('€200,000.00');
    expect(text).toContain('at least half');
    expect(await type({ 'mainly-price': 'yes' })).toContain('€175,000.00');
  });

  it('shows no sheet for a private contract', async () => {
    const { root } = await open(null);
    expect(words(root)).toContain('Only for a public works contract');
    expect(root.querySelector('#field-kind')).toBeNull();
  });
});
