import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { MyDay } from '../api/models';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { CrewPermits } from './crew-permits';
import type { CrewSitePermit } from './site-permit-rules';

// BC16, the ADR 0036 amendment of 5 December 2026: the crew reads today's sites' permits.
const TODAY = localToday('Europe/Brussels');
const site = (id: string, label: string): MyDay['assignments'][number] => ({
  assignmentId: `a-${id}`,
  siteRole: 'crew',
  worksite: { id, label, address: '', timezone: 'Europe/Brussels' },
});
const DAY: MyDay = {
  date: TODAY,
  worker: { id: 'w', displayName: 'Robin Worker' },
  assignments: [site('s1', 'Harbour Lane')],
};
const CONTAINER: CrewSitePermit = {
  id: 'p1',
  worksiteId: 's1',
  kind: 'container',
  label: null,
  reference: 'SYNTH-PERMIT-0001',
  validFrom: shiftDays(TODAY, -3),
  validUntil: shiftDays(TODAY, 4),
  conditions: 'Weekdays only.\nKeep the footpath free.',
};

describe('CrewPermits on Today', () => {
  let fixture: ComponentFixture<CrewPermits>;
  let http: HttpTestingController;

  function create(day: MyDay): HTMLElement {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CrewPermits);
    fixture.componentRef.setInput('day', day);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  async function render(day: MyDay, permits: readonly CrewSitePermit[]): Promise<HTMLElement> {
    const root = create(day);
    http.expectOne('/api/v1/me/site-permits').flush({ date: TODAY, permits });
    await settle(fixture);
    return root;
  }

  const text = (root: HTMLElement): string => root.textContent.replace(/\s+/g, ' ');

  afterEach(() => {
    fixture.destroy();
  });

  it("shows each permit's kind, days, reference and conditions, and says it is not the permit", async () => {
    const root = await render(DAY, [CONTAINER]);
    expect(root.querySelector('h2')?.textContent).toContain('Permits for this site');
    expect(text(root)).toContain('Container on the public road');
    expect(text(root)).toContain('reference SYNTH-PERMIT-0001');
    expect(text(root)).toContain('Keep the footpath free.');
    expect(text(root)).toContain('This screen is not the permit, its file or a certified copy');
    // A municipal permit for the road: no legal note, since no municipal rule was read.
    expect(text(root)).not.toContain('For a planning permit');
    // Nothing to change and nothing that blocks.
    expect(root.querySelectorAll('button, form, input')).toHaveLength(0);
  });

  it('adds the fixed note on keeping a planning permit on site only with another kind', async () => {
    const root = await render(DAY, [
      CONTAINER,
      { ...CONTAINER, id: 'p2', kind: 'other', label: 'Planning permit', reference: null },
    ]);
    expect(text(root)).toContain('Planning permit');
    expect(text(root)).toContain('in Brussels and Wallonia the permit and its whole file');
    expect(text(root)).toContain('For Flanders no such duty was found in the texts read');
    expect(text(root)).not.toMatch(/unknown/i);
  });

  it('groups permits by site when the person works on several, and hides when there are none', async () => {
    const two: MyDay = {
      ...DAY,
      assignments: [site('s1', 'Harbour Lane'), site('s2', 'Mill Road')],
    };
    const root = await render(two, [{ ...CONTAINER, id: 'p3', worksiteId: 's2' }]);
    expect([...root.querySelectorAll('h3')].map((h) => h.textContent.trim())).toEqual([
      'Mill Road',
    ]);
    expect(text(root)).toContain('Container on the public road');
    fixture.destroy();
    TestBed.resetTestingModule();
    const both = await render(two, [CONTAINER, { ...CONTAINER, id: 'p3', worksiteId: 's2' }]);
    expect([...both.querySelectorAll('h3')].map((h) => h.textContent.trim())).toEqual([
      'Harbour Lane',
      'Mill Road',
    ]);
    fixture.destroy();
    TestBed.resetTestingModule();
    const none = await render(DAY, []);
    expect(none.querySelector('section')).toBeNull();
  });

  it('says what the signs ask beside a road permit in Flanders or Brussels', async () => {
    const root = await render(DAY, [
      { ...CONTAINER, region: 'flanders' },
      { ...CONTAINER, id: 'p2', kind: 'parking-ban', region: 'flanders' },
      { ...CONTAINER, id: 'p3', kind: 'crane', region: 'flanders' },
    ]);
    const lines = [...root.querySelectorAll('li')].map(
      (item) => item.querySelectorAll('[data-signs]').length,
    );
    // Until 31 May 2027; from then the 1975 Road Code no longer applies.
    expect(lines).toEqual(TODAY < '2027-06-01' ? [2, 1, 0] : [0, 0, 0]);
  });

  it('asks nothing on a day without a site', async () => {
    const root = create({ ...DAY, assignments: [] });
    await settle(fixture);
    http.expectNone('/api/v1/me/site-permits');
    expect(root.querySelector('section')).toBeNull();
  });

  it('shows one line per permit, kind, until when and its first condition, with the rest on tap', async () => {
    const root = await render(DAY, [CONTAINER]);
    const summary = root.querySelector('summary');
    expect(summary?.textContent.replace(/\s+/g, ' ').trim()).toMatch(
      /^Container on the public road · until .+ · Weekdays only\.$/,
    );
    const details = root.querySelector('details');
    expect(details?.open).toBe(false);
    expect(details?.textContent).toContain('reference SYNTH-PERMIT-0001');
    // The note that this screen is not the permit stays outside the folded part.
    expect(details?.textContent).not.toContain('This screen is not the permit');
    expect(root.textContent).toContain('This screen is not the permit');
  });
});
