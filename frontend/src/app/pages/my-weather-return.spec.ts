import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { MyWeatherReturn } from './my-weather-return';

// BC6, ADR 0091 amendment of 24 December 2026: the note on the control card; synthetic data.
describe('MyWeatherReturn (BC6)', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    localStorage.clear();
  });

  const section = (fixture: ComponentFixture<MyWeatherReturn>): HTMLElement | null =>
    (fixture.nativeElement as HTMLElement).querySelector('section');
  async function open(lastDay: string | null): Promise<ComponentFixture<MyWeatherReturn>> {
    const fixture = TestBed.createComponent(MyWeatherReturn);
    fixture.detectChanges();
    http.expectOne('/api/v1/me/weather-return').flush({ lastDay });
    await settle(fixture);
    return fixture;
  }

  it('shows the note once per day lost, and again after a later one', async () => {
    const fixture = await open('2026-12-22');
    expect(section(fixture)?.textContent).toContain('22 Dec 2026');
    expect(section(fixture)?.textContent).toContain('eC3.2');
    section(fixture)?.querySelector('button')?.click();
    await settle(fixture);
    expect(section(fixture)).toBeNull();

    expect(section(await open('2026-12-22'))).toBeNull();
    expect(section(await open('2026-12-29'))).not.toBeNull();
  });

  it('stays hidden with nothing to say and offline', async () => {
    expect(section(await open(null))).toBeNull();
    const offline = TestBed.createComponent(MyWeatherReturn);
    offline.detectChanges();
    http.expectOne('/api/v1/me/weather-return').error(new ProgressEvent('error'));
    await settle(offline);
    expect(section(offline)).toBeNull();
  });
});
