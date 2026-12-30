import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { QuotationHeating } from './quotation-heating';
import {
  heatingLines,
  mentionsHeating,
  readKilowatt,
  splitEnds,
  type HeatingFacts,
} from './quotation-heating-rules';

// BC98, ADR 0219. Synthetic models.
const notes = (over: Partial<HeatingFacts>): string[] =>
  heatingLines({
    device: 'oil',
    region: 'flanders',
    works: 'existing',
    permitOn: null,
    placedOn: '2026-12-30',
    powerDeciKw: null,
    gwp: null,
    ...over,
  }).map(({ note, date }) => (date === undefined ? note : `${note} ${date}`));

describe('European dates for split systems', () => {
  it('reads the first date from the power and the GWP', () => {
    expect(splitEnds('air-water', 80, 675)).toBe('2027-01-01');
    expect(splitEnds('air-air', 50, 675)).toBe('2029-01-01');
    expect(splitEnds('air-water', 80, 0)).toBeNull();
    expect(splitEnds('air-water', 120, 675)).toBe('2027-01-01');
    expect(splitEnds('air-water', 121, 675)).toBe('2033-01-01');
    expect(splitEnds('air-water', 121, 750)).toBe('2029-01-01');
    expect(splitEnds('air-water', 80, 150)).toBe('2027-01-01');
    expect(splitEnds('air-water', 80, 149)).toBe('2035-01-01');
    expect(splitEnds('air-water', 121, 149)).toBeNull();
  });

  it('asks for proof from that day on, and guesses nothing without the label', () => {
    const pump = { device: 'air-water', powerDeciKw: 80, gwp: 675 } as const;
    expect(notes({ ...pump, placedOn: '2026-12-31' })).toEqual(['europe.from 2027-01-01']);
    expect(notes({ ...pump, placedOn: '2027-01-01' })).toEqual(['europe.passed 2027-01-01']);
    expect(notes({ ...pump, gwp: 2088 })).toEqual(['europe.since2025', 'europe.from 2027-01-01']);
    expect(notes({ ...pump, gwp: null })).toEqual(['europe.labelMissing']);
    expect(notes({ ...pump, gwp: 2088, powerDeciKw: null })).toEqual([
      'europe.since2025',
      'europe.labelMissing',
    ]);
    expect(notes({ ...pump, gwp: 0 })).toEqual(['europe.none']);
    expect(notes({ ...pump, device: 'other-pump' })).toEqual(['europe.other']);
  });

  it('reads kilowatts with a comma or a point', () => {
    expect(['12', '12,0', '12.1', '12.04', '8,5', 'x', ''].map(readKilowatt)).toEqual([
      120,
      120,
      121,
      121,
      85,
      null,
      null,
    ]);
  });
});

describe('regional rules for boilers', () => {
  it('knows the Flemish days for a permit', () => {
    const works = 'new';
    expect(notes({ works, permitOn: '2021-12-31' })).toEqual(['nothingFound']);
    expect(notes({ works, permitOn: '2022-01-01' })).toEqual(['flanders.oilNew']);
    expect(notes({ works: 'major' })).toEqual(['flanders.oilNewDay']);
    expect(notes({ works: 'major', permitOn: '2021-12-31' })).toEqual(['flanders.oilReplace']);
    expect(notes({})).toEqual(['flanders.oilReplace']);
    const gas = { device: 'gas', works } as const;
    expect(notes({ ...gas, permitOn: '2024-12-31' })).toEqual(['nothingFound']);
    expect(notes({ ...gas, permitOn: '2025-01-01' })).toEqual(['flanders.gasNew']);
  });

  it('starts the Brussels conditions the day after 1 June 2025', () => {
    const region = 'brussels';
    expect(notes({ region, placedOn: '2025-06-01' })).toEqual(['nothingFound']);
    expect(notes({ region, placedOn: '2025-06-02' })).toEqual(['brussels.oil']);
    expect(notes({ region, device: 'gas', works: 'new', permitOn: '2025-01-01' })).toEqual([
      'brussels.new',
    ]);
    expect(notes({ region, device: 'gas', works: 'major', permitOn: '2029-12-31' })).toEqual([
      'nothingFound',
    ]);
    const older = { region, device: 'gas', works: 'new', permitOn: '2024-12-31' } as const;
    expect(notes(older)).toEqual(['brussels.unclear']);
    expect(notes({ ...older, placedOn: '2024-12-31' })).toEqual(['nothingFound']);
  });

  it('names what it does not know for Wallonia', () => {
    const region = 'wallonia';
    expect(notes({ region })).toEqual(['wallonia.oilLater']);
    expect(notes({ region, placedOn: '2031-01-01' })).toEqual(['wallonia.oil']);
    expect(notes({ region, works: 'new' })).toEqual(['wallonia.unknown']);
    expect(notes({ region: null })).toEqual(['askRegion']);
    expect(notes({ works: null })).toEqual(['askWorks']);
  });
});

describe('QuotationHeating', () => {
  it('recognizes heating in three languages and leaves tiles alone', () => {
    for (const text of [
      'Stookolieketel vervangen',
      'Nieuwe HR-ketel',
      'Pompe à chaleur air-eau',
      'Chaudière au gaz',
      'Air conditioner, two rooms',
    ])
      expect(mentionsHeating([text])).toBe(true);
    expect(mentionsHeating(['Tegels plaatsen', 'Carrelage', 'Kitchen tiles'])).toBe(false);
  });

  it('takes the region of the sites and shows the rule', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(QuotationHeating);
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.componentRef.setInput('descriptions', ['Tiles']);
    fixture.detectChanges();
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent.trim()).toBe('');
    http.expectNone('/api/v1/worksites');

    fixture.componentRef.setInput('descriptions', ['Tiles', 'Oil boiler']);
    await settle(fixture);
    const site = { projectId: 'p1', state: 'active', region: 'brussels' };
    http.expectOne('/api/v1/worksites').flush({
      worksites: [site, { ...site, projectId: 'p2', region: 'flanders' }],
    });
    await settle(fixture);
    const pick = async (field: string, value: string): Promise<void> => {
      const box = must(root.querySelector<HTMLSelectElement>(`#field-${field}`));
      box.value = value;
      box.dispatchEvent(new Event('change'));
      await settle(fixture);
    };
    await pick('heatingDevice', 'oil');
    expect(must(root.querySelector<HTMLSelectElement>('#field-heatingRegion')).value).toBe(
      'brussels',
    );
    await pick('heatingWorks', 'existing');
    expect(must(root.querySelector('[data-heating]')).textContent).toContain(
      'placed after 1 June 2025',
    );
  });
});
