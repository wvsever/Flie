import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import HeatPumpModels from './heat-pump-models';

// BC98, ADR 0219. Synthetic models.
const PATH = '/api/v1/heat-pump-models';

describe('HeatPumpModels', () => {
  it('lists a model with its European date and sends a new one in watts', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    await TestBed.inject(I18n).loadPages();
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(HeatPumpModels);
    fixture.detectChanges();
    await settle(fixture);
    const old = { id: 'm1', version: 1, name: 'Split 5 (demo)', kind: 'air-air' };
    http
      .expectOne(PATH)
      .flush({ enabled: true, records: [{ ...old, powerW: 5000, refrigerant: 'R-32', gwp: 675 }] });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const row = must(root.querySelector('[data-model]')).textContent;
    expect(row).toContain('5 kW · R-32 · GWP 675');
    expect(row).toContain('1 Jan 2029');

    const fill = (name: string, value: string): void => {
      const field = must(root.querySelector<HTMLInputElement>(`#model-${name}`));
      field.value = value;
      field.dispatchEvent(new Event(name === 'kind' ? 'change' : 'input'));
    };
    fill('name', 'Mono (demo)');
    fill('kind', 'other-pump');
    fill('powerW', '8,5');
    fill('gwp', '0');
    await settle(fixture);
    must(root.querySelector('form')).dispatchEvent(new Event('submit'));
    await settle(fixture);
    const post = http.expectOne(PATH);
    expect(post.request.body).toMatchObject({
      name: 'Mono (demo)',
      kind: 'other-pump',
      powerW: 8500,
      refrigerant: null,
      gwp: 0,
    });
    post.flush({ record: {} });
    await settle(fixture);
    http.expectOne(PATH).flush({ enabled: true, records: [] });
    await settle(fixture);
    expect(root.textContent).toContain('Saved.');
    http.verify();
  });
});
