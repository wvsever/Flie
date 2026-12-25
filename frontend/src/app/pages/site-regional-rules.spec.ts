import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { SiteRegion, Worksite } from '../api/models';
import { settle } from '../testing/settle';
import { SiteRegionalRules } from './site-regional-rules';

const URL = '/api/v1/worksites/s1/regional-rules';

describe('SiteRegionalRules (BC39, ADR 0093)', () => {
  let fixture: ComponentFixture<SiteRegionalRules>;
  let http: HttpTestingController;
  let reported: readonly string[] = [];
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const headings = (): string[] =>
    [...root().querySelectorAll('h2')].map((h) => h.textContent.trim());

  function render(region: SiteRegion | null, state: Worksite['state'] = 'active'): void {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SiteRegionalRules);
    reported = [];
    fixture.componentInstance.shownRules.subscribe((rules) => (reported = rules));
    fixture.componentRef.setInput('site', { id: 's1', region, country: 'BE', state });
    fixture.detectChanges();
  }

  afterEach(() => {
    http.verify();
  });

  it('shows the rules the company switched on, with the limits, classes and source', async () => {
    render('flanders');
    expect(headings()).toEqual([]);
    http.expectOne(URL).flush({ rules: ['dust', 'dewatering'] });
    await settle(fixture);
    expect(headings()).toEqual(['Dust on site (Flanders)', 'Lowering groundwater (Flanders)']);
    expect(reported).toEqual(['dust', 'dewatering']);
    const text = root().querySelector('flie-site-dewatering')?.textContent ?? '';
    for (const part of [
      'less than 1,000 m³ pumped a day',
      'less than 10,000 m³ pumped a year',
      'at most 4 m below ground level',
      'at most 14 days',
      'more than 180,000 m³: class 1',
      'Not validated by a specialist',
    ])
      expect(text).toContain(part);
    // Advice: nothing to fill in, tick or send.
    expect(root().querySelector('input, button, form, select')).toBeNull();
  });

  it.each<[SiteRegion, string, string, readonly string[]]>([
    [
      'wallonia',
      'walloon-soil',
      'Excavated soil (Wallonia)',
      ['in total at most 400 m³', 'within eight working days', 'at most 20 m³', '(art. 28)'],
    ],
    [
      'flanders',
      'flemish-soil',
      'Excavated soil (Flanders)',
      ['within five working days', 'below 3.5 tonnes', 'Less than 250 m³', '(art. 174/1)'],
    ],
    [
      'brussels',
      'brussels-soil',
      'Excavated soil (Brussels)',
      ['a soil pollution expert', 'within fifteen days', 'less than 250 m³', '(art. 4.9.13)'],
    ],
  ])('shows the soil rules of %s', async (region, rule, title, parts) => {
    render(region);
    http.expectOne(URL).flush({ rules: [rule] });
    await settle(fixture);
    expect(headings()).toEqual([title]);
    for (const part of [...parts, 'Not validated by a specialist'])
      expect(root().textContent).toContain(part);
    expect(root().querySelector('input, button, form, select')).toBeNull();
  });

  it('shows the Flemish crusher rules: when a notification is enough, and the working hours', async () => {
    render('flanders');
    http.expectOne(URL).flush({ rules: ['flemish-crusher'] });
    await settle(fixture);
    expect(headings()).toEqual(['Rubble crusher on site (Flanders)']);
    for (const part of [
      'at least half of the material',
      'at most 1,000 m from the road works',
      'between 19:00 and 7:00',
      'sixty working days',
      '(art. 5.2.2.4bis.6)',
      'within thirty days',
      'Not validated by a specialist',
    ])
      expect(root().textContent).toContain(part);
    expect(root().querySelector('input, button, form, select')).toBeNull();
  });

  it('shows the Brussels waste rules: carrying it yourself, and what the office keeps', async () => {
    render('brussels');
    http.expectOne(URL).flush({ rules: ['brussels-waste'] });
    await settle(fixture);
    expect(headings()).toEqual(['Construction waste (Brussels)']);
    for (const part of [
      'Always keep hazardous waste apart',
      'up to 500 kg',
      'signed before you drive',
      'at least five years',
      '(art. 1.6, § 4)',
      'Not validated by a specialist',
    ])
      expect(root().textContent).toContain(part);
    expect(root().querySelector('input, button, form, select')).toBeNull();
  });

  for (const [region, rule, title, parts] of [
    [
      'flanders',
      'flemish-waste',
      'Construction waste (Flanders)',
      ['From 1 January 2027 also glass wool', '40 m² at most', '(art. 4.3.2, § 5)', 'every month'],
    ],
    [
      'wallonia',
      'walloon-waste',
      'Construction waste (Wallonia)',
      ['Never mix hazardous waste', 'within two working days', '250 kg a month', '(art. 35)'],
    ],
  ] as const) {
    it(`shows the waste rules of ${region}`, async () => {
      render(region);
      http.expectOne(URL).flush({ rules: [rule] });
      await settle(fixture);
      expect(headings()).toEqual([title]);
      for (const part of [...parts, 'Not validated by a specialist'])
        expect(root().textContent).toContain(part);
      expect(root().textContent).not.toContain('Brudalex');
      expect(root().querySelector('input, button, form, select')).toBeNull();
    });
  }

  for (const [region, title, parts] of [
    [
      'flanders',
      'Archaeological finds (Flanders)',
      ['within three days', 'until the tenth day', '(art. 5.1.4)', 'from the 31st day'],
    ],
    [
      'brussels',
      'Archaeological finds (Brussels)',
      ['to the owner of the site and to the Region', 'twenty-one working days', '(art. 246, § 3)'],
    ],
    [
      'wallonia',
      'Archaeological finds (Wallonia)',
      ['within three working days to the municipality', 'fifteenth day', 'at most sixty days'],
    ],
  ] as const) {
    it(`shows what ${region} asks after an archaeological find`, async () => {
      render(region);
      http.expectOne(URL).flush({ rules: ['finds'] });
      await settle(fixture);
      expect(headings()).toEqual([title]);
      for (const part of [...parts, 'Stop at that spot', 'Not validated by a specialist'])
        expect(root().textContent).toContain(part);
      expect(root().querySelector('input, button, form, select')).toBeNull();
    });
  }

  it.each<[SiteRegion, string, string, readonly string[]]>([
    [
      'flanders',
      'flemish-asbestos',
      'Removing asbestos (Flanders)',
      [
        'Wear a P3 dust mask',
        'No minors may be present',
        'such as unscrewing',
        '(art. 6.4.0.1, § 5)',
      ],
    ],
    [
      'flanders',
      'flemish-discharge',
      'Discharging pumped groundwater (Flanders)',
      ['a pH from 6.5 to 9', 'at most 60 mg/l', 'a pH from 6 to 9.5', 'more than 10 m³ an hour'],
    ],
    [
      'brussels',
      'brussels-hours',
      'Working hours of a site (Brussels)',
      [
        'between 7:00 and 19:00',
        'between 7:00 and 16:00',
        'at least ten working days',
        '(art. 4, § 1)',
      ],
    ],
    [
      'brussels',
      'brussels-dewatering',
      'Lowering groundwater (Brussels)',
      [
        'before the declaration or permit',
        'There is no minimum volume',
        'written consent',
        '(art. 3)',
      ],
    ],
  ])('shows in %s the rule %s', async (region, rule, title, parts) => {
    render(region);
    http.expectOne(URL).flush({ rules: [rule] });
    await settle(fixture);
    expect(headings()).toEqual([title]);
    expect(root().querySelector('h2')?.id).toBe(`site-${rule}-heading`);
    for (const part of [...parts, 'What the office arranges', 'Not validated by a specialist'])
      expect(root().textContent).toContain(part);
    expect(root().querySelector('input, button, form, select')).toBeNull();
  });

  it('shows the asbestos rules without a region, and nothing on a site abroad', async () => {
    render(null);
    http.expectOne(URL).flush({ rules: ['asbestos'] });
    await settle(fixture);
    expect(headings()).toEqual(['Asbestos before and during works']);
    for (const part of [
      'You may not start without them',
      'Tell the customer at once',
      'at least 15 calendar days before',
      '(art. VI.3-10, § 2)',
      'Not validated by a specialist',
    ])
      expect(root().textContent).toContain(part);
    fixture.componentRef.setInput('site', {
      id: 's1',
      region: null,
      country: 'NL',
      state: 'active',
    });
    await settle(fixture);
    expect(headings()).toEqual([]);
  });

  it('shows no rule of another region when the answer cannot be read', async () => {
    render('wallonia');
    http.expectOne(URL).error(new ProgressEvent('offline'));
    await settle(fixture);
    expect(headings()).toEqual([]);
  });

  it('shows nothing the company switched off', async () => {
    render('flanders');
    http.expectOne(URL).flush({ rules: [] });
    await settle(fixture);
    expect(headings()).toEqual([]);
  });

  it('keeps the dust rules when the answer cannot be read', async () => {
    render('flanders');
    http.expectOne(URL).error(new ProgressEvent('offline'));
    await settle(fixture);
    expect(headings()).toEqual(['Dust on site (Flanders)']);
  });

  it.each<[SiteRegion | null, Worksite['state']]>([
    ['flanders', 'archived'],
    ['wallonia', 'archived'],
  ])('asks and shows nothing for region %s, %s', (region, state) => {
    render(region, state);
    http.expectNone(URL);
    expect(headings()).toEqual([]);
  });
});
