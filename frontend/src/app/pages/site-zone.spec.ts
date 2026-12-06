import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { LowEmissionZone } from '../api/models';
import { settle } from '../testing/settle';
import { SiteZoneCard } from './site-zone';

// BC21, ADR 0035: which recorded zone a site lies in.

const zone = (id: string, state: 'active' | 'archived', sites: string[]): LowEmissionZone => ({
  id,
  name: `Zone ${id} (synthetic)`,
  state,
  region: null,
  version: 1,
  rules: [],
  worksiteIds: sites,
});

describe('SiteZoneCard', () => {
  let fixture: ComponentFixture<SiteZoneCard>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(zones: LowEmissionZone[]): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SiteZoneCard);
    fixture.componentRef.setInput('site', { id: 's1', label: 'Harbour (demo)' });
    fixture.detectChanges();
    http.expectOne('/api/v1/low-emission-zones').flush({ zones });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('offers active zones and shows the site’s own, even when it was archived since', async () => {
    await render([
      zone('a', 'archived', ['s1']),
      zone('b', 'active', []),
      zone('c', 'archived', []),
    ]);
    const select = root.querySelector<HTMLSelectElement>('#site-zone');
    expect([...(select?.options ?? [])].map((o) => o.text.trim())).toEqual([
      'In no recorded zone',
      'Zone a (synthetic)',
      'Zone b (synthetic)',
    ]);
    expect(select?.value).toBe('a');
  });

  it('puts the site in a zone', async () => {
    await render([zone('b', 'active', [])]);
    const select = root.querySelector<HTMLSelectElement>('#site-zone');
    if (select === null) throw new Error('no select');
    select.value = 'b';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    const request = http.expectOne({
      method: 'PUT',
      url: '/api/v1/worksites/s1/low-emission-zone',
    });
    expect(request.request.body).toEqual({ zoneId: 'b' });
    request.flush({ worksiteId: 's1', zoneId: 'b' });
    await settle(fixture);
    expect(root.textContent).toContain('Zone saved.');
  });
});
