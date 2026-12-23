import { TestBed } from '@angular/core/testing';
import type { SiteRegion, Worksite } from '../api/models';
import { SiteDustCard } from './site-dust';

function render(region: SiteRegion | null, state: Worksite['state'] = 'active'): HTMLElement {
  TestBed.configureTestingModule({ imports: [SiteDustCard] });
  const fixture = TestBed.createComponent(SiteDustCard);
  fixture.componentRef.setInput('site', { id: 's1', region, state });
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}

describe('SiteDustCard (BC39, ADR 0075)', () => {
  it('shows a Flemish site the four measures, the speed limits and the source', () => {
    const root = render('flanders');
    expect(root.querySelectorAll('section > ul > li').length).toBe(4);
    const text = root.textContent;
    expect(text).toContain('at most 20 km/h');
    expect(text).toContain('30 km/h');
    expect(text).toContain('40 km/h');
    expect(text).toContain('since 1 January 2017');
    expect(text).toContain('Not validated by a specialist');
  });

  it('only informs: nothing to fill in, tick or send', () => {
    expect(render('flanders').querySelector('input, button, form, select')).toBeNull();
  });

  it.each<SiteRegion | null>(['brussels', 'wallonia', null])(
    'shows nothing when the region is %s',
    (region) => {
      expect(render(region).querySelector('section')).toBeNull();
    },
  );

  it('shows nothing on an archived site', () => {
    expect(render('flanders', 'archived').querySelector('section')).toBeNull();
  });
});
